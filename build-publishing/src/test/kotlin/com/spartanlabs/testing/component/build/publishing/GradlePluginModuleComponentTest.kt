package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.TestFixturesPublication
import com.spartanlabs.build.publishing.VERIFY_JAVA_FLOOR
import com.spartanlabs.build.publishing.VERIFY_KOTLIN_FLOOR
import com.spartanlabs.build.publishing.VERIFY_NO_LOGGING_BACKEND
import com.spartanlabs.build.publishing.VERIFY_RELEASABLE_METADATA
import com.spartanlabs.build.publishing.VERIFY_TEST_FIXTURES_PUBLICATION
import com.spartanlabs.build.publishing.VerifyReleasableMetadata
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.checksSettings
import com.spartanlabs.testing.support.publishing.declarePlugin
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.generatedPom
import com.spartanlabs.testing.support.publishing.inMemoryPluginModule
import com.spartanlabs.testing.support.publishing.pomSettings
import com.spartanlabs.testing.support.publishing.repositorySettings
import com.spartanlabs.testing.support.publishing.testFixturesSettings
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.GradlePlugin
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.Project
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
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - an evaluated in-memory Gradle plugin module written in Kotlin: Gradle's own publications in every
 * order of the plugins, the files of the module's, the name and the description of each marker's POM, field by field,
 * the rest of that POM, what the script sets or chooses itself, its coordinates among it, what `check` and each
 * publication depend on, and what the release-metadata and the test-fixtures check take.
 */
class GradlePluginModuleComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    // The publishing plugin before Gradle's and after it, since the two act on the publications in that order.
    private val orders = listOf(
        listOf(PluginIds.KOTLIN_JVM, "java-gradle-plugin", PluginIds.PUBLISHING),
        listOf(PluginIds.PUBLISHING, "java-gradle-plugin", PluginIds.KOTLIN_JVM),
    )

    private val allFiles = setOf(null to "jar", "sources" to "jar", "javadoc" to "jar")

    /** A module in each of [orders], evaluated, with what [configure] adds to it. */
    private fun inEachOrder(configure: Project.() -> Unit = {}): List<Project> =
        orders.mapIndexed { index, plugins ->
            inMemoryPluginModule(directory.resolve("$index"), *plugins.toTypedArray()).apply(configure).evaluated()
        }

    private val Project.metadataCheck: VerifyReleasableMetadata
        get() = tasks.getByName(VERIFY_RELEASABLE_METADATA) as VerifyReleasableMetadata

    /** The classifier and extension of each file of the module's own publication. */
    private fun Project.pluginFiles(): Set<Pair<String?, String>> =
        mavenPublications.getByName("pluginMaven").artifacts.map { it.classifier to it.extension }.toSet()

    /** The generated POM of a declaration's marker. */
    private fun Project.markerPom(declaration: String): PomFile = generatedPom("${declaration}PluginMarkerMaven")

    private fun PomFile.texts(vararg paths: String): List<String?> = paths.map(::text)

    private fun PomFile.nameAndDescription(): List<String?> = texts("name", "description")
    //endregion

    //region the publications
    @JUnitTest
    fun `in both orders of the plugins the module has its own publication and a marker for each declared plugin`() {
        inEachOrder { declarePlugin("farewell") }.forEach { project ->
            assertEquals(
                setOf("pluginMaven", "greetingPluginMarkerMaven", "farewellPluginMarkerMaven"),
                project.mavenPublications.names.toSet(),
            )
        }
    }

    @JUnitTest
    fun `in both orders of the plugins the module's publication has the jar, the sources and the API reference`() {
        inEachOrder().forEach { project ->
            assertEquals(allFiles, project.pluginFiles())
            assertTrue("dokkaGeneratePublicationHtml" in project.dependenciesOf("dokkaJavadocJar"))
        }
    }

    @JUnitTest
    fun `the module is published the same beside the JVM library plugin`() {
        val plugins = arrayOf("java-gradle-plugin", PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING)
        val project = inMemoryPluginModule(directory, *plugins).evaluated()

        assertEquals(setOf("pluginMaven", "greetingPluginMarkerMaven"), project.mavenPublications.names.toSet())
        assertEquals(allFiles, project.pluginFiles())
        assertEquals(listOf(project.name, "A sample."), project.markerPom("greeting").nameAndDescription())
    }

    @JUnitTest
    fun `the module's own publication may be customised by the script, by its name`() {
        val project = inMemoryPluginModule(directory)
        project.extensions.getByType(PublishingExtension::class.java).publications
            .create("pluginMaven", MavenPublication::class.java).artifactId = "own"

        project.evaluated()

        assertEquals(setOf("pluginMaven", "greetingPluginMarkerMaven"), project.mavenPublications.names.toSet())
        assertEquals("own", project.mavenPublications.getByName("pluginMaven").artifactId)
        assertEquals(allFiles, project.pluginFiles())
    }

    @JUnitTest
    fun `the jars the script chooses stay`() {
        val project = inMemoryPluginModule(directory)
        project.extensions.getByType(MavenPublishBaseExtension::class.java)
            .configure(GradlePlugin(JavadocJar.None(), SourcesJar.None()))

        assertEquals(setOf(null to "jar"), project.evaluated().pluginFiles())
    }

    @JUnitTest
    fun `the coordinates the script states are the module's, the metadata check's and those a marker leads to`() {
        val projects = inEachOrder {
            extensions.getByType(MavenPublishBaseExtension::class.java).coordinates("org.other", "own", "1.0.3")
        }

        projects.forEach { project ->
            val own = project.mavenPublications.getByName("pluginMaven")
            assertEquals(listOf("org.other", "own", "1.0.3"), listOf(own.groupId, own.artifactId, own.version))
            assertEquals("1.0.3", project.metadataCheck.publishedVersion.get())
            val dependency = project.markerPom("greeting").dependencies().single()
            assertEquals(
                listOf("org.other", "own", "1.0.3"),
                listOf(dependency.groupId, dependency.artifactId, dependency.version),
            )
        }
    }
    //endregion

    //region the name and the description of a marker's POM
    @JUnitTest
    fun `each of a marker's two texts is the declaration's, and the setting's where it states none or a blank one`() {
        val projects = inEachOrder {
            pomSettings.name.set("Module")
            pomSettings.description.set("What the module does.")
            declarePlugin("both") { displayName = "Both"; description = "Has both." }
            declarePlugin("named") { displayName = "Named" }
            declarePlugin("described") { description = "Has a description." }
            declarePlugin("blank") { displayName = " "; description = "" }
        }

        projects.forEach { project ->
            mapOf(
                "both" to listOf("Both", "Has both."),
                "named" to listOf("Named", "What the module does."),
                "described" to listOf("Module", "Has a description."),
                "blank" to listOf("Module", "What the module does."),
                "greeting" to listOf("Module", "What the module does."),
            ).forEach { (declaration, texts) ->
                assertEquals(texts, project.markerPom(declaration).nameAndDescription(), declaration)
            }
        }
    }

    @JUnitTest
    fun `the module's own POM has the settings' name and description, whatever a declaration states`() {
        inEachOrder { declarePlugin("both") { displayName = "Both"; description = "Has both." } }.forEach { project ->
            val pom = project.mavenPublications.getByName("pluginMaven").pom

            assertEquals(listOf(project.name, "A sample."), listOf(pom.name.get(), pom.description.get()))
        }
    }

    @JUnitTest
    fun `a value the script sets on a marker's POM wins, and the other field keeps its own source`() {
        val projects = inEachOrder {
            declarePlugin("both") { displayName = "Both"; description = "Has both." }
            mavenPublications.matching { it.name == "bothPluginMarkerMaven" }
                .configureEach { marker -> marker.pom { it.name.set("Own") } }
        }

        projects.forEach { assertEquals(listOf("Own", "Has both."), it.markerPom("both").nameAndDescription()) }
    }

    @JUnitTest
    fun `a value the script sets for every POM wins over each declaration`() {
        val projects = inEachOrder {
            declarePlugin("both") { displayName = "Both"; description = "Has both." }
            pomSettings.customize { it.name.set("Every") }
            extensions.getByType(MavenPublishBaseExtension::class.java).pom { it.description.set("Of every POM.") }
        }

        projects.forEach { project ->
            listOf("both", "greeting").forEach {
                assertEquals(listOf("Every", "Of every POM."), project.markerPom(it).nameAndDescription(), it)
            }
        }
    }

    @JUnitTest
    fun `with no description anywhere a marker has no POM, and the failure names the setting`() {
        val plugins = arrayOf(PluginIds.KOTLIN_JVM, "java-gradle-plugin", PluginIds.PUBLISHING)
        val project = inMemoryProject(directory, *plugins)
        project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
        project.declarePlugin("plain")
        project.declarePlugin("described") { description = "Has a description." }
        project.evaluated()

        val failure = assertFailsWith<Exception> { project.markerPom("plain") }

        assertEquals(
            "spartanBuild.pom.description has no value. It takes what the library does, in a sentence.",
            // The root cause: Gradle wraps the failure of a property's value.
            generateSequence<Throwable>(failure) { it.cause }.last().message,
        )
        assertEquals("Has a description.", project.markerPom("described").text("description"))
    }
    //endregion

    //region the rest of a marker's POM
    @JUnitTest
    fun `the rest of a marker's POM is the settings', also those set in an afterEvaluate of the script`() {
        val projects = inEachOrder {
            pomSettings.inceptionYear.set("2026")
            afterEvaluate {
                it.pomSettings.name.set("Late")
                it.pomSettings.organization.name.set("Example")
            }
        }

        projects.forEach { project ->
            val pom = project.markerPom("greeting")
            assertEquals(listOf("Late", "A sample."), pom.nameAndDescription())
            assertEquals(
                listOf("https://github.com/SpartanLaboratories/Sample", "2026", "Example"),
                pom.texts("url", "inceptionYear", "organization/name"),
            )
            assertEquals(
                listOf("Apache-2.0", "SpaSinghOut", "https://github.com/SpartanLaboratories/Sample"),
                pom.texts("licenses/license/name", "developers/developer/id", "scm/url"),
            )
        }
    }
    //endregion

    //region the checks
    @JUnitTest
    fun `check generates every POM, the markers' too, and the API reference, and runs the checks`() {
        val expected = setOf(
            "generatePomFileForPluginMavenPublication",
            "generatePomFileForGreetingPluginMarkerMavenPublication",
            "dokkaGeneratePublicationHtml",
            VERIFY_RELEASABLE_METADATA,
            VERIFY_JAVA_FLOOR,
            VERIFY_KOTLIN_FLOOR,
            VERIFY_NO_LOGGING_BACKEND,
            VERIFY_TEST_FIXTURES_PUBLICATION,
        )

        inEachOrder().forEach { project ->
            val check = project.dependenciesOf("check")
            assertTrue(check.containsAll(expected), "$check")
        }
    }

    @JUnitTest
    fun `the metadata check runs before the module's own publication and a marker's, on the module's metadata`() {
        inEachOrder().forEach { project ->
            listOf(
                "publishPluginMavenPublicationToMavenLocal",
                "publishGreetingPluginMarkerMavenPublicationToMavenLocal",
            ).forEach { assertTrue(VERIFY_RELEASABLE_METADATA in project.dependenciesOf(it), it) }
            assertEquals(
                setOf("generateMetadataFileForPluginMavenPublication"),
                project.dependenciesOf(VERIFY_RELEASABLE_METADATA),
            )
        }
    }

    @JUnitTest
    fun `the test-fixtures check runs before the module's own publication and a marker's, on the module's metadata`() {
        inEachOrder { testFixturesSettings.publication.set(TestFixturesPublication.KEPT_OUT) }.forEach { project ->
            listOf(
                "publishPluginMavenPublicationToMavenLocal",
                "publishGreetingPluginMarkerMavenPublicationToMavenLocal",
            ).forEach { assertTrue(VERIFY_TEST_FIXTURES_PUBLICATION in project.dependenciesOf(it), it) }
            assertEquals(
                setOf("generateMetadataFileForPluginMavenPublication"),
                project.dependenciesOf(VERIFY_TEST_FIXTURES_PUBLICATION),
            )
        }
    }

    @JUnitTest
    fun `the metadata check takes the strict pins and no catalog, and never reads the catalog's setting`() {
        val projects = inEachOrder {
            checksSettings().releaseMetadata {
                it.strictPins.put("org.example:core", "1.0.0")
                it.failOnCatalogSnapshots.set(provider<Boolean> { error("the catalog's setting was read") })
            }
        }

        projects.forEach { project ->
            val check = project.metadataCheck
            assertEquals(mapOf("org.example:core" to "1.0.0"), check.strictPins.get())
            assertFalse(check.publishesCatalog.get())
            assertEquals(emptySet(), check.catalog.files)
            // Every input, as Gradle reads them before it runs the task.
            assertTrue("publishesCatalog" in check.inputs.properties)
            assertEquals(listOf("module.json"), check.inputs.files.map { it.name })
        }
    }
    //endregion
}
