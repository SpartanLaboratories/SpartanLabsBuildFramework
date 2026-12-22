package com.spartanlabs.testing.deterministic.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.configurationCacheProblems
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the reports of configuration-cache problems read from a build's output: one problem, many, and
 * none in the output of builds that stored or reused their entry.
 */
class BuildOutputDeterministicTest {

    @JUnitTest
    fun `a report of one problem is found`() {
        assertEquals(
            listOf("1 problem was found"),
            "BUILD SUCCESSFUL in 1s\n\n1 problem was found storing the configuration cache.\n".configurationCacheProblems(),
        )
    }

    @JUnitTest
    fun `a report of many problems is found`() {
        assertEquals(
            listOf("12 problems were found"),
            "12 problems were found storing the configuration cache, 3 of which seem unique.\n".configurationCacheProblems(),
        )
    }

    @JUnitTest
    fun `an output with no problem has no report`() {
        assertEquals(
            emptyList(),
            "BUILD SUCCESSFUL in 1s\nConfiguration cache entry stored.\nConfiguration cache entry reused.\n"
                .configurationCacheProblems(),
        )
    }
}
