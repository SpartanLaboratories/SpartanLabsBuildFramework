package com.spartanlabs.testing.support.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.internal.project.ProjectInternal
//endregion

/** The settings the base plugin registered. */
internal val Project.spartanBuild: SpartanBuildExtension
    get() = extensions.getByType(SpartanBuildExtension::class.java)

/**
 * Evaluates the project, as Gradle does once the script has run.
 *
 * @return this project.
 */
// The one place that reaches Gradle's evaluation, an internal API.
internal fun Project.evaluated(): Project = also { (it as ProjectInternal).evaluate() }
