package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.GradleException
//endregion

// What the Kotlin-floor check says of its records: each function turns them into the lines of its failure. All are
// pure.

/**
 * What a consumer's class path has above the floor of the standard library's modules. The version Gradle selected
 * decides, and not a request.
 *
 * @param graph the records of the class path.
 * @param floor the line nothing may be above.
 * @return a finding for each standard library above [floor]; or a failure holding a
 *   [org.gradle.api.GradleException] when a selected version does not start with two whole numbers.
 */
internal fun standardLibraryFindings(graph: ConsumerGraph, floor: KotlinLine): Result<List<LibraryFinding>> =
    runCatching {
        graph.libraries
            .filter { library ->
                val line = KotlinLine.of(library.version) ?: throw GradleException(
                    "${library.module}:${library.version}: a version that does not start with two whole numbers " +
                        "cannot be compared with the floor.",
                )
                line > floor
            }
            .map { LibraryFinding("${it.module}:${it.version}", describe(it, floor)) }
    }

/**
 * The findings of the published versions above [floor], but for the modules [reported] already.
 *
 * @param label what the findings call the module metadata file: its folder and its name.
 * @param published the versions the file publishes.
 * @param floor the line nothing may be above.
 * @param reported the modules that have a finding already, each as `group:name`.
 * @return a line for each module and variant.
 */
internal fun publishedFindings(
    label: String,
    published: List<PublishedStandardLibrary>,
    floor: KotlinLine,
    reported: Set<String>,
): List<String> =
    published
        .filter { library -> library.module !in reported && isAbove(library.version, floor) }
        .map { "$label: variant '${it.variant}' publishes ${it.module}:${it.version}, above $floor" }

/**
 * What a finding says of a dependency's origin: ", of <component>, through <dependencies>".
 *
 * @param component the component, by Gradle's display name.
 * @return the text; it names no dependency it comes through where the script declares the component itself.
 */
internal fun ConsumerGraph.originOf(component: String): String =
    ", of " + withPath(component, through[component].orEmpty())

private fun describe(library: StandardLibrary, floor: KotlinLine): String {
    val askers = library.requests.filter { isAbove(it.version, floor) }
        .map { request -> request.asker?.let { withPath(it, request.through) } ?: "this module's script" }
        .distinct()
    val cause = if (askers.isEmpty()) {
        "no dependency asks for a fixed version above $floor; Gradle's reasons for it: " +
            library.reasons.joinToString(", ")
    } else {
        "asked for by " + askers.joinToString("; ")
    }
    return "${library.module}:${library.version}, above $floor: $cause"
}

private fun withPath(component: String, through: List<String>): String =
    if (through.isEmpty() || component in through) component else "$component, through ${through.joinToString(", ")}"

// A range and a version that does not start with two whole numbers is above no line.
private fun isAbove(version: String, floor: KotlinLine): Boolean = KotlinLine.of(version)?.let { it > floor } == true

/**
 * One standard library above the floor.
 *
 * @property component the library, as `group:name:version`.
 * @property text the finding's line.
 */
internal data class LibraryFinding(val component: String, val text: String)
