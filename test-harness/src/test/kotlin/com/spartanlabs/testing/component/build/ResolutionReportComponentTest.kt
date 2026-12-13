package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
import java.nio.file.Files
import java.nio.file.Path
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
 * Component tests - [ResolutionReport] over report files written in the test: the variant and file lines it parses and
 * the lines it refuses, a report that is not UTF-8, and what reading logs.
 */
class ResolutionReportComponentTest {

    @TempDir lateinit var projects: Path

    private val random = Random(0)

    // A workspace whose project at projectDir holds the report text for the configuration `compileClasspath`.
    private fun read(report: String, projectDir: String = "consumer"): Result<ResolutionReport> =
        ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().let { workspace ->
            val directory = if (projectDir.isEmpty()) "" else "$projectDir/"
            workspace.write(SampleProject.EMPTY.withFile("${directory}build/reports/resolution/compileClasspath.tsv", report))
                .getOrThrow()
            ResolutionReport.read(workspace, projectDir, "compileClasspath")
        }

    @JUnitTest
    fun `a report parses its variants and files`() {
        val report = read(
            "variant\tmodule\tsample.group:sample:1.0.0\tapiElements\tsample.group:sample:1.0.0;sample.group:extras:1.0.0\t" +
                "org.gradle.usage=java-api;sample.expression=a=b;org.gradle.jvm.version=17\n" +
                "variant\tproject\tsample.group:local:unspecified\truntimeElements\t\torg.gradle.usage=java-runtime\n" +
                "\n" +
                "file\tsample-1.0.0.jar\n" +
                "file\tlocal.jar\n",
        ).getOrThrow()

        assertEquals(2, report.variants.size)
        val first = report.variants[0]
        assertEquals("module", first.source)
        assertEquals("sample.group:sample:1.0.0", first.module)
        assertEquals("apiElements", first.name)
        assertEquals(listOf("sample.group:sample:1.0.0", "sample.group:extras:1.0.0"), first.capabilities)
        assertEquals(
            mapOf("org.gradle.usage" to "java-api", "sample.expression" to "a=b", "org.gradle.jvm.version" to "17"),
            first.attributes,
        )
        val second = report.variants[1]
        assertEquals("project", second.source)
        assertEquals("sample.group:local:unspecified", second.module)
        assertEquals("runtimeElements", second.name)
        assertEquals(emptyList(), second.capabilities)
        assertEquals(mapOf("org.gradle.usage" to "java-runtime"), second.attributes)
        assertEquals(listOf("sample-1.0.0.jar", "local.jar"), report.files)
    }

    @JUnitTest
    fun `a report of a project at the workspace root is read with an empty project directory`() {
        val report = read("file\troot.jar\n", projectDir = "").getOrThrow()

        assertEquals(listOf("root.jar"), report.files)
        assertEquals(emptyList(), report.variants)
    }

    @JUnitTest
    fun `a missing report is a failure`() {
        ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().use { workspace ->
            assertIs<IllegalStateException>(ResolutionReport.read(workspace, "consumer", "compileClasspath").exceptionOrNull())
        }
    }

    @JUnitTest
    fun `an unknown line kind is a failure`() {
        assertIs<IllegalStateException>(read("component\tmodule\tsample.group:sample:1.0.0\n").exceptionOrNull())
    }

    @JUnitTest
    fun `a short variant line is a failure`() {
        assertIs<IllegalStateException>(read("variant\tmodule\tsample.group:sample:1.0.0\tapiElements\n").exceptionOrNull())
    }

    @JUnitTest
    fun `a short file line is a failure`() {
        assertIs<IllegalStateException>(read("file\n").exceptionOrNull())
    }

    @JUnitTest
    fun `a report that is not UTF-8 is a failure with the read's IOException`() {
        ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().use { workspace ->
            val file = workspace.resolve(REPORT_PATH)
            Files.createDirectories(file.parent)
            Files.write(file, byteArrayOf(0xC3.toByte(), 0x28))

            assertIs<IOException>(ResolutionReport.read(workspace, "consumer", "compileClasspath").exceptionOrNull())
        }
    }

    @JUnitTest
    fun `an attribute without a value reads as empty and an empty attributes field as none`() {
        val report = read("variant\tmodule\tg:m:1\tapiElements\t\tflag;k=\nvariant\tmodule\tg:n:1\tapiElements\t\t\n")
            .getOrThrow()

        assertEquals(listOf(mapOf("flag" to "", "k" to ""), emptyMap()), report.variants.map { it.attributes })
    }

    @JUnitTest
    fun `a tab in the attributes field stays in the value`() {
        val report = read("variant\tmodule\tg:m:1\tapiElements\t\tk=v\tw=x\n").getOrThrow()

        assertEquals(mapOf("k" to "v\tw=x"), report.variants.single().attributes)
    }

    @JUnitTest
    fun `reading logs the counts and a failure with its exception`() {
        ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().use { workspace ->
            workspace.write(
                SampleProject.EMPTY.withFile(
                    REPORT_PATH,
                    "variant\tmodule\tg:m:1\tapiElements\t\t\nvariant\tproject\tg:p:1\tapiElements\t\t\nfile\ta.jar\nfile\tb.jar\n",
                ),
            ).getOrThrow()

            val (_, read) = recordingHarnessLogs { ResolutionReport.read(workspace, "consumer", "compileClasspath") }
            val (_, failed) = recordingHarnessLogs { ResolutionReport.read(workspace, "consumer", "runtimeClasspath") }

            assertEquals(
                listOf(Level.DEBUG to "read 2 variants and 2 files from ${workspace.resolve(REPORT_PATH)}"),
                read.levelsAndMessages(),
            )
            val missing = workspace.resolve("consumer/build/reports/resolution/runtimeClasspath.tsv")
            assertEquals(listOf(Level.WARN to "could not read the resolution report $missing"), failed.levelsAndMessages())
            assertNotNull(failed.single().throwableProxy)
        }
    }

    private companion object {
        const val REPORT_PATH = "consumer/build/reports/resolution/compileClasspath.tsv"
    }
}
