package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VerifyReleasableMetadata
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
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
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the action of `verifyReleasableMetadata`, on a task of an in-memory project whose input is a
 * metadata file the test writes: a pass and its report, each rule failing, the release tag in each of its forms, a
 * wrong tag, an empty tag and none; and, for a version catalog, a pass with its file and without, each finding with the
 * way out where there is one, and a file the check cannot read.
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
            it.publishesCatalog.set(false)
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

    //region a version catalog
    /** A catalog's published file with these lines after its head. */
    private fun toml(vararg lines: String): File =
        File(directory, "libs.versions.toml").apply {
            writeText((listOf("[metadata]", """format.version = "1.1"""", "") + lines).joinToString("") { "$it\n" })
        }

    /** The check of a catalog, whose module metadata has the one variant of a platform. */
    private fun catalogTask(file: File?, version: String = "1.0.0", tag: String? = null): VerifyReleasableMetadata =
        task(metadata(variant = "platform"), version, tag = tag).also {
            it.publishesCatalog.set(true)
            if (file != null) it.catalog.from(file)
        }

    private val snapshot = arrayOf("[versions]", """core = "2.0-SNAPSHOT"""", """other = "1.0"""")

    @JUnitTest
    fun `a catalog fit to publish passes and its report counts its versions`() {
        val task = catalogTask(toml("[versions]", """core = "2.0"""", """other = "1.0""""))
        task.verify()
        assertEquals(
            "2 catalog versions and 1 metadata file checked at 1.0.0\n",
            task.report.get().asFile.readText(),
        )

        val empty = catalogTask(toml())
        empty.verify()
        assertEquals(
            "0 catalog versions and 1 metadata file checked at 1.0.0\n",
            empty.report.get().asFile.readText(),
        )
    }

    @JUnitTest
    fun `a catalog whose file is not handed to the check passes on its metadata alone`() {
        val task = catalogTask(file = null)

        task.verify()

        assertEquals("1 metadata file checked at 1.0.0\n", task.report.get().asFile.readText())
    }

    @JUnitTest
    fun `a snapshot in a catalog fails a release, and the failure says how to publish it all the same`() {
        assertEquals(
            ":verify0: the version catalog is not fit to publish at 1.0.0:\n" +
                "  - [versions] core asks for 2.0-SNAPSHOT, a snapshot, for the release 1.0.0\n" +
                "To publish the catalog all the same, set " +
                "spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots to false.",
            failure(catalogTask(toml(*snapshot))),
        )
    }

    @JUnitTest
    fun `a wrong version and a wrong tag fail a catalog, with no way out named`() {
        val heading = "the version catalog is not fit to publish at"

        assertEquals(
            ":verify0: $heading 2.0.0:\n" +
                "  - maven/module.json: the component's version is 1.0.0, not the published 2.0.0",
            failure(catalogTask(toml(), version = "2.0.0")),
        )
        assertEquals(
            ":verify1: $heading 1.0.0:\n" +
                "  - the release tag 3 is not the published version 1.0.0, nor v1.0.0, nor lib-1.0.0",
            failure(catalogTask(toml(), tag = "3")),
        )
    }

    @JUnitTest
    fun `a catalog with no module metadata fails`() {
        val task = catalogTask(toml()).also { it.moduleMetadata.setFrom() }

        assertEquals(
            ":verify0: the version catalog is not fit to publish at 1.0.0:\n  - no module metadata to check",
            failure(task),
        )
    }

    @JUnitTest
    fun `a catalog's file with a line of an unknown form fails, and the failure says how to publish it`() {
        val file = toml("[toolchains]")

        val failure = assertFailsWith<GradleException> { catalogTask(file).verify() }

        assertEquals(
            ":verify0: cannot read $file: line 4: unknown form: [toolchains]\n" +
                "To publish a catalog this check cannot read, set " +
                "spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots to false.",
            failure.message,
        )
    }

    @JUnitTest
    fun `a run that fails after one that passed leaves no old report`() {
        val task = catalogTask(toml())
        task.verify()
        assertTrue(task.report.get().asFile.exists())

        // Writes the catalog's file again, now with a snapshot in it.
        toml(*snapshot)
        failure(task)

        assertFalse(task.report.get().asFile.exists())
    }
    //endregion
}
