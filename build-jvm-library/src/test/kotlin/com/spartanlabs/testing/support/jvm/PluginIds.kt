package com.spartanlabs.testing.support.jvm

/** The ids of the plugins the tests apply or look for. */
internal object PluginIds {
    const val JVM_LIBRARY: String = "io.github.spartanlaboratories.build.jvm-library"
    const val BASE: String = "io.github.spartanlaboratories.build.base"
    const val API_VALIDATOR: String = "org.jetbrains.kotlinx.binary-compatibility-validator"
    const val DETEKT: String = "dev.detekt"
    const val KOTLIN_JVM: String = "org.jetbrains.kotlin.jvm"
}
