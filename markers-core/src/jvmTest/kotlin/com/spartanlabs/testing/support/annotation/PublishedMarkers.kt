package com.spartanlabs.testing.support.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
// 3.3 Third party
import groovy.json.JsonSlurper
//endregion

/**
 * The files the markers' gating tests read: the POMs and module metadata this build generates for the publications
 * `kotlinMultiplatform` (the root module, `markers-core`) and `jvm` (`markers-core-jvm`), the markers line's version,
 * the plugins the module's script applies and the standard library the markers pin. Each function reads its file on the
 * calling thread, at each call, and keeps no state.
 *
 * Every function throws [IllegalStateException] when the test runs outside `gatingTest` and `jvmTest`, the tasks of
 * `markers-core` that set the repository's directory, and [java.io.IOException] when its file is missing, as it is
 * before the task that generates it has run.
 */
internal object PublishedMarkers {

    /** The root publication's name. */
    const val ROOT: String = "kotlinMultiplatform"

    /** The JVM target's publication's name. */
    const val JVM: String = "jvm"

    /**
     * The POM of [publication], `markers-core/build/publications/<publication>/pom-default.xml`.
     *
     * @param publication [ROOT] or [JVM].
     * @return the parsed POM.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `jvmTest`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws org.xml.sax.SAXException if the file is not well-formed XML or declares a DOCTYPE.
     */
    internal fun pom(publication: String): PomFile =
        PomFile.parse(publicationFile(publication, "pom-default.xml").toPath()).getOrThrow()

    /**
     * The module metadata of [publication], `markers-core/build/publications/<publication>/module.json`.
     *
     * @param publication [ROOT] or [JVM].
     * @return the parsed module metadata.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `jvmTest`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws IllegalArgumentException if the file is not JSON or lacks a value the module metadata specification makes
     *   mandatory.
     */
    internal fun moduleMetadata(publication: String): ModuleMetadata =
        ModuleMetadata.parse(publicationFile(publication, "module.json").toPath()).getOrThrow()

    /**
     * Where each variant of [publication]'s module metadata that is published by another module sends a Gradle
     * consumer: its `available-at` entry as `group:module:version`, by variant name. A variant the module publishes
     * itself has no entry.
     *
     * @param publication [ROOT] or [JVM].
     * @return the `available-at` coordinates by variant name, as a read-only map.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `jvmTest`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     * @throws groovy.json.JsonException if the file is not JSON.
     */
    internal fun availableAt(publication: String): Map<String, String> {
        val root = JsonSlurper().parse(publicationFile(publication, "module.json")) as Map<*, *>
        return (root["variants"] as List<*>).map { it as Map<*, *> }
            .mapNotNull { variant ->
                val at = variant["available-at"] as Map<*, *>? ?: return@mapNotNull null
                "${variant["name"]}" to "${at["group"]}:${at["module"]}:${at["version"]}"
            }
            .toMap()
    }

    /**
     * The markers line's version, the `markersVersion` line of the root `gradle.properties`.
     *
     * @return the version.
     * @throws IllegalStateException if `gradle.properties` has no `markersVersion`, or the test runs outside
     *   `gatingTest` and `jvmTest`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     */
    internal fun markersVersion(): String {
        val properties = Properties().apply { repositoryDirectory.resolve("gradle.properties").reader().use(::load) }
        return checkNotNull(properties.getProperty("markersVersion")) { "gradle.properties has no markersVersion" }
    }

    /**
     * The lines of the `plugins` block of `markers-core/build.gradle.kts`, in the order they apply the plugins, without
     * the blank ones and the comments.
     *
     * @return the lines, trimmed, as a read-only list; empty when the script has no such block.
     * @throws IllegalStateException if the test runs outside `gatingTest` and `jvmTest`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     */
    internal fun appliedPlugins(): List<String> =
        repositoryDirectory.resolve("markers-core/build.gradle.kts").readLines().map(String::trim)
            .dropWhile { it != "plugins {" }.drop(1).takeWhile { it != "}" }
            .filterNot { it.isEmpty() || it.startsWith("//") }

    /**
     * The standard library's version the markers pin, `markers-kotlin` in `[versions]` of `gradle/build.versions.toml`.
     *
     * @return the version.
     * @throws IllegalStateException if the file has no `markers-kotlin` line, or the test runs outside `gatingTest` and
     *   `jvmTest`.
     * @throws java.io.IOException if the file is missing or cannot be read.
     */
    internal fun markersKotlin(): String {
        val catalog = repositoryDirectory.resolve("gradle/build.versions.toml").readText()
        // (?m) lets ^ match at the start of each line.
        //language=RegExp
        val line = checkNotNull(Regex("""(?m)^markers-kotlin\s*=\s*"([^"]+)"""").find(catalog)) {
            "gradle/build.versions.toml has no markers-kotlin version"
        }
        return line.groupValues[1]
    }

    private fun publicationFile(publication: String, name: String): File =
        repositoryDirectory.resolve("markers-core/build/publications/$publication/$name")
}
