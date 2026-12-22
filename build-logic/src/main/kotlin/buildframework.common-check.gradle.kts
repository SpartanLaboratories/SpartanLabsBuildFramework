//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.VerifySharedSources
//endregion

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// The convention of a `<library>-commoncheck` module: it compiles the shared sources of the multiplatform library
// `<library>`, its `src/commonMain/kotlin`, for JavaScript, so they stay free of JVM-only API while the library has no
// target but the JVM. It chooses no JavaScript environment, because it runs nothing: no Node.js and no Yarn are
// downloaded, and the target declares no repository. The Kotlin plugin's warning for a target with no environment is
// switched off in the root gradle.properties. The module publishes nothing.

plugins {
    id("org.jetbrains.kotlin.multiplatform")
}

//region the library's shared sources
val library = name.removeSuffix("-commoncheck")
require(library != name) { "buildframework.common-check: '$name' is not named <library>-commoncheck" }
// `isolated` gives the root directory without reading the root project's state, which Gradle's isolated projects forbid.
val sharedSources = isolated.rootProject.projectDirectory.dir("$library/src/commonMain/kotlin")

kotlin {
    js()
    // The library's own language and API version, so the shared sources compile here as they do there.
    compilerOptions {
        languageVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
        apiVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
    }
    sourceSets.commonMain {
        kotlin.setSrcDirs(listOf(sharedSources))
        // The repository turns Kotlin's default standard-library dependency off.
        dependencies { implementation(kotlin("stdlib")) }
    }
}
//endregion

//region the check
// A wrong path would compile nothing and pass as NO-SOURCE, so the compilation first checks that the directory holds
// Kotlin sources.
val verifySharedSources = tasks.register<VerifySharedSources>("verifySharedSources") {
    group = "verification"
    description = "Fails when the shared sources this module compiles are not there."
    directory = sharedSources
}
tasks.named("compileKotlinJs") { dependsOn(verifySharedSources) }
tasks.named("check") { dependsOn("compileKotlinJs") }
//endregion
