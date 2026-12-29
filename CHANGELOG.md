# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This repository follows the
organization's [versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md):
`Major.Feature.MinorChange`, with an optional trailing letter for a bug fix.

## [Unreleased]

### Changed

- The framework's latest release now builds, checks and publishes the framework's own modules `build-base`,
  `build-jvm-library`, `build-publishing` and `build-catalog`, as it already builds `test-harness` and
  `acceptance-tests`. `build-logic` keeps `markers-core` and what no release gives a Gradle plugin module. The published
  files stay the same but for a comment in the style sheet of their API references (#79, #56).

## [1.2.0] - 2026-12-29

### Added

- `spartanBuild.testFixtures.publication` says what a module's publication does with its test fixtures, which Gradle's
  plugin `java-test-fixtures` adds. `KEPT_OUT` leaves them out. `PUBLISHED`, which is experimental and takes an opt-in,
  publishes them on purpose: they are in the API reference, compile in the explicit API mode of the module's own code
  and are found by the coordinates the module is published under. `verifyJavaFloor` and `verifyKotlinFloor` then read
  them and the libraries they bring a consumer, and `verifyNoLoggingBackend` reads those libraries. Unset, they are
  published as before. (#69)
- `verifyTestFixturesPublication`, a published-output check of the publishing plugin: it holds a module's publication to
  that setting. It is part of `check` in a module that publishes a jar, runs before every publication, and is skipped
  while the setting is unset. (#69)

## [1.1.0] - 2026-12-27

### Added

- The publishing plugin publishes two more kinds of module: a Gradle plugin written in Kotlin, with the marker of each
  plugin it declares, and a Gradle version catalog. A marker's POM takes its name and its description from the plugin's
  declaration, and from `spartanBuild.pom` where the declaration gives none. (#78)
- `spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots`, `true` by default: at a release version,
  `verifyReleasableMetadata` fails a version catalog with a `-SNAPSHOT` version in an entry. `false` turns that rule
  off. It reaches version catalogs only. (#78)
- `spartanBuild.kotlinFloor`, the Kotlin release a library promises to those who compile against it, written in full,
  such as `"2.3.0"`, with no default. With the JVM library plugin it is, while set, the default of the Kotlin language
  version and of the `kotlin-stdlib` the library publishes. (#68)
- `verifyKotlinFloor`, a published-output check of the publishing plugin: it holds a module's classes, the standard
  library its consumers compile against and what its `api` dependencies expose to `kotlinFloor`. It is part of `check`
  in a module that publishes a jar, and skipped while the setting is unset. (#68)

### Changed

- A module the publishing plugin does not publish fails with a message that names the three kinds it publishes. A module
  with `com.gradle.plugin-publish` or of two kinds fails with a message of its own, and so does a Gradle plugin module
  with a precompiled `.gradle.kts` script plugin, with `automatedPublishing` set to `false`, with no declared plugin or
  with a publication beside Gradle's own. (#78)

## [1.0.1] - 2026-12-26

### Changed

- The framework's latest release, taken from Maven Central through its published catalog as a library takes it, builds
  this repository's modules `test-harness` and `acceptance-tests`. `build-logic` builds every other module, and no
  published file changes (#23).

### Fixed

- With Gradle's isolated projects, the JVM library plugin, which fails in a project that has projects below it, now says
  why and what to do: move the library into a module of its own, or turn isolated projects off (#37).
- The Java-floor check, `verifyJavaFloor`, also checks the classes under `META-INF/versions/`, except those in the
  folder of a release above `javaFloor`, so a library whose jar or runtime classpath holds one there built for a Java
  above `javaFloor` now fails `check` where it passed (#73).
- The umbrella-jar checks, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar`, report a module listed in
  `spartanBuild.checks.umbrellaJars.modules` that has no folder under the settings directory, so a library with such a
  name now fails `check` where it passed (#63).
- CI's builds, the nested builds of the plugin tests among them, ask a mirror of Maven Central first, so Maven Central's
  HTTP 429 ("too many requests") no longer fails them (#46).
- This repository's own build fails, before any task runs, where the release of one module would release another that
  the build only uploads. No published file changes (#57).

## [1.0.0] - 2026-12-24

The framework's first release: its three plugins and its version catalog. The
[README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/README.md#applying-the-framework)
says how a library applies them.

### Added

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
  and fails, when it is applied, on a `build-base` of another framework version. It has `build-base` in compile scope,
  so a convention plugin in a library's own build logic compiles `spartanBuild { }` with this plugin's marker as its one
  dependency (#34).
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
- `markers-core` 1.0.0, the first release of the organization's markers, which have a version line of their own:
  [its changelog](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/markers-core/CHANGELOG.md#100---2026-12-24).
- The README's account of how a library applies the framework: its settings, a module's script, the root script of a
  library of several modules, a plugin the framework does not carry, the Gradle version and how releases are versioned.
  An end-to-end test builds the library it describes and every other Kotlin snippet of the README, and a gating test
  holds the versions they name to the build's.
- The repository's own build: the Gradle 9.7.1 wrapper; the two catalog files, `gradle/libs.versions.toml` and
  `gradle/build.versions.toml`; the included `build-logic` with its tests and its conventions, named `buildframework.`
  and then `kotlin-jvm`, `plugin-module`, `multiplatform-library`, `markers-line`, `common-check`, `test-sets`,
  `nested-build-tests` and `publication`; the framework and markers version lines; the root Dokka aggregate and the
  branding files; the licence, `CONTRIBUTING.md` and the README.
- `test-harness`, the unpublished TestKit harness (package `com.spartanlabs.testing.support.build`): project
  workspaces, nested builds, sample projects with a plugin source that injects the framework's plugins or resolves
  them from a file repository, readers for test reports, module metadata, POMs, resolution reports, class files and
  this repository's own files, a reader of the Kotlin blocks of a Markdown document, in-memory projects for component
  tests, and a throwaway signing key; its gating, component and deterministic tests, nonfunctional tests of its security
  controls (the environment scrub, the key kept out of the log, the refusal of external entities, the containment of a
  sample in its workspace and of a workspace's deletion, the file repositories as the only source of the groups they
  list, and the refusal of a repository declared in a project), a smoke test of a nested build on Gradle 9.7.1 with the
  JDK 21 toolchain, and nested-build tests of `build-logic`'s conventions.
- Continuous integration: `.github/workflows/ci.yml` runs the build, the API reference and the tests that start nested
  builds on every push and pull request to `main`; the root project has a task for each test set that starts nested
  builds, so a command can name a set that no module declares; a gating test checks the jobs' names, their commands and
  that every action is pinned.
- `acceptance-tests`, the framework's unpublished acceptance tests, in the sets `gating`, `e2e` and `nonfunctional`:
  their nested-build sets publish the four framework-line modules to their test repositories first and take the
  framework from those files, as a library does. They check the plugin modules' jars, classes, POMs and plugin markers
  and the published catalog; a library that applies the plugins by alias from the catalog and gets every convention,
  publishes an unsigned snapshot and a signed release with its tag in each accepted form, and is resolved by a
  consumer; the thirteen root scripts a library of two modules can and cannot have; the base plugin in two modules;
  two framework versions in one build; a library's own convention plugin; the configuration cache and isolated
  projects; and what the README shows. With them `test-harness` gains the catalog reader `CatalogToml`, the readers of a
  repository's published files and of a build's configuration-cache problems, `JarClasses.kotlinMetadataVersions`, the
  `dependencyResolutionStatements` parameter of `SampleProject.settings`, `singleProject` and `multiProject`, and the
  init script of a published plugin source.
- The project site: `website/` holds the landing page (the framework's purpose, the CI badge, the five modules with
  their plugin ids and coordinates, and links to the releases, the API reference, the repository and the README), a
  not-found page and the site's assets; `.github/workflows/pages.yml` publishes it on GitHub Pages on each push to
  `main` and on demand, with the aggregated API reference at `/api/`, the deploy permissions on the deploy job alone,
  deployments that never cancel one another, and a failure when the rendered reference is missing or has no pages for a
  module with public API. The repository's Pages source is a repository setting, set by hand outside the tree.
  `build-logic` gains an integration test set, which runs the workflow's assembly script with bash on Linux, and a
  nonfunctional one, with a test of the pages' accessibility and `ProjectSiteSecurityNonFunctionalTest`, which checks
  that the site loads no code or style from another origin (no script, stylesheet, frame, embedded object or base
  address, and no `@import` or `url(...)` in its styles), both off `check` and run by the root's tasks of those
  names; its gating tests check `pages.yml`, its assembly script line for line, and the pages' links, and its
  deterministic tests the readers and link rules those tests share.
