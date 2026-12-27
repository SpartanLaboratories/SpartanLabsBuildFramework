package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.FrameworkFilesFixture
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.acceptance.PublishedModuleSample
import com.spartanlabs.testing.support.acceptance.PublishedModuleSample.withSigningKey
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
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
 * End-to-end tests - a Gradle plugin module published, signed and applied, with the framework taken from its test
 * publication: its snapshot is published unsigned; its release, with a key made for the test, is signed in every file
 * of the module and of each of its two markers, whose POMs have the entries Maven Central asks for; and a consumer's
 * build applies a plugin by its id from those files and runs its task.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class GradlePluginReleaseEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var consumerWorkspace: ProjectWorkspace
    private lateinit var release: BuildResult
    private lateinit var consumer: BuildResult

    @BeforeAll
    fun publishThePluginsAndApplyOne() {
        workspace = ProjectWorkspace.create("pr").getOrThrow()
        val module = PublishedModuleSample.sample(NAME, SCRIPT)
            .withFile(PublishedModuleSample.PLUGIN_FILE, PublishedModuleSample.PLUGIN_SOURCE)
        workspace.write(module).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)
        build.build("publishAllPublicationsToOwnRepository")

        workspace.write(module.withSigningKey()).getOrThrow()
        release = build.build("publishAllPublicationsToOwnRepository", "-Pversion=$RELEASE_VERSION")

        consumerWorkspace = ProjectWorkspace.create("pc").getOrThrow()
        val own = FileRepository("own", workspace.resolve(LibrarySample.OWN_REPOSITORY), setOf(LibrarySample.GROUP))
        val source = PluginSource.Published(listOf(own), RELEASE_VERSION)
        val script = "plugins { ${source.pluginRequest(PublishedModuleSample.PLUGIN_ID)} }\n"
        consumerWorkspace.write(SampleProject.singleProject(source, "consumer", script)).getOrThrow()
        consumer = NestedBuild(consumerWorkspace, injectPluginClasspath = false).build("greet")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::consumerWorkspace.isInitialized) consumerWorkspace.close()
        if (::workspace.isInitialized) workspace.close()
    }

    //region reading what was published
    private fun files(group: String, artifact: String, version: String): FrameworkFilesFixture =
        FrameworkFilesFixture(workspace.resolve(LibrarySample.OWN_REPOSITORY), group, artifact, version)

    /** The files of the module, then those of each marker, at [version]. */
    private fun publications(version: String): List<FrameworkFilesFixture> =
        listOf(files(LibrarySample.GROUP, NAME, version)) + MARKERS.map { files(it, "$it.gradle.plugin", version) }

    private fun expected(files: FrameworkFilesFixture): List<String> {
        val suffixes =
            if (files.artifact == NAME) listOf(".jar", "-javadoc.jar", "-sources.jar", ".module", ".pom") else listOf(".pom")
        return suffixes.map { "${files.artifact}-${files.version}$it" }.sorted()
    }
    //endregion

    //region the snapshot and the release
    @JUnitTest
    fun `the snapshot of the module and of each marker is published unsigned`() {
        publications(LibrarySample.VERSION).forEach { files ->
            // Beside a snapshot's files stands the repository's own metadata.
            assertEquals(expected(files), files.namesWithoutChecksums() - "maven-metadata.xml")
        }
    }

    @JUnitTest
    fun `every file of the release is signed, the module's and each marker's`() {
        assertEquals(TaskOutcome.SUCCESS, release.task(":verifyReleasableMetadata")?.outcome, release.output)
        publications(RELEASE_VERSION).forEach { files ->
            val (signatures, published) = files.namesWithoutChecksums().partition { it.endsWith(".asc") }

            assertEquals(expected(files), published)
            assertEquals(published.map { "$it.asc" }, signatures)
        }
    }

    @JUnitTest
    fun `each POM of the release has the entries Maven Central asks for`() {
        publications(RELEASE_VERSION).forEach { files ->
            val pom = PomFile.parse(files.file("pom")).getOrThrow()

            FrameworkFilesFixture.POM_ENTRIES.forEach {
                assertFalse(pom.text(it).isNullOrBlank(), "${files.artifact}: $it")
            }
        }
    }
    //endregion

    //region the consumer
    @JUnitTest
    fun `a consumer applies the plugin by its id and runs its task`() {
        assertEquals(TaskOutcome.SUCCESS, consumer.task(":greet")?.outcome, consumer.output)
        assertTrue(PublishedModuleSample.GREETING in consumer.output, consumer.output)
    }
    //endregion

    private companion object {
        const val NAME = "greeting-plugin"
        const val RELEASE_VERSION = "1.0.0"
        const val PLAIN_ID = "${LibrarySample.GROUP}.plain"

        // Each plugin's id, which is its marker's group.
        val MARKERS = listOf(PublishedModuleSample.PLUGIN_ID, PLAIN_ID)

        //language=kotlin
        val SCRIPT = """
            |plugins {
            |    `java-gradle-plugin`
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |${PublishedModuleSample.PUBLISHING}
            |${PublishedModuleSample.PLUGIN_MODULE}
            |// Neither a name nor a description of its own.
            |gradlePlugin.plugins.create("plain") {
            |    id = "$PLAIN_ID"
            |    implementationClass = "${PublishedModuleSample.PLUGIN_CLASS}"
            |}
            |""".trimMargin()
    }
}
