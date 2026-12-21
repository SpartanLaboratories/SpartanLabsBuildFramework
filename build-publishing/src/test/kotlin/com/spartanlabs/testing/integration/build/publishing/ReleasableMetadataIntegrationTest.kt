package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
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
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the release-metadata check of four libraries at the release 1.0.0: a pin the library states as
 * `strictly` passes, and as a required version fails; a snapshot on the runtime classpath fails, and stops a
 * publication to Maven Local before it uploads anything; and the release tag of a library is its version, the version
 * after a `v`, or its name and version, and nothing else. A library with no tag passes.
 *
 * The publication's Maven Local is a folder of the workspace, never the machine's. The libraries have a signing key
 * made for the test, so the signing, which also comes before the publication, does not fail first.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReleasableMetadataIntegrationTest {

    //region the builds
    private lateinit var workspace: ProjectWorkspace
    private lateinit var all: BuildResult
    private lateinit var publication: BuildResult
    private lateinit var tags: Map<String, BuildResult>

    @BeforeAll
    fun runTheChecks() {
        val body = LibrarySamples.published("1.0.0")
        val modules = mapOf(
            STRICT to LibrarySamples.script(body + CheckSamples.PIN_STRICTLY),
            REQUIRED to LibrarySamples.script(body + CheckSamples.PIN_REQUIRED),
            SNAPSHOT to LibrarySamples.script(body + CheckSamples.SNAPSHOT_AT_RUNTIME),
            LIBRARY to LibrarySamples.script(body),
        )
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGreeter(SNAPSHOT)
            .withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
            .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE)
        workspace = ProjectWorkspace.create("rm").getOrThrow()
        workspace.write(sample).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        all = build.run(TASK, "--continue")
        val mavenLocal = "-Dmaven.repo.local=${workspace.resolve(M2)}"
        publication = build.buildAndFail(":$SNAPSHOT:publishToMavenLocal", mavenLocal)
        tags = (PASSING_TAGS + FAILING_TAGS).associateWith {
            build.run(":$LIBRARY:$TASK", "-PspartanBuild.releaseTag=$it")
        }
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun outcome(module: String): TaskOutcome? = all.task(":$module:$TASK")?.outcome
    //endregion

    //region versions and pins
    @JUnitTest
    fun `a pin stated as strictly passes`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(STRICT), all.output)
    }

    @JUnitTest
    fun `a pin stated as a required version fails`() {
        assertEquals(TaskOutcome.FAILED, outcome(REQUIRED), all.output)
        assertTrue("asks for ${CheckSamples.PINNED} without strictly 1.0" in all.output, all.output)
    }

    @JUnitTest
    fun `a snapshot at a release version fails`() {
        assertEquals(TaskOutcome.FAILED, outcome(SNAPSHOT), all.output)
        assertTrue("a snapshot, for the release 1.0.0" in all.output, all.output)
    }

    @JUnitTest
    fun `a failing check stops the publication to Maven Local before anything is uploaded`() {
        assertEquals(
            TaskOutcome.FAILED,
            publication.task(":$SNAPSHOT:$TASK")?.outcome,
            publication.output,
        )
        assertNull(publication.task(":$SNAPSHOT:publishMavenPublicationToMavenLocal"), publication.output)
        assertFalse(Files.exists(workspace.resolve("$M2/com/example")), "something was published to Maven Local")
    }
    //endregion

    //region the release tag
    @JUnitTest
    fun `a library with no tag passes`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(LIBRARY), all.output)
    }

    @JUnitTest
    fun `the version, the version after a v, and the library's name and version pass as the tag`() {
        PASSING_TAGS.forEach {
            val result = tags.getValue(it)
            assertEquals(TaskOutcome.SUCCESS, result.task(":$LIBRARY:$TASK")?.outcome, "'$it': ${result.output}")
        }
    }

    @JUnitTest
    fun `another version, another name, a second v and an empty tag fail`() {
        FAILING_TAGS.forEach {
            val result = tags.getValue(it)
            assertEquals(TaskOutcome.FAILED, result.task(":$LIBRARY:$TASK")?.outcome, "'$it': ${result.output}")
            assertTrue(
                "the release tag $it is not the published version 1.0.0, nor v1.0.0, nor $LIBRARY-1.0.0" in
                    result.output,
                result.output,
            )
        }
    }
    //endregion

    private companion object {
        const val TASK = "verifyReleasableMetadata"
        const val PASSPHRASE = "sample"
        const val M2 = "m2"

        const val STRICT = "strict"
        const val REQUIRED = "required"
        const val SNAPSHOT = "snapshot"
        const val LIBRARY = "lib"

        val PASSING_TAGS = listOf("1.0.0", "v1.0.0", "$LIBRARY-1.0.0")
        val FAILING_TAGS = listOf("2.0.0", "$LIBRARY-2.0.0", "vv1.0.0", "")
    }
}
