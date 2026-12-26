package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the umbrella-jar checks of an umbrella over two libraries, whose script folds the libraries'
 * sources into its sources jar and aggregates their pages into its javadoc jar: both checks pass and write their
 * reports; with a library's source left out of the sources jar the first fails, and with a library's pages left out of
 * the javadoc jar the second; with no module in the setting both are skipped, and neither jar is built; and a listed
 * folder removed after a passing build runs the check again, which fails.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class UmbrellaJarsIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var complete: BuildResult
    private lateinit var reports: List<String>
    private lateinit var noSource: BuildResult
    private lateinit var noPages: BuildResult
    private lateinit var off: BuildResult
    private lateinit var emptyFolder: BuildResult
    private lateinit var noFolder: BuildResult

    @BeforeAll
    fun runTheChecks() {
        val library = LibrarySamples.script()
        val modules = CheckSamples.UMBRELLA_MODULES.associateWith { library } +
            (UMBRELLA to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.UMBRELLA_BUILD))
        val sample = CheckSamples.UMBRELLA_MODULES.fold(
            SampleProject.multiProject(PluginSource.Injected, "sample", "", modules),
        ) { umbrella, module -> umbrella.withFile("$module/src/main/kotlin/${sourceOf(module)}", documented(module)) }
        workspace = ProjectWorkspace.create("uj").getOrThrow()
        workspace.write(sample).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        complete = build.run(SOURCES_TASK, JAVADOC_TASK)
        // Read before the next builds, whose failing checks delete them.
        reports = listOf(SOURCES_TASK, JAVADOC_TASK).map(::report)
        noSource = build.run(SOURCES_TASK, "-PdropSource=true")
        noPages = build.run(JAVADOC_TASK, "-PdropPages=true")
        off = build.run(SOURCES_TASK, JAVADOC_TASK, "-PnoModules=true")
        val extra = Files.createDirectory(workspace.resolve(EXTRA_FOLDER))
        emptyFolder = build.run(SOURCES_TASK, "-PextraModule=$EXTRA_MODULE")
        Files.delete(extra)
        noFolder = build.run(SOURCES_TASK, "-PextraModule=$EXTRA_MODULE")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    // A check's report, or nothing where the check wrote none.
    private fun report(task: String): String {
        val file = workspace.resolve("$UMBRELLA/build/reports/umbrella-jars/${task.substringAfterLast(':')}.txt")
        return if (Files.exists(file)) Files.readString(file) else ""
    }

    @JUnitTest
    fun `both checks pass on an umbrella that folds the sources and the pages of its libraries`() {
        assertEquals(TaskOutcome.SUCCESS, complete.task(SOURCES_TASK)?.outcome, complete.output)
        assertEquals(TaskOutcome.SUCCESS, complete.task(JAVADOC_TASK)?.outcome, complete.output)
        val expected = listOf(
            "sources jar: 2 source files of the modules present\n",
            "javadoc jar: the pages of 2 modules present\n",
        )
        assertEquals(expected, reports)
    }

    @JUnitTest
    fun `a library's source left out of the sources jar fails the first check`() {
        assertEquals(TaskOutcome.FAILED, noSource.task(SOURCES_TASK)?.outcome, noSource.output)
        assertTrue("beta: ${sourceOf("beta")} is not in the sources jar" in noSource.output, noSource.output)
    }

    @JUnitTest
    fun `a library's pages left out of the javadoc jar fail the second check`() {
        assertEquals(TaskOutcome.FAILED, noPages.task(JAVADOC_TASK)?.outcome, noPages.output)
        assertTrue("beta: beta/index.html is not in the javadoc jar" in noPages.output, noPages.output)
    }

    @JUnitTest
    fun `with no module both checks are skipped, and neither jar is built`() {
        assertEquals(TaskOutcome.SKIPPED, off.task(SOURCES_TASK)?.outcome, off.output)
        assertEquals(TaskOutcome.SKIPPED, off.task(JAVADOC_TASK)?.outcome, off.output)
        assertNull(off.task(":$UMBRELLA:sourcesJar"), off.output)
        assertNull(off.task(":$UMBRELLA:dokkaJavadocJar"), off.output)
        assertFalse(off.tasks.any { "dokka" in it.path }, off.output)
    }

    @JUnitTest
    fun `a listed folder that goes between two builds fails the check that passed`() {
        assertEquals(TaskOutcome.SUCCESS, emptyFolder.task(SOURCES_TASK)?.outcome, emptyFolder.output)
        assertEquals(TaskOutcome.FAILED, noFolder.task(SOURCES_TASK)?.outcome, noFolder.output)
        val finding = "$EXTRA_MODULE: spartanBuild.checks.umbrellaJars.modules names it, " +
            "and the settings directory has no such folder"
        assertTrue(finding in noFolder.output, noFolder.output)
    }

    private companion object {
        const val UMBRELLA = "umbrella"
        const val SOURCES_TASK = ":$UMBRELLA:verifyUmbrellaSourcesJar"
        const val JAVADOC_TASK = ":$UMBRELLA:verifyUmbrellaJavadocJar"

        // A listed folder with no source. The "./" keeps the include pattern of the check's source files from matching
        // it, so only the finding for a module with no folder can make the check run again.
        const val EXTRA_FOLDER = "gamma"
        const val EXTRA_MODULE = "./$EXTRA_FOLDER"

        // The path of a library's one source file, under its src/main/kotlin and in a sources jar.
        fun sourceOf(module: String): String = "sample/$module/${module.replaceFirstChar(Char::uppercase)}.kt"

        fun documented(module: String): String =
            //language=kotlin
            """
            |package sample.$module
            |
            |/** The class of $module. */
            |public class ${module.replaceFirstChar(Char::uppercase)} {
            |    /** The name of the library. */
            |    public fun library(): String = "$module"
            |}
            |""".trimMargin()
    }
}
