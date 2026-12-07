package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.gradle.api.services.BuildService
import org.gradle.api.services.BuildServiceParameters
import org.gradle.api.tasks.testing.Test
//endregion

/**
 * The single-permit lock of the tasks that start nested builds. They share one TestKit home, and Gradle runs tasks of
 * one project at the same time; several nested daemons at once contend for that home's caches and for memory, so each
 * nested-build task takes this service and Gradle runs them one after another.
 */
abstract class TestKitHomeLock : BuildService<BuildServiceParameters.None>

/**
 * Registers the build's one [TestKitHomeLock], named `testKitHomeLock`, with one permit, or returns the registration
 * another project of the build already made.
 *
 * @return the lock's provider, the same service for every project of the build.
 */
fun Project.registerTestKitHomeLock(): Provider<TestKitHomeLock> {
    val projectPath = path
    return gradle.sharedServices.registerIfAbsent("testKitHomeLock", TestKitHomeLock::class.java) {
        maxParallelUsages.set(1)
        logger.debug("buildframework: registered the build service testKitHomeLock from {}", projectPath)
    }
}

/**
 * Configures this module's [Test] tasks named `integrationTest`, `e2eTest` and `nonfunctionalTest`, the tasks that
 * start nested builds, whichever plugin registers them and whether they exist yet: each uses the [TestKitHomeLock],
 * receives the system properties [RepositoryBuild.TESTKIT_HOME_PROPERTY] (the root project's `build/testkit/home`, one
 * directory for the whole build) and [RepositoryBuild.TESTKIT_PROJECTS_PROPERTY] (this module's
 * `build/testkit/projects`), and has the timeout [RepositoryBuild.NESTED_BUILD_TIMEOUT]. A task with another name, or
 * of another type, gets none of these.
 */
fun Project.configureNestedBuildTests() {
    val lock = registerTestKitHomeLock()
    val testKitHome = isolated.rootProject.projectDirectory.dir("build/testkit/home").asFile.absolutePath
    val testKitProjects = layout.buildDirectory.dir("testkit/projects").get().asFile.absolutePath
    val projectPath = path
    val projectLogger = logger
    tasks.withType(Test::class.java).configureEach {
        if (name in TestSet.nestedBuildTaskNames) {
            usesService(lock)
            systemProperty(RepositoryBuild.TESTKIT_HOME_PROPERTY, testKitHome)
            systemProperty(RepositoryBuild.TESTKIT_PROJECTS_PROPERTY, testKitProjects)
            timeout.set(RepositoryBuild.NESTED_BUILD_TIMEOUT)
            projectLogger.info("buildframework: nested-build task {} configured in {}", name, projectPath)
        }
    }
}
