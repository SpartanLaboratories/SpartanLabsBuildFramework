package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.TestSetsExtension
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.tasks.testing.Test
import org.gradle.plugin.devel.GradlePluginDevelopmentExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the conventions applied together, in each module shape they serve: an unpublished Kotlin module, a
 * Gradle plugin module, a version catalog module, a multiplatform library module and its JavaScript check module each
 * apply their conventions and evaluate without failure, with one mark of each convention present. The test's Gradle
 * user home gives `markersVersion` and switches the warning for a JavaScript target with no environment off, as the
 * repository's `gradle.properties` does.
 */
class ConventionsApplyGatingTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun project(): Project {
        gradleUserHome.resolve("gradle.properties").writeText(
            //language=Properties
            "markersVersion=2.0.0-SNAPSHOT\nkotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly\n",
        )
        return conventionProject(projectDir, gradleUserHome)
    }

    private fun Project.published(): Project = also { project ->
        project.group = "io.github.spartanlaboratories"
        project.version = "1.0.0-SNAPSHOT"
    }

    private fun Project.declareComponentAndIntegration() {
        extensions.getByType(TestSetsExtension::class.java).declare(TestSet.COMPONENT, TestSet.INTEGRATION)
    }

    private fun Project.assertTestSetTasks() {
        assertTrue(tasks.names.containsAll(listOf("componentTest", "integrationTest")), tasks.names.toString())
        val integrationTest = tasks.getByName("integrationTest") as Test
        assertTrue("buildframework.testkit.home" in integrationTest.systemProperties, integrationTest.systemProperties.toString())
    }

    private fun Project.assertTestRepository() {
        assertTrue("publishAllPublicationsToTestRepository" in tasks.names, tasks.names.toString())
    }

    private fun Project.assertCoordinates(publication: String) {
        val maven = extensions.getByType(PublishingExtension::class.java).publications.getByName(publication) as MavenPublication
        assertEquals("io.github.spartanlaboratories", maven.groupId)
        assertEquals(name, maven.artifactId)
        assertEquals("1.0.0-SNAPSHOT", maven.version)
    }

    @JUnitTest
    fun `an unpublished Kotlin module applies its conventions and evaluates`() {
        val project = project().applying("buildframework.kotlin-jvm", "buildframework.test-sets", "buildframework.nested-build-tests")
        project.declareComponentAndIntegration()

        project.evaluated()

        assertNotNull(project.extensions.findByType(KotlinJvmProjectExtension::class.java))
        project.assertTestSetTasks()
    }

    @JUnitTest
    fun `a Gradle plugin module applies its conventions and evaluates`() {
        val project = project().published().applying(
            "buildframework.plugin-module", "buildframework.test-sets", "buildframework.nested-build-tests", "buildframework.publication",
            "buildframework.test-repository",
        )
        project.extensions.getByType(GradlePluginDevelopmentExtension::class.java).plugins.create("sample") {
            id = "io.github.spartanlaboratories.sample"
            implementationClass = "io.github.spartanlaboratories.sample.SamplePlugin"
        }
        project.declareComponentAndIntegration()

        project.evaluated()

        assertTrue(
            project.tasks.names.containsAll(listOf("apiCheck", "dokkaGeneratePublicationHtml")),
            project.tasks.names.toString(),
        )
        project.assertTestSetTasks()
        project.assertCoordinates("pluginMaven")
        project.assertTestRepository()
    }

    @JUnitTest
    fun `a version catalog module applies its conventions and evaluates`() {
        val project = project().published().applying(
            "version-catalog", "buildframework.kotlin-jvm", "buildframework.test-sets", "buildframework.publication",
            "buildframework.test-repository",
        )
        project.extensions.getByType(TestSetsExtension::class.java).declare(TestSet.GATING, TestSet.DETERMINISTIC)

        project.evaluated()

        project.assertCoordinates("maven")
        project.assertTestRepository()
        assertTrue(project.tasks.names.containsAll(listOf("gatingTest", "deterministicTest")), project.tasks.names.toString())
        assertFalse("dokkaGeneratePublicationHtml" in project.tasks.names, project.tasks.names.toString())
    }

    @JUnitTest
    fun `a multiplatform library module applies its conventions and evaluates`() {
        val project = project().also { it.group = "io.github.spartanlaboratories" }.applying(
            "buildframework.markers-line",
            "buildframework.multiplatform-library",
            "buildframework.test-sets",
            "buildframework.nested-build-tests",
            "buildframework.publication",
            "buildframework.test-repository",
        )
        project.declareComponentAndIntegration()

        project.evaluated()

        assertNotNull(project.extensions.findByType(KotlinMultiplatformExtension::class.java))
        assertTrue(
            project.tasks.names.containsAll(listOf("apiCheck", "dokkaGeneratePublicationHtml", "test")),
            project.tasks.names.toString(),
        )
        project.assertTestSetTasks()
        val root = project.extensions.getByType(PublishingExtension::class.java).publications.getByName("kotlinMultiplatform")
            as MavenPublication
        assertEquals(
            listOf("io.github.spartanlaboratories", "module", "2.0.0-SNAPSHOT"),
            listOf(root.groupId, root.artifactId, root.version),
        )
        project.assertTestRepository()
    }

    @JUnitTest
    fun `a JavaScript check module applies its convention and evaluates`() {
        val root = project()
        val module = ProjectBuilder.builder().withName("sample-commoncheck").withParent(root)
            .withProjectDir(projectDir.resolve("sample-commoncheck")).build()
            .applying("buildframework.common-check")

        module.evaluated()

        assertTrue(module.tasks.names.containsAll(listOf("verifySharedSources", "compileKotlinJs")), module.tasks.names.toString())
    }
}
