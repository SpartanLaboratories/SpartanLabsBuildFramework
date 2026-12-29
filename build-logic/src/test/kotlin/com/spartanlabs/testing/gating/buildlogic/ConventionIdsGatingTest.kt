package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - build-logic's convention ids: its script plugins are exactly the `buildframework.*` ids listed here, none
 * carries the framework's own id prefix, build-logic sets no group, every test set folder has its task, and `test`
 * selects each but the integration and nonfunctional sets, which are off `check`, and no script reads a version catalog,
 * which an in-memory project does not have.
 */
class ConventionIdsGatingTest {

    private fun scripts(): List<File> =
        repositoryRoot.resolve("build-logic/src/main/kotlin").listFiles { file -> file.name.endsWith(".gradle.kts") }
            .orEmpty().sortedBy { it.name }

    private fun File.pluginId(): String = name.removeSuffix(".gradle.kts")

    @JUnitTest
    fun `the script plugins are exactly these conventions`() {
        assertEquals(
            listOf(
                "buildframework.common-check",
                "buildframework.markers-line",
                "buildframework.multiplatform-library",
                "buildframework.nested-build-tests",
                "buildframework.plugin-module",
                "buildframework.publication",
                "buildframework.test-repository",
                "buildframework.test-sets",
            ),
            scripts().map { it.pluginId() },
        )
    }

    @JUnitTest
    fun `every id starts buildframework and none the framework's own prefix`() {
        val ids = scripts().map { it.pluginId() }

        assertTrue(ids.isNotEmpty())
        ids.forEach { id ->
            assertTrue(id.startsWith("buildframework."), id)
            assertFalse(id.startsWith("io.github.spartanlaboratories"), id)
        }
    }

    @JUnitTest
    fun `build-logic sets no group`() {
        val script = readRepositoryFile("build-logic/build.gradle.kts")

        // A top-level assignment; a task's `group = "verification"` is indented.
        //language=RegExp
        assertFalse(Regex("""^(project\.)?group\s*=""", RegexOption.MULTILINE).containsMatchIn(script))
    }

    @JUnitTest
    fun `every set folder under testing has a task in build-logic, and test selects each but integration and nonfunctional`() {
        val sets = repositoryRoot.resolve("build-logic/src/test/kotlin/com/spartanlabs/testing")
            .listFiles(File::isDirectory).orEmpty().map { it.name }.filter { it != "support" }.sorted()
        val script = readRepositoryFile("build-logic/build.gradle.kts")
        // The `test` block, up to its closing brace at the start of a line.
        val testBlock = script.substringAfter("""tasks.named<Test>("test")""").substringBefore("\n}")

        assertEquals(listOf("component", "deterministic", "gating", "integration", "nonfunctional"), sets)
        sets.forEach { set ->
            // The call that registers the set's task: the script may break the line before the set's name.
            //language=RegExp
            assertTrue(Regex("""registerBuildLogicTestSetTask\(\s*"$set",""").containsMatchIn(script), "no task for $set")
            // The integration and nonfunctional sets are off `check`, as in every module: `test` does not run them.
            assertEquals(
                set !in setOf("integration", "nonfunctional"),
                """includeTestsMatching("com.spartanlabs.testing.$set.buildlogic.*")""" in testBlock,
                "test's selection of $set",
            )
        }
    }

    @JUnitTest
    fun `no script reads a version catalog`() {
        val scripts = scripts()

        assertTrue(scripts.isNotEmpty())
        scripts.forEach { script ->
            val text = script.readText()
            listOf("libs.", "buildLibs.", "versionCatalogs").forEach { reference ->
                assertFalse(reference in text, "${script.name} mentions $reference")
            }
        }
    }
}
