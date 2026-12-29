package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.build.configurationCacheProblems
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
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
 * Integration tests - `buildframework.plugin-module`, `buildframework.publication` and `buildframework.test-repository`
 * in a nested build of a Gradle plugin module that holds a signing key, published twice to its `test` repository: the
 * implementation with its jars, POM and module metadata, the plugin marker with its dependency on the implementation,
 * Java 17 classes and variants, the POM's name and description and the variants' usage and files as the sample declares
 * them, the repository emptied before the second publication, detekt configured with a baseline file that the sample
 * does not have, and no configuration-cache problem. Then the signing rule: a publication to the `test` repository
 * alone is not signed, at a snapshot version or at the release version `2.0.0`, although the key is there; a
 * publication of `2.0.0` to Maven local signs every file of both publications; and one build that publishes `3.0.0` to
 * the `test` repository and to Maven local signs every file in both.
 *
 * The sample reaches the conventions through an included copy of `build-logic`. All five builds run before the methods,
 * with a stray file planted in the repository between the first two. The third publishes `2.0.0` beside the snapshot
 * without emptying the repository first, the fourth publishes to a Maven local directory in the workspace, and the fifth
 * publishes `3.0.0` beside them without emptying the repository, to a Maven local directory of its own, so every method
 * that reads the snapshot reads the files of the second publication.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PluginModuleConventionsIntegrationTest {

    //region the workspace and its builds
    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult
    private lateinit var releaseToTest: BuildResult
    private lateinit var releaseToMavenLocal: BuildResult
    private lateinit var releaseToBoth: BuildResult

    @BeforeAll
    fun publishTheSample() {
        // A short label: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
        workspace = ProjectWorkspace.create("pm").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        // A key the publishing plugin would sign with, as a developer's machine may hold one.
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        workspace.write(
            ConventionSamples.pluginModule()
                .withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
                .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE),
        ).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        first = build.build("publishAllPublicationsToTestRepository")
        Files.createDirectories(strayFile().parent)
        Files.writeString(strayFile(), "left by an earlier publication")
        second = build.build("publishAllPublicationsToTestRepository")
        // Without the deletion, so the snapshot files of the second publication stay beside the release's.
        releaseToTest = build.build("publishAllPublicationsToTestRepository", "-Pversion=$RELEASE", "-x", "deleteTestRepository")
        // maven.repo.local makes publishToMavenLocal write to a directory of the workspace, never to the user's own
        // ~/.m2/repository.
        releaseToMavenLocal = build.build("publishToMavenLocal", "-Pversion=$RELEASE", "-Dmaven.repo.local=${mavenLocal()}")
        releaseToBoth = build.build(
            "publishAllPublicationsToTestRepository", "publishToMavenLocal", "-Pversion=$BOTH_RELEASE",
            "-Dmaven.repo.local=${bothMavenLocal()}", "-x", "deleteTestRepository",
        )
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }
    //endregion

    //region reading what was published
    private fun repository(): Path = workspace.resolve("build/test-repo")

    private fun strayFile(): Path = repository().resolve("stray/stale.txt")

    private fun implementationDirectory(): Path = repository().moduleDirectory("sample.conventions", "sample-plugin", "1.0.0-SNAPSHOT")

    private fun markerDirectory(): Path =
        repository().moduleDirectory("sample.conventions.greeter", "sample.conventions.greeter.gradle.plugin", "1.0.0-SNAPSHOT")

    private fun mavenLocal(): Path = workspace.resolve("m2")

    private fun bothMavenLocal(): Path = workspace.resolve("m2-both")

    // The implementation's and the marker's directories at the version given, in the repository given.
    private fun Path.publicationDirectories(version: String): List<Path> = listOf(
        moduleDirectory("sample.conventions", "sample-plugin", version),
        moduleDirectory("sample.conventions.greeter", "sample.conventions.greeter.gradle.plugin", version),
    )

    // One signing task for each publication, the implementation and the plugin marker, each with the outcome given.
    private fun assertSigningOutcomes(expected: TaskOutcome, result: BuildResult) {
        assertEquals(
            mapOf(":signPluginMavenPublication" to expected, ":signGreeterPluginMarkerMavenPublication" to expected),
            result.tasks.filter { it.path.startsWith(":sign") }.associate { it.path to it.outcome },
        )
    }

    // The one published file of the directory whose name ends with the suffix, checksum files apart.
    private fun Path.published(suffix: String): Path = resolve(fileNames().withoutChecksums().single { it.endsWith(suffix) })
    //endregion

    //region what was published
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
        // The main jar has no classifier, so its name ends at the build number of the snapshot, 1.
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
    //endregion

    //region the emptied repository, detekt and the configuration cache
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
    fun `no build reported a configuration-cache problem`() {
        listOf(first, second, releaseToTest, releaseToMavenLocal, releaseToBoth).forEach { result ->
            assertEquals(emptyList(), result.output.configurationCacheProblems(), result.output)
        }
    }
    //endregion

    //region signing
    @JUnitTest
    fun `with a key, neither snapshot publication to the test repository is signed`() {
        listOf(first, second).forEach { assertSigningOutcomes(TaskOutcome.SKIPPED, it) }
        listOf(implementationDirectory(), markerDirectory()).forEach { directory ->
            val names = directory.fileNames()
            assertTrue(names.any { it.endsWith(".pom") }, "$directory: $names")
            assertFalse(names.any { it.endsWith(".asc") }, "$directory: $names")
        }
    }

    @JUnitTest
    fun `with a key, a release publication to the test repository is not signed and leaves the snapshot`() {
        assertSigningOutcomes(TaskOutcome.SKIPPED, releaseToTest)
        repository().publicationDirectories(RELEASE).forEach { directory ->
            val names = directory.fileNames()
            assertTrue(names.any { it.endsWith(".pom") }, "$directory: $names")
            assertFalse(names.any { it.endsWith(".asc") }, "$directory: $names")
        }
        listOf(implementationDirectory(), markerDirectory()).forEach { directory ->
            assertTrue(directory.fileNames().any { it.endsWith(".pom") }, directory.toString())
        }
    }

    @JUnitTest
    fun `with a key, a release publication to Maven local signs every file of both publications`() {
        assertSigningOutcomes(TaskOutcome.SUCCESS, releaseToMavenLocal)
        mavenLocal().publicationDirectories(RELEASE).forEach { directory ->
            val names = directory.fileNames()
            // maven-metadata is the index of the repository, not an artifact of the publication, so it is never signed.
            val published = names.filterNot { it.endsWith(".asc") || it.startsWith("maven-metadata") }
            assertTrue(published.any { it.endsWith(".pom") }, "$directory: $names")
            published.forEach { assertTrue("$it.asc" in names, "$directory: $names") }
        }
    }

    @JUnitTest
    fun `with a key, a build that publishes to the test repository and Maven local signs every file in both`() {
        assertSigningOutcomes(TaskOutcome.SUCCESS, releaseToBoth)
        (repository().publicationDirectories(BOTH_RELEASE) + bothMavenLocal().publicationDirectories(BOTH_RELEASE)).forEach {
                directory ->
            val names = directory.fileNames()
            // maven-metadata is the index of the repository, not an artifact of the publication, so it is never signed.
            val published = names.withoutChecksums().filterNot { it.endsWith(".asc") || it.startsWith("maven-metadata") }
            assertTrue(published.any { it.endsWith(".pom") }, "$directory: $names")
            published.forEach { assertTrue("$it.asc" in names, "$directory: $names") }
        }
    }
    //endregion

    private companion object {
        const val PASSPHRASE = "throwaway"

        // A release version: the publishing plugin requires a signature here, so only the signing rule leaves one out.
        const val RELEASE = "2.0.0"

        // The release the fifth build publishes to both repositories, apart from RELEASE, whose files the other methods read.
        const val BOTH_RELEASE = "3.0.0"
    }
}
