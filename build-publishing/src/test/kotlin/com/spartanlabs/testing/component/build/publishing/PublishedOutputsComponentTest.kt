package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.kotlinJvmOutputs
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the published outputs of a Kotlin/JVM module in memory: the Kotlin files of its main sources, which
 * Gradle's own model holds under the Kotlin plugin, the artifacts of its runtime classpath and not of its tests', and
 * the jars a module without such tasks does not have.
 */
class PublishedOutputsComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the sources are the Kotlin files of the main source set`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        listOf("src/main/kotlin/a/A.kt", "src/main/kotlin/a/notes.txt", "src/test/kotlin/a/T.kt").forEach {
            project.file(it).apply { parentFile.mkdirs() }.writeText("")
        }

        assertEquals(
            setOf("a/A.kt"),
            project.kotlinJvmOutputs().sources.files
                .map { it.relativeTo(project.file("src/main/kotlin")).invariantSeparatorsPath }
                .toSet(),
        )
    }

    @JUnitTest
    fun `the runtime artifacts are the runtime classpath's, without the tests' runtime`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        // Each file is built by a task of its own, which tells the two apart without resolving a file: a resolution
        // would keep a file of the test's Gradle user home open, and Windows does not delete an open file.
        val runtime = project.tasks.register("makeRuntime")
        val testRuntime = project.tasks.register("makeTestRuntime")
        project.dependencies.add("implementation", project.files("runtime.jar").builtBy(runtime))
        project.dependencies.add("testRuntimeOnly", project.files("logback.jar").builtBy(testRuntime))

        val artifacts = project.kotlinJvmOutputs().runtimeArtifacts.artifactFiles
        val builders = artifacts.buildDependencies.getDependencies(null).map { it.name }.toSet()

        assertTrue("makeRuntime" in builders, "$builders")
        assertFalse("makeTestRuntime" in builders, "$builders")
    }

    @JUnitTest
    fun `a module with no sources jar or javadoc jar task has neither jar`() {
        val outputs = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING).kotlinJvmOutputs()

        assertFalse(outputs.sourcesJar.isPresent)
        assertFalse(outputs.javadocJar.isPresent)
    }
}
