package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

/** The id of the Kotlin plugin of a library this plugin publishes. */
internal const val KOTLIN_JVM_PLUGIN = "org.jetbrains.kotlin.jvm"

/** Kinds of module that also publish, each through a publication of its own form. */
private val OTHER_KINDS =
    listOf("org.jetbrains.kotlin.multiplatform", "java-gradle-plugin", "version-catalog", "java-platform")

/**
 * Checks that the module is a Kotlin/JVM library Dokka can document. It is for a module whose script has run, when the
 * plugins it applies are known.
 *
 * @throws InvalidUserDataException when the module is of another kind or applies no Kotlin/JVM plugin, or when Dokka
 *   cannot see the module's Kotlin plugin.
 */
internal fun Project.requireSupportedModule() {
    val otherKind = OTHER_KINDS.firstOrNull(pluginManager::hasPlugin)
    val reason = when {
        otherKind != null -> "it applies $otherKind"
        !pluginManager.hasPlugin(KOTLIN_JVM_PLUGIN) -> "it does not apply $KOTLIN_JVM_PLUGIN"
        else -> null
    }
    if (reason != null) {
        throw InvalidUserDataException(
            "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, and this module is not " +
                "one: $reason.",
        )
    }
    if (!findsKotlinPlugin(DokkaExtension::class.java.classLoader)) {
        throw InvalidUserDataException(
            "Dokka cannot see the module's Kotlin plugin, so the library's API reference would be empty. In the root " +
                "build script, name the plugins of the build framework with `apply false` beside Dokka.",
        )
    }
}

/**
 * Whether a class loader finds the Kotlin Gradle plugin, whose types Dokka reads a module's source sets through.
 *
 * @param loader the class loader.
 * @return whether it finds the plugin.
 */
internal fun findsKotlinPlugin(loader: ClassLoader): Boolean =
    // By name, through the loader given: what counts is whether Dokka's loader sees the plugin, and a reference to the
    // class in code would be resolved through this plugin's own loader instead.
    runCatching { Class.forName("org.jetbrains.kotlin.gradle.plugin.KotlinBasePlugin", false, loader) }.isSuccess
