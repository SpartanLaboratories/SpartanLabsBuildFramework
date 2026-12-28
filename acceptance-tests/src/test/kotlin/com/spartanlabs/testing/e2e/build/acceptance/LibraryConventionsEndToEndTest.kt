package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.build.catalogVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the second acceptance criterion of the framework: a library that imports the published catalog and
 * applies the JVM library and publishing plugins by alias, taken from the framework's test publication, gets every
 * convention with its own settings. Its classes are Java 17 with Kotlin metadata 2.4.0, and its module metadata
 * declares Java 17; it compiles at language and API version 2.4 in explicit API mode; its API dump leaves out what
 * carries its opt-in marker; detekt reads its own configuration over the framework's, and without it fails on the
 * violation the framework's refuses; its gating set runs its package and no other; its POM and API reference carry its
 * own values and style sheet; and the published-output checks run, three of them in `check`, with the Kotlin-floor
 * check and the test-fixtures check skipped, since the library sets neither, and the two umbrella checks skipped until
 * the library names a folder, when both fail on the folder no project owns. The library's own barred module fails the
 * logging-backend check, and a pin at another version fails the release-metadata check.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LibraryConventionsEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var dumped: BuildResult
    private lateinit var checked: BuildResult
    private lateinit var umbrella: BuildResult
    private lateinit var withoutOwnDetektConfig: BuildResult

    @BeforeAll
    fun buildTheLibrary() {
        workspace = ProjectWorkspace.create("lc").getOrThrow()
        workspace.write(LibrarySample.sample()).getOrThrow()
        LibrarySample.writeBarredModule(workspace.dir)
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        dumped = build.build("apiDump")
        checked = build.build(
            "check", "gatingTest", "reportConventions", "generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml",
            "verifyUmbrellaSourcesJar", "verifyUmbrellaJavadocJar",
        )
        // One failing build for the settings that each fail a check: the umbrella folder, the barred module and a pin
        // at a version the library does not depend on.
        umbrella = build.buildAndFail(
            "verifyUmbrellaSourcesJar", "verifyUmbrellaJavadocJar", "verifyNoLoggingBackend", "verifyReleasableMetadata",
            "--continue", "-PumbrellaOn=true", "-PbarredOn=true", "-P$PINNED_KOTLIN_PROPERTY=$OTHER_PIN",
        )
        Files.delete(workspace.resolve(DETEKT_CONFIG_FILE))
        withoutOwnDetektConfig = build.buildAndFail("detektMain")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun conventions(): Properties =
        Properties().apply { Files.newBufferedReader(workspace.resolve(LibrarySample.CONVENTIONS_FILE)).use(::load) }

    private fun pom(): PomFile = PomFile.parse(workspace.resolve("build/publications/maven/pom-default.xml")).getOrThrow()

    //region the Java floor and the Kotlin versions
    @JUnitTest
    fun `the library's classes are Java 17 and its variants declare Java 17`() {
        val majors = JarClasses.majors(workspace.resolve("build/libs/library-${LibrarySample.VERSION}.jar")).getOrThrow()
        val metadata = ModuleMetadata.parse(workspace.resolve("build/publications/maven/module.json")).getOrThrow()

        assertTrue(majors.isNotEmpty())
        assertEquals(setOf(JAVA_17_MAJOR), majors.values.toSet(), majors.toString())
        listOf("apiElements", "runtimeElements").forEach { variant ->
            assertEquals(JAVA_17, metadata.jvmVersion(variant).getOrThrow(), variant)
        }
        assertEquals(TaskOutcome.SUCCESS, checked.task(":verifyJavaFloor")?.outcome)
    }

    @JUnitTest
    fun `the library compiles at language and API version 2_4, in explicit API mode`() {
        val versions = JarClasses.kotlinMetadataVersions(workspace.resolve("build/libs/library-${LibrarySample.VERSION}.jar"))
            .getOrThrow()
        val conventions = conventions()

        assertTrue(versions.isNotEmpty())
        assertEquals(setOf(listOf(2, 4, 0)), versions.values.toSet(), versions.toString())
        assertEquals("2.4", conventions.getProperty("languageVersion"))
        assertEquals("2.4", conventions.getProperty("apiVersion"))
        assertEquals("17", conventions.getProperty("jvmTarget"))
        assertEquals("Strict", conventions.getProperty("explicitApi"))
    }
    //endregion

    //region the API check, detekt and the test sets
    @JUnitTest
    fun `the API dump leaves out what carries the marker and passes the API check`() {
        val dump = Files.readString(workspace.resolve("api/${LibrarySample.NAME}.api"))

        assertEquals(TaskOutcome.SUCCESS, dumped.task(":apiDump")?.outcome)
        assertTrue("greet" in dump, dump)
        assertFalse("preview" in dump, dump)
        assertEquals(TaskOutcome.SUCCESS, checked.task(":apiCheck")?.outcome)
    }

    @JUnitTest
    fun `detekt passes the violation that only the library's own configuration lifts`() {
        assertEquals(TaskOutcome.SUCCESS, checked.task(":detektMain")?.outcome)
    }

    @JUnitTest
    fun `without the library's own configuration, detekt fails on the violation the framework's refuses`() {
        assertEquals(TaskOutcome.FAILED, withoutOwnDetektConfig.task(":detektMain")?.outcome)
        assertTrue("[SuspendFunSwallowedCancellation]" in withoutOwnDetektConfig.output, withoutOwnDetektConfig.output)
    }

    @JUnitTest
    fun `the gating set runs the library's class in its package and not the class in another package`() {
        assertEquals(TaskOutcome.SUCCESS, checked.task(":gatingTest")?.outcome)
        assertEquals(setOf(LibrarySample.GATING_CLASS), TestReports.resultClasses(workspace, "gatingTest").getOrThrow())
    }
    //endregion

    //region the POM and the API reference
    @JUnitTest
    fun `the POM carries the library's own coordinates and values`() {
        val pom = pom()

        assertEquals(LibrarySample.GROUP, pom.text("groupId"))
        assertEquals(LibrarySample.NAME, pom.text("artifactId"))
        assertEquals(LibrarySample.VERSION, pom.text("version"))
        assertEquals(LibrarySample.POM_NAME, pom.text("name"))
        assertEquals(LibrarySample.DESCRIPTION, pom.text("description"))
        assertEquals(LibrarySample.INCEPTION_YEAR, pom.text("inceptionYear"))
        assertEquals(LibrarySample.DEVELOPER_ID, pom.text("developers/developer/id"))
        assertEquals(LibrarySample.DEVELOPER_NAME, pom.text("developers/developer/name"))
        assertEquals(LibrarySample.REPOSITORY_URL, pom.text("url"))
    }

    @JUnitTest
    fun `the POM's SCM is derived from the library's repository`() {
        val pom = pom()
        val path = LibrarySample.REPOSITORY_URL.removePrefix("https://github.com/")

        assertEquals(LibrarySample.REPOSITORY_URL, pom.text("scm/url"))
        assertTrue("$path.git" in pom.text("scm/connection").orEmpty(), pom.text("scm/connection"))
        assertTrue("$path.git" in pom.text("scm/developerConnection").orEmpty(), pom.text("scm/developerConnection"))
    }

    @JUnitTest
    fun `the API reference renders with the library's own footer and style sheet`() {
        val index = Files.readString(workspace.resolve("build/dokka/html/index.html"))
        val styleSheet = LibrarySample.STYLE_SHEET_FILE.substringAfterLast('/')

        assertEquals(TaskOutcome.SUCCESS, checked.task(":dokkaGeneratePublicationHtml")?.outcome)
        assertTrue(LibrarySample.FOOTER in index, index)
        assertTrue(Files.exists(workspace.resolve("build/dokka/html/styles/$styleSheet")))
        assertTrue("styles/$styleSheet" in index, index)
    }
    //endregion

    //region the published-output checks
    @JUnitTest
    fun `check runs the three checks of a library that folds in no module, and the two umbrella checks are skipped`() {
        listOf(":verifyJavaFloor", ":verifyNoLoggingBackend", ":verifyReleasableMetadata").forEach { task ->
            assertEquals(TaskOutcome.SUCCESS, checked.task(task)?.outcome, task)
        }
        listOf(":verifyUmbrellaSourcesJar", ":verifyUmbrellaJavadocJar").forEach { task ->
            assertEquals(TaskOutcome.SKIPPED, checked.task(task)?.outcome, task)
        }
    }

    @JUnitTest
    fun `without a Kotlin floor its check is skipped in check`() {
        assertEquals(TaskOutcome.SKIPPED, checked.task(":verifyKotlinFloor")?.outcome, checked.output)
    }

    @JUnitTest
    fun `with nothing said of test fixtures their check is skipped in check`() {
        assertEquals(TaskOutcome.SKIPPED, checked.task(":verifyTestFixturesPublication")?.outcome, checked.output)
    }

    @JUnitTest
    fun `with a folder named, both umbrella checks fail on the folder no project owns`() {
        assertEquals(TaskOutcome.FAILED, umbrella.task(":verifyUmbrellaSourcesJar")?.outcome)
        assertEquals(TaskOutcome.FAILED, umbrella.task(":verifyUmbrellaJavadocJar")?.outcome)
        assertTrue("core: sample/core/Core.kt is not in the sources jar" in umbrella.output, umbrella.output)
        assertTrue("core: core/index.html is not in the javadoc jar" in umbrella.output, umbrella.output)
    }

    @JUnitTest
    fun `the library's own barred module fails the logging-backend check, which passes without it`() {
        val module = "${LibrarySample.BARRED_MODULE}:${LibrarySample.BARRED_VERSION}"

        assertEquals(TaskOutcome.SUCCESS, checked.task(":verifyNoLoggingBackend")?.outcome)
        assertEquals(TaskOutcome.FAILED, umbrella.task(":verifyNoLoggingBackend")?.outcome)
        assertTrue("($module): is the barred module ${LibrarySample.BARRED_MODULE}" in umbrella.output, umbrella.output)
    }

    @JUnitTest
    fun `a pin at another version fails the release-metadata check, which passes at the library's own`() {
        val pinned = "asks for org.jetbrains.kotlin:kotlin-stdlib strictly ${catalogVersion("kotlin")}, not $OTHER_PIN"

        assertEquals(TaskOutcome.SUCCESS, checked.task(":verifyReleasableMetadata")?.outcome)
        assertEquals(TaskOutcome.FAILED, umbrella.task(":verifyReleasableMetadata")?.outcome)
        assertTrue(pinned in umbrella.output, umbrella.output)
    }
    //endregion

    private companion object {
        const val JAVA_17 = 17
        const val JAVA_17_MAJOR = 61
        const val DETEKT_CONFIG_FILE = "config/detekt/detekt.yml"
        const val PINNED_KOTLIN_PROPERTY = "pinnedKotlin"
        const val OTHER_PIN = "2.0.0"
    }
}
