package com.spartanlabs.build.publishing

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.DataInputStream
import java.io.EOFException
import java.io.InputStream
//endregion

/**
 * What a class or a module file states of the compiler that made it.
 *
 * @property version the metadata version's numbers; empty when it states none.
 * @property preRelease whether a pre-release compiler made the class.
 */
internal data class KotlinStamp(val version: List<Int>, val preRelease: Boolean)

/**
 * Reads the `@kotlin.Metadata` annotation of a class file.
 *
 * A class file is read as chapter 4 of the Java Virtual Machine Specification lays it out, all numbers big-endian: the
 * magic number and the version, the constant pool, the class's flags and names, its interfaces, its fields and methods,
 * and its attributes. `RuntimeVisibleAnnotations` among those holds the annotation. The class file's own version is
 * not judged, so a class of a newer Java release is read too.
 *
 * It keeps no state: each call reads one stream, on the calling thread.
 */
internal object KotlinClassFile {
    //region the class-file format
    /** The four bytes every class file starts with. */
    private const val MAGIC = 0xCAFEBABE.toInt()

    /** The minor and the major version of the class file, a u2 each. */
    private const val VERSION_BYTES = 4L

    /** The class's access flags, its name and its superclass, a u2 each. */
    private const val CLASS_HEADER_BYTES = 6L

    /** A member's access flags, its name and its descriptor, a u2 each. */
    private const val MEMBER_HEADER_BYTES = 6L

    private const val U2_BYTES = 2L

    /** Fields and methods, two tables of one form. */
    private const val MEMBER_TABLES = 2

    private const val ANNOTATIONS = "RuntimeVisibleAnnotations"
    //endregion

    //region the annotation
    private const val METADATA = "Lkotlin/Metadata;"
    private const val KIND = "k"
    private const val VERSION = "mv"
    private const val EXTRA_INT = "xi"

    /** The kind of a class; also what an annotation without a kind is of. */
    private const val KIND_CLASS = 1
    private const val KIND_FILE_FACADE = 2
    private const val KIND_MULTI_FILE_PART = 5

    /** The kinds whose metadata a compiler judges. It passes over synthetic classes and multi-file facades. */
    private val JUDGED_KINDS = setOf(KIND_CLASS, KIND_FILE_FACADE, KIND_MULTI_FILE_PART)

    /** The bit of `xi` that a pre-release compiler sets. */
    private const val PRE_RELEASE = 2
    //endregion

    //region reading a class file
    /**
     * The stamp of one class.
     *
     * @param input the class file; the caller closes it.
     * @return the stamp; `null` for a class without the annotation or of a kind a compiler does not judge; or a failure
     *   for bytes that are no class file, a constant of an unknown tag, an annotation's value of an unknown type, an
     *   integer value that points at no integer constant, or a file that ends early.
     */
    fun stamp(input: InputStream): Result<KotlinStamp?> =
        runCatching { DataInputStream(input).readStamp() }
            // The JDK's exception has no message of its own.
            .recoverCatching { throw if (it is EOFException) EOFException("the class file ends early") else it }

    private fun DataInputStream.readStamp(): KotlinStamp? {
        require(readInt() == MAGIC) { "not a class file" }
        skipNBytes(VERSION_BYTES)
        val pool = ConstantPool.read(this)
        skipNBytes(CLASS_HEADER_BYTES)
        skipNBytes(U2_BYTES * readUnsignedShort())
        repeat(MEMBER_TABLES) { skipMembers() }
        var stamp: KotlinStamp? = null
        repeat(readUnsignedShort()) {
            val attribute = pool.text(readUnsignedShort())
            val length = readU4()
            if (attribute == ANNOTATIONS) stamp = readAnnotations(pool) else skipNBytes(length)
        }
        return stamp
    }

    private fun DataInputStream.skipMembers() {
        repeat(readUnsignedShort()) {
            skipNBytes(MEMBER_HEADER_BYTES)
            repeat(readUnsignedShort()) {
                skipNBytes(U2_BYTES)
                skipNBytes(readU4())
            }
        }
    }

    private fun DataInputStream.readAnnotations(pool: ConstantPool): KotlinStamp? {
        var stamp: KotlinStamp? = null
        repeat(readUnsignedShort()) {
            val type = pool.text(readUnsignedShort())
            val elements = AnnotationValues(this, pool).elements()
            if (type == METADATA) stamp = stampOf(elements)
        }
        return stamp
    }

    // An element that is absent has the default the annotation declares for it.
    private fun stampOf(elements: Map<String?, List<Int>>): KotlinStamp? {
        val kind = elements[KIND]?.single() ?: KIND_CLASS
        val extra = elements[EXTRA_INT]?.single() ?: 0
        return KotlinStamp(elements[VERSION].orEmpty(), extra and PRE_RELEASE != 0).takeIf { kind in JUDGED_KINDS }
    }

    // An attribute's length is a u4, an unsigned number, which Kotlin's Int does not hold above its half.
    private fun DataInputStream.readU4(): Long = readInt().toUInt().toLong()
    //endregion
}

//region the constant pool
/**
 * The constants of a class file that an annotation's elements point at.
 *
 * @property texts the UTF-8 constants by their index.
 * @property integers the integer constants by their index.
 */
private class ConstantPool(private val texts: Map<Int, String>, private val integers: Map<Int, Int>) {
    fun text(index: Int): String? = texts[index]

    fun integer(index: Int): Int = requireNotNull(integers[index]) { "no integer constant at index $index" }

    companion object {
        private const val UTF8 = 1
        private const val INTEGER = 3
        private const val FLOAT = 4
        private const val LONG = 5
        private const val DOUBLE = 6
        private const val CLASS = 7
        private const val STRING = 8
        private const val FIELD = 9
        private const val METHOD = 10
        private const val INTERFACE_METHOD = 11
        private const val NAME_AND_TYPE = 12
        private const val METHOD_HANDLE = 15
        private const val METHOD_TYPE = 16
        private const val DYNAMIC = 17
        private const val INVOKE_DYNAMIC = 18
        private const val MODULE = 19
        private const val PACKAGE = 20

        /** The bytes after the tag of each constant that is passed over. */
        private const val ONE_INDEX = 2L
        private const val KIND_AND_INDEX = 3L
        private const val FOUR_BYTES = 4L
        private const val EIGHT_BYTES = 8L

        fun read(input: DataInputStream): ConstantPool {
            val texts = mutableMapOf<Int, String>()
            val integers = mutableMapOf<Int, Int>()
            // The indices start at 1, and the count is one more than the last of them.
            val count = input.readUnsignedShort()
            var index = 1
            while (index < count) {
                val tag = input.readUnsignedByte()
                when (tag) {
                    UTF8 -> texts[index] = input.readUTF()
                    INTEGER -> integers[index] = input.readInt()
                    else -> input.skipNBytes(length(tag, index))
                }
                // A long and a double take two indices, the second of which is never used.
                index += if (tag == LONG || tag == DOUBLE) 2 else 1
            }
            return ConstantPool(texts, integers)
        }

        private fun length(tag: Int, index: Int): Long = when (tag) {
            CLASS, STRING, METHOD_TYPE, MODULE, PACKAGE -> ONE_INDEX
            METHOD_HANDLE -> KIND_AND_INDEX
            FLOAT, FIELD, METHOD, INTERFACE_METHOD, NAME_AND_TYPE, DYNAMIC, INVOKE_DYNAMIC -> FOUR_BYTES
            LONG, DOUBLE -> EIGHT_BYTES
            else -> throw IllegalArgumentException("constant $index has the unknown tag $tag")
        }
    }
}
//endregion

//region the annotation's values
// The element values of one annotation after another, read from where the stream stands.
private class AnnotationValues(private val input: DataInputStream, private val pool: ConstantPool) {
    // The integers of each element by its name; an element that holds none has an empty list.
    fun elements(): Map<String?, List<Int>> = buildMap {
        repeat(input.readUnsignedShort()) {
            val name = pool.text(input.readUnsignedShort())
            put(name, value())
        }
    }

    // A value starts with a letter for its type: those of Java's descriptors for the constants, `s` for a string, `e`
    // for an enum constant, `c` for a class, `@` for an annotation and `[` for an array.
    private fun value(): List<Int> = when (val type = input.readUnsignedByte().toChar()) {
        'I' -> listOf(pool.integer(input.readUnsignedShort()))
        'B', 'C', 'D', 'F', 'J', 'S', 'Z', 's', 'c' -> skip(ONE_INDEX)
        'e' -> skip(TWO_INDICES)
        '@' -> {
            input.skipNBytes(ONE_INDEX)
            elements()
            emptyList()
        }
        '[' -> List(input.readUnsignedShort()) { value() }.flatten()
        else -> throw IllegalArgumentException("an annotation's value has the unknown type '$type'")
    }

    private fun skip(bytes: Long): List<Int> {
        input.skipNBytes(bytes)
        return emptyList()
    }

    private companion object {
        const val ONE_INDEX = 2L
        const val TWO_INDICES = 4L
    }
}
//endregion
