package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [NestedBuild.scrubbedEnvironment] on a map the test gives: a variable whose name starts with
 * `ORG_GRADLE_PROJECT_`, in any case, is removed, the bare prefix among them; the others are kept, a name that only
 * holds the prefix further in, or lacks its last underscore, among them; and the map given is left unchanged.
 */
class NestedBuildDeterministicTest {

    @JUnitTest
    fun `the scrub removes the prefixed variables in either case and keeps the others`() {
        val source = mapOf(
            "ORG_GRADLE_PROJECT_a" to "1",
            "org_gradle_project_b" to "2",
            "ORG_GRADLE_OTHER" to "3",
            "PATH" to "4",
        )

        assertEquals(mapOf("ORG_GRADLE_OTHER" to "3", "PATH" to "4"), NestedBuild.scrubbedEnvironment(source))
    }

    @JUnitTest
    fun `the scrub leaves its input unchanged`() {
        val source = mapOf("ORG_GRADLE_PROJECT_a" to "1", "PATH" to "4")

        NestedBuild.scrubbedEnvironment(source)

        assertEquals(mapOf("ORG_GRADLE_PROJECT_a" to "1", "PATH" to "4"), source)
    }

    @JUnitTest
    fun `the scrub removes a name that starts with the prefix in any case and the bare prefix, and keeps the others`() {
        val source = mapOf(
            "X_ORG_GRADLE_PROJECT_a" to "1",
            "ORG_GRADLE_PROJECT" to "2",
            "Org_Gradle_Project_c" to "3",
            "ORG_GRADLE_PROJECT_" to "4",
        )

        assertEquals(mapOf("X_ORG_GRADLE_PROJECT_a" to "1", "ORG_GRADLE_PROJECT" to "2"), NestedBuild.scrubbedEnvironment(source))
    }
}
