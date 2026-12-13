package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.TestSet
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the named test sets: their ids, task names and descriptions, the filter of each from the
 * package settings, and the failure that names a setting whose value is no package name.
 */
class TestSetDeterministicTest {

    @JUnitTest
    fun `the seven sets have the organization's ids, and each task is named after its set`() {
        val ids = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

        assertEquals(ids, TestSet.entries.map { it.id })
        assertEquals(ids.map { "${it}Test" }, TestSet.entries.map { it.taskName })
    }

    @JUnitTest
    fun `each set has its description`() {
        assertEquals(
            listOf(
                "Local development gating / pre-commit validation tests.",
                "Isolated component behaviour / business-logic tests.",
                "Integration and external-interface tests.",
                "Deterministic input-to-output tests.",
                "End-to-end system integration tests.",
                "Non-functional validation tests.",
                "User-acceptance and exploratory evaluation (manual; mostly disabled).",
            ),
            TestSet.entries.map { it.description },
        )
    }

    @JUnitTest
    fun `a set's filter is the root, the set and the suffix, with everything below`() {
        val withoutSuffix = TestSet.GATING.packagePattern("com.spartanlabs.testing", null)
        val withSuffix = TestSet.E2E.packagePattern("example", "library.core")

        assertEquals("com.spartanlabs.testing.gating.*", withoutSuffix.getOrThrow())
        assertEquals("example.e2e.library.core.*", withSuffix.getOrThrow())
    }

    @JUnitTest
    fun `a package name may have digits and underscores`() {
        val filter = TestSet.GATING.packagePattern("com.acme2.my_library", "my_library2")

        assertEquals("com.acme2.my_library.gating.my_library2.*", filter.getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "com.example.", ".com", "com..example", "com.example.*", "com example", "1com"])
    fun `a value that is no package name fails and the failure names its setting`(value: String) {
        val root = TestSet.GATING.packagePattern(value, null).exceptionOrNull()
        val suffix = TestSet.GATING.packagePattern("com.example", value).exceptionOrNull()

        assertIs<InvalidUserDataException>(root)
        assertIs<InvalidUserDataException>(suffix)
        assertEquals(message("packageRoot", value), root.message)
        assertEquals(message("packageSuffix", value), suffix.message)
    }

    private fun message(setting: String, value: String): String =
        "spartanBuild.testSets.$setting is not a package name: '$value'. It takes names separated by single dots, " +
            "such as 'com.example.testing'."
}
