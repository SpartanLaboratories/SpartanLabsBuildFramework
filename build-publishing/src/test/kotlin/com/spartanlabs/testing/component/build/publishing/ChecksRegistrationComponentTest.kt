package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.VERIFY_JAVA_FLOOR
import com.spartanlabs.build.publishing.VERIFY_NO_LOGGING_BACKEND
import com.spartanlabs.build.publishing.VERIFY_RELEASABLE_METADATA
import com.spartanlabs.build.publishing.VERIFY_UMBRELLA_JAVADOC_JAR
import com.spartanlabs.build.publishing.VERIFY_UMBRELLA_SOURCES_JAR
import com.spartanlabs.build.publishing.VerifyJavaFloor
import com.spartanlabs.build.publishing.VerifyNoLoggingBackend
import com.spartanlabs.build.publishing.VerifyReleasableMetadata
import com.spartanlabs.build.publishing.VerifyUmbrellaJavadocJar
import com.spartanlabs.build.publishing.VerifyUmbrellaSourcesJar
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.checksSettings
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.skipReason
import com.spartanlabs.testing.support.publishing.spartanBuild
import com.spartanlabs.testing.support.publishing.trueFromValueSource
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.tasks.CacheableTask
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the registration of the five checks in an in-memory project: the release-metadata check, which the
 * publishing plugin brings alone, and the four checks of the jar, which come with the Kotlin plugin, their group, their
 * types and that their results may be cached, what `check` and the publications depend on by the settings, the inputs a
 * check that is off does not build, the reason it is skipped, what a library's release-metadata check takes of a
 * version catalog, which is nothing, and the version it reads, which no registration reads.
 */
class ChecksRegistrationComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private val checks = listOf(
        VERIFY_JAVA_FLOOR,
        VERIFY_NO_LOGGING_BACKEND,
        VERIFY_RELEASABLE_METADATA,
        VERIFY_UMBRELLA_SOURCES_JAR,
        VERIFY_UMBRELLA_JAVADOC_JAR,
    )

    private val jarChecks = checks - VERIFY_RELEASABLE_METADATA

    private val umbrellaChecks = setOf(VERIFY_UMBRELLA_SOURCES_JAR, VERIFY_UMBRELLA_JAVADOC_JAR)
    //endregion

    //region tests
    @JUnitTest
    fun `the metadata check comes with the publishing plugin and the other four with Kotlin, in verification`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)
        assertEquals("verification", project.metadataCheck().group)
        assertTrue(jarChecks.none { it in project.tasks.names })

        project.pluginManager.apply(PluginIds.KOTLIN_JVM)

        checks.forEach { assertEquals("verification", project.tasks.getByName(it).group, it) }
    }

    @JUnitTest
    fun `a module with no Kotlin plugin has the release-metadata check and none of the jar`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)

        assertEquals(listOf(VERIFY_RELEASABLE_METADATA), checks.filter { it in project.tasks.names })
    }

    @JUnitTest
    fun `each check is realized as its own type`() {
        val tasks = inMemoryLibrary(directory).tasks

        assertIs<VerifyJavaFloor>(tasks.getByName(VERIFY_JAVA_FLOOR))
        assertIs<VerifyNoLoggingBackend>(tasks.getByName(VERIFY_NO_LOGGING_BACKEND))
        assertIs<VerifyReleasableMetadata>(tasks.getByName(VERIFY_RELEASABLE_METADATA))
        assertIs<VerifyUmbrellaSourcesJar>(tasks.getByName(VERIFY_UMBRELLA_SOURCES_JAR))
        assertIs<VerifyUmbrellaJavadocJar>(tasks.getByName(VERIFY_UMBRELLA_JAVADOC_JAR))
    }

    @JUnitTest
    fun `each check's result may be cached`() {
        listOf(
            VerifyJavaFloor::class,
            VerifyNoLoggingBackend::class,
            VerifyReleasableMetadata::class,
            VerifyUmbrellaSourcesJar::class,
            VerifyUmbrellaJavadocJar::class,
        ).forEach { assertTrue(it.java.isAnnotationPresent(CacheableTask::class.java), "$it") }
    }

    @JUnitTest
    fun `by default check runs the floor, release-metadata and logging checks, and no umbrella check`() {
        val check = inMemoryLibrary(directory).evaluated().dependenciesOf("check")

        assertTrue(check.containsAll(setOf(VERIFY_JAVA_FLOOR, VERIFY_RELEASABLE_METADATA, VERIFY_NO_LOGGING_BACKEND)))
        assertTrue(umbrellaChecks.none { it in check }, "$check")
    }

    @JUnitTest
    fun `check leaves the logging check out while it is off, and takes the umbrella checks once modules is set`() {
        val project = inMemoryLibrary(directory)
        project.checksSettings().loggingBackend { it.enabled.set(false) }
        project.checksSettings().umbrellaJars { it.modules.add("core") }

        val check = project.evaluated().dependenciesOf("check")

        assertFalse(VERIFY_NO_LOGGING_BACKEND in check, "$check")
        assertTrue(check.containsAll(umbrellaChecks + VERIFY_JAVA_FLOOR + VERIFY_RELEASABLE_METADATA), "$check")
    }

    @JUnitTest
    fun `every publication, to Maven Local, Maven Central or a repository the script adds, runs the metadata check`() {
        val project = inMemoryLibrary(directory)
        project.extensions.getByType(PublishingExtension::class.java).repositories.maven {
            it.name = "local"
            it.url = project.uri(directory.resolve("repository"))
        }
        project.evaluated()

        listOf(
            "publishMavenPublicationToMavenLocal",
            "publishMavenPublicationToMavenCentralRepository",
            "publishMavenPublicationToLocalRepository",
        ).forEach { assertTrue(VERIFY_RELEASABLE_METADATA in project.dependenciesOf(it), it) }
    }

    @JUnitTest
    fun `the logging check builds its inputs while it is on and none while it is off`() {
        val on = libraryWithBuiltDependency(directory.resolve("on"))
        val off = libraryWithBuiltDependency(directory.resolve("off"))
        off.checksSettings().loggingBackend { it.enabled.set(false) }

        assertTrue("makeDependency" in on.evaluated().dependenciesOf(VERIFY_NO_LOGGING_BACKEND))
        assertEquals(emptySet(), off.evaluated().dependenciesOf(VERIFY_NO_LOGGING_BACKEND))
    }

    @JUnitTest
    fun `the logging check builds its inputs also where a value source switches it on`() {
        val project = libraryWithBuiltDependency(directory)
        project.checksSettings().loggingBackend { it.enabled.set(project.trueFromValueSource()) }

        assertTrue("makeDependency" in project.evaluated().dependenciesOf(VERIFY_NO_LOGGING_BACKEND))
    }

    @JUnitTest
    fun `a library's metadata check takes no catalog and never reads the catalog's setting`() {
        val project = inMemoryLibrary(directory)
        project.checksSettings().releaseMetadata { it.failOnCatalogSnapshots.set(project.unread<Boolean>()) }
        val check = project.evaluated().metadataCheck()

        assertFalse(check.publishesCatalog.get())
        assertEquals(emptySet(), check.catalog.files)
        // Every input, as Gradle reads them before it runs the task.
        assertTrue("publishesCatalog" in check.inputs.properties)
        assertEquals(listOf("module.json"), check.inputs.files.map { it.name })
    }

    @JUnitTest
    fun `the umbrella checks build their jar while they are on and none while they are off`() {
        val on = inMemoryLibrary(directory.resolve("on"))
        on.checksSettings().umbrellaJars { it.modules.add("core") }
        val off = inMemoryLibrary(directory.resolve("off")).evaluated()

        on.evaluated()
        assertTrue("sourcesJar" in on.dependenciesOf(VERIFY_UMBRELLA_SOURCES_JAR))
        assertTrue("dokkaJavadocJar" in on.dependenciesOf(VERIFY_UMBRELLA_JAVADOC_JAR))
        umbrellaChecks.forEach { assertEquals(emptySet(), off.dependenciesOf(it), it) }
    }

    @JUnitTest
    fun `the umbrella checks take each module's sources by a path that names the module`() {
        val project = inMemoryLibrary(directory)
        listOf("alpha", "beta").forEach {
            project.file("$it/src/main/kotlin/a/A.kt").apply { parentFile.mkdirs() }.writeText("")
        }
        project.file("alpha/src/main/kotlin/a/notes.txt").writeText("")
        project.checksSettings().umbrellaJars { it.modules.addAll("alpha", "beta") }
        val task = project.evaluated().tasks.getByName(VERIFY_UMBRELLA_JAVADOC_JAR) as VerifyUmbrellaJavadocJar

        // The paths the input is fingerprinted by: a file that moves between two modules changes them.
        val paths = mutableSetOf<String>()
        task.sourceFiles.asFileTree.visit { if (!it.isDirectory) paths += it.relativePath.pathString }

        assertEquals(setOf("alpha/src/main/kotlin/a/A.kt", "beta/src/main/kotlin/a/A.kt"), paths)
    }

    @JUnitTest
    fun `a check that is off is skipped with the reason it waits on`() {
        val project = inMemoryLibrary(directory)
        project.checksSettings().loggingBackend { it.enabled.set(false) }
        val tasks = project.evaluated().tasks

        assertEquals(
            "spartanBuild.checks.loggingBackend.enabled is true",
            tasks.getByName(VERIFY_NO_LOGGING_BACKEND).skipReason(),
        )
        umbrellaChecks.forEach {
            val reason = tasks.getByName(it).skipReason()
            assertEquals("spartanBuild.checks.umbrellaJars.modules holds a module", reason, it)
        }
        assertEquals(null, tasks.getByName(VERIFY_JAVA_FLOOR).skipReason())
    }

    @JUnitTest
    fun `the version checked is the one set after the plugins, in an afterEvaluate or through coordinates`() {
        // also, not apply { }: on a Project, apply resolves to Gradle's Project.apply, which applies plugins and
        // scripts.
        val afterPlugins = inMemoryLibrary(directory.resolve("a")).also { it.version = "1.0.1" }
        val inAfterEvaluate =
            inMemoryLibrary(directory.resolve("b")).also { library -> library.afterEvaluate { it.version = "1.0.2" } }
        val coordinates = inMemoryLibrary(directory.resolve("c")).also {
            it.extensions.getByType(MavenPublishBaseExtension::class.java).coordinates("com.example", "c", "1.0.3")
        }

        // Pairs, not a map: the three projects share the path ':', by which a project is equal to another.
        val expected = listOf(afterPlugins to "1.0.1", inAfterEvaluate to "1.0.2", coordinates to "1.0.3")
        expected.forEach { (project, version) ->
            assertEquals(version, project.evaluated().metadataCheck().publishedVersion.get(), version)
        }
    }

    @JUnitTest
    fun `registering the checks reads no setting and no version`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)
        project.spartanBuild.javaFloor.set(project.unread<Int>())
        with(project.checksSettings()) {
            loggingBackend.enabled.set(project.unread<Boolean>())
            loggingBackend.additionalBarredModules.set(project.unread<Set<String>>())
            releaseMetadata.strictPins.set(project.unread<Map<String, String>>())
            releaseMetadata.failOnCatalogSnapshots.set(project.unread<Boolean>())
            umbrellaJars.modules.set(project.unread<Set<String>>())
        }

        project.pluginManager.apply(PluginIds.KOTLIN_JVM)
        checks.forEach { project.tasks.getByName(it) }

        assertTrue(checks.all { it in project.tasks.names })
    }
    //endregion

    //region helpers
    private fun Project.metadataCheck(): VerifyReleasableMetadata =
        tasks.getByName(VERIFY_RELEASABLE_METADATA) as VerifyReleasableMetadata

    private fun <T : Any> Project.unread(): Provider<T> = provider<T> { error("a setting was read") }

    // A library whose runtime classpath holds a file that a task of its own builds.
    private fun libraryWithBuiltDependency(directory: File): Project =
        inMemoryLibrary(directory).also { project ->
            val make = project.tasks.register("makeDependency")
            project.dependencies.add("implementation", project.files("dependency.jar").builtBy(make))
        }
    //endregion
}
