package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.DirectoryProperty
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.Internal
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
import org.gradle.work.DisableCachingByDefault
//endregion

/**
 * The guard of `buildframework.common-check`: fails the build when the shared source directory a check module compiles
 * holds no Kotlin source, so that a wrong path cannot pass as a compilation with no source. Its compilation depends on
 * it. Not cached: it lists one directory.
 *
 * @property directory the shared source directory, `<library>/src/commonMain/kotlin`.
 */
@DisableCachingByDefault(because = "It lists one directory")
abstract class VerifySharedSources : DefaultTask() {

    @get:Internal
    abstract val directory: DirectoryProperty

    /** The Kotlin files under [directory], the task's input. */
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    val sources: ConfigurableFileCollection = project.objects.fileCollection()

    init {
        sources.from(directory.asFileTree.matching { include("**/*.kt") })
    }

    /**
     * Counts the Kotlin files under [directory] and logs the count at info.
     *
     * @throws GradleException if [directory] holds no Kotlin source, naming the directory.
     */
    @TaskAction
    fun verify() {
        val count = sources.files.size
        if (count == 0) {
            throw GradleException("${directory.get().asFile} holds no Kotlin source, so nothing would be compiled for JavaScript")
        }
        logger.info("buildframework: {} shared source files in {}", count, directory.get().asFile)
    }
}
