package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.TestSetsExtension
import com.spartanlabs.buildlogic.declareTestSets
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.tasks.testing.Test
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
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
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the conventions applied together, in each module shape they serve: a Gradle plugin module, whose other
 * plugins the framework's latest release applies in this repository and this test applies itself, a multiplatform
 * library module and its JavaScript check module each apply their conventions and evaluate without failure, with one
 * mark of each convention present, and the plugin module's one named test set fails without a test. The test's Gradle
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

    private fun Project.declareComponentAndIntegration() {
        extensions.getByType(TestSetsExtension::class.java).declare(TestSet.COMPONENT, TestSet.INTEGRATION)
    }

    private fun Project.assertNestedBuildProperty() {
        val integrationTest = tasks.getByName("integrationTest") as Test
        assertTrue("buildframework.testkit.home" in integrationTest.systemProperties, integrationTest.systemProperties.toString())
    }

    private fun Project.assertTestRepository() {
        assertTrue("publishAllPublicationsToTestRepository" in tasks.names, tasks.names.toString())
    }

    @JUnitTest
    fun `a Gradle plugin module applies its conventions and evaluates`() {
        // The plugins that a release of the framework applies in the repository's modules, from build-logic's own class
        // path, and a stand-in for the set task that the release registers, which lets a run without a test pass.
        val project = project().applying(
            "java-gradle-plugin", "org.jetbrains.kotlin.jvm", "com.vanniktech.maven.publish.base",
            "buildframework.plugin-module", "buildframework.nested-build-tests", "buildframework.test-repository",
        )
        val integrationTest = project.tasks.register("integrationTest", Test::class.java) { filter.isFailOnNoMatchingTests = false }
        project.declareTestSets(TestSet.INTEGRATION)

        project.evaluated()

        // The mark of `buildframework.plugin-module`: it alone declares the standard library here.
        assertTrue(
            project.configurations.getByName("compileOnly").dependencies.any { it.name == "kotlin-stdlib" },
            project.configurations.getByName("compileOnly").dependencies.toString(),
        )
        assertTrue(integrationTest.get().filter.isFailOnNoMatchingTests, "the named set passes without a test")
        project.assertNestedBuildProperty()
        project.assertTestRepository()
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
        assertTrue(project.tasks.names.containsAll(listOf("componentTest", "integrationTest")), project.tasks.names.toString())
        project.assertNestedBuildProperty()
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
