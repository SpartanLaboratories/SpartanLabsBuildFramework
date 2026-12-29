package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import org.gradle.api.provider.Property
//endregion

/**
 * The settings of a module's test fixtures, the source set `testFixtures` that Gradle's plugin `java-test-fixtures`
 * adds to a module. They say what the module's publication does with the fixtures, and have no effect on a version
 * catalog.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class TestFixturesSettings internal constructor() {
    /**
     * What the module's publication does with its test fixtures. No default: unset, Gradle publishes the fixtures of a
     * module that applies `java-test-fixtures`, and the task `verifyTestFixturesPublication` is skipped.
     *
     * The value that counts is the one that stands once the script and its `afterEvaluate` actions have run. It is
     * final from then on, or from when one of those actions reads what the module publishes: a value set later fails
     * the build.
     */
    public abstract val publication: Property<TestFixturesPublication>
}

/** What a module's publication does with the module's test fixtures. */
public enum class TestFixturesPublication {
    /**
     * The publication holds no test fixtures: the plugin leaves their variants out, and the task
     * `verifyTestFixturesPublication` fails where the publication holds one all the same. The other modules of the
     * build can still use the fixtures.
     */
    KEPT_OUT,

    /**
     * The publication holds the test fixtures on purpose, for a consumer's tests to ask for with
     * `testFixtures("group:name:version")`, and the task `verifyTestFixturesPublication` fails where it holds none. The
     * fixtures are in the API reference and compile in the explicit API mode of the module's own code. The Java-floor
     * and Kotlin-floor checks read them and the libraries they bring a consumer, and the logging-backend check reads
     * those libraries.
     *
     * Experimental: it may change in a minor release, and a script that names it opts in with
     * `@OptIn(ExperimentalSpartanBuildApi::class)`.
     */
    @ExperimentalSpartanBuildApi
    PUBLISHED,
}
