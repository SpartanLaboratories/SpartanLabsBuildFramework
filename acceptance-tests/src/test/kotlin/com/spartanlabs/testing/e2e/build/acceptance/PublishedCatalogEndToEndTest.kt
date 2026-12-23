package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.FrameworkFilesFixture
import com.spartanlabs.testing.support.build.CatalogToml
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.catalogVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the version catalog as `build-catalog` publishes it to its test repository: a `.toml`, a POM of
 * `toml` packaging with the entries Maven Central asks for, and module metadata with its one variant, each with its
 * checksums; no jar of any kind and no signature. The catalog holds exactly the framework's three plugins, at the
 * build's version, and the five tools it carries, each alias with its plugin id and version reference, at the versions
 * of the repository's own `gradle/libs.versions.toml`.
 */
class PublishedCatalogEndToEndTest {

    private val version = AcceptanceRepositories.version

    private val files = FrameworkFilesFixture(
        AcceptanceRepositories.testRepository("build-catalog"),
        AcceptanceRepositories.GROUP,
        "build-catalog",
    )

    @JUnitTest
    fun `the version directory holds the catalog, its POM and its module metadata, with checksums, and no jar or signature`() {
        val published = listOf("build-catalog-$version.module", "build-catalog-$version.pom", "build-catalog-$version.toml")
        val expected = (published + listOfNotNull("maven-metadata.xml".takeIf { files.isSnapshot })).sorted()
        val names = files.names()

        assertEquals(expected, files.namesWithoutChecksums())
        expected.forEach { name ->
            CHECKSUMS.forEach { checksum -> assertTrue("$name.$checksum" in names, "$name.$checksum in $names") }
        }
        assertFalse(names.any { it.endsWith(".jar") || it.endsWith(".asc") }, names.toString())
    }

    @JUnitTest
    fun `the POM has toml packaging and the entries Maven Central asks for`() {
        val pom = PomFile.parse(files.file("pom")).getOrThrow()

        assertEquals(AcceptanceRepositories.GROUP, pom.text("groupId"))
        assertEquals("build-catalog", pom.text("artifactId"))
        assertEquals(version, pom.text("version"))
        assertEquals("toml", pom.text("packaging"))
        FrameworkFilesFixture.POM_ENTRIES.forEach { entry -> assertFalse(pom.text(entry).isNullOrBlank(), entry) }
    }

    @JUnitTest
    fun `the module metadata has one variant`() {
        val metadata = ModuleMetadata.parse(files.file("module")).getOrThrow()

        assertEquals(1, metadata.variants.size, metadata.variants.map { it.name }.toString())
    }

    @JUnitTest
    fun `the catalog holds exactly the three framework plugins at the build's version`() {
        val plugins = catalog().plugins()

        assertEquals(
            mapOf(
                "build-base" to mapOf("id" to "io.github.spartanlaboratories.build.base", "version" to version),
                "build-jvm-library" to mapOf("id" to "io.github.spartanlaboratories.build.jvm-library", "version" to version),
                "build-publishing" to mapOf("id" to "io.github.spartanlaboratories.build.publishing", "version" to version),
            ),
            plugins.filterValues { it["id"].orEmpty().startsWith("${AcceptanceRepositories.GROUP}.") },
        )
    }

    @JUnitTest
    fun `the catalog carries exactly the five tools at the repository's versions`() {
        val catalog = catalog()
        val tools = catalog.plugins().filterValues { !it["id"].orEmpty().startsWith("${AcceptanceRepositories.GROUP}.") }

        assertEquals(
            mapOf(
                "kotlin-jvm" to mapOf("id" to "org.jetbrains.kotlin.jvm", "version.ref" to "kotlin"),
                "dokka" to mapOf("id" to "org.jetbrains.dokka", "version.ref" to "dokka"),
                "detekt" to mapOf("id" to "dev.detekt", "version.ref" to "detekt"),
                "binary-compatibility-validator" to mapOf(
                    "id" to "org.jetbrains.kotlinx.binary-compatibility-validator",
                    "version.ref" to "binary-compatibility-validator",
                ),
                "vanniktech-maven-publish" to mapOf(
                    "id" to "com.vanniktech.maven.publish",
                    "version.ref" to "vanniktech-maven-publish",
                ),
            ),
            tools,
        )
        tools.values.forEach { fields ->
            val key = fields.getValue("version.ref")
            assertEquals(catalogVersion(key), catalog.versions()[key], key)
        }
    }

    private fun catalog(): CatalogToml = CatalogToml.parse(Files.readString(files.file("toml"))).getOrThrow()

    private companion object {
        val CHECKSUMS = listOf("md5", "sha1", "sha256", "sha512")
    }
}
