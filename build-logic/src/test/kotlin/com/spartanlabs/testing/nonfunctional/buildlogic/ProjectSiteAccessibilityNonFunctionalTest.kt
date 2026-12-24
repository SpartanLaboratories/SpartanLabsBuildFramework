package com.spartanlabs.testing.nonfunctional.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.attributeValues
import com.spartanlabs.testing.support.buildlogic.forEachProjectSitePage
import com.spartanlabs.testing.support.buildlogic.openingTags
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the accessibility basics of the project site's hand-written pages, the `.html` files of
 * `website/`: each page declares its language on `<html lang="...">`, by the attribute `lang` itself, not `xml:lang` or
 * `data-lang`, has exactly one `<main>` and at least one heading;
 * every `<img>` has an `alt` attribute, empty for a decorative image; every `<button>` has an accessible name, from its
 * text that is not `aria-hidden` and not only white space (an entity such as `&nbsp;` included), its `aria-label`, or
 * the text of the elements its `aria-labelledby` names, each of which is on the page; every id an `aria-controls` names
 * is on the same page; each page has a viewport meta of the device's width that leaves zoom on; and the stylesheet lets
 * the header's brand shrink on a phone's width, so the menu button stays on screen, and underlines the links in the
 * hero's lede, which their colour alone does not set apart from its text.
 *
 * The test starts no build and needs no network.
 */
class ProjectSiteAccessibilityNonFunctionalTest {

    //region reading a page
    // The text of [html] that a screen reader reads: without the elements marked aria-hidden="true", without the tags,
    // and with each entity that stands for white space read as a space.
    private fun spokenText(html: String): String = html
        // An element whose opening tag holds aria-hidden="true", up to the closing tag of the same name, by the
        // backreference \1.
        //language=RegExp
        .replace(Regex("""(?is)<([a-z][\w-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*?\baria-hidden\s*=\s*["']?true["']?[^>]*>.*?</\1\s*>"""), " ")
        //language=RegExp
        .replace(Regex("""<[^>]*>"""), " ")
        // The named and numbered entities of the space characters: the spaces of each width, the zero-width ones, the
        // tab, the line feed and the carriage return.
        //language=RegExp
        .replace(Regex("""(?i)&(nbsp|ensp|emsp|thinsp|hairsp|zwsp|zwnj|zwj|#0*(9|10|13|32|160|8203)|#x0*(9|a|d|20|a0|200b));"""), " ")

    // The content of the element of [text] that carries the id [id], from its opening tag to the first closing tag of
    // its name; null when no element carries it.
    private fun contentOf(text: String, id: String): String? {
        // Each opening tag, its name captured, quoted values read whole; the first that carries the id is the element.
        //language=RegExp
        val tag = Regex("""<([a-zA-Z][\w-]*)(?:[^>"']|"[^"]*"|'[^']*')*>""").findAll(text)
            .firstOrNull { id in attributeValues(it.value, "id") } ?: return null
        return text.substring(tag.range.last + 1).substringBefore("</${tag.groupValues[1]}")
    }
    //endregion

    //region the pages
    @JUnitTest
    fun `each page declares its language and has exactly one main element`() {
        forEachProjectSitePage { name, text ->
            // The attribute `lang` whole: not preceded by a word character, a colon or a hyphen, so `xml:lang` and
            // `data-lang` do not count.
            //language=RegExp
            val lang = Regex("""(?i)(?<![\w:-])lang\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))""")
                .find(openingTags(text, "html").firstOrNull().orEmpty())?.groups?.drop(1)?.firstNotNullOfOrNull { it?.value }
            assertTrue(!lang.isNullOrBlank(), "$name: <html> has no lang value")
            //language=RegExp
            assertEquals(1, Regex("""<main\b""").findAll(text).count(), "$name: not exactly one <main>")
        }
    }

    @JUnitTest
    fun `each page has at least one heading`() {
        forEachProjectSitePage { name, text ->
            //language=RegExp
            assertTrue(Regex("""<h[1-6]\b""").containsMatchIn(text), "$name: no heading")
        }
    }

    @JUnitTest
    fun `every image has an alt attribute`() {
        forEachProjectSitePage { name, text ->
            openingTags(text, "img").forEach { image ->
                assertTrue(attributeValues(image, "alt").isNotEmpty(), "$name: an image has no alt: $image")
            }
        }
    }

    @JUnitTest
    fun `every button has an accessible name`() {
        forEachProjectSitePage { name, text ->
            // Each button: its attributes, and its content, across lines, up to the first closing tag.
            //language=RegExp
            Regex("""(?s)<button\b([^>]*)>(.*?)</button>""").findAll(text).forEach { button ->
                val attributes = button.groupValues[1]
                val labelledBy = attributeValues(attributes, "aria-labelledby")
                    //language=RegExp
                    .flatMap { it.trim().split(Regex("""\s+""")) }.filter { it.isNotEmpty() }
                    .map { id -> assertNotNull(contentOf(text, id), "$name: aria-labelledby names $id, which no element has") }
                assertTrue(
                    labelledBy.isEmpty() || labelledBy.any { spokenText(it).isNotBlank() },
                    "$name: the elements a button's aria-labelledby names have no text: <button$attributes>",
                )
                val label = attributeValues(attributes, "aria-label").any { it.isNotBlank() }
                val content = spokenText(button.groupValues[2]).isNotBlank()
                assertTrue(
                    labelledBy.isNotEmpty() || label || content,
                    "$name: a button has no accessible name: <button$attributes>",
                )
            }
        }
    }

    @JUnitTest
    fun `every id an aria-controls names is on the same page`() {
        forEachProjectSitePage { name, text ->
            val ids = attributeValues(text, "id").toSet()
            attributeValues(text, "aria-controls")
                //language=RegExp
                .flatMap { it.trim().split(Regex("""\s+""")) }
                .filter { it.isNotEmpty() }
                .forEach { id -> assertTrue(id in ids, "$name: aria-controls names $id, which no element has") }
        }
    }

    @JUnitTest
    fun `each page has a viewport of the device's width that leaves zoom on`() {
        forEachProjectSitePage { name, text ->
            val viewports = openingTags(text, "meta")
                .filter { tag -> attributeValues(tag, "name").any { it.lowercase() == "viewport" } }
                .flatMap { attributeValues(it, "content") }.map { it.lowercase().replace(" ", "") }
            assertEquals(1, viewports.size, "$name: the viewport metas $viewports")
            val content = viewports.single()
            assertTrue("width=device-width" in content.split(','), "$name: viewport $content")
            //language=RegExp
            assertTrue(!Regex("""user-scalable=(no|0)\b""").containsMatchIn(content), "$name: viewport $content turns zoom off")
            //language=RegExp
            val maximum = Regex("""maximum-scale=([\d.]+)""").find(content)?.groupValues?.get(1)?.toDouble()
            // WCAG 2.2 success criterion 1.4.4 asks that text can be resized to 200%, so a maximum scale holds at least 2.
            assertTrue(maximum == null || maximum >= 2, "$name: viewport $content limits zoom")
        }
    }
    //endregion

    //region the stylesheet
    @JUnitTest
    fun `the stylesheet lets the header's brand shrink at a phone's width, so the menu button stays on screen`() {
        // A Windows checkout may end lines with CRLF; the carriage returns go, so the patterns see LF alone.
        val styles = readRepositoryFile("website/assets/styles.css").replace("\r", "")
        // Each `@media (max-width: <n>px)` block that applies at a 375px screen, up to its closing brace at the start of
        // a line.
        //language=RegExp
        val narrow = Regex("""(?m)^@media \(max-width: (\d+)px\) \{\n""").findAll(styles)
            .filter { it.groupValues[1].toInt() >= PHONE_WIDTH }
            .map { styles.substring(it.range.last + 1).substringBefore("\n}") }.toList()
        // The declarations of [selector]'s rule in those blocks.
        fun rule(selector: String): List<String> = narrow.flatMap { block ->
            //language=RegExp
            Regex("""(?m)^\s*${Regex.escape(selector)}\s*\{([^}]*)\}""").findAll(block)
                .flatMap { it.groupValues[1].split(';').map { declaration -> declaration.trim() } }
        }

        assertTrue("min-width: 0" in rule(".brand"), "no narrow-screen rule lets .brand shrink: ${rule(".brand")}")
        assertTrue("flex: none" in rule(".nav-toggle"), "no narrow-screen rule keeps .nav-toggle whole: ${rule(".nav-toggle")}")
    }

    @JUnitTest
    fun `the stylesheet underlines the links in the hero's lede`() {
        val page = readRepositoryFile("website/index.html")
        // Each element whose class list holds `lede`, by its opening tag, with its content up to its closing tag.
        //language=RegExp
        val ledes = Regex("""<([a-z][\w-]*)\b[^>]*>""").findAll(page)
            .filter { tag -> attributeValues(tag.value, "class").any { "lede" in it.split(' ') } }
            .map { tag -> page.substring(tag.range.last + 1).substringBefore("</${tag.groupValues[1]}>") }.toList()
        assertTrue(ledes.any { openingTags(it, "a").isNotEmpty() }, "index.html has no .lede element with a link")

        //language=RegExp
        val styles = readRepositoryFile("website/assets/styles.css").replace(Regex("""(?s)/\*.*?\*/"""), " ")
        // The text-decoration of each rule of the lede's links, in the sheet's order, one inside an @media block
        // included: a rule is its selectors, up to the brace, and its declarations. The last one wins.
        //language=RegExp
        val decorations = Regex("""([^{}]+)\{([^{}]*)\}""").findAll(styles)
            .filter { rule -> rule.groupValues[1].split(',').any { " ${it.trim()}".endsWith(" .lede a") } }
            .flatMap { rule -> rule.groupValues[2].split(';').map { it.substringBefore(':').trim() to it.substringAfter(':').trim() } }
            .filter { (property, _) -> property == "text-decoration" }.map { (_, value) -> value }.toList()

        // WCAG 2.2 success criterion 1.4.1 asks for a cue other than colour.
        assertEquals("underline", decorations.lastOrNull(), "the text-decoration of .lede a, rule by rule: $decorations")
    }
    //endregion

    private companion object {
        // The width of a common phone's screen, in CSS pixels.
        const val PHONE_WIDTH: Int = 375
    }
}
