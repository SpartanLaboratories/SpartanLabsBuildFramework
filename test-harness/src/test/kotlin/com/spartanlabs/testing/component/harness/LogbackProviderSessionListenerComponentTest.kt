package com.spartanlabs.testing.component.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.LogbackProviderSessionListener
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Proxy
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.LoggerContext
import org.slf4j.helpers.NOPLoggerFactory
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.platform.launcher.LauncherSession
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [LogbackProviderSessionListener]'s bind, on properties and a logger factory of the test's own: it
 * sets slf4j's provider and verbosity while slf4j binds and puts back what the properties held, whether the bind gives
 * logback's logger factory, gives another, which fails naming it, or throws; and the launcher session's opening runs
 * that bind.
 */
class LogbackProviderSessionListenerComponentTest {

    @JUnitTest
    fun `the bind sets the provider and the verbosity and leaves neither set`() {
        val properties = Properties()
        var seen: Pair<String?, String?>? = null

        LogbackProviderSessionListener(properties) {
            seen = properties.getProperty("slf4j.provider") to properties.getProperty("slf4j.internal.verbosity")
            LoggerContext()
        }.bindLogback()

        assertEquals("ch.qos.logback.classic.spi.LogbackServiceProvider" to "WARN", seen)
        assertTrue(properties.isEmpty, properties.toString())
    }

    @JUnitTest
    fun `a property that held a value holds it again after the bind`() {
        val properties = Properties().apply {
            setProperty("slf4j.provider", "earlier.Provider")
            setProperty("slf4j.internal.verbosity", "DEBUG")
        }

        LogbackProviderSessionListener(properties) { LoggerContext() }.bindLogback()

        assertEquals("earlier.Provider", properties.getProperty("slf4j.provider"))
        assertEquals("DEBUG", properties.getProperty("slf4j.internal.verbosity"))
    }

    @JUnitTest
    fun `a bind to another provider fails naming it and still restores the properties`() {
        val properties = Properties()

        val failure = assertFailsWith<IllegalStateException> {
            LogbackProviderSessionListener(properties) { NOPLoggerFactory() }.bindLogback()
        }

        assertEquals(
            "slf4j bound org.slf4j.helpers.NOPLoggerFactory, not logback's ch.qos.logback.classic.LoggerContext",
            failure.message,
        )
        assertTrue(properties.isEmpty, properties.toString())
    }

    @JUnitTest
    fun `a failed bind puts back what the properties held`() {
        val properties = Properties().apply {
            setProperty("slf4j.provider", "earlier.Provider")
            setProperty("slf4j.internal.verbosity", "DEBUG")
        }

        assertFailsWith<IllegalStateException> { LogbackProviderSessionListener(properties) { NOPLoggerFactory() }.bindLogback() }

        assertEquals("earlier.Provider", properties.getProperty("slf4j.provider"))
        assertEquals("DEBUG", properties.getProperty("slf4j.internal.verbosity"))
    }

    @JUnitTest
    fun `a bind that throws leaves neither property set`() {
        val properties = Properties()

        val failure = assertFailsWith<UnsupportedOperationException> {
            LogbackProviderSessionListener(properties) { throw UnsupportedOperationException("bind failed") }.bindLogback()
        }

        assertEquals("bind failed", failure.message)
        assertTrue(properties.isEmpty, properties.toString())
    }

    @JUnitTest
    fun `the session's opening runs the bind`() {
        LogbackProviderSessionListener(Properties()) { LoggerContext() }.launcherSessionOpened(unusedSession())

        val failure = assertFailsWith<IllegalStateException> {
            LogbackProviderSessionListener(Properties()) { NOPLoggerFactory() }.launcherSessionOpened(unusedSession())
        }

        assertEquals(
            "slf4j bound org.slf4j.helpers.NOPLoggerFactory, not logback's ch.qos.logback.classic.LoggerContext",
            failure.message,
        )
    }

    // A session the listener never calls: a call to any of its methods fails the test.
    private fun unusedSession(): LauncherSession =
        Proxy.newProxyInstance(LauncherSession::class.java.classLoader, arrayOf(LauncherSession::class.java)) { _, method, _ ->
            error("the listener does not use the session: ${method.name}")
        } as LauncherSession
}
