package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.TestSetsExtension
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.satisfiesOnlyIf
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.tasks.SourceSetContainer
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
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.test-sets` on a Kotlin Multiplatform module with a JVM target, the convention
 * applied before and after the multiplatform plugin: a declared set's task runs the classes of the JVM target's
 * `jvmTest` source set on its runtime classpath, `jvmTest` carries the selection and runs only once a set that starts
 * no nested build is declared, `jvmTestImplementation` and `jvmTestRuntimeOnly` get the JUnit dependencies, a `test`
 * task depends on `jvmTest`, and `check` runs `jvmTest` and no set task. Without the plugin of a kind, a declaration
 * fails naming the project, after a duplicate set is found.
 */
class TestSetsMultiplatformConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    // A multiplatform module with its JVM target, `buildframework.test-sets` applied first or last.
    private fun multiplatformModule(conventionFirst: Boolean): Project {
        val project = conventionProject(projectDir.resolve(if (conventionFirst) "first" else "last"), gradleUserHome)
        val kind = "org.jetbrains.kotlin.multiplatform"
        if (conventionFirst) project.applying("buildframework.test-sets", kind) else project.applying(kind, "buildframework.test-sets")
        project.extensions.getByType(KotlinMultiplatformExtension::class.java).jvm()
        return project
    }

    private fun Project.testSets(): TestSetsExtension = extensions.getByType(TestSetsExtension::class.java)

    private fun Project.jvmTestSourceSet() = extensions.getByType(SourceSetContainer::class.java).getByName("jvmTest")

    //region declaring a set
    @JUnitTest
    fun `a declared set's task runs the JVM target's test classes, with the convention first or last`() {
        listOf(true, false).forEach { conventionFirst ->
            val project = multiplatformModule(conventionFirst)

            project.testSets().declare(TestSet.COMPONENT)

            val task = project.tasks.getByName("componentTest") as Test
            assertEquals(project.jvmTestSourceSet().output.classesDirs.files, task.testClassesDirs.files, "conventionFirst = $conventionFirst")
            // The same object: its files would have to be resolved, and the project has no repository.
            assertSame(project.jvmTestSourceSet().runtimeClasspath, task.classpath, "conventionFirst = $conventionFirst")
            assertEquals(setOf("com.spartanlabs.testing.component.*"), task.filter.includePatterns, "conventionFirst = $conventionFirst")
        }
    }
    //endregion

    //region the selection of jvmTest
    @JUnitTest
    fun `jvmTest carries the selection of the declared sets that start no nested build`() {
        listOf(true, false).forEach { conventionFirst ->
            val project = multiplatformModule(conventionFirst)

            project.testSets().declare(TestSet.GATING, TestSet.E2E)

            val jvmTest = project.tasks.getByName("jvmTest") as Test
            assertEquals(setOf("com.spartanlabs.testing.gating.*"), jvmTest.filter.includePatterns, "conventionFirst = $conventionFirst")
            assertTrue(jvmTest.filter.isFailOnNoMatchingTests, "conventionFirst = $conventionFirst")
        }
    }

    @JUnitTest
    fun `jvmTest does not run with no set declared, or with only a nested-build set`() {
        listOf(true, false).forEach { conventionFirst ->
            val project = multiplatformModule(conventionFirst)
            val jvmTest = project.tasks.getByName("jvmTest")

            assertFalse(jvmTest.satisfiesOnlyIf(), "no set, conventionFirst = $conventionFirst")
            project.testSets().declare(TestSet.E2E)
            assertFalse(jvmTest.satisfiesOnlyIf(), "e2e only, conventionFirst = $conventionFirst")
        }
    }

    @JUnitTest
    fun `jvmTest runs once gating or component is declared`() {
        listOf(TestSet.GATING, TestSet.COMPONENT).forEach { set ->
            listOf(true, false).forEach { conventionFirst ->
                val project = multiplatformModule(conventionFirst)

                project.testSets().declare(set)

                assertTrue(project.tasks.getByName("jvmTest").satisfiesOnlyIf(), "$set, conventionFirst = $conventionFirst")
            }
        }
    }
    //endregion

    //region dependencies, test and check
    @JUnitTest
    fun `the JVM target's test configurations get the JUnit dependencies`() {
        listOf(true, false).forEach { conventionFirst ->
            val project = multiplatformModule(conventionFirst)
            val sourceSet = project.jvmTestSourceSet()

            val implementation = project.configurations.getByName(sourceSet.implementationConfigurationName).dependencies
                .map { "${it.group}:${it.name}" }
            val runtimeOnly = project.configurations.getByName(sourceSet.runtimeOnlyConfigurationName).dependencies
                .map { "${it.group}:${it.name}" }

            assertEquals(
                setOf("org.junit:junit-bom", "org.junit.jupiter:junit-jupiter", "org.jetbrains.kotlin:kotlin-test-junit5"),
                implementation.toSet(),
                "conventionFirst = $conventionFirst",
            )
            assertEquals(listOf("org.junit.platform:junit-platform-launcher"), runtimeOnly, "conventionFirst = $conventionFirst")
        }
    }

    @JUnitTest
    fun `a test task depends on jvmTest, with the convention first or last`() {
        listOf(true, false).forEach { conventionFirst ->
            val project = multiplatformModule(conventionFirst)

            val test = project.tasks.getByName("test")
            assertFalse(test is Test, "conventionFirst = $conventionFirst")
            assertEquals(
                setOf("jvmTest"),
                test.taskDependencies.getDependencies(test).map { it.name }.toSet(),
                "conventionFirst = $conventionFirst",
            )
        }
    }

    // The names of the tasks this task depends on, at any depth.
    private fun Task.allDependencies(): Set<String> {
        val found = mutableSetOf<String>()
        fun visit(task: Task) {
            task.taskDependencies.getDependencies(task).forEach { if (found.add(it.name)) visit(it) }
        }
        visit(this)
        return found
    }

    @JUnitTest
    fun `check runs jvmTest and no set task`() {
        val setTaskNames = setOf("gatingTest", "componentTest", "integrationTest", "deterministicTest", "e2eTest", "nonfunctionalTest")

        listOf(true, false).forEach { conventionFirst ->
            val project = multiplatformModule(conventionFirst)
            project.testSets().declare(*TestSet.entries.toTypedArray())

            assertTrue(project.tasks.names.containsAll(setTaskNames), "conventionFirst = $conventionFirst: ${project.tasks.names}")
            val dependencies = project.tasks.getByName("check").allDependencies()

            assertTrue("jvmTest" in dependencies, "conventionFirst = $conventionFirst: $dependencies")
            assertTrue(dependencies.none { it in setTaskNames }, "conventionFirst = $conventionFirst: $dependencies")
        }
    }
    //endregion

    //region failed declarations
    // A subproject `:module` with `buildframework.test-sets` alone, so the failure names a path of its own.
    private fun moduleWithoutKind(): Project {
        val root = conventionProject(projectDir, gradleUserHome, name = "root")
        return ProjectBuilder.builder().withName("module").withParent(root).withProjectDir(projectDir.resolve("module")).build()
            .applying("buildframework.test-sets")
    }

    @JUnitTest
    fun `without the plugin of a kind a declaration fails naming the project and registers nothing`() {
        val project = moduleWithoutKind()

        val failure = assertFailsWith<InvalidUserDataException> { project.testSets().declare(TestSet.COMPONENT) }

        assertEquals(
            ":module has no test sources: apply the convention of its kind before it declares its test sets.",
            failure.message,
        )
        assertFalse("componentTest" in project.tasks.names)
        assertEquals(emptySet(), project.testSets().declared)
    }

    @JUnitTest
    fun `a duplicate set is found before the missing test sources`() {
        val project = moduleWithoutKind()

        val failure = assertFailsWith<InvalidUserDataException> { project.testSets().declare(TestSet.COMPONENT, TestSet.COMPONENT) }

        assertEquals("Test set 'component' is declared more than once.", failure.message)
    }
    //endregion
}
