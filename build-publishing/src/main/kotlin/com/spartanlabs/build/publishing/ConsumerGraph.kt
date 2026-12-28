package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.artifacts.component.ComponentSelector
import org.gradle.api.artifacts.component.ModuleComponentSelector
import org.gradle.api.artifacts.result.ResolvedComponentResult
import org.gradle.api.artifacts.result.ResolvedDependencyResult
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.Serializable
//endregion

/** The group of the Kotlin standard library's modules. */
internal const val KOTLIN_GROUP = "org.jetbrains.kotlin"

/** What the name of each of the standard library's modules starts with: `kotlin-stdlib`, `kotlin-stdlib-jdk8`. */
internal const val KOTLIN_STDLIB_PREFIX = "kotlin-stdlib"

// The records of a resolved graph. They are an input of a task, so Gradle writes them to its configuration cache with
// Java's serialization. Each class states its serialVersionUID, since the number Java computes otherwise changes with
// what the compiler generates. A change of a class's fields takes a new number: with the old one, Java reads an object
// of the old form without an error and leaves the fields it does not have at null.

/**
 * Who asks for one version of a standard library.
 *
 * @property asker the component that asks, by Gradle's display name; `null` for the module itself.
 * @property version the version asked for, as it is written, a range included; empty when none is stated.
 * @property through the dependencies of the module's script the asker comes through; empty for the module itself.
 */
internal data class VersionRequest(val asker: String?, val version: String, val through: List<String>) : Serializable {
    private companion object {
        private const val serialVersionUID = 1L
    }
}

/**
 * One `kotlin-stdlib*` module of a consumer's compile class path.
 *
 * @property module the module, as `group:name`.
 * @property version the version Gradle selected.
 * @property requests who asks for which version, constraints included.
 * @property reasons Gradle's reasons for the selected version, in Gradle's order.
 */
internal data class StandardLibrary(
    val module: String,
    val version: String,
    val requests: List<VersionRequest>,
    val reasons: List<String>,
) : Serializable {
    private companion object {
        private const val serialVersionUID = 1L
    }
}

/**
 * What the check keeps of a resolved graph.
 *
 * @property libraries the standard libraries of the class path.
 * @property through the script's dependencies each component comes from, by Gradle's display names; a dependency of the
 *   script is among its own.
 */
internal data class ConsumerGraph(
    val libraries: List<StandardLibrary>,
    val through: Map<String, List<String>>,
) : Serializable {
    private companion object {
        private const val serialVersionUID = 1L
    }
}

/**
 * The records of a resolved graph. A dependency that Gradle could not resolve is left out: the resolution itself fails
 * on it.
 *
 * @param root the graph's root component.
 * @return the records. A standard library is named as `group:name`; who asks for it, and every component and dependency
 *   of [ConsumerGraph.through], has Gradle's display name.
 */
internal fun consumerGraph(root: ResolvedComponentResult): ConsumerGraph {
    val through = scriptDependencies(root)
    return ConsumerGraph(
        libraries = standardLibraryRequests(root, through).map { (component, requests) ->
            val module = checkNotNull(component.moduleVersion)
            StandardLibrary(
                module = "${module.group}:${module.name}",
                version = module.version,
                requests = requests.distinct(),
                reasons = component.selectionReason.descriptions.map { it.description },
            )
        },
        through = through.entries.associate { (component, names) -> component.id.displayName to names.toList() },
    )
}

// The dependencies of the root by which each component is reached, breadth first. A constraint brings no component in,
// so its edge is passed over, and so is the edge from the root to itself: test fixtures depend on their own module.
private fun scriptDependencies(root: ResolvedComponentResult): Map<ResolvedComponentResult, Set<String>> {
    val through = linkedMapOf<ResolvedComponentResult, LinkedHashSet<String>>()
    val direct = root.resolvedDependencies().filterNot { it.isConstraint || it.selected == root }.map { it.selected }
    direct.distinct().forEach { declared ->
        val open = ArrayDeque(listOf(declared))
        val seen = hashSetOf(root, declared)
        while (open.isNotEmpty()) {
            val component = open.removeFirst()
            through.getOrPut(component) { linkedSetOf() } += declared.id.displayName
            component.resolvedDependencies()
                .filterNot { it.isConstraint }
                .map { it.selected }
                // Records the component as seen and is false for one that was, so that none is walked twice and a cycle
                // ends.
                .filter(seen::add)
                .forEach(open::addLast)
        }
    }
    return through
}

// Constraints are requests too: one of the script or of a platform raises a version as a dependency does.
private fun standardLibraryRequests(
    root: ResolvedComponentResult,
    through: Map<ResolvedComponentResult, Set<String>>,
): Map<ResolvedComponentResult, List<VersionRequest>> =
    (listOf(root) + through.keys)
        .flatMap { asker -> asker.resolvedDependencies().map { edge -> asker to edge } }
        .filter { (_, edge) -> edge.selected.isStandardLibrary() }
        .groupBy(
            keySelector = { (_, edge) -> edge.selected },
            valueTransform = { (asker, edge) ->
                VersionRequest(
                    asker = asker.id.displayName.takeIf { asker != root },
                    version = requestedVersion(edge.requested),
                    through = through[asker].orEmpty().toList(),
                )
            },
        )

private fun ResolvedComponentResult.resolvedDependencies(): List<ResolvedDependencyResult> =
    dependencies.filterIsInstance<ResolvedDependencyResult>()

private fun ResolvedComponentResult.isStandardLibrary(): Boolean =
    moduleVersion?.let { it.group == KOTLIN_GROUP && it.name.startsWith(KOTLIN_STDLIB_PREFIX) } == true

// From the constraint and not from the selector's display name, which writes a strict or a preferred version in a form
// of its own.
private fun requestedVersion(requested: ComponentSelector): String =
    (requested as? ModuleComponentSelector)?.versionConstraint
        ?.let { listOf(it.requiredVersion, it.strictVersion, it.preferredVersion).firstOrNull(String::isNotEmpty) }
        .orEmpty()
