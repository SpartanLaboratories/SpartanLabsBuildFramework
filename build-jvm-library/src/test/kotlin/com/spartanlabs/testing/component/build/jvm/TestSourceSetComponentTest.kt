package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.jvm.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.SourceSet
import org.gradle.api.tasks.testing.Test
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the `test` source set of an in-memory library: each named test set runs its classes on its class
 * path, also when a script replaces that path later, and its configurations hold the organization's test dependencies.
 */
class TestSourceSetComponentTest {

    @TempDir lateinit var directory: File

    private val sets = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    private val Project.testSource: SourceSet
        get() = extensions.getByType(JavaPluginExtension::class.java).sourceSets.getByName("test")

    private fun Project.setTask(set: String): Test = tasks.named("${set}Test", Test::class.java).get()

    private fun Project.declared(configuration: String): Set<String> =
        configurations.getByName(configuration).dependencies.map { "${it.group}:${it.name}" }.toSet()

    @JUnitTest
    fun `each set runs the source set's classes on its class path, also one a script puts there later`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
        val classes = project.testSource.output.classesDirs.files
        val classpath = project.files("classes", "library.jar")

        // Plain files, because an in-memory project has no repository to resolve the source set's own path from.
        project.testSource.runtimeClasspath = classpath

        assertTrue(classes.any { it.endsWith("classes/kotlin/test") }, "$classes")
        sets.map { project.setTask(it) }.forEach { task ->
            assertEquals(classes, task.testClassesDirs.files, task.name)
            assertEquals(classpath.files, task.classpath.files, task.name)
        }
    }

    @JUnitTest
    fun `the test configurations have the organization's test dependencies`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        val implementation = project.declared("testImplementation")
        listOf(
            "org.junit:junit-bom",
            "org.junit.jupiter:junit-jupiter",
            "org.jetbrains.kotlin:kotlin-test-junit5",
        ).forEach { assertTrue(it in implementation, "$implementation") }
        assertEquals(
            setOf("org.junit.platform:junit-platform-launcher", "ch.qos.logback:logback-classic"),
            project.declared("testRuntimeOnly"),
        )
    }
}
