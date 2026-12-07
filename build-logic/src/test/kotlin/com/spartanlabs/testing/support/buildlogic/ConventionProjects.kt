package com.spartanlabs.testing.support.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.internal.TaskInternal
import org.gradle.api.internal.project.ProjectInternal
import org.gradle.api.provider.Provider
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.internal.publication.MavenPomInternal
import org.gradle.api.services.BuildService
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

/**
 * Runs this project's evaluation, so its `afterEvaluate` actions run. The one place that reaches Gradle's evaluation
 * lifecycle, an internal API.
 *
 * @return this project.
 */
internal fun Project.evaluated(): Project = also { (it as ProjectInternal).evaluate() }

/**
 * Whether this task declared, with `usesService`, that it uses the build service [service]. The one place that reads a
 * task's required services, an internal API.
 *
 * @param service the build service's provider.
 * @return whether the task declared the service.
 */
internal fun Task.requiresService(service: Provider<out BuildService<*>>): Boolean =
    (this as TaskInternal).requiredServices.isServiceRequired(service)

/**
 * Whether this task's `onlyIf` conditions hold now, so Gradle would run it. The one place that reads a task's `onlyIf`
 * conditions, an internal API.
 *
 * @return whether every `onlyIf` condition of the task holds.
 */
internal fun Task.satisfiesOnlyIf(): Boolean = (this as TaskInternal).onlyIf.isSatisfiedBy(this)

/**
 * The POM of this project's Maven publication [publication], readable in full. The one place that reads a POM's
 * licences, developers and SCM, an internal API.
 *
 * @param publication the publication's name, for example `pluginMaven`.
 * @return the publication's POM.
 * @throws org.gradle.api.UnknownDomainObjectException if there is no such publication.
 */
internal fun Project.pomOf(publication: String): MavenPomInternal =
    (extensions.getByType(PublishingExtension::class.java).publications.getByName(publication) as MavenPublication).pom
        as MavenPomInternal

/**
 * The type a task or extension was declared with: Gradle instantiates a generated `_Decorated` subclass, whose superclass
 * is the declared type.
 *
 * @param type the runtime class of a task or extension.
 * @return [type]'s superclass when [type] is a `_Decorated` class, else [type].
 */
internal fun undecorated(type: Class<*>): Class<*> = if (type.name.endsWith("_Decorated")) type.superclass else type
