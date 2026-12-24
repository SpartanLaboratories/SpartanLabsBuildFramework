# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This repository follows the
organization's [versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md):
`Major.Feature.MinorChange`, with an optional trailing letter for a bug fix.

## [Unreleased]

### Added

- The repository's own build: the Gradle 9.7.1 wrapper; the two catalog files, `gradle/libs.versions.toml` and
  `gradle/build.versions.toml`; the included `build-logic` with the conventions `buildframework.kotlin-jvm`,
  `buildframework.plugin-module`, `buildframework.test-sets`, `buildframework.nested-build-tests` and
  `buildframework.publication`, and its tests; the framework and markers version lines, both at `1.0.0-SNAPSHOT`; the
  root Dokka aggregate and the branding files; the licence and `CONTRIBUTING.md`; the README's purpose paragraph and
  its Status, Building and Licence sections.
- `test-harness`, the unpublished TestKit harness (package `com.spartanlabs.testing.support.build`): project
  workspaces, nested builds, sample projects with a plugin source that injects the framework's plugins or resolves
  them from a file repository, readers for test reports, module metadata, POMs, resolution reports, class files and
  this repository's own files, in-memory projects for component tests, and a throwaway signing key; its gating,
  component and deterministic tests, nonfunctional tests of its security
  controls (the environment scrub, the key kept out of the log, the refusal of external entities, the containment of a
  sample in its workspace and of a workspace's deletion, the file repositories as the only source of the groups they
  list, and the refusal of a repository declared in a project), a smoke test of a nested build on Gradle 9.7.1 with the
  JDK 21 toolchain, and nested-build tests of `build-logic`'s conventions.
- Continuous integration: `.github/workflows/ci.yml` runs the build, the API reference and the tests that start nested
  builds on every push and pull request to `main`; the root project has a task for each test set that starts nested
  builds, so a command can name a set that no module declares; a gating test checks the jobs' names, their commands and
  that every action is pinned.
- `build-base`, the base plugin `io.github.spartanlaboratories.build.base` (package `com.spartanlabs.build`): the
  settings `spartanBuild` with their defaults; the JDK toolchain; detekt, which comes with the module's Kotlin plugin,
  reads the framework's configuration under the library's own and has the type-resolving analysis of each JVM
  compilation on `check`; and, for the plugins that bring a Kotlin target, a task per named test set, the test
  dependencies and the framework's version, behind the opt-in marker `ExperimentalSpartanBuildApi`; and the DSL marker
  `SpartanBuildDsl`, on the settings and on a type, so that inside a block a script reaches no setting of the blocks
  around it.
- `build-jvm-library`, the JVM library plugin `io.github.spartanlaboratories.build.jvm-library` (package
  `com.spartanlabs.build.jvm`): it applies the base plugin, `java-library`, the Kotlin JVM plugin and the
  binary-compatibility validator; compiles Kotlin and Java for the Java floor of `spartanBuild`, and Kotlin at its
  language and API version, in explicit API mode; has `apiDump` and `apiCheck`, with dumps in `api/` that leave out what
  carries the library's own opt-in marker; gives the `test` source set the named test sets and the test dependencies;
  and fails, when it is applied, on a `build-base` of another framework version.
- `build-publishing`, the publishing plugin `io.github.spartanlaboratories.build.publishing` (package
  `com.spartanlabs.build.publishing`): it applies the base plugin, Dokka 2.3.1 and the Maven publish plugin's base; adds
  the blocks `repository`, `pom`, `apiDocs` and `checks` to `spartanBuild`; publishes a Kotlin/JVM library to Maven
  Central with its POM, its sources jar and its API reference as the javadoc jar, every publication signed, and
  releases it only with `publishAndReleaseToMavenCentral`; has Dokka fail on a warning, report undocumented
  declarations, read the sources at the library's Kotlin versions and link them to GitHub; has `check` generate the POM
  and the API reference; and fails on a module that is not a Kotlin/JVM library, on a `build-base` of another framework
  version, and on a build that could release the library otherwise.
- The published-output checks of `build-publishing`, on every Kotlin/JVM module with the publishing plugin:
  `verifyJavaFloor` holds the library's jar, its runtime classpath and its module metadata to `spartanBuild.javaFloor`
  and refuses a floor below 11; `verifyNoLoggingBackend` fails on a logging backend on the runtime classpath;
  `verifyReleasableMetadata` checks the module metadata's version, its `-SNAPSHOT` dependencies at a release version,
  the library's `strictly` pins and the release tag of the Gradle property `spartanBuild.releaseTag`; and
  `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` check that an umbrella's sources jar and javadoc jar hold
  what its modules have. Their settings are the blocks `loggingBackend`, `releaseMetadata` and `umbrellaJars` of
  `spartanBuild.checks`. `check` runs the Java-floor, release-metadata and logging-backend checks by default, and the
  umbrella checks once `umbrellaJars.modules` names a module; every publication runs the release-metadata check first;
  and a check whose inputs have not changed does not run again, and its result can come from Gradle's build cache.
- `build-catalog`, the framework's version catalog (`io.github.spartanlaboratories:build-catalog`, `toml` packaging, no
  jars): it publishes `gradle/libs.versions.toml`, the versions the conventions use, with the three plugins of the
  framework added at the build's version under the aliases `build-base`, `build-jvm-library` and `build-publishing`, so
  a library takes the carried tools' versions and the framework's plugins from one pin; its tests pin the plugin entries
  and the alias set, every alias name being part of the framework's API from `1.0.0`.
- `acceptance-tests`, the framework's unpublished acceptance tests, in the sets `gating`, `e2e` and `nonfunctional`:
  their nested-build sets publish the four framework-line modules to their test repositories first and take the
  framework from those files, as a library does. They check the plugin modules' jars, classes, POMs and plugin markers
  and the published catalog; a library that applies the plugins by alias from the catalog and gets every convention,
  publishes an unsigned snapshot and a signed release with its tag in each accepted form, and is resolved by a
  consumer; the thirteen root scripts a library of two modules can and cannot have; the base plugin in two modules;
  two framework versions in one build; a library's own convention plugin; and the configuration cache and isolated
  projects. With them `test-harness` gains the catalog reader `CatalogToml`, the readers of a repository's published
  files and of a build's configuration-cache problems, `JarClasses.kotlinMetadataVersions`, and the
  `dependencyResolutionStatements` parameter of `SampleProject.settings`, `singleProject` and `multiProject`.
- The project site: `website/` holds the landing page (the framework's purpose and pre-release state, the CI badge, the
  five modules with their planned plugin ids and coordinates, and links to the API reference, the repository and the
  README), a not-found page and the site's assets; `.github/workflows/pages.yml` publishes it on GitHub Pages on each push
  to `main` and on demand, with the aggregated API reference at `/api/`, the deploy permissions on the deploy job alone,
  deployments that never cancel one another, and a failure when the rendered reference is missing or has no pages for a
  module with public API. The repository's Pages source is a repository setting, set by hand outside the tree.
  `build-logic` gains an integration test set, which runs the workflow's assembly script with bash on Linux, and a
  nonfunctional one, with a test of the pages' accessibility and `ProjectSiteSecurityNonFunctionalTest`, which checks
  that the site loads no code or style from another origin (no script, stylesheet, frame, embedded object or base
  address, and no `@import` or `url(...)` in its styles), both off `check` and run by the root's tasks of those
  names; its gating tests check `pages.yml`, its assembly script line for line, and the pages' links, and its
  deterministic tests the readers and link rules those tests share.

### Changed

- The Spartan Laboratories logo, on the project site and the API reference, is the redrawn one.

### Fixed

- The `API docs (Dokka)` job no longer fails on the first request for a plugin version that no cache holds when Maven
  Central answers it with a failure that clears within 30 seconds: `gradle.properties` sets Gradle's retries of a
  failing repository to 5 tries from 2 seconds, where they were 3 from 1.
- The integration tests of `build-publishing` that observe which tasks a sample build creates,
  `BuildFeaturesIntegrationTest` and `ReleaseIntegrationTest`, no longer fail at times: they read a file that the
  sample's script writes when Gradle creates a task, where they read a line the script printed, which Gradle's compiler
  of Kotlin scripts can keep out of the build's output.
- A publication to a module's `test` repository alone is no longer signed, at any version, whatever signing key the
  machine holds (#32): the tests' publications were signed with the developer's own key at a snapshot version and failed
  without one at a release version. A publication anywhere else, to Maven local or Maven Central, is signed as before,
  its copies in the `test` repository included when both are in one build.
- The POMs of the framework's own modules and plugin markers state an SCM connection over `https`, where they stated a
  `git://` address that GitHub no longer serves, and the licence as `Apache-2.0`, with the `https` address of its text
  and `repo` as its distribution (#33).
- `build-jvm-library` publishes `build-base` in compile scope, so a convention plugin in a library's own build logic
  compiles `spartanBuild { }` with the JVM library plugin's marker as its one dependency (#34).
- An upload of the repository's own modules to Maven Central no longer releases them when the Gradle property
  `mavenCentralAutomaticPublishing` or `SONATYPE_AUTOMATIC_RELEASE` is `true` (#36).
