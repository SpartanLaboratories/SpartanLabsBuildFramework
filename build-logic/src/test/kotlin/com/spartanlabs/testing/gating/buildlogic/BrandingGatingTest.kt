package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertContentEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the branding files at R-104's paths: the logo is a PNG, and the stylesheet's header comment names this
 * repository's API reference and `buildframework.publication`, and no longer BotTools.
 */
class BrandingGatingTest {

    private val logoPath = "docs/brand/spartan-laboratories-logo.png"
    private val stylesheetPath = "docs/dokka/styles/dokka-styles.css"

    // The stylesheet's opening comment block.
    private fun stylesheetHeader(): String = readRepositoryFile(stylesheetPath).substringBefore("*/")

    @JUnitTest
    fun `both brand files exist`() {
        assertTrue(repositoryRoot.resolve(logoPath).isFile, logoPath)
        assertTrue(repositoryRoot.resolve(stylesheetPath).isFile, stylesheetPath)
    }

    @JUnitTest
    fun `the logo starts with the PNG signature`() {
        val signature = byteArrayOf(0x89.toByte(), 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A)

        assertContentEquals(signature, repositoryRoot.resolve(logoPath).readBytes().copyOf(signature.size))
    }

    @JUnitTest
    fun `the stylesheet header names this API reference and the publication convention`() {
        val header = stylesheetHeader()

        assertTrue("SpartanLabsBuildFramework" in header, header)
        assertTrue("buildframework.publication" in header, header)
    }

    @JUnitTest
    fun `the stylesheet header names no BotTools`() {
        assertFalse("bottools" in stylesheetHeader().lowercase())
    }
}
