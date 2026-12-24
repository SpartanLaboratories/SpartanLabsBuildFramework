package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.ReadmeLibrary
import com.spartanlabs.testing.support.build.KotlinSnippet
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the Kotlin this repository's README shows, built as its reader would build it, with the framework
 * taken from its test publication. The library "Applying the framework" describes passes `build` once its API is
 * dumped, and its root's API reference has the pages of both modules, the library's style sheet and brand asset and the
 * footer; each other form of that library the README shows, such as the one with a plugin the framework does not carry,
 * compiles; and every other Kotlin block of the README is the script of one more module of the library, which Gradle
 * compiles and runs, with the plugins the block applies or, where it applies none, the two of the README's module. No
 * Kotlin block of the README is left out: the reader reads as many as a loose count of its Kotlin fences finds.
 *
 * The settings are the README's own. An init script puts the framework's file repositories in front of the repositories
 * they name: the README therefore has to name the framework at the build's version, and, since the init script adds no
 * Maven Central, a README whose settings leave Maven Central out fails here.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReadmeSnippetsEndToEndTest {

    private val text = repositoryDirectory.resolve("README.md").readText()
    private val readme = ReadmeLibrary(text)

    private lateinit var workspace: ProjectWorkspace
    private lateinit var dumped: BuildResult
    private lateinit var built: BuildResult
    private lateinit var otherForms: Map<Int, BuildResult>
    private lateinit var fragments: BuildResult

    //region the nested builds
    @BeforeAll
    fun buildWhatTheReadmeShows() {
        workspace = ProjectWorkspace.create("rm").getOrThrow()
        val initScript = AcceptanceRepositories.source().initScript()
        workspace.write(SampleProject.EMPTY.withFile(INIT_SCRIPT, initScript)).getOrThrow()

        workspace.write(readme.library.under("library")).getOrThrow()
        dumped = build("library", "apiDump")
        built = build("library", "build", "dokkaGeneratePublicationHtml")

        otherForms = readme.otherForms.mapValues { (line, form) ->
            workspace.write(form.under("form-$line")).getOrThrow()
            build("form-$line", "compileKotlin")
        }

        workspace.write(readme.withFragments.under("fragments")).getOrThrow()
        fragments = build("fragments", *readme.fragments.map { ":${readme.moduleOf(it)}:help" }.toTypedArray())
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun build(directory: String, vararg tasks: String): BuildResult =
        NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(directory))
            .build("--init-script", workspace.resolve(INIT_SCRIPT).toString(), *tasks)

    private fun assertSucceeded(result: BuildResult, task: String, where: String = task) {
        assertEquals(TaskOutcome.SUCCESS, result.task(task)?.outcome, "$where\n${result.output}")
    }

    //endregion

    //region reading the README
    @JUnitTest
    fun `the README shows the library's three scripts, another form of it and pieces of scripts`() {
        assertEquals(listOf("settings.gradle.kts", "core/build.gradle.kts", "build.gradle.kts"), readme.documentedFiles)
        assertTrue(readme.otherForms.isNotEmpty())
        assertTrue(readme.fragments.isNotEmpty())
    }

    @JUnitTest
    fun `every Kotlin fence of the README is read`() {
        assertEquals(
            KotlinSnippet.looseCount(text),
            KotlinSnippet.parse(text).getOrThrow().size,
            "README.md has a Kotlin block in a form the reader does not know, which no test builds",
        )
    }

    @JUnitTest
    fun `a script the README shows for stats is the one stats gets`() {
        //language=Markdown
        val without = """
            |```kotlin
            |// settings.gradle.kts
            |include("core", "stats")
            |
            |// core/build.gradle.kts
            |// the script of core
            |```
            |""".trimMargin()
        val with = without +
            //language=Markdown
            """
            |```kotlin
            |// stats/build.gradle.kts
            |// the script of stats
            |```
            |""".trimMargin()

        assertEquals("// the script of core\n", ReadmeLibrary(without).library.files["stats/build.gradle.kts"])
        assertEquals("// the script of stats\n", ReadmeLibrary(with).library.files["stats/build.gradle.kts"])
    }

    @JUnitTest
    fun `a piece that applies its own plugins gets no other, and any other piece the module's two`() {
        val (own, without) = readme.fragments.partition(readme::appliesPlugins)
        val shownModules = own.map { readme.withFragments.files.getValue("${readme.moduleOf(it)}/build.gradle.kts") }

        assertEquals(own.map { it.text }, shownModules)
        assertTrue(own.any { "jvm.library" !in it.text && "jvm-library" !in it.text }, "no piece of a module without it")
        without.forEach { fragment ->
            val script = readme.withFragments.files.getValue("${readme.moduleOf(fragment)}/build.gradle.kts")
            assertTrue("alias(spartan.plugins.build.jvm.library)" in script, "README.md:${fragment.line}")
            assertTrue("alias(spartan.plugins.build.publishing)" in script, "README.md:${fragment.line}")
        }
    }

    //endregion

    //region what Gradle makes of the README
    @JUnitTest
    fun `the documented library builds once its API is dumped`() {
        ReadmeLibrary.MODULES.forEach { module ->
            assertSucceeded(dumped, ":$module:apiDump")
            listOf("apiCheck", "detektMain", "verifyJavaFloor", "build")
                .forEach { assertSucceeded(built, ":$module:$it") }
        }
    }

    @JUnitTest
    fun `the root's API reference has the pages of both modules`() {
        assertSucceeded(built, ":dokkaGeneratePublicationHtml")
        (listOf("index.html") + ReadmeLibrary.MODULES.map { "$it/index.html" }).forEach { page ->
            assertTrue(Files.exists(workspace.resolve("library/build/dokka/html/$page")), page)
        }
    }

    @JUnitTest
    fun `the root's API reference has the library's style sheet, brand asset and footer`() {
        val reference = workspace.resolve("library/build/dokka/html")
        val page = Files.readString(reference.resolve("index.html"))

        assertTrue(Files.isRegularFile(reference.resolve("styles/${ReadmeLibrary.STYLE_SHEET}")))
        assertTrue(Files.isRegularFile(reference.resolve("images/${ReadmeLibrary.BRAND_ASSET}")))
        listOf("styles/${ReadmeLibrary.STYLE_SHEET}", "&copy; 2026 Spartan Laboratories")
            .forEach { assertTrue(it in page, page) }
    }

    @JUnitTest
    fun `each other form of the library the README shows compiles`() {
        otherForms.forEach { (line, result) ->
            ReadmeLibrary.MODULES.forEach { assertSucceeded(result, ":$it:compileKotlin", "README.md:$line, :$it") }
        }
    }

    @JUnitTest
    fun `every other Kotlin block of the README is the script of a module that Gradle runs`() {
        readme.fragments.forEach { fragment ->
            val where = "README.md:${fragment.line}, ${fragment.heading}"
            assertSucceeded(fragments, ":${readme.moduleOf(fragment)}:help", where)
        }
    }
    //endregion

    private companion object {
        const val INIT_SCRIPT = "framework.init.gradle.kts"
    }
}
