package com.spartanlabs.testing.nonfunctional.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.configurationCacheProblems
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Nonfunctional tests - the configuration cache and isolated projects over a library of two modules, `a` and `b`, that
 * applies the framework's plugins by alias from its test publication, with both plugins named at the root beside Dokka
 * for one API reference: a build of the POMs and the API reference stores a configuration cache entry with no problem,
 * the same build reuses it, and a publication of both modules to their own repositories succeeds under isolated
 * projects, with no problem.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConfigurationCacheAndIsolatedProjectsNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var stored: BuildResult
    private lateinit var reused: BuildResult
    private lateinit var isolated: BuildResult

    @BeforeAll
    fun buildThreeTimes() {
        workspace = ProjectWorkspace.create("ci").getOrThrow()
        workspace.write(
            SampleProject.multiProject(
                AcceptanceRepositories.source(),
                "cache",
                ROOT_SCRIPT,
                mapOf("a" to MODULE_SCRIPT, "b" to MODULE_SCRIPT),
                gradleProperties = SampleProject.GRADLE_PROPERTIES + "group=${LibrarySample.GROUP}\nversion=$VERSION\n",
                dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
            )
                .withFile("a/src/main/kotlin/sample/a/A.kt", declaration("a"))
                .withFile("b/src/main/kotlin/sample/b/B.kt", declaration("b")),
        ).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        stored = build.build(*TASKS)
        reused = build.build(*TASKS)
        isolated = build.build("publishAllPublicationsToOwnRepository", "-Dorg.gradle.unsafe.isolated-projects=true")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the first build stores a configuration cache entry with no problem`() {
        assertTrue("Configuration cache entry stored." in stored.output, stored.output)
        assertEquals(emptyList(), stored.output.configurationCacheProblems())
    }

    @JUnitTest
    fun `the same build reuses the entry with no problem`() {
        assertTrue("Configuration cache entry reused." in reused.output, reused.output)
        assertEquals(emptyList(), reused.output.configurationCacheProblems())
    }

    @JUnitTest
    fun `both modules publish under isolated projects with no problem`() {
        assertTrue("Isolated Projects is an incubating feature." in isolated.output, isolated.output)
        assertEquals(emptyList(), isolated.output.configurationCacheProblems())
        listOf("a", "b").forEach { module ->
            val files = workspace.resolve("$module/build/own-repo").moduleDirectory(LibrarySample.GROUP, module, VERSION).fileNames()
            assertTrue(files.any { it.endsWith(".jar") } && files.any { it.endsWith(".pom") }, "$module: $files")
        }
    }

    private companion object {
        const val VERSION = "1.0.0-SNAPSHOT"
        val TASKS = arrayOf("generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml")

        //language=kotlin
        val ROOT_SCRIPT: String = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library) apply false
            |    alias(spartan.plugins.build.publishing) apply false
            |    alias(spartan.plugins.dokka)
            |}
            |
            |dependencies {
            |    dokka(project(":a"))
            |    dokka(project(":b"))
            |}
            |""".trimMargin()

        //language=kotlin
        val MODULE_SCRIPT: String = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |spartanBuild {
            |    repository { url = "${LibrarySample.REPOSITORY_URL}" }
            |    pom { description = "${LibrarySample.DESCRIPTION}" }
            |    apiDocs { footer = "${LibrarySample.FOOTER}" }
            |}
            |
            |publishing {
            |    repositories { maven { name = "own"; url = uri(layout.projectDirectory.dir("build/own-repo")) } }
            |}
            |""".trimMargin()

        //language=kotlin
        fun declaration(module: String): String = """
            |package sample.$module
            |
            |/** Names the module. */
            |public fun name$module(): String = "$module" + "!"
            |""".trimMargin()
    }
}
