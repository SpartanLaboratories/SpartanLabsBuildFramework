package com.spartanlabs.testing.nonfunctional.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.configurationCacheProblems
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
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
 * Nonfunctional tests - the configuration cache and isolated projects over a library of two modules, `a` and `b`, that
 * applies the framework's plugins by alias from its test publication, with both plugins named at the root beside Dokka
 * for one API reference. Both have a Kotlin floor, and `a`, which publishes its test fixtures on purpose, is an `api`
 * dependency of `b`. A build of the POMs, the API reference, the Kotlin-floor check and the test-fixtures check stores a
 * configuration cache entry with no problem, the same build reuses it, and a publication of both modules to their own
 * repositories, with the two checks, succeeds under isolated projects, with no problem.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConfigurationCacheAndIsolatedProjectsNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var stored: BuildResult
    private lateinit var reused: BuildResult
    private lateinit var isolated: BuildResult

    @BeforeAll
    fun buildThreeTimes() {
        workspace = ProjectWorkspace.create("ci").getOrThrow()
        workspace.write(
            SampleProject.multiProject(
                AcceptanceRepositories.source(),
                "cache",
                ROOT_SCRIPT,
                mapOf("a" to MODULE_SCRIPT + FIXTURES_OF_A, "b" to MODULE_SCRIPT + API_OF_B),
                gradleProperties = SampleProject.GRADLE_PROPERTIES + "group=${LibrarySample.GROUP}\nversion=$VERSION\n",
                dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
            )
                .withFile("a/src/main/kotlin/sample/a/A.kt", declaration("a"))
                .withFile("a/src/testFixtures/kotlin/sample/a/FixtureA.kt", FIXTURE)
                .withFile("b/src/main/kotlin/sample/b/B.kt", declaration("b")),
        ).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        stored = build.build(*TASKS)
        reused = build.build(*TASKS)
        // --rerun, an option of the task before it, runs a check again that the first build has already passed.
        isolated = build.build(
            "publishAllPublicationsToOwnRepository",
            FLOOR_CHECK, "--rerun",
            FIXTURES_CHECK, "--rerun",
            "-Dorg.gradle.unsafe.isolated-projects=true",
        )
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the first build stores a configuration cache entry with no problem`() {
        assertTrue("Configuration cache entry stored." in stored.output, stored.output)
        assertEquals(emptyList(), stored.output.configurationCacheProblems())
    }

    @JUnitTest
    fun `the same build reuses the entry with no problem`() {
        assertTrue("Configuration cache entry reused." in reused.output, reused.output)
        assertEquals(emptyList(), reused.output.configurationCacheProblems())
    }

    @JUnitTest
    fun `both modules publish under isolated projects with no problem`() {
        assertTrue("Isolated Projects is an incubating feature." in isolated.output, isolated.output)
        assertEquals(emptyList(), isolated.output.configurationCacheProblems())
        listOf("a", "b").forEach { module ->
            val files = workspace.resolve("$module/build/own-repo").moduleDirectory(LibrarySample.GROUP, module, VERSION).fileNames()
            assertTrue(files.any { it.endsWith(".jar") } && files.any { it.endsWith(".pom") }, "$module: $files")
        }
    }

    @JUnitTest
    fun `the Kotlin-floor check runs in the stored build, holds in the reused one and runs under isolated projects`() {
        listOf("a", "b").forEach { module ->
            val outcomes = listOf(stored, reused, isolated).map { it.task(":$module:$FLOOR_CHECK")?.outcome }
            assertEquals(listOf(TaskOutcome.SUCCESS, TaskOutcome.UP_TO_DATE, TaskOutcome.SUCCESS), outcomes, module)
        }
        // Without its test fixtures: the jar of a, kotlin-stdlib and the annotations it depends on.
        val report = Files.readString(workspace.resolve("b/build/reports/kotlin-floor/$FLOOR_CHECK.txt"))
        assertTrue(report.trim().endsWith(" in 3 dependency jars"), report)
    }

    @JUnitTest
    fun `the check of a module's published test fixtures does the same, and their jar is published`() {
        val outcomes = listOf(stored, reused, isolated).map { it.task(":a:$FIXTURES_CHECK")?.outcome }
        assertEquals(listOf(TaskOutcome.SUCCESS, TaskOutcome.UP_TO_DATE, TaskOutcome.SUCCESS), outcomes)
        val files = workspace.resolve("a/build/own-repo").moduleDirectory(LibrarySample.GROUP, "a", VERSION).fileNames()
        assertTrue(files.any { it.endsWith("-test-fixtures.jar") }, "$files")
    }

    private companion object {
        const val VERSION = "1.0.0-SNAPSHOT"
        const val FLOOR_CHECK = "verifyKotlinFloor"
        const val FIXTURES_CHECK = "verifyTestFixturesPublication"
        val TASKS =
            arrayOf("generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml", FLOOR_CHECK, FIXTURES_CHECK)

        /** What the script of `b` has after [MODULE_SCRIPT]. */
        //language=kotlin
        const val API_OF_B: String = """dependencies { api(project(":a")) }""" + "\n"

        /** What the script of `a` has after [MODULE_SCRIPT]: test fixtures that are published on purpose. */
        //language=kotlin
        val FIXTURES_OF_A: String = """
            |apply(plugin = "java-test-fixtures")
            |
            |@OptIn(com.spartanlabs.build.ExperimentalSpartanBuildApi::class)
            |spartanBuild {
            |    testFixtures { publication = com.spartanlabs.build.publishing.TestFixturesPublication.PUBLISHED }
            |}
            |""".trimMargin()

        /** The test fixture of `a`. */
        //language=kotlin
        val FIXTURE: String = """
            |package sample.a
            |
            |/** The name of the module, in a test. */
            |public val fixtureOfA: String = namea()
            |""".trimMargin()

        //language=kotlin
        val ROOT_SCRIPT: String = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library) apply false
            |    alias(spartan.plugins.build.publishing) apply false
            |    alias(spartan.plugins.dokka)
            |}
            |
            |dependencies {
            |    dokka(project(":a"))
            |    dokka(project(":b"))
            |}
            |""".trimMargin()

        //language=kotlin
        val MODULE_SCRIPT: String = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |spartanBuild {
            |    kotlinFloor = "2.4.0"
            |    repository { url = "${LibrarySample.REPOSITORY_URL}" }
            |    pom { description = "${LibrarySample.DESCRIPTION}" }
            |    apiDocs { footer = "${LibrarySample.FOOTER}" }
            |}
            |
            |publishing {
            |    repositories { maven { name = "own"; url = uri(layout.projectDirectory.dir("build/own-repo")) } }
            |}
            |""".trimMargin()

        //language=kotlin
        fun declaration(module: String): String = """
            |package sample.$module
            |
            |/** Names the module. */
            |public fun name$module(): String = "$module" + "!"
            |""".trimMargin()
    }
}
