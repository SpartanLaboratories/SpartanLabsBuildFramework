package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
import com.spartanlabs.build.publishing.PomSettings
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the type of `customize`: the type argument of its `Action`, Gradle's `MavenPom`, carries the marker
 * [SpartanBuildDsl], which keeps the settings of the outer blocks out of a script's reach inside the block. The
 * compiler keeps a type's annotation in the class's Kotlin metadata alone, which Kotlin's reflection reads: the one
 * that Gradle's API brings to the test's class path.
 */
class SettingsBlocksGatingTest {

    @JUnitTest
    fun `the type argument of customize carries the marker`() {
        val pom = PomSettings::customize.parameters.last().type.arguments.single().type

        assertTrue(pom?.annotations.orEmpty().any { it is SpartanBuildDsl }, "$pom: ${pom?.annotations}")
    }
}
