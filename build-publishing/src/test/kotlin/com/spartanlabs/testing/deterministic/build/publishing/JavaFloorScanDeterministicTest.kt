package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.FloorScan
import com.spartanlabs.build.publishing.JavaFloorScan
import com.spartanlabs.build.publishing.requireJavaFloor
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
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
 * Deterministic tests - the Java-floor scan on class headers and metadata texts the test writes: the class-file major
 * of a floor, classes at the floor and above it in a folder and in a jar, the classes under `META-INF/versions/` held
 * to the floor unless their folder names a release above it, the library variants of a metadata file at, above and
 * below the floor, and the floor's own check.
 */
class JavaFloorScanDeterministicTest {

    //region fixtures
    @TempDir lateinit var directory: File

    // A class-file header: the magic bytes CAFEBABE, minor version 0 and the major version, both big-endian.
    private fun header(major: Int): ByteArray =
        byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0) +
            byteArrayOf((major shr 8).toByte(), major.toByte())

    private fun jar(name: String, vararg entries: Pair<String, ByteArray>): File =
        File(directory, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entries.forEach { (entry, bytes) ->
                    zip.putNextEntry(ZipEntry(entry))
                    zip.write(bytes)
                    zip.closeEntry()
                }
            }
        }

    private fun metadata(text: String): File =
        File(directory, "maven/module.json").apply {
            parentFile.mkdirs()
            writeText(text)
        }

    private fun variants(vararg variants: String): File =
        metadata(
            //language=JSON
            """{"formatVersion": "1.1", "variants": [${variants.joinToString(", ")}]}""",
        )

    private fun variant(name: String, usage: String, category: String, jvmVersion: Int?): String =
        //language=JSON
        """{"name": "$name", "attributes": {"org.gradle.usage": "$usage", "org.gradle.category": "$category"""" +
            jvmVersion?.let { """, "org.gradle.jvm.version": $it""" }.orEmpty() + "}}"
    //endregion

    //region class files
    @JUnitTest
    fun `the class-file major of a floor is the floor plus 44`() {
        assertEquals(55, JavaFloorScan.classFileMajor(11))
        assertEquals(61, JavaFloorScan.classFileMajor(17))
        assertEquals(65, JavaFloorScan.classFileMajor(21))
    }

    @JUnitTest
    fun `in a jar a class above the floor is a violation, and a versioned folder above the floor is left out`() {
        val scan = JavaFloorScan.classFiles(
            jar(
                "lib.jar",
                "a/Old.class" to header(55),
                "a/New.class" to header(66),
                "META-INF/versions/22/a/Old.class" to header(66),
            ),
            maxMajor = 61,
        ).getOrThrow()

        assertEquals(
            FloorScan(2, listOf("lib.jar!a/New.class: class-file major 66 (Java 22), above 61 (Java 17)")),
            scan,
        )
    }

    @JUnitTest
    fun `in a folder a class at the floor passes, and a versioned folder above the floor is left out`() {
        val classes = File(directory, "classes")
        File(classes, "a").mkdirs()
        File(classes, "a/A.class").writeBytes(header(61))
        listOf(11, 22).forEach { release ->
            File(classes, "META-INF/versions/$release/a").mkdirs()
            File(classes, "META-INF/versions/$release/a/A.class").writeBytes(header(66))
        }

        assertEquals(
            FloorScan(
                2,
                listOf(
                    "classes/META-INF/versions/11/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)",
                ),
            ),
            JavaFloorScan.classFiles(classes, maxMajor = 61).getOrThrow(),
        )
    }

    @JUnitTest
    fun `in a jar a versioned class is held to the floor unless its folder is above it`() {
        val jar = jar(
            "lib.jar",
            "a/A.class" to header(55),
            "META-INF/versions/11/a/A.class" to header(66),
            "META-INF/versions/17/a/A.class" to header(66),
            "META-INF/versions/18/a/A.class" to header(66),
            // The largest Int: a release above the floor, whose class-file major would overflow to a negative number.
            "META-INF/versions/2147483647/a/A.class" to header(66),
        )

        assertEquals(
            FloorScan(
                3,
                listOf(11, 17).map {
                    "lib.jar!META-INF/versions/$it/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)"
                },
            ),
            JavaFloorScan.classFiles(jar, maxMajor = 61).getOrThrow(),
        )
        assertEquals(
            FloorScan(
                2,
                listOf("lib.jar!META-INF/versions/11/a/A.class: class-file major 66 (Java 22), above 55 (Java 11)"),
            ),
            JavaFloorScan.classFiles(jar, maxMajor = 55).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a class in a folder that names no release is held to the floor`() {
        // In order: straight under versions/, no number, a leading zero, a sign, and a number too large for an Int.
        val entries = listOf("A.class", "abc/a/A.class", "022/a/A.class", "+22/a/A.class", "99999999999/a/A.class")
            .map { "META-INF/versions/$it" }
        val jar = jar("lib.jar", *entries.map { it to header(66) }.toTypedArray())

        assertEquals(
            FloorScan(5, entries.map { "lib.jar!$it: class-file major 66 (Java 22), above 61 (Java 17)" }),
            JavaFloorScan.classFiles(jar, maxMajor = 61).getOrThrow(),
        )
    }

    @JUnitTest
    fun `in a folder a class above the floor is a violation`() {
        val classes = File(directory, "classes")
        File(classes, "a").mkdirs()
        File(classes, "a/A.class").writeBytes(header(66))

        assertEquals(
            listOf("classes/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)"),
            JavaFloorScan.classFiles(classes, maxMajor = 61).getOrThrow().violations,
        )
    }
    //endregion

    //region module metadata
    @JUnitTest
    fun `library variants at the floor pass and a documentation variant is left out`() {
        val file = variants(
            variant("apiElements", "java-api", "library", 17),
            variant("runtimeElements", "java-runtime", "library", 17),
            variant("sourcesElements", "java-runtime", "documentation", null),
        )

        assertEquals(FloorScan(2, emptyList()), JavaFloorScan.moduleMetadata(file, 17).getOrThrow())
    }

    @JUnitTest
    fun `a library variant above or below the floor is a violation`() {
        val file = variants(
            variant("apiElements", "java-api", "library", 21),
            variant("runtimeElements", "java-runtime", "library", 11),
        )

        assertEquals(
            listOf(
                "maven/module.json: variant 'apiElements' declares org.gradle.jvm.version 21, not 17",
                "maven/module.json: variant 'runtimeElements' declares org.gradle.jvm.version 11, not 17",
            ),
            JavaFloorScan.moduleMetadata(file, 17).getOrThrow().violations,
        )
    }

    @JUnitTest
    fun `a metadata file with no variants has no library variant`() {
        val file = metadata(
            //language=JSON
            """{"formatVersion": "1.1", "variants": []}""",
        )

        assertEquals(FloorScan.EMPTY, JavaFloorScan.moduleMetadata(file, 17).getOrThrow())
    }

    @JUnitTest
    fun `a metadata file that is not a JSON object is a failure`() {
        val file = metadata(
            //language=JSON
            "[]",
        )

        assertTrue(JavaFloorScan.moduleMetadata(file, 17).isFailure)
    }
    //endregion

    //region the floor setting
    @JUnitTest
    fun `a floor with no value and a floor below 11 fail with the settings' messages`() {
        assertEquals(
            "spartanBuild.javaFloor has no value. It takes the oldest Java release the library runs on, such as 17.",
            assertIs<InvalidUserDataException>(requireJavaFloor(null).exceptionOrNull()).message,
        )
        listOf(8, 9, 10).forEach { floor ->
            assertEquals(
                "spartanBuild.javaFloor is not a Java release of 11 or newer: '$floor'. It takes the oldest release " +
                    "the library runs on, such as 17.",
                assertIs<InvalidUserDataException>(requireJavaFloor(floor).exceptionOrNull()).message,
            )
        }
    }

    @JUnitTest
    fun `a floor of 11 or newer passes`() {
        listOf(11, 17, 21).forEach { assertEquals(Result.success(it), requireJavaFloor(it)) }
    }
    //endregion
}
