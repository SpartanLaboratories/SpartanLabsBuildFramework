package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.aggregateModules
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.renderingModules
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.concurrent.TimeUnit
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import kotlin.test.fail
import org.junit.jupiter.api.condition.EnabledOnOs
import org.junit.jupiter.api.condition.OS
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the Pages workflow's assembly script, run with bash as the workflow's runner runs it, in a copy of
 * the files it reads: `website/`, `docs/brand/`, the root script and the API dump of each module of the root Dokka
 * aggregate, with a stand-in for the rendered reference under `build/dokka/html` and a stale `_site/`. The site it
 * assembles is `website/` without its root README, `docs/brand/` under `assets/brand/`, the reference under `api/` and an
 * empty `.nojekyll`, and nothing else, each file as its source has it. It fails, naming the page it lacks and publishing
 * no reference, when the reference has no index page and when a module whose dump lists a declaration has no pages; a
 * module whose dump lists nothing, or that has none, needs no pages.
 *
 * The tests run on Linux alone, the system of the workflow's runner: another system's bash, `cp`, `grep` and `sed`, where
 * it has them, can behave differently, so a pass there would say nothing about the runner. On any other system they are
 * reported as skipped. `PagesWorkflowGatingTest` holds the script's text line for line.
 */
class PagesAssemblyIntegrationTest {

    @TempDir lateinit var temporary: File

    // The assembly step's script as the runner receives it: the lines of the step's literal block, without the block's
    // ten spaces of indentation. Empty when the step is missing, which the first assertion of `assemble` reports. Each
    // carriage return is removed: a Windows checkout may end lines with CRLF, which bash would read as part of a command.
    private val script: String = readRepositoryFile(".github/workflows/pages.yml").replace("\r", "")
        .substringAfter("      - name: Assemble _site\n        run: |\n", "").substringBefore("\n      - ")
        .lines().joinToString("\n", postfix = "\n") { it.removePrefix(" ".repeat(10)) }

    // The modules of the root aggregate that render pages, which have pages in the stand-in reference.
    private val rendering: Set<String> = renderingModules()

    // A copy of what the build job's checkout holds when the step runs, as far as the script reads it, and a stale
    // `_site/`.
    private fun checkout(): File {
        val checkout = temporary.resolve("checkout")
        repositoryRoot.resolve("website").copyRecursively(checkout.resolve("website"))
        repositoryRoot.resolve("docs/brand").copyRecursively(checkout.resolve("docs/brand"))
        repositoryRoot.resolve("build.gradle.kts").copyTo(checkout.resolve("build.gradle.kts"))
        aggregateModules().forEach { module ->
            repositoryRoot.resolve("$module/api/$module.api").takeIf { it.isFile }
                ?.copyTo(checkout.resolve("$module/api/$module.api"))
        }
        val docs = checkout.resolve("build/dokka/html")
        mapOf(
            //language=HTML
            "index.html" to "<!doctype html><title>API reference</title>",
            //language=HTML
            "navigation.html" to "<nav></nav>",
            //language=CSS
            "styles/style.css" to "body { margin: 0; }",
        ).forEach { (path, text) -> docs.resolve(path).writeWithFolders(text) }
        rendering.forEach { module -> docs.resolve("$module/index.html").writeWithFolders("<title>$module</title>") }
        // The aggregate writes an empty folder for a module with no public API, as for build-jvm-library on the live site.
        (aggregateModules() - rendering).forEach { module -> docs.resolve(module).mkdirs() }
        checkout.resolve("_site/stale.html").writeWithFolders("stale")
        return checkout
    }

    private fun File.writeWithFolders(text: String) {
        parentFile.mkdirs()
        writeText(text)
    }

    // Runs the script in [checkout] as the runner runs a step's script on Linux, `bash -e <file>`, its output and its
    // errors in one log. A script still running after a minute is stopped, and the test fails with its log so far.
    private fun assemble(checkout: File): Pair<Int, String> {
        assertTrue(script.startsWith("set -euo pipefail\n"), "the assembly step's script, as read: $script")
        val file = temporary.resolve("assemble.sh").apply { writeText(script) }
        val log = temporary.resolve("assemble.log")
        val process = ProcessBuilder("bash", "-e", file.absolutePath).directory(checkout)
            .redirectErrorStream(true).redirectOutput(log).start()

        if (!process.waitFor(60, TimeUnit.SECONDS)) {
            process.destroyForcibly()
            fail("the script did not end within a minute:\n${log.readText()}")
        }
        return process.exitValue() to log.readText()
    }

    // The files under [folder], by their path relative to it, with their bytes.
    private fun filesOf(folder: File): Map<String, ByteArray> = folder.walkTopDown().filter { it.isFile }
        .associate { it.relativeTo(folder).invariantSeparatorsPath to it.readBytes() }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `the site is website without its README, the brand files, the reference and nojekyll, and nothing else`() {
        val checkout = checkout()

        val (exit, log) = assemble(checkout)

        assertEquals(0, exit, log)
        val expected = filesOf(checkout.resolve("website")).filterKeys { it != "README.md" } +
            filesOf(checkout.resolve("docs/brand")).mapKeys { "assets/brand/${it.key}" } +
            filesOf(checkout.resolve("build/dokka/html")).mapKeys { "api/${it.key}" } +
            (".nojekyll" to ByteArray(0))
        val site = filesOf(checkout.resolve("_site"))
        assertEquals(expected.keys, site.keys, log)
        expected.forEach { (path, bytes) -> assertTrue(bytes.contentEquals(site.getValue(path)), "_site/$path differs") }
    }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `the script fails and publishes no reference when the reference has no index page`() {
        val checkout = checkout()
        assertTrue(checkout.resolve("build/dokka/html/index.html").delete())

        val (exit, log) = assemble(checkout)

        assertEquals(1, exit, log)
        assertTrue(log.lines().any { it.startsWith("::error::") && "build/dokka/html/index.html" in it }, log)
        assertFalse(checkout.resolve("_site/api").exists(), log)
    }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `the script fails and publishes no reference when a module with public API has no pages`() {
        val module = assertNotNull(rendering.firstOrNull(), "no module of the aggregate renders pages")
        val checkout = checkout()
        assertTrue(checkout.resolve("build/dokka/html/$module/index.html").delete())

        val (exit, log) = assemble(checkout)

        assertEquals(1, exit, log)
        assertTrue(log.lines().any { it.startsWith("::error::") && "build/dokka/html/$module/index.html" in it }, log)
        assertFalse(checkout.resolve("_site/api").exists(), log)
    }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `a module whose API dump lists nothing, or that has none, needs no pages`() {
        val checkout = checkout()
        checkout.resolve("build.gradle.kts")
            .appendText("\ndependencies {\n    dokka(project(\":blank-module\"))\n    dokka(project(\":module-without-dump\"))\n}\n")
        checkout.resolve("blank-module/api/blank-module.api").writeWithFolders("\n")

        val (exit, log) = assemble(checkout)

        assertEquals(0, exit, log)
        assertTrue(checkout.resolve("_site/api/index.html").isFile, log)
        assertFalse(checkout.resolve("_site/api/blank-module").exists(), log)
        assertFalse(checkout.resolve("_site/api/module-without-dump").exists(), log)
    }

    private companion object {
        // Why the tests run on Linux alone.
        const val RUNNER: String = "the Pages workflow runs its assembly script with bash on Ubuntu"
    }
}
