package com.spartanlabs.build.jvm

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// What the settings of `spartanBuild` mean to the tools. Each function takes one setting's value and gives the tool's
// own, or a failure whose message names the setting, which the tools' messages do not.

/** The organization's Java floor (R-134): a library may have a higher one, and none has a lower one. */
private const val OLDEST_JAVA_FLOOR = 11

/** The setting whose default the Kotlin floor gives. */
private const val LANGUAGE_VERSION = "kotlinLanguageVersion"

// One Java identifier. It may hold `$`, so the binary name of a nested class, `Api$Marker`, is one segment.
//language=RegExp
private const val NAME_SEGMENT = """\p{javaJavaIdentifierStart}\p{javaJavaIdentifierPart}*"""

// At least two segments: the validator compares whole names, so a name given without its package would leave nothing
// out of the dump, and no build would say so.
//language=RegExp
private val QUALIFIED_NAME = Regex("""$NAME_SEGMENT(\.$NAME_SEGMENT)+""")

/**
 * The Java release Kotlin compiles a library to.
 *
 * @param floor the value of `spartanBuild.javaFloor`.
 * @return the release as the Kotlin plugin's target, or a failure holding an [InvalidUserDataException] when [floor] is
 *   below 11 or above the newest release the Kotlin plugin knows.
 */
internal fun jvmTarget(floor: Int): Result<JvmTarget> =
    JvmTarget.entries.firstOrNull { floor >= OLDEST_JAVA_FLOOR && it.target == "$floor" }.orInvalid {
        val newest = JvmTarget.entries.last().target
        "spartanBuild.javaFloor is not a Java release from $OLDEST_JAVA_FLOOR to $newest: '$floor'. It takes the " +
            "oldest release the library runs on, such as 17."
    }

/**
 * A Kotlin language or API version.
 *
 * @param setting the name of the setting in `spartanBuild` that holds [version], for the failure's message.
 * @param version the setting's value.
 * @return the version as the Kotlin plugin has it, or a failure holding an [InvalidUserDataException] when the Kotlin
 *   plugin knows no such version. For the language version its message also says that the setting follows the Kotlin
 *   floor while it is unset, since the value may be the floor's. A version it knows may still be one its compiler no
 *   longer or not yet supports.
 */
internal fun kotlinVersion(setting: String, version: String): Result<KotlinVersion> =
    KotlinVersion.entries.firstOrNull { it.version == version }.orInvalid {
        "spartanBuild.$setting is not a version the Kotlin plugin knows: '$version'. It takes \"major.minor\", " +
            "such as '2.5'." +
            if (setting == LANGUAGE_VERSION) " While it is unset, it follows spartanBuild.kotlinFloor." else ""
    }

/**
 * The name of a library's opt-in marker.
 *
 * @param marker the value of `spartanBuild.experimentalMarker`.
 * @return the name, or a failure holding an [InvalidUserDataException] when it is not a name with a package. Whether an
 *   annotation of that name exists is not checked.
 */
internal fun annotationName(marker: String): Result<String> =
    marker.takeIf(QUALIFIED_NAME::matches).orInvalid {
        "spartanBuild.experimentalMarker is not a qualified name: '$marker'. It takes the annotation's name with its " +
            "package, such as 'com.example.ExperimentalExampleApi'."
    }

private fun <T : Any> T?.orInvalid(message: () -> String): Result<T> =
    if (this != null) Result.success(this) else Result.failure(InvalidUserDataException(message()))
