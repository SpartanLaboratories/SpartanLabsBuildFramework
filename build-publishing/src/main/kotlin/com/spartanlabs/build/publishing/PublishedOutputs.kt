package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.NamedDomainObjectCollection
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.artifacts.ArtifactCollection
import org.gradle.api.file.FileCollection
import org.gradle.api.file.RegularFile
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.provider.Provider
import org.gradle.api.provider.ProviderFactory
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.tasks.GenerateModuleMetadata
import org.gradle.api.tasks.TaskContainer
import org.gradle.api.tasks.bundling.AbstractArchiveTask
import org.gradle.jvm.tasks.Jar
//endregion

/**
 * The published outputs of a module that the published-output checks read. Each is lazy: nothing is looked up or read
 * until a task that takes it needs it.
 */
internal interface PublishedOutputs {
    /** The archive of the module's own jar. */
    val jar: Provider<RegularFile>

    /** The incoming artifacts of the module's runtime classpath, which is never the tests' runtime classpath. */
    val runtimeArtifacts: ArtifactCollection

    /** The Kotlin files of the module's main sources. */
    val sources: FileCollection

    /** The module metadata file of the library's publication `maven`. */
    val moduleMetadata: Provider<RegularFile>

    /** The version of the library's publication `maven`, read when it is asked for. */
    val version: Provider<String>

    /** The archive of the module's sources jar; empty when the module has no task `sourcesJar`. */
    val sourcesJar: Provider<RegularFile>

    /** The archive of the module's javadoc jar; empty when the module has no task `dokkaJavadocJar`. */
    val javadocJar: Provider<RegularFile>
}

/**
 * The published outputs of a Kotlin/JVM module. Its providers hold the module's task, configuration and publication
 * containers, and never the project.
 *
 * @param tasks the module's tasks.
 * @param providers the factory of the module's providers.
 * @param publications the module's Maven publications, the ones added later included.
 * @param runtimeArtifacts the incoming artifacts of the module's runtime classpath.
 * @param sources the Kotlin files of the module's main sources.
 */
internal class KotlinJvmOutputs(
    private val tasks: TaskContainer,
    private val providers: ProviderFactory,
    publications: NamedDomainObjectCollection<MavenPublication>,
    override val runtimeArtifacts: ArtifactCollection,
    override val sources: FileCollection,
) : PublishedOutputs {
    override val jar: Provider<RegularFile> = tasks.named(JAR_TASK, Jar::class.java).flatMap { it.archiveFile }

    override val moduleMetadata: Provider<RegularFile> =
        output(MODULE_METADATA_TASK, GenerateModuleMetadata::class.java) { it.outputFile }

    // Read when the task graph is ready: a script may set the version after the plugins, in an `afterEvaluate` or
    // through the Maven publish plugin's `coordinates(…)`.
    override val version: Provider<String> = providers.provider { publications.getByName(PUBLICATION).version }

    override val sourcesJar: Provider<RegularFile> =
        output(SOURCES_JAR_TASK, AbstractArchiveTask::class.java) { it.archiveFile }

    override val javadocJar: Provider<RegularFile> =
        output(JAVADOC_JAR_TASK, AbstractArchiveTask::class.java) { it.archiveFile }

    // The task is looked up by name when the provider is asked, so that a task the script's end creates is found.
    private fun <T : Task> output(
        name: String,
        type: Class<T>,
        file: (T) -> Provider<RegularFile>,
    ): Provider<RegularFile> =
        providers.provider { if (name in tasks.names) tasks.named(name, type) else null }.flatMap { it.flatMap(file) }

    private companion object {
        const val JAR_TASK = "jar"
        const val MODULE_METADATA_TASK = "generateMetadataFileForMavenPublication"
        const val SOURCES_JAR_TASK = "sourcesJar"
        const val JAVADOC_JAR_TASK = "dokkaJavadocJar"
    }
}

/**
 * The published outputs of this module as a Kotlin/JVM library. It is for a module with the Kotlin JVM plugin.
 *
 * @return the outputs.
 */
internal fun Project.kotlinJvmOutputs(): PublishedOutputs {
    val main = extensions.getByType(JavaPluginExtension::class.java).sourceSets.getByName("main")
    return KotlinJvmOutputs(
        tasks = tasks,
        providers = providers,
        publications = mavenPublications,
        runtimeArtifacts = configurations.getByName("runtimeClasspath").incoming.artifacts,
        // The Kotlin plugin adds its source folders to the source set's, so Gradle's own model holds the Kotlin files.
        sources = files(providers.provider { main.allSource.matching { it.include("**/*.kt") } }),
    )
}
