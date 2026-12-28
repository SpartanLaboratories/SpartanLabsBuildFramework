package com.spartanlabs.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.kotlinFloorRelease
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Property
import org.gradle.api.provider.Provider
import org.jetbrains.kotlin.buildtools.api.ExperimentalBuildToolsApi
import org.jetbrains.kotlin.gradle.ExperimentalKotlinGradlePluginApi
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.plugin.getKotlinPluginVersion
//endregion

/**
 * Makes `spartanBuild.kotlinFloor` the default of the version of the Kotlin standard library the module publishes.
 * Unset, and with a value that is no release, the version is the Kotlin plugin's.
 *
 * It is for the thread that configures the project.
 *
 * @param kotlin the module's Kotlin extension.
 * @param floor the setting.
 */
// compilerVersion is experimental in the Kotlin plugin, which has it as its own default of the property.
@OptIn(ExperimentalSpartanBuildApi::class, ExperimentalKotlinGradlePluginApi::class, ExperimentalBuildToolsApi::class)
internal fun Project.followKotlinFloor(kotlin: KotlinJvmProjectExtension, floor: Property<String>) {
    // An invalid floor leaves the standard library alone: every Kotlin compile task fails on it and names the setting.
    val release = floor.map { kotlinFloorRelease(it).getOrNull()?.toString() }
    val property = coreKotlinLibrariesVersion(kotlin)
    if (property != null) {
        property.convention(release.orElse(kotlin.compilerVersion))
        logger.info(
            "spartanBuild: {} gives the Kotlin plugin's coreKotlinLibrariesVersion the default of " +
                "spartanBuild.kotlinFloor",
            path,
        )
    } else {
        // Inside another afterEvaluate, so that it runs after every action the script and the plugins have added.
        afterEvaluate { afterEvaluate { writeStandardLibrary(kotlin, release) } }
    }
}

// The floor is asked first: with none, the extension's value is not read, so a build without the setting is untouched.
// A value that still is the Kotlin plugin's version is taken for its default, which a script has not replaced.
private fun Project.writeStandardLibrary(kotlin: KotlinJvmProjectExtension, release: Provider<String>) {
    val promised = release.orNull ?: return
    val current = kotlin.coreLibrariesVersion
    if (current == getKotlinPluginVersion()) {
        kotlin.coreLibrariesVersion = promised
        logger.info("spartanBuild: {} publishes kotlin-stdlib {} by spartanBuild.kotlinFloor", path, promised)
    } else {
        logger.debug("spartanBuild: {} keeps the kotlin-stdlib version {} that its script states", path, current)
    }
}

/**
 * The Kotlin plugin's property for the version of the core Kotlin libraries, which it has from 2.5.20-Beta1 on.
 *
 * @param kotlin the module's Kotlin extension; any object, so that a stand-in serves.
 * @return the property of a public method `getCoreKotlinLibrariesVersion()` without parameters; `null` without one.
 */
// By name, since the framework is compiled against a Kotlin plugin that does not have it.
@Suppress("UNCHECKED_CAST")
internal fun coreKotlinLibrariesVersion(kotlin: Any): Property<String>? =
    kotlin.javaClass.methods
        .firstOrNull { it.name == "getCoreKotlinLibrariesVersion" && it.parameterCount == 0 }
        ?.invoke(kotlin) as Property<String>?
