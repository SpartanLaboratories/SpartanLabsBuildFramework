package com.spartanlabs.testing.gating.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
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
 * aside, are the five sets, exactly the sets its build script declares, so no test sits in a set that no task of the
 * module runs.
 */
class TestSetsGatingTest {

    @JUnitTest
    fun `the set folders under testing are exactly the sets the build script declares`() {
        val repository = File(
            checkNotNull(System.getProperty(BuildLogicSource.REPOSITORY_PROPERTY)) {
                "System property buildframework.repository.dir is not set; run through the gatingTest or test task of " +
                    "test-harness"
            },
        )
        val folders = repository.resolve("test-harness/src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
            .filter { it.isDirectory && it.name != "support" }
            .map { it.name }
            .sorted()
        val declarations = repository.resolve("test-harness/build.gradle.kts").readText()
            .substringAfter("testSets {")
            .substringBefore("}")
        //language=RegExp
        val declared = Regex("""TestSet\.([A-Z0-9]+)""").findAll(declarations)
            .map { it.groupValues[1].lowercase() }
            .sorted()
            .toList()

        assertEquals(listOf("component", "deterministic", "gating", "integration", "nonfunctional"), folders)
        assertEquals(folders, declared)
    }
}
