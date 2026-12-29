//region 2. Intended Function
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

// What no release of the framework gives a Gradle plugin module, in two statements. It applies no plugin: the module
// applies `java-gradle-plugin` and the release's JVM library plugin before it.

// Gradle supplies and pins the standard library at its embedded version, so a plugin module compiles against that
// version and publishes no standard-library dependency. The configuration is named by a string: Gradle generates
// `compileOnly(...)` only for a script whose own `plugins` block brings the configuration, and this one has none.
dependencies { "compileOnly"("org.jetbrains.kotlin:kotlin-stdlib:$embeddedKotlinVersion") }

// Every SAM conversion becomes an anonymous class instead of an invokedynamic instruction, as kotlin-dsl does, for
// Gradle's configuration cache and incremental build.
tasks.withType<KotlinJvmCompile>().configureEach { compilerOptions.freeCompilerArgs.add("-Xsam-conversions=class") }
