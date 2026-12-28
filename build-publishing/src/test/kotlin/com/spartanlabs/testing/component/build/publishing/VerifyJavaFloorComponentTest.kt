package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VerifyJavaFloor
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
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
 * Component tests - the action of `verifyJavaFloor`, on a task of an in-memory project whose inputs are files the test
 * writes: a pass and its report, one failure for a class of the jar, a variant and a class of a dependency, a file
 * that cannot be read, a floor with no value and one below 11, a module with no sources and one with sources and no
 * class, the report a failure removes, and what it says of test fixtures and of the libraries they bring.
 */
class VerifyJavaFloorComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private val project: Project by lazy { inMemoryProject(directory) }

    // A class-file header: the magic bytes CAFEBABE, minor version 0 and the major version, both big-endian.
    private fun header(major: Int): ByteArray =
        byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0) +
            byteArrayOf((major shr 8).toByte(), major.toByte())

    private fun jar(name: String, vararg classes: Pair<String, Int>): File =
        File(directory, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                classes.forEach { (entry, major) ->
                    zip.putNextEntry(ZipEntry(entry))
                    zip.write(header(major))
                    zip.closeEntry()
                }
            }
        }

    private fun metadata(jvmVersion: Int, usage: String = "java-api"): File =
        File(directory, "maven/module.json").apply {
            parentFile.mkdirs()
            writeText(
                //language=JSON
                """{"formatVersion": "1.1", "variants": [{"name": "apiElements", "attributes": """ +
                    """{"org.gradle.usage": "$usage", "org.gradle.category": "library", """ +
                    """"org.gradle.jvm.version": $jvmVersion}}]}""",
            )
        }

    private fun sources(): File =
        File(directory, "src/main/kotlin/a/A.kt").apply {
            parentFile.mkdirs()
            writeText("package a\n")
        }

    private fun task(
        floor: Int? = 17,
        jars: List<File> = listOf(jar("own.jar", "a/A.class" to 61)),
        metadata: File = metadata(17),
        classpath: List<File> = listOf(jar("dep.jar", "d/D.class" to 55)),
        sources: List<File> = listOf(sources()),
    ): VerifyJavaFloor =
        project.tasks.register("verifyJavaFloor", VerifyJavaFloor::class.java).get().also {
            if (floor != null) it.javaFloor.set(floor)
            it.jars.from(jars)
            it.moduleMetadata.from(metadata)
            it.runtimeClasspath.from(classpath)
            it.sources.from(sources)
            it.report.set(project.layout.buildDirectory.file("reports/java-floor/verifyJavaFloor.txt"))
        }
    //endregion

    //region tests
    @JUnitTest
    fun `a module at its floor passes and writes its report`() {
        val task = task()

        task.verify()

        assertEquals(
            "java floor 17 (class-file major <= 61): 1 class in 1 jar, 1 library variant in 1 metadata file, 1 class " +
                "on the runtime classpath\n",
            task.report.get().asFile.readText(),
        )
    }

    @JUnitTest
    fun `a class of the jar, a variant and a class of a dependency fail together in one failure`() {
        val task = task(
            jars = listOf(jar("own.jar", "a/A.class" to 65)),
            metadata = metadata(21),
            classpath = listOf(jar("dep.jar", "d/D.class" to 66)),
        )

        val message = assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

        listOf(
            ":verifyJavaFloor: the library breaks its Java 17 floor (class-file major 61, org.gradle.jvm.version 17):",
            "  - own.jar!a/A.class: class-file major 65 (Java 21), above 61 (Java 17)",
            "  - maven/module.json: variant 'apiElements' declares org.gradle.jvm.version 21, not 17",
            "  - dep.jar!d/D.class: class-file major 66 (Java 22), above 61 (Java 17)",
        ).forEach { assertTrue(it in message, message) }
    }

    @JUnitTest
    fun `a file that cannot be read fails with its path`() {
        val notAJar = File(directory, "broken.jar").apply { writeText("not a jar") }
        val task = task(classpath = listOf(notAJar))

        val message = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

        assertTrue(message.startsWith(":verifyJavaFloor: cannot read $notAJar: "), message)
    }

    @JUnitTest
    fun `a floor with no value fails with the setting's message`() {
        assertEquals(
            "spartanBuild.javaFloor has no value. It takes the oldest Java release the library runs on, such as 17.",
            assertFailsWith<InvalidUserDataException> { task(floor = null).verify() }.message,
        )
    }

    @JUnitTest
    fun `a floor below 11 fails with the setting's message`() {
        assertEquals(
            "spartanBuild.javaFloor is not a Java release of 11 or newer: '9'. It takes the oldest release the " +
                "library runs on, such as 17.",
            assertFailsWith<InvalidUserDataException> { task(floor = 9).verify() }.message,
        )
    }

    @JUnitTest
    fun `a module with no sources passes with no class`() {
        val task = task(jars = listOf(jar("empty.jar")), sources = emptyList())

        task.verify()

        assertTrue(task.report.get().asFile.readText().startsWith("java floor 17 (class-file major <= 61): 0 classes"))
    }

    @JUnitTest
    fun `a module with sources and no class, and metadata with no library variant, fail`() {
        val task = task(jars = listOf(jar("empty.jar")), metadata = metadata(17, usage = "kotlin-metadata"))

        val message = assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

        assertTrue("  - no class to check in the module's jars: [empty.jar]" in message, message)
        assertTrue("  - no library variant to check in the module metadata: [module.json]" in message, message)
    }

    @JUnitTest
    fun `a failure removes the report of the last run`() {
        val task = task(jars = listOf(jar("own.jar", "a/A.class" to 65)))
        val report = task.report.get().asFile.apply {
            parentFile.mkdirs()
            writeText("an earlier pass\n")
        }

        assertFailsWith<VerificationException> { task.verify() }

        assertFalse(report.exists())
    }
    //endregion

    //region test fixtures
    /** The task with test fixtures of its module: their [jar] and their runtime class path. */
    private fun VerifyJavaFloor.withFixtures(jar: File, vararg classpath: File): VerifyJavaFloor = also {
        it.testFixturesJars.from(jar)
        it.testFixturesRuntimeClasspath.from(*classpath)
    }

    @JUnitTest
    fun `test fixtures at the floor pass, and the report counts them apart`() {
        val shared = jar("dep.jar", "d/D.class" to 55)
        val task = task(classpath = listOf(shared))
            .withFixtures(jar("own-test-fixtures.jar", "a/F.class" to 61), shared, jar("more.jar", "m/M.class" to 61))

        task.verify()

        assertEquals(
            "java floor 17 (class-file major <= 61): 1 class in 1 jar, 1 library variant in 1 metadata file, 1 class " +
                "on the runtime classpath; test fixtures: 1 class in 1 jar, 1 class more on their runtime classpath\n",
            task.report.get().asFile.readText(),
        )
    }

    @JUnitTest
    fun `a class of the test fixtures and one of a library they bring fail, after the module's own`() {
        val task = task(jars = listOf(jar("own.jar", "a/A.class" to 65)))
            .withFixtures(jar("own-test-fixtures.jar", "a/F.class" to 65), jar("more.jar", "m/M.class" to 66))

        assertEquals(
            """
            |:verifyJavaFloor: the library breaks its Java 17 floor (class-file major 61, org.gradle.jvm.version 17):
            |  - own.jar!a/A.class: class-file major 65 (Java 21), above 61 (Java 17)
            |  - own-test-fixtures.jar!a/F.class: class-file major 65 (Java 21), above 61 (Java 17)
            |  - more.jar!m/M.class: class-file major 66 (Java 22), above 61 (Java 17), on the test fixtures' runtime classpath
            """.trimMargin(),
            assertFailsWith<VerificationException> { task.verify() }.message,
        )
    }

    @JUnitTest
    fun `a file on both class paths is reported once, as the module's`() {
        val shared = jar("dep.jar", "d/D.class" to 66)
        val task = task(classpath = listOf(shared))
            .withFixtures(jar("own-test-fixtures.jar", "a/F.class" to 61), shared)

        val message = assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

        assertEquals(
            listOf("  - dep.jar!d/D.class: class-file major 66 (Java 22), above 61 (Java 17)"),
            message.lines().filter { it.startsWith("  - ") },
        )
    }

    private fun assertCannotRead(broken: File, task: VerifyJavaFloor) {
        broken.writeText("not a jar")
        val report = task.report.get().asFile.apply { parentFile.mkdirs() }.apply { writeText("an earlier pass\n") }

        val message = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

        assertTrue(message.startsWith(":verifyJavaFloor: cannot read $broken: "), message)
        assertFalse(report.exists())
    }

    @JUnitTest
    fun `a jar of the test fixtures that cannot be read fails with its path, and leaves no report`() {
        val broken = File(directory, "broken.jar")

        assertCannotRead(broken, task().withFixtures(broken))
    }

    @JUnitTest
    fun `a library of the test fixtures that cannot be read fails with its path, and leaves no report`() {
        val broken = File(directory, "broken.jar")

        assertCannotRead(broken, task().withFixtures(jar("own-test-fixtures.jar", "a/F.class" to 61), broken))
    }
    //endregion
}
