package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.DirectoryProperty
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.SetProperty
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.InputFile
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.Internal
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

//region the shared task
/**
 * A check of one of an umbrella module's jars against the sources of the modules it brings in. What the jar must hold
 * is taken from the Kotlin files under each module's `src/main/kotlin`. A module with no folder fails the check,
 * whatever the jar holds.
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes a line to it when it passes.
 * Its result is cacheable: while the jar, the modules' source files and their folders are unchanged, the jar is not
 * read again, in this build or from Gradle's build cache.
 */
@CacheableTask
internal abstract class VerifyUmbrellaJar : DefaultTask() {
    /** The umbrella's jar; absent while the check is off, or when the module has no such jar. */
    @get:InputFile
    @get:Optional
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val archive: RegularFileProperty

    /** The folder names, under [rootDirectory], of the modules whose sources or pages the jar must hold. */
    @get:Input
    abstract val modules: SetProperty<String>

    /** The folder the modules' folders are in. */
    @get:Internal
    abstract val rootDirectory: DirectoryProperty

    /** The Kotlin files under each module's `src/main/kotlin`, each by its path under [rootDirectory]. */
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    abstract val sourceFiles: ConfigurableFileCollection

    /**
     * One finding for each module of [modules] that is no folder under [rootDirectory], sorted by module; read when the
     * task runs.
     */
    // The tree of sourceFiles holds a folder only where its include pattern matches the name as written: under a name
    // such as ./core a folder that goes would leave an old pass without this input.
    @get:Input
    val folderFindings: List<String>
        get() = UmbrellaJarScan.missingFolders(rootDirectory.get().asFile, modules.get().sorted())

    /** The line written when the jar holds what the modules ask for. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Checks the jar and writes [report].
     *
     * @param jar what the jar is, such as `sources jar`, for the messages.
     * @param scan the scan that compares the jar's entries with the modules' sources.
     * @param summary the report's line, from the scan of a jar that passed.
     * @throws InvalidUserDataException when [archive] has no value: the module has no such jar.
     * @throws VerificationException listing the findings, [folderFindings] first, when a module has no folder or the
     *   jar does not hold what the modules ask for.
     * @throws GradleException when [archive] cannot be read.
     */
    protected fun verifyJar(
        jar: String,
        scan: (List<String>, Map<String, List<String>>) -> JarScan,
        summary: (JarScan) -> String,
    ) {
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val archiveFile = requireArchive(jar)
        val moduleSources = UmbrellaJarScan.moduleSources(rootDirectory.get().asFile, modules.get().sorted())

        val entries = UmbrellaJarScan.entries(archiveFile).orUnreadable(path, archiveFile)
        logger.debug("spartanBuild: {} scanned {}", path, counted(entries.size, "entry"))
        val result = scan(entries, moduleSources)
        val findings = folderFindings + result.missing
        if (findings.isNotEmpty()) {
            throw verificationFailure("$path: the umbrella's $jar does not hold what its modules ask for:", findings)
        }

        val line = summary(result)
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    private fun requireArchive(jar: String): File =
        archive.orNull?.asFile ?: throw InvalidUserDataException(
            "spartanBuild.checks.umbrellaJars.modules holds a module, and the module has no $jar to check.",
        )
}
//endregion

//region the sources-jar task
/** The task `verifyUmbrellaSourcesJar`: fails when the umbrella's sources jar does not hold its modules' sources. */
@CacheableTask
internal abstract class VerifyUmbrellaSourcesJar : VerifyUmbrellaJar() {
    /**
     * Runs the check.
     *
     * @throws InvalidUserDataException when the module has no sources jar.
     * @throws VerificationException listing the modules with no folder, the sources the jar lacks and the Kotlin files
     *   it holds that no module has, and saying there is nothing to fold when no module has a Kotlin source file.
     * @throws GradleException when the jar cannot be read.
     */
    @TaskAction
    fun verify() {
        verifyJar("sources jar", UmbrellaJarScan::sources) {
            "sources jar: ${counted(it.expected, "source file")} of the modules present"
        }
    }
}
//endregion

//region the javadoc-jar task
/** The task `verifyUmbrellaJavadocJar`: fails when the umbrella's javadoc jar does not hold its modules' pages. */
@CacheableTask
internal abstract class VerifyUmbrellaJavadocJar : VerifyUmbrellaJar() {
    /**
     * Runs the check.
     *
     * @throws InvalidUserDataException when the module has no javadoc jar.
     * @throws VerificationException listing the modules with no folder and the modules whose index page, or any page
     *   beside it, the jar lacks, and saying the jar holds no page beside `index.html` and `navigation.html`; or, when
     *   no module has a Kotlin source file, listing the modules with no folder and saying there is nothing to document.
     * @throws GradleException when the jar cannot be read.
     */
    @TaskAction
    fun verify() {
        verifyJar("javadoc jar", UmbrellaJarScan::javadoc) {
            "javadoc jar: the pages of ${counted(it.expected, "module")} present"
        }
    }
}
//endregion
