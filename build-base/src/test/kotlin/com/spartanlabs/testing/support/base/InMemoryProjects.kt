package com.spartanlabs.testing.support.base

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
//endregion

//region 2. Intended Function
import org.gradle.api.Project
//endregion

/** The settings the base plugin registered. */
internal val Project.spartanBuild: SpartanBuildExtension
    get() = extensions.getByType(SpartanBuildExtension::class.java)

/**
 * What `check` depends on directly.
 *
 * @return the tasks' names.
 */
internal fun Project.checkDependencies(): Set<String> {
    val check = tasks.getByName("check")
    return check.taskDependencies.getDependencies(check).map { it.name }.toSet()
}
