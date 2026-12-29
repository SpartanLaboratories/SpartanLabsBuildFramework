package com.spartanlabs.testing.support.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.REPOSITORY_PROPERTY
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.StandardCopyOption
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * This repository's own build files, copied into a workspace so that a nested build there is this repository's build
 * without any module's sources: what [BuildLogicSource] copies, the root's `settings.gradle.kts`, `build.gradle.kts`
 * and `gradle.properties`, and the `build.gradle.kts` of each direct sub-folder that has one, `build-logic` apart. The
 * copy's `gradle.properties` is the repository's followed by the harness's defaults, so the defaults win.
 *
 * Logs the number of files at info and a failure at warn, beside what [BuildLogicSource] logs of its own part.
 */
internal object RepositoryBuildFiles {
    private val ROOT_SCRIPTS = listOf("settings.gradle.kts", "build.gradle.kts")
    private const val PROPERTIES = "gradle.properties"

    /**
     * Copies the files into [workspace] on the calling thread, each at its path relative to the repository, replacing a
     * file already there.
     *
     * @param workspace the workspace whose directory becomes the root of the copy.
     * @param repositoryDirectory the path of the repository's root directory; by default the value of the system
     *   property [REPOSITORY_PROPERTY], `null` when it is not set.
     * @return success, or a failure: an [IllegalStateException] when [repositoryDirectory] is `null`, or the
     *   [java.io.IOException] of the copy, a [java.nio.file.NoSuchFileException] for a missing file.
     * @throws java.nio.file.InvalidPathException if [repositoryDirectory] is a path the file system refuses.
     */
    fun copyInto(
        workspace: ProjectWorkspace,
        repositoryDirectory: String? = System.getProperty(REPOSITORY_PROPERTY),
    ): Result<Unit> =
        BuildLogicSource.copyInto(workspace, repositoryDirectory)
            // Never null here, since the copy above fails on null: the check only narrows the type.
            .mapCatching { copy(Path.of(checkNotNull(repositoryDirectory)), workspace.dir) }
            .onSuccess { count -> log.info { "copied $count files of the repository's build into ${workspace.dir}" } }
            .onFailure { log.warn(it) { "could not copy the repository's build files into ${workspace.dir}" } }
            .map { }

    // Returns how many files were written.
    private fun copy(repository: Path, target: Path): Int {
        val moduleScripts = Files.list(repository).use { entries ->
            entries.asSequence()
                .filter { it.fileName.toString() != "build-logic" }
                .map { it.resolve("build.gradle.kts") }
                .filter { Files.isRegularFile(it) }
                .toList()
        }
        val scripts = ROOT_SCRIPTS.map { repository.resolve(it) } + moduleScripts
        scripts.forEach { file ->
            val destination = target.resolve(repository.relativize(file))
            Files.createDirectories(destination.parent)
            Files.copy(file, destination, StandardCopyOption.REPLACE_EXISTING)
        }
        val properties = Files.readString(repository.resolve(PROPERTIES))
        Files.writeString(target.resolve(PROPERTIES), properties + "\n" + SampleProject.GRADLE_PROPERTIES)
        // The one beside the scripts is gradle.properties.
        return scripts.size + 1
    }
}
