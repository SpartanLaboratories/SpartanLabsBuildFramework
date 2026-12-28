package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.publishing.TestFixturesPublication
import com.spartanlabs.build.publishing.VerifyTestFixturesPublication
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
 * Component tests - the action of `verifyTestFixturesPublication`, on a task of an in-memory project whose input is a
 * metadata file the test writes: a pass and its report for each value of the setting, each failure with its whole text,
 * metadata without a variant, a file that cannot be read, and the report of an earlier run, which each failure removes.
 */
@OptIn(ExperimentalSpartanBuildApi::class)
class VerifyTestFixturesPublicationComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private val project: Project by lazy { inMemoryProject(directory) }

    private val own = arrayOf(variant("apiElements"), variant("runtimeElements"), variant("sourcesElements", DOCS))

    private val sources = variant("testFixturesSourcesElements", DOCS, "core-test-fixtures")

    private fun variant(name: String, category: String = "library", capability: String? = null): String {
        //language=JSON
        val carried = capability?.let { """{"group": "com.example", "name": "$it", "version": "1.0.0"}""" }.orEmpty()
        //language=JSON
        return """{"name": "$name", "attributes": {"org.gradle.category": "$category"}, "capabilities": [$carried]}"""
    }

    private fun metadata(vararg variants: String): File =
        File(directory, "maven/module.json").apply {
            parentFile.mkdirs()
            writeText(
                //language=JSON
                """{"formatVersion": "1.1", "variants": [${variants.joinToString(", ")}]}""",
            )
        }

    private fun task(
        publication: TestFixturesPublication,
        metadata: File,
        project: Project = this.project,
    ): VerifyTestFixturesPublication =
        project.tasks.register(TASK, VerifyTestFixturesPublication::class.java).get().also { task ->
            task.publication.set(publication)
            task.moduleMetadata.from(metadata)
            task.report.set(project.layout.buildDirectory.file("reports/test-fixtures-publication/$TASK.txt"))
            // An earlier run passed.
            task.reportFile().apply { parentFile.mkdirs() }.writeText("an earlier pass\n")
        }

    private fun VerifyTestFixturesPublication.reportFile(): File = report.get().asFile

    /** The text of the failure of a task that finds something, which leaves no report. */
    private fun findings(task: VerifyTestFixturesPublication): String? {
        val failure = assertFailsWith<VerificationException> { task.verify() }
        assertFalse(task.reportFile().exists())
        return failure.message
    }
    //endregion

    //region fixtures kept out
    @JUnitTest
    fun `kept out, metadata without test fixtures passes and the report counts its variants`() {
        val task = task(TestFixturesPublication.KEPT_OUT, metadata(*own))

        task.verify()

        assertEquals(
            "test fixtures kept out: no variant of test fixtures among 3 variants in 1 metadata file\n",
            task.reportFile().readText(),
        )
    }

    @JUnitTest
    fun `kept out, each variant of test fixtures is a finding that says what gives it away`() {
        val metadata = metadata(
            *own,
            variant("testFixturesExtraElements"),
            variant("fakesApiElements", capability = "core-test-fixtures"),
            sources,
        )

        assertEquals(
            """
            |:$TASK: the module publishes test fixtures, which spartanBuild.testFixtures.publication keeps out:
            |  - maven/module.json: variant 'testFixturesExtraElements' is named after the test fixtures
            |  - maven/module.json: variant 'fakesApiElements' carries the capability com.example:core-test-fixtures
            |  - maven/module.json: variant 'testFixturesSourcesElements' carries the capability com.example:core-test-fixtures
            |The plugin leaves out the variants java-test-fixtures makes, so the script or another plugin has added these. Take them out, or remove the setting.
            """.trimMargin(),
            findings(task(TestFixturesPublication.KEPT_OUT, metadata)),
        )
    }

    @JUnitTest
    fun `a variant with two capabilities of test fixtures is named with both`() {
        val capabilities = listOf("core", "own").joinToString(", ") {
            //language=JSON
            """{"group": "com.example", "name": "$it-test-fixtures", "version": "1.0.0"}"""
        }
        //language=JSON
        val both = """{"name": "testFixturesApiElements", "capabilities": [$capabilities]}"""

        val message = findings(task(TestFixturesPublication.KEPT_OUT, metadata(both))).orEmpty()

        val expected = "variant 'testFixturesApiElements' carries the capability com.example:core-test-fixtures and " +
            "com.example:own-test-fixtures"
        assertTrue(expected in message, message)
    }
    //endregion

    //region fixtures published on purpose
    @JUnitTest
    fun `published, metadata with test fixtures passes and the report counts them`() {
        val fixtures = listOf("testFixturesApiElements", "testFixturesRuntimeElements")
            .map { variant(it, capability = "core-test-fixtures") }
        val task = task(TestFixturesPublication.PUBLISHED, metadata(*own, *fixtures.toTypedArray(), sources))

        task.verify()

        assertEquals(
            "test fixtures published: 3 variants of test fixtures among 6 variants in 1 metadata file\n",
            task.reportFile().readText(),
        )
    }

    @JUnitTest
    fun `published, metadata without test fixtures fails and the failure says what to do`() {
        assertEquals(
            """
            |:$TASK: the module publishes no test fixtures, although spartanBuild.testFixtures.publication is PUBLISHED:
            |  - no variant a consumer's tests can use among 3 variants in 1 metadata file
            |Apply java-test-fixtures, take away what leaves its variants out of the publication, or remove the setting.
            """.trimMargin(),
            findings(task(TestFixturesPublication.PUBLISHED, metadata(*own))),
        )
    }

    @JUnitTest
    fun `published, the variant of the fixtures' sources alone is not enough`() {
        val message = findings(task(TestFixturesPublication.PUBLISHED, metadata(*own, sources))).orEmpty()

        assertTrue("no variant a consumer's tests can use among 4 variants in 1 metadata file" in message, message)
    }
    //endregion

    //region what cannot be checked
    @JUnitTest
    fun `metadata without a variant fails for each value`() {
        TestFixturesPublication.entries.forEach { publication ->
            val task = task(publication, metadata(), inMemoryProject(directory.resolve("$publication")))

            assertEquals(
                """
                |:$TASK: the module's publication cannot be checked for test fixtures:
                |  - no variant to check in the module metadata: [module.json]
                """.trimMargin(),
                findings(task),
                "$publication",
            )
        }
    }

    @JUnitTest
    fun `a file that cannot be read fails with its path, and leaves no report`() {
        //language=JSON
        val broken = metadata().apply { writeText("{}") }
        val task = task(TestFixturesPublication.KEPT_OUT, broken)

        assertEquals(
            ":$TASK: cannot read $broken: No 'variants' list in $broken",
            assertFailsWith<GradleException> { task.verify() }.message,
        )
        assertFalse(task.reportFile().exists())
    }
    //endregion

    private companion object {
        const val TASK = "verifyTestFixturesPublication"
        const val DOCS = "documentation"
    }
}
