package com.spartanlabs.testing.support.publishing

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.ByteArrayOutputStream
import java.io.DataOutputStream
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

/**
 * The files by which a compiler tells a jar's Kotlin, made in memory: class files with a `@kotlin.Metadata` annotation
 * of any version, kind and flags, and module files. No compiler makes a class of each form the Kotlin-floor check
 * reads.
 */
internal object KotlinFiles {
    /** The descriptor of Kotlin's own annotation. */
    const val METADATA: String = "Lkotlin/Metadata;"

    /**
     * A class file with an interface, a field, a method and two annotations: one with an element of every type, and the
     * one a compiler judges, which stands last in the file. Its own version is newer than any Java release.
     *
     * @param version the numbers of the element `mv`; `null` for an annotation without the element.
     * @param kind the element `k`: 1 for a class, 2 for a file, 3 for a synthetic class, 4 for a multi-file class's
     *   facade and 5 for a part of one; `null` for an annotation without it.
     * @param extra the element `xi`, whose second bit, 2, marks a pre-release compiler; `null` for an annotation
     *   without it.
     * @param annotation the descriptor of the last annotation.
     * @param constants what the constant pool holds before anything else: the bytes of each constant, its tag
     *   included.
     * @return the bytes.
     */
    fun classFile(
        version: List<Int>? = listOf(2, 3, 0),
        kind: Int? = 1,
        extra: Int? = null,
        annotation: String = METADATA,
        constants: List<ByteArray> = emptyList(),
    ): ByteArray {
        val pool = Pool(constants)
        val body = bytes {
            // The access flags, the class and its superclass, one interface, one field and one method.
            repeat(3) { writeShort(0) }
            writeShort(1)
            writeShort(0)
            repeat(2) { writeMember(pool) }
            writeShort(1)
            writeAttribute(pool, "RuntimeVisibleAnnotations") {
                writeShort(2)
                writeShort(pool.text("Lsample/Every;"))
                writeEveryValue(pool)
                writeShort(pool.text(annotation))
                writeShort(listOfNotNull(version, kind, extra).size)
                version?.let { numbers -> writeElement(pool, "mv") { writeIntegers(pool, numbers) } }
                kind?.let { number -> writeElement(pool, "k") { writeInteger(pool, number) } }
                extra?.let { number -> writeElement(pool, "xi") { writeInteger(pool, number) } }
            }
        }
        return bytes {
            // The number every class file starts with, and the file's minor and major version, 999 of no Java release.
            writeInt(0xCAFEBABE.toInt())
            writeShort(0)
            writeShort(999)
            writeShort(pool.size)
            write(pool.bytes())
            write(body)
        }
    }

    /**
     * A module file: its version, and bytes that stand for the rest of it.
     *
     * @param version the numbers of its metadata version.
     * @return the bytes.
     */
    fun moduleFile(vararg version: Int): ByteArray = bytes {
        writeInt(version.size)
        version.forEach(::writeInt)
        write(ByteArray(8))
    }

    /**
     * Writes a jar.
     *
     * @param file the jar's file.
     * @param entries the bytes of each entry by its name, in the archive's order.
     * @return [file].
     */
    fun jar(file: File, vararg entries: Pair<String, ByteArray>): File = file.also {
        it.parentFile.mkdirs()
        ZipOutputStream(it.outputStream()).use { zip ->
            entries.forEach { (name, bytes) ->
                zip.putNextEntry(ZipEntry(name))
                zip.write(bytes)
                zip.closeEntry()
            }
        }
    }

    /**
     * Bytes as the class-file format writes numbers, big-endian.
     *
     * @param write writes them.
     * @return the bytes.
     */
    fun bytes(write: DataOutputStream.() -> Unit): ByteArray =
        ByteArrayOutputStream().also { DataOutputStream(it).write() }.toByteArray()

    //region the parts of a class file
    // The constant pool, which grows as the parts that point at it are written. Its indices start at 1, and a long and
    // a double take two of them.
    private class Pool(first: List<ByteArray>) {
        private val constants = first.toMutableList()
        private val indices = mutableMapOf<Any, Int>()

        var size = 1 + first.sumOf { slots(it) }
            private set

        // A UTF-8 constant, which has the tag 1.
        fun text(value: String): Int = index("text $value") {
            writeByte(1)
            writeUTF(value)
        }

        // An integer constant, which has the tag 3.
        fun integer(value: Int): Int = index(value) {
            writeByte(3)
            writeInt(value)
        }

        fun bytes(): ByteArray = bytes { constants.forEach(::write) }

        private fun index(key: Any, constant: DataOutputStream.() -> Unit): Int = indices.getOrPut(key) {
            constants += bytes(constant)
            size++
        }

        // The tags 5 and 6 are a long's and a double's.
        private fun slots(constant: ByteArray): Int = if (constant.first().toInt() in 5..6) 2 else 1
    }

    private fun DataOutputStream.writeMember(pool: Pool) {
        writeShort(1)
        repeat(3) { writeShort(0) }
        writeShort(1)
        writeAttribute(pool, "Signature") { writeShort(0) }
    }

    private fun DataOutputStream.writeAttribute(pool: Pool, name: String, content: DataOutputStream.() -> Unit) {
        val bytes = bytes(content)
        writeShort(pool.text(name))
        writeInt(bytes.size)
        write(bytes)
    }

    private fun DataOutputStream.writeElement(pool: Pool, name: String, value: DataOutputStream.() -> Unit) {
        writeShort(pool.text(name))
        value()
    }

    private fun DataOutputStream.writeInteger(pool: Pool, value: Int) {
        writeByte('I'.code)
        writeShort(pool.integer(value))
    }

    private fun DataOutputStream.writeIntegers(pool: Pool, values: List<Int>) {
        writeByte('['.code)
        writeShort(values.size)
        values.forEach { writeInteger(pool, it) }
    }

    // One element of each type an annotation can hold. Four follow the constants: two with the names of Kotlin's own,
    // an enum constant and a nested annotation. The values of the two are a synthetic class's kind and a version no
    // test expects, so a reader that takes them for Kotlin's own fails.
    private fun DataOutputStream.writeEveryValue(pool: Pool) {
        val constants = "BCDFJSZsc"
        writeShort(constants.length + 4)
        constants.forEach { type ->
            writeElement(pool, "$type") {
                writeByte(type.code)
                writeShort(0)
            }
        }
        writeElement(pool, "k") { writeInteger(pool, 3) }
        writeElement(pool, "mv") { writeIntegers(pool, listOf(9, 9, 9)) }
        writeElement(pool, "e") {
            writeByte('e'.code)
            writeInt(0)
        }
        writeElement(pool, "nested") {
            writeByte('@'.code)
            writeShort(0)
            writeShort(1)
            writeElement(pool, "k") { writeInteger(pool, 3) }
        }
    }
    //endregion
}
