package com.spartanlabs.testing.support.base

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
//endregion

//region 2. Intended Function
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
//endregion

/**
 * An in-memory project with plugins applied by id, in the order given.
 *
 * @param directory a directory of the test's own. The project's directory is `project` in it, with any files the test
 *   put there first, and the Gradle user home is `home`.
 * @param plugins the plugins' ids.
 * @return the project, not evaluated.
 */
internal fun inMemoryProject(directory: File, vararg plugins: String): Project =
    ProjectBuilder.builder()
        .withProjectDir(directory.resolve("project").apply(File::mkdirs))
        .withGradleUserHomeDir(directory.resolve("home"))
        .build()
        .also { project -> plugins.forEach(project.pluginManager::apply) }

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
