package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.generatedPom
import com.spartanlabs.testing.support.publishing.inMemoryCatalog
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.inMemoryPluginModule
import com.spartanlabs.testing.support.publishing.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - one in-memory module of each kind with the plugin, and no nested build. A Kotlin/JVM library
 * evaluates, and it has one mark of each part of the plugin, its five blocks, the publication with the POM's
 * description, Dokka's link to the source, and the API reference and the floors', release-metadata, logging-backend and
 * test-fixtures checks among the tasks of `check`; and the seven tasks of the published-output checks, by their names.
 * A Gradle plugin module and a version catalog evaluate, each with its publications and its checks, and the module's
 * marker has the settings' description.
 */
class PluginAppliesGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `a Kotlin JVM library with the plugin evaluates, with each part of the plugin there`() {
        val project = inMemoryLibrary(directory).evaluated()

        val blocks = (project.spartanBuild as ExtensionAware).extensions
        listOf("repository", "pom", "apiDocs", "checks", "testFixtures")
            .forEach { assertNotNull(blocks.findByName(it), it) }
        val publications = project.extensions.getByType(PublishingExtension::class.java).publications
        assertEquals("A sample.", (publications.getByName("maven") as MavenPublication).pom.description.get())
        val main = project.extensions.getByType(DokkaExtension::class.java).dokkaSourceSets.getByName("main")
        assertEquals(
            listOf("https://github.com/SpartanLaboratories/Sample/blob/HEAD/src"),
            main.sourceLinks.map { it.remoteUrl.get().toString() },
        )
        val check = project.dependenciesOf("check")
        listOf(
            "dokkaGeneratePublicationHtml",
            "verifyJavaFloor",
            "verifyKotlinFloor",
            "verifyReleasableMetadata",
            "verifyNoLoggingBackend",
            "verifyTestFixturesPublication",
        ).forEach { assertTrue(it in check, it) }
    }

    @JUnitTest
    fun `a Kotlin JVM library with the plugin has the seven checks`() {
        val tasks = inMemoryLibrary(directory).tasks.names

        listOf(
            "verifyJavaFloor",
            "verifyKotlinFloor",
            "verifyNoLoggingBackend",
            "verifyTestFixturesPublication",
            "verifyReleasableMetadata",
            "verifyUmbrellaSourcesJar",
            "verifyUmbrellaJavadocJar",
        ).forEach { assertTrue(it in tasks, it) }
    }

    @JUnitTest
    fun `a Gradle plugin module with the plugin evaluates, with its own publication, a marker and its checks`() {
        val project = inMemoryPluginModule(directory).evaluated()

        assertEquals(setOf("pluginMaven", "greetingPluginMarkerMaven"), project.publicationNames())
        assertEquals("A sample.", project.generatedPom("greetingPluginMarkerMaven").text("description"))
        val check = project.dependenciesOf("check")
        listOf(
            "dokkaGeneratePublicationHtml",
            "verifyJavaFloor",
            "verifyKotlinFloor",
            "verifyReleasableMetadata",
            "verifyNoLoggingBackend",
            "verifyTestFixturesPublication",
        ).forEach { assertTrue(it in check, it) }
    }

    @JUnitTest
    fun `a version catalog with the plugin evaluates, with its publication and its check`() {
        val project = inMemoryCatalog(directory).evaluated()

        assertEquals(setOf("maven"), project.publicationNames())
        assertTrue("verifyReleasableMetadata" in project.dependenciesOf("check"))
        assertEquals(listOf("verifyReleasableMetadata"), project.tasks.names.filter { it.startsWith("verify") })
    }

    private fun Project.publicationNames(): Set<String> =
        extensions.getByType(PublishingExtension::class.java).publications.names.toSet()
}
