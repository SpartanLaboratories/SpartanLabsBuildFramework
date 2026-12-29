package com.spartanlabs.testing.nonfunctional.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.configurationCacheProblems
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the configuration cache over `build-logic`'s conventions in nested builds: of the unpublished
 * Kotlin module, whose first run of `integrationTest` stores an entry and whose second reuses it and finds the work up
 * to date, neither reporting a problem; and of the multiplatform library, whose first run, which publishes to its
 * `test` repository and runs `test` and `componentTest`, stores an entry with the root POM's rewrite and the test sets
 * in place and whose second reuses it, neither reporting a problem; and of the multiplatform library with its check
 * module, whose first `check` of the check module stores an entry with the shared-sources guard in place and whose
 * second reuses it, neither reporting a problem.
 *
 * Each sample reaches the conventions through an included copy of `build-logic`, in a workspace of its own, and the
 * Kotlin module takes the framework's JVM library plugin from the release this build runs on. All six runs happen before
 * the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConfigurationCacheNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult
    private lateinit var multiplatformWorkspace: ProjectWorkspace
    private lateinit var multiplatformFirst: BuildResult
    private lateinit var multiplatformSecond: BuildResult
    private lateinit var commonCheckWorkspace: ProjectWorkspace
    private lateinit var commonCheckFirst: BuildResult
    private lateinit var commonCheckSecond: BuildResult

    @BeforeAll
    fun runTheSampleTwice() {
        // A short label: the Kotlin plugin's intermediate paths under the workspace are deep.
        workspace = ProjectWorkspace.create("cc").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(ConventionSamples.kotlinModule(ConventionSamples.releaseVersion)).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        first = build.build("integrationTest")
        second = build.build("integrationTest")

        multiplatformWorkspace = ProjectWorkspace.create("cm").getOrThrow()
        BuildLogicSource.copyInto(multiplatformWorkspace).getOrThrow()
        multiplatformWorkspace.write(ConventionSamples.multiplatformLibrary()).getOrThrow()
        val multiplatformBuild = NestedBuild(multiplatformWorkspace, injectPluginClasspath = false)

        multiplatformFirst = multiplatformBuild.build("publishAllPublicationsToTestRepository", "test", "componentTest")
        multiplatformSecond = multiplatformBuild.build("publishAllPublicationsToTestRepository", "test", "componentTest")

        commonCheckWorkspace = ProjectWorkspace.create("cj").getOrThrow()
        BuildLogicSource.copyInto(commonCheckWorkspace).getOrThrow()
        commonCheckWorkspace.write(ConventionSamples.commonCheck()).getOrThrow()
        val commonCheckBuild = NestedBuild(commonCheckWorkspace, injectPluginClasspath = false)

        commonCheckFirst = commonCheckBuild.build(":sample-library-commoncheck:check")
        commonCheckSecond = commonCheckBuild.build(":sample-library-commoncheck:check")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::workspace.isInitialized) workspace.close()
        if (::multiplatformWorkspace.isInitialized) multiplatformWorkspace.close()
        if (::commonCheckWorkspace.isInitialized) commonCheckWorkspace.close()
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
        listOf(first, second).forEach { result -> assertEquals(emptyList(), result.output.configurationCacheProblems(), result.output) }
    }

    @JUnitTest
    fun `the second run found the work up to date`() {
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":compileKotlin")?.outcome)
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":integrationTest")?.outcome)
    }

    @JUnitTest
    fun `the multiplatform library's first run stores the configuration cache and the second reuses it`() {
        assertTrue("Configuration cache entry stored." in multiplatformFirst.output, multiplatformFirst.output)
        assertTrue("Configuration cache entry reused." in multiplatformSecond.output, multiplatformSecond.output)
        listOf(multiplatformFirst, multiplatformSecond).forEach { result ->
            assertEquals(emptyList(), result.output.configurationCacheProblems(), result.output)
        }
    }

    @JUnitTest
    fun `the check module's first check stores the configuration cache and the second reuses it`() {
        assertTrue("Configuration cache entry stored." in commonCheckFirst.output, commonCheckFirst.output)
        assertTrue("Configuration cache entry reused." in commonCheckSecond.output, commonCheckSecond.output)
        listOf(commonCheckFirst, commonCheckSecond).forEach { result ->
            assertEquals(emptyList(), result.output.configurationCacheProblems(), result.output)
        }
    }
}
