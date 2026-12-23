package com.spartanlabs.testing.gating.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.BuildVersions
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.repositoryDirectory
import com.spartanlabs.testing.support.jvm.PluginIds
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - what the module hands to a library's build: its POM has the module's name and description and names
 * `build-base` at the framework's version, in compile scope, so that a convention plugin of a library's own build
 * compiles `spartanBuild { }` against its types, the Kotlin JVM plugin and the binary-compatibility validator at the
 * catalog's versions and nothing else; its class path holds those two and no logging library; and the plugin's id names
 * its class.
 */
class PublishedPluginGatingTest {

    private val loggingLibraries = listOf("slf4j", "logback", "log4j", "kotlin-logging", "commons-logging")

    private fun properties(resource: String): Properties {
        val stream = checkNotNull(PublishedPluginGatingTest::class.java.getResourceAsStream(resource)) { resource }
        return Properties().apply { stream.use(::load) }
    }

    private fun publishedPom(): PomFile {
        val file = repositoryDirectory.resolve("build-jvm-library/build/publications/pluginMaven/pom-default.xml")
        return PomFile.parse(file.toPath()).getOrThrow()
    }

    @JUnitTest
    fun `the published POM has the module's name and description`() {
        val pom = publishedPom()

        assertEquals("build-jvm-library", pom.text("name"))
        assertEquals(
            "The JVM library plugin of the Spartan Laboratories build framework: Kotlin/JVM on the base plugin, with " +
                "explicit API mode and the binary-compatibility check.",
            pom.text("description"),
        )
    }

    @JUnitTest
    fun `the published POM names build-base, the Kotlin plugin and the validator and nothing else`() {
        val dependencies = publishedPom().dependencies()

        assertEquals(
            setOf(
                listOf("io.github.spartanlaboratories", "build-base", BuildVersions.FRAMEWORK, "compile"),
                pluginMarker(PluginIds.KOTLIN_JVM, catalogVersion("kotlin")),
                pluginMarker(PluginIds.API_VALIDATOR, catalogVersion("binary-compatibility-validator")),
            ),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) }.toSet(),
        )
        assertEquals(3, dependencies.size)
    }

    private fun pluginMarker(id: String, version: String) = listOf(id, "$id.gradle.plugin", version, "runtime")

    @JUnitTest
    fun `the plugin's class path holds the carried plugins at the catalog's versions and no logging library`() {
        val files = properties("/plugin-under-test-metadata.properties").getProperty("implementation-classpath")
            .split(File.pathSeparator).map { File(it).name }
        val validator = catalogVersion("binary-compatibility-validator")

        // The Kotlin plugin has a jar for each range of Gradle versions; its name ends with the range.
        assertEquals(1, files.count { it.startsWith("kotlin-gradle-plugin-${catalogVersion("kotlin")}") }, "$files")
        assertEquals(1, files.count { it == "binary-compatibility-validator-$validator.jar" }, "$files")
        assertEquals(emptyList(), files.filter { file -> loggingLibraries.any { it in file } })
    }

    @JUnitTest
    fun `the plugin's id names its class`() {
        val descriptor = properties("/META-INF/gradle-plugins/${PluginIds.JVM_LIBRARY}.properties")

        assertEquals("com.spartanlabs.build.jvm.BuildJvmLibraryPlugin", descriptor.getProperty("implementation-class"))
    }
}
