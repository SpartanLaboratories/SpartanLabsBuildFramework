package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
import com.spartanlabs.testing.support.harness.fileNames
import com.spartanlabs.testing.support.harness.moduleDirectory
import com.spartanlabs.testing.support.harness.withoutChecksums
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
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
 * Integration tests - the signing rule of `buildframework.publication` in a nested build of two publishing modules,
 * `:a` and `:b`, that holds a signing key: each module decides from its own publish tasks alone. A build that
 * publishes `:a` to its `test` repository alone signs nothing of `:a`; one build that publishes `:a` to its `test`
 * repository and `:b` to Maven local signs nothing of `:a` and every file of `:b`.
 *
 * Both builds publish the release version `2.0.0`, at which the publishing plugin requires a signature, so only the
 * rule leaves one out. The sample reaches the conventions through an included copy of `build-logic`. Both builds run
 * before the methods; the files of `:a`'s first publication are read before the second replaces them.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class MultiModulePublicationSigningIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var aAlone: BuildResult
    private lateinit var aAloneFiles: Map<Path, List<String>>
    private lateinit var aAndB: BuildResult

    @BeforeAll
    fun publishTheModules() {
        // A short label: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
        workspace = ProjectWorkspace.create("mm").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        // A key the publishing plugin would sign with, as a developer's machine may hold one.
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        workspace.write(
            ConventionSamples.publishingModules()
                .withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
                .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE),
        ).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        aAlone = build.build(":a:publishAllPublicationsToTestRepository", "-Pversion=$RELEASE")
        aAloneFiles = aDirectories().associateWith { it.fileNames() }
        // maven.repo.local makes publishToMavenLocal write to a directory of the workspace, never to the user's own
        // ~/.m2/repository.
        aAndB = build.build(
            ":a:publishAllPublicationsToTestRepository", ":b:publishToMavenLocal", "-Pversion=$RELEASE",
            "-Dmaven.repo.local=${mavenLocal()}",
        )
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun mavenLocal(): Path = workspace.resolve("m2")

    // A module's implementation and plugin-marker directories at the release, in the repository given.
    private fun Path.publicationDirectories(module: String): List<Path> = listOf(
        moduleDirectory("sample.conventions", module, RELEASE),
        moduleDirectory("sample.conventions.$module", "sample.conventions.$module.gradle.plugin", RELEASE),
    )

    private fun aDirectories(): List<Path> = workspace.resolve("a/build/test-repo").publicationDirectories("a")

    // One signing task for each of the module's publications, the implementation and the plugin marker, each with the
    // outcome given.
    private fun assertSigningOutcomes(expected: TaskOutcome, result: BuildResult, module: String) {
        assertEquals(
            mapOf(
                ":$module:signPluginMavenPublication" to expected,
                ":$module:sign${module.uppercase()}PluginMarkerMavenPublication" to expected,
            ),
            result.tasks.filter { it.path.startsWith(":$module:sign") }.associate { it.path to it.outcome },
        )
    }

    private fun assertPublishedUnsigned(directory: Path, names: List<String>) {
        assertTrue(names.any { it.endsWith(".pom") }, "$directory: $names")
        assertFalse(names.any { it.endsWith(".asc") }, "$directory: $names")
    }

    @JUnitTest
    fun `publishing a to its test repository alone signs nothing of a`() {
        assertSigningOutcomes(TaskOutcome.SKIPPED, aAlone, "a")
        aAloneFiles.forEach { (directory, names) -> assertPublishedUnsigned(directory, names) }
    }

    @JUnitTest
    fun `publishing a to its test repository and b to Maven local in one build signs nothing of a`() {
        assertSigningOutcomes(TaskOutcome.SKIPPED, aAndB, "a")
        aDirectories().forEach { directory -> assertPublishedUnsigned(directory, directory.fileNames()) }
    }

    @JUnitTest
    fun `publishing a to its test repository and b to Maven local in one build signs every file of b`() {
        assertSigningOutcomes(TaskOutcome.SUCCESS, aAndB, "b")
        mavenLocal().publicationDirectories("b").forEach { directory ->
            val names = directory.fileNames()
            // maven-metadata is the index of the repository, not an artifact of the publication, so it is never signed.
            val published = names.withoutChecksums().filterNot { it.endsWith(".asc") || it.startsWith("maven-metadata") }
            assertTrue(published.any { it.endsWith(".pom") }, "$directory: $names")
            published.forEach { assertTrue("$it.asc" in names, "$directory: $names") }
        }
    }

    private companion object {
        const val PASSPHRASE = "throwaway"

        // A release version: the publishing plugin requires a signature here, so only the signing rule leaves one out.
        const val RELEASE = "2.0.0"
    }
}
