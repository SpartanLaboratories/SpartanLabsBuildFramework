package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what applying the plugin does to an in-memory project: the plugins it brings, also beside a Kotlin
 * plugin the script applies itself, and the settings it leaves unread.
 */
class AppliedPluginsComponentTest {

    @TempDir lateinit var directory: File

    private val brought = listOf(
        PluginIds.BASE,
        "java-library",
        PluginIds.KOTLIN_JVM,
        PluginIds.API_VALIDATOR,
        PluginIds.DETEKT,
    )

    @JUnitTest
    fun `the plugin brings the base plugin, the Kotlin plugin, the validator and detekt`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        assertEquals(brought, brought.filter(project.pluginManager::hasPlugin))
    }

    @JUnitTest
    fun `a module that applies the Kotlin plugin itself gets the same, before or after`() {
        val before = inMemoryProject(directory.resolve("a"), PluginIds.KOTLIN_JVM, PluginIds.JVM_LIBRARY)
        val after = inMemoryProject(directory.resolve("b"), PluginIds.JVM_LIBRARY, PluginIds.KOTLIN_JVM)

        listOf(before, after).forEach { project ->
            assertEquals(brought, brought.filter(project.pluginManager::hasPlugin))
        }
    }

    @JUnitTest
    fun `applying the plugin reads no setting`() {
        val project = inMemoryProject(directory, PluginIds.BASE)
        val settings = project.spartanBuild
        with(settings) {
            javaFloor.set(project.provider { error("the floor was read") })
            kotlinFloor.set(project.provider { error("the Kotlin floor was read") })
            kotlinLanguageVersion.set(project.provider { error("the language version was read") })
            kotlinApiVersion.set(project.provider { error("the API version was read") })
            experimentalMarker.set(project.provider { error("the marker was read") })
            val noFile = project.provider<File> { error("the analysis' file was read") }
            staticAnalysis.configFile.set(project.layout.file(noFile))
        }

        project.pluginManager.apply(PluginIds.JVM_LIBRARY)

        assertTrue(project.pluginManager.hasPlugin(PluginIds.JVM_LIBRARY))
        // These four are final once read, so setting them fails if the plugin has read them.
        settings.kotlinFloor.set("2.3.0")
        settings.javaToolchain.set(17)
        settings.testSets.packageRoot.set("com.example.testing")
        settings.testSets.packageSuffix.set("example")
    }
}
