package com.spartanlabs.testing.support.buildlogic

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
//endregion

/**
 * The project site's hand-written pages, the `.html` files of `website/`, as text by file name, in the order of their
 * names. Each carriage return is removed: a Windows checkout may end lines with CRLF, which the tests' patterns do not
 * match.
 *
 * @return the pages; empty when `website/` holds none.
 * @throws IllegalStateException if the system property `buildframework.repository.dir` is not set, as [repositoryRoot]
 *   says.
 * @throws java.io.IOException if a page cannot be read.
 */
internal fun projectSitePages(): Map<String, String> =
    repositoryRoot.resolve("website").listFiles { file -> file.isFile && file.extension == "html" }.orEmpty()
        // A Windows checkout may end lines with CRLF; the carriage returns go, so the patterns see LF alone.
        .sortedBy { it.name }.associate { it.name to it.readText().replace("\r", "") }

/**
 * Runs [check] on each page of [projectSitePages], after asserting that the site has its landing page and its not-found
 * page, so that an empty `website/` fails and is not passed vacuously.
 *
 * @param check what to assert about a page, given its file name and its text.
 */
internal fun forEachProjectSitePage(check: (name: String, text: String) -> Unit) {
    val pages = projectSitePages()

    assertTrue(pages.keys.containsAll(listOf("index.html", "404.html")), "website/ holds ${pages.keys}")
    pages.forEach { (name, text) -> check(name, text) }
}

/**
 * The value of each attribute called [name] in [text], in the order they occur, however it is written: the name in any
 * case, white space around the `=`, and the value in double quotes, in single quotes or unquoted, as HTML reads it. The
 * name is matched whole, so `data-id` does not count as `id` and `aria-label` does not count as `label`; a prefix
 * before a colon does count, so `xlink:href` is an `href`. An attribute written with no value has none to return and is
 * not listed.
 *
 * @param text the page's text, or one of its tags.
 * @param name the attribute's name, for example `href`.
 * @return the values; empty when there is none.
 */
internal fun attributeValues(text: String, name: String): List<String> =
    // The name, not preceded by a word character or a hyphen, then `=` and a double-quoted, single-quoted or bare value.
    //language=RegExp
    Regex("""(?<![\w-])${Regex.escape(name)}\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))""", RegexOption.IGNORE_CASE)
        .findAll(text).map { match -> match.groups.drop(1).firstNotNullOf { it?.value } }.toList()

/**
 * Each opening tag of the element called [name] in [text], from its `<` to its `>`, in the order they occur. The name is
 * matched in any case and whole, so `link` does not find `<linkx>`; a `>` inside a quoted attribute value does not end
 * the tag.
 *
 * @param text the page's text.
 * @param name the element's name, for example `meta`.
 * @return the tags; empty when there is none.
 */
internal fun openingTags(text: String, name: String): List<String> =
    // `<` and the name, not followed by a name character, then anything up to `>` but a quoted value, read whole.
    //language=RegExp
    Regex("""<${Regex.escape(name)}(?![\w-])(?:[^>"']|"[^"]*"|'[^']*')*>""", RegexOption.IGNORE_CASE)
        .findAll(text).map { it.value }.toList()

/**
 * Whether [target] is an address that can lead off the site: one with a scheme (`https:`, `mailto:`, `data:`), in any
 * case, or one relative to the scheme (`//host/...`). White space before it is passed over, as a browser passes it over.
 * A path with a colon after its first slash, such as `assets/a:b.png`, is not external, and neither is a scheme that
 * starts with a digit.
 *
 * @param target an `href`, a `src` or another URL as a page writes it.
 * @return true when the target is external.
 */
internal fun isExternalAddress(target: String): Boolean =
    // At the start, after any white space: a scheme, a letter and then letters, digits, `+`, `.` or `-` up to a `:`, or `//`.
    //language=RegExp
    Regex("""^\s*([a-zA-Z][a-zA-Z0-9+.-]*:|//)""").containsMatchIn(target)

/**
 * [target], a link or a source that is not external ([isExternalAddress]), as a path under the published site's root:
 * its query and fragment dropped, [siteRoot] removed from an absolute path under it, and the link of a folder, one that
 * ends in `/` or is empty, pointed at the folder's `index.html`. A folder named without its closing `/` is read as a file.
 *
 * @param target the link as the page writes it.
 * @param siteRoot the site's root as an absolute path, with a `/` at each end, for example `/SpartanLabsBuildFramework/`.
 * @return the path under the root; null for an absolute path outside [siteRoot], which leaves the site.
 */
internal fun sitePath(target: String, siteRoot: String): String? {
    val path = target.substringBefore('#').substringBefore('?')
    val relative = when {
        path.startsWith(siteRoot) -> path.removePrefix(siteRoot)
        path.startsWith("/") -> return null
        else -> path
    }
    return if (relative.isEmpty() || relative.endsWith("/")) "${relative}index.html" else relative
}

/**
 * Whether the published site holds [path], a path under its root as [sitePath] gives it. The site is `website/` without
 * its root `README.md`, the files of `docs/brand/` under `assets/brand/`, and the API reference under `api/`, of which
 * only `api/index.html` and the `api/<module>/index.html` of each module in [renderingModules] are known to be there. A
 * path with a `..` segment is never held, and nor is a deeper path under `api/` or a file of `website/api/`.
 *
 * @param path the path under the site's root.
 * @param renderingModules the modules whose pages the API reference holds.
 * @param isSiteFile whether `website/` holds a file at a path relative to it.
 * @param isBrandFile whether `docs/brand/` holds a file at a path relative to it.
 * @return true when the published site holds the path.
 */
internal fun isPublishedPath(
    path: String,
    renderingModules: Set<String>,
    isSiteFile: (String) -> Boolean,
    isBrandFile: (String) -> Boolean,
): Boolean = when {
    ".." in path.split('/') || path == "README.md" -> false
    path.startsWith("assets/brand/") -> isBrandFile(path.removePrefix("assets/brand/"))
    path == "api/index.html" -> true
    path.startsWith("api/") -> {
        //language=RegExp
        val module = Regex("""api/([^/]+)/index\.html""").matchEntire(path)?.groupValues?.get(1)
        module != null && module in renderingModules
    }
    else -> isSiteFile(path)
}

/**
 * The modules of the root Dokka aggregate, as the root script lists them. Only the exact text
 * `dokka(project(":<name>"))` is matched, for example `dokka(project(":build-base"))`.
 *
 * @return the modules' names, in the script's order; empty when it lists none.
 * @throws IllegalStateException if the system property `buildframework.repository.dir` is not set, as [repositoryRoot]
 *   says.
 * @throws java.io.FileNotFoundException if the root script does not exist.
 */
internal fun aggregateModules(): List<String> =
    //language=RegExp
    Regex("""dokka\(project\(":([^"]+)"\)\)""").findAll(readRepositoryFile("build.gradle.kts"))
        .map { it.groupValues[1] }.toList()

/**
 * The modules of [aggregateModules] that render pages in the API reference: a module renders pages when its API dump,
 * `<module>/api/<module>.api`, lists a declaration, and a module whose dump is blank, or that has none, has nothing to
 * document. The Pages workflow's assembly step applies the same rule to the real render.
 *
 * @return the modules' names.
 * @throws IllegalStateException as [aggregateModules] does.
 * @throws java.io.IOException if the root script or a dump cannot be read.
 */
internal fun renderingModules(): Set<String> = aggregateModules().filter { module ->
    repositoryRoot.resolve("$module/api/$module.api").let { dump -> dump.isFile && dump.readText().isNotBlank() }
}.toSet()
