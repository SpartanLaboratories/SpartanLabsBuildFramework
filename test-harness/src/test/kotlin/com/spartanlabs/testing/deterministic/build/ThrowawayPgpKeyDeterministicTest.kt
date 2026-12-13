package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [ThrowawayPgpKey.asPropertyValue]: each line feed of a text is written as the two characters
 * `\n`, and each carriage return is dropped, alone or before a line feed; a text with neither is unchanged.
 */
class ThrowawayPgpKeyDeterministicTest {

    @JUnitTest
    fun `the property value writes each line feed as two characters and drops carriage returns`() {
        assertEquals("a\\nb\\nc\\n", ThrowawayPgpKey.asPropertyValue("a\r\nb\nc\n"))
    }

    @JUnitTest
    fun `a lone carriage return is dropped, a text without a line break is unchanged and each empty line is kept`() {
        assertEquals("ab", ThrowawayPgpKey.asPropertyValue("a\rb\r"))
        assertEquals("abc", ThrowawayPgpKey.asPropertyValue("abc"))
        assertEquals("", ThrowawayPgpKey.asPropertyValue(""))
        assertEquals("\\n\\n", ThrowawayPgpKey.asPropertyValue("\n\n"))
    }
}
