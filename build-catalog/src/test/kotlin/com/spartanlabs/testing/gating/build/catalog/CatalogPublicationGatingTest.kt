package com.spartanlabs.testing.gating.build.catalog

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.catalog.PublishedCatalog
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the catalog's publication, read from the POM and the module metadata this build generates: the POM's
 * name, description and coordinates, its `toml` packaging and no dependencies; one variant, a version catalog's, whose
 * one file is the `.toml`, with no dependency and no dependency constraint, so no jar is published.
 */
class CatalogPublicationGatingTest {

    @JUnitTest
    fun `the published POM has the module's name and description`() {
        val pom = PublishedCatalog.pom()

        assertEquals("build-catalog", pom.text("name"))
        assertEquals(
            "The version catalog of the Spartan Laboratories build framework: the versions its conventions use and its " +
                "three plugins, under aliases a library names.",
            pom.text("description"),
        )
    }

    @JUnitTest
    fun `the published POM has the module's coordinates at the build's version`() {
        val pom = PublishedCatalog.pom()

        assertEquals("io.github.spartanlaboratories", pom.text("groupId"))
        assertEquals("build-catalog", pom.text("artifactId"))
        assertEquals(PublishedCatalog.frameworkVersion(), pom.text("version"))
    }

    @JUnitTest
    fun `the POM is a catalog's, with no dependencies`() {
        val pom = PublishedCatalog.pom()

        assertEquals("toml", pom.text("packaging"))
        assertEquals(emptyList(), pom.dependencies())
    }

    @JUnitTest
    fun `the module metadata has one variant, a version catalog's`() {
        val variants = PublishedCatalog.moduleMetadata().variants

        assertEquals(listOf("versionCatalogElements"), variants.map { it.name })
        val attributes = variants.single().attributes
        assertEquals("platform", attributes["org.gradle.category"])
        assertEquals("version-catalog", attributes["org.gradle.usage"])
    }

    @JUnitTest
    fun `the variant has one toml file and no dependency or dependency constraint`() {
        val variant = PublishedCatalog.moduleMetadata().variants.single()

        assertEquals(1, variant.files.size, variant.files.toString())
        assertTrue(variant.files.single().endsWith(".toml"), variant.files.single())
        assertEquals(emptyList(), variant.dependencies)
        assertEquals(emptyList(), variant.dependencyConstraints)
    }
}
