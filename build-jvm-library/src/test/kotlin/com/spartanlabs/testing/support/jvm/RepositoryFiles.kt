package com.spartanlabs.testing.support.jvm

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The repository's root directory, which the tasks `gatingTest` and `test` hand to the test JVM. Reading it in another
 * task fails with an [IllegalStateException] that names the two.
 */
internal val repositoryDirectory: File
    get() = File(
        checkNotNull(System.getProperty("buildframework.repository.dir")) {
            "System property buildframework.repository.dir is not set; run through the gatingTest or test task of " +
                "build-jvm-library"
        },
    )

/**
 * A version of the published catalog, read from its line `<key> = "<version>"`. It fails when the file has no such line
 * or more than one.
 *
 * @param key the version's key in `gradle/libs.versions.toml`.
 * @return the version the file holds under the key.
 */
internal fun catalogVersion(key: String): String =
    // (?m) lets ^ match at the start of each line.
    //language=RegExp
    Regex("""(?m)^$key = "([^"]+)"""").findAll(repositoryDirectory.resolve("gradle/libs.versions.toml").readText())
        .single().groupValues[1]
