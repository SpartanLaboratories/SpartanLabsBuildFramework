package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the text of a [ModuleMetadata.Dependency]: its coordinates, then its required version or an
 * asterisk when none is required, and its strict version when it has one, after an asterisk when none is required.
 */
class ModuleMetadataDeterministicTest {

    @JUnitTest
    fun `a dependency with a required version is its coordinates and the version`() {
        assertEquals("g:m:1.0", ModuleMetadata.Dependency("g", "m", "1.0", null).toString())
    }

    @JUnitTest
    fun `a dependency with no required version is its coordinates and an asterisk`() {
        assertEquals("g:m:*", ModuleMetadata.Dependency("g", "m", null, null).toString())
    }

    @JUnitTest
    fun `a strict dependency adds its strict version`() {
        assertEquals("g:m:[1,2) strictly 1.5", ModuleMetadata.Dependency("g", "m", "[1,2)", "1.5").toString())
    }

    @JUnitTest
    fun `a strict dependency with no required version has an asterisk before its strict version`() {
        assertEquals("g:m:* strictly 4.0", ModuleMetadata.Dependency("g", "m", null, "4.0").toString())
    }
}
