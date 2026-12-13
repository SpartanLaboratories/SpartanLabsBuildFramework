package com.spartanlabs.testing.gating.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.LogbackProviderSessionListener
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.ServiceLoader
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.LoggerFactory
// 4.3 Testing
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertNull
import org.junit.platform.launcher.LauncherSessionListener
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - [LogbackProviderSessionListener] in the test JVM it ran in when the launcher session opened: it is
 * registered for the JUnit Platform launcher, slf4j is bound to logback, and neither system property it sets is left
 * set.
 */
class LogbackProviderSessionListenerGatingTest {

    @JUnitTest
    fun `the listener is registered for the JUnit Platform launcher`() {
        val registered = ServiceLoader.load(LauncherSessionListener::class.java).map { it.javaClass.name }

        assertContains(registered, LogbackProviderSessionListener::class.java.name)
    }

    @JUnitTest
    fun `slf4j is bound to logback`() {
        assertEquals("ch.qos.logback.classic.LoggerContext", LoggerFactory.getILoggerFactory().javaClass.name)
    }

    @JUnitTest
    fun `neither property the listener sets is left set`() {
        assertNull(System.getProperty("slf4j.provider"))
        assertNull(System.getProperty("slf4j.internal.verbosity"))
    }
}
