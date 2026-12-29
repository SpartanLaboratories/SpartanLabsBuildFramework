package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.publishing.JAVA_GRADLE_PLUGIN
import com.spartanlabs.build.publishing.TEST_FIXTURES_PLUGIN
import com.spartanlabs.build.publishing.TestFixturesPublication
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.declarePlugin
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.inMemoryPluginModule
import com.spartanlabs.testing.support.publishing.publishedVariants
import com.spartanlabs.testing.support.publishing.testFixturesSettings
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.Project
import org.gradle.api.ProjectConfigurationException
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.parameters.DokkaSourceSetSpec
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.tasks.KotlinCompile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what an evaluated in-memory module publishes of its test fixtures, a library and a Gradle plugin
 * module in every order of their plugins: every variant while the setting is unset or publishes them, and none where it
 * keeps them out, also where the script applies `java-test-fixtures` or sets the value in an `afterEvaluate` of its
 * own. The setting is final once the module's artifacts are read or its `afterEvaluate` actions have run. Published on
 * purpose, the fixtures are in the API reference, compile in the explicit API mode of the module's own code, each
 * unless the script says otherwise, and carry the capability of the coordinates the module is published under where
 * those are not the project's; Gradle refuses that capability where the artifacts are read before. Any other module
 * goes on as it does without the setting: a mode its script chose for the fixtures stands, and so does an early reading
 * of its artifacts.
 */
@OptIn(ExperimentalSpartanBuildApi::class)
class TestFixturesPublicationComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    // The two a consumer's tests can use, which are all a Gradle plugin module has.
    private val libraryVariants = setOf("testFixturesApiElements", "testFixturesRuntimeElements")

    private val everyVariant = libraryVariants + "testFixturesSourcesElements"

    private val libraryPlugins = listOf(PluginIds.KOTLIN_JVM, TEST_FIXTURES_PLUGIN, PluginIds.PUBLISHING)

    private val pluginModulePlugins = libraryPlugins + JAVA_GRADLE_PLUGIN

    // Numbers the modules of a test, each in a directory of its own.
    private var modules = 0

    /** A module with [plugins], applied in their order; a Gradle plugin module declares a plugin. */
    private fun module(plugins: List<String>): Project =
        inMemoryProject(directory.resolve("${modules++}"), *plugins.toTypedArray()).also { project ->
            if (JAVA_GRADLE_PLUGIN in plugins) project.declarePlugin("greeting")
        }

    /** A module with [plugins] in every order, not evaluated. */
    private fun inEveryOrder(plugins: List<String>): Sequence<Pair<Project, String>> =
        permutations(plugins).asSequence().map { module(it) to "$it" }

    private fun <T> permutations(items: List<T>): List<List<T>> =
        if (items.isEmpty()) {
            listOf(emptyList())
        } else {
            items.flatMap { first -> permutations(items - first).map { listOf(first) + it } }
        }

    /** The variants of the test fixtures the module publishes; it is evaluated and publishes its own variants too. */
    private fun Project.publishedFixtures(): Set<String> {
        val variants = evaluated().publishedVariants()
        assertTrue(variants.containsAll(setOf("apiElements", "runtimeElements")), "$variants")
        return variants.filter { it.startsWith("testFixtures") }.toSet()
    }

    private fun Project.keepOut() = testFixturesSettings.publication.set(TestFixturesPublication.KEPT_OUT)

    private fun Project.publish() = testFixturesSettings.publication.set(TestFixturesPublication.PUBLISHED)

    /** A module without test fixtures whose script applies them in an `afterEvaluate`, before the plugin's or after. */
    private fun appliedLate(plugins: List<String>, beforeThePlugin: Boolean): Project {
        val others = plugins - TEST_FIXTURES_PLUGIN - PluginIds.PUBLISHING
        val apply: (Project) -> Unit = { it.pluginManager.apply(TEST_FIXTURES_PLUGIN) }
        return module(others).also { project ->
            if (beforeThePlugin) project.afterEvaluate(apply)
            project.pluginManager.apply(PluginIds.PUBLISHING)
            if (!beforeThePlugin) project.afterEvaluate(apply)
        }
    }

    // Gradle takes no change of what a module publishes once something has read the artifacts of its publications.
    private fun Project.readTheArtifacts() = mavenPublications.forEach { it.artifacts.size }

    /** A library with test fixtures whose `afterEvaluate`, before the plugin's, chooses its jars and reads them. */
    private fun readBeforeThePlugin(): Project =
        module(libraryPlugins - PluginIds.PUBLISHING + PluginIds.MAVEN_PUBLISH_BASE).also { project ->
            project.afterEvaluate {
                it.extensions.getByType(MavenPublishBaseExtension::class.java)
                    .configure(KotlinJvm(JavadocJar.Empty(), SourcesJar.Sources()))
                it.readTheArtifacts()
            }
            project.pluginManager.apply(PluginIds.PUBLISHING)
        }

    /** Evaluates the module, which fails for one cause, and gives that cause's message. */
    private fun Project.refusal(): String =
        assertFailsWith<ProjectConfigurationException> { evaluated() }.causes.single().message.orEmpty()

    /** Checks a module of each kind whose script applies the fixtures late, set up by [configure]. */
    private fun forEachAppliedLate(configure: Project.() -> Unit, assertion: (Project, Set<String>, String) -> Unit) {
        listOf(libraryPlugins to everyVariant, pluginModulePlugins to libraryVariants).forEach { (plugins, variants) ->
            listOf(true, false).forEach { before ->
                assertion(appliedLate(plugins, before).apply(configure), variants, "$plugins, before: $before")
            }
        }
    }
    //endregion

    //region the variants
    @JUnitTest
    fun `unset, a library publishes the three variants of its fixtures and a plugin module two`() {
        inEveryOrder(libraryPlugins).forEach { (project, plugins) ->
            assertEquals(everyVariant, project.publishedFixtures(), plugins)
        }
        inEveryOrder(pluginModulePlugins).forEach { (project, plugins) ->
            assertEquals(libraryVariants, project.publishedFixtures(), plugins)
        }
    }

    @JUnitTest
    fun `kept out, neither kind publishes a variant of its fixtures`() {
        (inEveryOrder(libraryPlugins) + inEveryOrder(pluginModulePlugins)).forEach { (project, plugins) ->
            project.keepOut()

            assertEquals(emptySet(), project.publishedFixtures(), plugins)
        }
    }

    @JUnitTest
    fun `published, each kind publishes the variants it publishes unset`() {
        inEveryOrder(libraryPlugins).forEach { (project, plugins) ->
            project.publish()
            assertEquals(everyVariant, project.publishedFixtures(), plugins)
        }
        inEveryOrder(pluginModulePlugins).forEach { (project, plugins) ->
            project.publish()
            assertEquals(libraryVariants, project.publishedFixtures(), plugins)
        }
    }

    @JUnitTest
    fun `fixtures the script applies in an afterEvaluate are kept out, and published while unset`() {
        forEachAppliedLate({ keepOut() }) { project, _, case ->
            assertEquals(emptySet(), project.publishedFixtures(), case)
        }
        forEachAppliedLate({}) { project, variants, case ->
            assertEquals(variants, project.publishedFixtures(), case)
        }
    }

    @JUnitTest
    fun `fixtures the script applies in an afterEvaluate are published on purpose as any others are`() {
        val configure: Project.() -> Unit = {
            publish()
            explicitApi(ExplicitApiMode.Strict)
            coordinates("org.other", "own")
        }
        forEachAppliedLate(configure) { project, variants, case ->
            assertEquals(variants, project.publishedFixtures(), case)
            assertEquals(false, project.fixturesReference.suppress.get(), case)
            assertEquals(ExplicitApiMode.Strict, project.fixturesCompilation.explicitApiMode.get(), case)
            variants.forEach {
                assertTrue("org.other:own-test-fixtures:1.0.3" in project.capabilities(it), "$case: $it")
            }
        }
    }

    @JUnitTest
    fun `a module without test fixtures publishes the same with the setting and without`() {
        val plugins = libraryPlugins - TEST_FIXTURES_PLUGIN
        val unset = module(plugins).evaluated().publishedVariants()

        assertEquals(unset, module(plugins).also { it.keepOut() }.evaluated().publishedVariants())
        assertEquals(unset, module(plugins).also { it.publish() }.evaluated().publishedVariants())
    }

    @JUnitTest
    fun `a value the script sets in an afterEvaluate counts, also where a later one reads the artifacts`() {
        listOf(libraryPlugins, pluginModulePlugins).forEach { plugins ->
            val project = module(plugins)
            project.afterEvaluate { it.keepOut() }
            project.afterEvaluate { it.readTheArtifacts() }

            assertEquals(emptySet(), project.publishedFixtures(), "$plugins")
        }
    }

    @JUnitTest
    fun `a value the script sets after something has read the artifacts is refused`() {
        val project = module(libraryPlugins)
        project.afterEvaluate { it.readTheArtifacts() }
        project.afterEvaluate { it.keepOut() }

        assertEquals(FINAL_VALUE, project.refusal())
    }

    @JUnitTest
    fun `a module whose artifacts are read before the plugin's turn publishes its fixtures, or is told`() {
        val unset = readBeforeThePlugin()
        val published = readBeforeThePlugin().also { it.publish() }
        val keptOut = readBeforeThePlugin().also { it.keepOut() }

        assertEquals(everyVariant, unset.publishedFixtures())
        assertEquals(everyVariant, published.publishedFixtures())
        assertTrue(METADATA_REFUSAL in keptOut.refusal())
    }

    @JUnitTest
    fun `a module whose artifacts are read before the plugin's turn is told where a later action keeps them out`() {
        val project = readBeforeThePlugin()
        project.afterEvaluate { it.keepOut() }

        assertTrue(METADATA_REFUSAL in project.refusal())
    }

    @JUnitTest
    fun `a value set after the plugin has read the setting is refused, with test fixtures and without`() {
        listOf(libraryPlugins, libraryPlugins - TEST_FIXTURES_PLUGIN).forEach { plugins ->
            listOf<Project.() -> Unit>({}, { keepOut() }, { publish() }).forEach { configure ->
                val project = module(plugins).apply(configure).evaluated()

                val failure = assertFailsWith<IllegalStateException>("$plugins") { project.keepOut() }

                assertEquals(FINAL_VALUE, failure.message)
            }
        }
    }
    //endregion

    //region the API reference
    private val Project.fixturesReference: DokkaSourceSetSpec
        get() = extensions.getByType(DokkaExtension::class.java).dokkaSourceSets.getByName("testFixtures")

    @JUnitTest
    fun `the fixtures are in the reference where they are published on purpose, and nowhere else`() {
        (inEveryOrder(libraryPlugins) + inEveryOrder(pluginModulePlugins)).forEach { (project, plugins) ->
            project.publish()
            assertEquals(false, project.evaluated().fixturesReference.suppress.get(), plugins)
        }
        listOf<Project.() -> Unit>({}, { keepOut() }).forEach { configure ->
            assertEquals(true, module(libraryPlugins).apply(configure).evaluated().fixturesReference.suppress.get())
        }
    }

    @JUnitTest
    fun `a script takes published fixtures out of the reference in Dokka's own settings`() {
        val project = module(libraryPlugins).also { it.publish() }
        project.fixturesReference.suppress.set(true)

        assertEquals(true, project.evaluated().fixturesReference.suppress.get())
    }
    //endregion

    //region the explicit API mode
    private val Project.fixturesCompilation: KotlinCompile
        get() = tasks.getByName("compileTestFixturesKotlin") as KotlinCompile

    private fun Project.explicitApi(mode: ExplicitApiMode?) {
        extensions.getByType(KotlinJvmProjectExtension::class.java).explicitApi = mode
    }

    // The mode a script sets on the compile task of the fixtures, whether Gradle has made the task or not.
    private fun Project.fixturesMode(mode: ExplicitApiMode) {
        tasks.named("compileTestFixturesKotlin", KotlinCompile::class.java) { it.explicitApiMode.set(mode) }
    }

    /** Has Gradle make the compile task of the fixtures now, as a script's `tasks.all { }` does. */
    private fun Project.makeTheCompilation() {
        fixturesCompilation
    }

    @JUnitTest
    fun `published fixtures compile in the explicit API mode of the module's own code`() {
        (inEveryOrder(libraryPlugins) + inEveryOrder(pluginModulePlugins)).forEach { (project, plugins) ->
            project.publish()
            project.explicitApi(ExplicitApiMode.Strict)

            assertEquals(ExplicitApiMode.Strict, project.evaluated().fixturesCompilation.explicitApiMode.get(), plugins)
        }
        listOf(ExplicitApiMode.Warning to ExplicitApiMode.Warning, null to ExplicitApiMode.Disabled)
            .forEach { (own, expected) ->
                val project = module(libraryPlugins).also { it.publish() }
                project.explicitApi(own)

                assertEquals(expected, project.evaluated().fixturesCompilation.explicitApiMode.get(), "$own")
            }
    }

    @JUnitTest
    fun `fixtures that are kept out or not spoken of compile in no explicit API mode`() {
        listOf<Project.() -> Unit>({}, { keepOut() }).forEach { configure ->
            val project = module(libraryPlugins).apply(configure)
            project.explicitApi(ExplicitApiMode.Strict)

            assertEquals(ExplicitApiMode.Disabled, project.evaluated().fixturesCompilation.explicitApiMode.get())
        }
    }

    @JUnitTest
    fun `a mode chosen before the plugin was applied stands where fixtures are kept out or not spoken of`() {
        listOf(libraryPlugins, pluginModulePlugins).forEach { plugins ->
            listOf<Project.() -> Unit>({}, { keepOut() }, { makeTheCompilation() }).forEach { configure ->
                val project = module(plugins - PluginIds.PUBLISHING)
                project.fixturesMode(ExplicitApiMode.Strict)
                project.pluginManager.apply(PluginIds.PUBLISHING)
                project.configure()

                val mode = project.evaluated().fixturesCompilation.explicitApiMode.get()
                assertEquals(ExplicitApiMode.Strict, mode, "$plugins")
            }
        }
    }

    @JUnitTest
    fun `published fixtures whose compile task is made before the setting is given follow the module's mode too`() {
        listOf<Project.() -> Unit>({ publish() }, { afterEvaluate { it.publish() } }).forEach { configure ->
            val project = module(libraryPlugins)
            project.explicitApi(ExplicitApiMode.Strict)
            project.makeTheCompilation()
            project.configure()

            assertEquals(ExplicitApiMode.Strict, project.evaluated().fixturesCompilation.explicitApiMode.get())
        }
    }

    @JUnitTest
    fun `a mode chosen before the plugin was applied is replaced by the module's where fixtures are published`() {
        val project = module(libraryPlugins - PluginIds.PUBLISHING)
        project.explicitApi(ExplicitApiMode.Strict)
        project.fixturesMode(ExplicitApiMode.Disabled)
        project.pluginManager.apply(PluginIds.PUBLISHING)
        project.publish()

        assertEquals(ExplicitApiMode.Strict, project.evaluated().fixturesCompilation.explicitApiMode.get())
    }

    @JUnitTest
    fun `published fixtures that an afterEvaluate keeps out after all compile in no explicit API mode`() {
        val project = module(libraryPlugins)
        project.explicitApi(ExplicitApiMode.Strict)
        project.publish()
        project.makeTheCompilation()
        project.afterEvaluate { it.keepOut() }

        assertEquals(ExplicitApiMode.Disabled, project.evaluated().fixturesCompilation.explicitApiMode.get())
    }

    @JUnitTest
    fun `a mode the script sets on the compile task of published fixtures wins`() {
        listOf<Project.() -> Unit>(
            {
                publish()
                fixturesMode(ExplicitApiMode.Disabled)
            },
            {
                makeTheCompilation()
                publish()
                afterEvaluate { it.fixturesMode(ExplicitApiMode.Disabled) }
            },
        ).forEach { configure ->
            val project = module(libraryPlugins)
            project.explicitApi(ExplicitApiMode.Strict)
            project.configure()

            assertEquals(ExplicitApiMode.Disabled, project.evaluated().fixturesCompilation.explicitApiMode.get())
        }
    }
    //endregion

    //region the coordinates
    /** A library and a Gradle plugin module with test fixtures published on purpose, not evaluated. */
    private fun publishedOfEachKind(): List<Pair<Project, Set<String>>> =
        listOf(
            inMemoryLibrary(directory.resolve("library")) to everyVariant,
            inMemoryPluginModule(directory.resolve("plugin")) to libraryVariants,
        ).onEach { (project, _) ->
            project.pluginManager.apply(TEST_FIXTURES_PLUGIN)
            project.publish()
            project.group = "com.example"
            project.version = "1.0.0"
        }

    private fun Project.coordinates(group: String, artifact: String) =
        extensions.getByType(MavenPublishBaseExtension::class.java).coordinates(group, artifact, "1.0.3")

    /** The capabilities of a variant, in their order, each as `group:name:version`. */
    private fun Project.capabilities(variant: String): List<String> =
        configurations.getByName(variant).outgoing.capabilities.map { "${it.group}:${it.name}:${it.version}" }

    @JUnitTest
    fun `each variant of published fixtures also carries the capability of other coordinates the module has`() {
        publishedOfEachKind().forEach { (project, variants) ->
            project.coordinates("org.other", "own")
            project.evaluated()

            variants.forEach { variant ->
                val capabilities = project.capabilities(variant)
                assertEquals(2, capabilities.size, "$variant: $capabilities")
                assertTrue("org.other:own-test-fixtures:1.0.3" in capabilities, "$variant: $capabilities")
                val ofTheProject = capabilities.filter { ":${project.name}-test-fixtures:" in it }
                assertEquals(1, ofTheProject.size, "$variant: $capabilities")
            }
        }
    }

    @JUnitTest
    fun `coordinates that differ from the project's in the group alone are other coordinates`() {
        publishedOfEachKind().forEach { (project, variants) ->
            project.coordinates("org.other", project.name)
            project.evaluated()

            variants.forEach { variant ->
                val capabilities = project.capabilities(variant)
                assertTrue("org.other:${project.name}-test-fixtures:1.0.3" in capabilities, "$variant: $capabilities")
            }
        }
    }

    @JUnitTest
    fun `other coordinates are refused where an afterEvaluate reads the artifacts of the publication`() {
        val project = module(libraryPlugins)
        project.publish()
        project.coordinates("org.other", "own")
        project.afterEvaluate { it.readTheArtifacts() }

        val refusal = project.refusal()

        assertTrue("Cannot declare capability 'org.other:own-test-fixtures:1.0.3'" in refusal, refusal)
        assertTrue("was published as a variant" in refusal, refusal)
    }

    @JUnitTest
    fun `coordinates the script states in an afterEvaluate count too`() {
        publishedOfEachKind().forEach { (project, variants) ->
            project.afterEvaluate { it.coordinates("com.example", "late") }
            project.evaluated()

            variants.forEach { variant ->
                assertTrue("com.example:late-test-fixtures:1.0.3" in project.capabilities(variant), variant)
            }
        }
    }

    @JUnitTest
    fun `a capability the script has added itself is not doubled`() {
        publishedOfEachKind().forEach { (project, variants) ->
            project.coordinates("org.other", "own")
            libraryVariants.forEach {
                project.configurations.getByName(it).outgoing.capability("org.other:own-test-fixtures:1.0.3")
            }
            project.evaluated()

            variants.forEach { assertEquals(2, project.capabilities(it).size, "$it: ${project.capabilities(it)}") }
        }
    }

    @JUnitTest
    fun `at the project's own coordinates no capability is added`() {
        publishedOfEachKind().forEach { (project, variants) ->
            project.evaluated()

            variants.forEach {
                assertEquals(listOf("com.example:${project.name}-test-fixtures:1.0.0"), project.capabilities(it), it)
            }
        }
    }

    @JUnitTest
    fun `fixtures that are kept out or not spoken of carry no capability of other coordinates`() {
        listOf<Project.() -> Unit>({}, { keepOut() }).forEach { configure ->
            val project = module(libraryPlugins).apply(configure)
            project.coordinates("org.other", "own")
            project.evaluated()

            libraryVariants.forEach {
                assertTrue(project.capabilities(it).none { name -> "own-test-fixtures" in name }, it)
            }
        }
    }
    //endregion

    private companion object {
        /** Gradle's refusal of a value set once the setting is final. */
        const val FINAL_VALUE =
            "The value for extension 'testFixtures' property 'publication' is final and cannot be changed any further."

        /** What Gradle's refusal to change what a module publishes says, once its artifacts have been read. */
        const val METADATA_REFUSAL = "can't be modified after an eagerly populated publication"
    }
}
