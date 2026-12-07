//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
//endregion

// The convention of an unpublished Kotlin/JVM module: the Kotlin JVM plugin on the JDK toolchain, with the standard
// library on the implementation classpath. It adds no detekt, no explicit API mode and no API check, and applies no
// other convention: tests, nested-build tests and publication are separate conventions.

plugins {
    id("org.jetbrains.kotlin.jvm")
}

//region toolchain and standard library
kotlin { jvmToolchain(RepositoryBuild.JDK_TOOLCHAIN) }

// gradle.properties turns the Kotlin plugin's own standard-library dependency off, so each convention declares the one
// it wants. The Kotlin plugin sets the version.
dependencies { implementation(kotlin("stdlib")) }
//endregion
