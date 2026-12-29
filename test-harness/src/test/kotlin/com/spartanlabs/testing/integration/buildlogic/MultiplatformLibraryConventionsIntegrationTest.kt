package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
import com.spartanlabs.testing.support.buildlogic.ConventionSamples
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
 * Integration tests - `buildframework.markers-line`, `buildframework.multiplatform-library`,
 * `buildframework.test-sets`, `buildframework.publication` and `buildframework.test-repository` in a nested build of a
 * Kotlin Multiplatform library that holds a signing key, published twice to its `test` repository: the root module and
 * the JVM module at the markers line's version with their files, Dokka's pages in both javadoc jars and the shared
 * sources in the JVM module's sources jar; the root POM's one dependency, on the JVM artifact, and the JVM POM's on the
 * standard library 2.3.0; Java 11 on the JVM module's variants and its classes; and no signature, although the key is
 * there. Then `test` and `componentTest` of the same library: each runs the class of the component set, which the
 * library declares, and not the class of the gating set, which it does not. Then the library with no signing key,
 * published at the release version `2.0.0` to its `test` repository: the build succeeds and signs nothing, where the
 * publishing plugin alone requires a signature.
 *
 * The sample reaches the conventions through an included copy of `build-logic`. All four builds run before the methods,
 * the release in a workspace of its own, so every method that reads the snapshot reads the files of the second
 * publication.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class MultiplatformLibraryConventionsIntegrationTest {

    //region the workspaces and their builds
    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult
    private lateinit var tests: BuildResult
    private lateinit var keylessWorkspace: ProjectWorkspace
    private lateinit var keylessRelease: BuildResult

    @BeforeAll
    fun publishTheSamples() {
        // A short label: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
        workspace = ProjectWorkspace.create("mp").getOrThrow()
        BuildLogicSource.copyInto(workspace).getOrThrow()
        // A key the publishing plugin would sign with, as a developer's machine may hold one.
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        workspace.write(
            ConventionSamples.multiplatformLibrary()
                .withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
                .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE),
        ).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        first = build.build("publishAllPublicationsToTestRepository")
        second = build.build("publishAllPublicationsToTestRepository")
        tests = build.build("test", "componentTest")

        keylessWorkspace = ProjectWorkspace.create("mr").getOrThrow()
        BuildLogicSource.copyInto(keylessWorkspace).getOrThrow()
        keylessWorkspace.write(ConventionSamples.multiplatformLibrary()).getOrThrow()
        keylessRelease = NestedBuild(keylessWorkspace, injectPluginClasspath = false)
            .build("publishAllPublicationsToTestRepository", "-PmarkersVersion=$RELEASE")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::workspace.isInitialized) workspace.close()
        if (::keylessWorkspace.isInitialized) keylessWorkspace.close()
    }
    //endregion

    //region reading what was published
    // The markers line's version, which the sample sets apart from the framework line's 1.0.0-SNAPSHOT.
    private fun directory(module: String): Path =
        workspace.resolve("build/test-repo").moduleDirectory("sample.conventions", module, "2.0.0-SNAPSHOT")

    // The one published file of the directory whose name ends with the suffix, checksum files apart.
    private fun Path.published(suffix: String): Path = resolve(fileNames().withoutChecksums().single { it.endsWith(suffix) })

    // The published files' suffixes after Maven's name for a file of a timestamped snapshot,
    // <module>-2.0.0-<yyyyMMdd>.<HHmmss>-<build number>, the build number here 1; maven-metadata.xml left out.
    private fun suffixes(module: String): List<String> {
        //language=RegExp
        val timestamped = Regex("""${Regex.escape(module)}-2\.0\.0-\d{8}\.\d{6}-1(.+)""")
        return (directory(module).fileNames().withoutChecksums() - "maven-metadata.xml")
            .map { name -> timestamped.matchEntire(name)?.groupValues?.get(1) ?: name }
            .sorted()
    }
    //endregion

    //region what was published
    @JUnitTest
    fun `the root module is published at the markers version with its jars, metadata and tooling metadata`() {
        assertEquals(
            listOf("-javadoc.jar", "-kotlin-tooling-metadata.json", "-sources.jar", ".jar", ".module", ".pom"),
            suffixes("sample-library"),
        )
    }

    @JUnitTest
    fun `the JVM module is published at the markers version with its jars and metadata`() {
        assertEquals(listOf("-javadoc.jar", "-sources.jar", ".jar", ".module", ".pom"), suffixes("sample-library-jvm"))
    }

    @JUnitTest
    fun `both published javadoc jars hold Dokka's pages`() {
        listOf("sample-library", "sample-library-jvm").forEach { module ->
            val entries = JarClasses.entries(directory(module).published("-javadoc.jar")).getOrThrow()

            // The first page of Dokka's HTML output; an empty placeholder jar has none.
            assertTrue("index.html" in entries, "$module: $entries")
        }
    }

    @JUnitTest
    fun `the JVM module's sources jar holds the shared sources`() {
        val entries = JarClasses.entries(directory("sample-library-jvm").published("-sources.jar")).getOrThrow()

        // Kotlin puts each source set in a folder of its own.
        assertEquals(listOf("commonMain/sample/conventions/Greeter.kt"), entries.filter { it.endsWith(".kt") }, entries.toString())
    }

    @JUnitTest
    fun `the root POM depends on the JVM artifact alone, at compile`() {
        val dependencies = PomFile.parse(directory("sample-library").published(".pom")).getOrThrow().dependencies()

        assertEquals(
            listOf(listOf("sample.conventions", "sample-library-jvm", "2.0.0-SNAPSHOT", "compile")),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) },
        )
    }

    @JUnitTest
    fun `the JVM POM depends on the standard library 2_3_0 alone, at compile`() {
        val dependencies = PomFile.parse(directory("sample-library-jvm").published(".pom")).getOrThrow().dependencies()

        assertEquals(
            listOf(listOf("org.jetbrains.kotlin", "kotlin-stdlib", "2.3.0", "compile")),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) },
        )
    }

    @JUnitTest
    fun `the JVM module's variants declare Java 11 and its classes are Java 11`() {
        val metadata = ModuleMetadata.parse(directory("sample-library-jvm").published(".module")).getOrThrow()
        // The main jar has no classifier, so its name ends at the build number of the snapshot, 1.
        val jar = directory("sample-library-jvm").published("-1.jar")
        val majors = JarClasses.majors(jar).getOrThrow()

        // The published copies of the variants, which Kotlin names with the suffix -published.
        listOf("jvmApiElements-published", "jvmRuntimeElements-published", "jvmSourcesElements-published").forEach { variant ->
            assertEquals(11, metadata.jvmVersion(variant).getOrThrow(), variant)
        }
        assertTrue(majors.isNotEmpty(), jar.toString())
        // 55 is the class-file major version of Java 11.
        majors.forEach { (entry, major) -> assertEquals(55, major, entry) }
    }
    //endregion

    //region the test sets
    @JUnitTest
    fun `test runs the declared component set alone, through jvmTest`() {
        assertEquals(TaskOutcome.SUCCESS, tests.task(":jvmTest")?.outcome)
        assertEquals(setOf(COMPONENT_TEST), TestReports.resultClasses(workspace, "jvmTest").getOrThrow())
    }

    @JUnitTest
    fun `componentTest runs its own package alone`() {
        assertEquals(TaskOutcome.SUCCESS, tests.task(":componentTest")?.outcome)
        assertEquals(setOf(COMPONENT_TEST), TestReports.resultClasses(workspace, "componentTest").getOrThrow())
    }
    //endregion

    //region signing
    // One signing task for each publication, kotlinMultiplatform and jvm, both skipped.
    private fun assertNothingSigned(result: BuildResult) {
        assertEquals(
            mapOf(
                ":signKotlinMultiplatformPublication" to TaskOutcome.SKIPPED,
                ":signJvmPublication" to TaskOutcome.SKIPPED,
            ),
            result.tasks.filter { it.path.startsWith(":sign") }.associate { it.path to it.outcome },
        )
    }

    private fun assertPublishedUnsigned(directory: Path) {
        val names = directory.fileNames()

        assertTrue(names.any { it.endsWith(".pom") }, "$directory: $names")
        assertFalse(names.any { it.endsWith(".asc") }, "$directory: $names")
    }

    @JUnitTest
    fun `with a key, no publication is signed and no file has a signature`() {
        listOf(first, second).forEach { assertNothingSigned(it) }
        listOf("sample-library", "sample-library-jvm").forEach { module -> assertPublishedUnsigned(directory(module)) }
    }

    @JUnitTest
    fun `with no key, a release publication to the test repository succeeds and signs nothing`() {
        val repository = keylessWorkspace.resolve("build/test-repo")

        assertEquals(TaskOutcome.SUCCESS, keylessRelease.task(":publishAllPublicationsToTestRepository")?.outcome)
        assertNothingSigned(keylessRelease)
        listOf("sample-library", "sample-library-jvm").forEach { module ->
            assertPublishedUnsigned(repository.moduleDirectory("sample.conventions", module, RELEASE))
        }
    }
    //endregion

    private companion object {
        const val PASSPHRASE = "throwaway"

        // The test class of the one set the sample declares; its class of the gating set must not run.
        const val COMPONENT_TEST = "com.spartanlabs.testing.component.sample.GreeterComponentTest"

        // A release version: the publishing plugin requires a signature here, so only the signing rule leaves one out.
        const val RELEASE = "2.0.0"
    }
}
