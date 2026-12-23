package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.CatalogToml
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.configurationCacheProblems
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.kotlinString
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.ByteArrayOutputStream
import java.io.DataOutputStream
import java.net.URI
import java.nio.file.Files
import java.nio.file.Path
import java.security.SecureRandom
import java.time.Instant
import java.time.LocalDateTime
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.random.Random
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - one check of each part of the harness, over a temporary directory, starting no build and with every
 * input from outside the test given by the test: the Kotlin quoting, a file repository's statement, the plugin requests
 * of both plugin sources, a single-project sample's files, the statements a sample's settings take in their
 * dependency resolution, a workspace that writes a sample and closes, a nested build's runner, a throwaway key and its
 * property form, the six readers, each on the smallest file it parses, the Kotlin metadata version of a class built byte
 * by byte, a module's directory and files in a Maven repository, the catalog reader on a two-line catalog and the
 * reader of configuration-cache problems on a line of build output. The
 * in-memory project's check is in `build-base`: an in-memory project cannot run in this module's test JVMs, which bind
 * slf4j to logback.
 */
class BuildSupportGatingTest {

    @TempDir lateinit var projects: Path

    private val random = Random(0)

    private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("gate", projects.toString(), random).getOrThrow()

    //region samples and nested builds
    @JUnitTest
    fun `kotlinString quotes and escapes a text`() {
        assertEquals("\"a\\\"b\\\$c\"", kotlinString("a\"b\$c"))
    }

    @JUnitTest
    fun `a file repository renders its maven statement`() {
        assertEquals(
            "maven { name = \"local\"; url = uri(\"file:///gate/repository/\") }",
            FileRepository("local", URI("file:///gate/repository/"), setOf("g")).mavenStatement(),
        )
    }

    @JUnitTest
    fun `the injected source requests a plugin by its id and the published one at its version`() {
        val published = PluginSource.Published(listOf(FileRepository("local", URI("file:///gate/repository/"), setOf("g"))), "1.0")

        assertEquals("id(\"a.b\")", PluginSource.Injected.pluginRequest("a.b"))
        assertEquals("id(\"a.b\") version \"1.0\"", published.pluginRequest("a.b"))
    }

    @JUnitTest
    fun `a single-project sample holds its settings, build script and Gradle properties`() {
        assertEquals(
            setOf("settings.gradle.kts", "build.gradle.kts", "gradle.properties"),
            SampleProject.singleProject(PluginSource.Injected, "sample", "").files.keys,
        )
    }

    @JUnitTest
    fun `a sample's settings take statements in their dependency resolution`() {
        val settings = SampleProject.settings(PluginSource.Injected, "sample", dependencyResolutionStatements = listOf("statement()"))

        assertTrue("    statement()\n}" in settings.substringAfter("dependencyResolutionManagement {"), settings)
    }

    @JUnitTest
    fun `a workspace writes a sample and closes`() {
        val workspace = workspace()

        workspace.write(SampleProject.EMPTY.withFile("a.txt", "text")).getOrThrow()
        assertEquals("text", Files.readString(workspace.resolve("a.txt")))

        workspace.close()
        assertFalse(Files.exists(workspace.dir))
    }

    @JUnitTest
    fun `a nested build's runner has the workspace directory and the arguments`() {
        workspace().use { workspace ->
            val runner = NestedBuild(
                workspace,
                injectPluginClasspath = false,
                testKitDirectory = null,
                environment = mapOf("PATH" to "path"),
            ).runner("help")

            assertEquals(workspace.dir.toFile(), runner.projectDir)
            assertEquals(listOf("help"), runner.arguments)
        }
    }
    //endregion

    //region the throwaway key
    @JUnitTest
    fun `a throwaway key is an armoured block that becomes a one-line property value`() {
        // A SHA1PRNG seeded before its first use gives the same bytes on every run: the key's random input is fixed.
        val key = ThrowawayPgpKey.generate("gate", CREATED, SecureRandom.getInstance("SHA1PRNG").apply { setSeed(byteArrayOf(1)) })
            .getOrThrow()

        assertTrue(key.startsWith("-----BEGIN PGP PRIVATE KEY BLOCK-----"), key.lineSequence().first())
        assertFalse('\n' in ThrowawayPgpKey.asPropertyValue(key))
    }
    //endregion

    //region what a build writes
    @JUnitTest
    fun `module metadata parses a variant's JVM version`() {
        val file = Files.writeString(
            projects.resolve("sample.module"),
            //language=JSON
            """{ "variants": [{ "name": "apiElements", "attributes": { "org.gradle.jvm.version": 17 } }] }""",
        )

        assertEquals(17, ModuleMetadata.parse(file).getOrThrow().jvmVersion("apiElements").getOrThrow())
    }

    @JUnitTest
    fun `a POM's text and dependencies are read`() {
        val file = Files.writeString(
            projects.resolve("sample.pom"),
            //language=XML
            "<project><name>sample</name><dependencies><dependency><groupId>g</groupId><artifactId>a</artifactId>" +
                "<version>1.0</version></dependency></dependencies></project>",
        )
        val pom = PomFile.parse(file).getOrThrow()

        assertEquals("sample", pom.text("name"))
        assertEquals(listOf("g:a:1.0"), pom.dependencies().map { "${it.groupId}:${it.artifactId}:${it.version}" })
    }

    @JUnitTest
    fun `test reports give their class names`() {
        Files.writeString(
            projects.resolve("TEST-x.xml"),
            //language=XML
            """<testsuite><testcase classname="a.B" name="t"/></testsuite>""",
        )

        assertEquals(setOf("a.B"), TestReports.resultClasses(projects).getOrThrow())
    }

    @JUnitTest
    fun `a jar's class entry gives its major version`() {
        val jar = projects.resolve("sample.jar")
        ZipOutputStream(Files.newOutputStream(jar)).use { zip ->
            zip.putNextEntry(ZipEntry("a/B.class").apply { timeLocal = LocalDateTime.of(2000, 1, 1, 0, 0) })
            // The header of a class file: the magic number 0xCAFEBABE, minor version 0 and major version 65.
            zip.write(byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, 0, 65))
            zip.closeEntry()
        }

        assertEquals(mapOf("a/B.class" to 65), JarClasses.majors(jar).getOrThrow())
    }

    @JUnitTest
    fun `a class's Kotlin metadata version is read`() {
        // A class file with a constant pool of three UTF-8 constants and the integer 2, no field or method, and one
        // RuntimeVisibleAnnotations attribute: @kotlin.Metadata(mv = {2}).
        val bytes = ByteArrayOutputStream().also { buffer ->
            DataOutputStream(buffer).use { out ->
                out.writeInt(0xCAFEBABE.toInt())
                out.writeInt(61)
                out.writeShort(5)
                listOf("RuntimeVisibleAnnotations", "Lkotlin/Metadata;", "mv").forEach { out.writeByte(1); out.writeUTF(it) }
                out.writeByte(3)
                out.writeInt(2)
                repeat(6) { out.writeShort(0) }
                // One attribute, named by the constant at index 1, RuntimeVisibleAnnotations, and its length: 14 bytes.
                listOf(1, 1).forEach(out::writeShort)
                out.writeInt(14)
                listOf(1, 2, 1, 3).forEach(out::writeShort)
                out.write(byteArrayOf('['.code.toByte(), 0, 1, 'I'.code.toByte(), 0, 4))
            }
        }.toByteArray()
        val jar = projects.resolve("metadata.jar")
        ZipOutputStream(Files.newOutputStream(jar)).use { zip ->
            zip.putNextEntry(ZipEntry("a/B.class").apply { timeLocal = LocalDateTime.of(2000, 1, 1, 0, 0) })
            zip.write(bytes)
            zip.closeEntry()
        }

        assertEquals(mapOf("a/B.class" to listOf(2)), JarClasses.kotlinMetadataVersions(jar).getOrThrow())
    }

    @JUnitTest
    fun `a module's version directory and its files are read`() {
        val directory = projects.moduleDirectory("a.b", "c", "1.0")
        Files.createDirectories(directory)
        listOf("c-1.0.pom", "c-1.0.pom.md5", "c-1.0.jar").forEach { Files.writeString(directory.resolve(it), "") }

        assertEquals(projects.resolve("a/b/c/1.0"), directory)
        assertEquals(listOf("c-1.0.jar", "c-1.0.pom", "c-1.0.pom.md5"), directory.fileNames())
        assertEquals(listOf("c-1.0.jar", "c-1.0.pom"), directory.fileNames().withoutChecksums())
    }

    @JUnitTest
    fun `a resolution report is read from the workspace`() {
        workspace().use { workspace ->
            workspace.write(
                SampleProject.EMPTY.withFile(
                    "build/reports/resolution/compileClasspath.tsv",
                    "variant\tmodule\tg:m:1.0\tapiElements\t\tk=v\nfile\tm-1.0.jar\n",
                ),
            ).getOrThrow()

            val report = ResolutionReport.read(workspace, "", "compileClasspath").getOrThrow()

            assertEquals(listOf("g:m:1.0"), report.variants.map { it.module })
            assertEquals(listOf("m-1.0.jar"), report.files)
        }
    }

    @JUnitTest
    fun `a build's output gives its configuration-cache problems`() {
        assertEquals(listOf("1 problem was found"), "1 problem was found storing the configuration cache.".configurationCacheProblems())
    }
    //endregion

    //region the repository's files
    @JUnitTest
    fun `a catalog's version is read by its key`() {
        val catalog = Files.createDirectories(projects.resolve("gradle")).resolve("libs.versions.toml")
        Files.writeString(
            catalog,
            //language=TOML
            "[versions]\nkotlin = \"2.5.0\"\n",
        )

        assertEquals("2.5.0", catalogVersion("kotlin", projects.toFile()))
    }

    @JUnitTest
    fun `a catalog's plugins are read`() {
        val catalog = CatalogToml.parse(
            //language=TOML
            "[plugins]\nbuild_base = { id = \"a.b\", version = \"1.0\" }\n",
        ).getOrThrow()

        assertEquals(mapOf("build-base" to mapOf("id" to "a.b", "version" to "1.0")), catalog.plugins())
    }
    //endregion

    private companion object {
        val CREATED: Instant = Instant.parse("2026-01-01T00:00:00Z")
    }
}
