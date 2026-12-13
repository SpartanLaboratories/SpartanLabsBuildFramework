package com.spartanlabs.testing.component.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
import com.spartanlabs.testing.support.harness.text
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.IOException
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.Logger
import ch.qos.logback.classic.spi.ILoggingEvent
import ch.qos.logback.core.Appender
import ch.qos.logback.core.read.ListAppender
import io.github.oshai.kotlinlogging.KotlinLogging
import org.slf4j.LoggerFactory
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the recorder of the harness's log: a recording returns the value of its block and every event the
 * block logs, at every level and in order, and passes none on; the text of an event is its message, followed by the
 * stack trace of the throwable it carries, with its cause; and the recorded logger has its level, additivity and
 * appenders back after a block that returns and after one that throws.
 */
class HarnessLogsComponentTest {

    // The logger a recording changes, and one under it, where the harness's and the test support's own loggers are.
    private val recordedLogger = LoggerFactory.getLogger("com.spartanlabs.testing.support") as Logger
    private val log = KotlinLogging.logger("com.spartanlabs.testing.support.sample")

    private fun state(): LoggerState =
        LoggerState(recordedLogger.level, recordedLogger.isAdditive, recordedLogger.iteratorForAppenders().asSequence().toList())

    // Gives the recorded logger a level and an appender of the test's own, once additive and once not, and checks that
    // each state is there again after record. Neither leaving what a recording sets nor putting defaults back passes.
    // The logger ends as the test found it.
    private fun assertPutsTheLoggerBack(record: () -> Unit) {
        val found = state()
        val appender = ListAppender<ILoggingEvent>().apply {
            context = recordedLogger.loggerContext
            start()
        }
        recordedLogger.addAppender(appender)
        recordedLogger.level = Level.ERROR
        try {
            listOf(true, false).forEach { additive ->
                recordedLogger.isAdditive = additive

                record()

                assertEquals(LoggerState(Level.ERROR, additive, found.appenders + appender), state())
            }
        } finally {
            recordedLogger.detachAppender(appender)
            recordedLogger.level = found.level
            recordedLogger.isAdditive = found.additive
            appender.stop()
        }
    }

    @JUnitTest
    fun `a recording returns the block's value and the events of every level in the order they were logged`() {
        val (value, events) = recordingHarnessLogs {
            log.trace { "first" }
            log.debug { "second" }
            log.info { "third" }
            log.warn { "fourth" }
            log.error { "fifth" }
            "the block's value"
        }

        assertEquals("the block's value", value)
        assertEquals(
            listOf(
                Level.TRACE to "first",
                Level.DEBUG to "second",
                Level.INFO to "third",
                Level.WARN to "fourth",
                Level.ERROR to "fifth",
            ),
            events.levelsAndMessages(),
        )
    }

    @JUnitTest
    fun `during a recording the recorded logger takes every level and passes no event on`() {
        val (during, _) = recordingHarnessLogs { state() }

        assertEquals(Level.TRACE, during.level)
        assertFalse(during.additive)
    }

    @JUnitTest
    fun `the text of an event without a throwable is its message`() {
        val (_, events) = recordingHarnessLogs { log.info { "wrote 2 files" } }

        assertEquals("wrote 2 files", events.single().text())
    }

    @JUnitTest
    fun `the text of an event with a throwable is its message followed by the stack trace, with the cause`() {
        val failure = IllegalStateException("the failure", IOException("its cause"))

        val (_, events) = recordingHarnessLogs { log.warn(failure) { "could not write" } }

        val text = events.single().text()
        assertTrue(text.startsWith("could not write" + "java.lang.IllegalStateException: the failure"), text)
        assertTrue("\tat ${HarnessLogsComponentTest::class.java.name}." in text, text)
        assertTrue("Caused by: java.io.IOException: its cause" in text, text)
    }

    @JUnitTest
    fun `the recorded logger has its level, additivity and appenders back after a block that returns`() {
        assertPutsTheLoggerBack { recordingHarnessLogs { log.info { "recorded" } } }
    }

    @JUnitTest
    fun `the recorded logger has its level, additivity and appenders back after a block that throws`() {
        val failure = IllegalStateException("the block's failure")

        assertPutsTheLoggerBack {
            assertSame(failure, assertFailsWith<IllegalStateException> { recordingHarnessLogs { throw failure } })
        }
    }

    // What a recording changes of the recorded logger while its block runs.
    private data class LoggerState(val level: Level?, val additive: Boolean, val appenders: List<Appender<ILoggingEvent>>)
}
