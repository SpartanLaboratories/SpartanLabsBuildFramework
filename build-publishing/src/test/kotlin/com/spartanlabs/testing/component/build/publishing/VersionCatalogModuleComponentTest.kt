package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.generatedPom
import com.spartanlabs.testing.support.publishing.inMemoryCatalog
import com.spartanlabs.testing.support.publishing.pomSettings
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.VersionCatalog
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.ProjectConfigurationException
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - an evaluated in-memory version catalog, without Kotlin and with it: its one publication and the
 * file it holds, its POM, and what the script chooses or makes itself.
 */
class VersionCatalogModuleComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    // A catalog alone, and one that has Kotlin for its tests, each in both orders of the plugins.
    private val pluginSets = listOf(
        listOf("version-catalog", PluginIds.PUBLISHING),
        listOf(PluginIds.PUBLISHING, "version-catalog"),
        listOf(PluginIds.KOTLIN_JVM, "version-catalog", PluginIds.PUBLISHING),
        listOf(PluginIds.PUBLISHING, "version-catalog", PluginIds.KOTLIN_JVM),
    )

    /** The classifier and extension of each file of the one publication, `maven`. */
    private fun Project.publishedFiles(): List<Pair<String?, String>> {
        assertEquals(setOf("maven"), mavenPublications.names.toSet())
        return mavenPublications.getByName("maven").artifacts.map { it.classifier to it.extension }
    }

    private fun forEachPluginSet(configure: Project.() -> Unit = {}, assertion: (Project, String) -> Unit) {
        pluginSets.forEachIndexed { index, plugins ->
            val project = inMemoryCatalog(directory.resolve("$index"), *plugins.toTypedArray()).apply(configure)
            assertion(project, "$plugins")
        }
    }
    //endregion

    //region the publication
    @JUnitTest
    fun `with Kotlin and without, a catalog publishes its TOML file alone`() {
        forEachPluginSet { project, plugins ->
            assertEquals(listOf<Pair<String?, String>>(null to "toml"), project.evaluated().publishedFiles(), plugins)
        }
    }

    @JUnitTest
    fun `the form the script chooses itself stays`() {
        val chosen: Project.() -> Unit = {
            extensions.getByType(MavenPublishBaseExtension::class.java).configure(VersionCatalog())
        }

        forEachPluginSet(chosen) { project, plugins ->
            assertEquals(listOf<Pair<String?, String>>(null to "toml"), project.evaluated().publishedFiles(), plugins)
        }
    }

    @JUnitTest
    fun `a publication named maven that the script makes is refused, and the failure names a version catalog`() {
        val made: Project.() -> Unit = {
            extensions.getByType(PublishingExtension::class.java).publications
                .create("maven", MavenPublication::class.java)
        }

        forEachPluginSet(made) { project, plugins ->
            val failure = assertFailsWith<ProjectConfigurationException>(plugins) { project.evaluated() }

            val cause = failure.causes.single()
            assertIs<InvalidUserDataException>(cause, plugins)
            assertEquals(
                "io.github.spartanlaboratories.build.publishing creates the version catalog's publication 'maven', " +
                    "and the module already has one of that name. Remove that one.",
                cause.message,
                plugins,
            )
        }
    }
    //endregion

    //region the POM
    @JUnitTest
    fun `the POM's entries are the settings'`() {
        forEachPluginSet({ pomSettings.name.set("Sample") }) { project, plugins ->
            val pom = project.evaluated().generatedPom("maven")

            assertEquals(
                listOf("Sample", "A sample.", "https://github.com/SpartanLaboratories/Sample", "Apache-2.0", "toml"),
                listOf("name", "description", "url", "licenses/license/name", "packaging").map(pom::text),
                plugins,
            )
        }
    }
    //endregion
}
