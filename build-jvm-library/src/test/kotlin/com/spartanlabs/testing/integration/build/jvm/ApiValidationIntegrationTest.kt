package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.jvm.LibrarySamples
import com.spartanlabs.testing.support.jvm.LibrarySamples.withGreeter
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the binary-compatibility check over the life of a library, and of a module with no source beside
 * it, whose script gives the validator a newer ASM as the README shows: `apiCheck` fails before there is a dump;
 * `apiDump` writes `api/<project>.api` without what carries the library's opt-in marker or a marker set on the
 * validator's own extension, one nested in a class among them; `check` and a test set then pass; and a change of the
 * public API fails `apiCheck`. The validator reads classes the carried Kotlin compiled.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ApiValidationIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var beforeTheDump: BuildResult
    private lateinit var afterTheDump: BuildResult
    private lateinit var afterTheChange: BuildResult

    private val gating = "com.spartanlabs.testing.gating.GreeterGatingTest"

    @BeforeAll
    fun runTheChecks() {
        workspace = ProjectWorkspace.create("av").getOrThrow()
        val sample = librarySample()
        workspace.write(sample).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        beforeTheDump = build.buildAndFail("apiCheck", "--continue")
        build.build("apiDump")
        afterTheDump = build.build("check", "gatingTest")
        //language=kotlin
        val farewell = """    public fun farewell(name: String): String = "Goodbye, " + name"""
        workspace.write(sample.withGreeter("library", farewell)).getOrThrow()
        afterTheChange = build.buildAndFail("apiCheck")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun moduleScripts(): Map<String, String> {
        // ${'$'} puts a $ into a raw string. The script's own string needs the backslash before it.
        //language=kotlin
        val markers = """
            |spartanBuild { experimentalMarker = "sample.ExperimentalSampleApi" }
            |
            |apiValidation {
            |    nonPublicMarkers.add("sample.InternalSampleApi")
            |    nonPublicMarkers.add("sample.Api\${'$'}Marker")
            |}
            |""".trimMargin()
        // The README's lines for a floor above 22: `bcv-rt-jvm-cp` is the validator's own class path.
        //language=kotlin
        val newerAsm = """dependencies { "bcv-rt-jvm-cp"("org.ow2.asm:asm-tree:9.9") }"""
        return mapOf("library" to LibrarySamples.script(markers), "empty" to LibrarySamples.script(newerAsm))
    }

    private fun librarySample(): SampleProject =
        SampleProject.multiProject(PluginSource.Injected, "sample", "", moduleScripts())
            .withGreeter("library")
            .withFile(
                "library/src/main/kotlin/sample/Markers.kt",
                //language=kotlin
                """
                |package sample
                |
                |@RequiresOptIn
                |@Retention(AnnotationRetention.BINARY)
                |public annotation class ExperimentalSampleApi
                |
                |@RequiresOptIn
                |@Retention(AnnotationRetention.BINARY)
                |public annotation class InternalSampleApi
                |
                |public class Api {
                |    @RequiresOptIn
                |    @Retention(AnnotationRetention.BINARY)
                |    public annotation class Marker
                |}
                |""".trimMargin(),
            )
            .withFile(
                "library/src/main/kotlin/sample/Marked.kt",
                //language=kotlin
                """
                |package sample
                |
                |@ExperimentalSampleApi
                |public class Preview
                |
                |@InternalSampleApi
                |public class Inner
                |
                |@Api.Marker
                |public class Draft
                |""".trimMargin(),
            )
            .withFile(
                "library/src/test/kotlin/com/spartanlabs/testing/gating/GreeterGatingTest.kt",
                //language=kotlin
                """
                |package com.spartanlabs.testing.gating
                |
                |import kotlin.test.assertEquals
                |import org.junit.jupiter.api.Test
                |import sample.Greeter
                |
                |class GreeterGatingTest {
                |    @Test
                |    fun greets() = assertEquals("Hello, you", Greeter().greet("you"))
                |}
                |""".trimMargin(),
            )

    private fun dump(module: String): String = Files.readString(workspace.resolve("$module/api/$module.api"))

    @JUnitTest
    fun `apiCheck fails before there is a dump`() {
        listOf("library", "empty").forEach { module ->
            assertEquals(TaskOutcome.FAILED, beforeTheDump.task(":$module:apiCheck")?.outcome, beforeTheDump.output)
        }
        assertTrue("Expected file with API declarations" in beforeTheDump.output, beforeTheDump.output)
    }

    @JUnitTest
    fun `the dump has the public classes and leaves out what carries a marker`() {
        // (?m) lets ^ match at the start of each line. The group is the name on a class's line, after the last `class`
        // or `interface`; the lines of its members are indented.
        //language=RegExp
        val classes = Regex("""(?m)^public .*(?:class|interface) (?:abstract interface annotation class )?(\S+)""")
            .findAll(dump("library")).map { it.groupValues[1] }.toSet()

        assertEquals(
            setOf(
                "sample/Greeter",
                "sample/ExperimentalSampleApi",
                "sample/InternalSampleApi",
                "sample/Api",
                "sample/Api\$Marker",
            ),
            classes,
            dump("library"),
        )
    }

    @JUnitTest
    fun `the dump of a module with no source is empty`() {
        assertEquals("", dump("empty"))
    }

    @JUnitTest
    fun `check passes once there is a dump, and runs the check of the API, the tests and detekt`() {
        listOf("apiCheck", "test", "detektMain", "detektTest", "check").forEach { task ->
            assertEquals(TaskOutcome.SUCCESS, afterTheDump.task(":library:$task")?.outcome, afterTheDump.output)
        }
        assertEquals(TaskOutcome.SUCCESS, afterTheDump.task(":empty:apiCheck")?.outcome, afterTheDump.output)
    }

    @JUnitTest
    fun `a test set runs the library's tests`() {
        assertEquals(setOf(gating), TestReports.resultClasses(workspace, "gatingTest", "library").getOrThrow())
    }

    @JUnitTest
    fun `a changed public API fails apiCheck, and the failure shows the change`() {
        assertEquals(TaskOutcome.FAILED, afterTheChange.task(":library:apiCheck")?.outcome, afterTheChange.output)
        assertTrue("farewell" in afterTheChange.output, afterTheChange.output)
    }
}
