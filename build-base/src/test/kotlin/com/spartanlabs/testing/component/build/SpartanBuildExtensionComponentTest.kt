package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.spartanBuild
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.jvm.toolchain.JavaLanguageVersion
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the settings and the toolchain convention on an in-memory project: the extension's name, each
 * default, the settings that have none, the API version that the language version leaves absent, the nested blocks, and
 * the toolchain that follows its setting, in a multiplatform module too, until a script sets Gradle's or Kotlin's own.
 */
class SpartanBuildExtensionComponentTest {

    @TempDir lateinit var directory: File

    private fun Project.toolchain(): Int =
        extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion.get().asInt()

    @JUnitTest
    fun `the plugin registers its settings as spartanBuild`() {
        val project = inMemoryProject(directory, PluginIds.BASE)

        assertSame(project.spartanBuild, project.extensions.getByName("spartanBuild"))
    }

    @JUnitTest
    fun `every setting has its default, and the optional ones are absent`() {
        val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild

        assertEquals(11, settings.javaFloor.get())
        assertEquals(21, settings.javaToolchain.get())
        assertEquals("2.5", settings.kotlinLanguageVersion.get())
        assertEquals("com.spartanlabs.testing", settings.testSets.packageRoot.get())
        assertNull(settings.kotlinApiVersion.orNull)
        assertNull(settings.experimentalMarker.orNull)
        assertNull(settings.testSets.packageSuffix.orNull)
        assertNull(settings.staticAnalysis.configFile.orNull)
    }

    @JUnitTest
    fun `the API version is absent until it is set, whatever the language version`() {
        val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild

        settings.kotlinLanguageVersion.set("2.4")
        assertNull(settings.kotlinApiVersion.orNull)

        settings.kotlinApiVersion.set("2.3")
        assertEquals("2.3", settings.kotlinApiVersion.get())
        assertEquals("2.4", settings.kotlinLanguageVersion.get())
    }

    @JUnitTest
    fun `a nested block configures the settings it is named after`() {
        val project = inMemoryProject(directory, PluginIds.BASE)
        val settings = project.spartanBuild
        val file = project.layout.projectDirectory.file("own.yml")

        settings.testSets { it.packageSuffix.set("example") }
        settings.staticAnalysis { it.configFile.set(file) }

        assertEquals("example", settings.testSets.packageSuffix.get())
        assertEquals(file, settings.staticAnalysis.configFile.get())
    }

    @JUnitTest
    fun `the library's detekt file is the root's when it exists, also when it is created later`() {
        val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild.staticAnalysis
        val file = directory.resolve("project/config/detekt/detekt.yml")

        assertNull(settings.configFile.orNull)

        file.parentFile.mkdirs()
        file.writeText("")
        // Canonical, because Gradle may write the path of the temporary directory in another form.
        assertEquals(file.canonicalFile, settings.configFile.get().asFile.canonicalFile)
    }

    @JUnitTest
    fun `the toolchain is the setting's, whichever plugin is applied first`() {
        val baseFirst = inMemoryProject(directory.resolve("a"), PluginIds.BASE, "java-library")
        val baseLast = inMemoryProject(directory.resolve("b"), "java-library", PluginIds.BASE)
        baseLast.spartanBuild.javaToolchain.set(17)

        assertEquals(21, baseFirst.toolchain())
        assertEquals(17, baseLast.toolchain())
    }

    @JUnitTest
    fun `the toolchain of a multiplatform module is the setting's`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM)

        project.spartanBuild.javaToolchain.set(17)

        assertEquals(17, project.toolchain())
    }

    @JUnitTest
    fun `a toolchain set in Gradle's or Kotlin's own block wins over the setting`() {
        val gradle = inMemoryProject(directory.resolve("a"), PluginIds.BASE, "java-library")
        val kotlin = inMemoryProject(directory.resolve("b"), PluginIds.BASE, PluginIds.KOTLIN_JVM)

        gradle.extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion
            .set(JavaLanguageVersion.of(17))
        kotlin.extensions.getByType(KotlinJvmProjectExtension::class.java).jvmToolchain(17)

        assertEquals(17, gradle.toolchain())
        assertEquals(17, kotlin.toolchain())
    }

    @JUnitTest
    fun `the toolchain setting fails when it is set after the toolchain was read`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")
        project.toolchain()

        val failure = assertFailsWith<IllegalStateException> { project.spartanBuild.javaToolchain.set(17) }

        assertTrue("property 'javaToolchain' is final" in failure.message.orEmpty(), failure.message)
    }
}
