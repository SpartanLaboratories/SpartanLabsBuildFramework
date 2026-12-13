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
 * Every setting has a default or is optional. The plugins read a setting when a task needs it, so neither the order of
 * the settings in a script nor the order of the plugins matters, with one exception: [javaToolchain],
 * [TestSetsSettings.packageRoot] and [TestSetsSettings.packageSuffix] are final once read. A script that sets one of
 * them after it was read, for example by creating a test set's task, fails.
 *
 * Not for subclassing: Gradle creates the instance, one for each project.
 */
// The constructor is internal, not protected: Gradle creates no type whose only constructor is protected.
@SpartanBuildDsl
public abstract class SpartanBuildExtension internal constructor() {
    /**
     * The oldest Java release the library runs on. Default: 11.
     *
     * The base plugin sets no compiler option from it: it is for the plugin that compiles the library.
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
     * The Kotlin language version the library compiles at, as `"major.minor"`. Default: `"2.5"`.
     *
     * The base plugin sets no compiler option from it: it is for the plugin that compiles the library.
     */
    public abstract val kotlinLanguageVersion: Property<String>

    /**
     * The Kotlin API version the library compiles against, as `"major.minor"`. Default: [kotlinLanguageVersion].
     *
     * The base plugin sets no compiler option from it: it is for the plugin that compiles the library.
     */
    public abstract val kotlinApiVersion: Property<String>

    /**
     * The fully qualified name of the library's own opt-in marker, the annotation on its experimental API. No default:
     * a library without one sets nothing.
     *
     * The base plugin does nothing with it: it is for the plugin that compiles the library.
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
