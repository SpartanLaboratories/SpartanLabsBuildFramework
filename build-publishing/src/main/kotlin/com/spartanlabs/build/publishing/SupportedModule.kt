package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.file.SourceDirectorySet
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.publish.PublishingExtension
import org.gradle.plugin.devel.GradlePluginDevelopmentExtension
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/** The id of Kotlin's plugin for a JVM module, which a library and a Gradle plugin apply. */
internal const val KOTLIN_JVM_PLUGIN = "org.jetbrains.kotlin.jvm"

/** The kinds of module that also publish, each through a form of its own, and that this plugin does not publish. */
private val UNPUBLISHED_KINDS = listOf("org.jetbrains.kotlin.multiplatform", "java-platform")

/** The id of the plugin that publishes to the Gradle Plugin Portal. */
private const val PLUGIN_PUBLISH = "com.gradle.plugin-publish"

/** The id of the plugin that makes a plugin of each script; `kotlin-dsl` applies it. */
private const val PRECOMPILED_SCRIPTS_PLUGIN = "org.gradle.kotlin.kotlin-dsl.precompiled-script-plugins"

/** The id of this plugin, as the messages name it. */
private const val THIS_PLUGIN = "io.github.spartanlaboratories.build.publishing"

/** The message about a module whose Kotlin plugin Dokka's class loader does not find. */
private const val UNSEEN_KOTLIN =
    "Dokka cannot see the module's Kotlin plugin, so the module's API reference would be empty. In the root build " +
        "script, name the plugin that brings Kotlin and the plugins of the build framework with `apply false` beside " +
        "Dokka."

/**
 * Checks that the module is of a kind this plugin publishes. It is for a module whose script has run, when the plugins
 * it applies and the Gradle plugins it declares are known.
 *
 * @return the module's kind.
 * @throws InvalidUserDataException with the first reason not to publish the module, when it is of no such kind, when
 *   what it declares cannot be published as its kind, or when Dokka cannot see the Kotlin plugin of a module with a
 *   jar.
 */
internal fun Project.requireSupportedModule(): ModuleKind {
    val kind = pluginManager.moduleKind()
    refusal(kind)?.let { throw InvalidUserDataException(it) }
    logger.info("spartanBuild: {} publishes a {} through the publication {}", path, kind.noun, kind.publication)
    return kind
}

// The first reason not to publish the module, or null.
private fun Project.refusal(kind: ModuleKind): String? =
    kindRefusal(kind)
        ?: (if (kind == ModuleKind.GRADLE_PLUGIN) pluginRefusal() else null)
        ?: UNSEEN_KOTLIN.takeIf { kind.publishesJar && !findsKotlinPlugin(DokkaExtension::class.java.classLoader) }

// The plugins the module applies: whether they make it a module of one kind, and of one this plugin publishes.
private fun Project.kindRefusal(kind: ModuleKind): String? {
    val applies = pluginManager::hasPlugin
    val unpublished = UNPUBLISHED_KINDS.firstOrNull(applies)
    return when {
        unpublished != null -> noKind("it applies $unpublished")
        applies(PLUGIN_PUBLISH) ->
            "$THIS_PLUGIN does not publish a module with $PLUGIN_PUBLISH: that plugin sets the publication up in a " +
                "form of its own, whose javadoc jar is not the API reference. Leave it out of this module."
        applies(VERSION_CATALOG_PLUGIN) && applies(JAVA_GRADLE_PLUGIN) ->
            "$THIS_PLUGIN publishes a module as one kind, and this one is two: it applies $VERSION_CATALOG_PLUGIN " +
                "and $JAVA_GRADLE_PLUGIN. Put the catalog in a module of its own."
        kind == ModuleKind.VERSION_CATALOG || applies(KOTLIN_JVM_PLUGIN) -> null
        kind == ModuleKind.GRADLE_PLUGIN -> noKind("it applies $JAVA_GRADLE_PLUGIN without $KOTLIN_JVM_PLUGIN")
        else -> noKind("it does not apply $KOTLIN_JVM_PLUGIN")
    }
}

private fun noKind(reason: String): String =
    "$THIS_PLUGIN publishes a Kotlin/JVM library, a Gradle plugin written in Kotlin and a version catalog, and this " +
        "module is none of them: $reason."

// What a Gradle plugin module declares. Only for one, since it reads the block `gradlePlugin`.
private fun Project.pluginRefusal(): String? {
    val development = extensions.getByType(GradlePluginDevelopmentExtension::class.java)
    val scripts = precompiledScripts()
    val other = extensions.getByType(PublishingExtension::class.java).publications.names
        .firstOrNull { it != PLUGIN_PUBLICATION && !it.endsWith(MARKER_SUFFIX) }
    return when {
        !development.isAutomatedPublishing ->
            "$THIS_PLUGIN publishes a Gradle plugin through the publications Gradle makes for it, and this module " +
                "has none: gradlePlugin.automatedPublishing is false. Leave it at its default, true."
        development.plugins.isEmpty() ->
            "$THIS_PLUGIN publishes the plugins a module declares, and this module declares none once its script has " +
                "run. Declare each in gradlePlugin { plugins { } }, or, to publish the module as a library, leave " +
                "out $JAVA_GRADLE_PLUGIN, which kotlin-dsl applies too."
        scripts.isNotEmpty() ->
            "$THIS_PLUGIN publishes a Gradle plugin that is a class, and this module has a precompiled script " +
                "plugin: ${named(scripts)}. The API reference, which is published as the javadoc jar, fails on the " +
                "class Gradle generates for such a script. Write the plugin as a class that implements Gradle's " +
                "Plugin and declare it in gradlePlugin { plugins { } }."
        other != null ->
            "$THIS_PLUGIN publishes a Gradle plugin as Gradle's own publication '$PLUGIN_PUBLICATION' and one marker " +
                "for each plugin, and this module has another publication: '$other'. Remove that one. To choose the " +
                "jars, call `mavenPublishing { configure(GradlePlugin(javadocJar, sourcesJar)) }`."
        else -> null
    }
}

// The scripts kotlin-dsl makes plugins of, by the pattern its own plugin selects them with.
private fun Project.precompiledScripts(): List<File> {
    if (!pluginManager.hasPlugin(PRECOMPILED_SCRIPTS_PLUGIN)) return emptyList()
    val main = extensions.getByType(JavaPluginExtension::class.java).sourceSets.getByName("main")
    val kotlin = (main as ExtensionAware).extensions.getByName("kotlin") as SourceDirectorySet
    return kotlin.matching { it.include("**/*.gradle.kts") }.files.sorted()
}

// The first script by its path from the module's directory, or by its name where it is outside, and how many more.
private fun Project.named(scripts: List<File>): String {
    val first = scripts.first()
    val name = first.pathIn(projectDir) ?: first.name
    return if (scripts.size == 1) name else "$name, and ${scripts.size - 1} more"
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
