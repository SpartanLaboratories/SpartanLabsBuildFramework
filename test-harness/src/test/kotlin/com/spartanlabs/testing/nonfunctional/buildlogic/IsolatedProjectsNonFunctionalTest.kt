package com.spartanlabs.testing.nonfunctional.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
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
 * Non-functional tests - Gradle's isolated projects over `build-logic`'s conventions, each build run with
 * `-Dorg.gradle.unsafe.isolated-projects=true`: the Gradle plugin module and the multiplatform library publish to their
 * `test` repository; the JavaScript check module, built beside its library, runs `check`; and of the two publishing
 * modules, which hold a signing key, `:a` is published to its `test` repository and `:b` to Maven local in one build,
 * which signs nothing of `:a` and all of `:b`. Every build succeeds and reports no configuration-cache problem.
 *
 * Each sample reaches the conventions through an included copy of `build-logic`, in a workspace of its own, and the
 * Gradle plugin module takes the framework's two plugins from the release this build runs on. All four runs happen
 * before the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class IsolatedProjectsNonFunctionalTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()
    private lateinit var pluginModule: BuildResult
    private lateinit var multiplatformLibrary: BuildResult
    private lateinit var commonCheck: BuildResult
    private lateinit var publishingModules: BuildResult

    @BeforeAll
    fun runTheSamples() {
        // Short labels: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
        pluginModule = buildSample(
            "ip", ConventionSamples.pluginModule(ConventionSamples.releaseVersion), "publishAllPublicationsToTestRepository",
        )
        multiplatformLibrary = buildSample("im", ConventionSamples.multiplatformLibrary(), "publishAllPublicationsToTestRepository")
        commonCheck = buildSample("ic", ConventionSamples.commonCheck(), ":sample-library-commoncheck:check")
        // A key the publishing plugin would sign with, and the release version, at which it requires a signature.
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        val modules = ConventionSamples.publishingModules()
            .withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
            .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE)
        publishingModules = buildSample("is", modules, ":a:publishAllPublicationsToTestRepository", ":b:publishToMavenLocal", "-Pversion=2.0.0") {
            // Makes publishToMavenLocal write to a directory of the workspace, never to the user's own ~/.m2/repository.
            "-Dmaven.repo.local=${it.resolve("m2")}"
        }
    }

    @AfterAll
    fun closeTheWorkspaces() {
        workspaces.forEach(ProjectWorkspace::close)
    }

    private fun buildSample(
        label: String,
        sample: SampleProject,
        vararg args: String,
        inWorkspace: (ProjectWorkspace) -> String? = { null },
    ): BuildResult {
        val workspace = ProjectWorkspace.create(label).getOrThrow().also(workspaces::add)
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(sample).getOrThrow()
        val all = listOfNotNull(*args, inWorkspace(workspace), "-D$ISOLATED_PROJECTS=true")
        return NestedBuild(workspace, injectPluginClasspath = false).build(*all.toTypedArray())
    }

    private fun results(): Map<String, BuildResult> = mapOf(
        "plugin module" to pluginModule,
        "multiplatform library" to multiplatformLibrary,
        "common check" to commonCheck,
        "publishing modules" to publishingModules,
    )

    // The outcomes of a module's signing tasks, by task path.
    private fun BuildResult.signingOutcomes(module: String): Map<String, TaskOutcome> =
        tasks.filter { it.path.startsWith(":$module:sign") }.associate { it.path to it.outcome }

    @JUnitTest
    fun `every build runs with isolated projects on`() {
        // Gradle prints this line only when the property turns isolated projects on.
        results().forEach { (sample, result) -> assertTrue("Isolated Projects is an incubating feature." in result.output, sample) }
    }

    @JUnitTest
    fun `both single-module builds publish to the test repository`() {
        mapOf("plugin module" to pluginModule, "multiplatform library" to multiplatformLibrary).forEach { (sample, result) ->
            assertEquals(TaskOutcome.SUCCESS, result.task(":publishAllPublicationsToTestRepository")?.outcome, sample)
        }
    }

    @JUnitTest
    fun `the check module compiles the shared sources for JavaScript`() {
        assertEquals(TaskOutcome.SUCCESS, commonCheck.task(":sample-library-commoncheck:compileKotlinJs")?.outcome)
    }

    @JUnitTest
    fun `of the two publishing modules, a signs nothing and b signs`() {
        // One task for each of a module's publications, the root module and the JVM module.
        assertEquals(
            mapOf(
                ":a:signKotlinMultiplatformPublication" to TaskOutcome.SKIPPED,
                ":a:signJvmPublication" to TaskOutcome.SKIPPED,
            ),
            publishingModules.signingOutcomes("a"),
        )
        assertEquals(
            mapOf(
                ":b:signKotlinMultiplatformPublication" to TaskOutcome.SUCCESS,
                ":b:signJvmPublication" to TaskOutcome.SUCCESS,
            ),
            publishingModules.signingOutcomes("b"),
        )
    }

    @JUnitTest
    fun `no build reports a configuration-cache problem`() {
        results().forEach { (sample, result) ->
            assertEquals(emptyList(), result.output.configurationCacheProblems(), "$sample: ${result.output}")
        }
    }

    private companion object {
        const val ISOLATED_PROJECTS = "org.gradle.unsafe.isolated-projects"
        const val PASSPHRASE = "throwaway"
    }
}
