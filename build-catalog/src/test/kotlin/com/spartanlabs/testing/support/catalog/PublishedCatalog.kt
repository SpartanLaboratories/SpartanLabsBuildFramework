package com.spartanlabs.testing.support.catalog

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.CatalogToml
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

/**
 * The files the catalog's gating tests read: the source catalog, the catalog this build generates from it, the version
 * line, the published POM and module metadata of `build-catalog`, and the plugin ids the plugin modules declare. Each
 * function reads its file on the calling thread, at each call, and keeps no state.
 *
 * Every function throws [IllegalStateException] when the test runs outside `gatingTest` and `test`, the tasks of
 * `build-catalog` that set the repository's directory, and [java.io.IOException] when its file is missing, as it is
 * before the task that generates it has run.
 */
internal object PublishedCatalog {

    /**
     * The source catalog, `gradle/libs.versions.toml`.
     *
     * @return the parsed catalog.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `test`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws IllegalArgumentException if the file holds a form the reader refuses, with the line.
     */
    internal fun source(): CatalogToml = catalog(repositoryDirectory.resolve("gradle/libs.versions.toml"))

    /**
     * The catalog this build generates, `build-catalog/build/version-catalog/libs.versions.toml`.
     *
     * @return the parsed catalog.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `test`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws IllegalArgumentException if the file holds a form the reader refuses, with the line.
     */
    internal fun generated(): CatalogToml = catalog(module().resolve("build/version-catalog/libs.versions.toml"))

    /**
     * The framework's version, the `version` line of `gradle.properties`.
     *
     * @return the version.
     * @throws IllegalStateException if `gradle.properties` has no `version`, or the test runs outside `gatingTest` and
     *   `test`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     */
    internal fun frameworkVersion(): String {
        val properties = Properties().apply { repositoryDirectory.resolve("gradle.properties").reader().use(::load) }
        return checkNotNull(properties.getProperty("version")) { "gradle.properties has no version" }
    }

    /**
     * The POM of the `maven` publication, `build-catalog/build/publications/maven/pom-default.xml`.
     *
     * @return the parsed POM.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `test`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws org.xml.sax.SAXException if the file is not well-formed XML or declares a DOCTYPE.
     */
    internal fun pom(): PomFile =
        PomFile.parse(module().resolve("build/publications/maven/pom-default.xml").toPath()).getOrThrow()

    /**
     * The module metadata of the `maven` publication, `build-catalog/build/publications/maven/module.json`.
     *
     * @return the parsed module metadata.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `test`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws IllegalArgumentException if the file is not JSON (a `SerializationException`, its subclass), its root is
     *   not an object, it has no `variants` array, a variant is not an object, or an entry lacks a value the module
     *   metadata specification makes mandatory.
     */
    internal fun moduleMetadata(): ModuleMetadata =
        ModuleMetadata.parse(module().resolve("build/publications/maven/module.json").toPath()).getOrThrow()

    /**
     * The plugin id a plugin module declares: the one `id = "…"` line after `gradlePlugin {` in its build script.
     *
     * @param module the plugin module's directory name, for example `build-base`.
     * @return the declared id.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `test`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws IllegalArgumentException unless the script declares exactly one id there.
     */
    internal fun declaredPluginId(module: String): String {
        val declarations = repositoryDirectory.resolve("$module/build.gradle.kts").readText()
            .substringAfter("gradlePlugin {", "")
        // (?m) lets ^ match at the start of each line; an id("…") call, with its parenthesis, is not a match.
        //language=RegExp
        val ids = Regex("""(?m)^\s*id = "([^"]+)"""").findAll(declarations).map { it.groupValues[1] }.toList()
        require(ids.size == 1) { "$module/build.gradle.kts declares ${ids.size} plugin ids after gradlePlugin {: $ids" }
        return ids.single()
    }

    private fun module(): File = repositoryDirectory.resolve("build-catalog")

    private fun catalog(file: File): CatalogToml = CatalogToml.parse(file.readText()).getOrThrow()
}
