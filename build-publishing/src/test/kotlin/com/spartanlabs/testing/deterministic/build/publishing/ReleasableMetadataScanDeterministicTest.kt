package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.MetadataScan
import com.spartanlabs.build.publishing.ReleasableMetadataScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the release-metadata scan on metadata texts the test writes: the component's version, a
 * snapshot asked for in each version field of a dependency and of a constraint, at a release and at a snapshot, the
 * strict pins, which variants are library variants, and the three forms of the release tag.
 */
class ReleasableMetadataScanDeterministicTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private fun metadata(version: String, vararg variants: String): File =
        File(directory, "maven/module.json").apply {
            parentFile.mkdirs()
            writeText(
                //language=JSON
                """{"formatVersion": "1.1", "component": {"group": "com.example", "module": "lib", "version": """ +
                    """"$version"}, "variants": [${variants.joinToString(", ")}]}""",
            )
        }

    private fun library(name: String, dependencies: String = "", constraints: String = ""): String =
        //language=JSON
        """{"name": "$name", "attributes": {"org.gradle.category": "library"}, "dependencies": [$dependencies], """ +
            """"dependencyConstraints": [$constraints]}"""

    private fun entry(module: String, field: String, version: String): String =
        //language=JSON
        """{"group": "org.example", "module": "$module", "version": {"$field": "$version"}}"""

    private fun scan(file: File, version: String = "1.0.0", pins: Map<String, String> = emptyMap()): MetadataScan =
        ReleasableMetadataScan.scan(file, version, pins, releaseTag = null).getOrThrow()
    //endregion

    //region versions and pins
    @JUnitTest
    fun `metadata at the published version with no snapshot passes`() {
        val file = metadata("1.0.0", library("apiElements", entry("core", "requires", "2.0.0")))

        assertEquals(MetadataScan(emptyList(), 1), scan(file))
    }

    @JUnitTest
    fun `a component version other than the published one is a finding`() {
        val file = metadata("1.0.0", library("apiElements"))

        assertEquals(
            listOf("maven/module.json: the component's version is 1.0.0, not the published 2.0.0"),
            scan(file, version = "2.0.0").findings,
        )
    }

    @JUnitTest
    fun `a snapshot in each version field of a dependency and of a constraint is a finding at a release`() {
        val file = metadata(
            "1.0.0",
            library(
                "apiElements",
                dependencies = listOf("requires", "strictly", "prefers")
                    .joinToString(", ") { entry("dep-$it", it, "1.1.0-SNAPSHOT") },
                constraints = entry("constrained", "requires", "1.2.0-SNAPSHOT"),
            ),
        )

        assertEquals(
            listOf("dep-requires", "dep-strictly", "dep-prefers").map {
                "maven/module.json: variant 'apiElements' asks for org.example:$it at 1.1.0-SNAPSHOT, a snapshot, " +
                    "for the release 1.0.0"
            } + (
                "maven/module.json: variant 'apiElements' asks for org.example:constrained at 1.2.0-SNAPSHOT, a " +
                    "snapshot, for the release 1.0.0"
                ),
            scan(file).findings,
        )
    }

    @JUnitTest
    fun `a snapshot asked for at a snapshot version passes`() {
        val file = metadata("1.0.0-SNAPSHOT", library("apiElements", entry("core", "requires", "1.1.0-SNAPSHOT")))

        assertEquals(emptyList(), scan(file, version = "1.0.0-SNAPSHOT").findings)
    }

    @JUnitTest
    fun `a pin strictly on a dependency or on a constraint passes`() {
        val onDependency = metadata("1.0.0", library("apiElements", entry("core", "strictly", "1.0.0")))
        assertEquals(emptyList(), scan(onDependency, pins = mapOf("org.example:core" to "1.0.0")).findings)

        val onConstraint = metadata(
            "1.0.0",
            library("apiElements", entry("core", "requires", "1.0.0"), entry("core", "strictly", "1.0.0")),
        )
        assertEquals(emptyList(), scan(onConstraint, pins = mapOf("org.example:core" to "1.0.0")).findings)
    }

    @JUnitTest
    fun `a pin that is absent, at another version, or on no dependency is a finding`() {
        val pins = mapOf("org.example:core" to "1.0.0")

        // The three share one file, so each is scanned before the next is written.
        assertEquals(
            listOf("maven/module.json: variant 'apiElements' asks for org.example:core without strictly 1.0.0"),
            scan(metadata("1.0.0", library("apiElements", entry("core", "requires", "1.0.0"))), pins = pins).findings,
        )
        assertEquals(
            listOf("maven/module.json: variant 'apiElements' asks for org.example:core strictly 0.9.0, not 1.0.0"),
            scan(metadata("1.0.0", library("apiElements", entry("core", "strictly", "0.9.0"))), pins = pins).findings,
        )
        assertEquals(
            listOf("maven/module.json: no library variant depends on org.example:core"),
            scan(metadata("1.0.0", library("apiElements")), pins = pins).findings,
        )
    }

    @JUnitTest
    fun `a documentation variant is no library variant, and no variant counts none`() {
        //language=JSON
        val documentation = """{"name": "sourcesElements", "attributes": {"org.gradle.category": "documentation"}, """ +
            """"dependencies": [${entry("core", "requires", "1.1.0-SNAPSHOT")}]}"""

        assertEquals(MetadataScan(emptyList(), 0), scan(metadata("1.0.0", documentation)))
        assertEquals(MetadataScan(emptyList(), 0), scan(metadata("1.0.0")))
    }
    //endregion

    //region the release tag
    @JUnitTest
    fun `no tag and a tag of the three forms are accepted`() {
        listOf(null, "1.0.0", "v1.0.0", "lib-1.0.0").forEach {
            assertNull(ReleasableMetadataScan.tagViolation(it, "1.0.0", "lib"), it)
        }
    }

    @JUnitTest
    fun `any other tag, the empty tag among them, is a finding`() {
        listOf("other-1.0.0", "vv1.0.0", "V1.0.0", "", "2.0.0", "lib-2.0.0").forEach {
            assertEquals(
                "the release tag $it is not the published version 1.0.0, nor v1.0.0, nor lib-1.0.0",
                ReleasableMetadataScan.tagViolation(it, "1.0.0", "lib"),
                it,
            )
        }
    }

    @JUnitTest
    fun `without an artifactId the third form is not accepted`() {
        assertNull(ReleasableMetadataScan.tagViolation("v1.0.0", "1.0.0", null))
        assertEquals(
            "the release tag lib-1.0.0 is not the published version 1.0.0, nor v1.0.0",
            ReleasableMetadataScan.tagViolation("lib-1.0.0", "1.0.0", null),
        )
    }
    //endregion
}
