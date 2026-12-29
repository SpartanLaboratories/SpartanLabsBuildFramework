package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.tasks.SourceSetContainer
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.plugin-module` applied by id to an in-memory project that already has
 * `java-gradle-plugin` and the Kotlin JVM plugin: the standard library as `compileOnly` at Gradle's embedded version
 * and in no other configuration, SAM conversions compiled to classes in every Kotlin compilation, also one added after
 * the convention, and no plugin applied by the convention.
 */
class PluginModuleConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    // The module before the convention is applied.
    private fun pluginModule(): Project =
        conventionProject(projectDir, gradleUserHome).applying("java-gradle-plugin", "org.jetbrains.kotlin.jvm")

    private fun project(): Project = pluginModule().applying("buildframework.plugin-module")

    @JUnitTest
    fun `the standard library is compileOnly at the embedded Kotlin version and nowhere else`() {
        val declared = project().configurations.associate { configuration ->
            configuration.name to configuration.dependencies.filter { it.name.startsWith("kotlin-stdlib") }
                .map { "${it.group}:${it.name}:${it.version}" }
        }.filterValues { it.isNotEmpty() }

        // The Kotlin version that the Gradle of this build embeds; a Gradle upgrade can change it.
        assertEquals(mapOf("compileOnly" to listOf("org.jetbrains.kotlin:kotlin-stdlib:2.4.0")), declared)
    }

    @JUnitTest
    fun `every Kotlin compilation turns SAM conversions into classes, also one added after the convention`() {
        val project = project()
        project.extensions.getByType(SourceSetContainer::class.java).create("extra")

        val compilations = project.tasks.withType(KotlinJvmCompile::class.java)

        assertEquals(setOf("compileKotlin", "compileTestKotlin", "compileExtraKotlin"), compilations.map { it.name }.toSet())
        compilations.forEach {
            val arguments = it.compilerOptions.freeCompilerArgs.get()
            assertTrue("-Xsam-conversions=class" in arguments, "${it.name}: $arguments")
        }
    }

    @JUnitTest
    fun `the convention applies no plugin`() {
        val project = pluginModule()
        val before = project.plugins.toSet()

        project.applying("buildframework.plugin-module")

        // Gradle counts the convention itself, a script plugin, among the project's plugins.
        assertEquals(1, (project.plugins.toSet() - before).size, project.plugins.map { it.javaClass.name }.toString())
    }
}
