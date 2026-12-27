package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.LoggingBackendSettings
import com.spartanlabs.build.publishing.ReleaseMetadataSettings
import com.spartanlabs.build.publishing.UmbrellaJarsSettings
import com.spartanlabs.build.publishing.VerifyNoLoggingBackend
import com.spartanlabs.build.publishing.VerifyReleasableMetadata
import com.spartanlabs.build.publishing.VerifyUmbrellaSourcesJar
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.checksSettings
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Provider
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the block `checks` of an in-memory project with the plugin: its three blocks and their defaults,
 * the `Action` methods that run at once, settings set after the plugins, which the checks read, and settings that
 * nothing reads while the plugins are applied.
 */
class ChecksSettingsComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the logging-backend check and the rule for a catalog are on and every collection is empty by default`() {
        val checks = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING).checksSettings()

        assertEquals(true, checks.loggingBackend.enabled.get())
        assertEquals(emptySet(), checks.loggingBackend.additionalBarredModules.get())
        assertEquals(emptyMap(), checks.releaseMetadata.strictPins.get())
        assertEquals(true, checks.releaseMetadata.failOnCatalogSnapshots.get())
        assertEquals(emptySet(), checks.umbrellaJars.modules.get())
    }

    @JUnitTest
    fun `each Action method runs its action at once on its block`() {
        val checks = inMemoryProject(directory, PluginIds.PUBLISHING).checksSettings()
        val seen = mutableListOf<Any>()

        checks.loggingBackend { seen += it }
        checks.releaseMetadata { seen += it }
        checks.umbrellaJars { seen += it }

        assertEquals(3, seen.size)
        assertSame(checks.loggingBackend, seen[0] as LoggingBackendSettings)
        assertSame(checks.releaseMetadata, seen[1] as ReleaseMetadataSettings)
        assertSame(checks.umbrellaJars, seen[2] as UmbrellaJarsSettings)
    }

    @JUnitTest
    fun `a setting set after the plugins is the one the checks read`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val checks = project.checksSettings()

        checks.loggingBackend {
            it.enabled.set(false)
            it.additionalBarredModules.add("org.example:backend")
        }
        checks.releaseMetadata { it.strictPins.put("org.example:core", "1.0.0") }
        checks.umbrellaJars { it.modules.addAll("core", "stats") }

        assertEquals(false, checks.loggingBackend.enabled.get())
        assertEquals(setOf("org.example:backend"), checks.loggingBackend.additionalBarredModules.get())
        assertEquals(mapOf("org.example:core" to "1.0.0"), checks.releaseMetadata.strictPins.get())
        assertEquals(setOf("core", "stats"), checks.umbrellaJars.modules.get())
        val tasks = project.tasks
        assertEquals(
            setOf("org.example:backend"),
            (tasks.getByName("verifyNoLoggingBackend") as VerifyNoLoggingBackend).additionalBarredModules.get(),
        )
        assertEquals(
            mapOf("org.example:core" to "1.0.0"),
            (tasks.getByName("verifyReleasableMetadata") as VerifyReleasableMetadata).strictPins.get(),
        )
        assertEquals(
            setOf("core", "stats"),
            (tasks.getByName("verifyUmbrellaSourcesJar") as VerifyUmbrellaSourcesJar).modules.get(),
        )
    }

    @JUnitTest
    fun `no setting of checks is read while the plugins are applied`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)
        with(project.checksSettings()) {
            loggingBackend.enabled.set(project.unread<Boolean>())
            loggingBackend.additionalBarredModules.set(project.unread<Set<String>>())
            releaseMetadata.strictPins.set(project.unread<Map<String, String>>())
            releaseMetadata.failOnCatalogSnapshots.set(project.unread<Boolean>())
            umbrellaJars.modules.set(project.unread<Set<String>>())
        }

        project.pluginManager.apply(PluginIds.KOTLIN_JVM)

        assertTrue(project.tasks.names.isNotEmpty())
    }

    private fun <T : Any> Project.unread(): Provider<T> = provider<T> { error("a setting was read") }
}
