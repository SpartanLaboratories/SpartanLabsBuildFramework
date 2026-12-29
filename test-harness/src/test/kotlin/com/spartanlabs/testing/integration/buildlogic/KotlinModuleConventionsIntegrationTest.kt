package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.TestReports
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
 * Integration tests - `declareTestSets` and `buildframework.nested-build-tests` on the framework's JVM library plugin,
 * in nested builds of an unpublished Kotlin module that names the integration, nonfunctional and end-to-end sets: the
 * task of each of the first two runs and selects its own package alone, `test` is skipped for an empty selection, and
 * the task of the end-to-end set, which has no test, fails.
 *
 * The sample takes the framework from the release this build runs on, and reaches the convention and the function
 * through an included copy of `build-logic`. Two nested builds run before the methods, which assert on their results
 * and on the files they left.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class KotlinModuleConventionsIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult
    private lateinit var withoutATest: BuildResult

    @BeforeAll
    fun runTheSample() {
        // A short label: the Kotlin plugin's intermediate paths under the workspace are deep.
        workspace = ProjectWorkspace.create("km").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(ConventionSamples.kotlinModule(ConventionSamples.releaseVersion)).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        result = build.build("test", "integrationTest", "nonfunctionalTest")
        withoutATest = build.run("e2eTest")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `integrationTest and nonfunctionalTest ran and succeeded`() {
        // Each of the two sets' own tests also assert that buildframework.nested-build-tests gave its task the two TestKit
        // system properties.
        assertEquals(TaskOutcome.SUCCESS, result.task(":integrationTest")?.outcome)
        assertEquals(TaskOutcome.SUCCESS, result.task(":nonfunctionalTest")?.outcome)
    }

    @JUnitTest
    fun `each set ran its own package alone`() {
        val integration = TestReports.resultClasses(workspace, "integrationTest").getOrThrow()
        val nonfunctional = TestReports.resultClasses(workspace, "nonfunctionalTest").getOrThrow()

        assertEquals(setOf("com.spartanlabs.testing.integration.sample.GreeterIntegrationTest"), integration)
        assertEquals(setOf("com.spartanlabs.testing.nonfunctional.sample.GreeterNonFunctionalTest"), nonfunctional)
        assertFalse("com.spartanlabs.testing.component.sample.GreeterComponentTest" in integration + nonfunctional)
    }

    @JUnitTest
    fun `test is skipped when the named sets all start nested builds`() {
        assertEquals(TaskOutcome.SKIPPED, result.task(":test")?.outcome)
        assertEquals(emptySet(), TestReports.resultClasses(workspace, "test").getOrThrow())
    }

    @JUnitTest
    fun `a named set without a test fails`() {
        assertEquals(TaskOutcome.FAILED, withoutATest.task(":e2eTest")?.outcome, withoutATest.output)
        assertTrue(
            "No tests found for given includes: [com.spartanlabs.testing.e2e.*]" in withoutATest.output,
            withoutATest.output,
        )
    }
}
