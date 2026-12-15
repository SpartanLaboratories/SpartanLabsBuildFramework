package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.RELEASE_TASK
import com.spartanlabs.build.publishing.UPLOAD_TASK
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.DeploymentValidation
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.ProjectConfigurationException
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.provider.Provider
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.plugins.signing.SigningExtension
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
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the publication of an evaluated in-memory library: the same one in every order of the plugins, its
 * coordinates, its repository and its signature, what `check` generates, also for a publication added to it, an upload
 * that no Gradle property makes a release, what the script sets in `mavenPublishing` and `signing`, and a publication
 * it makes itself.
 */
class PublicationComponentTest {

    @TempDir lateinit var directory: File

    private val generatedByCheck = setOf("generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml")

    private val Project.mavenPublishing: MavenPublishBaseExtension
        get() = extensions.getByType(MavenPublishBaseExtension::class.java)

    private val Project.signing: SigningExtension
        get() = extensions.getByType(SigningExtension::class.java)

    /** The one failure of the project's evaluation. */
    private fun evaluationFailure(project: Project): Throwable =
        assertFailsWith<ProjectConfigurationException> { project.evaluated() }.causes.single()

    /** The classifier and extension of each file of the one publication. */
    private fun Project.publishedFiles(): List<Pair<String?, String>> =
        mavenPublications.single().artifacts.map { it.classifier to it.extension }

    @JUnitTest
    fun `in every order of the plugins the publication has the jar, the sources and the API reference`() {
        val orders = listOf(PluginIds.KOTLIN_JVM, PluginIds.JVM_LIBRARY).flatMap { library ->
            listOf(listOf(library, PluginIds.PUBLISHING), listOf(PluginIds.PUBLISHING, library))
        }

        orders.forEachIndexed { index, plugins ->
            val project = inMemoryProject(directory.resolve("$index"), *plugins.toTypedArray()).evaluated()

            assertEquals(setOf("maven"), project.mavenPublications.names.toSet(), "$plugins")
            val files = setOf(null to "jar", "sources" to "jar", "javadoc" to "jar")
            assertEquals(files, project.publishedFiles().toSet(), "$plugins")
            assertTrue("dokkaGeneratePublicationHtml" in project.dependenciesOf("dokkaJavadocJar"), "$plugins")
            assertEquals(generatedByCheck, generatedByCheck intersect project.dependenciesOf("check"), "$plugins")
        }
    }

    @JUnitTest
    fun `the coordinates are the project's, also when the script sets them after the plugins`() {
        val project = inMemoryLibrary(directory)
        project.group = "com.example"
        project.version = "1.2.3"

        val publication = project.evaluated().mavenPublications.single()

        assertEquals("com.example", publication.groupId)
        assertEquals(project.name, publication.artifactId)
        assertEquals("1.2.3", publication.version)
    }

    @JUnitTest
    fun `the publication goes to Maven Central, and a release version alone needs a signature`() {
        mapOf("1.2.3" to true, "1.2.3-SNAPSHOT" to false).forEach { (version, signed) ->
            val project = inMemoryLibrary(directory.resolve(version))
            project.version = version
            project.evaluated()

            val publishing = setOf("publishMavenPublicationToMavenCentralRepository", "signMavenPublication")
            assertEquals(publishing, publishing intersect project.tasks.names, version)
            assertEquals(signed, project.signing.isRequired, version)
        }
    }

    @JUnitTest
    fun `check generates the POM and the API reference`() {
        val project = inMemoryLibrary(directory).evaluated()

        assertEquals(generatedByCheck, generatedByCheck intersect project.dependenciesOf("check"))
    }

    @JUnitTest
    fun `check generates the POM of a second publication too`() {
        val project = inMemoryLibrary(directory)
        project.extensions.getByType(PublishingExtension::class.java).publications
            .create("second", MavenPublication::class.java)

        val generated = generatedByCheck + "generatePomFileForSecondPublication"
        assertEquals(generated, generated intersect project.evaluated().dependenciesOf("check"))
    }

    @JUnitTest
    fun `no Gradle property makes an upload release, and a release waits for Central's validation`() {
        // In the Gradle user home of the in-memory library, where a machine's own properties would be: the plugin has
        // to ignore them.
        directory.resolve("home").apply(File::mkdirs).resolve("gradle.properties")
            .writeText("mavenCentralAutomaticPublishing=true\nmavenCentralDeploymentValidation=NONE\n")
        val project = inMemoryLibrary(directory).evaluated()

        val release = "enableAutomaticMavenCentralPublishing"
        assertFalse(release in project.dependenciesOf("publishMavenPublicationToMavenCentralRepository"))
        assertTrue(release in project.dependenciesOf("publishAndReleaseToMavenCentral"))
        // Read by its name: the task's type, which declares the property, is internal to the Maven publish plugin.
        val validation = project.tasks.getByName(release).property("validateDeployment") as Provider<*>
        assertEquals(DeploymentValidation.VALIDATED, validation.get())
    }

    @JUnitTest
    fun `the Maven publish plugin has the two tasks the check of an upload looks up`() {
        val names = inMemoryLibrary(directory).evaluated().tasks.names

        assertTrue(UPLOAD_TASK in names, "$names")
        assertTrue(RELEASE_TASK in names, "$names")
    }

    //region what the script sets itself
    @JUnitTest
    fun `coordinates the script states take the place of the project's`() {
        val project = inMemoryLibrary(directory)
        project.group = "com.example"
        project.version = "1.2.3"
        project.mavenPublishing.coordinates("org.example", "other", "2.0")

        val publication = project.evaluated().mavenPublications.single()

        assertEquals(
            listOf("org.example", "other", "2.0"),
            listOf(publication.groupId, publication.artifactId, publication.version),
        )
    }

    @JUnitTest
    fun `a script finds the library's publication in an afterEvaluate of its own`() {
        val project = inMemoryLibrary(directory)
        project.afterEvaluate {
            it.mavenPublications.named("maven") { publication -> publication.artifactId = "other" }
        }

        assertEquals("other", project.evaluated().mavenPublications.single().artifactId)
    }

    @JUnitTest
    fun `a release needs no signature when the script says so`() {
        val project = inMemoryLibrary(directory)
        project.version = "1.2.3"
        project.signing.isRequired = false

        assertFalse(project.evaluated().signing.isRequired)
    }

    @JUnitTest
    fun `a second call for Maven Central or for the signatures fails where the script makes it`() {
        val publishing = inMemoryLibrary(directory).mavenPublishing

        listOf({ publishing.publishToMavenCentral() }, { publishing.signAllPublications() }).forEach { call ->
            val failure = assertFailsWith<IllegalStateException> { call() }
            assertEquals("The value for this property is final and cannot be changed any further.", failure.message)
        }
    }

    @JUnitTest
    fun `a publication the script configures itself stays`() {
        val project = inMemoryLibrary(directory)
        project.mavenPublishing.configure(KotlinJvm(JavadocJar.None(), SourcesJar.None()))

        assertEquals(listOf(null to "jar"), project.evaluated().publishedFiles())
    }

    @JUnitTest
    fun `a publication named maven that the script makes is refused, and the failure names what to use`() {
        val project = inMemoryLibrary(directory)
        project.extensions.getByType(PublishingExtension::class.java).publications
            .create("maven", MavenPublication::class.java)

        val failure = evaluationFailure(project)

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "io.github.spartanlaboratories.build.publishing creates the library's publication 'maven', and the " +
                "module already has one of that name. Remove that one. To choose the jars the library publishes, " +
                "call `mavenPublishing { configure(KotlinJvm(javadocJar, sourcesJar)) }`.",
            failure.message,
        )
    }

    @JUnitTest
    fun `a failure of the script's own while the publication is made stays as it is`() {
        val project = inMemoryLibrary(directory)
        project.mavenPublications.configureEach { throw InvalidUserDataException("The script's own failure.") }

        assertEquals("The script's own failure.", evaluationFailure(project).message)
    }

    @JUnitTest
    fun `a sources jar the script asks Java for changes nothing in the publication`() {
        val project = inMemoryLibrary(directory)
        project.extensions.getByType(JavaPluginExtension::class.java).withSourcesJar()

        val files = project.evaluated().publishedFiles()

        assertEquals(setOf(null to "jar", "sources" to "jar", "javadoc" to "jar"), files.toSet())
        assertEquals(1, files.count { it.first == "sources" }, "$files")
    }
    //endregion
}
