package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * What a sample build's `resolutionReport` task wrote for one configuration: the variants Gradle selected and the files
 * it resolved.
 *
 * The task comes from the script [script], which [SampleProject.withResolutionReport] writes into a sample as
 * [SCRIPT_FILE] and applies from a build script. It writes `build/reports/resolution/<configuration>.tsv` with one
 * `variant<TAB>project|module<TAB>group:name:version<TAB>variant name<TAB>capabilities (;-separated)<TAB>attributes
 * (k=v;...)` line per selected variant and one `file<TAB>name` line per resolved file. Immutable once read.
 *
 * The file is read as UTF-8, and one that is not UTF-8 is a failure of [read]. No field is escaped: a `;` in a
 * capability or in an attribute's value splits it in two, an attribute is split at its first `=`, so its value keeps a
 * later one, and a tab in the attributes, the last field, stays in their text.
 *
 * @property variants the selected variants, in file order; a read-only list.
 * @property files the resolved file names, in file order; a read-only list.
 */
public class ResolutionReport private constructor(public val variants: List<ResolvedVariant>, public val files: List<String>) {

    /**
     * One selected variant.
     *
     * @property source `project` for a project component, `module` for a published one.
     * @property module the component as `group:name:version`.
     * @property name the variant's display name.
     * @property capabilities the variant's capabilities as `group:name:version`; a read-only list.
     * @property attributes the variant's attributes, key to value text; a read-only map.
     */
    public class ResolvedVariant(
        val source: String,
        val module: String,
        val name: String,
        val capabilities: List<String>,
        val attributes: Map<String, String>,
    ) {
        /** `source module name capabilities`. */
        override fun toString(): String = "$source $module $name $capabilities"
    }

    /** The report script, the statements that apply it, and the reader of what it wrote. */
    public companion object {
        /** The path of the report script in a sample, relative to the sample's root project. */
        public const val SCRIPT_FILE: String = "resolution-report.gradle.kts"

        /**
         * The text of the report script, read once from the harness's resources. The script registers the task
         * `resolutionReport`, which is Provider-based and configuration-cache compatible: each configuration's lines are
         * a task input, so the report runs after the tasks that produce what it resolves.
         *
         * @throws IllegalStateException on first use if the resource is missing from the harness.
         */
        public val script: String by lazy {
            ResolutionReport::class.java.getResourceAsStream(SCRIPT_FILE)?.use { it.readBytes().toString(Charsets.UTF_8) }
                ?: error("The resource $SCRIPT_FILE is missing beside ${ResolutionReport::class.java.name}")
        }

        /**
         * The two statements a build script appends to get the report of [configurations]: the configuration names as
         * an extra property, then the application of [SCRIPT_FILE] from the root project's directory.
         *
         * @param configurations the names of the configurations to report, for example `runtimeClasspath`; at least one.
         * @return the statements, ending with a line break.
         * @throws IllegalArgumentException if [configurations] is empty: the statements would not compile.
         */
        public fun applyStatement(configurations: List<String>): String {
            require(configurations.isNotEmpty()) { "A resolution report needs at least one configuration" }
            //language=kotlin
            return "extra[\"resolutionReport.configurations\"] =\n" +
                "    listOf(${configurations.joinToString(", ") { kotlinString(it) }})\n" +
                "apply(from = rootProject.file(${kotlinString(SCRIPT_FILE)}))\n"
        }

        /**
         * Reads the report of [configuration] of the project at [projectDir] on the calling thread, from
         * `<projectDir>/build/reports/resolution/<configuration>.tsv`.
         *
         * @param workspace the workspace that holds the build.
         * @param projectDir the project's directory relative to [workspace], with forward slashes; empty for a project
         *   at the workspace's root.
         * @param configuration the configuration name, for example `testRuntimeClasspath`.
         * @return the report, or a failure: an [IllegalStateException] when the file is missing, a line has an unknown
         *   kind or a `variant` or `file` line is short, or the [java.io.IOException] of reading the file.
         * @throws java.nio.file.InvalidPathException if [projectDir] or [configuration] makes a path the file system
         *   refuses.
         */
        public fun read(workspace: ProjectWorkspace, projectDir: String, configuration: String): Result<ResolutionReport> {
            val relativePath = "build/reports/resolution/$configuration.tsv"
            val file = workspace.resolve(if (projectDir.isEmpty()) relativePath else "$projectDir/$relativePath")
            return (
                if (Files.isRegularFile(file)) {
                    runCatching { parse(Files.readAllLines(file)) }
                } else {
                    Result.failure(IllegalStateException("No resolution report at $file"))
                }
                )
                .onSuccess { log.debug { "read ${it.variants.size} variants and ${it.files.size} files from $file" } }
                .onFailure { log.warn(it) { "could not read the resolution report $file" } }
        }

        private fun parse(lines: List<String>): ResolutionReport {
            val variants = ArrayList<ResolvedVariant>()
            val files = ArrayList<String>()
            lines.filter { it.isNotBlank() }.forEach { line ->
                // limit = 6, so a tab in the attributes, the last field, stays in their text.
                val fields = line.split("\t", limit = 6)
                when (fields[0]) {
                    "variant" -> {
                        check(fields.size == 6) { "Short variant line: $line" }
                        variants.add(
                            ResolvedVariant(
                                source = fields[1],
                                module = fields[2],
                                name = fields[3],
                                capabilities = fields[4].split(';').filter { it.isNotEmpty() },
                                attributes = fields[5].split(';').filter { it.isNotEmpty() }
                                    .associate { it.substringBefore('=') to it.substringAfter('=', "") },
                            ),
                        )
                    }
                    "file" -> {
                        check(fields.size >= 2) { "Short file line: $line" }
                        files.add(fields[1])
                    }
                    else -> throw IllegalStateException("Unknown report line: $line")
                }
            }
            return ResolutionReport(variants, files)
        }
    }
}
