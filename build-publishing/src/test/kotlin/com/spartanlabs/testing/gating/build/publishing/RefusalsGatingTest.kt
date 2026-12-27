package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VERIFY_RELEASABLE_METADATA
import com.spartanlabs.build.publishing.VerifyReleasableMetadata
import com.spartanlabs.build.publishing.checkFrameworkVersion
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.PluginPublishStub
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.generatedPom
import com.spartanlabs.testing.support.publishing.inMemoryCatalog
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.repositorySettings
//endregion

//region 2. Intended Function
import org.gradle.api.ProjectConfigurationException
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the plugin's refusals, one in-memory module each and no nested build: a module of another kind, one
 * with `com.gradle.plugin-publish`, a publication named `maven` that the script makes, a missing required setting, an
 * API reference without a footer, an address that is not a repository's page, a release of a version catalog that asks
 * for a snapshot, and a `build-base` of another version, each refused with a message that names the kind, the plugin,
 * the publication, the setting or the version.
 */
class RefusalsGatingTest {

    @TempDir lateinit var directory: File

    /** The message of the root cause of a failure. */
    private fun rootMessage(failure: Throwable): String? = generateSequence(failure) { it.cause }.last().message

    private fun assertNamed(fragment: String, message: String?) {
        assertTrue(message.orEmpty().contains(fragment), "$message")
    }

    private fun File.write(text: String) {
        parentFile.mkdirs()
        writeText(text)
    }

    @JUnitTest
    fun `a library of another kind is refused`() {
        val project = inMemoryProject(directory, "java-platform", PluginIds.PUBLISHING)

        val failure = assertFailsWith<ProjectConfigurationException> { project.evaluated() }

        assertNamed("it applies java-platform", failure.causes.single().message)
    }

    @JUnitTest
    fun `a module with the plugin of the Gradle Plugin Portal is refused by that plugin's name`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginPublishStub.ID, PluginIds.PUBLISHING)

        val failure = assertFailsWith<ProjectConfigurationException> { project.evaluated() }

        assertNamed("does not publish a module with com.gradle.plugin-publish", failure.causes.single().message)
    }

    @JUnitTest
    fun `a publication named maven that the script makes is refused`() {
        val project = inMemoryLibrary(directory)
        project.extensions.getByType(PublishingExtension::class.java).publications
            .create("maven", MavenPublication::class.java)

        val failure = assertFailsWith<ProjectConfigurationException> { project.evaluated() }

        assertNamed("'maven', and the module already has one of that name", failure.causes.single().message)
    }

    @JUnitTest
    fun `a missing required setting is refused with its name`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")

        val failure = assertFailsWith<Exception> { project.evaluated().generatedPom() }

        assertNamed("spartanBuild.pom.description has no value", rootMessage(failure))
    }

    @JUnitTest
    fun `an API reference without a footer is refused with the setting's name`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING).evaluated()
        val task = project.tasks.getByName("dokkaGeneratePublicationHtml")

        // The plugin puts its check of the footer before Dokka's own action. In memory no build runs the task.
        val failure = assertFailsWith<Exception> { task.actions.first().execute(task) }

        assertNamed("spartanBuild.apiDocs.footer has no value", failure.message)
    }

    @JUnitTest
    fun `an address that is not a repository's page is refused with the setting's name`() {
        val project = inMemoryLibrary(directory)
        project.repositorySettings.url.set("https://github.com/-SpartanLaboratories/Sample")

        val failure = assertFailsWith<Exception> { project.evaluated().generatedPom() }

        assertNamed("spartanBuild.repository.url is not the address of a GitHub repository", rootMessage(failure))
    }

    @JUnitTest
    fun `a release of a version catalog that asks for a snapshot is refused with the setting's name`() {
        val project = inMemoryCatalog(directory).also { it.version = "1.0.0" }.evaluated()
        val check = project.tasks.getByName(VERIFY_RELEASABLE_METADATA) as VerifyReleasableMetadata
        // The two files Gradle would write, at the places the check reads them from.
        check.moduleMetadata.singleFile.write(
            //language=JSON
            """{"component": {"group": "com.example", "module": "sample", "version": "1.0.0"}, "variants": []}""",
        )
        check.catalog.singleFile.write(
            //language=TOML
            """
            |[metadata]
            |format.version = "1.1"
            |
            |[versions]
            |core = "2.0-SNAPSHOT"
            |""".trimMargin(),
        )

        val failure = assertFailsWith<VerificationException> { check.verify() }

        assertNamed("[versions] core asks for 2.0-SNAPSHOT, a snapshot, for the release 1.0.0", failure.message)
        assertNamed("spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots", failure.message)
    }

    @JUnitTest
    fun `a build-base of another version is refused with both versions`() {
        val failure = checkFrameworkVersion(buildBase = "0.0.1", own = "0.0.2").exceptionOrNull()

        assertNamed("build-publishing 0.0.2 cannot run with build-base 0.0.1", failure?.message)
    }
}
