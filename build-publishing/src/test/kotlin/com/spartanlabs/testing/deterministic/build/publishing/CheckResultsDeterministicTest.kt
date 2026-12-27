package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.counted
import com.spartanlabs.build.publishing.orUnreadable
import com.spartanlabs.build.publishing.reportName
import com.spartanlabs.build.publishing.verificationFailure
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertSame
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the text of a check's failure, which lists at most twenty findings and counts the rest, the
 * text about a file that a scan cannot read, the count of a noun in a report's line, and the name a report goes by in
 * the log, which holds no path of the machine.
 */
class CheckResultsDeterministicTest {

    private fun findings(count: Int): List<String> = (1..count).map { "finding $it" }

    private fun listed(count: Int): String = findings(count).joinToString("") { "\n  - $it" }

    @JUnitTest
    fun `no finding leaves the heading alone, and a hint comes last`() {
        assertEquals("heading:", verificationFailure("heading:", emptyList()).message)
        assertEquals("heading:\nfix it.", verificationFailure("heading:", emptyList(), "fix it.").message)
    }

    @JUnitTest
    fun `up to twenty findings are listed, one a line`() {
        assertEquals("heading:" + listed(1), verificationFailure("heading:", findings(1)).message)
        assertEquals("heading:" + listed(20), verificationFailure("heading:", findings(20)).message)
    }

    @JUnitTest
    fun `beyond twenty the rest are counted, before the hint`() {
        assertEquals(
            "heading:" + listed(20) + "\n  ... and 1 more\nfix it.",
            verificationFailure("heading:", findings(21), "fix it.").message,
        )
        assertEquals(
            "heading:" + listed(20) + "\n  ... and 20 more",
            verificationFailure("heading:", findings(40)).message,
        )
    }

    @JUnitTest
    fun `a file a scan cannot read fails with the task, the file and the cause, and a hint on a line of its own`() {
        val file = File("libs.versions.toml")
        val cause = IllegalArgumentException("line 3: unknown form: x")
        val scan = Result.failure<Int>(cause)

        val plain = assertFailsWith<GradleException> { scan.orUnreadable(":verify", file) }
        val hinted = assertFailsWith<GradleException> { scan.orUnreadable(":verify", file, "fix it.") }

        assertEquals(":verify: cannot read libs.versions.toml: line 3: unknown form: x", plain.message)
        assertEquals("${plain.message}\nfix it.", hinted.message)
        assertSame(cause, hinted.cause)
        assertEquals(1, Result.success(1).orUnreadable(":verify", file, "fix it."))
    }

    @JUnitTest
    fun `a count of one is singular and any other is plural`() {
        assertEquals("1 class", counted(1, "class"))
        assertEquals("3 classes", counted(3, "class"))
        assertEquals("0 jars", counted(0, "jar"))
        assertEquals("2 entries", counted(2, "entry"))
        assertEquals("2 library variants", counted(2, "library variant"))
    }

    @JUnitTest
    fun `a report goes by its folder and its name, never its path on the machine`() {
        val report = File("/home/someone/sample/build/reports/java-floor/verifyJavaFloor.txt").absoluteFile

        assertEquals("java-floor/verifyJavaFloor.txt", reportName(report))
        assertFalse("someone" in reportName(report))
    }
}
