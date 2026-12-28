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
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the plugin's blocks in a library's build script: each opens inside `spartanBuild` by its name,
 * with the blocks and settings it holds, and none opens inside another. Inside `customize` Gradle's own blocks of the
 * POM open, and none of the plugin's.
 */
class SettingsBlocksIntegrationTest {

    private fun sample(script: String): SampleProject =
        SampleProject.singleProject(PluginSource.Injected, "sample", LibrarySamples.script(script))

    @JUnitTest
    fun `a script opens every block by its name and reads a setting back`() {
        //language=kotlin
        val script = """
            |spartanBuild {
            |    repository {
            |        url = "https://github.com/SpartanLaboratories/Sample"
            |        sourceRef = "main"
            |    }
            |    pom {
            |        name = "Sample"
            |        description = "A sample."
            |        inceptionYear = "2026"
            |        license { name = "MIT"; url = "https://example.com/license" }
            |        developer { id = "jane"; name = "Jane Doe"; url = "https://example.com/jane" }
            |        organization { name = "Example"; url = "https://example.com" }
            |        customize {
            |            issueManagement { url = "https://example.com/issues" }
            |            licenses { license { name = "Other"; url = "https://example.com/other" } }
            |            developers { developer { id = "joe"; name = "Joe Doe" } }
            |        }
            |    }
            |    apiDocs {
            |        styleSheets.from("own.css")
            |        assets = files("own.svg")
            |        footer = "&copy; 2026 Sample"
            |    }
            |    checks {
            |        loggingBackend {
            |            enabled = false
            |            additionalBarredModules.add("org.example:backend")
            |        }
            |        releaseMetadata { strictPins.put("org.example:core", "1.0.0"); failOnCatalogSnapshots = false }
            |        umbrellaJars { modules.add("core") }
            |    }
            |    testFixtures { publication = com.spartanlabs.build.publishing.TestFixturesPublication.KEPT_OUT }
            |}
            |println("the licence is " + spartanBuild.pom.license.name.get())
            |println("the test fixtures are " + spartanBuild.testFixtures.publication.get())
            |""".trimMargin()

        val output = ProjectWorkspace.create("sb").getOrThrow().use { workspace ->
            workspace.write(sample(script)).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).build("help").output
        }

        assertTrue("the licence is MIT" in output, output)
        assertTrue("the test fixtures are KEPT_OUT" in output, output)
    }

    @JUnitTest
    fun `a block does not open inside another`() {
        // Each script opens a block inside another; beside it is the name of the block that does not open there.
        val misplaced = mapOf(
            //language=kotlin
            "pom { repository { } }" to "repository",
            //language=kotlin
            "apiDocs { pom { } }" to "pom",
            //language=kotlin
            "checks { repository { } }" to "repository",
            //language=kotlin
            "pom { license { developer { } } }" to "developer",
            //language=kotlin
            "repository { pom { } }" to "pom",
            //language=kotlin
            "pom { developer { license { } } }" to "license",
            //language=kotlin
            "pom { organization { developer { } } }" to "developer",
            //language=kotlin
            "pom { customize { license { } } }" to "license",
            //language=kotlin
            "pom { customize { developer { } } }" to "developer",
            //language=kotlin
            "checks { loggingBackend { releaseMetadata { } } }" to "releaseMetadata",
            //language=kotlin
            "checks { umbrellaJars { loggingBackend { } } }" to "loggingBackend",
            //language=kotlin
            "checks { testFixtures { } }" to "testFixtures",
            //language=kotlin
            "testFixtures { checks { } }" to "checks",
        )
        val script = misplaced.keys.joinToString("\n") { "spartanBuild { $it }" }

        val output = ProjectWorkspace.create("sc").getOrThrow().use { workspace ->
            workspace.write(sample(script)).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).buildAndFail("help").output
        }

        assertTrue("Script compilation error" in output, output)
        // Gradle shows each line of the script that does not compile, and its error on the next line.
        val errors = output.lines().zipWithNext()
        misplaced.forEach { (blocks, refused) ->
            val error = errors.firstOrNull { (line) -> line.endsWith("spartanBuild { $blocks }") }?.second.orEmpty()
            assertTrue("$refused(" in error, output)
            assertTrue("cannot be called in this context with an implicit receiver" in error, output)
        }
    }
}
