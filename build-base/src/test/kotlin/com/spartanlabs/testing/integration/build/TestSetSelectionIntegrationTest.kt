package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withTest
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - which classes each set's task runs in a Kotlin/JVM library with a package suffix: its own set's,
 * below its own suffix, and nothing else; a set with no tests passes; `test` runs every class. The tests run, so the
 * test dependencies the seam adds resolve and work together.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestSetSelectionIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    private val gating = "com.spartanlabs.testing.gating.library.SampleGatingTest"
    private val otherLibrary = "com.spartanlabs.testing.gating.other.OtherGatingTest"
    private val component = "com.spartanlabs.testing.component.library.inner.SampleComponentTest"

    @BeforeAll
    fun runTheSets() {
        workspace = ProjectWorkspace.create("ts").getOrThrow()
        val script = BaseSamples.seamScript(
            BaseSamples.KOTLIN_JVM,
            //language=kotlin
            """spartanBuild { testSets { packageSuffix = "library" } }""" + "\n\n" + BaseSamples.JVM_SEAM,
        )
        val sample = listOf(gating, otherLibrary, component).fold(
            SampleProject.singleProject(PluginSource.Injected, "sample", script),
        ) { project, name -> project.withTest("src/test/kotlin", name) }
        workspace.write(sample).getOrThrow()

        result = NestedBuild(workspace, PluginSource.Injected).build("gatingTest", "componentTest", "e2eTest", "test")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun classesRunBy(task: String): Set<String> = TestReports.resultClasses(workspace, task).getOrThrow()

    @JUnitTest
    fun `a set's task runs the classes below its package and suffix and no other`() {
        assertEquals(setOf(gating), classesRunBy("gatingTest"))
        assertEquals(setOf(component), classesRunBy("componentTest"))
    }

    @JUnitTest
    fun `a set with no tests passes`() {
        assertEquals(TaskOutcome.SUCCESS, result.task(":e2eTest")?.outcome)
    }

    @JUnitTest
    fun `test runs every class`() {
        assertEquals(setOf(gating, otherLibrary, component), classesRunBy("test"))
    }
}
