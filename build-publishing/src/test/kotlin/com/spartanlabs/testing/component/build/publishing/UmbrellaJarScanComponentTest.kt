package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.UmbrellaJarScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.util.jar.JarEntry
import java.util.jar.JarOutputStream
import java.util.jar.Manifest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the entries of an umbrella's jar on disk: a jar written as the JDK writes one, with folders, and a
 * file that does not exist; and the listed modules that have no folder.
 */
class UmbrellaJarScanComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the entries of a real jar are its files, sorted, without its folders`() {
        val jar = File(directory, "umbrella-sources.jar")
        JarOutputStream(jar.outputStream(), Manifest().apply { mainAttributes.putValue("Manifest-Version", "1.0") })
            .use { out ->
                listOf("s/", "s/Stats.kt", "a/", "a/Core.kt").forEach {
                    out.putNextEntry(JarEntry(it))
                    out.closeEntry()
                }
            }

        assertEquals(
            listOf("META-INF/MANIFEST.MF", "a/Core.kt", "s/Stats.kt"),
            UmbrellaJarScan.entries(jar).getOrThrow(),
        )
    }

    @JUnitTest
    fun `a jar that does not exist fails`() {
        assertIs<FileNotFoundException>(UmbrellaJarScan.entries(File(directory, "missing.jar")).exceptionOrNull())
    }

    @JUnitTest
    fun `a module that is absent and one that is a file have no folder, and one with no Kotlin file has one`() {
        File(directory, "empty").mkdirs()
        File(directory, "file").writeText("")

        assertEquals(
            listOf("stast", "file").map {
                "$it: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder"
            },
            UmbrellaJarScan.missingFolders(directory, listOf("stast", "empty", "file")),
        )
    }
}
