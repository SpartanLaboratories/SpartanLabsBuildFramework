package com.spartanlabs.testing.support.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
import com.spartanlabs.build.publishing.ApiDocsSettings
import com.spartanlabs.build.publishing.ChecksSettings
import com.spartanlabs.build.publishing.PomSettings
import com.spartanlabs.build.publishing.RepositorySettings
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.internal.project.ProjectInternal
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.tasks.GenerateMavenPom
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

/**
 * Evaluates the project, as Gradle does once the script has run. The one place that reaches Gradle's evaluation, an
 * internal API.
 *
 * @return this project.
 */
internal fun Project.evaluated(): Project = also { (it as ProjectInternal).evaluate() }

/**
 * Generates the POM of a Maven publication without dependencies, `sample`, as the task that publishes it would. The
 * publication is added unless the test has added it. The plugin fills it as it fills the library's own, which is not
 * generated.
 *
 * @return the generated POM.
 */
internal fun Project.generatedPom(): PomFile {
    extensions.getByType(PublishingExtension::class.java).publications
        .maybeCreate("sample", MavenPublication::class.java)
    // The task of `sample` and not of the library's own: Gradle would resolve the library's dependencies and keep a
    // file of the test's Gradle user home open, and Windows does not delete an open file.
    val task = tasks.named("generatePomFileForSamplePublication", GenerateMavenPom::class.java).get()
    task.destination.parentFile.mkdirs()
    task.doGenerate()
    return PomFile.parse(task.destination.toPath()).getOrThrow()
}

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
