package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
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
 * Integration tests - the release-metadata check of six version catalogs at the release 1.0.0, in one build: a catalog
 * without a snapshot passes; a snapshot fails in a version, in a library's own version and in a file the script
 * imports; with the setting off a snapshot passes; and a value the check cannot read fails, with a message that names
 * the setting.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReleasableCatalogIntegrationTest {

    //region the build
    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun runTheChecks() {
        val body = LibrarySamples.published("1.0.0", LibrarySamples.CATALOG_SETTINGS)
        val modules = mapOf(
            RELEASE to entries("""version("sample", "1.0")"""),
            VERSION to entries("""version("sample", "1.1-SNAPSHOT")"""),
            LIBRARY to entries("""library("sample-core", "com.example", "core").version("1.2-SNAPSHOT")"""),
            IMPORTED to entries("""from(files("imported.toml"))"""),
            OFF to entries("""version("sample", "1.4-SNAPSHOT")""") + SETTING_OFF,
            // One backslash in the catalog's file, a form the check does not know.
            UNREAD to entries("""version("sample", "1\\0")"""),
        ).mapValues { (_, lines) -> LibrarySamples.catalogScript(body + lines) }
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules).withFile(
            "$IMPORTED/imported.toml",
            //language=TOML
            """
            |[plugins]
            |sample = { id = "com.example.sample", version = "1.3-SNAPSHOT" }
            |""".trimMargin(),
        )

        workspace = ProjectWorkspace.create("rc").getOrThrow()
        workspace.write(sample).getOrThrow()
        // With --continue the check of every catalog runs, though some fail.
        result = NestedBuild(workspace, PluginSource.Injected).buildAndFail(TASK, "--continue")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }
    //endregion

    //region tests
    @JUnitTest
    fun `a catalog without a snapshot passes, and the report counts its versions`() {
        assertPasses(RELEASE, "1 catalog version and 1 metadata file checked at 1.0.0")
    }

    @JUnitTest
    fun `a snapshot fails in a version, in a library's own version and in an imported file`() {
        mapOf(
            VERSION to "[versions] sample asks for 1.1-SNAPSHOT, a snapshot, for the release 1.0.0",
            LIBRARY to "[libraries] sample-core asks for 1.2-SNAPSHOT, a snapshot, for the release 1.0.0",
            IMPORTED to "[plugins] sample asks for 1.3-SNAPSHOT, a snapshot, for the release 1.0.0",
        ).forEach { (catalog, finding) ->
            val failure = failureOf(catalog)
            assertTrue(":$catalog:$TASK: the version catalog is not fit to publish at 1.0.0:" in failure, failure)
            assertTrue(finding in failure, failure)
            assertTrue("To publish the catalog all the same, set $SETTING to false." in failure, failure)
        }
    }

    @JUnitTest
    fun `with the setting off a catalog with a snapshot passes, and its versions are not read`() {
        assertPasses(OFF, "1 metadata file checked at 1.0.0")
    }

    @JUnitTest
    fun `a value the check cannot read fails, and the message names the setting`() {
        val failure = failureOf(UNREAD)

        assertTrue("""unknown form: sample = "1\0"""" in failure, failure)
        assertTrue("To publish a catalog this check cannot read, set $SETTING to false." in failure, failure)
    }
    //endregion

    //region helpers
    private fun assertPasses(catalog: String, report: String) {
        assertEquals(TaskOutcome.SUCCESS, result.task(":$catalog:$TASK")?.outcome, result.output)
        val file = workspace.resolve("$catalog/build/reports/releasable-metadata/$TASK.txt")
        assertEquals(report, Files.readString(file).trim())
    }

    /** What Gradle reports of the failed check of [catalog], after its heading and up to its `* Try:`. */
    private fun failureOf(catalog: String): String {
        assertEquals(TaskOutcome.FAILED, result.task(":$catalog:$TASK")?.outcome, result.output)
        return result.output.substringAfter("Execution failed for task ':$catalog:$TASK'").substringBefore("* Try:")
    }

    private fun entries(lines: String): String = "catalog { versionCatalog { $lines } }\n"
    //endregion

    private companion object {
        const val TASK = "verifyReleasableMetadata"
        const val SETTING = "spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots"

        //language=kotlin
        const val SETTING_OFF =
            "spartanBuild { checks { releaseMetadata { failOnCatalogSnapshots = false } } }\n"

        const val RELEASE = "release"
        const val VERSION = "version"
        const val LIBRARY = "library"
        const val IMPORTED = "imported"
        const val OFF = "off"
        const val UNREAD = "unread"
    }
}
