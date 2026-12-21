package com.spartanlabs.testing.support.catalog

/**
 * The framework's three plugins as the published catalog names them: the expected values the catalog's tests compare
 * the catalog block of `build-catalog/build.gradle.kts` and each plugin module's `gradlePlugin` block with.
 */
internal object FrameworkPlugins {

    /** Each alias of the published catalog mapped to its plugin id, as a read-only map. */
    internal val IDS: Map<String, String> = mapOf(
        "build-base" to "io.github.spartanlaboratories.build.base",
        "build-jvm-library" to "io.github.spartanlaboratories.build.jvm-library",
        "build-publishing" to "io.github.spartanlaboratories.build.publishing",
    )
}
