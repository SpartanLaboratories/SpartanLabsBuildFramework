package com.spartanlabs.build.publishing

/**
 * A version a catalog's entry asks for. Immutable.
 *
 * @property table the table the entry stands in: `versions`, `libraries` or `plugins`.
 * @property alias the entry's alias.
 * @property version the version asked for, never empty.
 */
internal data class CatalogVersion(val table: String, val alias: String, val version: String)

/**
 * The reader of the version catalog Gradle writes, `libs.versions.toml`, the format a consumer's build receives. It
 * touches no Gradle type, keeps no state between calls and runs on the caller's thread.
 *
 * It is strict: each line has to match the one whole-line pattern of its table, `format.version = "1.1"` is required,
 * and lines end with `\n` alone: a table or an entry with a carriage return at its end is an unknown form. Empty lines
 * and lines that begin with `#` are skipped. Gradle's writer has few forms and does not escape strings, so a value with
 * a quotation mark, a backslash or a control character is an unknown form too, and none is misread.
 */
internal object CatalogReader {
    //region the forms of a line
    // A string as Gradle writes it, unescaped, between quotation marks. One that TOML would read differently from its
    // text, for a quotation mark, a backslash or a control character in it, does not match.
    //language=RegExp
    private const val TEXT = """"[^"\\\u0000-\u001F\u007F]*""""

    // A list with at least one string, as `reject` has it: ["1.4", "1.5"]. A repeated group here and below is
    // possessive, `*+`, since Java matches a greedy one by recursion and a list of thousands overflows the stack.
    //language=RegExp
    private const val LIST = """\[$TEXT(?:, $TEXT)*+]"""

    // One part of a rich version: strictly = "1.0", reject = ["1.1"] or rejectAll = true.
    //language=RegExp
    private const val PART = """(?:(?:strictly|prefer|require) = $TEXT|reject = $LIST|rejectAll = true)"""

    // A version, plain or rich: "1.0", or { strictly = "[1.0, 2.0[", prefer = "1.5" }.
    //language=RegExp
    private const val VERSION = """(?<version>$TEXT|\{ $PART(?:, $PART)*+ })"""

    // The alias at the head of an entry, letters, digits and hyphens.
    //language=RegExp
    private const val ALIAS = """(?<alias>[A-Za-z0-9-]+)"""

    // The end of a library's or a plugin's entry: a reference to an alias of [versions], or a version of its own.
    //language=RegExp
    private const val TAIL = """(?:version\.ref = $TEXT|version = $VERSION) }"""

    private const val METADATA = "metadata"
    private const val BUNDLES = "bundles"

    // The tables Gradle writes, each with the one form its lines have. The version is the group `version`.
    private val LINES = mapOf(
        // format.version = "1.1", the only format read here.
        //language=RegExp
        METADATA to Regex("""format\.version = "1\.1""""),
        // sample = "1.0", or sample = { require = "1.0", reject = ["1.1"] }.
        //language=RegExp
        "versions" to Regex("""$ALIAS = $VERSION"""),
        // sample-core = {group = "com.example", name = "core", version.ref = "sample" }.
        //language=RegExp
        "libraries" to Regex("""$ALIAS = \{group = $TEXT, name = $TEXT, $TAIL"""),
        // sample = ["sample-core", "sample-more"], or an empty list.
        //language=RegExp
        BUNDLES to Regex("""[A-Za-z0-9-]+ = \[(?:$TEXT(?:, $TEXT)*+)?]"""),
        // sample = {id = "com.example.sample", version = "1.0" }.
        //language=RegExp
        "plugins" to Regex("""$ALIAS = \{id = $TEXT, $TAIL"""),
    )

    // The versions a rich version rejects, matched whole: a range among them holds brackets of its own.
    //language=RegExp
    private val REJECTED = Regex("""reject = $LIST""")

    // A string's text, without its quotation marks.
    //language=RegExp
    private val QUOTED = Regex(""""([^"]*)"""")

    // What stands between the strict and the preferred version in the short form of a plain string.
    private const val STRICT_SEPARATOR = "!!"
    //endregion

    /**
     * Reads the versions the entries of a catalog ask for. A version an entry rejects is not one, an entry with
     * `version.ref` or with no version has none, and a plain string `a!!b` holds two, as Gradle reads it.
     *
     * @param text the file's content.
     * @return the versions, in the file's order, each once for an entry; or a failure that names the first line of an
     *   unknown form as `line N: unknown form: …`, or says that no format version is there.
     */
    fun read(text: String): Result<List<CatalogVersion>> = runCatching {
        var table: String? = null
        var formatSeen = false
        val versions = text.split('\n').flatMapIndexed { index, line ->
            fun unknown(): Nothing = throw IllegalArgumentException("line ${index + 1}: unknown form: $line")
            when {
                line.isEmpty() || line.startsWith("#") -> emptyList()
                line.startsWith("[") -> {
                    table = LINES.keys.firstOrNull { line == "[$it]" } ?: unknown()
                    emptyList()
                }
                else -> {
                    val name = table ?: unknown()
                    val match = LINES.getValue(name).matchEntire(line) ?: unknown()
                    if (name == METADATA) formatSeen = true
                    if (name == METADATA || name == BUNDLES) emptyList() else versionsOf(name, match)
                }
            }
        }
        require(formatSeen) { "no format.version under [metadata]" }
        versions
    }

    private fun versionsOf(table: String, match: MatchResult): List<CatalogVersion> {
        val written = match.groups["version"]?.value ?: return emptyList()
        val alias = requireNotNull(match.groups["alias"]).value
        val asked = QUOTED.findAll(written.replace(REJECTED, "")).map { it.groupValues[1] }
        // A consumer reads a plain string a!!b as strictly a, prefer b; a rich version's parts it takes as written.
        val parts =
            if (written.startsWith("{")) asked else asked.flatMap { it.split(STRICT_SEPARATOR).asSequence() }
        // Gradle writes version = "" for an entry that has none.
        return parts.filter(String::isNotEmpty).distinct().map { CatalogVersion(table, alias, it) }.toList()
    }
}
