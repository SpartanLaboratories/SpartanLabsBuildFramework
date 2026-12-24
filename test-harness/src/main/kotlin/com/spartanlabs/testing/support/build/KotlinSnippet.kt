package com.spartanlabs.testing.support.build

/**
 * A Kotlin block of a Markdown document, as a README shows a script to its reader: the lines between an opening fence
 * of the language `kotlin`, `kt` or `kts` and its closing fence. An immutable value.
 *
 * @property line the number of the opening fence's line in the document, from 1.
 * @property heading the text of the nearest heading above the block, without its `#` signs; empty when there is none.
 * @property text the block's lines, each ending in `\n`, without the opening fence's indentation, so a block inside a
 *   list item reads as one outside it.
 * @throws IllegalArgumentException if [text] names its files and holds a line before the first name, or names one file
 *   twice; the message starts with `line <n>:`.
 */
public data class KotlinSnippet(val line: Int, val heading: String, val text: String) {

    /**
     * The scripts the block holds, by path, when it names their files. A line that is a comment of nothing but a path
     * ending in `.gradle.kts`, such as `// core/build.gradle.kts`, starts the script of that path, which ends at the
     * next such line or at the block's end, without the blank lines around it. In the block's order, as a read-only
     * map; empty when the block names no file.
     */
    public val scripts: Map<String, String> = scriptsOf(line, text.lines())

    /** The reader of a document's Kotlin blocks. */
    public companion object {
        private val LANGUAGES = setOf("kotlin", "kt", "kts")

        // A fence of three or more backticks. Group 1 is its indentation, group 2 its backticks and group 3 the
        // language, the first word after them. No backtick follows them, so a line of inline code is no fence.
        //language=RegExp
        private val FENCE = Regex("""( *)(`{3,})\s*([^\s`]*)[^`]*""")

        // A heading written with `#` signs; group 1 is its text, without the signs a heading may also end with.
        //language=RegExp
        private val HEADING = Regex("""#{1,6}\s+(.*?)(?:\s+#+)?\s*""")

        // A line that names the file of the script below it; group 1 is the path.
        //language=RegExp
        private val FILE_NAME = Regex("""//\s*(\S+\.gradle\.kts)\s*""")

        // The start of a line that opens a block of Kotlin in any spelling: after indentation, quote marks and list
        // markers, a fence of backticks or tildes and a word that holds `kotlin`, or is `kt` or `kts` with or without
        // `language-` before it, in any case, with or without the `{ .` of an attribute list before it.
        //language=RegExp
        private val LOOSE_FENCE =
            Regex("""(?i)[\s>*+\d.)-]*(?:`{3,}|~{3,})\s*\{?\s*\.?(?:[\w-]*kotlin|(?:language-)?kts?\b)""")

        /**
         * Reads the Kotlin blocks of a Markdown document, in its order. `\r\n` and `\n` line ends read alike. Blocks
         * of other languages are skipped, and a `#` line inside one is no heading. A fence of tildes and a heading
         * underlined with `=` or `-` are not recognised.
         *
         * @param markdown the document's text.
         * @return the blocks, as a read-only list, or a failure holding an [IllegalArgumentException] whose message
         *   starts with `line <n>:` when a block is not closed, or when a Kotlin block names its files and holds a line
         *   before the first name or names one file twice.
         */
        public fun parse(markdown: String): Result<List<KotlinSnippet>> = runCatching { read(markdown.lines()) }

        /**
         * Counts the lines of a Markdown document that look like the opening fence of a Kotlin block, the forms [parse]
         * does not read included: a fence of tildes, a block in a block quote, `Kotlin`, `kotlin,ignore`, `{ .kotlin }`,
         * `language-kotlin`, `gradle-kotlin-dsl`, `kotlinscript`. A count above the number of blocks [parse] returns
         * therefore shows a block it left out. A Kotlin fence shown inside another block is counted too.
         *
         * @param markdown the document's text.
         * @return the number of such lines.
         */
        public fun looseCount(markdown: String): Int = markdown.lines().count { LOOSE_FENCE.matchesAt(it, 0) }

        private fun read(lines: List<String>): List<KotlinSnippet> {
            val snippets = mutableListOf<KotlinSnippet>()
            var heading = ""
            var index = 0
            while (index < lines.size) {
                val fence = FENCE.matchEntire(lines[index])
                if (fence == null) {
                    HEADING.matchEntire(lines[index])?.let { heading = it.groupValues[1] }
                    index++
                } else {
                    val (indentation, backticks, language) = fence.destructured
                    val end = (index + 1..lines.lastIndex).firstOrNull { closes(lines[it], backticks) }
                    requireNotNull(end) { "line ${index + 1}: the block is not closed" }
                    if (language in LANGUAGES) {
                        // Each line loses the opening fence's indentation, or as much of it as the line has.
                        val text = lines.subList(index + 1, end)
                            .joinToString("") { it.drop(it.commonPrefixWith(indentation).length) + "\n" }
                        snippets += KotlinSnippet(index + 1, heading, text)
                    }
                    index = end + 1
                }
            }
            return snippets
        }

        // A closing fence holds nothing but backticks, at least as many as the opening one.
        private fun closes(line: String, backticks: String): Boolean =
            line.trim().let { it.length >= backticks.length && it.all { character -> character == '`' } }

        private fun scriptsOf(line: Int, lines: List<String>): Map<String, String> {
            // Where each script starts: the index of the line that names its file, and the path.
            val starts = lines.withIndex().mapNotNull { (index, text) ->
                FILE_NAME.matchEntire(text)?.let { index to it.groupValues[1] }
            }
            if (starts.isEmpty()) return emptyMap()
            require(lines.take(starts.first().first).all(String::isBlank)) {
                "line $line: a block that names its files holds a line before the first name"
            }
            require(starts.distinctBy { it.second }.size == starts.size) { "line $line: a block names a file twice" }
            val ends = starts.drop(1).map { it.first } + lines.size
            return starts.zip(ends).associate { (start, end) ->
                val (index, path) = start
                path to script(lines.subList(index + 1, end))
            }
        }

        // A script's lines as a file holds them, without the blank lines around them.
        private fun script(lines: List<String>): String =
            lines.dropWhile(String::isBlank).dropLastWhile(String::isBlank).joinToString("") { "$it\n" }
    }
}
