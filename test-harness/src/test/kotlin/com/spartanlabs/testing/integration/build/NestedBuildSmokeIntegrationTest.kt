package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.file.Files
import java.nio.file.Path
import java.security.MessageDigest
import java.util.Base64
import java.util.UUID
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.gradle.testkit.runner.UnexpectedBuildFailure
import org.gradle.testkit.runner.UnexpectedBuildSuccess
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a nested build through the harness, on the Gradle and the JVM of the build that runs the test: a
 * stand-in Gradle plugin is built and published to a file repository by one nested build, and others resolve it by its
 * plugin marker through the published plugin source: applied, over two repositories without being applied, and at the
 * version a `pluginManagement` statement of the settings gives. A consumer over an empty repository and one whose
 * repository does not list the plugin's group both fail to resolve the plugin, and neither searches the Gradle Plugin
 * Portal; the settings that say so hold a directory and a group that need escaping. The resolution report of a consumer
 * holds the stand-in's API variant, and one applied from a module's build script runs after the jar it resolves. The
 * workspace is under the directory the outer build names and the nested build's Gradle user home is its TestKit
 * directory; `run` returns the result of a failing build and of a passing one, and `build` and `buildAndFail` throw
 * TestKit's exceptions, with the output, when a build ends the other way; a multi-line value and a generated key
 * written into `gradle.properties` are the Gradle properties a nested build reads, a later line winning; and a
 * multi-project sample builds with every shape of module name the harness accepts.
 *
 * One workspace holds the eight builds side by side. The producer and the resolving consumer run once, before the
 * methods; the other consumers and the property sample are run by their own methods, and the multi-project sample
 * once, for the two methods that read it.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class NestedBuildSmokeIntegrationTest {

    //region the workspace and its builds
    private lateinit var workspace: ProjectWorkspace
    private lateinit var producer: BuildResult
    private lateinit var consumer: BuildResult
    private lateinit var key: String
    private val sources = mutableMapOf<String, PluginSource>()

    // The multi-project sample runs once, for the two methods that read it.
    private val modulesResult: BuildResult by lazy { nestedBuild("modules").build("describe", ":app:resolutionReport") }

    @BeforeAll
    fun runTheProducerAndTheConsumer() {
        key = ThrowawayPgpKey.generate(KEY_PASSPHRASE).getOrThrow()
        workspace = ProjectWorkspace.create("smoke").getOrThrow()
        Files.createDirectories(workspace.resolve(EMPTY_REPOSITORY_DIRECTORY))
        val standInRepository = FileRepository(REPOSITORY_NAME, workspace.resolve("producer/repo"), setOf(GROUP))
        val emptyRepository =
            FileRepository(REPOSITORY_NAME, workspace.resolve(EMPTY_REPOSITORY_DIRECTORY), setOf(GROUP, ESCAPED_GROUP))
        val unrelatedRepository = FileRepository(REPOSITORY_NAME, workspace.resolve("producer/repo"), setOf(UNRELATED_GROUP))
        listOf(
            producerSample().under("producer"),
            consumerSample("consumer", listOf(standInRepository)).withResolutionReport(listOf("compileClasspath")).under("consumer"),
            consumerSample("consumer-empty", listOf(emptyRepository)).under("consumer-empty"),
            consumerSample("consumer-outside", listOf(unrelatedRepository)).under("consumer-outside"),
            consumerSample(
                "consumer-two",
                listOf(FileRepository("empty-repo", workspace.resolve(EMPTY_REPOSITORY_DIRECTORY), setOf(GROUP)), standInRepository),
                apply = false,
            ).withResolutionReport(listOf("compileClasspath")).under("consumer-two"),
            managedSample("consumer-managed", standInRepository).under("consumer-managed"),
            propertySample().under("property"),
            modulesSample().under("modules"),
        ).forEach { workspace.write(it).getOrThrow() }

        producer = nestedBuild("producer").build("publishAllPublicationsToTestRepository", "printToolchain")
        consumer = consumerBuild("consumer").build("resolutionReport")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }
    //endregion

    //region samples and readers
    // The module under test has no plugin-under-test metadata, and the stand-in needs none.
    private fun nestedBuild(directory: String): NestedBuild =
        NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(directory))

    private fun consumerBuild(directory: String): NestedBuild =
        NestedBuild(workspace, sources.getValue(directory), projectDir = workspace.resolve(directory))

    private fun producerSample(): SampleProject =
        SampleProject.singleProject(PluginSource.Injected, ROOT_NAME, PRODUCER_SCRIPT)
            .withFile("src/main/java/invalid/harness/standin/StandInPlugin.java", standInPluginSource(nonce))

    private fun consumerSample(directory: String, repositories: List<FileRepository>, apply: Boolean = true): SampleProject {
        val source = PluginSource.Published(repositories, VERSION)
        sources[directory] = source
        return SampleProject.singleProject(
            source,
            CONSUMER_ROOT_NAME,
            //language=kotlin
            """
            plugins {
                java
                ${source.pluginRequest(PLUGIN_ID, apply)}
            }

            dependencies {
                implementation("$GROUP:$ROOT_NAME:$VERSION")
            }
            """.trimIndent() + "\n",
        )
    }

    // A consumer whose plugin request names no version: a pluginManagement statement of the settings gives it.
    private fun managedSample(directory: String, repository: FileRepository): SampleProject {
        val source = PluginSource.Published(listOf(repository), VERSION)
        sources[directory] = source
        return SampleProject.EMPTY
            .withFile(
                SampleProject.SETTINGS_FILE,
                SampleProject.settings(source, CONSUMER_ROOT_NAME, pluginManagementStatements = listOf(MANAGED_PLUGINS)),
            )
            .withFile(
                SampleProject.BUILD_SCRIPT_FILE,
                //language=kotlin
                "plugins {\n    ${PluginSource.Injected.pluginRequest(PLUGIN_ID)}\n}\n",
            )
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, SampleProject.GRADLE_PROPERTIES)
    }

    private fun propertySample(): SampleProject =
        SampleProject.singleProject(
            PluginSource.Injected,
            PROPERTY_ROOT_NAME,
            PROPERTY_SCRIPT,
            gradleProperties = SampleProject.GRADLE_PROPERTIES + "$PROPERTY_KEY=overridden\n",
        )
            .withGradleProperty(PROPERTY_KEY, ThrowawayPgpKey.asPropertyValue(MULTI_LINE_VALUE))
            .withGradleProperty(KEY_PROPERTY, ThrowawayPgpKey.asPropertyValue(key))

    private fun modulesSample(): SampleProject =
        SampleProject.multiProject(
            PluginSource.Injected,
            MODULES_ROOT_NAME,
            "// The root project holds no task of its own.\n",
            MODULE_NAMES.associateWith { MODULE_SCRIPT } + mapOf("api" to API_SCRIPT, "app" to APP_SCRIPT),
        ).withResolutionReport(listOf("runtimeClasspath"), buildScript = "app/build.gradle.kts")

    // The value of the one line of the output that starts with the key and an equals sign.
    private fun BuildResult.printed(key: String): String = output.lines().single { it.startsWith("$key=") }.substringAfter('=')

    private fun sha256(text: String): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(text.toByteArray())
        return digest.joinToString("") { "%02x".format(it) }
    }

    private fun markerDirectory(): Path =
        workspace.resolve("producer/repo").moduleDirectory(PLUGIN_ID, "$PLUGIN_ID.gradle.plugin", VERSION)

    private fun markerPom(): Path =
        markerDirectory().let { directory -> directory.resolve(directory.fileNames().withoutChecksums().single { it.endsWith(".pom") }) }
    //endregion

    //region tests
    @JUnitTest
    fun `the nested build runs on Gradle 9_7_1`() {
        assertEquals("9.7.1", producer.printed("gradle.version"))
    }

    @JUnitTest
    fun `the JDK 21 toolchain is the JVM the nested build runs on`() {
        assertEquals(TaskOutcome.SUCCESS, producer.task(":printToolchain")?.outcome)
        assertEquals("21", producer.printed("toolchain.language"))
        assertEquals("true", producer.printed("toolchain.current"))
        assertEquals(
            File(System.getProperty("java.home")).canonicalFile,
            File(producer.printed("toolchain.path")).canonicalFile,
        )
    }

    @JUnitTest
    fun `the producer publishes the implementation and a marker`() {
        assertEquals(TaskOutcome.SUCCESS, producer.task(":publishAllPublicationsToTestRepository")?.outcome)
        assertTrue(Files.isRegularFile(markerPom()), markerDirectory().fileNames().toString())
        assertTrue("<snapshotVersions>" in Files.readString(markerDirectory().resolve("maven-metadata.xml")))
    }

    @JUnitTest
    fun `the marker's POM depends on the implementation at the snapshot version`() {
        val dependencies = PomFile.parse(markerPom()).getOrThrow().dependencies()

        assertEquals(
            listOf(listOf(GROUP, ROOT_NAME, VERSION)),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version) },
        )
    }

    @JUnitTest
    fun `the plugin resolves by its marker from the file repository and runs`() {
        assertEquals(TaskOutcome.SUCCESS, consumer.task(":resolutionReport")?.outcome)
        assertTrue("standin-nonce=$nonce" in consumer.output, consumer.output)
    }

    @JUnitTest
    fun `a library dependency resolves from the file repository through dependencyResolutionManagement`() {
        val report = ResolutionReport.read(workspace, "consumer", "compileClasspath").getOrThrow()

        assertTrue(report.variants.any { it.module == "$GROUP:$ROOT_NAME:$VERSION" }, report.variants.toString())
        assertTrue(report.files.any { it.startsWith("$ROOT_NAME-1.0.0-") && it.endsWith(".jar") }, report.files.toString())
    }

    @JUnitTest
    fun `an empty repository resolves nothing, and the Plugin Portal is not searched`() {
        val output = consumerBuild("consumer-empty").buildAndFail("help").output

        assertTrue(UNRESOLVED_MARKER in output, output)
        assertTrue(REPOSITORY_NAME in output, output)
        assertFalse(PLUGIN_PORTAL_NAME in output, output)
        assertTrue("repo\$x" in output, output)
    }

    @JUnitTest
    fun `a plugin id outside the listed groups is not served by the file repository`() {
        val output = consumerBuild("consumer-outside").buildAndFail("help").output

        assertTrue(UNRESOLVED_MARKER in output, output)
        assertFalse(PLUGIN_PORTAL_NAME in output, output)
    }

    @JUnitTest
    fun `the nested build's Gradle user home is the TestKit directory the system property names`() {
        assertEquals(
            File(System.getProperty(TESTKIT_HOME_PROPERTY)).canonicalFile,
            File(producer.printed("gradle.user.home")).canonicalFile,
        )
    }

    @JUnitTest
    fun `run returns the result of a failing build and of a passing build`() {
        val failing = consumerBuild("consumer-empty").run("help")
        val passing = consumerBuild("consumer").run("help")

        assertTrue(UNRESOLVED_MARKER in failing.output, failing.output)
        assertEquals(TaskOutcome.SUCCESS, passing.task(":help")?.outcome)
    }

    @JUnitTest
    fun `build on a failing build throws TestKit's UnexpectedBuildFailure`() {
        val directory = workspace.resolve("consumer-empty")

        val (failure, events) = recordingHarnessLogs {
            assertFailsWith<UnexpectedBuildFailure> { consumerBuild("consumer-empty").build("help") }
        }

        assertTrue(UNRESOLVED_MARKER in failure.message.orEmpty(), failure.message)
        assertEquals(
            listOf(Level.WARN to "nested build in $directory threw: help"),
            events.levelsAndMessages().filter { (level, _) -> level == Level.WARN },
        )
        assertNotNull(events.single { it.level == Level.WARN }.throwableProxy)
    }

    @JUnitTest
    fun `buildAndFail on a passing build throws TestKit's UnexpectedBuildSuccess`() {
        val failure = assertFailsWith<UnexpectedBuildSuccess> { consumerBuild("consumer").buildAndFail("help") }

        assertTrue("BUILD SUCCESSFUL" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `a multi-line value and a generated key written with withGradleProperty and asPropertyValue are the properties the build reads`() {
        val result = nestedBuild("property").build("printProperty")

        assertEquals(MULTI_LINE_VALUE, String(Base64.getDecoder().decode(result.printed("property.base64")), Charsets.UTF_8))
        // asPropertyValue drops each carriage return, so the build reads the key with LF line breaks.
        assertEquals(sha256(key.replace("\r", "")), result.printed("key.sha256"))
    }

    @JUnitTest
    fun `a multi-project sample builds with every shape of module name it accepts`() {
        MODULE_NAMES.forEach { name -> assertEquals(TaskOutcome.SUCCESS, modulesResult.task(":$name:describe")?.outcome, name) }
    }

    @JUnitTest
    fun `the report holds the stand-in's API variant once, with its capability and sorted attributes, and its files sorted`() {
        val report = ResolutionReport.read(workspace, "consumer", "compileClasspath").getOrThrow()
        val standIn = report.variants.single { it.module == "$GROUP:$ROOT_NAME:$VERSION" }

        assertEquals("module", standIn.source)
        assertEquals("apiElements", standIn.name)
        assertEquals(listOf("$GROUP:$ROOT_NAME:$VERSION"), standIn.capabilities)
        assertEquals("java-api", standIn.attributes["org.gradle.usage"])
        report.variants.forEach { variant -> assertEquals(variant.attributes.keys.sorted(), variant.attributes.keys.toList()) }
        assertEquals(report.variants.size, report.variants.map { it.toString() }.distinct().size, report.variants.toString())
        assertEquals(report.files.sorted(), report.files)
    }

    @JUnitTest
    fun `a published source over two file repositories resolves a plugin it requests without applying it`() {
        val result = consumerBuild("consumer-two").build("resolutionReport")
        val report = ResolutionReport.read(workspace, "consumer-two", "compileClasspath").getOrThrow()

        assertEquals(TaskOutcome.SUCCESS, result.task(":resolutionReport")?.outcome)
        assertFalse("standin-nonce=$nonce" in result.output, result.output)
        assertTrue(report.variants.any { it.module == "$GROUP:$ROOT_NAME:$VERSION" }, report.variants.toString())
    }

    @JUnitTest
    fun `a plugin request takes its version from a pluginManagement statement of the settings`() {
        val output = consumerBuild("consumer-managed").build("help").output

        assertTrue("standin-nonce=$nonce" in output, output)
    }

    @JUnitTest
    fun `the workspace is created under the directory the projects property names`() {
        assertEquals(Path.of(System.getProperty(ProjectWorkspace.PROJECTS_PROPERTY)), workspace.dir.parent)
    }

    @JUnitTest
    fun `a report applied from a module's build script runs after the jar it resolves`() {
        val paths = modulesResult.tasks.map { it.path }
        val report = ResolutionReport.read(workspace, "modules/app", "runtimeClasspath").getOrThrow()

        assertEquals(TaskOutcome.SUCCESS, modulesResult.task(":api:jar")?.outcome)
        assertTrue(paths.indexOf(":api:jar") < paths.indexOf(":app:resolutionReport"), paths.toString())
        assertTrue(
            report.variants.any { it.source == "project" && it.module.split(':').getOrNull(1) == "api" },
            report.variants.toString(),
        )
        assertTrue("api.jar" in report.files, report.files.toString())
    }
    //endregion

    private companion object {
        //region names and values
        // A reserved top-level domain, reversed: the group can never exist on Maven Central.
        const val GROUP = "invalid.harness.standin"
        const val UNRELATED_GROUP = "invalid.harness.unrelated"
        const val ESCAPED_GROUP = "a\$b\"c\\d"
        const val PLUGIN_ID = "invalid.harness.standin.greeter"
        const val VERSION = "1.0.0-SNAPSHOT"
        const val ROOT_NAME = "standin"
        const val CONSUMER_ROOT_NAME = "consumer"
        const val REPOSITORY_NAME = "standin-repo"
        const val EMPTY_REPOSITORY_DIRECTORY = "empty repo\$x"
        //language=kotlin
        const val MANAGED_PLUGINS = "plugins {\n    id(\"$PLUGIN_ID\") version \"$VERSION\"\n}"
        const val PROPERTY_ROOT_NAME = "property"
        const val MODULES_ROOT_NAME = "modules"

        // The multi-project sample's modules that run describe. Their names start with a lowercase letter, an uppercase
        // one and a digit, hold a dot, an underscore and a hyphen, end with a digit, a hyphen and an underscore, and
        // one is a single letter.
        val MODULE_NAMES: List<String> = listOf("first", "second", "m.1", "x_y", "y-z", "2nd", "Upper", "a", "z-", "q_")

        // The system property that names the TestKit directory, which is the nested builds' Gradle user home.
        const val TESTKIT_HOME_PROPERTY = "buildframework.testkit.home"

        // A Gradle property and a value with LF line breaks, an empty line and a closing line break, as an armoured
        // key has.
        const val PROPERTY_KEY = "harness.multiline"
        const val MULTI_LINE_VALUE = "-----BEGIN SAMPLE-----\n\nfirst+line/of=text\n=last\n-----END SAMPLE-----\n"
        const val KEY_PROPERTY = "harness.key"
        const val KEY_PASSPHRASE = "smoke-passphrase"

        // Gradle's message for a plugin whose marker no repository serves, and its name for the Plugin Portal.
        const val UNRESOLVED_MARKER =
            "could not resolve plugin artifact " +
                "'invalid.harness.standin.greeter:invalid.harness.standin.greeter.gradle.plugin:1.0.0-SNAPSHOT'"
        const val PLUGIN_PORTAL_NAME = "Gradle Central Plugin Repository"

        // Only the jar this run published holds this value, so the applied plugin can only have come from the file
        // repository, and not from a copy an earlier run left in the shared TestKit home.
        val nonce: String = UUID.randomUUID().toString()
        //endregion

        //region scripts and sources
        // In the task's printed lines, ${'$'} writes a literal dollar sign, so the script keeps its own string templates.
        //language=kotlin
        val PRODUCER_SCRIPT: String = """
            import org.gradle.jvm.toolchain.JavaLauncher

            plugins {
                `java-gradle-plugin`
                `maven-publish`
            }

            group = "invalid.harness.standin"
            version = "1.0.0-SNAPSHOT"

            // Loadable on any JVM that can run Gradle 9.
            tasks.withType<JavaCompile>().configureEach { options.release = 17 }

            gradlePlugin {
                plugins {
                    register("greeter") {
                        id = "invalid.harness.standin.greeter"
                        implementationClass = "invalid.harness.standin.StandInPlugin"
                    }
                }
            }

            publishing {
                repositories {
                    maven {
                        name = "test"
                        url = uri("repo")
                    }
                }
            }

            // Prints the Gradle version, the Gradle user home and three facts of the JDK 21 launcher, from the build's own
            // task: independent of Gradle's toolchain report layout.
            abstract class PrintToolchain : DefaultTask() {
                @get:Input
                abstract val gradleVersion: Property<String>

                @get:Input
                abstract val gradleUserHome: Property<String>

                @get:Nested
                abstract val launcher: Property<JavaLauncher>

                @TaskAction
                fun print() {
                    val metadata = launcher.get().metadata
                    println("gradle.version=${'$'}{gradleVersion.get()}")
                    println("gradle.user.home=${'$'}{gradleUserHome.get()}")
                    println("toolchain.language=${'$'}{metadata.languageVersion.asInt()}")
                    println("toolchain.current=${'$'}{metadata.isCurrentJvm}")
                    println("toolchain.path=${'$'}{metadata.installationPath.asFile.canonicalPath}")
                }
            }

            tasks.register<PrintToolchain>("printToolchain") {
                gradleVersion = gradle.gradleVersion
                gradleUserHome = gradle.gradleUserHomeDir.canonicalPath
                launcher = javaToolchains.launcherFor { languageVersion = JavaLanguageVersion.of(21) }
            }
            """.trimIndent() + "\n"

        // Prints the multi-line property in Base64 on one line, so its line breaks reach the test as the build read
        // them, and the key's SHA-256 digest, never the key: no build output and no failure message holds the key.
        //language=kotlin
        val PROPERTY_SCRIPT: String = """
            import java.security.MessageDigest
            import java.util.Base64

            val multiline = providers.gradleProperty("harness.multiline")
            val key = providers.gradleProperty("harness.key")

            tasks.register("printProperty") {
                val value = multiline
                val keyValue = key
                doLast {
                    println("property.base64=" + Base64.getEncoder().encodeToString(value.get().toByteArray()))
                    val digest = MessageDigest.getInstance("SHA-256").digest(keyValue.get().toByteArray())
                    println("key.sha256=" + digest.joinToString("") { "%02x".format(it) })
                }
            }
            """.trimIndent() + "\n"

        // The script of each module of MODULE_NAMES: one task with an action, whose outcome is then SUCCESS.
        //language=kotlin
        val MODULE_SCRIPT: String = """
            tasks.register("describe") {
                val path = project.path
                doLast { println("described " + path) }
            }
            """.trimIndent() + "\n"

        // The multi-project sample's module api: a Java library with no source, whose jar app resolves.
        //language=kotlin
        val API_SCRIPT: String = """
            plugins {
                `java-library`
            }
            """.trimIndent() + "\n"

        // The multi-project sample's module app, which depends on api.
        //language=kotlin
        val APP_SCRIPT: String = """
            plugins {
                java
            }

            dependencies {
                implementation(project(":api"))
            }
            """.trimIndent() + "\n"

        // The stand-in plugin: applying it logs the run's nonce.
        fun standInPluginSource(nonce: String): String =
            //language=java
            """
            package invalid.harness.standin;

            import org.gradle.api.Plugin;
            import org.gradle.api.Project;

            public class StandInPlugin implements Plugin<Project> {
                @Override
                public void apply(Project project) {
                    project.getLogger().lifecycle("standin-nonce=$nonce");
                }
            }
            """.trimIndent() + "\n"
        //endregion
    }
}
