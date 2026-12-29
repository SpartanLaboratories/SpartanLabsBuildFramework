package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.DeploymentValidation
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.gradle.api.publish.PublishingExtension
import org.gradle.plugins.signing.SigningExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.publication` applied by id to an in-memory project. For a multiplatform library
 * module: a signing task for each publication, and a signature required at a release version and not at a snapshot;
 * with the Maven publish plugin's Gradle properties set to the contrary, an upload to Maven Central releases nothing,
 * and a release waits for Central's validation; and at a release version the two tasks of the Maven publish plugin that
 * the check of an upload looks up exist, and the upload's has the version the check reads. The convention configures no
 * other kind: a Gradle plugin module, in Kotlin or not, gets neither Dokka nor a javadoc jar, and a Kotlin module with
 * no kind plugin neither Dokka nor a publication. The publications, POMs and API reference of the multiplatform kind
 * are [MultiplatformPublicationComponentTest]'s.
 */
class PublicationConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun project(version: String = "1.0.0-SNAPSHOT", directory: File = projectDir): Project =
        conventionProject(directory, gradleUserHome).also { project ->
            project.group = "io.github.spartanlaboratories"
            project.version = version
        }

    private fun multiplatformModule(version: String = "1.0.0-SNAPSHOT"): Project =
        project(version).applying("buildframework.multiplatform-library", "buildframework.publication")

    private fun Project.publicationNames(): Set<String> = extensions.getByType(PublishingExtension::class.java).publications.names

    //region signing
    @JUnitTest
    fun `signing - each publication has a signing task and signing is not required at a snapshot`() {
        // The Sign tasks of the multiplatform kind are made as the project is evaluated.
        val project = multiplatformModule().evaluated()

        assertTrue(
            project.tasks.names.containsAll(listOf("signKotlinMultiplatformPublication", "signJvmPublication")),
            project.tasks.names.toString(),
        )
        assertFalse(project.extensions.getByType(SigningExtension::class.java).isRequired)
    }

    @JUnitTest
    fun `signing - signing is required at a release version`() {
        assertTrue(multiplatformModule("1.0.0").extensions.getByType(SigningExtension::class.java).isRequired)
    }
    //endregion

    //region release
    private fun Project.dependencyNames(task: String): Set<String> =
        tasks.getByName(task).let { it.taskDependencies.getDependencies(it) }.map { it.name }.toSet()

    @JUnitTest
    fun `release - no Gradle property makes an upload release, and a release waits for Central's validation`() {
        // The Maven publish plugin's own settings, with the values that would release every upload and not wait for
        // Central's validation. They go in the Gradle user home's file, where a machine's own properties would be.
        gradleUserHome.resolve("gradle.properties").writeText(
            //language=Properties
            "mavenCentralAutomaticPublishing=true\nmavenCentralDeploymentValidation=NONE\n",
        )
        // Evaluated, since the multiplatform plugin answers for a publication's artifacts only then.
        val project = multiplatformModule().evaluated()

        // The plugin's task that makes an upload a release; a task releases where it depends on this one.
        val release = "enableAutomaticMavenCentralPublishing"
        assertFalse(release in project.dependencyNames("publishKotlinMultiplatformPublicationToMavenCentralRepository"))
        assertTrue(release in project.dependencyNames("publishAndReleaseToMavenCentral"))
        // Read by its name: the task's type, which declares the property, is internal to the Maven publish plugin.
        val validation = project.tasks.getByName(release).property("validateDeployment") as Provider<*>
        assertEquals(DeploymentValidation.VALIDATED, validation.get())
    }

    @JUnitTest
    fun `release - an upload has the two tasks and the version that the check of an upload reads`() {
        val project = multiplatformModule("1.0.0")

        val names = project.tasks.names
        assertTrue("prepareMavenCentralPublishing" in names, "$names")
        assertTrue("enableAutomaticMavenCentralPublishing" in names, "$names")
        assertEquals("1.0.0", project.tasks.getByName("prepareMavenCentralPublishing").inputs.properties["version"])
    }
    //endregion

    //region the kinds it does not configure
    @JUnitTest
    fun `a Gradle plugin module gets no Dokka and no javadoc jar, with Kotlin or without`() {
        mapOf(
            "with-kotlin" to arrayOf("java-gradle-plugin", "org.jetbrains.kotlin.jvm"),
            "without-kotlin" to arrayOf("java-gradle-plugin"),
        ).forEach { (directory, kind) ->
            val project = project(directory = projectDir.resolve(directory)).applying(*kind, "buildframework.publication").evaluated()

            assertFalse(project.pluginManager.hasPlugin("org.jetbrains.dokka"), directory)
            listOf("dokkaGeneratePublicationHtml", "dokkaJavadocJar", "javadocJar").forEach {
                assertFalse(it in project.tasks.names, "$it, $directory")
            }
        }
    }

    @JUnitTest
    fun `a Kotlin module with neither kind plugin has neither Dokka nor a publication`() {
        val project = project().applying("org.jetbrains.kotlin.jvm", "buildframework.publication")

        assertFalse(project.pluginManager.hasPlugin("org.jetbrains.dokka"))
        assertFalse("dokkaGeneratePublicationHtml" in project.tasks.names)
        assertEquals(emptySet(), project.publicationNames())
    }
    //endregion
}
