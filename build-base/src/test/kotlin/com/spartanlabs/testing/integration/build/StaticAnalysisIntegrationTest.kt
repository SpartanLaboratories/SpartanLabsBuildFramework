package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withEcho
import com.spartanlabs.testing.support.base.BaseSamples.withViolation
import com.spartanlabs.testing.support.base.BaseSamples.withoutViolation
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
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
 * Integration tests - the seeded violation: a library whose module `b` swallows the cancellation of a suspend function
 * of module `a` fails `check` at the analysis of `b`'s compilation, and passes once the violation is gone.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class StaticAnalysisIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var plain: BuildResult
    private lateinit var seeded: BuildResult
    private lateinit var corrected: BuildResult

    @BeforeAll
    fun checkTheLibraryWithAndWithoutTheViolation() {
        workspace = ProjectWorkspace.create("sa").getOrThrow()
        val modules = mapOf(
            "a" to BaseSamples.script(BaseSamples.KOTLIN_JVM),
            //language=kotlin
            "b" to BaseSamples.script(BaseSamples.KOTLIN_JVM, """dependencies { implementation(project(":a")) }"""),
        )
        workspace.write(
            SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
                .withEcho("a/src/main/kotlin").withViolation("b/src/main/kotlin"),
        ).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        plain = build.build("detekt")
        seeded = build.buildAndFail("check", "--continue")
        workspace.write(SampleProject.EMPTY.withoutViolation("b/src/main/kotlin")).getOrThrow()
        corrected = build.build("check", "--continue")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the plain detekt task has no classpath and finds nothing`() {
        assertEquals(TaskOutcome.SUCCESS, plain.task(":b:detekt")?.outcome)
    }

    @JUnitTest
    fun `check fails at the analysis of the compilation alone, on the swallowed cancellation alone`() {
        assertEquals(listOf(":b:detektMain"), seeded.tasks(TaskOutcome.FAILED).map { it.path })
        assertTrue("[SuspendFunSwallowedCancellation]" in seeded.output, seeded.output)
        assertTrue("Analysis failed with 1 issues." in seeded.output, seeded.output)
    }

    @JUnitTest
    fun `check passes once the violation is gone, from the reused configuration cache`() {
        assertEquals(TaskOutcome.SUCCESS, corrected.task(":b:detektMain")?.outcome)
        assertTrue("Configuration cache entry reused." in corrected.output, corrected.output)
    }
}
