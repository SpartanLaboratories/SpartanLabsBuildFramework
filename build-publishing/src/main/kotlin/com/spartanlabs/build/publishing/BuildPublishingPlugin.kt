package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.SpartanBuildExtension
import com.spartanlabs.build.SpartanBuildFramework
//endregion

//region 2. Intended Function
import javax.inject.Inject
import org.gradle.api.Plugin
import org.gradle.api.Project
import org.gradle.api.configuration.BuildFeatures
import org.gradle.api.plugins.ExtensionAware
//endregion

/**
 * The publishing plugin, `io.github.spartanlaboratories.build.publishing`: publishes a Kotlin/JVM library, a module of
 * Gradle plugins written in Kotlin or a Gradle version catalog to Maven Central. It applies the base plugin, Dokka and
 * `com.vanniktech.maven.publish.base`, adds the blocks `repository`, `pom`, `apiDocs`, `checks` and `testFixtures` to
 * `spartanBuild`, fills the POMs and the API reference from them, signs every publication, makes `check` generate the
 * POMs, and runs the release-metadata check with `check` and before every publication. What a module gets beside that
 * follows from its kind:
 *
 * - A library is published as `maven`, with its jar, its sources and its API reference. `check` generates the
 *   reference and runs the checks of the published jar, by the settings of `checks` and of `spartanBuild`.
 * - A module of Gradle plugins, one with `java-gradle-plugin`, has the same under Gradle's own publication
 *   `pluginMaven`, and a marker publication for each plugin it declares. A marker's POM takes its name and its
 *   description from the declaration, and from `pom` where the declaration gives none.
 * - A version catalog, a module with `version-catalog`, is published as `maven`, with its TOML file alone. The
 *   checks of the jar are off for it and, unless its script turns Dokka's publication on, so is the API reference. The
 *   release-metadata check reads the versions of its entries by default.
 *
 * The test fixtures of a library or a Gradle plugin are published as Gradle publishes them, unless the block
 * `testFixtures` keeps them out or publishes them on purpose; the test-fixtures check then holds the publication to it,
 * with `check` and before every publication.
 *
 * It reads no setting while it is applied, and the plugins that give a module its kind may come before it or after it.
 * A value that a script sets on Dokka or on a publication's POM itself wins. The main publication is the plugin's, and
 * a script chooses its jars with `mavenPublishing { configure(…) }`.
 *
 * A module of any other kind, and one whose script makes a publication `maven` other than with
 * `mavenPublishing { configure(…) }`, fails with an `InvalidUserDataException` once its script has run. Beside a
 * `build-base` of another framework version the plugin fails when it is applied, with an `InvalidUserDataException`
 * that names both versions. A build whose upload to Maven Central could release the module without its own
 * `publishAndReleaseToMavenCentral` fails with an `InvalidUserDataException` before any task runs.
 *
 * Security-sensitive: the signing key and the Maven Central credentials are Gradle properties, never committed.
 * Without a key a `-SNAPSHOT` version is published unsigned, and publishing any other version fails. A version released
 * to Maven Central cannot be changed or uploaded again.
 *
 * @param features Gradle's build features; the plugin reads whether isolated projects are on.
 */
// SpartanBuildFramework.version is experimental API; the plugin reads it to refuse a build-base of another version,
// whose API could differ from the one this plugin was built against.
@OptIn(ExperimentalSpartanBuildApi::class)
internal class BuildPublishingPlugin @Inject constructor(private val features: BuildFeatures) : Plugin<Project> {
    override fun apply(target: Project) {
        // Comes first: a build-base of another version may lack what the rest of this class calls.
        checkFrameworkVersion(SpartanBuildFramework.version).getOrThrow()

        APPLIED_PLUGINS.forEach(target.pluginManager::apply)
        val settings = target.extensions.getByType(SpartanBuildExtension::class.java)
        val blocks = (settings as ExtensionAware).extensions
        val repository = blocks.create("repository", RepositorySettings::class.java)
        val pom = blocks.create("pom", PomSettings::class.java, target.mavenPublications)
        val apiDocs = blocks.create("apiDocs", ApiDocsSettings::class.java)
        val checks = blocks.create("checks", ChecksSettings::class.java)
        val testFixtures = blocks.create("testFixtures", TestFixturesSettings::class.java)
        repository.sourceRef.convention(DEFAULT_SOURCE_REF)
        checks.loggingBackend.enabled.convention(true)
        checks.releaseMetadata.failOnCatalogSnapshots.convention(true)
        // A value set after the plugin has read it would reach some of what follows from it and not the rest.
        testFixtures.publication.finalizeValueOnRead()

        target.configurePublication(pom, repository, features.isolatedProjects.active)
        target.configureApiDocs(apiDocs)
        target.configureChecks(checks, settings.javaFloor, settings.kotlinFloor, testFixtures.publication)
        target.configureTestFixtures(testFixtures.publication)
        // One action, whose first step stops the others: Gradle runs each action even when an earlier one has failed,
        // and a module of another kind is to fail with one error.
        target.afterEvaluate { project ->
            val kind = project.requireSupportedModule()
            project.addPublication(kind)
            project.keepOutTestFixtures(kind, testFixtures.publication)
            // Gradle runs an action added here after every one the script and the plugins have added. The first two and
            // the last ask what a setting says, so a value that one of those actions sets counts too; the third lays
            // its defaults after java-gradle-plugin has laid each declaration's own.
            project.afterEvaluate {
                it.linkSources(repository)
                it.nameOrganization(pom.organization)
                it.describeMarkers(pom)
                it.publishTestFixtures(kind, testFixtures.publication)
            }
        }
        target.logger.info("spartanBuild: publishing plugin {} applied in {}", BuildVersions.FRAMEWORK, target.path)
    }

    private companion object {
        /** The ids of the plugins a module gets from this one. */
        val APPLIED_PLUGINS = listOf(
            "io.github.spartanlaboratories.build.base",
            "org.jetbrains.dokka",
            "com.vanniktech.maven.publish.base",
        )

        /** GitHub shows the default branch of a repository under this name, whatever the branch's own. */
        const val DEFAULT_SOURCE_REF = "HEAD"
    }
}
