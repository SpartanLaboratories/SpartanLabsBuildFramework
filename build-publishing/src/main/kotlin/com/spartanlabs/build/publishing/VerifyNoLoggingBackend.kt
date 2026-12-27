package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.MapProperty
import org.gradle.api.provider.SetProperty
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Classpath
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction
import org.gradle.api.tasks.VerificationException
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

    /** The line written when the runtime classpath holds no logging backend. */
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
        logger.debug("spartanBuild: {} scanned {}", path, counted(checked.size, "artifact"))
        if (findings.isNotEmpty()) {
            throw verificationFailure(
                "$path: the runtime classpath of a published library holds a logging backend:",
                findings,
                "A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.",
            )
        }

        val line = "no logging backend on the runtime classpath: ${counted(checked.size, "artifact")} checked"
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }
}
