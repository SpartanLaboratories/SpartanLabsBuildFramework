package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the logging-backend check in one build of four libraries: `logback-classic`, at the catalog's
 * version, in `implementation` fails and is named; in `testRuntimeOnly` it passes; the Kotlin standard library barred
 * by the library fails; and a library that switched the check off has none in `check`, and its check run by name is
 * skipped.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LoggingBackendCheckIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult
    private lateinit var checkOfOff: BuildResult

    @BeforeAll
    fun runTheChecks() {
        val logback = "\"${CheckSamples.logback()}\""
        val modules = mapOf(
            SHIPPED to LibrarySamples.script(
                LibrarySamples.SETTINGS + CheckSamples.dependency("implementation", logback),
            ),
            IN_TESTS to LibrarySamples.script(
                LibrarySamples.SETTINGS + CheckSamples.dependency("testRuntimeOnly", logback),
            ),
            BARRED to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.STDLIB_BARRED),
            OFF to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.LOGGING_OFF),
        )
        workspace = ProjectWorkspace.create("lb").getOrThrow()
        workspace.write(SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        result = build.run(TASK, "--continue")
        checkOfOff = build.build(":$OFF:check", "--dry-run")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun outcome(module: String): TaskOutcome? = result.task(":$module:$TASK")?.outcome

    @JUnitTest
    fun `logback-classic in implementation fails, and is named`() {
        assertEquals(TaskOutcome.FAILED, outcome(SHIPPED), result.output)
        assertTrue("is the barred module ch.qos.logback:logback-classic" in result.output, result.output)
        assertTrue("Move it to testRuntimeOnly." in result.output, result.output)
    }

    @JUnitTest
    fun `logback-classic in testRuntimeOnly passes`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(IN_TESTS), result.output)
    }

    @JUnitTest
    fun `a module the library bars fails`() {
        assertEquals(TaskOutcome.FAILED, outcome(BARRED), result.output)
        assertTrue("is the barred module org.jetbrains.kotlin:kotlin-stdlib" in result.output, result.output)
    }

    @JUnitTest
    fun `a check switched off is not in check, and run by name is skipped`() {
        assertEquals(TaskOutcome.SKIPPED, outcome(OFF), result.output)
        assertFalse(":$OFF:$TASK" in checkOfOff.output, checkOfOff.output)
        assertTrue(":$OFF:verifyJavaFloor SKIPPED" in checkOfOff.output, checkOfOff.output)
    }

    private companion object {
        const val TASK = "verifyNoLoggingBackend"

        const val SHIPPED = "shipped"
        const val IN_TESTS = "intests"
        const val BARRED = "barred"
        const val OFF = "off"
    }
}
