package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.buildlogic.RepositoryBuildFiles
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
import java.nio.file.Files
import java.nio.file.NoSuchFileException
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.random.Random
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `RepositoryBuildFiles` over a repository directory written in the test: it copies what
 * `BuildLogicSource` copies, the root's settings, script and properties and the script of each direct sub-folder that
 * has one, and nothing else, with the harness's default properties after the repository's; it replaces what an earlier
 * copy left; it fails without a repository directory, without a file of the root and without `build-logic`, each with
 * its exception; and it logs the count or the failure beside the event of `BuildLogicSource`.
 */
class RepositoryBuildFilesComponentTest {

    @TempDir lateinit var repository: Path

    @TempDir lateinit var projects: Path

    private val random = Random(0)

    private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("copy", projects.toString(), random).getOrThrow()

    private fun write(relativePath: String, text: String) {
        val file = repository.resolve(relativePath)
        Files.createDirectories(file.parent)
        Files.writeString(file, text)
    }

    private fun writeRepository() {
        write("build-logic/settings.gradle.kts", "// build-logic settings\n")
        write("build-logic/build.gradle.kts", "// build-logic script\n")
        write("build-logic/src/main/kotlin/buildframework.sample.gradle.kts", "// convention\n")
        write("gradle/libs.versions.toml", "# libs\n")
        write("gradle/build.versions.toml", "# build\n")
        write("gradle/wrapper/gradle-wrapper.properties", "# wrapper\n")
        write("settings.gradle.kts", "// root settings\n")
        write("build.gradle.kts", "// root script\n")
        write("gradle.properties", "version=1.0.0\n")
        write("gradlew", "# wrapper script\n")
        write("module-a/build.gradle.kts", "// module a\n")
        write("module-a/src/main/kotlin/A.kt", "// a source\n")
        write("module-a/nested/build.gradle.kts", "// a script further down\n")
        write("module-b/build.gradle.kts", "// module b\n")
        write("docs/guide.md", "a folder without a script\n")
    }

    // Every regular file under the directory, as its path relative to it with forward slashes, mapped to its text.
    private fun files(directory: Path): Map<String, String> =
        Files.walk(directory).use { paths ->
            paths.asSequence().filter { Files.isRegularFile(it) }
                .associate { directory.relativize(it).toString().replace('\\', '/') to Files.readString(it) }
        }

    //region what is copied
    @JUnitTest
    fun `copyInto copies the build files of the root, of build-logic and of each module and nothing else`() {
        writeRepository()
        val workspace = workspace()

        RepositoryBuildFiles.copyInto(workspace, repository.toString()).getOrThrow()

        assertEquals(
            mapOf(
                "build-logic/settings.gradle.kts" to "// build-logic settings\n",
                "build-logic/build.gradle.kts" to "// build-logic script\n",
                "build-logic/src/main/kotlin/buildframework.sample.gradle.kts" to "// convention\n",
                "gradle/libs.versions.toml" to "# libs\n",
                "gradle/build.versions.toml" to "# build\n",
                "settings.gradle.kts" to "// root settings\n",
                "build.gradle.kts" to "// root script\n",
                // The harness's defaults come last: of two entries for one key, the last one counts.
                "gradle.properties" to "version=1.0.0\n\n" + SampleProject.GRADLE_PROPERTIES,
                "module-a/build.gradle.kts" to "// module a\n",
                "module-b/build.gradle.kts" to "// module b\n",
            ),
            files(workspace.dir),
        )
    }

    @JUnitTest
    fun `a second call replaces the files`() {
        writeRepository()
        val workspace = workspace()
        RepositoryBuildFiles.copyInto(workspace, repository.toString()).getOrThrow()
        write("settings.gradle.kts", "// changed root settings\n")
        write("gradle.properties", "version=2.0.0\n")
        write("module-a/build.gradle.kts", "// changed module a\n")

        RepositoryBuildFiles.copyInto(workspace, repository.toString()).getOrThrow()

        val copied = files(workspace.dir)
        assertEquals("// changed root settings\n", copied["settings.gradle.kts"])
        assertEquals("version=2.0.0\n\n" + SampleProject.GRADLE_PROPERTIES, copied["gradle.properties"])
        assertEquals("// changed module a\n", copied["module-a/build.gradle.kts"])
        // Five files of build-logic and the catalogs, three of the root and the scripts of the two modules.
        assertEquals(10, copied.size)
    }
    //endregion

    //region the failures
    @JUnitTest
    fun `no repository directory is a failure that names the property`() {
        val failure = RepositoryBuildFiles.copyInto(workspace(), null).exceptionOrNull()

        assertIs<IllegalStateException>(failure)
        assertTrue("buildframework.repository.dir" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `a repository without a file of the root is a failure with NoSuchFileException`() {
        listOf("settings.gradle.kts", "build.gradle.kts", "gradle.properties").forEach { file ->
            writeRepository()
            Files.delete(repository.resolve(file))

            val failure = RepositoryBuildFiles.copyInto(workspace(), repository.toString()).exceptionOrNull()

            assertIs<NoSuchFileException>(failure, file)
            assertEquals(repository.resolve(file).toString(), failure.file)
        }
    }

    @JUnitTest
    fun `a repository without build-logic is a failure`() {
        write("settings.gradle.kts", "// root settings\n")
        write("build.gradle.kts", "// root script\n")
        write("gradle.properties", "version=1.0.0\n")

        assertIs<IOException>(RepositoryBuildFiles.copyInto(workspace(), repository.toString()).exceptionOrNull())
    }
    //endregion

    //region the log
    @JUnitTest
    fun `copyInto logs the count after build-logic's`() {
        writeRepository()
        val workspace = workspace()

        val (_, copied) = recordingHarnessLogs { RepositoryBuildFiles.copyInto(workspace, repository.toString()) }

        assertEquals(
            listOf(
                Level.INFO to "copied 5 files of build-logic and the catalogs into ${workspace.dir}",
                Level.INFO to "copied 5 files of the repository's build into ${workspace.dir}",
            ),
            copied.levelsAndMessages(),
        )
    }

    @JUnitTest
    fun `a failure of its own part is logged once, with its exception`() {
        writeRepository()
        Files.delete(repository.resolve("build.gradle.kts"))
        val workspace = workspace()

        val (_, failed) = recordingHarnessLogs { RepositoryBuildFiles.copyInto(workspace, repository.toString()) }

        assertEquals(
            listOf(
                Level.INFO to "copied 5 files of build-logic and the catalogs into ${workspace.dir}",
                Level.WARN to "could not copy the repository's build files into ${workspace.dir}",
            ),
            failed.levelsAndMessages(),
        )
        assertNotNull(failed.last().throwableProxy)
    }

    @JUnitTest
    fun `a failure in build-logic's part is logged twice, once by each object, with its exception`() {
        val workspace = workspace()

        val (_, failed) = recordingHarnessLogs { RepositoryBuildFiles.copyInto(workspace, null) }

        assertEquals(
            listOf(
                Level.WARN to "could not copy build-logic into ${workspace.dir}",
                Level.WARN to "could not copy the repository's build files into ${workspace.dir}",
            ),
            failed.levelsAndMessages(),
        )
        failed.forEach { assertNotNull(it.throwableProxy) }
    }
    //endregion
}
