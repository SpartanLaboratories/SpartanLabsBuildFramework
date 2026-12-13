package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.TestReports
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.util.UUID
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - external entities refused by [TestReports]: a JUnit report whose DOCTYPE declares an external
 * entity that names a file is refused, read from its directory or through a workspace, and no message along the
 * failure's cause chain holds the file's text.
 */
class TestReportsNonFunctionalTest {

    @TempDir lateinit var directory: Path

    // A JUnit report whose DOCTYPE declares the entity leak, naming the file planted, and whose output holds it.
    private fun leakingReport(planted: Path): String =
        //language=XML
        """
        <?xml version="1.0" encoding="UTF-8"?>
        <!DOCTYPE testsuite [<!ENTITY leak SYSTEM "${planted.toUri()}">]>
        <testsuite name="leak"><testcase classname="a.B" name="t"><system-out>&leak;</system-out></testcase></testsuite>
        """.trimIndent()

    // No message along the cause chain of failure holds marker.
    private fun assertNotLeaked(failure: Throwable, marker: String) {
        generateSequence(failure) { it.cause }.forEach { cause ->
            assertFalse(marker in cause.message.orEmpty(), cause.toString())
        }
    }

    @JUnitTest
    fun `a test report that declares an external entity is refused without reading it`() {
        val marker = "planted-${UUID.randomUUID()}"
        val planted = Files.writeString(directory.resolve("planted.txt"), marker)
        Files.writeString(directory.resolve("TEST-leak.xml"), leakingReport(planted))

        val failure = assertNotNull(TestReports.resultClasses(directory).exceptionOrNull())

        assertNotLeaked(failure, marker)
    }

    @JUnitTest
    fun `the workspace's overload refuses a report that declares an external entity without reading it`() {
        val marker = "planted-${UUID.randomUUID()}"
        val planted = Files.writeString(directory.resolve("planted.txt"), marker)

        val failure = ProjectWorkspace.create("leak", directory.resolve("projects").toString()).getOrThrow().use { workspace ->
            val reports = Files.createDirectories(workspace.resolve("build/test-results/integrationTest"))
            Files.writeString(reports.resolve("TEST-leak.xml"), leakingReport(planted))
            assertNotNull(TestReports.resultClasses(workspace, "integrationTest").exceptionOrNull())
        }

        assertNotLeaked(failure, marker)
    }
}
