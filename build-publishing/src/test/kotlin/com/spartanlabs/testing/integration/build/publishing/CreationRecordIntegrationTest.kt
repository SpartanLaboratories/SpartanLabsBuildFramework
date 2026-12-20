package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the record of the tasks a build creates, in a build whose script has lost its standard output.
 */
class CreationRecordIntegrationTest {

    @JUnitTest
    fun `the tasks a build creates are recorded though its script's standard output is lost`() {
        val body = LibrarySamples.published("1.0-SNAPSHOT") + LOST_OUTPUT + LibrarySamples.CREATED
        val script = IMPORTS + LibrarySamples.script(body)
        val sample = SampleProject.singleProject(PluginSource.Injected, "sample", script)

        ProjectWorkspace.create("cr").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            val result = NestedBuild(workspace, PluginSource.Injected)
                .build("publishMavenPublicationToLocalRepository", "--dry-run")

            // The printed line did not reach the output, so the records below are checked with the output lost.
            assertFalse(PRINTED in result.output, result.output)
            val created = LibrarySamples.createdTasks(workspace)
            assertTrue(":publishMavenPublicationToLocalRepository" in created, result.output)
        }
    }

    private companion object {
        const val PRINTED = "printed after the standard output was lost"

        // The types are imported: in a script with the JVM library plugin, `java` names the plugin's extension.
        //language=kotlin
        val IMPORTS: String = """
            |import java.io.OutputStream
            |import java.io.PrintStream
            |
            |""".trimMargin()

        // Replaces the script's standard output with a stream that discards everything. Gradle's compiler of Kotlin
        // scripts can leave the standard output replaced in the same way.
        //language=kotlin
        val LOST_OUTPUT: String = """
            |System.setOut(PrintStream(OutputStream.nullOutputStream()))
            |println("$PRINTED")
            |""".trimMargin()
    }
}
