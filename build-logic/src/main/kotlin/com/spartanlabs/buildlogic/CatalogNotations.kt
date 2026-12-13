package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.provider.Provider
import org.gradle.plugin.use.PluginDependency
//endregion

/**
 * A plugin's marker coordinates, `<id>:<id>.gradle.plugin:<version>`, from its catalog entry. With the marker on its
 * class path, a plugin module applies the plugin by id, at the catalog's version.
 *
 * `build-logic/build.gradle.kts` holds a copy of this function and of [notation]: a build cannot use its own main
 * classes in its build script.
 *
 * @return the coordinates, as lazy as the catalog entry.
 */
fun Provider<PluginDependency>.marker(): Provider<String> =
    map { plugin -> "${plugin.pluginId}:${plugin.pluginId}.gradle.plugin:${plugin.version.requiredVersion}" }

/**
 * A library's dependency notation, `<group>:<name>[:<version>]`, from its catalog entry; an entry with no version gives
 * a notation with none.
 *
 * @return the notation, as lazy as the catalog entry.
 */
fun Provider<MinimalExternalModuleDependency>.notation(): Provider<String> =
    map { library ->
        listOf(library.module.group, library.module.name, library.versionConstraint.requiredVersion)
            .filter(String::isNotEmpty)
            .joinToString(":")
    }
