package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.provider.Property
//endregion

/**
 * The settings that tell the framework where a library's tests are: each named test set is the classes of one package,
 * `<packageRoot>.<set>` or, with a suffix, `<packageRoot>.<set>.<packageSuffix>`, and the packages below it.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class TestSetsSettings internal constructor() {
    /**
     * The package above every test set's. Default: `com.spartanlabs.testing`, so `gatingTest` runs the tests of
     * `com.spartanlabs.testing.gating`.
     *
     * It is a package name. Any other value, or a value set after a test task read it, fails the build.
     */
    public abstract val packageRoot: Property<String>

    /**
     * The package between a test set's and the library's own, for a library whose tests share [packageRoot] with other
     * libraries: with `"example"`, `gatingTest` runs the tests of `com.spartanlabs.testing.gating.example`. No default.
     *
     * It is a package name. Any other value, or a value set after a test task read it, fails the build.
     */
    public abstract val packageSuffix: Property<String>
}
