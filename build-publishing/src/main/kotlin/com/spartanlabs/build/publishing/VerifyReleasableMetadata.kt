package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.MapProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.Optional
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/** What to do about a snapshot in a version catalog that is meant to be there. */
private const val SNAPSHOT_HINT =
    "To publish the catalog all the same, set spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots to false."

/** What to do about a version catalog with a line the check does not know. */
private const val UNREAD_HINT =
    "To publish a catalog this check cannot read, set " +
        "spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots to false."

/**
 * The task `verifyReleasableMetadata`: fails when the module's published metadata is not fit to publish.
 *
 * It reads the module metadata a consumer receives, and fails when its `component.version` is not [publishedVersion],
 * and when [releaseTag] is given and is neither the version, nor `v` and the version, nor the artifactId, `-` and the
 * version.
 *
 * For a module that publishes a jar it also fails when a pin of [strictPins] is not carried as `strictly` at its
 * version, or no library variant depends on its module; when [publishedVersion] is a release and a library variant asks
 * for a snapshot; and when there is nothing to check, no library variant in [moduleMetadata].
 *
 * A version catalog, [publishesCatalog], has no library variant and needs none: it fails when it has no module
 * metadata. While [catalog] holds its published file, it also fails when [publishedVersion] is a release and a version,
 * a library or a plugin of the catalog asks for a snapshot, and, at any version, when the file has a line of a form
 * [CatalogReader] does not know or no format version.
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes a line to it when it passes.
 * Its result is cacheable: unchanged metadata is not read again, in this build or from Gradle's build cache.
 */
@CacheableTask
internal abstract class VerifyReleasableMetadata : DefaultTask() {
    /** The module metadata file of the module's main publication. */
    @get:InputFiles
    // The file's content is checked; its folder only names the publication in a finding.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The version the module is published at. */
    @get:Input
    abstract val publishedVersion: Property<String>

    /** Whether the module is a version catalog, whose module metadata has no library variant. */
    @get:Input
    abstract val publishesCatalog: Property<Boolean>

    /** The catalog's published file; empty when the module is no catalog, and while its versions are not checked. */
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val catalog: ConfigurableFileCollection

    /** The dependencies the module pins with `strictly`, each as `group:module` to its version. */
    @get:Input
    abstract val strictPins: MapProperty<String, String>

    /** The tag the release is made from, the Gradle property `spartanBuild.releaseTag`; absent when none is given. */
    @get:Input
    @get:Optional
    abstract val releaseTag: Property<String>

    /** The line written when the metadata is fit to publish. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws VerificationException listing the findings when the metadata is not fit to publish or has nothing to
     *   check, or when a release of a version catalog asks for a snapshot.
     * @throws GradleException when a file cannot be read, or a catalog's file has a line of an unknown form or no
     *   format version.
     */
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val version = publishedVersion.get()

        val scans = scanMetadata(version)
        val line = if (publishesCatalog.get()) checkCatalog(version, scans) else checkVariants(version, scans)

        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    private fun metadataFiles(): List<File> = moduleMetadata.files.sortedBy { it.path }

    private fun scanMetadata(version: String): List<MetadataScan> {
        val pins = strictPins.get()
        val tag = releaseTag.orNull
        return metadataFiles().map { ReleasableMetadataScan.scan(it, version, pins, tag).orUnreadable(path, it) }
    }

    // The findings of a module with a jar, as a failure; or the report's line.
    private fun checkVariants(version: String, scans: List<MetadataScan>): String {
        val files = metadataFiles()
        val variants = scans.sumOf { it.libraryVariants }
        logger.debug("spartanBuild: {} scanned {}", path, counted(variants, "library variant"))
        val findings = scans.flatMap { it.findings } + listOfNotNull(
            "no library variant to check in the module metadata: ${files.map(File::getName)}".takeIf { variants == 0 },
        )
        if (findings.isNotEmpty()) {
            throw verificationFailure("$path: the module metadata is not fit to publish at $version:", findings)
        }
        return "${counted(variants, "library variant")} in ${counted(files.size, "metadata file")} checked at $version"
    }

    // The findings of a version catalog, as a failure; or the report's line.
    private fun checkCatalog(version: String, scans: List<MetadataScan>): String {
        val catalogs = catalog.files.map { ReleasableCatalogScan.scan(it, version).orUnreadable(path, it, UNREAD_HINT) }
        val versions = catalogs.sumOf { it.versions }
        logger.debug("spartanBuild: {} scanned {}", path, counted(versions, "catalog version"))
        val snapshots = catalogs.flatMap { it.findings }
        val findings = scans.flatMap { it.findings } +
            listOfNotNull("no module metadata to check".takeIf { scans.isEmpty() }) + snapshots
        if (findings.isNotEmpty()) {
            throw verificationFailure(
                "$path: the version catalog is not fit to publish at $version:",
                findings,
                SNAPSHOT_HINT.takeIf { snapshots.isNotEmpty() },
            )
        }
        val files = "${counted(scans.size, "metadata file")} checked at $version"
        return if (catalogs.isEmpty()) files else "${counted(versions, "catalog version")} and $files"
    }
}
