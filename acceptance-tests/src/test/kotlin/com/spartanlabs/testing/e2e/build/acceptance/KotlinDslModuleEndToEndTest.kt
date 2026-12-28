package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.FrameworkFilesFixture
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.acceptance.PublishedModuleSample
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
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
 * End-to-end tests - modules with `kotlin-dsl` and the publishing plugin, without the JVM library plugin, with the
 * framework taken from its test publication and `kotlin-dsl` from the Gradle Plugin Portal: a module whose plugin is a
 * class passes `check`, with a Kotlin floor though it publishes no Kotlin standard library, and is published with its
 * marker; and one with a precompiled script fails once its script has
 * run, with the message that names the script.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class KotlinDslModuleEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var scriptWorkspace: ProjectWorkspace
    private lateinit var published: BuildResult
    private lateinit var refused: BuildResult

    @BeforeAll
    fun publishAClassAndRefuseAScript() {
        workspace = ProjectWorkspace.create("kd").getOrThrow()
        workspace.write(
            sample(PublishedModuleSample.PLUGIN_MODULE)
                .withFile(PublishedModuleSample.PLUGIN_FILE, PublishedModuleSample.PLUGIN_SOURCE),
        ).getOrThrow()
        published = NestedBuild(workspace, injectPluginClasspath = false)
            .build("check", "publishAllPublicationsToOwnRepository")

        scriptWorkspace = ProjectWorkspace.create("ks").getOrThrow()
        scriptWorkspace.write(
            sample(SCRIPT_RAN_RECORD).withFile(
                PRECOMPILED_SCRIPT,
                //language=kotlin
                "plugins { java }\n",
            ),
        ).getOrThrow()
        refused = NestedBuild(scriptWorkspace, injectPluginClasspath = false).buildAndFail("help")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::scriptWorkspace.isInitialized) scriptWorkspace.close()
        if (::workspace.isInitialized) workspace.close()
    }

    private fun files(group: String, artifact: String): FrameworkFilesFixture =
        FrameworkFilesFixture(workspace.resolve(LibrarySample.OWN_REPOSITORY), group, artifact, LibrarySample.VERSION)

    @JUnitTest
    fun `a module whose plugin is a class passes check and is published with every file`() {
        val module = files(LibrarySample.GROUP, NAME)

        listOf("check", "verifyJavaFloor", "verifyReleasableMetadata", "dokkaGeneratePublicationHtml").forEach {
            assertEquals(TaskOutcome.SUCCESS, published.task(":$it")?.outcome, "$it\n${published.output}")
        }
        assertEquals(
            listOf(".jar", "-javadoc.jar", "-sources.jar", ".module", ".pom")
                .map { "$NAME-${LibrarySample.VERSION}$it" }.sorted(),
            // Beside a snapshot's files stands the repository's own metadata.
            module.namesWithoutChecksums() - "maven-metadata.xml",
        )
        // Dokka names a class's pages in lower case, with a hyphen before each word: GreetingPlugin, -greeting-plugin.
        val pages = JarClasses.entries(module.file("jar", "javadoc")).getOrThrow()
        assertTrue("index.html" in pages && pages.any { "-greeting-plugin/" in it }, "$pages")
    }

    @JUnitTest
    fun `the Kotlin-floor check passes in a module that publishes no standard library`() {
        val metadata = ModuleMetadata.parse(files(LibrarySample.GROUP, NAME).file("module")).getOrThrow()

        assertEquals(TaskOutcome.SUCCESS, published.task(":verifyKotlinFloor")?.outcome, published.output)
        assertEquals(
            emptyList(),
            metadata.variants.flatMap { it.dependencies }.filter { it.module.startsWith("kotlin-stdlib") },
        )
    }

    @JUnitTest
    fun `the plugin's marker is published, with its own name and the module's description`() {
        val id = PublishedModuleSample.PLUGIN_ID
        val marker = files(id, "$id.gradle.plugin")

        assertEquals(
            listOf("$id.gradle.plugin-${LibrarySample.VERSION}.pom"),
            marker.namesWithoutChecksums() - "maven-metadata.xml",
        )
        val pom = PomFile.parse(marker.file("pom")).getOrThrow()
        assertEquals(
            listOf(PublishedModuleSample.PLUGIN_NAME, LibrarySample.DESCRIPTION),
            listOf("name", "description").map(pom::text),
        )
        assertEquals(listOf(NAME), pom.dependencies().map { it.artifactId })
    }

    @JUnitTest
    fun `a module with a precompiled script fails once its script has run, and the message names the script`() {
        assertTrue(Files.exists(scriptWorkspace.resolve(SCRIPT_RAN_FILE)), refused.output)
        assertTrue(SCRIPT_REFUSAL in refused.output, refused.output)
    }

    private companion object {
        const val NAME = "dsl-plugin"
        const val PRECOMPILED_SCRIPT = "src/main/kotlin/conventions.gradle.kts"

        // Written by the refused module's build script when it runs.
        const val SCRIPT_RAN_FILE = "build/script-ran"

        //language=kotlin
        val SCRIPT_RAN_RECORD = """
            |layout.projectDirectory.file("$SCRIPT_RAN_FILE").asFile.apply { parentFile.mkdirs(); writeText("ran") }
            |""".trimMargin()

        const val SCRIPT_REFUSAL =
            "io.github.spartanlaboratories.build.publishing publishes a Gradle plugin that is a class, and this " +
                "module has a precompiled script plugin: $PRECOMPILED_SCRIPT. The API reference, which is published " +
                "as the javadoc jar, fails on the class Gradle generates for such a script. Write the plugin as a " +
                "class that implements Gradle's Plugin and declare it in gradlePlugin { plugins { } }."

        /** A module with `kotlin-dsl` at Java 17, whose script ends with [body]. */
        fun sample(body: String): SampleProject {
            //language=kotlin
            val script = """
                |plugins {
                |    `kotlin-dsl`
                |    alias(spartan.plugins.build.publishing)
                |}
                |
                |${PublishedModuleSample.PUBLISHING}
                |spartanBuild {
                |    javaFloor = 17
                |    kotlinFloor = "2.4.0"
                |}
                |kotlin { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17 } }
                |tasks.withType<JavaCompile>().configureEach { options.release = 17 }
                |
                |$body
                |""".trimMargin()
            // kotlin-dsl is on the Gradle Plugin Portal alone.
            val settings = SampleProject.settings(
                AcceptanceRepositories.source(),
                NAME,
                pluginManagementStatements = listOf("repositories { gradlePluginPortal() }"),
                dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
            )
            return PublishedModuleSample.sample(NAME, script).withFile(SampleProject.SETTINGS_FILE, settings)
        }
    }
}
