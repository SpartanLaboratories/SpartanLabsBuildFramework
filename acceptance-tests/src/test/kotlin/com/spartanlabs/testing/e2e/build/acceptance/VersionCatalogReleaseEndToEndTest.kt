package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.FrameworkFilesFixture
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.acceptance.PublishedModuleSample
import com.spartanlabs.testing.support.acceptance.PublishedModuleSample.withSigningKey
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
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
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - a version catalog published, signed and imported, with the framework taken from its test
 * publication, in a build with no Kotlin plugin: its snapshot is published unsigned; its release, with a key made for
 * the test, is signed in every file, and its POM has the entries Maven Central asks for; a consumer's build imports it
 * in its settings and reads its aliases; and at the release version an entry at a snapshot fails the release-metadata
 * check, and passes with the setting off.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class VersionCatalogReleaseEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var consumerWorkspace: ProjectWorkspace
    private lateinit var release: BuildResult
    private lateinit var snapshotEntry: BuildResult
    private lateinit var settingOff: BuildResult

    @BeforeAll
    fun publishTheCatalogAndImportIt() {
        workspace = ProjectWorkspace.create("cr").getOrThrow()
        val catalog = PublishedModuleSample.sample(NAME, SCRIPT)
        workspace.write(catalog).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)
        build.build("publishAllPublicationsToOwnRepository")

        workspace.write(catalog.withSigningKey()).getOrThrow()
        release = build.build("publishAllPublicationsToOwnRepository", RELEASE)
        // The script reads both properties: the first adds an entry at a snapshot, the second turns the setting off.
        snapshotEntry = build.buildAndFail(TASK, RELEASE, "-PsnapshotEntry=true")
        settingOff = build.build(TASK, RELEASE, "-PsnapshotEntry=true", "-PsnapshotsAllowed=true")

        consumerWorkspace = ProjectWorkspace.create("cc").getOrThrow()
        val own = FileRepository("own", workspace.resolve(LibrarySample.OWN_REPOSITORY), setOf(LibrarySample.GROUP))
        //language=kotlin
        val imported =
            """versionCatalogs { create("shared") { from("${LibrarySample.GROUP}:$NAME:$RELEASE_VERSION") } }"""
        consumerWorkspace.write(
            SampleProject.singleProject(
                PluginSource.Published(listOf(own), RELEASE_VERSION),
                "consumer",
                CONSUMER_SCRIPT,
                dependencyResolutionStatements = listOf(imported),
            ),
        ).getOrThrow()
        NestedBuild(consumerWorkspace, injectPluginClasspath = false).build("readAliases")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::consumerWorkspace.isInitialized) consumerWorkspace.close()
        if (::workspace.isInitialized) workspace.close()
    }

    private fun files(version: String): FrameworkFilesFixture =
        FrameworkFilesFixture(workspace.resolve(LibrarySample.OWN_REPOSITORY), LibrarySample.GROUP, NAME, version)

    private fun expected(version: String): List<String> = listOf("module", "pom", "toml").map { "$NAME-$version.$it" }

    //region the snapshot and the release
    @JUnitTest
    fun `the snapshot is published unsigned`() {
        val names = files(LibrarySample.VERSION).namesWithoutChecksums()

        // Beside a snapshot's files stands the repository's own metadata.
        assertEquals(expected(LibrarySample.VERSION), names - "maven-metadata.xml")
    }

    @JUnitTest
    fun `every file of the release is signed`() {
        val (signatures, published) = files(RELEASE_VERSION).namesWithoutChecksums().partition { it.endsWith(".asc") }

        assertEquals(TaskOutcome.SUCCESS, release.task(":$TASK")?.outcome, release.output)
        assertEquals(expected(RELEASE_VERSION), published)
        assertEquals(published.map { "$it.asc" }, signatures)
    }

    @JUnitTest
    fun `the release's POM has the entries Maven Central asks for`() {
        val pom = PomFile.parse(files(RELEASE_VERSION).file("pom")).getOrThrow()

        FrameworkFilesFixture.POM_ENTRIES.forEach { assertFalse(pom.text(it).isNullOrBlank(), it) }
        assertEquals("toml", pom.text("packaging"))
    }
    //endregion

    //region the consumer
    @JUnitTest
    fun `a consumer imports the catalog in its settings and reads its aliases`() {
        assertEquals(
            listOf("1.2.3", "com.example:core:1.2.3", "com.example.tool:1.2.3"),
            Files.readAllLines(consumerWorkspace.resolve(ALIASES_FILE)),
        )
    }
    //endregion

    //region an entry at a snapshot
    @JUnitTest
    fun `at the release version an entry at a snapshot fails the check, which names the entry and the setting`() {
        assertEquals(TaskOutcome.FAILED, snapshotEntry.task(":$TASK")?.outcome, snapshotEntry.output)
        listOf(
            "[versions] next asks for 2.0-SNAPSHOT, a snapshot, for the release $RELEASE_VERSION",
            "set spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots to false",
        ).forEach { assertTrue(it in snapshotEntry.output, snapshotEntry.output) }
    }

    @JUnitTest
    fun `with the setting off the same entry passes`() {
        assertEquals(TaskOutcome.SUCCESS, settingOff.task(":$TASK")?.outcome, settingOff.output)
    }
    //endregion

    private companion object {
        const val NAME = "shared-catalog"
        const val TASK = "verifyReleasableMetadata"
        const val RELEASE_VERSION = "1.0.0"
        const val RELEASE = "-Pversion=$RELEASE_VERSION"
        const val ALIASES_FILE = "build/aliases.txt"

        //language=kotlin
        val SCRIPT = """
            |plugins {
            |    `version-catalog`
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |${PublishedModuleSample.PUBLISHING}
            |if (providers.gradleProperty("snapshotsAllowed").isPresent) {
            |    spartanBuild { checks { releaseMetadata { failOnCatalogSnapshots = false } } }
            |}
            |
            |catalog {
            |    versionCatalog {
            |        version("sample", "1.2.3")
            |        library("core", "com.example", "core").versionRef("sample")
            |        plugin("tool", "com.example.tool").versionRef("sample")
            |        if (providers.gradleProperty("snapshotEntry").isPresent) version("next", "2.0-SNAPSHOT")
            |    }
            |}
            |""".trimMargin()

        // The aliases go to a file at execution: a script's printed lines can be lost on a first build.
        //language=kotlin
        val CONSUMER_SCRIPT = """
            |tasks.register("readAliases") {
            |    val aliases = listOf(
            |        shared.versions.sample.get(),
            |        shared.core.get().toString(),
            |        shared.plugins.tool.get().toString(),
            |    )
            |    val file = layout.projectDirectory.file("$ALIASES_FILE")
            |    doLast { file.asFile.apply { parentFile.mkdirs() }.writeText(aliases.joinToString("\n")) }
            |}
            |""".trimMargin()
    }
}
