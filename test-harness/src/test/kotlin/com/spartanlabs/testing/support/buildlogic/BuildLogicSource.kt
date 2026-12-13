package com.spartanlabs.testing.support.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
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
 * The sources of this repository's `build-logic` and its two catalog files, copied into a workspace so that a sample
 * there reaches the conventions the way the repository does: through `pluginManagement { includeBuild("build-logic") }`,
 * with no injected plugin classpath.
 *
 * Only `build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts` and the files under `build-logic/src/main` are
 * copied, never `build/`, `.gradle/` or the tests, so no nested build works in the directory the outer build is
 * executing in. The copy's settings read the catalogs one directory up, so `gradle/libs.versions.toml` and
 * `gradle/build.versions.toml` are copied beside it.
 */
internal object BuildLogicSource {
    /**
     * The system property that names the repository's root directory. `test-harness`'s build script sets it on four
     * tasks: `gatingTest` and `test`, which run the gating tests, and `integrationTest` and `nonfunctionalTest`, which
     * copy `build-logic` into their samples.
     */
    const val REPOSITORY_PROPERTY: String = "buildframework.repository.dir"

    // The files copied one by one; the files under MAIN_SOURCES are copied with them.
    private val FILES = listOf(
        "build-logic/settings.gradle.kts",
        "build-logic/build.gradle.kts",
        "gradle/libs.versions.toml",
        "gradle/build.versions.toml",
    )

    private const val MAIN_SOURCES = "build-logic/src/main"

    /**
     * Copies `build-logic`'s settings file, build script and `src/main` into `build-logic/` of [workspace], and the two
     * catalog files into its `gradle/`, on the calling thread, each file at its path relative to the repository,
     * replacing a file already there.
     *
     * @param workspace the workspace that holds the sample.
     * @param repositoryDirectory the repository's root directory; the value of [REPOSITORY_PROPERTY] by default, `null`
     *   when that property is not set.
     * @return success, or a failure: an [IllegalStateException] naming [REPOSITORY_PROPERTY] when [repositoryDirectory]
     *   is `null` (the test was not run through a task that sets it), or the [java.io.IOException] of the copy, as for
     *   a repository without `build-logic/src/main`.
     * @throws java.nio.file.InvalidPathException if [repositoryDirectory] is a path the file system refuses; nothing is
     *   copied.
     */
    fun copyInto(
        workspace: ProjectWorkspace,
        repositoryDirectory: String? = System.getProperty(REPOSITORY_PROPERTY),
    ): Result<Unit> =
        (
            repositoryDirectory?.let { Result.success(Path.of(it)) }
                ?: Result.failure(
                    IllegalStateException(
                        "System property $REPOSITORY_PROPERTY is not set; run through the integrationTest or " +
                            "nonfunctionalTest task of test-harness",
                    ),
                )
            )
            .mapCatching { repository -> copy(repository, workspace.dir) }
            .onSuccess { count -> log.info { "copied $count files of build-logic and the catalogs into ${workspace.dir}" } }
            .onFailure { log.warn(it) { "could not copy build-logic into ${workspace.dir}" } }
            .map { }

    // Copies each file to its repository-relative path under the target and returns how many were copied.
    private fun copy(repository: Path, target: Path): Int {
        val mainSources = Files.walk(repository.resolve(MAIN_SOURCES)).use { paths ->
            paths.asSequence().filter { Files.isRegularFile(it) }.toList()
        }
        val files = FILES.map { repository.resolve(it) } + mainSources
        files.forEach { file ->
            val destination = target.resolve(repository.relativize(file))
            Files.createDirectories(destination.parent)
            Files.copy(file, destination, StandardCopyOption.REPLACE_EXISTING)
        }
        return files.size
    }
}
