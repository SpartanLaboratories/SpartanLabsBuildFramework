package com.spartanlabs.testing.gating.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.annotation.MarkersConsumers
import com.spartanlabs.testing.support.build.SampleProject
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
 * Gating tests - the consumer sample's repositories: the script of each of its modules takes the mirror of Maven
 * Central that CI's init script gives, in the system property `buildframework.central.mirror`, ahead of Maven Central.
 */
class MarkersConsumersGatingTest {

    @JUnitTest
    fun `each consumer takes CI's mirror ahead of Maven Central`() {
        // The scripts are read, never run, so the repository and the version are placeholders.
        val sample = MarkersConsumers.sample(URI("file:///markers"), "0.0.0")

        listOf(MarkersConsumers.METADATA, MarkersConsumers.POM_ONLY).forEach { consumer ->
            val script = sample.files.getValue("$consumer/${SampleProject.BUILD_SCRIPT_FILE}")
            val mirror = script.indexOf("""providers.systemProperty("buildframework.central.mirror")""")

            // indexOf gives -1 for a text the script lacks.
            assertTrue(mirror >= 0, "$consumer does not read the mirror's address:\n$script")
            assertTrue(mirror < script.indexOf("mavenCentral()"), "$consumer asks Maven Central first:\n$script")
        }
    }
}
