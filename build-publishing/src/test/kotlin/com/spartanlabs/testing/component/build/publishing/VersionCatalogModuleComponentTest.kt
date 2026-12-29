package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.publishing.TestFixturesPublication
import com.spartanlabs.build.publishing.VERIFY_JAVA_FLOOR
import com.spartanlabs.build.publishing.VERIFY_KOTLIN_FLOOR
import com.spartanlabs.build.publishing.VERIFY_NO_LOGGING_BACKEND
import com.spartanlabs.build.publishing.VERIFY_RELEASABLE_METADATA
import com.spartanlabs.build.publishing.VERIFY_TEST_FIXTURES_PUBLICATION
import com.spartanlabs.build.publishing.VERIFY_UMBRELLA_JAVADOC_JAR
import com.spartanlabs.build.publishing.VERIFY_UMBRELLA_SOURCES_JAR
import com.spartanlabs.build.publishing.VerifyReleasableMetadata
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.apiDocsSettings
import com.spartanlabs.testing.support.publishing.checksSettings
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.generatedPom
import com.spartanlabs.testing.support.publishing.inMemoryCatalog
import com.spartanlabs.testing.support.publishing.pomSettings
import com.spartanlabs.testing.support.publishing.skipReason
import com.spartanlabs.testing.support.publishing.spartanBuild
import com.spartanlabs.testing.support.publishing.testFixturesSettings
import com.spartanlabs.testing.support.publishing.trueFromValueSource
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.VersionCatalog
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.ProjectConfigurationException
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
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - an evaluated in-memory version catalog, without Kotlin and with it: its one publication and the
 * file it holds, its POM, what the script chooses or makes itself, what `check` depends on, the API reference, which is
 * off, the checks of the jar and of the test fixtures, which are off too, and what the release-metadata check takes.
 */
class VersionCatalogModuleComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    // A catalog alone, and one with Kotlin for its tests, with which the tasks of the jar's checks and of the
    // test-fixtures check exist too, each in both orders of the plugins.
    private val pluginSets = listOf(
        listOf("version-catalog", PluginIds.PUBLISHING),
        listOf(PluginIds.PUBLISHING, "version-catalog"),
        listOf(PluginIds.KOTLIN_JVM, "version-catalog", PluginIds.PUBLISHING),
        listOf(PluginIds.PUBLISHING, "version-catalog", PluginIds.KOTLIN_JVM),
    )

    private val kotlinChecks = setOf(
        VERIFY_JAVA_FLOOR,
        VERIFY_KOTLIN_FLOOR,
        VERIFY_NO_LOGGING_BACKEND,
        VERIFY_TEST_FIXTURES_PUBLICATION,
        VERIFY_UMBRELLA_SOURCES_JAR,
        VERIFY_UMBRELLA_JAVADOC_JAR,
    )

    private val Project.metadataCheck: VerifyReleasableMetadata
        get() = tasks.getByName(VERIFY_RELEASABLE_METADATA) as VerifyReleasableMetadata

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

    //region check and the API reference
    @JUnitTest
    fun `check runs the metadata check and generates the POM, and generates no API reference`() {
        forEachPluginSet { project, plugins ->
            val check = project.evaluated().dependenciesOf("check")

            assertTrue(VERIFY_RELEASABLE_METADATA in check, "$plugins: $check")
            assertTrue("generatePomFileForMavenPublication" in check, "$plugins: $check")
            assertFalse(API_REFERENCE in check, "$plugins: $check")
        }
    }

    @JUnitTest
    fun `Dokka's publication is off, so its task is skipped and no footer is needed`() {
        forEachPluginSet { project, plugins ->
            project.evaluated()

            assertNull(project.apiDocsSettings.footer.orNull, plugins)
            assertFalse(project.htmlPublicationEnabled(), plugins)
            assertEquals("publication must be enabled", project.tasks.getByName(API_REFERENCE).skipReason(), plugins)
        }
    }

    @JUnitTest
    fun `Dokka's publication is on again where the script turns it on`() {
        val turnedOn: Project.() -> Unit = {
            extensions.getByType(DokkaExtension::class.java).dokkaPublications.getByName("html").enabled.set(true)
        }

        forEachPluginSet(turnedOn) { project, plugins ->
            assertTrue(project.evaluated().htmlPublicationEnabled(), plugins)
            assertNull(project.tasks.getByName(API_REFERENCE).skipReason(), plugins)
        }
    }

    private fun Project.htmlPublicationEnabled(): Boolean =
        extensions.getByType(DokkaExtension::class.java).dokkaPublications.getByName("html").enabled.get()
    //endregion

    //region the checks
    @JUnitTest
    fun `with Kotlin the checks that come with it are out of check, skipped for want of a jar, and build no input`() {
        // Each check's own setting is on, so the kind alone switches it off.
        val switchedOn: Project.() -> Unit = {
            checksSettings().umbrellaJars { it.modules.add("core") }
            spartanBuild.kotlinFloor.set("2.3.0")
            testFixturesSettings.publication.set(TestFixturesPublication.KEPT_OUT)
        }

        forEachPluginSet(switchedOn) { project, plugins ->
            project.evaluated()

            val present = kotlinChecks.filter { it in project.tasks.names }.toSet()
            assertEquals(if (PluginIds.KOTLIN_JVM in plugins) kotlinChecks else emptySet(), present, plugins)
            assertEquals(emptySet(), present intersect project.dependenciesOf("check"), plugins)
            present.forEach {
                assertEquals("the module publishes a jar", project.tasks.getByName(it).skipReason(), "$plugins: $it")
                assertEquals(emptySet(), project.dependenciesOf(it), "$plugins: $it")
            }
            val beforeThePublication = project.dependenciesOf("publishMavenPublicationToMavenLocal")
            assertTrue(VERIFY_RELEASABLE_METADATA in beforeThePublication, "$plugins: $beforeThePublication")
            assertFalse(VERIFY_TEST_FIXTURES_PUBLICATION in beforeThePublication, "$plugins: $beforeThePublication")
        }
    }

    @JUnitTest
    fun `with its setting unset too, the test-fixtures check is still skipped for want of a jar`() {
        val project = inMemoryCatalog(directory, PluginIds.KOTLIN_JVM, "version-catalog", PluginIds.PUBLISHING)

        assertEquals(
            "the module publishes a jar",
            project.evaluated().tasks.getByName(VERIFY_TEST_FIXTURES_PUBLICATION).skipReason(),
        )
    }

    @OptIn(ExperimentalSpartanBuildApi::class)
    @JUnitTest
    fun `with test fixtures published on purpose, the files are the same and the checks are still off`() {
        listOf(
            listOf(PluginIds.KOTLIN_JVM, "java-test-fixtures", "version-catalog", PluginIds.PUBLISHING),
            listOf(PluginIds.PUBLISHING, "version-catalog", "java-test-fixtures", PluginIds.KOTLIN_JVM),
        ).forEachIndexed { index, plugins ->
            val project = inMemoryCatalog(directory.resolve("$index"), *plugins.toTypedArray())
            // The Kotlin floor's check has inputs only with a floor.
            project.spartanBuild.kotlinFloor.set("2.3.0")
            project.testFixturesSettings.publication.set(TestFixturesPublication.PUBLISHED)

            val files = project.evaluated().publishedFiles()
            assertEquals(listOf<Pair<String?, String>>(null to "toml"), files, "$plugins")
            assertFalse(VERIFY_TEST_FIXTURES_PUBLICATION in project.dependenciesOf("check"), "$plugins")
            val skipReason = project.tasks.getByName(VERIFY_TEST_FIXTURES_PUBLICATION).skipReason()
            assertEquals("the module publishes a jar", skipReason, "$plugins")
            // No check asks for the fixtures' jar or their libraries either.
            kotlinChecks.forEach { assertEquals(emptySet(), project.dependenciesOf(it), "$plugins: $it") }
        }
    }

    @JUnitTest
    fun `the metadata check takes the catalog's file, also where a value source gives the setting`() {
        val byDefault: Project.() -> Unit = {}
        val byValueSource: Project.() -> Unit = {
            checksSettings().releaseMetadata { it.failOnCatalogSnapshots.set(trueFromValueSource()) }
        }

        listOf("default" to byDefault, "value source" to byValueSource).forEach { (name, configure) ->
            val project = inMemoryCatalog(directory.resolve(name)).apply(configure).evaluated()

            assertTrue(project.metadataCheck.publishesCatalog.get(), name)
            assertEquals(listOf("libs.versions.toml"), project.metadataCheck.catalog.files.map { it.name }, name)
            assertTrue("generateCatalogAsToml" in project.dependenciesOf(VERIFY_RELEASABLE_METADATA), name)
        }
    }

    @JUnitTest
    fun `with the setting off the metadata check takes the module metadata without the catalog's file`() {
        val project = inMemoryCatalog(directory)
        project.checksSettings().releaseMetadata { it.failOnCatalogSnapshots.set(false) }

        val check = project.evaluated().metadataCheck

        assertTrue(check.publishesCatalog.get())
        assertEquals(emptySet(), check.catalog.files)
        assertEquals(emptySet(), check.catalog.buildDependencies.getDependencies(check))
        assertEquals(listOf("module.json"), check.moduleMetadata.files.map { it.name })
    }

    @JUnitTest
    fun `no strict pin reaches the metadata check`() {
        val pinned: Project.() -> Unit = {
            checksSettings().releaseMetadata { it.strictPins.put("org.example:core", "1.0.0") }
        }

        forEachPluginSet(pinned) { project, plugins ->
            assertEquals(emptyMap(), project.evaluated().metadataCheck.strictPins.get(), plugins)
        }
    }
    //endregion

    private companion object {
        const val API_REFERENCE = "dokkaGeneratePublicationHtml"
    }
}
