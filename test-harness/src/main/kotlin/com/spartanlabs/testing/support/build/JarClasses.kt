package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
import java.util.zip.ZipFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * Reads the entries of a jar a nested build produced, and the class-file major version of its classes: an independent
 * oracle for a bytecode level, which shares no code with any production scan it checks. Stateless; every function
 * reads on the calling thread.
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
}
