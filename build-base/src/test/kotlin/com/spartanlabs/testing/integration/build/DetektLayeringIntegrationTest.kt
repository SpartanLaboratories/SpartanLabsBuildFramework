package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withEcho
import com.spartanlabs.testing.support.base.BaseSamples.withViolation
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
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
 * Integration tests - the library's detekt configuration over the framework's, on a library whose one module, below the
 * root, holds the seeded violation: a file at the root that switches the rule off lets the analysis pass, one that sets
 * another rule does not, and without the file the framework's configuration holds again, `clean` and a reused
 * configuration cache included, also after detekt has written its own default configuration, where the rule is off; a
 * file that a setting names and that does not exist fails the build.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektLayeringIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var switchedOff: BuildResult
    private lateinit var otherRule: BuildResult
    private lateinit var withoutFile: BuildResult
    private lateinit var cleaned: BuildResult
    private lateinit var missingFile: BuildResult

    @BeforeAll
    fun analyseTheLibraryUnderEachConfiguration() {
        workspace = ProjectWorkspace.create("dl").getOrThrow()
        val script = BaseSamples.script(BaseSamples.KOTLIN_JVM)
        workspace.write(
            SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("module" to script))
                .withEcho("module/src/main/kotlin").withViolation("module/src/main/kotlin")
                .withFile(ROOT_FILE, switchOff("coroutines", "SuspendFunSwallowedCancellation")),
        ).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        switchedOff = build.build("detektMain")
        workspace.write(SampleProject.EMPTY.withFile(ROOT_FILE, switchOff("style", "MagicNumber"))).getOrThrow()
        otherRule = build.buildAndFail("detektMain")
        Files.delete(workspace.resolve(ROOT_FILE))
        withoutFile = build.buildAndFail("detektGenerateConfig", "detektMain")
        build.build("clean")
        cleaned = build.buildAndFail("detektGenerateConfig", "detektMain")

        val naming = BaseSamples.script(
            BaseSamples.KOTLIN_JVM,
            //language=kotlin
            """spartanBuild { staticAnalysis { configFile = file("missing.yml") } }""",
        )
        workspace.write(SampleProject.EMPTY.withFile("module/build.gradle.kts", naming)).getOrThrow()
        missingFile = build.buildAndFail("detektMain")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `a module below the root reads the root's file last, so a rule it switches off is off`() {
        assertEquals(TaskOutcome.SUCCESS, switchedOff.task(":module:detektMain")?.outcome)
    }

    @JUnitTest
    fun `the framework's configuration holds where the root's file says nothing, and without the file`() {
        listOf(otherRule, withoutFile).forEach { result ->
            assertTrue("[SuspendFunSwallowedCancellation]" in result.output, result.output)
        }
    }

    @JUnitTest
    fun `the framework's configuration is written again after clean, from the reused configuration cache`() {
        assertTrue("Configuration cache entry reused." in cleaned.output, cleaned.output)
        assertEquals(TaskOutcome.SUCCESS, cleaned.task(":module:writeDetektBaselineConfig")?.outcome)
        assertTrue("[SuspendFunSwallowedCancellation]" in cleaned.output, cleaned.output)
    }

    @JUnitTest
    fun `detekt's default configuration is written beside an analysis and switches no rule off`() {
        listOf(withoutFile, cleaned).forEach { result ->
            assertEquals(TaskOutcome.SUCCESS, result.task(":module:detektGenerateConfig")?.outcome)
            assertTrue("[SuspendFunSwallowedCancellation]" in result.output, result.output)
        }
    }

    @JUnitTest
    fun `a file that a setting names and that does not exist fails the build by its path`() {
        // detekt's own wording, which a new detekt version can change.
        //language=RegExp
        val message = Regex("""path ".*missing\.yml" does not exist\.""")

        assertTrue(message.containsMatchIn(missingFile.output), missingFile.output)
    }

    private companion object {
        const val ROOT_FILE = "config/detekt/detekt.yml"

        //language=yaml
        fun switchOff(ruleSet: String, rule: String): String = """
            |$ruleSet:
            |  $rule:
            |    active: false
            |""".trimMargin()
    }
}
