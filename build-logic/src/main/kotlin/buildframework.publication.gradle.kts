//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.addTestRepository
import com.spartanlabs.buildlogic.leaveTestPublicationsUnsigned
import com.spartanlabs.buildlogic.organizationDefaults
import com.spartanlabs.buildlogic.themeDokka
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.GradlePlugin
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.SourcesJar
import com.vanniktech.maven.publish.VersionCatalog
//endregion

// The convention of a published module: the publishing plugin's base plugin with every choice explicit, so the result
// does not depend on the order in which the module's kind plugin and this convention are applied; Maven Central with
// signing; the organization's POM; the coordinates at the module's group, name and version; Dokka with the
// organization's theme for a Gradle plugin module written in Kotlin; and the `test` file repository the tests resolve
// from, whose publications are left unsigned in a build that publishes nowhere else. Each module sets its own POM name
// and description. A module on another version line sets `version` before applying this convention.
// A release needs, never committed: the Central credentials and a signing key, as Gradle properties.

plugins {
    id("com.vanniktech.maven.publish.base")
}

//region publication
mavenPublishing {
    publishToMavenCentral()
    // The plugin requires a signature only off -SNAPSHOT.
    signAllPublications()
    // Read once, now: a version set later is not published.
    coordinates(project.group.toString(), project.name, project.version.toString())
    pom { organizationDefaults() }
}

// The platform follows the module's kind plugin, whenever it is applied. A module with neither plugin has no
// publication.
plugins.withId("java-gradle-plugin") {
    mavenPublishing.configure(GradlePlugin(JavadocJar.Dokka(RepositoryBuild.DOKKA_PUBLICATION_TASK), SourcesJar.Sources()))
    logger.info("buildframework: publication platform GradlePlugin in {}", path)
}
plugins.withId("version-catalog") {
    mavenPublishing.configure(VersionCatalog())
    logger.info("buildframework: publication platform VersionCatalog in {}", path)
}
//endregion

//region API documentation
// A Gradle plugin module renders its own API reference, which is also its javadoc jar. Dokka goes only to a module that
// applies both java-gradle-plugin and the Kotlin JVM plugin, whichever is applied first: a module that publishes no
// javadoc jar, such as a catalog module that applies the Kotlin plugin for its tests, renders nothing.
plugins.withId("java-gradle-plugin") {
    plugins.withId("org.jetbrains.kotlin.jvm") {
        pluginManager.apply("org.jetbrains.dokka")
        themeDokka()
        logger.info("buildframework: Dokka applied and themed in {}", path)
    }
}
//endregion

//region test repository
addTestRepository()
// After the signing above and the test repository: the rule skips the Sign tasks signAllPublications() made in a build
// whose publish tasks all end in the test repository's name.
leaveTestPublicationsUnsigned()
//endregion
