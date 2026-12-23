package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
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
 * End-to-end tests - a library's own convention plugin: a precompiled script plugin in the library's included build
 * logic, whose one dependency is the publishing plugin's marker from the framework's test publication, names the
 * publishing plugin and sets the repository, POM and API reference blocks; a module that applies the JVM library
 * plugin by alias and the convention generates a POM and an API reference with the convention's values.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LibraryConventionEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun buildTheModuleWithTheConvention() {
        workspace = ProjectWorkspace.create("cv").getOrThrow()
        val source = AcceptanceRepositories.source()
        val marker = "$PUBLISHING_ID:$PUBLISHING_ID.gradle.plugin:${source.version}"
        val buildLogicRepositories = source.repositoryStatements().joinToString("\n") { "        $it" }
        //language=kotlin
        val buildLogicSettings = """
            |pluginManagement {
            |    repositories { gradlePluginPortal() }
            |}
            |
            |dependencyResolutionManagement {
            |    repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
            |    repositories {
            |$buildLogicRepositories
            |    }
            |}
            |
            |rootProject.name = "build-logic"
            |""".trimMargin()
        //language=kotlin
        val buildLogicScript = """
            |plugins { `kotlin-dsl` }
            |
            |dependencies { implementation("$marker") }
            |""".trimMargin()
        //language=kotlin
        val convention = """
            |plugins { id("$PUBLISHING_ID") }
            |
            |spartanBuild {
            |    repository { url = "${LibrarySample.REPOSITORY_URL}" }
            |    pom { description = "$DESCRIPTION" }
            |    apiDocs { footer = "${LibrarySample.FOOTER}" }
            |}
            |""".trimMargin()
        //language=kotlin
        val script = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    id("library-convention")
            |}
            |""".trimMargin()
        val settings = SampleProject.settings(
            source,
            "convention",
            pluginManagementStatements = listOf("includeBuild(\"build-logic\")"),
            dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
        )
        workspace.write(
            SampleProject.EMPTY
                .withFile(SampleProject.SETTINGS_FILE, settings)
                .withFile(SampleProject.BUILD_SCRIPT_FILE, script)
                .withFile(SampleProject.GRADLE_PROPERTIES_FILE, SampleProject.GRADLE_PROPERTIES)
                .withFile("build-logic/settings.gradle.kts", buildLogicSettings)
                .withFile("build-logic/build.gradle.kts", buildLogicScript)
                .withFile("build-logic/src/main/kotlin/library-convention.gradle.kts", convention)
                .withFile("src/main/kotlin/sample/convention/Named.kt", DECLARATION),
        ).getOrThrow()

        result = NestedBuild(workspace, injectPluginClasspath = false).build("generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the module's POM carries the values its convention sets`() {
        val pom = PomFile.parse(workspace.resolve("build/publications/maven/pom-default.xml")).getOrThrow()

        assertEquals(TaskOutcome.SUCCESS, result.task(":generatePomFileForMavenPublication")?.outcome)
        assertEquals(DESCRIPTION, pom.text("description"))
        assertEquals(LibrarySample.REPOSITORY_URL, pom.text("url"))
        assertEquals(LibrarySample.REPOSITORY_URL, pom.text("scm/url"))
    }

    @JUnitTest
    fun `the module's API reference carries the footer its convention sets`() {
        val index = Files.readString(workspace.resolve("build/dokka/html/index.html"))

        assertEquals(TaskOutcome.SUCCESS, result.task(":dokkaGeneratePublicationHtml")?.outcome)
        assertTrue(LibrarySample.FOOTER in index, index)
    }

    private companion object {
        const val PUBLISHING_ID = "io.github.spartanlaboratories.build.publishing"
        const val DESCRIPTION = "A library whose own convention sets what its modules share."

        //language=kotlin
        val DECLARATION: String = """
            |package sample.convention
            |
            |/** Names the module. */
            |public fun name(): String = "convention" + "!"
            |""".trimMargin()
    }
}
