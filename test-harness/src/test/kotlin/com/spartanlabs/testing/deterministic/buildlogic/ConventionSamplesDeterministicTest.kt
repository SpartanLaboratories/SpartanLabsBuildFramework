package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the convention samples' files: each sample holds exactly its files; the settings name the root
 * project given, and import a release's catalog only when given its version, as the Kotlin and the plugin sample's do;
 * the classes of the Kotlin sample's integration and nonfunctional sets check the TestKit properties and its component
 * class does not; and no sample's `gradle.properties` names a JDK.
 */
class ConventionSamplesDeterministicTest {

    @JUnitTest
    fun `the Kotlin module sample holds exactly its files`() {
        assertEquals(
            setOf(
                "settings.gradle.kts",
                "gradle.properties",
                "build.gradle.kts",
                "src/main/kotlin/sample/Greeter.kt",
                "$TEST_SOURCES/integration/sample/GreeterIntegrationTest.kt",
                "$TEST_SOURCES/nonfunctional/sample/GreeterNonFunctionalTest.kt",
                "$TEST_SOURCES/component/sample/GreeterComponentTest.kt",
            ),
            ConventionSamples.kotlinModule(RELEASE).files.keys,
        )
    }

    @JUnitTest
    fun `the plugin module sample holds exactly its files`() {
        assertEquals(
            setOf(
                "settings.gradle.kts",
                "gradle.properties",
                "build.gradle.kts",
                "src/main/kotlin/sample/conventions/GreeterPlugin.kt",
            ),
            ConventionSamples.pluginModule(RELEASE).files.keys,
        )
    }

    @JUnitTest
    fun `the multiplatform library sample holds exactly its files`() {
        assertEquals(
            setOf(
                "settings.gradle.kts",
                "gradle.properties",
                "build.gradle.kts",
                "src/commonMain/kotlin/sample/conventions/Greeter.kt",
                "src/jvmTest/kotlin/com/spartanlabs/testing/component/sample/GreeterComponentTest.kt",
                "src/jvmTest/kotlin/com/spartanlabs/testing/gating/sample/GreeterGatingTest.kt",
                "docs/dokka/styles/dokka-styles.css",
                "docs/brand/spartan-laboratories-logo.png",
            ),
            ConventionSamples.multiplatformLibrary().files.keys,
        )
    }

    @JUnitTest
    fun `the publishing modules sample holds exactly its files and includes both modules`() {
        val sample = ConventionSamples.publishingModules()

        assertEquals(
            setOf(
                "settings.gradle.kts",
                "gradle.properties",
                "a/build.gradle.kts",
                "a/src/commonMain/kotlin/sample/conventions/a/Greeter.kt",
                "b/build.gradle.kts",
                "b/src/commonMain/kotlin/sample/conventions/b/Greeter.kt",
                "docs/dokka/styles/dokka-styles.css",
                "docs/brand/spartan-laboratories-logo.png",
            ),
            sample.files.keys,
        )
        assertTrue("include(\"a\", \"b\")\n" in sample.files.getValue("settings.gradle.kts"))
    }

    @JUnitTest
    fun `the common-check sample holds exactly its files, includes both modules and switches the warning off`() {
        val sample = ConventionSamples.commonCheck()

        assertEquals(
            setOf(
                "settings.gradle.kts",
                "gradle.properties",
                "sample-library/build.gradle.kts",
                "sample-library/src/commonMain/kotlin/sample/conventions/Greeter.kt",
                "sample-library-commoncheck/build.gradle.kts",
            ),
            sample.files.keys,
        )
        assertTrue("include(\"sample-library\", \"sample-library-commoncheck\")\n" in sample.files.getValue("settings.gradle.kts"))
        assertTrue(
            "kotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly\n" in sample.files.getValue("gradle.properties"),
        )
    }

    @JUnitTest
    fun `the settings name the root project given`() {
        val settings = ConventionSamples.settings("x")

        assertTrue("rootProject.name = \"x\"\n" in settings, settings)
    }

    @JUnitTest
    fun `the settings import the release's catalog only when given its version`() {
        val import = "        create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:$RELEASE\") }"

        assertFalse("spartan" in ConventionSamples.settings("x"))
        assertTrue(import in ConventionSamples.settings("x", RELEASE).lines(), ConventionSamples.settings("x", RELEASE))
        assertEquals(
            ConventionSamples.settings("kotlin-module", RELEASE),
            ConventionSamples.kotlinModule(RELEASE).files.getValue("settings.gradle.kts"),
        )
        assertEquals(
            ConventionSamples.settings("sample-plugin", RELEASE),
            ConventionSamples.pluginModule(RELEASE).files.getValue("settings.gradle.kts"),
        )
    }

    @JUnitTest
    fun `the classes of the two nested-build sets check the TestKit properties and the component class does not`() {
        val files = ConventionSamples.kotlinModule(RELEASE).files

        listOf("integration/sample/GreeterIntegrationTest.kt", "nonfunctional/sample/GreeterNonFunctionalTest.kt").forEach { path ->
            val text = files.getValue("$TEST_SOURCES/$path")
            assertTrue("fun theNestedBuildPropertiesAreSet()" in text, text)
            assertTrue("\"buildframework.testkit.home\"" in text, text)
            assertTrue("\"buildframework.testkit.projects\"" in text, text)
        }
        assertFalse("theNestedBuildPropertiesAreSet" in files.getValue("$TEST_SOURCES/component/sample/GreeterComponentTest.kt"))
    }

    @JUnitTest
    fun `no sample's Gradle properties name a JDK`() {
        val samples = listOf(
            ConventionSamples.kotlinModule(RELEASE),
            ConventionSamples.pluginModule(RELEASE),
            ConventionSamples.multiplatformLibrary(),
            ConventionSamples.publishingModules(),
            ConventionSamples.commonCheck(),
        )
        samples.forEach { sample ->
            val properties = sample.files.getValue("gradle.properties")
            listOf("java.home", "toolchain", "installations").forEach { word -> assertFalse(word in properties, properties) }
        }
    }

    private companion object {
        const val TEST_SOURCES = "src/test/kotlin/com/spartanlabs/testing"

        // No build resolves it: the test reads the samples' text alone.
        const val RELEASE = "0.0.0"
    }
}
