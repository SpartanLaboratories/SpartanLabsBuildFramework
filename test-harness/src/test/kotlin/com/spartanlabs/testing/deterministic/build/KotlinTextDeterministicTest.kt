package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.kotlinString
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [kotlinString]: the Kotlin string literal of a text, quotes included, with the backslash, the
 * quote and the dollar sign escaped and a line feed, a carriage return and a tab written as their escapes.
 */
class KotlinTextDeterministicTest {

    @JUnitTest
    fun `a plain text is quoted unchanged`() {
        assertEquals("\"plain\"", kotlinString("plain"))
    }

    @JUnitTest
    fun `the empty string is two quotes`() {
        assertEquals("\"\"", kotlinString(""))
    }

    @JUnitTest
    fun `a backslash is escaped`() {
        assertEquals("\"a\\\\b\"", kotlinString("a\\b"))
    }

    @JUnitTest
    fun `a quote is escaped`() {
        assertEquals("\"a\\\"b\"", kotlinString("a\"b"))
    }

    @JUnitTest
    fun `a dollar sign is escaped`() {
        assertEquals("\"a\\\$b\"", kotlinString("a\$b"))
    }

    @JUnitTest
    fun `a line feed is written as backslash n`() {
        assertEquals("\"a\\nb\"", kotlinString("a\nb"))
    }

    @JUnitTest
    fun `a carriage return is written as backslash r`() {
        assertEquals("\"a\\rb\"", kotlinString("a\rb"))
    }

    @JUnitTest
    fun `a tab is written as backslash t`() {
        assertEquals("\"a\\tb\"", kotlinString("a\tb"))
    }
}
