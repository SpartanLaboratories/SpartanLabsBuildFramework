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
import org.gradle.api.file.FileCollection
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
 * Where the module publishes its test fixtures on purpose, it reads in the same way what a consumer's tests compile
 * against through them: [testFixturesJars], [testFixturesDependencies] and [testFixturesGraph].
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

    /** The jar of the test fixtures; empty unless the module publishes them on purpose. */
    @get:Classpath
    abstract val testFixturesJars: ConfigurableFileCollection

    /**
     * The jars a consumer's tests compile against through those fixtures, the module's own jar left out. A file
     * [dependencies] holds too is checked once, as the module's.
     */
    @get:Classpath
    abstract val testFixturesDependencies: ListProperty<File>

    /** The component of each file of [testFixturesDependencies], by Gradle's display name, in the same order. */
    @get:Input
    abstract val testFixturesDependencyNames: ListProperty<String>

    /**
     * The records of the class path [testFixturesDependencies] are the jars of; absent unless the module publishes its
     * test fixtures on purpose.
     */
    @get:Input
    @get:Optional
    abstract val testFixturesGraph: Property<ConsumerGraph>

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
        val fixtures = checkTestFixtures(floor, libraries)
        val own = checkJars(jars, floor)
        val published = checkMetadata(floor, libraries + fixtures.libraries)
        val exposed = checkDependencies(floor, libraries)
        val ownCount = counted(own.classes, "Kotlin class")
        val metadataCount = counted(moduleMetadata.files.size, "metadata file")
        val exposedCount = counted(exposed.classes, "Kotlin class")
        logger.debug(
            "spartanBuild: {} scanned {}, {} and {} of dependencies{}",
            path,
            ownCount,
            metadataCount,
            exposedCount,
            fixtures.line,
        )

        val ofModule = own.violations + published + libraries.map { it.text } + exposed.violations
        val findings = ofModule + fixtures.findings
        if (findings.isNotEmpty()) {
            val hint = if (fixtures.findings.isEmpty()) HINT else FIXTURES_HINT
            throw verificationFailure("$path: the module breaks its Kotlin $release floor ($upTo):", findings, hint)
        }

        val line = "kotlin floor $release ($upTo): $ownCount in ${counted(jars.files.size, "jar")}, $metadataCount, " +
            "$exposedCount in ${counted(dependencies.get().size, "dependency jar")}${fixtures.line}"
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    private fun checkJars(files: FileCollection, floor: KotlinLine): FloorScan =
        files.files.sortedBy { it.path }
            .map { KotlinFloorScan.classes(it, floor).orUnreadable(path, it) }
            .fold(FloorScan.EMPTY, FloorScan::plus)

    // The class path already shows most of what the metadata publishes; what it does not is a version that only the
    // published files have.
    private fun checkMetadata(floor: KotlinLine, libraries: List<LibraryFinding>): List<String> {
        val reported = libraries.map { it.component.substringBeforeLast(':') }.toSet()
        return moduleMetadata.files.sortedBy { it.path }.flatMap { file ->
            val published = KotlinFloorScan.publishedStandardLibraries(file).orUnreadable(path, file)
            publishedFindings(reportName(file), published, floor, reported)
        }
    }

    private fun checkDependencies(floor: KotlinLine, libraries: List<LibraryFinding>): FloorScan =
        scanAll(named(dependencies.get(), dependencyNames.get()), libraries) { file, name ->
            KotlinFloorScan.classes(file, floor, graph.get().originOf(name))
        }

    // What the check says of the test fixtures. Their class path is resolved apart from the module's, so it can select
    // another version of a library both have; what is on both is reported as the module's.
    private fun checkTestFixtures(floor: KotlinLine, ofModule: List<LibraryFinding>): FixturesFindings {
        val consumed = testFixturesGraph.orNull ?: return FixturesFindings.NONE
        val libraries = standardLibraryFindings(consumed, floor).getOrThrow()
            .filterNot { found -> ofModule.any { it.component == found.component } }
        val own = checkJars(testFixturesJars, floor)
        val onModule = dependencies.get().toSet()
        val more = named(testFixturesDependencies.get(), testFixturesDependencyNames.get())
            .filterNot { (file, _) -> file in onModule }
        val exposed = scanAll(more, ofModule + libraries) { file, name ->
            KotlinFloorScan.classes(file, floor, consumed.originOf(name) + ON_FIXTURES)
        }
        return FixturesFindings(
            libraries = libraries,
            findings = own.violations + libraries.map { it.text + ON_FIXTURES } + exposed.violations,
            line = "; test fixtures: ${counted(own.classes, "Kotlin class")} in " +
                "${counted(testFixturesJars.files.size, "jar")}, ${counted(exposed.classes, "Kotlin class")} in " +
                "${counted(more.size, "dependency jar")} more",
        )
    }

    private fun named(files: List<File>, names: List<String>): List<Pair<File, String>> {
        check(files.size == names.size) { "$path: ${files.size} dependencies with ${names.size} names" }
        return files.zip(names)
    }

    // A standard library reported by its version is not reported again by its classes.
    private fun scanAll(
        dependencies: List<Pair<File, String>>,
        reported: List<LibraryFinding>,
        scan: (File, String) -> Result<FloorScan>,
    ): FloorScan =
        dependencies.filterNot { (_, name) -> reported.any { it.component == name } }
            .map { (file, name) -> scan(file, name).orUnreadable(path, file) }
            .fold(FloorScan.EMPTY, FloorScan::plus)

    // What the check found of the test fixtures, and what the report's line says of them.
    private class FixturesFindings(val libraries: List<LibraryFinding>, val findings: List<String>, val line: String) {
        companion object {
            val NONE = FixturesFindings(emptyList(), emptyList(), "")
        }
    }

    private companion object {
        const val ON_FIXTURES = ", on the test fixtures' compile classpath"
        const val READS_AHEAD = "A compiler often reads one line ahead, which Kotlin does not promise, so the check " +
            "holds the module to the floor's own line."
        const val HINT = "Compile the module at the floor, take an older version of the dependency or declare it " +
            "with implementation, or raise spartanBuild.kotlinFloor. $READS_AHEAD"
        const val FIXTURES_HINT = "Compile the module and its test fixtures at the floor, take an older version of " +
            "the dependency or declare it with implementation, in the test fixtures with testFixturesImplementation, " +
            "or raise spartanBuild.kotlinFloor. $READS_AHEAD"
    }
}
