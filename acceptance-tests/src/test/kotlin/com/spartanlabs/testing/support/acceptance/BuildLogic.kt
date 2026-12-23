package com.spartanlabs.testing.support.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/**
 * Returns a copy of this sample with the build `build-logic` beside its own files: a `kotlin-dsl` build whose one
 * dependency is the marker of [pluginId], and whose one precompiled script plugin, `library-convention`, is
 * [convention]. Only that build's three files are added: its settings, its build script and the script plugin.
 *
 * Precondition: the sample's own settings include the build, with `includeBuild("build-logic")` in `pluginManagement`.
 * This function neither adds that statement nor checks for it, and the copy keeps the sample's settings as they are.
 * This sample is unchanged.
 *
 * @param source the plugin source the marker is resolved from, at its version; it also supplies the repositories
 * written into the settings of `build-logic`.
 * @param pluginId the id of the plugin whose marker the build depends on.
 * @param convention the full text of the script plugin.
 * @return the new sample.
 */
internal fun SampleProject.withBuildLogic(
    source: PluginSource.Published,
    pluginId: String,
    convention: String,
): SampleProject {
    val marker = "$pluginId:$pluginId.gradle.plugin:${source.version}"
    val repositories = source.repositoryStatements().joinToString("\n") { "        $it" }
    //language=kotlin
    val settings = """
        |pluginManagement {
        |    repositories { gradlePluginPortal() }
        |}
        |
        |dependencyResolutionManagement {
        |    repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
        |    repositories {
        |$repositories
        |    }
        |}
        |
        |rootProject.name = "build-logic"
        |""".trimMargin()
    //language=kotlin
    val script = """
        |plugins { `kotlin-dsl` }
        |
        |dependencies { implementation("$marker") }
        |""".trimMargin()
    return withFile("build-logic/settings.gradle.kts", settings)
        .withFile("build-logic/build.gradle.kts", script)
        .withFile("build-logic/src/main/kotlin/library-convention.gradle.kts", convention)
}
