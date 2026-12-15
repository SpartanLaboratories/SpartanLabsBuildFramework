package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import org.gradle.api.provider.Property
//endregion

/**
 * The settings of the repository a library's source is in. The POM's address, its SCM entries and the source links of
 * the API reference follow from them.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class RepositorySettings internal constructor() {
    /**
     * The repository's address on GitHub, `https://github.com/<owner>/<repository>`. Required: without it, or with an
     * address of another form, the POM is not generated, and the failure names this setting. The API reference then has
     * no links to the source.
     */
    public abstract val url: Property<String>

    /**
     * What the source links of the API reference lead to: a branch, a tag or a commit. Default: `HEAD`, which GitHub
     * answers with the repository's default branch, whatever its name; GitHub does not document it.
     *
     * A branch moves on. The links of a released version then lead to the branch's present state, where a line may have
     * moved and a file may be gone.
     */
    public abstract val defaultBranch: Property<String>
}
