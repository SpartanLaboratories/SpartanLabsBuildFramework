//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
//endregion

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// The convention of a Gradle plugin module of the framework: java-gradle-plugin with the Kotlin JVM plugin, compiled on
// the JDK toolchain for Gradle's embedded Kotlin and Java 17, in explicit API mode, with the public API dumped and
// checked and detekt's type-resolving analysis on `check`. The standard library is compileOnly: Gradle supplies its
// own. It does not apply `buildframework.kotlin-jvm`, whose standard-library declaration differs, and it applies no
// test, nested-build or publication convention.

plugins {
    `java-gradle-plugin`
    id("org.jetbrains.kotlin.jvm")
    id("org.jetbrains.kotlinx.binary-compatibility-validator")
    id("dev.detekt")
}

//region toolchain, language version and Java floor
kotlin {
    jvmToolchain(RepositoryBuild.JDK_TOOLCHAIN)
    explicitApi()
    compilerOptions {
        // A library's scripts compile against the plugin with Gradle's embedded Kotlin, which reads metadata up to
        // 2.5.0; 2.4 leaves a margin for the next Kotlin the framework carries. Gradle pins the standard library on the
        // script classpath to its embedded version, so the API version is 2.4 too.
        languageVersion.set(KotlinVersion.KOTLIN_2_4)
        apiVersion.set(KotlinVersion.KOTLIN_2_4)
        // Gradle 9 runs on Java 17 or newer.
        jvmTarget.set(JvmTarget.fromTarget(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR.toString()))
        // -Xjdk-release limits the Java API the sources may use to the floor's. -Xsam-conversions=class compiles every
        // SAM conversion to an anonymous class instead of an invokedynamic instruction, as kotlin-dsl does, for Gradle's
        // configuration cache and incremental build.
        freeCompilerArgs.addAll("-Xjdk-release=${RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR}", "-Xsam-conversions=class")
    }
}
// These two write org.gradle.jvm.version on the published variants.
java {
    sourceCompatibility = JavaVersion.toVersion(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR)
    targetCompatibility = JavaVersion.toVersion(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR)
}

// Gradle supplies and pins the standard library at its embedded version, so a plugin module compiles against that
// version and publishes no standard-library dependency.
dependencies { compileOnly("org.jetbrains.kotlin:kotlin-stdlib:$embeddedKotlinVersion") }
//endregion

//region the public API
// What carries the framework's opt-in marker is no promise, so the dump leaves it out and a change to it fails no check.
apiValidation { nonPublicMarkers.add(RepositoryBuild.EXPERIMENTAL_MARKER) }
//endregion

//region static analysis
detekt {
    // The baseline holds only the overrides; detekt's default rule set stays under it. The file is a resource of
    // build-base, and detekt fails a run on a listed file that does not exist. `isolated` gives the root directory without
    // reading the root project's state, which Gradle's isolated projects forbid.
    buildUponDefaultConfig = true
    config.setFrom(isolated.rootProject.projectDirectory.file(RepositoryBuild.DETEKT_BASELINE_PATH))
}
// The plain `detekt` task, which the plugin joins to check, has no classpath and cannot run type-resolving rules. Each
// compilation's own task resolves types, so check depends on it by name.
kotlin.target.compilations.configureEach {
    val detektTask = "detekt" + name.replaceFirstChar(Char::uppercaseChar)
    tasks.named("check") { dependsOn(detektTask) }
}
//endregion
