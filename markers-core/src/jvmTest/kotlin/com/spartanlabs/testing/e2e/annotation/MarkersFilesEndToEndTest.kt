package com.spartanlabs.testing.e2e.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the files `markers-core` publishes to its `test` repository: the version directories of
 * `markers-core` and `markers-core-jvm` hold exactly the eleven files of a release, each with its four checksum files
 * and none with a signature; the JVM sources jar holds the shared sources, and the root one its manifest alone, since a
 * multiplatform library's shared sources are published with its targets; both javadoc jars hold the markers' pages; and
 * both POMs carry the licence, developer and SCM entries Maven Central asks for.
 *
 * `e2eTest` publishes the markers first and gives the test their repository and version as the system properties
 * `buildframework.published.dir` and `buildframework.published.version`. No nested build runs.
 */
class MarkersFilesEndToEndTest {

    private val repository: Path = Path.of(System.getProperty("buildframework.published.dir"))
    private val version: String = System.getProperty("buildframework.published.version")

    private fun directory(artifact: String): Path =
        repository.moduleDirectory("io.github.spartanlaboratories", artifact, version)

    // The names of the artifact's files, each mapped to the file. A snapshot's timestamp and build number read as
    // -SNAPSHOT, and the metadata that names its timestamped files is left out.
    private fun files(artifact: String): Map<String, Path> =
        directory(artifact).fileNames().filterNot { it.startsWith("maven-metadata.xml") }
            //language=RegExp
            .associate { it.replace(Regex("""-\d{8}\.\d{6}-\d+"""), "-SNAPSHOT") to directory(artifact).resolve(it) }

    private fun jarEntries(artifact: String, classifier: String): List<String> =
        JarClasses.entries(files(artifact).getValue("$artifact-$version-$classifier.jar")).getOrThrow()

    @JUnitTest
    fun `the version directories hold exactly the eleven files, each with its checksums, and no signature`() {
        mapOf(
            "markers-core" to
                listOf("-javadoc.jar", "-kotlin-tooling-metadata.json", "-sources.jar", ".jar", ".module", ".pom"),
            "markers-core-jvm" to listOf("-javadoc.jar", "-sources.jar", ".jar", ".module", ".pom"),
        ).forEach { (artifact, endings) ->
            val expected = endings.map { "$artifact-$version$it" }
            val names = files(artifact).keys

            assertEquals(expected.toSet(), names.toList().withoutChecksums().toSet(), artifact)
            expected.forEach { name ->
                listOf("md5", "sha1", "sha256", "sha512")
                    .forEach { checksum -> assertTrue("$name.$checksum" in names, "$name.$checksum in $names") }
            }
        }
    }

    @JUnitTest
    fun `the JVM sources jar holds the shared sources and the root one its manifest alone`() {
        val source = "commonMain/com/spartanlabs/annotation/SupportedExtension.kt"

        assertEquals(setOf("META-INF/MANIFEST.MF", source), jarEntries("markers-core-jvm", "sources").toSet())
        assertEquals(listOf("META-INF/MANIFEST.MF"), jarEntries("markers-core", "sources"))
    }

    @JUnitTest
    fun `both javadoc jars hold the markers' pages`() {
        listOf("markers-core", "markers-core-jvm").forEach { artifact ->
            val entries = jarEntries(artifact, "javadoc")

            listOf("index.html", "markers-core/com.spartanlabs.annotation/-supported-extension/index.html")
                .forEach { page -> assertTrue(page in entries, "$artifact: $page in $entries") }
        }
    }

    @JUnitTest
    fun `both POMs carry the licence, developer and SCM entries, none of them blank`() {
        listOf("markers-core", "markers-core-jvm").forEach { artifact ->
            val pom = PomFile.parse(files(artifact).getValue("$artifact-$version.pom")).getOrThrow()

            listOf(
                "url", "licenses/license/name", "licenses/license/url", "developers/developer/id",
                "developers/developer/name", "scm/url", "scm/connection", "scm/developerConnection",
            ).forEach { entry -> assertFalse(pom.text(entry).isNullOrBlank(), "$artifact: $entry") }
        }
    }
}
