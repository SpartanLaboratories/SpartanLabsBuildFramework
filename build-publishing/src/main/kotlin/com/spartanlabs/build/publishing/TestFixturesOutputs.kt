package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.artifacts.component.ModuleComponentIdentifier
import org.gradle.api.artifacts.result.ResolvedArtifactResult
import org.gradle.api.artifacts.result.ResolvedComponentResult
import org.gradle.api.file.RegularFile
import org.gradle.api.provider.Provider
import org.gradle.jvm.tasks.Jar
//endregion

/**
 * What the checks read of a module's test fixtures. Each is lazy, as every published output is.
 *
 * @property jar the archive of the fixtures' jar.
 * @property runtimeArtifacts what a consumer's tests load with the fixtures: the artifacts of their runtime class path,
 *   without the module's own jar. A file of no module, such as Gradle's own API, is in no consumer's metadata and is
 *   left out.
 * @property consumerArtifacts what a consumer's tests compile against through the fixtures, without the module's own
 *   jar.
 * @property consumerRoot the root of the resolved graph [consumerArtifacts] come from.
 */
internal class TestFixturesOutputs(
    val jar: Provider<RegularFile>,
    val runtimeArtifacts: Provider<List<ResolvedArtifactResult>>,
    val consumerArtifacts: Provider<List<ResolvedArtifactResult>>,
    val consumerRoot: Provider<ResolvedComponentResult>,
)

/**
 * The outputs of this module's test fixtures. It is for a module with `java-test-fixtures` and the configuration
 * [KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH].
 *
 * @param ownJar the archive of the module's own jar, which the fixtures depend on.
 * @return the outputs.
 * @throws org.gradle.api.UnknownDomainObjectException when the module has no test fixtures or no such configuration.
 */
internal fun Project.testFixturesOutputs(ownJar: Provider<RegularFile>): TestFixturesOutputs {
    // By its file: the module's own jar is an artifact of the project, as the jar of another module of the build is.
    fun Provider<Set<ResolvedArtifactResult>>.withoutOwn(): Provider<List<ResolvedArtifactResult>> =
        zip(ownJar) { artifacts, own -> artifacts.filterNot { it.file == own.asFile } }

    val runtime = ConsumerClassPath(configurations.named("testFixturesRuntimeClasspath"))
    val consumer = ConsumerClassPath(configurations.named(KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH))
    return TestFixturesOutputs(
        jar = tasks.named("testFixturesJar", Jar::class.java).flatMap { it.archiveFile },
        runtimeArtifacts = runtime.artifacts.withoutOwn(),
        consumerArtifacts = consumer.artifacts.withoutOwn(),
        consumerRoot = consumer.root,
    )
}

/**
 * Makes the Java-floor and Kotlin-floor checks read a module's test fixtures and their libraries beside the module
 * itself, and the logging-backend check read those libraries. Each check reads them only while the fixtures are
 * published on purpose. The Kotlin-floor check also needs [kotlinFloor] to be set, and the logging-backend check needs
 * to be on. A check that does not read them builds none of them. It is for a module whose checks of the jar are
 * registered.
 *
 * @param published whether the module publishes its test fixtures on purpose.
 * @param loggingBackend whether the logging-backend check is on, `spartanBuild.checks.loggingBackend.enabled`.
 * @param kotlinFloor the setting `spartanBuild.kotlinFloor`.
 * @param outputs the outputs of the test fixtures.
 */
internal fun Project.checkTestFixtures(
    published: Provider<Boolean>,
    loggingBackend: Provider<Boolean>,
    kotlinFloor: Provider<String>,
    outputs: TestFixturesOutputs,
) {
    val loaded = artifactsWhen(published, outputs.runtimeArtifacts)
    tasks.named(VERIFY_JAVA_FLOOR, VerifyJavaFloor::class.java) { task ->
        task.testFixturesJars.from(elementsWhen(published, outputs.jar))
        task.testFixturesRuntimeClasspath.from(loaded.map { all -> all.map { it.file } })
    }

    val logging = published.zip(loggingBackend) { fixtures, on -> fixtures && on }
    val logged = artifactsWhen(logging, outputs.runtimeArtifacts)
    tasks.named(VERIFY_NO_LOGGING_BACKEND, VerifyNoLoggingBackend::class.java) { task ->
        // Both from the one list, so that each file has the coordinates of its own module, whatever the files' names.
        task.testFixturesFiles.set(logged.map { all -> all.map { it.file } })
        task.testFixturesCoordinates.set(logged.map { all -> all.map(::coordinatesOf) })
    }

    // Whether the setting is set, and not whether it is valid: the task's own action refuses a value that is not.
    val floor = published.zip(kotlinFloor.map { true }.orElse(false)) { fixtures, set -> fixtures && set }
    val compiled = artifactsWhen(floor, outputs.consumerArtifacts)
    val noGraph = objects.property(ConsumerGraph::class.java)
    tasks.named(VERIFY_KOTLIN_FLOOR, VerifyKotlinFloor::class.java) { task ->
        task.testFixturesJars.from(elementsWhen(floor, outputs.jar))
        task.testFixturesDependencies.set(compiled.map { all -> all.map { it.file } })
        task.testFixturesDependencyNames.set(
            compiled.map { all -> all.map { it.id.componentIdentifier.displayName } },
        )
        task.testFixturesGraph.set(floor.flatMap { if (it) outputs.consumerRoot.map(::consumerGraph) else noGraph })
    }
}

// The artifacts, or none while nothing reads them. flatMap: it keeps the tasks that build them also where a value
// source gives a setting.
private fun Project.artifactsWhen(
    on: Provider<Boolean>,
    artifacts: Provider<List<ResolvedArtifactResult>>,
): Provider<List<ResolvedArtifactResult>> {
    val none = objects.listProperty(ResolvedArtifactResult::class.java)
    return on.flatMap { if (it) artifacts else none }
}

// The module an artifact comes from; empty for one of no module, such as the jar of another project of the build.
private fun coordinatesOf(artifact: ResolvedArtifactResult): String =
    (artifact.id.componentIdentifier as? ModuleComponentIdentifier)
        ?.let { "${it.group}:${it.module}:${it.version}" }.orEmpty()
