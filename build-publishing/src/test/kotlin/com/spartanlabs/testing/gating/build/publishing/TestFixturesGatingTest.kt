package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.TestFixturesPublication
import com.spartanlabs.build.publishing.TestFixturesScan
import com.spartanlabs.build.publishing.VERIFY_TEST_FIXTURES_PUBLICATION
import com.spartanlabs.build.publishing.VerifyTestFixturesPublication
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.testFixturesSettings
//endregion

//region 2. Intended Function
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
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the test fixtures of a published module: the scan finds a variant of them by its capability, and the
 * check as the plugin registers it in an in-memory library, with no nested build, fails on metadata that holds one
 * while the setting keeps the fixtures out.
 */
class TestFixturesGatingTest {

    @TempDir lateinit var directory: File

    // A module's own variant, and one of test fixtures that its capability alone gives away.
    //language=JSON
    private val metadata = """
        |{"formatVersion": "1.1", "variants": [
        |  {"name": "apiElements"},
        |  {"name": "fakesApiElements", "capabilities": [
        |    {"group": "com.example", "name": "core-test-fixtures", "version": "1.0.0"}
        |  ]}
        |]}
        |""".trimMargin()

    @JUnitTest
    fun `the scan finds a variant of test fixtures by its capability`() {
        val file = File(directory, "module.json").apply { writeText(metadata) }

        val scan = TestFixturesScan.scan(file).getOrThrow()

        assertEquals(2, scan.variants)
        assertEquals(listOf("fakesApiElements"), scan.fixtures.map { it.name })
    }

    @JUnitTest
    fun `the check of a library that keeps its fixtures out fails on metadata that holds one`() {
        val project = inMemoryLibrary(directory)
        project.testFixturesSettings.publication.set(TestFixturesPublication.KEPT_OUT)
        val task = project.evaluated().tasks.getByName(VERIFY_TEST_FIXTURES_PUBLICATION)
            as VerifyTestFixturesPublication
        // The metadata the library's own task would write, at the place the plugin wired the check to.
        task.moduleMetadata.singleFile.apply { parentFile.mkdirs() }.writeText(metadata)

        val failure = assertFailsWith<VerificationException> { task.verify() }

        assertEquals(
            """
            |:verifyTestFixturesPublication: the module publishes test fixtures, which spartanBuild.testFixtures.publication keeps out:
            |  - maven/module.json: variant 'fakesApiElements' carries the capability com.example:core-test-fixtures
            |The plugin leaves out the variants java-test-fixtures makes, so the script or another plugin has added these. Take them out, or remove the setting.
            """.trimMargin(),
            failure.message,
        )
    }
}
