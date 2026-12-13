package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction
//endregion

/**
 * Writes the framework's detekt configuration, as a YAML file, to the build directory, where detekt reads it.
 */
// detekt takes its configuration as files, and the framework ships its own inside `build-base`'s jar. A task and not
// the plugin writes it, so a build that reuses the configuration cache after `clean` still has the file.
@CacheableTask
internal abstract class WriteDetektBaselineConfig : DefaultTask() {
    /** The configuration's text. */
    @get:Input
    abstract val content: Property<String>

    /** The file detekt reads. */
    @get:OutputFile
    abstract val configFile: RegularFileProperty

    /** Writes [content] to [configFile], in place of what the file held. */
    @TaskAction
    fun write() {
        val file = configFile.get().asFile
        file.writeText(content.get())
        logger.info("spartanBuild: wrote the framework's detekt configuration to {}", file)
    }
}
