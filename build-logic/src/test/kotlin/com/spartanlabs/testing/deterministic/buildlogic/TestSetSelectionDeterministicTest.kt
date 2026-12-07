package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.selectedByTest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [selectedByTest]: the package patterns `test` selects for the declared sets, only those of the
 * sets that start no nested build, in [TestSet] order whatever the declaration order.
 */
class TestSetSelectionDeterministicTest {

    @JUnitTest
    fun `no declared set selects nothing`() {
        assertTrue(selectedByTest(emptySet()).isEmpty())
    }

    @JUnitTest
    fun `component and integration select the component pattern alone`() {
        assertEquals(
            listOf("com.spartanlabs.testing.component.*"),
            selectedByTest(setOf(TestSet.COMPONENT, TestSet.INTEGRATION)),
        )
    }

    @JUnitTest
    fun `all six select the gating, component and deterministic patterns in that order`() {
        assertEquals(
            listOf(
                "com.spartanlabs.testing.gating.*",
                "com.spartanlabs.testing.component.*",
                "com.spartanlabs.testing.deterministic.*",
            ),
            selectedByTest(TestSet.entries.toSet()),
        )
    }

    @JUnitTest
    fun `the result does not depend on the declaration order`() {
        val forward = linkedSetOf(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC)
        val backward = linkedSetOf(TestSet.DETERMINISTIC, TestSet.COMPONENT, TestSet.GATING)

        assertEquals(selectedByTest(forward), selectedByTest(backward))
    }
}
