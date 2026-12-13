package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
import com.spartanlabs.testing.support.harness.text
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.random.Random
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.GradleRunner
import org.gradle.testkit.runner.InvalidPluginMetadataException
import org.gradle.testkit.runner.internal.DefaultGradleRunner
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [NestedBuild] without starting a build: the project directory, arguments, TestKit directory,
 * environment and plugin classpath of the runner it configures, over a temporary directory and an environment given by
 * the test, and the two constants of its contract, and what the scrub logs.
 */
class NestedBuildComponentTest {

    @TempDir lateinit var projects: Path

    @TempDir lateinit var testKitHome: File

    private val random = Random(0)

    private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("nested", projects.toString(), random).getOrThrow()

    // The public GradleRunner has no reader for its TestKit directory, so this one read goes through TestKit's own class.
    private fun GradleRunner.testKitDirectory(): File = (this as DefaultGradleRunner).testKitDirProvider.dir

    //region the contract's names
    @JUnitTest
    fun `the two constants are the contract's names`() {
        assertEquals("buildframework.testkit.home", NestedBuild.TESTKIT_HOME_PROPERTY)
        assertEquals("ORG_GRADLE_PROJECT_", NestedBuild.SCRUBBED_ENVIRONMENT_PREFIX)
    }
    //endregion

    //region the runner
    @JUnitTest
    fun `the runner has the workspace directory, the arguments, the TestKit directory and the given environment scrubbed`() {
        val workspace = workspace()

        val runner = NestedBuild(
            workspace,
            injectPluginClasspath = false,
            testKitDirectory = testKitHome,
            environment = ENVIRONMENT,
        ).runner("a", "b")

        assertEquals(workspace.dir.toFile(), runner.projectDir)
        assertEquals(listOf("a", "b"), runner.arguments)
        assertEquals(testKitHome, runner.testKitDirectory())
        assertEquals(mapOf("PATH" to "path"), runner.environment)
        assertFalse(runner.isDebug)
    }

    @JUnitTest
    fun `a runner given no TestKit directory has TestKit's default`() {
        val runner = NestedBuild(workspace(), injectPluginClasspath = false, testKitDirectory = null, environment = ENVIRONMENT)
            .runner("help")

        assertEquals(GradleRunner.create().testKitDirectory(), runner.testKitDirectory())
    }

    @JUnitTest
    fun `the runner without injection has no plugin classpath`() {
        val runner = NestedBuild(
            workspace(),
            injectPluginClasspath = false,
            testKitDirectory = testKitHome,
            environment = ENVIRONMENT,
        ).runner("help")

        assertTrue(runner.pluginClasspath.isEmpty(), runner.pluginClasspath.toString())
    }

    @JUnitTest
    fun `injecting the plugin classpath without plugin-under-test metadata throws TestKit's InvalidPluginMetadataException`() {
        val build = NestedBuild(workspace(), injectPluginClasspath = true, testKitDirectory = testKitHome, environment = ENVIRONMENT)

        val failure = assertFailsWith<InvalidPluginMetadataException> { build.runner("help") }

        assertTrue("plugin-under-test-metadata.properties" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `a project directory under the workspace is used`() {
        val workspace = workspace()
        val producer = Files.createDirectories(workspace.resolve("producer"))

        val runner = NestedBuild(
            workspace,
            injectPluginClasspath = false,
            projectDir = producer,
            testKitDirectory = testKitHome,
            environment = ENVIRONMENT,
        ).runner("help")

        assertEquals(producer.toFile(), runner.projectDir)
    }

    @JUnitTest
    fun `the constructor taking a published source builds a runner without injecting, with the environment scrubbed and debug off`() {
        val workspace = workspace()
        val source = PluginSource.Published(
            listOf(FileRepository("r1", workspace.resolve("repo"), setOf("g1"))),
            "1.0.0-SNAPSHOT",
        )

        val runner = NestedBuild(workspace, source, testKitDirectory = testKitHome, environment = ENVIRONMENT).runner("help")

        assertTrue(runner.pluginClasspath.isEmpty(), runner.pluginClasspath.toString())
        assertEquals(workspace.dir.toFile(), runner.projectDir)
        assertEquals(testKitHome, runner.testKitDirectory())
        assertEquals(mapOf("PATH" to "path"), runner.environment)
        assertFalse(runner.isDebug)
    }

    @JUnitTest
    fun `the scrub logs how many variables it removed and none of their names or values`() {
        val (scrubbed, events) = recordingHarnessLogs {
            NestedBuild.scrubbedEnvironment(mapOf("ORG_GRADLE_PROJECT_signingKeyCanary" to "scrub-value-9P", "PATH" to "path"))
        }

        assertEquals(mapOf("PATH" to "path"), scrubbed)
        assertEquals(
            listOf(Level.DEBUG to "removed 1 ORG_GRADLE_PROJECT_ variables from the environment"),
            events.levelsAndMessages(),
        )
        events.forEach { event ->
            assertFalse("signingKeyCanary" in event.text(), event.text())
            assertFalse("scrub-value-9P" in event.text(), event.text())
        }
    }

    @JUnitTest
    fun `the constructor taking the injected source injects the plugin classpath`() {
        val build = NestedBuild(workspace(), PluginSource.Injected, testKitDirectory = testKitHome, environment = ENVIRONMENT)

        assertFailsWith<InvalidPluginMetadataException> { build.runner("help") }
    }
    //endregion

    private companion object {
        // An environment of the test's own: one variable the scrub removes and one it keeps.
        val ENVIRONMENT = mapOf("ORG_GRADLE_PROJECT_planted" to "planted", "PATH" to "path")
    }
}
