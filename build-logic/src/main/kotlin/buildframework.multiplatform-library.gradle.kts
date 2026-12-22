//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.BuildVersions
import com.spartanlabs.buildlogic.RepositoryBuild
//endregion

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// The convention of a Kotlin Multiplatform library of the organization, with its one target, `jvm()`: compiled on the
// JDK toolchain in explicit API mode, at the two floors it promises a consumer (Java 11 classes, read by a Kotlin 2.2.0
// compiler), with the public API dumped and checked and detekt's type-resolving analysis of each JVM compilation on
// `check`. It applies no test, nested-build or publication convention.

plugins {
    id("org.jetbrains.kotlin.multiplatform")
    id("org.jetbrains.kotlinx.binary-compatibility-validator")
    id("dev.detekt")
}

//region the JVM target, its Java floor and the Kotlin version
kotlin {
    jvmToolchain(RepositoryBuild.JDK_TOOLCHAIN)
    explicitApi()
    // On every compilation, the tests' too: language and API version 2.3, whose class metadata a Kotlin 2.2.0 compiler
    // reads, and the lowest version Kotlin does not mark deprecated. A test classpath that holds the harness also holds
    // Gradle's own standard library, 2.4.0, and every call of an API version 2.3 compilation exists in both.
    compilerOptions {
        languageVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
        apiVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
    }
    jvm {
        // The Kotlin plugin writes no org.gradle.jvm.version on a multiplatform JVM target, so the published variants
        // declare the floor through the target's attributes.
        attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR) }
        // The floor is a promise of the main compilation: Java 11 bytecode, and -Xjdk-release limits the Java API the
        // sources may use to Java 11's.
        compilations.named("main") {
            compileTaskProvider.configure {
                compilerOptions {
                    jvmTarget.set(JvmTarget.fromTarget(RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR.toString()))
                    freeCompilerArgs.add("-Xjdk-release=${RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR}")
                }
            }
        }
        // The tests ask for the toolchain's level: the harness's variants are Java 17, and a test classpath that asks
        // for 11 would not resolve them.
        compilations.named("test") {
            attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, RepositoryBuild.JDK_TOOLCHAIN) }
        }
    }
    // The repository turns Kotlin's default standard-library dependency off, so the library declares the one it promises
    // to a consumer; a consumer whose own is lower resolves this one through the metadata.
    sourceSets.commonMain.dependencies { api(BuildVersions.MARKERS_KOTLIN_STDLIB) }
}
//endregion

//region static analysis
detekt {
    // The baseline holds only the overrides; detekt's default rule set stays under it. The file is a resource of
    // build-base, and detekt fails a run on a listed file that does not exist. `isolated` gives the root directory without
    // reading the root project's state, which Gradle's isolated projects forbid.
    buildUponDefaultConfig = true
    config.setFrom(isolated.rootProject.projectDirectory.file(RepositoryBuild.DETEKT_BASELINE_PATH))
}
// The plain `detekt` task has no classpath and cannot run type-resolving rules. Each JVM compilation's own task
// resolves types, so check depends on it by name.
kotlin.jvm().compilations.configureEach {
    val detektTask = "detekt" + name.replaceFirstChar(Char::uppercaseChar) + "Jvm"
    tasks.named("check") { dependsOn(detektTask) }
}
//endregion
