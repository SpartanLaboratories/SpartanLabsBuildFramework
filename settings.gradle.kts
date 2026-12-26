// The root build: every published and test module of the framework is a project of this build. test-harness and
// acceptance-tests take their JVM library conventions from the framework's latest release and their nested-build
// convention from the included build-logic; every other module's conventions come from build-logic. This build's own
// plugins and dependencies resolve from Maven Central alone; build-logic's settings declare the repositories of its own
// build.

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
        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }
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
