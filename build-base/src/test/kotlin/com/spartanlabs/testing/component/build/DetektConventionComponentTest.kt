package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.checkDependencies
import com.spartanlabs.testing.support.base.spartanBuild
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import dev.detekt.gradle.DetektGenerateConfigTask
import dev.detekt.gradle.extensions.DetektExtension
import org.gradle.api.Project
import org.gradle.api.tasks.SourceSetContainer
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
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
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.DynamicTest
import org.junit.jupiter.api.TestFactory
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - detekt on an in-memory project: it comes with the Kotlin plugin and not without it, in either order
 * of the plugins, builds upon its default rule set, reads the framework's configuration first and the library's last,
 * the root's file, in a module below the root too, or the one the settings name in its place, has the analysis of each
 * JVM compilation on `check`, one added later included, under the name of its target in a multiplatform module, and has
 * a described task that writes its own default configuration to a file that no analysis reads.
 */
class DetektConventionComponentTest {

    @TempDir lateinit var directory: File

    private fun Project.configFiles(): List<String> =
        extensions.getByType(DetektExtension::class.java).config.files.map { it.name }

    private fun Project.analyses(): Set<String> = checkDependencies().filter { it.startsWith("detekt") }.toSet()

    //region the Kotlin plugin and detekt
    @JUnitTest
    fun `a module without a Kotlin plugin gets no detekt`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")

        assertFalse(project.pluginManager.hasPlugin(PluginIds.DETEKT))
        assertEquals(setOf("test"), project.checkDependencies())
    }

    @TestFactory
    fun `detekt comes with the Kotlin plugin, whichever of the two is applied first`(): List<DynamicTest> =
        listOf(
            listOf(PluginIds.BASE, PluginIds.KOTLIN_JVM),
            listOf(PluginIds.KOTLIN_JVM, PluginIds.BASE),
            listOf(PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM),
            listOf(PluginIds.KOTLIN_MULTIPLATFORM, PluginIds.BASE),
        ).mapIndexed { index, plugins ->
            DynamicTest.dynamicTest(plugins.joinToString(", then ")) {
                val project = inMemoryProject(directory.resolve("$index"), *plugins.toTypedArray())

                assertTrue(project.pluginManager.hasPlugin(PluginIds.DETEKT))
                assertTrue(project.extensions.getByType(DetektExtension::class.java).buildUponDefaultConfig.get())
                assertEquals(listOf("detekt-baseline.yml"), project.configFiles())
            }
        }
    //endregion

    //region the configuration files
    @JUnitTest
    fun `the library's own file is read after the framework's`() {
        directory.resolve("project/config/detekt").mkdirs()
        directory.resolve("project/config/detekt/detekt.yml").writeText("")
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_JVM)

        assertEquals(listOf("detekt-baseline.yml", "detekt.yml"), project.configFiles())
    }

    @JUnitTest
    fun `a module below the root reads the root's file`() {
        directory.resolve("project/config/detekt").mkdirs()
        directory.resolve("project/config/detekt/detekt.yml").writeText("")
        val module = ProjectBuilder.builder().withName("module").withParent(inMemoryProject(directory))
            .withProjectDir(directory.resolve("project/module").apply(File::mkdirs)).build()

        listOf(PluginIds.BASE, PluginIds.KOTLIN_JVM).forEach(module.pluginManager::apply)

        assertEquals(listOf("detekt-baseline.yml", "detekt.yml"), module.configFiles())
    }

    @JUnitTest
    fun `a file the settings name takes the place of the root's`() {
        directory.resolve("project/config/detekt").mkdirs()
        directory.resolve("project/config/detekt/detekt.yml").writeText("")
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_JVM)

        project.spartanBuild.staticAnalysis.configFile.set(project.layout.projectDirectory.file("own.yml"))

        assertEquals(listOf("detekt-baseline.yml", "own.yml"), project.configFiles())
    }

    @JUnitTest
    fun `detekt's default configuration is written to a file of its own, which no analysis reads`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_JVM)

        val task = project.tasks.named("detektGenerateConfig", DetektGenerateConfigTask::class.java).get()

        val expected = project.layout.buildDirectory.file("spartan-build/detekt-defaults.yml").get()
        assertEquals(expected, task.configFile.get())
        assertEquals(
            "Writes detekt's default configuration to the build directory, to copy rules from.",
            task.description,
        )
        assertEquals(listOf("detekt-baseline.yml"), project.configFiles())
    }
    //endregion

    //region the analyses on check
    @JUnitTest
    fun `the analysis of each JVM compilation is on check, one added later included`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.BASE)

        project.extensions.getByType(SourceSetContainer::class.java).create("fixtures")

        assertEquals(setOf("detekt", "detektMain", "detektTest", "detektFixtures"), project.analyses())
    }

    @JUnitTest
    fun `a multiplatform module has the analysis of its JVM compilations on check, and none of the others`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM)

        with(project.extensions.getByType(KotlinMultiplatformExtension::class.java)) {
            jvm()
            js { nodejs() }
            linuxX64()
        }

        assertEquals(setOf("detekt", "detektMainJvm", "detektTestJvm"), project.analyses())
    }

    @JUnitTest
    fun `a JVM target with a name of its own has its analyses on check under that name`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM)

        project.extensions.getByType(KotlinMultiplatformExtension::class.java).jvm("desktop")

        assertEquals(setOf("detekt", "detektMainDesktop", "detektTestDesktop"), project.analyses())
    }

    @JUnitTest
    fun `a compilation added later to a multiplatform target has its analysis on check`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM)
        val desktop = project.extensions.getByType(KotlinMultiplatformExtension::class.java).jvm("desktop")

        desktop.compilations.create("extra")

        assertEquals(
            setOf("detekt", "detektMainDesktop", "detektTestDesktop", "detektExtraDesktop"),
            project.analyses(),
        )
    }
    //endregion
}
