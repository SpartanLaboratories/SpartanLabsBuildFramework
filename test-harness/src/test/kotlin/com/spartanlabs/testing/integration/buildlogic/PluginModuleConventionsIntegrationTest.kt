package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
import com.spartanlabs.testing.support.harness.fileNames
import com.spartanlabs.testing.support.harness.moduleDirectory
import com.spartanlabs.testing.support.harness.withoutChecksums
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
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
 * Integration tests - `buildframework.plugin-module` and `buildframework.publication` in a nested build of a Gradle
 * plugin module, published twice to its `test` repository: the implementation with its jars, POM and module metadata
 * and no signature at a snapshot version, the plugin marker with its dependency on the implementation, Java 17 classes
 * and variants, the POM's name and description and the variants' usage and files as the sample declares them, the
 * repository emptied before the second publication, detekt configured with a baseline file that the sample does not
 * have, and no configuration-cache problem.
 *
 * The sample reaches the conventions through an included copy of `build-logic`. Both publications run before the
 * methods, with a stray file planted in the repository between them, so every method reads the files of the second
 * publication.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PluginModuleConventionsIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult

    @BeforeAll
    fun publishTheSampleTwice() {
        // A short label: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
        workspace = ProjectWorkspace.create("pm").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        workspace.write(ConventionSamples.pluginModule()).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        first = build.build("publishAllPublicationsToTestRepository")
        Files.createDirectories(strayFile().parent)
        Files.writeString(strayFile(), "left by an earlier publication")
        second = build.build("publishAllPublicationsToTestRepository")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun repository(): Path = workspace.resolve("build/test-repo")

    private fun strayFile(): Path = repository().resolve("stray/stale.txt")

    private fun implementationDirectory(): Path = repository().moduleDirectory("sample.conventions", "sample-plugin", "1.0.0-SNAPSHOT")

    private fun markerDirectory(): Path =
        repository().moduleDirectory("sample.conventions.greeter", "sample.conventions.greeter.gradle.plugin", "1.0.0-SNAPSHOT")

    // The one published file of the directory whose name ends with the suffix, checksum files apart.
    private fun Path.published(suffix: String): Path = resolve(fileNames().withoutChecksums().single { it.endsWith(suffix) })

    @JUnitTest
    fun `the implementation is published with its jars, POM and module metadata and no signature`() {
        val names = implementationDirectory().fileNames().withoutChecksums()
        // Maven's name for a file of a timestamped snapshot: sample-plugin-1.0.0-<yyyyMMdd>.<HHmmss>-<build number>,
        // the build number here 1. Group 1 is what follows it: the classifier, if any, and the extension.
        //language=RegExp
        val timestamped = Regex("""sample-plugin-1\.0\.0-\d{8}\.\d{6}-1(.+)""")

        assertEquals(
            listOf("-javadoc.jar", "-sources.jar", ".jar", ".module", ".pom"),
            (names - "maven-metadata.xml").map { name -> timestamped.matchEntire(name)?.groupValues?.get(1) ?: name }.sorted(),
            names.toString(),
        )
        assertTrue("maven-metadata.xml" in names, names.toString())
        assertFalse(implementationDirectory().fileNames().any { it.endsWith(".asc") }, names.toString())
    }

    @JUnitTest
    fun `the plugin marker is published with the plugin id as its group and a dependency on the implementation`() {
        val dependencies = PomFile.parse(markerDirectory().published(".pom")).getOrThrow().dependencies()

        assertEquals(
            listOf(listOf("sample.conventions", "sample-plugin", "1.0.0-SNAPSHOT")),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version) },
        )
    }

    @JUnitTest
    fun `the implementation's classes are Java 17 and its published variants declare 17`() {
        val jar = implementationDirectory().published("-1.jar")
        val majors = JarClasses.majors(jar).getOrThrow()
        val metadata = ModuleMetadata.parse(implementationDirectory().published(".module")).getOrThrow()

        assertTrue(majors.isNotEmpty(), jar.toString())
        // 61 is the class-file major version of Java 17.
        majors.forEach { (entry, major) -> assertEquals(61, major, entry) }
        assertEquals(17, metadata.jvmVersion("apiElements").getOrThrow())
        assertEquals(17, metadata.jvmVersion("runtimeElements").getOrThrow())
    }

    @JUnitTest
    fun `the published POM, metadata and module metadata read back as the sample declares them`() {
        val pom = PomFile.parse(implementationDirectory().published(".pom")).getOrThrow()
        val metadata = ModuleMetadata.parse(implementationDirectory().published(".module")).getOrThrow()
        val files = metadata.variant("apiElements").getOrThrow().files

        assertEquals("Sample plugin", pom.text("name"))
        assertEquals("The Gradle plugin module of the conventions' integration test.", pom.text("description"))
        listOf(implementationDirectory(), markerDirectory()).forEach { directory ->
            val versionMetadata = PomFile.parse(directory.resolve("maven-metadata.xml")).getOrThrow()
            assertEquals("1", versionMetadata.text("versioning/snapshot/buildNumber"), directory.toString())
        }
        assertEquals("java-api", metadata.variantAttributes.getValue("apiElements")["org.gradle.usage"])
        assertEquals("java-runtime", metadata.variantAttributes.getValue("runtimeElements")["org.gradle.usage"])
        assertTrue(files.any { it.endsWith(".jar") }, files.toString())
    }

    @JUnitTest
    fun `the second publication emptied the repository first`() {
        assertEquals(TaskOutcome.SUCCESS, second.task(":deleteTestRepository")?.outcome)
        assertFalse(Files.exists(strayFile()), strayFile().toString())
        listOf(implementationDirectory(), markerDirectory()).forEach { directory ->
            val metadata = Files.readString(directory.resolve("maven-metadata.xml"))
            assertTrue("<buildNumber>1</buildNumber>" in metadata, metadata)
        }
    }

    @JUnitTest
    fun `configuring detekt with a missing baseline does not fail a build that never runs check`() {
        assertFalse(Files.exists(workspace.resolve("build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml")))
        listOf(first, second).forEach { result ->
            assertEquals(TaskOutcome.SUCCESS, result.task(":publishAllPublicationsToTestRepository")?.outcome)
            assertTrue(result.tasks.none { "detekt" in it.path }, result.tasks.map { it.path }.toString())
        }
    }

    @JUnitTest
    fun `neither publication reported a configuration-cache problem`() {
        listOf(first, second).forEach { result -> assertFalse("problems were found" in result.output, result.output) }
    }
}
