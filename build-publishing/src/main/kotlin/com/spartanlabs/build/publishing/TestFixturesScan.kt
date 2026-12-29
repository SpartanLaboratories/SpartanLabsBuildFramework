package com.spartanlabs.build.publishing

//region 2. Intended Function
import groovy.json.JsonSlurper
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * A variant of test fixtures in a module metadata file. Immutable.
 *
 * @property name the variant's name.
 * @property capabilities the capabilities of test fixtures it carries, each as `group:name`; empty when its name alone
 *   tells what it is.
 * @property isLibrary whether it is one a consumer's tests can use: whether its category is another than
 *   `documentation`, which the variant of the fixtures' sources has.
 */
internal data class FixturesVariant(val name: String, val capabilities: List<String>, val isLibrary: Boolean)

/**
 * What a scan of a module metadata file found. Immutable.
 *
 * @property variants how many variants the file has.
 * @property fixtures the variants of test fixtures among them, in the file's order.
 */
internal data class FixturesScan(val variants: Int, val fixtures: List<FixturesVariant>)

/**
 * The scan of the test-fixtures check: it reads a module metadata file as a consumer receives it, and tells which of
 * its variants are test fixtures. It touches no Gradle type. It runs synchronously on the thread of the task that calls
 * it and keeps no state between calls.
 *
 * A variant is one of test fixtures when it carries a capability whose name ends in `-test-fixtures`, by which a
 * consumer asks for a module's fixtures, or when its own name starts with `testFixtures`, as Gradle names them. A
 * capability that names the published module itself does not count: the module may be called `http-test-fixtures`. The
 * module is known by its published coordinates, so a capability of the project's own name still counts where the two
 * differ. Variants of every category are read, since the sources of the fixtures are published too.
 */
internal object TestFixturesScan {
    //region constants
    private const val NAME_PREFIX = "testFixtures"
    private const val CAPABILITY_SUFFIX = "-test-fixtures"
    private const val CATEGORY = "org.gradle.category"
    //endregion

    /**
     * Finds the variants of test fixtures in a module metadata file, the JSON document in Gradle's module metadata
     * format that Gradle publishes with a module. It reads the group and the module of the `component`, which is the
     * published module, and of each of the `variants` its name, its `capabilities` and the attribute
     * `org.gradle.category`. A variant of test fixtures of the category `documentation` holds the fixtures' sources and
     * is no library. In a file without `component` no capability is left out as the module's own.
     *
     * @param file the module metadata file Gradle writes for the publication.
     * @return the scan; or a failure when [file] cannot be read, is not a JSON object or has no `variants` list.
     */
    fun scan(file: File): Result<FixturesScan> = runCatching {
        val root = JsonSlurper().parse(file) as? Map<*, *>
            ?: throw IllegalArgumentException("$file is not a JSON object")
        val variants = (root["variants"] as? List<*>)?.filterIsInstance<Map<*, *>>()
            ?: throw IllegalArgumentException("No 'variants' list in $file")
        val module = (root["component"] as? Map<*, *>)?.let { "${it["group"]}:${it["module"]}" }
        FixturesScan(variants.size, variants.mapNotNull { fixtures(it, module) })
    }

    // The variant, when it is one of test fixtures. The module is the published one, as `group:name`.
    private fun fixtures(variant: Map<*, *>, module: String?): FixturesVariant? {
        val name = "${variant["name"]}"
        val capabilities = (variant["capabilities"] as? List<*>).orEmpty().filterIsInstance<Map<*, *>>()
            .map { "${it["group"]}:${it["name"]}" }
            .filter { it.endsWith(CAPABILITY_SUFFIX) && it != module }
        val category = (variant["attributes"] as? Map<*, *>)?.get(CATEGORY)
        return FixturesVariant(name, capabilities, isLibrary = category != "documentation")
            .takeIf { capabilities.isNotEmpty() || name.startsWith(NAME_PREFIX) }
    }
}
