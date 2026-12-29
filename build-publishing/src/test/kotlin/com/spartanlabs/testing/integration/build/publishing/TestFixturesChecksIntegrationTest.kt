package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.CheckSamples.withFileRepository
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withFixture
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the checks of the two floors and of a logging backend on the test fixtures of a module, in one
 * build of libraries at the floors 11 and 2.4.0. Published fixtures that are above both floors in their own classes and
 * in the libraries they bring, and bring a logging backend, fail all three checks, each finding with the dependency of
 * the script it comes from; the same fixtures pass while the setting is unset. A module barred by the script fails the
 * logging check, a library that switched the check off skips it, and fixtures within the floors pass all three, which
 * read neither the module's own jar with them nor a file that belongs to no module.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestFixturesChecksIntegrationTest {

    //region the build
    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun runTheChecks() {
        val backend = CheckSamples.dependency("testFixturesRuntimeOnly", "\"${CheckSamples.BACKEND}\"")
        val above = ABOVE_THE_FLOORS + backend +
            CheckSamples.dependency("testFixturesRuntimeOnly", "\"${CheckSamples.TOO_NEW}\"") +
            CheckSamples.dependency("testFixturesApi", "project(\":$NEWER\")")
        val modules = mapOf(
            NEWER to LibrarySamples.script(),
            ABOVE to library(LibrarySamples.FIXTURES_PUBLISHED + above),
            UNSET to library(above),
            WITHIN to library(LibrarySamples.FIXTURES_PUBLISHED + FILES_OF_NO_MODULE),
            BARRED to library(LibrarySamples.FIXTURES_PUBLISHED + BACKEND_BARRED + backend),
            OFF to library(LibrarySamples.FIXTURES_PUBLISHED + CheckSamples.LOGGING_OFF + backend),
        )
        val build = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules).withFileRepository()
        val sample = modules.keys.fold(build) { libraries, module -> libraries.withGreeter(module) }
        workspace = ProjectWorkspace.create("tc").getOrThrow()
        workspace.write((modules.keys - NEWER).fold(sample) { libraries, module -> libraries.withFixture(module) })
            .getOrThrow()
        CheckSamples.writeJarOfMajor(workspace, "$WITHIN/${CheckSamples.TOO_NEW_JAR}", major = 66)
        CheckSamples.writeTooNewModule(workspace)
        CheckSamples.writeBackendModule(workspace)

        // --continue runs every module's checks whatever another's do.
        result = NestedBuild(workspace, PluginSource.Injected).run(JAVA, KOTLIN, LOGGING, "--continue")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun library(body: String): String =
        LibrarySamples.script(
            LibrarySamples.SETTINGS + CheckSamples.KOTLIN_FLOOR + body,
            LibrarySamples.WITH_TEST_FIXTURES,
        )
    //endregion

    //region reading the results
    private fun outcome(module: String, task: String): TaskOutcome? = result.task(":$module:$task")?.outcome

    // The findings of a check's failure, in their order, as the build prints them.
    private fun findings(module: String, task: String): List<String> {
        assertEquals(TaskOutcome.FAILED, outcome(module, task), result.output)
        return result.output.lines().map(String::trim)
            .dropWhile { !it.startsWith("> :$module:$task: ") }
            .drop(1)
            .takeWhile { it.startsWith("- ") }
            .map { it.removePrefix("- ") }
    }

    private fun report(module: String, path: String): String =
        Files.readString(workspace.resolve("$module/build/reports/$path.txt")).trim()
    //endregion

    //region fixtures that fail
    @JUnitTest
    fun `published fixtures above the Java floor fail, for a class of theirs and one of a library they bring`() {
        assertEquals(
            listOf(
                "$ABOVE-test-fixtures.jar!sample/Fixture.class: class-file major 65 (Java 21), above 55 (Java 11)",
                "too-new-1.0.jar!${CheckSamples.TOO_NEW_CLASS}: class-file major 66 (Java 22), above 55 (Java 11), " +
                    "on the test fixtures' runtime classpath",
            ),
            findings(ABOVE, JAVA),
            result.output,
        )
    }

    @JUnitTest
    fun `published fixtures above the Kotlin floor fail, and the script's dependency is named, not the module`() {
        val carried = catalogVersion("kotlin")

        assertEquals(
            listOf(
                "$ABOVE-test-fixtures.jar!META-INF/sample_${ABOVE}_testFixtures.kotlin_module: Kotlin metadata " +
                    "$carried, above 2.4 (and 1 more entry of this jar)",
                "org.jetbrains.kotlin:kotlin-stdlib:$carried, above 2.4: asked for by project ':$NEWER', on the test " +
                    "fixtures' compile classpath",
                "$NEWER.jar!META-INF/sample_$NEWER.kotlin_module: Kotlin metadata $carried, above 2.4 (and 1 more " +
                    "entry of this jar), of project ':$NEWER', on the test fixtures' compile classpath",
            ),
            findings(ABOVE, KOTLIN),
            result.output,
        )
        assertTrue("in the test fixtures with testFixturesImplementation" in result.output, result.output)
    }

    @JUnitTest
    fun `published fixtures that bring a logging backend fail`() {
        assertEquals(listOf(HOLDS_THE_PROVIDER), findings(ABOVE, LOGGING), result.output)
        assertTrue("Published test fixtures ship no logging backend" in result.output, result.output)
    }
    //endregion

    //region the settings of the logging check
    @JUnitTest
    fun `a module the script bars fails in published fixtures too`() {
        assertEquals(
            listOf(
                HOLDS_THE_PROVIDER,
                "backend-1.0.jar (${CheckSamples.BACKEND}): is the barred module com.example:backend, on the test " +
                    "fixtures' runtime classpath",
            ),
            findings(BARRED, LOGGING),
            result.output,
        )
    }

    @JUnitTest
    fun `with the logging check off, published fixtures that bring a backend are not read`() {
        assertEquals(TaskOutcome.SKIPPED, outcome(OFF, LOGGING), result.output)
    }
    //endregion

    //region fixtures that pass
    @JUnitTest
    fun `the same fixtures pass the three checks while the setting is unset`() {
        listOf(JAVA, KOTLIN, LOGGING).forEach {
            assertEquals(TaskOutcome.SUCCESS, outcome(UNSET, it), result.output)
        }
        listOf("java-floor/$JAVA", "kotlin-floor/$KOTLIN", "logging-backend/$LOGGING").forEach {
            assertTrue("test fixtures" !in report(UNSET, it), it)
        }
    }

    @JUnitTest
    fun `published fixtures within the floors pass, read without the module's own jar and the files of no module`() {
        listOf(JAVA, KOTLIN, LOGGING).forEach {
            assertEquals(TaskOutcome.SUCCESS, outcome(WITHIN, it), result.output)
        }
        assertEquals(
            listOf(
                "test fixtures: 1 class in 1 jar, 0 classes more on their runtime classpath",
                "test fixtures: 1 Kotlin class in 1 jar, 0 Kotlin classes in 0 dependency jars more",
                "0 artifacts more on the test fixtures' runtime classpath",
            ),
            listOf("java-floor/$JAVA", "kotlin-floor/$KOTLIN", "logging-backend/$LOGGING")
                .map { report(WITHIN, it).substringAfter("; ") },
        )
    }
    //endregion

    private companion object {
        const val JAVA = "verifyJavaFloor"
        const val KOTLIN = "verifyKotlinFloor"
        const val LOGGING = "verifyNoLoggingBackend"

        const val NEWER = "newer"
        const val ABOVE = "above"
        const val UNSET = "unset"
        const val WITHIN = "within"
        const val BARRED = "barred"
        const val OFF = "off"

        const val HOLDS_THE_PROVIDER = "backend-1.0.jar (${CheckSamples.BACKEND}): holds " +
            "${CheckSamples.PROVIDER_FILE}, on the test fixtures' runtime classpath"

        /**
         * The classes of the test fixtures at Java 21 and Kotlin 2.5, above the floors of the module, while their
         * variants go on declaring its Java 11.
         */
        //language=kotlin
        val ABOVE_THE_FLOORS = """
            |tasks.named<org.jetbrains.kotlin.gradle.tasks.KotlinCompile>("compileTestFixturesKotlin") {
            |    jvmTargetValidationMode = org.jetbrains.kotlin.gradle.dsl.jvm.JvmTargetValidationMode.IGNORE
            |    compilerOptions {
            |        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_21
            |        languageVersion = org.jetbrains.kotlin.gradle.dsl.KotlinVersion.KOTLIN_2_5
            |    }
            |}
            |""".trimMargin()

        /**
         * Two dependencies that no consumer gets, since no published metadata can name them: Gradle's test kit, whose
         * jars hold an slf4j 2 provider file, and a plain jar whose class is above the Java floor.
         */
        val FILES_OF_NO_MODULE = CheckSamples.dependency("testFixturesApi", "gradleTestKit()") +
            CheckSamples.dependency("testFixturesRuntimeOnly", "files(\"${CheckSamples.TOO_NEW_JAR}\")")

        /** [CheckSamples.BACKEND] barred by its coordinates. */
        //language=kotlin
        val BACKEND_BARRED = """
            |spartanBuild { checks { loggingBackend { additionalBarredModules.add("com.example:backend") } } }
            |""".trimMargin()
    }
}
