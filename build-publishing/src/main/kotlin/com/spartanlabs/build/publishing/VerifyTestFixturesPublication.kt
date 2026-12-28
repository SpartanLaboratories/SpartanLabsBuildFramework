package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
//endregion

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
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
 * The task `verifyTestFixturesPublication`: fails when the module's publication does not do with the module's test
 * fixtures what the setting says.
 *
 * It reads the module metadata a consumer receives, and [TestFixturesScan] tells which variants are test fixtures.
 * Where [publication] keeps the fixtures out, it fails on each such variant, one of their sources included. Where
 * [publication] publishes them, it fails when no such variant is one a consumer's tests can use. It fails too when
 * there is nothing to check, no variant in [moduleMetadata].
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes a line to it when it passes.
 * Its result is cacheable: unchanged metadata is not read again, in this build or from Gradle's build cache.
 */
@CacheableTask
internal abstract class VerifyTestFixturesPublication : DefaultTask() {
    /** What the publication does with the test fixtures, `spartanBuild.testFixtures.publication`. */
    @get:Input
    @get:Optional
    abstract val publication: Property<TestFixturesPublication>

    /** The module metadata file of the module's main publication. */
    @get:InputFiles
    // The file's content is checked; its folder only names the publication in a finding.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The line written when the publication does what the setting says. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws VerificationException when the publication does not do what [publication] says or has nothing to check.
     * @throws GradleException when a file cannot be read.
     */
    @OptIn(ExperimentalSpartanBuildApi::class)
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val scans = moduleMetadata.files.sortedBy { it.path }
            .map { it to TestFixturesScan.scan(it).orUnreadable(path, it) }
        val variants = scans.sumOf { (_, scan) -> scan.variants }
        logger.debug("spartanBuild: {} scanned {}", path, counted(variants, "variant"))
        if (variants == 0) throw nothingToCheck()

        val checked = "${counted(variants, "variant")} in ${counted(scans.size, "metadata file")}"
        val line = when (publication.get()) {
            TestFixturesPublication.KEPT_OUT -> checkKeptOut(scans, checked)
            TestFixturesPublication.PUBLISHED -> checkPublished(scans, checked)
        }
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    private fun nothingToCheck(): VerificationException = verificationFailure(
        "$path: the module's publication cannot be checked for test fixtures:",
        listOf("no variant to check in the module metadata: ${moduleMetadata.files.map(File::getName)}"),
    )

    // The findings of a module that keeps its fixtures out, as a failure; or the report's line.
    private fun checkKeptOut(scans: List<Pair<File, FixturesScan>>, checked: String): String {
        val findings = scans.flatMap { (file, scan) ->
            scan.fixtures.map { "${reportName(file)}: variant '${it.name}' ${reason(it)}" }
        }
        if (findings.isNotEmpty()) {
            throw verificationFailure(
                "$path: the module publishes test fixtures, which spartanBuild.testFixtures.publication keeps out:",
                findings,
                KEPT_OUT_HINT,
            )
        }
        return "test fixtures kept out: no variant of test fixtures among $checked"
    }

    // The finding of a module that publishes its fixtures, as a failure; or the report's line.
    private fun checkPublished(scans: List<Pair<File, FixturesScan>>, checked: String): String {
        val fixtures = scans.flatMap { (_, scan) -> scan.fixtures }
        if (fixtures.none { it.isLibrary }) {
            throw verificationFailure(
                "$path: the module publishes no test fixtures, although spartanBuild.testFixtures.publication is " +
                    "PUBLISHED:",
                listOf("no variant a consumer's tests can use among $checked"),
                PUBLISHED_HINT,
            )
        }
        return "test fixtures published: ${counted(fixtures.size, "variant")} of test fixtures among $checked"
    }

    private fun reason(variant: FixturesVariant): String =
        if (variant.capabilities.isEmpty()) {
            "is named after the test fixtures"
        } else {
            "carries the capability ${variant.capabilities.joinToString(" and ")}"
        }

    private companion object {
        const val KEPT_OUT_HINT = "The plugin leaves out the variants java-test-fixtures makes, so the script or " +
            "another plugin has added these. Take them out, or remove the setting."
        const val PUBLISHED_HINT = "Apply java-test-fixtures, take away what leaves its variants out of the " +
            "publication, or remove the setting."
    }
}
