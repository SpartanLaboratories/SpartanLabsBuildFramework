package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.publishing.KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH
import com.spartanlabs.build.publishing.TEST_FIXTURES_PLUGIN
import com.spartanlabs.build.publishing.TestFixturesPublication
import com.spartanlabs.build.publishing.VERIFY_JAVA_FLOOR
import com.spartanlabs.build.publishing.VERIFY_KOTLIN_FLOOR
import com.spartanlabs.build.publishing.VERIFY_NO_LOGGING_BACKEND
import com.spartanlabs.testing.support.publishing.checksSettings
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.inMemoryPluginModule
import com.spartanlabs.testing.support.publishing.spartanBuild
import com.spartanlabs.testing.support.publishing.testFixturesSettings
import com.spartanlabs.testing.support.publishing.trueFromValueSource
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.attributes.LibraryElements
import org.gradle.api.attributes.Usage
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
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
 * Component tests - what the two floors' checks and the logging-backend check take of the test fixtures of an evaluated
 * in-memory module: the tasks that build the fixtures' jar and their libraries while the fixtures are published on
 * purpose, with constants and with value sources, and neither while the setting is unset, while it keeps them out and
 * while the check's own switch is off; and the configuration the Kotlin-floor check resolves for them.
 */
@OptIn(ExperimentalSpartanBuildApi::class)
class TestFixturesChecksComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    // Numbers the modules of a test, each in a directory of its own.
    private var modules = 0

    /**
     * A module with a Kotlin floor and test fixtures, whose `api` dependency is a file that a task of the module
     * builds. It is not evaluated.
     */
    private fun module(
        create: (File) -> Project = ::inMemoryLibrary,
        configure: Project.() -> Unit = {},
    ): Project =
        create(directory.resolve("${modules++}")).also { project ->
            project.pluginManager.apply(TEST_FIXTURES_PLUGIN)
            val make = project.tasks.register(MAKE_LIBRARY)
            project.dependencies.add("testFixturesApi", project.files("library.jar").builtBy(make))
            project.spartanBuild.kotlinFloor.set("2.3.0")
            project.configure()
        }

    private fun Project.publish() = testFixturesSettings.publication.set(TestFixturesPublication.PUBLISHED)

    /** Which of the tasks that build the fixtures' jar and their library a check depends on. */
    private fun Project.fixturesBuiltFor(check: String): Set<String> =
        dependenciesOf(check) intersect setOf(FIXTURES_JAR, MAKE_LIBRARY)

    private fun assertReadsTheFixtures(project: Project) {
        project.evaluated()
        listOf(VERIFY_JAVA_FLOOR, VERIFY_KOTLIN_FLOOR).forEach {
            assertEquals(setOf(FIXTURES_JAR, MAKE_LIBRARY), project.fixturesBuiltFor(it), it)
        }
        // The jar of the fixtures is not scanned for a backend, as the module's own is not.
        assertEquals(setOf(MAKE_LIBRARY), project.fixturesBuiltFor(VERIFY_NO_LOGGING_BACKEND))
    }
    //endregion

    //region what each check builds
    @JUnitTest
    fun `published on purpose, the three checks build what they read of the fixtures, in both kinds`() {
        listOf<(File) -> Project>(::inMemoryLibrary, { inMemoryPluginModule(it) }).forEach { create ->
            assertReadsTheFixtures(module(create) { publish() })
        }
    }

    @JUnitTest
    fun `the three checks build it also where value sources give the settings`() {
        assertReadsTheFixtures(
            module {
                testFixturesSettings.publication.set(trueFromValueSource().map { TestFixturesPublication.PUBLISHED })
                spartanBuild.kotlinFloor.set(trueFromValueSource().map { "2.3.0" })
                checksSettings().loggingBackend { it.enabled.set(trueFromValueSource()) }
            },
        )
    }

    @JUnitTest
    fun `the three checks build it also where the script applies the fixtures in an afterEvaluate`() {
        val project = inMemoryLibrary(directory)
        project.spartanBuild.kotlinFloor.set("2.3.0")
        project.publish()
        project.afterEvaluate {
            it.pluginManager.apply(TEST_FIXTURES_PLUGIN)
            it.dependencies.add("testFixturesApi", it.files("library.jar").builtBy(it.tasks.register(MAKE_LIBRARY)))
        }

        assertReadsTheFixtures(project)
    }

    @JUnitTest
    fun `unset or kept out, no check builds anything of the fixtures`() {
        listOf<Project.() -> Unit>(
            {},
            { testFixturesSettings.publication.set(TestFixturesPublication.KEPT_OUT) },
        ).forEach { configure ->
            val project = module(configure = configure).evaluated()

            listOf(VERIFY_JAVA_FLOOR, VERIFY_KOTLIN_FLOOR, VERIFY_NO_LOGGING_BACKEND).forEach {
                assertEquals(emptySet(), project.fixturesBuiltFor(it), it)
            }
        }
    }

    @JUnitTest
    fun `while its own switch is off a check builds nothing of published fixtures`() {
        val project = module {
            publish()
            spartanBuild.kotlinFloor.unset()
            checksSettings().loggingBackend { it.enabled.set(false) }
        }.evaluated()

        assertEquals(emptySet(), project.dependenciesOf(VERIFY_KOTLIN_FLOOR))
        assertEquals(emptySet(), project.dependenciesOf(VERIFY_NO_LOGGING_BACKEND))
        assertEquals(setOf(FIXTURES_JAR, MAKE_LIBRARY), project.fixturesBuiltFor(VERIFY_JAVA_FLOOR))
    }
    //endregion

    //region the class path of the Kotlin-floor check
    @JUnitTest
    fun `what a consumer's tests compile against is resolved as the fixtures' compile class path is, to jars`() {
        val project = module().evaluated()
        val classPath = project.configurations.getByName(KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH)

        assertEquals(
            setOf("testFixturesApi", "testFixturesCompileOnlyApi"),
            classPath.extendsFrom.map { it.name }.toSet(),
        )
        assertTrue(classPath.isCanBeResolved)
        assertFalse(classPath.isCanBeConsumed)
        val attributes = classPath.attributes
        val compile = project.configurations.getByName("testFixturesCompileClasspath").attributes
        assertEquals(compile.keySet() + LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE, attributes.keySet())
        assertEquals(Usage.JAVA_API, attributes.getAttribute(Usage.USAGE_ATTRIBUTE)?.name)
        val elements = attributes.getAttribute(LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE)
        assertEquals(LibraryElements.JAR, elements?.name)
        (compile.keySet() - LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE).forEach {
            assertEquals(compile.getAttribute(it), attributes.getAttribute(it), it.name)
        }
    }

    @JUnitTest
    fun `a module without test fixtures has no such class path`() {
        assertFalse(KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH in inMemoryLibrary(directory).evaluated().configurations.names)
    }
    //endregion

    private companion object {
        const val FIXTURES_JAR = "testFixturesJar"
        const val MAKE_LIBRARY = "makeLibrary"
    }
}
