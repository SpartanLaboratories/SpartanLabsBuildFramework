package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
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
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.kotlin-jvm` applied by id to an in-memory project: the Kotlin JVM plugin on the JDK
 * 21 toolchain with the standard library on `implementation`, and none of the plugin modules' detekt, API check or
 * explicit API mode.
 */
class KotlinJvmConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun project(): Project = conventionProject(projectDir, gradleUserHome).applying("buildframework.kotlin-jvm")

    private fun Project.declared(configuration: String): List<String> =
        configurations.getByName(configuration).dependencies.map { "${it.group}:${it.name}" }

    @JUnitTest
    fun `the Kotlin JVM plugin and its extension are present`() {
        val project = project()

        assertTrue(project.pluginManager.hasPlugin("org.jetbrains.kotlin.jvm"))
        assertNotNull(project.extensions.findByName("kotlin"))
    }

    @JUnitTest
    fun `the toolchain is JDK 21`() {
        val toolchain = project().extensions.getByType(JavaPluginExtension::class.java).toolchain

        assertEquals(JavaLanguageVersion.of(21), toolchain.languageVersion.get())
    }

    @JUnitTest
    fun `implementation declares the standard library and compileOnly does not`() {
        val project = project()

        assertTrue("org.jetbrains.kotlin:kotlin-stdlib" in project.declared("implementation"))
        assertFalse("org.jetbrains.kotlin:kotlin-stdlib" in project.declared("compileOnly"))
    }

    @JUnitTest
    fun `detekt, the validator and explicit API mode are not applied`() {
        val project = project()

        assertFalse(project.pluginManager.hasPlugin("dev.detekt"))
        assertFalse(project.pluginManager.hasPlugin("org.jetbrains.kotlinx.binary-compatibility-validator"))
        assertNull(project.extensions.getByType(KotlinJvmProjectExtension::class.java).explicitApi)
    }
}
