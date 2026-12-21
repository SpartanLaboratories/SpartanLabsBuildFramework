package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.JarScan
import com.spartanlabs.build.publishing.UmbrellaJarScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the umbrella-jar scans: the Kotlin sources of each module, and what a sources jar and a javadoc
 * jar must hold, with every entry present, one missing, a module with no source asking for nothing, and no source
 * anywhere.
 */
class UmbrellaJarScanDeterministicTest {

    @TempDir lateinit var directory: File

    private val twoModules = mapOf("core" to listOf("a/Core.kt", "a/b/Util.kt"), "stats" to listOf("s/Stats.kt"))

    @JUnitTest
    fun `each module's Kotlin files are listed relative to its source folder, and a module with none has none`() {
        listOf("core/src/main/kotlin/b/Z.kt", "core/src/main/kotlin/a/A.kt", "core/src/main/kotlin/a/notes.md")
            .forEach { File(directory, it).apply { parentFile.mkdirs() }.writeText("") }
        File(directory, "core/src/test/kotlin/T.kt").apply { parentFile.mkdirs() }.writeText("")
        File(directory, "empty/src/main/kotlin").mkdirs()

        assertEquals(
            mapOf("core" to listOf("a/A.kt", "b/Z.kt"), "empty" to emptyList(), "absent" to emptyList()),
            UmbrellaJarScan.moduleSources(directory, listOf("core", "empty", "absent")),
        )
    }

    @JUnitTest
    fun `a sources jar with every module's source passes`() {
        val entries = listOf("META-INF/MANIFEST.MF", "a/Core.kt", "a/b/Util.kt", "s/Stats.kt")

        assertEquals(JarScan(emptyList(), 3), UmbrellaJarScan.sources(entries, twoModules))
    }

    @JUnitTest
    fun `a source missing from the sources jar and one that belongs to no module are findings`() {
        val entries = listOf("a/Core.kt", "s/Stats.kt", "x/Stray.kt")

        assertEquals(
            JarScan(
                listOf(
                    "core: a/b/Util.kt is not in the sources jar",
                    "x/Stray.kt is in the sources jar and belongs to no module",
                ),
                3,
            ),
            UmbrellaJarScan.sources(entries, twoModules),
        )
    }

    @JUnitTest
    fun `a module with no source asks nothing of the sources jar, and no source anywhere is nothing to fold`() {
        val oneWithSources = mapOf("s" to listOf("s/Stats.kt"), "none" to emptyList())

        assertEquals(JarScan(emptyList(), 1), UmbrellaJarScan.sources(listOf("s/Stats.kt"), oneWithSources))
        assertEquals(
            JarScan(listOf("nothing to fold: no module has a Kotlin source file"), 0),
            UmbrellaJarScan.sources(emptyList(), mapOf("none" to emptyList())),
        )
    }

    @JUnitTest
    fun `a javadoc jar with an index and another page of each module passes`() {
        val entries = listOf(
            "index.html",
            "navigation.html",
            "core/index.html",
            "core/a/Core.html",
            "stats/index.html",
            "stats/s/Stats.html",
        )

        assertEquals(JarScan(emptyList(), 2), UmbrellaJarScan.javadoc(entries, twoModules))
    }

    @JUnitTest
    fun `a module without its index or with its index alone is a finding`() {
        val entries = listOf("index.html", "core/index.html", "other/page.html")

        assertEquals(
            JarScan(
                listOf(
                    "core: no page beside core/index.html is in the javadoc jar",
                    "stats: stats/index.html is not in the javadoc jar",
                ),
                2,
            ),
            UmbrellaJarScan.javadoc(entries, twoModules),
        )
    }

    @JUnitTest
    fun `a javadoc jar of the root pages alone is a finding, and no source anywhere is nothing to document`() {
        assertEquals(
            listOf(
                "core: core/index.html is not in the javadoc jar",
                "the javadoc jar holds no page beside index.html and navigation.html",
            ),
            UmbrellaJarScan.javadoc(listOf("index.html", "navigation.html"), mapOf("core" to listOf("A.kt"))).missing,
        )
        assertEquals(
            JarScan(listOf("nothing to document: no module has a Kotlin source file"), 0),
            UmbrellaJarScan.javadoc(listOf("index.html", "x/page.html"), mapOf("none" to emptyList())),
        )
    }
}
