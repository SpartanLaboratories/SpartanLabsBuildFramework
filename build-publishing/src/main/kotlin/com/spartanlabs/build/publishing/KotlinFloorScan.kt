package com.spartanlabs.build.publishing

//region 2. Intended Function
import groovy.json.JsonSlurper
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.DataInputStream
import java.io.EOFException
import java.io.File
import java.io.FileNotFoundException
import java.io.IOException
import java.io.InputStream
import java.util.zip.ZipFile
//endregion

/**
 * A version of a standard library that a variant of a module metadata file publishes.
 *
 * @property module the module, as `group:name`.
 * @property version the version as the file has it. It has a [KotlinLine], so it is no range such as `[2.0,3.0)`.
 * @property variant the variant's name.
 */
internal data class PublishedStandardLibrary(val module: String, val version: String, val variant: String)

/**
 * The scans of the Kotlin-floor check. They touch no Gradle type and keep no state. They run synchronously on the
 * thread of the task that calls them, open one entry at a time and close every file they open.
 */
internal object KotlinFloorScan {
    //region constants
    private const val META_INF = "META-INF/"

    /** A module file, straight under `META-INF/`. A compiler reads none that is deeper. */
    //language=RegExp
    private val MODULE_FILE = Regex("META-INF/[^/]+\\.kotlin_module")

    /** The most numbers a compiler takes for a metadata version; a file with more is corrupted. */
    private const val MAX_VERSION_NUMBERS = 1024

    private const val USAGE = "org.gradle.usage"
    private const val API_USAGE = "java-api"

    /** Where a variant names versions: a dependency without one has it among the constraints. */
    private val VERSION_LISTS = listOf("dependencies", "dependencyConstraints")

    /** The parts of a version in the order they count. */
    private val VERSION_PARTS = listOf("strictly", "requires", "prefers")
    //endregion

    //region the scans
    /**
     * Checks what the classes and the module files of a jar or a folder state of the Kotlin compiler that made them.
     * The classes under `META-INF/` are passed over, as a compiler passes over them. A jar's entries are taken in the
     * archive's order and a folder's files by their paths, so a finding names the same entry on every machine.
     *
     * A module file starts with its metadata version: a count from 0 to 1024 and as many numbers, each of four bytes,
     * big-endian. What follows them is not read.
     *
     * @param root a jar, or a folder of classes.
     * @param floor the line nothing may be above.
     * @param origin what each finding says of where the jar comes from; empty for the module's own.
     * @return the judged classes' count with a finding for each metadata version above [floor], and one for each
     *   metadata version of a pre-release compiler's classes, above it or not; or a failure when [root] does not exist,
     *   cannot be read as a zip file, or holds a class or a module file that does not parse.
     */
    fun classes(root: File, floor: KotlinLine, origin: String = ""): Result<FloorScan> = runCatching {
        val stamped = when {
            root.isDirectory -> folderStamps(root)
            root.isFile -> jarStamps(root)
            else -> throw FileNotFoundException("$root does not exist")
        }
        val container = if (root.isDirectory) "folder" else "jar"
        FloorScan(
            classes = stamped.count { it.isClass },
            violations = stamped.filter { it.stamp.preRelease || it.stamp.isAbove(floor) }
                .groupBy { it.stamp }
                .map { (stamp, entries) ->
                    entries.first().location + ": " + describe(stamp, floor) + others(entries.size - 1, container) +
                        origin
                },
        )
    }

    /**
     * Reads which standard library a module metadata file, the JSON document in Gradle's module metadata format that
     * Gradle publishes with a module, asks its consumers to compile against. A version is the entry's `strictly`, else
     * its `requires`, else its `prefers`. An entry without one, and one whose version has no [KotlinLine], such as a
     * range, is passed over.
     *
     * @param file a module metadata file.
     * @return the `kotlin-stdlib*` versions of its `java-api` variants; or a failure when [file] cannot be read, is not
     *   a JSON object or has no `variants` list.
     */
    fun publishedStandardLibraries(file: File): Result<List<PublishedStandardLibrary>> = runCatching {
        val root = JsonSlurper().parse(file) as? Map<*, *>
            ?: throw IllegalArgumentException("$file is not a JSON object")
        val variants = root["variants"] as? List<*>
            ?: throw IllegalArgumentException("No 'variants' list in $file")
        variants.filterIsInstance<Map<*, *>>()
            .filter { (it["attributes"] as? Map<*, *>)?.get(USAGE) == API_USAGE }
            .flatMap(::standardLibraries)
    }
    //endregion

    //region classes and module files
    private class StampedEntry(val location: String, val isClass: Boolean, val stamp: KotlinStamp)

    private fun jarStamps(jar: File): List<StampedEntry> = ZipFile(jar).use { zip ->
        zip.entries().asSequence()
            .filterNot { it.isDirectory }
            .mapNotNull { entry -> stamped(entry.name, "${jar.name}!${entry.name}") { zip.getInputStream(entry) } }
            .toList()
    }

    private fun folderStamps(folder: File): List<StampedEntry> =
        folder.walkTopDown()
            .filter { it.isFile }
            .map { it.relativeTo(folder).invariantSeparatorsPath to it }
            .sortedBy { (path, _) -> path }
            .mapNotNull { (path, file) -> stamped(path, "${folder.name}/$path") { file.inputStream() } }
            .toList()

    // The entry with its stamp; null for one that no compiler judges.
    private fun stamped(name: String, location: String, open: () -> InputStream): StampedEntry? {
        val isClass = name.endsWith(".class") && !name.startsWith(META_INF)
        val read: (InputStream) -> Result<KotlinStamp?> = when {
            isClass -> KotlinClassFile::stamp
            MODULE_FILE.matches(name) -> ::moduleStamp
            else -> return null
        }
        return open().buffered().use(read)
            .getOrElse { throw IOException("$location: ${it.message}", it) }
            ?.let { StampedEntry(location, isClass, it) }
    }

    // The head of a module file: a big-endian count, then that many numbers, the metadata version's.
    private fun moduleStamp(input: InputStream): Result<KotlinStamp?> = runCatching {
        val data = DataInputStream(input)
        val count = data.readInt()
        require(count in 0..MAX_VERSION_NUMBERS) { "a corrupted module file, with a version of $count numbers" }
        KotlinStamp(List(count) { data.readInt() }, preRelease = false)
    }
        // The JDK's exception has no message of its own.
        .recoverCatching { throw if (it is EOFException) EOFException("the module file ends early") else it }

    // A minor number that is missing is 0, and a version that is missing is above nothing.
    private fun KotlinStamp.isAbove(floor: KotlinLine): Boolean =
        version.isNotEmpty() && KotlinLine(version.first(), version.getOrElse(1) { 0 }) > floor

    private fun describe(stamp: KotlinStamp, floor: KotlinLine): String {
        val version = stamp.version.joinToString(".")
        return if (stamp.preRelease) {
            "compiled by a pre-release Kotlin compiler (metadata $version), which every release compiler refuses"
        } else {
            "Kotlin metadata $version, above $floor"
        }
    }

    private fun others(count: Int, container: String): String =
        if (count == 0) "" else " (and $count more ${if (count == 1) "entry" else "entries"} of this $container)"
    //endregion

    //region module metadata
    private fun standardLibraries(variant: Map<*, *>): List<PublishedStandardLibrary> =
        VERSION_LISTS.flatMap { (variant[it] as? List<*>).orEmpty() }
            .filterIsInstance<Map<*, *>>()
            .filter { it["group"] == KOTLIN_GROUP && "${it["module"]}".startsWith(KOTLIN_STDLIB_PREFIX) }
            .mapNotNull { entry ->
                val version = entry["version"] as? Map<*, *>
                VERSION_PARTS.firstNotNullOfOrNull { version?.get(it) as? String }
                    ?.takeIf { KotlinLine.of(it) != null }
                    ?.let { PublishedStandardLibrary("$KOTLIN_GROUP:${entry["module"]}", it, "${variant["name"]}") }
            }
            .distinct()
    //endregion
}
