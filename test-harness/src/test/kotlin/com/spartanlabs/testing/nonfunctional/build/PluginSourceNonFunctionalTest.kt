package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - a file repository as the only source of the groups it lists: under the settings of a
 * [PluginSource.Published] whose one file repository lists the group `org.jetbrains.kotlin` and holds nothing, a request
 * for the plugin `org.jetbrains.kotlin.jvm` at 2.5.0 fails with its marker unresolved, and a dependency on
 * `org.jetbrains.kotlin:kotlin-stdlib:2.5.0` fails as not found, although Maven Central, the source's other repository,
 * serves both.
 *
 * One workspace holds the two builds side by side, each run by its method.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PluginSourceNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var source: PluginSource.Published

    @BeforeAll
    fun createTheWorkspace() {
        workspace = ProjectWorkspace.create("exclusive").getOrThrow()
        val repository = Files.createDirectory(workspace.resolve("empty-repo"))
        source = PluginSource.Published(listOf(FileRepository("empty-repo", repository, setOf("org.jetbrains.kotlin"))), "2.5.0")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    // Writes sample under the directory name, runs task in its nested build, which must fail, and returns the output.
    private fun failedOutput(name: String, sample: SampleProject, task: String): String {
        workspace.write(sample.under(name)).getOrThrow()
        return NestedBuild(workspace, source, projectDir = workspace.resolve(name)).buildAndFail(task).output
    }

    @JUnitTest
    fun `a plugin of a group the file repository lists does not resolve from Maven Central`() {
        val script = "plugins {\n    ${source.pluginRequest("org.jetbrains.kotlin.jvm", apply = false)}\n}\n"

        val output = failedOutput("plugin", SampleProject.singleProject(source, "plugin", script), "help")

        assertTrue(UNRESOLVED_PLUGIN in output, output)
    }

    @JUnitTest
    fun `a library of a group the file repository lists does not resolve from Maven Central`() {
        val sample = SampleProject.singleProject(source, "library", LIBRARY_SCRIPT).withResolutionReport(listOf("compileClasspath"))

        val output = failedOutput("library", sample, "resolutionReport")

        assertTrue("Could not find org.jetbrains.kotlin:kotlin-stdlib:2.5.0" in output, output)
    }

    private companion object {
        const val UNRESOLVED_PLUGIN =
            "could not resolve plugin artifact 'org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin:2.5.0'"

        //language=kotlin
        val LIBRARY_SCRIPT = """
            plugins {
                java
            }

            dependencies {
                implementation("org.jetbrains.kotlin:kotlin-stdlib:2.5.0")
            }
        """.trimIndent() + "\n"
    }
}
