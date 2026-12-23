package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.aggregateModules
import com.spartanlabs.testing.support.buildlogic.attributeValues
import com.spartanlabs.testing.support.buildlogic.forEachProjectSitePage
import com.spartanlabs.testing.support.buildlogic.isExternalAddress
import com.spartanlabs.testing.support.buildlogic.isPublishedPath
import com.spartanlabs.testing.support.buildlogic.openingTags
import com.spartanlabs.testing.support.buildlogic.projectSitePages
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.renderingModules
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
import com.spartanlabs.testing.support.buildlogic.sitePath
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the project site's pages, the `.html` files of `website/`: every relative `href`, `src` and `srcset`
 * entry, every absolute path of the not-found page, every link to the site's own address and every URL of a URL-bearing
 * meta (`og:image`, for example) names something the published site holds (a file of `website/` other than its README,
 * a file of `docs/brand/` under `assets/brand/`, `api/`, and `api/<module>/` only for a module of the root Dokka
 * aggregate that renders pages); a URL-bearing meta names the site's own address; the not-found page links by absolute
 * paths only; every in-page link has its target on the same page; each page loads the site's stylesheet, the landing
 * page loads the site's script, and the elements that script looks up by class or id are on the landing page; the
 * landing page links the API reference of the modules that render pages and of no other, names no version, and has the
 * site's address as its canonical link and its `og:url`; and the files that name the site's address name this
 * repository's. An attribute is read however HTML allows it to be written: in any case, with white space around its
 * `=`, and quoted either way or not at all.
 *
 * A module renders pages when its API dump lists a public declaration: each member of the aggregate applies explicit API
 * mode and the binary-compatibility validator, so a member with an empty dump has nothing to document. The pages are read
 * by their shape, with regular expressions: no HTML parser is on the test classpath. The test starts no build. The
 * readers and the link rules it uses have their own tables in `ProjectSitePagesDeterministicTest`.
 */
class ProjectSiteGatingTest {

    //region reading the pages
    // The modules of the root Dokka aggregate, and those of them that render pages.
    private val aggregate: List<String> = aggregateModules()
    private val rendering: Set<String> = renderingModules()

    // The property or name of a meta whose content is a URL the site serves, in lower case.
    private val urlMetas: Set<String> =
        setOf("og:url", "og:image", "og:image:url", "og:image:secure_url", "og:audio", "og:video", "twitter:image")

    // The URLs of a page's URL-bearing metas.
    private fun metaUrls(text: String): List<String> = openingTags(text, "meta")
        .filter { tag -> (attributeValues(tag, "property") + attributeValues(tag, "name")).any { it.lowercase() in urlMetas } }
        .flatMap { attributeValues(it, "content") }

    // Every target of a page: each href and src, each URL of a srcset (the text of an entry before its descriptor), and
    // the URL of each URL-bearing meta. A link to the site's own address is turned into its absolute path.
    private fun targets(text: String): List<String> =
        (attributeValues(text, "href") + attributeValues(text, "src") +
            attributeValues(text, "srcset").flatMap { set -> set.split(',').map { it.trim().substringBefore(' ') } } +
            metaUrls(text))
            .map { if (it.startsWith(SITE_ADDRESS)) SITE_ROOT + it.removePrefix(SITE_ADDRESS) else it }

    // The class names that the elements of a page carry.
    private fun classNames(text: String): Set<String> =
        //language=RegExp
        attributeValues(text, "class").flatMap { it.trim().split(Regex("""\s+""")) }.toSet()

    // The tags of the element [element] of [text] whose `rel` lists [rel].
    private fun withRel(text: String, element: String, rel: String): List<String> = openingTags(text, element)
        //language=RegExp
        .filter { tag -> attributeValues(tag, "rel").any { value -> rel in value.lowercase().split(Regex("""\s+""")) } }

    // Whether `base/relative` is a file whose name matches in case: GitHub Pages serves from a case-sensitive file system,
    // and the checkout of a developer may not be one.
    private fun isFileOfExactCase(base: File, relative: String): Boolean =
        // The canonical path has the case on disk; on Windows its backslashes become slashes for the suffix check.
        base.resolve(relative).let { file -> file.isFile && file.canonicalPath.replace('\\', '/').endsWith("/$relative") }

    // Whether the published site holds [path], a path under its root as `sitePath` gives it, a file of `website/` or of
    // `docs/brand/` only when its name matches in case.
    private fun published(path: String): Boolean = isPublishedPath(
        path,
        rendering,
        isSiteFile = { isFileOfExactCase(repositoryRoot.resolve("website"), it) },
        isBrandFile = { isFileOfExactCase(repositoryRoot.resolve("docs/brand"), it) },
    )
    //endregion

    //region relative links and sources
    @JUnitTest
    fun `the aggregate has members and some render pages`() {
        assertTrue(aggregate.isNotEmpty(), "the root script lists no dokka(project(...))")
        assertTrue(rendering.isNotEmpty(), "no member of $aggregate has an API dump")
    }

    @JUnitTest
    fun `every relative link and source names something the published site holds`() {
        forEachProjectSitePage { name, text ->
            targets(text)
                .filterNot { it.isEmpty() || it.startsWith("#") || isExternalAddress(it) }
                .forEach { target ->
                    val path = assertNotNull(sitePath(target, SITE_ROOT), "$name: $target is outside the site")
                    assertTrue(published(path), "$name: $target is not in the published site")
                }
        }
    }

    @JUnitTest
    fun `the not-found page links by absolute paths, because it is served from any depth`() {
        val text = projectSitePages().getValue("404.html")
        val links = targets(text).filterNot { it.startsWith("#") || isExternalAddress(it) }

        assertTrue(links.isNotEmpty())
        assertEquals(emptyList(), links.filterNot { it.startsWith(SITE_ROOT) })
    }
    //endregion

    //region the site's address, stylesheet and script
    @JUnitTest
    fun `every URL-bearing meta names the site's own address`() {
        forEachProjectSitePage { name, text ->
            metaUrls(text).forEach { url -> assertTrue(url.startsWith(SITE_ADDRESS), "$name: a meta names $url") }
        }
    }

    @JUnitTest
    fun `each page loads the site's stylesheet, and the landing page loads the site's script`() {
        forEachProjectSitePage { name, text ->
            val sheets = withRel(text, "link", "stylesheet").flatMap { attributeValues(it, "href") }.map { sitePath(it, SITE_ROOT) }
            assertTrue("assets/styles.css" in sheets, "$name loads the stylesheets $sheets")
        }
        val scripts = openingTags(projectSitePages().getValue("index.html"), "script")
            .flatMap { attributeValues(it, "src") }.map { sitePath(it, SITE_ROOT) }
        assertTrue("assets/site.js" in scripts, "index.html loads the scripts $scripts")
    }

    @JUnitTest
    fun `the elements the site's script looks up are on the landing page`() {
        val script = readRepositoryFile("website/assets/site.js")
        val index = projectSitePages().getValue("index.html")
        // The lookups of one element by a literal class or id: `document.querySelector(".theme-toggle")`,
        // `document.getElementById("site-nav")`.
        //language=RegExp
        val classes = Regex("""document\.querySelector\("\.([\w-]+)"\)""").findAll(script).map { it.groupValues[1] }.toSet()
        //language=RegExp
        val ids = Regex("""document\.getElementById\("([\w-]+)"\)""").findAll(script).map { it.groupValues[1] }.toSet()

        assertTrue(classes.isNotEmpty() && ids.isNotEmpty(), "site.js looks up the classes $classes and the ids $ids")
        assertEquals(emptySet(), classes - classNames(index), "classes site.js looks up that index.html does not carry")
        assertEquals(emptySet(), ids - attributeValues(index, "id").toSet(), "ids site.js looks up that index.html lacks")
    }

    @JUnitTest
    fun `the landing page's canonical link and og url are the site's address`() {
        val index = projectSitePages().getValue("index.html")
        val ogUrls = openingTags(index, "meta")
            .filter { tag -> attributeValues(tag, "property").any { it.lowercase() == "og:url" } }
            .flatMap { attributeValues(it, "content") }

        assertEquals(listOf(SITE_ADDRESS), withRel(index, "link", "canonical").flatMap { attributeValues(it, "href") })
        assertEquals(listOf(SITE_ADDRESS), ogUrls)
    }
    //endregion

    //region in-page links and the API reference's links
    @JUnitTest
    fun `every in-page link has its target on the same page`() {
        forEachProjectSitePage { name, text ->
            val ids = attributeValues(text, "id").toSet()
            attributeValues(text, "href").filter { it.startsWith("#") && it.length > 1 }.forEach { link ->
                assertTrue(link.removePrefix("#") in ids, "$name: $link has no element with that id")
            }
        }
    }

    @JUnitTest
    fun `the landing page links the API reference of the modules that render pages and of no other`() {
        val links = targets(projectSitePages().getValue("index.html")).map { it.removePrefix(SITE_ROOT) }
            .filter { it.startsWith("api/") }.toSet()

        assertEquals(setOf("api/") + rendering.map { "api/$it/" }, links)
    }
    //endregion

    //region what the pages name
    @JUnitTest
    fun `the landing page names no version`() {
        // The icons' path data holds digits that read as a version, so the text is read without the svg elements.
        //language=RegExp
        val text = projectSitePages().getValue("index.html").replace(Regex("(?s)<svg\\b.*?</svg>"), "")

        //language=RegExp
        assertNull(Regex("""\d+\.\d+\.\d+""").find(text)?.value, "the page names a version")
        assertFalse("SNAPSHOT" in text)
    }

    @JUnitTest
    fun `the files that name the site's address name this repository's`() {
        val files = listOf("index.html", "404.html", "robots.txt", "sitemap.xml")
            // A Windows checkout may end lines with CRLF; the carriage returns go, so the patterns see LF alone.
            .associateWith { readRepositoryFile("website/$it").replace("\r", "") }
        // The first path segment after the host is the repository: it ends at a slash, a quote, white space or a `<`.
        //language=RegExp
        val address = Regex("""https://spartanlaboratories\.github\.io/([^/"\s<]+)/""")

        files.forEach { (name, text) ->
            assertFalse("bottools" in text.lowercase(), "$name names another repository")
            address.findAll(text).forEach { assertEquals(REPOSITORY, it.groupValues[1], "$name names another site") }
        }
        assertEquals(
            listOf(SITE_ADDRESS, "${SITE_ADDRESS}api/"),
            //language=RegExp
            Regex("<loc>([^<]+)</loc>").findAll(files.getValue("sitemap.xml")).map { it.groupValues[1] }.toList(),
        )
        assertTrue("Sitemap: ${SITE_ADDRESS}sitemap.xml" in files.getValue("robots.txt").lines())
    }
    //endregion

    private companion object {
        const val REPOSITORY: String = "SpartanLabsBuildFramework"
        const val SITE_ROOT: String = "/$REPOSITORY/"
        const val SITE_ADDRESS: String = "https://spartanlaboratories.github.io/$REPOSITORY/"
    }
}
