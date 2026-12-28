package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.kotlinFloorRelease
//endregion

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Classpath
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
 * The task `verifyKotlinFloor`: fails when a consumer's compiler would read something above the module's Kotlin floor.
 *
 * It reads what a consumer compiles against, and fails when a class or a module file of [jars] or of [dependencies] has
 * a metadata version above the floor's major and minor number, when a pre-release compiler made one of those classes,
 * and when a `kotlin-stdlib*` module is above that line in [graph] or in an API variant of [moduleMetadata]. A newer
 * patch of the floor's own line passes. A module without a standard library passes too, as long as its classes hold.
 *
 * It deletes [report] before anything can fail, so a check that fails leaves none, and writes a line to it when it
 * passes. Its result is cacheable: an unchanged module is not scanned again, in this build or from Gradle's build
 * cache.
 */
@CacheableTask
internal abstract class VerifyKotlinFloor : DefaultTask() {
    /** The Kotlin release the module promises, `spartanBuild.kotlinFloor`, in full. */
    @get:Input
    @get:Optional
    abstract val kotlinFloor: Property<String>

    /** The jars the module builds. */
    @get:Classpath
    abstract val jars: ConfigurableFileCollection

    /** The module metadata file of the module's main publication. */
    @get:InputFiles
    // The file's content is checked; its folder only names the publication in a finding.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The jars a consumer compiles against through the module. */
    // Not a compile class path to Gradle, which would ignore a change of a module file.
    @get:Classpath
    abstract val dependencies: ListProperty<File>

    /** The component of each file of [dependencies], by Gradle's display name, in the same order. */
    @get:Input
    abstract val dependencyNames: ListProperty<String>

    /** The records of the class path [dependencies] are the jars of. */
    @get:Input
    @get:Optional
    abstract val graph: Property<ConsumerGraph>

    /** The line written when the module holds to the floor. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws InvalidUserDataException when [kotlinFloor] is not a Kotlin release in full.
     * @throws VerificationException listing the findings when the module breaks the floor.
     * @throws GradleException when a file cannot be read or a selected version cannot be compared.
     */
    @OptIn(ExperimentalSpartanBuildApi::class)
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val release = kotlinFloorRelease(kotlinFloor.get()).getOrThrow()
        val floor = KotlinLine(release.major, release.minor)
        val upTo = "Kotlin metadata and kotlin-stdlib up to $floor"

        val libraries = standardLibraryFindings(graph.get(), floor).getOrThrow()
        val own = jars.files.sortedBy { it.path }
            .map { KotlinFloorScan.classes(it, floor).orUnreadable(path, it) }
            .fold(FloorScan.EMPTY, FloorScan::plus)
        val published = checkMetadata(floor, libraries)
        val exposed = checkDependencies(floor, libraries)
        val ownCount = counted(own.classes, "Kotlin class")
        val metadataCount = counted(moduleMetadata.files.size, "metadata file")
        val exposedCount = counted(exposed.classes, "Kotlin class")
        logger.debug(
            "spartanBuild: {} scanned {}, {} and {} of dependencies",
            path,
            ownCount,
            metadataCount,
            exposedCount,
        )

        val findings = own.violations + published + libraries.map { it.text } + exposed.violations
        if (findings.isNotEmpty()) {
            throw verificationFailure("$path: the module breaks its Kotlin $release floor ($upTo):", findings, HINT)
        }

        val line = "kotlin floor $release ($upTo): $ownCount in ${counted(jars.files.size, "jar")}, $metadataCount, " +
            "$exposedCount in ${counted(dependencies.get().size, "dependency jar")}"
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    // The class path already shows most of what the metadata publishes; what it does not is a version that only the
    // published files have.
    private fun checkMetadata(floor: KotlinLine, libraries: List<LibraryFinding>): List<String> {
        val reported = libraries.map { it.component.substringBeforeLast(':') }.toSet()
        return moduleMetadata.files.sortedBy { it.path }.flatMap { file ->
            val published = KotlinFloorScan.publishedStandardLibraries(file).orUnreadable(path, file)
            publishedFindings(reportName(file), published, floor, reported)
        }
    }

    // A standard library reported by its version is not reported again by its classes.
    private fun checkDependencies(floor: KotlinLine, libraries: List<LibraryFinding>): FloorScan {
        val files = dependencies.get()
        val names = dependencyNames.get()
        check(files.size == names.size) { "$path: ${files.size} dependencies with ${names.size} names" }
        val reported = libraries.map { it.component }.toSet()
        return files.zip(names)
            .filterNot { (_, name) -> name in reported }
            .map { (file, name) ->
                KotlinFloorScan.classes(file, floor, graph.get().originOf(name)).orUnreadable(path, file)
            }
            .fold(FloorScan.EMPTY, FloorScan::plus)
    }

    private companion object {
        const val HINT = "Compile the module at the floor, take an older version of the dependency or declare it " +
            "with implementation, or raise spartanBuild.kotlinFloor. A compiler often reads one line ahead, which " +
            "Kotlin does not promise, so the check holds the module to the floor's own line."
    }
}
