// The included, unpublished build of this repository's own conventions. It sets no group, so no included build carries
// the framework's coordinates.

pluginManagement {
    // kotlin-dsl is served by the Gradle Plugin Portal alone, not by Maven Central.
    repositories { gradlePluginPortal() }
}

dependencyResolutionManagement {
    repositories { mavenCentral() }
    // The repository's two catalog files: the conventions' versions reach them through this build, never through a
    // catalog on the project they are applied to.
    versionCatalogs {
        create("libs") { from(files("../gradle/libs.versions.toml")) }
        create("buildLibs") { from(files("../gradle/build.versions.toml")) }
    }
}

rootProject.name = "build-logic"
