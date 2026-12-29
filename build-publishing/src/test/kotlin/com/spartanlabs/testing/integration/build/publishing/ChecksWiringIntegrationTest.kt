package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - how the checks join a build of two libraries and a module that publishes nothing: `a` with the
 * checks as they come, and `b` with the logging check off, its test fixtures kept out, the umbrella checks over `a`,
 * and `c` on its runtime classpath. `check` runs the checks that are on; every publication, to Maven Local, to a
 * repository of the script and to Maven Central, comes after the release-metadata check and the test-fixtures check,
 * which is skipped without its setting; with isolated projects both libraries' checks run, but for the Kotlin-floor
 * check, which is skipped without a floor and leaves the published standard library the Kotlin plugin's; and a check
 * run by name from the root skips the library that switched it off, without building its dependency.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ChecksWiringIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var check: BuildResult
    private lateinit var publications: Map<String, BuildResult>
    private lateinit var isolated: BuildResult
    private lateinit var logging: BuildResult

    @BeforeAll
    fun runTheBuilds() {
        val body = LibrarySamples.published("1.0")
        //language=kotlin
        val umbrellaOverA = """spartanBuild { checks { umbrellaJars { modules.add("a") } } }""" + "\n"
        val modules = mapOf(
            "a" to LibrarySamples.script(body),
            "b" to LibrarySamples.script(
                body + CheckSamples.LOGGING_OFF + LibrarySamples.FIXTURES_KEPT_OUT + umbrellaOverA +
                    CheckSamples.dependency("implementation", "project(\":c\")"),
            ),
            "c" to LibrarySamples.script("", listOf(PluginIds.JVM_LIBRARY)),
        )
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules).withGreeter("a")
        workspace = ProjectWorkspace.create("cw").getOrThrow()
        workspace.write(sample).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        check = build.build("check", DRY_RUN)
        publications = PUBLICATIONS.keys.associateWith { build.build(it, DRY_RUN) }
        // Before the build with isolated projects, which runs the same check.
        logging = build.build("verifyNoLoggingBackend")
        isolated = build.build(
            "verifyJavaFloor", "verifyKotlinFloor", "verifyReleasableMetadata", "verifyNoLoggingBackend",
            FIXTURES_CHECK,
            // Switches Gradle's isolated projects on; Gradle names the property `unsafe` because it is incubating.
            "-Dorg.gradle.unsafe.isolated-projects=true",
        )
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    // The tasks a dry run lists, in their order.
    private fun BuildResult.listed(): List<String> =
        output.lines().filter { it.endsWith(" SKIPPED") }.map { it.removeSuffix(" SKIPPED") }

    @JUnitTest
    fun `check runs the checks that are on, and none that is off`() {
        val listed = check.listed()

        listOf("verifyJavaFloor", "verifyKotlinFloor", "verifyReleasableMetadata", "verifyNoLoggingBackend").forEach {
            assertTrue(":a:$it" in listed, check.output)
        }
        listOf("verifyUmbrellaSourcesJar", "verifyUmbrellaJavadocJar").forEach {
            assertFalse(":a:$it" in listed, check.output)
            assertTrue(":b:$it" in listed, check.output)
        }
        assertTrue(":b:verifyJavaFloor" in listed && ":b:verifyReleasableMetadata" in listed, check.output)
        assertTrue(":b:$FIXTURES_CHECK" in listed, check.output)
        assertFalse(":b:verifyNoLoggingBackend" in listed, check.output)
    }

    @JUnitTest
    fun `every publication comes after the release-metadata check and the test-fixtures check`() {
        PUBLICATIONS.forEach { (task, publication) ->
            val listed = publications.getValue(task).listed()
            listOf("a", "b").forEach {
                listOf("verifyReleasableMetadata", FIXTURES_CHECK).forEach { name ->
                    val check = listed.indexOf(":$it:$name")
                    assertTrue(check >= 0, "$name in $task: $listed")
                    assertTrue(check < listed.indexOf(":$it:$publication"), "$name in $task: $listed")
                }
            }
        }
    }

    @JUnitTest
    fun `with isolated projects the checks of both libraries run`() {
        assertTrue("Isolated Projects is an incubating feature." in isolated.output, isolated.output)
        listOf(":a:verifyJavaFloor", ":b:verifyJavaFloor", ":a:verifyReleasableMetadata", ":b:verifyReleasableMetadata")
            .forEach { assertEquals(TaskOutcome.SUCCESS, isolated.task(it)?.outcome, isolated.output) }
    }

    @JUnitTest
    fun `without a Kotlin floor its check is skipped, and the published standard library is the Kotlin plugin's`() {
        listOf("a", "b").forEach { library ->
            assertEquals(TaskOutcome.SKIPPED, isolated.task(":$library:verifyKotlinFloor")?.outcome, isolated.output)
            val metadata = ModuleMetadata.parse(workspace.resolve("$library/build/publications/maven/module.json"))
            val published = metadata.getOrThrow().variant("apiElements").getOrThrow().dependencies

            assertEquals(
                listOf("org.jetbrains.kotlin:kotlin-stdlib:${catalogVersion("kotlin")}"),
                published.map { "$it" },
                library,
            )
        }
    }

    @JUnitTest
    fun `the test-fixtures check runs where its setting is set, and is skipped where it is not`() {
        assertEquals(TaskOutcome.SUCCESS, isolated.task(":b:$FIXTURES_CHECK")?.outcome, isolated.output)
        assertEquals(TaskOutcome.SKIPPED, isolated.task(":a:$FIXTURES_CHECK")?.outcome, isolated.output)
    }

    @JUnitTest
    fun `a check run by name skips the library that switched it off, and does not build its dependency`() {
        assertEquals(TaskOutcome.SUCCESS, logging.task(":a:verifyNoLoggingBackend")?.outcome, logging.output)
        assertEquals(TaskOutcome.SKIPPED, logging.task(":b:verifyNoLoggingBackend")?.outcome, logging.output)
        assertNull(logging.task(":c:jar"), logging.output)
    }

    private companion object {
        const val DRY_RUN = "--dry-run"
        const val FIXTURES_CHECK = "verifyTestFixturesPublication"

        // Each task that publishes every library, and the task of it that publishes the library's publication.
        val PUBLICATIONS = mapOf(
            "publishToMavenLocal" to "publishMavenPublicationToMavenLocal",
            "publishAllPublicationsToLocalRepository" to "publishMavenPublicationToLocalRepository",
            "publishAllPublicationsToMavenCentralRepository" to "publishMavenPublicationToMavenCentralRepository",
        )
    }
}
