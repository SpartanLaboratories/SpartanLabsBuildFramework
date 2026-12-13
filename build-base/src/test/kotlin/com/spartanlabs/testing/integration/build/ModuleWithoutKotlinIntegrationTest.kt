package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
//endregion

/**
 * Integration tests - the base plugin in a build that has no Kotlin Gradle plugin at all, as a version-catalog module
 * or a plugin that brings no Kotlin target gives it: it applies, and adds no detekt task.
 */
class ModuleWithoutKotlinIntegrationTest {

    private val injectedClasspath: List<File>
        get() {
            val stream = javaClass.classLoader.getResourceAsStream("plugin-under-test-metadata.properties")
            val metadata = Properties().apply { checkNotNull(stream).use(::load) }
            return metadata.getProperty("implementation-classpath").split(File.pathSeparator).map(::File)
        }

    // The injected class path with the Kotlin Gradle plugin's files taken out.
    private fun classpathWithoutKotlin(): List<File> {
        val injected = injectedClasspath
        val remaining = injected.filterNot { "org.jetbrains.kotlin" in it.path }
        assertTrue(remaining.size < injected.size, "nothing was taken out of $injected")
        assertEquals(emptyList(), remaining.map { it.name }.filter { it.startsWith("kotlin-gradle-plugin") })
        return remaining
    }

    @ParameterizedTest
    @ValueSource(strings = ["base", "java-library", "version-catalog"])
    fun `the plugin applies beside a plugin that brings no Kotlin, and adds no detekt task`(plugin: String) {
        //language=kotlin
        val script = BaseSamples.script(listOf(plugin, PluginIds.BASE), "spartanBuild { javaFloor = 17 }")

        val output = ProjectWorkspace.create("nk").getOrThrow().use { workspace ->
            workspace.write(SampleProject.singleProject(PluginSource.Injected, "sample", script)).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).runner("tasks", "--all")
                .withPluginClasspath(classpathWithoutKotlin()).build().output
        }

        assertTrue("BUILD SUCCESSFUL" in output, output)
        assertFalse("detekt" in output.lowercase(), output)
    }
}
