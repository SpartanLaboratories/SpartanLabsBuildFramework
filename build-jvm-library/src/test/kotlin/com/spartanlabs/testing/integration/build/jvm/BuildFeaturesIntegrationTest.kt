package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.jvm.LibrarySamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - Gradle's configuration cache and isolated projects. In a build of two libraries with a marker,
 * the first build stores the cache with no problem, and the second reuses it. In a library with a project below it, the
 * root project or another, a build with isolated projects fails, and its output says why and what to do.
 */
class BuildFeaturesIntegrationTest {

    @JUnitTest
    fun `the plugin works with isolated projects, and the configuration cache is reused`() {
        //language=kotlin
        val library = LibrarySamples.script("""spartanBuild { experimentalMarker = "sample.ExperimentalSampleApi" }""")
        val modules = mapOf("a" to library, "b" to library)
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
        val arguments = arrayOf("check", "gatingTest", "--dry-run", ISOLATED)

        val (first, second) = ProjectWorkspace.create("bf").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            val build = NestedBuild(workspace, PluginSource.Injected)
            build.build(*arguments).output to build.build(*arguments).output
        }

        listOf("Isolated Projects is an incubating feature.", "Configuration cache entry stored.").forEach {
            assertTrue(it in first, first)
        }
        assertFalse("problem" in first, first)
        assertTrue("Configuration cache entry reused." in second, second)
    }

    @JUnitTest
    fun `with isolated projects, a root library with a project below it is told what to do`() {
        val modules = mapOf("plain" to "")
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", LibrarySamples.script(), modules)
        val message = messageFor("root project 'sample'")

        ProjectWorkspace.create("bf").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            val build = NestedBuild(workspace, PluginSource.Injected)

            val output = build.buildAndFail("help", ISOLATED).output
            assertTrue("> $message" in output, output)
            // Gradle's own message, which stays as the cause.
            assertTrue(
                "Project ':' cannot access 'Project.configurations' functionality on subprojects" in output,
                output,
            )
            // Without isolated projects, and where Gradle is told to ignore the violations, the same build passes.
            build.build("help")
            build.build("help", ISOLATED, IGNORE)
        }
    }

    @JUnitTest
    fun `with isolated projects, a library below the root with a project below it is told what to do`() {
        val settings = SampleProject.settings(PluginSource.Injected, "sample", listOf("core", "core:extra"))
        val sample = SampleProject.EMPTY
            .withFile(SampleProject.SETTINGS_FILE, settings)
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, SampleProject.GRADLE_PROPERTIES)
            .withFile("core/${SampleProject.BUILD_SCRIPT_FILE}", LibrarySamples.script())
            .withFile("core/extra/${SampleProject.BUILD_SCRIPT_FILE}")

        val output = ProjectWorkspace.create("bf").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).buildAndFail("help", ISOLATED).output
        }

        assertTrue("> ${messageFor("project ':core'")}" in output, output)
    }

    private fun messageFor(project: String): String =
        "build-jvm-library cannot be applied to $project with Gradle's isolated projects while it has projects below " +
            "it: the binary-compatibility validator it applies configures each of them. Move the library into a " +
            "module of its own with no project below it, or turn isolated projects off."

    private companion object {
        const val ISOLATED = "-Dorg.gradle.unsafe.isolated-projects=true"

        /** Lets a build with isolated projects pass in spite of its violations. */
        const val IGNORE = "-Dorg.gradle.unsafe.isolated-projects.dangerously-ignore-problems=true"
    }
}
