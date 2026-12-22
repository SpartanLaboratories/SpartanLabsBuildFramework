package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.BuildVersions
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.testing.support.buildlogic.CatalogFile
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the two catalog files: `libs.versions.toml` holds exactly the framework's five plugin aliases and three
 * library aliases at their pinned ids and modules, and no MockK; `build.versions.toml` holds exactly the two versionless
 * JUnit libraries, the test harness's four libraries and the markers' standard library at their pinned versions, the
 * markers' on the multiplatform library's Kotlin version; and the generated [BuildVersions] constants equal the catalog
 * entries.
 */
class CatalogsGatingTest {

    private val libs = CatalogFile(readRepositoryFile("gradle/libs.versions.toml"))
    private val buildLibs = CatalogFile(readRepositoryFile("gradle/build.versions.toml"))

    // A library entry's notation, group:name[:version], from its module and its version reference.
    private fun notation(catalog: CatalogFile, alias: String): String {
        val entry = catalog.entries("libraries").getValue(alias)
        val version = entry["version.ref"]?.let { catalog.strings("versions").getValue(it) }
        return listOfNotNull(entry.getValue("module"), version).joinToString(":")
    }

    @JUnitTest
    fun `libs holds exactly the five plugin aliases at their pinned ids`() {
        assertEquals(
            mapOf(
                "kotlin-jvm" to "org.jetbrains.kotlin.jvm",
                "dokka" to "org.jetbrains.dokka",
                "detekt" to "dev.detekt",
                "binary-compatibility-validator" to "org.jetbrains.kotlinx.binary-compatibility-validator",
                "vanniktech-maven-publish" to "com.vanniktech.maven.publish",
            ),
            libs.entries("plugins").mapValues { (_, entry) -> entry.getValue("id") },
        )
    }

    @JUnitTest
    fun `libs holds exactly the three library aliases at their pinned modules`() {
        assertEquals(
            mapOf(
                "junit-bom" to "org.junit:junit-bom",
                "kotlin-test-junit5" to "org.jetbrains.kotlin:kotlin-test-junit5",
                "logback-classic" to "ch.qos.logback:logback-classic",
            ),
            libs.entries("libraries").mapValues { (_, entry) -> entry.getValue("module") },
        )
    }

    @JUnitTest
    fun `kotlin-test-junit5 is on the kotlin version`() {
        assertEquals("kotlin", libs.entries("libraries").getValue("kotlin-test-junit5")["version.ref"])
        assertEquals("kotlin", libs.entries("plugins").getValue("kotlin-jvm")["version.ref"])
    }

    @JUnitTest
    fun `libs has no mockk entry`() {
        assertEquals(setOf("versions", "plugins", "libraries"), libs.tables.keys)
        libs.tables.forEach { (table, values) ->
            values.forEach { (key, value) ->
                assertFalse("mockk" in key.lowercase() || "mockk" in value.lowercase(), "[$table] $key = $value")
            }
        }
    }

    @JUnitTest
    fun `build versions holds the versionless JUnit libraries, the harness's and the markers' libraries at their versions`() {
        assertEquals(setOf("versions", "libraries"), buildLibs.tables.keys)
        assertEquals(
            mapOf(
                "kotlin-logging" to "8.0.7",
                "slf4j" to "2.0.20",
                "kotlinx-serialization" to "1.13.0",
                "bouncycastle" to "1.87",
                "markers-kotlin" to "2.3.0",
            ),
            buildLibs.strings("versions"),
        )
        val libraries = buildLibs.entries("libraries")
        assertEquals(
            mapOf(
                "junit-jupiter" to "org.junit.jupiter:junit-jupiter",
                "junit-platform-launcher" to "org.junit.platform:junit-platform-launcher",
                "kotlin-logging" to "io.github.oshai:kotlin-logging-jvm",
                "slf4j-api" to "org.slf4j:slf4j-api",
                "kotlinx-serialization-json" to "org.jetbrains.kotlinx:kotlinx-serialization-json",
                "bouncycastle-bcpg" to "org.bouncycastle:bcpg-jdk18on",
                "markers-kotlin-stdlib" to "org.jetbrains.kotlin:kotlin-stdlib",
            ),
            libraries.mapValues { (_, entry) -> entry.getValue("module") },
        )
        listOf("junit-jupiter", "junit-platform-launcher").forEach { alias ->
            assertNull(libraries.getValue(alias)["version"], alias)
            assertNull(libraries.getValue(alias)["version.ref"], alias)
        }
        assertEquals(
            mapOf(
                "kotlin-logging" to "kotlin-logging",
                "slf4j-api" to "slf4j",
                "kotlinx-serialization-json" to "kotlinx-serialization",
                "bouncycastle-bcpg" to "bouncycastle",
                "markers-kotlin-stdlib" to "markers-kotlin",
            ),
            (libraries - setOf("junit-jupiter", "junit-platform-launcher")).mapValues { (_, entry) -> entry["version.ref"] },
        )
    }

    @JUnitTest
    fun `the generated constants equal the catalog entries`() {
        assertEquals(notation(libs, "junit-bom"), BuildVersions.JUNIT_BOM)
        assertEquals(notation(libs, "kotlin-test-junit5"), BuildVersions.KOTLIN_TEST_JUNIT5)
        assertEquals(notation(buildLibs, "junit-jupiter"), BuildVersions.JUNIT_JUPITER)
        assertEquals(notation(buildLibs, "junit-platform-launcher"), BuildVersions.JUNIT_PLATFORM_LAUNCHER)
        assertEquals(notation(buildLibs, "markers-kotlin-stdlib"), BuildVersions.MARKERS_KOTLIN_STDLIB)
    }

    @JUnitTest
    fun `the markers' standard library is 2_3_0, on the multiplatform library's Kotlin version`() {
        val markersKotlin = buildLibs.strings("versions").getValue("markers-kotlin")
        // The language and API version with a patch number.
        //language=RegExp
        val onTheKotlinVersion = Regex(Regex.escape(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN) + "\\.\\d+")

        assertEquals("org.jetbrains.kotlin:kotlin-stdlib:2.3.0", BuildVersions.MARKERS_KOTLIN_STDLIB)
        assertTrue(onTheKotlinVersion.matches(markersKotlin), markersKotlin)
    }

    @JUnitTest
    fun `the BOM and kotlin-test-junit5 carry their versions and the other two none`() {
        assertEquals("org.junit:junit-bom:5.14.5", BuildVersions.JUNIT_BOM)
        assertEquals("org.jetbrains.kotlin:kotlin-test-junit5:2.5.0", BuildVersions.KOTLIN_TEST_JUNIT5)
        assertEquals("org.junit.jupiter:junit-jupiter", BuildVersions.JUNIT_JUPITER)
        assertEquals("org.junit.platform:junit-platform-launcher", BuildVersions.JUNIT_PLATFORM_LAUNCHER)
    }
}
