package com.spartanlabs.testing.deterministic.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.explainValidatorFailure
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.GradleScriptException
import org.gradle.api.InvalidUserCodeException
import org.gradle.api.InvalidUserDataException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertSame
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - what a failure to apply the validator becomes: a violation of isolated projects in a project
 * with projects below it gets the message that says what to do, and any other failure comes back as it is.
 */
class ValidatorFailureDeterministicTest {

    // As Gradle gives it: the violation is the cause of the failure to apply the plugin.
    private val violation = GradleException("Failed to apply plugin.", InvalidUserCodeException("No access."))

    private fun explain(failure: Throwable, isolatedProjects: Boolean = true, hasChildProjects: Boolean = true) =
        explainValidatorFailure(failure, "project ':core'", isolatedProjects, hasChildProjects)

    @JUnitTest
    fun `a violation gets the message, and keeps the failure as its cause`() {
        val explained = assertIs<GradleScriptException>(explain(violation))

        assertEquals(
            "build-jvm-library cannot be applied to project ':core' with Gradle's isolated projects while it has " +
                "projects below it: the binary-compatibility validator it applies configures each of them. Move the " +
                "library into a module of its own with no project below it, or turn isolated projects off.",
            explained.message,
        )
        assertSame(violation, explained.cause)
    }

    @JUnitTest
    fun `a violation that is the failure itself gets the message`() {
        val itself = InvalidUserCodeException("No access.")

        assertSame(itself, assertIs<GradleScriptException>(explain(itself)).cause)
    }

    @JUnitTest
    fun `a violation several causes deep gets the message`() {
        val deep = GradleException("Outermost.", GradleException("Outer.", violation))

        assertSame(deep, assertIs<GradleScriptException>(explain(deep)).cause)
    }

    @JUnitTest
    fun `with isolated projects off, the failure comes back as it is`() {
        assertSame(violation, explain(violation, isolatedProjects = false))
    }

    @JUnitTest
    fun `with no project below, the failure comes back as it is`() {
        assertSame(violation, explain(violation, hasChildProjects = false))
    }

    // Two library projects below one another give this one.
    @JUnitTest
    fun `a failure that is no violation comes back as it is`() {
        val other = GradleException("Failed to apply plugin.", InvalidUserDataException("Already there."))

        assertSame(other, explain(other))
    }
}
