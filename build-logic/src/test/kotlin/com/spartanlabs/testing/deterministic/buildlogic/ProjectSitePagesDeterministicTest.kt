package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.attributeValues
import com.spartanlabs.testing.support.buildlogic.isExternalAddress
import com.spartanlabs.testing.support.buildlogic.isPublishedPath
import com.spartanlabs.testing.support.buildlogic.openingTags
import com.spartanlabs.testing.support.buildlogic.sitePath
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the readers and the link rules the project site's tests share, each as a table of inputs and the
 * output each gives: the values of an attribute however HTML writes it, the opening tags of an element, whether an
 * address can lead off the site, a link's path under the site's root, and whether the published site holds a path. The
 * tests read no file: sets of paths stand in for the site's files.
 */
class ProjectSitePagesDeterministicTest {

    @JUnitTest
    fun `an attribute's value is read in any case, with white space around the equals sign, quoted either way or not at all`() {
        listOf(
            """<a href="x">""" to listOf("x"),
            """<a HREF="x">""" to listOf("x"),
            """<a Href = "x">""" to listOf("x"),
            """<a href='x'>""" to listOf("x"),
            """<a href=x>""" to listOf("x"),
            """<a href=x y>""" to listOf("x"),
            """<a href="">""" to listOf(""),
            """<a href="1"><a href="2">""" to listOf("1", "2"),
            """<a href="x" HREF='y'>""" to listOf("x", "y"),
        ).forEach { (text, values) -> assertEquals(values, attributeValues(text, "href"), text) }
    }

    @JUnitTest
    fun `an attribute's name is matched whole`() {
        listOf(
            Triple("""<div data-id="a" id="b">""", "id", listOf("b")),
            Triple("""<button aria-label="a">""", "label", emptyList<String>()),
            Triple("""<a hreflang="en" href="x">""", "href", listOf("x")),
            Triple("""<use xlink:href="#i">""", "href", listOf("#i")),
            Triple("""<input disabled>""", "disabled", emptyList<String>()),
            Triple("""<p>""", "href", emptyList<String>()),
        ).forEach { (text, name, values) -> assertEquals(values, attributeValues(text, name), "$name of $text") }
    }

    @JUnitTest
    fun `a quoted value is read whole, with the characters that end an unquoted one`() {
        listOf(
            Triple("""<img alt="a > b">""", "alt", "a > b"),
            Triple("""<img alt="a = b">""", "alt", "a = b"),
            Triple("""<a title="it's">""", "title", "it's"),
            Triple("""<a title='say "hi"'>""", "title", "say \"hi\""),
        ).forEach { (text, name, value) -> assertEquals(listOf(value), attributeValues(text, name), "$name of $text") }
    }

    @JUnitTest
    fun `the opening tags of an element are found whole, in any case, past a quoted greater-than sign`() {
        listOf(
            Triple("""<meta a="1"><meta b="2">""", "meta", listOf("""<meta a="1">""", """<meta b="2">""")),
            Triple("""<META charset="utf-8">""", "meta", listOf("""<META charset="utf-8">""")),
            Triple("""<meta content="a > b">""", "meta", listOf("""<meta content="a > b">""")),
            Triple("""<meta content='a > b'>""", "meta", listOf("""<meta content='a > b'>""")),
            Triple("<meta\nname=\"x\">", "meta", listOf("<meta\nname=\"x\">")),
            Triple("""<meta/>""", "meta", listOf("""<meta/>""")),
            Triple("""<link rel="icon"><linkx>""", "link", listOf("""<link rel="icon">""")),
            Triple("""<metadata>""", "meta", emptyList<String>()),
            Triple("""<meta-data x="1">""", "meta", emptyList<String>()),
            Triple("""</meta>""", "meta", emptyList<String>()),
            Triple("""<p>""", "meta", emptyList<String>()),
        ).forEach { (text, name, tags) -> assertEquals(tags, openingTags(text, name), "$name in $text") }
    }

    @JUnitTest
    fun `an address with a scheme, or relative to the scheme, is external, and a path is not`() {
        listOf(
            "https://example.org/" to true,
            "HTTPS://EXAMPLE.ORG/" to true,
            "mailto:someone@example.org" to true,
            "data:image/svg+xml,x" to true,
            "//cdn.example.org/x.js" to true,
            " https://example.org/" to true,
            "assets/styles.css" to false,
            "/SpartanLabsBuildFramework/" to false,
            "#modules" to false,
            "api/" to false,
            "assets/a:b.png" to false,
            "1http://example.org/" to false,
            "" to false,
        ).forEach { (target, external) -> assertEquals(external, isExternalAddress(target), "'$target'") }
    }

    @JUnitTest
    fun `a link becomes its path under the site's root, or null when it leaves the site`() {
        listOf(
            "assets/styles.css" to "assets/styles.css",
            "index.html" to "index.html",
            "" to "index.html",
            "api/" to "api/index.html",
            "api" to "api",
            "page.html#part" to "page.html",
            "page.html?x=1" to "page.html",
            "api/?q=1#top" to "api/index.html",
            "a#b?c" to "a",
            "/SpartanLabsBuildFramework/" to "index.html",
            "/SpartanLabsBuildFramework/assets/styles.css" to "assets/styles.css",
            "/SpartanLabsBuildFramework/api/" to "api/index.html",
            "/other/x" to null,
            "/" to null,
        ).forEach { (target, path) -> assertEquals(path, sitePath(target, "/SpartanLabsBuildFramework/"), "'$target'") }
    }

    @JUnitTest
    fun `the published site holds the site's files but its README, the brand files and the reference's index pages`() {
        // The stand-in for `website/` holds the two paths with a `..` segment, so only the rule for `..` keeps them out.
        val siteFiles =
            setOf("index.html", "404.html", "assets/styles.css", "README.md", "api/x.html", "../build.gradle.kts", "assets/../README.md")
        val brandFiles = setOf("logo.png")
        val rendering = setOf("build-base", "markers-core")

        listOf(
            "index.html" to true,
            "assets/styles.css" to true,
            "missing.html" to false,
            "README.md" to false,
            "assets/brand/logo.png" to true,
            "assets/brand/other.png" to false,
            "api/index.html" to true,
            "api/build-base/index.html" to true,
            "api/build-jvm-library/index.html" to false,
            "api/build-base/com/example/index.html" to false,
            "api/x.html" to false,
            "../build.gradle.kts" to false,
            "assets/../README.md" to false,
        ).forEach { (path, held) ->
            assertEquals(held, isPublishedPath(path, rendering, siteFiles::contains, brandFiles::contains), path)
        }
    }
}
