package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.FrameworkFilesFixture
import com.spartanlabs.testing.support.build.PomFile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the three plugin markers, as far as a file repository shows what Maven Central would accept: each
 * marker `<id>:<id>.gradle.plugin:<version>`, its group a subgroup of the namespace, is a POM with its checksums and no
 * jar, no module metadata and no signature; the POM's packaging is `pom`, its one dependency is the plugin's
 * implementation at the same version, and it carries the entries Central asks for. Every group the four test
 * repositories hold is the namespace `io.github.spartanlaboratories` or one of its subgroups.
 */
class MarkerArtifactsEndToEndTest {

    private class Marker(val id: String, val implementation: String) {
        val files = FrameworkFilesFixture(AcceptanceRepositories.testRepository(implementation), id, "$id.gradle.plugin")
    }

    private val version = AcceptanceRepositories.version

    private val markers = listOf(
        Marker("io.github.spartanlaboratories.build.base", "build-base"),
        Marker("io.github.spartanlaboratories.build.jvm-library", "build-jvm-library"),
        Marker("io.github.spartanlaboratories.build.publishing", "build-publishing"),
    )

    @JUnitTest
    fun `each marker is a POM with its checksums and no jar, module metadata or signature`() {
        markers.forEach { marker ->
            val pom = "${marker.id}.gradle.plugin-$version.pom"
            val expected = listOfNotNull(pom, "maven-metadata.xml".takeIf { marker.files.isSnapshot }).sorted()
            val names = marker.files.names()

            assertEquals(expected, marker.files.namesWithoutChecksums(), marker.id)
            expected.forEach { name ->
                CHECKSUMS.forEach { checksum -> assertTrue("$name.$checksum" in names, "${marker.id}: $name.$checksum in $names") }
            }
            assertFalse(names.any { it.endsWith(".jar") || it.endsWith(".module") || it.endsWith(".asc") }, "${marker.id}: $names")
        }
    }

    @JUnitTest
    fun `each marker's POM has pom packaging and depends on the implementation alone, at the same version`() {
        markers.forEach { marker ->
            val pom = PomFile.parse(marker.files.file("pom")).getOrThrow()

            assertEquals(marker.id, pom.text("groupId"), marker.id)
            assertEquals("${marker.id}.gradle.plugin", pom.text("artifactId"), marker.id)
            assertEquals(version, pom.text("version"), marker.id)
            assertEquals("pom", pom.text("packaging"), marker.id)
            assertEquals(
                listOf("${AcceptanceRepositories.GROUP}:${marker.implementation}:$version"),
                pom.dependencies().map { "${it.groupId}:${it.artifactId}:${it.version}" },
                marker.id,
            )
        }
    }

    @JUnitTest
    fun `each marker's POM carries the entries Maven Central asks for, none of them blank`() {
        markers.forEach { marker ->
            val pom = PomFile.parse(marker.files.file("pom")).getOrThrow()

            FrameworkFilesFixture.POM_ENTRIES.forEach { entry ->
                assertFalse(pom.text(entry).isNullOrBlank(), "${marker.id}: $entry")
            }
        }
    }

    @JUnitTest
    fun `every group the four test repositories hold is the namespace or one of its subgroups`() {
        val groups = AcceptanceRepositories.MODULES.flatMap { module -> pomFiles(AcceptanceRepositories.testRepository(module)) }
            .map { checkNotNull(PomFile.parse(it).getOrThrow().text("groupId")) { "$it has no groupId" } }
            .toSet()

        assertTrue(groups.isNotEmpty())
        groups.forEach { group ->
            val namespace = AcceptanceRepositories.GROUP
            assertTrue(group == namespace || group.startsWith("$namespace."), "$group is outside $namespace")
        }
    }

    private fun pomFiles(repository: Path): List<Path> =
        Files.walk(repository).use { paths -> paths.asSequence().filter { it.toString().endsWith(".pom") }.toList() }

    private companion object {
        val CHECKSUMS = listOf("md5", "sha1", "sha256", "sha512")
    }
}
