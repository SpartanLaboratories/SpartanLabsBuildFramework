package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.checkUploadWithoutRelease
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the check of an upload to Maven Central in a build that does not release the module, and no build:
 * beside another module's release an upload at a snapshot version passes to Central's repository of snapshots and fails
 * to a directory on this machine.
 */
class UploadWithoutReleaseGatingTest {

    @JUnitTest
    fun `beside a release an upload at a snapshot version passes to a remote repository and fails to a directory`() {
        val release = "task ':a:enableAutomaticMavenCentralPublishing'"
        val snapshots = URI("https://central.sonatype.com/repository/maven-snapshots/")
        val deployment = URI("file:/w/b/build/publishing/mavenCentral/")

        assertTrue(checkUploadWithoutRelease("Project ':b'", "1.0-SNAPSHOT", snapshots, release, false).isSuccess)
        assertTrue(checkUploadWithoutRelease("Project ':b'", "1.0-SNAPSHOT", deployment, release, false).isFailure)
    }
}
