package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.FrameworkFilesFixture
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.moduleDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.util.zip.ZipEntry
import java.util.zip.ZipFile
import java.util.zip.ZipOutputStream
import javax.tools.ToolProvider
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
 * End-to-end tests - two framework versions in one build, from repositories: a `build-base` newer than the build's,
 * made in the test from the published files and served beside the four test repositories, is requested with the JVM
 * library plugin at the build's version. Gradle gives both plugins the newer `build-base`, and the JVM library plugin
 * fails when it is applied, with a message that names both versions.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class FrameworkVersionsEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    private val version = AcceptanceRepositories.version

    // The build's version with its last number raised by one, without a letter or a -SNAPSHOT after it, so it is newer at
    // any version.
    private val madeVersion: String = version.split('.').let { (major, minor, patch) ->
        "$major.$minor.${patch.takeWhile(Char::isDigit).toInt() + 1}"
    }

    @BeforeAll
    fun buildWithTwoFrameworkVersions() {
        workspace = ProjectWorkspace.create("fv").getOrThrow()
        val made = workspace.resolve(MADE_REPOSITORY)
        makeBuildBase(made)
        val source = AcceptanceRepositories.source(extra = listOf(FileRepository("made", made, setOf(AcceptanceRepositories.GROUP))))
        //language=kotlin
        val script = """
            |plugins {
            |    id("io.github.spartanlaboratories.build.base") version "$madeVersion"
            |    id("io.github.spartanlaboratories.build.jvm-library") version "$version"
            |}
            |""".trimMargin()
        workspace.write(SampleProject.singleProject(source, "versions", script)).getOrThrow()

        result = NestedBuild(workspace, injectPluginClasspath = false).buildAndFail("help")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the JVM library plugin fails on the newer build-base, naming both versions`() {
        val message = "build-jvm-library $version cannot run with build-base $madeVersion: the plugins of the build " +
            "framework work together at one version only. Apply every one of them at the same version."

        assertTrue(message in result.output, result.output)
    }

    //region the made build-base
    // The made version's jar, POM and plugin marker, in a repository folder of its own.
    private fun makeBuildBase(repository: Path) {
        val published = FrameworkFilesFixture(AcceptanceRepositories.testRepository("build-base"), GROUP, "build-base")
        val implementation = Files.createDirectories(repository.moduleDirectory(GROUP, "build-base", madeVersion))
        replaceVersionClass(published.file("jar"), implementation.resolve("build-base-$madeVersion.jar"))
        Files.writeString(implementation.resolve("build-base-$madeVersion.pom"), madePom(Files.readString(published.file("pom"))))

        val markerId = "$GROUP.build.base"
        val marker = FrameworkFilesFixture(AcceptanceRepositories.testRepository("build-base"), markerId, "$markerId.gradle.plugin")
        val markerDirectory = Files.createDirectories(repository.moduleDirectory(markerId, "$markerId.gradle.plugin", madeVersion))
        Files.writeString(
            markerDirectory.resolve("$markerId.gradle.plugin-$madeVersion.pom"),
            Files.readString(marker.file("pom")).replace("<version>$version</version>", "<version>$madeVersion</version>"),
        )
    }

    // The published POM at the made version, its dependencies kept, without the comment that sends Gradle to module
    // metadata, so the POM alone describes the module.
    private fun madePom(pom: String): String =
        pom.lines().filterNot { it.trimStart().startsWith("<!--") }.joinToString("\n")
            .replaceFirst("<version>$version</version>", "<version>$madeVersion</version>")

    // The published jar with the class that reports the framework's version replaced by one that reports the made one.
    private fun replaceVersionClass(jar: Path, target: Path) {
        val versionClass = compileVersionClass()
        ZipFile(jar.toFile()).use { input ->
            ZipOutputStream(Files.newOutputStream(target)).use { output ->
                input.entries().asSequence().forEach { entry ->
                    output.putNextEntry(ZipEntry(entry.name))
                    if (entry.name == VERSION_CLASS) {
                        output.write(versionClass)
                    } else {
                        input.getInputStream(entry).use { it.copyTo(output) }
                    }
                    output.closeEntry()
                }
            }
        }
    }

    private fun compileVersionClass(): ByteArray {
        val sources = Files.createDirectories(workspace.resolve("made-sources"))
        val classes = Files.createDirectories(workspace.resolve("made-classes"))
        val source = sources.resolve("SpartanBuildFramework.java")
        Files.writeString(
            source,
            //language=JAVA
            """
            |package com.spartanlabs.build;
            |
            |public final class SpartanBuildFramework {
            |    public static final SpartanBuildFramework INSTANCE = new SpartanBuildFramework();
            |
            |    public String getVersion() {
            |        return "$madeVersion";
            |    }
            |}
            |""".trimMargin(),
        )
        // Java 17, the level of the framework's own classes.
        val compiled = ToolProvider.getSystemJavaCompiler()
            .run(null, null, null, "--release", "17", "-d", classes.toString(), source.toString())
        assertEquals(0, compiled)
        return Files.readAllBytes(classes.resolve(VERSION_CLASS))
    }
    //endregion

    private companion object {
        const val GROUP = AcceptanceRepositories.GROUP
        const val MADE_REPOSITORY = "made-repo"
        const val VERSION_CLASS = "com/spartanlabs/build/SpartanBuildFramework.class"
    }
}
