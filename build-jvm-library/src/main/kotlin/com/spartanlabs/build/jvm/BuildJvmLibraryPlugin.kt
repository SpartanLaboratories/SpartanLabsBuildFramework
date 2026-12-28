package com.spartanlabs.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.SpartanBuildExtension
import com.spartanlabs.build.SpartanBuildFramework
import com.spartanlabs.build.addTestDependencies
import com.spartanlabs.build.kotlinFloorRelease
import com.spartanlabs.build.registerTestSetTasks
//endregion

//region 2. Intended Function
import javax.inject.Inject
import kotlinx.validation.ApiValidationExtension
import kotlinx.validation.KotlinApiBuildTask
import org.gradle.api.JavaVersion
import org.gradle.api.Plugin
import org.gradle.api.Project
import org.gradle.api.configuration.BuildFeatures
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.SourceSet
import org.gradle.api.tasks.compile.JavaCompile
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.Callable
//endregion

/**
 * The JVM library plugin, `io.github.spartanlaboratories.build.jvm-library`: makes a module a Kotlin/JVM library of the
 * organization. It applies the base plugin, `java-library`, the Kotlin JVM plugin and the binary-compatibility
 * validator, hands the settings of `spartanBuild` to the compilers and the validator, turns explicit API mode on where
 * the build has chosen no mode, and gives the `test` source set the named test sets and the test dependencies.
 *
 * While `spartanBuild.kotlinFloor` is set, it is the default of the Kotlin language version and of the `kotlin-stdlib`
 * the library publishes. A value that is no Kotlin release fails every Kotlin compilation.
 *
 * It reads no setting of `spartanBuild` while it is applied. What a script sets itself wins, also when it is set before
 * this plugin is applied: the explicit API mode, in Kotlin's own block or on a compile task the Kotlin versions and the
 * `jvmTarget`, and the standard library, as a dependency or as Kotlin's `coreLibrariesVersion`. A `jvmTarget` on a
 * Kotlin compile task needs the same `release` on the Java compile task of its source set: the Kotlin plugin fails a
 * build where the two differ.
 *
 * Beside a `build-base` of another framework version it fails when it is applied, with an `InvalidUserDataException`
 * that names both versions.
 *
 * With Gradle's isolated projects it cannot be applied to a project that has projects below it, because the validator
 * configures each of them. When the validator's failure there is a violation of isolated projects, the plugin fails
 * with a `GradleScriptException` that names the project, the reason and both ways out, and has Gradle's failure as its
 * cause. Any other failure of the validator is thrown on as it is. Where Gradle defers the violations or is told to
 * ignore them, the plugin adds nothing.
 *
 * @param features Gradle's build features; the plugin reads whether isolated projects are on when applying the
 *   validator has failed.
 */
// For the version of build-base, for the base plugin's target seam that addTestSets calls, and for the floor's release.
@OptIn(ExperimentalSpartanBuildApi::class)
internal class BuildJvmLibraryPlugin @Inject constructor(private val features: BuildFeatures) : Plugin<Project> {
    override fun apply(target: Project) {
        // Comes first: a build-base of another version may lack what the rest of this class calls.
        checkFrameworkVersion(SpartanBuildFramework.version).getOrThrow()

        APPLIED_PLUGINS.forEach(target.pluginManager::apply)
        target.applyValidator()
        val settings = target.extensions.getByType(SpartanBuildExtension::class.java)
        target.configureCompilers(settings)
        target.followKotlinFloor(
            target.extensions.getByType(KotlinJvmProjectExtension::class.java),
            settings.kotlinFloor,
        )
        target.excludeMarkedApi(settings)
        target.addTestSets()
        target.logger.info("spartanBuild: JVM library plugin {} applied in {}", BuildVersions.FRAMEWORK, target.path)
    }

    private fun Project.applyValidator() {
        // Under isolated projects Gradle refuses the validator's configuration of a project below this one, and its
        // message says neither that the project below is the reason nor what to do, so the failure is explained here.
        runCatching { pluginManager.apply(API_VALIDATOR) }.getOrElse { failure ->
            val isolated = features.isolatedProjects.active.get()
            throw explainValidatorFailure(failure, displayName, isolated, childProjects.isNotEmpty())
        }
    }

    private fun Project.configureCompilers(settings: SpartanBuildExtension) {
        val floor = settings.javaFloor.map { jvmTarget(it).getOrThrow() }
        val language = settings.kotlinLanguageVersion.map { kotlinVersion("kotlinLanguageVersion", it).getOrThrow() }
        // Absent until a library sets it. While it is absent, the compiler takes the language version it compiles at,
        // which may be one the script sets in Kotlin's own block.
        val api = settings.kotlinApiVersion.map { kotlinVersion("kotlinApiVersion", it).getOrThrow() }
        val kotlinRelease = settings.kotlinFloor.map { kotlinFloorRelease(it).getOrThrow().toString() }
        val kotlin = extensions.getByType(KotlinJvmProjectExtension::class.java)
        // Conventions, and explicit API mode only where no mode is chosen: a build may have set its own values already,
        // for example in reaction to the Kotlin plugin, which is applied just above.
        if (kotlin.explicitApi == null) kotlin.explicitApi()
        kotlin.compilerOptions {
            languageVersion.convention(language)
            apiVersion.convention(api)
            jvmTarget.convention(floor)
        }
        // jvmTarget sets the class files' version alone; this limits the Java API the sources may use as well. Each
        // compile task takes it from its own jvmTarget, because the compiler refuses a limit that differs from it.
        tasks.withType(KotlinJvmCompile::class.java).configureEach { task ->
            val options = task.compilerOptions
            options.freeCompilerArgs.add(options.jvmTarget.map { "-Xjdk-release=${it.target}" })
            // Also fails the compilation on an invalid floor where the script states the language version itself.
            task.inputs.property("spartanBuild.kotlinFloor", kotlinRelease).optional(true)
        }
        // The task's option and not `java { targetCompatibility }`, which takes no provider. Gradle publishes it as the
        // library's org.gradle.jvm.version, also when the library has no Java source. It follows the jvmTarget of
        // Kotlin's target, which is the extension's until a script sets another there: the Kotlin plugin fails a build
        // with releases that differ. Kotlin writes Java 8 as "1.8", which JavaVersion reads as 8.
        val release = kotlin.target.compilerOptions.jvmTarget
            .map { JavaVersion.toVersion(it.target).majorVersion.toInt() }
        tasks.withType(JavaCompile::class.java).configureEach { it.options.release.convention(release) }
    }

    private fun Project.excludeMarkedApi(settings: SpartanBuildExtension) {
        val validation = extensions.getByType(ApiValidationExtension::class.java)
        val marker = settings.experimentalMarker.map { annotationName(it).getOrThrow() }
        // The validator's extension holds plain values, which cannot follow a setting; its task's property can. The
        // markers a script sets on the extension are kept.
        tasks.withType(KotlinApiBuildTask::class.java).configureEach { task ->
            task.nonPublicMarkers.set(provider { validation.nonPublicMarkers + listOfNotNull(marker.orNull) })
        }
    }

    private fun Project.addTestSets() {
        val test = extensions.getByType(JavaPluginExtension::class.java).sourceSets
            .getByName(SourceSet.TEST_SOURCE_SET_NAME)
        // Read when a task needs it: a script that adds to the source set's class path replaces the collection.
        registerTestSetTasks(test.output.classesDirs, files(Callable { test.runtimeClasspath }))
        addTestDependencies(test.implementationConfigurationName, test.runtimeOnlyConfigurationName)
    }

    private companion object {
        /** The ids of the plugins a library gets from this one, but for [API_VALIDATOR], which comes after them. */
        val APPLIED_PLUGINS = listOf(
            "io.github.spartanlaboratories.build.base",
            "java-library",
            "org.jetbrains.kotlin.jvm",
        )

        /** The id of the binary-compatibility validator. */
        const val API_VALIDATOR = "org.jetbrains.kotlinx.binary-compatibility-validator"
    }
}
