package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.artifacts.ArtifactCollection
import org.gradle.api.artifacts.component.ModuleComponentIdentifier
import org.gradle.api.file.RegularFile
import org.gradle.api.provider.Property
import org.gradle.api.provider.Provider
import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
import org.gradle.api.tasks.TaskProvider
import org.gradle.language.base.plugins.LifecycleBasePlugin
//endregion

//region the names
/** The Gradle property that holds the tag a release is made from. */
internal const val RELEASE_TAG_PROPERTY = "spartanBuild.releaseTag"

/** The task of the Java-floor check. */
internal const val VERIFY_JAVA_FLOOR = "verifyJavaFloor"

/** The task of the logging-backend check. */
internal const val VERIFY_NO_LOGGING_BACKEND = "verifyNoLoggingBackend"

/** The task of the release-metadata check. */
internal const val VERIFY_RELEASABLE_METADATA = "verifyReleasableMetadata"

/** The task of the umbrella's sources-jar check. */
internal const val VERIFY_UMBRELLA_SOURCES_JAR = "verifyUmbrellaSourcesJar"

/** The task of the umbrella's javadoc-jar check. */
internal const val VERIFY_UMBRELLA_JAVADOC_JAR = "verifyUmbrellaJavadocJar"
//endregion

//region registration
/**
 * Registers the published-output checks of a Kotlin/JVM module once the Kotlin plugin is applied, before or after this
 * plugin. It reads no setting.
 *
 * @param settings the block `checks`.
 * @param floor the setting `spartanBuild.javaFloor`.
 */
internal fun Project.configureChecks(settings: ChecksSettings, floor: Property<Int>) {
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) { registerChecks(settings, floor, kotlinJvmOutputs()) }
}

/**
 * Registers the five tasks of the published-output checks on a module's outputs, joins them to `check` and runs the
 * release-metadata check before every publication. The Java-floor and release-metadata checks always join `check`; the
 * logging-backend check joins it while `loggingBackend.enabled` is true, and the two umbrella-jar checks while
 * `umbrellaJars.modules` holds a module. A check that is off is skipped when it is run by name, and builds none of its
 * inputs. No setting is read here: each is read through a provider when the task graph is built.
 *
 * @param settings the block `checks`.
 * @param floor the setting `spartanBuild.javaFloor`.
 * @param outputs the module's published outputs.
 */
internal fun Project.registerChecks(settings: ChecksSettings, floor: Property<Int>, outputs: PublishedOutputs) {
    val loggingOn = settings.loggingBackend.enabled
    val umbrellaOn = settings.umbrellaJars.modules.map { it.isNotEmpty() }
    val javaFloor = registerJavaFloor(floor, outputs)
    val logging = registerNoLoggingBackend(settings.loggingBackend, loggingOn, outputs)
    val metadata = registerReleasableMetadata(settings.releaseMetadata, outputs)
    val sources = registerUmbrellaSourcesJar(settings.umbrellaJars, umbrellaOn, outputs)
    val javadoc = registerUmbrellaJavadocJar(settings.umbrellaJars, umbrellaOn, outputs)
    logger.info("spartanBuild: registered {} checks in {}", CHECKS, path)

    tasks.named(LifecycleBasePlugin.CHECK_TASK_NAME) {
        it.dependsOn(javaFloor, metadata, whenOn(loggingOn, logging), whenOn(umbrellaOn, sources, javadoc))
    }
    logger.info(
        "spartanBuild: {} and {} join check in {}; the logging and umbrella checks join by their settings",
        VERIFY_JAVA_FLOOR,
        VERIFY_RELEASABLE_METADATA,
        path,
    )
    tasks.withType(AbstractPublishToMaven::class.java).configureEach { it.dependsOn(metadata) }
    logger.info("spartanBuild: {} runs before every publication in {}", VERIFY_RELEASABLE_METADATA, path)
}
//endregion

//region the five tasks
/** How many tasks [registerChecks] registers. */
private const val CHECKS = 5

private fun Project.registerJavaFloor(floor: Property<Int>, outputs: PublishedOutputs): TaskProvider<VerifyJavaFloor> =
    tasks.register(VERIFY_JAVA_FLOOR, VerifyJavaFloor::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the library's jar, its module metadata and its runtime classpath hold to " +
            "spartanBuild.javaFloor."
        task.javaFloor.set(floor)
        task.jars.from(outputs.jar)
        task.moduleMetadata.from(outputs.moduleMetadata)
        task.runtimeClasspath.from(outputs.runtimeArtifacts.artifactFiles)
        task.sources.from(outputs.sources)
        task.report.set(layout.buildDirectory.file("reports/java-floor/$VERIFY_JAVA_FLOOR.txt"))
    }

private fun Project.registerNoLoggingBackend(
    settings: LoggingBackendSettings,
    on: Provider<Boolean>,
    outputs: PublishedOutputs,
): TaskProvider<VerifyNoLoggingBackend> {
    // Made once, here: the values of a check that is off, so that it builds none of its inputs.
    val noFiles = objects.fileCollection()
    val noCoordinates = providers.provider { emptyMap<String, String>() }
    return tasks.register(VERIFY_NO_LOGGING_BACKEND, VerifyNoLoggingBackend::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the library's runtime classpath holds no logging backend."
        task.files.from(on.map { if (it) outputs.runtimeArtifacts.artifactFiles else noFiles })
        task.coordinates.set(on.flatMap { if (it) coordinatesOf(outputs.runtimeArtifacts) else noCoordinates })
        task.additionalBarredModules.set(settings.additionalBarredModules)
        task.report.set(layout.buildDirectory.file("reports/logging-backend/$VERIFY_NO_LOGGING_BACKEND.txt"))
        task.onlyIf("spartanBuild.checks.loggingBackend.enabled is true") { on.get() }
    }
}

private fun Project.registerReleasableMetadata(
    settings: ReleaseMetadataSettings,
    outputs: PublishedOutputs,
): TaskProvider<VerifyReleasableMetadata> =
    tasks.register(VERIFY_RELEASABLE_METADATA, VerifyReleasableMetadata::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the library's module metadata is fit to publish."
        task.moduleMetadata.from(outputs.moduleMetadata)
        task.publishedVersion.set(outputs.version)
        task.publishesCatalog.set(false)
        task.strictPins.set(settings.strictPins)
        task.releaseTag.set(providers.gradleProperty(RELEASE_TAG_PROPERTY))
        task.report.set(layout.buildDirectory.file("reports/releasable-metadata/$VERIFY_RELEASABLE_METADATA.txt"))
    }

private fun Project.registerUmbrellaSourcesJar(
    settings: UmbrellaJarsSettings,
    on: Provider<Boolean>,
    outputs: PublishedOutputs,
): TaskProvider<VerifyUmbrellaSourcesJar> =
    tasks.register(VERIFY_UMBRELLA_SOURCES_JAR, VerifyUmbrellaSourcesJar::class.java) { task ->
        task.description = "Checks that the umbrella's sources jar holds the sources of its modules."
        umbrellaInputs(task, settings, on, outputs.sourcesJar)
    }

private fun Project.registerUmbrellaJavadocJar(
    settings: UmbrellaJarsSettings,
    on: Provider<Boolean>,
    outputs: PublishedOutputs,
): TaskProvider<VerifyUmbrellaJavadocJar> =
    tasks.register(VERIFY_UMBRELLA_JAVADOC_JAR, VerifyUmbrellaJavadocJar::class.java) { task ->
        task.description = "Checks that the umbrella's javadoc jar holds the API reference of its modules."
        umbrellaInputs(task, settings, on, outputs.javadocJar)
    }

// The inputs both umbrella checks share. With no module, the archive is unset and there is no source tree, so a check
// that is off builds no jar and runs no Dokka.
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
        settings.modules.map { modules ->
            if (modules.isEmpty()) {
                emptyList()
            } else {
                val patterns = modules.sorted().map { "$it/src/main/kotlin/**/*.kt" }
                listOf(root.asFileTree.matching { it.include(patterns) })
            }
        },
    )
    task.report.set(layout.buildDirectory.file("reports/umbrella-jars/${task.name}.txt"))
    task.onlyIf("spartanBuild.checks.umbrellaJars.modules holds a module") { on.get() }
}
//endregion

//region helpers
// The tasks, or none while the check is off; read when the task graph is built.
private fun whenOn(on: Provider<Boolean>, vararg tasks: TaskProvider<*>): Provider<List<TaskProvider<*>>> =
    on.map { if (it) tasks.toList() else emptyList() }

// The coordinates of each artifact that is a module component, by the artifact's file name.
private fun coordinatesOf(artifacts: ArtifactCollection): Provider<Map<String, String>> =
    artifacts.resolvedArtifacts.map { resolved ->
        resolved.mapNotNull { artifact ->
            (artifact.id.componentIdentifier as? ModuleComponentIdentifier)
                ?.let { artifact.file.name to "${it.group}:${it.module}:${it.version}" }
        }.toMap()
    }
//endregion
