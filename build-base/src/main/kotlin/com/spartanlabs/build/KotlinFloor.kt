package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

/** How many numbers a Kotlin release has: the major, the minor and the patch number. */
private const val RELEASE_NUMBERS = 3

/**
 * The Kotlin release that `spartanBuild.kotlinFloor` names.
 *
 * It is Experimental: it is for the plugins built on the base plugin, and may change in a minor release.
 *
 * Pure, and safe to call from any thread.
 *
 * @param floor the value of the setting.
 * @return the release, or a failure holding an [org.gradle.api.InvalidUserDataException] when [floor] is not a release
 *   written in full: three numbers from 0 to 255 joined by dots, with no sign, leading zero or suffix.
 */
@ExperimentalSpartanBuildApi
public fun kotlinFloorRelease(floor: String): Result<KotlinVersion> {
    val release = floor.split('.')
        .mapNotNull(String::toIntOrNull)
        .filter { it in 0..KotlinVersion.MAX_COMPONENT_VALUE }
        .takeIf { it.size == RELEASE_NUMBERS }
        ?.let { (major, minor, patch) -> KotlinVersion(major, minor, patch) }
        // toIntOrNull also reads a sign, leading zeros and the digits of other scripts, and a part that is no number is
        // left out above; the release prints none of them.
        ?.takeIf { it.toString() == floor }
    return if (release != null) {
        Result.success(release)
    } else {
        Result.failure(
            InvalidUserDataException(
                "spartanBuild.kotlinFloor is not a Kotlin release: '$floor'. It takes a release in full, such as " +
                    "'2.3.0'.",
            ),
        )
    }
}
