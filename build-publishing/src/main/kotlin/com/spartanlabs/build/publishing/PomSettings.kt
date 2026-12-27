package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import javax.inject.Inject
import org.gradle.api.Action
import org.gradle.api.NamedDomainObjectCollection
import org.gradle.api.provider.Property
import org.gradle.api.publish.maven.MavenPom
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.tasks.Nested
//endregion

/**
 * The settings of the POM a module is published with. They apply to every Maven publication of the module, the markers
 * of its Gradle plugins included.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
@SpartanBuildDsl
public abstract class PomSettings @Inject internal constructor(
    private val publications: NamedDomainObjectCollection<MavenPublication>,
) {
    //region the values
    /**
     * The module's name. Default: the name of the Gradle project. A plugin marker takes it where the plugin's
     * declaration gives no `displayName`.
     */
    public abstract val name: Property<String>

    /**
     * What the module does, in a sentence. Required: without it the POM is not generated, and the failure names this
     * setting. A plugin marker takes it where the plugin's declaration gives no `description`.
     */
    public abstract val description: Property<String>

    /** The year the library was begun, for example `"2026"`. No default: unset, the POM states none. */
    public abstract val inceptionYear: Property<String>
    //endregion

    //region the blocks
    /** The licence the library is published under. */
    @get:Nested
    public abstract val license: LicenseSettings

    /**
     * Configures [license].
     *
     * @param action configures the licence's settings; it runs at once.
     */
    public fun license(action: Action<in LicenseSettings>) {
        action.execute(license)
    }

    /** The library's developer. */
    @get:Nested
    public abstract val developer: DeveloperSettings

    /**
     * Configures [developer].
     *
     * @param action configures the developer's settings; it runs at once.
     */
    public fun developer(action: Action<in DeveloperSettings>) {
        action.execute(developer)
    }

    /** The organization behind the library. */
    @get:Nested
    public abstract val organization: OrganizationSettings

    /**
     * Configures [organization].
     *
     * @param action configures the organization's settings; it runs at once.
     */
    public fun organization(action: Action<in OrganizationSettings>) {
        action.execute(organization)
    }
    //endregion

    //region Gradle's own model
    /**
     * Configures what the other settings do not cover, such as the issue tracker or a second developer, on Gradle's own
     * model of the POM.
     *
     * A value set here wins over the setting's. It reaches the markers of the module's Gradle plugins too, and wins
     * there over a plugin's declaration. A licence or a developer added here comes beside the one of [license]
     * or [developer], not in its place. In a script none of these settings is in reach inside the block: `license { }`
     * there does not compile, and Gradle's `licenses { license { } }` adds a licence.
     *
     * @param action configures the POM of each Maven publication of the module, the ones added later included.
     */
    public fun customize(action: Action<in @SpartanBuildDsl MavenPom>) {
        publications.configureEach { publication -> publication.pom(action) }
    }
    //endregion
}

//region the blocks inside pom
/**
 * The licence a library is published under. A library with another licence sets both values.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class LicenseSettings internal constructor() {
    /** The licence's name, preferably its SPDX identifier. Default: `Apache-2.0`. */
    public abstract val name: Property<String>

    /**
     * The address of the licence's text. Default: the Apache License's while [name] is the default. With another name
     * it is required, and the POM is not generated without it.
     */
    public abstract val url: Property<String>
}

/**
 * The developer a library names.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class DeveloperSettings internal constructor() {
    /** The developer's account on GitHub. Default: `SpaSinghOut`. */
    public abstract val id: Property<String>

    /**
     * The developer's name. Default: `Spartak Singh` while [id] is the default. With another id it is required, and the
     * POM is not generated without it.
     */
    public abstract val name: Property<String>

    /** The developer's address. Default: the GitHub page of [id]. */
    public abstract val url: Property<String>
}

/**
 * The organization behind a library. It has no default: while neither value is set, the POM names no organization.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class OrganizationSettings internal constructor() {
    /** The organization's name. No default. */
    public abstract val name: Property<String>

    /** The organization's address. No default. */
    public abstract val url: Property<String>
}
//endregion
