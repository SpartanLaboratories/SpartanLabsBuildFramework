package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.file.FileCollection
import org.gradle.api.tasks.testing.Test
import org.gradle.language.base.plugins.LifecycleBasePlugin
//endregion

// The target seam: what a plugin that brings a Kotlin target calls on the base plugin, which does not know where a
// target's test classes are or what its test configurations are called.

/**
 * Registers a [Test] task for each of the seven named test sets over the tests of one Kotlin target: `gatingTest`,
 * `componentTest`, `integrationTest`, `deterministicTest`, `e2eTest`, `nonfunctionalTest` and `uatTest`.
 *
 * Each runs on the JUnit Platform, sits in the `verification` group and selects its set by package, from the settings
 * `spartanBuild.testSets`. A set with no tests passes. No set task is added to `check`.
 *
 * Call it while the project is being configured, on the thread that configures it.
 *
 * A package setting that is not a package name fails later, when Gradle creates a set's task: with a
 * [GradleException][org.gradle.api.GradleException] whose cause, an
 * [InvalidUserDataException][org.gradle.api.InvalidUserDataException], names the setting.
 *
 * @receiver a project with the base plugin applied.
 * @param testClassesDirs the target's compiled test classes.
 * @param runtimeClasspath what the tests run on, the test classes included.
 * @throws org.gradle.api.UnknownDomainObjectException if the base plugin is not applied.
 * @throws org.gradle.api.InvalidUserDataException if a task of one of the names exists, as it does on a second call.
 */
@ExperimentalSpartanBuildApi
public fun Project.registerTestSetTasks(testClassesDirs: FileCollection, runtimeClasspath: FileCollection) {
    val settings = extensions.getByType(SpartanBuildExtension::class.java).testSets
    TestSet.entries.forEach { set ->
        tasks.register(set.taskName, Test::class.java) { task ->
            task.group = LifecycleBasePlugin.VERIFICATION_GROUP
            task.description = set.description
            task.testClassesDirs = testClassesDirs
            task.classpath = runtimeClasspath
            task.useJUnitPlatform()
            task.filter.includeTestsMatching(
                set.packagePattern(settings.packageRoot.get(), settings.packageSuffix.orNull).getOrThrow(),
            )
            // A library has the sets it needs, and the set's name stays valid in every module.
            task.filter.isFailOnNoMatchingTests = false
        }
    }
    logger.info("spartanBuild: registered {} in {}", TestSet.entries.joinToString { it.taskName }, path)
}

/**
 * Adds the organization's test dependencies to the test configurations of one Kotlin target, at the framework's
 * versions, and runs every [Test] task of the project on the JUnit Platform.
 *
 * [implementation] gets the JUnit BOM as a platform, JUnit Jupiter and `kotlin-test-junit5`; [runtimeOnly] gets the
 * JUnit Platform launcher and logback, the logging backend of the tests alone.
 *
 * Call it while the project is being configured, on the thread that configures it.
 *
 * @receiver the project whose configurations the two names are.
 * @param implementation the name of the target's test implementation configuration, for example `testImplementation`.
 * @param runtimeOnly the name of the target's test runtime-only configuration, for example `testRuntimeOnly`.
 * @throws org.gradle.api.UnknownDomainObjectException if the project has no configuration of one of the names.
 */
@ExperimentalSpartanBuildApi
public fun Project.addTestDependencies(implementation: String, runtimeOnly: String) {
    with(dependencies) {
        add(implementation, platform(BuildVersions.JUNIT_BOM))
        add(implementation, BuildVersions.JUNIT_JUPITER)
        add(implementation, BuildVersions.KOTLIN_TEST_JUNIT5)
        add(runtimeOnly, BuildVersions.JUNIT_PLATFORM_LAUNCHER)
        add(runtimeOnly, BuildVersions.LOGBACK)
    }
    tasks.withType(Test::class.java).configureEach(Test::useJUnitPlatform)
    logger.info("spartanBuild: added the test dependencies to {} and {} in {}", implementation, runtimeOnly, path)
}
