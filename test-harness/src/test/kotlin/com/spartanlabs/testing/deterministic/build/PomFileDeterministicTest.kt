package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PomFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the text of a [PomFile.Dependency]: its coordinates with its scope and optional flag, a value the
 * POM does not write shown as `null`.
 */
class PomFileDeterministicTest {

    @JUnitTest
    fun `a dependency's text is its coordinates with its scope and optional flag`() {
        assertEquals("g:a:1.0 (scope=compile, optional=false)", PomFile.Dependency("g", "a", "1.0", "compile", false).toString())
        assertEquals("g:a:null (scope=null, optional=true)", PomFile.Dependency("g", "a", null, null, true).toString())
    }
}
