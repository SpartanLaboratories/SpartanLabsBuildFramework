package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.StringReader
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the documents that name a version move with it: each coordinate the README shows is at the version of
 * its line in `gradle.properties`, the markers' at `markersVersion` and any other at `version`; the newest section of
 * each line's CHANGELOG, the root's and `markers-core`'s own, is for the line's version; and the root's links to every
 * released section of the markers' own.
 *
 * A version that ends in `-SNAPSHOT` is not a release, so no section is asked for it.
 */
class ReleaseDocumentsGatingTest {

    private val version: String
    private val markersVersion: String

    init {
        val properties = Properties().apply { load(StringReader(readRepositoryFile("gradle.properties"))) }
        version = properties.getProperty("version")
        markersVersion = properties.getProperty("markersVersion")
    }

    // The headings of a CHANGELOG's released sections, newest first, without their `##`: `[<version>] - <yyyy-mm-dd>`.
    private fun releases(path: String): List<String> =
        //language=RegExp
        Regex("""(?m)^## (\[\S+] - \d{4}-\d{2}-\d{2})$""").findAll(readRepositoryFile(path))
            .map { it.groupValues[1] }.toList()

    @JUnitTest
    fun `each coordinate the README shows is at its line's version`() {
        // A coordinate of this repository's group with a version: group 1 is the artifact, group 2 the version.
        //language=RegExp
        val coordinates = Regex("""io\.github\.spartanlaboratories:([a-z][a-z-]*):(\d[\w.-]*)""")
            .findAll(readRepositoryFile("README.md")).map { it.groupValues[1] to it.groupValues[2] }.toList()

        assertEquals(setOf("build-catalog", "markers-core"), coordinates.map { it.first }.toSet())
        coordinates.forEach { (artifact, shown) ->
            val expected = if (artifact == "markers-core") markersVersion else version
            assertEquals(expected, shown, "README.md: the version of $artifact, which moves with gradle.properties")
        }
    }

    @JUnitTest
    fun `the newest section of each line's CHANGELOG is for the line's version`() {
        mapOf("CHANGELOG.md" to version, "markers-core/CHANGELOG.md" to markersVersion)
            .filterValues { !it.endsWith("-SNAPSHOT") }
            .forEach { (path, released) ->
                val newest = releases(path).firstOrNull()?.substringBefore(' ')
                assertEquals("[$released]", newest, "$path: the first `## [<version>] - <yyyy-mm-dd>` section")
            }
    }

    @JUnitTest
    fun `the root CHANGELOG links to each released section of the markers' own`() {
        val root = readRepositoryFile("CHANGELOG.md")

        releases("markers-core/CHANGELOG.md").forEach { heading ->
            // GitHub's anchor for a heading: its text in lower case without its punctuation, hyphens aside, and with a
            // hyphen for each space.
            //language=RegExp
            val anchor = heading.lowercase().replace(Regex("""[^a-z0-9 -]"""), "").replace(' ', '-')
            val link = "/markers-core/CHANGELOG.md#$anchor)"
            assertTrue(link in root, "CHANGELOG.md has no link that ends in $link")
        }
    }
}
