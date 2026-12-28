package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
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
 * The task `verifyJavaFloor`: fails when the module's published bytes or its dependencies are above its Java floor.
 *
 * It reads the files a consumer receives, and fails when a class of [jars] or of [runtimeClasspath] is above the
 * floor's class-file major version, the classes of a `META-INF/versions/N/` folder with `N` above the floor left out of
 * both; when a library variant of [moduleMetadata] declares an `org.gradle.jvm.version` other than the floor; and when
 * there is nothing to check: no class in [jars] although [sources] holds a file, or no library variant in
 * [moduleMetadata]. Where [sources] holds no file, a jar with no class passes with a count of zero classes; the module
 * metadata still needs a library variant.
 *
 * Where the module publishes its test fixtures on purpose, the classes of [testFixturesJars] and of
 * [testFixturesRuntimeClasspath] are held to the floor as the module's are.
 *
 * Once [javaFloor] is accepted, it deletes [report] before it checks anything, so a check that fails leaves none, and
 * it writes a line to it when it passes. A run that refuses [javaFloor] leaves an earlier report in place. Its result
 * is cacheable: an unchanged module is not scanned again, in this build or from Gradle's build cache.
 */
@CacheableTask
internal abstract class VerifyJavaFloor : DefaultTask() {
    /** The Java release the module runs on, `spartanBuild.javaFloor`; 11 or newer. */
    @get:Input
    @get:Optional
    abstract val javaFloor: Property<Int>

    /** The jars the module builds. */
    @get:Classpath
    abstract val jars: ConfigurableFileCollection

    /** The module metadata file of the module's main publication. */
    @get:InputFiles
    // The file's content is checked; its folder only names the publication in a finding.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The module's resolved runtime classpath: the jars and folders a consumer loads with the module. */
    @get:Classpath
    abstract val runtimeClasspath: ConfigurableFileCollection

    /** The module's main Kotlin sources; only whether there is any is read. */
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    abstract val sources: ConfigurableFileCollection

    /** The jar of the test fixtures; empty unless the module publishes them on purpose. */
    @get:Classpath
    abstract val testFixturesJars: ConfigurableFileCollection

    /**
     * What a consumer's tests load with those fixtures, the module's own jar left out: the jars and folders of their
     * runtime class path. A file [runtimeClasspath] holds too is checked once, as the module's.
     */
    @get:Classpath
    abstract val testFixturesRuntimeClasspath: ConfigurableFileCollection

    /** The line written when the module holds to the floor. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws InvalidUserDataException when [javaFloor] has no value or is below 11.
     * @throws VerificationException listing the findings when the module breaks the floor or has nothing to check.
     * @throws GradleException when an input cannot be read.
     */
    @TaskAction
    fun verify() {
        val floor = requireJavaFloor(javaFloor.orNull).getOrThrow()
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val maxMajor = JavaFloorScan.classFileMajor(floor)

        val own = checkJars(maxMajor)
        val variants = checkMetadata(floor)
        val dependencies = checkRuntime(maxMajor)
        val fixtures = scanAll(testFixturesJars.files) { JavaFloorScan.classFiles(it, maxMajor) }
        val loaded = checkTestFixturesRuntime(maxMajor)
        val ofFixtures = testFixturesPart(fixtures, loaded)
        logger.debug(
            "spartanBuild: {} scanned {}, {} and {} on the runtime classpath{}",
            path,
            counted(own.classes, "class"),
            counted(variants.classes, "library variant"),
            counted(dependencies.classes, "class"),
            ofFixtures,
        )
        val findings = own.violations + variants.violations + dependencies.violations + checkEmpty(own, variants) +
            fixtures.violations + loaded.violations
        if (findings.isNotEmpty()) {
            throw verificationFailure(
                "$path: the library breaks its Java $floor floor (class-file major $maxMajor, " +
                    "org.gradle.jvm.version $floor):",
                findings,
            )
        }

        val line = "java floor $floor (class-file major <= $maxMajor): ${counted(own.classes, "class")} in " +
            "${counted(jars.files.size, "jar")}, ${counted(variants.classes, "library variant")} in " +
            "${counted(moduleMetadata.files.size, "metadata file")}, ${counted(dependencies.classes, "class")} on " +
            "the runtime classpath$ofFixtures"
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    private fun checkJars(maxMajor: Int): FloorScan = scanAll(jars.files) { JavaFloorScan.classFiles(it, maxMajor) }

    private fun checkMetadata(floor: Int): FloorScan =
        scanAll(moduleMetadata.files) { JavaFloorScan.moduleMetadata(it, floor) }

    private fun checkRuntime(maxMajor: Int): FloorScan =
        scanAll(runtimeClasspath.files) { JavaFloorScan.classFiles(it, maxMajor) }

    private fun checkTestFixturesRuntime(maxMajor: Int): FloorScan =
        scanAll(testFixturesRuntimeClasspath.files - runtimeClasspath.files) {
            JavaFloorScan.classFiles(it, maxMajor, ", on the test fixtures' runtime classpath")
        }

    // What the report's line says of the test fixtures; empty where the check reads none.
    private fun testFixturesPart(fixtures: FloorScan, loaded: FloorScan): String =
        if (testFixturesJars.isEmpty) {
            ""
        } else {
            "; test fixtures: ${counted(fixtures.classes, "class")} in " +
                "${counted(testFixturesJars.files.size, "jar")}, ${counted(loaded.classes, "class")} more on their " +
                "runtime classpath"
        }

    private fun checkEmpty(own: FloorScan, variants: FloorScan): List<String> = listOfNotNull(
        "no class to check in the module's jars: ${jars.files.map(File::getName)}"
            .takeIf { own.classes == 0 && !sources.isEmpty },
        "no library variant to check in the module metadata: ${moduleMetadata.files.map(File::getName)}"
            .takeIf { variants.classes == 0 },
    )

    private fun scanAll(files: Set<File>, scan: (File) -> Result<FloorScan>): FloorScan =
        files.sortedBy { it.path }.map { scan(it).orUnreadable(path, it) }.fold(FloorScan.EMPTY, FloorScan::plus)
}
