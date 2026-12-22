package com.spartanlabs.testing.support.buildlogic

//region 2. Intended Function
import org.gradle.api.Describable
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.internal.TaskInternal
import org.gradle.api.internal.project.ProjectInternal
import org.gradle.api.provider.Provider
import org.gradle.api.services.BuildService
import org.gradle.api.specs.CompositeSpec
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
 * A fresh in-memory project for one test: its own project directory and Gradle user home, so it reads neither the
 * developer's Gradle user home nor another test's project.
 *
 * @param projectDir the project directory, a `@TempDir` of the test.
 * @param gradleUserHome the Gradle user home, another `@TempDir` of the test.
 * @param name the project's name.
 * @return the root project of a new build.
 */
internal fun conventionProject(projectDir: File, gradleUserHome: File, name: String = "module"): Project =
    ProjectBuilder.builder().withName(name).withProjectDir(projectDir).withGradleUserHomeDir(gradleUserHome).build()

/**
 * Applies the plugins [ids] to this project by id, in order, as a module's `plugins {}` block does.
 *
 * @param ids the plugin ids, applied in the order given.
 * @return this project.
 */
internal fun Project.applying(vararg ids: String): Project = also { project -> ids.forEach(project.pluginManager::apply) }

// The one place that reaches Gradle's evaluation lifecycle, an internal API.
/**
 * Runs this project's evaluation, so its `afterEvaluate` actions run.
 *
 * @return this project.
 */
internal fun Project.evaluated(): Project = also { (it as ProjectInternal).evaluate() }

// The one place that reads a task's required services, an internal API.
/**
 * Whether this task declared, with `usesService`, that it uses the build service [service].
 *
 * @param service the build service's provider.
 * @return whether the task declared the service.
 */
internal fun Task.requiresService(service: Provider<out BuildService<*>>): Boolean =
    (this as TaskInternal).requiredServices.isServiceRequired(service)

// The one place that reads a task's `onlyIf` conditions as a whole, an internal API.
/**
 * Whether this task's `onlyIf` conditions hold now, so Gradle would run it.
 *
 * @return whether every `onlyIf` condition of the task holds.
 */
internal fun Task.satisfiesOnlyIf(): Boolean = (this as TaskInternal).onlyIf.isSatisfiedBy(this)

/**
 * Each of this task's `onlyIf` conditions by its reason, with whether it holds now.
 *
 * @return the reason given with each `onlyIf` condition of the task, mapped to whether that condition holds.
 */
internal fun Task.onlyIfConditions(): Map<String, Boolean> {
    // The one place that reads a task's `onlyIf` conditions one by one, an internal API.
    val task = this as TaskInternal
    // `onlyIf` is declared as a plain Spec, which only answers for all the conditions at once; the object is Gradle's
    // composite spec, which holds each of them.
    @Suppress("UNCHECKED_CAST")
    val specs = (task.onlyIf as CompositeSpec<TaskInternal>).specs
    return specs.associate { (it as Describable).displayName to it.isSatisfiedBy(task) }
}

/**
 * The type a task or extension was declared with: Gradle instantiates a generated `_Decorated` subclass, whose superclass
 * is the declared type.
 *
 * @param type the runtime class of a task or extension.
 * @return [type]'s superclass when [type] is a `_Decorated` class, else [type].
 */
internal fun undecorated(type: Class<*>): Class<*> = if (type.name.endsWith("_Decorated")) type.superclass else type
