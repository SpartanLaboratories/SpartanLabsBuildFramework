// The root project has no source. It holds the project-wide API reference, one Dokka aggregate over the published
// modules that have Kotlin source, the plugin classpath that aggregate and the framework's latest release need, and a
// task for each test set that starts nested builds. Its check also runs build-logic's tests, and its integrationTest
// and nonfunctionalTest run build-logic's sets of those names.

plugins {
    base
    // Dokka and the Kotlin Gradle plugin share one plugin classloader on the root classpath. Without the Kotlin plugin
    // there, the aggregate renders every module empty.
    alias(libs.plugins.kotlin.jvm) apply false
    alias(libs.plugins.dokka)
    // The framework's latest release, which builds every module but markers-core and markers-core-commoncheck, brings
    // detekt, the validator, Dokka and the Maven publish plugin into that classloader, and every module gets the copy
    // loaded there, whatever version build-logic asks for. Each is named here from this build's own catalog too, and
    // Gradle loads the newer of the two versions.
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    alias(libs.plugins.detekt) apply false
    alias(libs.plugins.binary.compatibility.validator) apply false
    alias(libs.plugins.vanniktech.maven.publish) apply false
}

//region API reference
// Each published module with Kotlin source joins the aggregate with dokka(project(...)) here when it is added to the
// build. A module whose API dump is blank, build-jvm-library today, has no public API and renders no page of its own.
dependencies {
    dokka(project(":build-base"))
    dokka(project(":build-jvm-library"))
    dokka(project(":build-publishing"))
    dokka(project(":markers-core"))
}

dokka {
    moduleName.set("SpartanLabsBuildFramework")
    // No module version: the aggregate is for the modules of both version lines in gradle.properties, the framework's and
    // the markers'.
    moduleVersion.unsetConvention()
    dokkaPublications.configureEach { failOnWarning.set(true) }
    pluginsConfiguration.html {
        customStyleSheets.from(file("docs/dokka/styles/dokka-styles.css"))
        customAssets.from(file("docs/brand/spartan-laboratories-logo.png"))
        footerMessage.set("&copy; 2026 Spartan Laboratories")
    }
}
//endregion

//region the test sets that start nested builds
// Gradle runs a task name given without a path in every project that has the task, and fails when none has. These tasks
// keep each set's name valid while no module declares the set; a module that declares it runs its own task. The names
// are those of build-logic's TestSet, which is not on this script's classpath: RootBuildFilesGatingTest compares them.
// That test reads the list from this script's text, so a reformatted loop fails it.
listOf("integrationTest", "e2eTest", "nonfunctionalTest").forEach { setTask ->
    tasks.register(setTask) {
        group = "verification"
        description = "Runs $setTask in each module that declares the set. The root project has no tests of its own."
        doLast {
            logger.lifecycle(
                "$setTask runs in each module that declares the set: ./gradlew help --task $setTask lists them.",
            )
        }
    }
}

// A task name given at the root selects the tasks of this build's projects, never an included build's. build-logic's
// integration set, which runs the Pages workflow's assembly script and tests the init script of CI's mirror, and its
// nonfunctional set, which reads the project site's pages, are reached by the root's tasks of those names through a
// dependency, as the root check reaches build-logic's. The CI job of each set then runs it.
tasks.named("integrationTest") {
    dependsOn(gradle.includedBuild("build-logic").task(":integrationTest"))
    description = "Runs integrationTest in each module that declares the set, and build-logic's integration set. " +
        "The root project has no tests of its own."
}
tasks.named("nonfunctionalTest") {
    dependsOn(gradle.includedBuild("build-logic").task(":nonfunctionalTest"))
    description = "Runs nonfunctionalTest in each module that declares the set, and build-logic's nonfunctional set. " +
        "The root project has no tests of its own."
}
//endregion

// The root check runs build-logic's tests. dokkaGeneratePublicationHtml and the tasks above are not on check.
tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":check")) }
