package com.spartanlabs.testing.gating.build

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the detekt configuration the module ships: it switches on `SuspendFunSwallowedCancellation` and holds
 * nothing else, so every other rule stays as detekt's default rule set has it.
 */
class DetektBaselineGatingTest {

    @JUnitTest
    fun `the shipped configuration switches on SuspendFunSwallowedCancellation and sets nothing else`() {
        val resource = DetektBaselineGatingTest::class.java.getResource("/META-INF/spartanlabs/detekt-baseline.yml")
        val settings = checkNotNull(resource).readText().lines().filterNot { it.isBlank() || it.startsWith("#") }

        assertEquals(listOf("coroutines:", "  SuspendFunSwallowedCancellation:", "    active: true"), settings)
    }
}
