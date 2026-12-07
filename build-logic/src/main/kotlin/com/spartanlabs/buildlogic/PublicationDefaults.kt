package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPom
import org.gradle.api.tasks.Delete
import org.gradle.kotlin.dsl.register
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
//endregion

/**
 * Sets the organization's POM entries on this POM: the repository's URL, the inception year 2026, the Apache 2.0
 * licence, the developer `SpaSinghOut` and the SCM entries. Each module sets its own `name` and `description`.
 */
fun MavenPom.organizationDefaults() {
    url.set(RepositoryBuild.REPOSITORY_URL)
    inceptionYear.set("2026")
    licenses {
        license {
            name.set("The Apache License, Version 2.0")
            url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
            distribution.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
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
        url.set("${RepositoryBuild.REPOSITORY_URL}/")
        connection.set("scm:git:git://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git")
        developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/SpartanLabsBuildFramework.git")
    }
}

/**
 * Configures this Kotlin module's Dokka extension: the organization's stylesheet and logo, read from the root project
 * directory, and its footer, [RepositoryBuild.DOKKA_FOOTER] (each module renders its own pages, so the theme is applied
 * here as well as at the root); a warning fails every publication; an undocumented public declaration is reported in
 * every source set; every source set links the module's `src` directory to `<repository>/blob/main/<module name>/src`
 * on GitHub; and each source set's language and API version follow the Kotlin compiler options.
 *
 * Requires the Kotlin JVM plugin and Dokka to be applied, and the module's directory to sit directly under the root
 * project directory under the module's name: the source link's address is built from that name.
 *
 * @throws org.gradle.api.UnknownDomainObjectException if either plugin's extension is missing.
 */
fun Project.themeDokka() {
    val root = isolated.rootProject.projectDirectory
    val compilerOptions = extensions.getByType(KotlinJvmProjectExtension::class.java).compilerOptions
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
    // publishAllPublicationsToTestRepository, after TEST_REPOSITORY_NAME. Matched by name inside configureEach, which
    // realises no task.
    tasks.configureEach {
        if (name.startsWith("publish") && name.endsWith("ToTestRepository")) dependsOn(deleteTestRepository)
    }
    logger.info("buildframework: test repository at {} in {}", repositoryDirectory.get().asFile, path)
}
