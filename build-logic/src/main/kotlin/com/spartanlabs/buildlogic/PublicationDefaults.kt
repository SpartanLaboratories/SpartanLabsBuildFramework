package com.spartanlabs.buildlogic

//region 2. Intended Function
import javax.inject.Inject
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.configuration.BuildFeatures
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPom
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
import org.gradle.api.tasks.Delete
import org.gradle.kotlin.dsl.property
import org.gradle.kotlin.dsl.register
import org.gradle.plugins.signing.Sign
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import groovy.namespace.QName
import groovy.util.Node
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.jetbrains.kotlin.gradle.dsl.HasConfigurableKotlinCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinProjectExtension
//endregion

//region the organization's POM entries
/**
 * Sets the organization's POM entries on this POM: the repository's URL, the inception year
 * [RepositoryBuild.INCEPTION_YEAR], the Apache 2.0 licence, the developer `SpaSinghOut` and the SCM entries. Each
 * module sets its own `name` and `description`.
 *
 * The licence is named by its SPDX identifier, `Apache-2.0`, with the distribution `repo`. Both SCM connections have
 * Maven's form `scm:git:<address>`: `connection` reads over `https` without an account, and `developerConnection`
 * writes over `ssh`.
 */
fun MavenPom.organizationDefaults() {
    url.set(RepositoryBuild.REPOSITORY_URL)
    inceptionYear.set(RepositoryBuild.INCEPTION_YEAR)
    licenses {
        license {
            name.set("Apache-2.0")
            url.set("https://www.apache.org/licenses/LICENSE-2.0.txt")
            // Maven's word for a project that may be downloaded from a Maven repository.
            distribution.set("repo")
        }
    }
    developers {
        developer {
            id.set("SpaSinghOut")
            name.set("Spartak Singh")
            url.set("https://github.com/SpaSinghOut")
        }
    }
    scm {
        url.set(RepositoryBuild.REPOSITORY_URL)
        // GitHub serves no git:// address, and an ssh one asks for an account even to read.
        connection.set("scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git")
        developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/SpartanLabsBuildFramework.git")
    }
}
//endregion

//region the API reference
/**
 * Configures this Kotlin module's Dokka extension: the organization's stylesheet and logo, read from the root project
 * directory, and its footer, [RepositoryBuild.DOKKA_FOOTER] (each module renders its own pages, so the theme is applied
 * here as well as at the root); a warning fails every publication; an undocumented public declaration is reported in
 * every source set; every source set links the module's `src` directory to `<repository>/blob/main/<module name>/src`
 * on GitHub; and each source set's language and API version follow the Kotlin compiler options.
 *
 * Requires the Kotlin JVM or multiplatform plugin and Dokka to be applied, and the module's directory to sit directly
 * under the root project directory under the module's name: the source link's address is built from that name.
 *
 * @throws org.gradle.api.UnknownDomainObjectException if the Kotlin plugin's extension or Dokka's is missing.
 */
fun Project.themeDokka() {
    val root = isolated.rootProject.projectDirectory
    // Both Kotlin plugins' extensions have compiler options of their own; the shared supertype has none.
    val compilerOptions =
        (extensions.getByType(KotlinProjectExtension::class.java) as HasConfigurableKotlinCompilerOptions<*>).compilerOptions
    val moduleName = name
    val moduleDirectory = layout.projectDirectory
    extensions.getByType(DokkaExtension::class.java).apply {
        pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).configureEach {
            customStyleSheets.from(root.file(RepositoryBuild.DOKKA_STYLESHEET_PATH))
            customAssets.from(root.file(RepositoryBuild.BRAND_LOGO_PATH))
            footerMessage.set(RepositoryBuild.DOKKA_FOOTER)
        }
        dokkaPublications.configureEach { failOnWarning.set(true) }
        dokkaSourceSets.configureEach {
            reportUndocumented.set(true)
            languageVersion.set(compilerOptions.languageVersion.map { it.version })
            apiVersion.set(compilerOptions.apiVersion.map { it.version })
            sourceLink {
                localDirectory.set(moduleDirectory.dir("src"))
                remoteUrl("${RepositoryBuild.REPOSITORY_URL}/blob/${RepositoryBuild.SOURCE_BRANCH}/$moduleName/src")
            }
        }
    }
}
//endregion

//region the root POM of a multiplatform library
/**
 * Makes the root POM of a Kotlin Multiplatform library depend on its JVM target's artifact. Kotlin writes the root
 * publication's POM with the shared sources' `api` dependencies alone, such as the standard library, and none on the
 * JVM artifact, so a consumer that reads only the POM, a Maven build or a Gradle build that ignores Gradle's module
 * metadata, would resolve none of the library's classes. After evaluation, when the `jvm` publication has its
 * coordinates, the `kotlinMultiplatform` publication's POM has every `dependencies` element removed and one dependency
 * appended: the `jvm` publication's group, artifact and version at scope `compile`. The shared sources' dependencies,
 * the `api`, `implementation` and `runtimeOnly` ones, reach the consumer through the JVM artifact's own POM. The root
 * module metadata is left as it is: it already sends a Gradle consumer to the JVM variants. Safe for the
 * configuration cache. Logs the dependency at info.
 *
 * Requires the Kotlin Multiplatform plugin with a JVM target and the Maven publish plugin's base, configured for a
 * multiplatform library.
 *
 * @throws org.gradle.api.UnknownDomainObjectException after evaluation if the `publishing` extension, the `jvm`
 *   publication or the `kotlinMultiplatform` publication is missing.
 */
fun Project.dependOnJvmPublication() {
    afterEvaluate {
        val publications = extensions.getByType(PublishingExtension::class.java).publications
        val jvm = publications.getByName("jvm") as MavenPublication
        // The POM's action captures only these strings, never the publication, which the configuration cache cannot store.
        val jvmGroup = jvm.groupId
        val jvmArtifact = jvm.artifactId
        val jvmVersion = jvm.version
        (publications.getByName("kotlinMultiplatform") as MavenPublication).pom.withXml {
            val root = asNode()
            root.children().filterIsInstance<Node>().filter { it.localName() == "dependencies" }.forEach { root.remove(it) }
            root.appendNode("dependencies").appendNode("dependency").apply {
                appendNode("groupId", jvmGroup)
                appendNode("artifactId", jvmArtifact)
                appendNode("version", jvmVersion)
                appendNode("scope", "compile")
            }
        }
        logger.info("buildframework: root POM of {} depends on {}", path, jvmArtifact)
    }
}

// An element's name without its namespace: the POM's elements carry Maven's.
private fun Node.localName(): String = when (val name = name()) {
    is QName -> name.localPart
    else -> name.toString()
}
//endregion

//region the test repository
/**
 * Adds the file repository [RepositoryBuild.TEST_REPOSITORY_NAME] at this module's `build/test-repo`, which makes Gradle
 * register `publishAllPublicationsToTestRepository`, and a `Delete` task `deleteTestRepository` that every publish task
 * to that repository depends on: a snapshot in a file repository is timestamped, so without the deletion every
 * publication would accumulate beside the last.
 *
 * Requires `maven-publish` to be applied.
 *
 * @throws org.gradle.api.UnknownDomainObjectException if the `publishing` extension is missing.
 */
fun Project.addTestRepository() {
    val repositoryDirectory = layout.buildDirectory.dir("test-repo")
    extensions.getByType(PublishingExtension::class.java).repositories.maven {
        name = RepositoryBuild.TEST_REPOSITORY_NAME
        url = uri(repositoryDirectory)
    }
    val deleteTestRepository = tasks.register<Delete>("deleteTestRepository") {
        description = "Deletes the test repository, so each publication to it starts from an empty directory."
        delete(repositoryDirectory)
    }
    // Gradle names these tasks publish<Publication>PublicationToTestRepository and
    // publishAllPublicationsToTestRepository, after TEST_REPOSITORY_NAME, so they end in TEST_REPOSITORY_TASK_SUFFIX.
    // Matched by name inside configureEach, which realises no task.
    tasks.configureEach {
        if (name.startsWith("publish") && name.endsWith(TEST_REPOSITORY_TASK_SUFFIX)) dependsOn(deleteTestRepository)
    }
    logger.info("buildframework: test repository at {} in {}", repositoryDirectory.get().asFile, path)
}
//endregion

//region signing
/**
 * Leaves every publication of this module unsigned in a build that publishes it only to the test repository
 * [RepositoryBuild.TEST_REPOSITORY_NAME], at any version and whatever signing key the machine holds: a test publication
 * is read back by the tests and never released, so a signature there would only sign it with a key that is not the
 * test's. A build that publishes the module anywhere else, Maven local or Maven Central, signs every publication as
 * before, its copies in the test repository included when both are in one build; a build that schedules no publish task
 * of the module leaves signing as the publishing plugin set it.
 *
 * The decision is made once per build, when the task graph is ready, and each `Sign` task reads it as it starts.
 *
 * Only this module's own publish tasks count. A `Sign` task left out for this reason is reported as skipped, and a key it
 * misses is never asked for. Logs at info when signing is left off.
 *
 * Security-sensitive: this decides whether an artifact is signed. Only a build that publishes the
 * module to the test repository alone leaves signing off; every other case falls to signing.
 *
 * Applied after the module's test repository is added ([addTestRepository]). The module's signing may be configured
 * before or after this call: the condition is set on every `Sign` task, also one registered later.
 */
fun Project.leaveTestPublicationsUnsigned() {
    val signs = objects.property<Boolean>().convention(true)
    val publishTasks = tasks.withType(AbstractPublishToMaven::class.java)
    gradle.taskGraph.whenReady {
        // Once per build, when the graph is ready. The names are this module's own: the graph's tasks of other projects
        // are not read, which isolated projects forbid.
        signs.set(signsFor(publishTasks.names.filter { hasTask(absoluteProjectPath(it)) }))
        if (!signs.get()) logger.info("buildframework: signing left off in {}: only the test repository is published to", path)
    }
    tasks.withType(Sign::class.java).configureEach {
        onlyIf("a publication goes to another repository than the test repository") { signs.get() }
    }
}

/**
 * Whether a build that schedules [scheduledPublishTasks] of a module signs its publications: when it schedules none, or
 * one that publishes elsewhere than the test repository [RepositoryBuild.TEST_REPOSITORY_NAME]. A build that publishes
 * only to the test repository signs nothing. Reads the names alone.
 *
 * Security-sensitive: this is the decision whether an artifact is signed, and every case but the test repository alone
 * falls to signing.
 *
 * @param scheduledPublishTasks the names of the module's publish tasks the build runs.
 * @return `false` when every name is that of a task publishing to the test repository and there is at least one.
 */
internal fun signsFor(scheduledPublishTasks: Collection<String>): Boolean =
    scheduledPublishTasks.isEmpty() || scheduledPublishTasks.any { !it.endsWith(TEST_REPOSITORY_TASK_SUFFIX) }

// The end of the name of every task that publishes to the test repository, after RepositoryBuild.TEST_REPOSITORY_NAME:
// publishAllPublicationsToTestRepository and publish<Publication>PublicationToTestRepository.
private val TEST_REPOSITORY_TASK_SUFFIX: String =
    "To" + RepositoryBuild.TEST_REPOSITORY_NAME.replaceFirstChar(Char::uppercaseChar) + "Repository"
//endregion

//region the upload to Maven Central and its release
/** The Maven publish plugin's task that adds a module to the build's upload to Maven Central. */
private const val UPLOAD_TASK = "prepareMavenCentralPublishing"

/** The Maven publish plugin's task that makes the build's upload to Maven Central a release. */
private const val RELEASE_TASK = "enableAutomaticMavenCentralPublishing"

/** Gives a precompiled script plugin Gradle's [BuildFeatures]. */
internal interface InjectedBuildFeatures {
    /** The features of this build invocation, isolated projects among them. */
    @get:Inject
    val buildFeatures: BuildFeatures
}

/**
 * Fails a build that uploads this module to Maven Central without the module's own release where that upload could be
 * released all the same. The Maven publish plugin uploads the modules of a build as one deployment, and the release of
 * any of them releases all of it. A release cannot be undone: a version on Maven Central is never changed, removed or
 * uploaded again.
 *
 * The check is made once per build, when the task graph is ready and before any task runs. It passes a build that does
 * not upload this module or that runs the module's own release. Otherwise an upload at a snapshot version passes, and
 * any other fails beside another module's release and, with isolated projects, wherever the build has other projects,
 * whose tasks the module cannot see. Safe for the configuration cache and for isolated projects.
 *
 * Security-sensitive: this decides whether an upload that a release could make permanent goes ahead. Where that cannot be
 * ruled out, the build fails.
 *
 * Requires the Maven publish plugin's base, with Maven Central configured.
 *
 * @throws InvalidUserDataException once the task graph is ready, if an upload of this module could be released without
 *   the module's own release. The message names the module and, where it is seen, the other module's release task.
 * @throws org.gradle.api.UnknownTaskException once the task graph is ready, if the plugin's upload or release task is
 *   missing.
 */
fun Project.refuseReleasingUpload() {
    // A precompiled script plugin has no constructor to inject into, so the service is read through an instance that
    // ObjectFactory makes.
    val isolatedProjects = objects.newInstance(InjectedBuildFeatures::class.java).buildFeatures.isolatedProjects.active
    gradle.taskGraph.whenReady {
        // Looked up by name and asked of the graph by path, so a task the build does not run is not created.
        val upload = tasks.named(UPLOAD_TASK)
        val ownRelease = tasks.named(RELEASE_TASK)
        if (hasTask(absoluteProjectPath(upload.name)) && !hasTask(absoluteProjectPath(ownRelease.name))) {
            val isolated = isolatedProjects.get()
            checkUploadWithoutRelease(
                module = displayName.replaceFirstChar(Char::uppercaseChar),
                // The plugin's upload task has the version it uploads the module at as its input property "version".
                version = upload.get().inputs.properties["version"]?.toString(),
                // The graph's list holds the tasks this build runs, from every project; isolated projects let a module
                // read its own alone. The failure quotes the task's string form, `task ':a:...'`.
                release = if (isolated) null else allTasks.firstOrNull { it.name == RELEASE_TASK }?.toString(),
                // A module with a parent (a depth above 0) or with child projects, whose names it may read, shares the
                // build with projects whose tasks isolated projects hide from it.
                othersHidden = isolated && (depth > 0 || childProjects.isNotEmpty()),
            ).getOrThrow()
        }
    }
}

/**
 * Checks an upload of a module to Maven Central in a build that does not release the module. An upload at a snapshot
 * version joins no deployment, and passes. Any other fails where another module's release is seen, since that release
 * would release this module too, and where the tasks of the build's other projects are hidden from the module, since
 * such a release cannot be ruled out; with neither, it passes. A release cannot be undone, so a failure is for the
 * build to stop on before any of its tasks runs.
 *
 * @param module the module, as the failure names it.
 * @param version the version the upload is given; `null`, where it has none, counts as a release version.
 * @param release the string form of another module's task that releases the build's upload, as the failure quotes it,
 *   or `null` where none is seen.
 * @param othersHidden whether the build has other projects whose tasks the module cannot see.
 * @return `Result.success(Unit)` where the upload may pass; a failure with an [InvalidUserDataException] where the
 *   upload could release the module.
 */
internal fun checkUploadWithoutRelease(
    module: String,
    version: String?,
    release: String?,
    othersHidden: Boolean,
): Result<Unit> = when {
    version?.endsWith("-SNAPSHOT") == true -> Result.success(Unit)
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
//endregion
