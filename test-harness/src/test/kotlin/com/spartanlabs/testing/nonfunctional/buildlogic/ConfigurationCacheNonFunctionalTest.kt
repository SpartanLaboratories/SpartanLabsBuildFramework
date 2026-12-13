package com.spartanlabs.testing.nonfunctional.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the configuration cache over `build-logic`'s conventions in a nested build of the unpublished
 * Kotlin module: the first run of `integrationTest` stores an entry, the second reuses it and finds the work up to
 * date, and neither reports a problem.
 *
 * The sample reaches the conventions through an included copy of `build-logic`. Both runs happen before the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConfigurationCacheNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult

    @BeforeAll
    fun runTheSampleTwice() {
        // A short label: the Kotlin plugin's intermediate paths under the workspace are deep.
        workspace = ProjectWorkspace.create("cc").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(ConventionSamples.kotlinModule()).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        first = build.build("integrationTest")
        second = build.build("integrationTest")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the first run stores the configuration cache entry`() {
        assertTrue("Configuration cache entry stored." in first.output, first.output)
    }

    @JUnitTest
    fun `the second run reuses it`() {
        assertTrue("Configuration cache entry reused." in second.output, second.output)
    }

    @JUnitTest
    fun `neither run reports a configuration-cache problem`() {
        listOf(first, second).forEach { result -> assertFalse("problems were found" in result.output, result.output) }
    }

    @JUnitTest
    fun `the second run found the work up to date`() {
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":compileKotlin")?.outcome)
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":integrationTest")?.outcome)
    }
}
