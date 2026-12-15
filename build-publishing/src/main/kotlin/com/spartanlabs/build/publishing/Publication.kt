package com.spartanlabs.build.publishing

//region 2. Intended Function
import com.vanniktech.maven.publish.DeploymentValidation
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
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
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

private const val LICENSE = "Apache-2.0"
private const val LICENSE_URL = "https://www.apache.org/licenses/LICENSE-2.0.txt"
private const val DEVELOPER = "SpaSinghOut"
private const val DEVELOPER_NAME = "Spartak Singh"

/** The name the Maven publish plugin gives the library's publication. */
private const val PUBLICATION = "maven"

/** The Maven publish plugin's task that adds a module to the build's upload to Maven Central. */
internal const val UPLOAD_TASK = "prepareMavenCentralPublishing"

/** The input of [UPLOAD_TASK] that holds the version the module is uploaded at. */
private const val UPLOAD_VERSION = "version"

/** The Maven publish plugin's task that makes the build's upload to Maven Central a release. */
internal const val RELEASE_TASK = "enableAutomaticMavenCentralPublishing"

/** The repository the Maven publish plugin uploads to Maven Central through. */
private const val REPOSITORY = "mavenCentral"

/** The module's Maven publications, the ones added later included. */
internal val Project.mavenPublications: NamedDomainObjectCollection<MavenPublication>
    get() = extensions.getByType(PublishingExtension::class.java).publications.withType(MavenPublication::class.java)

/**
 * Makes Maven Central a repository the module publishes to, signs every publication, fills each one's POM from the
 * settings, and makes `check` generate the POMs. What a script sets on a POM itself wins. An upload to Maven Central
 * does not release the library; `publishAndReleaseToMavenCentral` does, and waits until Central has validated it. A
 * build that would release the library without that task fails before any of its tasks runs.
 *
 * @param settings the block `pom`; it gets its defaults here.
 * @param repository the block `repository`.
 * @param isolatedProjects whether Gradle's isolated projects are on.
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
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        tasks.named("check") { check -> check.dependsOn(tasks.withType(GenerateMavenPom::class.java)) }
    }
}

/**
 * Fails the build where its upload to Maven Central could release the library without the library's own release. The
 * Maven publish plugin uploads the modules of a build as one deployment, which a release of any of them releases. The
 * module's two tasks for that upload are looked up by name, which fails where the Maven publish plugin has no task of
 * that name, and are found in the task graph by path: a task that the build does not run is not created.
 *
 * @param graph the build's tasks, before any of them runs.
 * @param isolatedProjects whether Gradle's isolated projects are on.
 * @throws InvalidUserDataException where [checkUploadWithoutRelease] fails.
 */
private fun Project.refuseReleasingUpload(graph: TaskExecutionGraph, isolatedProjects: Boolean) {
    val upload = tasks.named(UPLOAD_TASK)
    val ownRelease = tasks.named(RELEASE_TASK)
    if (!graph.hasTask(absoluteProjectPath(upload.name)) || graph.hasTask(absoluteProjectPath(ownRelease.name))) return
    val repository = extensions.getByType(PublishingExtension::class.java).repositories.findByName(REPOSITORY)
    checkUploadWithoutRelease(
        module = displayName.replaceFirstChar(Char::uppercaseChar),
        // The version the Maven publish plugin goes by, which can differ from the publication's own.
        version = upload.get().inputs.properties[UPLOAD_VERSION]?.toString(),
        repository = (repository as? MavenArtifactRepository)?.url,
        // With isolated projects a module may look at its own tasks alone.
        release = if (isolatedProjects) null else graph.allTasks.firstOrNull { it.name == RELEASE_TASK }?.toString(),
        // The names of the child projects are not their state, so isolated projects allow them.
        othersHidden = isolatedProjects && (depth > 0 || childProjects.isNotEmpty()),
    ).getOrThrow()
}

/**
 * Checks an upload of a module to Maven Central in a build that does not release the module. The upload stays out of
 * the build's deployment only where its version is a snapshot and its repository is not a directory on this machine:
 * the Maven publish plugin chooses that repository by the project's version before the `afterEvaluate` actions of the
 * module's script run, and a version set after that changes the upload's version and not its repository. Any other
 * upload fails beside another module's release, which releases the whole deployment, and where the tasks of the build's
 * other projects are hidden from the module.
 *
 * @param module the module, as the failure names it.
 * @param version the version the upload is given; `null`, where it has none, counts as a release version.
 * @param repository the address of the module's repository `mavenCentral`; `null`, where it has none, counts as a
 *   directory on this machine.
 * @param release the task of another module that releases the build's upload, or `null` where none is seen.
 * @param othersHidden whether the build has other projects whose tasks the module cannot see.
 * @return a failure with an [InvalidUserDataException] where the upload could release the module.
 */
internal fun checkUploadWithoutRelease(
    module: String,
    version: String?,
    repository: URI?,
    release: String?,
    othersHidden: Boolean,
): Result<Unit> {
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

private fun Project.setDefaults(settings: PomSettings) {
    settings.name.convention(name)
    with(settings.license) {
        name.convention(LICENSE)
        // The default address is that of the default licence alone: with another licence it would be a false statement.
        url.convention(name.map { if (it == LICENSE) LICENSE_URL else null })
    }
    with(settings.developer) {
        id.convention(DEVELOPER)
        name.convention(id.map { if (it == DEVELOPER) DEVELOPER_NAME else null })
        url.convention(id.map { "https://github.com/$it" })
    }
}

private fun Project.describe(pom: MavenPom, settings: PomSettings, source: Provider<GitHubRepository>) {
    pom.name.convention(settings.name)
    pom.description
        .convention(required(settings.description, "pom.description", "what the library does, in a sentence"))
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

/**
 * Creates the library's publication, `maven`: the jar, the sources jar, and the API reference as the javadoc jar. It is
 * for a module whose script has run. Where the script has chosen the jars itself, with
 * `mavenPublishing { configure(…) }`, the publication stays as that call has made it.
 *
 * @throws InvalidUserDataException when the module has a publication named `maven` that no such call has made.
 */
internal fun Project.addPublication() {
    // Also true after the script's call of `configure`. The detection below then does nothing; a publication of this
    // name that was made in another way makes it fail.
    val taken = PUBLICATION in extensions.getByType(PublishingExtension::class.java).publications.names
    try {
        extensions.getByType(MavenPublishBaseExtension::class.java)
            .configureBasedOnAppliedPlugins(JavadocJar.Dokka(API_REFERENCE_TASK), SourcesJar.Sources())
    } catch (failure: InvalidUserDataException) {
        if (!taken) throw failure
        throw InvalidUserDataException(
            "io.github.spartanlaboratories.build.publishing creates the library's publication '$PUBLICATION', and " +
                "the module already has one of that name. Remove that one. To choose the jars the library publishes, " +
                "call `mavenPublishing { configure(KotlinJvm(javadocJar, sourcesJar)) }`.",
            failure,
        )
    }
}
