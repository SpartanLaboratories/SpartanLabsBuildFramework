package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

/**
 * Checks that this module and the `build-base` it runs with are of one framework version.
 *
 * @param buildBase the version of the `build-base` on the class path.
 * @param own the version of this module.
 * @return success, or a failure holding an [InvalidUserDataException] that names both versions.
 */
internal fun checkFrameworkVersion(buildBase: String, own: String = BuildVersions.FRAMEWORK): Result<Unit> =
    if (buildBase == own) {
        Result.success(Unit)
    } else {
        Result.failure(
            InvalidUserDataException(
                "build-publishing $own cannot run with build-base $buildBase: the plugins of the build framework " +
                    "work together at one version only. Apply every one of them at the same version.",
            ),
        )
    }
