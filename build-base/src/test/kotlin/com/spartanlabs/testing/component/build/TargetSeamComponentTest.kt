@file:OptIn(ExperimentalSpartanBuildApi::class)

package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.BuildVersions
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.TestSet
import com.spartanlabs.build.addTestDependencies
import com.spartanlabs.build.registerTestSetTasks
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.checkDependencies
import com.spartanlabs.testing.support.base.spartanBuild
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.UnknownDomainObjectException
import org.gradle.api.artifacts.ModuleDependency
import org.gradle.api.attributes.Category
import org.gradle.api.tasks.testing.Test
import org.gradle.api.tasks.testing.junitplatform.JUnitPlatformOptions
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
 * Component tests - the target seam on an in-memory project: the seven set tasks with their descriptions, classes,
 * class path, filter and platform, none of them on `check`; the test dependencies in the configurations named, the
 * JUnit BOM as a platform; and the failures of a second call, a package setting that is no package name or comes too
 * late, an unknown configuration and a project without the base plugin.
 */
class TargetSeamComponentTest {

    @TempDir lateinit var directory: File

    private val sets = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    // Not Kotlin's `apply`: Project has a member of that name, which wins.
    private fun projectWithSets(): Project =
        inMemoryProject(directory, PluginIds.BASE, "java-library").also { project ->
            project.registerTestSetTasks(project.files("classes"), project.files("classes", "library.jar"))
        }

    private fun Project.testTask(name: String): Test = tasks.named(name, Test::class.java).get()

    private fun Project.declared(configuration: String): List<String> =
        configurations.getByName(configuration).dependencies
            .map { listOfNotNull(it.group, it.name, it.version).joinToString(":") }

    //region the set tasks
    @JUnitTest
    fun `each set has a task that runs its package of the given classes on the given class path`() {
        val project = projectWithSets()

        sets.forEach { set ->
            val task = project.testTask("${set}Test")
            assertEquals("verification", task.group, set)
            assertEquals(TestSet.entries.single { it.id == set }.description, task.description, set)
            assertEquals(setOf("com.spartanlabs.testing.$set.*"), task.filter.includePatterns, set)
            assertEquals(listOf("classes"), task.testClassesDirs.files.map { it.name }, set)
            assertEquals(listOf("classes", "library.jar"), task.classpath.files.map { it.name }, set)
            assertIs<JUnitPlatformOptions>(task.options, set)
        }
    }

    @JUnitTest
    fun `the package settings move every set's package`() {
        val project = projectWithSets()

        project.spartanBuild.testSets.packageRoot.set("com.example.testing")
        project.spartanBuild.testSets.packageSuffix.set("library")

        sets.forEach { set ->
            val filter = project.testTask("${set}Test").filter
            assertEquals(setOf("com.example.testing.$set.library.*"), filter.includePatterns, set)
        }
    }

    @JUnitTest
    fun `a set with no tests passes, and no set is on check`() {
        val project = projectWithSets()

        sets.forEach { set -> assertFalse(project.testTask("${set}Test").filter.isFailOnNoMatchingTests, set) }
        assertEquals(setOf("test"), project.checkDependencies())
    }

    @JUnitTest
    fun `a second call fails on the first task's name`() {
        val project = projectWithSets()

        val failure = assertFailsWith<InvalidUserDataException> {
            project.registerTestSetTasks(project.files(), project.files())
        }

        assertEquals("Cannot add task 'gatingTest' as a task with that name already exists.", failure.message)
    }
    //endregion

    //region a package setting that fails
    @JUnitTest
    fun `a package setting that is no package name fails when a set's task is created`() {
        val project = projectWithSets()
        project.spartanBuild.testSets.packageSuffix.set("a b")

        val cause = assertFailsWith<GradleException> { project.testTask("gatingTest") }.cause

        assertIs<InvalidUserDataException>(cause)
        assertTrue("spartanBuild.testSets.packageSuffix is not a package name: 'a b'." in cause.message.orEmpty())
    }

    @JUnitTest
    fun `a package setting changed after a set's task read it fails`() {
        val project = projectWithSets()
        project.testTask("gatingTest")

        listOf(project.spartanBuild.testSets.packageRoot, project.spartanBuild.testSets.packageSuffix).forEach {
            assertFailsWith<IllegalStateException> { it.set("com.example.testing") }
        }
    }
    //endregion

    //region what the set tasks need
    @JUnitTest
    fun `the set tasks need the base plugin`() {
        val project = inMemoryProject(directory, "java-library")

        assertFailsWith<UnknownDomainObjectException> { project.registerTestSetTasks(project.files(), project.files()) }
    }

    @JUnitTest
    fun `the test dependencies are in the configurations named, and every test task runs on the JUnit Platform`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")

        project.addTestDependencies("testImplementation", "testRuntimeOnly")

        with(BuildVersions) {
            assertEquals(listOf(JUNIT_BOM, JUNIT_JUPITER, KOTLIN_TEST_JUNIT5), project.declared("testImplementation"))
            assertEquals(listOf(JUNIT_PLATFORM_LAUNCHER, LOGBACK), project.declared("testRuntimeOnly"))
        }
        val bom = project.configurations.getByName("testImplementation").dependencies.single { it.name == "junit-bom" }
        val category = assertIs<ModuleDependency>(bom).attributes.getAttribute(Category.CATEGORY_ATTRIBUTE)
        assertEquals(Category.REGULAR_PLATFORM, category?.name)
        project.tasks.register("later", Test::class.java)
        listOf("test", "later").forEach { assertIs<JUnitPlatformOptions>(project.testTask(it).options, it) }
    }

    @JUnitTest
    fun `an unknown configuration fails by its name`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")

        val failure = assertFailsWith<UnknownDomainObjectException> {
            project.addTestDependencies("nope", "testRuntimeOnly")
        }

        assertEquals("Configuration with name 'nope' not found.", failure.message)
    }
    //endregion
}
