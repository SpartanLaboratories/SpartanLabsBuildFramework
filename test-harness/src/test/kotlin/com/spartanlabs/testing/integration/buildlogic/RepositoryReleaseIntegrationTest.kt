package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.buildlogic.RepositoryBuildFiles
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - this repository's two version lines in one build to Maven Central, on a copy of the repository's
 * own build files: `build-base`, `build-catalog`, `build-jvm-library` and `build-publishing` on the framework's line,
 * and `markers-core` on the markers'. A build that releases one line and only uploads the other fails before any task
 * runs and names the modules it would release with it, and no other module. A release of every published module passes
 * and releases exactly the five.
 *
 * Every build is a dry run at release versions: no task runs and nothing is uploaded, so none needs a signing key or a
 * Maven Central account. All the builds run before the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class RepositoryReleaseIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var frameworkReleased: BuildResult
    private lateinit var markersReleased: BuildResult
    private lateinit var allReleased: BuildResult

    @BeforeAll
    fun buildTheRepository() {
        // A short label: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
        workspace = ProjectWorkspace.create("rr").getOrThrow()
        RepositoryBuildFiles.copyInto(workspace).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)
        val versions = arrayOf("-Pversion=2.0.0", "-PmarkersVersion=3.0.0", "--dry-run")

        // The two builds that are refused run without an expected outcome, so that a missing refusal fails their own
        // tests alone. build-base's release comes first, so a refusal names its task.
        frameworkReleased = build.run(
            *FRAMEWORK_MODULES.map { "$it:publishAndReleaseToMavenCentral" }.toTypedArray(),
            "$MARKERS_MODULE:publishToMavenCentral", *versions,
        )
        markersReleased = build.run(
            "$MARKERS_MODULE:publishAndReleaseToMavenCentral",
            *FRAMEWORK_MODULES.map { "$it:publishToMavenCentral" }.toTypedArray(), *versions,
        )
        allReleased = build.build("publishAndReleaseToMavenCentral", *versions)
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

    // The modules a refused build names, one for each line of the refusal, in alphabetical order: group 1 is the
    // module's path, group 2 the task that would release it.
    private fun BuildResult.refusals(): List<Pair<String, String>> =
        //language=RegExp
        Regex("""Project '([^']+)' would be released to Maven Central: .* task '([^']+)' releases all of it""")
            .findAll(output).map { it.groupValues[1] to it.groupValues[2] }.sortedBy { it.first }.toList()

    @JUnitTest
    fun `a release of the framework's modules beside an upload of the markers is refused, and names the markers alone`() {
        assertEquals(
            listOf(MARKERS_MODULE to ":build-base:enableAutomaticMavenCentralPublishing"),
            frameworkReleased.refusals(),
            frameworkReleased.output,
        )
    }

    @JUnitTest
    fun `a release of the markers beside an upload of the framework's modules is refused, and names each of the four`() {
        assertEquals(
            FRAMEWORK_MODULES.map { it to "$MARKERS_MODULE:enableAutomaticMavenCentralPublishing" },
            markersReleased.refusals(),
            markersReleased.output,
        )
    }

    @JUnitTest
    fun `a refused build runs no task`() {
        listOf(frameworkReleased, markersReleased).forEach { assertEquals(emptySet(), it.listedTasks(), it.output) }
    }

    @JUnitTest
    fun `a release of every published module passes and releases exactly the five`() {
        assertEquals(
            (FRAMEWORK_MODULES + MARKERS_MODULE).map { "$it:enableAutomaticMavenCentralPublishing" }.toSet(),
            allReleased.listedTasks().filter { it.endsWith(":enableAutomaticMavenCentralPublishing") }.toSet(),
            allReleased.output,
        )
        assertTrue(allReleased.refusals().isEmpty(), allReleased.output)
    }

    private companion object {
        // In alphabetical order, as the test reads the refused modules.
        val FRAMEWORK_MODULES = listOf(":build-base", ":build-catalog", ":build-jvm-library", ":build-publishing")
        const val MARKERS_MODULE = ":markers-core"
    }
}
