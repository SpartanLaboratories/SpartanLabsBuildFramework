package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VERIFY_UMBRELLA_SOURCES_JAR
import com.spartanlabs.build.publishing.VerifyUmbrellaSourcesJar
import com.spartanlabs.testing.support.publishing.checksSettings
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
//endregion

//region 2. Intended Function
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
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the umbrella's sources-jar check as the plugin registers it in an in-memory library, with no nested
 * build: a module named in the setting that has no folder is refused with a message that names the setting and the
 * module, though the jar holds all that the other module asks for.
 */
class UmbrellaModuleFolderGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `a listed module with no folder is refused with the setting's name and its own`() {
        val project = inMemoryLibrary(directory)
        project.file("core/src/main/kotlin/a/Core.kt").apply { parentFile.mkdirs() }.writeText("")
        project.checksSettings().umbrellaJars { it.modules.addAll("core", "stast") }
        val task = project.evaluated().tasks.getByName(VERIFY_UMBRELLA_SOURCES_JAR) as VerifyUmbrellaSourcesJar
        // The jar the library's own task would build, at the place the plugin wired the check to.
        val jar = task.archive.get().asFile.apply { parentFile.mkdirs() }
        ZipOutputStream(jar.outputStream()).use { it.putNextEntry(ZipEntry("a/Core.kt")) }

        val failure = assertFailsWith<VerificationException> { task.verify() }

        assertEquals(
            """
            |:verifyUmbrellaSourcesJar: the umbrella's sources jar does not hold what its modules ask for:
            |  - stast: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder
            """.trimMargin(),
            failure.message,
        )
    }
}
