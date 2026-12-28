package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.apiDocsSettings
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.repositorySettings
import com.spartanlabs.testing.support.publishing.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.file.FileCollection
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.parameters.DokkaSourceSetSpec
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what Dokka is told about an in-memory library: the failure on warnings and the report of
 * undocumented declarations, the Kotlin versions, the theme, the footer and the links to the source, each a default the
 * script can change on Dokka itself.
 */
class ApiDocsComponentTest {

    @TempDir lateinit var directory: File

    private val Project.dokka: DokkaExtension
        get() = extensions.getByType(DokkaExtension::class.java)

    private val Project.main: DokkaSourceSetSpec
        get() = dokka.dokkaSourceSets.getByName("main")

    private val Project.pages: DokkaHtmlPluginParameters
        get() = dokka.pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).getByName("html")

    /**
     * The message of the check of the footer, which the task of the API reference makes before it generates a page;
     * null when the check passes. It is the first action of the task, and the one that can run without a build.
     */
    private fun Project.footerRefusal(): String? {
        val task = tasks.getByName("dokkaGeneratePublicationHtml")
        return runCatching { task.actions.first().execute(task) }.exceptionOrNull()?.message
    }

    private fun FileCollection.names(): List<String> = files.map { it.name }

    /** A library in memory in [folder], a project of the build of [root], with the address of its repository. */
    private fun library(root: Project, folder: File): Project =
        ProjectBuilder.builder().withParent(root).withName(folder.name).withProjectDir(folder.apply(File::mkdirs))
            .build()
            .also { project ->
                listOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING).forEach(project.pluginManager::apply)
                project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
            }

    /**
     * Writes a file of the settings directory, which is the in-memory project's own.
     *
     * @param path the file's path in the settings directory.
     * @param library the directory the library was made in, as a path from the test's own directory, which is the
     *   default.
     */
    private fun write(path: String, library: String = ".") {
        directory.resolve("$library/project/$path").apply { parentFile.mkdirs() }.writeText("")
    }

    //region the failure on warnings and the Kotlin versions
    @JUnitTest
    fun `Dokka fails on a warning and reports undocumented declarations`() {
        val project = inMemoryLibrary(directory)

        assertTrue(project.dokka.dokkaPublications.getByName("html").failOnWarning.get())
        assertTrue(project.main.reportUndocumented.get())
    }

    @JUnitTest
    fun `what the script sets on Dokka itself wins, also when it is set first`() {
        val project = inMemoryProject(directory, PluginIds.DOKKA, PluginIds.KOTLIN_JVM)
        project.dokka.dokkaPublications.getByName("html").failOnWarning.set(false)
        project.main.reportUndocumented.set(false)
        project.main.languageVersion.set("2.3")
        project.main.apiVersion.set("2.2")
        project.pages.footerMessage.set("Own footer")

        project.pluginManager.apply(PluginIds.PUBLISHING)
        project.apiDocsSettings.footer.set("&copy; 2026 Sample")

        assertEquals(false, project.dokka.dokkaPublications.getByName("html").failOnWarning.get())
        assertEquals(false, project.main.reportUndocumented.get())
        assertEquals("2.3", project.main.languageVersion.get())
        assertEquals("2.2", project.main.apiVersion.orNull)
        assertEquals("Own footer", project.pages.footerMessage.get())
    }

    @JUnitTest
    fun `an API version the script sets on Dokka after the plugin is applied wins`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING, PluginIds.JVM_LIBRARY)
        project.spartanBuild.kotlinApiVersion.set("2.4")
        project.main.apiVersion.set("2.3")

        assertEquals("2.3", project.evaluated().main.apiVersion.get())
    }

    @JUnitTest
    fun `with the Kotlin plugin alone Dokka reads the sources at Kotlin's own default`() {
        val main = inMemoryLibrary(directory).main

        assertEquals(KotlinVersion.DEFAULT.version, main.languageVersion.get())
        assertNull(main.apiVersion.orNull)
    }

    @JUnitTest
    fun `the versions of the settings reach Dokka through the JVM library plugin`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING, PluginIds.JVM_LIBRARY)
        project.spartanBuild.kotlinLanguageVersion.set("2.4")
        project.spartanBuild.kotlinApiVersion.set("2.3")

        assertEquals("2.4", project.main.languageVersion.get())
        assertEquals("2.3", project.main.apiVersion.get())
    }

    @JUnitTest
    fun `the Kotlin floor's language version reaches Dokka through the JVM library plugin`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING, PluginIds.JVM_LIBRARY)
        project.spartanBuild.kotlinFloor.set("2.3.0")

        assertEquals("2.3", project.main.languageVersion.get())
    }

    @JUnitTest
    fun `a version the script gives Kotlin itself reaches Dokka`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING)
        project.extensions.getByType(KotlinJvmProjectExtension::class.java).target.compilerOptions {
            languageVersion.set(KotlinVersion.KOTLIN_2_3)
        }

        assertEquals("2.3", project.main.languageVersion.get())
    }
    //endregion

    //region the theme and the footer
    @JUnitTest
    fun `the theme is the settings directory's style sheets, by name, and its brand files`() {
        // Windows lists these without regard to case. Linux lists them in the order they were written in, in its
        // reverse, or in one that follows from neither and is next to never the order by name.
        listOf("d.css", "B.css", "f.css", "a.css", "notes.txt", "E.css", "c.css", "H.css", "g.css")
            .forEach { write("docs/dokka/styles/$it") }
        write("docs/brand/logo.svg")

        val pages = inMemoryLibrary(directory).pages

        assertEquals(
            listOf("B.css", "E.css", "H.css", "a.css", "c.css", "d.css", "f.css", "g.css"),
            pages.customStyleSheets.names(),
        )
        assertEquals(listOf("logo.svg"), pages.customAssets.names())
    }

    @JUnitTest
    fun `a file in a subfolder of the theme's folders is not taken`() {
        listOf("docs/dokka/styles/theme.css", "docs/dokka/styles/old/old.css").forEach(::write)
        listOf("docs/brand/logo.svg", "docs/brand/old/old.svg").forEach(::write)

        val pages = inMemoryLibrary(directory).evaluated().pages

        assertEquals(listOf("theme.css"), pages.customStyleSheets.names())
        assertEquals(listOf("logo.svg"), pages.customAssets.names())
    }

    @JUnitTest
    fun `files the script adds on Dokka come beside the theme's, and files it sets take their place`() {
        listOf("added", "set").forEach { name ->
            write("docs/dokka/styles/theme.css", name)
            write("docs/brand/logo.svg", name)
        }
        val added = inMemoryLibrary(directory.resolve("added"))
        added.pages.customStyleSheets.from("own.css")
        added.pages.customAssets.from("own.svg")
        val set = inMemoryLibrary(directory.resolve("set"))
        set.pages.customStyleSheets.setFrom("own.css")
        set.pages.customAssets.setFrom("own.svg")

        with(added.evaluated().pages) {
            assertEquals(listOf("theme.css", "own.css"), customStyleSheets.names())
            assertEquals(listOf("logo.svg", "own.svg"), customAssets.names())
        }
        with(set.evaluated().pages) {
            assertEquals(listOf("own.css"), customStyleSheets.names())
            assertEquals(listOf("own.svg"), customAssets.names())
        }
    }

    @JUnitTest
    fun `files the script sets on Dokka before the plugin is applied come beside the theme's`() {
        write("docs/dokka/styles/theme.css")
        write("docs/brand/logo.svg")
        val project = inMemoryProject(directory, PluginIds.DOKKA, PluginIds.KOTLIN_JVM)
        project.pages.customStyleSheets.setFrom("own.css")
        project.pages.customAssets.setFrom("own.svg")

        project.pluginManager.apply(PluginIds.PUBLISHING)

        with(project.evaluated().pages) {
            assertEquals(setOf("theme.css", "own.css"), customStyleSheets.names().toSet())
            assertEquals(setOf("logo.svg", "own.svg"), customAssets.names().toSet())
        }
    }

    @JUnitTest
    fun `without the folders there is no theme`() {
        val pages = inMemoryLibrary(directory).pages

        assertEquals(emptyList(), pages.customStyleSheets.names())
        assertEquals(emptyList(), pages.customAssets.names())
    }

    @JUnitTest
    fun `a file added to the theme comes after its files, and one set takes their place`() {
        write("docs/dokka/styles/theme.css")
        write("docs/brand/logo.svg")
        val project = inMemoryLibrary(directory)

        with(project.apiDocsSettings) {
            styleSheets.from("own.css")
            assets.setFrom("own.svg")
        }

        assertEquals(listOf("theme.css", "own.css"), project.pages.customStyleSheets.names())
        assertEquals(listOf("own.svg"), project.pages.customAssets.names())
    }

    @JUnitTest
    fun `the footer is the setting's, and there is none without it`() {
        assertEquals("&copy; 2026 Sample", inMemoryLibrary(directory.resolve("a")).pages.footerMessage.get())

        val withoutFooter = inMemoryProject(directory.resolve("b"), PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        assertNull(withoutFooter.pages.footerMessage.orNull)
    }

    @JUnitTest
    fun `without a footer the API reference is refused, and a footer given to Dokka itself is enough`() {
        val plugins = arrayOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val withoutFooter = inMemoryProject(directory.resolve("without"), *plugins)
        val dokkasOwn = inMemoryProject(directory.resolve("own"), *plugins)
        dokkasOwn.pages.footerMessage.set("Own footer")

        assertEquals(
            "spartanBuild.apiDocs.footer has no value. It takes the text at the foot of every page.",
            withoutFooter.evaluated().footerRefusal(),
        )
        assertNull(dokkasOwn.evaluated().footerRefusal())
    }
    //endregion

    //region the links to the source
    @JUnitTest
    fun `each source set links to its source on GitHub, at the default branch or the one set`() {
        mapOf(null to "HEAD", "v1.2.3" to "v1.2.3").forEach { (set, shown) ->
            val project = inMemoryLibrary(directory.resolve(shown))
            set?.let(project.repositorySettings.sourceRef::set)

            val links = project.evaluated().dokka.dokkaSourceSets.map { it.sourceLinks.single() }

            assertTrue(links.isNotEmpty())
            links.forEach { link ->
                val address = "https://github.com/SpartanLaboratories/Sample/blob/$shown/src"
                assertEquals(address, link.remoteUrl.get().toString())
                assertEquals(project.file("src"), link.localDirectory.get().asFile)
                assertEquals("#L", link.remoteLineSuffix.get())
            }
        }
    }

    @JUnitTest
    fun `an address the script sets in an afterEvaluate of its own gives the links too`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        project.afterEvaluate { it.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample") }

        assertEquals(
            listOf("https://github.com/SpartanLaboratories/Sample/blob/HEAD/src"),
            project.evaluated().main.sourceLinks.map { it.remoteUrl.get().toString() },
        )
    }

    @JUnitTest
    fun `a link the script gives its sources comes before the plugin's`() {
        val project = inMemoryLibrary(directory)
        project.main.sourceLink {
            it.localDirectory.set(project.file("src"))
            it.remoteUrl.set(URI("https://example.com/src"))
        }

        assertEquals(
            listOf("https://example.com/src", "https://github.com/SpartanLaboratories/Sample/blob/HEAD/src"),
            project.evaluated().main.sourceLinks.map { it.remoteUrl.get().toString() },
        )
    }

    @JUnitTest
    fun `without a valid address there are no links`() {
        val noAddress = inMemoryProject(directory.resolve("a"), PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val otherHost = inMemoryLibrary(directory.resolve("b"))
        otherHost.repositorySettings.url.set("https://example.com/SpartanLaboratories/Sample")

        listOf(noAddress, otherHost).forEach { project ->
            assertEquals(emptyList(), project.evaluated().main.sourceLinks.toList())
        }
    }

    @JUnitTest
    fun `a module links to its path in the settings directory, and one outside that directory has no links`() {
        val root = inMemoryProject(directory)
        val inside = library(root, root.file("modules/inside"))
        val outside = library(root, directory.resolve("outside"))

        assertEquals(
            listOf("https://github.com/SpartanLaboratories/Sample/blob/HEAD/modules/inside/src"),
            inside.evaluated().main.sourceLinks.map { it.remoteUrl.get().toString() },
        )
        assertEquals(emptyList(), outside.evaluated().main.sourceLinks.toList())
    }
    //endregion
}
