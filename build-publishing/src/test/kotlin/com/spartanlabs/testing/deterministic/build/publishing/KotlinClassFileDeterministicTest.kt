package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.KotlinClassFile
import com.spartanlabs.build.publishing.KotlinStamp
import com.spartanlabs.testing.support.publishing.KotlinFiles
import com.spartanlabs.testing.support.publishing.KotlinFiles.bytes
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.DataOutputStream
import java.io.EOFException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertNull
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the reader of a class file's Kotlin annotation, on class files made in memory: each kind of
 * class, a class without the annotation, the flags of a pre-release compiler, each form of the version, the constants
 * before the annotation's own, the bytes that are no class file, and an annotation whose value is malformed.
 */
class KotlinClassFileDeterministicTest {

    private fun stamp(file: ByteArray): Result<KotlinStamp?> = file.inputStream().use(KotlinClassFile::stamp)

    private fun failure(file: ByteArray): Throwable? = stamp(file).exceptionOrNull()

    //region what a class states
    @ParameterizedTest
    @ValueSource(ints = [1, 2, 5])
    fun `a class, a file and a part of a multi-file class have a stamp`(kind: Int) {
        assertEquals(KotlinStamp(listOf(2, 3, 0), false), stamp(KotlinFiles.classFile(kind = kind)).getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(ints = [3, 4, 0, 6])
    fun `a synthetic class, a multi-file facade and a kind no compiler knows have none`(kind: Int) {
        assertNull(stamp(KotlinFiles.classFile(kind = kind)).getOrThrow())
    }

    @JUnitTest
    fun `an annotation without a kind is a class's`() {
        assertEquals(KotlinStamp(listOf(2, 3, 0), false), stamp(KotlinFiles.classFile(kind = null)).getOrThrow())
    }

    @JUnitTest
    fun `a class without the annotation has no stamp, a relocated copy of it among them`() {
        val relocated = KotlinFiles.classFile(annotation = "Lshadow/kotlin/Metadata;")

        assertNull(stamp(relocated).getOrThrow())
    }

    @JUnitTest
    fun `the second bit of xi alone marks a pre-release compiler`() {
        // 48 has the two bits above the first four and not the second; 50 has the second beside them.
        val byExtra = listOf(null, 0, 1, 2, 48, 50).associateWith { extra ->
            stamp(KotlinFiles.classFile(extra = extra)).getOrThrow()?.preRelease
        }

        assertEquals(mapOf(null to false, 0 to false, 1 to false, 2 to true, 48 to false, 50 to true), byExtra)
    }

    @JUnitTest
    fun `the version is read as it stands, of one number, of many, empty or absent`() {
        // 300 does not fit in a byte, and 70 000 not in two.
        listOf(listOf(2), listOf(2, 5, 0, 7), listOf(300, 70_000, -1), emptyList()).forEach { version ->
            assertEquals(version, stamp(KotlinFiles.classFile(version = version)).getOrThrow()?.version)
        }
        assertEquals(emptyList(), stamp(KotlinFiles.classFile(version = null)).getOrThrow()?.version)
    }
    //endregion

    //region the constant pool
    @JUnitTest
    fun `a long and a double take two indices, and every other known constant is passed over by its length`() {
        // By their tags: a class, a string, a method type, a module and a package have one index; a float, a field, a
        // method, an interface's method, a name with its type and the two dynamic constants have four bytes; a long (5)
        // and a double (6) have eight, and a method handle (15) three.
        val oneIndex = listOf(7, 8, 16, 19, 20)
        val fourBytes = listOf(4, 9, 10, 11, 12, 17, 18)
        val lengths = oneIndex.associateWith { 2 } + fourBytes.associateWith { 4 } + mapOf(5 to 8, 6 to 8, 15 to 3)
        val constants = lengths.map { (tag, length) ->
            bytes {
                writeByte(tag)
                write(ByteArray(length))
            }
        }

        assertEquals(
            KotlinStamp(listOf(2, 3, 0), false),
            stamp(KotlinFiles.classFile(constants = constants)).getOrThrow(),
        )
    }
    //endregion

    //region bytes that are no class file
    @JUnitTest
    fun `bytes without the magic number are no class file`() {
        assertEquals("not a class file", failure(KotlinFiles.classFile().apply { this[0] = 0 })?.message)
    }

    @JUnitTest
    fun `a constant of an unknown tag is a failure`() {
        // A float, of tag 4 and four bytes, and then the tag 2, which the class-file format gives to no constant.
        val file = KotlinFiles.classFile(constants = listOf(byteArrayOf(4, 0, 0, 0, 0), byteArrayOf(2)))

        assertEquals("constant 2 has the unknown tag 2", failure(file)?.message)
    }

    @JUnitTest
    fun `a class file cut short at any byte is a failure`() {
        val file = KotlinFiles.classFile()

        file.indices.forEach { length ->
            val failure = assertIs<EOFException>(failure(file.copyOf(length)), "$length of ${file.size} bytes")
            assertEquals("the class file ends early", failure.message)
        }
    }

    // Read as a signed number, the length would be below 0, and what follows the attribute's head would be read.
    @JUnitTest
    fun `an attribute's length above the largest Int is read as unsigned, so the file ends early`() {
        assertIs<EOFException>(failure(oneAttribute("Huge") { writeInt(-16) }))
    }

    @JUnitTest
    fun `an annotation's value of an unknown type is a failure`() {
        val file = oneValue { writeByte('?'.code) }

        assertEquals("an annotation's value has the unknown type '?'", failure(file)?.message)
    }

    // The one constant of the file, at index 1, is a text.
    @JUnitTest
    fun `an integer value that points at no integer constant is a failure`() {
        val file = oneValue {
            writeByte('I'.code)
            writeShort(1)
        }

        assertEquals("no integer constant at index 1", failure(file)?.message)
    }

    // A class file with one constant and one attribute, whose name the constant is; [content] is what follows the name.
    private fun oneAttribute(name: String, content: DataOutputStream.() -> Unit): ByteArray = bytes {
        // The number every class file starts with, and the file's version.
        writeInt(0xCAFEBABE.toInt())
        repeat(2) { writeShort(0) }
        // The count of the constants, one more than there are, and the tag of a UTF-8 constant.
        writeShort(2)
        writeByte(1)
        writeUTF(name)
        // Flags, class, superclass; no interface, field or method; one attribute.
        repeat(6) { writeShort(0) }
        writeShort(1)
        writeShort(1)
        content()
    }

    // A class file whose one annotation has one element, with [value].
    private fun oneValue(value: DataOutputStream.() -> Unit): ByteArray = oneAttribute("RuntimeVisibleAnnotations") {
        val annotations = bytes {
            writeShort(1)
            // The annotation's type, its count of elements and the element's name.
            writeShort(0)
            writeShort(1)
            writeShort(0)
            value()
        }
        writeInt(annotations.size)
        write(annotations)
    }
    //endregion
}
