package com.spartanlabs.testing.support.build

/**
 * A small reader of a version catalog file, in both forms this repository meets: the source form of
 * `gradle/libs.versions.toml`, a library written `{ module = "group:name", … }`, and the form Gradle generates for the
 * published catalog, a library written `{group = "…", name = "…", … }`. Both read to one shape: every alias normalised
 * as Gradle writes it ([normalized]), a library's `module` split into `group` and `name`, a version, where the entry
 * gives one, either `version` (a literal) or `version.ref` (a reference), every value an unquoted string. A bundle is
 * kept as written and only its alias is reported. Blank lines and lines that start with `#` are skipped, and `\r\n`
 * and `\n` line ends read alike. A comment after an entry is part of its value: it fails the parse in `versions`,
 * `libraries` and `plugins`, and is kept as written in `metadata` and `bundles`.
 *
 * It reads the tables `metadata`, `versions`, `libraries`, `bundles` and `plugins`, one entry per line: a quoted string
 * in `versions`, an inline table of quoted strings in `libraries` and `plugins`, whose values hold no comma. The forms
 * [parse] lists fail the parse; it is no check of the whole of TOML. An entry's quoted key is accepted, and its quotes
 * stay in the alias; the values of `metadata` and `bundles` are not checked. Immutable once parsed.
 */
public class CatalogToml private constructor(
    // Each table by name, in file order, holding its values as written by normalised alias; `metadata` by its keys.
    private val tables: Map<String, Map<String, String>>,
) {

    //region tables
    /** The names of the file's tables, in file order, `metadata` among them. */
    public val tableNames: List<String> = tables.keys.toList()

    /**
     * The `versions` table.
     *
     * @return each version by alias, as a read-only map; empty when the table is absent.
     */
    public fun versions(): Map<String, String> = table("versions").mapValues { (_, value) -> quoted(value) }

    /**
     * The `libraries` table, a library's `module` split into `group` and `name`.
     *
     * @return each library's fields (`group`, `name`, and `version` or `version.ref` where the entry gives one) by
     *   alias, as read-only maps; empty when the table is absent.
     */
    public fun libraries(): Map<String, Map<String, String>> =
        table("libraries").mapValues { (_, value) -> library(inlineTable(value)) }

    /**
     * The `plugins` table.
     *
     * @return each plugin's fields (`id`, and `version` or `version.ref` where the entry gives one) by alias, as
     *   read-only maps; empty when the table is absent.
     */
    public fun plugins(): Map<String, Map<String, String>> =
        table("plugins").mapValues { (_, value) -> inlineTable(value) }

    /**
     * Every alias of the tables `versions`, `libraries`, `bundles` and `plugins`, so an alias is found in whichever
     * table holds it.
     *
     * @return the normalised aliases, as a read-only set.
     */
    public fun aliases(): Set<String> = ENTRY_TABLES.flatMap { table(it).keys }.toSet()

    private fun table(name: String): Map<String, String> = tables[name].orEmpty()
    //endregion

    /** The factory of parsed catalog files, and Gradle's normalisation of an alias. */
    public companion object {
        //region constants
        private val TABLES = setOf("metadata", "versions", "libraries", "bundles", "plugins")

        private val ENTRY_TABLES = listOf("versions", "libraries", "bundles", "plugins")

        private val FIELDS = setOf("module", "group", "name", "id", "version", "version.ref")

        // A whole table header, [name]; group 1 is the name, which holds no closing bracket.
        //language=RegExp
        private val TABLE_HEADER = Regex("""\[([^\]]*)]""")

        // A quoted string with no escape sequences: a value with an escaped quote does not match, and is refused.
        //language=RegExp
        private val QUOTED = Regex(""""([^"]*)"""")
        //endregion

        //region factory and alias normalisation
        /**
         * Parses the text of a catalog file.
         *
         * @param text the file's text.
         * @return the parsed catalog, or a failure holding an [IllegalArgumentException] whose message starts with
         *   `line <n>:` when the text holds an entry before the first table, a table other than the five it reads, a
         *   line with no `=`, a version that is not a quoted string, a library or plugin that is not an inline table of
         *   quoted strings, a key of an inline table other than `module`, `group`, `name`, `id`, `version` and
         *   `version.ref`, a `module` that is not `group:name`, or two keys of one table that normalise to one alias.
         */
        public fun parse(text: String): Result<CatalogToml> = runCatching { CatalogToml(read(text)) }

        /**
         * An alias as Gradle writes it in a generated catalog, `_` and `.` written as `-`, so `build_base`,
         * `build.base` and `build-base` are one alias.
         *
         * @param alias the alias as a file writes it.
         * @return the normalised alias.
         */
        public fun normalized(alias: String): String = alias.replace('_', '-').replace('.', '-')
        //endregion

        //region reading and refusals
        private fun read(text: String): Map<String, Map<String, String>> {
            val tables = linkedMapOf<String, MutableMap<String, String>>()
            var current: MutableMap<String, String>? = null
            var currentName = ""
            text.split('\n').forEachIndexed { index, rawLine ->
                val number = index + 1
                // The text is split at \n alone, so a line that ends in CRLF still holds its carriage return.
                val line = rawLine.removeSuffix("\r").trim()
                val header = TABLE_HEADER.matchEntire(line)
                when {
                    line.isEmpty() || line.startsWith("#") -> Unit
                    header != null -> {
                        currentName = header.groupValues[1].trim()
                        require(currentName in TABLES) { "line $number: unknown table [$currentName]" }
                        current = tables.getOrPut(currentName) { linkedMapOf() }
                    }
                    else -> {
                        val table = requireNotNull(current) { "line $number: an entry before the first table: $line" }
                        require('=' in line) { "line $number: no '=' in: $line" }
                        // Split at the first '=' alone: the limit keeps any later '=', an inline table's, in the value.
                        val (key, value) = line.split("=", limit = 2).map { it.trim() }
                        // A metadata key is dotted, as in format.version, and is no alias: it is kept as written.
                        val alias = if (currentName == "metadata") key else normalized(key)
                        lineChecked(number) { checkValue(currentName, value) }
                        require(alias !in table) { "line $number: a second key of [$currentName] normalises to $alias" }
                        table[alias] = value
                    }
                }
            }
            return tables
        }

        // Rethrows a refusal of the value with the number of its line.
        private fun lineChecked(number: Int, check: () -> Unit): Unit =
            try {
                check()
            } catch (refusal: IllegalArgumentException) {
                throw IllegalArgumentException("line $number: ${refusal.message}", refusal)
            }

        private fun checkValue(table: String, value: String) {
            when (table) {
                "versions" -> quoted(value)
                "libraries" -> library(inlineTable(value))
                "plugins" -> inlineTable(value)
                // A bundle is kept as written, and metadata is not read.
                else -> Unit
            }
        }

        private fun quoted(value: String): String =
            requireNotNull(QUOTED.matchEntire(value)) { "not a quoted string: $value" }.groupValues[1]

        private fun inlineTable(value: String): Map<String, String> {
            require(value.startsWith("{") && value.endsWith("}")) { "not an inline table: $value" }
            return value.removePrefix("{").removeSuffix("}").split(",").map { it.trim() }.filter { it.isNotEmpty() }
                .associate { field ->
                    require('=' in field) { "no '=' in the field: $field" }
                    val (key, fieldValue) = field.split("=", limit = 2).map { it.trim() }
                    require(key in FIELDS) { "unknown key $key in: $value" }
                    key to quoted(fieldValue)
                }
        }

        private fun library(fields: Map<String, String>): Map<String, String> {
            val module = fields["module"] ?: return fields
            val parts = module.split(":")
            require(parts.size == 2 && parts.all { it.isNotEmpty() }) { "module is not group:name: $module" }
            return mapOf("group" to parts[0], "name" to parts[1]) + (fields - "module")
        }
        //endregion
    }
}
