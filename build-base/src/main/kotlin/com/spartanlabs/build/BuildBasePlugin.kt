package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Plugin
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.jvm.toolchain.JavaLanguageVersion
//endregion

/**
 * The base plugin, `io.github.spartanlaboratories.build.base`: the conventions of a library that do not depend on its
 * Kotlin target. It registers the settings `spartanBuild`, makes the toolchain setting the default of Gradle's own, and
 * brings detekt to a module that applies the Kotlin JVM plugin or Kotlin Multiplatform. Among the settings, the default
 * of the Kotlin language version follows the Kotlin floor while that is set.
 *
 * It reads no setting while it is applied, and applies neither Kotlin plugin itself. The named test sets come in
 * through [registerTestSetTasks] and [addTestDependencies], which the plugin that brings the Kotlin target calls.
 */
internal class BuildBasePlugin : Plugin<Project> {
    override fun apply(target: Project) {
        val settings = target.extensions.create(EXTENSION_NAME, SpartanBuildExtension::class.java)
        target.setDefaults(settings)
        target.defaultToolchain(settings)
        target.analyseKotlin(settings.staticAnalysis)
        target.logger.info("spartanBuild: base plugin {} applied in {}", BuildVersions.FRAMEWORK, target.path)
    }

    // For kotlinFloorRelease, which is Experimental.
    @OptIn(ExperimentalSpartanBuildApi::class)
    private fun Project.setDefaults(settings: SpartanBuildExtension) {
        with(settings) {
            javaFloor.convention(DEFAULT_JAVA_FLOOR)
            javaToolchain.convention(DEFAULT_JAVA_TOOLCHAIN)
            // An invalid floor fails whatever reads the language version, and the failure names the floor.
            kotlinLanguageVersion.convention(
                kotlinFloor.map { floor -> kotlinFloorRelease(floor).getOrThrow().let { "${it.major}.${it.minor}" } }
                    .orElse(DEFAULT_KOTLIN_VERSION),
            )
            // kotlinApiVersion has no default: unset, it is the language version the library compiles at, also one a
            // script sets in Kotlin's own block.
            testSets.packageRoot.convention(DEFAULT_TEST_PACKAGE_ROOT)
            // A value set after the base plugin's conventions have used the old one would change nothing, so it fails.
            listOf(javaToolchain, kotlinFloor, testSets.packageRoot, testSets.packageSuffix)
                .forEach { it.finalizeValueOnRead() }
        }
        val rootConfig = layout.settingsDirectory.file(ROOT_DETEKT_CONFIG)
        // Looks for the file each time the setting is read, not when the plugin is applied.
        settings.staticAnalysis.configFile.convention(provider { rootConfig.takeIf { it.asFile.exists() } })
    }

    // A convention, so a toolchain the script sets in Gradle's or Kotlin's own DSL wins.
    private fun Project.defaultToolchain(settings: SpartanBuildExtension) {
        pluginManager.withPlugin("java-base") {
            extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion
                .convention(settings.javaToolchain.map(JavaLanguageVersion::of))
        }
    }

    // detekt's plugin cannot be created without the Kotlin Gradle plugin on its class path, and a module without Kotlin
    // has no code for it, so detekt comes with the Kotlin plugin. A module can apply only one of the two.
    private fun Project.analyseKotlin(settings: StaticAnalysisSettings) {
        pluginManager.withPlugin("org.jetbrains.kotlin.jvm") {
            applyDetekt(settings)
            CompilationAnalysis.joinJvmCompilations(this)
        }
        pluginManager.withPlugin("org.jetbrains.kotlin.multiplatform") {
            applyDetekt(settings)
            CompilationAnalysis.joinMultiplatformCompilations(this)
        }
    }

    private companion object {
        const val EXTENSION_NAME = "spartanBuild"

        const val DEFAULT_JAVA_FLOOR = 11
        const val DEFAULT_JAVA_TOOLCHAIN = 21
        const val DEFAULT_KOTLIN_VERSION = "2.5"
        const val DEFAULT_TEST_PACKAGE_ROOT = "com.spartanlabs.testing"

        /** The library's own detekt configuration, relative to the settings directory. */
        const val ROOT_DETEKT_CONFIG = "config/detekt/detekt.yml"
    }
}
