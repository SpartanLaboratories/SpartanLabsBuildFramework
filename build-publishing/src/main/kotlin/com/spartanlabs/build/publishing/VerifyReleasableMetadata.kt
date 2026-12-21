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

/**
 * The task `verifyReleasableMetadata`: fails when the library's module metadata is not fit to publish.
 *
 * It reads the module metadata a consumer receives, and fails when its `component.version` is not [publishedVersion];
 * when a pin of [strictPins] is not carried as `strictly` at its version, or no library variant depends on its module;
 * when [publishedVersion] is a release and a library variant asks for a snapshot; when [releaseTag] is given and is
 * neither the version, nor `v` and the version, nor the artifactId, `-` and the version; and when there is nothing to
 * check, no library variant in [moduleMetadata].
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes a line to it when it passes.
 * Its result is cacheable: unchanged metadata is not read again, in this build or from Gradle's build cache.
 */
@CacheableTask
internal abstract class VerifyReleasableMetadata : DefaultTask() {
    /** The module metadata file of the library's publication. */
    @get:InputFiles
    // The file's content is checked; its folder only names the publication in a finding.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The version the library is published at. */
    @get:Input
    abstract val publishedVersion: Property<String>

    /** The modules the library pins with `strictly`, each as `group:module` to the version it is pinned at. */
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
     *   check.
     * @throws GradleException when a file cannot be read.
     */
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val version = publishedVersion.get()
        val pins = strictPins.get()
        val tag = releaseTag.orNull
        val files = moduleMetadata.files.sortedBy { it.path }

        val scans = files.map { ReleasableMetadataScan.scan(it, version, pins, tag).orUnreadable(path, it) }
        val variants = scans.sumOf { it.libraryVariants }
        logger.debug("spartanBuild: {} scanned {}", path, counted(variants, "library variant"))
        val findings = scans.flatMap { it.findings } + listOfNotNull(
            "no library variant to check in the module metadata: ${files.map(File::getName)}".takeIf { variants == 0 },
        )
        if (findings.isNotEmpty()) {
            throw verificationFailure("$path: the module metadata is not fit to publish at $version:", findings)
        }

        val line = "${counted(variants, "library variant")} in ${counted(files.size, "metadata file")} checked at " +
            version
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }
}
