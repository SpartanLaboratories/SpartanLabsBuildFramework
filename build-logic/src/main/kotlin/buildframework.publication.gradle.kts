//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.addTestRepository
import com.spartanlabs.buildlogic.dependOnJvmPublication
import com.spartanlabs.buildlogic.leaveTestPublicationsUnsigned
import com.spartanlabs.buildlogic.organizationDefaults
import com.spartanlabs.buildlogic.refuseReleasingUpload
import com.spartanlabs.buildlogic.themeDokka
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.DeploymentValidation
import com.vanniktech.maven.publish.GradlePlugin
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinMultiplatform
import com.vanniktech.maven.publish.SourcesJar
import com.vanniktech.maven.publish.VersionCatalog
//endregion

// The convention of a published module: the publishing plugin's base plugin with every choice explicit, so the result
// does not depend on the order in which the module's kind plugin and this convention are applied; Maven Central with
// signing; the organization's POM; the coordinates at the module's group, name and version; Dokka with the
// organization's theme for a Gradle plugin module written in Kotlin and for a Kotlin Multiplatform library, whose root
// POM depends on its JVM artifact; and the `test` file repository the tests resolve from, whose publications are left
// unsigned in a build that publishes nowhere else. Each module sets its own POM name and description. A module on
// another version line sets `version` before applying this convention, as `buildframework.markers-line` does.
// An upload to Maven Central releases nothing; `publishAndReleaseToMavenCentral` releases.
// A build that releases another module and only uploads this one fails before any of its tasks runs.
// The release is the irreversible step: a version released to Maven Central cannot be changed or uploaded again.
// Security-sensitive: a release needs the Central credentials and a signing key, both as Gradle properties and never
// committed.

plugins {
    id("com.vanniktech.maven.publish.base")
}

//region publication
mavenPublishing {
    // With automatic release off, an upload releases nothing; `VALIDATED` makes a release wait for Maven Central's
    // validation of the upload. Both arguments are given, so that no Gradle property of the Maven publish plugin
    // chooses them.
    // A release uploads once, after the build's tasks, and nothing is uploaded where a task fails. It then waits for
    // the validation for as long as `SONATYPE_CLOSE_TIMEOUT_SECONDS` in the root gradle.properties says.
    publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)
    // The plugin requires a signature only off -SNAPSHOT.
    signAllPublications()
    // Read once, now: a version set later is not published.
    coordinates(project.group.toString(), project.name, project.version.toString())
    pom { organizationDefaults() }
}
refuseReleasingUpload()

// The platform follows the module's kind plugin, whenever it is applied. A module with none of these plugins has
// no publication.
plugins.withId("java-gradle-plugin") {
    mavenPublishing.configure(GradlePlugin(JavadocJar.Dokka(RepositoryBuild.DOKKA_PUBLICATION_TASK), SourcesJar.Sources()))
    logger.info("buildframework: publication platform GradlePlugin in {}", path)
}
plugins.withId("version-catalog") {
    mavenPublishing.configure(VersionCatalog())
    logger.info("buildframework: publication platform VersionCatalog in {}", path)
}
// A multiplatform library renders its own API reference, which is its javadoc jar, so Dokka is applied with the kind.
// Its root POM is rewritten to depend on the JVM artifact, for a consumer that reads only POMs.
plugins.withId("org.jetbrains.kotlin.multiplatform") {
    pluginManager.apply("org.jetbrains.dokka")
    themeDokka()
    mavenPublishing.configure(KotlinMultiplatform(JavadocJar.Dokka(RepositoryBuild.DOKKA_PUBLICATION_TASK), SourcesJar.Sources()))
    dependOnJvmPublication()
    logger.info("buildframework: publication platform KotlinMultiplatform in {}", path)
}
//endregion

//region API documentation
// A Gradle plugin module renders its own API reference, which is also its javadoc jar. Among the modules with the Kotlin
// JVM plugin, Dokka goes only to one that applies java-gradle-plugin too, whichever is applied first: a module that
// publishes no javadoc jar, such as a catalog module that applies the Kotlin plugin for its tests, renders nothing. A
// multiplatform library gets Dokka with its kind, above.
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
