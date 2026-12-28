package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.TestFixturesScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the scan of the test-fixtures check on files on disk that cannot be read as module metadata: one
 * that is missing, one that is no JSON, one whose JSON is no object and one without a list of variants. Each is a
 * failed result.
 */
class TestFixturesScanComponentTest {

    @TempDir lateinit var directory: File

    private fun file(text: String): File = File(directory, "module.json").apply { writeText(text) }

    private fun failure(file: File): String =
        TestFixturesScan.scan(file).exceptionOrNull()?.message.orEmpty()

    @JUnitTest
    fun `a file that is missing or is no JSON is a failed result`() {
        assertTrue(TestFixturesScan.scan(File(directory, "missing.json")).isFailure)
        assertTrue(TestFixturesScan.scan(file("not json")).isFailure)
    }

    @JUnitTest
    fun `JSON that is no object is a failed result that names the file`() {
        val file = file("[]")

        assertEquals("$file is not a JSON object", failure(file))
    }

    @JUnitTest
    fun `an object without a list of variants is a failed result that names the file`() {
        listOf(
            //language=JSON
            """{"formatVersion": "1.1"}""",
            //language=JSON
            """{"variants": "none"}""",
        ).forEach {
            val file = file(it)
            assertEquals("No 'variants' list in $file", failure(file), it)
        }
    }
}
