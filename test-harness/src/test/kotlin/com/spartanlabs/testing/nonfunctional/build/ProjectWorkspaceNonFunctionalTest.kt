package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.LinkOption
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the containment of a workspace's deletion: [ProjectWorkspace.close] on a workspace that holds
 * a link to a directory outside it, a junction on Windows and a symbolic link elsewhere, deletes the workspace and the
 * link and leaves the directory the link points at, with its file. The workspace and the directory are both in the
 * test's temporary directory, so a failing deletion reaches nothing else.
 */
class ProjectWorkspaceNonFunctionalTest {

    @TempDir lateinit var directory: Path

    // A junction on Windows, which any user can make there; a symbolic link elsewhere.
    private fun link(link: Path, target: Path) {
        if (System.getProperty("os.name").startsWith("Windows")) {
            val process = ProcessBuilder("cmd.exe", "/c", "mklink", "/J", link.toString(), target.toString())
                .redirectErrorStream(true)
                .start()
            val output = process.inputStream.bufferedReader().readText()
            assertEquals(0, process.waitFor(), output)
        } else {
            Files.createSymbolicLink(link, target)
        }
    }

    @JUnitTest
    fun `closing a workspace that holds a link to a directory outside it leaves that directory and its file`() {
        val outside = Files.createDirectories(directory.resolve("outside"))
        val kept = Files.writeString(outside.resolve("kept.txt"), "kept")
        val workspace = ProjectWorkspace.create("link", directory.resolve("projects").toString()).getOrThrow()
        link(workspace.resolve("link"), outside)
        assertEquals("kept", Files.readString(workspace.resolve("link/kept.txt")))

        workspace.close()

        assertFalse(Files.exists(workspace.dir, LinkOption.NOFOLLOW_LINKS), workspace.dir.toString())
        assertEquals("kept", Files.readString(kept))
    }
}
