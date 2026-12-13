package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.intOrNull
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * The variants of a Gradle Module Metadata file (a published `.module`, or `module.json` in a build directory): each
 * variant's attributes, capabilities, dependencies, dependency constraints and files, as a nested build's
 * `generateMetadataFileFor<Publication>Publication` task wrote them. The file is JSON and is read as a tree. Immutable
 * once parsed.
 *
 * @property variants the variants, in file order; a read-only list.
 */
public class ModuleMetadata private constructor(public val variants: List<Variant>) {

    /** Each variant's name mapped to its attributes; a read-only map. */
    public val variantAttributes: Map<String, Map<String, Any?>> get() = variants.associate { it.name to it.attributes }

    /**
     * The variant named [name].
     *
     * @param name the variant, for example `apiElements`.
     * @return the variant, or a failure ([NoSuchElementException]) when there is none.
     */
    public fun variant(name: String): Result<Variant> =
        variants.firstOrNull { it.name == name }
            ?.let { Result.success(it) }
            ?: Result.failure(NoSuchElementException("No variant '$name' in ${variants.map { it.name }}"))

    /**
     * The `org.gradle.jvm.version` attribute of the variant named [variantName].
     *
     * @param variantName the variant, for example `runtimeElements`.
     * @return the attribute's value converted with `toInt()`, or a failure ([NoSuchElementException]) when the variant
     *   or the attribute is missing or the value is not a number.
     */
    public fun jvmVersion(variantName: String): Result<Int> =
        variant(variantName).mapCatching { variant ->
            (variant.attributes[JVM_VERSION_ATTRIBUTE] as? Number)?.toInt()
                ?: throw NoSuchElementException("Variant '$variantName' has no numeric $JVM_VERSION_ATTRIBUTE: ${variant.attributes}")
        }

    /**
     * One variant. Every list is read-only, in file order, and empty when the variant declares none.
     *
     * @property name the variant name.
     * @property attributes the attributes, key to value: a JSON string is a [String], a boolean a [Boolean], a whole
     *   number an [Int] when it fits and a [Long] otherwise, any other number a [Double], JSON `null` is `null`, an
     *   object or an array is its JSON text, and an unquoted literal that is none of these is its text.
     * @property capabilities the capabilities as `group:name:version`.
     * @property dependencies the entries of `dependencies[]`: the edges to other modules.
     * @property dependencyConstraints the entries of `dependencyConstraints[]`: versions set for modules without an
     *   edge of their own, which is where a strict pin beside a project dependency is published.
     * @property files the `name` of each file entry.
     */
    public class Variant(
        val name: String,
        val attributes: Map<String, Any?>,
        val capabilities: List<String>,
        val dependencies: List<Dependency>,
        val dependencyConstraints: List<Dependency>,
        val files: List<String>,
    )

    /**
     * One dependency or dependency constraint of a variant.
     *
     * @property group the group.
     * @property module the module name.
     * @property requires the `version.requires` text, or `null` when none is declared.
     * @property strictly the `version.strictly` text, or `null` when the entry is not strict.
     */
    public class Dependency(val group: String, val module: String, val requires: String?, val strictly: String?) {
        /** `group:module:requires`, with `*` for no required version, followed by ` strictly <version>` for a strict entry. */
        override fun toString(): String = "$group:$module:${requires ?: "*"}" + (strictly?.let { " strictly $it" } ?: "")
    }

    /** The factory of parsed metadata. */
    public companion object {
        /** The Gradle attribute that carries a variant's target JVM version. */
        public const val JVM_VERSION_ATTRIBUTE: String = "org.gradle.jvm.version"

        /**
         * Parses a module metadata file on the calling thread.
         *
         * @param file the `.module` or `module.json` file.
         * @return the parsed metadata, or a failure when the file is missing, is not JSON, its root is not an object, it
         *   has no `variants` array, a variant is not an object, or a variant, capability, dependency, dependency
         *   constraint or file lacks a value the module metadata specification makes mandatory, which is an
         *   [IllegalArgumentException] naming the entry, the file and the value.
         */
        public fun parse(file: Path): Result<ModuleMetadata> =
            runCatching {
                val root = Json.parseToJsonElement(Files.readString(file)) as? JsonObject
                    ?: throw IllegalArgumentException("$file is not a JSON object")
                val variants = root["variants"] as? JsonArray ?: throw IllegalArgumentException("No 'variants' array in $file")
                variants.map { element ->
                    val variant = element.jsonObject
                    val name = variant.mandatory("name", "A variant", file)
                    Variant(
                        name = name,
                        attributes = (variant["attributes"] as? JsonObject).orEmpty().mapValues { (_, value) -> attributeValue(value) },
                        capabilities = entries(variant["capabilities"]).map { capability ->
                            listOf("group", "name", "version")
                                .joinToString(":") { key -> capability.mandatory(key, "A capability of variant '$name'", file) }
                        },
                        dependencies = dependencies(variant["dependencies"], "A dependency of variant '$name'", file),
                        dependencyConstraints =
                            dependencies(variant["dependencyConstraints"], "A dependency constraint of variant '$name'", file),
                        files = entries(variant["files"]).map { it.mandatory("name", "A file of variant '$name'", file) },
                    )
                }
            }
                .map { ModuleMetadata(it) }
                .onSuccess { log.debug { "parsed ${it.variants.size} variants from $file" } }
                .onFailure { log.warn(it) { "could not parse $file" } }

        // An attribute's value with the type its JSON form has; JsonNull is a JsonPrimitive, so it is matched first.
        private fun attributeValue(element: JsonElement): Any? =
            when (element) {
                is JsonNull -> null
                is JsonPrimitive ->
                    if (element.isString) {
                        element.content
                    } else {
                        element.booleanOrNull ?: element.intOrNull ?: element.longOrNull ?: element.doubleOrNull ?: element.content
                    }
                else -> element.toString()
            }

        // The text of a field that holds a string or another primitive; null when the field is absent or JSON null.
        private fun JsonObject.text(key: String): String? = (this[key] as? JsonPrimitive)?.takeUnless { it is JsonNull }?.content

        // The text of a value the module metadata specification makes mandatory; owner names the entry that holds it.
        private fun JsonObject.mandatory(key: String, owner: String, file: Path): String =
            text(key) ?: throw IllegalArgumentException("$owner in $file has no '$key'")

        // The JSON objects of an array field; no object when the field is absent or is not an array.
        private fun entries(field: JsonElement?): List<JsonObject> = (field as? JsonArray).orEmpty().filterIsInstance<JsonObject>()

        // dependencies[] and dependencyConstraints[] share one entry shape: group, module and an optional version object.
        private fun dependencies(field: JsonElement?, owner: String, file: Path): List<Dependency> =
            entries(field).map { entry ->
                val version = entry["version"] as? JsonObject
                Dependency(
                    group = entry.mandatory("group", owner, file),
                    module = entry.mandatory("module", owner, file),
                    requires = version?.text("requires"),
                    strictly = version?.text("strictly"),
                )
            }
    }
}
