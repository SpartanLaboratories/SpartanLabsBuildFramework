package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.component.AdhocComponentWithVariants
import org.gradle.api.provider.Property
import org.gradle.api.provider.Provider
import org.gradle.api.publish.maven.MavenPublication
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

//region the names
/** The id of Gradle's plugin that gives a module test fixtures. */
internal const val TEST_FIXTURES_PLUGIN = "java-test-fixtures"

/** The source set of the test fixtures. */
private const val TEST_FIXTURES = "testFixtures"

/** The two variants a consumer's tests compile and run against. */
private val LIBRARY_VARIANTS = listOf("testFixturesApiElements", "testFixturesRuntimeElements")

/** Every variant of the fixtures: those two, and the one of their sources, which the Maven publish plugin adds. */
private val VARIANTS = LIBRARY_VARIANTS + "testFixturesSourcesElements"
//endregion

//region what the setting does
/**
 * Whether the module publishes its test fixtures on purpose: whether its kind publishes a jar and the setting says so.
 *
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 * @return a provider that reads the setting and the module's kind when it is asked.
 */
@OptIn(ExperimentalSpartanBuildApi::class)
internal fun Project.publishesTestFixtures(publication: Provider<TestFixturesPublication>): Provider<Boolean> {
    val onPurpose = publication.map { it == TestFixturesPublication.PUBLISHED }.orElse(false)
    return moduleKind().zip(onPurpose) { kind, published -> kind.publishesJar && published }
}

/**
 * Makes test fixtures that are published on purpose compile in the explicit API mode of the module's own code. It does
 * nothing in a module without the Kotlin JVM plugin or without `java-test-fixtures`; either may be applied before this
 * plugin or after it. The setting is read when Gradle makes the compile task of the fixtures.
 *
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 */
internal fun Project.configureTestFixtures(publication: Provider<TestFixturesPublication>) {
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) { followExplicitApiMode(publishesTestFixtures(publication)) }
    }
}

/**
 * Leaves the variants of the test fixtures out of the module's publication where the setting keeps them out. It is for
 * a module whose script has run and is supported, and comes after [addPublication], with which the variant of the
 * sources joins the others. An `afterEvaluate` action may still apply `java-test-fixtures` after it, or set the value:
 * the setting is asked when Gradle works out what the module publishes, and is final from then on. It does nothing in
 * a module without test fixtures and in one of a kind that publishes no jar.
 *
 * Gradle refuses the change once something has read the artifacts of the publication. A module that does not keep its
 * fixtures out has nothing to change and goes on; one that does fails with Gradle's refusal after every action.
 *
 * @param kind the module's kind.
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 */
internal fun Project.keepOutTestFixtures(kind: ModuleKind, publication: Property<TestFixturesPublication>) {
    if (!kind.publishesJar) return
    pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) {
        // Gradle refuses the action once something has read the publication's artifacts. That matters only to a module
        // that keeps its fixtures out, and the value may still change until every action has run.
        try {
            skipTestFixtures(publication)
        } catch (refusal: GradleException) {
            afterEvaluate { if (publication.orNull == TestFixturesPublication.KEPT_OUT) throw refusal }
        }
    }
}

private fun Project.skipTestFixtures(publication: Property<TestFixturesPublication>) {
    val java = components.getByName("java") as AdhocComponentWithVariants
    // By name, and only those the module has: Gradle refuses an action for a configuration that is no variant.
    VARIANTS.mapNotNull(configurations::findByName).forEach { variant ->
        java.withVariantsFromConfiguration(variant) { details ->
            // A value set after this would come too late for what the module publishes.
            publication.finalizeValue()
            if (publication.orNull == TestFixturesPublication.KEPT_OUT) details.skip()
        }
    }
}

/**
 * Puts test fixtures that are published on purpose in the API reference, unless the script takes them out itself, and
 * has a consumer find them by the coordinates the module is published under, where those are not the project's own. In
 * a Gradle plugin module it also silences Gradle's warnings that the POM cannot hold their variants, as the Maven
 * publish plugin does in a library. It does nothing in a module without test fixtures. It is for a module whose script
 * and `afterEvaluate` actions have run: it reads the setting, which is final by then, and the coordinates.
 *
 * @param kind the module's kind.
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 */
internal fun Project.publishTestFixtures(kind: ModuleKind, publication: Provider<TestFixturesPublication>) {
    if (!publishesTestFixtures(publication).get()) return
    pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) {
        extensions.getByType(DokkaExtension::class.java).dokkaSourceSets
            .matching { sourceSet -> sourceSet.name == TEST_FIXTURES }
            .configureEach { sourceSet -> sourceSet.suppress.convention(false) }
        // The Maven publish plugin silences these warnings in a library alone, so they are silenced here.
        if (kind == ModuleKind.GRADLE_PLUGIN) {
            val main = mavenPublications.getByName(PLUGIN_PUBLICATION)
            LIBRARY_VARIANTS.forEach(main::suppressPomMetadataWarningsFor)
            nameTestFixtures(main)
        } else {
            nameTestFixtures(mavenPublications.getByName(PUBLICATION))
        }
        logger.info("spartanBuild: {} publishes its test fixtures on purpose", path)
    }
}

// A consumer asks for the test fixtures of the module as it is published, and Gradle names their capability after the
// project. The capability of the project stays, for the other modules of the build.
private fun Project.nameTestFixtures(main: MavenPublication) {
    val published = "${main.groupId}:${main.artifactId}"
    if (published == "$group:$name") return
    VARIANTS.mapNotNull(configurations::findByName).forEach {
        it.outgoing.capability("$published-test-fixtures:${main.version}")
    }
}
//endregion
