package com.spartanlabs.testing.support.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
import com.spartanlabs.build.publishing.ApiDocsSettings
import com.spartanlabs.build.publishing.ChecksSettings
import com.spartanlabs.build.publishing.JAVA_GRADLE_PLUGIN
import com.spartanlabs.build.publishing.PomSettings
import com.spartanlabs.build.publishing.RepositorySettings
import com.spartanlabs.build.publishing.TestFixturesSettings
import com.spartanlabs.build.publishing.VERSION_CATALOG_PLUGIN
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.internal.TaskInternal
import org.gradle.api.internal.component.SoftwareComponentInternal
import org.gradle.api.internal.project.ProjectInternal
import org.gradle.api.internal.tasks.execution.DescribingAndSpec
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.provider.Provider
import org.gradle.api.provider.ValueSource
import org.gradle.api.provider.ValueSourceParameters
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.tasks.GenerateMavenPom
import org.gradle.plugin.devel.GradlePluginDevelopmentExtension
import org.gradle.plugin.devel.PluginDeclaration
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * A Kotlin/JVM library in memory, with the publishing plugin applied after the Kotlin plugin and a value for each
 * required setting.
 *
 * @param directory a directory of the test's own, as [inMemoryProject] takes it.
 * @return the library, not evaluated.
 */
internal fun inMemoryLibrary(directory: File): Project =
    inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING).also { project ->
        project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
        project.pomSettings.description.set("A sample.")
        project.apiDocsSettings.footer.set("&copy; 2026 Sample")
    }

/**
 * A Gradle plugin module written in Kotlin in memory, with a value for each required setting and one declared plugin,
 * `greeting`, which has neither a display name nor a description.
 *
 * @param directory a directory of the test's own, as [inMemoryProject] takes it.
 * @param plugins the plugins' ids, in the order they are applied; Kotlin's, Gradle's own for plugin development and the
 *   publishing plugin by default.
 * @return the module, not evaluated.
 */
internal fun inMemoryPluginModule(
    directory: File,
    vararg plugins: String = arrayOf(PluginIds.KOTLIN_JVM, JAVA_GRADLE_PLUGIN, PluginIds.PUBLISHING),
): Project =
    inMemoryProject(directory, *plugins).also { project ->
        project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
        project.pomSettings.description.set("A sample.")
        project.apiDocsSettings.footer.set("&copy; 2026 Sample")
        project.declarePlugin("greeting")
    }

/**
 * Declares a Gradle plugin, as `gradlePlugin { plugins { create(name) { … } } }` does. Its id is the name under
 * `com.example`.
 *
 * @param name the declaration's name.
 * @param configure what else the declaration states; nothing by default.
 */
internal fun Project.declarePlugin(name: String, configure: PluginDeclaration.() -> Unit = {}) {
    extensions.getByType(GradlePluginDevelopmentExtension::class.java).plugins.create(name) {
        it.id = "com.example.$name"
        it.implementationClass = "com.example.SamplePlugin"
        it.configure()
    }
}

/**
 * A version catalog in memory, with a value for each setting a catalog requires, which leaves out the footer of the
 * API reference. It has no entry.
 *
 * @param directory a directory of the test's own, as [inMemoryProject] takes it.
 * @param plugins the plugins' ids, in the order they are applied; Gradle's own for a catalog and the publishing plugin
 *   by default.
 * @return the catalog, not evaluated.
 */
internal fun inMemoryCatalog(
    directory: File,
    vararg plugins: String = arrayOf(VERSION_CATALOG_PLUGIN, PluginIds.PUBLISHING),
): Project =
    inMemoryProject(directory, *plugins).also { project ->
        project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
        project.pomSettings.description.set("A sample.")
    }

/** The settings the base plugin registered. */
internal val Project.spartanBuild: SpartanBuildExtension
    get() = extensions.getByType(SpartanBuildExtension::class.java)

/** The block `repository`. */
internal val Project.repositorySettings: RepositorySettings
    get() = (spartanBuild as ExtensionAware).extensions.getByType(RepositorySettings::class.java)

/** The block `pom`. */
internal val Project.pomSettings: PomSettings
    get() = (spartanBuild as ExtensionAware).extensions.getByType(PomSettings::class.java)

/** The block `apiDocs`. */
internal val Project.apiDocsSettings: ApiDocsSettings
    get() = (spartanBuild as ExtensionAware).extensions.getByType(ApiDocsSettings::class.java)

/**
 * The block `checks`.
 *
 * @return the block.
 */
internal fun Project.checksSettings(): ChecksSettings =
    (spartanBuild as ExtensionAware).extensions.getByType(ChecksSettings::class.java)

/** The block `testFixtures`. */
internal val Project.testFixturesSettings: TestFixturesSettings
    get() = (spartanBuild as ExtensionAware).extensions.getByType(TestFixturesSettings::class.java)

/**
 * The variants the module publishes, by the names its module metadata gives them.
 *
 * @return the variants' names.
 */
// Read through Gradle's internal model of a publication: its public one does not list the variants.
internal fun Project.publishedVariants(): Set<String> =
    (components.getByName("java") as SoftwareComponentInternal).usages.map { it.name }.toSet()

/** A value source whose value is `true`, as a script may take a setting from outside the build. */
internal abstract class TrueSource : ValueSource<Boolean, ValueSourceParameters.None> {
    override fun obtain(): Boolean = true
}

/**
 * `true`, given by a value source. Gradle treats such a value apart from one that a script sets.
 *
 * @return the provider of the value.
 */
internal fun Project.trueFromValueSource(): Provider<Boolean> = providers.of(TrueSource::class.java) {}

/**
 * Evaluates the project, as Gradle does once the script has run.
 *
 * @return this project.
 */
// The one place that reaches Gradle's evaluation, an internal API.
internal fun Project.evaluated(): Project = also { (it as ProjectInternal).evaluate() }

/**
 * Generates the POM of a Maven publication without dependencies, as the task that publishes it would. The plugin fills
 * it as it fills the POM of the module's own publication, which this function does not generate.
 *
 * @param publication the publication's name. The default, `sample`, is added unless the test has added it; one of
 *   another name, such as the marker of a Gradle plugin, has to be there.
 * @return the generated POM.
 */
internal fun Project.generatedPom(publication: String = SAMPLE_PUBLICATION): PomFile {
    if (publication == SAMPLE_PUBLICATION) {
        extensions.getByType(PublishingExtension::class.java).publications
            .maybeCreate(publication, MavenPublication::class.java)
    }
    // Not the task of the module's own publication: Gradle would resolve the module's dependencies and keep a file of
    // the test's Gradle user home open, and Windows does not delete an open file.
    val name = "generatePomFileFor${publication.replaceFirstChar(Char::uppercaseChar)}Publication"
    val task = tasks.named(name, GenerateMavenPom::class.java).get()
    task.destination.parentFile.mkdirs()
    task.doGenerate()
    return PomFile.parse(task.destination.toPath()).getOrThrow()
}

/** The publication that [generatedPom] adds to a library. */
private const val SAMPLE_PUBLICATION = "sample"

/**
 * What a task depends on directly.
 *
 * @param task the task's name.
 * @return the tasks' names.
 */
internal fun Project.dependenciesOf(task: String): Set<String> {
    val dependent = tasks.getByName(task)
    return dependent.taskDependencies.getDependencies(dependent).map { it.name }.toSet()
}

/**
 * Why Gradle would skip the task: the reason of its first `onlyIf` that is not met.
 *
 * @return the reason, or null when the task runs.
 */
internal fun Task.skipReason(): String? {
    // Read through Gradle's internal model of a task.
    @Suppress("UNCHECKED_CAST")
    val onlyIf = (this as TaskInternal).onlyIf as DescribingAndSpec<TaskInternal>
    return onlyIf.findUnsatisfiedSpec(this)?.displayName
}
