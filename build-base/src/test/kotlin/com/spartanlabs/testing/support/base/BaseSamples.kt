package com.spartanlabs.testing.support.base

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/** What the sample builds of the integration tests are made of. No sample names a plugin's version. */
internal object BaseSamples {
    /** A Kotlin/JVM module's plugins: the Kotlin plugin, then the base plugin. */
    val KOTLIN_JVM: List<String> = listOf(PluginIds.KOTLIN_JVM, PluginIds.BASE)

    /** A multiplatform module's plugins: the Kotlin plugin, then the base plugin. */
    val KOTLIN_MULTIPLATFORM: List<String> = listOf(PluginIds.KOTLIN_MULTIPLATFORM, PluginIds.BASE)

    /** The call of the target seam a Kotlin/JVM module's plugin makes. */
    //language=kotlin
    val JVM_SEAM: String = """
        |registerTestSetTasks(sourceSets["test"].output.classesDirs, sourceSets["test"].runtimeClasspath)
        |addTestDependencies("testImplementation", "testRuntimeOnly")
        |""".trimMargin()

    /** A suspend function that detekt's rules have nothing against. */
    //language=kotlin
    private val ECHO = """
        |package sample.a
        |
        |import kotlin.coroutines.resume
        |import kotlin.coroutines.suspendCoroutine
        |
        |suspend fun echo(value: Int): Int = suspendCoroutine { it.resume(value) }
        |""".trimMargin()

    /** The seeded violation: `runCatching` around a suspend call also catches the cancellation. */
    //language=kotlin
    private val SWALLOW = """
        |package sample.b
        |
        |import sample.a.echo
        |
        |suspend fun call(value: Int): Result<Int> = runCatching { echo(value) }
        |""".trimMargin()

    /** The same call with the violation gone. */
    //language=kotlin
    private val PASS = """
        |package sample.b
        |
        |import sample.a.echo
        |
        |suspend fun call(value: Int): Int = echo(value)
        |""".trimMargin()

    /**
     * A build script.
     *
     * @param plugins the ids of its `plugins` block, in order.
     * @param body what follows the block.
     * @return the script's text.
     */
    fun script(plugins: List<String>, body: String = ""): String {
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
     * A build script that calls the target seam, with the opt-in and the imports the call needs.
     *
     * @param plugins the ids of its `plugins` block, in order.
     * @param body what follows the block: the settings and the seam's calls.
     * @return the script's text.
     */
    //language=kotlin
    fun seamScript(plugins: List<String>, body: String): String = """
        |@file:OptIn(ExperimentalSpartanBuildApi::class)
        |
        |import com.spartanlabs.build.ExperimentalSpartanBuildApi
        |import com.spartanlabs.build.addTestDependencies
        |import com.spartanlabs.build.registerTestSetTasks
        |
        |""".trimMargin() + script(plugins, body)

    /**
     * Adds the file of the function the violation calls.
     *
     * @param sourceDirectory the main sources' directory, such as `a/src/main/kotlin`.
     * @return the sample with the file.
     */
    fun SampleProject.withEcho(sourceDirectory: String): SampleProject =
        withFile("$sourceDirectory/sample/a/Echo.kt", ECHO)

    /**
     * Adds the file with the violation.
     *
     * @param sourceDirectory the main sources' directory, such as `b/src/main/kotlin`.
     * @return the sample with the file.
     */
    fun SampleProject.withViolation(sourceDirectory: String): SampleProject =
        withFile("$sourceDirectory/sample/b/Caller.kt", SWALLOW)

    /**
     * Adds the same file with the violation gone.
     *
     * @param sourceDirectory the main sources' directory, such as `b/src/main/kotlin`.
     * @return the sample with the file.
     */
    fun SampleProject.withoutViolation(sourceDirectory: String): SampleProject =
        withFile("$sourceDirectory/sample/b/Caller.kt", PASS)

    /**
     * Adds a test class with one passing test.
     *
     * @param sourceDirectory the test sources' directory, such as `src/test/kotlin`.
     * @param name the class's fully qualified name.
     * @return the sample with the file.
     */
    fun SampleProject.withTest(sourceDirectory: String, name: String): SampleProject =
        withFile(
            "$sourceDirectory/${name.replace('.', '/')}.kt",
            //language=kotlin
            """
            |package ${name.substringBeforeLast('.')}
            |
            |import org.junit.jupiter.api.Test
            |
            |class ${name.substringAfterLast('.')} {
            |    @Test
            |    fun passes() = Unit
            |}
            |""".trimMargin(),
        )
}
