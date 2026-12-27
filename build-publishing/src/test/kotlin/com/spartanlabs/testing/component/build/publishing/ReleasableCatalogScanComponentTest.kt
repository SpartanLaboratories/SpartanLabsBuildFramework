package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.CatalogScan
import com.spartanlabs.build.publishing.ReleasableCatalogScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.IOException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the scan of a version catalog's file on disk: a snapshot in each table at a release version, a
 * snapshot that is allowed or only looks like one, an empty catalog, a line of an unknown form and a missing file.
 */
class ReleasableCatalogScanComponentTest {

    @TempDir lateinit var directory: File

    // The file's first three lines are the head every catalog has, so the lines given begin at line 4.
    private fun catalog(vararg lines: String): File =
        File(directory, "libs.versions.toml").apply {
            writeText((listOf("[metadata]", """format.version = "1.1"""", "") + lines).joinToString("") { "$it\n" })
        }

    // Four versions in all, three of them snapshots.
    private val withSnapshots = arrayOf(
        "[versions]", """core = "2.0-SNAPSHOT"""", """fine = "2.0"""", "",
        "[libraries]", """lib-lit = {group = "g", name = "l", version = "1.0-SNAPSHOT" }""", "",
        "[plugins]", """plug = {id = "p", version = { prefer = "3.0-SNAPSHOT" } }""",
    )

    @JUnitTest
    fun `at a release version a snapshot in each table is a finding`() {
        assertEquals(
            CatalogScan(
                listOf(
                    "[versions] core asks for 2.0-SNAPSHOT, a snapshot, for the release 1.0",
                    "[libraries] lib-lit asks for 1.0-SNAPSHOT, a snapshot, for the release 1.0",
                    "[plugins] plug asks for 3.0-SNAPSHOT, a snapshot, for the release 1.0",
                ),
                versions = 4,
            ),
            ReleasableCatalogScan.scan(catalog(*withSnapshots), "1.0").getOrThrow(),
        )
    }

    @JUnitTest
    fun `at a snapshot version no snapshot is a finding`() {
        assertEquals(
            CatalogScan(emptyList(), versions = 4),
            ReleasableCatalogScan.scan(catalog(*withSnapshots), "1.0-SNAPSHOT").getOrThrow(),
        )
    }

    @JUnitTest
    fun `an alias that ends as a snapshot does is no finding`() {
        val file = catalog(
            "[versions]", """core-SNAPSHOT = "2.0"""", "",
            "[libraries]", """lib-SNAPSHOT = {group = "g", name = "l-SNAPSHOT", version.ref = "core-SNAPSHOT" }""",
        )

        assertEquals(CatalogScan(emptyList(), versions = 1), ReleasableCatalogScan.scan(file, "1.0").getOrThrow())
    }

    @JUnitTest
    fun `a snapshot that entries refer to is one finding, the version's`() {
        val file = catalog(
            "[versions]", """core = "2.0-SNAPSHOT"""", "",
            "[libraries]", """lib = {group = "g", name = "l", version.ref = "core" }""", "",
            "[plugins]", """plug = {id = "p", version.ref = "core" }""",
        )

        assertEquals(
            listOf("[versions] core asks for 2.0-SNAPSHOT, a snapshot, for the release 1.0"),
            ReleasableCatalogScan.scan(file, "1.0").getOrThrow().findings,
        )
    }

    @JUnitTest
    fun `an empty catalog has no version and no finding`() {
        assertEquals(CatalogScan(emptyList(), versions = 0), ReleasableCatalogScan.scan(catalog(), "1.0").getOrThrow())
    }

    @JUnitTest
    fun `a line of an unknown form and a missing file are a failure, at a snapshot version too`() {
        val unknown = ReleasableCatalogScan.scan(catalog("[toolchains]"), "1.0-SNAPSHOT").exceptionOrNull()
        assertEquals("line 4: unknown form: [toolchains]", unknown?.message)

        assertIs<IOException>(ReleasableCatalogScan.scan(File(directory, "none.toml"), "1.0").exceptionOrNull())
    }
}
