package com.spartanlabs.testing.support.publishing

/** The ids of the plugins the tests apply or look for. */
internal object PluginIds {
    /** The publishing plugin, this module's. */
    const val PUBLISHING: String = "io.github.spartanlaboratories.build.publishing"

    /** The base plugin of the build framework, from `build-base`. */
    const val BASE: String = "io.github.spartanlaboratories.build.base"

    /** The JVM library plugin of the build framework, from `build-jvm-library`. */
    const val JVM_LIBRARY: String = "io.github.spartanlaboratories.build.jvm-library"

    /** Dokka's plugin, which generates the API reference. */
    const val DOKKA: String = "org.jetbrains.dokka"

    /** The base plugin of the Maven publish plugin, which publishes to Maven Central. */
    const val MAVEN_PUBLISH_BASE: String = "com.vanniktech.maven.publish.base"

    /** Kotlin's plugin for a JVM module. */
    const val KOTLIN_JVM: String = "org.jetbrains.kotlin.jvm"
}
