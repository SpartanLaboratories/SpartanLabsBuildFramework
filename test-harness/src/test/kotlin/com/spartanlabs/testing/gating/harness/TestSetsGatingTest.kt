package com.spartanlabs.testing.gating.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the module's test sets: the folders of its test sources under `com/spartanlabs/testing`, `support`
 * aside, are the five sets, exactly the sets its build script names, so no test sits in a set the script does not
 * know.
 */
class TestSetsGatingTest {

    private val module: File = repositoryDirectory.resolve("test-harness")

    private val script: String = module.resolve("build.gradle.kts").readText()

    @JUnitTest
    fun `the set folders under testing are exactly the sets the build script names`() {
        val folders = module.resolve("src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
            .filter { it.isDirectory && it.name != "support" }
            .map { it.name }
            .sorted()
        // The text up to the first closing parenthesis, so the list must not nest another.
        val names = script.substringAfter("declareTestSets(").substringBefore(")")
        // Each set by its constant, TestSet.<NAME>; the group is the name, in capitals and, as in E2E, digits.
        //language=RegExp
        val named = Regex("""TestSet\.([A-Z0-9]+)""").findAll(names)
            .map { it.groupValues[1].lowercase() }
            .sorted()
            .toList()

        assertEquals(listOf("component", "deterministic", "gating", "integration", "nonfunctional"), folders)
        assertEquals(folders, named)
    }
}
