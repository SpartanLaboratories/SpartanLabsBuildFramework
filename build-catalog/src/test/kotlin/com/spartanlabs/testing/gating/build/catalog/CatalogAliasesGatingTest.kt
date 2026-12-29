package com.spartanlabs.testing.gating.build.catalog

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.catalog.PublishedCatalog
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the published catalog's aliases, each a name a library writes: its tables and their order, no bundles,
 * the alias set of each table as a literal list, and every version reference resolved in its `versions` table. An alias
 * added to, renamed in or removed from `gradle/libs.versions.toml` fails these tests until its list changes with it.
 */
class CatalogAliasesGatingTest {

    @JUnitTest
    fun `the tables are metadata, versions, libraries and plugins, in that order`() {
        assertEquals(listOf("metadata", "versions", "libraries", "plugins"), PublishedCatalog.generated().tableNames)
    }

    @JUnitTest
    fun `there are no bundles`() {
        assertFalse("bundles" in PublishedCatalog.generated().tableNames)
    }

    @JUnitTest
    fun `the versions table has exactly the listed aliases`() {
        assertEquals(
            listOf(
                "binary-compatibility-validator", "detekt", "dokka", "junit", "kotlin", "logback",
                "vanniktech-maven-publish",
            ),
            PublishedCatalog.generated().versions().keys.sorted(),
        )
    }

    @JUnitTest
    fun `the libraries table has exactly the listed aliases`() {
        assertEquals(
            listOf("junit-bom", "kotlin-test-junit5", "logback-classic"),
            PublishedCatalog.generated().libraries().keys.sorted(),
        )
    }

    @JUnitTest
    fun `the plugins table has exactly the listed aliases`() {
        assertEquals(
            listOf(
                "binary-compatibility-validator",
                "build-base",
                "build-jvm-library",
                "build-publishing",
                "detekt",
                "dokka",
                "kotlin-jvm",
                "vanniktech-maven-publish",
            ),
            PublishedCatalog.generated().plugins().keys.sorted(),
        )
    }

    @JUnitTest
    fun `every version reference names a version of the catalog`() {
        val catalog = PublishedCatalog.generated()
        val versions = catalog.versions().keys

        mapOf("libraries" to catalog.libraries(), "plugins" to catalog.plugins()).forEach { (table, entries) ->
            entries.forEach { (alias, fields) ->
                fields["version.ref"]?.let { reference ->
                    assertTrue(reference in versions, "[$table] $alias: version.ref $reference")
                }
            }
        }
    }
}
