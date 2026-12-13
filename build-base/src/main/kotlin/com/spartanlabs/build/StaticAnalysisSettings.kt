package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.file.RegularFileProperty
//endregion

/**
 * The settings of detekt's analysis of a library.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class StaticAnalysisSettings internal constructor() {
    /**
     * The library's own detekt configuration file, layered over the framework's: where both set a rule, the library's
     * wins. Default: `config/detekt/detekt.yml` in the build's root directory when that file exists, else none.
     *
     * A file named here has to exist: detekt fails the build on a missing one.
     */
    public abstract val configFile: RegularFileProperty
}
