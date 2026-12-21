package com.spartanlabs.testing.gating.build.catalog

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.catalog.FrameworkPlugins
import com.spartanlabs.testing.support.catalog.PublishedCatalog
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the published catalog's content: every entry of `gradle/libs.versions.toml` with the values the file
 * gives, a library's `module` read as its `group` and `name`, and nothing else but the framework's three plugins.
 */
class CatalogContentGatingTest {

    @JUnitTest
    fun `the versions are the file's`() {
        assertEquals(PublishedCatalog.source().versions(), PublishedCatalog.generated().versions())
    }

    @JUnitTest
    fun `the libraries are the file's`() {
        assertEquals(PublishedCatalog.source().libraries(), PublishedCatalog.generated().libraries())
    }

    @JUnitTest
    fun `the plugins are the file's and the three`() {
        assertEquals(
            PublishedCatalog.source().plugins(),
            PublishedCatalog.generated().plugins() - FrameworkPlugins.IDS.keys,
        )
    }
}
