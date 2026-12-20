package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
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
 * Integration tests - a build of two libraries and a platform, a build of one library, and a build of a library in the
 * root project with three libraries below it, run with `--dry-run`, so that no task runs and nothing is uploaded. The
 * platform has the Maven publish plugin's own, whose Gradle properties make its upload a release. A build that would
 * release a library with the release of another module fails before any task runs, and names both and no other library:
 * also where the library's publication is at a snapshot version and its upload is not, where its upload has no
 * version, and where its version is a snapshot when the check runs but was not when the Maven publish plugin chose its
 * repository. A release of every module passes, as do an upload of the libraries alone and an upload at a snapshot
 * version. With Gradle's isolated projects an upload without its release fails where the build has another project,
 * also one below the library, and passes where the library is the build's one project, without creating the task of
 * the library's release.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReleaseIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var single: ProjectWorkspace
    private lateinit var parent: ProjectWorkspace
    private lateinit var beside: BuildResult
    private lateinit var everyRelease: BuildResult
    private lateinit var libraries: BuildResult
    private lateinit var mixed: BuildResult
    private lateinit var snapshot: BuildResult
    private lateinit var isolatedUpload: BuildResult
    private lateinit var isolatedRelease: BuildResult
    private lateinit var alone: BuildResult
    private lateinit var snapshotPublication: BuildResult
    private lateinit var noUploadVersion: BuildResult
    private lateinit var snapshotAtCheck: BuildResult
    private lateinit var isolatedRoot: BuildResult

    @BeforeAll
    fun buildTwelveTimes() {
        //language=kotlin
        val platform = """
            |plugins {
            |    id("java-platform")
            |    id("com.vanniktech.maven.publish")
            |}
            |""".trimMargin()
        val modules = mapOf("a" to LibrarySamples.script(), "b" to LibrarySamples.script(), "platform" to platform)
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGradleProperty("group", "com.example")
            .withGradleProperty("version", "1.0")
            .withGradleProperty("mavenCentralPublishing", "true")
            .withGradleProperty("mavenCentralAutomaticPublishing", "true")
        workspace = ProjectWorkspace.create("re").getOrThrow()
        workspace.write(sample).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        beside = build.buildAndFail("publishToMavenCentral", DRY_RUN)
        everyRelease = build.build("publishAndReleaseToMavenCentral", DRY_RUN)
        libraries = build.build(":a:publishToMavenCentral", ":b:publishToMavenCentral", DRY_RUN)
        mixed = build.buildAndFail(":a:publishAndReleaseToMavenCentral", ":b:publishToMavenCentral", DRY_RUN)
        // A snapshot goes to a repository of Maven Central that asks for the account before any task runs.
        snapshot = build.build(
            "publishToMavenCentral", DRY_RUN, "-Pversion=1.0-SNAPSHOT",
            "-PmavenCentralUsername=sample", "-PmavenCentralPassword=sample",
        )
        isolatedUpload = build.buildAndFail(":a:publishToMavenCentral", ":b:publishToMavenCentral", DRY_RUN, ISOLATED)
        isolatedRelease = build.build("publishAndReleaseToMavenCentral", DRY_RUN, ISOLATED)

        val library = SampleProject.singleProject(PluginSource.Injected, "sample", ONE_LIBRARY)
            .withGradleProperty("group", "com.example")
            .withGradleProperty("version", "1.0")
        single = ProjectWorkspace.create("rs").getOrThrow()
        single.write(library).getOrThrow()
        alone = NestedBuild(single, PluginSource.Injected).build("publishToMavenCentral", DRY_RUN, ISOLATED)

        // The root library has the Kotlin plugin alone: the JVM library plugin's binary-compatibility check takes in
        // every project below the one it is applied in, which fails beside a library there.
        val root = LibrarySamples.script(plugins = listOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING))
        val below = mapOf(
            "c" to LibrarySamples.script(PUBLICATION_AT_SNAPSHOT),
            "d" to LibrarySamples.script(NO_UPLOAD_VERSION),
            "e" to LibrarySamples.script(SNAPSHOT_AT_CHECK),
        )
        val parentAndChild = SampleProject.multiProject(PluginSource.Injected, "sample", root, below)
            .withGradleProperty("group", "com.example")
            .withGradleProperty("version", "1.0")
        parent = ProjectWorkspace.create("rp").getOrThrow()
        parent.write(parentAndChild).getOrThrow()
        val parentBuild = NestedBuild(parent, PluginSource.Injected)
        snapshotPublication =
            parentBuild.buildAndFail(":publishAndReleaseToMavenCentral", ":c:publishToMavenCentral", DRY_RUN)
        noUploadVersion = parentBuild.buildAndFail(
            ":publishAndReleaseToMavenCentral", ":d:publishToMavenCentral", DRY_RUN,
            "-PmavenCentralUsername=sample", "-PmavenCentralPassword=sample",
        )
        snapshotAtCheck =
            parentBuild.buildAndFail(":publishAndReleaseToMavenCentral", ":e:publishToMavenCentral", DRY_RUN)
        isolatedRoot = parentBuild.buildAndFail(":publishToMavenCentral", DRY_RUN, ISOLATED)
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::workspace.isInitialized) workspace.close()
        if (::single.isInitialized) single.close()
        if (::parent.isInitialized) parent.close()
    }

    // A dry run names each task it would run on a line of its own, and reports none to the test.
    private fun BuildResult.listedTasks(): Set<String> =
        output.lines().filter { it.endsWith(" SKIPPED") }.map { it.removeSuffix(" SKIPPED") }.toSet()

    //region a release and an upload in one build
    @JUnitTest
    fun `an upload of the libraries beside the platform's release fails before any task runs, and names both`() {
        assertEquals(emptySet(), beside.listedTasks(), beside.output)
        listOf(":a", ":b").forEach {
            assertTrue(
                "Project '$it' would be released to Maven Central: the build uploads its modules as one " +
                    "deployment, and task ':platform:enableAutomaticMavenCentralPublishing' releases all of it. " +
                    "Release this module as well, with its publishAndReleaseToMavenCentral, or upload it in a build " +
                    "that releases nothing." in beside.output,
                beside.output,
            )
        }
    }

    @JUnitTest
    fun `a release of every module passes, and so does an upload of the libraries alone`() {
        val releases = MODULES.map { ":$it:enableAutomaticMavenCentralPublishing" }
        assertTrue(everyRelease.listedTasks().containsAll(releases), everyRelease.output)
        assertFalse("problem" in everyRelease.output, everyRelease.output)
        val uploads = libraries.listedTasks()
        assertTrue(uploads.containsAll(UPLOADS), libraries.output)
        assertFalse(uploads.any { it.endsWith(":enableAutomaticMavenCentralPublishing") }, libraries.output)
    }

    @JUnitTest
    fun `a release of one library and an upload of the other fails, and names the other`() {
        assertEquals(emptySet(), mixed.listedTasks(), mixed.output)
        assertTrue(
            "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':a:enableAutomaticMavenCentralPublishing' releases all of it." in mixed.output,
            mixed.output,
        )
    }

    @JUnitTest
    fun `at a snapshot version an upload beside the platform's release passes`() {
        val tasks = snapshot.listedTasks()
        assertTrue(":platform:enableAutomaticMavenCentralPublishing" in tasks, snapshot.output)
        assertTrue(tasks.containsAll(listOf(":a:prepareMavenCentralPublishing", ":b:prepareMavenCentralPublishing")))
    }
    //endregion

    //region the upload's own version and repository
    @JUnitTest
    fun `an upload at a release version fails beside a release, though its publication is at a snapshot version`() {
        val premise = ":c: project 1.0, publication 1.0-SNAPSHOT, upload 1.0, repository file."
        assertTrue(premise in snapshotPublication.output.lines(), snapshotPublication.output)
        assertEquals(emptySet(), snapshotPublication.listedTasks(), snapshotPublication.output)
        assertTrue(
            "Project ':c' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':enableAutomaticMavenCentralPublishing' releases all of it." in snapshotPublication.output,
            snapshotPublication.output,
        )
        listOf(":d", ":e").forEach {
            assertFalse("Project '$it' would be released" in snapshotPublication.output, snapshotPublication.output)
        }
    }

    @JUnitTest
    fun `an upload with no version fails beside a release, though its project is at a snapshot version`() {
        val premise = ":d: project 1.0-SNAPSHOT, publication 1.0-SNAPSHOT, upload null, repository https."
        assertTrue(premise in noUploadVersion.output.lines(), noUploadVersion.output)
        assertEquals(emptySet(), noUploadVersion.listedTasks(), noUploadVersion.output)
        assertTrue(
            "Project ':d' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':enableAutomaticMavenCentralPublishing' releases all of it." in noUploadVersion.output,
            noUploadVersion.output,
        )
        listOf(":c", ":e").forEach {
            assertFalse("Project '$it' would be released" in noUploadVersion.output, noUploadVersion.output)
        }
    }

    @JUnitTest
    fun `an upload at a snapshot version fails beside a release if its repository was chosen at a release version`() {
        val premises = listOf(
            ":e: project 1.0-SNAPSHOT, publication 1.0-SNAPSHOT, upload 1.0-SNAPSHOT, repository file.",
            ":e: project 1.0, publication 1.0, upload 1.0, repository file.",
        )
        assertEquals(premises, snapshotAtCheck.output.lines().filter { it.startsWith(":e: ") }, snapshotAtCheck.output)
        assertEquals(emptySet(), snapshotAtCheck.listedTasks(), snapshotAtCheck.output)
        assertTrue(
            "Project ':e' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':enableAutomaticMavenCentralPublishing' releases all of it." in snapshotAtCheck.output,
            snapshotAtCheck.output,
        )
        listOf(":c", ":d").forEach {
            assertFalse("Project '$it' would be released" in snapshotAtCheck.output, snapshotAtCheck.output)
        }
    }
    //endregion

    //region isolated projects, and the tasks an upload creates
    @JUnitTest
    fun `with isolated projects an upload without its release fails beside another project, and a release passes`() {
        assertEquals(emptySet(), isolatedUpload.listedTasks(), isolatedUpload.output)
        listOf(":a", ":b").forEach {
            assertTrue(
                "Project '$it' is uploaded to Maven Central without its release, and with Gradle's isolated projects " +
                    "the plugin cannot see whether another module releases the build's upload." in
                    isolatedUpload.output,
                isolatedUpload.output,
            )
        }
        val releases = MODULES.map { ":$it:enableAutomaticMavenCentralPublishing" }
        assertTrue(isolatedRelease.listedTasks().containsAll(releases), isolatedRelease.output)
        assertFalse("problem" in isolatedRelease.output, isolatedRelease.output)
    }

    @JUnitTest
    fun `with isolated projects an upload of a library that is the build's one project passes`() {
        assertTrue(":prepareMavenCentralPublishing" in alone.listedTasks(), alone.output)
        assertFalse("problem" in alone.output, alone.output)
    }

    @JUnitTest
    fun `an upload without its release does not create the task of the release`() {
        val created = LibrarySamples.createdTasks(single)
        assertTrue(":prepareMavenCentralPublishing" in created, alone.output)
        assertFalse(":enableAutomaticMavenCentralPublishing" in created, alone.output)
    }

    @JUnitTest
    fun `with isolated projects an upload without its release fails in a library with a child project`() {
        assertEquals(emptySet(), isolatedRoot.listedTasks(), isolatedRoot.output)
        assertTrue(
            "Root project 'sample' is uploaded to Maven Central without its release, and with Gradle's isolated " +
                "projects the plugin cannot see whether another module releases the build's upload." in
                isolatedRoot.output,
            isolatedRoot.output,
        )
    }
    //endregion

    private companion object {
        val MODULES = listOf("a", "b", "platform")
        val UPLOADS = listOf(":a:publishToMavenCentral", ":b:publishToMavenCentral")
        const val DRY_RUN = "--dry-run"
        // Switches Gradle's isolated projects on for a nested build. Gradle names the property `unsafe` because the
        // feature is incubating.
        const val ISOLATED = "-Dorg.gradle.unsafe.isolated-projects=true"

        // The library of the build of one library records the creation of its upload's task and of its release's.
        val ONE_LIBRARY = LibrarySamples.script(LibrarySamples.SETTINGS + LibrarySamples.CREATED)

        // A library below the root prints, once the task graph is ready, the version of its project, of its publication
        // and of its upload, and the scheme of its repository's address: file for a directory on this machine.
        //language=kotlin
        val VERSIONS = """
            |gradle.taskGraph.whenReady {
            |    val publication = publishing.publications.getByName<MavenPublication>("maven").version
            |    val upload = tasks.getByName("prepareMavenCentralPublishing").inputs.properties["version"]
            |    val repository = publishing.repositories.getByName<MavenArtifactRepository>("mavenCentral").url
            |    println(
            |        path + ": project " + version + ", publication " + publication + ", upload " + upload +
            |            ", repository " + repository.scheme + ".",
            |    )
            |}
            |""".trimMargin()

        // The upload of c is at the project's version, 1.0, and its publication at a snapshot version.
        //language=kotlin
        val PUBLICATION_AT_SNAPSHOT = LibrarySamples.SETTINGS + """
            |publishing { publications.withType<MavenPublication>().configureEach { version = "1.0-SNAPSHOT" } }
            |""".trimMargin() + VERSIONS

        // The project d is at a snapshot version, and the input `version` of its upload is set to no value. The check
        // finds no version there, as it would under a Maven publish plugin that names the input otherwise.
        //language=kotlin
        val NO_UPLOAD_VERSION = LibrarySamples.SETTINGS + """
            |version = "1.0-SNAPSHOT"
            |tasks.named("prepareMavenCentralPublishing") { (property("version") as Property<*>).set(null) }
            |""".trimMargin() + VERSIONS

        // The library e is at 1.0 when the Maven publish plugin chooses its repository, which it does before the
        // script's own afterEvaluate actions run; at a snapshot version when the check runs; and at 1.0 again after it.
        //language=kotlin
        val SNAPSHOT_AT_CHECK = LibrarySamples.SETTINGS + """
            |afterEvaluate { version = "1.0-SNAPSHOT" }
            |""".trimMargin() + VERSIONS +
            //language=kotlin
            """
            |gradle.taskGraph.whenReady { version = "1.0" }
            |""".trimMargin() + VERSIONS
    }
}
