package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import org.gradle.api.Action
import org.gradle.api.provider.MapProperty
import org.gradle.api.provider.Property
import org.gradle.api.provider.SetProperty
import org.gradle.api.tasks.Nested
//endregion

/**
 * The settings of the checks of a module's published output. The Java-floor check, the release-metadata check and the
 * logging-backend check run by default; the Kotlin-floor check runs while `spartanBuild.kotlinFloor` is set, and the
 * two umbrella-jar checks run once [umbrellaJars] names a module. A script switches the logging-backend check off,
 * bars more modules, states the strict pins and names an umbrella's modules here. The floors the checks hold the module
 * to are `spartanBuild.javaFloor` and `spartanBuild.kotlinFloor`. The check of the module's test fixtures follows
 * `spartanBuild.testFixtures.publication`; where that publishes them, the two floors' checks read the fixtures too, and
 * the logging-backend check reads their runtime classpath. A version catalog has the release-metadata check alone.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class ChecksSettings internal constructor() {
    /** The settings of the check that the module's runtime classpath holds no logging backend. */
    @get:Nested
    public abstract val loggingBackend: LoggingBackendSettings

    /**
     * Configures [loggingBackend].
     *
     * @param action configures the logging-backend check's settings; it runs at once.
     */
    public fun loggingBackend(action: Action<in LoggingBackendSettings>) {
        action.execute(loggingBackend)
    }

    /** The settings of the check that the module's published metadata is fit to publish. */
    @get:Nested
    public abstract val releaseMetadata: ReleaseMetadataSettings

    /**
     * Configures [releaseMetadata].
     *
     * @param action configures the release-metadata check's settings; it runs at once.
     */
    public fun releaseMetadata(action: Action<in ReleaseMetadataSettings>) {
        action.execute(releaseMetadata)
    }

    /** The settings of the checks that an umbrella module's sources jar and javadoc jar hold its modules'. */
    @get:Nested
    public abstract val umbrellaJars: UmbrellaJarsSettings

    /**
     * Configures [umbrellaJars].
     *
     * @param action configures the umbrella-jar checks' settings; it runs at once.
     */
    public fun umbrellaJars(action: Action<in UmbrellaJarsSettings>) {
        action.execute(umbrellaJars)
    }
}

//region the blocks inside checks
/**
 * The settings of the logging-backend check, which fails when the module's runtime classpath holds a logging backend.
 * A published module ships none: the application chooses one. The check reads the runtime classpath of the module's
 * test fixtures too where the module publishes them on purpose, and each setting here holds for both.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class LoggingBackendSettings internal constructor() {
    /**
     * Whether the check runs with `check`. Default: `true`. Off, the task `verifyNoLoggingBackend` is skipped and
     * builds none of its inputs.
     */
    public abstract val enabled: Property<Boolean>

    /**
     * Modules barred beside the framework's own list of logging backends, each as `group:module`, such as
     * `"org.example:backend"`. Default: empty. The framework's list always applies: an entry here adds to it.
     */
    public abstract val additionalBarredModules: SetProperty<String>
}

/**
 * The settings of the release-metadata check, which fails when a module's published metadata is not fit to publish:
 * when its version is not the published one, when a release depends on a snapshot, when a strict pin is missing, when
 * there is no library variant to check, and when the release tag in the Gradle property `spartanBuild.releaseTag` is
 * none of the published version, `v` and that version, and the module's artifactId, `-` and that version. A version
 * catalog needs no library variant and has no strict pins; by default it fails when a release names a snapshot in an
 * entry.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class ReleaseMetadataSettings internal constructor() {
    /**
     * The dependencies the module pins with `strictly`, each as `group:module` to its version, such as
     * `strictPins.put("org.example:core", "1.0.0")`. Default: empty. A value may be a provider, so a pin can follow a
     * module's version. The check fails where the metadata does not carry a pin as `strictly` at its version, and
     * where no library variant depends on a pinned module. It has no effect on a version catalog.
     */
    public abstract val strictPins: MapProperty<String, String>

    /**
     * Whether a version catalog is held to its entries' versions: at a release version, the check fails while a
     * version, a library or a plugin of the catalog asks for a `-SNAPSHOT` version. Default: `true`. Off, the catalog's
     * entries are not read. It reaches version catalogs only: a library's release and a Gradle plugin's always fail on
     * a snapshot dependency.
     */
    public abstract val failOnCatalogSnapshots: Property<Boolean>
}

/**
 * The settings of the two umbrella-jar checks, which fail when an umbrella module's sources jar or javadoc jar lacks
 * what its modules hold, or when a listed module has no folder. The umbrella's script builds both jars; the checks only
 * check them.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class UmbrellaJarsSettings internal constructor() {
    /**
     * The folder names, under the settings directory, of the modules whose sources and API reference the umbrella's
     * jars must hold, such as `"core"`. Each name is a folder there; one that is not fails both checks. Default: empty.
     * While it is empty, both checks are off: their tasks are skipped and build none of their inputs.
     */
    public abstract val modules: SetProperty<String>
}
//endregion
