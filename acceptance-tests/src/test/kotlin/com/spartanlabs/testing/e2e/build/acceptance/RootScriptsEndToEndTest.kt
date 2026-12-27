package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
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
 * End-to-end tests - the root scripts a library of two modules, `a` and `b`, can and cannot have, with both modules
 * applying the JVM library and publishing plugins by alias from the framework's test publication. The root script may
 * name no plugin; the JVM library plugin alone; both plugins; both beside Dokka, whose aggregate renders; the JVM library
 * plugin beside Dokka; the JVM library plugin beside the base plugin or beside an older Kotlin plugin; or the Kotlin
 * plugin at the catalog's version alone. Dokka alone fails with the publishing plugin's own refusal; the publishing
 * plugin, the base plugin or the older Kotlin plugin alone fails the build, with neither of the framework's refusals;
 * and a module of a build without any Kotlin plugin fails with the refusal of a module of none of the kinds the plugin
 * publishes, with no error of a missing class. Each case is one build of the same workspace with another root script,
 * and a passing case runs its tasks again rather than taking them as up to date from the case before. A failing case's
 * root script records that it ran, so its plugins resolved and the failure is the modules'.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class RootScriptsEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private val results = mutableMapOf<Char, BuildResult>()
    private val rootRan = mutableMapOf<Char, Boolean>()
    private lateinit var aggregateAfterD: List<String>

    @BeforeAll
    fun buildEachRootScript() {
        workspace = ProjectWorkspace.create("rs").getOrThrow()
        val source = AcceptanceRepositories.source()
        workspace.write(
            SampleProject.multiProject(
                source,
                "roots",
                "",
                mapOf("a" to MODULE_SCRIPT, "b" to MODULE_SCRIPT),
                dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
            )
                .withFile("a/src/main/kotlin/sample/a/A.kt", declaration("a"))
                .withFile("b/src/main/kotlin/sample/b/B.kt", declaration("b")),
        ).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        PASSING.forEach { (case, root) ->
            rootScript(root)
            results[case] = build.build(*TASKS, "--rerun-tasks")
            // Read before case e, which renders an aggregate into the same folder.
            if (case == 'd') aggregateAfterD = AGGREGATE_PAGES.filter { Files.exists(workspace.resolve(it)) }
        }
        FAILING.forEach { (case, root) ->
            rootScript(root + ROOT_RAN_RECORD)
            Files.deleteIfExists(workspace.resolve(ROOT_RAN_FILE))
            results[case] = build.buildAndFail(*TASKS)
            rootRan[case] = Files.exists(workspace.resolve(ROOT_RAN_FILE))
        }

        // Case m: one module, of plain Java, with the publishing plugin, in a build that has no Kotlin plugin at all.
        workspace.write(
            SampleProject.EMPTY
                .withFile(
                    SampleProject.SETTINGS_FILE,
                    SampleProject.settings(
                        source,
                        "roots",
                        includes = listOf("c"),
                        dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
                    ),
                )
                .withFile(SampleProject.BUILD_SCRIPT_FILE, "")
                .withFile("c/build.gradle.kts", JAVA_MODULE_SCRIPT),
        ).getOrThrow()
        results['m'] = build.buildAndFail("help")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun rootScript(text: String) {
        workspace.write(SampleProject.EMPTY.withFile(SampleProject.BUILD_SCRIPT_FILE, text)).getOrThrow()
    }

    private fun assertPassed(case: Char) {
        val result = results.getValue(case)
        listOf("a", "b").forEach { module ->
            TASKS.forEach { task ->
                assertEquals(TaskOutcome.SUCCESS, result.task(":$module:$task")?.outcome, "case $case, :$module:$task\n${result.output}")
            }
        }
    }

    // A failure in the modules, after the root script ran and so after its plugins resolved, that names neither of the
    // framework's refusals. Once the framework names the cause in a message of its own, the case expects that message.
    private fun assertFailedWithoutARefusal(case: Char) {
        val output = results.getValue(case).output
        assertTrue(rootRan.getValue(case), "case $case: the root script did not run\n$output")
        assertFalse(DOKKA_REFUSAL in output, "case $case\n$output")
        assertFalse(KIND_REFUSAL in output, "case $case\n$output")
    }

    //region the root scripts that pass
    @JUnitTest
    fun `a - a root script that names no plugin passes`() = assertPassed('a')

    @JUnitTest
    fun `b - the JVM library plugin alone, apply false, passes`() = assertPassed('b')

    @JUnitTest
    fun `c - both framework plugins, apply false, pass`() = assertPassed('c')

    @JUnitTest
    fun `d - both framework plugins beside Dokka pass, and the aggregate renders`() {
        assertPassed('d')
        val outcome = results.getValue('d').task(":dokkaGeneratePublicationHtml")?.outcome
        assertEquals(TaskOutcome.SUCCESS, outcome)
        assertEquals(AGGREGATE_PAGES, aggregateAfterD)
    }

    @JUnitTest
    fun `e - the JVM library plugin beside Dokka passes`() = assertPassed('e')

    @JUnitTest
    fun `f - the JVM library plugin beside the base plugin passes`() = assertPassed('f')

    @JUnitTest
    fun `g - the JVM library plugin beside an older Kotlin plugin passes`() = assertPassed('g')

    @JUnitTest
    fun `h - the Kotlin plugin at the catalog's version alone passes`() = assertPassed('h')
    //endregion

    //region the root scripts that fail
    @JUnitTest
    fun `i - Dokka alone fails with the publishing plugin's refusal`() {
        val output = results.getValue('i').output
        assertTrue(rootRan.getValue('i'), output)
        assertTrue(DOKKA_REFUSAL in output, output)
    }

    @JUnitTest
    fun `j - the publishing plugin alone fails`() = assertFailedWithoutARefusal('j')

    @JUnitTest
    fun `k - the base plugin alone fails`() = assertFailedWithoutARefusal('k')

    @JUnitTest
    fun `l - an older Kotlin plugin alone fails`() = assertFailedWithoutARefusal('l')

    @JUnitTest
    fun `m - a module in a build without a Kotlin plugin fails with the refusal of its kind and no missing class`() {
        val output = results.getValue('m').output
        assertTrue(KIND_REFUSAL in output, output)
        assertFalse("ClassNotFoundException" in output, output)
        assertFalse("NoClassDefFoundError" in output, output)
    }
    //endregion

    private companion object {
        // Every passing case runs the three: compileKotlin, the JVM library plugin's compilation, which in case g runs
        // beside the older Kotlin plugin at the root; generatePomFileForMavenPublication, the publishing plugin's POM;
        // and dokkaGeneratePublicationHtml, the publishing plugin's API reference, which in cases d and e also renders
        // Dokka's aggregate at the root. The failing cases i to l fail while Gradle configures the modules, before
        // any task runs.
        val TASKS = arrayOf("compileKotlin", "generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml")

        // The root's aggregate page and the pages of the two modules, as case d's build leaves them.
        val AGGREGATE_PAGES = listOf("build/dokka/html/index.html", "build/dokka/html/a/index.html", "build/dokka/html/b/index.html")

        // Written by a failing case's root script once its plugins have resolved.
        const val ROOT_RAN_FILE = "build/root-ran"

        //language=kotlin
        const val ROOT_RAN_RECORD = """
layout.projectDirectory.file("$ROOT_RAN_FILE").asFile.apply { parentFile.mkdirs(); writeText("ran") }
"""

        //region the cases' root scripts
        //language=kotlin
        const val OLDER_KOTLIN = """id("org.jetbrains.kotlin.jvm") version "2.2.0" apply false"""

        //language=kotlin
        const val AGGREGATE = """
            |dependencies {
            |    dokka(project(":a"))
            |    dokka(project(":b"))
            |}
            |"""

        fun root(vararg lines: String, body: String = ""): String =
            "plugins {\n" + lines.joinToString("") { "    $it\n" } + "}\n" + body.trimMargin()

        val PASSING: List<Pair<Char, String>> = listOf(
            'a' to "",
            'b' to root("alias(spartan.plugins.build.jvm.library) apply false"),
            'c' to root("alias(spartan.plugins.build.jvm.library) apply false", "alias(spartan.plugins.build.publishing) apply false"),
            'd' to root(
                "alias(spartan.plugins.build.jvm.library) apply false",
                "alias(spartan.plugins.build.publishing) apply false",
                "alias(spartan.plugins.dokka)",
                body = AGGREGATE,
            ),
            'e' to root("alias(spartan.plugins.build.jvm.library) apply false", "alias(spartan.plugins.dokka)", body = AGGREGATE),
            'f' to root("alias(spartan.plugins.build.jvm.library) apply false", "alias(spartan.plugins.build.base) apply false"),
            'g' to root("alias(spartan.plugins.build.jvm.library) apply false", OLDER_KOTLIN),
            'h' to root("alias(spartan.plugins.kotlin.jvm) apply false"),
        )

        val FAILING: List<Pair<Char, String>> = listOf(
            'i' to root("alias(spartan.plugins.dokka)"),
            'j' to root("alias(spartan.plugins.build.publishing) apply false"),
            'k' to root("alias(spartan.plugins.build.base) apply false"),
            'l' to root(OLDER_KOTLIN),
        )
        //endregion

        const val DOKKA_REFUSAL =
            "Dokka cannot see the module's Kotlin plugin, so the module's API reference would be empty. In the root " +
                "build script, name the plugin that brings Kotlin and the plugins of the build framework with " +
                "`apply false` beside Dokka."

        const val KIND_REFUSAL =
            "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, a Gradle plugin " +
                "written in Kotlin and a version catalog, and this module is none of them: it does not apply " +
                "org.jetbrains.kotlin.jvm."

        //language=kotlin
        val MODULE_SCRIPT: String = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |spartanBuild {
            |    repository { url = "${LibrarySample.REPOSITORY_URL}" }
            |    pom { description = "${LibrarySample.DESCRIPTION}" }
            |    apiDocs { footer = "${LibrarySample.FOOTER}" }
            |}
            |""".trimMargin()

        //language=kotlin
        val JAVA_MODULE_SCRIPT: String = """
            |plugins {
            |    `java-library`
            |    alias(spartan.plugins.build.publishing)
            |}
            |""".trimMargin()

        //language=kotlin
        fun declaration(module: String): String = """
            |package sample.$module
            |
            |/** Names the module. */
            |public fun name$module(): String = "${module}" + "!"
            |""".trimMargin()
    }
}
