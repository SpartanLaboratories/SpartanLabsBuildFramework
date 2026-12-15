package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.listDirectoryEntries
import kotlin.io.path.name
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a library at a release version: with a signing key every published file has its signature, and
 * without one nothing is published. The key is made for the test. A signing key of the machine would let the build
 * without one pass, so its failure also shows that none reaches a nested build.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class SigningIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var library: SampleProject

    @BeforeAll
    fun createTheLibrary() {
        val script = LibrarySamples.script(LibrarySamples.published("1.0"))
        library = SampleProject.singleProject(PluginSource.Injected, "sample", script).withGreeter()
        workspace = ProjectWorkspace.create("si").getOrThrow()
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `with a key every file of a release has its signature`() {
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        val signed = library.withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
            .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE)
        workspace.write(signed).getOrThrow()

        NestedBuild(workspace, PluginSource.Injected).build("publishAllPublicationsToLocalRepository")

        val published = workspace.resolve("build/repository/com/example/sample/1.0").listDirectoryEntries()
        val signatures = published.filter { it.name.endsWith(".asc") }
        val files = listOf(".jar", "-javadoc.jar", "-sources.jar", ".module", ".pom").map { "sample-1.0$it" }
        assertEquals(files.map { "$it.asc" }.toSet(), signatures.map { it.name }.toSet())
        assertTrue(published.map { it.name }.containsAll(files))
        signatures.forEach { assertTrue(Files.readString(it).startsWith("-----BEGIN PGP SIGNATURE-----"), it.name) }
    }

    @JUnitTest
    fun `without a key a release is not published`() {
        workspace.write(library).getOrThrow()

        val result = NestedBuild(workspace, PluginSource.Injected)
            .buildAndFail("publishAllPublicationsToLocalRepository")

        assertEquals(TaskOutcome.FAILED, result.task(":signMavenPublication")?.outcome)
        assertNull(result.task(":publishMavenPublicationToLocalRepository"))
        assertTrue("because it has no configured signatory" in result.output, result.output)
    }

    private companion object {
        const val PASSPHRASE = "sample"
    }
}
