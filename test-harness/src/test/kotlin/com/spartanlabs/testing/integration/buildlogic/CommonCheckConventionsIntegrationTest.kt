package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - `buildframework.common-check` in a nested build of a multiplatform library and its check module,
 * under settings that fail on a project repository: `check` of the check module compiles the library's shared sources
 * for JavaScript, with no Node.js or Yarn task and no warning for the target's missing environment; and once the
 * shared-sources directory is gone, the guard fails the build naming the directory, before any compilation.
 *
 * The sample reaches the conventions through an included copy of `build-logic`. Both builds run before the methods,
 * the library's `src/commonMain` deleted between them.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class CommonCheckConventionsIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var checked: BuildResult
    private lateinit var withoutSources: BuildResult

    @BeforeAll
    fun checkTheSampleTwice() {
        // A short label: the intermediate paths of the Kotlin plugin under the workspace are deep.
        workspace = ProjectWorkspace.create("ck").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(ConventionSamples.commonCheck()).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        checked = build.build(CHECK)
        workspace.resolve("sample-library/src/commonMain").toFile().deleteRecursively()
        withoutSources = build.buildAndFail(CHECK)
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `check compiles the shared sources for JavaScript with no Node or Yarn task, under FAIL_ON_PROJECT_REPOS`() {
        val settings = Files.readString(workspace.resolve("settings.gradle.kts"))
        val paths = checked.tasks.map { it.path }

        assertTrue("repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS" in settings, settings)
        assertEquals(TaskOutcome.SUCCESS, checked.task(":sample-library-commoncheck:verifySharedSources")?.outcome)
        assertEquals(TaskOutcome.SUCCESS, checked.task(":sample-library-commoncheck:compileKotlinJs")?.outcome)
        assertFalse(paths.any { listOf("node", "yarn", "npm").any { word -> word in it.lowercase() } }, paths.toString())
    }

    @JUnitTest
    fun `the Kotlin plugin does not warn that the JavaScript target has no environment`() {
        // The warning's title as Gradle prints it; the id the sample's Gradle properties name is never printed.
        assertFalse("JS Environment Not Selected" in checked.output, checked.output)
    }

    @JUnitTest
    fun `with the shared sources gone the guard fails the build naming the directory`() {
        val directory = workspace.resolve("sample-library/src/commonMain/kotlin")

        assertEquals(TaskOutcome.FAILED, withoutSources.task(":sample-library-commoncheck:verifySharedSources")?.outcome)
        assertNull(withoutSources.task(":sample-library-commoncheck:compileKotlinJs"))
        assertTrue(
            "$directory holds no Kotlin source, so nothing would be compiled for JavaScript" in withoutSources.output,
            withoutSources.output,
        )
    }

    private companion object {
        const val CHECK = ":sample-library-commoncheck:check"
    }
}
