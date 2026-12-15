package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 2. Intended Function
import kotlinx.validation.ApiValidationExtension
import kotlinx.validation.KotlinApiBuildTask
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
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the binary-compatibility check of an in-memory library: it is part of `check`, and it leaves out
 * what carries the library's opt-in marker or a marker the script sets on the validator's own extension.
 */
class ApiValidationComponentTest {

    @TempDir lateinit var directory: File

    private val marker = "com.example.ExperimentalExampleApi"
    private val other = "com.example.InternalExampleApi"

    private val Project.validation: ApiValidationExtension
        get() = extensions.getByType(ApiValidationExtension::class.java)

    private fun Project.markersLeftOut(): Set<String> =
        tasks.named("apiBuild", KotlinApiBuildTask::class.java).get().nonPublicMarkers.get()

    @JUnitTest
    fun `check runs the binary-compatibility check`() {
        val check = inMemoryProject(directory, PluginIds.JVM_LIBRARY).tasks.getByName("check")

        assertTrue("apiCheck" in check.taskDependencies.getDependencies(check).map { it.name })
    }

    @JUnitTest
    fun `a library without a marker leaves nothing out`() {
        assertEquals(emptySet(), inMemoryProject(directory, PluginIds.JVM_LIBRARY).markersLeftOut())
    }

    @JUnitTest
    fun `the library's marker joins the ones a script adds to the validator's own extension`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.spartanBuild.experimentalMarker.set(marker)
        project.validation.nonPublicMarkers.add(other)

        assertEquals(setOf(marker, other), project.markersLeftOut())
    }

    @JUnitTest
    fun `the library's marker stays when a script replaces the validator's own markers`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.spartanBuild.experimentalMarker.set(marker)
        project.validation.nonPublicMarkers = mutableSetOf(other)

        assertEquals(setOf(marker, other), project.markersLeftOut())
    }

    @JUnitTest
    fun `markers set after the task exists are left out too`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
        val apiBuild = project.tasks.named("apiBuild", KotlinApiBuildTask::class.java).get()

        project.spartanBuild.experimentalMarker.set(marker)
        project.validation.nonPublicMarkers.add(other)

        assertEquals(setOf(marker, other), apiBuild.nonPublicMarkers.get())
    }

    @JUnitTest
    fun `a marker without its package fails, and the failure names the setting`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.spartanBuild.experimentalMarker.set("ExperimentalExampleApi")

        val failure = assertFailsWith<Exception> { project.markersLeftOut() }
        val messages = generateSequence<Throwable>(failure) { it.cause }.map { it.message.orEmpty() }.toList()
        assertTrue(messages.any { it.startsWith("spartanBuild.experimentalMarker is not ") }, "$messages")
    }
}
