package com.spartanlabs.testing.gating.build.catalog

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.catalog.CatalogToml
import com.spartanlabs.testing.support.catalog.FrameworkPlugins
import com.spartanlabs.testing.support.catalog.PublishedCatalog
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the framework's three plugins in the published catalog: each at the framework's version, with no
 * version reference; none of their aliases written in `gradle/libs.versions.toml`, in any table or spelling, where
 * Gradle would let the file's entry replace the one the module adds with only a warning; and their ids are those the
 * plugin modules declare.
 */
class CatalogPluginsGatingTest {

    @JUnitTest
    fun `the published plugins hold the three at the build's version`() {
        val plugins = PublishedCatalog.generated().plugins()
        val version = PublishedCatalog.frameworkVersion()

        FrameworkPlugins.IDS.forEach { (alias, id) ->
            assertEquals(mapOf("id" to id, "version" to version), plugins[alias], alias)
        }
    }

    @JUnitTest
    fun `none of the three aliases is an alias of the source file`() {
        val threeAliases = FrameworkPlugins.IDS.keys.map(CatalogToml::normalized).toSet()

        assertEquals(emptySet(), threeAliases intersect PublishedCatalog.source().aliases())
    }

    @JUnitTest
    fun `the three ids are the ids the plugin modules declare`() {
        val plugins = PublishedCatalog.generated().plugins()

        FrameworkPlugins.IDS.forEach { (alias, id) ->
            val declared = PublishedCatalog.declaredPluginId(alias)
            assertEquals(id, declared, alias)
            assertEquals(declared, plugins[alias]?.get("id"), alias)
        }
    }
}
