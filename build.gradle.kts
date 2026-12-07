// The root project has no source. It holds the project-wide API reference, one Dokka aggregate over the published
// Kotlin modules, and the plugin classpath that aggregate needs; its check also runs build-logic's.

plugins {
    base
    // Dokka and the Kotlin Gradle plugin share one plugin classloader on the root classpath. Without the Kotlin plugin
    // there, the aggregate renders every module empty.
    alias(libs.plugins.kotlin.jvm) apply false
    alias(libs.plugins.dokka)
}

//region API reference
// Each published Kotlin module joins the aggregate with dokka(project(...)) here when it is added to the build.
dokka {
    moduleName.set("SpartanLabsBuildFramework")
    // No module version: the aggregate spans the framework line and the markers line.
    moduleVersion.unsetConvention()
    dokkaPublications.configureEach { failOnWarning.set(true) }
    pluginsConfiguration.html {
        customStyleSheets.from(file("docs/dokka/styles/dokka-styles.css"))
        customAssets.from(file("docs/brand/spartan-laboratories-logo.png"))
        footerMessage.set("&copy; 2026 Spartan Laboratories")
    }
}
//endregion

// The root check runs build-logic's tests. dokkaGeneratePublicationHtml is not on check.
tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":check")) }
