package com.spartanlabs.testing.nonfunctional.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.attributeValues
import com.spartanlabs.testing.support.buildlogic.forEachProjectSitePage
import com.spartanlabs.testing.support.buildlogic.isExternalAddress
import com.spartanlabs.testing.support.buildlogic.openingTags
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the project site loads no code or style from another origin. No page of `website/` has a
 * `<script>` whose `src` is external, a `<link>` that loads a stylesheet, a script or a module (`stylesheet`,
 * `preload`, `modulepreload`, `import`) from an external address, an `<iframe>` or `<frame>` whose `src`, an `<object>`
 * whose `data` or an `<embed>` whose `src` is external, or a `<base>` whose `href` is external, which would move every
 * relative address of the page elsewhere. No style of the site, in the site's stylesheet, in a page's `<style>` or in a
 * `style` attribute, has an `@import` of an external address or a `url(...)` of one; a `data:` URL in a `url(...)`
 * carries its content in the style itself and loads nothing. Whatever the pages run, embed or are styled by comes from
 * the site itself, so no third party can change it.
 *
 * Content is not code or style: an `<a>` may link elsewhere, and an `<img>` may show an image from elsewhere, such as the
 * CI status badge.
 *
 * The pages and the styles are read by their shape, with regular expressions: no HTML or CSS parser is on the test
 * classpath. The check guards against a load from another origin added by mistake, not against one written to escape
 * it. The test starts no build and needs no network.
 */
class ProjectSiteSecurityNonFunctionalTest {

    // The addresses that `@import` rules of [css] name, quoted or in `url(...)`; a quoted address may follow `@import`
    // with no white space between them.
    private fun imports(css: String): List<String> =
        //language=RegExp
        Regex("""(?i)@import(?:\s*(?=["'])|\s+)(?:url\(\s*)?(?:["']\s*)?([^"')\s;]+)""").findAll(css).map { it.groupValues[1] }.toList()

    // The addresses that the `url(...)` values of [css] name, quoted or not. The lookbehind matches `url(` only as a whole
    // name, so a longer name ending in `url(` does not count.
    private fun urls(css: String): List<String> =
        //language=RegExp
        Regex("""(?i)(?<![\w-])url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))""").findAll(css)
            .map { match -> match.groups.drop(1).firstNotNullOf { it?.value } }.toList()

    // The addresses of [css] that load from another origin: each external `@import`, and each external `url(...)` that
    // is not a `data:` URL.
    private fun externalLoads(css: String): List<String> =
        imports(css).filter(::isExternalAddress) +
            urls(css).filter { isExternalAddress(it) && !it.trimStart().startsWith("data:", ignoreCase = true) }

    // The CSS of [page]: the content of each of its `<style>` elements and the value of each `style` attribute.
    private fun stylesOf(page: String): List<String> =
        //language=RegExp
        Regex("""(?is)<style\b[^>]*>(.*?)</style>""").findAll(page).map { it.groupValues[1] }.toList() +
            attributeValues(page, "style")

    @JUnitTest
    fun `no page loads a script or a stylesheet from another origin`() {
        forEachProjectSitePage { name, text ->
            val scripts = openingTags(text, "script").flatMap { attributeValues(it, "src") }
            val loaded = openingTags(text, "link")
                .filter { tag ->
                    //language=RegExp
                    attributeValues(tag, "rel").flatMap { it.lowercase().split(Regex("""\s+""")) }.any { it in LOADING }
                }
                .flatMap { attributeValues(it, "href") }

            assertEquals(emptyList(), (scripts + loaded).filter(::isExternalAddress), "$name loads from elsewhere")
        }
    }

    @JUnitTest
    fun `no page embeds a frame or an object, or sets its base, from another origin`() {
        forEachProjectSitePage { name, text ->
            val embedded = EMBEDDING.flatMap { (element, attribute) ->
                openingTags(text, element).flatMap { attributeValues(it, attribute) }
            }

            assertEquals(emptyList(), embedded.filter(::isExternalAddress), "$name embeds from elsewhere")
        }
    }

    @JUnitTest
    fun `no page's style loads from another origin`() {
        forEachProjectSitePage { name, text ->
            assertEquals(emptyList(), stylesOf(text).flatMap(::externalLoads), "$name's style loads from elsewhere")
        }
    }

    @JUnitTest
    fun `the site's stylesheet loads nothing from another origin`() {
        assertEquals(emptyList(), externalLoads(readRepositoryFile("website/assets/styles.css")))
    }

    private companion object {
        // The `rel` values of a `<link>` that loads what the page runs or is styled by.
        val LOADING: Set<String> = setOf("stylesheet", "preload", "modulepreload", "import")

        // Each element that embeds a document, an object or a base address, with the attribute that names it.
        val EMBEDDING: List<Pair<String, String>> =
            listOf("iframe" to "src", "frame" to "src", "object" to "data", "embed" to "src", "base" to "href")
    }
}
