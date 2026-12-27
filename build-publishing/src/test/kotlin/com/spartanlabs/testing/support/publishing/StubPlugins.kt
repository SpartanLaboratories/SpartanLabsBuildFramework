package com.spartanlabs.testing.support.publishing

//region 2. Intended Function
import org.gradle.api.Plugin
import org.gradle.api.Project
//endregion

// Plugins that stand in, in memory, for two that the tests cannot have on their class path. Each is applied by the id
// of the real one, through its descriptor in the tests' resources. A nested build does not see them.

/**
 * Stands in for the plugin that makes a Gradle plugin of each precompiled script, which `kotlin-dsl` applies. It does
 * nothing: what the publishing plugin asks is whether the id is applied.
 */
internal class PrecompiledScriptPluginsStub : Plugin<Project> {
    override fun apply(target: Project) = Unit

    companion object {
        /** The id of the real plugin. */
        const val ID: String = "org.gradle.kotlin.kotlin-dsl.precompiled-script-plugins"
    }
}

/** Stands in for the plugin of the Gradle Plugin Portal: it applies `java-gradle-plugin`, as the real one does. */
internal class PluginPublishStub : Plugin<Project> {
    override fun apply(target: Project) {
        target.pluginManager.apply("java-gradle-plugin")
    }

    companion object {
        /** The id of the real plugin. */
        const val ID: String = "com.gradle.plugin-publish"
    }
}
