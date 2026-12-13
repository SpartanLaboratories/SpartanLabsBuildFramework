package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withEcho
import com.spartanlabs.testing.support.base.BaseSamples.withTest
import com.spartanlabs.testing.support.base.BaseSamples.withViolation
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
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

/** Integration tests - the base plugin beside Kotlin Multiplatform. */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class MultiplatformIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var tested: BuildResult
    private lateinit var checked: BuildResult

    @BeforeAll
    fun testAndCheckTheLibrary() {
        workspace = ProjectWorkspace.create("mp").getOrThrow()
        //language=kotlin
        val seam = """
            |kotlin { jvm() }
            |
            |val jvmTest = kotlin.targets["jvm"].compilations["test"]
            |registerTestSetTasks(
            |    jvmTest.output.classesDirs,
            |    files(jvmTest.output.allOutputs, jvmTest.runtimeDependencyFiles),
            |)
            |addTestDependencies("jvmTestImplementation", "jvmTestRuntimeOnly")
            |""".trimMargin()
        val script = BaseSamples.seamScript(BaseSamples.KOTLIN_MULTIPLATFORM, seam)
        workspace.write(
            SampleProject.singleProject(PluginSource.Injected, "sample", script)
                .withEcho("src/commonMain/kotlin").withViolation("src/commonMain/kotlin")
                .withTest("src/jvmTest/kotlin", "com.spartanlabs.testing.gating.SampleGatingTest")
                .withTest("src/jvmTest/kotlin", "com.spartanlabs.testing.component.SampleComponentTest"),
        ).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        tested = build.build("gatingTest")
        checked = build.buildAndFail("check", "--continue")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `a set's task runs the JVM target's tests of the set alone`() {
        assertEquals(TaskOutcome.SUCCESS, tested.task(":gatingTest")?.outcome)
        assertEquals(
            setOf("com.spartanlabs.testing.gating.SampleGatingTest"),
            TestReports.resultClasses(workspace, "gatingTest").getOrThrow(),
        )
    }

    @JUnitTest
    fun `check fails at the JVM compilation's analysis on a violation in the common code`() {
        assertEquals(listOf(":detektMainJvm"), checked.tasks(TaskOutcome.FAILED).map { it.path })
        assertTrue("[SuspendFunSwallowedCancellation]" in checked.output, checked.output)
    }
}
