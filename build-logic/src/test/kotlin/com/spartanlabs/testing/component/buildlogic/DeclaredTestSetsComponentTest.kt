package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.satisfiesOnlyIf
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.UnknownTaskException
import org.gradle.api.tasks.testing.Test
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
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [declareTestSets] on an in-memory project with `java`, whose set tasks the test registers as
 * stand-ins for those of the framework's JVM library plugin, each letting a run without a test pass: a named set's task
 * fails without a test and an unnamed one is untouched; `test` selects the named sets that start no nested build and is
 * skipped when every named set starts nested builds; a set named twice counts once; and a set whose task is missing
 * fails with Gradle's exception.
 */
class DeclaredTestSetsComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun project(registered: Collection<TestSet> = TestSet.entries): Project =
        conventionProject(projectDir, gradleUserHome).applying("java").also { project ->
            registered.forEach { set ->
                project.tasks.register(set.taskName, Test::class.java) { filter.isFailOnNoMatchingTests = false }
            }
        }

    private fun Project.testTask(name: String): Test = tasks.getByName(name) as Test

    // The sets whose task fails when it selects no test.
    private fun Project.failingWithoutATest(): Set<TestSet> =
        TestSet.entries.filter { testTask(it.taskName).filter.isFailOnNoMatchingTests }.toSet()

    @JUnitTest
    fun `the task of each named set fails without a test, and that of an unnamed set is untouched`() {
        val project = project()

        project.declareTestSets(TestSet.COMPONENT, TestSet.E2E)

        assertEquals(setOf(TestSet.COMPONENT, TestSet.E2E), project.failingWithoutATest())
        TestSet.entries.forEach { set ->
            assertEquals(emptySet(), project.testTask(set.taskName).filter.includePatterns, set.id)
            assertTrue(project.testTask(set.taskName).satisfiesOnlyIf(), set.id)
        }
    }

    @JUnitTest
    fun `test selects the named sets that start no nested build and runs`() {
        val project = project()

        project.declareTestSets(TestSet.DETERMINISTIC, TestSet.INTEGRATION, TestSet.GATING)

        val test = project.testTask("test")
        assertEquals(
            setOf("com.spartanlabs.testing.gating.*", "com.spartanlabs.testing.deterministic.*"),
            test.filter.includePatterns,
        )
        assertTrue(test.satisfiesOnlyIf())
    }

    @JUnitTest
    fun `test is skipped when every named set starts nested builds`() {
        val project = project()

        project.declareTestSets(TestSet.INTEGRATION, TestSet.E2E, TestSet.NONFUNCTIONAL)

        val test = project.testTask("test")
        assertEquals(emptySet(), test.filter.includePatterns)
        assertFalse(test.satisfiesOnlyIf())
    }

    @JUnitTest
    fun `a set named twice counts once`() {
        val project = project()

        project.declareTestSets(TestSet.COMPONENT, TestSet.COMPONENT)

        assertEquals(setOf(TestSet.COMPONENT), project.failingWithoutATest())
        assertEquals(setOf("com.spartanlabs.testing.component.*"), project.testTask("test").filter.includePatterns)
    }

    @JUnitTest
    fun `a named set without a task fails with Gradle's exception`() {
        val project = project(registered = listOf(TestSet.GATING))

        val failure = assertFailsWith<UnknownTaskException> { project.declareTestSets(TestSet.GATING, TestSet.COMPONENT) }

        assertTrue("componentTest" in failure.message.orEmpty(), failure.message)
    }
}
