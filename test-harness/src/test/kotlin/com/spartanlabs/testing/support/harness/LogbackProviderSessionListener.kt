package com.spartanlabs.testing.support.harness

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.ILoggerFactory
import org.slf4j.LoggerFactory
// 4.3 Testing
import org.junit.platform.launcher.LauncherSession
import org.junit.platform.launcher.LauncherSessionListener
//endregion

/**
 * Binds the slf4j of this module's test JVM to logback when the JUnit Platform launcher session opens, and leaves no
 * system property set.
 *
 * The test runtime classpath holds two slf4j providers, logback's and the one inside the Gradle API jar, so the tests
 * name theirs with the system property `slf4j.provider`. It is set only while slf4j binds, which slf4j does once. As a
 * system property of a `Test` task it would also reach the copies of slf4j in Gradle's test worker and in the Tooling
 * API's implementation, which cannot load logback and print an error, and the Tooling API passes every system property
 * of the test JVM to each nested build. The session opens after the worker's slf4j has bound and before any test class
 * is loaded. `slf4j.internal.verbosity` is `WARN` for the bind, so slf4j does not announce the provider it was given.
 *
 * Registered in `META-INF/services/org.junit.platform.launcher.LauncherSessionListener`, which `ServiceLoader` reads; a
 * class, since `ServiceLoader` needs a public constructor with no parameters. The internal constructor takes the
 * properties to set and the bind to run, so a test can run [bindLogback] on properties and a logger factory of its own.
 *
 * @param properties the properties the provider's name and the verbosity are set on while slf4j binds.
 * @param bind binds slf4j and returns the logger factory it bound.
 */
class LogbackProviderSessionListener internal constructor(
    private val properties: Properties,
    private val bind: () -> ILoggerFactory,
) : LauncherSessionListener {

    /** The listener `ServiceLoader` creates: it sets the JVM's system properties and binds slf4j's own logger factory. */
    constructor() : this(System.getProperties(), LoggerFactory::getILoggerFactory)

    /**
     * Binds slf4j to logback ([bindLogback]).
     *
     * @param session the session that opened.
     * @throws IllegalStateException if slf4j binds another provider, as it does when logback is not on the test runtime
     *   classpath.
     */
    override fun launcherSessionOpened(session: LauncherSession) {
        bindLogback()
    }

    /**
     * Sets `slf4j.provider` to logback's provider and `slf4j.internal.verbosity` to `WARN` on [properties], runs [bind],
     * checks that it bound logback, and puts both properties back as they were, or removes them, whether the check holds
     * or not.
     *
     * @throws IllegalStateException if [bind] returns another logger factory than logback's, naming its class.
     */
    internal fun bindLogback() {
        withProperties(properties, PROVIDER_PROPERTY to LOGBACK_PROVIDER, VERBOSITY_PROPERTY to "WARN") {
            val bound = bind().javaClass.name
            check(bound == LOGBACK_CONTEXT) { "slf4j bound $bound, not logback's $LOGBACK_CONTEXT" }
        }
    }

    private companion object {
        const val PROVIDER_PROPERTY = "slf4j.provider"
        const val VERBOSITY_PROPERTY = "slf4j.internal.verbosity"
        const val LOGBACK_PROVIDER = "ch.qos.logback.classic.spi.LogbackServiceProvider"
        const val LOGBACK_CONTEXT = "ch.qos.logback.classic.LoggerContext"
    }
}

// Runs block with each of values set in properties, then puts each back as it was, or removes it.
private fun withProperties(properties: Properties, vararg values: Pair<String, String>, block: () -> Unit) {
    val previous = values.map { (key, _) -> key to properties.getProperty(key) }
    values.forEach { (key, value) -> properties.setProperty(key, value) }
    try {
        block()
    } finally {
        previous.forEach { (key, value) -> if (value == null) properties.remove(key) else properties.setProperty(key, value) }
    }
}
