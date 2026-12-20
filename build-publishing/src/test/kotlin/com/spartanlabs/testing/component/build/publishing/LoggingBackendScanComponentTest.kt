package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.LoggingBackendScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.jar.JarEntry
import java.util.jar.JarOutputStream
import java.util.jar.Manifest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the logging-backend scan on files on disk: jars written as the JDK writes them, with and without
 * the provider file, a folder of classes, and files that cannot be read.
 */
class LoggingBackendScanComponentTest {

    @TempDir lateinit var directory: File

    private fun realJar(name: String, vararg entries: String): File =
        File(directory, name).also { file ->
            val manifest = Manifest().apply { mainAttributes.putValue("Manifest-Version", "1.0") }
            JarOutputStream(file.outputStream(), manifest)
                .use { jar ->
                    entries.forEach {
                        jar.putNextEntry(JarEntry(it))
                        jar.write("content".toByteArray())
                        jar.closeEntry()
                    }
                }
        }

    @JUnitTest
    fun `a jar with the provider file is found and one without it is clean`() {
        val backend = realJar("backend.jar", "META-INF/services/org.slf4j.spi.SLF4JServiceProvider", "b/B.class")
        val api = realJar("api.jar", "org/slf4j/Logger.class", "META-INF/services/other.Service")

        assertEquals(
            listOf("META-INF/services/org.slf4j.spi.SLF4JServiceProvider"),
            LoggingBackendScan.providerEntries(backend).getOrThrow(),
        )
        assertEquals(emptyList(), LoggingBackendScan.providerEntries(api).getOrThrow())
        assertEquals(
            emptyList(),
            LoggingBackendScan.scan(api, "org.slf4j:slf4j-api:2.0.17", LoggingBackendScan.DEFAULT_BARRED_MODULES)
                .getOrThrow(),
        )
    }

    @JUnitTest
    fun `a folder of classes is read like a jar`() {
        val classes = File(directory, "classes")
        File(classes, "org/slf4j/impl").mkdirs()
        File(classes, "org/slf4j/impl/StaticLoggerBinder.class").writeText("binder")

        assertEquals(
            listOf("classes (no module coordinates): holds org/slf4j/impl/StaticLoggerBinder.class"),
            LoggingBackendScan.scan(classes, null, LoggingBackendScan.DEFAULT_BARRED_MODULES).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a file that does not exist and a file that is not a zip fail`() {
        val notAZip = File(directory, "plain.jar").apply { writeText("plain text") }

        assertTrue(LoggingBackendScan.scan(File(directory, "missing.jar"), null, emptySet()).isFailure)
        assertTrue(LoggingBackendScan.scan(notAZip, null, emptySet()).isFailure)
    }
}
