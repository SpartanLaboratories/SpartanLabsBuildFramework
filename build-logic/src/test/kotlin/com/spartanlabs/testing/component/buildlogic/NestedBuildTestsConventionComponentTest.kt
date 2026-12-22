package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.TestSetsExtension
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.requiresService
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.services.BuildServiceRegistration
import org.gradle.api.tasks.testing.Test
import org.gradle.kotlin.dsl.register
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.time.Duration
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.nested-build-tests` applied by id to an in-memory project: the build's one
 * `testKitHomeLock` with one permit, and the lock, the two TestKit system properties and the 30-minute timeout on
 * `integrationTest`, `e2eTest` and `nonfunctionalTest` alone, whoever registers them and whenever.
 */
class NestedBuildTestsConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private val nestedBuildTasks = listOf("integrationTest", "e2eTest", "nonfunctionalTest")

    private fun Project.lockRegistration(): BuildServiceRegistration<*, *> =
        gradle.sharedServices.registrations.getByName("testKitHomeLock")

    private fun Project.registerPlainTasks(vararg names: String) {
        names.forEach { tasks.register<Test>(it) }
    }

    private fun assertConfigured(project: Project, task: Test, testKitProjects: File) {
        assertTrue(task.requiresService(project.lockRegistration().service), "${task.name} does not use the lock")
        assertEquals(Duration.ofMinutes(30), task.timeout.get(), task.name)
        assertEquals(projectDir.resolve("build/testkit/home").absolutePath, task.systemProperties["buildframework.testkit.home"])
        assertEquals(testKitProjects.absolutePath, task.systemProperties["buildframework.testkit.projects"])
    }

    private fun assertNotConfigured(project: Project, task: Test) {
        assertFalse(task.requiresService(project.lockRegistration().service), "${task.name} uses the lock")
        assertFalse(task.timeout.isPresent, task.name)
        assertFalse("buildframework.testkit.home" in task.systemProperties, task.name)
        assertFalse("buildframework.testkit.projects" in task.systemProperties, task.name)
    }

    @JUnitTest
    fun `the lock is registered once with one permit`() {
        val project = conventionProject(projectDir, gradleUserHome).applying("buildframework.nested-build-tests")

        assertEquals(listOf("testKitHomeLock"), project.gradle.sharedServices.registrations.names.filter { it == "testKitHomeLock" })
        assertEquals(1, project.lockRegistration().maxParallelUsages.get())
    }

    @JUnitTest
    fun `plain Test tasks registered after the convention are configured`() {
        val project = conventionProject(projectDir, gradleUserHome).applying("buildframework.nested-build-tests")
        project.registerPlainTasks(*nestedBuildTasks.toTypedArray())

        nestedBuildTasks.forEach { assertConfigured(project, project.tasks.getByName(it) as Test, projectDir.resolve("build/testkit/projects")) }
    }

    @JUnitTest
    fun `plain Test tasks registered before the convention are configured`() {
        val project = conventionProject(projectDir, gradleUserHome)
        project.registerPlainTasks(*nestedBuildTasks.toTypedArray())
        project.applying("buildframework.nested-build-tests")

        nestedBuildTasks.forEach { assertConfigured(project, project.tasks.getByName(it) as Test, projectDir.resolve("build/testkit/projects")) }
    }

    @JUnitTest
    fun `the tasks of declared sets are configured and componentTest and test are not`() {
        val project = conventionProject(projectDir, gradleUserHome)
            .applying("java", "buildframework.test-sets", "buildframework.nested-build-tests")
        project.extensions.getByType(TestSetsExtension::class.java).declare(*TestSet.entries.toTypedArray())

        nestedBuildTasks.forEach { assertConfigured(project, project.tasks.getByName(it) as Test, projectDir.resolve("build/testkit/projects")) }
        listOf("componentTest", "test").forEach { assertNotConfigured(project, project.tasks.getByName(it) as Test) }
    }

    @JUnitTest
    fun `a second project of the build leaves one registration and the same home`() {
        val root = conventionProject(projectDir, gradleUserHome).applying("buildframework.nested-build-tests")
        val second = ProjectBuilder.builder().withName("second").withParent(root).withProjectDir(projectDir.resolve("second"))
            .build().applying("buildframework.nested-build-tests")
        root.registerPlainTasks("integrationTest")
        second.registerPlainTasks("integrationTest")

        assertEquals(1, second.gradle.sharedServices.registrations.names.count { it == "testKitHomeLock" })
        assertConfigured(root, root.tasks.getByName("integrationTest") as Test, projectDir.resolve("build/testkit/projects"))
        assertConfigured(second, second.tasks.getByName("integrationTest") as Test, projectDir.resolve("second/build/testkit/projects"))
    }
}
