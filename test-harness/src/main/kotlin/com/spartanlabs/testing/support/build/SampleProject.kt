package com.spartanlabs.testing.support.build

/**
 * A read-only description of a generated Gradle build for a nested-build test: every file it holds, keyed by its path
 * relative to the build's directory (forward slashes), with its full text.
 *
 * A sample is an immutable value: every function returns a new sample and touches no file system, and rendering is
 * pure; [ProjectWorkspace.write] puts a sample on disk. The factories hold no plugin id, version or task name: the
 * build scripts are their callers' text.
 *
 * @property files the build's files, relative path to full text, in the order they were added; a read-only map.
 */
public class SampleProject private constructor(public val files: Map<String, String>) {

    //region changed copies
    /**
     * Returns a copy of this sample with [relativePath] set to [content], replacing a file already at that path. This
     * sample is unchanged.
     *
     * @param relativePath the file's path relative to the build's directory, with forward slashes.
     * @param content the file's full text; empty by default, which gives a file of zero bytes.
     * @return the new sample.
     * @throws IllegalArgumentException if [relativePath] is blank, is absolute, or holds a `..` segment or a backslash,
     *   which would leave the workspace, or a name Windows keeps for a device, such as `nul` or `con.txt`.
     */
    public fun withFile(relativePath: String, content: String = ""): SampleProject {
        requireInsideTheBuild(relativePath, "A sample file's path")
        return SampleProject(files + (relativePath to content))
    }

    /**
     * Returns a copy of this sample without the file at [relativePath]. This sample is unchanged.
     *
     * @param relativePath the file's path relative to the build's directory, with forward slashes.
     * @return the new sample.
     * @throws NoSuchElementException if this sample holds no file at [relativePath], naming the path and the paths
     *   held, so a mistyped path cannot pass for a removal.
     */
    public fun withoutFile(relativePath: String): SampleProject {
        if (relativePath !in files) throw NoSuchElementException("The sample holds no file '$relativePath': ${files.keys}")
        return SampleProject(files - relativePath)
    }

    /**
     * Returns a copy of this sample with every file moved under [directory], so that one workspace can hold several
     * builds side by side. This sample is unchanged.
     *
     * @param directory the directory relative to the workspace, with forward slashes and no trailing slash, for example
     *   `producer`.
     * @return the new sample.
     * @throws IllegalArgumentException if [directory] is blank, is absolute, holds a `..` segment or a backslash, which
     *   would leave the workspace, holds a name Windows keeps for a device, or ends with a slash.
     */
    public fun under(directory: String): SampleProject {
        requireInsideTheBuild(directory, "A sample directory")
        require(!directory.endsWith("/")) { "A sample directory ends with a slash: '$directory'" }
        return SampleProject(files.mapKeys { (relativePath, _) -> "$directory/$relativePath" })
    }

    /**
     * Returns a copy of this sample with the line `key=escapedValue` appended to its `gradle.properties`, which is
     * created when the sample holds none; an existing text that does not end with a line break gets one first. A later
     * line wins when Gradle loads the file, so the appended value overrides an earlier one of the same key. This sample
     * is unchanged.
     *
     * The value is written as given: it must already be escaped as a `.properties` value.
     * [ThrowawayPgpKey.asPropertyValue] escapes a key ring.
     *
     * @param key the property's name; non-blank, without whitespace, `=` or `:`.
     * @param escapedValue the property's value, escaped for a `.properties` file, on one line.
     * @return the new sample.
     * @throws IllegalArgumentException if [key] is blank or holds whitespace, `=` or `:`, or [escapedValue] holds a
     *   carriage return or a line feed.
     */
    public fun withGradleProperty(key: String, escapedValue: String): SampleProject {
        require(key.isNotBlank() && key.none { it.isWhitespace() || it == '=' || it == ':' }) {
            "A Gradle property's key is non-blank and holds no whitespace, '=' or ':': '$key'"
        }
        require('\r' !in escapedValue && '\n' !in escapedValue) { "The value of the Gradle property '$key' holds a line break" }
        val existing = files[GRADLE_PROPERTIES_FILE].orEmpty()
        val separator = if (existing.isEmpty() || existing.endsWith("\n")) "" else "\n"
        return SampleProject(files + (GRADLE_PROPERTIES_FILE to "$existing$separator$key=$escapedValue\n"))
    }

    /**
     * Returns a copy of this sample that reports what [configurations] resolve to: the report script is added as
     * [ResolutionReport.SCRIPT_FILE] at the sample's root, and the statements of [ResolutionReport.applyStatement] are
     * appended to the build script at [buildScript], after a line break. The build then has the task `resolutionReport`,
     * and [ResolutionReport.read] reads what it wrote. This sample is unchanged.
     *
     * @param configurations the names of the configurations to report, for example `runtimeClasspath`; at least one.
     * @param buildScript the path of the build script that applies the report; the root build script by default.
     * @return the new sample.
     * @throws NoSuchElementException if this sample holds no file at [buildScript], naming the script and the paths
     *   held.
     * @throws IllegalArgumentException if [configurations] is empty.
     */
    public fun withResolutionReport(configurations: List<String>, buildScript: String = BUILD_SCRIPT_FILE): SampleProject {
        val script = files[buildScript]
            ?: throw NoSuchElementException("The sample holds no build script '$buildScript': ${files.keys}")
        return withFile(ResolutionReport.SCRIPT_FILE, ResolutionReport.script)
            .withFile(buildScript, script + "\n" + ResolutionReport.applyStatement(configurations))
    }
    //endregion

    /** The starting point of every sample, the factories and the names of the files they write. */
    public companion object {
        //region constants
        /** A sample that holds no file yet. */
        public val EMPTY: SampleProject = SampleProject(emptyMap())

        /** The path of a build's settings file. */
        public const val SETTINGS_FILE: String = "settings.gradle.kts"

        /** The path of a build's root build script, and the name of a module's. */
        public const val BUILD_SCRIPT_FILE: String = "build.gradle.kts"

        /** The path of a build's Gradle properties file. */
        public const val GRADLE_PROPERTIES_FILE: String = "gradle.properties"

        /**
         * The default `gradle.properties` of a sample: the configuration cache on; file-system watching off, so the
         * daemon keeps no watch on a workspace between builds; the Kotlin compiler in the daemon's process, with no
         * Kotlin daemon of its own; the daemon's heap capped at 2 GB and its Metaspace at 1 GB. It holds nothing about
         * the JDK: a nested build runs on the JVM that runs the test.
         */
        public const val GRADLE_PROPERTIES: String =
            //language=Properties
            "org.gradle.configuration-cache=true\n" +
                "org.gradle.vfs.watch=false\n" +
                "kotlin.compiler.execution.strategy=in-process\n" +
                "org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g\n"

        // A Windows drive prefix, as in C:/dir, makes a path absolute there.
        //language=RegExp
        private val DRIVE_PREFIX = Regex("^[A-Za-z]:")

        // The names Windows keeps for devices, in any case, alone or before an extension: CON, PRN, AUX, NUL, COM0 to
        // COM9 and LPT0 to LPT9, and COM and LPT followed by a superscript 1, 2 or 3.
        //language=RegExp
        private val DEVICE_NAME = Regex("(?i)(CON|PRN|AUX|NUL|COM[0-9¹²³]|LPT[0-9¹²³])")

        // One path segment that is also a Gradle project name: no separator, no ':', no leading or trailing dot (so
        // neither '.', '..' nor '.gradle', and no name Windows would write without its last dot).
        //language=RegExp
        private val MODULE_NAME = Regex("[A-Za-z0-9]([A-Za-z0-9._-]*[A-Za-z0-9_-])?")

        // The directory of a build's own build logic. Gradle refuses a project of this name; of a name that differs in
        // case it makes a project, and where the file system ignores case it builds that project's directory as the
        // build logic as well.
        private const val BUILD_LOGIC_DIRECTORY = "buildSrc"

        private const val INDENT = "    "
        //endregion

        //region factories
        /**
         * The text of a sample's `settings.gradle.kts`: a `pluginManagement` and a `dependencyResolutionManagement`
         * section that both hold the repositories of [source], the root project's name and one `include` per entry of
         * [includes]. Every settings text fails the build on a repository declared in a project
         * (`RepositoriesMode.FAIL_ON_PROJECT_REPOS`), so a plugin that adds a repository fails the test that applies it.
         *
         * @param source the plugin source, whose [PluginSource.repositoryStatements] fill both `repositories` blocks.
         * @param rootProjectName the root project's name; non-blank.
         * @param includes the project paths to include, in order; none by default.
         * @param pluginManagementStatements statements written first inside `pluginManagement`, before its
         *   `repositories` block, for example an `includeBuild(...)`; none by default.
         * @param dependencyResolutionStatements statements written last inside `dependencyResolutionManagement`, after
         *   its `repositories` block, for example a `versionCatalogs { ... }` block; none by default, which writes the
         *   section with its repositories alone.
         * @return the settings text, ending with a line break.
         * @throws IllegalArgumentException if [rootProjectName] is blank.
         */
        public fun settings(
            source: PluginSource,
            rootProjectName: String,
            includes: List<String> = emptyList(),
            pluginManagementStatements: List<String> = emptyList(),
            dependencyResolutionStatements: List<String> = emptyList(),
        ): String {
            require(rootProjectName.isNotBlank()) { "A sample project needs a non-blank root project name" }
            val repositories = source.repositoryStatements()
            return buildString {
                appendLine("pluginManagement {")
                appendIndented(pluginManagementStatements, depth = 1)
                appendLine("${INDENT}repositories {")
                appendIndented(repositories, depth = 2)
                appendLine("$INDENT}")
                appendLine("}")
                appendLine()
                appendLine("dependencyResolutionManagement {")
                appendLine("${INDENT}repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS")
                appendLine("${INDENT}repositories {")
                appendIndented(repositories, depth = 2)
                appendLine("$INDENT}")
                appendIndented(dependencyResolutionStatements, depth = 1)
                appendLine("}")
                appendLine()
                appendLine("rootProject.name = ${kotlinString(rootProjectName)}")
                includes.forEach { appendLine("include(${kotlinString(it)})") }
            }
        }

        /**
         * A single-project build: `settings.gradle.kts` from [settings], `build.gradle.kts` with [buildScript] and
         * `gradle.properties`.
         *
         * @param source the plugin source the settings are rendered for.
         * @param rootProjectName the root project's name; non-blank.
         * @param buildScript the full text of the build script.
         * @param gradleProperties the full text of `gradle.properties`; [GRADLE_PROPERTIES] by default.
         * @param dependencyResolutionStatements statements written last inside the settings'
         *   `dependencyResolutionManagement`, as [settings] writes them; none by default.
         * @return the sample.
         * @throws IllegalArgumentException if [rootProjectName] is blank.
         */
        public fun singleProject(
            source: PluginSource,
            rootProjectName: String,
            buildScript: String,
            gradleProperties: String = GRADLE_PROPERTIES,
            dependencyResolutionStatements: List<String> = emptyList(),
        ): SampleProject =
            SampleProject(
                mapOf(
                    SETTINGS_FILE to settings(
                        source, rootProjectName, dependencyResolutionStatements = dependencyResolutionStatements,
                    ),
                    BUILD_SCRIPT_FILE to buildScript,
                    GRADLE_PROPERTIES_FILE to gradleProperties,
                ),
            )

        /**
         * A multi-project build: `settings.gradle.kts` from [settings] with every module included, the root
         * `build.gradle.kts` with [rootScript], `gradle.properties`, and `<module>/build.gradle.kts` for each entry of
         * [modules]. The modules hold no source; a test adds each module's files with [withFile].
         *
         * @param source the plugin source the settings are rendered for.
         * @param rootProjectName the root project's name; non-blank.
         * @param rootScript the full text of the root build script.
         * @param modules each module's directory name, which is also its project name, mapped to the full text of its
         *   build script, in the order the modules are included; at least one, each name a letter or digit, followed
         *   by letters, digits, `.`, `_` or `-` and not ending with `.`, and none `buildSrc`, in any case, or a name
         *   Windows keeps for a device.
         * @param gradleProperties the full text of `gradle.properties`; [GRADLE_PROPERTIES] by default.
         * @param dependencyResolutionStatements statements written last inside the settings'
         *   `dependencyResolutionManagement`, as [settings] writes them; none by default.
         * @return the sample.
         * @throws IllegalArgumentException if [rootProjectName] is blank, [modules] is empty, or a module's name is
         *   not a letter or digit, followed by letters, digits, `.`, `_` or `-` and not ending with `.`, or is
         *   `buildSrc`, in any case, or a name Windows keeps for a device: such a name could leave the workspace, name a
         *   nested project, name a directory Gradle keeps for itself, such as `.gradle` or `buildSrc`, or be written
         *   under another name or as a device.
         */
        public fun multiProject(
            source: PluginSource,
            rootProjectName: String,
            rootScript: String,
            modules: Map<String, String>,
            gradleProperties: String = GRADLE_PROPERTIES,
            dependencyResolutionStatements: List<String> = emptyList(),
        ): SampleProject {
            require(modules.isNotEmpty()) { "A multi-project sample needs at least one module" }
            modules.keys.forEach { module ->
                require(MODULE_NAME.matches(module)) {
                    "A module's name is a letter or digit, followed by letters, digits, '.', '_' or '-' and not " +
                        "ending with '.': '$module'"
                }
                require(!module.equals(BUILD_LOGIC_DIRECTORY, ignoreCase = true)) {
                    "A module's name is the one Gradle keeps for the build logic, '$BUILD_LOGIC_DIRECTORY' in any case: '$module'"
                }
                requireInsideTheBuild(module, "A module's name")
            }
            return SampleProject(
                mapOf(
                    SETTINGS_FILE to settings(
                        source,
                        rootProjectName,
                        includes = modules.keys.toList(),
                        dependencyResolutionStatements = dependencyResolutionStatements,
                    ),
                    BUILD_SCRIPT_FILE to rootScript,
                    GRADLE_PROPERTIES_FILE to gradleProperties,
                ) + modules.mapKeys { (module, _) -> "$module/$BUILD_SCRIPT_FILE" },
            )
        }
        //endregion

        //region rendering and validation
        // Each statement's lines at the given depth; an empty line stays empty.
        private fun StringBuilder.appendIndented(statements: List<String>, depth: Int) {
            statements.flatMap { it.lines() }.forEach { line ->
                if (line.isEmpty()) appendLine() else appendLine(INDENT.repeat(depth) + line)
            }
        }

        // A path that would leave the directory it is resolved against, or reach a device: blank, written with a
        // backslash, absolute here or on Windows, holding a '..' segment, or holding a segment Windows keeps for a
        // device. subject names the path in the message.
        private fun requireInsideTheBuild(path: String, subject: String) {
            require(path.isNotBlank()) { "$subject is blank: '$path'" }
            require('\\' !in path) { "$subject holds a backslash: '$path'" }
            require(!path.startsWith("/") && !DRIVE_PREFIX.containsMatchIn(path)) { "$subject is absolute: '$path'" }
            val segments = path.split('/')
            require(".." !in segments) { "$subject holds a '..' segment: '$path'" }
            require(segments.none { DEVICE_NAME.matches(it.substringBefore('.').trimEnd()) }) {
                "$subject holds a name Windows keeps for a device: '$path'"
            }
        }
        //endregion
    }
}
