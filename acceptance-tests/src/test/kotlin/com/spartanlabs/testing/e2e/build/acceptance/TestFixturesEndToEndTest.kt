package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.LibrarySample
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.catalogVersion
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
 * End-to-end tests - the test fixtures of a library in another build, with the framework taken from its test
 * publication. Three libraries with test fixtures are published to a repository: one publishes them on purpose, one
 * does so under another artifact id than its project's name, and one keeps them out. Of three consumers of that
 * repository, the tests of the first two compile and run against the fixtures, asked for by the coordinates the library
 * is published under; the third takes the library itself and does not find its fixtures.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestFixturesEndToEndTest {

    //region the builds
    private val workspaces = mutableListOf<ProjectWorkspace>()
    private lateinit var published: BuildResult
    private lateinit var consumed: BuildResult
    private lateinit var refused: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun runTheBuilds() {
        val libraries = workspace("fl", libraries())
        published = NestedBuild(libraries, injectPluginClasspath = false)
            .build("publishAllPublicationsToOwnRepository")

        val own = FileRepository("own", libraries.resolve(LibrarySample.OWN_REPOSITORY), setOf(LibrarySample.GROUP))
        val consumers = NestedBuild(workspace("fc", consumers(own)), injectPluginClasspath = false)
        consumed = consumers.build(
            ":${consumer(ON_PURPOSE)}:test", ":${consumer(RENAMED)}:test", ":${consumer(KEPT_OUT)}:compileKotlin",
        )
        refused = consumers.buildAndFail(":${consumer(KEPT_OUT)}:compileTestKotlin")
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
            mapOf(
                ON_PURPOSE to libraryScript(PUBLISHED),
                RENAMED to libraryScript(PUBLISHED) + OTHER_ARTIFACT_ID,
                KEPT_OUT to libraryScript(KEEPS_OUT),
            ),
            dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
        ).withSources()

    private fun SampleProject.withSources(): SampleProject =
        ARTIFACTS.keys.fold(this) { libraries, module ->
            libraries.withFile("$module/src/main/kotlin/sample/library/Greeter.kt", GREETER)
                .withFile("$module/src/testFixtures/kotlin/sample/library/Fixture.kt", FIXTURE)
        }

    private fun consumers(libraries: FileRepository): SampleProject =
        SampleProject.multiProject(
            PluginSource.Published(listOf(libraries), LibrarySample.VERSION),
            "consumers",
            //language=kotlin
            """plugins { id("org.jetbrains.kotlin.jvm") version "${catalogVersion("kotlin")}" apply false }""" + "\n",
            ARTIFACTS.entries.associate { (library, artifact) -> consumer(library) to consumerScript(artifact) },
        ).let { sample ->
            ARTIFACTS.keys.map(::consumer).fold(sample) { consumers, consumer ->
                consumers.withFile("$consumer/src/main/kotlin/sample/consumer/Greeting.kt", GREETING)
                    .withFile("$consumer/src/test/kotlin/sample/consumer/GreetingTest.kt", GREETING_TEST)
            }
        }

    private fun consumer(library: String): String = "$library-consumer"
    //endregion

    //region tests
    @JUnitTest
    fun `the test-fixtures check passes in each library before it is published`() {
        ARTIFACTS.keys.forEach {
            val outcome = published.task(":$it:verifyTestFixturesPublication")?.outcome

            assertEquals(TaskOutcome.SUCCESS, outcome, published.output)
        }
    }

    @JUnitTest
    fun `another build compiles and runs its tests against published test fixtures`() {
        assertEquals(TaskOutcome.SUCCESS, consumed.task(":${consumer(ON_PURPOSE)}:test")?.outcome, consumed.output)
    }

    @JUnitTest
    fun `it finds the fixtures of a library that is published under another artifact id by that id`() {
        assertEquals(TaskOutcome.SUCCESS, consumed.task(":${consumer(RENAMED)}:test")?.outcome, consumed.output)
    }

    @JUnitTest
    fun `it compiles against a library that keeps its fixtures out, and does not find them`() {
        val library = consumed.task(":${consumer(KEPT_OUT)}:compileKotlin")?.outcome

        assertEquals(TaskOutcome.SUCCESS, library, consumed.output)
        // Gradle names the library it looked in and the feature it did not find there.
        listOf("${LibrarySample.GROUP}:$KEPT_OUT:${LibrarySample.VERSION}", "test-fixtures").forEach {
            assertTrue(it in refused.output, refused.output)
        }
    }
    //endregion

    private companion object {
        const val ON_PURPOSE = "on-purpose"
        const val RENAMED = "renamed"
        const val KEPT_OUT = "kept-out"

        /** The libraries, each with the artifact id it is published under. */
        val ARTIFACTS = mapOf(ON_PURPOSE to ON_PURPOSE, RENAMED to "other-name", KEPT_OUT to KEPT_OUT)

        //language=kotlin
        const val PUBLISHED = "publication = TestFixturesPublication.PUBLISHED"

        //language=kotlin
        const val KEEPS_OUT = "publication = TestFixturesPublication.KEPT_OUT"

        //language=kotlin
        val OTHER_ARTIFACT_ID = """
            |mavenPublishing {
            |    coordinates("${LibrarySample.GROUP}", "${ARTIFACTS.getValue(RENAMED)}", "${LibrarySample.VERSION}")
            |}
            |""".trimMargin()

        /** The script of a library with test fixtures and [setting], which publishes to the build's own repository. */
        fun libraryScript(setting: String): String =
            //language=kotlin
            """
            |import com.spartanlabs.build.ExperimentalSpartanBuildApi
            |import com.spartanlabs.build.publishing.TestFixturesPublication
            |
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |    `java-test-fixtures`
            |}
            |
            |group = "${LibrarySample.GROUP}"
            |version = "${LibrarySample.VERSION}"
            |
            |@OptIn(ExperimentalSpartanBuildApi::class)
            |spartanBuild {
            |    repository { url = "${LibrarySample.REPOSITORY_URL}" }
            |    pom { description = "${LibrarySample.DESCRIPTION}" }
            |    apiDocs { footer = "${LibrarySample.FOOTER}" }
            |    testFixtures { $setting }
            |}
            |
            |publishing {
            |    repositories {
            |        maven { name = "own"; url = uri(layout.settingsDirectory.dir("${LibrarySample.OWN_REPOSITORY}")) }
            |    }
            |}
            |""".trimMargin()

        /** The script of a consumer that takes a library in its code, and its test fixtures in its tests. */
        fun consumerScript(artifact: String): String {
            val library = "${LibrarySample.GROUP}:$artifact:${LibrarySample.VERSION}"
            //language=kotlin
            return """
                |plugins { id("org.jetbrains.kotlin.jvm") }
                |
                |dependencies {
                |    implementation("$library")
                |    testImplementation(testFixtures("$library"))
                |    testImplementation(kotlin("test"))
                |}
                |
                |tasks.test { useJUnitPlatform() }
                |""".trimMargin()
        }

        //language=kotlin
        val GREETER = """
            |package sample.library
            |
            |/** Greets. */
            |public class Greeter {
            |    /** Greets [name]. */
            |    public fun greet(name: String): String = "Hello, " + name
            |}
            |""".trimMargin()

        //language=kotlin
        val FIXTURE = """
            |package sample.library
            |
            |/** A greeting in a test. */
            |public class Fixture {
            |    /** What the library says to the consumer. */
            |    public val expected: String = Greeter().greet("consumer")
            |}
            |""".trimMargin()

        //language=kotlin
        val GREETING = """
            |package sample.consumer
            |
            |val greeting: String = sample.library.Greeter().greet("consumer")
            |""".trimMargin()

        //language=kotlin
        val GREETING_TEST = """
            |package sample.consumer
            |
            |import kotlin.test.Test
            |import kotlin.test.assertEquals
            |
            |class GreetingTest {
            |    @Test
            |    fun greets() = assertEquals(sample.library.Fixture().expected, greeting)
            |}
            |""".trimMargin()
    }
}
