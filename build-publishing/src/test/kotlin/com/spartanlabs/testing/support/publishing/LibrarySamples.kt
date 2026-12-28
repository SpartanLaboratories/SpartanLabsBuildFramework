package com.spartanlabs.testing.support.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

/**
 * What the sample modules of the integration tests are made of. No sample names a plugin's version. The object also
 * reads the records of created tasks that a workspace's builds leave: see [createdTasks].
 */
internal object LibrarySamples {
    /** A value for each required setting. */
    //language=kotlin
    val SETTINGS: String = """
        |spartanBuild {
        |    repository { url = "https://github.com/SpartanLaboratories/Sample" }
        |    pom { description = "A sample." }
        |    apiDocs { footer = "&copy; 2026 Sample" }
        |}
        |""".trimMargin()

    /**
     * The body of a module's build script that publishes to a repository named `local`, the directory
     * `build/repository` of the whole build: its group, `com.example`, its version, its settings and the repository.
     *
     * @param version the module's version.
     * @param settings the module's settings; [SETTINGS] by default.
     * @return the script's text after its `plugins` block.
     */
    //language=kotlin
    fun published(version: String, settings: String = SETTINGS): String = """
        |group = "com.example"
        |version = "$version"
        |
        |$settings
        |publishing {
        |    repositories { maven { name = "local"; url = uri(layout.settingsDirectory.dir("build/repository")) } }
        |}
        |""".trimMargin()

    /**
     * Lines of a library's build script that make Gradle record the path of each of the library's tasks named here,
     * when it creates one: the task that publishes to the repository `local`, and the Maven publish plugin's two tasks
     * for Maven Central, the one that adds the library to the build's upload and the one that makes the upload a
     * release. [createdTasks] returns the recorded paths.
     *
     * Each record is written when Gradle creates the task, during configuration, so a build that reuses the
     * configuration cache writes none and the records of earlier builds remain. A record is named for the task's path
     * with each `:` replaced by `_`, so two paths can share a record name: the later record then replaces the earlier.
     */
    //language=kotlin
    val CREATED: String = """
        |val created = setOf(
        |    "publishMavenPublicationToLocalRepository",
        |    "prepareMavenCentralPublishing",
        |    "enableAutomaticMavenCentralPublishing",
        |)
        |tasks.configureEach {
        |    if (name in created) {
        |        // While Gradle compiles a Kotlin script it replaces the process's standard output, and where two
        |        // scripts compile at once it can leave it replaced, so a printed line can be lost. A Windows file
        |        // name cannot hold ':'.
        |        val record = layout.settingsDirectory.file("$RECORDS/" + path.replace(':', '_')).asFile
        |        record.parentFile.mkdirs()
        |        record.writeText(path)
        |    }
        |}
        |""".trimMargin()

    /**
     * The tasks that [CREATED]'s lines recorded in the builds that ran in a workspace: those recorded as of the call,
     * the records of earlier builds included. A task whose record shares its file name with another's is absent when
     * the other's record came later and replaced it. The read blocks the calling thread.
     *
     * @param workspace the workspace of the builds.
     * @return the paths of the tasks that Gradle created in them, such as `:a:prepareMavenCentralPublishing`; none
     *   where no task of [CREATED]'s was created.
     * @throws java.io.IOException when the directory of the records cannot be listed or a record cannot be read.
     * @throws java.io.UncheckedIOException when listing the records fails while they are enumerated.
     */
    fun createdTasks(workspace: ProjectWorkspace): Set<String> {
        val records = workspace.resolve(RECORDS)
        if (!Files.isDirectory(records)) return emptySet()
        return Files.list(records).use { files -> files.map { Files.readString(it) }.toList().toSet() }
    }

    // Where the records are, below the build's directory.
    private const val RECORDS = "build/created"

    /**
     * A library's build script.
     *
     * @param body what follows the `plugins` block.
     * @param plugins the ids of the `plugins` block, in order; the JVM library plugin and the publishing plugin by
     *   default.
     * @return the script's text.
     */
    fun script(
        body: String = SETTINGS,
        plugins: List<String> = listOf(PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING),
    ): String {
        //language=kotlin
        val applied = plugins.joinToString("\n") { """|    id("$it")""" }
        //language=kotlin
        return """
            |plugins {
            $applied
            |}
            |
            |$body
            |""".trimMargin()
    }

    /**
     * A Gradle plugin module's build script. It declares no plugin: [body] does.
     *
     * @param body what follows the `plugins` block, with the block `gradlePlugin`.
     * @param plugins the ids of the `plugins` block, in order; Gradle's own for plugin development, the JVM library
     *   plugin and the publishing plugin by default.
     * @return the script's text.
     */
    fun pluginScript(
        body: String,
        plugins: List<String> = listOf("java-gradle-plugin", PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING),
    ): String = script(body, plugins)

    /**
     * A build script's declarations of two Gradle plugins, `both`, with a name and a description of its own, and
     * `described`, with a description alone. [withPluginClass] adds the class both name.
     *
     * @param prefix the start of the two ids, `<prefix>.both` and `<prefix>.described`.
     * @return the block `gradlePlugin`.
     */
    //language=kotlin
    fun twoPlugins(prefix: String): String = """
        |gradlePlugin {
        |    plugins {
        |        create("both") {
        |            id = "$prefix.both"
        |            implementationClass = "sample.SamplePlugin"
        |            displayName = "Both"
        |            description = "Has both."
        |        }
        |        create("described") {
        |            id = "$prefix.described"
        |            implementationClass = "sample.SamplePlugin"
        |            description = "Has a description."
        |        }
        |    }
        |}
        |""".trimMargin()

    /** The plugins of a library with test fixtures. */
    val WITH_TEST_FIXTURES: List<String> = listOf(PluginIds.JVM_LIBRARY, "java-test-fixtures", PluginIds.PUBLISHING)

    /** The setting that publishes a module's test fixtures on purpose, with the opt-in its value asks for. */
    //language=kotlin
    val FIXTURES_PUBLISHED: String = """
        |@OptIn(com.spartanlabs.build.ExperimentalSpartanBuildApi::class)
        |spartanBuild {
        |    testFixtures { publication = com.spartanlabs.build.publishing.TestFixturesPublication.PUBLISHED }
        |}
        |""".trimMargin()

    /** The setting that keeps a module's test fixtures out of its publication. */
    //language=kotlin
    val FIXTURES_KEPT_OUT: String = """
        |spartanBuild {
        |    testFixtures { publication = com.spartanlabs.build.publishing.TestFixturesPublication.KEPT_OUT }
        |}
        |""".trimMargin()

    /** A value for each setting a version catalog requires, which leaves out the footer of the API reference. */
    //language=kotlin
    val CATALOG_SETTINGS: String = """
        |spartanBuild {
        |    repository { url = "https://github.com/SpartanLaboratories/Sample" }
        |    pom { description = "A sample." }
        |}
        |""".trimMargin()

    /**
     * A version catalog's build script, without a footer for the API reference.
     *
     * @param body what follows the `plugins` block; [CATALOG_SETTINGS] by default.
     * @param plugins the ids of the `plugins` block, in order; Gradle's own for a catalog and the publishing plugin by
     *   default.
     * @return the script's text.
     */
    fun catalogScript(
        body: String = CATALOG_SETTINGS,
        plugins: List<String> = listOf("version-catalog", PluginIds.PUBLISHING),
    ): String = script(body, plugins)

    /**
     * Adds `sample.SamplePlugin`, a documented public Gradle plugin that logs a line.
     *
     * @param module the directory of the module the class is in.
     * @return the sample with the file.
     */
    fun SampleProject.withPluginClass(module: String): SampleProject =
        withFile(
            "$module/src/main/kotlin/sample/SamplePlugin.kt",
            //language=kotlin
            """
            |package sample
            |
            |import org.gradle.api.Plugin
            |import org.gradle.api.Project
            |
            |/** Logs a line. */
            |public class SamplePlugin : Plugin<Project> {
            |    /** Logs a line in [target]. */
            |    override fun apply(target: Project): Unit = target.logger.info("Sample applied.")
            |}
            |""".trimMargin(),
        )

    /**
     * Adds a file of test fixtures in the package `sample`, `Fixture.kt`.
     *
     * @param module the directory of the module the file is in; the root project's by default.
     * @param declarations what the file declares; the documented public class `sample.Fixture` by default.
     * @return the sample with the file.
     */
    fun SampleProject.withFixture(module: String = ".", declarations: String = FIXTURE): SampleProject =
        withFile(
            "$module/src/testFixtures/kotlin/sample/Fixture.kt".removePrefix("./"),
            "package sample\n\n$declarations",
        )

    // A public class with KDoc and its modifiers, as the API reference and the explicit API mode ask.
    //language=kotlin
    private val FIXTURE = """
        |/** A greeter's name in a test. */
        |public class Fixture {
        |    /** The name. */
        |    public val name: String = "fixture"
        |}
        |""".trimMargin()

    /**
     * Adds `sample.Greeter`, a documented public class with one function on its line 7.
     *
     * @param module the directory of the module the class is in; the root project's by default.
     * @return the sample with the file.
     */
    fun SampleProject.withGreeter(module: String = "."): SampleProject =
        withFile(
            "$module/src/main/kotlin/sample/Greeter.kt".removePrefix("./"),
            //language=kotlin
            """
            |package sample
            |
            |/** Greets. */
            |public class Greeter {
            |    /** Greets [name]. */
            |    // The next line is the one the links to the source lead to.
            |    public fun greet(name: String): String = "Hello, " + name
            |}
            |""".trimMargin(),
        )
}
