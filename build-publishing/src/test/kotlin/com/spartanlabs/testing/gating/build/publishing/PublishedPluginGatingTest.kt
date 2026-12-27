package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.BuildVersions
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.repositoryDirectory
import com.spartanlabs.testing.support.publishing.PluginIds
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
 * `build-base` at the framework's version, in the scope that lets a convention plugin of the library's own compile
 * against the settings, Dokka and the Maven publish plugin at the catalog's versions and nothing else, so no Kotlin
 * plugin; its class path holds those two; and the plugin's id names its class.
 */
class PublishedPluginGatingTest {

    private fun properties(resource: String): Properties {
        val stream = checkNotNull(PublishedPluginGatingTest::class.java.getResourceAsStream(resource)) { resource }
        return Properties().apply { stream.use(::load) }
    }

    private fun publishedPom(): PomFile {
        val file = repositoryDirectory.resolve("build-publishing/build/publications/pluginMaven/pom-default.xml")
        return PomFile.parse(file.toPath()).getOrThrow()
    }

    @JUnitTest
    fun `the published POM has the module's name and description`() {
        val pom = publishedPom()

        assertEquals("build-publishing", pom.text("name"))
        assertEquals(
            "The publishing plugin of the Spartan Laboratories build framework: the signed publication of a " +
                "Kotlin/JVM library, a Gradle plugin or a version catalog to Maven Central, with its POM, its " +
                "sources and its API reference.",
            pom.text("description"),
        )
    }

    @JUnitTest
    fun `the published POM names build-base, Dokka and the Maven publish plugin and nothing else`() {
        val dependencies = publishedPom().dependencies()

        assertEquals(
            setOf(
                listOf("io.github.spartanlaboratories", "build-base", BuildVersions.FRAMEWORK, "compile"),
                pluginMarker(PluginIds.DOKKA, catalogVersion("dokka")),
                pluginMarker("com.vanniktech.maven.publish", catalogVersion("vanniktech-maven-publish")),
            ),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) }.toSet(),
        )
        assertEquals(3, dependencies.size)
    }

    private fun pluginMarker(id: String, version: String) = listOf(id, "$id.gradle.plugin", version, "runtime")

    @JUnitTest
    fun `the plugin's class path holds the carried plugins at the catalog's versions`() {
        val files = properties("/plugin-under-test-metadata.properties").getProperty("implementation-classpath")
            .split(File.pathSeparator).map { File(it).name }

        listOf(
            "dokka-gradle-plugin-${catalogVersion("dokka")}.jar",
            "gradle-maven-publish-plugin-${catalogVersion("vanniktech-maven-publish")}.jar",
        ).forEach { jar -> assertEquals(1, files.count { it == jar }, "$jar in $files") }
    }

    @JUnitTest
    fun `the plugin's id names its class`() {
        val descriptor = properties("/META-INF/gradle-plugins/${PluginIds.PUBLISHING}.properties")

        assertEquals(
            "com.spartanlabs.build.publishing.BuildPublishingPlugin",
            descriptor.getProperty("implementation-class"),
        )
    }
}
