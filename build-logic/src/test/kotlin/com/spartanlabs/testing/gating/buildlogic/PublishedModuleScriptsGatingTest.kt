package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.testing.support.buildlogic.pluginLines
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the scripts of the four modules that the framework's latest release builds and publishes, read as
 * text: the `plugins` block of each, line by line; the values each gives `spartanBuild`; the standard library that the
 * catalog module declares; logback left out of each one's test class path; and what the constants those values name
 * stand for. A script can lose several of these lines and still build and pass every other test on `check`.
 */
class PublishedModuleScriptsGatingTest {

    private val pluginModules = listOf("build-base", "build-jvm-library", "build-publishing").map { "$it/build.gradle.kts" }

    private val catalogModule = "build-catalog/build.gradle.kts"

    // The lines of a script's spartanBuild block, up to the brace that closes it at the start of a line, trimmed.
    private fun settingLines(path: String): List<String> = readRepositoryFile(path).lines()
        .dropWhile { it != "spartanBuild {" }.drop(1).takeWhile { it != "}" }.map(String::trim)

    private fun assertSettings(path: String, expected: List<String>) {
        val lines = settingLines(path)

        expected.forEach { assertTrue(it in lines, "$path has no line \"$it\" in its spartanBuild block: $lines") }
    }

    //region the plugins blocks
    @JUnitTest
    fun `each plugin module applies the release's two plugins, then what build-logic adds`() {
        pluginModules.forEach { path ->
            assertEquals(
                listOf(
                    "`java-gradle-plugin`",
                    "alias(spartan.plugins.build.jvm.library)",
                    "alias(spartan.plugins.build.publishing)",
                    """id("buildframework.plugin-module")""",
                    """id("buildframework.nested-build-tests")""",
                    """id("buildframework.test-repository")""",
                ),
                pluginLines(path),
                path,
            )
        }
    }

    @JUnitTest
    fun `the catalog module applies the release's two plugins and the test repository`() {
        assertEquals(
            listOf(
                "`version-catalog`",
                "alias(spartan.plugins.build.jvm.library)",
                "alias(spartan.plugins.build.publishing)",
                """id("buildframework.test-repository")""",
            ),
            pluginLines(catalogModule),
        )
    }
    //endregion

    //region the settings of the release's plugins
    @JUnitTest
    fun `each plugin module gives spartanBuild the floors, the marker, the repository, the year and the footer`() {
        pluginModules.forEach { path ->
            assertSettings(
                path,
                listOf(
                    "javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR",
                    "kotlinFloor = RepositoryBuild.PLUGIN_MODULE_KOTLIN_FLOOR",
                    "experimentalMarker = RepositoryBuild.EXPERIMENTAL_MARKER",
                    "url = RepositoryBuild.REPOSITORY_URL",
                    "sourceRef = RepositoryBuild.SOURCE_BRANCH",
                    "inceptionYear = RepositoryBuild.INCEPTION_YEAR",
                    "apiDocs { footer = RepositoryBuild.DOKKA_FOOTER }",
                ),
            )
        }
    }

    @JUnitTest
    fun `the catalog module gives spartanBuild the Java floor, the tests' API version, the repository and the year`() {
        assertSettings(
            catalogModule,
            listOf(
                "javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR",
                """kotlinApiVersion = "2.4"""",
                "repository { url = RepositoryBuild.REPOSITORY_URL }",
                "inceptionYear = RepositoryBuild.INCEPTION_YEAR",
            ),
        )
    }

    @JUnitTest
    fun `the constants the scripts name have the values the modules publish`() {
        assertEquals(17, RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR)
        assertEquals("2.4.0", RepositoryBuild.PLUGIN_MODULE_KOTLIN_FLOOR)
        assertEquals("com.spartanlabs.build.ExperimentalSpartanBuildApi", RepositoryBuild.EXPERIMENTAL_MARKER)
        assertEquals("https://github.com/SpartanLaboratories/SpartanLabsBuildFramework", RepositoryBuild.REPOSITORY_URL)
        assertEquals("main", RepositoryBuild.SOURCE_BRANCH)
        assertEquals("2026", RepositoryBuild.INCEPTION_YEAR)
        assertEquals("&copy; 2026 Spartan Laboratories", RepositoryBuild.DOKKA_FOOTER)
    }
    //endregion

    @JUnitTest
    fun `the catalog module declares the standard library`() {
        // A whole line, so a statement that is commented out is no match. The library also reaches the class path
        // through the module's other libraries, so its loss does not show in what is built.
        val lines = readRepositoryFile(catalogModule).lines().map(String::trim)

        assertTrue("""implementation(kotlin("stdlib"))""" in lines, catalogModule)
    }

    @JUnitTest
    fun `each script leaves logback off the test class path`() {
        (pluginModules + catalogModule).forEach { path ->
            assertTrue(
                """configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }""" in readRepositoryFile(path).lines(),
                path,
            )
        }
    }
}
