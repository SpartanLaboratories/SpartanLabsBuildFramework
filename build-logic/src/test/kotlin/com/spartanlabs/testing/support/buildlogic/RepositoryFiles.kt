package com.spartanlabs.testing.support.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The repository root, from the system property `buildframework.repository.dir`, which build-logic's `gatingTest`,
 * `integrationTest`, `nonfunctionalTest` and `test` tasks set.
 *
 * @throws IllegalStateException if the property is not set (the test runs outside those tasks).
 */
internal val repositoryRoot: File
    get() = File(
        checkNotNull(System.getProperty("buildframework.repository.dir")) {
            "buildframework.repository.dir is not set: run the test through build-logic's gatingTest, integrationTest, " +
                "nonfunctionalTest or test task"
        },
    )

/**
 * The text of the repository file at [path], read as UTF-8 on the calling thread, its line endings unchanged: a Windows
 * checkout's CRLF reaches the caller.
 *
 * @param path the file's path relative to the repository root, with forward slashes.
 * @return the file's text.
 * @throws IllegalStateException if the system property `buildframework.repository.dir` is not set, as
 *   [repositoryRoot] says.
 * @throws java.io.FileNotFoundException if the file does not exist.
 */
internal fun readRepositoryFile(path: String): String = repositoryRoot.resolve(path).readText()

/**
 * The lines of a build script's `plugins` block, up to its closing brace, trimmed, without the blank ones and the
 * comments. The script is read on the calling thread.
 *
 * @param path the script's path relative to the repository root, with forward slashes.
 * @return the block's lines in order, none when the script has no such block.
 * @throws IllegalStateException if the system property `buildframework.repository.dir` is not set, as
 *   [repositoryRoot] says.
 * @throws java.io.FileNotFoundException if the file does not exist.
 */
internal fun pluginLines(path: String): List<String> = readRepositoryFile(path).lines().map(String::trim)
    .dropWhile { it != "plugins {" }.drop(1).takeWhile { it != "}" }
    .filterNot { it.isEmpty() || it.startsWith("//") }
