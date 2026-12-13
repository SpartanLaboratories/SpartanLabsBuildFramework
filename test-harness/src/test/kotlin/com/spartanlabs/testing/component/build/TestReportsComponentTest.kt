package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import org.xml.sax.SAXException
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.random.Random
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertNotNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [TestReports] over report files written in the test: the class names come from the `classname`
 * attribute of the `TEST-*.xml` files directly in the directory and from nothing else, an absent or empty directory
 * reads as no class, the workspace overload reads the task's directory, an unreadable report is a failure, with the
 * parser's exception for a malformed one through either overload, a test case without a `classname` gives the empty
 * name, and what reading logs.
 */
class TestReportsComponentTest {

    @TempDir lateinit var directory: Path

    private val random = Random(0)

    // A JUnit XML report as Gradle writes one: a suite with one test case per class name given.
    private fun report(vararg classNames: String, suite: String = "any suite"): String =
        //language=XML
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" +
            "<testsuite name=\"$suite\" tests=\"${classNames.size}\">\n" +
            classNames.joinToString("") { "  <testcase name=\"runs\" classname=\"$it\" time=\"0.001\"/>\n" } +
            "</testsuite>\n"

    private fun write(relativePath: String, text: String): Path =
        directory.resolve(relativePath).also {
            Files.createDirectories(it.parent)
            Files.writeString(it, text)
        }

    @JUnitTest
    fun `the class names of two reports are the union, each once`() {
        write("TEST-first.xml", report("sample.FirstTest", "sample.SharedTest", "sample.FirstTest"))
        write("TEST-second.xml", report("sample.SecondTest", "sample.SharedTest"))

        assertEquals(
            setOf("sample.FirstTest", "sample.SharedTest", "sample.SecondTest"),
            TestReports.resultClasses(directory).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a file not named as a report and a subdirectory are ignored`() {
        write("TEST-first.xml", report("sample.FirstTest"))
        write("other.xml", report("sample.OtherTest"))
        write("TEST-notes.txt", "not a report")
        write("binary/TEST-nested.xml", report("sample.NestedTest"))
        Files.createDirectories(directory.resolve("TEST-directory.xml"))

        assertEquals(setOf("sample.FirstTest"), TestReports.resultClasses(directory).getOrThrow())
    }

    @JUnitTest
    fun `the file name and the suite name are not relied on`() {
        write("TEST-shortened-name.xml", report("sample.deeply.nested.RealTest", suite = "sample.SuiteNameTest"))

        assertEquals(setOf("sample.deeply.nested.RealTest"), TestReports.resultClasses(directory).getOrThrow())
    }

    @JUnitTest
    fun `an absent directory reads as no class`() {
        assertEquals(Result.success(emptySet()), TestReports.resultClasses(directory.resolve("absent")))
    }

    @JUnitTest
    fun `an empty directory reads as no class`() {
        assertEquals(Result.success(emptySet()), TestReports.resultClasses(directory))
    }

    @JUnitTest
    fun `the workspace overload reads the task's directory at the root and in a project directory`() {
        ProjectWorkspace.create("reports", directory.toString(), random).getOrThrow().use { workspace ->
            val root = workspace.dir.fileName.toString()
            write("$root/build/test-results/integrationTest/TEST-root.xml", report("sample.RootTest"))
            write("$root/consumer/build/test-results/integrationTest/TEST-consumer.xml", report("sample.ConsumerTest"))

            assertEquals(setOf("sample.RootTest"), TestReports.resultClasses(workspace, "integrationTest").getOrThrow())
            assertEquals(
                setOf("sample.ConsumerTest"),
                TestReports.resultClasses(workspace, "integrationTest", "consumer").getOrThrow(),
            )
            assertEquals(emptySet(), TestReports.resultClasses(workspace, "test").getOrThrow())
        }
    }

    @JUnitTest
    fun `a report with a DOCTYPE is a failure`() {
        write(
            "TEST-doctype.xml",
            //language=XML
            """
            <?xml version="1.0" encoding="UTF-8"?>
            <!DOCTYPE testsuite [<!ENTITY name "sample.EntityTest">]>
            <testsuite name="suite"><testcase name="runs" classname="&name;"/></testsuite>
            """.trimIndent(),
        )

        assertIs<SAXException>(TestReports.resultClasses(directory).exceptionOrNull())
    }

    @JUnitTest
    fun `a malformed report is a failure`() {
        write("TEST-good.xml", report("sample.FirstTest"))
        write("TEST-malformed.xml", MALFORMED)

        assertIs<SAXException>(TestReports.resultClasses(directory).exceptionOrNull())
    }

    @JUnitTest
    fun `the workspace overload carries a malformed report's failure, at the root and in a project directory`() {
        ProjectWorkspace.create("reports", directory.toString(), random).getOrThrow().use { workspace ->
            val root = workspace.dir.fileName.toString()
            write("$root/build/test-results/integrationTest/TEST-bad.xml", MALFORMED)
            write("$root/consumer/build/test-results/integrationTest/TEST-bad.xml", MALFORMED)

            assertIs<SAXException>(TestReports.resultClasses(workspace, "integrationTest").exceptionOrNull())
            assertIs<SAXException>(TestReports.resultClasses(workspace, "integrationTest", "consumer").exceptionOrNull())
        }
    }

    @JUnitTest
    fun `a test case without a classname gives the empty name`() {
        write("TEST-nameless.xml", "<testsuite><testcase name=\"runs\"/></testsuite>")

        assertEquals(setOf(""), TestReports.resultClasses(directory).getOrThrow())
    }

    @JUnitTest
    fun `reading logs the count and a failure with its exception`() {
        write("TEST-first.xml", report("sample.FirstTest", "sample.SecondTest"))
        write("bad/TEST-malformed.xml", MALFORMED)
        val bad = directory.resolve("bad")

        val (_, read) = recordingHarnessLogs { TestReports.resultClasses(directory) }
        val (_, failed) = recordingHarnessLogs { TestReports.resultClasses(bad) }

        assertEquals(listOf(Level.DEBUG to "read 2 test class names from $directory"), read.levelsAndMessages())
        assertEquals(listOf(Level.WARN to "could not read the test reports in $bad"), failed.levelsAndMessages())
        assertNotNull(failed.single().throwableProxy)
    }

    private companion object {
        const val MALFORMED = "<testsuite><testcase classname=\"sample.BrokenTest\">"
    }
}
