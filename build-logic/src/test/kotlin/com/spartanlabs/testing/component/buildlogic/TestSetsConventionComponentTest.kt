package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.TestSetsExtension
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.satisfiesOnlyIf
import com.spartanlabs.testing.support.buildlogic.undecorated
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.artifacts.ModuleDependency
import org.gradle.api.attributes.Category
import org.gradle.api.tasks.SourceSetContainer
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
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.test-sets` applied by id to an in-memory project: a set's task exists only once
 * the set is declared, with its type, group, description, classes, classpath, platform and filter; the declared sets
 * in declaration order; `test` and any other `Test` task run on the JUnit Platform; `test` selects the declared sets
 * that start no nested build, across calls, and runs nothing otherwise; a set declared twice fails and registers
 * nothing; a set whose task name is already taken fails with Gradle's exception; the JUnit dependencies; and no set
 * task on `check`.
 */
class TestSetsConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private val setTaskNames = setOf(
        "gatingTest", "componentTest", "integrationTest", "deterministicTest", "e2eTest", "nonfunctionalTest",
    )

    // `java` first, as the plugin of a module's kind: the convention serves the kind's test source set, `test` here.
    private fun project(): Project = conventionProject(projectDir, gradleUserHome).applying("java", "buildframework.test-sets")

    private fun Project.testSets(): TestSetsExtension = extensions.getByType(TestSetsExtension::class.java)

    private fun Project.testTask(name: String): Test = tasks.getByName(name) as Test

    private fun Project.setTasks(): Set<String> = tasks.names.filter { it in setTaskNames }.toSet()

    //region declaring a set
    @JUnitTest
    fun `before a declaration no set task exists and test has an empty filter and does not run`() {
        val project = project()

        assertEquals(emptySet(), project.setTasks())
        val test = project.testTask("test")
        assertEquals(emptySet(), test.filter.includePatterns)
        assertFalse(test.satisfiesOnlyIf())
    }

    @JUnitTest
    fun `declaring component registers componentTest and no other set task`() {
        val project = project()

        project.testSets().declare(TestSet.COMPONENT)

        assertEquals(setOf("componentTest"), project.setTasks())
        val task = project.testTask("componentTest")
        assertEquals(Test::class.java, undecorated(task.javaClass))
        assertEquals("verification", task.group)
        assertEquals("Isolated component behaviour / business-logic tests.", task.description)
        assertEquals(
            project.extensions.getByType(SourceSetContainer::class.java).getByName("test").output.classesDirs.files,
            task.testClassesDirs.files,
        )
        // The same object: its files would have to be resolved, and the project has no repository.
        assertSame(project.extensions.getByType(SourceSetContainer::class.java).getByName("test").runtimeClasspath, task.classpath)
        assertTrue(task.options is JUnitPlatformOptions, task.options.javaClass.name)
        assertEquals(setOf("com.spartanlabs.testing.component.*"), task.filter.includePatterns)
        assertTrue(task.filter.isFailOnNoMatchingTests)
    }

    @JUnitTest
    fun `declaring component makes test select it, fail on an empty run and run`() {
        val project = project()

        project.testSets().declare(TestSet.COMPONENT)

        val test = project.testTask("test")
        assertEquals(setOf("com.spartanlabs.testing.component.*"), test.filter.includePatterns)
        assertTrue(test.filter.isFailOnNoMatchingTests)
        assertTrue(test.satisfiesOnlyIf())
    }

    @JUnitTest
    fun `applied before java, the convention serves test once java arrives`() {
        val project = conventionProject(projectDir, gradleUserHome).applying("buildframework.test-sets", "java")

        project.testSets().declare(TestSet.COMPONENT)

        assertEquals(
            project.extensions.getByType(SourceSetContainer::class.java).getByName("test").output.classesDirs.files,
            project.testTask("componentTest").testClassesDirs.files,
        )
        val test = project.testTask("test")
        assertEquals(setOf("com.spartanlabs.testing.component.*"), test.filter.includePatterns)
        assertTrue(test.satisfiesOnlyIf())
    }

    @JUnitTest
    fun `two declarations add both sets' patterns to test`() {
        val project = project()
        project.testSets().declare(TestSet.GATING)

        project.testSets().declare(TestSet.COMPONENT)

        assertEquals(
            setOf("com.spartanlabs.testing.gating.*", "com.spartanlabs.testing.component.*"),
            project.testTask("test").filter.includePatterns,
        )
    }

    @JUnitTest
    fun `declared lists the sets in declaration order across calls`() {
        val project = project()

        project.testSets().declare(TestSet.DETERMINISTIC)
        project.testSets().declare(TestSet.GATING, TestSet.COMPONENT)

        assertEquals(listOf(TestSet.DETERMINISTIC, TestSet.GATING, TestSet.COMPONENT), project.testSets().declared.toList())
    }
    //endregion

    //region the JUnit Platform
    @JUnitTest
    fun `a Test task another plugin registers runs on the JUnit Platform`() {
        val project = project()

        project.tasks.register("otherTest", Test::class.java)

        val other = project.testTask("otherTest")
        assertTrue(other.options is JUnitPlatformOptions, other.options.javaClass.name)
    }

    @JUnitTest
    fun `test runs on the JUnit Platform`() {
        val test = project().testTask("test")

        assertTrue(test.options is JUnitPlatformOptions, test.options.javaClass.name)
    }
    //endregion

    //region nested-build sets
    @JUnitTest
    fun `declaring integration registers integrationTest and leaves test's filter unchanged`() {
        val project = project()
        project.testSets().declare(TestSet.COMPONENT)

        project.testSets().declare(TestSet.INTEGRATION)

        assertEquals(setOf("componentTest", "integrationTest"), project.setTasks())
        assertEquals(setOf("com.spartanlabs.testing.component.*"), project.testTask("test").filter.includePatterns)
    }

    @JUnitTest
    fun `a module that declares only nested-build sets keeps test without a run`() {
        val project = project()

        project.testSets().declare(TestSet.INTEGRATION, TestSet.E2E, TestSet.NONFUNCTIONAL)

        val test = project.testTask("test")
        assertEquals(emptySet(), test.filter.includePatterns)
        assertFalse(test.satisfiesOnlyIf())
    }
    //endregion

    //region failed declarations
    @JUnitTest
    fun `a set declared in two calls fails, naming the set, and the second call registers nothing`() {
        val project = project()
        project.testSets().declare(TestSet.COMPONENT)

        val failure = assertFailsWith<InvalidUserDataException> { project.testSets().declare(TestSet.GATING, TestSet.COMPONENT) }

        assertTrue("'component'" in failure.message.orEmpty(), failure.message)
        assertEquals(setOf("componentTest"), project.setTasks())
        assertEquals(setOf(TestSet.COMPONENT), project.testSets().declared)
    }

    @JUnitTest
    fun `a set twice in one call fails, naming the set, and registers nothing`() {
        val project = project()

        val failure = assertFailsWith<InvalidUserDataException> { project.testSets().declare(TestSet.GATING, TestSet.GATING) }

        assertTrue("'gating'" in failure.message.orEmpty(), failure.message)
        assertEquals(emptySet(), project.setTasks())
        assertEquals(emptySet(), project.testSets().declared)
    }

    @JUnitTest
    fun `a set whose task name another plugin already registered fails with Gradle's exception`() {
        val project = project()
        project.tasks.register("componentTest")

        assertFailsWith<InvalidUserDataException> { project.testSets().declare(TestSet.COMPONENT) }
    }
    //endregion

    //region dependencies and check
    @JUnitTest
    fun `the JUnit dependencies are declared`() {
        val project = project()

        val testImplementation = project.configurations.getByName("testImplementation").dependencies
        assertEquals(
            setOf(
                "org.junit:junit-bom:5.14.5",
                // No version of its own, which prints as null: the BOM gives it.
                "org.junit.jupiter:junit-jupiter:null",
                "org.jetbrains.kotlin:kotlin-test-junit5:2.5.0",
            ),
            testImplementation.map { "${it.group}:${it.name}:${it.version}" }.toSet(),
        )
        val bom = assertNotNull(testImplementation.find { it.name == "junit-bom" }) as ModuleDependency
        assertEquals(Category.REGULAR_PLATFORM, bom.attributes.getAttribute(Category.CATEGORY_ATTRIBUTE)?.name)
        val launcher = project.configurations.getByName("testRuntimeOnly").dependencies.single()
        assertEquals("org.junit.platform:junit-platform-launcher", "${launcher.group}:${launcher.name}")
        assertNull(launcher.version)
    }

    @JUnitTest
    fun `the set tasks are not dependencies of check`() {
        val project = project()
        project.testSets().declare(*TestSet.entries.toTypedArray())

        val check = project.tasks.getByName("check")
        val dependencies = check.taskDependencies.getDependencies(check).map { it.name }.toSet()

        assertTrue("test" in dependencies, dependencies.toString())
        assertTrue(dependencies.none { it in setTaskNames }, dependencies.toString())
    }
    //endregion
}
