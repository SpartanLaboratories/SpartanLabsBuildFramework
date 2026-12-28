package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
import com.spartanlabs.testing.support.publishing.LibrarySamples.withPluginClass
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the Kotlin-floor check in one build of a module without a floor, which publishes the Kotlin
 * plugin's own standard library, and modules at the floor 2.4.0. These pass: a library of its own classes alone, one
 * with the newer module as an `implementation` dependency, and, at the floor 2.3.0, a Gradle plugin module with
 * Gradle's own API. These fail and name what is above the floor: the newer module as an `api` dependency, of a
 * `java-library`, of a module with the Kotlin plugin alone and through another module; a declared standard library, by
 * a required, a strict or a preferred version; one that a constraint of the script or of a platform raises, or that the
 * script forces; a `versionMapping` that publishes the standard library of an `implementation` dependency; and the
 * classes of a module with the Kotlin plugin alone. One compiled at a language version that is not released yet fails
 * for that alone. A second build gives the floor by a system property and by an environment variable, and builds the
 * jars it reads. A third has an `api` dependency that cannot be resolved, and fails.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class KotlinFloorCheckIntegrationTest {

    //region the three builds
    private lateinit var workspace: ProjectWorkspace
    private lateinit var unresolvable: ProjectWorkspace
    private lateinit var result: BuildResult
    private lateinit var fromOutside: BuildResult
    private lateinit var unresolved: BuildResult

    @BeforeAll
    fun runTheChecks() {
        val modules = modules()
        val libraries = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
        val sample = (modules.keys - PLUGIN - PLATFORM)
            .fold(libraries) { library, module -> library.withGreeter(module) }
        workspace = ProjectWorkspace.create("kf").getOrThrow()
        workspace.write(sample.withPluginClass(PLUGIN)).getOrThrow()

        // --continue runs every module's check whatever another's does; --info shows the passing check's line.
        result = NestedBuild(workspace, PluginSource.Injected).run(TASK, "--continue", "--info")
        val environment = System.getenv() + (FLOOR_VARIABLE to "2.4.0")
        fromOutside = NestedBuild(workspace, PluginSource.Injected, environment = environment)
            .build(":$PROPERTY:$TASK", ":$VARIABLE:$TASK", "-D$FLOOR_PROPERTY=2.4.0")

        // A build of its own, since the failure comes before any task runs.
        // The dependency is a module without a plugin, which has nothing to offer; so no repository is asked for it.
        val onBare = CheckSamples.dependency("api", "project(\":$BARE\")")
        val script = LibrarySamples.script(LibrarySamples.SETTINGS + floor("\"2.4.0\"") + onBare)
        unresolvable = ProjectWorkspace.create("ku").getOrThrow()
        unresolvable.write(
            SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf(OWN to script, BARE to "")),
        ).getOrThrow()
        // Without the compilations, which resolve the dependency too and would fail first.
        unresolved = NestedBuild(unresolvable, PluginSource.Injected)
            .buildAndFail(":$OWN:$TASK", "-x", "compileKotlin", "-x", "compileJava")
    }

    private fun modules(): Map<String, String> {
        val alone = listOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val floored = LibrarySamples.SETTINGS + floor("\"2.4.0\"")
        //language=kotlin
        val newer = "project(\":$NEWER\")"
        //language=kotlin
        val declared = "\"org.jetbrains.kotlin:kotlin-stdlib:$CARRIED\""
        return mapOf(
            NEWER to LibrarySamples.script(),
            MIDDLE to LibrarySamples.script(LibrarySamples.SETTINGS + CheckSamples.dependency("api", newer)),
            OWN to LibrarySamples.script(floored),
            HIDDEN to LibrarySamples.script(floored + CheckSamples.dependency("implementation", newer)),
            // One line below the standard library that Gradle's own API brings.
            PLUGIN to LibrarySamples.pluginScript(
                LibrarySamples.SETTINGS + floor("\"2.3.0\"") + LibrarySamples.twoPlugins("com.example"),
            ),
            EXPOSED to LibrarySamples.script(floored + CheckSamples.dependency("api", newer)),
            EXPOSED_ALONE to LibrarySamples.script(
                floored + AT_FLOOR + CheckSamples.dependency("api", newer),
                alone,
            ),
            CHAINED to LibrarySamples.script(floored + CheckSamples.dependency("api", "project(\":$MIDDLE\")")),
            DECLARED to LibrarySamples.script(floored + CheckSamples.dependency("api", declared)),
            //language=kotlin
            STRICT to LibrarySamples.script(floored + standardLibrary("""strictly("$CARRIED")""")),
            //language=kotlin
            PREFERRED to LibrarySamples.script(floored + standardLibrary("""prefer("$CARRIED")""")),
            CONSTRAINED to LibrarySamples.script(floored + constraints("api", declared)),
            PLATFORM to LibrarySamples.script(constraints("api", declared, newer), listOf("java-platform")),
            MANAGED to LibrarySamples.script(floored + MANAGED_BY_PLATFORM),
            MANAGED_CHAIN to LibrarySamples.script(
                floored + MANAGED_BY_PLATFORM + CheckSamples.dependency("api", "project(\":$MIDDLE\")"),
            ),
            CONSTRAINED_CHAIN to LibrarySamples.script(
                floored + constraints("api", newer) + CheckSamples.dependency("api", "project(\":$MIDDLE\")"),
            ),
            FORCED to LibrarySamples.script(floored + FORCE),
            MAPPED to LibrarySamples.script(
                floored + VERSION_MAPPING + CheckSamples.dependency("implementation", newer),
            ),
            ALONE to LibrarySamples.script(floored, alone),
            UNRELEASED to LibrarySamples.script(LibrarySamples.SETTINGS + floor("\"2.6.0\"") + AT_2_6, alone),
            // Without the property and the variable these two have no floor.
            PROPERTY to LibrarySamples.script(
                LibrarySamples.SETTINGS + floor("providers.systemProperty(\"$FLOOR_PROPERTY\")"),
            ),
            VARIABLE to LibrarySamples.script(
                LibrarySamples.SETTINGS + floor("providers.environmentVariable(\"$FLOOR_VARIABLE\")"),
            ),
        )
    }

    //language=kotlin
    private fun floor(value: String): String = "spartanBuild { kotlinFloor = $value }\n"

    //language=kotlin
    private fun standardLibrary(version: String): String =
        """dependencies { api("org.jetbrains.kotlin:kotlin-stdlib") { version { $version } } }""" + "\n"

    //language=kotlin
    private fun constraints(configuration: String, vararg notations: String): String =
        "dependencies { constraints { ${notations.joinToString("; ") { "$configuration($it)" }} } }\n"

    @AfterAll
    fun closeTheWorkspaces() {
        if (::workspace.isInitialized) workspace.close()
        if (::unresolvable.isInitialized) unresolvable.close()
    }
    //endregion

    //region reading the results
    private fun outcome(module: String): TaskOutcome? = result.task(":$module:$TASK")?.outcome

    // The findings of a module's failure, in their order, as the build prints them.
    private fun findings(module: String): List<String> {
        assertEquals(TaskOutcome.FAILED, outcome(module), result.output)
        return result.output.lines().map(String::trim)
            .dropWhile { !it.startsWith("> :$module:$TASK: the module breaks its Kotlin ") }
            .drop(1)
            .takeWhile { it.startsWith("- ") }
            .map { it.removePrefix("- ") }
    }
    //endregion

    //region modules that pass
    @JUnitTest
    fun `a library of its own classes alone passes and writes a report of one line`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(OWN), result.output)
        val report = Files.readAllLines(workspace.resolve("$OWN/build/reports/kotlin-floor/$TASK.txt"))

        assertEquals(1, report.size, "$report")
        assertTrue(
            report.single().startsWith(
                "kotlin floor 2.4.0 (Kotlin metadata and kotlin-stdlib up to 2.4): 1 Kotlin class in 1 jar, " +
                    "1 metadata file, ",
            ),
            "$report",
        )
        assertTrue("spartanBuild: :$OWN:$TASK passed: ${report.single()}" in result.output, result.output)
    }

    @JUnitTest
    fun `an implementation dependency above the floor passes`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(HIDDEN), result.output)
    }

    @JUnitTest
    fun `a Gradle plugin module passes, and Gradle's own API is not read`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(PLUGIN), result.output)
        val report = Files.readString(workspace.resolve("$PLUGIN/build/reports/kotlin-floor/$TASK.txt"))
        // kotlin-stdlib and the annotations it depends on, and none of the jars of Gradle's installation.
        assertTrue(report.trim().endsWith(" in 2 dependency jars"), report)
    }

    @JUnitTest
    fun `without a floor the check is skipped`() {
        listOf(NEWER, PROPERTY, VARIABLE).forEach { assertEquals(TaskOutcome.SKIPPED, outcome(it), result.output) }
    }

    @JUnitTest
    fun `a floor from a system property or an environment variable holds, and the jars are built for the check`() {
        listOf(PROPERTY, VARIABLE).forEach { module ->
            assertEquals(TaskOutcome.SUCCESS, fromOutside.task(":$module:$TASK")?.outcome, fromOutside.output)
            assertNotNull(fromOutside.task(":$module:jar"), fromOutside.output)
        }
    }
    //endregion

    //region modules that fail
    @JUnitTest
    fun `an api dependency above the floor fails and is named, with either plugin`() {
        val expected = listOf(
            "org.jetbrains.kotlin:kotlin-stdlib:$CARRIED, above 2.4: asked for by project ':$NEWER'",
            "$NEWER.jar!META-INF/sample_$NEWER.kotlin_module: Kotlin metadata $CARRIED, above 2.4 (and 1 more entry " +
                "of this jar), of project ':$NEWER'",
        )

        assertEquals(expected, findings(EXPOSED), result.output)
        assertEquals(expected, findings(EXPOSED_ALONE), result.output)
    }

    @JUnitTest
    fun `a dependency's own dependency is named with the one it comes through`() {
        val findings = findings(CHAINED)

        assertEquals(
            "org.jetbrains.kotlin:kotlin-stdlib:$CARRIED, above 2.4: asked for by project ':$MIDDLE'; " +
                "project ':$NEWER', through project ':$MIDDLE'",
            findings.first(),
        )
        assertTrue(findings.any { it.endsWith(", of project ':$NEWER', through project ':$MIDDLE'") }, "$findings")
    }

    @JUnitTest
    fun `a standard library the script declares above the floor fails`() {
        assertEquals(
            listOf("org.jetbrains.kotlin:kotlin-stdlib:$CARRIED, above 2.4: asked for by this module's script"),
            findings(DECLARED),
            result.output,
        )
    }

    @JUnitTest
    fun `a standard library the script declares by a strict or a preferred version is the script's`() {
        val expected =
            listOf("org.jetbrains.kotlin:kotlin-stdlib:$CARRIED, above 2.4: asked for by this module's script")

        assertEquals(expected, findings(STRICT), result.output)
        assertEquals(expected, findings(PREFERRED), result.output)
    }

    @JUnitTest
    fun `a constraint that raises the standard library is named, the script's own and a platform's`() {
        val raised = "org.jetbrains.kotlin:kotlin-stdlib:$CARRIED, above 2.4: asked for by"

        assertEquals(listOf("$raised this module's script"), findings(CONSTRAINED), result.output)
        assertEquals(listOf("$raised project ':$PLATFORM'"), findings(MANAGED), result.output)
    }

    @JUnitTest
    fun `a dependency does not come through a platform that only constrains it`() {
        val findings = findings(MANAGED_CHAIN)

        assertTrue(findings.last().endsWith(", of project ':$NEWER', through project ':$MIDDLE'"), "$findings")
    }

    @JUnitTest
    fun `a dependency that the script only constrains is named with the one it comes through`() {
        val findings = findings(CONSTRAINED_CHAIN)

        assertTrue(findings.last().endsWith(", of project ':$NEWER', through project ':$MIDDLE'"), "$findings")
    }

    @JUnitTest
    fun `a forced standard library is given with Gradle's reasons`() {
        assertEquals(
            listOf(
                "org.jetbrains.kotlin:kotlin-stdlib:$CARRIED, above 2.4: no dependency asks for a fixed version " +
                    "above 2.4; Gradle's reasons for it: requested, forced",
            ),
            findings(FORCED),
            result.output,
        )
    }

    @JUnitTest
    fun `an api dependency that cannot be resolved fails the build in Gradle's own words`() {
        assertTrue("configuration ':$OWN:kotlinFloorClasspath'" in unresolved.output, unresolved.output)
        assertTrue("Could not resolve project ':$BARE'." in unresolved.output, unresolved.output)
    }

    @JUnitTest
    fun `a version mapping that publishes the standard library of an implementation dependency fails`() {
        assertEquals(
            listOf(
                "maven/module.json: variant 'apiElements' publishes org.jetbrains.kotlin:kotlin-stdlib:$CARRIED, " +
                    "above 2.4",
            ),
            findings(MAPPED),
            result.output,
        )
    }

    @JUnitTest
    fun `a module with the Kotlin plugin alone fails for its own classes`() {
        assertEquals(
            "$ALONE.jar!META-INF/sample_$ALONE.kotlin_module: Kotlin metadata $CARRIED, above 2.4 (and 1 more entry " +
                "of this jar)",
            findings(ALONE).first(),
            result.output,
        )
    }

    @JUnitTest
    fun `a module compiled at a language version that is not released fails for the pre-release mark alone`() {
        assertEquals(
            listOf(
                "$UNRELEASED.jar!sample/Greeter.class: compiled by a pre-release Kotlin compiler (metadata 2.6.0), " +
                    "which every release compiler refuses",
            ),
            findings(UNRELEASED),
            result.output,
        )
    }
    //endregion

    private companion object {
        const val TASK = "verifyKotlinFloor"
        const val FLOOR_PROPERTY = "sample.kotlinFloor"
        const val FLOOR_VARIABLE = "SAMPLE_KOTLIN_FLOOR"

        const val NEWER = "newer"
        const val MIDDLE = "middle"
        const val OWN = "own"
        const val HIDDEN = "hidden"
        const val PLUGIN = "plugin"
        const val EXPOSED = "exposed"
        const val EXPOSED_ALONE = "exposed-alone"
        const val CHAINED = "chained"
        const val DECLARED = "declared"
        const val STRICT = "strict"
        const val PREFERRED = "preferred"
        const val CONSTRAINED = "constrained"
        const val PLATFORM = "platform"
        const val MANAGED = "managed"
        const val MANAGED_CHAIN = "managed-chain"
        const val CONSTRAINED_CHAIN = "constrained-chain"
        const val FORCED = "forced"
        const val MAPPED = "mapped"
        const val ALONE = "alone"
        const val BARE = "bare"
        const val UNRELEASED = "unreleased"
        const val PROPERTY = "property"
        const val VARIABLE = "variable"

        // The version of the Kotlin plugin the framework carries, which is also its standard library's.
        val CARRIED = catalogVersion("kotlin")

        /** What the JVM library plugin does at the floor 2.4.0, for a module with the Kotlin plugin alone. */
        //language=kotlin
        val AT_FLOOR = """
            |kotlin {
            |    coreLibrariesVersion = "2.4.0"
            |    compilerOptions { languageVersion = org.jetbrains.kotlin.gradle.dsl.KotlinVersion.KOTLIN_2_4 }
            |}
            |""".trimMargin()

        /** A language version the carried Kotlin plugin has as an experimental one. */
        //language=kotlin
        val AT_2_6 = """
            |kotlin { compilerOptions { languageVersion = org.jetbrains.kotlin.gradle.dsl.KotlinVersion.KOTLIN_2_6 } }
            |""".trimMargin()

        /** The constraints of the module [PLATFORM], on the standard library and on the newer module. */
        //language=kotlin
        val MANAGED_BY_PLATFORM = """dependencies { api(platform(project(":$PLATFORM"))) }""" + "\n"

        /** The standard library at [CARRIED] in every configuration, whatever is asked for. */
        //language=kotlin
        val FORCE = """
            |configurations.configureEach {
            |    resolutionStrategy.force("org.jetbrains.kotlin:kotlin-stdlib:$CARRIED")
            |}
            |""".trimMargin()

        /** Publishes, for the API, the versions of the module's own compile class path. */
        //language=kotlin
        val VERSION_MAPPING = """
            |publishing.publications.withType<MavenPublication>().configureEach {
            |    versionMapping { usage("java-api") { fromResolutionOf("compileClasspath") } }
            |}
            |""".trimMargin()
    }
}
