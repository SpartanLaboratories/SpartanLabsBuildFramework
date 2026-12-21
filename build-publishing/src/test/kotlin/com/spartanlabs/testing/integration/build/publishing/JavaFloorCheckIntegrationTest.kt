package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the Java-floor check in one build of six libraries, each with `sample.Greeter`: one with the JVM
 * library plugin at the floor 17 passes and writes its one-line report; one whose runtime classpath holds a jar with a
 * class of Java 22 fails and names the entry; one with the Kotlin plugin alone at the default floor of 11 fails, for
 * its classes and its variants are of Java 21; one with the Kotlin plugin alone that compiles to Java 11 passes; and
 * with the Kotlin plugin alone, where nothing else reads the floor, a floor of 9 and a floor with no value are refused.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JavaFloorCheckIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun runTheChecks() {
        val alone = listOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val modules = mapOf(
            WITHIN to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.FLOOR_17),
            ABOVE to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.TOO_NEW_AT_RUNTIME),
            ALONE to LibrarySamples.script(LibrarySamples.SETTINGS, alone),
            TARGET to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.TARGET_11, alone),
            LOW to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.FLOOR_9, alone),
            UNSET to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.NO_FLOOR, alone),
        )
        val sample = modules.keys.fold(SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)) {
                library, module ->
            library.withGreeter(module)
        }
        workspace = ProjectWorkspace.create("jf").getOrThrow()
        workspace.write(sample).getOrThrow()
        CheckSamples.writeJarOfMajor(workspace, "$ABOVE/${CheckSamples.TOO_NEW_JAR}", major = 66)

        // --continue runs every module's check whatever another's does; --info shows the passing check's line.
        result = NestedBuild(workspace, PluginSource.Injected).run(TASK, "--continue", "--info")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun outcome(module: String): TaskOutcome? = result.task(":$module:$TASK")?.outcome

    @JUnitTest
    fun `a library with the JVM library plugin at its floor passes and writes a report of one line`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(WITHIN), result.output)
        val report = Files.readAllLines(workspace.resolve("$WITHIN/build/reports/java-floor/$TASK.txt"))

        assertEquals(1, report.size, "$report")
        assertTrue(report.single().startsWith("java floor 17 (class-file major <= 61): 1 class in 1 jar, "), "$report")
        assertTrue("spartanBuild: :$WITHIN:$TASK passed: ${report.single()}" in result.output, result.output)
    }

    @JUnitTest
    fun `a dependency with a class above the floor fails and names the entry`() {
        assertEquals(TaskOutcome.FAILED, outcome(ABOVE), result.output)
        assertTrue(
            "too-new.jar!${CheckSamples.TOO_NEW_CLASS}: class-file major 66 (Java 22), above 55 (Java 11)" in
                result.output,
            result.output,
        )
    }

    @JUnitTest
    fun `the Kotlin plugin alone at the default floor fails for its classes and its variants`() {
        assertEquals(TaskOutcome.FAILED, outcome(ALONE), result.output)
        assertTrue(
            "$ALONE.jar!sample/Greeter.class: class-file major 65 (Java 21), above 55 (Java 11)" in result.output,
            result.output,
        )
        assertTrue("declares org.gradle.jvm.version 21, not 11" in result.output, result.output)
    }

    @JUnitTest
    fun `the Kotlin plugin alone that compiles to Java 11 passes`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(TARGET), result.output)
    }

    @JUnitTest
    fun `with the Kotlin plugin alone a floor below 11 and a floor with no value are refused`() {
        assertEquals(TaskOutcome.FAILED, outcome(LOW), result.output)
        assertEquals(TaskOutcome.FAILED, outcome(UNSET), result.output)
        listOf(
            "> spartanBuild.javaFloor is not a Java release of 11 or newer: '9'. It takes the oldest release the " +
                "library runs on, such as 17.",
            "> spartanBuild.javaFloor has no value. It takes the oldest Java release the library runs on, such as 17.",
        ).forEach { assertTrue(it in result.output, result.output) }
    }

    private companion object {
        const val TASK = "verifyJavaFloor"

        const val WITHIN = "within"
        const val ABOVE = "above"
        const val ALONE = "alone"
        const val TARGET = "target"
        const val LOW = "low"
        const val UNSET = "unset"
    }
}
