package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.harness.configurationCacheProblems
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
 * Non-functional tests - the configuration cache over the resolution report: in a nested build of a two-project sample
 * whose `app` depends on `api` and reports its `runtimeClasspath`, the first run of `:app:resolutionReport` stores an
 * entry, the second reuses it and finds the report up to date, and neither reports a problem.
 *
 * Both runs happen before the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ResolutionReportNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult

    @BeforeAll
    fun runTheReportTwice() {
        workspace = ProjectWorkspace.create("report").getOrThrow()
        workspace.write(SAMPLE).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        first = build.build(":app:resolutionReport")
        second = build.build(":app:resolutionReport")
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
        listOf(first, second).forEach { result -> assertEquals(emptyList(), result.output.configurationCacheProblems(), result.output) }
    }

    @JUnitTest
    fun `the second run found the report up to date`() {
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":app:resolutionReport")?.outcome)
    }

    private companion object {
        val SAMPLE: SampleProject = SampleProject.multiProject(
            PluginSource.Injected,
            "report",
            "",
            mapOf(
                //language=kotlin
                "api" to "plugins {\n    `java-library`\n}\n",
                //language=kotlin
                "app" to "plugins {\n    java\n}\n\ndependencies {\n    implementation(project(\":api\"))\n}\n",
            ),
        ).withResolutionReport(listOf("runtimeClasspath"), buildScript = "app/build.gradle.kts")
    }
}
