package com.spartanlabs.testing.support.buildlogic

/**
 * A small reader of a version catalog file's tables: each `[table]` holds its `key = value` lines, a value either a
 * quoted string or an inline table of quoted strings. Comments and blank lines are skipped. It reads what this
 * repository's two catalog files use and nothing more.
 *
 * @param text the catalog file's text.
 * @throws IllegalStateException if a `key = value` line stands before the first table header.
 * @throws IndexOutOfBoundsException if a non-blank line that is neither a comment nor a table header holds no `=`.
 */
internal class CatalogFile(text: String) {

    /** Each table's raw values by key, in file order, as read-only maps. */
    val tables: Map<String, Map<String, String>> = buildMap {
        var current: MutableMap<String, String>? = null
        text.lineSequence().map { it.trim() }.filter { it.isNotEmpty() && !it.startsWith("#") }.forEach { line ->
            val header = TABLE_HEADER.matchEntire(line)
            if (header != null) {
                current = linkedMapOf<String, String>().also { put(header.groupValues[1], it) }
            } else {
                val (key, value) = line.split("=", limit = 2).map { it.trim() }
                checkNotNull(current) { "A value outside a table: $line" }[key] = value
            }
        }
    }

    /**
     * The entries of [table], each an inline table parsed into its keys and unquoted values.
     *
     * @param table the table's name, for example `plugins`.
     * @return the entries by alias; empty when the table is absent.
     * @throws IndexOutOfBoundsException if a value of [table] is not an inline table of `key = value` fields, as the
     *   plain strings of `versions` are not.
     */
    fun entries(table: String): Map<String, Map<String, String>> =
        tables[table].orEmpty().mapValues { (_, value) -> inlineTable(value) }

    /**
     * The unquoted string values of [table].
     *
     * @param table the table's name, for example `versions`.
     * @return the values by key; empty when the table is absent.
     */
    fun strings(table: String): Map<String, String> = tables[table].orEmpty().mapValues { (_, value) -> unquoted(value) }

    private companion object {
        //language=RegExp
        val TABLE_HEADER = Regex("""\[([A-Za-z0-9_.-]+)]""")

        fun unquoted(value: String): String = value.removeSurrounding("\"")

        fun inlineTable(value: String): Map<String, String> =
            value.trim().removePrefix("{").removeSuffix("}").split(",").map { it.trim() }.filter { it.isNotEmpty() }
                .associate { field ->
                    val (key, fieldValue) = field.split("=", limit = 2).map { it.trim() }
                    key to unquoted(fieldValue)
                }
    }
}
