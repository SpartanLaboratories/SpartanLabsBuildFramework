package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withPluginClass
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - two Gradle plugin modules checked and published to a directory by one build, `a` with the
 * publishing plugin last and `b` with it first, each with two declared plugins: the files of each module and of each
 * marker, what is in the jars, the markers' POMs, and the checks, of which those of the release metadata and of the
 * test fixtures run before the module's first publication.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class GradlePluginPublicationIntegrationTest {

    //region the build
    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun checkAndPublishTheModules() {
        val orders = mapOf(
            "a" to listOf(PluginIds.KOTLIN_JVM, "java-gradle-plugin", PluginIds.PUBLISHING),
            "b" to listOf(PluginIds.PUBLISHING, "java-gradle-plugin", PluginIds.KOTLIN_JVM),
        )
        // The version of the Kotlin plugin itself, which a module that applies it alone is compiled at.
        //language=kotlin
        val floor = """spartanBuild { kotlinFloor = "${catalogVersion("kotlin")}" }""" + "\n"
        val modules = orders.mapValues { (module, plugins) ->
            val declared = LibrarySamples.twoPlugins("com.example.$module")
            LibrarySamples.pluginScript(
                LibrarySamples.published("1.0-SNAPSHOT") + CheckSamples.TARGET_11 + floor +
                    LibrarySamples.FIXTURES_KEPT_OUT + declared,
                plugins,
            )
        }
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)

        workspace = ProjectWorkspace.create("gp").getOrThrow()
        workspace.write(sample.withPluginClass("a").withPluginClass("b")).getOrThrow()
        result = NestedBuild(workspace, PluginSource.Injected).build("check", "publishAllPublicationsToLocalRepository")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }
    //endregion

    //region reading what was published
    /**
     * The files an artifact was published with, its checksums and repository metadata aside, by what follows the
     * version: `.jar`, `-sources.jar`, `-javadoc.jar`, `.pom`, `.module`; a marker has `.pom` alone.
     */
    private fun published(group: String, artifact: String): Map<String, Path> {
        val directory = workspace.resolve("build/repository").moduleDirectory(group, artifact, "1.0-SNAPSHOT")
        // A snapshot's files carry the time and the number of the publication: a-1.0-20260101.120000-1-sources.jar.
        //language=RegExp
        val version = Regex("""^${Regex.escape(artifact)}-1\.0-\d{8}\.\d{6}-\d+""")
        return directory.fileNames().withoutChecksums().filter(version::containsMatchIn)
            .associate { it.replace(version, "") to directory.resolve(it) }
    }

    private fun module(name: String): Map<String, Path> = published("com.example", name)

    private fun marker(id: String): Map<String, Path> = published(id, "$id.gradle.plugin")

    private fun entries(module: String, suffix: String): List<String> =
        JarClasses.entries(module(module).getValue(suffix)).getOrThrow()
    //endregion

    //region tests
    @JUnitTest
    fun `each module is published with its jar, sources, API reference, POM and module metadata`() {
        MODULES.forEach {
            assertEquals(setOf(".jar", "-sources.jar", "-javadoc.jar", ".pom", ".module"), module(it).keys, it)
        }
    }

    @JUnitTest
    fun `the jars hold the plugin's class and descriptors, its Kotlin source and the pages of its reference`() {
        MODULES.forEach { module ->
            val jar = entries(module, ".jar")
            assertTrue("sample/SamplePlugin.class" in jar, "$jar")
            listOf("both", "described").forEach {
                assertTrue("META-INF/gradle-plugins/com.example.$module.$it.properties" in jar, "$jar")
            }
            val sources = entries(module, "-sources.jar")
            assertTrue(sources.any { it.endsWith("sample/SamplePlugin.kt") }, "$sources")
            // Dokka names a class's pages in lower case, with a hyphen before each word: SamplePlugin, -sample-plugin.
            val pages = entries(module, "-javadoc.jar")
            assertTrue("index.html" in pages && pages.any { "-sample-plugin" in it && it.endsWith(".html") }, "$pages")
        }
    }

    @JUnitTest
    fun `each marker is a POM alone, with its own texts or the module's, and depends on the module`() {
        MODULES.forEach { module ->
            mapOf(
                "both" to listOf("Both", "Has both."),
                "described" to listOf(module, "Has a description."),
            ).forEach { (declaration, texts) ->
                val id = "com.example.$module.$declaration"
                val files = marker(id)
                assertEquals(setOf(".pom"), files.keys, id)
                val pom = PomFile.parse(files.getValue(".pom")).getOrThrow()
                assertEquals(texts, listOf("name", "description").map(pom::text), id)
                assertEquals(
                    listOf("com.example:$module:1.0-SNAPSHOT"),
                    pom.dependencies().map { "${it.groupId}:${it.artifactId}:${it.version}" },
                    id,
                )
                assertEquals(
                    listOf(
                        "https://github.com/SpartanLaboratories/Sample",
                        "Apache-2.0",
                        "SpaSinghOut",
                        "scm:git:https://github.com/SpartanLaboratories/Sample.git",
                    ),
                    listOf("url", "licenses/license/name", "developers/developer/id", "scm/connection").map(pom::text),
                    id,
                )
            }
        }
    }

    @JUnitTest
    fun `the checks run, and those of the metadata and the test fixtures before the module's first publication`() {
        val paths = result.tasks.map { it.path }
        MODULES.forEach { module ->
            val first = listOf("verifyReleasableMetadata", "verifyTestFixturesPublication")
            (first + listOf("verifyJavaFloor", "verifyKotlinFloor", "verifyNoLoggingBackend")).forEach {
                assertEquals(TaskOutcome.SUCCESS, result.task(":$module:$it")?.outcome, result.output)
            }
            val publications = paths.filter { it.startsWith(":$module:publish") && it.endsWith("ToLocalRepository") }
            assertTrue(":$module:publishPluginMavenPublicationToLocalRepository" in publications, "$paths")
            val publication = publications.minOf(paths::indexOf)
            first.forEach { assertTrue(paths.indexOf(":$module:$it") < publication, "$it: $paths") }
        }
    }
    //endregion

    private companion object {
        val MODULES = listOf("a", "b")
    }
}
