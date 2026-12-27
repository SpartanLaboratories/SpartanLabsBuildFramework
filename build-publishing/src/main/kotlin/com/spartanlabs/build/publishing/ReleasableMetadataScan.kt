package com.spartanlabs.build.publishing

//region 2. Intended Function
import groovy.json.JsonSlurper
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * What a scan of a module metadata file found. Immutable.
 *
 * @property findings one line for each thing that makes the metadata unfit to publish; empty when everything holds.
 * @property libraryVariants how many library variants the scan examined.
 */
internal data class MetadataScan(val findings: List<String>, val libraryVariants: Int)

/**
 * The scan of the release-metadata check: it reads a module metadata file as a consumer receives it, and reports what
 * makes it unfit to publish. It touches no Gradle type. It runs synchronously on the thread of the task that calls it
 * and keeps no state between calls.
 *
 * Only library variants are read, those whose `org.gradle.category` is `library`: the sources and javadoc variants
 * have another category.
 */
internal object ReleasableMetadataScan {
    //region constants
    /** What a version that is a snapshot ends in. */
    internal const val SNAPSHOT_SUFFIX = "-SNAPSHOT"

    private const val CATEGORY = "org.gradle.category"
    private const val DEPENDENCIES = "dependencies"
    private const val CONSTRAINTS = "dependencyConstraints"
    private const val STRICTLY = "strictly"
    // The fields of a module-metadata version that name a version a consumer resolves; a snapshot in any is a finding.
    private val VERSION_FIELDS = listOf("requires", STRICTLY, "prefers")
    //endregion

    //region the scan and the tag
    /**
     * Checks a module metadata file against the version being published, the strict pins it must carry and the release
     * tag. A finding is reported when:
     * - the file's `component.version` is not [publishedVersion];
     * - a library variant names a module of [strictPins], as a dependency or a dependency constraint, with no
     *   `strictly` or with a `strictly` other than the pin;
     * - no library variant depends on a module of [strictPins];
     * - [publishedVersion] does not end in `-SNAPSHOT` and a dependency or a dependency constraint of a library variant
     *   asks for a version that does, as `requires`, `strictly` or `prefers`;
     * - [releaseTag] is given and is none of the forms [tagViolation] accepts, the artifactId being the file's
     *   `component.module`.
     *
     * The version of a dependency is an object whose fields `requires`, `strictly` and `prefers` each may name a
     * version; the entries of `dependencies` and of `dependencyConstraints` share that form.
     *
     * @param file the module metadata file Gradle writes for the publication.
     * @param publishedVersion the version the module is published at.
     * @param strictPins the pins the metadata must carry, `group:module` to the version it is pinned at; empty when the
     *   module pins nothing.
     * @param releaseTag the tag the release is made from; `null` when there is none.
     * @return the scan; or a failure when [file] cannot be read, is not a JSON object or has no `variants` list.
     */
    fun scan(
        file: File,
        publishedVersion: String,
        strictPins: Map<String, String>,
        releaseTag: String?,
    ): Result<MetadataScan> = runCatching {
        val root = JsonSlurper().parse(file) as? Map<*, *>
            ?: throw IllegalArgumentException("$file is not a JSON object")
        val variants = (root["variants"] as? List<*>)?.filterIsInstance<Map<*, *>>()
            ?: throw IllegalArgumentException("No 'variants' list in $file")
        val library = variants.filter { (it["attributes"] as? Map<*, *>)?.get(CATEGORY) == "library" }
        val component = root["component"] as? Map<*, *>
        val label = label(file)
        val findings = buildList {
            val componentVersion = component?.get("version") as? String
            if (componentVersion != publishedVersion) {
                add(
                    "$label: the component's version is ${componentVersion ?: "nothing"}, not the published " +
                        publishedVersion,
                )
            }
            val release = !publishedVersion.endsWith(SNAPSHOT_SUFFIX)
            library.forEach { variant ->
                addAll(pinFindings(label, variant, strictPins))
                if (release) addAll(snapshotFindings(label, variant, publishedVersion))
            }
            strictPins.keys.filterNot { dependsOn(library, it) }
                .forEach { add("$label: no library variant depends on $it") }
            tagViolation(releaseTag, publishedVersion, component?.get("module") as? String)?.let(::add)
        }
        MetadataScan(findings, library.size)
    }

    /**
     * Checks a release tag against the version being published. The tag is accepted when it is exactly the version,
     * `v` and the version, or the artifactId, `-` and the version.
     *
     * @param releaseTag the tag; `null` when there is none.
     * @param publishedVersion the version the module is published at.
     * @param artifactId the module's artifactId; `null` when it is not known, and the third form is then not accepted.
     * @return `null` when [releaseTag] is `null` or accepted; otherwise the finding. An empty tag is a tag, and is not
     *   accepted.
     */
    fun tagViolation(releaseTag: String?, publishedVersion: String, artifactId: String?): String? {
        val accepted =
            listOfNotNull(publishedVersion, "v$publishedVersion", artifactId?.let { "$it-$publishedVersion" })
        return releaseTag?.takeUnless { it in accepted }?.let { tag ->
            "the release tag $tag is not the published version $publishedVersion, nor " +
                accepted.drop(1).joinToString(", nor ")
        }
    }
    //endregion

    //region reading the variants
    // A pinned module may be named by the dependency itself and by a constraint beside it: the pin holds when one of
    // them carries it and none carries another. A variant that does not name the module is not checked for it.
    private fun pinFindings(label: String, variant: Map<*, *>, strictPins: Map<String, String>): List<String> =
        strictPins.mapNotNull { (module, pin) ->
            val named = namedEntries(variant).filter { coordinatesOf(it) == module }
            val strictly = named.mapNotNull { versionField(it, STRICTLY) }
            val other = strictly.firstOrNull { it != pin }
            when {
                named.isEmpty() -> null
                other != null -> "$label: variant '${variant["name"]}' asks for $module strictly $other, not $pin"
                strictly.isEmpty() -> "$label: variant '${variant["name"]}' asks for $module without strictly $pin"
                else -> null
            }
        }

    // One line for each entry and snapshot version, however many of the entry's version fields name it.
    private fun snapshotFindings(label: String, variant: Map<*, *>, publishedVersion: String): List<String> =
        namedEntries(variant).flatMap { entry ->
            VERSION_FIELDS.mapNotNull { versionField(entry, it) }
                .filter { it.endsWith(SNAPSHOT_SUFFIX) }
                .distinct()
                .map {
                    "$label: variant '${variant["name"]}' asks for ${coordinatesOf(entry)} at $it, a snapshot, for " +
                        "the release $publishedVersion"
                }
        }

    // Gradle writes build/publications/<publication>/module.json, so the folder names the publication.
    private fun label(file: File): String = file.parentFile?.let { "${it.name}/${file.name}" } ?: file.name

    private fun dependsOn(library: List<Map<*, *>>, module: String): Boolean =
        library.any { variant -> entries(variant, DEPENDENCIES).any { coordinatesOf(it) == module } }

    // The dependencies and the dependency constraints of a variant.
    private fun namedEntries(variant: Map<*, *>): List<Map<*, *>> =
        entries(variant, DEPENDENCIES) + entries(variant, CONSTRAINTS)

    private fun entries(variant: Map<*, *>, list: String): List<Map<*, *>> =
        (variant[list] as? List<*>)?.filterIsInstance<Map<*, *>>().orEmpty()

    private fun coordinatesOf(entry: Map<*, *>): String = "${entry["group"]}:${entry["module"]}"

    private fun versionField(entry: Map<*, *>, field: String): String? =
        (entry["version"] as? Map<*, *>)?.get(field) as? String
    //endregion
}
