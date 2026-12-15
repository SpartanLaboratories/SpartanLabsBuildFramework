package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The system property that names the root directory of the repository whose tests run. The build script of a module
 * sets it on the tasks whose tests read the repository's files; no other task has it.
 */
public const val REPOSITORY_PROPERTY: String = "buildframework.repository.dir"

/**
 * The root directory of the repository whose tests run, from [REPOSITORY_PROPERTY].
 *
 * @throws IllegalStateException if the property is not set, because the test runs in a task that does not get it.
 */
public val repositoryDirectory: File
    get() = File(
        checkNotNull(System.getProperty(REPOSITORY_PROPERTY)) {
            "System property $REPOSITORY_PROPERTY is not set; run the test through the gatingTest or test task of " +
                "its module"
        },
    )

/**
 * A version of the published catalog, `gradle/libs.versions.toml`, read from its line `<key> = "<version>"`. The file
 * is read on the calling thread, at each call.
 *
 * @param key the version's key, as the file writes it.
 * @param repository the root directory of the repository; [repositoryDirectory] by default.
 * @return the version the file holds under the key.
 * @throws NoSuchElementException if the file has no such line.
 * @throws IllegalArgumentException if it has more than one.
 * @throws java.io.IOException if the file cannot be read.
 * @throws IllegalStateException if the call takes the default [repository] and [REPOSITORY_PROPERTY] is not set.
 */
public fun catalogVersion(key: String, repository: File = repositoryDirectory): String =
    // (?m) lets ^ match at the start of each line.
    //language=RegExp
    Regex("""(?m)^${Regex.escape(key)} = "([^"]+)"""")
        .findAll(repository.resolve("gradle/libs.versions.toml").readText())
        .single().groupValues[1]
