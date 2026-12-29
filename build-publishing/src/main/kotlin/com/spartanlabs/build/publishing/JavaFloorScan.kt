package com.spartanlabs.build.publishing

//region 2. Intended Function
import groovy.json.JsonSlurper
import org.gradle.api.InvalidUserDataException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.util.zip.ZipFile
//endregion

/** The organization's Java floor (R-134): a module may have a higher one, and none has a lower one. */
private const val OLDEST_JAVA_FLOOR = 11

/** The folder of a multi-release jar's versioned entries, each in a folder there named after its Java release. */
private const val MULTI_RELEASE_PREFIX = "META-INF/versions/"

/** A Java release as the JAR specification writes one in a folder's name: no sign and no leading zero. */
//language=RegExp
private val RELEASE_FOLDER = Regex("[1-9][0-9]*")

/**
 * What one scan of the Java-floor or the Kotlin-floor check looked at and what it found. Immutable: [plus] returns a
 * new scan.
 *
 * @property classes how many things the scan examined: the class files of [JavaFloorScan.classFiles], the library
 *   variants of [JavaFloorScan.moduleMetadata], the Kotlin classes of [KotlinFloorScan.classes].
 * @property violations one line for each thing that breaks the floor, Java's or Kotlin's; empty when everything holds
 *   to it.
 */
internal data class FloorScan(val classes: Int, val violations: List<String>) {
    /**
     * This scan and another together.
     *
     * @param other the other scan.
     * @return a new scan with both counts added, and this scan's violations followed by [other]'s.
     */
    operator fun plus(other: FloorScan): FloorScan = FloorScan(classes + other.classes, violations + other.violations)

    companion object {
        /** A scan that examined nothing and found nothing. */
        val EMPTY: FloorScan = FloorScan(0, emptyList())
    }
}

/**
 * The scans of the Java-floor check: they read a jar, a folder of class files or a module metadata file, and report
 * what breaks the Java floor. They touch no Gradle type. They run synchronously on the thread of the task that calls
 * them and keep no state between calls.
 *
 * Each scan returns a [Result]: a success holds the [FloorScan], with or without violations, and a failure the
 * exception of a file that could not be read or is not of the kind the scan reads.
 */
internal object JavaFloorScan {
    //region constants
    // A class file's header, big-endian: the magic number, a u4 at bytes 0-3 read as two u2 halves at offsets 0 and 2;
    // the minor version, a u2 at offset 4; the major version, a u2 at offset 6.
    // The four bytes every class file starts with, read as one big-endian Int.
    private const val CLASS_MAGIC = 0xCAFEBABE.toInt()
    private const val HEADER_BYTES = 8
    private const val MAGIC_HIGH = 0
    private const val MAGIC_LOW = 2
    private const val MAJOR = 6
    private const val BITS_IN_U2 = 16
    private const val BITS_IN_BYTE = 8
    private const val BYTE_MASK = 0xFF

    /** A class file's major version is the Java release it was compiled for plus this. */
    private const val MAJOR_OFFSET = 44

    private const val USAGE = "org.gradle.usage"
    private const val CATEGORY = "org.gradle.category"
    private const val JVM_VERSION = "org.gradle.jvm.version"
    private val LIBRARY_USAGES = setOf("java-api", "java-runtime")
    //endregion

    //region the scans
    /**
     * The class-file major version of a Java release.
     *
     * @param javaFloor the Java release, such as 17.
     * @return its class-file major version, such as 61.
     */
    fun classFileMajor(javaFloor: Int): Int = javaFloor + MAJOR_OFFSET

    /**
     * Checks the class-file version of the classes of a jar or a folder. The classes of a `META-INF/versions/N/` folder
     * are left out where `N` is a release above the floor, the Java release of [maxMajor]: only a runtime of release
     * `N` or newer loads them. Every other class is checked, whether or not the jar is marked `Multi-Release`: one in
     * the folder of a release at or below the floor, and one under `META-INF/versions/` in no release's folder. Only
     * the first eight bytes of a class are read. A jar's violations come in the order of its entries; a folder's in the
     * order the file system lists its files, which no platform guarantees.
     *
     * @param root a jar, or a folder of class files.
     * @param maxMajor the highest class-file major version allowed, such as 61 for Java 17.
     * @param origin what each violation says of where [root] comes from; empty for the module's own.
     * @return the scan, with a violation for each class above [maxMajor] or without a class file's header; or a failure
     *   when [root] does not exist, is a file that cannot be read as a zip file, or holds a class that cannot be read.
     */
    fun classFiles(root: File, maxMajor: Int, origin: String = ""): Result<FloorScan> = runCatching {
        val scan = when {
            root.isDirectory -> scanFolder(root, maxMajor)
            root.isFile -> scanJar(root, maxMajor)
            else -> throw FileNotFoundException("$root does not exist")
        }
        scan.copy(violations = scan.violations.map { it + origin })
    }

    /**
     * Checks the `org.gradle.jvm.version` of the library variants of a module metadata file, the JSON document in
     * Gradle's module metadata format that Gradle publishes with a library. A library variant is one whose
     * `org.gradle.usage` is `java-api` or `java-runtime` and whose category is not `documentation`. A variant whose
     * attribute is missing, is not a number or is not [javaFloor] is a violation. The violations come in the order of
     * the file's `variants` list.
     *
     * @param file the module metadata file.
     * @param javaFloor the Java release each library variant must declare.
     * @return the scan, which counts the library variants; or a failure when [file] cannot be read, is not a JSON
     *   object or has no `variants` list.
     */
    fun moduleMetadata(file: File, javaFloor: Int): Result<FloorScan> = runCatching {
        val root = JsonSlurper().parse(file) as? Map<*, *>
            ?: throw IllegalArgumentException("$file is not a JSON object")
        val variants = (root["variants"] as? List<*>)?.filterIsInstance<Map<*, *>>()
            ?: throw IllegalArgumentException("No 'variants' list in $file")
        val library = variants.filter(::isLibraryVariant)
        FloorScan(
            classes = library.size,
            violations = library.mapNotNull { variant ->
                val declared = ((variant["attributes"] as? Map<*, *>)?.get(JVM_VERSION) as? Number)?.toInt()
                if (declared == javaFloor) {
                    null
                } else {
                    "${label(file)}: variant '${variant["name"]}' declares $JVM_VERSION ${declared ?: "nothing"}, " +
                        "not $javaFloor"
                }
            },
        )
    }
    //endregion

    //region reading class files and variants
    // Gradle writes build/publications/<publication>/module.json, so the folder names the publication.
    private fun label(file: File): String = file.parentFile?.let { "${it.name}/${file.name}" } ?: file.name

    private fun isLibraryVariant(variant: Map<*, *>): Boolean {
        val attributes = (variant["attributes"] as? Map<*, *>).orEmpty()
        return attributes[USAGE] in LIBRARY_USAGES && attributes[CATEGORY] != "documentation"
    }

    // The releases are compared, not the class-file majors: the major of a folder such as 2147483647 would overflow.
    private fun isCheckedClass(entryName: String, maxMajor: Int): Boolean {
        val release = versionedRelease(entryName)
        return entryName.endsWith(".class") && (release == null || release <= maxMajor - MAJOR_OFFSET)
    }

    private fun scanJar(jar: File, maxMajor: Int): FloorScan =
        ZipFile(jar).use { zip ->
            zip.entries().asSequence()
                .filter { !it.isDirectory && isCheckedClass(it.name, maxMajor) }
                .map { entry ->
                    zip.getInputStream(entry).use { it.readNBytes(HEADER_BYTES) } to "${jar.name}!${entry.name}"
                }
                .toList()
                .let { scanned(it, maxMajor) }
        }

    private fun scanFolder(folder: File, maxMajor: Int): FloorScan =
        folder.walkTopDown()
            .filter { it.isFile && isCheckedClass(it.relativeTo(folder).invariantSeparatorsPath, maxMajor) }
            .map { file ->
                val location = "${folder.name}/${file.relativeTo(folder).invariantSeparatorsPath}"
                file.inputStream().use { it.readNBytes(HEADER_BYTES) } to location
            }
            .toList()
            .let { scanned(it, maxMajor) }

    private fun scanned(classes: List<Pair<ByteArray, String>>, maxMajor: Int): FloorScan =
        FloorScan(classes.size, classes.mapNotNull { (header, location) -> violation(location, header, maxMajor) })

    // A class file starts with the magic number (u4), the minor version (u2) and the major version (u2).
    private fun violation(location: String, header: ByteArray, maxMajor: Int): String? {
        val whole = header.size == HEADER_BYTES
        val magic = if (whole) u2(header, MAGIC_HIGH) shl BITS_IN_U2 or u2(header, MAGIC_LOW) else null
        val major = if (whole) u2(header, MAJOR) else null
        return when {
            magic != CLASS_MAGIC || major == null -> "$location: not a class file"
            major > maxMajor ->
                "$location: class-file major $major (Java ${major - MAJOR_OFFSET}), above $maxMajor " +
                    "(Java ${maxMajor - MAJOR_OFFSET})"
            else -> null
        }
    }

    // An unsigned big-endian 16-bit value, a u2 of the class-file format.
    private fun u2(bytes: ByteArray, offset: Int): Int =
        (bytes[offset].toInt() and BYTE_MASK shl BITS_IN_BYTE) or (bytes[offset + 1].toInt() and BYTE_MASK)
    //endregion
}

/**
 * The Java release of the folder under `META-INF/versions/` that holds an entry.
 *
 * @param entryName the entry's path in its jar or folder, with `/` between its parts.
 * @return the release; `null` for an entry outside `META-INF/versions/`, straight under it, or in a folder there whose
 *   name is no release or is a number too large for an `Int`.
 */
private fun versionedRelease(entryName: String): Int? =
    entryName.takeIf { it.startsWith(MULTI_RELEASE_PREFIX) }
        ?.removePrefix(MULTI_RELEASE_PREFIX)
        ?.substringBefore('/', missingDelimiterValue = "")
        ?.takeIf { RELEASE_FOLDER.matches(it) }
        // A number too large for an Int counts as no release, so the classes of its folder stay held to the floor.
        ?.toIntOrNull()

/**
 * The value of `spartanBuild.javaFloor`, checked.
 *
 * @param value the setting's value; `null` when it has none.
 * @return the floor; or a failure holding an [InvalidUserDataException] when it has no value or is below 11, the
 *   organization's floor.
 */
internal fun requireJavaFloor(value: Int?): Result<Int> = when {
    value == null ->
        Result.failure(missingSetting("javaFloor", "the oldest Java release the library runs on, such as 17"))
    value < OLDEST_JAVA_FLOOR -> Result.failure(
        InvalidUserDataException(
            "spartanBuild.javaFloor is not a Java release of $OLDEST_JAVA_FLOOR or newer: '$value'. It takes the " +
                "oldest release the library runs on, such as 17.",
        ),
    )
    else -> Result.success(value)
}
