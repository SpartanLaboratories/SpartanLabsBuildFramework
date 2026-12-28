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
 * Integration tests - the configuration cache in builds of a library with the checks, a Kotlin floor and published test
 * fixtures: `check` stores the cache with no problem and the next `check` reuses it; so does a publication to Maven
 * Local, a folder of the workspace; and a build with another release tag reuses the cache too, and its release-metadata
 * check sees the new tag, which passes or fails as the tag says.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConfigurationCacheReuseIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var checks: List<BuildResult>
    private lateinit var publications: List<BuildResult>
    private lateinit var tags: List<BuildResult>

    @BeforeAll
    fun runTheBuilds() {
        val library = SampleProject.singleProject(
            PluginSource.Injected,
            "sample",
            LibrarySamples.script(
                LibrarySamples.published(VERSION) + CheckSamples.KOTLIN_FLOOR + LibrarySamples.FIXTURES_PUBLISHED,
                LibrarySamples.WITH_TEST_FIXTURES,
            ),
        )
        workspace = ProjectWorkspace.create("cc").getOrThrow()
        workspace.write(library.withGreeter().withFixture()).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        // check runs apiCheck, which needs the recorded API.
        build.build("apiDump")
        checks = List(2) { build.build("check") }
        val repository = "-Dmaven.repo.local=${workspace.resolve(M2)}"
        publications = List(2) { build.build("publishToMavenLocal", repository) }
        tags = listOf(VERSION, "v$VERSION", "2.0").map { build.run(TASK, "-PspartanBuild.releaseTag=$it") }
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun BuildResult.stored(): Boolean = "Configuration cache entry stored." in output

    private fun BuildResult.reused(): Boolean = "Configuration cache entry reused." in output

    @JUnitTest
    fun `check stores the cache with no problem, and the next check reuses it`() {
        assertTrue(checks[0].stored(), checks[0].output)
        assertFalse("problem" in checks[0].output, checks[0].output)
        assertTrue(checks[1].reused(), checks[1].output)
        checks.forEach { assertEquals(TaskOutcome.SUCCESS, it.task(":check")?.outcome, it.output) }
    }

    @JUnitTest
    fun `the Kotlin-floor and test-fixtures checks run in the first check and are up to date in the next`() {
        listOf(":verifyKotlinFloor", ":verifyTestFixturesPublication").forEach { task ->
            assertEquals(
                listOf(TaskOutcome.SUCCESS, TaskOutcome.UP_TO_DATE),
                checks.map { it.task(task)?.outcome },
                checks[1].output,
            )
        }
    }

    @JUnitTest
    fun `a publication to Maven Local stores the cache, and the next one reuses it`() {
        assertTrue(publications[0].stored(), publications[0].output)
        assertTrue(publications[1].reused(), publications[1].output)
        assertTrue(Files.isDirectory(workspace.resolve("$M2/com/example/sample/$VERSION")), "nothing was published")
    }

    @JUnitTest
    fun `a build with another tag reuses the cache, and the check sees the tag`() {
        val (first, passing, failing) = tags
        assertTrue(first.stored(), first.output)
        assertEquals(TaskOutcome.SUCCESS, first.task(":$TASK")?.outcome, first.output)
        assertTrue(passing.reused(), passing.output)
        assertEquals(TaskOutcome.SUCCESS, passing.task(":$TASK")?.outcome, passing.output)
        assertTrue(failing.reused(), failing.output)
        assertEquals(TaskOutcome.FAILED, failing.task(":$TASK")?.outcome, failing.output)
        assertTrue("the release tag 2.0 is not the published version $VERSION" in failing.output, failing.output)
    }

    private companion object {
        const val TASK = "verifyReleasableMetadata"
        const val VERSION = "1.0-SNAPSHOT"
        const val M2 = "m2"
    }
}
