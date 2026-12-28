package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Integration tests - what a library's build script can and cannot say. */
class BuildScriptIntegrationTest {

    // Runs `use` on a nested build of one project with the given script, in a workspace of its own.
    private fun <T> withScript(script: String, use: (NestedBuild) -> T): T =
        ProjectWorkspace.create("bs").getOrThrow().use { workspace ->
            workspace.write(SampleProject.singleProject(PluginSource.Injected, "sample", script)).getOrThrow()
            use(NestedBuild(workspace, PluginSource.Injected))
        }

    private fun assertOutput(expected: String, result: BuildResult) =
        assertTrue(expected in result.output, result.output)

    @JUnitTest
    fun `a script sets every setting through the accessor, and the plugin says what it did at info level`() {
        //language=kotlin
        val body = """
            |spartanBuild {
            |    javaFloor = 17
            |    javaToolchain = 21
            |    kotlinFloor = "2.4.0"
            |    kotlinLanguageVersion = "2.4"
            |    kotlinApiVersion = "2.4"
            |    experimentalMarker = "com.example.ExperimentalExampleApi"
            |    testSets {
            |        packageRoot = "com.example.testing"
            |        packageSuffix = "example"
            |    }
            |    staticAnalysis { configFile = layout.projectDirectory.file("detekt.yml") }
            |}
            |
            |tasks.register("settings") {
            |    val filter = tasks.named<Test>("gatingTest").map { it.filter.includePatterns.toString() }
            |    val floor = spartanBuild.javaFloor
            |    doLast { println("filter=" + filter.get() + " floor=" + floor.get()) }
            |}
            |
            |""".trimMargin() + BaseSamples.JVM_SEAM
        val script = BaseSamples.seamScript(BaseSamples.KOTLIN_JVM, body)

        val result = withScript(script) { it.build("settings", "writeDetektBaselineConfig", "--info") }

        assertOutput("filter=[com.example.testing.gating.example.*] floor=17", result)
        listOf(
            "spartanBuild: base plugin ",
            "spartanBuild: detekt analyses the Kotlin compilations of :",
            "spartanBuild: registered gatingTest, componentTest, integrationTest, deterministicTest, e2eTest, " +
                "nonfunctionalTest, uatTest in :",
            "spartanBuild: added the test dependencies to testImplementation and testRuntimeOnly in :",
            "spartanBuild: wrote the framework's detekt configuration to ",
        ).forEach { assertOutput(it, result) }
    }

    @JUnitTest
    fun `a setting of the outer block does not compile in a nested one`() {
        val blocks = listOf("testSets { javaFloor = 17 }", "staticAnalysis { javaFloor = 17 }")
        val body = blocks.joinToString("\n", "spartanBuild {\n", "\n}") { "    $it" }

        val result = withScript(BaseSamples.script(BaseSamples.KOTLIN_JVM, body)) { it.buildAndFail("help") }

        // Gradle prints each error under the line of the script it is on.
        blocks.forEach { block ->
            //language=RegExp
            val error = Regex(
                Regex.escape(block) + """\s+\^ """ +
                    Regex.escape("'val javaFloor: Property<Int>' cannot be called in this context"),
            )
            assertTrue(error.containsMatchIn(result.output), result.output)
        }
    }

    @JUnitTest
    fun `a call of the target seam does not compile without the opt-in`() {
        //language=kotlin
        val call = """addTestDependencies("testImplementation", "testRuntimeOnly")"""
        val script = "import com.spartanlabs.build.addTestDependencies\n\n" +
            BaseSamples.script(BaseSamples.KOTLIN_JVM, call)

        val result = withScript(script) { it.buildAndFail("help") }

        assertOutput("This is experimental: it may change in a minor release of the build framework", result)
    }

    @JUnitTest
    fun `a package root that is no package name fails a set's task and no other`() {
        val script = BaseSamples.seamScript(
            BaseSamples.KOTLIN_JVM,
            //language=kotlin
            """spartanBuild { testSets { packageRoot = "com.example." } }""" + "\n\n" + BaseSamples.JVM_SEAM,
        )

        val (failed, _) = withScript(script) { it.buildAndFail("gatingTest") to it.build("check") }

        assertOutput("spartanBuild.testSets.packageRoot is not a package name: 'com.example.'.", failed)
    }
}
