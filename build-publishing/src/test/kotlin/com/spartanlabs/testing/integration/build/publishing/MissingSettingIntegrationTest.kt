package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.BuildVersions
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a library that states none of the required settings: a build that needs none of them passes, and
 * of `check` the two tasks that need one fail and name it, while everything else runs, the published-output checks
 * included. A library without the address of
 * its repository fails at its POM alone, and so does one whose address is not a GitHub repository's, whose API
 * reference is still made and whose configuration is still cached.
 */
class MissingSettingIntegrationTest {

    private fun nestedBuild(body: String = "", start: NestedBuild.() -> BuildResult): BuildResult {
        val library = SampleProject.singleProject(PluginSource.Injected, "sample", LibrarySamples.script(body))
        return ProjectWorkspace.create("ms").getOrThrow().use { workspace ->
            workspace.write(library.withGreeter()).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).start()
        }
    }

    @JUnitTest
    fun `a build that needs none of them passes, and says at info level where the plugin is applied`() {
        val output = nestedBuild { build("help", "--info") }.output

        assertTrue("spartanBuild: publishing plugin ${BuildVersions.FRAMEWORK} applied in :" in output, output)
    }

    @JUnitTest
    fun `without the required settings only the POM and the API reference fail, and each names its setting`() {
        // apiCheck needs the recorded API, which the sample does not have.
        val result = nestedBuild { buildAndFail("check", "-x", "apiCheck", "--continue") }

        assertEquals(
            setOf(":generatePomFileForMavenPublication", ":dokkaGeneratePublicationHtml"),
            result.taskPaths(TaskOutcome.FAILED).toSet(),
        )
        assertTrue(":detektMain" in result.taskPaths(TaskOutcome.SUCCESS), result.output)
        // The module metadata the floor and release-metadata checks read needs neither the POM nor the API reference.
        listOf(":verifyNoLoggingBackend", ":verifyJavaFloor", ":verifyReleasableMetadata").forEach {
            assertEquals(TaskOutcome.SUCCESS, result.task(it)?.outcome, result.output)
        }
        listOf(
            "> spartanBuild.apiDocs.footer has no value. It takes the text at the foot of every page.",
            "> spartanBuild.pom.description has no value. It takes what the library does, in a sentence.",
        ).forEach { assertTrue(it in result.output, result.output) }
    }

    @JUnitTest
    fun `without the repository's address only the POM fails, and names the setting`() {
        //language=kotlin
        val body = """
            |spartanBuild {
            |    pom { description = "A sample." }
            |    apiDocs { footer = "&copy; 2026 Sample" }
            |}
            |""".trimMargin()
        val result = nestedBuild(body) { buildAndFail("check", "-x", "apiCheck", "--continue") }

        assertEquals(listOf(":generatePomFileForMavenPublication"), result.taskPaths(TaskOutcome.FAILED), result.output)
        assertTrue(
            "> spartanBuild.repository.url has no value. It takes 'https://github.com/<owner>/<repository>'." in
                result.output,
            result.output,
        )
    }

    @JUnitTest
    fun `an address that is not a GitHub repository's fails the POM alone, and the configuration is cached`() {
        //language=kotlin
        val body = """
            |spartanBuild {
            |    repository { url = "https://github.com/SpartanLaboratories" }
            |    pom { description = "A sample." }
            |    apiDocs { footer = "&copy; 2026 Sample" }
            |}
            |""".trimMargin()
        lateinit var reference: BuildResult
        val pom = nestedBuild(body) {
            reference = build("dokkaGeneratePublicationHtml")
            buildAndFail("generatePomFileForMavenPublication")
        }

        assertEquals(TaskOutcome.SUCCESS, reference.task(":dokkaGeneratePublicationHtml")?.outcome, reference.output)
        assertTrue("Configuration cache entry stored." in reference.output, reference.output)
        assertEquals(listOf(":generatePomFileForMavenPublication"), pom.taskPaths(TaskOutcome.FAILED), pom.output)
        assertTrue(
            "> spartanBuild.repository.url is not the address of a GitHub repository: " +
                "'https://github.com/SpartanLaboratories'. It takes 'https://github.com/<owner>/<repository>', with " +
                "nothing after the repository's name." in pom.output,
            pom.output,
        )
    }
}
