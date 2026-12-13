package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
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
 * Integration tests - `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`
 * in a nested build of an unpublished Kotlin module that declares the integration and nonfunctional sets: each set's
 * task runs and selects its own package alone, `test` is skipped for an empty selection, and the runtime and test
 * runtime classpaths resolve the standard library, JUnit and kotlin-test at the versions the conventions add.
 *
 * The sample reaches the conventions through an included copy of `build-logic`. One nested build runs before the
 * methods, which assert on its result and on the files it left.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class KotlinModuleConventionsIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun runTheSample() {
        // A short label: the Kotlin plugin's intermediate paths under the workspace are deep.
        workspace = ProjectWorkspace.create("km").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(ConventionSamples.kotlinModule()).getOrThrow()
        result = NestedBuild(workspace, injectPluginClasspath = false)
            .build("resolutionReport", "test", "integrationTest", "nonfunctionalTest")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `integrationTest and nonfunctionalTest ran and succeeded`() {
        // Each declared set's own tests also assert that buildframework.nested-build-tests gave its task the two TestKit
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
    fun `test is skipped when the declared sets all start nested builds`() {
        assertEquals(TaskOutcome.SKIPPED, result.task(":test")?.outcome)
        assertEquals(emptySet(), TestReports.resultClasses(workspace, "test").getOrThrow())
    }

    @JUnitTest
    fun `the runtime classpath resolves the Kotlin standard library at the Kotlin plugin's version`() {
        val report = ResolutionReport.read(workspace, "", "runtimeClasspath").getOrThrow()

        assertTrue(report.variants.any { it.module == "org.jetbrains.kotlin:kotlin-stdlib:2.5.0" }, report.variants.toString())
        assertTrue("kotlin-stdlib-2.5.0.jar" in report.files, report.files.toString())
    }

    @JUnitTest
    fun `the test runtime classpath resolves JUnit through the BOM and kotlin-test`() {
        val report = ResolutionReport.read(workspace, "", "testRuntimeClasspath").getOrThrow()
        val modules = report.variants.map { it.module }

        assertTrue("org.junit.jupiter:junit-jupiter:5.14.5" in modules, modules.toString())
        assertTrue("org.jetbrains.kotlin:kotlin-test-junit5:2.5.0" in modules, modules.toString())
        assertTrue(modules.any { it.startsWith("org.junit.platform:junit-platform-launcher:") }, modules.toString())
        assertTrue(
            report.files.any { it.startsWith("junit-platform-launcher-") && it.endsWith(".jar") },
            report.files.toString(),
        )
    }
}
