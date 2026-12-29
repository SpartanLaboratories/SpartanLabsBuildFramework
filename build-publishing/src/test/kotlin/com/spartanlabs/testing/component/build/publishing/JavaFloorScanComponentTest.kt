package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.FloorScan
import com.spartanlabs.build.publishing.JavaFloorScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.util.jar.JarEntry
import java.util.jar.JarOutputStream
import java.util.jar.Manifest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the Java-floor scan on files on disk: a jar written as the JDK writes one, with its manifest, where
 * a violation says the jar comes from, a multi-release jar, a jar cut short, a file that does not exist, a tree of
 * folders, and metadata files that are missing or not JSON.
 */
class JavaFloorScanComponentTest {

    @TempDir lateinit var directory: File

    // A class-file header: the magic bytes CAFEBABE, minor version 0 and the major version, both big-endian.
    private fun header(major: Int): ByteArray =
        byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0) +
            byteArrayOf((major shr 8).toByte(), major.toByte())

    private fun realJar(name: String, vararg classes: Pair<String, Int>, multiRelease: Boolean = false): File =
        File(directory, name).also { file ->
            val manifest = Manifest().apply {
                mainAttributes.putValue("Manifest-Version", "1.0")
                if (multiRelease) mainAttributes.putValue("Multi-Release", "true")
            }
            JarOutputStream(file.outputStream(), manifest)
                .use { jar ->
                    classes.forEach { (entry, major) ->
                        jar.putNextEntry(JarEntry(entry))
                        jar.write(header(major))
                        jar.write(ByteArray(32))
                        jar.closeEntry()
                    }
                }
        }

    @JUnitTest
    fun `a real jar's classes are counted and the manifest is left out`() {
        val jar = realJar("lib.jar", "a/A.class" to 61, "a/b/B.class" to 61, "a/b/C.class" to 65)

        assertEquals(
            FloorScan(3, listOf("lib.jar!a/b/C.class: class-file major 65 (Java 21), above 61 (Java 17)")),
            JavaFloorScan.classFiles(jar, maxMajor = 61).getOrThrow(),
        )
    }

    @JUnitTest
    fun `each violation ends with the origin given, and with nothing more without one`() {
        val jar = realJar("lib.jar", "a/A.class" to 61, "a/B.class" to 65, "a/C.class" to 66)
        val violations = listOf(
            "lib.jar!a/B.class: class-file major 65 (Java 21), above 61 (Java 17)",
            "lib.jar!a/C.class: class-file major 66 (Java 22), above 61 (Java 17)",
        )

        assertEquals(FloorScan(3, violations), JavaFloorScan.classFiles(jar, maxMajor = 61).getOrThrow())
        assertEquals(
            FloorScan(3, violations.map { "$it, on another class path" }),
            JavaFloorScan.classFiles(jar, maxMajor = 61, origin = ", on another class path").getOrThrow(),
        )
    }

    @JUnitTest
    fun `in a multi-release jar a class in a folder below the floor is held to the floor`() {
        val jar = realJar("lib.jar", "a/A.class" to 55, "META-INF/versions/11/a/A.class" to 66, multiRelease = true)

        assertEquals(
            FloorScan(
                2,
                listOf("lib.jar!META-INF/versions/11/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)"),
            ),
            JavaFloorScan.classFiles(jar, maxMajor = 61).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a jar cut short is a failed result`() {
        val whole = realJar("whole.jar", "a/A.class" to 61).readBytes()
        val cut = File(directory, "cut.jar").apply { writeBytes(whole.copyOf(whole.size / 2)) }

        assertTrue(JavaFloorScan.classFiles(cut, maxMajor = 61).isFailure)
    }

    @JUnitTest
    fun `a file that does not exist is a failed result`() {
        val scan = JavaFloorScan.classFiles(File(directory, "missing.jar"), maxMajor = 61)

        assertIs<FileNotFoundException>(scan.exceptionOrNull())
    }

    @JUnitTest
    fun `a tree of folders is walked to its leaves`() {
        val classes = File(directory, "classes")
        listOf("a/A.class" to 55, "a/b/B.class" to 61, "a/b/c/C.class" to 66).forEach { (path, major) ->
            File(classes, path).apply { parentFile.mkdirs() }.writeBytes(header(major))
        }
        File(classes, "a/b/notes.txt").writeText("not a class")

        assertEquals(
            FloorScan(3, listOf("classes/a/b/c/C.class: class-file major 66 (Java 22), above 61 (Java 17)")),
            JavaFloorScan.classFiles(classes, maxMajor = 61).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a metadata file that does not exist or is not JSON is a failed result`() {
        val notJson = File(directory, "module.json").apply { writeText("not json") }

        assertTrue(JavaFloorScan.moduleMetadata(File(directory, "missing.json"), 17).isFailure)
        assertTrue(JavaFloorScan.moduleMetadata(notJson, 17).isFailure)
    }
}
