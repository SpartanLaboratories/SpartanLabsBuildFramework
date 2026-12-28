package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.KotlinLine
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - a Kotlin version's major and minor number: the versions that have a line and those that have
 * none, how two lines compare, and how one is written.
 */
class KotlinLineDeterministicTest {

    @ParameterizedTest
    @ValueSource(strings = ["2.3", "2.3.0", "2.3.21", "2.3.0-RC", "2.3.+", "2.3.0.1"])
    fun `a version that starts with two whole numbers is of their line`(version: String) {
        assertEquals(KotlinLine(2, 3), KotlinLine.of(version))
    }

    @ParameterizedTest
    @ValueSource(
        strings = [
            "", "2", "2.", ".3", "[2.0,3.0)", "(,2.5]", "2.+", "2.5+", "+", "latest.release", "+2.3", "2.-3",
            "2.99999999999",
        ],
    )
    fun `any other version, a range among them, has no line`(version: String) {
        assertNull(KotlinLine.of(version))
    }

    @JUnitTest
    fun `lines compare by the major and then the minor number, as numbers`() {
        val sorted = listOf(KotlinLine(1, 9), KotlinLine(2, 0), KotlinLine(2, 9), KotlinLine(2, 10), KotlinLine(3, 0))

        assertEquals(sorted, sorted.reversed().sorted())
    }

    @JUnitTest
    fun `a newer patch is of the same line, and is not above it`() {
        assertEquals(KotlinLine.of("2.3.0"), KotlinLine.of("2.3.21"))
        assertEquals(0, KotlinLine(2, 3).compareTo(KotlinLine(2, 3)))
    }

    @JUnitTest
    fun `a number above 255 compares as any other`() {
        assertTrue(KotlinLine(2, 256) > KotlinLine(2, 255))
        assertEquals(KotlinLine(300, 1000), KotlinLine.of("300.1000.0"))
    }

    @JUnitTest
    fun `a line is written as a language version is`() {
        assertEquals("2.3", KotlinLine(2, 3).toString())
    }
}
