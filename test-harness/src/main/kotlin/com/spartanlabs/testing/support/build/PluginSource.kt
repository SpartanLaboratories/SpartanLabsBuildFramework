package com.spartanlabs.testing.support.build

/**
 * How a sample build gets the plugins under test: a closed choice of two. The source decides the repositories of the
 * sample's generated settings ([repositoryStatements]), how the sample's build script requests a plugin
 * ([pluginRequest]) and whether the nested build is run with the plugin-under-test classpath ([injectsClasspath]).
 *
 * Both sources are immutable values and hold no plugin id of their own: the ids come from their callers.
 */
public sealed interface PluginSource {
    /** Whether a nested build run with this source gets the plugin-under-test classpath injected. */
    public val injectsClasspath: Boolean

    /**
     * The statements of a settings `repositories { }` block, one line per element, unindented: a statement that spans
     * several lines is given line by line, its inner lines indented relative to its first.
     *
     * @return the lines, as a read-only list.
     */
    public fun repositoryStatements(): List<String>

    /**
     * The `plugins { }` entry that requests [id], optionally `apply false`.
     *
     * @param id the plugin id, non-blank and without whitespace.
     * @param apply `false` to request the plugin without applying it.
     * @return the entry, on one line.
     * @throws IllegalArgumentException if [id] is blank or holds whitespace.
     */
    public fun pluginRequest(id: String, apply: Boolean = true): String

    /**
     * The plugins come from the classpath of the module under test: the nested build is run with
     * `GradleRunner.withPluginClasspath()`, which reads the plugin-under-test metadata `java-gradle-plugin` generates,
     * so a plugin is requested by its id alone and everything else resolves from Maven Central.
     */
    public data object Injected : PluginSource {
        override val injectsClasspath: Boolean get() = true

        override fun repositoryStatements(): List<String> = listOf(MAVEN_CENTRAL)

        override fun pluginRequest(id: String, apply: Boolean): String = "id(${kotlinString(requirePluginId(id))})" + applySuffix(apply)
    }

    /**
     * The plugins are resolved from file repositories at one version, with no injected classpath.
     *
     * The settings get one `exclusiveContent` block over every repository, filtered on the union of their groups (each
     * group with its subgroups, so a plugin's marker group under an implementation group is covered), then Maven
     * Central, and never the Gradle Plugin Portal. One block, not one per repository: two blocks over one group exclude
     * each other. A plugin whose id lies outside the listed groups is not served by the file repositories.
     *
     * A sample that uses this source declares no `buildscript { repositories { } }` in its build scripts: Gradle
     * rejects it beside `exclusiveContent` in `pluginManagement`.
     *
     * @property repositories the file repositories, at least one, each with its own name; a read-only list by contract.
     * @property version the version every plugin is requested at; non-blank and without whitespace.
     * @throws IllegalArgumentException if [repositories] is empty, two repositories share a name, or [version] is blank
     *   or holds whitespace.
     */
    public data class Published(val repositories: List<FileRepository>, val version: String) : PluginSource {
        init {
            require(repositories.isNotEmpty()) { "A published plugin source needs at least one file repository" }
            require(repositories.map { it.name }.toSet().size == repositories.size) {
                "Two file repositories share a name: ${repositories.map { it.name }}"
            }
            require(version.isNotBlank() && version.none(Char::isWhitespace)) {
                "A published plugin source needs a version that is non-blank and holds no whitespace: '$version'"
            }
        }

        /** The union of the groups of every repository, in first-seen order. */
        public val groups: Set<String> get() = repositories.flatMapTo(LinkedHashSet()) { it.groups }

        override val injectsClasspath: Boolean get() = false

        override fun repositoryStatements(): List<String> = exclusiveContent() + MAVEN_CENTRAL

        /**
         * A Gradle init script that puts the file repositories in front of the repositories a build names itself, for
         * its plugins and for its dependencies: for a build whose settings are given, such as those a document shows.
         * The script adds the `exclusiveContent` block of [repositoryStatements] and not Maven Central, which the
         * settings have to name. A build takes it with `--init-script`.
         *
         * @return the script, ending with a line break.
         */
        public fun initScript(): String =
            buildString {
                appendLine("beforeSettings {")
                listOf("pluginManagement", "dependencyResolutionManagement").forEach { section ->
                    appendLine("    $section {")
                    appendLine("        repositories {")
                    exclusiveContent().forEach { appendLine("            $it") }
                    appendLine("        }")
                    appendLine("    }")
                }
                appendLine("}")
            }

        // The one block over every repository, line by line, that serves the groups from the file repositories alone.
        private fun exclusiveContent(): List<String> =
            buildList {
                add("exclusiveContent {")
                add("    forRepositories(")
                repositories.forEach { add("        ${it.mavenStatement()},") }
                add("    )")
                add("    filter {")
                groups.forEach { add("        includeGroupAndSubgroups(${kotlinString(it)})") }
                add("    }")
                add("}")
            }

        override fun pluginRequest(id: String, apply: Boolean): String =
            "id(${kotlinString(requirePluginId(id))}) version ${kotlinString(version)}" + applySuffix(apply)
    }
}

private const val MAVEN_CENTRAL = "mavenCentral()"

private fun requirePluginId(id: String): String {
    require(id.isNotBlank() && id.none(Char::isWhitespace)) { "A plugin id is non-blank and holds no whitespace: '$id'" }
    return id
}

private fun applySuffix(apply: Boolean): String = if (apply) "" else " apply false"
