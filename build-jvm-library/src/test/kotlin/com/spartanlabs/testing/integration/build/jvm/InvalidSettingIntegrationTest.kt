package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.jvm.LibrarySamples
import com.spartanlabs.testing.support.jvm.LibrarySamples.withGreeter
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - libraries with a setting whose value is not valid, one library for each setting the plugin
 * checks, and one with a Kotlin floor that is not valid beside its own language version: a build that needs the value
 * fails and shows the message that names the setting, and a build that needs none of them passes with the plugin
 * applied in every library.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class InvalidSettingIntegrationTest {

    // Each setting's value as a script writes it. Each library is named after its setting.
    private val values = mapOf(
        "javaFloor" to "8",
        "kotlinFloor" to """"2.3"""",
        "kotlinLanguageVersion" to "\"2.5.0\"",
        "kotlinApiVersion" to "\"2\"",
        "experimentalMarker" to "\"ExperimentalSampleApi\"",
    )

    private lateinit var workspace: ProjectWorkspace
    private lateinit var build: NestedBuild

    @BeforeAll
    fun writeTheLibraries() {
        val modules = values.mapValues { (setting, value) ->
            //language=kotlin
            LibrarySamples.script("spartanBuild { $setting = $value }")
        } + (STATED to LibrarySamples.script(FLOOR_AND_LANGUAGE))
        val libraries = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)

        workspace = ProjectWorkspace.create("is").getOrThrow()
        workspace.write(modules.keys.fold(libraries) { sample, module -> sample.withGreeter(module) }).getOrThrow()
        build = NestedBuild(workspace, PluginSource.Injected)
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `a build that needs none of the values passes, and says at info level where the plugin is applied`() {
        val output = build.build("help", "--info").output

        (values.keys + STATED).forEach { library ->
            //language=RegExp
            val event = Regex("""spartanBuild: JVM library plugin \S+ applied in :$library\b""")
            assertTrue(event.containsMatchIn(output), output)
        }
    }

    @ParameterizedTest
    @ValueSource(
        strings = ["javaFloor", "kotlinFloor", "kotlinLanguageVersion", "kotlinApiVersion", "experimentalMarker"],
    )
    fun `a build that needs the value fails, and its output names the setting`(setting: String) {
        val output = build.buildAndFail(":$setting:apiBuild").output

        assertTrue("> spartanBuild.$setting is not " in output, output)
    }

    @JUnitTest
    fun `a Kotlin floor that is no release fails a compilation too where the script states the language version`() {
        val output = build.buildAndFail(":$STATED:compileKotlin").output

        assertTrue("> spartanBuild.kotlinFloor is not a Kotlin release: '2.3'" in output, output)
    }

    private companion object {
        /** The library that states its language version beside the floor. */
        const val STATED = "stated"

        //language=kotlin
        const val FLOOR_AND_LANGUAGE = """spartanBuild { kotlinFloor = "2.3"; kotlinLanguageVersion = "2.4" }"""
    }
}
