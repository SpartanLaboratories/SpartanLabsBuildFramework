package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the module's test sets: the folders of its test sources under `com/spartanlabs/testing`, `support`
 * aside, are exactly the sets its build script declares, so no test sits in a set that no task of the module runs.
 */
class TestSetsGatingTest {

    @JUnitTest
    fun `the set folders under testing are exactly the sets the build script declares`() {
        val module = repositoryDirectory.resolve("build-publishing")
        val folders = module.resolve("src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
            .filter { it.isDirectory && it.name != "support" }
            .map { it.name }
            .sorted()
        // The text up to the first closing parenthesis, so the list must not nest another.
        val declarations = module.resolve("build.gradle.kts").readText()
            .substringAfter("declareTestSets(")
            .substringBefore(")")
        // Each set by its constant, TestSet.<NAME>; the group is the name, in capitals and, as in E2E, digits.
        //language=RegExp
        val declared = Regex("""TestSet\.([A-Z0-9]+)""").findAll(declarations)
            .map { it.groupValues[1].lowercase() }
            .sorted()
            .toList()

        assertEquals(listOf("component", "deterministic", "gating", "integration"), folders)
        assertEquals(folders, declared)
    }
}
