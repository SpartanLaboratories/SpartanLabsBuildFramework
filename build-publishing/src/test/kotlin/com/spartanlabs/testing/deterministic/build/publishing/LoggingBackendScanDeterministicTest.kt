package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.LoggingBackendScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the logging-backend scan: the framework's sixteen barred modules, which a library's additions
 * never drop, the slf4j 2 provider file and the slf4j 1 binder class with and without `META-INF/versions/<n>/`, a
 * barred module found by its coordinates, and a file of no module.
 */
class LoggingBackendScanDeterministicTest {

    @TempDir lateinit var directory: File

    private fun jar(name: String, vararg entries: String): File =
        File(directory, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entries.forEach {
                    zip.putNextEntry(ZipEntry(it))
                    zip.closeEntry()
                }
            }
        }

    @JUnitTest
    fun `the framework bars sixteen modules`() {
        assertEquals(16, LoggingBackendScan.DEFAULT_BARRED_MODULES.size)
        listOf("ch.qos.logback:logback-classic", "org.slf4j:slf4j-simple", "org.apache.logging.log4j:log4j-core")
            .forEach { assertTrue(it in LoggingBackendScan.DEFAULT_BARRED_MODULES, it) }
    }

    @JUnitTest
    fun `a library's additions join the framework's list and drop none of it`() {
        val barred = LoggingBackendScan.barredModules(setOf("org.example:backend", "org.slf4j:slf4j-simple"))

        assertEquals(LoggingBackendScan.DEFAULT_BARRED_MODULES + "org.example:backend", barred)
        assertEquals(LoggingBackendScan.DEFAULT_BARRED_MODULES, LoggingBackendScan.barredModules(emptySet()))
    }

    @JUnitTest
    fun `the slf4j 2 provider file and the slf4j 1 binder class are found, also under META-INF versions`() {
        val entries = listOf(
            "META-INF/services/org.slf4j.spi.SLF4JServiceProvider",
            "org/slf4j/impl/StaticLoggerBinder.class",
            "META-INF/versions/9/META-INF/services/org.slf4j.spi.SLF4JServiceProvider",
            "META-INF/versions/11/org/slf4j/impl/StaticLoggerBinder.class",
        )
        val found = LoggingBackendScan.providerEntries(jar("backend.jar", *entries.toTypedArray(), "a/A.class"))

        assertEquals(entries.sorted(), found.getOrThrow())
    }

    @JUnitTest
    fun `a barred module is found by its group and name, whatever its version`() {
        val barred = LoggingBackendScan.DEFAULT_BARRED_MODULES

        assertEquals(
            "ch.qos.logback:logback-classic",
            LoggingBackendScan.barredBy("ch.qos.logback:logback-classic:9", barred),
        )
        assertNull(LoggingBackendScan.barredBy("org.slf4j:slf4j-api:2.0.17", barred))
        assertNull(LoggingBackendScan.barredBy("ch.qos.logback:logback-classic-extra:1", barred))
        assertNull(LoggingBackendScan.barredBy("logback", barred))
    }

    @JUnitTest
    fun `a file of a barred module gives a line for each rule it breaks`() {
        val file = jar("logback-classic-1.5.jar", "META-INF/services/org.slf4j.spi.SLF4JServiceProvider")

        val findings = LoggingBackendScan.scan(
            file,
            "ch.qos.logback:logback-classic:1.5",
            LoggingBackendScan.DEFAULT_BARRED_MODULES,
        ).getOrThrow()

        assertEquals(
            listOf(
                "logback-classic-1.5.jar (ch.qos.logback:logback-classic:1.5): holds " +
                    "META-INF/services/org.slf4j.spi.SLF4JServiceProvider",
                "logback-classic-1.5.jar (ch.qos.logback:logback-classic:1.5): is the barred module " +
                    "ch.qos.logback:logback-classic",
            ),
            findings,
        )
    }

    @JUnitTest
    fun `a file of no module is checked by its content alone`() {
        val backend = jar("other.jar", "org/slf4j/impl/StaticLoggerBinder.class")
        val clean = jar("clean.jar", "a/A.class")

        assertEquals(
            listOf("other.jar (no module coordinates): holds org/slf4j/impl/StaticLoggerBinder.class"),
            LoggingBackendScan.scan(backend, null, LoggingBackendScan.DEFAULT_BARRED_MODULES).getOrThrow(),
        )
        assertEquals(
            emptyList(),
            LoggingBackendScan.scan(clean, null, LoggingBackendScan.DEFAULT_BARRED_MODULES).getOrThrow(),
        )
    }
}
