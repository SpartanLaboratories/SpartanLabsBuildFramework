package com.spartanlabs.testing.support.build

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.GradleRunner
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * Runs nested Gradle builds of a [ProjectWorkspace] through Gradle TestKit.
 *
 * A nested build runs on the Gradle of the build that runs the test (no version is ever set, so no Gradle distribution
 * is downloaded for it) and its daemon starts on the JVM that runs the test. It runs in the project directory given:
 * the workspace directory by default, or a build below it when one workspace holds several.
 *
 * The TestKit directory, which is also the nested builds' Gradle user home, is the one the system property
 * [TESTKIT_HOME_PROPERTY] names: one directory for the whole outer build, set by `buildframework.nested-build-tests` on
 * the tasks that start nested builds, and shared by every nested build of every such task and by later runs. Without
 * it, TestKit's default directory is used. A cold TestKit home downloads what the nested builds resolve, so the first
 * run needs the network.
 *
 * Every nested build gets an environment without the `ORG_GRADLE_PROJECT_*` variables ([scrubbedEnvironment]): the
 * environment of the test JVM, or the one the constructor is given. Such a variable sets a Gradle project property that
 * beats a workspace's `gradle.properties`, so a release job's signing key would otherwise reach a nested build. Only
 * that prefix is removed: JVM options that set `org.gradle.project.*` system properties (`JAVA_TOOL_OPTIONS`,
 * `GRADLE_OPTS`) reach the nested build unchanged.
 *
 * An instance is not thread-safe and is not meant to be shared between threads; the tasks that start nested builds run
 * one at a time.
 *
 * @param workspace the workspace that holds the build or builds; its directory is the default project directory.
 * @param injectPluginClasspath whether the runner gets `GradleRunner.withPluginClasspath()`, which reads the
 *   plugin-under-test metadata of `java-gradle-plugin` from the test classpath; `false` for a sample whose plugins come
 *   from an included build or a repository, or that needs none.
 * @param projectDir the directory of the build to run; the workspace directory by default.
 * @param testKitDirectory the TestKit directory; the value of [TESTKIT_HOME_PROPERTY] by default, `null` (TestKit's own
 *   default directory) when that property is not set.
 * @param environment the environment the nested build starts from: every variable of it but the
 *   `ORG_GRADLE_PROJECT_*` ones reaches the build. The process environment by default; it is read, never changed.
 */
public class NestedBuild(
    workspace: ProjectWorkspace,
    private val injectPluginClasspath: Boolean,
    private val projectDir: Path = workspace.dir,
    private val testKitDirectory: File? = System.getProperty(TESTKIT_HOME_PROPERTY)?.let(::File),
    private val environment: Map<String, String> = System.getenv(),
) {

    /**
     * A nested build whose plugin classpath follows [pluginSource]: injected for [PluginSource.Injected], which needs a
     * module whose test classpath carries `java-gradle-plugin`'s plugin-under-test metadata, and not injected for
     * [PluginSource.Published].
     *
     * @param workspace the workspace that holds the build or builds; its directory is the default project directory.
     * @param pluginSource the plugin source of the sample the build runs.
     * @param projectDir the directory of the build to run; the workspace directory by default.
     * @param testKitDirectory the TestKit directory; the value of [TESTKIT_HOME_PROPERTY] by default, `null` (TestKit's
     *   own default directory) when that property is not set.
     * @param environment the environment the nested build starts from: every variable of it but the
     *   `ORG_GRADLE_PROJECT_*` ones reaches the build. The process environment by default; it is read, never changed.
     */
    public constructor(
        workspace: ProjectWorkspace,
        pluginSource: PluginSource,
        projectDir: Path = workspace.dir,
        testKitDirectory: File? = System.getProperty(TESTKIT_HOME_PROPERTY)?.let(::File),
        environment: Map<String, String> = System.getenv(),
    ) : this(workspace, pluginSource.injectsClasspath, projectDir, testKitDirectory, environment)

    /**
     * A runner for [args] in the project directory, with the scrubbed environment, the TestKit directory when one is
     * set and the plugin classpath when it is injected, for a build the caller configures further before starting it.
     * It starts no build. It never sets a Gradle version and turns debug off, even when the test JVM sets
     * `org.gradle.testkit.debug` (debug forbids an environment).
     *
     * @param args the Gradle command-line arguments, for example task names.
     * @return the configured runner, not yet started.
     * @throws org.gradle.testkit.runner.InvalidPluginMetadataException if the plugin classpath is injected and the test
     *   classpath holds no plugin-under-test metadata.
     */
    public fun runner(vararg args: String): GradleRunner =
        GradleRunner.create()
            .withDebug(false)
            .withProjectDir(projectDir.toFile())
            .withEnvironment(scrubbedEnvironment(environment))
            .let { runner -> testKitDirectory?.let { runner.withTestKitDir(it) } ?: runner }
            .let { runner -> if (injectPluginClasspath) runner.withPluginClasspath() else runner }
            .withArguments(*args)

    /**
     * Runs a build that is expected to succeed. It blocks the calling thread until the nested build ends and has no
     * timeout of its own: the calling task's timeout bounds it.
     *
     * @param args the Gradle command-line arguments.
     * @return the build's result.
     * @throws org.gradle.testkit.runner.UnexpectedBuildFailure if the build fails; its message holds the full output,
     *   and it is the failure of the calling test.
     * @throws org.gradle.testkit.runner.InvalidPluginMetadataException if the plugin classpath is injected and the test
     *   classpath holds no plugin-under-test metadata.
     */
    public fun build(vararg args: String): BuildResult = timed(args) { runner(*args).build() }

    /**
     * Runs a build that is expected to fail. It blocks the calling thread until the nested build ends and has no timeout
     * of its own: the calling task's timeout bounds it.
     *
     * @param args the Gradle command-line arguments.
     * @return the build's result.
     * @throws org.gradle.testkit.runner.UnexpectedBuildSuccess if the build succeeds; its message holds the full output,
     *   and it is the failure of the calling test.
     * @throws org.gradle.testkit.runner.InvalidPluginMetadataException if the plugin classpath is injected and the test
     *   classpath holds no plugin-under-test metadata.
     */
    public fun buildAndFail(vararg args: String): BuildResult = timed(args) { runner(*args).buildAndFail() }

    /**
     * Runs a build without expecting an outcome. It blocks the calling thread until the nested build ends and has no
     * timeout of its own: the calling task's timeout bounds it.
     *
     * @param args the Gradle command-line arguments.
     * @return the build's result, whatever its outcome.
     * @throws org.gradle.testkit.runner.InvalidPluginMetadataException if the plugin classpath is injected and the test
     *   classpath holds no plugin-under-test metadata.
     */
    public fun run(vararg args: String): BuildResult = timed(args) { runner(*args).run() }

    // The log names the directory and the command, never the environment.
    private fun timed(args: Array<out String>, start: () -> BuildResult): BuildResult {
        val command = args.joinToString(" ")
        log.info { "nested build in $projectDir: $command" }
        val startedAt = System.nanoTime()
        return runCatching(start)
            // System.nanoTime counts nanoseconds, 1_000_000 to the millisecond.
            .onSuccess { log.info { "nested build in $projectDir finished in ${(System.nanoTime() - startedAt) / 1_000_000} ms: $command" } }
            .onFailure { log.warn(it) { "nested build in $projectDir threw: $command" } }
            .getOrThrow()
    }

    /** The TestKit-directory property and the environment scrub. */
    public companion object {
        /**
         * The system property that names the TestKit directory every nested build of the outer build shares. The
         * convention `buildframework.nested-build-tests` sets it on a module's `integrationTest`, `e2eTest` and
         * `nonfunctionalTest` tasks, to the root project's `build/testkit/home`.
         */
        public const val TESTKIT_HOME_PROPERTY: String = "buildframework.testkit.home"

        /** An environment variable with this prefix sets a Gradle project property and beats a workspace's `gradle.properties`. */
        public const val SCRUBBED_ENVIRONMENT_PREFIX: String = "ORG_GRADLE_PROJECT_"

        /**
         * The environment a nested build receives: [source] without every variable whose name starts with
         * [SCRUBBED_ENVIRONMENT_PREFIX], compared without regard to letter case. [source] is not changed.
         *
         * @param source the environment to scrub; the process environment by default.
         * @return the scrubbed copy, as a new read-only map.
         */
        public fun scrubbedEnvironment(source: Map<String, String> = System.getenv()): Map<String, String> =
            source.filterKeys { !it.startsWith(SCRUBBED_ENVIRONMENT_PREFIX, ignoreCase = true) }
                .also { kept -> log.debug { "removed ${source.size - kept.size} $SCRUBBED_ENVIRONMENT_PREFIX variables from the environment" } }
    }
}
