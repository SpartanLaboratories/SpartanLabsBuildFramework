package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.configurationCacheProblems
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the check `buildframework.publication` makes of an upload to Maven Central, in nested builds of
 * two publishing modules, `:a` and `:b`. A build that releases `:a` and only uploads `:b` at a release version fails
 * before any task runs, and names `:b`. An upload of both, a release of both, a release of `:a` beside other
 * publications of `:b`, and an upload of `:b` at a snapshot version pass. With Gradle's isolated projects an upload
 * without its release fails, and a release of both passes.
 *
 * Every build is a dry run with the configuration cache on: no task runs and nothing is uploaded, so none needs a
 * signing key or a Maven Central account. The sample reaches the conventions through an included copy of
 * `build-logic`. All the builds run before the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class MultiModulePublicationReleaseIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var mixed: BuildResult
    private lateinit var uploads: BuildResult
    private lateinit var releases: BuildResult
    private lateinit var elsewhere: BuildResult
    private lateinit var snapshot: BuildResult
    private lateinit var isolatedUpload: BuildResult
    private lateinit var isolatedReleases: BuildResult

    @BeforeAll
    fun buildTheModules() {
        // A short label: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
        workspace = ProjectWorkspace.create("mr").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(ConventionSamples.publishingModules()).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        // The two builds that are refused run without an expected outcome, so that a missing refusal fails their own
        // tests alone.
        mixed = build.run(":a:publishAndReleaseToMavenCentral", ":b:publishToMavenCentral", RELEASE, DRY_RUN)
        uploads = build.build("publishToMavenCentral", RELEASE, DRY_RUN)
        releases = build.build("publishAndReleaseToMavenCentral", RELEASE, DRY_RUN)
        // maven.repo.local points publishToMavenLocal at a directory of the workspace, never at the user's own
        // ~/.m2/repository. A dry run writes to neither.
        elsewhere = build.build(
            ":a:publishAndReleaseToMavenCentral", ":b:publishAllPublicationsToTestRepository", ":b:publishToMavenLocal",
            RELEASE, DRY_RUN, "-Dmaven.repo.local=${workspace.resolve("m2")}",
        )
        // The sample's own version is a snapshot, which goes to a repository of Maven Central that asks for the account
        // before any task runs.
        snapshot = build.build(
            ":a:publishAndReleaseToMavenCentral", ":b:publishToMavenCentral", DRY_RUN,
            "-PmavenCentralUsername=sample", "-PmavenCentralPassword=sample",
        )
        isolatedUpload = build.run(":a:publishToMavenCentral", RELEASE, DRY_RUN, ISOLATED)
        isolatedReleases = build.build("publishAndReleaseToMavenCentral", RELEASE, DRY_RUN, ISOLATED)
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    // A dry run gives the test no task outcomes, so the tasks it would run are read from its output, which names each
    // on a line of its own. The tasks of the included build-logic are no part of it: Gradle prints them as
    // `> Task :build-logic:... SKIPPED`, also in a build that is refused.
    private fun BuildResult.listedTasks(): Set<String> =
        output.lines()
            .filter { it.startsWith(":") && it.endsWith(" SKIPPED") }
            .map { it.removeSuffix(" SKIPPED") }
            .toSet()

    private fun assertLists(tasks: List<String>, result: BuildResult) {
        assertTrue(result.listedTasks().containsAll(tasks), result.output)
    }

    @JUnitTest
    fun `a release of a beside an upload of b fails before any task runs, and names b`() {
        assertEquals(emptySet(), mixed.listedTasks(), mixed.output)
        assertTrue(
            "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':a:enableAutomaticMavenCentralPublishing' releases all of it." in mixed.output,
            mixed.output,
        )
    }

    @JUnitTest
    fun `an upload of both modules passes and releases neither`() {
        assertLists(UPLOAD_TASKS, uploads)
        assertFalse(uploads.listedTasks().any { it.endsWith(":enableAutomaticMavenCentralPublishing") }, uploads.output)
    }

    @JUnitTest
    fun `a release of both modules passes`() {
        assertLists(RELEASE_TASKS, releases)
    }

    @JUnitTest
    fun `a release of a passes beside b's publication to the test repository and to Maven local`() {
        assertLists(
            listOf(
                ":a:enableAutomaticMavenCentralPublishing",
                ":b:publishAllPublicationsToTestRepository",
                ":b:publishToMavenLocal",
            ),
            elsewhere,
        )
    }

    @JUnitTest
    fun `at a snapshot version a release of a passes beside an upload of b`() {
        assertLists(listOf(":a:enableAutomaticMavenCentralPublishing", ":b:prepareMavenCentralPublishing"), snapshot)
    }

    @JUnitTest
    fun `with isolated projects an upload of a without its release fails before any task runs`() {
        assertEquals(emptySet(), isolatedUpload.listedTasks(), isolatedUpload.output)
        assertTrue(
            "Project ':a' is uploaded to Maven Central without its release, and with Gradle's isolated projects the " +
                "plugin cannot see whether another module releases the build's upload." in isolatedUpload.output,
            isolatedUpload.output,
        )
        assertEquals(emptyList(), isolatedUpload.output.configurationCacheProblems(), isolatedUpload.output)
    }

    @JUnitTest
    fun `with isolated projects a release of both modules passes`() {
        assertLists(RELEASE_TASKS, isolatedReleases)
        assertEquals(emptyList(), isolatedReleases.output.configurationCacheProblems(), isolatedReleases.output)
    }

    private companion object {
        val UPLOAD_TASKS = listOf(":a:prepareMavenCentralPublishing", ":b:prepareMavenCentralPublishing")
        val RELEASE_TASKS =
            listOf(":a:enableAutomaticMavenCentralPublishing", ":b:enableAutomaticMavenCentralPublishing")

        // A release version: an upload at a snapshot version joins no deployment.
        const val RELEASE = "-Pversion=2.0.0"
        const val DRY_RUN = "--dry-run"

        // Switches Gradle's isolated projects on for a nested build. Gradle names the property `unsafe` because the
        // feature is incubating.
        const val ISOLATED = "-Dorg.gradle.unsafe.isolated-projects=true"
    }
}
