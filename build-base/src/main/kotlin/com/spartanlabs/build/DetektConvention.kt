package com.spartanlabs.build

//region 2. Intended Function
import dev.detekt.gradle.DetektGenerateConfigTask
import dev.detekt.gradle.extensions.DetektExtension
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.BufferedReader
//endregion

/** The framework's detekt configuration in this jar; `build-logic` reads the same file from this module's sources. */
private const val BASELINE_RESOURCE = "/META-INF/spartanlabs/detekt-baseline.yml"

/**
 * Applies detekt and layers its configuration: the framework's overrides win over detekt's default rule set, and the
 * library's own file, if it has one, wins over both. detekt reads the overrides from
 * `spartan-build/detekt-baseline.yml` in the build directory, which the task `writeDetektBaselineConfig` writes.
 *
 * detekt's task `detektGenerateConfig` writes the default rule set's configuration to the build directory, for the
 * author of that file to copy rules from.
 *
 * @receiver a project with the Kotlin Gradle plugin on its class path, which detekt's plugin needs.
 * @param settings names the library's own file, if it has one.
 */
internal fun Project.applyDetekt(settings: StaticAnalysisSettings) {
    pluginManager.apply("dev.detekt")
    val baseline = tasks.register("writeDetektBaselineConfig", WriteDetektBaselineConfig::class.java) { task ->
        task.description = "Writes the framework's detekt configuration, which a library's own file overrides."
        task.content.set(provider { baselineConfig() })
        task.configFile.set(layout.buildDirectory.file("spartan-build/detekt-baseline.yml"))
    }
    extensions.configure(DetektExtension::class.java) { detekt ->
        detekt.buildUponDefaultConfig.convention(true)
        // detekt merges the files rule by rule and the later file wins: the framework's first, the library's last. An
        // absent provider in a file collection fails, so no file is an empty list.
        detekt.config.setFrom(
            baseline.flatMap { it.configFile },
            settings.configFile.map { listOf(it) }.orElse(emptyList()),
        )
    }
    // By default this task writes to the last file of `config`. In a library without its own that is the framework's,
    // which the analyses read; in a library's own, read last, detekt's defaults would undo the framework's overrides.
    tasks.withType(DetektGenerateConfigTask::class.java).configureEach { task ->
        task.description = "Writes detekt's default configuration to the build directory, to copy rules from."
        task.configFile.convention(layout.buildDirectory.file("spartan-build/detekt-defaults.yml"))
    }
    logger.info("spartanBuild: detekt analyses the Kotlin compilations of {}", path)
}

private fun baselineConfig(): String =
    checkNotNull(WriteDetektBaselineConfig::class.java.getResourceAsStream(BASELINE_RESOURCE)) {
        "build-base has no $BASELINE_RESOURCE"
    }.bufferedReader().use(BufferedReader::readText)
