package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.missingSetting
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.CsvSource
//endregion

/**
 * Deterministic tests - the failure of a required setting no script has set: its message names the setting and what it
 * takes.
 */
class RequiredSettingDeterministicTest {

    @ParameterizedTest
    @CsvSource(
        delimiter = '|',
        quoteCharacter = '"',
        value = [
            "repository.url | 'https://github.com/<owner>/<repository>' | spartanBuild.repository.url has no value. " +
                "It takes 'https://github.com/<owner>/<repository>'.",
            "pom.description | what the library does, in a sentence | spartanBuild.pom.description has no value. " +
                "It takes what the library does, in a sentence.",
            "apiDocs.footer | the text at the foot of every page | spartanBuild.apiDocs.footer has no value. " +
                "It takes the text at the foot of every page.",
        ],
    )
    fun `the message names the setting and what it takes`(setting: String, takes: String, message: String) {
        assertEquals(message, missingSetting(setting, takes).message)
    }
}
