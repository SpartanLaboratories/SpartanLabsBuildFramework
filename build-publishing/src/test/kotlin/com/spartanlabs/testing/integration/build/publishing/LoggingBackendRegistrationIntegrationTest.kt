package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.CheckSamples
import com.spartanlabs.testing.support.publishing.CheckSamples.withFileRepository
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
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
 * Integration tests - what reaches the logging-backend check of a library whose runtime classpath holds a logging
 * backend three ways: a module of the build, a module resolved from a file repository and a file. Each holds the
 * slf4j 2 provider file. The module of the build and the file have no module coordinates and are found by their
 * content; the resolved module is found by its content too, with its coordinates.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class LoggingBackendRegistrationIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun runTheCheck() {
        //language=kotlin
        val dependencies = """
            |dependencies {
            |    implementation(project(":$BUILT"))
            |    implementation("${CheckSamples.BACKEND}")
            |    implementation(files("${CheckSamples.PROVIDER_JAR}"))
            |}
            |""".trimMargin()
        val modules = mapOf(
            LIBRARY to LibrarySamples.script(LibrarySamples.SETTINGS + dependencies),
            // The JVM library plugin compiles the module of the build to the library's floor, which it resolves at.
            BUILT to LibrarySamples.script("", listOf(PluginIds.JVM_LIBRARY)),
        )
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withFileRepository()
            .withFile("$BUILT/src/main/resources/${CheckSamples.PROVIDER_FILE}", "sample.Provider\n")
        workspace = ProjectWorkspace.create("lr").getOrThrow()
        workspace.write(sample).getOrThrow()
        CheckSamples.writeBackendModule(workspace)
        CheckSamples.writeProviderJar(workspace, "$LIBRARY/${CheckSamples.PROVIDER_JAR}")

        result = NestedBuild(workspace, PluginSource.Injected).buildAndFail(":$LIBRARY:$TASK")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the module of the build reaches the check, and is found by its content`() {
        assertEquals(TaskOutcome.SUCCESS, result.task(":$BUILT:jar")?.outcome, result.output)
        assertTrue("$BUILT.jar (no module coordinates): holds" in result.output, result.output)
    }

    @JUnitTest
    fun `the module of the file repository reaches the check with its coordinates`() {
        assertTrue("backend-1.0.jar (com.example:backend:1.0): holds" in result.output, result.output)
    }

    @JUnitTest
    fun `a file with no module coordinates is checked by its content`() {
        assertEquals(TaskOutcome.FAILED, result.task(":$LIBRARY:$TASK")?.outcome, result.output)
        assertTrue("provider.jar (no module coordinates): holds" in result.output, result.output)
    }

    private companion object {
        const val TASK = "verifyNoLoggingBackend"

        const val LIBRARY = "library"
        const val BUILT = "built"
    }
}
