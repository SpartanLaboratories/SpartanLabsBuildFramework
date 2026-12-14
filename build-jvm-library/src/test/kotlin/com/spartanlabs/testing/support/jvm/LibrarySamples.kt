package com.spartanlabs.testing.support.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/** What the sample libraries of the integration tests are made of. No sample names a plugin's version. */
internal object LibrarySamples {
    /**
     * A library's build script.
     *
     * @param body what follows the `plugins` block.
     * @param plugins the ids of the plugins applied after the JVM library plugin, in order.
     * @return the script's text.
     */
    fun script(body: String = "", plugins: List<String> = emptyList()): String {
        val applied = (listOf(PluginIds.JVM_LIBRARY) + plugins).joinToString("\n") {
            //language=kotlin
            """|    id("$it")"""
        }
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
     * Adds `sample.Greeter`, a public class whose function `greet` takes a name.
     *
     * @param module the directory of the module the class is in; the root project's by default.
     * @param members further members of the class.
     * @return the sample with the file, in place of an earlier one.
     */
    fun SampleProject.withGreeter(module: String = ".", members: String = ""): SampleProject =
        withFile(
            "$module/src/main/kotlin/sample/Greeter.kt".removePrefix("./"),
            //language=kotlin
            """
            |package sample
            |
            |public class Greeter {
            |    public fun greet(name: String): String = "Hello, " + name
            |$members
            |}
            |""".trimMargin(),
        )
}
