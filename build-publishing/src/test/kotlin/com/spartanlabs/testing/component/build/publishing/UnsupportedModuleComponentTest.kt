package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.evaluated
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.ProjectConfigurationException
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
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
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the modules the plugin does not publish: each fails once its script has run, with one error that
 * says what the module is.
 */
class UnsupportedModuleComponentTest {

    @TempDir lateinit var directory: File

    private fun assertRejected(reason: String, vararg plugins: String, configure: Project.() -> Unit = {}) {
        val project = inMemoryProject(directory, *plugins).apply(configure)

        val failure = assertFailsWith<ProjectConfigurationException> { project.evaluated() }

        val cause = failure.causes.single()
        assertIs<InvalidUserDataException>(cause)
        assertEquals(
            "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, and this module is not " +
                "one: $reason.",
            cause.message,
        )
    }

    @ParameterizedTest
    @ValueSource(
        strings = ["org.jetbrains.kotlin.multiplatform", "java-gradle-plugin", "version-catalog", "java-platform"],
    )
    fun `a module of another kind is rejected, whichever plugin comes first`(kind: String) {
        assertRejected("it applies $kind", kind, PluginIds.PUBLISHING)
        assertRejected("it applies $kind", PluginIds.PUBLISHING, kind)
    }

    @JUnitTest
    fun `a Gradle plugin written in Kotlin is rejected as a Gradle plugin`() {
        val plugins = arrayOf(PluginIds.KOTLIN_JVM, "java-gradle-plugin", PluginIds.PUBLISHING)

        assertRejected("it applies java-gradle-plugin", *plugins)
    }

    @JUnitTest
    fun `a rejected module whose publication is refused too has the one error`() {
        assertRejected("it applies version-catalog", "version-catalog", PluginIds.PUBLISHING) {
            extensions.getByType(PublishingExtension::class.java).publications
                .create("maven", MavenPublication::class.java)
        }
    }

    @JUnitTest
    fun `a module without the Kotlin JVM plugin is rejected`() {
        assertRejected("it does not apply org.jetbrains.kotlin.jvm", PluginIds.PUBLISHING)
        assertRejected("it does not apply org.jetbrains.kotlin.jvm", "java-library", PluginIds.PUBLISHING)
    }
}
