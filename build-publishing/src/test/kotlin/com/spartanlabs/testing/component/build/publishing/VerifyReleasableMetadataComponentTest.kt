package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VerifyReleasableMetadata
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the action of `verifyReleasableMetadata`, on a task of an in-memory project whose input is a
 * metadata file the test writes: a pass and its report, each rule failing, the release tag in each of its forms, a
 * wrong tag, an empty tag and none.
 */
class VerifyReleasableMetadataComponentTest {

    @TempDir lateinit var directory: File

    private val project: Project by lazy { inMemoryProject(directory) }

    // Names each task of a test apart; a test's first task is `verify0`, which a failure's expected text names.
    private var tasks = 0

    private fun metadata(version: String = "1.0.0", dependencies: String = "", variant: String = "library"): File =
        File(directory, "maven/module.json").apply {
            parentFile.mkdirs()
            writeText(
                //language=JSON
                """{"formatVersion": "1.1", "component": {"group": "com.example", "module": "lib", "version": """ +
                    """"$version"}, "variants": [{"name": "apiElements", "attributes": {"org.gradle.category": """ +
                    """"$variant"}, "dependencies": [$dependencies]}]}""",
            )
        }

    private fun dependency(version: String, field: String = "requires"): String =
        //language=JSON
        """{"group": "org.example", "module": "core", "version": {"$field": "$version"}}"""

    private fun task(
        metadata: File = metadata(),
        version: String = "1.0.0",
        pins: Map<String, String> = emptyMap(),
        tag: String? = null,
    ): VerifyReleasableMetadata =
        project.tasks.register("verify${tasks++}", VerifyReleasableMetadata::class.java).get().also {
            it.moduleMetadata.from(metadata)
            it.publishedVersion.set(version)
            it.strictPins.set(pins)
            if (tag != null) it.releaseTag.set(tag)
            it.report.set(project.layout.buildDirectory.file("reports/releasable-metadata/${it.name}.txt"))
        }

    private fun failure(task: VerifyReleasableMetadata): String =
        assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

    @JUnitTest
    fun `metadata fit to publish passes and writes its report`() {
        val task = task()

        task.verify()

        assertEquals("1 library variant in 1 metadata file checked at 1.0.0\n", task.report.get().asFile.readText())
    }

    @JUnitTest
    fun `each rule fails`() {
        assertTrue(
            "the component's version is 1.0.0, not the published 2.0.0" in failure(task(version = "2.0.0")),
        )
        assertTrue(
            "asks for org.example:core at 2.0.0-SNAPSHOT, a snapshot, for the release 1.0.0" in
                failure(task(metadata(dependencies = dependency("2.0.0-SNAPSHOT")))),
        )
        assertTrue(
            "asks for org.example:core without strictly 2.0.0" in
                failure(
                    task(metadata(dependencies = dependency("2.0.0")), pins = mapOf("org.example:core" to "2.0.0")),
                ),
        )
        assertTrue(
            "no library variant to check in the module metadata: [module.json]" in
                failure(task(metadata(variant = "documentation"))),
        )
    }

    @JUnitTest
    fun `a tag in each of its forms passes, and no tag passes`() {
        listOf(null, "1.0.0", "v1.0.0", "lib-1.0.0").forEach { task(tag = it).verify() }
    }

    @JUnitTest
    fun `a wrong tag and an empty tag fail`() {
        assertTrue(
            ":verify0: the module metadata is not fit to publish at 1.0.0:\n  - the release tag 2.0.0 is not the " +
                "published version 1.0.0, nor v1.0.0, nor lib-1.0.0" in failure(task(tag = "2.0.0")),
        )
        assertTrue(
            "the release tag  is not the published version 1.0.0, nor v1.0.0, nor lib-1.0.0" in
                failure(task(tag = "")),
        )
    }
}
