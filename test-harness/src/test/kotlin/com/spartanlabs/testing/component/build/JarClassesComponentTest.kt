package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.ByteArrayOutputStream
import java.io.DataOutputStream
import java.nio.file.Files
import java.nio.file.Path
import java.time.LocalDateTime
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
import javax.tools.ToolProvider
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
 * are failures, and what reading logs; and the Kotlin metadata version of classes compiled in the test against an
 * annotation of their own named `kotlin.Metadata`, a class and an interface, read past constants of two slots and past
 * elements of every other kind (string arrays, a string, an enum, a class and a nested annotation), and absent for a
 * class without the annotation or with it and no `mv`; of class files built byte by byte, where an unknown
 * constant-pool tag or element kind, or a malformed UTF-8 constant, is a failure naming the entry; with an entry that
 * is not a class file, one that ends too soon, a file that is not a zip and a missing file as failures; and what
 * reading logs.
 */
class JarClassesComponentTest {

    @TempDir lateinit var directory: Path

    //region the jars built in the test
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

    //endregion

    //region the major versions and the entries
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
    //endregion

    //region the Kotlin metadata version
    // Compiles, with the JDK's own compiler, an annotation `kotlin.Metadata` with the element `mv` and elements of every
    // other kind, a class and an interface annotated with it, a class annotated with it without `mv` and a class that
    // is not, and returns each class file's bytes by its entry name. The static constants of the annotated class put a
    // long and a double, each two slots of the constant pool, before the annotation.
    private fun compiledClasses(): Map<String, ByteArray> {
        val sources = Files.createDirectories(directory.resolve("sources"))
        val classes = Files.createDirectories(directory.resolve("classes"))
        val files = mapOf(
            "kotlin/Metadata.java" to
                //language=JAVA
                "package kotlin;\n" +
                "@java.lang.annotation.Retention(java.lang.annotation.RetentionPolicy.RUNTIME)\n" +
                "public @interface Metadata {\n" +
                "    int[] mv() default {}; int k() default 1; String[] d1() default {}; String[] d2() default {};\n" +
                "    String xs() default \"\"; java.lang.annotation.RetentionPolicy e() default java.lang.annotation.RetentionPolicy.CLASS;\n" +
                "    Class<?> c() default Object.class; java.lang.Deprecated n() default @java.lang.Deprecated;\n" +
                "}\n",
            "sample/Annotated.java" to
                //language=JAVA
                "package sample;\n" +
                "@kotlin.Metadata(k = 1, d1 = {\"a\", \"b\"}, d2 = {\"c\"}, xs = \"x\",\n" +
                "    e = java.lang.annotation.RetentionPolicy.SOURCE, c = String.class, n = @Deprecated(since = \"1\"),\n" +
                "    mv = {2, 4, 0})\n" +
                "public final class Annotated {\n" +
                "    public static final long BIG = 1234567890123L;\n" +
                "    public static final double RATIO = 0.123;\n" +
                "}\n",
            "sample/Contract.java" to
                //language=JAVA
                "package sample;\n@kotlin.Metadata(mv = {2, 3, 0}, k = 1)\npublic interface Contract { int SIZE = 3; void run(); }\n",
            "sample/NoVersion.java" to
                //language=JAVA
                "package sample;\n@kotlin.Metadata(k = 3)\npublic final class NoVersion {}\n",
            "sample/Plain.java" to
                //language=JAVA
                "package sample;\n@Deprecated public final class Plain { double ratio = 0.5; }\n",
        ).map { (path, text) ->
            sources.resolve(path).also { Files.createDirectories(it.parent); Files.writeString(it, text) }
        }
        val arguments = listOf("-d", classes.toString()) + files.map { it.toString() }
        assertEquals(0, ToolProvider.getSystemJavaCompiler().run(null, null, null, *arguments.toTypedArray()))
        return listOf(
            "kotlin/Metadata.class", "sample/Annotated.class", "sample/Contract.class", "sample/NoVersion.class",
            "sample/Plain.class",
        ).associateWith { Files.readAllBytes(classes.resolve(it)) }
    }

    // A class file built byte by byte: a constant pool of three UTF-8 constants and the integer 7 at index 4, or of one
    // constant with [poolTag] when it is given, no field or method, and one RuntimeVisibleAnnotations attribute that
    // holds @kotlin.Metadata with the one element `mv` whose value is [value].
    private fun builtClass(value: ByteArray, poolTag: Int? = null): ByteArray =
        ByteArrayOutputStream().also { bytes ->
            DataOutputStream(bytes).use { out ->
                out.writeInt(0xCAFEBABE.toInt())
                out.writeShort(0)
                out.writeShort(JAVA_17_MAJOR)
                if (poolTag != null) {
                    out.writeShort(2)
                    out.writeByte(poolTag)
                } else {
                    out.writeShort(5)
                    listOf("RuntimeVisibleAnnotations", "Lkotlin/Metadata;", "mv").forEach { out.writeByte(1); out.writeUTF(it) }
                    out.writeByte(3)
                    out.writeInt(7)
                }
                // The access flags, this class and its superclass, then no interface, field or method.
                repeat(6) { out.writeShort(0) }
                out.writeShort(1)
                out.writeShort(1)
                out.writeInt(8 + value.size)
                // One annotation, of the type at index 2, with one element, named at index 3.
                listOf(1, 2, 1, 3).forEach(out::writeShort)
                out.write(value)
            }
        }.toByteArray()

    @JUnitTest
    fun `kotlinMetadataVersions reads mv of an annotated class and interface and leaves out the rest`() {
        val compiled = compiledClasses()
        val jar = jar("metadata.jar", "sample/" to null, *compiled.map { (name, bytes) -> name to bytes }.toTypedArray())

        assertEquals(
            mapOf("sample/Annotated.class" to listOf(2, 4, 0), "sample/Contract.class" to listOf(2, 3, 0)),
            JarClasses.kotlinMetadataVersions(jar).getOrThrow(),
        )
    }

    @JUnitTest
    fun `kotlinMetadataVersions reads a class built byte by byte`() {
        // An array of one int constant, the one at index 4.
        val jar = jar("built.jar", "sample/Built.class" to builtClass(byteArrayOf('['.code.toByte(), 0, 1, 'I'.code.toByte(), 0, 4)))

        assertEquals(mapOf("sample/Built.class" to listOf(7)), JarClasses.kotlinMetadataVersions(jar).getOrThrow())
    }

    @JUnitTest
    fun `an element value of an unknown kind is a failure naming the entry`() {
        val jar = jar("kind.jar", "sample/Kind.class" to builtClass(byteArrayOf('Q'.code.toByte(), 0, 4)))

        val failure = assertIs<IllegalStateException>(JarClasses.kotlinMetadataVersions(jar).exceptionOrNull())
        assertEquals("sample/Kind.class is not a class file: an annotation holds an element value of an unknown kind", failure.message)
    }

    @JUnitTest
    fun `a constant-pool tag it does not know is a failure naming the entry`() {
        val jar = jar("tag.jar", "sample/Tag.class" to builtClass(byteArrayOf(), poolTag = 99))

        val failure = assertIs<IllegalStateException>(JarClasses.kotlinMetadataVersions(jar).exceptionOrNull())
        assertEquals("sample/Tag.class is not a class file: constant-pool tag 99 at index 1 is not known", failure.message)
    }

    @JUnitTest
    fun `an entry that is not a class file is a failure naming the entry`() {
        val jar = jar("text.jar", "sample/Text.class" to "not a class file, only text".toByteArray())

        val failure = assertIs<IllegalStateException>(JarClasses.kotlinMetadataVersions(jar).exceptionOrNull())
        assertTrue("sample/Text.class" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `a class entry that ends too soon is a failure naming the entry`() {
        val jar = jar("short.jar", "sample/Short.class" to classHeader(61))

        val failure = assertIs<IllegalStateException>(JarClasses.kotlinMetadataVersions(jar).exceptionOrNull())
        assertTrue("sample/Short.class" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `a malformed UTF-8 constant is a failure naming the entry`() {
        // A valid header, then a constant pool whose one UTF-8 constant is the single byte 0xFF.
        val bytes = classHeader(JAVA_17_MAJOR).copyOf(8) + byteArrayOf(0, 2, 1, 0, 1, 0xFF.toByte())
        val jar = jar("utf.jar", "sample/Utf.class" to bytes)

        val failure = assertIs<IllegalStateException>(JarClasses.kotlinMetadataVersions(jar).exceptionOrNull())
        assertEquals("sample/Utf.class is not a class file: a UTF-8 constant is malformed", failure.message)
    }

    @JUnitTest
    fun `kotlinMetadataVersions of a missing file is a failure`() {
        assertTrue(JarClasses.kotlinMetadataVersions(directory.resolve("missing.jar")).isFailure)
    }

    @JUnitTest
    fun `kotlinMetadataVersions of a file that is not a zip is a failure`() {
        val file = directory.resolve("text.jar").also { Files.writeString(it, "not a zip file") }

        assertTrue(JarClasses.kotlinMetadataVersions(file).isFailure)
    }

    @JUnitTest
    fun `reading the Kotlin metadata versions logs the count and a failure with its exception`() {
        val jar = jar("built.jar", "sample/Built.class" to builtClass(byteArrayOf('['.code.toByte(), 0, 1, 'I'.code.toByte(), 0, 4)))
        val missing = directory.resolve("missing.jar")

        val (_, events) = recordingHarnessLogs {
            JarClasses.kotlinMetadataVersions(jar)
            JarClasses.kotlinMetadataVersions(missing)
        }

        assertEquals(
            listOf(
                Level.DEBUG to "read the Kotlin metadata version of 1 classes from $jar",
                Level.WARN to "could not read the Kotlin metadata versions of $missing",
            ),
            events.levelsAndMessages(),
        )
        assertTrue(events.last().throwableProxy != null)
    }
    //endregion

    private companion object {
        val ENTRY_TIME: LocalDateTime = LocalDateTime.of(2000, 1, 1, 0, 0)
        const val JAVA_17_MAJOR = 61
    }
}
