package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.kotlinFloorRelease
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
//endregion

/**
 * Deterministic tests - the Kotlin release a floor names: the releases that are accepted, each form that is no release
 * in full, and the failure that names the setting.
 */
@OptIn(ExperimentalSpartanBuildApi::class)
class KotlinFloorDeterministicTest {

    @ParameterizedTest
    @ValueSource(strings = ["2.3.0", "2.3.21", "0.0.0", "255.255.255"])
    fun `three numbers from 0 to 255 are the release of those numbers`(floor: String) {
        val (major, minor, patch) = floor.split('.').map(String::toInt)

        assertEquals(KotlinVersion(major, minor, patch), kotlinFloorRelease(floor).getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(
        strings = [
            "",
            "2",
            "2.3",
            "2.3.",
            ".2.3",
            "2..0",
            "2.3.0-RC",
            "2.3.0.1",
            "2.3.0.x",
            "+2.3.0",
            "2.-3.0",
            "2.03.0",
            "2.3.00",
            " 2.3.0",
            "2.3.0 ",
            "2,3,0",
            "2.3.x",
            // Three digits of the Arabic script, which Java reads as numbers.
            "\u0662.\u0663.\u0660",
            "2.3.256",
            "256.0.0",
            "2.3.99999999999",
        ],
    )
    fun `any other value fails, and the failure names the setting`(floor: String) {
        val failure = assertIs<InvalidUserDataException>(kotlinFloorRelease(floor).exceptionOrNull())

        assertEquals(
            "spartanBuild.kotlinFloor is not a Kotlin release: '$floor'. It takes a release in full, such as '2.3.0'.",
            failure.message,
        )
    }
}
