package com.spartanlabs.testing.component.build.publishing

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
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the release-metadata scan on metadata files on disk: the release tag checked with the artifactId
 * the file's `component.module` gives, a file with no `component.module`, and files that cannot be read.
 */
class ReleasableMetadataScanComponentTest {

    @TempDir lateinit var directory: File

    private fun metadata(component: String): File =
        File(directory, "build/publications/maven/module.json").apply {
            parentFile.mkdirs()
            writeText(
                //language=JSON
                """{"formatVersion": "1.1", "component": $component, "variants": [{"name": "apiElements", """ +
                    """"attributes": {"org.gradle.category": "library"}}]}""",
            )
        }

    @JUnitTest
    fun `the third form of the tag takes the artifactId from component module`() {
        val file = metadata(
            //language=JSON
            """{"group": "com.example", "module": "sample", "version": "1.0.0"}""",
        )

        assertEquals(
            Result.success(MetadataScan(emptyList(), 1)),
            ReleasableMetadataScan.scan(file, "1.0.0", emptyMap(), "sample-1.0.0"),
        )
        assertEquals(
            listOf("the release tag other-1.0.0 is not the published version 1.0.0, nor v1.0.0, nor sample-1.0.0"),
            ReleasableMetadataScan.scan(file, "1.0.0", emptyMap(), "other-1.0.0").getOrThrow().findings,
        )
    }

    @JUnitTest
    fun `a file with no component module accepts the first two forms alone`() {
        val file = metadata(
            //language=JSON
            """{"group": "com.example", "version": "1.0.0"}""",
        )

        assertEquals(
            emptyList(),
            ReleasableMetadataScan.scan(file, "1.0.0", emptyMap(), "v1.0.0").getOrThrow().findings,
        )
        assertEquals(
            listOf("the release tag sample-1.0.0 is not the published version 1.0.0, nor v1.0.0"),
            ReleasableMetadataScan.scan(file, "1.0.0", emptyMap(), "sample-1.0.0").getOrThrow().findings,
        )
    }

    @JUnitTest
    fun `a file that is missing, is not JSON or has no variants list fails`() {
        val notJson = File(directory, "a.json").apply { writeText("not json") }
        val noVariants = File(directory, "b.json").apply {
            writeText(
                //language=JSON
                """{"formatVersion": "1.1"}""",
            )
        }

        listOf(File(directory, "missing.json"), notJson, noVariants).forEach {
            assertTrue(ReleasableMetadataScan.scan(it, "1.0.0", emptyMap(), null).isFailure, it.name)
        }
    }
}
