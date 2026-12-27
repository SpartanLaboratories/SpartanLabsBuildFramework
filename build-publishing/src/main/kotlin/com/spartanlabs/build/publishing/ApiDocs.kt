package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.file.Directory
import org.gradle.api.file.FileSystemLocation
import org.gradle.api.provider.Provider
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.jetbrains.dokka.gradle.tasks.DokkaGenerateTask
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/** The task that generates the API reference, which is also the content of the javadoc jar. */
internal const val API_REFERENCE_TASK = "dokkaGeneratePublicationHtml"

/**
 * Hands the look of the API reference to Dokka, makes Dokka fail on a warning and report undocumented declarations, has
 * it read the sources at the Kotlin versions the module compiles at, and makes `check` generate the reference. What a
 * script sets on Dokka itself wins, and what it adds there, a style sheet, an asset or a source link, stands beside the
 * plugin's.
 *
 * In a module of a kind that publishes no jar, which has no javadoc jar either, Dokka's publications are off by default
 * and `check` does not generate the reference. A script's own `enabled` on a publication wins.
 *
 * Where a script gives no value of its own, the style sheets are the `.css` files directly in `docs/dokka/styles` and
 * the assets the files directly in `docs/brand`, both folders of the settings directory, each in name order.
 *
 * A task that generates pages fails with an `InvalidUserDataException` that names `apiDocs.footer` when neither that
 * setting nor Dokka's own footer has a value.
 *
 * @param settings the block `apiDocs`; it gets its defaults here.
 */
internal fun Project.configureApiDocs(settings: ApiDocsSettings) {
    val root = layout.settingsDirectory
    settings.styleSheets.convention(filesIn(root.dir("docs/dokka/styles"), "*.css"))
    settings.assets.convention(filesIn(root.dir("docs/brand"), "*"))

    val dokka = extensions.getByType(DokkaExtension::class.java)
    val publishesJar = moduleKind().map { it.publishesJar }
    dokka.dokkaPublications.configureEach {
        it.failOnWarning.convention(true)
        // A kind without a jar has no javadoc jar, so its reference is off unless the script turns it on.
        it.enabled.convention(publishesJar)
    }
    // Dokka's tasks keep this container in the configuration cache together with this action, so the action may hold
    // the settings but not the project.
    dokka.pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).configureEach {
        it.customStyleSheets.from(settings.styleSheets)
        it.customAssets.from(settings.assets)
        it.footerMessage.convention(settings.footer)
    }
    // Checked when the pages are generated, so a build that generates none does not need a footer.
    tasks.withType(DokkaGenerateTask::class.java).configureEach { task ->
        task.doFirst { requireFooter(it as DokkaGenerateTask) }
    }
    dokka.dokkaSourceSets.configureEach { it.reportUndocumented.convention(true) }
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        val versions = KotlinVersions(this)
        dokka.dokkaSourceSets.configureEach { set ->
            set.languageVersion.convention(versions.language)
            set.apiVersion.convention(versions.api)
        }
        tasks.named("check") { check ->
            check.dependsOn(publishesJar.map { if (it) listOf(API_REFERENCE_TASK) else emptyList() })
        }
    }
}

private fun Project.filesIn(folder: Directory, pattern: String): Provider<List<FileSystemLocation>> =
    // Sorted by name, so that the theme's files come in one order on every system.
    fileTree(folder) { it.include(pattern) }.elements.map { files -> files.sortedBy { it.asFile.name } }

private fun requireFooter(task: DokkaGenerateTask) {
    val pages = task.generator.pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java)
    if (pages.any { !it.footerMessage.isPresent }) {
        throw missingSetting("apiDocs.footer", "the text at the foot of every page")
    }
}

/**
 * Links every declaration of the API reference to its source on GitHub. It is for a module whose script has run: it
 * reads the repository's address.
 *
 * Without a valid address there are no links; generating the POM reports what is wrong with the address. A module whose
 * sources are not in the settings directory, which is taken for the root of the repository, has no links either: their
 * place in the repository is not known.
 *
 * @param repository the block `repository`.
 */
internal fun Project.linkSources(repository: RepositorySettings) {
    val github = repository.url.orNull?.let { GitHubRepository.of(it).getOrNull() } ?: return
    val sources = layout.projectDirectory.dir("src")
    val path = sources.asFile.pathIn(layout.settingsDirectory.asFile) ?: return
    extensions.getByType(DokkaExtension::class.java).dokkaSourceSets.configureEach { set ->
        set.sourceLink { link ->
            link.localDirectory.set(sources)
            link.remoteUrl.set(repository.sourceRef.map { github.source(it, path) })
        }
    }
}

/**
 * The path of this file from a directory that holds it, with `/` between its names.
 *
 * @param directory the directory the path starts from.
 * @return the path, or null when the directory does not hold the file: the file is beside it, above it, or on another
 *   root, such as another drive.
 */
internal fun File.pathIn(directory: File): String? =
    relativeToOrNull(directory)?.invariantSeparatorsPath?.takeUnless { it == ".." || it.startsWith("../") }
