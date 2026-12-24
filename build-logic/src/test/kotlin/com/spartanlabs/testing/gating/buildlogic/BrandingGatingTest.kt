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
 * repository's API reference and `buildframework.publication`, and names no BotTools. In the dark headers the logo has
 * an outline, and the API reference's version row has no background of its own.
 */
class BrandingGatingTest {

    private val logoPath = "docs/brand/spartan-laboratories-logo.png"
    private val stylesheetPath = "docs/dokka/styles/dokka-styles.css"

    // The stylesheet's opening comment block.
    private fun stylesheetHeader(): String = readRepositoryFile(stylesheetPath).substringBefore("*/")

    // The declarations of every rule with exactly this selector, without the comments.
    private fun declarations(path: String, selector: String): String =
        readRepositoryFile(path)
            .replace(Regex("""(?s)/\*.*?\*/"""), "")
            .let { Regex("""(?m)^\s*${Regex.escape(selector)}\s*\{([^}]*)\}""").findAll(it) }
            .joinToString("\n") { it.groupValues[1] }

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

    @JUnitTest
    fun `the logo has an outline in the API reference's header and the site's`() {
        val rules = mapOf(
            stylesheetPath to ".library-name--link:before",
            "website/assets/styles.css" to ".brand-mark",
        )

        rules.forEach { (path, selector) ->
            assertTrue("filter: drop-shadow(" in declarations(path, selector), "$selector in $path")
        }
    }

    @JUnitTest
    fun `the version row of the API reference's header has no background of its own`() {
        listOf(".library-version", ".navigation-controls").forEach { selector ->
            assertTrue("background: transparent" in declarations(stylesheetPath, selector), selector)
        }
    }
}
