package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.CatalogReader
import com.spartanlabs.build.publishing.CatalogVersion
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.api.Test as JUnitTest
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
//endregion

/**
 * Deterministic tests - the reader of a version catalog's file: each form of a line that Gradle writes, in each table,
 * with the versions it asks for, a list of thousands of entries among them, and each form the reader does not know,
 * which fails with the number of its line.
 */
class CatalogReaderDeterministicTest {

    //region fixtures
    /** A catalog's file as Gradle writes it, with these lines after its head; the first of them is line 7. */
    private fun catalog(vararg lines: String): String =
        HEAD + lines.joinToString("") { "$it\n" }

    /** The versions read from one table with these lines, each as its alias and the version. */
    private fun read(table: String, vararg lines: String): List<Pair<String, String>> =
        CatalogReader.read(catalog("[$table]", *lines)).getOrThrow().map {
            assertEquals(table, it.table)
            it.alias to it.version
        }

    /** The strings of a list far longer than a catalog's own, without the brackets. */
    private fun longList(): String = (1..LONG_LIST).joinToString { "\"entry-$it\"" }

    private fun assertFails(message: String, text: String) {
        val failure = assertIs<IllegalArgumentException>(CatalogReader.read(text).exceptionOrNull())
        assertEquals(message, failure.message)
    }
    //endregion

    //region the forms of a version
    @JUnitTest
    fun `a plain version is read as it is written`() {
        assertEquals(listOf("v-plain" to "1.0-SNAPSHOT"), read("versions", """v-plain = "1.0-SNAPSHOT""""))
        assertEquals(listOf("range" to "[1.0, 2.0["), read("versions", """range = "[1.0, 2.0[""""))
    }

    @JUnitTest
    fun `each part of a rich version that asks for one is read, alone`() {
        listOf("strictly", "prefer", "require").forEach { part ->
            assertEquals(
                listOf("v" to "1.1-SNAPSHOT"),
                read("versions", """v = { $part = "1.1-SNAPSHOT" }"""),
                part,
            )
        }
    }

    @JUnitTest
    fun `a rejected version is not read, alone or beside others, also where a range holds brackets`() {
        assertEquals(emptyList(), read("versions", """v = { reject = ["1.4-SNAPSHOT", "1.5"] }"""))
        assertEquals(emptyList(), read("versions", """v = { rejectAll = true }"""))
        assertEquals(
            listOf("v" to "[1.0, 2.0[", "v" to "1.5"),
            read("versions", """v = { strictly = "[1.0, 2.0[", prefer = "1.5", reject = ["[1.6, 1.7[", "1.8"] }"""),
        )
        assertEquals(
            listOf("v" to "1.5", "v" to "[1.0, 2.0["),
            read("versions", """v = { prefer = "1.5", require = "[1.0, 2.0[", reject = ["1.6"] }"""),
        )
        assertEquals(listOf("v" to "1.0"), read("versions", """v = { require = "1.0", rejectAll = true }"""))
    }

    @JUnitTest
    fun `the short form of a plain string is split, and the parts of a rich version are not`() {
        assertEquals(listOf("v" to "1.0-SNAPSHOT"), read("versions", """v = "1.0-SNAPSHOT!!""""))
        assertEquals(
            listOf("v" to "[1.0,2.0[", "v" to "1.5-SNAPSHOT"),
            read("versions", """v = "[1.0,2.0[!!1.5-SNAPSHOT""""),
        )
        assertEquals(listOf("v" to "1.0!!1.1"), read("versions", """v = { strictly = "1.0!!1.1" }"""))
    }

    @JUnitTest
    fun `an empty version is dropped, and one that stands twice in an entry is read once`() {
        assertEquals(emptyList(), read("versions", """v = """""))
        assertEquals(listOf("v" to "1.0"), read("versions", """v = { strictly = "1.0", prefer = "1.0" }"""))
        assertEquals(listOf("v" to "1.0", "w" to "1.0"), read("versions", """v = "1.0"""", """w = "1.0""""))
    }
    //endregion

    //region the tables
    @JUnitTest
    fun `a library's own version is read, plain and rich, and a reference or no version is not`() {
        assertEquals(
            listOf("lib-gav" to "2.0-SNAPSHOT", "lib-rich" to "[1.0, 2.0[", "lib-rich" to "1.5-SNAPSHOT"),
            read(
                "libraries",
                """lib-gav = {group = "g", name = "h", version = "2.0-SNAPSHOT" }""",
                """lib-none = {group = "g", name = "e", version = "" }""",
                """lib-ref = {group = "g", name = "a", version.ref = "v-strict-SNAPSHOT" }""",
                """lib-rich = {group = "g", name = "c", """ +
                    """version = { strictly = "[1.0, 2.0[", prefer = "1.5-SNAPSHOT", reject = ["1.6"] } }""",
            ),
        )
    }

    @JUnitTest
    fun `a plugin's own version is read, plain and rich, and a reference or no version is not`() {
        assertEquals(
            listOf("p-plain" to "1.0", "p-rich" to "1.0", "p-rich" to "1.0-SNAPSHOT"),
            read(
                "plugins",
                """p-empty = {id = "p.empty", version = "" }""",
                """p-plain = {id = "p.plain", version = "1.0" }""",
                """p-ref = {id = "p.ref", version.ref = "v-plain" }""",
                """p-rich = {id = "p.rich", """ +
                    """version = { prefer = "1.0", require = "1.0-SNAPSHOT", reject = ["0.9"] } }""",
            ),
        )
    }

    @JUnitTest
    fun `a bundle names no version`() {
        assertEquals(emptyList(), read("bundles", """bun = ["lib-ref", "lib-1.0-SNAPSHOT"]""", "bun-empty = []"))
    }

    @JUnitTest
    fun `a whole file is read in its order, and one with empty tables or none has no version`() {
        val tables = arrayOf("[versions]", "", "[libraries]", "", "[bundles]", "", "[plugins]")

        assertEquals(Result.success(emptyList()), CatalogReader.read(catalog()))
        assertEquals(Result.success(emptyList()), CatalogReader.read(catalog(*tables)))
        assertEquals(
            listOf(
                CatalogVersion("versions", "z", "3"),
                CatalogVersion("versions", "a", "1"),
                CatalogVersion("libraries", "m", "2"),
                CatalogVersion("plugins", "b", "4"),
            ),
            CatalogReader.read(
                catalog(
                    "[versions]", """z = "3"""", """a = "1"""", "",
                    "[libraries]", """m = {group = "g", name = "m", version = "2" }""", "",
                    "[bundles]", """all = ["m"]""", "",
                    "[plugins]", """b = {id = "b", version = "4" }""",
                ),
            ).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a list of thousands of entries is read, in a bundle and as the rejected versions of each table`() {
        val list = longList()
        val rich = """{ require = "1.0", reject = [$list] }"""

        assertEquals(emptyList(), read("bundles", "all = [$list]"))
        assertEquals(listOf("v" to "1.0"), read("versions", "v = $rich"))
        assertEquals(listOf("l" to "1.0"), read("libraries", """l = {group = "g", name = "l", version = $rich }"""))
        assertEquals(listOf("p" to "1.0"), read("plugins", """p = {id = "p", version = $rich }"""))
    }
    //endregion

    //region the forms the reader does not know
    @ParameterizedTest
    @ValueSource(
        strings = [
            """v = "1.0"-SNAPSHOT"""",
            // TOML reads this escape as an S; the raw string keeps it as it is written.
            """v = "1.0-\u0053NAPSHOT"""",
            // A tab.
            """v = "1.0	tab"""",
            """v = '1.0'""",
            """v = { branch = "main" }""",
            """v = { require = "1.0", }""",
            """v = { reject = [] }""",
            """v = "1.0" # a comment""",
            """v="1.0"""",
            """v.w = "1.0"""",
            """ v = "1.0"""",
        ],
    )
    fun `a version of an unknown form fails with its line`(line: String) {
        assertFails("line 8: unknown form: $line", catalog("[versions]", line))
    }

    @JUnitTest
    fun `a value with a line break fails at the line it begins on`() {
        val broken = arrayOf("""v = "1.0""", """-SNAPSHOT"""")

        assertFails("""line 9: unknown form: v = "1.0""", catalog("[versions]", """a = "1"""", *broken))
    }

    @JUnitTest
    fun `an unknown key of a library, a plugin or a bundle fails with its line`() {
        listOf(
            "libraries" to """l = {module = "g:l", version = "1.0" }""",
            "libraries" to """l = {group = "g", name = "l", version = "1.0", classifier = "c" }""",
            "plugins" to """p = {id = "p" }""",
            "bundles" to """b = "l"""",
        ).forEach { (table, line) -> assertFails("line 8: unknown form: $line", catalog("[$table]", line)) }
    }

    @JUnitTest
    fun `a list of thousands of entries with an unknown form at its end fails with its line`() {
        listOf(
            "bundles" to "all = [${longList()}, ]",
            "versions" to "v = { reject = [${longList()}, 1] }",
        ).forEach { (table, line) -> assertFails("line 8: unknown form: $line", catalog("[$table]", line)) }
    }

    @JUnitTest
    fun `an unknown table and an entry under no table fail with their line`() {
        assertFails("line 7: unknown form: [toolchains]", catalog("[toolchains]"))
        assertFails("""line 1: unknown form: v = "1.0"""", """v = "1.0"""")
    }

    @JUnitTest
    fun `another line end fails with its line`() {
        assertFails("line 4: unknown form: [metadata]\r", catalog().replace("[metadata]", "[metadata]\r"))
    }

    @JUnitTest
    fun `a file needs the format version, and the one the reader knows`() {
        assertFails("no format.version under [metadata]", "")
        assertFails("no format.version under [metadata]", catalog("[versions]").replace(FORMAT, ""))
        assertFails(
            """line 5: unknown form: format.version = "1.2"""",
            catalog().replace(FORMAT, """format.version = "1.2""""),
        )
    }
    //endregion

    private companion object {
        // Long enough to overflow the stack of a pattern that matches the entries by recursion.
        const val LONG_LIST = 5_000
        const val FORMAT = """format.version = "1.1""""

        // What Gradle writes before the first table.
        //language=TOML
        val HEAD = """
            |#
            |# This file has been generated by Gradle and is intended to be consumed by Gradle
            |#
            |[metadata]
            |$FORMAT
            |
            |""".trimMargin()
    }
}
