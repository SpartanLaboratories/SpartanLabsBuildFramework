package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VerifyUmbrellaJar
import com.spartanlabs.build.publishing.VerifyUmbrellaJavadocJar
import com.spartanlabs.build.publishing.VerifyUmbrellaSourcesJar
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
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
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the actions of `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar`, on tasks of an in-memory
 * project whose modules and jars the test writes: each passes and fails as its scan says, a module with no such jar
 * fails with the setting's message, a listed module with no folder fails both, before what else the same name brings,
 * several such modules are listed by name, whatever their order in the setting, and a failure lists at most twenty
 * findings and counts the rest.
 */
class VerifyUmbrellaJarsComponentTest {

    @TempDir lateinit var directory: File

    private val root: File by lazy { File(directory, "root").apply(File::mkdirs) }

    private val project: Project by lazy { inMemoryProject(directory) }

    private fun module(name: String, vararg sources: String) {
        sources.forEach { File(root, "$name/src/main/kotlin/$it").apply { parentFile.mkdirs() }.writeText("") }
    }

    private fun jar(name: String, vararg entries: String): File =
        File(directory, name).also { file ->
            ZipOutputStream(file.outputStream()).use { zip ->
                entries.forEach {
                    zip.putNextEntry(ZipEntry(it))
                    zip.closeEntry()
                }
            }
        }

    private fun <T : VerifyUmbrellaJar> task(type: Class<T>, archive: File?, vararg modules: String): T =
        project.tasks.register(type.simpleName, type).get().also { task ->
            if (archive != null) task.archive.set(archive)
            task.modules.set(modules.toSet())
            task.rootDirectory.set(root)
            task.sourceFiles.from(modules.map { project.fileTree(File(root, "$it/src/main/kotlin")) })
            task.report.set(project.layout.buildDirectory.file("reports/umbrella-jars/${type.simpleName}.txt"))
        }

    @JUnitTest
    fun `a sources jar that holds every module's sources passes, and one that lacks one fails`() {
        module("core", "a/Core.kt")
        module("stats", "s/Stats.kt")
        val archive = jar("ok.jar", "a/Core.kt", "s/Stats.kt")
        val passing = task(VerifyUmbrellaSourcesJar::class.java, archive, "core", "stats")

        passing.verify()

        assertEquals("sources jar: 2 source files of the modules present\n", passing.report.get().asFile.readText())
        val failing = project.tasks.register("lacking", VerifyUmbrellaSourcesJar::class.java).get().also {
            it.archive.set(jar("lacking.jar", "a/Core.kt"))
            it.modules.set(setOf("core", "stats"))
            it.rootDirectory.set(root)
            it.report.set(File(directory, "lacking.txt"))
        }
        val message = assertFailsWith<VerificationException> { failing.verify() }.message.orEmpty()
        assertEquals(
            ":lacking: the umbrella's sources jar does not hold what its modules ask for:\n" +
                "  - stats: s/Stats.kt is not in the sources jar",
            message,
        )
    }

    @JUnitTest
    fun `a javadoc jar that holds every module's pages passes, and one that lacks a module fails`() {
        module("core", "a/Core.kt")
        val pages = arrayOf("index.html", "core/index.html", "core/a/Core.html")
        val passing = task(VerifyUmbrellaJavadocJar::class.java, jar("ok.jar", *pages), "core")

        passing.verify()

        assertEquals("javadoc jar: the pages of 1 module present\n", passing.report.get().asFile.readText())
        val failing = project.tasks.register("lacking", VerifyUmbrellaJavadocJar::class.java).get().also {
            it.archive.set(jar("lacking.jar", "index.html", "navigation.html"))
            it.modules.set(setOf("core"))
            it.rootDirectory.set(root)
            it.report.set(File(directory, "lacking.txt"))
        }
        val message = assertFailsWith<VerificationException> { failing.verify() }.message.orEmpty()
        assertTrue("  - core: core/index.html is not in the javadoc jar" in message, message)
    }

    @JUnitTest
    fun `a module with no such jar fails with the setting's message`() {
        module("core", "a/Core.kt")

        assertEquals(
            "spartanBuild.checks.umbrellaJars.modules holds a module, and the module has no sources jar to check.",
            assertFailsWith<InvalidUserDataException> {
                task(VerifyUmbrellaSourcesJar::class.java, null, "core").verify()
            }.message,
        )
        assertEquals(
            "spartanBuild.checks.umbrellaJars.modules holds a module, and the module has no javadoc jar to check.",
            assertFailsWith<InvalidUserDataException> {
                task(VerifyUmbrellaJavadocJar::class.java, null, "core").verify()
            }.message,
        )
    }

    @JUnitTest
    fun `a listed module with no folder fails both checks, whatever the jar holds`() {
        module("core", "a/Core.kt")
        val sources = task(VerifyUmbrellaSourcesJar::class.java, jar("sources.jar", "a/Core.kt"), "core", "stast")
        val pages = jar("javadoc.jar", "index.html", "core/index.html", "core/a/Core.html")
        val javadoc = task(VerifyUmbrellaJavadocJar::class.java, pages, "core", "stast")

        assertEquals(
            ":VerifyUmbrellaSourcesJar: the umbrella's sources jar does not hold what its modules ask for:\n" +
                "  - $NO_STAST_FOLDER",
            assertFailsWith<VerificationException> { sources.verify() }.message,
        )
        assertEquals(
            ":VerifyUmbrellaJavadocJar: the umbrella's javadoc jar does not hold what its modules ask for:\n" +
                "  - $NO_STAST_FOLDER",
            assertFailsWith<VerificationException> { javadoc.verify() }.message,
        )
    }

    @JUnitTest
    fun `the finding of a missing folder stands before what else the same name brings`() {
        val task = task(VerifyUmbrellaSourcesJar::class.java, jar("sources.jar", "s/Stats.kt"), "stast")

        assertEquals(
            """
            |:VerifyUmbrellaSourcesJar: the umbrella's sources jar does not hold what its modules ask for:
            |  - $NO_STAST_FOLDER
            |  - nothing to fold: no module has a Kotlin source file
            |  - s/Stats.kt is in the sources jar and belongs to no module
            """.trimMargin(),
            assertFailsWith<VerificationException> { task.verify() }.message,
        )
    }

    @JUnitTest
    fun `modules with no folder get one line each, sorted by name`() {
        module("core", "a/Core.kt")
        val archive = jar("sources.jar", "a/Core.kt")
        val task = task(VerifyUmbrellaSourcesJar::class.java, archive, "stast", "core", "alpah")

        assertEquals(
            """
            |:VerifyUmbrellaSourcesJar: the umbrella's sources jar does not hold what its modules ask for:
            |  - alpah: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder
            |  - $NO_STAST_FOLDER
            """.trimMargin(),
            assertFailsWith<VerificationException> { task.verify() }.message,
        )
    }

    @JUnitTest
    fun `a failure lists twenty findings and counts the rest`() {
        module("core", *(1..25).map { "a/File$it.kt" }.toTypedArray())
        val task = task(VerifyUmbrellaSourcesJar::class.java, jar("empty.jar", "META-INF/MANIFEST.MF"), "core")

        val message = assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

        assertEquals(20, message.lines().count { it.startsWith("  - core: ") }, message)
        assertTrue(message.endsWith("\n  ... and 5 more"), message)
    }

    private companion object {
        const val NO_STAST_FOLDER =
            "stast: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder"
    }
}
