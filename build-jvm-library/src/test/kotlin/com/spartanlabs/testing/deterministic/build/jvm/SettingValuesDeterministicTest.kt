package com.spartanlabs.testing.deterministic.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.annotationName
import com.spartanlabs.build.jvm.jvmTarget
import com.spartanlabs.build.jvm.kotlinVersion
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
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
 * Deterministic tests - what each setting of `spartanBuild` means to the tools: the Java floor, the Kotlin versions and
 * the opt-in marker, and the failure that names the setting of a value that is not valid.
 */
class SettingValuesDeterministicTest {

    private fun assertInvalid(message: String, result: Result<*>) {
        val failure = assertIs<InvalidUserDataException>(result.exceptionOrNull())
        assertEquals(message, failure.message)
    }

    @JUnitTest
    fun `a floor from 11 up is the Kotlin target of that release`() {
        assertEquals(JvmTarget.JVM_11, jvmTarget(11).getOrThrow())
        assertEquals(JvmTarget.JVM_17, jvmTarget(17).getOrThrow())
        assertEquals(JvmTarget.entries.last(), jvmTarget(JvmTarget.entries.last().target.toInt()).getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(ints = [-1, 0, 1, 8, 9, 10, 99])
    fun `a floor below 11 or unknown to the Kotlin plugin fails`(floor: Int) {
        val newest = JvmTarget.entries.last().target

        assertInvalid(
            "spartanBuild.javaFloor is not a Java release from 11 to $newest: '$floor'. It takes the oldest release " +
                "the library runs on, such as 17.",
            jvmTarget(floor),
        )
    }

    @JUnitTest
    fun `a Kotlin version is the Kotlin plugin's of that name`() {
        assertEquals(KotlinVersion.KOTLIN_2_5, kotlinVersion("kotlinLanguageVersion", "2.5").getOrThrow())
        assertEquals(KotlinVersion.KOTLIN_2_4, kotlinVersion("kotlinApiVersion", "2.4").getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "2", "2.5.0", " 2.5", "2,5", "KOTLIN_2_5", "9.9"])
    fun `a version the Kotlin plugin does not know fails, and the failure names the setting it is in`(version: String) {
        val endings = mapOf(
            "kotlinLanguageVersion" to " While it is unset, it follows spartanBuild.kotlinFloor.",
            "kotlinApiVersion" to "",
        )

        endings.forEach { (setting, ending) ->
            assertInvalid(
                "spartanBuild.$setting is not a version the Kotlin plugin knows: '$version'. It takes " +
                    "\"major.minor\", such as '2.5'.$ending",
                kotlinVersion(setting, version),
            )
        }
    }

    @ParameterizedTest
    @ValueSource(strings = ["com.example.ExampleApi", "a.B", "com.acme2.my_library.Marker", "a.Api\$Marker"])
    fun `a marker with its package is taken as it is`(marker: String) {
        assertEquals(marker, annotationName(marker).getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(
        strings = [
            "",
            "Marker",
            "com.example.",
            ".Marker",
            "com..Marker",
            "com.example.*",
            "com/Marker",
            "com.example.1Marker",
        ],
    )
    fun `a marker that is no qualified name fails`(marker: String) {
        assertInvalid(
            "spartanBuild.experimentalMarker is not a qualified name: '$marker'. It takes the annotation's name with " +
                "its package, such as 'com.example.ExperimentalExampleApi'.",
            annotationName(marker),
        )
    }
}
