package com.spartanlabs.testing.support.build

//region 2. Intended Function
import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Element
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * Reads which test classes a nested build's test task ran, from the JUnit XML reports it wrote
 * (`build/test-results/<task>/TEST-*.xml`).
 *
 * The XML files, not task outcomes, are the evidence of test selection: a set task whose package matches nothing may
 * still end `SUCCESS`. Each class name is the `classname` attribute of a report's `<testcase>` elements, which holds
 * the package-qualified name. Neither the report's file name (Gradle shortens long ones) nor `<testsuite name>` is
 * relied on. Stateless; every function reads on the calling thread.
 */
public object TestReports {

    /**
     * The package-qualified names of the test classes that the task [taskName] of the project in [projectDir] wrote a
     * report for: the result of [resultClasses] for `<projectDir>/build/test-results/<taskName>` in [workspace].
     *
     * @param workspace the workspace that holds the build.
     * @param taskName the test task's name, for example `integrationTest` or `test`.
     * @param projectDir the project's directory relative to [workspace], with forward slashes; empty for a project at
     *   the workspace's root.
     * @return the class names, as a read-only set, empty when the report directory is absent or holds no report (a task
     *   that ran nothing may leave no directory); or a failure carrying the [java.io.IOException] of a report that
     *   could not be read, the [org.xml.sax.SAXException] of one that is malformed or declares a DOCTYPE, or the
     *   [javax.xml.parsers.ParserConfigurationException] of an XML parser that could not be configured.
     * @throws java.nio.file.InvalidPathException if [taskName] or [projectDir] makes a path the file system refuses.
     */
    public fun resultClasses(workspace: ProjectWorkspace, taskName: String, projectDir: String = ""): Result<Set<String>> =
        resultClasses(
            workspace.resolve(
                if (projectDir.isEmpty()) "build/test-results/$taskName" else "$projectDir/build/test-results/$taskName",
            ),
        )

    /**
     * The package-qualified names of the test classes with a report in [reportDir]: the `classname` attribute of every
     * `<testcase>` element of each `TEST-*.xml` directly in it, the empty string for one without the attribute. Other
     * files and sub-directories are ignored.
     *
     * @param reportDir a test task's report directory, `build/test-results/<taskName>` of its project.
     * @return the class names, as a read-only set, empty when [reportDir] is not a directory or holds no report; or a
     *   failure carrying the [java.io.IOException] of a report that could not be read, the
     *   [org.xml.sax.SAXException] of one that is malformed or declares a DOCTYPE, or the
     *   [javax.xml.parsers.ParserConfigurationException] of an XML parser that could not be configured.
     */
    public fun resultClasses(reportDir: Path): Result<Set<String>> =
        runCatching {
            if (!Files.isDirectory(reportDir)) {
                emptySet()
            } else {
                Files.list(reportDir).use { entries ->
                    entries.asSequence()
                        .filter { report ->
                            Files.isRegularFile(report) && report.fileName.toString().let { it.startsWith("TEST-") && it.endsWith(".xml") }
                        }
                        .flatMap { report -> testCaseClassNames(report).asSequence() }
                        .toSet()
                }
            }
        }
            .onSuccess { log.debug { "read ${it.size} test class names from $reportDir" } }
            .onFailure { log.warn(it) { "could not read the test reports in $reportDir" } }

    // Every <testcase classname="<package-qualified class name>" ...> of a JUnit XML report. Gradle writes these
    // reports itself; a DOCTYPE declaration is refused all the same, so no external entity is ever resolved.
    private fun testCaseClassNames(report: Path): List<String> {
        val testCases = DocumentBuilderFactory.newInstance()
            .apply { setFeature("http://apache.org/xml/features/disallow-doctype-decl", true) }
            .newDocumentBuilder()
            .parse(report.toFile())
            .getElementsByTagName("testcase")
        return (0 until testCases.length).map { (testCases.item(it) as Element).getAttribute("classname") }
    }
}
