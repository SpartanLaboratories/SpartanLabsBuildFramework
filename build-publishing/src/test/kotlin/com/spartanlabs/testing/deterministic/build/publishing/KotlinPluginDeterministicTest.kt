package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.findsKotlinPlugin
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Deterministic tests - whether a class loader finds the Kotlin plugin: one that holds it does, and another not. */
class KotlinPluginDeterministicTest {

    @JUnitTest
    fun `a class loader with the Kotlin plugin finds it`() {
        assertTrue(findsKotlinPlugin(checkNotNull(javaClass.classLoader)))
    }

    @JUnitTest
    fun `a class loader without the Kotlin plugin does not`() {
        assertFalse(findsKotlinPlugin(ClassLoader.getPlatformClassLoader()))
    }
}
