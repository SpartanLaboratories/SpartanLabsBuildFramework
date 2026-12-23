package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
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
 * End-to-end tests - the library of the acceptance tests published, signed and resolved, with the framework taken from
 * its test publication: its snapshot is published unsigned and its release, with a key made for the test, signed in
 * every file; the release-metadata check runs before the publication, accepts the release tag in each of its three
 * forms, refuses another while reusing the configuration cache, and refuses a dependency at a `-SNAPSHOT` version,
 * which it reads from the module metadata with the Groovy JSON reader the plugin takes from Gradle's class path; and a
 * consumer resolves the release, with its Java 17 variant and the Kotlin standard library it brings.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LibraryReleaseEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var consumerWorkspace: ProjectWorkspace
    private lateinit var snapshot: BuildResult
    private lateinit var release: BuildResult
    private lateinit var plainTag: BuildResult
    private lateinit var nameTag: BuildResult
    private lateinit var wrongTag: BuildResult
    private lateinit var snapshotDependency: BuildResult
    private lateinit var report: ResolutionReport

    @BeforeAll
    fun publishTheLibraryAndResolveIt() {
        workspace = ProjectWorkspace.create("lr").getOrThrow()
        val library = LibrarySample.sample(ownRepository = true)
        workspace.write(library).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        snapshot = build.build("publishAllPublicationsToOwnRepository")

        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        workspace.write(
            library.withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
                .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE),
        ).getOrThrow()
        release = build.build("publishAllPublicationsToOwnRepository", RELEASE, "-PspartanBuild.releaseTag=v$RELEASE_VERSION")
        plainTag = build.build("verifyReleasableMetadata", RELEASE, "-PspartanBuild.releaseTag=$RELEASE_VERSION")
        nameTag = build.build("verifyReleasableMetadata", RELEASE, "-PspartanBuild.releaseTag=${LibrarySample.NAME}-$RELEASE_VERSION")
        wrongTag = build.buildAndFail("verifyReleasableMetadata", RELEASE, "-PspartanBuild.releaseTag=v$WRONG_VERSION")
        snapshotDependency = build.buildAndFail("verifyReleasableMetadata", RELEASE, "-PsnapshotDependency=true")

        consumerWorkspace = ProjectWorkspace.create("ls").getOrThrow()
        val own = FileRepository("own", workspace.resolve(LibrarySample.OWN_REPOSITORY), setOf(LibrarySample.GROUP))
        //language=kotlin
        val script = """
            |plugins { java }
            |
            |dependencies { implementation("${LibrarySample.GROUP}:${LibrarySample.NAME}:$RELEASE_VERSION") }
            |""".trimMargin()
        consumerWorkspace.write(
            SampleProject.singleProject(PluginSource.Published(listOf(own), RELEASE_VERSION), "consumer", script)
                .withResolutionReport(listOf("runtimeClasspath")),
        ).getOrThrow()
        NestedBuild(consumerWorkspace, injectPluginClasspath = false).build("resolutionReport")
        report = ResolutionReport.read(consumerWorkspace, "", "runtimeClasspath").getOrThrow()
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::consumerWorkspace.isInitialized) consumerWorkspace.close()
        if (::workspace.isInitialized) workspace.close()
    }

    private fun published(version: String): List<String> =
        workspace.resolve(LibrarySample.OWN_REPOSITORY).moduleDirectory(LibrarySample.GROUP, LibrarySample.NAME, version)
            .fileNames()

    //region the snapshot and the release
    @JUnitTest
    fun `the snapshot is published unsigned, after the release-metadata check`() {
        val names = published(LibrarySample.VERSION)
        val order = snapshot.tasks.map { it.path }

        assertTrue(names.any { it.endsWith(".jar") }, names.toString())
        assertFalse(names.any { it.endsWith(".asc") }, names.toString())
        assertEquals(TaskOutcome.SUCCESS, snapshot.task(":verifyReleasableMetadata")?.outcome)
        assertTrue(
            order.indexOf(":verifyReleasableMetadata") in 0 until order.indexOf(":publishMavenPublicationToOwnRepository"),
            order.toString(),
        )
    }

    @JUnitTest
    fun `every file of the release is signed`() {
        val names = published(RELEASE_VERSION)
        val signed = names.withoutChecksums().filterNot { it.endsWith(".asc") || it == "maven-metadata.xml" }

        assertEquals(TaskOutcome.SUCCESS, release.task(":verifyReleasableMetadata")?.outcome)
        assertEquals(
            listOf(".jar", "-javadoc.jar", "-sources.jar", ".module", ".pom").map { "${LibrarySample.NAME}-$RELEASE_VERSION$it" }
                .sorted(),
            signed.sorted(),
        )
        signed.forEach { assertTrue("$it.asc" in names, "$it.asc in $names") }
    }
    //endregion

    //region the release tag and the configuration cache
    @JUnitTest
    fun `the tag as the version stores a configuration cache entry and passes`() {
        assertEquals(TaskOutcome.SUCCESS, plainTag.task(":verifyReleasableMetadata")?.outcome)
        assertTrue("Configuration cache entry stored." in plainTag.output, plainTag.output)
    }

    @JUnitTest
    fun `the tag as the library's name and the version reuses the entry and passes`() {
        assertEquals(TaskOutcome.SUCCESS, nameTag.task(":verifyReleasableMetadata")?.outcome)
        assertTrue("Configuration cache entry reused." in nameTag.output, nameTag.output)
    }

    @JUnitTest
    fun `another tag reuses the entry and fails, naming the tag`() {
        assertEquals(TaskOutcome.FAILED, wrongTag.task(":verifyReleasableMetadata")?.outcome)
        assertTrue("Configuration cache entry reused." in wrongTag.output, wrongTag.output)
        assertTrue("v$WRONG_VERSION" in wrongTag.output, wrongTag.output)
    }
    //endregion

    //region the module metadata read from a repository
    @JUnitTest
    fun `a dependency at a snapshot version fails the release-metadata check with its own message`() {
        assertEquals(TaskOutcome.FAILED, snapshotDependency.task(":verifyReleasableMetadata")?.outcome)
        assertTrue("a snapshot, for the release $RELEASE_VERSION" in snapshotDependency.output, snapshotDependency.output)
    }
    //endregion

    //region the consumer
    @JUnitTest
    fun `a consumer resolves the release's Java 17 variant and the Kotlin standard library it brings`() {
        val library = report.variants.single { it.module == "${LibrarySample.GROUP}:${LibrarySample.NAME}:$RELEASE_VERSION" }

        assertEquals("module", library.source)
        assertEquals("17", library.attributes["org.gradle.jvm.version"], library.attributes.toString())
        assertTrue(report.variants.any { it.module.startsWith("org.jetbrains.kotlin:kotlin-stdlib:") }, report.variants.toString())
    }
    //endregion

    private companion object {
        const val PASSPHRASE = "acceptance"
        const val RELEASE_VERSION = "1.0.0"
        const val RELEASE = "-Pversion=$RELEASE_VERSION"
        const val WRONG_VERSION = "2.0.0"
    }
}
