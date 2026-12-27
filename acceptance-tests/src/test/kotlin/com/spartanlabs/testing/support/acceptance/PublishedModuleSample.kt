package com.spartanlabs.testing.support.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
//endregion

/**
 * What the samples of a Gradle plugin module and of a version catalog share: the part of a build script that gives the
 * publishing plugin its settings and a repository of the build's own, and the key a release is signed with. It also
 * holds the Gradle plugin of the plugin modules' samples. Each sample is one project, in the group of [LibrarySample]
 * and at its snapshot version. Stateless.
 */
internal object PublishedModuleSample {

    /** The id of the sample's Gradle plugin, in the sample's group. It is also the group of the plugin's marker. */
    internal const val PLUGIN_ID: String = "${LibrarySample.GROUP}.greeting"

    /** The name the declaration of the sample's Gradle plugin states. */
    internal const val PLUGIN_NAME: String = "Greeting"

    /** The class of the sample's Gradle plugin, whose source is [PLUGIN_SOURCE]. */
    internal const val PLUGIN_CLASS: String = "sample.greeting.GreetingPlugin"

    /** The path of [PLUGIN_SOURCE] in the sample. */
    internal const val PLUGIN_FILE: String = "src/main/kotlin/sample/greeting/GreetingPlugin.kt"

    /** What the task `greet` of the sample's Gradle plugin logs. */
    internal const val GREETING: String = "Hello from the published plugin"

    // A task type and no action in a lambda: kotlin-dsl gives such a lambda a receiver where the Kotlin plugin alone
    // gives it a parameter, and the source compiles in both.
    /** The sample's Gradle plugin: it adds the task `greet`. */
    //language=kotlin
    internal val PLUGIN_SOURCE: String = """
        |package sample.greeting
        |
        |import org.gradle.api.DefaultTask
        |import org.gradle.api.Plugin
        |import org.gradle.api.Project
        |import org.gradle.api.tasks.TaskAction
        |import org.gradle.work.DisableCachingByDefault
        |
        |/** Adds the task `greet`. */
        |public class GreetingPlugin : Plugin<Project> {
        |    /** Adds the task `greet` to [target]. */
        |    override fun apply(target: Project) {
        |        target.tasks.register("greet", GreetTask::class.java)
        |    }
        |}
        |
        |/** Logs a greeting. */
        |@DisableCachingByDefault(because = "It only logs.")
        |public open class GreetTask : DefaultTask() {
        |    /** Logs the greeting. */
        |    @TaskAction
        |    public fun greet() {
        |        logger.lifecycle("$GREETING")
        |    }
        |}
        |""".trimMargin()

    /**
     * The part of a build script after its `plugins` block that a sample of either kind needs: the group, the settings
     * every kind takes, and the publishing repository `own` at [LibrarySample.OWN_REPOSITORY].
     */
    //language=kotlin
    internal val PUBLISHING: String = """
        |group = "${LibrarySample.GROUP}"
        |
        |spartanBuild {
        |    repository { url = "${LibrarySample.REPOSITORY_URL}" }
        |    pom { description = "${LibrarySample.DESCRIPTION}" }
        |}
        |
        |publishing {
        |    repositories {
        |        maven { name = "own"; url = uri(layout.projectDirectory.dir("${LibrarySample.OWN_REPOSITORY}")) }
        |    }
        |}
        |""".trimMargin()

    /**
     * What a Gradle plugin module's script adds to [PUBLISHING]: the footer of the API reference, and the declaration
     * `greeting` of the sample's Gradle plugin, with a name of its own and no description.
     */
    //language=kotlin
    internal val PLUGIN_MODULE: String = """
        |spartanBuild { apiDocs { footer = "${LibrarySample.FOOTER}" } }
        |
        |gradlePlugin {
        |    plugins {
        |        create("greeting") {
        |            id = "$PLUGIN_ID"
        |            implementationClass = "$PLUGIN_CLASS"
        |            displayName = "$PLUGIN_NAME"
        |        }
        |    }
        |}
        |""".trimMargin()

    /**
     * A sample of one project at [LibrarySample.VERSION], which takes the framework by alias from its test publication,
     * at the build's version.
     *
     * @param name the project's name, which is also its artifact.
     * @param script the build script.
     * @return the sample.
     * @throws IllegalStateException if the build's version or the repository's directory is not set.
     */
    internal fun sample(name: String, script: String): SampleProject =
        SampleProject.singleProject(
            AcceptanceRepositories.source(),
            name,
            script,
            gradleProperties = SampleProject.GRADLE_PROPERTIES + "version=${LibrarySample.VERSION}\n",
            dependencyResolutionStatements = listOf(LibrarySample.catalogStatement()),
        )

    /**
     * Adds a signing key made for this call, which every publication is then signed with.
     *
     * Security-sensitive: the key is a throwaway one, and only the sample's own Gradle properties hold it.
     *
     * @return the sample with the key in its Gradle properties.
     */
    internal fun SampleProject.withSigningKey(): SampleProject {
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        return withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
            .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE)
    }

    private const val PASSPHRASE = "acceptance"
}
