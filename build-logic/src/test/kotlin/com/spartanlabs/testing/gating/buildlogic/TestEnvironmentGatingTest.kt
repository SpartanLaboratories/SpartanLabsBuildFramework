package com.spartanlabs.testing.gating.buildlogic

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the environment of build-logic's own test JVMs: the task running the test filtered it, so it holds the
 * marker `BUILDFRAMEWORK_TEST_ENVIRONMENT=filtered` and no variable whose name starts with `ORG_GRADLE_PROJECT_`, the
 * canary the same action plants before its copy included.
 */
class TestEnvironmentGatingTest {

    @JUnitTest
    fun `the task running the test filtered its environment`() {
        assertEquals("filtered", System.getenv("BUILDFRAMEWORK_TEST_ENVIRONMENT"))
    }

    @JUnitTest
    fun `no ORG_GRADLE_PROJECT_ variable reaches the test JVM`() {
        assertEquals(emptyList(), System.getenv().keys.filter { it.startsWith("ORG_GRADLE_PROJECT_") }.sorted())
    }
}
