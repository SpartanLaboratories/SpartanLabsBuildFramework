package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.spartanBuild
//endregion

//region 2. Intended Function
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
 * Gating tests - one in-memory Kotlin/JVM library with the plugin, and no nested build: it evaluates, and it has one
 * mark of each part of the plugin, its four blocks, the publication with the POM's description, Dokka's link to the
 * source and the API reference among the tasks of `check`.
 */
class PluginAppliesGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `a Kotlin JVM library with the plugin evaluates, with each part of the plugin there`() {
        val project = inMemoryLibrary(directory).evaluated()

        val blocks = (project.spartanBuild as ExtensionAware).extensions
        listOf("repository", "pom", "apiDocs", "checks").forEach { assertNotNull(blocks.findByName(it), it) }
        val publications = project.extensions.getByType(PublishingExtension::class.java).publications
        assertEquals("A sample.", (publications.getByName("maven") as MavenPublication).pom.description.get())
        val main = project.extensions.getByType(DokkaExtension::class.java).dokkaSourceSets.getByName("main")
        assertEquals(
            listOf("https://github.com/SpartanLaboratories/Sample/blob/HEAD/src"),
            main.sourceLinks.map { it.remoteUrl.get().toString() },
        )
        assertTrue("dokkaGeneratePublicationHtml" in project.dependenciesOf("check"))
    }
}
