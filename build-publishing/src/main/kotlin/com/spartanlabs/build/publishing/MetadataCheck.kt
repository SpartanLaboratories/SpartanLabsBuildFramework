package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.catalog.VersionCatalogPlugin
import org.gradle.api.provider.Provider
import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
import org.gradle.language.base.plugins.LifecycleBasePlugin
//endregion

/**
 * Registers the release-metadata check in a module of any kind, joins it to `check` and runs it before every
 * publication, a plugin marker's included. It reads no setting: each is read through a provider when the task graph is
 * built, the setting of a version catalog in a catalog alone and the strict pins in every other module.
 *
 * @param settings the block `releaseMetadata`.
 * @param kind the module's kind.
 * @param metadata the published metadata of the module.
 */
internal fun Project.registerMetadataCheck(
    settings: ReleaseMetadataSettings,
    kind: Provider<ModuleKind>,
    metadata: PublishedMetadata,
) {
    // The container and not the project: the providers below are kept with the task.
    val moduleTasks = tasks
    val isCatalog = kind.map { it == ModuleKind.VERSION_CATALOG }
    val off = providers.provider { false }
    val readsCatalog = isCatalog.flatMap { if (it) settings.failOnCatalogSnapshots else off }
    val noFiles = objects.fileCollection()
    val noPins = providers.provider { emptyMap<String, String>() }
    val check = tasks.register(VERIFY_RELEASABLE_METADATA, VerifyReleasableMetadata::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the module's metadata, and the versions of a version catalog, are fit to " +
            "publish."
        task.moduleMetadata.from(metadata.moduleMetadata)
        task.publishedVersion.set(metadata.version)
        task.publishesCatalog.set(isCatalog)
        // flatMap and elements: with map, a setting that a value source gives would lose the task that writes the file.
        task.catalog.from(
            readsCatalog.flatMap { reads ->
                if (reads) {
                    moduleTasks.named(VersionCatalogPlugin.GENERATE_CATALOG_FILE_TASKNAME).get().outputs.files.elements
                } else {
                    noFiles.elements
                }
            },
        )
        task.strictPins.set(isCatalog.flatMap { if (it) noPins else settings.strictPins })
        task.releaseTag.set(providers.gradleProperty(RELEASE_TAG_PROPERTY))
        task.report.set(layout.buildDirectory.file("reports/releasable-metadata/$VERIFY_RELEASABLE_METADATA.txt"))
    }
    pluginManager.withPlugin(LIFECYCLE_PLUGIN) {
        tasks.named(LifecycleBasePlugin.CHECK_TASK_NAME) { task -> task.dependsOn(check) }
    }
    tasks.withType(AbstractPublishToMaven::class.java).configureEach { it.dependsOn(check) }
    logger.info(
        "spartanBuild: {} joins check and runs before every publication in {}",
        VERIFY_RELEASABLE_METADATA,
        path,
    )
}
