package com.spartanlabs.testing.support.base

/** The ids of the plugins the tests apply. */
internal object PluginIds {
    const val BASE: String = "io.github.spartanlaboratories.build.base"

    /** The plugin the base plugin applies in a module with Kotlin; the tests look for it and never apply it. */
    const val DETEKT: String = "dev.detekt"

    const val KOTLIN_JVM: String = "org.jetbrains.kotlin.jvm"
    const val KOTLIN_MULTIPLATFORM: String = "org.jetbrains.kotlin.multiplatform"
}
