package com.spartanlabs.build.jvm

//region 2. Intended Function
import org.gradle.api.GradleScriptException
import org.gradle.api.InvalidUserCodeException
//endregion

/**
 * What to throw when applying the binary-compatibility validator has failed. It throws nothing itself, changes
 * nothing and may be called from any thread.
 *
 * @param failure what applying the validator threw.
 * @param project the display name of the project the validator was applied to, such as `root project 'sample'`.
 * @param isolatedProjects whether Gradle's isolated projects are on.
 * @param hasChildProjects whether the project has projects below it.
 * @return with isolated projects and projects below, a [GradleScriptException] that names [project], the reason and
 *   both ways out, with [failure] as its cause, provided [failure] or one of its causes is an
 *   [InvalidUserCodeException], the type of a violation of isolated projects; [failure] itself otherwise.
 */
internal fun explainValidatorFailure(
    failure: Throwable,
    project: String,
    isolatedProjects: Boolean,
    hasChildProjects: Boolean,
): Throwable {
    // Gradle gives the violation as a cause of its failure to apply the plugin, so the causes are searched too.
    val violation = generateSequence(failure) { it.cause }.any { it is InvalidUserCodeException }
    if (!isolatedProjects || !hasChildProjects || !violation) return failure
    // Gradle prints the message of a GradleScriptException above its cause's, and leaves out that of an
    // InvalidUserDataException that wraps another failure.
    return GradleScriptException(
        "build-jvm-library cannot be applied to $project with Gradle's isolated projects while it has projects below " +
            "it: the binary-compatibility validator it applies configures each of them. Move the library into a " +
            "module of its own with no project below it, or turn isolated projects off.",
        failure,
    )
}
