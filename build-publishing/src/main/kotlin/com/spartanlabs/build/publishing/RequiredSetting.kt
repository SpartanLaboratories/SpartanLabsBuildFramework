package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.provider.Provider
//endregion

/**
 * The failure of a build that needs a setting no script has set.
 *
 * @param setting the setting's path in `spartanBuild`, such as `pom.description`.
 * @param takes what the setting takes.
 * @return the exception, whose message holds both.
 */
internal fun missingSetting(setting: String, takes: String): InvalidUserDataException =
    InvalidUserDataException("spartanBuild.$setting has no value. It takes $takes.")

/**
 * A setting's value, which fails with an [InvalidUserDataException] when it is read and no script has set it.
 *
 * @param value the setting.
 * @param setting the setting's path in `spartanBuild`, such as `pom.description`.
 * @param takes what the setting takes, for the failure's message.
 * @return the value.
 */
internal fun <T : Any> Project.required(value: Provider<T>, setting: String, takes: String): Provider<T> =
    value.orElse(provider { throw missingSetting(setting, takes) })
