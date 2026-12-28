package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Action
import org.gradle.api.provider.Property
import org.gradle.api.tasks.Nested
//endregion

/**
 * The settings that describe a library to the build framework: the extension `spartanBuild` of every module that
 * applies one of its plugins.
 *
 * ```kotlin
 * spartanBuild {
 *     javaFloor = 17
 *     experimentalMarker = "com.example.ExperimentalExampleApi"
 *     testSets { packageSuffix = "example" }
 * }
 * ```
 *
 * Every setting here has a default or is optional. Another plugin of the framework can add blocks of its own, which
 * open beside the ones here, and a setting there can be required: its own documentation says so.
 *
 * The plugins read a setting when a task needs it, so neither the order of the settings in a script nor the order of
 * the plugins matters, with one exception: [javaToolchain], [kotlinFloor], [TestSetsSettings.packageRoot]
 * and [TestSetsSettings.packageSuffix] are final once read. A script that sets one of them after it was read, for
 * example by creating a test set's task, fails. A plugin may read [kotlinFloor] as soon as the script has run. Setting
 * another one late raises no error, and only what reads it afterwards sees the new value.
 *
 * A script sets them on the thread that evaluates it, and the plugins read them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance, one for each project.
 */
// The constructor cannot be protected: Gradle creates no type whose only constructor is protected.
@SpartanBuildDsl
public abstract class SpartanBuildExtension internal constructor() {
    /**
     * The oldest Java release the library runs on, 11 or newer. Default: 11.
     *
     * The plugin that compiles the library compiles Kotlin and Java for it, and neither may use an API of a newer Java
     * release; the base plugin only gives the setting its default. A release below 11, or one the Kotlin plugin does
     * not know, fails a build that needs the value. Above 22 the library compiles, but `apiBuild` fails until the
     * library's script gives the binary-compatibility validator a newer ASM.
     */
    public abstract val javaFloor: Property<Int>

    /**
     * The JDK release that compiles and tests the library. Default: 21.
     *
     * It is the default of Gradle's own `java { toolchain { languageVersion } }`, which overrides it where a script
     * sets it. Setting it after the toolchain was read fails the build.
     */
    public abstract val javaToolchain: Property<Int>

    /**
     * The Kotlin release the library promises to those who compile against it, written in full, such as `"2.3.0"`. No
     * default.
     *
     * In a module with the JVM library plugin, its major and minor number are the default of [kotlinLanguageVersion],
     * and the release is the default of the `kotlin-stdlib` the library publishes. A language version or a standard
     * library that a script states itself wins. In a module with the publishing plugin, `verifyKotlinFloor` holds what
     * is published to it.
     *
     * A value that is no Kotlin release in full fails a build that needs it. It is final once read: a script that sets
     * it after that fails.
     */
    public abstract val kotlinFloor: Property<String>

    /**
     * The Kotlin language version the library compiles at, as `"major.minor"`. Default: the major and minor number of
     * [kotlinFloor] while that is set, and `"2.5"` otherwise.
     *
     * It is for the plugin that compiles the library; the base plugin only gives the setting its default. A version the
     * Kotlin plugin does not know fails a build that needs the value, and so does, while the setting is unset, a
     * [kotlinFloor] that is no Kotlin release in full.
     */
    public abstract val kotlinLanguageVersion: Property<String>

    /**
     * The Kotlin API version the library compiles against, as `"major.minor"`. No default: unset, it is the language
     * version the library compiles at, also one a script sets in Kotlin's own block.
     *
     * It is for the plugin that compiles the library; the base plugin does nothing with it. A version the Kotlin plugin
     * does not know fails a build that needs the value.
     */
    public abstract val kotlinApiVersion: Property<String>

    /**
     * The fully qualified name of the library's own opt-in marker, the annotation on its experimental API. No default:
     * a library without one sets nothing.
     *
     * The plugin that checks the library's public API leaves out what carries it; the base plugin does nothing with it.
     * A name without its package fails a build that needs the value. A name that no annotation has leaves nothing out
     * and fails no build. A marker nested in a class has a `$` before its own name, `sample.Api$Marker`, which a Kotlin
     * script writes as `"sample.Api\$Marker"`; with a dot it is accepted and leaves nothing out.
     */
    public abstract val experimentalMarker: Property<String>

    /** The named test sets' settings. */
    @get:Nested
    public abstract val testSets: TestSetsSettings

    /**
     * Configures [testSets].
     *
     * @param action configures the test sets' settings; it runs at once.
     */
    public fun testSets(action: Action<in TestSetsSettings>) {
        action.execute(testSets)
    }

    /** The static analysis' settings. */
    @get:Nested
    public abstract val staticAnalysis: StaticAnalysisSettings

    /**
     * Configures [staticAnalysis].
     *
     * @param action configures the static analysis' settings; it runs at once.
     */
    public fun staticAnalysis(action: Action<in StaticAnalysisSettings>) {
        action.execute(staticAnalysis)
    }
}
