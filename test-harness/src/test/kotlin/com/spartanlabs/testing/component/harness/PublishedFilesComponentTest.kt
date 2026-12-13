package com.spartanlabs.testing.component.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.fileNames
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the file listing of the published-files helpers over a temporary directory: the regular files
 * directly in a directory, sorted by name, and none for a path that is not a directory.
 */
class PublishedFilesComponentTest {

    @TempDir lateinit var directory: Path

    @JUnitTest
    fun `fileNames lists the regular files directly in a directory, sorted`() {
        Files.writeString(directory.resolve("b.jar"), "")
        Files.writeString(directory.resolve("a.pom"), "")
        Files.writeString(Files.createDirectories(directory.resolve("sub")).resolve("c.txt"), "")

        assertEquals(listOf("a.pom", "b.jar"), directory.fileNames())
    }

    @JUnitTest
    fun `a path that is not a directory has no file names`() {
        val file = Files.writeString(directory.resolve("a.txt"), "")

        assertEquals(emptyList(), directory.resolve("absent").fileNames())
        assertEquals(emptyList(), file.fileNames())
    }
}
