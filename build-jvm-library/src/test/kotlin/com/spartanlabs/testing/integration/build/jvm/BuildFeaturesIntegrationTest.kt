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
 * Integration tests - Gradle's configuration cache and isolated projects, in a build of two libraries with a marker:
 * the first build stores the cache with no problem, and the second reuses it.
 */
class BuildFeaturesIntegrationTest {

    @JUnitTest
    fun `the plugin works with isolated projects, and the configuration cache is reused`() {
        //language=kotlin
        val library = LibrarySamples.script("""spartanBuild { experimentalMarker = "sample.ExperimentalSampleApi" }""")
        val modules = mapOf("a" to library, "b" to library)
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
        val arguments = arrayOf("check", "gatingTest", "--dry-run", "-Dorg.gradle.unsafe.isolated-projects=true")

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
}
