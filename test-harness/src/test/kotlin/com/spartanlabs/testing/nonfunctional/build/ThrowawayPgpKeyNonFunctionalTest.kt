package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
import com.spartanlabs.testing.support.harness.text
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.spi.ILoggingEvent
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the throwaway key kept out of the log: while [ThrowawayPgpKey] generates a key, while a
 * generation fails, and while [ProjectWorkspace] writes a sample whose `gradle.properties` holds a key and its
 * passphrase, every logger of the harness records every event, at every level, and no recorded message or stack trace
 * holds the passphrase, the armour's header or a line of the armour's body.
 */
class ThrowawayPgpKeyNonFunctionalTest {

    @TempDir lateinit var projects: Path

    // No event's message or stack trace holds the passphrase, the armour's header or a line of the armour of key, if any.
    private fun assertNoSecret(events: List<ILoggingEvent>, key: String?) {
        val armourLines = key?.lines().orEmpty().filter { it.length >= ARMOUR_LINE_LENGTH }
        events.map { it.text() }.forEach { text ->
            assertFalse(PASSPHRASE in text, text)
            assertFalse("PGP PRIVATE KEY BLOCK" in text, text)
            armourLines.forEach { line -> assertFalse(line in text, text) }
        }
    }

    @JUnitTest
    fun `generating a key logs neither the key nor the passphrase`() {
        val (key, events) = recordingHarnessLogs { ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow() }

        assertTrue(events.isNotEmpty(), "no event was recorded")
        assertTrue(key.lines().any { it.length >= ARMOUR_LINE_LENGTH }, key)
        assertNoSecret(events, key)
    }

    @JUnitTest
    fun `a generation that fails logs its exception and neither the passphrase nor a key`() {
        // An unpaired surrogate cannot be encoded, so the generation fails once it encrypts the key.
        val (result, events) = recordingHarnessLogs { ThrowawayPgpKey.generate("\uD800$PASSPHRASE") }

        assertNotNull(result.exceptionOrNull())
        assertTrue(events.any { it.throwableProxy != null }, events.toString())
        assertNoSecret(events, null)
    }

    @JUnitTest
    fun `writing a sample that holds the key and its passphrase logs neither`() {
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        val sample = SampleProject.singleProject(PluginSource.Injected, "signing", "")
            .withGradleProperty("signing.key", ThrowawayPgpKey.asPropertyValue(key))
            .withGradleProperty("signing.password", PASSPHRASE)

        val (_, events) = recordingHarnessLogs {
            ProjectWorkspace.create("signing", projects.toString()).getOrThrow().use { workspace -> workspace.write(sample).getOrThrow() }
        }

        assertTrue(events.isNotEmpty(), "no event was recorded")
        assertNoSecret(events, key)
    }

    private companion object {
        const val PASSPHRASE = "nonfunctional-passphrase-7Q"

        // Every line of the armour's body is longer; a short line, such as the checksum, could occur in a message by chance.
        const val ARMOUR_LINE_LENGTH = 40
    }
}
