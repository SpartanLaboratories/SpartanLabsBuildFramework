package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.signsFor
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the signing decision of `buildframework.test-repository`, on the names of the publish
 * tasks Gradle registers: a build signs a module's publications unless every publish task of the module it runs publishes to
 * the test repository; a repository whose name merely ends in `Test` is another repository.
 */
class SigningDecisionDeterministicTest {

    @JUnitTest
    fun `a build that runs no publish task signs`() {
        assertTrue(signsFor(emptyList()))
    }

    @JUnitTest
    fun `a build that publishes only to the test repository does not sign`() {
        assertFalse(
            signsFor(
                listOf(
                    "publishAllPublicationsToTestRepository",
                    "publishPluginMavenPublicationToTestRepository",
                ),
            ),
        )
    }

    @JUnitTest
    fun `a build that publishes to the test repository and elsewhere signs`() {
        assertTrue(signsFor(listOf("publishAllPublicationsToTestRepository", "publishMavenPublicationToMavenLocal")))
    }

    @JUnitTest
    fun `a build that publishes only to Maven local signs`() {
        assertTrue(signsFor(listOf("publishJvmPublicationToMavenLocal")))
    }

    @JUnitTest
    fun `a build that publishes to Maven Central signs`() {
        assertTrue(signsFor(listOf("publishJvmPublicationToMavenCentralRepository")))
    }

    @JUnitTest
    fun `a build that publishes to another repository whose name ends in Test signs`() {
        assertTrue(signsFor(listOf("publishJvmPublicationToLatestTestRepository")))
    }
}
