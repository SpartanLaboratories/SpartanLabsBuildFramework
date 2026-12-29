package com.spartanlabs.testing.gating.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.annotation.PublishedMarkers
import com.spartanlabs.testing.support.build.PomFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the markers' publication as this build generates it: the root POM depends on `markers-core-jvm` alone,
 * at the module's version and scope `compile`; the JVM POM depends on the standard library 2.3.0 alone, at `compile`,
 * the version `gradle/build.versions.toml` pins; both POMs carry the module's name and description; the JVM module's
 * API, runtime and sources variants declare Java 11 and depend on nothing but that standard library; the root module
 * metadata sends Gradle consumers of the JVM variants to `markers-core-jvm`; and the version published is the markers
 * line's, `markersVersion`, which the module's script takes by applying `buildframework.markers-line` before
 * `buildframework.publication` reads the version.
 */
class MarkersPublicationGatingTest {

    private val group = "io.github.spartanlaboratories"

    private fun PomFile.coordinates(): List<List<String?>> =
        dependencies().map { listOf(it.groupId, it.artifactId, it.version, it.scope) }

    @JUnitTest
    fun `the root POM depends on markers-core-jvm alone, at the module's version and compile`() {
        assertEquals(
            listOf(listOf(group, "markers-core-jvm", PublishedMarkers.markersVersion(), "compile")),
            PublishedMarkers.pom(PublishedMarkers.ROOT).coordinates(),
        )
    }

    @JUnitTest
    fun `the JVM POM depends on the standard library 2_3_0 alone, at compile`() {
        val dependencies = PublishedMarkers.pom(PublishedMarkers.JVM).coordinates()

        assertEquals(listOf(listOf("org.jetbrains.kotlin", "kotlin-stdlib", "2.3.0", "compile")), dependencies)
        assertEquals(PublishedMarkers.markersKotlin(), dependencies.single()[2])
    }

    @JUnitTest
    fun `both POMs carry the module's coordinates, name and description`() {
        val artifacts = listOf(PublishedMarkers.ROOT to "markers-core", PublishedMarkers.JVM to "markers-core-jvm")
        artifacts.forEach { (publication, artifact) ->
            val pom = PublishedMarkers.pom(publication)

            assertEquals(group, pom.text("groupId"), publication)
            assertEquals(artifact, pom.text("artifactId"), publication)
            assertEquals("markers-core", pom.text("name"), publication)
            assertEquals(
                "The markers of the Spartan Laboratories build framework: the annotations a library puts on its " +
                    "seams to state their stability tier.",
                pom.text("description"),
                publication,
            )
        }
    }

    @JUnitTest
    fun `the JVM module's API, runtime and sources variants declare Java 11`() {
        val metadata = PublishedMarkers.moduleMetadata(PublishedMarkers.JVM)
        // Kotlin publishes a copy of each of the target's variants, named after it with the suffix -published.
        val variants = listOf("jvmApiElements", "jvmRuntimeElements", "jvmSourcesElements").map { "$it-published" }

        variants.forEach { variant ->
            assertEquals(11, metadata.jvmVersion(variant).getOrThrow(), variant)
        }
    }

    @JUnitTest
    fun `the JVM module depends on nothing but the standard library 2_3_0`() {
        val metadata = PublishedMarkers.moduleMetadata(PublishedMarkers.JVM)

        // The published copies of the variants, which Kotlin names with the suffix -published.
        listOf("jvmApiElements-published", "jvmRuntimeElements-published").forEach { variant ->
            assertEquals(
                listOf("org.jetbrains.kotlin:kotlin-stdlib:2.3.0"),
                metadata.variant(variant).getOrThrow().dependencies.map { it.toString() },
                variant,
            )
        }
        metadata.variants.forEach { variant ->
            assertTrue(
                variant.dependencies.all { it.toString() == "org.jetbrains.kotlin:kotlin-stdlib:2.3.0" },
                "${variant.name}: ${variant.dependencies}",
            )
        }
    }

    @JUnitTest
    fun `the root module metadata sends the JVM variants to markers-core-jvm`() {
        val availableAt = PublishedMarkers.availableAt(PublishedMarkers.ROOT)
        val jvm = "$group:markers-core-jvm:${PublishedMarkers.markersVersion()}"

        assertEquals(
            // The published copies of the variants, which Kotlin names with the suffix -published.
            listOf("jvmApiElements", "jvmRuntimeElements", "jvmSourcesElements").associate { "$it-published" to jvm },
            availableAt,
        )
    }

    @JUnitTest
    fun `the published version is the markers line's`() {
        listOf(PublishedMarkers.ROOT, PublishedMarkers.JVM).forEach { publication ->
            val version = PublishedMarkers.pom(publication).text("version")

            assertEquals(PublishedMarkers.markersVersion(), version, publication)
        }
    }

    @JUnitTest
    fun `the module's script applies the markers line before the publication`() {
        // The two version lines can read the same, and then the published version does not tell which one it is.
        assertEquals(
            listOf(
                "buildframework.markers-line",
                "buildframework.multiplatform-library",
                "buildframework.test-sets",
                "buildframework.nested-build-tests",
                "buildframework.publication",
                "buildframework.test-repository",
            ).map { """id("$it")""" },
            PublishedMarkers.appliedPlugins(),
        )
    }
}
