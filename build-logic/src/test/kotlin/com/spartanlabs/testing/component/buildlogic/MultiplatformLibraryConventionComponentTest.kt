package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.BuildVersions
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
//endregion

//region 2. Intended Function
import dev.detekt.gradle.extensions.DetektExtension
import org.gradle.api.Project
import org.gradle.api.attributes.java.TargetJvmVersion
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.jvm.toolchain.JavaLanguageVersion
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.multiplatform-library` applied by id to an in-memory project: explicit API mode,
 * language and API version 2.3, the one target `jvm`, Java 11 bytecode with `-Xjdk-release=11` on the main compilation,
 * `org.gradle.jvm.version` 11 on the target and 21 on the test compilation, the standard library the markers promise as
 * `api` of `commonMain`, the JDK 21 toolchain, the API check and detekt's two JVM tasks on `check`, and detekt's baseline
 * under the root project directory, in a subproject too.
 */
class MultiplatformLibraryConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun project(): Project = conventionProject(projectDir, gradleUserHome).applying("buildframework.multiplatform-library")

    private fun Project.kotlinExtension(): KotlinMultiplatformExtension = extensions.getByType(KotlinMultiplatformExtension::class.java)

    private fun Project.checkDependencies(): Set<String> {
        val check = tasks.getByName("check")
        return check.taskDependencies.getDependencies(check).map { it.name }.toSet()
    }

    @JUnitTest
    fun `explicit API mode is strict`() {
        assertEquals(ExplicitApiMode.Strict, project().kotlinExtension().explicitApi)
    }

    @JUnitTest
    fun `the language and API version are 2_3`() {
        val options = project().kotlinExtension().compilerOptions

        assertEquals(KotlinVersion.KOTLIN_2_3, options.languageVersion.get())
        assertEquals(KotlinVersion.KOTLIN_2_3, options.apiVersion.get())
    }

    @JUnitTest
    fun `the one target is jvm`() {
        // The metadata target, which compiles the shared sources, is every multiplatform project's.
        assertEquals(setOf("jvm"), project().kotlinExtension().targets.names - "metadata")
    }

    @JUnitTest
    fun `the main compilation is Java 11 bytecode limited to Java 11's API`() {
        val main = project().kotlinExtension().jvm().compilations.getByName("main")
        val options = main.compileTaskProvider.get().compilerOptions as KotlinJvmCompilerOptions

        assertEquals(JvmTarget.JVM_11, options.jvmTarget.get())
        assertTrue("-Xjdk-release=11" in options.freeCompilerArgs.get(), options.freeCompilerArgs.get().toString())
    }

    @JUnitTest
    fun `the target declares Java 11 and the test compilation Java 21`() {
        val jvm = project().kotlinExtension().jvm()

        assertEquals(11, jvm.attributes.getAttribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE))
        assertEquals(21, jvm.compilations.getByName("test").attributes.getAttribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE))
    }

    @JUnitTest
    fun `commonMain has the markers' standard library as api`() {
        val declared = project().configurations.getByName("commonMainApi").dependencies.map { "${it.group}:${it.name}:${it.version}" }

        assertEquals(listOf(BuildVersions.MARKERS_KOTLIN_STDLIB), declared)
    }

    @JUnitTest
    fun `the toolchain is JDK 21`() {
        val toolchain = project().extensions.getByType(JavaPluginExtension::class.java).toolchain

        assertEquals(JavaLanguageVersion.of(21), toolchain.languageVersion.get())
    }

    @JUnitTest
    fun `the API check and detekt's two JVM tasks are on check`() {
        val project = project().evaluated()

        assertTrue(
            project.checkDependencies().containsAll(listOf("apiCheck", "detektMainJvm", "detektTestJvm")),
            project.checkDependencies().toString(),
        )
    }

    @JUnitTest
    fun `detekt builds upon its defaults with the root project's baseline file`() {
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
        val module = ProjectBuilder.builder().withName("module").withParent(root).withProjectDir(projectDir.resolve("module")).build()
            .applying("buildframework.multiplatform-library")

        assertEquals(
            setOf(projectDir.resolve("build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml")),
            module.extensions.getByType(DetektExtension::class.java).config.files,
        )
    }
}
