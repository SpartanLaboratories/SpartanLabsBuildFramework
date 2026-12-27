package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.PluginManager
import org.gradle.api.provider.Provider
//endregion

//region the plugins that give a module its kind
/** The id of Gradle's plugin for the development of Gradle plugins. */
internal const val JAVA_GRADLE_PLUGIN = "java-gradle-plugin"

/** The id of Gradle's plugin that publishes a version catalog. */
internal const val VERSION_CATALOG_PLUGIN = "version-catalog"

/** The id of Gradle's plugin that gives a module `check` and `assemble`. Signing applies it, so every module has it. */
internal const val LIFECYCLE_PLUGIN = "lifecycle-base"
//endregion

/**
 * A kind of module this plugin publishes. The list is the plugin's own: a library cannot add to it.
 *
 * @property noun what a message calls a module of the kind.
 * @property publication the name of the module's main publication.
 * @property publishesJar whether the kind publishes a jar. The checks of the jar and the API reference are for such
 *   kinds.
 */
internal enum class ModuleKind(val noun: String, val publication: String, val publishesJar: Boolean) {
    /** A Kotlin/JVM library. */
    LIBRARY("library", PUBLICATION, publishesJar = true),

    /** A module of Gradle plugins, whose publications Gradle makes: the module's own and a marker for each plugin. */
    GRADLE_PLUGIN("Gradle plugin", PLUGIN_PUBLICATION, publishesJar = true),

    /** A Gradle version catalog. */
    VERSION_CATALOG("version catalog", PUBLICATION, publishesJar = false),
    ;

    /** The name Gradle gives the task that writes the module metadata of [publication]. */
    val metadataTask: String
        get() = "generateMetadataFileFor${publication.replaceFirstChar(Char::uppercaseChar)}Publication"
}

/**
 * The kind the applied plugins make this module. Total: what no kind fits is a library, and is refused as one.
 *
 * @return the kind by the plugins applied when it is called.
 */
internal fun PluginManager.moduleKind(): ModuleKind = when {
    // First: a catalog that has Kotlin for its tests is still a catalog.
    hasPlugin(VERSION_CATALOG_PLUGIN) -> ModuleKind.VERSION_CATALOG
    hasPlugin(JAVA_GRADLE_PLUGIN) -> ModuleKind.GRADLE_PLUGIN
    else -> ModuleKind.LIBRARY
}

/**
 * The module's kind, read when it is asked for, so a plugin applied after this one counts.
 *
 * @return a provider of the kind.
 */
internal fun Project.moduleKind(): Provider<ModuleKind> {
    // The manager and not the project: the provider is kept with the tasks that read it.
    val plugins = pluginManager
    return providers.provider { plugins.moduleKind() }
}
