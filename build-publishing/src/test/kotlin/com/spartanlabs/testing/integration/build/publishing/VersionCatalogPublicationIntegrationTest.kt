package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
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
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - two version catalogs checked and published to a directory by one build that also asks for the API
 * reference, `plain` without Kotlin and `mixed` with Kotlin and a source file of its own, both with a Kotlin floor and
 * kept-out test fixtures and neither with a footer: the files of each, which are the TOML file, the POM and the module
 * metadata, what is in them, the reference, which is skipped, and the checks that run.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class VersionCatalogPublicationIntegrationTest {

    //region the build
    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun checkAndPublishTheCatalogs() {
        val settings = LibrarySamples.CATALOG_SETTINGS + CheckSamples.KOTLIN_FLOOR + LibrarySamples.FIXTURES_KEPT_OUT
        val body = LibrarySamples.published("1.0-SNAPSHOT", settings) + ENTRIES
        val modules = mapOf(
            "plain" to LibrarySamples.catalogScript(body),
            "mixed" to LibrarySamples.catalogScript(
                body,
                listOf(PluginIds.KOTLIN_JVM, "version-catalog", PluginIds.PUBLISHING),
            ),
        )
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)

        workspace = ProjectWorkspace.create("vc").getOrThrow()
        workspace.write(sample.withGreeter("mixed")).getOrThrow()
        result = NestedBuild(workspace, PluginSource.Injected)
            .build("check", "dokkaGeneratePublicationHtml", "publishAllPublicationsToLocalRepository")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }
    //endregion

    /**
     * The files a catalog was published with, its checksums and repository metadata aside, by what follows the
     * version: `.toml`, `.pom`, `.module`.
     */
    private fun published(catalog: String): Map<String, Path> {
        val directory = workspace.resolve("build/repository").moduleDirectory("com.example", catalog, "1.0-SNAPSHOT")
        // A snapshot's files carry the time and the number of the publication: plain-1.0-20260101.120000-1.toml.
        //language=RegExp
        val version = Regex("""^$catalog-1\.0-\d{8}\.\d{6}-\d+""")
        return directory.fileNames().withoutChecksums().filter(version::containsMatchIn)
            .associate { it.replace(version, "") to directory.resolve(it) }
    }

    //region tests
    @JUnitTest
    fun `a catalog is published with its TOML file, its POM and its module metadata, and nothing else`() {
        CATALOGS.forEach { assertEquals(setOf(".toml", ".pom", ".module"), published(it).keys, it) }
    }

    @JUnitTest
    fun `the TOML file holds the script's entries`() {
        CATALOGS.forEach {
            val lines = Files.readString(published(it).getValue(".toml")).lines()

            listOf(
                //language=TOML
                """sample = "1.0"""",
                //language=TOML
                """sample-core = {group = "com.example", name = "core", version.ref = "sample" }""",
                //language=TOML
                """sample = {id = "com.example.sample", version.ref = "sample" }""",
            ).forEach { entry -> assertTrue(entry in lines, "$it: $lines") }
        }
    }

    @JUnitTest
    fun `the POM has the settings' entries and no dependency`() {
        CATALOGS.forEach {
            val pom = PomFile.parse(published(it).getValue(".pom")).getOrThrow()

            assertEquals(
                listOf(
                    "com.example", it, "toml", it, "A sample.", "https://github.com/SpartanLaboratories/Sample",
                    "Apache-2.0", "SpaSinghOut",
                ),
                listOf(
                    "groupId", "artifactId", "packaging", "name", "description", "url", "licenses/license/name",
                    "developers/developer/id",
                ).map(pom::text),
            )
            assertEquals(emptyList(), pom.dependencies(), it)
        }
    }

    @JUnitTest
    fun `the module metadata has the catalog as its one variant`() {
        CATALOGS.forEach {
            val variant = ModuleMetadata.parse(published(it).getValue(".module")).getOrThrow().variants.single()

            assertEquals("platform", variant.attributes["org.gradle.category"], it)
            assertEquals("version-catalog", variant.attributes["org.gradle.usage"], it)
            assertEquals(listOf("$it-1.0-SNAPSHOT.toml"), variant.files)
        }
    }

    @JUnitTest
    fun `the API reference is skipped, with no footer in either script`() {
        CATALOGS.forEach {
            val reference = result.task(":$it:dokkaGeneratePublicationHtml")
            assertEquals(TaskOutcome.SKIPPED, reference?.outcome, result.output)
        }
    }

    @JUnitTest
    fun `check runs the metadata check, before the publication, and none of the jar or of test fixtures`() {
        val paths = result.tasks.map { it.path }
        CATALOGS.forEach { catalog ->
            val check = ":$catalog:verifyReleasableMetadata"
            assertEquals(TaskOutcome.SUCCESS, result.task(check)?.outcome, result.output)
            val publication = paths.indexOf(":$catalog:publishMavenPublicationToLocalRepository")
            assertTrue(paths.indexOf(check) < publication, "$paths")
            listOf(
                "verifyJavaFloor", "verifyKotlinFloor", "verifyNoLoggingBackend", "verifyTestFixturesPublication",
            ).forEach {
                assertNull(result.task(":$catalog:$it"))
            }
        }
    }
    //endregion

    private companion object {
        val CATALOGS = listOf("plain", "mixed")

        //language=kotlin
        val ENTRIES = """
            |catalog {
            |    versionCatalog {
            |        version("sample", "1.0")
            |        library("sample-core", "com.example", "core").versionRef("sample")
            |        plugin("sample", "com.example.sample").versionRef("sample")
            |    }
            |}
            |""".trimMargin()
    }
}
