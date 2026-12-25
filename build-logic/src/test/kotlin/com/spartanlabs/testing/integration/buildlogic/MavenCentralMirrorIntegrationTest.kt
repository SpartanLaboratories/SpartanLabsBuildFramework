package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.gradle.testkit.runner.GradleRunner
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the init script that CI installs in the Gradle homes of its builds, applied by a nested build to
 * a sample that prints the repositories Gradle ends up with, in their order. Google's mirror of Maven Central comes
 * before every repository of settings that name Maven Central or the Plugin Portal, or that name no plugin repository.
 * Settings that name neither for dependencies get no mirror there. A build script's own repositories stay as written,
 * and one that reads the mirror's address from the system property `buildframework.central.mirror` can put it first
 * itself.
 *
 * The nested build is offline and resolves nothing, so the tests need no network and run on every system.
 * `WorkflowsGatingTest` holds the step that installs the script.
 */
class MavenCentralMirrorIntegrationTest {

    @TempDir lateinit var sample: File

    // The TestKit directory of these tests alone, kept between runs. It is not under the @TempDir, which JUnit deletes
    // after each test: the nested build's daemon is still alive then, and Windows deletes no file a process holds open.
    private val testKitDirectory: File = repositoryRoot.resolve("build-logic/build/testkit/maven-central-mirror")

    // Runs a build of the given scripts with the init script. Each value is the names of the repositories of one
    // container, in Gradle's order.
    private fun repositoriesOf(settings: String, buildScript: String): Map<String, List<String>> {
        // The settings' containers are read once the init script has changed them, and all are printed by a task: a
        // line printed while Gradle compiles a script can be lost.
        //language=kotlin
        val reader = """
            |gradle.projectsLoaded {
            |    rootProject.extra["plugins"] = pluginManagement.repositories.joinToString { it.name }
            |    rootProject.extra["dependencies"] = dependencyResolutionManagement.repositories.joinToString { it.name }
            |}
            |""".trimMargin()
        // `${'$'}` is a `$` of the script, which keeps its own string templates.
        //language=kotlin
        val printer = """
            |tasks.register("printRepositories") {
            |    val lines = listOf("plugins", "dependencies").map { "${'$'}it=${'$'}{project.extra[it]}" } +
            |        "project=${'$'}{project.repositories.joinToString { it.name }}"
            |    doLast { lines.forEach { println("repositories of ${'$'}it") } }
            |}
            |""".trimMargin()
        sample.resolve("settings.gradle.kts").writeText("$settings\n$reader")
        sample.resolve("build.gradle.kts").writeText("$buildScript\n$printer")
        val script = repositoryRoot.resolve(".github/gradle/maven-central-mirror.init.gradle.kts")

        val output = GradleRunner.create().withProjectDir(sample).withTestKitDir(testKitDirectory)
            .withArguments("printRepositories", "--offline", "--init-script", script.absolutePath)
            .build().output

        return output.lines().filter { it.startsWith("repositories of ") }.associate { line ->
            val (container, names) = line.removePrefix("repositories of ").split("=")
            // split gives one empty name for a container with no repositories.
            container to names.split(", ").filter(String::isNotEmpty)
        }
    }

    @JUnitTest
    fun `the mirror comes first where the settings name Central or the Plugin Portal, and never in a build script`() {
        val repositories = repositoriesOf(
            //language=kotlin
            settings = """
                |pluginManagement { repositories { gradlePluginPortal() } }
                |dependencyResolutionManagement {
                |    repositories {
                |        maven { name = "Files"; url = uri("files") }
                |        mavenCentral()
                |    }
                |}
                |""".trimMargin(),
            //language=kotlin
            buildScript = "repositories { mavenCentral() }",
        )

        assertEquals(
            mapOf(
                "plugins" to listOf("GoogleCentralMirror", "Gradle Central Plugin Repository"),
                "dependencies" to listOf("GoogleCentralMirror", "Files", "MavenRepo"),
                "project" to listOf("MavenRepo"),
            ),
            repositories,
        )
    }

    @JUnitTest
    fun `settings with no plugin repository get the mirror and the Plugin Portal, and a file repository no mirror`() {
        val repositories = repositoriesOf(
            //language=kotlin
            settings = """
                |dependencyResolutionManagement {
                |    repositories { maven { name = "Files"; url = uri("files") } }
                |}
                |""".trimMargin(),
            buildScript = "",
        )

        assertEquals(
            mapOf(
                "plugins" to listOf("GoogleCentralMirror", "Gradle Central Plugin Repository"),
                "dependencies" to listOf("Files"),
                "project" to emptyList(),
            ),
            repositories,
        )
    }

    @JUnitTest
    fun `a build script that takes the mirror's address from the system property has it ahead of Central`() {
        val repositories = repositoriesOf(
            settings = "",
            //language=kotlin
            buildScript = """
                |repositories {
                |    providers.systemProperty("buildframework.central.mirror").orNull?.let { mirror ->
                |        maven { name = "Offered"; url = uri(mirror) }
                |    }
                |    mavenCentral()
                |}
                |""".trimMargin(),
        )

        assertEquals(listOf("Offered", "MavenRepo"), repositories["project"])
    }
}
