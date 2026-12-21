package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VerifyNoLoggingBackend
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.tasks.VerificationException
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
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the action of `verifyNoLoggingBackend`, on a task of an in-memory project whose inputs are jars the
 * test writes: a pass and its report, a provider file, a module of the framework's list and one of a library's
 * additions, which are combined with the list, and a file that cannot be read.
 */
class VerifyNoLoggingBackendComponentTest {

    @TempDir lateinit var directory: File

    private val project: Project by lazy { inMemoryProject(directory) }

    private fun jar(name: String, vararg entries: String): File =
        File(directory, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entries.forEach {
                    zip.putNextEntry(ZipEntry(it))
                    zip.closeEntry()
                }
            }
        }

    private fun task(
        files: Map<File, String?>,
        additions: Set<String> = emptySet(),
    ): VerifyNoLoggingBackend =
        project.tasks.register("verifyNoLoggingBackend", VerifyNoLoggingBackend::class.java).get().also { task ->
            task.files.from(files.keys)
            task.coordinates.set(files.mapNotNull { (file, module) -> module?.let { file.name to it } }.toMap())
            task.additionalBarredModules.set(additions)
            task.report.set(project.layout.buildDirectory.file("reports/logging-backend/verifyNoLoggingBackend.txt"))
        }

    private fun failure(task: VerifyNoLoggingBackend): String =
        assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

    @JUnitTest
    fun `a classpath with no backend passes and writes its report`() {
        val task = task(mapOf(jar("slf4j-api.jar", "org/slf4j/Logger.class") to "org.slf4j:slf4j-api:2.0.17"))

        task.verify()

        assertEquals(
            "no logging backend on the runtime classpath: 1 artifact checked\n",
            task.report.get().asFile.readText(),
        )
    }

    @JUnitTest
    fun `a provider file fails and the failure says how to fix it`() {
        val task = task(mapOf(jar("own.jar", "META-INF/services/org.slf4j.spi.SLF4JServiceProvider") to null))

        val message = failure(task)

        listOf(
            ":verifyNoLoggingBackend: the runtime classpath of a published library holds a logging backend:",
            "  - own.jar (no module coordinates): holds META-INF/services/org.slf4j.spi.SLF4JServiceProvider",
            "A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.",
        ).forEach { assertTrue(it in message, message) }
    }

    @JUnitTest
    fun `a module of the framework's list fails`() {
        val task = task(mapOf(jar("logback-core.jar", "a/A.class") to "ch.qos.logback:logback-core:1.5.0"))

        assertTrue(
            "logback-core.jar (ch.qos.logback:logback-core:1.5.0): is the barred module ch.qos.logback:logback-core" in
                failure(task),
        )
    }

    @JUnitTest
    fun `a library's addition fails beside the framework's list`() {
        val task = task(
            mapOf(
                jar("backend.jar", "a/A.class") to "org.example:backend:1.0",
                jar("slf4j-simple.jar", "a/B.class") to "org.slf4j:slf4j-simple:2.0.17",
            ),
            additions = setOf("org.example:backend"),
        )

        val message = failure(task)

        assertTrue("is the barred module org.example:backend" in message, message)
        assertTrue("is the barred module org.slf4j:slf4j-simple" in message, message)
    }

    @JUnitTest
    fun `a file that cannot be read fails with its path`() {
        val broken = File(directory, "broken.jar").apply { writeText("not a jar") }

        val message = assertFailsWith<GradleException> { task(mapOf(broken to null)).verify() }.message.orEmpty()

        assertTrue(message.startsWith(":verifyNoLoggingBackend: cannot read $broken: "), message)
    }
}
