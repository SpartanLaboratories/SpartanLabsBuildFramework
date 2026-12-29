package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withFixture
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
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - what a module's files say of its test fixtures, in one build of libraries and Gradle plugin
 * modules: the variants of the module metadata, the POM's optional dependencies, the POM warnings of a plugin module
 * and the pages of the API reference, where the setting is unset, keeps the fixtures out, also set late, or publishes
 * them, also under another artifact id; and the outcome of the test-fixtures check, which passes where the publication
 * does what the setting says, and fails for a variant the script adds and for fixtures there are none of. Published
 * fixtures without KDoc fail the reference and those without a modifier do not compile. Another module of the build
 * compiles its tests against fixtures that are kept out, and against those published under another artifact id. Other
 * builds show that a script that publishes the fixtures without the opt-in does not compile, and what the plugin says
 * at info level of a module that publishes them on purpose.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestFixturesPublicationIntegrationTest {

    //region the builds
    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult
    private lateinit var ofUsers: Map<String, BuildResult>
    private lateinit var withoutOptIn: BuildResult
    private lateinit var atInfoLevel: BuildResult

    @BeforeAll
    fun runTheBuilds() {
        val scripts = LIBRARIES.mapValues { (_, body) -> library(body) } +
            PLUGIN_MODULES.mapValues { (_, body) -> pluginModule(body) } +
            mapOf(
                KEPT_WITHOUT to LibrarySamples.script(PUBLISHED_AS + LibrarySamples.FIXTURES_KEPT_OUT),
                PUBLISHED_WITHOUT to LibrarySamples.script(PUBLISHED_AS + LibrarySamples.FIXTURES_PUBLISHED),
                BROUGHT to LibrarySamples.script(PUBLISHED_AS),
            ) + USERS.entries.associate { (user, library) -> user to userScript(library) }
        val modules = SampleProject.multiProject(PluginSource.Injected, "sample", "", scripts)
        val libraries = scripts.keys - PLUGIN_MODULES.keys - USERS.keys
        val sample = libraries.fold(modules) { build, module -> build.withGreeter(module) }
        val plugins = PLUGIN_MODULES.keys.fold(sample) { build, module -> build.withPluginClass(module) }
        // Where the fixtures are not published on purpose, neither KDoc nor a modifier is asked of them.
        val fixtures = (LIBRARIES + PLUGIN_MODULES).keys.fold(plugins) { build, module ->
            if (module in PLAIN) build.withFixture(module, "class Fixture\n") else build.withFixture(module)
        }
        val users = USERS.keys.fold(fixtures) { build, module ->
            build.withFile("$module/src/test/kotlin/sample/user/FixtureUse.kt", FIXTURE_USE)
        }
        workspace = ProjectWorkspace.create("tf").getOrThrow()
        workspace.write(
            users.withFixture(UNDOCUMENTED, "public class Fixture\n")
                .withFixture(IMPLICIT, "/** A fixture. */\nclass Fixture\n"),
        ).getOrThrow()

        // --continue runs every module's tasks whatever another's do.
        result = NestedBuild(workspace, PluginSource.Injected).run(
            TASK, FIXTURES_COMPILATION,
            "generateMetadataFileForMavenPublication", "generatePomFileForMavenPublication",
            "generateMetadataFileForPluginMavenPublication", "generatePomFileForPluginMavenPublication",
            ":$PUBLISHED:$REFERENCE", ":$PUBLISHED_PLUGIN:$REFERENCE", ":$KEPT:$REFERENCE", ":$UNSET:$REFERENCE",
            ":$UNDOCUMENTED:$REFERENCE",
            "--continue",
        )
        // Each in a build of its own: fixtures that are not found fail a whole build, before it runs a task.
        ofUsers = USERS.keys.associateWith {
            NestedBuild(workspace, PluginSource.Injected).run(":$it:$TEST_COMPILATION")
        }

        val script = LibrarySamples.script(
            LibrarySamples.SETTINGS + LibrarySamples.FIXTURES_PUBLISHED.lines().drop(1).joinToString("\n"),
            LibrarySamples.WITH_TEST_FIXTURES,
        )
        withoutOptIn = ProjectWorkspace.create("to").getOrThrow().use { other ->
            other.write(SampleProject.singleProject(PluginSource.Injected, "sample", script)).getOrThrow()
            NestedBuild(other, PluginSource.Injected).buildAndFail("help")
        }

        val told = mapOf(
            PUBLISHED to library(LibrarySamples.FIXTURES_PUBLISHED),
            PUBLISHED_WITHOUT to scripts.getValue(PUBLISHED_WITHOUT),
            BROUGHT to scripts.getValue(BROUGHT),
        )
        atInfoLevel = ProjectWorkspace.create("ti").getOrThrow().use { other ->
            other.write(SampleProject.multiProject(PluginSource.Injected, "sample", "", told)).getOrThrow()
            NestedBuild(other, PluginSource.Injected).build("help", "--info")
        }
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun library(body: String): String =
        LibrarySamples.script(PUBLISHED_AS + FIXTURES_API + body, LibrarySamples.WITH_TEST_FIXTURES)

    /** The script of a module that publishes nothing and takes the test fixtures of [library] in its tests. */
    private fun userScript(library: String): String =
        LibrarySamples.script(
            CheckSamples.dependency("testImplementation", "testFixtures(project(\":$library\"))"),
            listOf(PluginIds.JVM_LIBRARY),
        )

    private fun pluginModule(body: String): String =
        LibrarySamples.pluginScript(
            PUBLISHED_AS + FIXTURES_API + LibrarySamples.twoPlugins("com.example") + body,
            listOf("java-gradle-plugin", PluginIds.JVM_LIBRARY, "java-test-fixtures", PluginIds.PUBLISHING),
        )
    //endregion

    //region reading the results
    private fun outcome(module: String, task: String = TASK): TaskOutcome? = result.task(":$module:$task")?.outcome

    private fun publication(module: String): String =
        "$module/build/publications/" + if (module in PLUGIN_MODULES) "pluginMaven" else "maven"

    private fun metadata(module: String): ModuleMetadata =
        ModuleMetadata.parse(workspace.resolve("${publication(module)}/module.json")).getOrThrow()

    private fun fixtureVariants(module: String): Set<String> =
        metadata(module).variants.map { it.name }.filter { it.startsWith("testFixtures") }.toSet()

    /** The dependency of the test fixtures in the module's POM, `optional` or not; null where there is none. */
    private fun broughtByPom(module: String): Boolean? =
        PomFile.parse(workspace.resolve("${publication(module)}/pom-default.xml")).getOrThrow().dependencies()
            .singleOrNull { it.artifactId == BROUGHT }?.optional

    /** The line of the check's report, after the words `test fixtures`. */
    private fun report(module: String): String =
        Files.readString(workspace.resolve("$module/build/reports/test-fixtures-publication/$TASK.txt"))
            .trim().removePrefix("test fixtures ")

    private fun referencePages(module: String): List<String> =
        Files.walk(workspace.resolve("$module/build/dokka/html")).use { files ->
            files.map { it.toString().replace('\\', '/') }.filter { it.endsWith(".html") }.toList()
        }

    private fun assertCompiles(user: String) {
        val build = ofUsers.getValue(user)
        assertEquals(TaskOutcome.SUCCESS, build.task(":$user:$TEST_COMPILATION")?.outcome, build.output)
    }

    private fun assertInOutput(text: String) = assertTrue(text in result.output, "$text\nis not in\n${result.output}")
    //endregion

    //region what is published
    @JUnitTest
    fun `unset, both kinds publish their fixtures, and the check is skipped`() {
        assertEquals(EVERY_VARIANT, fixtureVariants(UNSET))
        assertEquals(LIBRARY_VARIANTS, fixtureVariants(UNSET_PLUGIN))
        listOf(UNSET, UNSET_PLUGIN).forEach {
            assertEquals(true, broughtByPom(it), it)
            assertEquals(TaskOutcome.SKIPPED, outcome(it), result.output)
        }
    }

    @JUnitTest
    fun `kept out, no variant is published, the fixtures' library is not in the POM and the check passes`() {
        listOf(KEPT, KEPT_PLUGIN, KEPT_LATE).forEach { module ->
            assertEquals(emptySet(), fixtureVariants(module), module)
            assertEquals(null, broughtByPom(module), module)
            assertEquals(TaskOutcome.SUCCESS, outcome(module), result.output)
        }
        assertEquals("kept out: no variant of test fixtures among 3 variants in 1 metadata file", report(KEPT))
    }

    @JUnitTest
    fun `published, the variants are there, the POM has the fixtures' library as optional and the check passes`() {
        mapOf(PUBLISHED to EVERY_VARIANT, PUBLISHED_PLUGIN to LIBRARY_VARIANTS).forEach { (module, variants) ->
            assertEquals(variants, fixtureVariants(module), module)
            assertEquals(true, broughtByPom(module), module)
            assertEquals(TaskOutcome.SUCCESS, outcome(module), result.output)
        }
        assertEquals("published: 3 variants of test fixtures among 6 variants in 1 metadata file", report(PUBLISHED))
    }

    @JUnitTest
    fun `published under another artifact id, each variant also carries the capability of that id`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(RENAMED), result.output)
        EVERY_VARIANT.forEach {
            assertEquals(
                setOf("com.example:$RENAMED-test-fixtures:1.0", "com.example:other-test-fixtures:1.0"),
                metadata(RENAMED).variant(it).getOrThrow().capabilities.toSet(),
                it,
            )
        }
    }

    @JUnitTest
    fun `the POM warnings of a plugin module's fixtures are gone where it publishes them on purpose`() {
        assertInOutput("Declares capability com.example:$UNSET_PLUGIN-test-fixtures:1.0 which cannot be mapped")
        listOf(PUBLISHED_PLUGIN, KEPT_PLUGIN).forEach {
            assertFalse("Declares capability com.example:$it-test-fixtures" in result.output, result.output)
        }
    }
    //endregion

    //region inside the build
    @JUnitTest
    fun `another module of the build compiles its tests against fixtures that are kept out`() {
        assertCompiles(USER_OF_KEPT)
    }

    @JUnitTest
    fun `another module of the build finds fixtures published under another artifact id by their project`() {
        assertCompiles(USER_OF_RENAMED)
    }

    @JUnitTest
    fun `the plugin says at info level which module publishes its fixtures on purpose, and of none without fixtures`() {
        val output = atInfoLevel.output
        val told = output.lines().filter { it.endsWith(" publishes its test fixtures on purpose") }

        assertEquals(listOf("spartanBuild: :$PUBLISHED publishes its test fixtures on purpose"), told, output)
        // The module without fixtures was configured too.
        assertTrue(output.lines().any { it.endsWith(" applied in :$PUBLISHED_WITHOUT") }, output)
    }
    //endregion

    //region the check's failures
    @JUnitTest
    fun `without test fixtures KEPT_OUT passes and PUBLISHED fails`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(KEPT_WITHOUT), result.output)
        assertEquals(TaskOutcome.FAILED, outcome(PUBLISHED_WITHOUT), result.output)
        assertInOutput(
            "> :$PUBLISHED_WITHOUT:$TASK: the module publishes no test fixtures, although " +
                "spartanBuild.testFixtures.publication is PUBLISHED:",
        )
        assertInOutput("- no variant a consumer's tests can use among 3 variants in 1 metadata file")
    }

    @JUnitTest
    fun `variants of test fixtures that the script adds to a module that keeps them out are named`() {
        assertEquals(TaskOutcome.FAILED, outcome(ADDED), result.output)
        assertInOutput(
            "> :$ADDED:$TASK: the module publishes test fixtures, which spartanBuild.testFixtures.publication " +
                "keeps out:",
        )
        assertInOutput("- maven/module.json: variant 'testFixturesExtraElements' is named after the test fixtures")
        assertInOutput(
            "- maven/module.json: variant 'fakesApiElements' carries the capability com.example:$ADDED-test-fixtures",
        )
        assertFalse("variant 'testFixturesApiElements'" in result.output, result.output)
    }
    //endregion

    //region the reference, the explicit API mode and the opt-in
    @JUnitTest
    fun `the reference has the pages of fixtures published on purpose, in both kinds, and of no others`() {
        listOf(PUBLISHED, PUBLISHED_PLUGIN).forEach { module ->
            assertTrue(referencePages(module).any { "/sample/-fixture/" in it }, "$module: ${referencePages(module)}")
        }
        listOf(KEPT, UNSET).forEach { module ->
            assertTrue(referencePages(module).any { "/sample/-greeter/" in it }, "$module: ${referencePages(module)}")
            assertTrue(referencePages(module).none { "-fixture" in it }, "$module: ${referencePages(module)}")
        }
    }

    @JUnitTest
    fun `published fixtures without KDoc fail the reference`() {
        assertEquals(TaskOutcome.SUCCESS, outcome(UNDOCUMENTED), result.output)
        assertEquals(TaskOutcome.FAILED, outcome(UNDOCUMENTED, REFERENCE), result.output)
        assertInOutput("Undocumented: sample/Fixture")
    }

    @JUnitTest
    fun `published fixtures without a modifier do not compile, and others do`() {
        assertEquals(TaskOutcome.FAILED, outcome(IMPLICIT, FIXTURES_COMPILATION), result.output)
        assertInOutput("Visibility must be specified in explicit API mode.")
        PLAIN.forEach { assertEquals(TaskOutcome.SUCCESS, outcome(it, FIXTURES_COMPILATION), result.output) }
    }

    @JUnitTest
    fun `a script that publishes the fixtures without the opt-in does not compile`() {
        assertTrue("Script compilation error" in withoutOptIn.output, withoutOptIn.output)
        assertTrue("This is experimental: it may change in a minor release" in withoutOptIn.output, withoutOptIn.output)
    }
    //endregion

    private companion object {
        const val TASK = "verifyTestFixturesPublication"
        const val FIXTURES_COMPILATION = "compileTestFixturesKotlin"
        const val TEST_COMPILATION = "compileTestKotlin"
        const val REFERENCE = "dokkaGeneratePublicationHtml"

        const val UNSET = "unset"
        const val KEPT = "kept"
        const val KEPT_LATE = "kept-late"
        const val PUBLISHED = "published"
        const val RENAMED = "renamed"
        const val ADDED = "added"
        const val UNDOCUMENTED = "undocumented"
        const val IMPLICIT = "implicit"
        const val UNSET_PLUGIN = "unset-plugin"
        const val KEPT_PLUGIN = "kept-plugin"
        const val PUBLISHED_PLUGIN = "published-plugin"
        const val KEPT_WITHOUT = "kept-without"
        const val PUBLISHED_WITHOUT = "published-without"

        const val USER_OF_KEPT = "user-of-kept"
        const val USER_OF_RENAMED = "user-of-renamed"

        /** The modules whose tests use the test fixtures of another module of the build, each with that module. */
        val USERS = mapOf(USER_OF_KEPT to KEPT, USER_OF_RENAMED to RENAMED)

        /** A test source that uses the test fixtures of another module. */
        //language=kotlin
        val FIXTURE_USE = """
            |package sample.user
            |
            |class FixtureUse {
            |    val fixture: Any = sample.Fixture()
            |}
            |""".trimMargin()

        /** The module whose library the test fixtures of the others bring. */
        const val BROUGHT = "brought"

        val LIBRARY_VARIANTS = setOf("testFixturesApiElements", "testFixturesRuntimeElements")
        val EVERY_VARIANT = LIBRARY_VARIANTS + "testFixturesSourcesElements"

        /** The coordinates and settings of every module. */
        val PUBLISHED_AS = LibrarySamples.published("1.0")

        //language=kotlin
        val FIXTURES_API = CheckSamples.dependency("testFixturesApi", """project(":$BROUGHT")""")

        /** Other coordinates, of which the artifact id is not the project's name. */
        //language=kotlin
        const val OTHER_ARTIFACT = """mavenPublishing { coordinates("com.example", "other", "1.0") }""" + "\n"

        /** Two variants of the script's own: one by the name of test fixtures, one by their capability. */
        //language=kotlin
        val VARIANTS_OF_THE_SCRIPT = """
            |listOf("testFixturesExtraElements", "fakesApiElements").forEach { name ->
            |    val elements = configurations.create(name) {
            |        isCanBeConsumed = true
            |        isCanBeResolved = false
            |        attributes { attribute(Usage.USAGE_ATTRIBUTE, objects.named(Usage.JAVA_API)) }
            |        val feature = if (name.startsWith("fakes")) "$ADDED-test-fixtures" else "$ADDED-extra"
            |        outgoing.capability("com.example:" + feature + ":1.0")
            |    }
            |    (components["java"] as AdhocComponentWithVariants).addVariantsFromConfiguration(elements) { }
            |}
            |""".trimMargin()

        /** The libraries with test fixtures, each with what its script adds to the settings. */
        val LIBRARIES = mapOf(
            UNSET to "",
            KEPT to LibrarySamples.FIXTURES_KEPT_OUT,
            KEPT_LATE to "afterEvaluate {\n${LibrarySamples.FIXTURES_KEPT_OUT}}\n",
            PUBLISHED to LibrarySamples.FIXTURES_PUBLISHED,
            RENAMED to LibrarySamples.FIXTURES_PUBLISHED + OTHER_ARTIFACT,
            ADDED to LibrarySamples.FIXTURES_KEPT_OUT + VARIANTS_OF_THE_SCRIPT,
            UNDOCUMENTED to LibrarySamples.FIXTURES_PUBLISHED,
            IMPLICIT to LibrarySamples.FIXTURES_PUBLISHED,
        )

        /** The Gradle plugin modules with test fixtures, each with what its script adds to the settings. */
        val PLUGIN_MODULES = mapOf(
            UNSET_PLUGIN to "",
            KEPT_PLUGIN to LibrarySamples.FIXTURES_KEPT_OUT,
            PUBLISHED_PLUGIN to LibrarySamples.FIXTURES_PUBLISHED,
        )

        /** The modules whose fixtures have neither KDoc nor a modifier. */
        val PLAIN = listOf(UNSET, KEPT)
    }
}
