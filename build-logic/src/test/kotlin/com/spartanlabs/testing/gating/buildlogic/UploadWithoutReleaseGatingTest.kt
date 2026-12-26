package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.checkUploadWithoutRelease
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the upload decision of `buildframework.publication`, for a build that uploads a module to Maven
 * Central and does not release it. Beside another module's release an upload at a snapshot version passes and one at a
 * release version fails. The test calls the decision alone and runs no build.
 */
class UploadWithoutReleaseGatingTest {

    @JUnitTest
    fun `beside a release an upload at a snapshot version passes and one at a release version fails`() {
        val release = "task ':a:enableAutomaticMavenCentralPublishing'"

        assertTrue(checkUploadWithoutRelease("Project ':b'", "1.0-SNAPSHOT", release, othersHidden = false).isSuccess)
        assertTrue(checkUploadWithoutRelease("Project ':b'", "1.0", release, othersHidden = false).isFailure)
    }
}
