package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.ApiDocsSettings
import com.spartanlabs.build.publishing.ChecksSettings
import com.spartanlabs.build.publishing.LoggingBackendSettings
import com.spartanlabs.build.publishing.PomSettings
import com.spartanlabs.build.publishing.ReleaseMetadataSettings
import com.spartanlabs.build.publishing.RepositorySettings
import com.spartanlabs.build.publishing.TestFixturesPublication
import com.spartanlabs.build.publishing.TestFixturesSettings
import com.spartanlabs.build.publishing.UmbrellaJarsSettings
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.apiDocsSettings
import com.spartanlabs.testing.support.publishing.checksSettings
import com.spartanlabs.testing.support.publishing.pomSettings
import com.spartanlabs.testing.support.publishing.repositorySettings
import com.spartanlabs.testing.support.publishing.spartanBuild
import com.spartanlabs.testing.support.publishing.testFixturesSettings
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.provider.Provider
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what applying the plugin does to an in-memory project: the plugins it brings and the Kotlin plugin
 * it leaves out, its five blocks of settings with the three blocks inside `checks`, the setting of the test fixtures,
 * which has no default, and the settings nothing reads before the script has run.
 */
class AppliedPluginsComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the plugin brings the base plugin, Dokka and the base of the Maven publish plugin, and no Kotlin plugin`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)

        val brought = listOf(PluginIds.BASE, PluginIds.DOKKA, PluginIds.MAVEN_PUBLISH_BASE)
        assertEquals(brought, brought.filter(project.pluginManager::hasPlugin))
        listOf(PluginIds.KOTLIN_JVM, PluginIds.JVM_LIBRARY, "com.vanniktech.maven.publish").forEach {
            assertFalse(project.pluginManager.hasPlugin(it), it)
        }
    }

    @JUnitTest
    fun `the settings get the five blocks`() {
        val blocks = (inMemoryProject(directory, PluginIds.PUBLISHING).spartanBuild as ExtensionAware).extensions

        assertIs<RepositorySettings>(blocks.getByName("repository"))
        assertIs<PomSettings>(blocks.getByName("pom"))
        assertIs<ApiDocsSettings>(blocks.getByName("apiDocs"))
        val checks = assertIs<ChecksSettings>(blocks.getByName("checks"))
        assertIs<LoggingBackendSettings>(checks.loggingBackend)
        assertIs<ReleaseMetadataSettings>(checks.releaseMetadata)
        assertIs<UmbrellaJarsSettings>(checks.umbrellaJars)
        val testFixtures = assertIs<TestFixturesSettings>(blocks.getByName("testFixtures"))
        assertNull(testFixtures.publication.orNull)
    }

    @JUnitTest
    fun `nothing reads a setting before the script has run`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)
        with(project.repositorySettings) {
            url.set(project.unread())
            sourceRef.set(project.unread())
        }
        with(project.pomSettings) {
            listOf(
                name, description, inceptionYear, license.name, license.url,
                developer.id, developer.name, developer.url, organization.name, organization.url,
            ).forEach { it.set(project.unread()) }
        }
        with(project.apiDocsSettings) {
            footer.set(project.unread())
            styleSheets.setFrom(project.unread())
            assets.setFrom(project.unread())
        }
        with(project.checksSettings()) {
            loggingBackend.enabled.set(project.provider<Boolean> { error("a setting was read") })
            loggingBackend.additionalBarredModules.set(project.provider<Set<String>> { error("a setting was read") })
            releaseMetadata.strictPins.set(project.provider<Map<String, String>> { error("a setting was read") })
            releaseMetadata.failOnCatalogSnapshots.set(project.provider<Boolean> { error("a setting was read") })
            umbrellaJars.modules.set(project.provider<Set<String>> { error("a setting was read") })
        }
        project.testFixturesSettings.publication
            .set(project.provider<TestFixturesPublication> { error("a setting was read") })

        project.pluginManager.apply(PluginIds.KOTLIN_JVM)

        val dokka = project.extensions.getByType(DokkaExtension::class.java)
        assertNotNull(dokka.dokkaSourceSets.findByName("main"))
        assertNotNull(dokka.pluginsConfiguration.findByName("html"))
        assertNotNull(project.tasks.findByName("check"))
    }

    private fun Project.unread(): Provider<String> = provider { error("a setting was read") }
}
