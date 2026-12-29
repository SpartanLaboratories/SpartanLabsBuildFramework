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
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the action of `verifyNoLoggingBackend`, on a task of an in-memory project whose inputs are jars the
 * test writes: a pass and its report, a provider file, a module of the framework's list and one of a library's
 * additions, which are combined with the list, and a file that cannot be read; and the same of the class path of test
 * fixtures, with two jars of one name from two modules.
 */
class VerifyNoLoggingBackendComponentTest {

    @TempDir lateinit var directory: File

    private val project: Project by lazy { inMemoryProject(directory) }

    private fun jar(name: String, vararg entries: String): File =
        File(directory, name).also { file ->
            file.parentFile.mkdirs()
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
        name: String = "verifyNoLoggingBackend",
    ): VerifyNoLoggingBackend =
        project.tasks.register(name, VerifyNoLoggingBackend::class.java).get().also { task ->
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

    //region test fixtures
    /** The task with the class path of its module's test fixtures: each file with its module, or an empty text. */
    private fun VerifyNoLoggingBackend.withFixtures(vararg artifacts: Pair<File, String>): VerifyNoLoggingBackend =
        also { task ->
            task.testFixturesFiles.set(artifacts.map { it.first })
            task.testFixturesCoordinates.set(artifacts.map { it.second })
        }

    private val api by lazy { jar("slf4j-api.jar", "org/slf4j/Logger.class") to "org.slf4j:slf4j-api:2.0.17" }

    @JUnitTest
    fun `test fixtures without a backend pass, and the report counts what they bring beside the module`() {
        val own = File(directory, "classes").apply { mkdirs() }
        val task = task(mapOf(api)).withFixtures(api, own to "")

        task.verify()

        assertEquals(
            "no logging backend on the runtime classpath: 1 artifact checked; 1 artifact more on the test fixtures' " +
                "runtime classpath\n",
            task.report.get().asFile.readText(),
        )
    }

    @JUnitTest
    fun `a backend of the test fixtures alone fails, with their hint and not the module's`() {
        val task = task(mapOf(api)).withFixtures(
            jar("slf4j-simple.jar", PROVIDER) to "org.slf4j:slf4j-simple:2.0.17",
            jar("fakes.jar", PROVIDER) to "",
        )
        val report = task.report.get().asFile.apply { parentFile.mkdirs() }.apply { writeText("an earlier pass\n") }

        assertEquals(
            """
            |:verifyNoLoggingBackend: the runtime classpath of a published module or of its test fixtures holds a logging backend:
            |  - slf4j-simple.jar (org.slf4j:slf4j-simple:2.0.17): holds $PROVIDER, on the test fixtures' runtime classpath
            |  - slf4j-simple.jar (org.slf4j:slf4j-simple:2.0.17): is the barred module org.slf4j:slf4j-simple, on the test fixtures' runtime classpath
            |  - fakes.jar (no module coordinates): holds $PROVIDER, on the test fixtures' runtime classpath
            |Published test fixtures ship no logging backend: the consumer's tests choose one. Declare it in testFixturesCompileOnly, or keep what needs it in the module's own tests.
            """.trimMargin(),
            failure(task),
        )
        assertFalse(report.exists())
    }

    @JUnitTest
    fun `backends of the module and of its test fixtures fail together, the module's first, with both hints`() {
        val core = jar("logback-core.jar", "a/A.class") to "ch.qos.logback:logback-core:1.5.0"
        val task = task(mapOf(core)).withFixtures(core, jar("fakes.jar", "a/A.class") to "org.example:fakes:1.0")
        task.additionalBarredModules.add("org.example:fakes")

        assertEquals(
            """
            |:verifyNoLoggingBackend: the runtime classpath of a published module or of its test fixtures holds a logging backend:
            |  - logback-core.jar (ch.qos.logback:logback-core:1.5.0): is the barred module ch.qos.logback:logback-core
            |  - fakes.jar (org.example:fakes:1.0): is the barred module org.example:fakes, on the test fixtures' runtime classpath
            |A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.
            |Published test fixtures ship no logging backend: the consumer's tests choose one. Declare it in testFixturesCompileOnly, or keep what needs it in the module's own tests.
            """.trimMargin(),
            failure(task),
        )
    }

    @JUnitTest
    fun `a backend on both class paths is the module's alone, in the words of a module without test fixtures`() {
        val core = jar("logback-core.jar", "a/A.class") to "ch.qos.logback:logback-core:1.5.0"

        assertEquals(
            """
            |:verifyNoLoggingBackend: the runtime classpath of a published library holds a logging backend:
            |  - logback-core.jar (ch.qos.logback:logback-core:1.5.0): is the barred module ch.qos.logback:logback-core
            |A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.
            """.trimMargin(),
            failure(task(mapOf(core)).withFixtures(core)),
        )
    }

    @JUnitTest
    fun `of two jars of one name from two modules the barred one is found, in both orders`() {
        val barred = jar("a/core.jar", "a/A.class") to "ch.qos.logback:logback-core:1.5.0"
        val harmless = jar("b/core.jar", "a/A.class") to "org.example:core:1.0"

        listOf(listOf(barred, harmless), listOf(harmless, barred)).forEachIndexed { index, artifacts ->
            val task = task(emptyMap(), name = "verify$index").withFixtures(*artifacts.toTypedArray())

            assertEquals(
                listOf(
                    "  - core.jar (ch.qos.logback:logback-core:1.5.0): is the barred module " +
                        "ch.qos.logback:logback-core, on the test fixtures' runtime classpath",
                ),
                failure(task).lines().filter { it.startsWith("  - ") },
            )
        }
    }

    @JUnitTest
    fun `a file of the test fixtures that cannot be read fails with its path`() {
        val broken = File(directory, "broken.jar").apply { writeText("not a jar") }
        val task = task(emptyMap()).withFixtures(broken to "")

        val message = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

        assertTrue(message.startsWith(":verifyNoLoggingBackend: cannot read $broken: "), message)
    }

    @JUnitTest
    fun `files of the test fixtures that do not match their coordinates fail`() {
        val task = task(emptyMap()).withFixtures(api)
        task.testFixturesCoordinates.add("org.example:core:1.0")

        assertEquals(
            ":verifyNoLoggingBackend: 1 artifacts with 2 coordinates",
            assertFailsWith<IllegalStateException> { task.verify() }.message,
        )
    }
    //endregion

    private companion object {
        const val PROVIDER = "META-INF/services/org.slf4j.spi.SLF4JServiceProvider"
    }
}
