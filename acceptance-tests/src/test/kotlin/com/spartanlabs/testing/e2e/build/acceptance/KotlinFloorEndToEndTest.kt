package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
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
 * End-to-end tests - a library's promise of an older Kotlin, with the framework taken from its test publication. Two
 * libraries are published, one with the Kotlin floor 2.2.0, whose check passes, and one without a floor; and of two
 * consumers on the Kotlin plugin 2.2.0, the one of the first library compiles and the one of the second does not. A
 * third library, whose root script names a newer Kotlin plugin than the framework carries, publishes the standard
 * library of its floor and passes its check too; beside it, a library without a floor publishes that plugin's own, and
 * one that states a version publishes the one it states.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class KotlinFloorEndToEndTest {

    //region the three builds
    private val workspaces = mutableListOf<ProjectWorkspace>()
    private lateinit var newerPlugin: ProjectWorkspace
    private lateinit var published: BuildResult
    private lateinit var consumed: BuildResult
    private lateinit var checked: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun runTheBuilds() {
        val libraries = workspace("kl", libraries())
        published = NestedBuild(libraries, injectPluginClasspath = false)
            .build("verifyKotlinFloor", "publishAllPublicationsToOwnRepository")

        val own = FileRepository("own", libraries.resolve(LibrarySample.OWN_REPOSITORY), setOf(LibrarySample.GROUP))
        // --continue compiles the second consumer whatever the first does.
        consumed = NestedBuild(workspace("kc", consumers(own)), injectPluginClasspath = false)
            .run("compileKotlin", "--continue")

        newerPlugin = workspace("kb", libraryOnNewerPlugin())
        checked = NestedBuild(newerPlugin, injectPluginClasspath = false)
            .build(":$LIBRARY:verifyKotlinFloor", "generatePomFileForMavenPublication", "--info")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        workspaces.forEach { it.close() }
    }

    private fun libraries(): SampleProject =
        SampleProject.multiProject(
            AcceptanceRepositories.source(),
            "libraries",
            "",
            //language=kotlin
            mapOf(FLOORED to libraryScript("""kotlinFloor = "2.2.0""""), UNFLOORED to libraryScript("")),
            dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
        ).withGreeter(FLOORED).withGreeter(UNFLOORED)

    private fun consumers(libraries: FileRepository): SampleProject =
        SampleProject.multiProject(
            PluginSource.Published(listOf(libraries), LibrarySample.VERSION),
            "consumers",
            //language=kotlin
            """plugins { id("org.jetbrains.kotlin.jvm") version "$OLDER_KOTLIN" apply false }""" + "\n",
            LIBRARIES.associate { consumer(it) to consumerScript(it) },
        ).let { sample ->
            LIBRARIES.fold(sample) { consumers, library ->
                consumers.withFile(
                    "${consumer(library)}/src/main/kotlin/sample/consumer/Greeting.kt",
                    //language=kotlin
                    """
                    |package sample.consumer
                    |
                    |val greeting: String = sample.library.Greeter().greet("consumer")
                    |""".trimMargin(),
                )
            }
        }

    private fun libraryOnNewerPlugin(): SampleProject =
        SampleProject.multiProject(
            AcceptanceRepositories.source(),
            "newer-plugin",
            //language=kotlin
            """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library) apply false
            |    alias(spartan.plugins.build.publishing) apply false
            |    id("org.jetbrains.kotlin.jvm") version "$NEWER_KOTLIN" apply false
            |}
            |""".trimMargin(),
            mapOf(
                //language=kotlin
                LIBRARY to libraryScript("""kotlinFloor = "2.3.0""""),
                UNFLOORED to libraryScript(""),
                //language=kotlin
                STATED to libraryScript("""kotlinFloor = "2.3.0"""") +
                    //language=kotlin
                    """kotlin { coreKotlinLibrariesVersion = "2.4.0" }""" + "\n",
            ),
            dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
        ).withGreeter(LIBRARY).withGreeter(UNFLOORED).withGreeter(STATED)

    private fun pomOnNewerPlugin(module: String): PomFile =
        PomFile.parse(newerPlugin.resolve("$module/build/publications/maven/pom-default.xml")).getOrThrow()

    private fun PomFile.coordinates(): List<String> =
        dependencies().map { "${it.groupId}:${it.artifactId}:${it.version}" }

    private fun consumer(library: String): String = "$library-consumer"
    //endregion

    //region the published library and its consumers
    @JUnitTest
    fun `the check passes in the library with a floor and is skipped in the one without`() {
        assertEquals(TaskOutcome.SUCCESS, published.task(":$FLOORED:verifyKotlinFloor")?.outcome, published.output)
        assertEquals(TaskOutcome.SKIPPED, published.task(":$UNFLOORED:verifyKotlinFloor")?.outcome, published.output)
    }

    @JUnitTest
    fun `a consumer on the floor's Kotlin compiles against the library that promises it`() {
        val outcome = consumed.task(":${consumer(FLOORED)}:compileKotlin")?.outcome

        assertEquals(TaskOutcome.SUCCESS, outcome, consumed.output)
    }

    @JUnitTest
    fun `the same consumer does not compile against the library without a floor`() {
        val outcome = consumed.task(":${consumer(UNFLOORED)}:compileKotlin")?.outcome

        assertEquals(TaskOutcome.FAILED, outcome, consumed.output)
        assertTrue("Module was compiled with an incompatible version of Kotlin" in consumed.output, consumed.output)
    }
    //endregion

    //region the library on a newer Kotlin plugin
    @JUnitTest
    fun `on a newer Kotlin plugin the POM and the module metadata ask for the floor's standard library`() {
        val metadata = ModuleMetadata.parse(newerPlugin.resolve("$LIBRARY/build/publications/maven/module.json"))
            .getOrThrow()

        assertEquals(listOf("org.jetbrains.kotlin:kotlin-stdlib:2.3.0"), pomOnNewerPlugin(LIBRARY).coordinates())
        listOf("apiElements", "runtimeElements").forEach { variant ->
            assertEquals(
                listOf("org.jetbrains.kotlin:kotlin-stdlib:2.3.0"),
                metadata.variant(variant).getOrThrow().dependencies.map { "$it" },
                variant,
            )
        }
    }

    @JUnitTest
    fun `on a newer Kotlin plugin a library without a floor asks for that plugin's own standard library`() {
        assertEquals(
            listOf("org.jetbrains.kotlin:kotlin-stdlib:$NEWER_KOTLIN"),
            pomOnNewerPlugin(UNFLOORED).coordinates(),
        )
    }

    @JUnitTest
    fun `on a newer Kotlin plugin a version the script states wins over the floor`() {
        assertEquals(listOf("org.jetbrains.kotlin:kotlin-stdlib:2.4.0"), pomOnNewerPlugin(STATED).coordinates())
    }

    @JUnitTest
    fun `on a newer Kotlin plugin the check passes, and the floor goes through that plugin's own property`() {
        assertEquals(TaskOutcome.SUCCESS, checked.task(":$LIBRARY:verifyKotlinFloor")?.outcome, checked.output)
        // The Kotlin plugin the framework carries has no such property, so the build ran on the newer one.
        assertTrue(
            "spartanBuild: :$LIBRARY gives the Kotlin plugin's coreKotlinLibrariesVersion the default of " +
                "spartanBuild.kotlinFloor" in checked.output,
            checked.output,
        )
    }
    //endregion

    private companion object {
        const val FLOORED = "floored"
        const val UNFLOORED = "unfloored"
        val LIBRARIES = listOf(FLOORED, UNFLOORED)
        const val LIBRARY = "library"
        const val STATED = "stated"

        /** The Kotlin of the consumers, which is the floor of the library [FLOORED]. */
        const val OLDER_KOTLIN = "2.2.0"

        /** A Kotlin plugin newer than the one the framework carries, the first with the property the floor goes to. */
        const val NEWER_KOTLIN = "2.5.20-Beta1"

        /** The script of a library that publishes to the build's own repository, with [setting] in `spartanBuild`. */
        fun libraryScript(setting: String): String =
            //language=kotlin
            """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |group = "${LibrarySample.GROUP}"
            |version = "${LibrarySample.VERSION}"
            |
            |spartanBuild {
            |    $setting
            |    repository { url = "${LibrarySample.REPOSITORY_URL}" }
            |    pom { description = "${LibrarySample.DESCRIPTION}" }
            |    apiDocs { footer = "${LibrarySample.FOOTER}" }
            |}
            |
            |publishing {
            |    repositories {
            |        maven { name = "own"; url = uri(layout.settingsDirectory.dir("${LibrarySample.OWN_REPOSITORY}")) }
            |    }
            |}
            |""".trimMargin()

        fun consumerScript(library: String): String =
            //language=kotlin
            """
            |plugins { id("org.jetbrains.kotlin.jvm") }
            |
            |dependencies { implementation("${LibrarySample.GROUP}:$library:${LibrarySample.VERSION}") }
            |""".trimMargin()

        fun SampleProject.withGreeter(module: String): SampleProject =
            withFile(
                "$module/src/main/kotlin/sample/library/Greeter.kt",
                //language=kotlin
                """
                |package sample.library
                |
                |/** Greets. */
                |public class Greeter {
                |    /** Greets [name]. */
                |    public fun greet(name: String): String = "Hello, " + name
                |}
                |""".trimMargin(),
            )
    }
}
