package com.spartanlabs.build.publishing

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.util.zip.ZipFile
//endregion

/**
 * What a check of one of an umbrella's jars found. Immutable.
 *
 * @property missing one line for each thing the jar lacks or holds wrongly; empty when it holds what the modules'
 *   sources ask for.
 * @property expected how many things the modules' sources ask the jar to hold: source files for
 *   [UmbrellaJarScan.sources], modules for [UmbrellaJarScan.javadoc].
 */
internal data class JarScan(val missing: List<String>, val expected: Int)

/**
 * The scans of the umbrella-jar checks: they compare the entries of an umbrella module's jar with the source files of
 * the modules it brings in. They touch no Gradle type. They run synchronously on the thread of the task that calls them
 * and keep no state between calls.
 *
 * What a jar must hold is taken from the modules' own source files, the Kotlin files under each module's
 * `src/main/kotlin`. A module with no such file asks for nothing; where no module has one, there is nothing a jar could
 * hold, and both checks report it. A module with no folder is a finding of both checks, whatever the jar holds.
 */
internal object UmbrellaJarScan {
    private const val KOTLIN_SUFFIX = ".kt"
    private const val PAGE_SUFFIX = ".html"
    private const val SOURCE_FOLDER = "src/main/kotlin"

    // What Dokka writes at the root of every output, whatever the modules hold.
    private val ROOT_PAGES = setOf("index.html", "navigation.html")

    /**
     * The entries of a jar.
     *
     * @param archive the jar.
     * @return the names of its file entries, sorted, without its folders; or a failure when [archive] does not exist or
     *   cannot be read as a zip file.
     */
    fun entries(archive: File): Result<List<String>> = runCatching {
        if (!archive.isFile) throw FileNotFoundException("$archive does not exist")
        ZipFile(archive).use { zip -> zip.entries().asSequence().filterNot { it.isDirectory }.map { it.name }.toList() }
            .sorted()
    }

    /**
     * The findings for the modules that have no folder.
     *
     * @param root the folder the modules' folders are in.
     * @param modules the modules' folder names.
     * @return one finding for each module of [modules] that is no directory under [root], in their order; empty when
     *   each is one.
     */
    fun missingFolders(root: File, modules: List<String>): List<String> =
        modules.filterNot { File(root, it).isDirectory }.map {
            "$it: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder"
        }

    /**
     * The Kotlin source files of each module.
     *
     * @param root the folder the modules' folders are in.
     * @param modules the modules' folder names.
     * @return each module of [modules] with the paths of its Kotlin files, relative to its `src/main/kotlin` and
     *   separated by `/`, sorted; a module with no such file has none.
     */
    fun moduleSources(root: File, modules: List<String>): Map<String, List<String>> =
        modules.associateWith { module ->
            val folder = File(root, "$module/$SOURCE_FOLDER")
            folder.walkTopDown()
                .filter { it.isFile && it.name.endsWith(KOTLIN_SUFFIX) }
                .map { it.relativeTo(folder).invariantSeparatorsPath }
                .sorted()
                .toList()
        }

    /**
     * Checks that a sources jar holds the modules' Kotlin sources and no others. Only the entries ending in `.kt` are
     * read. A finding is reported when no module has a source file, so there is nothing to fold; when a module's source
     * file is not in the jar under its relative path; and when a `.kt` entry of the jar is no module's source file.
     *
     * @param entries the jar's entries, as [entries] returns them.
     * @param moduleSources each module's source files, as [moduleSources] returns them.
     * @return the scan, which expects each module's source files.
     */
    fun sources(entries: List<String>, moduleSources: Map<String, List<String>>): JarScan {
        val inJar = entries.filter { it.endsWith(KOTLIN_SUFFIX) }.toSet()
        val owned = moduleSources.values.flatten().toSet()
        val missing = buildList {
            if (owned.isEmpty()) add("nothing to fold: no module has a Kotlin source file")
            moduleSources.forEach { (module, paths) ->
                paths.filterNot { it in inJar }.forEach { add("$module: $it is not in the sources jar") }
            }
            inJar.filterNot { it in owned }.sorted()
                .forEach { add("$it is in the sources jar and belongs to no module") }
        }
        return JarScan(missing, moduleSources.values.sumOf { it.size })
    }

    /**
     * Checks that a javadoc jar holds the API reference of each module that has sources. Only the entries ending in
     * `.html` are read. A finding is reported when no module has a source file, so there is nothing to document; when
     * a module with sources has no `<module>/index.html` in the jar, or that page and no other under `<module>/`; and,
     * where some module has a source file, when the jar holds no page beside the two Dokka writes at its root. Where no
     * module has one, the finding that there is nothing to document is the only one.
     *
     * @param entries the jar's entries, as [entries] returns them.
     * @param moduleSources each module's source files, as [moduleSources] returns them.
     * @return the scan, which expects each module that has sources.
     */
    fun javadoc(entries: List<String>, moduleSources: Map<String, List<String>>): JarScan {
        val pages = entries.filter { it.endsWith(PAGE_SUFFIX) }.toSet()
        val withSources = moduleSources.filterValues { it.isNotEmpty() }.keys
        val missing = buildList {
            if (withSources.isEmpty()) add("nothing to document: no module has a Kotlin source file")
            withSources.forEach { module -> moduleFinding(module, pages)?.let(::add) }
            if (withSources.isNotEmpty() && pages.all { it in ROOT_PAGES }) {
                add("the javadoc jar holds no page beside index.html and navigation.html")
            }
        }
        return JarScan(missing, withSources.size)
    }

    private fun moduleFinding(module: String, pages: Set<String>): String? {
        val index = "$module/index.html"
        return when {
            index !in pages -> "$module: $index is not in the javadoc jar"
            pages.none { it.startsWith("$module/") && it != index } ->
                "$module: no page beside $index is in the javadoc jar"
            else -> null
        }
    }
}
