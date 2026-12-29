package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.MapProperty
import org.gradle.api.provider.SetProperty
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Classpath
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The task `verifyNoLoggingBackend`: fails when the module's runtime classpath holds a logging backend.
 *
 * A published module logs through an API and leaves the backend to the application. The task fails when a file of
 * [files] holds the entry slf4j looks for to find its backend, the slf4j 2 provider file or the slf4j 1 binder class,
 * also under `META-INF/versions/<n>/`; and when it comes from a module the framework bars or one of
 * [additionalBarredModules], whatever it holds. The slf4j API, the bridges that route another logging API to slf4j, and
 * kotlin-logging pass, and so does an empty classpath. The module's own jar is not one of [files].
 *
 * Where the module publishes its test fixtures on purpose, the files of their runtime classpath,
 * [testFixturesFiles], are held to the same: the backend of a consumer's tests is the consumer's choice. The jar of
 * the fixtures is not one of them.
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes a line to it when it passes.
 * Its result is cacheable: an unchanged classpath is not scanned again, in this build or from Gradle's build cache.
 */
@CacheableTask
internal abstract class VerifyNoLoggingBackend : DefaultTask() {
    /** The files of the module's resolved runtime classpath. */
    @get:Classpath
    abstract val files: ConfigurableFileCollection

    /**
     * The module each file of [files] comes from, the file's name to `group:module:version`. A file with no entry, such
     * as another module of the build, is checked by its content alone.
     */
    @get:Input
    abstract val coordinates: MapProperty<String, String>

    /** The modules the script bars beside the framework's list, each as `group:module`. */
    @get:Input
    abstract val additionalBarredModules: SetProperty<String>

    /**
     * The files of the runtime classpath of the test fixtures, the module's own jar left out; empty unless the module
     * publishes them on purpose. A file [files] holds too is checked once, as the module's.
     */
    @get:Classpath
    abstract val testFixturesFiles: ListProperty<File>

    /**
     * The module each file of [testFixturesFiles] comes from, as `group:module:version`, in the same order. A file
     * whose text is empty, since it has no coordinates, such as one of another module of the build, is checked by its
     * content alone.
     */
    @get:Input
    abstract val testFixturesCoordinates: ListProperty<String>

    /** The line written when neither runtime classpath holds a logging backend. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws VerificationException listing the findings and the fix when a file is a logging backend.
     * @throws GradleException when a file cannot be read.
     */
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val barred = LoggingBackendScan.barredModules(additionalBarredModules.get())
        val moduleOf = coordinates.get()
        val checked = files.files.sortedBy { it.path }

        val findings = checked.flatMap { LoggingBackendScan.scan(it, moduleOf[it.name], barred).orUnreadable(path, it) }
        val loaded = testFixturesArtifacts()
        val ofFixtures = loaded.flatMap { (file, module) ->
            LoggingBackendScan.scan(file, module, barred).orUnreadable(path, file).map { "$it, $ON_FIXTURES" }
        }
        val fixturesPart = if (testFixturesFiles.get().isEmpty()) {
            ""
        } else {
            "; ${counted(loaded.size, "artifact")} more $ON_FIXTURES"
        }
        logger.debug("spartanBuild: {} scanned {}{}", path, counted(checked.size, "artifact"), fixturesPart)
        if (findings.isNotEmpty() || ofFixtures.isNotEmpty()) throw failure(findings, ofFixtures)

        val line = "no logging backend on the runtime classpath: ${counted(checked.size, "artifact")} checked" +
            fixturesPart
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    // What the test fixtures bring beside the module, each file with its module; null for a file of no module.
    private fun testFixturesArtifacts(): List<Pair<File, String?>> {
        val artifacts = testFixturesFiles.get()
        val modules = testFixturesCoordinates.get()
        check(artifacts.size == modules.size) { "$path: ${artifacts.size} artifacts with ${modules.size} coordinates" }
        val ofModule = files.files
        return artifacts.zip(modules)
            .filterNot { (file, _) -> file in ofModule }
            .map { (file, module) -> file to module.ifEmpty { null } }
    }

    private fun failure(ofModule: List<String>, ofFixtures: List<String>): VerificationException {
        val holder = if (ofFixtures.isEmpty()) "a published library" else "a published module or of its test fixtures"
        val hints = listOfNotNull(
            HINT.takeIf { ofModule.isNotEmpty() },
            FIXTURES_HINT.takeIf { ofFixtures.isNotEmpty() },
        )
        return verificationFailure(
            "$path: the runtime classpath of $holder holds a logging backend:",
            ofModule + ofFixtures,
            hints.joinToString("\n"),
        )
    }

    private companion object {
        const val ON_FIXTURES = "on the test fixtures' runtime classpath"
        const val HINT = "A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly."
        const val FIXTURES_HINT = "Published test fixtures ship no logging backend: the consumer's tests choose one. " +
            "Declare it in testFixturesCompileOnly, or keep what needs it in the module's own tests."
    }
}
