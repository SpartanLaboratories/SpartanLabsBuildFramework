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

/** What the sample libraries of the integration tests are made of. No sample names a plugin's version. */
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
     * The body of a library's build script that publishes to a repository named `local`, the directory
     * `build/repository` of the whole build: its group, `com.example`, its version, [SETTINGS] and the repository.
     *
     * @param version the library's version.
     * @return the script's text after its `plugins` block.
     */
    //language=kotlin
    fun published(version: String): String = """
        |group = "com.example"
        |version = "$version"
        |
        |$SETTINGS
        |publishing {
        |    repositories { maven { name = "local"; url = uri(layout.settingsDirectory.dir("build/repository")) } }
        |}
        |""".trimMargin()

    /**
     * Lines of a library's build script that record that Gradle created the library's task that publishes to the
     * repository `local`, or one of the Maven publish plugin's two tasks for Maven Central: the one that adds the
     * library to the build's upload and the one that makes the upload a release. A task's record is a file in the
     * build's directory `build/created`, named for the task's path, that holds the path; [createdTasks] reads them.
     *
     * The lines print nothing. While Gradle compiles a Kotlin script it replaces the process's standard output, and
     * where two scripts compile at once it can leave it replaced: a line a script prints afterwards reaches no
     * output.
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
        |        val record = layout.settingsDirectory.file("$RECORDS/" + path.replace(':', '_')).asFile
        |        record.parentFile.mkdirs()
        |        record.writeText(path)
        |    }
        |}
        |""".trimMargin()

    /**
     * The tasks that [CREATED]'s lines recorded in the builds that ran in a workspace.
     *
     * @param workspace the workspace of the builds.
     * @return the paths of the tasks that Gradle created in them, such as `:a:prepareMavenCentralPublishing`; none
     *   where no task of [CREATED]'s was created.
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
