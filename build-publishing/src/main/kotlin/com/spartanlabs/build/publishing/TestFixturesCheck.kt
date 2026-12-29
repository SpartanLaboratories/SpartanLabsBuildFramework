package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.gradle.api.publish.maven.tasks.AbstractPublishToMaven
import org.gradle.language.base.plugins.LifecycleBasePlugin
//endregion

/**
 * Registers the test-fixtures check. In a module that publishes a jar it joins `check` and runs before every
 * publication, a plugin marker's included; in one that publishes none it does neither. It is skipped while the setting
 * is unset and in a module that publishes no jar, and then builds none of its inputs. The setting is not read here.
 *
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 * @param metadata the published metadata of the module.
 * @param publishesJar whether the module's kind publishes a jar.
 */
internal fun Project.registerTestFixturesCheck(
    publication: Provider<TestFixturesPublication>,
    metadata: PublishedMetadata,
    publishesJar: Provider<Boolean>,
) {
    // Whether the setting has a value, whichever of the two it is: the check runs for both.
    val on = publishesJar.zip(publication.map { true }.orElse(false)) { jar, set -> jar && set }
    val moduleMetadata = elementsWhen(on, metadata.moduleMetadata)
    val check = tasks.register(VERIFY_TEST_FIXTURES_PUBLICATION, VerifyTestFixturesPublication::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the module's publication does with its test fixtures what " +
            "spartanBuild.testFixtures.publication says."
        task.publication.set(publication)
        task.moduleMetadata.from(moduleMetadata)
        task.report.set(
            layout.buildDirectory.file("reports/test-fixtures-publication/$VERIFY_TEST_FIXTURES_PUBLICATION.txt"),
        )
        task.onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }
        task.onlyIf("spartanBuild.testFixtures.publication is set") { publication.isPresent }
    }
    tasks.named(LifecycleBasePlugin.CHECK_TASK_NAME) { task -> task.dependsOn(whenOn(publishesJar, check)) }
    tasks.withType(AbstractPublishToMaven::class.java).configureEach { it.dependsOn(whenOn(publishesJar, check)) }
    logger.info(
        "spartanBuild: registered {} in {}; in a module that publishes a jar it joins check and runs before every " +
            "publication",
        VERIFY_TEST_FIXTURES_PUBLICATION,
        path,
    )
}
