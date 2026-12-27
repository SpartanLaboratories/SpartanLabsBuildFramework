package com.spartanlabs.testing.gating.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.explainValidatorFailure
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserCodeException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the failure that `explainValidatorFailure` gives for a violation of isolated projects in a project
 * with a project below it: its message names the project. The function is called directly, and no plugin is applied.
 */
class RefusalsGatingTest {

    @JUnitTest
    fun `with isolated projects, a project with a project below it is refused with its name`() {
        val refusal = explainValidatorFailure(
            InvalidUserCodeException("No access."),
            project = "project ':core'",
            isolatedProjects = true,
            hasChildProjects = true,
        )

        val message = refusal.message.orEmpty()
        assertTrue("build-jvm-library cannot be applied to project ':core'" in message, message)
    }
}
