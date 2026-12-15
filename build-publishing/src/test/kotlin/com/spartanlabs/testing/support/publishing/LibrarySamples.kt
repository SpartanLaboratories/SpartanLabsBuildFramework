package com.spartanlabs.testing.support.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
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
     * Lines of a library's build script that print `<path> created` when Gradle creates the library's task that
     * publishes to the repository `local`, or one of the Maven publish plugin's two tasks for Maven Central: the one
     * that adds the library to the build's upload and the one that makes the upload a release.
     */
    //language=kotlin
    val CREATED: String = """
        |val created = setOf(
        |    "publishMavenPublicationToLocalRepository",
        |    "prepareMavenCentralPublishing",
        |    "enableAutomaticMavenCentralPublishing",
        |)
        |tasks.configureEach { if (name in created) println(path + " created") }
        |""".trimMargin()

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
