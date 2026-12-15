package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - what the module hands to a library's build: its POM has the module's name and description and names
 * detekt at the catalog's version and nothing else, its class path holds that detekt and no logging library, and the
 * plugin's id names its class.
 */
class PublishedPluginGatingTest {

    private val loggingLibraries = listOf("slf4j", "logback", "log4j", "kotlin-logging", "commons-logging")

    private fun properties(resource: String): Properties {
        val stream = checkNotNull(PublishedPluginGatingTest::class.java.getResourceAsStream(resource)) { resource }
        return Properties().apply { stream.use(::load) }
    }

    private fun publishedPom(): PomFile {
        val file = repositoryDirectory.resolve("build-base/build/publications/pluginMaven/pom-default.xml")
        return PomFile.parse(file.toPath()).getOrThrow()
    }

    @JUnitTest
    fun `the published POM has the module's name and description`() {
        val pom = publishedPom()

        assertEquals("build-base", pom.text("name"))
        assertEquals(
            "The base plugin of the Spartan Laboratories build framework: a library's settings, its toolchain, " +
                "detekt with the organization's configuration, and the named test sets.",
            pom.text("description"),
        )
    }

    @JUnitTest
    fun `the published POM names detekt at the catalog's version and nothing else`() {
        val dependencies = publishedPom().dependencies()

        assertEquals(
            listOf(listOf("dev.detekt", "dev.detekt.gradle.plugin", catalogVersion("detekt"), "runtime")),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) },
        )
    }

    @JUnitTest
    fun `the plugin's class path holds detekt at the catalog's version and no logging library`() {
        val files = properties("/plugin-under-test-metadata.properties").getProperty("implementation-classpath")
            .split(File.pathSeparator).map { File(it).name }

        assertTrue("detekt-gradle-plugin-${catalogVersion("detekt")}.jar" in files, files.toString())
        assertEquals(emptyList(), files.filter { file -> loggingLibraries.any { it in file } })
    }

    @JUnitTest
    fun `the plugin's id names its class`() {
        val descriptor = properties("/META-INF/gradle-plugins/${PluginIds.BASE}.properties")

        assertEquals("com.spartanlabs.build.BuildBasePlugin", descriptor.getProperty("implementation-class"))
    }
}
