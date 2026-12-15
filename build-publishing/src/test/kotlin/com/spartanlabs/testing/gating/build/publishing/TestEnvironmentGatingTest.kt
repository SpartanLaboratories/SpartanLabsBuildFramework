package com.spartanlabs.testing.gating.build.publishing

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the environment of the module's test JVM: the marker its build script sets is there, and no variable
 * that sets a Gradle property is, so a signing key or a Maven Central account of the machine reaches no in-memory
 * project.
 */
class TestEnvironmentGatingTest {

    @JUnitTest
    fun `no variable that sets a Gradle property reaches the test JVM`() {
        assertEquals("filtered", System.getenv("BUILDFRAMEWORK_TEST_ENVIRONMENT"))
        assertEquals(emptyList(), System.getenv().keys.filter { it.startsWith("ORG_GRADLE_PROJECT_") })
    }
}
