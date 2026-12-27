package com.spartanlabs.build.publishing

//region 2. Intended Function
import com.vanniktech.maven.publish.DeploymentValidation
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
import com.vanniktech.maven.publish.VersionCatalog
import org.gradle.api.InvalidUserDataException
import org.gradle.api.NamedDomainObjectCollection
import org.gradle.api.Project
import org.gradle.api.artifacts.repositories.MavenArtifactRepository
import org.gradle.api.execution.TaskExecutionGraph
import org.gradle.api.provider.Provider
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPom
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.tasks.GenerateMavenPom
import org.gradle.plugin.devel.GradlePluginDevelopmentExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region the publication
/** The name of a library's and of a catalog's publication. */
internal const val PUBLICATION = "maven"

/** The name Gradle gives the publication of a plugin module itself. */
internal const val PLUGIN_PUBLICATION = "pluginMaven"

/** What the name of a plugin marker's publication ends in, after the declaration's name. */
internal const val MARKER_SUFFIX = "PluginMarkerMaven"

/** The module's Maven publications, the ones added later included. */
internal val Project.mavenPublications: NamedDomainObjectCollection<MavenPublication>
    get() = extensions.getByType(PublishingExtension::class.java).publications.withType(MavenPublication::class.java)

/**
 * Makes Maven Central a repository the module publishes to, signs every publication, fills each one's POM from the
 * settings, and makes `check` generate the POMs. The Maven publish plugin signs with the key of the Gradle properties
 * `signingInMemoryKey` and `signingInMemoryKeyPassword`; this function reads no key. What a script sets on a POM itself
 * wins. An upload to Maven Central does not release the module; `publishAndReleaseToMavenCentral` does, and waits
 * until Central has validated it. A build that would release the module without that task, because another module's
 * release releases the one deployment of the whole build, fails before any of its tasks runs, so the module is not
 * made public by a release it was not part of.
 *
 * @param settings the block `pom`; it gets its defaults here.
 * @param repository the block `repository`.
 * @param isolatedProjects a provider of whether Gradle's isolated projects are on, `true` when they are; it is read
 *   once the task graph is ready.
 */
internal fun Project.configurePublication(
    settings: PomSettings,
    repository: RepositorySettings,
    isolatedProjects: Provider<Boolean>,
) {
    setDefaults(settings)
    with(extensions.getByType(MavenPublishBaseExtension::class.java)) {
        // Both arguments are given, so that no Gradle property of the Maven publish plugin chooses them.
        publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)
        signAllPublications()
    }
    gradle.taskGraph.whenReady { refuseReleasingUpload(it, isolatedProjects.get()) }
    val source = required(repository.url, "repository.url", "'https://github.com/<owner>/<repository>'")
        .map { GitHubRepository.of(it).getOrThrow() }
    mavenPublications.configureEach { publication -> publication.pom { describe(it, settings, source) } }
    pluginManager.withPlugin(LIFECYCLE_PLUGIN) {
        tasks.named("check") { check -> check.dependsOn(tasks.withType(GenerateMavenPom::class.java)) }
    }
}

/**
 * Creates the module's main publication, or has it made, in the form of its kind. It is for a module whose script has
 * run and is supported. Where the script has chosen a form itself, with `mavenPublishing { configure(…) }`, the
 * publications stay as that call has made them.
 *
 * @param kind the module's kind.
 * @throws InvalidUserDataException when the module has a publication named `maven` that no such call has made; and,
 *   rethrown as it is, Gradle's own, where the Maven publish plugin fails with one to make the publication while the
 *   module had no publication of that name.
 */
internal fun Project.addPublication(kind: ModuleKind) {
    val publishing = extensions.getByType(MavenPublishBaseExtension::class.java)
    val detect = {
        publishing.configureBasedOnAppliedPlugins(JavadocJar.Dokka(API_REFERENCE_TASK), SourcesJar.Sources())
    }
    // Also true after the script's call of `configure`. The detection then does nothing; a publication of this name
    // that was made in another way makes it fail.
    val taken = PUBLICATION in extensions.getByType(PublishingExtension::class.java).publications.names
    try {
        when (kind) {
            ModuleKind.LIBRARY, ModuleKind.GRADLE_PLUGIN -> detect()
            // The detection takes a catalog with Kotlin for a library, so a catalog's form is given here. A form is
            // chosen once: where the script has chosen one, the detection leaves it as it is.
            ModuleKind.VERSION_CATALOG -> if (taken) detect() else publishing.configure(VersionCatalog())
        }
    } catch (failure: InvalidUserDataException) {
        if (!taken) throw failure
        throw InvalidUserDataException(takenPublication(kind), failure)
    }
}

// The message about a publication of the main one's name that the script has made.
private fun takenPublication(kind: ModuleKind): String {
    val refusal = "io.github.spartanlaboratories.build.publishing creates the ${kind.noun}'s publication " +
        "'${kind.publication}', and the module already has one of that name. Remove that one."
    val choice = " To choose the jars the library publishes, call " +
        "`mavenPublishing { configure(KotlinJvm(javadocJar, sourcesJar)) }`."
    return if (kind == ModuleKind.LIBRARY) refusal + choice else refusal
}
//endregion

//region the upload to Maven Central and its release
/** The Maven publish plugin's task that adds a module to the build's upload to Maven Central. */
internal const val UPLOAD_TASK = "prepareMavenCentralPublishing"

/** The input of [UPLOAD_TASK] that holds the version the module is uploaded at. */
private const val UPLOAD_VERSION = "version"

/** The Maven publish plugin's task that makes the build's upload to Maven Central a release. */
internal const val RELEASE_TASK = "enableAutomaticMavenCentralPublishing"

/** The repository the Maven publish plugin uploads to Maven Central through. */
private const val REPOSITORY = "mavenCentral"

/**
 * Refuses a build that uploads the module to Maven Central without its own release where the upload could be released
 * all the same. The Maven publish plugin uploads the modules of a build as one deployment, which a release of any of
 * them releases. [checkUploadWithoutRelease] decides which such uploads are refused. It runs once the task graph is
 * ready, when the script of every module has run.
 *
 * @param graph the build's tasks, before any of them runs.
 * @param isolatedProjects whether Gradle's isolated projects are on.
 * @throws InvalidUserDataException where [checkUploadWithoutRelease] fails.
 */
private fun Project.refuseReleasingUpload(graph: TaskExecutionGraph, isolatedProjects: Boolean) {
    // Looked up by name and found in the graph by path, so a task that the build does not run is not created.
    val upload = tasks.named(UPLOAD_TASK)
    val ownRelease = tasks.named(RELEASE_TASK)
    // Nothing is checked where the build does not upload this module, or runs the module's own release.
    if (!graph.hasTask(absoluteProjectPath(upload.name)) || graph.hasTask(absoluteProjectPath(ownRelease.name))) return
    val repository = extensions.getByType(PublishingExtension::class.java).repositories.findByName(REPOSITORY)
    checkUploadWithoutRelease(
        module = displayName.replaceFirstChar(Char::uppercaseChar),
        // The version the Maven publish plugin goes by, which can differ from the publication's own.
        version = upload.get().inputs.properties[UPLOAD_VERSION]?.toString(),
        repository = (repository as? MavenArtifactRepository)?.url,
        // With isolated projects a module may look at its own tasks alone.
        release = if (isolatedProjects) null else graph.allTasks.firstOrNull { it.name == RELEASE_TASK }?.toString(),
        // With isolated projects a module cannot see the tasks of another project, so a parent (a depth above 0) or a
        // child project makes the others hidden. The names of the child projects are not their state, so isolated
        // projects allow them.
        othersHidden = isolatedProjects && (depth > 0 || childProjects.isNotEmpty()),
    ).getOrThrow()
}

/**
 * Checks an upload of a module to Maven Central in a build that does not release the module. An upload at a snapshot
 * version to a repository that is not a directory on this machine stays out of the build's deployment, and passes. Any
 * other upload fails where another module's release is seen, since that release would release this module too, and
 * where the tasks of the build's other projects are hidden from the module, since such a release cannot be ruled out;
 * with neither, it passes. A failure is for the build to stop on before any of its tasks runs, so that the module is
 * not released.
 *
 * @param module the module, as the failure names it.
 * @param version the version the upload is given; `null`, where it has none, counts as a release version.
 * @param repository the address of the module's repository `mavenCentral`; `null`, where it has none, counts as a
 *   directory on this machine.
 * @param release the task of another module that releases the build's upload, or `null` where none is seen.
 * @param othersHidden whether the build has other projects whose tasks the module cannot see.
 * @return `Result.success(Unit)` where the upload may pass; a failure with an [InvalidUserDataException] where the
 *   upload could release the module.
 */
internal fun checkUploadWithoutRelease(
    module: String,
    version: String?,
    repository: URI?,
    release: String?,
    othersHidden: Boolean,
): Result<Unit> {
    // The Maven publish plugin chooses the repository by the project's version before the `afterEvaluate` actions of
    // the module's script run: a version set after that changes the upload's version and not its repository.
    val outside = version?.endsWith("-SNAPSHOT") == true && repository != null && repository.scheme != "file"
    return when {
        outside -> Result.success(Unit)
        release != null -> Result.failure(
            InvalidUserDataException(
                "$module would be released to Maven Central: the build uploads its modules as one deployment, and " +
                    "$release releases all of it. Release this module as well, with its " +
                    "publishAndReleaseToMavenCentral, or upload it in a build that releases nothing.",
            ),
        )
        othersHidden -> Result.failure(
            InvalidUserDataException(
                "$module is uploaded to Maven Central without its release, and with Gradle's isolated projects the " +
                    "plugin cannot see whether another module releases the build's upload. Release this module with " +
                    "its publishAndReleaseToMavenCentral, or upload it with isolated projects off.",
            ),
        )
        else -> Result.success(Unit)
    }
}
//endregion

//region the POM
private const val LICENSE = "Apache-2.0"
private const val LICENSE_URL = "https://www.apache.org/licenses/LICENSE-2.0.txt"
private const val DEVELOPER = "SpaSinghOut"
private const val DEVELOPER_NAME = "Spartak Singh"

private fun Project.setDefaults(settings: PomSettings) {
    settings.name.convention(name)
    with(settings.license) {
        name.convention(LICENSE)
        // The default address is that of the default licence alone: with another licence it would be a false statement.
        url.convention(name.map { if (it == LICENSE) LICENSE_URL else null })
    }
    with(settings.developer) {
        id.convention(DEVELOPER)
        // The default name is that of the default developer alone: with another id it would be a false statement.
        name.convention(id.map { if (it == DEVELOPER) DEVELOPER_NAME else null })
        url.convention(id.map { "https://github.com/$it" })
    }
}

private fun Project.describe(pom: MavenPom, settings: PomSettings, source: Provider<GitHubRepository>) {
    pom.name.convention(settings.name)
    pom.description.convention(requiredDescription(settings))
    pom.url.convention(source.map { it.url })
    pom.inceptionYear.convention(settings.inceptionYear)
    pom.licenses { licenses ->
        licenses.license {
            it.name.convention(settings.license.name)
            it.url.convention(required(settings.license.url, "pom.license.url", "the address of the licence's text"))
            // Maven's word for a library that may be downloaded from a Maven repository.
            it.distribution.convention("repo")
        }
    }
    pom.developers { developers ->
        developers.developer {
            it.id.convention(settings.developer.id)
            it.name.convention(required(settings.developer.name, "pom.developer.name", "the developer's name"))
            it.url.convention(settings.developer.url)
        }
    }
    pom.scm { scm ->
        scm.url.convention(source.map { it.url })
        scm.connection.convention(source.map { it.connection })
        scm.developerConnection.convention(source.map { it.developerConnection })
    }
}

private fun Project.requiredDescription(settings: PomSettings): Provider<String> =
    required(settings.description, "pom.description", "what the library does, in a sentence")

/**
 * Gives the POM of each plugin marker a name and a description where the plugin's declaration states none. Each field
 * stands for itself: a value the script sets on the POM wins; else the declaration's string, a blank one counting as
 * none; else the setting `pom.name` or `pom.description`. It is for a module whose script has run, and does nothing in
 * a module without the block `gradlePlugin`. It reads no setting itself.
 *
 * @param settings the block `pom`.
 */
internal fun Project.describeMarkers(settings: PomSettings) {
    val development = extensions.findByType(GradlePluginDevelopmentExtension::class.java) ?: return
    val description = requiredDescription(settings)
    development.plugins.configureEach { declaration ->
        mavenPublications.matching { it.name == "${declaration.name}$MARKER_SUFFIX" }.configureEach { marker ->
            marker.pom.name.convention(
                providers.provider { declaration.displayName?.takeIf(String::isNotBlank) }.orElse(settings.name),
            )
            marker.pom.description.convention(
                providers.provider { declaration.description?.takeIf(String::isNotBlank) }.orElse(description),
            )
        }
    }
}

/**
 * Names the organization in every POM when it has a name or an address. It is for a module whose script has run:
 * Gradle writes the element once it is configured, also without a value.
 *
 * @param settings the block `pom.organization`.
 */
internal fun Project.nameOrganization(settings: OrganizationSettings) {
    if (!settings.name.isPresent && !settings.url.isPresent) return
    mavenPublications.configureEach { publication ->
        publication.pom.organization {
            it.name.convention(settings.name)
            it.url.convention(settings.url)
        }
    }
}
//endregion
