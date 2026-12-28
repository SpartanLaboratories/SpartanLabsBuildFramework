package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.FloorScan
import com.spartanlabs.build.publishing.KotlinFloorScan
import com.spartanlabs.build.publishing.KotlinLine
import com.spartanlabs.build.publishing.PublishedStandardLibrary
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.publishing.KotlinFiles
import com.spartanlabs.testing.support.publishing.KotlinFiles.bytes
import com.spartanlabs.testing.support.publishing.KotlinFiles.classFile
import com.spartanlabs.testing.support.publishing.KotlinFiles.moduleFile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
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
 * Component tests - the Kotlin-floor scans on files on disk. Of a jar and a folder: the classes that count, one finding
 * for each version, with a pre-release compiler's apart, and the count of its entries, the entries that are passed
 * over, a published jar read beside another reader, and what cannot be read. Of a module metadata file: the version of
 * each entry of its API variants, and the files that are none.
 */
class KotlinFloorScanComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private val floor = KotlinLine(2, 3)

    private fun jar(name: String, vararg entries: Pair<String, ByteArray>): File =
        KotlinFiles.jar(File(directory, name), *entries)

    private fun scan(root: File, origin: String = ""): FloorScan =
        KotlinFloorScan.classes(root, floor, origin).getOrThrow()

    private fun failure(root: File): Throwable? = KotlinFloorScan.classes(root, floor).exceptionOrNull()

    private fun metadata(text: String): File = File(directory, "module.json").apply { writeText(text) }
    //endregion

    //region jars and folders
    @JUnitTest
    fun `a jar at its floor counts its Kotlin classes and has no finding`() {
        val jar = jar(
            "lib.jar",
            "META-INF/lib.kotlin_module" to moduleFile(2, 3, 0),
            "a/A.class" to classFile(),
            "a/B.class" to classFile(listOf(2, 3, 21)),
            "a/Old.class" to classFile(listOf(1, 9, 0)),
            "a/Unstated.class" to classFile(version = null),
            "a/Lambda.class" to classFile(listOf(2, 5, 0), kind = 3),
            "a/Java.class" to classFile(listOf(2, 5, 0), annotation = "Lsample/Other;"),
            "a/notes.txt" to "not a class".toByteArray(),
        )

        assertEquals(FloorScan(4, emptyList()), scan(jar))
    }

    @JUnitTest
    fun `each version above the floor is one finding, which names its first entry and counts the rest`() {
        val jar = jar(
            "lib.jar",
            "a/Z.class" to classFile(listOf(2, 5, 0)),
            "a/A.class" to classFile(listOf(2, 5, 0)),
            "a/B.class" to classFile(listOf(2, 4, 0)),
            "a/C.class" to classFile(listOf(2, 5, 0)),
            "a/D.class" to classFile(listOf(3)),
            "a/E.class" to classFile(listOf(2, 4, 0)),
        )

        assertEquals(
            FloorScan(
                6,
                listOf(
                    "lib.jar!a/Z.class: Kotlin metadata 2.5.0, above 2.3 (and 2 more entries of this jar), of x:y:1",
                    "lib.jar!a/B.class: Kotlin metadata 2.4.0, above 2.3 (and 1 more entry of this jar), of x:y:1",
                    "lib.jar!a/D.class: Kotlin metadata 3, above 2.3, of x:y:1",
                ),
            ),
            scan(jar, origin = ", of x:y:1"),
        )
    }

    @JUnitTest
    fun `a class of a pre-release compiler is a finding of its own kind, whatever its version`() {
        val jar = jar(
            "lib.jar",
            "a/A.class" to classFile(extra = 2),
            "a/B.class" to classFile(),
            "a/C.class" to classFile(listOf(2, 5, 0), extra = 2),
            "a/D.class" to classFile(listOf(2, 5, 0)),
        )

        assertEquals(
            listOf(
                "lib.jar!a/A.class: compiled by a pre-release Kotlin compiler (metadata 2.3.0), which every release " +
                    "compiler refuses",
                "lib.jar!a/C.class: compiled by a pre-release Kotlin compiler (metadata 2.5.0), which every release " +
                    "compiler refuses",
                "lib.jar!a/D.class: Kotlin metadata 2.5.0, above 2.3",
            ),
            scan(jar).violations,
        )
    }

    @JUnitTest
    fun `a module file above the floor is a finding, and counts no class`() {
        val jar = jar("lib.jar", "META-INF/lib.kotlin_module" to moduleFile(2, 4), "a/A.class" to classFile())

        assertEquals(
            FloorScan(1, listOf("lib.jar!META-INF/lib.kotlin_module: Kotlin metadata 2.4, above 2.3")),
            scan(jar),
        )
    }

    @JUnitTest
    fun `what no compiler reads is passed over, a class under META-INF and a module file deeper there`() {
        val jar = jar(
            "lib.jar",
            "META-INF/versions/17/a/A.class" to classFile(listOf(2, 5, 0)),
            "META-INF/deep/lib.kotlin_module" to moduleFile(2, 5, 0),
            "a/lib.kotlin_module" to moduleFile(2, 5, 0),
        )

        assertEquals(FloorScan(0, emptyList()), scan(jar))
    }

    @JUnitTest
    fun `a folder is read by the paths of its files, in their order`() {
        val classes = File(directory, "classes")
        listOf("b/B.class", "a/b/C.class", "a/A.class").forEach { path ->
            File(classes, path).apply { parentFile.mkdirs() }.writeBytes(classFile(listOf(2, 5, 0)))
        }
        File(classes, "META-INF").mkdirs()
        File(classes, "META-INF/lib.kotlin_module").writeBytes(moduleFile(2, 4, 0))

        assertEquals(
            FloorScan(
                3,
                listOf(
                    "classes/META-INF/lib.kotlin_module: Kotlin metadata 2.4.0, above 2.3",
                    "classes/a/A.class: Kotlin metadata 2.5.0, above 2.3 (and 2 more entries of this folder)",
                ),
            ),
            scan(classes),
        )
    }

    @JUnitTest
    fun `a published jar has the versions another reader finds in it`() {
        // The standard library the tests run with, a jar the compiler and not this test has made.
        val jar = File(KotlinVersion::class.java.protectionDomain.codeSource.location.toURI())
        val expected = JarClasses.kotlinMetadataVersions(jar.toPath()).getOrThrow()

        // Every version is above 0.0, so each is a finding.
        val scan = KotlinFloorScan.classes(jar, KotlinLine(0, 0)).getOrThrow()

        // The other reader also has the classes whose kind no compiler judges, so the scan counts fewer. The lower
        // bound is well below their number, and only shows that the scan read more than a few of the jar's entries.
        assertTrue(scan.classes in 500..expected.size, "${scan.classes} of ${expected.size}")
        assertEquals(
            expected.values.map { it.joinToString(".") }.toSet(),
            scan.violations.map { it.substringAfter("Kotlin metadata ").substringBefore(',') }.toSet(),
        )
    }
    //endregion

    //region jars that cannot be read
    @JUnitTest
    fun `a module file with a count that is none, or without its numbers, fails and names the entry`() {
        val messages = listOf(
            bytes { writeInt(-1) } to "a corrupted module file, with a version of -1 numbers",
            // One more than the numbers a compiler takes for a version.
            bytes { writeInt(1025) } to "a corrupted module file, with a version of 1025 numbers",
            bytes { writeInt(3) } to "the module file ends early",
            bytes { writeShort(0) } to "the module file ends early",
        )

        messages.forEach { (bytes, message) ->
            assertEquals(
                "lib.jar!META-INF/lib.kotlin_module: $message",
                failure(jar("lib.jar", "META-INF/lib.kotlin_module" to bytes))?.message,
            )
        }
    }

    @JUnitTest
    fun `a class that does not parse fails and names the entry`() {
        val jar = jar("lib.jar", "a/A.class" to classFile(), "a/B.class" to "not a class".toByteArray())

        assertEquals("lib.jar!a/B.class: not a class file", failure(jar)?.message)
    }

    @JUnitTest
    fun `a file that is no zip file and one that does not exist fail`() {
        assertTrue(KotlinFloorScan.classes(metadata("not a jar"), floor).isFailure)
        assertIs<FileNotFoundException>(failure(File(directory, "missing.jar")))
    }
    //endregion

    //region module metadata
    @JUnitTest
    fun `the API variants' versions are read from dependencies and constraints, and ranges are passed over`() {
        val file = metadata(
            //language=JSON
            """
            {"formatVersion": "1.1", "variants": [
              {"name": "apiElements", "attributes": {"org.gradle.usage": "java-api"},
               "dependencies": [
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib", "version": {"requires": "2.4.0"}},
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib-jdk8",
                  "version": {"strictly": "2.4.1", "requires": "2.4.0", "prefers": "2.3.0"}},
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib-jdk7", "version": {"prefers": "2.4.2"}},
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib-js", "version": {"requires": "[2.0,3.0)"}},
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib-common"},
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-reflect", "version": {"requires": "2.5.0"}},
                 {"group": "com.example", "module": "kotlin-stdlib", "version": {"requires": "2.5.0"}}],
               "dependencyConstraints": [
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib-common", "version": {"requires": "2.4.3"}},
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib", "version": {"requires": "2.4.0"}}]},
              {"name": "fixturesApiElements", "attributes": {"org.gradle.usage": "java-api"},
               "dependencies": [
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib", "version": {"requires": "2.5.0"}}]},
              {"name": "runtimeElements", "attributes": {"org.gradle.usage": "java-runtime"},
               "dependencies": [
                 {"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib", "version": {"requires": "2.5.0"}}]},
              {"name": "bare"}]}
            """.trimIndent(),
        )

        val stdlib = "org.jetbrains.kotlin:kotlin-stdlib"
        assertEquals(
            listOf(
                PublishedStandardLibrary(stdlib, "2.4.0", "apiElements"),
                PublishedStandardLibrary("$stdlib-jdk8", "2.4.1", "apiElements"),
                PublishedStandardLibrary("$stdlib-jdk7", "2.4.2", "apiElements"),
                PublishedStandardLibrary("$stdlib-common", "2.4.3", "apiElements"),
                PublishedStandardLibrary(stdlib, "2.5.0", "fixturesApiElements"),
            ),
            KotlinFloorScan.publishedStandardLibraries(file).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a metadata file that is missing, no JSON, no object or without variants is a failed result`() {
        val missing = KotlinFloorScan.publishedStandardLibraries(File(directory, "missing.json"))
        assertTrue(missing.isFailure)

        listOf(
            "not json",
            //language=JSON
            "[]",
            //language=JSON
            """{"formatVersion": "1.1"}"""
        ).forEach {
            assertTrue(KotlinFloorScan.publishedStandardLibraries(metadata(it)).isFailure, it)
        }
    }
    //endregion
}
