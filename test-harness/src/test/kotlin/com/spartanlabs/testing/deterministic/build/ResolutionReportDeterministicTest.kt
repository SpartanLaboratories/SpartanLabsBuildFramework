package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ResolutionReport
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [ResolutionReport]'s script and statements: the report script it carries as a resource
 * registers the report task and holds no placeholder, the script's file name, and the statements that apply the script,
 * which refuse an empty list, and the text of a variant.
 */
class ResolutionReportDeterministicTest {

    @JUnitTest
    fun `the script registers the report task and holds no placeholder`() {
        val script = ResolutionReport.script

        assertTrue(script.isNotEmpty())
        assertTrue("tasks.register(\"resolutionReport\")" in script, script)
        assertFalse("\${DOLLAR}" in script, script)
    }

    @JUnitTest
    fun `the script file is named for the report`() {
        assertEquals("resolution-report.gradle.kts", ResolutionReport.SCRIPT_FILE)
    }

    @JUnitTest
    fun `the apply statement is the two statements`() {
        assertEquals(
            "extra[\"resolutionReport.configurations\"] =\n" +
                "    listOf(\"a\", \"b\")\n" +
                "apply(from = rootProject.file(\"resolution-report.gradle.kts\"))\n",
            ResolutionReport.applyStatement(listOf("a", "b")),
        )
    }

    @JUnitTest
    fun `the apply statement refuses an empty list of configurations`() {
        val failure = assertFailsWith<IllegalArgumentException> { ResolutionReport.applyStatement(emptyList()) }

        assertEquals("A resolution report needs at least one configuration", failure.message)
    }

    @JUnitTest
    fun `a variant's text is its source, module, name and capabilities, without its attributes`() {
        val variant = ResolutionReport.ResolvedVariant(
            "module",
            "g:m:1",
            "apiElements",
            listOf("g:m:1", "g:extras:1"),
            mapOf("k" to "v"),
        )

        assertEquals("module g:m:1 apiElements [g:m:1, g:extras:1]", variant.toString())
    }
}
