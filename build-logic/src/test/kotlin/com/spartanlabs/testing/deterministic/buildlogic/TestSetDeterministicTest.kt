package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [TestSet]'s values: the six sets in order, with no `uat`, and each set's id, task name, package
 * pattern, description and whether it starts nested builds, against written-out expectations.
 */
class TestSetDeterministicTest {

    @JUnitTest
    fun `there are exactly six sets in order and no uat`() {
        assertEquals(
            listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional"),
            TestSet.entries.map { it.id },
        )
        assertNull(TestSet.entries.find { it.id == "uat" })
    }

    @JUnitTest
    fun `each set's task name is its id followed by Test`() {
        assertEquals(
            listOf("gatingTest", "componentTest", "integrationTest", "deterministicTest", "e2eTest", "nonfunctionalTest"),
            TestSet.entries.map { it.taskName },
        )
    }

    @JUnitTest
    fun `each set's package pattern is its testing package`() {
        assertEquals(
            listOf(
                "com.spartanlabs.testing.gating.*",
                "com.spartanlabs.testing.component.*",
                "com.spartanlabs.testing.integration.*",
                "com.spartanlabs.testing.deterministic.*",
                "com.spartanlabs.testing.e2e.*",
                "com.spartanlabs.testing.nonfunctional.*",
            ),
            TestSet.entries.map { it.packagePattern },
        )
    }

    @JUnitTest
    fun `each set's description and task description are written out`() {
        assertEquals(
            listOf(
                "Local development gating / pre-commit validation tests",
                "Isolated component behaviour / business-logic tests",
                "Integration and external-interface tests",
                "Deterministic input-to-output tests",
                "End-to-end system integration tests",
                "Non-functional validation tests",
            ),
            TestSet.entries.map { it.description },
        )
        assertEquals(
            listOf(
                "Local development gating / pre-commit validation tests.",
                "Isolated component behaviour / business-logic tests.",
                "Integration and external-interface tests.",
                "Deterministic input-to-output tests.",
                "End-to-end system integration tests.",
                "Non-functional validation tests.",
            ),
            TestSet.entries.map { it.taskDescription },
        )
    }

    @JUnitTest
    fun `exactly integration, e2e and nonfunctional start nested builds`() {
        assertEquals(
            listOf("integration", "e2e", "nonfunctional"),
            TestSet.entries.filter { it.startsNestedBuilds }.map { it.id },
        )
    }

    @JUnitTest
    fun `the nested-build task names are those of the three sets`() {
        assertEquals(setOf("integrationTest", "e2eTest", "nonfunctionalTest"), TestSet.nestedBuildTaskNames)
    }
}
