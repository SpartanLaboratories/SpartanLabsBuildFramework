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
import java.net.URI
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the containment of a sample in its workspace and in its repositories: every file path,
 * directory and module name of [SampleProject] that would leave the workspace is refused, a sample of the unusual paths
 * that are accepted is written by [ProjectWorkspace] entirely inside its workspace, with nothing beside it, and under
 * the settings of either plugin source a repository that a project's build script declares, or that a plugin the
 * project applies adds, fails the nested build.
 */
class SampleProjectNonFunctionalTest {

    @TempDir lateinit var projects: Path

    // The output of `help` in a nested build, expected to fail, of a single-project sample under the settings of source,
    // with script as its build script.
    private fun failedOutput(source: PluginSource, script: String): String =
        ProjectWorkspace.create("repos").getOrThrow().use { workspace ->
            workspace.write(SampleProject.singleProject(source, "repos", script)).getOrThrow()
            NestedBuild(workspace, injectPluginClasspath = false).buildAndFail("help").output
        }

    @JUnitTest
    fun `every path that would leave the workspace is refused`() {
        ESCAPING_PATHS.forEach { path ->
            assertFailsWith<IllegalArgumentException>("file $path") { SampleProject.EMPTY.withFile(path) }
            assertFailsWith<IllegalArgumentException>("directory $path") { SampleProject.EMPTY.withFile("a.txt").under(path) }
            assertFailsWith<IllegalArgumentException>("module $path") {
                SampleProject.multiProject(PluginSource.Injected, "contained", "", mapOf(path to ""))
            }
        }
    }

    @JUnitTest
    fun `a sample of the accepted unusual paths writes every file inside its workspace and nothing beside it`() {
        val sample = SampleProject.multiProject(PluginSource.Injected, "contained", "", mapOf("m.1" to ""))
            .withFile("a/..b.txt", "1")
            .withFile("./c.txt", "2")
            .withFile("d//e.txt", "3")
            .under("x/y")

        ProjectWorkspace.create("contain", projects.toString()).getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()

            val written = Files.walk(workspace.dir).use { paths -> paths.filter { Files.isRegularFile(it) }.toList() }
            assertEquals(7, written.size, written.toString())
            written.forEach { file -> assertTrue(file.startsWith(workspace.dir.resolve("x/y")), file.toString()) }
            assertEquals(listOf(workspace.dir), Files.list(projects).use { entries -> entries.toList() })
        }
    }

    @JUnitTest
    fun `a build script that declares a repository fails the build`() {
        val output = failedOutput(PluginSource.Injected, "repositories {\n    mavenCentral()\n}\n")

        assertTrue(PROJECT_REPOSITORY_REFUSED in output, output)
    }

    @JUnitTest
    fun `a plugin that adds a repository when a project applies it fails the build`() {
        val output = failedOutput(PUBLISHED, ADDS_REPOSITORY_SCRIPT)

        assertTrue(PROJECT_REPOSITORY_REFUSED in output, output)
    }

    private companion object {
        // A '..' segment, a path absolute here or on Windows, a path relative to a Windows drive, and backslashes.
        val ESCAPING_PATHS = listOf(
            "..",
            "../escaped",
            "a/../..",
            "a/../../escaped",
            "/escaped",
            "C:/escaped",
            "c:escaped",
            "a\\..\\..\\escaped",
        )

        // A published source whose one file repository is never read: the sample requests no plugin.
        val PUBLISHED = PluginSource.Published(
            listOf(FileRepository("unused", URI("file:///unused-repository/"), setOf("invalid.unused"))),
            "1.0",
        )

        //language=kotlin
        val ADDS_REPOSITORY_SCRIPT = """
            class AddsRepository : Plugin<Project> {
                override fun apply(target: Project) {
                    target.repositories.mavenCentral()
                }
            }

            apply<AddsRepository>()
        """.trimIndent() + "\n"

        // Gradle's message for a repository a project adds under FAIL_ON_PROJECT_REPOS, up to where it names what added it.
        const val PROJECT_REPOSITORY_REFUSED =
            "Build was configured to prefer settings repositories over project repositories but repository 'MavenRepo' was added by"
    }
}
