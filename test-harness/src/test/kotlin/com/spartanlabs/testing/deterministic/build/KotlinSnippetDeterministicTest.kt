package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.KotlinSnippet
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the reader of a Markdown document's Kotlin blocks on literal text: a block with its line, the
 * heading above it and its text; the three names of the language, and other languages skipped with what they hold; a
 * block in a list item without its indentation; `\r\n` and `\n` read alike; a longer fence that holds a shorter one;
 * the scripts of a block that names its files; the documents it refuses, with the line and the reason; and the loose
 * count, which also sees the Kotlin fences the reader leaves out.
 */
class KotlinSnippetDeterministicTest {

    private fun read(vararg lines: String): List<KotlinSnippet> =
        KotlinSnippet.parse(lines.joinToString("\n")).getOrThrow()

    private fun assertRefused(line: Int, reason: String, vararg lines: String) {
        val failure = KotlinSnippet.parse(lines.joinToString("\n")).exceptionOrNull()

        assertIs<IllegalArgumentException>(failure)
        assertEquals("line $line: $reason", failure.message)
    }

    //region the blocks of a document
    @JUnitTest
    fun `a block is read with its line, the heading above it and its text`() {
        assertEquals(
            listOf(KotlinSnippet(4, "Use it", "val a = 1\n\nval b = 2\n")),
            read("# Title", "", "## Use it ##", "```kotlin", "val a = 1", "", "val b = 2", "```", "## After"),
        )
    }

    @JUnitTest
    fun `a block above every heading has an empty heading`() {
        assertEquals(listOf(KotlinSnippet(1, "", "a\n")), read("```kotlin", "a", "```"))
    }

    @JUnitTest
    fun `the language is kotlin, kt or kts, with or without words after it`() {
        listOf("```kotlin", "```kt", "``` kts", "```kotlin title=\"x\"").forEach { fence ->
            assertEquals(listOf(KotlinSnippet(1, "", "a\n")), read(fence, "a", "```"), fence)
        }
    }

    @JUnitTest
    fun `a block of another language or of none is skipped, and a comment in it is no heading`() {
        assertEquals(
            listOf(KotlinSnippet(9, "Real", "a\n")),
            read(
                "# Real", "```sh", "# not a heading", "```", "```", "b", "```", "text ```kotlin``` text",
                "```kotlin", "a", "```",
            ),
        )
    }

    @JUnitTest
    fun `a block in a list item loses the fence's indentation and no more`() {
        assertEquals(
            "a {\n    b\n}\nc\n",
            read("- item", "", "  ```kotlin", "  a {", "      b", "  }", "c", "  ```").single().text,
        )
    }

    @JUnitTest
    fun `both line ends read alike`() {
        val lines = listOf("# H", "```kotlin", "// a.gradle.kts", "a", "```", "")

        assertEquals(KotlinSnippet.parse(lines.joinToString("\n")), KotlinSnippet.parse(lines.joinToString("\r\n")))
    }

    @JUnitTest
    fun `a fence is closed by one at least as long`() {
        assertEquals(listOf(KotlinSnippet(1, "", "```\na\n```\n")), read("````kotlin", "```", "a", "```", "`````"))
    }

    @JUnitTest
    fun `a document without a Kotlin block has none`() {
        assertTrue(read("# Title", "text").isEmpty())
    }
    //endregion

    //region the scripts of a block
    @JUnitTest
    fun `a block that names its files holds a script for each, without the blank lines around it`() {
        val snippet = read(
            "```kotlin", "// settings.gradle.kts", "a", "", "b", "",
            "// core/build.gradle.kts", "", "c // d.gradle.kts", "```",
        ).single()

        assertEquals(
            listOf("settings.gradle.kts" to "a\n\nb\n", "core/build.gradle.kts" to "c // d.gradle.kts\n"),
            snippet.scripts.toList(),
        )
    }

    @JUnitTest
    fun `a block that names no file holds no script`() {
        assertEquals(emptyMap(), read("```kotlin", "// a comment about build.gradle.kts", "a", "```").single().scripts)
    }
    //endregion

    //region the loose count
    @JUnitTest
    fun `the loose count sees the Kotlin fences the reader leaves out`() {
        listOf(
            listOf("~~~kotlin", "a", "~~~"), listOf("```Kotlin", "a", "```"), listOf("```kotlin,ignore", "a", "```"),
            listOf("```{.kotlin}", "a", "```"), listOf("> ```kotlin", "> a", "> ```"), listOf("- ~~~kts", "  a", "  ~~~"),
            listOf("```{ .kotlin }", "a", "```"), listOf("```language-kotlin", "a", "```"),
            listOf("```language-kts", "a", "```"), listOf("```gradle-kotlin-dsl", "a", "```"),
            listOf("```kotlinscript", "a", "```"),
        ).forEach { lines ->
            assertEquals(emptyList(), read(*lines.toTypedArray()), lines.first())
            assertEquals(1, KotlinSnippet.looseCount(lines.joinToString("\n")), lines.first())
        }
    }

    @JUnitTest
    fun `the loose count is the number of blocks where the reader reads each, and no other block counts`() {
        val lines = listOf(
            "- item", "", "  ```kotlin", "  a", "  ```", "``` kts", "b", "```", "```sh", "kotlin", "```", "```", "c", "```",
            "text ```kotlin``` text", "kotlin",
        )

        assertEquals(2, read(*lines.toTypedArray()).size)
        assertEquals(2, KotlinSnippet.looseCount(lines.joinToString("\n")))
        assertEquals(2, KotlinSnippet.looseCount(lines.joinToString("\r\n")))
    }
    //endregion

    //region refusals
    @JUnitTest
    fun `a block that is not closed is refused`() {
        assertRefused(2, "the block is not closed", "# H", "```kotlin", "a")
        assertRefused(1, "the block is not closed", "```sh", "a")
    }

    @JUnitTest
    fun `a line before the first file's name is refused`() {
        assertRefused(
            1, "a block that names its files holds a line before the first name",
            "```kotlin", "a", "// build.gradle.kts", "b", "```",
        )
    }

    @JUnitTest
    fun `a file named twice in one block is refused`() {
        assertRefused(
            1, "a block names a file twice",
            "```kotlin", "// build.gradle.kts", "a", "// build.gradle.kts", "b", "```",
        )
    }
    //endregion
}
