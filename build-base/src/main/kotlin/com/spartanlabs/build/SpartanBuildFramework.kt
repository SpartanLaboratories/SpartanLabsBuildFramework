package com.spartanlabs.build

/** The release of the build framework this copy of `build-base` is part of, for the plugins built on it. */
@ExperimentalSpartanBuildApi
public object SpartanBuildFramework {
    /**
     * The framework version, for example `1.0.0`. The framework's plugins are released together and work only with the
     * `build-base` of their own version, so each one compares this with the version it was built as before it calls
     * anything else here.
     *
     * Read at run time and never compiled into a caller. This name and this type stay as they are until `2.0.0`,
     * although the marker promises less: a plugin of another version has to be able to read it.
     */
    public val version: String
        get() = BuildVersions.FRAMEWORK
}
