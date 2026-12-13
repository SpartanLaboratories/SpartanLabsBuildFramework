package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
import java.nio.file.AccessDeniedException
import java.nio.file.FileAlreadyExistsException
import java.nio.file.FileSystemException
import java.nio.file.Files
import java.nio.file.InvalidPathException
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.random.Random
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertContentEquals
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [ProjectWorkspace] over a real temporary directory: where a workspace is created and how a label and
 * a seeded random source name it, the failures for a missing projects directory, for one that runs through a regular
 * file and for a name in use, the labels it refuses, what `write` writes in UTF-8, replaces and leaves and where it
 * stops, that `resolve` touches no file, that `close` deletes the workspace alone, a read-only file in it too, deletes
 * what it can and never throws, and what each logs.
 */
class ProjectWorkspaceComponentTest {

    @TempDir lateinit var projects: Path

    private val random = Random(0)

    private fun workspace(label: String = "sample"): ProjectWorkspace =
        ProjectWorkspace.create(label, projects.toString(), random).getOrThrow()

    //region create
    @JUnitTest
    fun `create makes a directory named for the label under the projects directory`() {
        val workspace = workspace("sample")

        assertTrue(Files.isDirectory(workspace.dir))
        assertEquals(projects, workspace.dir.parent)
        //language=RegExp
        assertTrue(Regex("p-sample-[0-9a-z]{8}").matches(workspace.dir.fileName.toString()), workspace.dir.toString())
    }

    @JUnitTest
    fun `create names a workspace alike on every run from the label and a source seeded alike`() {
        val first = ProjectWorkspace.create("Ab-9-x", projects.resolve("one").toString(), Random(SEED)).getOrThrow()
        val second = ProjectWorkspace.create("Ab-9-x", projects.resolve("two").toString(), Random(SEED)).getOrThrow()

        //language=RegExp
        assertTrue(Regex("p-Ab-9-x-[0-9a-z]{8}").matches(first.dir.fileName.toString()), first.dir.toString())
        assertEquals(first.dir.fileName, second.dir.fileName)
    }

    @JUnitTest
    fun `two creates give two directories`() {
        val first = workspace("sample")
        val second = workspace("sample")

        assertNotEquals(first.dir, second.dir)
        assertTrue(Files.isDirectory(first.dir))
        assertTrue(Files.isDirectory(second.dir))
    }

    @JUnitTest
    fun `create fails with a FileAlreadyExistsException when the name is in use and leaves the first workspace as it was`() {
        val first = ProjectWorkspace.create("sample", projects.toString(), Random(SEED)).getOrThrow()
        first.write(SampleProject.EMPTY.withFile("a.txt", "first")).getOrThrow()

        val failure = ProjectWorkspace.create("sample", projects.toString(), Random(SEED)).exceptionOrNull()

        assertIs<FileAlreadyExistsException>(failure)
        assertEquals(first.dir.toString(), failure.file)
        assertEquals("first", Files.readString(first.dir.resolve("a.txt")))
        assertEquals(listOf(first.dir), Files.list(projects).use { entries -> entries.toList() })
    }

    @JUnitTest
    fun `create creates the projects directory when it is missing`() {
        val missing = projects.resolve("not/yet/there")

        val workspace = ProjectWorkspace.create("sample", missing.toString(), random).getOrThrow()

        assertEquals(missing, workspace.dir.parent)
        assertTrue(Files.isDirectory(workspace.dir))
    }

    @JUnitTest
    fun `create fails without a projects directory and names the property`() {
        val failure = ProjectWorkspace.create("sample", null, random).exceptionOrNull()

        assertIs<IllegalStateException>(failure)
        assertTrue("buildframework.testkit.projects" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `create fails with an IOException when the projects directory runs through a regular file`() {
        val blocker = Files.writeString(projects.resolve("blocker"), "")

        val failure = ProjectWorkspace.create("sample", blocker.resolve("projects").toString(), random).exceptionOrNull()

        assertIs<IOException>(failure)
    }

    @JUnitTest
    fun `a blank label or one with a character outside A-Z, a-z, 0-9 and the hyphen is refused and nothing is created`() {
        listOf("", " ", "a/b", "a\\b", "a.b", "a b", "é", "a_b", "a:b", "a\n").forEach { label ->
            assertFailsWith<IllegalArgumentException>(label) { ProjectWorkspace.create(label, projects.toString(), random) }
        }

        Files.list(projects).use { entries -> assertEquals(0, entries.count()) }
    }

    @JUnitTest
    fun `a bad label is refused before the projects directory is read`() {
        assertFailsWith<IllegalArgumentException> { ProjectWorkspace.create("a/b", null, random) }
    }

    @JUnitTest
    fun `the projects property is buildframework_testkit_projects`() {
        assertEquals("buildframework.testkit.projects", ProjectWorkspace.PROJECTS_PROPERTY)
    }
    //endregion

    //region write and resolve
    @JUnitTest
    fun `write writes every file with its parent directories`() {
        val workspace = workspace()
        val sample = SampleProject.EMPTY
            .withFile("settings.gradle.kts", "rootProject.name = \"sample\"\n")
            .withFile("src/main/kotlin/sample/Greeter.kt", "package sample\n")
            .withFile("empty.txt")

        workspace.write(sample).getOrThrow()

        assertEquals("rootProject.name = \"sample\"\n", Files.readString(workspace.dir.resolve("settings.gradle.kts")))
        assertEquals("package sample\n", Files.readString(workspace.dir.resolve("src/main/kotlin/sample/Greeter.kt")))
        assertEquals("", Files.readString(workspace.dir.resolve("empty.txt")))
    }

    @JUnitTest
    fun `write replaces an existing file and leaves a file the sample does not hold`() {
        val workspace = workspace()
        workspace.write(SampleProject.EMPTY.withFile("a.txt", "first").withFile("kept.txt", "kept")).getOrThrow()

        workspace.write(SampleProject.EMPTY.withFile("a.txt", "second")).getOrThrow()

        assertEquals("second", Files.readString(workspace.dir.resolve("a.txt")))
        assertEquals("kept", Files.readString(workspace.dir.resolve("kept.txt")))
    }

    @JUnitTest
    fun `write writes UTF-8 and replaces a longer file with a shorter text`() {
        val workspace = workspace()
        workspace.write(SampleProject.EMPTY.withFile("u.txt", "grüße ✓").withFile("s.txt", "abcdef")).getOrThrow()

        workspace.write(SampleProject.EMPTY.withFile("s.txt", "ab")).getOrThrow()

        assertContentEquals("grüße ✓".toByteArray(Charsets.UTF_8), Files.readAllBytes(workspace.dir.resolve("u.txt")))
        assertEquals("ab", Files.readString(workspace.dir.resolve("s.txt")))
    }

    @JUnitTest
    fun `write fails when a file's parent path runs through a regular file`() {
        val workspace = workspace()
        Files.writeString(workspace.dir.resolve("blocker"), "a regular file")

        val result = workspace.write(SampleProject.EMPTY.withFile("blocker/child.txt", "text"))

        assertTrue(result.isFailure)
        assertIs<IOException>(result.exceptionOrNull())
    }

    @JUnitTest
    fun `write stops at the first file it cannot write and keeps the files written before it`() {
        val workspace = workspace()
        Files.writeString(workspace.dir.resolve("blocker1"), "a regular file")
        Files.writeString(workspace.dir.resolve("blocker2"), "a regular file")
        val sample = SampleProject.EMPTY
            .withFile("a.txt", "a")
            .withFile("blocker1/x.txt", "x")
            .withFile("blocker2/y.txt", "y")
            .withFile("z.txt", "z")

        val failure = workspace.write(sample).exceptionOrNull()

        assertIs<FileSystemException>(failure)
        assertEquals(workspace.dir.resolve("blocker1").toString(), failure.file)
        assertEquals("a", Files.readString(workspace.dir.resolve("a.txt")))
        assertFalse(Files.exists(workspace.dir.resolve("z.txt")))
    }

    @JUnitTest
    fun `write fails with an InvalidPathException on a name the file system refuses and keeps the files written before it`() {
        val workspace = workspace()

        val failure = workspace.write(SampleProject.EMPTY.withFile("ok.txt", "ok").withFile("bad\u0000name.txt", "bad"))
            .exceptionOrNull()

        assertIs<InvalidPathException>(failure)
        assertEquals("ok", Files.readString(workspace.dir.resolve("ok.txt")))
    }

    @JUnitTest
    fun `resolve returns a path under the directory for a file that does not exist`() {
        val workspace = workspace()

        val resolved = workspace.resolve("build/reports/none.txt")

        assertEquals(workspace.dir.resolve("build").resolve("reports").resolve("none.txt"), resolved)
        assertTrue(resolved.startsWith(workspace.dir))
        assertFalse(Files.exists(resolved))
        assertEquals(emptyList(), Files.list(workspace.dir).use { entries -> entries.toList() })
    }
    //endregion

    //region close
    @JUnitTest
    fun `close deletes the directory with its contents and a second close does not throw`() {
        val workspace = workspace()
        workspace.write(SampleProject.EMPTY.withFile("src/main/kotlin/A.kt", "class A\n")).getOrThrow()

        workspace.close()

        assertFalse(Files.exists(workspace.dir))
        workspace.close()
        assertFalse(Files.exists(workspace.dir))
    }

    @JUnitTest
    fun `close leaves the projects directory and the other workspaces`() {
        val closed = workspace()
        val kept = workspace()
        kept.write(SampleProject.EMPTY.withFile("a.txt", "kept")).getOrThrow()

        closed.close()

        assertFalse(Files.exists(closed.dir))
        assertTrue(Files.isDirectory(projects))
        assertEquals("kept", Files.readString(kept.dir.resolve("a.txt")))
    }

    @JUnitTest
    fun `close deletes a workspace that holds a read-only file in a sub-directory and logs nothing`() {
        val workspace = workspace()
        workspace.write(SampleProject.EMPTY.withFile("sub/read-only.txt", "read-only").withFile("free.txt", "free")).getOrThrow()
        assertTrue(workspace.dir.resolve("sub/read-only.txt").toFile().setReadOnly())

        val (_, events) = recordingHarnessLogs { workspace.close() }

        assertFalse(Files.exists(workspace.dir))
        assertEquals(emptyList(), events.levelsAndMessages())
    }

    @JUnitTest
    fun `close logs a warning and deletes the rest when a file cannot be deleted`() {
        val workspace = workspace()
        workspace.write(
            SampleProject.EMPTY.withFile("kept/held.txt", "held").withFile("kept/free.txt", "free").withFile("free.txt", "free"),
        ).getOrThrow()

        val (_, events) = recordingHarnessLogs {
            workspace.close { path ->
                if (path.fileName.toString() == "held.txt") throw AccessDeniedException(path.toString()) else Files.delete(path)
            }
        }

        assertTrue(Files.exists(workspace.dir.resolve("kept/held.txt")))
        assertFalse(Files.exists(workspace.dir.resolve("kept/free.txt")))
        assertFalse(Files.exists(workspace.dir.resolve("free.txt")))
        assertEquals(
            listOf(Level.WARN to "could not fully delete the TestKit project ${workspace.dir}: some files could not be deleted"),
            events.levelsAndMessages(),
        )
    }
    //endregion

    //region the log of create and write
    @JUnitTest
    fun `create and write log what they did and their failures with the exception`() {
        val (workspace, created) = recordingHarnessLogs { workspace() }
        val (_, wrote) = recordingHarnessLogs { workspace.write(SampleProject.EMPTY.withFile("a.txt").withFile("b/c.txt")) }
        Files.writeString(workspace.dir.resolve("blocker"), "a regular file")
        val (_, writeFailed) = recordingHarnessLogs { workspace.write(SampleProject.EMPTY.withFile("blocker/d.txt")) }
        val (_, createFailed) = recordingHarnessLogs {
            ProjectWorkspace.create("sample", workspace.dir.resolve("blocker").resolve("projects").toString(), random)
        }

        assertEquals(listOf(Level.INFO to "created TestKit project ${workspace.dir}"), created.levelsAndMessages())
        assertEquals(listOf(Level.INFO to "wrote 2 files into ${workspace.dir}"), wrote.levelsAndMessages())
        assertEquals(listOf(Level.WARN to "could not write the sample into ${workspace.dir}"), writeFailed.levelsAndMessages())
        assertNotNull(writeFailed.single().throwableProxy)
        assertEquals(listOf(Level.WARN to "could not create a TestKit project labelled sample"), createFailed.levelsAndMessages())
        assertNotNull(createFailed.single().throwableProxy)
    }
    //endregion

    private companion object {
        const val SEED = 7
    }
}
