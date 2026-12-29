package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.artifacts.ArtifactCollection
import org.gradle.api.artifacts.component.ModuleComponentIdentifier
import org.gradle.api.file.FileCollection
import org.gradle.api.file.RegularFile
import org.gradle.api.provider.Property
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.TaskProvider
import org.gradle.language.base.plugins.LifecycleBasePlugin
//endregion

//region the names
/** The Gradle property that holds the tag a release is made from. */
internal const val RELEASE_TAG_PROPERTY = "spartanBuild.releaseTag"

/** The task of the Java-floor check. */
internal const val VERIFY_JAVA_FLOOR = "verifyJavaFloor"

/** The task of the Kotlin-floor check. */
internal const val VERIFY_KOTLIN_FLOOR = "verifyKotlinFloor"

/** The task of the logging-backend check. */
internal const val VERIFY_NO_LOGGING_BACKEND = "verifyNoLoggingBackend"

/** The task of the release-metadata check. */
internal const val VERIFY_RELEASABLE_METADATA = "verifyReleasableMetadata"

/** The task of the test-fixtures check. */
internal const val VERIFY_TEST_FIXTURES_PUBLICATION = "verifyTestFixturesPublication"

/** The task of the umbrella's sources-jar check. */
internal const val VERIFY_UMBRELLA_SOURCES_JAR = "verifyUmbrellaSourcesJar"

/** The task of the umbrella's javadoc-jar check. */
internal const val VERIFY_UMBRELLA_JAVADOC_JAR = "verifyUmbrellaJavadocJar"
//endregion

//region registration
/**
 * Registers the published-output checks of a module: the release-metadata check in every module, and, once the
 * Kotlin plugin is applied, before or after this plugin, the configuration [KOTLIN_FLOOR_CLASSPATH], the five checks
 * of the jar and the test-fixtures check. Once `java-test-fixtures` is applied too, before or after this plugin, it
 * registers the configuration [KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH] and has the checks of the jar that look at
 * classes and dependencies read the test fixtures as well, while they are published on purpose. It reads no setting.
 *
 * @param settings the block `checks`.
 * @param javaFloor the setting `spartanBuild.javaFloor`.
 * @param kotlinFloor the setting `spartanBuild.kotlinFloor`.
 * @param testFixtures the setting `spartanBuild.testFixtures.publication`.
 */
internal fun Project.configureChecks(
    settings: ChecksSettings,
    javaFloor: Property<Int>,
    kotlinFloor: Property<String>,
    testFixtures: Provider<TestFixturesPublication>,
) {
    val kind = moduleKind()
    val metadata = publishedMetadata(kind)
    registerMetadataCheck(settings.releaseMetadata, kind, metadata)
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        registerConsumerClassPath()
        val publishesJar = kind.map { module -> module.publishesJar }
        val outputs = kotlinJvmOutputs(metadata)
        registerJarChecks(settings, javaFloor, kotlinFloor, outputs, publishesJar)
        registerTestFixturesCheck(testFixtures, metadata, publishesJar)
        pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) {
            registerTestFixturesClassPath()
            val published = publishesTestFixtures(testFixtures)
            checkTestFixtures(published, settings.loggingBackend.enabled, kotlinFloor, testFixturesOutputs(outputs.jar))
        }
    }
}

/**
 * Registers the five checks of the published jar on a module's outputs and joins them to `check`. In a module that
 * publishes a jar the Java-floor and the Kotlin-floor check always join `check`, and the latter is off while
 * `spartanBuild.kotlinFloor` is unset; the logging-backend check joins it while `loggingBackend.enabled` is true, and
 * the two umbrella-jar checks while `umbrellaJars.modules` holds a module. In a module that publishes none, all five
 * are off. A check that is off is skipped when it is run, and builds none of its inputs. No setting is read here: each
 * is read through a provider when the task graph is built.
 *
 * @param settings the block `checks`.
 * @param javaFloor the setting `spartanBuild.javaFloor`.
 * @param kotlinFloor the setting `spartanBuild.kotlinFloor`.
 * @param outputs the module's published outputs.
 * @param publishesJar whether the module's kind publishes a jar.
 */
internal fun Project.registerJarChecks(
    settings: ChecksSettings,
    javaFloor: Property<Int>,
    kotlinFloor: Property<String>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
) {
    val loggingOn = publishesJar.zip(settings.loggingBackend.enabled) { jar, on -> jar && on }
    val umbrellaOn = publishesJar.zip(settings.umbrellaJars.modules) { jar, modules -> jar && modules.isNotEmpty() }
    val java = registerJavaFloor(javaFloor, outputs, publishesJar)
    val kotlin = registerKotlinFloor(kotlinFloor, outputs, publishesJar)
    val logging = registerNoLoggingBackend(settings.loggingBackend, loggingOn, outputs, publishesJar)
    val sources = registerUmbrellaSourcesJar(settings.umbrellaJars, umbrellaOn, outputs, publishesJar)
    val javadoc = registerUmbrellaJavadocJar(settings.umbrellaJars, umbrellaOn, outputs, publishesJar)

    tasks.named(LifecycleBasePlugin.CHECK_TASK_NAME) {
        it.dependsOn(
            whenOn(publishesJar, java, kotlin),
            whenOn(loggingOn, logging),
            whenOn(umbrellaOn, sources, javadoc),
        )
    }
    logger.info(
        "spartanBuild: registered {} checks of the published jar in {}; {} and {} join check, and the others join " +
            "it by their settings",
        CHECKS,
        path,
        VERIFY_JAVA_FLOOR,
        VERIFY_KOTLIN_FLOOR,
    )
}
//endregion

//region the five checks of the jar
/** How many checks of the published jar [registerJarChecks] registers. */
private const val CHECKS = 5

/** Why a check of the jar is skipped in a module of a kind that publishes none. */
internal const val PUBLISHES_A_JAR = "the module publishes a jar"

private fun Project.registerJavaFloor(
    floor: Property<Int>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
): TaskProvider<VerifyJavaFloor> {
    val jars = filesWhen(publishesJar, outputs.jar)
    val moduleMetadata = filesWhen(publishesJar, outputs.moduleMetadata)
    val runtimeClasspath = filesWhen(publishesJar, outputs.runtimeArtifacts.artifactFiles)
    val sources = filesWhen(publishesJar, outputs.sources)
    return tasks.register(VERIFY_JAVA_FLOOR, VerifyJavaFloor::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the library's jar, its module metadata and its runtime classpath hold to " +
            "spartanBuild.javaFloor."
        task.javaFloor.set(floor)
        task.jars.from(jars)
        task.moduleMetadata.from(moduleMetadata)
        task.runtimeClasspath.from(runtimeClasspath)
        task.sources.from(sources)
        task.report.set(layout.buildDirectory.file("reports/java-floor/$VERIFY_JAVA_FLOOR.txt"))
        task.onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }
    }
}

private fun Project.registerNoLoggingBackend(
    settings: LoggingBackendSettings,
    on: Provider<Boolean>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
): TaskProvider<VerifyNoLoggingBackend> {
    // Made once, here: the values of a check that is off, so that it builds none of its inputs.
    val files = filesWhen(on, outputs.runtimeArtifacts.artifactFiles)
    val noCoordinates = providers.provider { emptyMap<String, String>() }
    return tasks.register(VERIFY_NO_LOGGING_BACKEND, VerifyNoLoggingBackend::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the library's runtime classpath holds no logging backend."
        task.files.from(files)
        // flatMap: it keeps the tasks that build the artifacts also where a value source gives the setting.
        task.coordinates.set(on.flatMap { if (it) coordinatesOf(outputs.runtimeArtifacts) else noCoordinates })
        task.additionalBarredModules.set(settings.additionalBarredModules)
        task.report.set(layout.buildDirectory.file("reports/logging-backend/$VERIFY_NO_LOGGING_BACKEND.txt"))
        task.onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }
        task.onlyIf("spartanBuild.checks.loggingBackend.enabled is true") { on.get() }
    }
}

private fun Project.registerUmbrellaSourcesJar(
    settings: UmbrellaJarsSettings,
    on: Provider<Boolean>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
): TaskProvider<VerifyUmbrellaSourcesJar> =
    tasks.register(VERIFY_UMBRELLA_SOURCES_JAR, VerifyUmbrellaSourcesJar::class.java) { task ->
        task.description = "Checks that the umbrella's sources jar holds the sources of its modules."
        task.onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }
        umbrellaInputs(task, settings, on, outputs.sourcesJar)
    }

private fun Project.registerUmbrellaJavadocJar(
    settings: UmbrellaJarsSettings,
    on: Provider<Boolean>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
): TaskProvider<VerifyUmbrellaJavadocJar> =
    tasks.register(VERIFY_UMBRELLA_JAVADOC_JAR, VerifyUmbrellaJavadocJar::class.java) { task ->
        task.description = "Checks that the umbrella's javadoc jar holds the API reference of its modules."
        task.onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }
        umbrellaInputs(task, settings, on, outputs.javadocJar)
    }

// The inputs both umbrella checks share. While the check is off, the archive is unset and there is no source tree, so
// it builds no jar and runs no Dokka.
private fun Project.umbrellaInputs(
    task: VerifyUmbrellaJar,
    settings: UmbrellaJarsSettings,
    on: Provider<Boolean>,
    jar: Provider<RegularFile>,
) {
    val root = layout.settingsDirectory
    val noArchive = objects.fileProperty()
    task.group = LifecycleBasePlugin.VERIFICATION_GROUP
    task.archive.set(on.flatMap { if (it) jar else noArchive })
    task.modules.set(settings.modules)
    task.rootDirectory.set(root)
    // One tree under the root, so each file's path names its module: a file that moves between modules changes the
    // input. Only the modules' source folders are walked.
    task.sourceFiles.from(
        on.zip(settings.modules) { active, modules ->
            if (active) {
                val patterns = modules.sorted().map { "$it/src/main/kotlin/**/*.kt" }
                listOf(root.asFileTree.matching { it.include(patterns) })
            } else {
                emptyList()
            }
        },
    )
    task.report.set(layout.buildDirectory.file("reports/umbrella-jars/${task.name}.txt"))
    task.onlyIf("spartanBuild.checks.umbrellaJars.modules holds a module") { on.get() }
}
//endregion

//region helpers
/**
 * What a task depends on while a switch is on.
 *
 * @param on the switch; it is read when the task graph is built.
 * @param tasks the tasks.
 * @return a provider of the tasks, or of none while [on] holds false.
 */
internal fun whenOn(on: Provider<Boolean>, vararg tasks: TaskProvider<*>): Provider<List<TaskProvider<*>>> =
    on.map { if (it) tasks.toList() else emptyList() }

// The files, or none while the check is off. `map` hands a file tree over whole, with the root its paths are relative
// to. Where a value source gives the switch, `map` loses the tasks that build the files, and another input of the task
// has to keep them.
private fun Project.filesWhen(on: Provider<Boolean>, files: Any): Provider<FileCollection> {
    val all = objects.fileCollection().from(files)
    val none = objects.fileCollection()
    return on.map { if (it) all else none }
}

// The coordinates of each artifact that is a module component, by the artifact's file name.
private fun coordinatesOf(artifacts: ArtifactCollection): Provider<Map<String, String>> =
    artifacts.resolvedArtifacts.map { resolved ->
        resolved.mapNotNull { artifact ->
            (artifact.id.componentIdentifier as? ModuleComponentIdentifier)
                ?.let { artifact.file.name to "${it.group}:${it.module}:${it.version}" }
        }.toMap()
    }
//endregion
