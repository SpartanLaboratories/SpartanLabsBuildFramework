package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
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
 * Component tests - `buildframework.markers-line` applied by id to an in-memory project whose Gradle properties come from
 * the test's own Gradle user home: the module's version becomes `markersVersion` and its group stays as it was; applied
 * after `buildframework.publication`, which reads the version once, it fails naming the project; without
 * `markersVersion` it fails naming the property.
 */
class MarkersLineConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    // A subproject `:module`, so a failure names a path of its own, with the Gradle properties given.
    private fun module(properties: String = "markersVersion=2.0.0-SNAPSHOT\n"): Project {
        gradleUserHome.resolve("gradle.properties").writeText(properties)
        val root = conventionProject(projectDir, gradleUserHome, name = "root")
        return ProjectBuilder.builder().withName("module").withParent(root).withProjectDir(projectDir.resolve("module")).build()
            .also { module ->
                module.group = "io.github.spartanlaboratories"
                module.version = "1.0.0-SNAPSHOT"
            }
    }

    // The messages of a failure and of each of its causes: Gradle wraps a plugin's exception in its own.
    private fun Throwable.messages(): List<String> = generateSequence(this) { it.cause }.mapNotNull { it.message }.toList()

    @JUnitTest
    fun `the version becomes markersVersion`() {
        assertEquals("2.0.0-SNAPSHOT", module().applying("buildframework.markers-line").version.toString())
    }

    @JUnitTest
    fun `the group stays as it was`() {
        assertEquals("io.github.spartanlaboratories", module().applying("buildframework.markers-line").group.toString())
    }

    @JUnitTest
    fun `applied after buildframework_publication it fails naming the project`() {
        val project = module().applying("buildframework.publication")

        val failure = assertFailsWith<Exception> { project.applying("buildframework.markers-line") }

        val expected = "buildframework.markers-line comes before buildframework.publication in :module, which reads the version once"
        assertTrue(expected in failure.messages(), failure.messages().toString())
    }

    @JUnitTest
    fun `without markersVersion it fails naming the property`() {
        val project = module(properties = "")

        val failure = assertFailsWith<Exception> { project.applying("buildframework.markers-line") }

        val expected = "buildframework.markers-line: :module has no markersVersion, which the root gradle.properties sets"
        assertTrue(expected in failure.messages(), failure.messages().toString())
    }
}
