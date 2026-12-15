package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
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
 * Component tests - `BuildLogicSource` over a repository directory written in the test: it copies `build-logic`'s
 * settings file, build script and `src/main` and the two catalog files to the same paths in the workspace and nothing
 * else, replaces what an earlier copy left, and fails without a repository directory, without a file it copies one by
 * one and without `src/main`, each with its exception, and what it logs.
 */
class BuildLogicSourceComponentTest {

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
        write("build-logic/settings.gradle.kts", "// settings\n")
        write("build-logic/build.gradle.kts", "// build script\n")
        write("build-logic/src/main/kotlin/buildframework.sample.gradle.kts", "// convention\n")
        write("build-logic/src/main/kotlin/com/spartanlabs/buildlogic/Helper.kt", "// helper\n")
        write("build-logic/src/main/resources/META-INF/notes.txt", "notes\n")
        write("build-logic/src/test/kotlin/com/spartanlabs/testing/SomeTest.kt", "// a test\n")
        write("build-logic/build/classes/Compiled.class", "compiled\n")
        write("build-logic/.gradle/state.bin", "state\n")
        write("gradle/libs.versions.toml", "# libs\n")
        write("gradle/build.versions.toml", "# build\n")
        write("gradle/wrapper/gradle-wrapper.properties", "# wrapper\n")
        write("settings.gradle.kts", "// root settings\n")
    }

    // Every regular file under the directory, as its path relative to it with forward slashes, mapped to its text.
    private fun files(directory: Path): Map<String, String> =
        Files.walk(directory).use { paths ->
            paths.asSequence().filter { Files.isRegularFile(it) }
                .associate { directory.relativize(it).toString().replace('\\', '/') to Files.readString(it) }
        }

    //region what is copied
    @JUnitTest
    fun `copyInto copies the two build-logic files, src main and the two catalogs and nothing else`() {
        writeRepository()
        val workspace = workspace()

        BuildLogicSource.copyInto(workspace, repository.toString()).getOrThrow()

        assertEquals(
            mapOf(
                "build-logic/settings.gradle.kts" to "// settings\n",
                "build-logic/build.gradle.kts" to "// build script\n",
                "build-logic/src/main/kotlin/buildframework.sample.gradle.kts" to "// convention\n",
                "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/Helper.kt" to "// helper\n",
                "build-logic/src/main/resources/META-INF/notes.txt" to "notes\n",
                "gradle/libs.versions.toml" to "# libs\n",
                "gradle/build.versions.toml" to "# build\n",
            ),
            files(workspace.dir),
        )
    }

    @JUnitTest
    fun `a second call replaces the files`() {
        writeRepository()
        val workspace = workspace()
        BuildLogicSource.copyInto(workspace, repository.toString()).getOrThrow()
        write("build-logic/build.gradle.kts", "// a changed build script\n")
        write("gradle/libs.versions.toml", "# changed libs\n")

        BuildLogicSource.copyInto(workspace, repository.toString()).getOrThrow()

        val copied = files(workspace.dir)
        assertEquals("// a changed build script\n", copied["build-logic/build.gradle.kts"])
        assertEquals("# changed libs\n", copied["gradle/libs.versions.toml"])
        // The four files copied one by one, two of build-logic and the two catalogs, and the three files of src/main.
        assertEquals(7, copied.size)
    }
    //endregion

    //region the failures
    @JUnitTest
    fun `no repository directory is a failure that names the property`() {
        val failure = BuildLogicSource.copyInto(workspace(), null).exceptionOrNull()

        assertIs<IllegalStateException>(failure)
        assertTrue("buildframework.repository.dir" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `a repository without src main is a failure`() {
        write("build-logic/settings.gradle.kts", "// settings\n")
        write("build-logic/build.gradle.kts", "// build script\n")
        write("gradle/libs.versions.toml", "# libs\n")
        write("gradle/build.versions.toml", "# build\n")

        assertIs<IOException>(BuildLogicSource.copyInto(workspace(), repository.toString()).exceptionOrNull())
    }

    @JUnitTest
    fun `a repository without a file copied one by one is a failure with NoSuchFileException`() {
        writeRepository()
        Files.delete(repository.resolve("gradle/build.versions.toml"))

        assertIs<NoSuchFileException>(BuildLogicSource.copyInto(workspace(), repository.toString()).exceptionOrNull())
    }
    //endregion

    //region the log
    @JUnitTest
    fun `copyInto logs the count and a failure with its exception`() {
        writeRepository()
        val workspace = workspace()

        val (_, copied) = recordingHarnessLogs { BuildLogicSource.copyInto(workspace, repository.toString()) }
        val (_, failed) = recordingHarnessLogs { BuildLogicSource.copyInto(workspace, null) }

        assertEquals(
            listOf(Level.INFO to "copied 7 files of build-logic and the catalogs into ${workspace.dir}"),
            copied.levelsAndMessages(),
        )
        assertEquals(listOf(Level.WARN to "could not copy build-logic into ${workspace.dir}"), failed.levelsAndMessages())
        assertNotNull(failed.single().throwableProxy)
    }
    //endregion
}
