package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

/**
 * The Kotlin versions a module compiles at, each as `"major.minor"`, read from the options of its Kotlin target, where
 * the JVM library plugin puts the settings `kotlinLanguageVersion` and `kotlinApiVersion` and a script may put its own.
 *
 * @param project a project with the Kotlin JVM plugin.
 */
// A class of its own: the module compiles against the Kotlin Gradle plugin, and runs without it in a build that has
// none.
internal class KotlinVersions(project: Project) {
    private val options = project.extensions.getByType(KotlinJvmProjectExtension::class.java).target.compilerOptions

    /** The language version: the one the options name, or the Kotlin plugin's own default. */
    val language: Provider<String> = options.languageVersion.orElse(KotlinVersion.DEFAULT).map { it.version }

    /** The API version the options name; absent when they name none. */
    val api: Provider<String> = options.apiVersion.map { it.version }
}
