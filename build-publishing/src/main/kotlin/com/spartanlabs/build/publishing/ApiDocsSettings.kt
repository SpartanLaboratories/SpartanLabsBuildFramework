package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.provider.Property
//endregion

/**
 * The settings of the look of a module's API reference, which is also its javadoc jar. They have no effect on a version
 * catalog, which has no API reference unless its script turns Dokka's publication on.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class ApiDocsSettings internal constructor() {
    /**
     * The style sheets added to every page, in their order. Default: the `.css` files directly in
     * `docs/dokka/styles` of the settings directory, by name, and none when the folder is missing.
     *
     * `from` adds to the default; `setFrom` and an assignment replace it.
     */
    public abstract val styleSheets: ConfigurableFileCollection

    /**
     * The files the style sheets refer to, such as the logo, copied to the pages' `images` folder. Default: the files
     * directly in `docs/brand` of the settings directory, by name, and none when the folder is missing.
     *
     * `from` adds to the default; `setFrom` and an assignment replace it.
     */
    public abstract val assets: ConfigurableFileCollection

    /**
     * The text at the foot of every page. It may hold HTML, for example `&copy; 2026 Spartan Laboratories`. Required
     * unless Dokka's own `footerMessage` is set, which wins over this setting: with neither, the API reference is not
     * generated, and the failure names this setting.
     */
    public abstract val footer: Property<String>
}
