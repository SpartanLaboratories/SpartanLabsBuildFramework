package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Project
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmExtension
import org.jetbrains.kotlin.gradle.plugin.KotlinCompilation
import org.jetbrains.kotlin.gradle.plugin.KotlinTargetsContainer
//endregion

/**
 * Joins the detekt task that resolves types for a Kotlin compilation to `check`, for each compilation a module has.
 *
 * detekt joins only its plain `detekt` task to `check`, and that task has no classpath, so a rule that needs types
 * never runs there. The task of a compilation is `detekt<Compilation>` with the Kotlin JVM plugin and
 * `detekt<Compilation><Target>` with Kotlin Multiplatform. detekt registers one only where it can resolve types, so a
 * JavaScript or native compilation adds nothing to `check`.
 *
 * This is the only code that names types of the Kotlin Gradle plugin. `build-base` compiles against that plugin without
 * bringing it, and Gradle loads this class only in a module that applies one of the Kotlin plugins.
 */
internal object CompilationAnalysis {
    /**
     * Joins the compilations of a project that applies the Kotlin JVM plugin, the ones added later included.
     *
     * @param project the project.
     */
    fun joinJvmCompilations(project: Project) {
        project.extensions.getByType(KotlinJvmExtension::class.java).target.compilations
            .configureEach { compilation -> project.joinToCheck(compilation, target = "") }
    }

    /**
     * Joins the compilations of every target of a project that applies Kotlin Multiplatform, the ones added later
     * included.
     *
     * @param project the project.
     */
    fun joinMultiplatformCompilations(project: Project) {
        project.extensions.getByType(KotlinTargetsContainer::class.java).targets.configureEach { target ->
            target.compilations.configureEach { compilation -> project.joinToCheck(compilation, target.name) }
        }
    }

    private fun Project.joinToCheck(compilation: KotlinCompilation<*>, target: String) {
        val analysis = "detekt${compilation.name.capitalized()}${target.capitalized()}"
        // Looked up by name when the task graph is built: detekt registers the task in a reaction of its own, which may
        // run after this one, and for some compilations never.
        val registered = provider { tasks.names.filter { it == analysis } }
        tasks.named("check") { check -> check.dependsOn(registered) }
    }

    private fun String.capitalized() = replaceFirstChar(Char::uppercaseChar)
}
