package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.plugins.UnknownPluginException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - an in-memory project with Gradle's own plugins: it has the plugins asked for and no other, its
 * directory and its Gradle user home are the test's own, and an unknown plugin fails.
 */
// The helper is the test harness's. Its tests are here because the harness's own test JVMs bind slf4j to logback, where
// an in-memory project cannot run.
class InMemoryProjectsComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the project has the plugins asked for and no other`() {
        val project = inMemoryProject(directory, "java-library", "maven-publish")

        assertTrue(project.pluginManager.hasPlugin("java-library"))
        assertTrue(project.pluginManager.hasPlugin("maven-publish"))
        assertFalse(project.pluginManager.hasPlugin("signing"))
        assertEquals(project, project.rootProject)
    }

    @JUnitTest
    fun `the project's directory keeps the test's files, and the Gradle user home is the test's own`() {
        directory.resolve("project/docs").mkdirs()
        directory.resolve("project/docs/a.txt").writeText("text")

        val project = inMemoryProject(directory)

        assertEquals("text", project.file("docs/a.txt").readText())
        assertEquals(directory.resolve("project").canonicalFile, project.projectDir.canonicalFile)
        assertEquals(directory.resolve("home").canonicalFile, project.gradle.gradleUserHomeDir.canonicalFile)
    }

    @JUnitTest
    fun `a plugin the class path does not hold fails`() {
        assertFailsWith<UnknownPluginException> { inMemoryProject(directory, "sample.unknown") }
    }
}
