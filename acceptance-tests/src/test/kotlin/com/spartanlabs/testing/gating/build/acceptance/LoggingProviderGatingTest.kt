package com.spartanlabs.testing.gating.build.acceptance

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.ServiceLoader
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.LoggerFactory
import org.slf4j.spi.SLF4JServiceProvider
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the logging provider in the module's test JVM: slf4j finds Gradle's own provider, which the harness
 * brings, and no other, and is bound to it; and logback, which the framework's JVM library plugin adds to the tests'
 * run time, is not on the class path.
 */
class LoggingProviderGatingTest {

    @JUnitTest
    fun `slf4j finds Gradle's provider alone and is bound to it`() {
        val providers = ServiceLoader.load(SLF4JServiceProvider::class.java).map { it.javaClass.name }

        // Both names below are Gradle's internal classes, which a Gradle upgrade may rename.
        assertEquals(listOf("org.gradle.internal.logging.slf4j.StaticLoggerProvider"), providers)
        assertEquals(
            "org.gradle.internal.logging.slf4j.OutputEventListenerBackedLoggerContext",
            LoggerFactory.getILoggerFactory().javaClass.name,
        )
    }

    @JUnitTest
    fun `logback is not on the test run-time class path`() {
        // One class of each of logback's two artifacts, logback-classic and logback-core.
        listOf("ch/qos/logback/classic/LoggerContext.class", "ch/qos/logback/core/Context.class")
            .forEach { assertNull(javaClass.classLoader.getResource(it), it) }
    }
}
