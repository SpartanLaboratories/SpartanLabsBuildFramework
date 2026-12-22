package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.VerifySharedSources
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.common-check` applied by id to a subproject `sample-commoncheck` of an in-memory
 * build: a `js` target; language and API version 2.3; `commonMain` compiling `sample/src/commonMain/kotlin` under the
 * root project directory, with the standard library as its dependency; `verifySharedSources` guarding that directory;
 * `compileKotlinJs` depending on `verifySharedSources` and `check` on `compileKotlinJs`; and the failure of a project not
 * named `<library>-commoncheck`. The test's Gradle user home switches the Kotlin plugin's warning for a JavaScript target
 * with no environment off, as the repository's `gradle.properties` does.
 */
class CommonCheckConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun checkModule(name: String = "sample-commoncheck"): Project {
        //language=Properties
        gradleUserHome.resolve("gradle.properties").writeText("kotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly\n")
        val root = conventionProject(projectDir, gradleUserHome, name = "root")
        return ProjectBuilder.builder().withName(name).withParent(root).withProjectDir(projectDir.resolve(name)).build()
            .applying("buildframework.common-check")
    }

    private fun Project.dependencyNames(task: String): Set<String> {
        val dependent = tasks.getByName(task)
        return dependent.taskDependencies.getDependencies(dependent).map { it.name }.toSet()
    }

    @JUnitTest
    fun `the module has a js target`() {
        val targets = checkModule().extensions.getByType(KotlinMultiplatformExtension::class.java).targets.names

        // The metadata target, which compiles the shared sources, is every multiplatform project's.
        assertEquals(setOf("js"), targets - "metadata")
    }

    @JUnitTest
    fun `commonMain compiles the library's shared sources under the root project directory`() {
        val commonMain = checkModule().extensions.getByType(KotlinMultiplatformExtension::class.java).sourceSets.getByName("commonMain")

        assertEquals(setOf(projectDir.resolve("sample/src/commonMain/kotlin")), commonMain.kotlin.srcDirs)
    }

    @JUnitTest
    fun `the language and API version are 2_3`() {
        val compilerOptions = checkModule().extensions.getByType(KotlinMultiplatformExtension::class.java).compilerOptions

        assertEquals(KotlinVersion.KOTLIN_2_3, compilerOptions.languageVersion.get())
        assertEquals(KotlinVersion.KOTLIN_2_3, compilerOptions.apiVersion.get())
    }

    @JUnitTest
    fun `commonMain depends on the standard library`() {
        val dependencies = checkModule().configurations.getByName("commonMainImplementation").dependencies
            .map { "${it.group}:${it.name}" }

        assertEquals(listOf("org.jetbrains.kotlin:kotlin-stdlib"), dependencies)
    }

    @JUnitTest
    fun `verifySharedSources guards the library's shared sources`() {
        val guard = checkModule().tasks.getByName("verifySharedSources") as VerifySharedSources

        assertEquals(projectDir.resolve("sample/src/commonMain/kotlin"), guard.directory.get().asFile)
    }

    @JUnitTest
    fun `compileKotlinJs depends on verifySharedSources`() {
        val project = checkModule().evaluated()

        assertTrue("verifySharedSources" in project.dependencyNames("compileKotlinJs"), project.dependencyNames("compileKotlinJs").toString())
    }

    @JUnitTest
    fun `check depends on compileKotlinJs`() {
        val project = checkModule().evaluated()

        assertTrue("compileKotlinJs" in project.dependencyNames("check"), project.dependencyNames("check").toString())
    }

    @JUnitTest
    fun `a project not named library-commoncheck fails with the named message`() {
        val failure = assertFailsWith<Exception> { checkModule(name = "sample") }

        // Gradle wraps a plugin's exception in its own, so the message is looked for along the causes.
        val messages = generateSequence<Throwable>(failure) { it.cause }.mapNotNull { it.message }.toList()
        assertTrue("buildframework.common-check: 'sample' is not named <library>-commoncheck" in messages, messages.toString())
    }
}
