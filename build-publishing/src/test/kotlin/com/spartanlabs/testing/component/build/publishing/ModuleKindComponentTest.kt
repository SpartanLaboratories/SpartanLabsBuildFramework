package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.MARKER_SUFFIX
import com.spartanlabs.build.publishing.ModuleKind
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.build.publishing.moduleKind
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryCatalog
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.inMemoryPluginModule
//endregion

//region 2. Intended Function
import org.gradle.api.publish.tasks.GenerateModuleMetadata
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the kind of a module: the one its plugins give it, in every order and as they stand when it is
 * asked for, and the names of publications and tasks it holds, which are those the module gets once its script has run.
 */
class ModuleKindComponentTest {

    @TempDir lateinit var directory: File

    /** Asserts the kind of a module with these plugins, applied in the order given and in the reverse one. */
    private fun assertKind(expected: ModuleKind, vararg plugins: String) {
        listOf(plugins.toList(), plugins.toList().reversed()).forEachIndexed { index, order ->
            val at = directory.resolve("${order.joinToString("-")}-$index")
            val project = inMemoryProject(at, *order.toTypedArray())

            assertEquals(expected, project.pluginManager.moduleKind(), "$order")
        }
    }

    @JUnitTest
    fun `a module with Kotlin alone, and one with no plugin, count as a library`() {
        assertKind(ModuleKind.LIBRARY, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        assertKind(ModuleKind.LIBRARY, PluginIds.PUBLISHING)
        assertKind(ModuleKind.LIBRARY)
    }

    @JUnitTest
    fun `a module with java-gradle-plugin is a Gradle plugin, with Kotlin and without`() {
        assertKind(ModuleKind.GRADLE_PLUGIN, "java-gradle-plugin", PluginIds.KOTLIN_JVM)
        assertKind(ModuleKind.GRADLE_PLUGIN, "java-gradle-plugin", PluginIds.PUBLISHING)
    }

    @JUnitTest
    fun `a module with version-catalog is a catalog, whatever else it applies`() {
        assertKind(ModuleKind.VERSION_CATALOG, "version-catalog", PluginIds.PUBLISHING)
        assertKind(ModuleKind.VERSION_CATALOG, "version-catalog", PluginIds.KOTLIN_JVM)
        assertKind(ModuleKind.VERSION_CATALOG, "version-catalog", "java-gradle-plugin")
    }

    @JUnitTest
    fun `a kind asked for before a plugin is applied is the one after it`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)
        val kind = project.moduleKind()
        assertEquals(ModuleKind.LIBRARY, kind.get())

        project.pluginManager.apply("java-gradle-plugin")
        assertEquals(ModuleKind.GRADLE_PLUGIN, kind.get())

        project.pluginManager.apply("version-catalog")
        assertEquals(ModuleKind.VERSION_CATALOG, kind.get())
    }

    @JUnitTest
    fun `the names a kind holds are those of the module's publication and of the task that writes its metadata`() {
        mapOf(
            ModuleKind.LIBRARY to inMemoryLibrary(directory.resolve("library")),
            ModuleKind.GRADLE_PLUGIN to inMemoryPluginModule(directory.resolve("plugin")),
            ModuleKind.VERSION_CATALOG to inMemoryCatalog(directory.resolve("catalog")),
        ).forEach { (kind, project) ->
            project.evaluated()

            assertEquals(kind, project.pluginManager.moduleKind())
            assertTrue(kind.publication in project.mavenPublications.names, "$kind: ${project.mavenPublications.names}")
            assertIs<GenerateModuleMetadata>(project.tasks.getByName(kind.metadataTask), "$kind")
        }
    }

    @JUnitTest
    fun `the publication of a plugin's marker is named for the declaration and the marker's suffix`() {
        val project = inMemoryPluginModule(directory).evaluated()

        val markers = project.mavenPublications.names - ModuleKind.GRADLE_PLUGIN.publication

        assertEquals(setOf("greeting$MARKER_SUFFIX"), markers.toSet())
    }
}
