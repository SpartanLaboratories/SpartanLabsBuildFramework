package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.checkUploadWithoutRelease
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
import org.junit.jupiter.params.provider.CsvSource
import org.junit.jupiter.params.provider.NullSource
import org.junit.jupiter.params.provider.ValueSource
//endregion

/**
 * Deterministic tests - the upload decision of `buildframework.publication`, for a build that uploads a module to Maven
 * Central and does not release it. An upload at a snapshot version passes, and so does one that nothing could release;
 * any other fails beside another module's release, and where the tasks of the build's other projects are hidden. A
 * missing version counts as a release version.
 */
class UploadWithoutReleaseDeterministicTest {

    @ParameterizedTest
    @CsvSource(
        "1.0-SNAPSHOT, true, false",
        "1.0-SNAPSHOT, false, true",
        "1.0-SNAPSHOT, true, true",
        "1.0-SNAPSHOT, false, false",
        "1.0, false, false",
        ", false, false",
    )
    fun `an upload at a snapshot version passes, and so does one nothing could release`(
        version: String?,
        released: Boolean,
        othersHidden: Boolean,
    ) {
        val release = if (released) RELEASE else null

        assertTrue(checkUploadWithoutRelease(MODULE, version, release, othersHidden).isSuccess)
    }

    @ParameterizedTest
    @CsvSource(
        "1.0, false",
        "1.0, true",
        ", false",
        ", true",
    )
    fun `beside another module's release any other upload fails, and the failure names the module and the release`(
        version: String?,
        othersHidden: Boolean,
    ) {
        val failure = checkUploadWithoutRelease(MODULE, version, RELEASE, othersHidden).exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':a:enableAutomaticMavenCentralPublishing' releases all of it. Release this module as well, " +
                "with its publishAndReleaseToMavenCentral, or upload it in a build that releases nothing.",
            failure.message,
        )
    }

    @ParameterizedTest
    @NullSource
    @ValueSource(strings = ["1.0"])
    fun `with the other projects' tasks hidden any other upload fails, and the failure says what to do`(version: String?) {
        val failure = checkUploadWithoutRelease(MODULE, version, release = null, othersHidden = true).exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "Project ':b' is uploaded to Maven Central without its release, and with Gradle's isolated projects the " +
                "plugin cannot see whether another module releases the build's upload. Release this module with its " +
                "publishAndReleaseToMavenCentral, or upload it with isolated projects off.",
            failure.message,
        )
    }

    private companion object {
        const val MODULE = "Project ':b'"
        const val RELEASE = "task ':a:enableAutomaticMavenCentralPublishing'"
    }
}
