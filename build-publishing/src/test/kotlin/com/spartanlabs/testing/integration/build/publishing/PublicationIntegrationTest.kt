package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.listDirectoryEntries
import kotlin.io.path.name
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
 * Integration tests - two libraries published to a directory by one build, `a` with the JVM library plugin before the
 * publishing plugin and `b` after it: the files of each, what is in them, and that the two differ in their name alone.
 * Each library's release-metadata check runs before its publication.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PublicationIntegrationTest {

    //region the build
    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun publishTheLibraries() {
        val body = LibrarySamples.published("1.0-SNAPSHOT")
        val modules = mapOf(
            "a" to LibrarySamples.script(body, listOf(PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING)),
            "b" to LibrarySamples.script(body, listOf(PluginIds.PUBLISHING, PluginIds.JVM_LIBRARY)),
        )
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)

        workspace = ProjectWorkspace.create("pu").getOrThrow()
        workspace.write(sample.withGreeter("a").withGreeter("b")).getOrThrow()
        result = NestedBuild(workspace, PluginSource.Injected).build("publishAllPublicationsToLocalRepository")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }
    //endregion

    //region reading what was published
    /**
     * The files a library was published with, its checksums and repository metadata aside, by what follows the version:
     * `.jar`, `-sources.jar`.
     */
    private fun published(library: String): Map<String, Path> {
        val directory = workspace.resolve("build/repository/com/example/$library/1.0-SNAPSHOT")
        // A snapshot's files carry the time and the number of the publication: a-1.0-20260101.120000-1-sources.jar.
        //language=RegExp
        val version = Regex("""^$library-1\.0-\d{8}\.\d{6}-\d+""")
        return directory.listDirectoryEntries()
            .filter { file -> version.containsMatchIn(file.name) && CHECKSUMS.none { file.name.endsWith(it) } }
            .associateBy { file -> file.name.replace(version, "") }
    }

    private fun entries(library: String, suffix: String): List<String> =
        JarClasses.entries(published(library).getValue(suffix)).getOrThrow()

    private fun pom(library: String): PomFile = PomFile.parse(published(library).getValue(".pom")).getOrThrow()
    //endregion

    //region tests
    @JUnitTest
    fun `a library is published with its jar, sources, API reference, POM and module metadata`() {
        assertEquals(setOf(".jar", "-sources.jar", "-javadoc.jar", ".pom", ".module"), published("a").keys)
        assertTrue("sample/Greeter.class" in entries("a", ".jar"))
        assertTrue(entries("a", "-sources.jar").any { it.endsWith("sample/Greeter.kt") })
        assertTrue("index.html" in entries("a", "-javadoc.jar"))
    }

    @JUnitTest
    fun `each library's release-metadata check runs before its publication`() {
        val paths = result.tasks.map { it.path }
        listOf("a", "b").forEach {
            val check = paths.indexOf(":$it:verifyReleasableMetadata")
            assertEquals(TaskOutcome.SUCCESS, result.task(":$it:verifyReleasableMetadata")?.outcome, result.output)
            assertTrue(check < paths.indexOf(":$it:publishMavenPublicationToLocalRepository"), "$paths")
        }
    }

    @JUnitTest
    fun `the published POM has the settings' entries and the library's dependencies`() {
        val pom = pom("a")

        assertEquals(
            listOf(
                "com.example",
                "a",
                "A sample.",
                "https://github.com/SpartanLaboratories/Sample",
                "Apache-2.0",
                "SpaSinghOut",
                "scm:git:https://github.com/SpartanLaboratories/Sample.git",
            ),
            listOf(
                "groupId", "artifactId", "description", "url", "licenses/license/name", "developers/developer/id",
                "scm/connection",
            ).map(pom::text),
        )
        assertEquals(listOf("kotlin-stdlib"), pom.dependencies().map { it.artifactId })
    }

    @JUnitTest
    fun `whichever plugin comes first, the published files are the same`() {
        assertEquals(published("a").keys, published("b").keys)
        // Each library's own name in its POM, in its .kotlin_module file and in the folder of its API reference is all
        // that may differ.
        val poms = listOf("a", "b").map { library ->
            Files.readString(published(library).getValue(".pom"))
                .replace("<artifactId>$library</artifactId>", "").replace("<name>$library</name>", "")
        }
        assertEquals(poms[0], poms[1])
        listOf(".jar", "-sources.jar").forEach { suffix ->
            val names = listOf("a", "b").map { library ->
                entries(library, suffix).map { it.replace("com.example_$library.", "") }.sorted()
            }
            assertEquals(names[0], names[1], suffix)
        }
        val references = listOf("a", "b").map { library ->
            entries(library, "-javadoc.jar").map {
                //language=RegExp
                it.replace(Regex("^$library/"), "<library>/")
            }.sorted()
        }
        assertEquals(references[0], references[1])
        val variants = listOf("a", "b").map { library ->
            ModuleMetadata.parse(published(library).getValue(".module")).getOrThrow().variantAttributes
        }
        assertEquals(variants[0], variants[1])
    }
    //endregion

    private companion object {
        val CHECKSUMS = listOf(".md5", ".sha1", ".sha256", ".sha512")
    }
}
