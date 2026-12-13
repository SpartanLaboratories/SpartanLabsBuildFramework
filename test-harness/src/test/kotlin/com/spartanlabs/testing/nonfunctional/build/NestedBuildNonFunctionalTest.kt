package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
import com.spartanlabs.testing.support.harness.text
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the environment scrub of [NestedBuild], from outside: a Gradle project property that the test
 * JVM's environment sets through an `ORG_GRADLE_PROJECT_*` variable, as a release job's signing key would be set, does
 * not reach a nested build that `build` or `run` starts, through either constructor, while a variable without the prefix
 * does; the same build reads the property when the variable is passed to it, over the value of the workspace's
 * `gradle.properties`, so the first reading is the scrub's doing; and the lines a nested build logs name its directory
 * and its command and no variable.
 *
 * `nonfunctionalTest` plants the variables `ORG_GRADLE_PROJECT_harnessCanary` and `HARNESS_KEPT` in the test JVM's
 * environment. Each nested build runs in a workspace of its own.
 */
class NestedBuildNonFunctionalTest {

    // What the sample prints in the nested build that run starts: the Gradle property harnessCanary under "canary" and
    // the variable HARNESS_KEPT under "kept", each "null" when the build does not see it.
    private fun printed(
        sample: SampleProject = SAMPLE,
        nestedBuild: (ProjectWorkspace) -> NestedBuild = { NestedBuild(it, injectPluginClasspath = false) },
        run: (NestedBuild) -> BuildResult = { it.build("printProperties") },
    ): Map<String, String> =
        ProjectWorkspace.create("canary").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            run(nestedBuild(workspace)).output.lines()
                .filter { it.startsWith("canary=") || it.startsWith("kept=") }
                .associate { it.substringBefore("=") to it.substringAfter("=") }
        }

    // The scrubbed environment and the planted variable alone: no other ORG_GRADLE_PROJECT_ variable reaches the build.
    private fun withThePlantedVariable(build: NestedBuild): BuildResult =
        build.runner("printProperties").withEnvironment(NestedBuild.scrubbedEnvironment() + (CANARY_VARIABLE to "planted")).build()

    @JUnitTest
    fun `a project property planted in the test JVM's environment does not reach a nested build`() {
        assertEquals("planted", System.getenv(CANARY_VARIABLE))

        assertEquals("null", printed().getValue("canary"))
    }

    @JUnitTest
    fun `the same build reads the planted property when its variable is passed to it`() {
        assertEquals("planted", printed(run = { withThePlantedVariable(it) }).getValue("canary"))
    }

    @JUnitTest
    fun `a variable without the prefix reaches a nested build that run starts`() {
        assertEquals(KEPT_VALUE, System.getenv(KEPT_VARIABLE))

        val printed = printed(run = { it.run("printProperties") })

        assertEquals(KEPT_VALUE, printed.getValue("kept"))
        assertEquals("null", printed.getValue("canary"))
    }

    @JUnitTest
    fun `the variable passed back beats the workspace's gradle properties, which the scrubbed build reads`() {
        val sample = SAMPLE.withGradleProperty("harnessCanary", "from-file")

        assertEquals("from-file", printed(sample).getValue("canary"))
        assertEquals("planted", printed(sample, run = { withThePlantedVariable(it) }).getValue("canary"))
    }

    @JUnitTest
    fun `the constructor taking a published plugin source scrubs the environment too`() {
        // A source whose one file repository is never read: the sample requests no plugin, and the source's classpath is
        // not injected.
        val source = PluginSource.Published(
            listOf(FileRepository("unused", URI("file:///unused-repository/"), setOf("invalid.unused"))),
            "1.0",
        )

        val printed = printed(nestedBuild = { NestedBuild(it, source) })

        assertEquals("null", printed.getValue("canary"))
        assertEquals(KEPT_VALUE, printed.getValue("kept"))
    }

    @JUnitTest
    fun `the lines a nested build logs name its directory and command and no variable`() {
        lateinit var directory: Path
        val (_, events) = recordingHarnessLogs {
            printed(
                nestedBuild = { workspace ->
                    directory = workspace.dir
                    NestedBuild(workspace, injectPluginClasspath = false)
                },
            )
        }
        val nested = events.filter { it.formattedMessage.startsWith("nested build in ") }

        assertEquals(2, nested.size, nested.levelsAndMessages().toString())
        assertEquals(Level.INFO to "nested build in $directory: printProperties", nested.levelsAndMessages().first())
        assertEquals(Level.INFO, nested.last().level)
        assertTrue(FINISHED.matches(nested.last().formattedMessage), nested.last().formattedMessage)
        events.map { it.text() }.forEach { text ->
            listOf(KEPT_VALUE, "planted", "harnessCanary").forEach { value -> assertFalse(value in text, text) }
        }
    }

    private companion object {
        const val CANARY_VARIABLE = "ORG_GRADLE_PROJECT_harnessCanary"
        const val KEPT_VARIABLE = "HARNESS_KEPT"
        const val KEPT_VALUE = "harness-kept-value-3T"

        // The second line a nested build logs; its duration varies.
        //language=RegExp
        val FINISHED = Regex("nested build in .+ finished in \\d+ ms: printProperties")

        //language=kotlin
        val SCRIPT = """
            val canary = providers.gradleProperty("harnessCanary")
            val kept = providers.environmentVariable("HARNESS_KEPT")

            tasks.register("printProperties") {
                val canaryValue = canary
                val keptValue = kept
                doLast {
                    println("canary=" + canaryValue.orNull)
                    println("kept=" + keptValue.orNull)
                }
            }
        """.trimIndent() + "\n"

        // After SCRIPT, which it reads when the companion is initialised.
        val SAMPLE: SampleProject = SampleProject.singleProject(PluginSource.Injected, "canary", SCRIPT)
    }
}
