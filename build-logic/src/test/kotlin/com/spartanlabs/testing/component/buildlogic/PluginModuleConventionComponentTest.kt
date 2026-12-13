package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
//endregion

//region 2. Intended Function
import dev.detekt.gradle.extensions.DetektExtension
import kotlinx.validation.ApiValidationExtension
import org.gradle.api.JavaVersion
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.jvm.toolchain.JavaLanguageVersion
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.plugin-module` applied by id to an in-memory project: the four plugins, Kotlin 2.4
 * for Java 17 on the JDK 21 toolchain in explicit API mode, the API check and detekt's per-compilation tasks on `check`,
 * the framework's opt-in marker kept out of the API dump, detekt's baseline under the root project directory, in a
 * subproject too, the standard library as compileOnly at Gradle's embedded version, and one evaluation of the whole
 * project.
 */
class PluginModuleConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun project(): Project = conventionProject(projectDir, gradleUserHome).applying("buildframework.plugin-module")

    private fun Project.kotlinExtension(): KotlinJvmProjectExtension = extensions.getByType(KotlinJvmProjectExtension::class.java)

    private fun Project.checkDependencies(): Set<String> {
        val check = tasks.getByName("check")
        return check.taskDependencies.getDependencies(check).map { it.name }.toSet()
    }

    private fun Project.declared(configuration: String): List<String> =
        configurations.getByName(configuration).dependencies.map { "${it.group}:${it.name}:${it.version}" }

    @JUnitTest
    fun `the four plugins are applied`() {
        val project = project()

        listOf(
            "java-gradle-plugin", "org.jetbrains.kotlin.jvm", "org.jetbrains.kotlinx.binary-compatibility-validator", "dev.detekt",
        ).forEach { assertTrue(project.pluginManager.hasPlugin(it), it) }
    }

    @JUnitTest
    fun `the compiler options are Kotlin 2_4 for Java 17`() {
        val options = project().kotlinExtension().compilerOptions

        assertEquals(KotlinVersion.KOTLIN_2_4, options.languageVersion.get())
        assertEquals(KotlinVersion.KOTLIN_2_4, options.apiVersion.get())
        assertEquals(JvmTarget.JVM_17, options.jvmTarget.get())
        assertTrue(options.freeCompilerArgs.get().containsAll(listOf("-Xjdk-release=17", "-Xsam-conversions=class")))
    }

    @JUnitTest
    fun `Java compatibility is 17 on the JDK 21 toolchain`() {
        val java = project().extensions.getByType(JavaPluginExtension::class.java)

        assertEquals(JavaVersion.VERSION_17, java.sourceCompatibility)
        assertEquals(JavaVersion.VERSION_17, java.targetCompatibility)
        assertEquals(JavaLanguageVersion.of(21), java.toolchain.languageVersion.get())
    }

    @JUnitTest
    fun `explicit API mode is strict`() {
        assertEquals(ExplicitApiMode.Strict, project().kotlinExtension().explicitApi)
    }

    @JUnitTest
    fun `the API check exists and is on check`() {
        val project = project()

        assertNotNull(project.extensions.findByType(ApiValidationExtension::class.java))
        assertTrue(project.tasks.names.containsAll(listOf("apiBuild", "apiCheck", "apiDump")))
        assertTrue("apiCheck" in project.checkDependencies())
    }

    @JUnitTest
    fun `what carries the framework's opt-in marker is left out of the API dump`() {
        assertEquals(
            setOf("com.spartanlabs.build.ExperimentalSpartanBuildApi"),
            project().extensions.getByType(ApiValidationExtension::class.java).nonPublicMarkers,
        )
    }

    @JUnitTest
    fun `detekt builds upon its defaults with the one baseline file`() {
        val detekt = project().extensions.getByType(DetektExtension::class.java)

        assertTrue(detekt.buildUponDefaultConfig.get())
        assertEquals(
            setOf(projectDir.resolve("build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml")),
            detekt.config.files,
        )
    }

    @JUnitTest
    fun `in a subproject the detekt baseline is under the root project directory, not the module's`() {
        val root = conventionProject(projectDir, gradleUserHome, name = "root")
        val subproject = ProjectBuilder.builder().withName("module").withParent(root).withProjectDir(projectDir.resolve("module"))
            .build().applying("buildframework.plugin-module")

        assertEquals(
            setOf(projectDir.resolve("build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml")),
            subproject.extensions.getByType(DetektExtension::class.java).config.files,
        )
    }

    @JUnitTest
    fun `detekt's per-compilation tasks exist and are on check`() {
        val project = project()

        assertTrue(project.tasks.names.containsAll(listOf("detektMain", "detektTest")))
        assertTrue(project.checkDependencies().containsAll(listOf("detektMain", "detektTest")), project.checkDependencies().toString())
    }

    @JUnitTest
    fun `the standard library is compileOnly at the embedded Kotlin version and nowhere else`() {
        val project = project()

        // The Kotlin version that the Gradle of this build embeds; a Gradle upgrade can change it.
        assertEquals(listOf("org.jetbrains.kotlin:kotlin-stdlib:2.4.0"), project.declared("compileOnly"))
        listOf("api", "implementation").forEach { configuration ->
            assertTrue(project.declared(configuration).none { "kotlin-stdlib" in it }, configuration)
        }
    }

    @JUnitTest
    fun `the project evaluates without failure`() {
        project().evaluated()
    }
}
