package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.PluginPublishStub
import com.spartanlabs.testing.support.publishing.PrecompiledScriptPluginsStub
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryPluginModule
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.ProjectConfigurationException
import org.gradle.api.file.SourceDirectorySet
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.plugin.devel.GradlePluginDevelopmentExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the modules the plugin does not publish: each fails once its script has run, with one error that
 * says what the module is and, where there is one, what to do.
 */
class UnsupportedModuleComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private val scriptsRefusal =
        "$PLUGIN publishes a Gradle plugin that is a class, and this module has a precompiled script plugin: " +
            "%s. The API reference, which is published as the javadoc jar, fails on the class Gradle generates for " +
            "such a script. Write the plugin as a class that implements Gradle's Plugin and declare it in " +
            "gradlePlugin { plugins { } }."

    private val publicationRefusal =
        "$PLUGIN publishes a Gradle plugin as Gradle's own publication 'pluginMaven' and one marker for each " +
            "plugin, and this module has another publication: '%s'. Remove that one. To choose the jars, call " +
            "`mavenPublishing { configure(GradlePlugin(javadocJar, sourcesJar)) }`."

    /** The message about a module of none of the three kinds. */
    private fun noKind(reason: String): String =
        "$PLUGIN publishes a Kotlin/JVM library, a Gradle plugin written in Kotlin and a version catalog, and this " +
            "module is none of them: $reason."

    private fun assertRejected(message: String, project: Project) {
        val failure = assertFailsWith<ProjectConfigurationException> { project.evaluated() }

        val cause = failure.causes.single()
        assertIs<InvalidUserDataException>(cause)
        assertEquals(message, cause.message)
    }

    private fun assertRejected(message: String, vararg plugins: String, configure: Project.() -> Unit = {}) {
        val at = directory.resolve(plugins.joinToString("-"))
        assertRejected(message, inMemoryProject(at, *plugins).apply(configure))
    }

    /** Asserts the message for the plugins in the order given and in the reverse one. */
    private fun assertRejectedInBothOrders(message: String, vararg plugins: String) {
        assertRejected(message, *plugins)
        assertRejected(message, *plugins.reversedArray())
    }

    private val Project.publishing: PublishingExtension
        get() = extensions.getByType(PublishingExtension::class.java)

    /** A Gradle plugin module with the plugin that makes a plugin of each precompiled script, and these files. */
    private fun moduleWithScripts(vararg files: String): Project =
        inMemoryPluginModule(directory).also { project ->
            project.pluginManager.apply(PrecompiledScriptPluginsStub.ID)
            files.forEach { project.file(it).writeScript() }
        }

    private fun File.writeScript() {
        parentFile.mkdirs()
        writeText("")
    }
    //endregion

    //region the plugins a module applies
    @ParameterizedTest
    @ValueSource(strings = ["org.jetbrains.kotlin.multiplatform", "java-platform"])
    fun `a module of another kind is rejected, whichever plugin comes first`(kind: String) {
        assertRejectedInBothOrders(noKind("it applies $kind"), kind, PluginIds.PUBLISHING)
    }

    @JUnitTest
    fun `a rejected module whose publication is refused too has the one error`() {
        assertRejected(noKind("it applies java-platform"), "java-platform", PluginIds.PUBLISHING) {
            publishing.publications.create("maven", MavenPublication::class.java)
        }
    }

    @JUnitTest
    fun `a module for the Gradle Plugin Portal is rejected, with Kotlin and without`() {
        val message = "$PLUGIN does not publish a module with com.gradle.plugin-publish: that plugin sets the " +
            "publication up in a form of its own, whose javadoc jar is not the API reference. Leave it out of this " +
            "module."

        assertRejectedInBothOrders(message, PluginIds.KOTLIN_JVM, PluginPublishStub.ID, PluginIds.PUBLISHING)
        assertRejectedInBothOrders(message, PluginPublishStub.ID, PluginIds.PUBLISHING)
    }

    @JUnitTest
    fun `a module that is a Gradle plugin and a version catalog is rejected as two kinds`() {
        val message = "$PLUGIN publishes a module as one kind, and this one is two: it applies version-catalog and " +
            "java-gradle-plugin. Put the catalog in a module of its own."

        assertRejectedInBothOrders(message, "version-catalog", "java-gradle-plugin", PluginIds.PUBLISHING)
        val withKotlin = arrayOf(PluginIds.KOTLIN_JVM, "java-gradle-plugin", "version-catalog", PluginIds.PUBLISHING)
        assertRejectedInBothOrders(message, *withKotlin)
    }

    @JUnitTest
    fun `a Gradle plugin module without Kotlin is rejected`() {
        val message = noKind("it applies java-gradle-plugin without org.jetbrains.kotlin.jvm")

        assertRejectedInBothOrders(message, "java-gradle-plugin", PluginIds.PUBLISHING)
    }

    @JUnitTest
    fun `a module without the Kotlin JVM plugin is rejected`() {
        assertRejected(noKind("it does not apply org.jetbrains.kotlin.jvm"), PluginIds.PUBLISHING)
        assertRejected(noKind("it does not apply org.jetbrains.kotlin.jvm"), "java-library", PluginIds.PUBLISHING)
    }
    //endregion

    //region what a Gradle plugin module declares
    @JUnitTest
    fun `a Gradle plugin module without Gradle's own publications is rejected`() {
        val project = inMemoryPluginModule(directory)
        project.extensions.getByType(GradlePluginDevelopmentExtension::class.java).isAutomatedPublishing = false

        assertRejected(
            "$PLUGIN publishes a Gradle plugin through the publications Gradle makes for it, and this module has " +
                "none: gradlePlugin.automatedPublishing is false. Leave it at its default, true.",
            project,
        )
    }

    @JUnitTest
    fun `a Gradle plugin module that declares no plugin is rejected`() {
        assertRejected(
            "$PLUGIN publishes the plugins a module declares, and this module declares none once its script has run. " +
                "Declare each in gradlePlugin { plugins { } }, or, to publish the module as a library, leave out " +
                "java-gradle-plugin, which kotlin-dsl applies too.",
            PluginIds.KOTLIN_JVM,
            "java-gradle-plugin",
            PluginIds.PUBLISHING,
        )
    }

    @JUnitTest
    fun `a precompiled script plugin is rejected by its path in the module`() {
        val project = moduleWithScripts("src/main/kotlin/conventions.gradle.kts")

        assertRejected(scriptsRefusal.format("src/main/kotlin/conventions.gradle.kts"), project)
    }

    @JUnitTest
    fun `of several precompiled script plugins the first in path order is named and the rest are counted`() {
        val project = moduleWithScripts(
            "src/main/kotlin/sample/late.gradle.kts",
            "src/main/kotlin/sample/early.gradle.kts",
            "src/main/kotlin/sample/middle.gradle.kts",
        )

        assertRejected(scriptsRefusal.format("src/main/kotlin/sample/early.gradle.kts, and 2 more"), project)
    }

    @JUnitTest
    fun `a precompiled script plugin outside the module's directory is rejected by its file name`() {
        val project = moduleWithScripts()
        directory.resolve("shared/conventions.gradle.kts").writeScript()
        val main = project.extensions.getByType(JavaPluginExtension::class.java).sourceSets.getByName("main")
        val kotlin = (main as ExtensionAware).extensions.getByName("kotlin") as SourceDirectorySet
        kotlin.srcDir(directory.resolve("shared"))

        assertRejected(scriptsRefusal.format("conventions.gradle.kts"), project)
    }

    @JUnitTest
    fun `a script among the test resources is no precompiled script plugin`() {
        // Only a script among the main Kotlin sources is made a plugin.
        val project = moduleWithScripts("src/test/resources/sample/build.gradle.kts").evaluated()

        assertTrue("pluginMaven" in project.publishing.publications.names)
    }

    @JUnitTest
    fun `a script is no precompiled script plugin in a module without the plugin that makes one of it`() {
        // The script is where a precompiled one would be, but the module has no plugin that compiles it.
        val project = inMemoryPluginModule(directory)
        project.file("src/main/kotlin/conventions.gradle.kts").writeScript()

        assertTrue("pluginMaven" in project.evaluated().publishing.publications.names)
    }

    @JUnitTest
    fun `a second publication in a Gradle plugin module is rejected by its name`() {
        val project = inMemoryPluginModule(directory)
        project.publishing.publications.create("extra", MavenPublication::class.java)

        assertRejected(publicationRefusal.format("extra"), project)
    }

    @JUnitTest
    fun `the publication a library's form gives a Gradle plugin module is rejected`() {
        val project = inMemoryPluginModule(directory)
        project.extensions.getByType(MavenPublishBaseExtension::class.java)
            .configure(KotlinJvm(JavadocJar.None(), SourcesJar.None()))

        assertRejected(publicationRefusal.format("maven"), project)
    }
    //endregion

    private companion object {
        const val PLUGIN = "io.github.spartanlaboratories.build.publishing"
    }
}
