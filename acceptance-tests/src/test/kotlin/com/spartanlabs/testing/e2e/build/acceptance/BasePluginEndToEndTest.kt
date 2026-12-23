package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the base plugin from the framework's test publication, in a library of two modules, `a` and `b`,
 * each applying the Kotlin plugin and the base plugin by catalog alias and nothing else of the framework: `check`
 * passes with an empty root script and with one that names both plugins with `apply false`, and in each build detekt,
 * which came with the base plugin, analyses both modules under the library's own configuration, which lifts the
 * violation in `a`. Without that file, `:a:detektMain` fails on the violation, which the framework's configuration
 * refuses.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class BasePluginEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var withoutRootLines: BuildResult
    private lateinit var withRootLines: BuildResult
    private lateinit var withoutOwnConfig: BuildResult

    @BeforeAll
    fun checkTheLibraryUnderBothRootScripts() {
        workspace = ProjectWorkspace.create("bp").getOrThrow()
        workspace.write(
            SampleProject.multiProject(
                AcceptanceRepositories.source(),
                "base",
                "",
                mapOf("a" to MODULE_SCRIPT, "b" to MODULE_SCRIPT),
                dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
            )
                .withFile("a/src/main/kotlin/sample/a/Calls.kt", VIOLATION)
                .withFile("b/src/main/kotlin/sample/b/Plain.kt", PLAIN)
                .withFile(DETEKT_CONFIG_FILE, DETEKT_CONFIG),
        ).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        withoutRootLines = build.build("check")
        workspace.write(SampleProject.EMPTY.withFile(SampleProject.BUILD_SCRIPT_FILE, ROOT_SCRIPT)).getOrThrow()
        // The plugins and the sources are those of the first build, so detekt runs again rather than being up to date.
        withRootLines = build.build("check", "--rerun-tasks")
        Files.delete(workspace.resolve(DETEKT_CONFIG_FILE))
        withoutOwnConfig = build.buildAndFail(":a:detektMain")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `with an empty root script, check passes and detekt analyses both modules under the library's configuration`() {
        listOf(":a:detektMain", ":b:detektMain").forEach { task ->
            assertEquals(TaskOutcome.SUCCESS, withoutRootLines.task(task)?.outcome, task)
        }
    }

    @JUnitTest
    fun `with both plugins named at the root, check passes and detekt analyses both modules`() {
        listOf(":a:detektMain", ":b:detektMain").forEach { task ->
            assertEquals(TaskOutcome.SUCCESS, withRootLines.task(task)?.outcome, task)
        }
    }

    @JUnitTest
    fun `without the library's own configuration, detekt fails on the violation in a`() {
        assertEquals(TaskOutcome.FAILED, withoutOwnConfig.task(":a:detektMain")?.outcome)
        assertTrue("[SuspendFunSwallowedCancellation]" in withoutOwnConfig.output, withoutOwnConfig.output)
    }

    private companion object {
        const val DETEKT_CONFIG_FILE = "config/detekt/detekt.yml"

        //language=kotlin
        const val MODULE_SCRIPT = """plugins {
    alias(spartan.plugins.kotlin.jvm)
    alias(spartan.plugins.build.base)
}
"""

        //language=kotlin
        const val ROOT_SCRIPT = """plugins {
    alias(spartan.plugins.kotlin.jvm) apply false
    alias(spartan.plugins.build.base) apply false
}
"""

        // runCatching around a call of a suspend function also catches its cancellation: the violation the framework's
        // detekt configuration refuses and the library's own file lifts.
        //language=kotlin
        val VIOLATION: String = """
            |package sample.a
            |
            |import kotlin.coroutines.resume
            |import kotlin.coroutines.suspendCoroutine
            |
            |suspend fun echo(value: Int): Int = suspendCoroutine { it.resume(value) }
            |
            |suspend fun call(value: Int): Result<Int> = runCatching { echo(value) }
            |""".trimMargin()

        //language=kotlin
        val PLAIN: String = """
            |package sample.b
            |
            |fun twice(value: Int): Int = value + value
            |""".trimMargin()

        //language=yaml
        val DETEKT_CONFIG: String = """
            |coroutines:
            |  SuspendFunSwallowedCancellation:
            |    active: false
            |""".trimMargin()
    }
}
