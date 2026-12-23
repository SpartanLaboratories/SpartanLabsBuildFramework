package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.DataInputStream
import java.io.EOFException
import java.io.UTFDataFormatException
import java.nio.file.Path
import java.util.zip.ZipFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * Reads a jar a nested build produced: its non-directory entries, the class-file major version of each class entry and
 * the Kotlin metadata version each class carries. Stateless; every function reads on the calling thread, and logs a
 * debug line when it succeeds and a warning with the exception when it fails.
 */
public object JarClasses {

    /**
     * The class-file major version of every class entry of [jar], read from bytes 6 and 7 of the entry's header.
     * Entries under `META-INF/versions/` are included, so a multi-release jar shows its newer-release classes too.
     *
     * @param jar the jar file.
     * @return the entry name mapped to its major version (65 is Java 21, 61 is Java 17), as a read-only map in entry
     *   order; or a failure when the file is missing, is not a zip file, or holds a class entry shorter than eight
     *   bytes.
     */
    public fun majors(jar: Path): Result<Map<String, Int>> =
        runCatching {
            ZipFile(jar.toFile()).use { zip ->
                zip.entries().asSequence()
                    .filter { entry -> !entry.isDirectory && entry.name.endsWith(".class") }
                    .associate { entry ->
                        // A class file's header is its first eight bytes: the magic number, the minor version and, in
                        // bytes 6 and 7, the major version as an unsigned 16-bit big-endian number. An entry too short
                        // to hold them is refused, and `and 0xFF` reads each byte as unsigned, where toInt alone would
                        // extend the sign of one above 0x7F.
                        val header = zip.getInputStream(entry).use { it.readNBytes(8) }
                        check(header.size == 8) { "${entry.name} is shorter than a class-file header" }
                        entry.name to ((header[6].toInt() and 0xFF) shl 8 or (header[7].toInt() and 0xFF))
                    }
            }
        }
            .onSuccess { log.debug { "read ${it.size} class entries from $jar" } }
            .onFailure { log.warn(it) { "could not read the class entries of $jar" } }

    /**
     * The names of the non-directory entries of [jar], in order: classes, resources and `META-INF/` files alike, so a
     * jar can be checked for entries it must not carry.
     *
     * @param jar the jar file.
     * @return the entry names, as a read-only list; or a failure when the file is missing or is not a zip file.
     */
    public fun entries(jar: Path): Result<List<String>> =
        runCatching {
            ZipFile(jar.toFile()).use { zip -> zip.entries().asSequence().filterNot { it.isDirectory }.map { it.name }.toList() }
        }
            .onSuccess { log.debug { "read ${it.size} entries from $jar" } }
            .onFailure { log.warn(it) { "could not read the entries of $jar" } }

    /**
     * The Kotlin metadata version of every class entry of [jar] that carries `@kotlin.Metadata`: the elements of the
     * annotation's `mv`, read from the class file's constant pool and its `RuntimeVisibleAnnotations` attribute. A class
     * without the annotation, or whose annotation gives no `mv`, is absent from the map.
     *
     * @param jar the jar file.
     * @return the entry name mapped to the elements of its `mv`, for example `[2, 4, 0]`, as a read-only map in entry
     *   order; or a failure holding an [IllegalStateException] that names the entry when a class entry is not a class
     *   file (a wrong magic number, a constant-pool tag it does not know, an annotation element value of a kind it does
     *   not know, a malformed UTF-8 constant, an entry that ends too soon), or the [java.io.IOException] when the file
     *   is missing or is not a zip file.
     */
    public fun kotlinMetadataVersions(jar: Path): Result<Map<String, List<Int>>> =
        runCatching {
            ZipFile(jar.toFile()).use { zip ->
                zip.entries().asSequence()
                    .filter { entry -> !entry.isDirectory && entry.name.endsWith(".class") }
                    .mapNotNull { entry ->
                        val versions = DataInputStream(zip.getInputStream(entry).buffered()).use { input ->
                            try {
                                ClassFileMetadata.read(input, entry.name)
                            } catch (end: EOFException) {
                                throw IllegalStateException("${entry.name} ends before its class file does", end)
                            } catch (malformed: UTFDataFormatException) {
                                throw IllegalStateException(
                                    "${entry.name} is not a class file: a UTF-8 constant is malformed",
                                    malformed,
                                )
                            }
                        }
                        versions?.let { entry.name to it }
                    }
                    .toMap()
            }
        }
            .onSuccess { log.debug { "read the Kotlin metadata version of ${it.size} classes from $jar" } }
            .onFailure { log.warn(it) { "could not read the Kotlin metadata versions of $jar" } }
}

//region the class-file reader
// The reader of one class file's `@kotlin.Metadata(mv = ...)`, after the class-file format of the JVM specification,
// chapter 4: the constant pool, the fields and methods skipped, then the class's own attributes.
private object ClassFileMetadata {
    private const val MAGIC = 0xCAFEBABE.toInt()
    private const val METADATA_DESCRIPTOR = "Lkotlin/Metadata;"
    private const val VERSION_ELEMENT = "mv"
    private const val ANNOTATIONS_ATTRIBUTE = "RuntimeVisibleAnnotations"

    // The constant-pool tags, with the bytes that follow each tag: a UTF-8 constant is a length and its bytes, a long
    // or a double takes two entries of the pool.
    private const val UTF8 = 1
    private const val INTEGER = 3
    private const val FLOAT = 4
    private const val LONG = 5
    private const val DOUBLE = 6
    private val TWO_BYTE_TAGS = setOf(7, 8, 16, 19, 20)
    private val FOUR_BYTE_TAGS = setOf(9, 10, 11, 12, 17, 18)
    private const val METHOD_HANDLE = 15

    // The elements of mv, or null when the class carries no @kotlin.Metadata with one.
    fun read(input: DataInputStream, name: String): List<Int>? {
        check(input.readInt() == MAGIC) { "$name is not a class file: its magic number is not 0xCAFEBABE" }
        // The minor and major versions, two bytes each.
        input.skipFully(4)
        val pool = constantPool(input, name)
        // The access flags, this class and its superclass, two bytes each; then the interfaces, two bytes each.
        input.skipFully(6)
        input.skipFully(2 * input.readUnsignedShort())
        repeat(2) { skipMembers(input) }
        var versions: List<Int>? = null
        repeat(input.readUnsignedShort()) {
            val attribute = pool.utf8[input.readUnsignedShort()]
            val length = input.readInt()
            if (attribute == ANNOTATIONS_ATTRIBUTE) {
                repeat(input.readUnsignedShort()) {
                    val found = annotation(input, pool, name)
                    if (found != null) versions = found
                }
            } else {
                input.skipFully(length)
            }
        }
        return versions
    }

    // The UTF-8 and integer constants by index; every other constant is skipped.
    private class Pool(val utf8: Map<Int, String>, val integers: Map<Int, Int>)

    private fun constantPool(input: DataInputStream, name: String): Pool {
        val utf8 = mutableMapOf<Int, String>()
        val integers = mutableMapOf<Int, Int>()
        val count = input.readUnsignedShort()
        // The pool's indices start at 1, and its count is one more than the number of slots.
        var index = 1
        while (index < count) {
            when (val tag = input.readUnsignedByte()) {
                UTF8 -> utf8[index] = input.readUTF()
                INTEGER -> integers[index] = input.readInt()
                FLOAT -> input.skipFully(4)
                LONG, DOUBLE -> {
                    input.skipFully(8)
                    index++
                }
                METHOD_HANDLE -> input.skipFully(3)
                in TWO_BYTE_TAGS -> input.skipFully(2)
                in FOUR_BYTE_TAGS -> input.skipFully(4)
                else -> error("$name is not a class file: constant-pool tag $tag at index $index is not known")
            }
            index++
        }
        return Pool(utf8, integers)
    }

    // The fields or the methods: each an access flag, a name, a descriptor and its attributes.
    private fun skipMembers(input: DataInputStream) {
        repeat(input.readUnsignedShort()) {
            input.skipFully(6)
            repeat(input.readUnsignedShort()) {
                input.skipFully(2)
                input.skipFully(input.readInt())
            }
        }
    }

    // One annotation: the elements of its mv when it is @kotlin.Metadata, otherwise null after reading it whole.
    private fun annotation(input: DataInputStream, pool: Pool, name: String): List<Int>? {
        val isMetadata = pool.utf8[input.readUnsignedShort()] == METADATA_DESCRIPTOR
        var versions: List<Int>? = null
        repeat(input.readUnsignedShort()) {
            val element = pool.utf8[input.readUnsignedShort()]
            val value = elementValue(input, pool, name)
            if (isMetadata && element == VERSION_ELEMENT) versions = value
        }
        return versions
    }

    // An element value: the integers of an array of int constants, an empty list for any other value, read whole.
    // After its kind, a constant or a class is the two-byte index of its constant, an enum the two indices of its type
    // and its name, a nested annotation an annotation, and an array a two-byte count and that many values.
    private fun elementValue(input: DataInputStream, pool: Pool, name: String): List<Int> =
        when (input.readUnsignedByte().toChar()) {
            'I' -> listOfNotNull(pool.integers[input.readUnsignedShort()])
            'B', 'C', 'D', 'F', 'J', 'S', 'Z', 's', 'c' -> emptyList<Int>().also { input.skipFully(2) }
            'e' -> emptyList<Int>().also { input.skipFully(4) }
            '@' -> emptyList<Int>().also { annotation(input, pool, name) }
            '[' -> List(input.readUnsignedShort()) { elementValue(input, pool, name) }.flatten()
            else -> error("$name is not a class file: an annotation holds an element value of an unknown kind")
        }

    private fun DataInputStream.skipFully(count: Int) {
        skipNBytes(count.toLong())
    }
}
//endregion
