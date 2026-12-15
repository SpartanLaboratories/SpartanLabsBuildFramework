package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.checkFrameworkVersion
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Deterministic tests - the comparison of the framework versions: any difference fails, and nothing else does. */
class FrameworkVersionDeterministicTest {

    @JUnitTest
    fun `the same version passes`() {
        assertTrue(checkFrameworkVersion(buildBase = "1.2.0", own = "1.2.0").isSuccess)
    }

    @ParameterizedTest
    @ValueSource(strings = ["1.1.0", "1.2.1", "2.0.0", "1.2.0-SNAPSHOT", ""])
    fun `an older, a newer or a snapshot version fails, and the failure names both`(buildBase: String) {
        val failure = checkFrameworkVersion(buildBase, own = "1.2.0").exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "build-publishing 1.2.0 cannot run with build-base $buildBase: the plugins of the build framework work " +
                "together at one version only. Apply every one of them at the same version.",
            failure.message,
        )
    }
}
