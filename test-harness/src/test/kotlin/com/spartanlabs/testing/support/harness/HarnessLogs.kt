package com.spartanlabs.testing.support.harness

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.Logger
import ch.qos.logback.classic.spi.ILoggingEvent
import ch.qos.logback.classic.spi.ThrowableProxyUtil
import ch.qos.logback.core.read.ListAppender
import org.slf4j.LoggerFactory
//endregion

/**
 * Runs [block] while every event the harness and the test support log, at every level, is recorded, and returns what
 * [block] returned with the events in the order they were logged. The logger of `com.spartanlabs.testing.support` gets a
 * `ListAppender`, the level `TRACE` and no additivity for the block, so the events reach no console, and gets its
 * level, additivity and appenders back afterwards, whether [block] throws or not. The module's tests run one at a time,
 * so no other test logs into the recording.
 *
 * @param block the code whose logging is recorded.
 * @return what [block] returned and the recorded events, a read-only list.
 */
internal fun <T> recordingHarnessLogs(block: () -> T): Pair<T, List<ILoggingEvent>> {
    val logger = LoggerFactory.getLogger(HARNESS_LOGGER) as Logger
    val appender = ListAppender<ILoggingEvent>().apply {
        context = logger.loggerContext
        start()
    }
    val level = logger.level
    val additive = logger.isAdditive
    logger.addAppender(appender)
    logger.level = Level.TRACE
    logger.isAdditive = false
    try {
        return block() to appender.list.toList()
    } finally {
        logger.detachAppender(appender)
        logger.level = level
        logger.isAdditive = additive
        appender.stop()
    }
}

/**
 * The event's formatted message followed by its stack trace, if it carries one: all the text the event can print.
 *
 * @return the message followed by the stack trace, or the message alone when the event carries no throwable.
 */
internal fun ILoggingEvent.text(): String = formattedMessage + throwableProxy?.let(ThrowableProxyUtil::asString).orEmpty()

/**
 * Each event's level and formatted message, in order: what a log case asserts of the events it names.
 *
 * @return each event's level and formatted message, in the order the events were logged.
 */
internal fun List<ILoggingEvent>.levelsAndMessages(): List<Pair<Level, String>> = map { it.level to it.formattedMessage }

private const val HARNESS_LOGGER = "com.spartanlabs.testing.support"
