package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.checkUploadWithoutRelease
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.CsvSource
//endregion

/**
 * Deterministic tests - the check of an upload to Maven Central in a build that does not release the module. An upload
 * at a snapshot version to a remote repository, one that is not a directory on this machine, passes, and so does any
 * upload that nothing could release; any other fails beside another module's release, and where the tasks of the
 * build's other projects are hidden. A missing version counts as a release version, and a missing repository as a
 * directory on this machine.
 */
class UploadWithoutReleaseDeterministicTest {

    @ParameterizedTest
    @CsvSource(
        "1.0-SNAPSHOT, $SNAPSHOTS, true, false",
        "1.0-SNAPSHOT, $SNAPSHOTS, false, true",
        "1.0, $DEPLOYMENT, false, false",
        ", , false, false",
    )
    fun `an upload at a snapshot version to a remote repository passes, and so does one nothing could release`(
        version: String?,
        repository: String?,
        released: Boolean,
        othersHidden: Boolean,
    ) {
        val release = if (released) RELEASE else null

        assertTrue(checkUploadWithoutRelease(MODULE, version, repository?.let(::URI), release, othersHidden).isSuccess)
    }

    @ParameterizedTest
    @CsvSource(
        "1.0, $SNAPSHOTS",
        "1.0, $DEPLOYMENT",
        "1.0-SNAPSHOT, $DEPLOYMENT",
        "1.0-SNAPSHOT, ",
        ", $SNAPSHOTS",
        ", $DEPLOYMENT",
    )
    fun `beside another module's release any other upload fails, and the failure names the module and the release`(
        version: String?,
        repository: String?,
    ) {
        val failure = checkUploadWithoutRelease(MODULE, version, repository?.let(::URI), RELEASE, othersHidden = false)
            .exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':a:enableAutomaticMavenCentralPublishing' releases all of it. Release this module as well, " +
                "with its publishAndReleaseToMavenCentral, or upload it in a build that releases nothing.",
            failure.message,
        )
    }

    @ParameterizedTest
    @CsvSource(
        "1.0, $SNAPSHOTS",
        "1.0-SNAPSHOT, $DEPLOYMENT",
        ", ",
    )
    fun `with the other projects' tasks hidden any other upload fails, and the failure says what to do`(
        version: String?,
        repository: String?,
    ) {
        val failure = checkUploadWithoutRelease(MODULE, version, repository?.let(::URI), null, othersHidden = true)
            .exceptionOrNull()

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
        const val SNAPSHOTS = "https://central.sonatype.com/repository/maven-snapshots/"
        const val DEPLOYMENT = "file:/w/b/build/publishing/mavenCentral/"
    }
}
