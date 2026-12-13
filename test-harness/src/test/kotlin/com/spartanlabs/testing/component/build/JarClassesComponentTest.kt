package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.time.LocalDateTime
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [JarClasses] over jars built in the test, each entry dated 2000-01-01: the major version of each
 * class entry comes from bytes 6 and 7 of its header, a class under `META-INF/versions/` included, every class entry
 * and every non-directory entry in entry order, and a short class entry, a file that is not a zip and a missing file
 * are failures, and what reading logs.
 */
class JarClassesComponentTest {

    @TempDir lateinit var directory: Path

    // The first eight bytes of a class file: the magic number, the minor version and the major version.
    private fun classHeader(major: Int): ByteArray =
        byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, (major shr 8).toByte(), major.toByte()) +
            byteArrayOf(0, 1, 2, 3)

    private fun jar(name: String, vararg entries: Pair<String, ByteArray?>): Path =
        directory.resolve(name).also { file ->
            ZipOutputStream(Files.newOutputStream(file)).use { zip ->
                entries.forEach { (entryName, bytes) ->
                    zip.putNextEntry(ZipEntry(entryName).apply { timeLocal = ENTRY_TIME })
                    bytes?.let { zip.write(it) }
                    zip.closeEntry()
                }
            }
        }

    private fun sampleJar(): Path =
        jar(
            "sample.jar",
            "META-INF/" to null,
            "META-INF/MANIFEST.MF" to "Manifest-Version: 1.0\n".toByteArray(),
            "sample/" to null,
            "sample/Modern.class" to classHeader(65),
            "sample/Floor.class" to classHeader(61),
            "META-INF/versions/21/sample/Modern.class" to classHeader(65),
            "sample/notes.txt" to "a resource".toByteArray(),
        )

    @JUnitTest
    fun `majors maps each class entry to its major version and skips the rest`() {
        assertEquals(
            mapOf(
                "sample/Modern.class" to 65,
                "sample/Floor.class" to 61,
                "META-INF/versions/21/sample/Modern.class" to 65,
            ),
            JarClasses.majors(sampleJar()).getOrThrow(),
        )
        assertEquals(
            listOf("sample/Modern.class", "sample/Floor.class", "META-INF/versions/21/sample/Modern.class"),
            JarClasses.majors(sampleJar()).getOrThrow().keys.toList(),
        )
    }

    @JUnitTest
    fun `majors reads both bytes of the major version`() {
        val jar = jar("wide.jar", "sample/Wide.class" to classHeader(0x0141))

        assertEquals(mapOf("sample/Wide.class" to 321), JarClasses.majors(jar).getOrThrow())
    }

    @JUnitTest
    fun `entries lists every non-directory entry in order`() {
        assertEquals(
            listOf(
                "META-INF/MANIFEST.MF",
                "sample/Modern.class",
                "sample/Floor.class",
                "META-INF/versions/21/sample/Modern.class",
                "sample/notes.txt",
            ),
            JarClasses.entries(sampleJar()).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a class entry shorter than eight bytes is a failure`() {
        val jar = jar("short.jar", "sample/Short.class" to byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte()))

        val failure = assertIs<IllegalStateException>(JarClasses.majors(jar).exceptionOrNull())
        assertEquals("sample/Short.class is shorter than a class-file header", failure.message)
    }

    @JUnitTest
    fun `a file that is not a zip is a failure`() {
        val file = directory.resolve("text.jar").also { Files.writeString(it, "not a zip file") }

        assertTrue(JarClasses.majors(file).isFailure)
        assertTrue(JarClasses.entries(file).isFailure)
    }

    @JUnitTest
    fun `a missing file is a failure`() {
        assertTrue(JarClasses.majors(directory.resolve("missing.jar")).isFailure)
        assertTrue(JarClasses.entries(directory.resolve("missing.jar")).isFailure)
    }

    @JUnitTest
    fun `reading logs the counts and a failure with its exception`() {
        val jar = sampleJar()
        val missing = directory.resolve("missing.jar")

        val (_, events) = recordingHarnessLogs {
            JarClasses.majors(jar)
            JarClasses.entries(jar)
            JarClasses.majors(missing)
            JarClasses.entries(missing)
        }

        assertEquals(
            listOf(
                Level.DEBUG to "read 3 class entries from $jar",
                Level.DEBUG to "read 5 entries from $jar",
                Level.WARN to "could not read the class entries of $missing",
                Level.WARN to "could not read the entries of $missing",
            ),
            events.levelsAndMessages(),
        )
        assertTrue(events.drop(2).all { it.throwableProxy != null })
    }

    private companion object {
        val ENTRY_TIME: LocalDateTime = LocalDateTime.of(2000, 1, 1, 0, 0)
    }
}
