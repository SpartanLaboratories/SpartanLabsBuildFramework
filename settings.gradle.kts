// The root build: every published and test module of the framework is a project of this build. The framework's latest
// release builds six of them, the four modules of the framework line and the two test modules, and the included
// build-logic gives them what no release does; markers-core and markers-core-commoncheck take their conventions from
// build-logic. This build's own plugins and dependencies resolve from Maven Central alone; build-logic's settings
// declare the repositories of its own build.

pluginManagement {
    includeBuild("build-logic")
    repositories { mavenCentral() }
}

dependencyResolutionManagement {
    // Maven Central is the only repository this build may resolve from: a repository declared in a project, which a
    // convention or module might add by habit, fails the build instead of becoming a second source of artifacts.
    repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
    repositories { mavenCentral() }
    // libs is gradle/libs.versions.toml, Gradle's default; buildLibs holds what only this repository's build needs.
    // spartan is the catalog of the framework's latest release. Its version names that release for every plugin of the
    // framework this build applies, and no other file of the build names it. .github/dependabot.yml says which of its
    // moves Dependabot makes and which are made by hand.
    versionCatalogs {
        create("buildLibs") { from(files("gradle/build.versions.toml")) }
        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.2.0") }
    }
}

rootProject.name = "SpartanLabsBuildFramework"

// Each module is a project of this build; the unit that adds a module adds its include here.
include("acceptance-tests")
include("build-base")
include("build-catalog")
include("build-jvm-library")
include("build-publishing")
include("markers-core")
include("markers-core-commoncheck")
include("test-harness")
