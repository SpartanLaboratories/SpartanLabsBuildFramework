package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withFixture
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
import com.spartanlabs.testing.support.publishing.LibrarySamples.withPluginClass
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
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - Gradle's configuration cache and isolated projects, in a build that publishes two libraries with
 * a theme to a directory. The first build stores the cache with no problem, and creates neither of the Maven publish
 * plugin's tasks for an upload to Maven Central. The second reuses it and does not generate the API references again.
 * The third has one more style sheet, which reaches the pages. The release-metadata check, the Kotlin-floor check and
 * the test-fixtures check of the libraries, which have a floor and of which `a` publishes its test fixtures and `b`
 * keeps them out, run in the first and are up to date in the second. A Gradle plugin module, and a version catalog,
 * which has no footer, stand beside the libraries in all three: both are published in the second as well, and the
 * catalog's API reference is skipped.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class BuildFeaturesIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var createdByFirst: Set<String>
    private lateinit var second: BuildResult
    private lateinit var third: BuildResult

    @BeforeAll
    fun buildThreeTimes() {
        // At a snapshot version and without a key nothing is signed.
        val body = LibrarySamples.published("1.0-SNAPSHOT") + LibrarySamples.CREATED
        val modules = FIXTURES.mapValues { (_, fixtures) ->
            LibrarySamples.script(body + CheckSamples.KOTLIN_FLOOR + fixtures, LibrarySamples.WITH_TEST_FIXTURES)
        } + mapOf(
            PLUGIN to LibrarySamples.pluginScript(
                LibrarySamples.published("1.0-SNAPSHOT") + LibrarySamples.twoPlugins("com.example"),
            ),
            CATALOG to LibrarySamples.catalogScript(
                LibrarySamples.published("1.0-SNAPSHOT", LibrarySamples.CATALOG_SETTINGS),
            ),
        )
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withFile(
                "docs/dokka/styles/theme.css",
                //language=CSS
                ":root { --sample: 1; }\n",
            )
            .withFile(
                "docs/brand/mark.svg",
                //language=XML
                """<svg xmlns="http://www.w3.org/2000/svg"/>""",
            )
        workspace = ProjectWorkspace.create("bf").getOrThrow()
        val sources = MODULES.fold(sample) { libraries, module -> libraries.withGreeter(module).withFixture(module) }
        workspace.write(sources.withPluginClass(PLUGIN)).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        first = build.build(*ARGUMENTS)
        // What the first build created, read before the next builds, which may create tasks too.
        createdByFirst = LibrarySamples.createdTasks(workspace)
        second = build.build(*ARGUMENTS)
        Files.writeString(
            workspace.resolve("docs/dokka/styles/added.css"),
            //language=CSS
            ":root { --added: 1; }\n",
        )
        third = build.build(*ARGUMENTS)
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun BuildResult.references(): List<TaskOutcome?> =
        MODULES.map { task(":$it:dokkaGeneratePublicationHtml")?.outcome }

    @JUnitTest
    fun `the plugin works with isolated projects, and the configuration cache is reused`() {
        listOf("Isolated Projects is an incubating feature.", "Configuration cache entry stored.").forEach {
            assertTrue(it in first.output, first.output)
        }
        assertFalse("problem" in first.output, first.output)
        assertTrue("Configuration cache entry reused." in second.output, second.output)
        MODULES.forEach {
            assertEquals(TaskOutcome.SUCCESS, second.task(":$it:publishMavenPublicationToLocalRepository")?.outcome)
        }
    }

    @JUnitTest
    fun `a build that does not upload to Maven Central creates neither task of the upload`() {
        val report = "Created by the first build: $createdByFirst\n${first.output}"
        MODULES.forEach {
            assertTrue(":$it:publishMavenPublicationToLocalRepository" in createdByFirst, report)
            listOf("prepareMavenCentralPublishing", "enableAutomaticMavenCentralPublishing").forEach { task ->
                assertFalse(":$it:$task" in createdByFirst, report)
            }
        }
    }

    @JUnitTest
    fun `a second build finds the API reference up to date`() {
        assertEquals(MODULES.map { TaskOutcome.SUCCESS }, first.references(), first.output)
        assertEquals(MODULES.map { TaskOutcome.UP_TO_DATE }, second.references(), second.output)
    }

    @JUnitTest
    fun `the release-metadata check runs in the first build and is up to date in the second`() {
        assertEquals(TaskOutcome.SUCCESS, first.task(":a:verifyReleasableMetadata")?.outcome, first.output)
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":a:verifyReleasableMetadata")?.outcome, second.output)
    }

    @JUnitTest
    fun `the Kotlin-floor check runs in the first build and is up to date in the second`() {
        MODULES.map { ":$it:verifyKotlinFloor" }.forEach {
            assertEquals(TaskOutcome.SUCCESS, first.task(it)?.outcome, first.output)
            assertEquals(TaskOutcome.UP_TO_DATE, second.task(it)?.outcome, second.output)
        }
    }

    @JUnitTest
    fun `the test-fixtures check runs in the first build and is up to date in the second, for either value`() {
        MODULES.map { ":$it:verifyTestFixturesPublication" }.forEach {
            assertEquals(TaskOutcome.SUCCESS, first.task(it)?.outcome, first.output)
            assertEquals(TaskOutcome.UP_TO_DATE, second.task(it)?.outcome, second.output)
        }
    }

    @JUnitTest
    fun `a style sheet added between two builds reaches the pages`() {
        assertEquals(MODULES.map { TaskOutcome.SUCCESS }, third.references(), third.output)
        MODULES.forEach {
            val reference = workspace.resolve("$it/build/dokka/html")
            assertTrue(Files.isRegularFile(reference.resolve("styles/added.css")), it)
            val page = Files.readString(reference.resolve("index.html"))
            listOf("styles/theme.css", "styles/added.css").forEach { sheet -> assertTrue(sheet in page, page) }
        }
    }

    @JUnitTest
    fun `a Gradle plugin module and a catalog are published in the build that reuses the entry too`() {
        listOf(
            ":$PLUGIN:publishPluginMavenPublicationToLocalRepository",
            ":$PLUGIN:publishBothPluginMarkerMavenPublicationToLocalRepository",
            ":$PLUGIN:publishDescribedPluginMarkerMavenPublicationToLocalRepository",
            ":$CATALOG:publishMavenPublicationToLocalRepository",
        ).forEach { task ->
            listOf(first, second).forEach { assertEquals(TaskOutcome.SUCCESS, it.task(task)?.outcome, it.output) }
        }
    }

    @JUnitTest
    fun `the metadata checks of the plugin module and the catalog are up to date in the second build`() {
        listOf(PLUGIN, CATALOG).map { ":$it:verifyReleasableMetadata" }.forEach {
            assertEquals(TaskOutcome.SUCCESS, first.task(it)?.outcome, first.output)
            assertEquals(TaskOutcome.UP_TO_DATE, second.task(it)?.outcome, second.output)
        }
    }

    @JUnitTest
    fun `the catalog's API reference is skipped, and the plugin module's is generated`() {
        val reference = "dokkaGeneratePublicationHtml"

        assertEquals(TaskOutcome.SKIPPED, first.task(":$CATALOG:$reference")?.outcome, first.output)
        assertEquals(TaskOutcome.SKIPPED, second.task(":$CATALOG:$reference")?.outcome, second.output)
        assertEquals(TaskOutcome.SUCCESS, first.task(":$PLUGIN:$reference")?.outcome, first.output)
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":$PLUGIN:$reference")?.outcome, second.output)
    }

    private companion object {
        const val PLUGIN = "plugin"
        const val CATALOG = "catalog"

        /** The libraries, each with what it does with its test fixtures. */
        val FIXTURES = mapOf("a" to LibrarySamples.FIXTURES_PUBLISHED, "b" to LibrarySamples.FIXTURES_KEPT_OUT)
        val MODULES = FIXTURES.keys.toList()
        val ARGUMENTS = arrayOf(
            "publishAllPublicationsToLocalRepository", "dokkaGeneratePublicationHtml", "verifyKotlinFloor",
            // Switches Gradle's isolated projects on for the nested build. Gradle names the property `unsafe` because
            // the feature is incubating.
            "-Dorg.gradle.unsafe.isolated-projects=true",
        )
    }
}
