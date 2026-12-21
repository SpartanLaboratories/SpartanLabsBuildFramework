# Plan: the published version catalog

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#10][i10], "The published version catalog", unit 8 of the twelve
  in the design of [#1][i1] ("JVM build framework: convention plugins, version catalog and the organization's markers").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 8, slug `version-catalog` (section 11, row 8; the design
  in [section 6.2](../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog), with sections
  [5](../architecture.md#5-the-repositorys-layout) (the layout),
  [6.1](../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files) (the repository build and
  its conventions), [6.9](../architecture.md#69-the-acceptance-tests-acceptance-tests) (the acceptance tests that import
  the catalog by its coordinates), [7.1](../architecture.md#71-in-this-repository) and
  [7.3](../architecture.md#73-where-each-plugin-gets-tested) (the interactions and where each part is tested),
  [9](../architecture.md#9-extension-and-stability) (extension and stability) and
  [11](../architecture.md#11-decomposition) (decomposition) of the same file). What the landed units hand this one is in
  section 4 of each of their `consequences.md`, from [`../3-repository-build/`](../3-repository-build/consequences.md#4-sibling-units)
  to [`../9-published-output-checks/`](../9-published-output-checks/consequences.md#4-sibling-units); what the later
  units take from this one is in [`../consequences.md`](../consequences.md#6-sibling-units) section 6. The research this
  plan rests on is in [`research/`](research/README.md).
- **Branch:** `feat/issue-10-published-version-catalog`, cut from `main` at `310b65f`. This plan document is committed with
  the work it describes.
- **What this plans:** the module `build-catalog`, which publishes `gradle/libs.versions.toml` as a Gradle version catalog
  with the framework's three plugins added at the build's version under the aliases `build-base`, `build-jvm-library` and
  `build-publishing`; the tests in the module that pin its plugin entries and its alias set; and the one change to
  `build-logic`'s publication convention that the module needs, Dokka only where a javadoc jar renders.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT` (the release is a
  later unit's, [#14][i14]).

## 1. Requirements

1. **The module.** `build-catalog` is a project of the root build with the coordinates
   `io.github.spartanlaboratories:build-catalog:<framework version>`. It publishes one publication, `maven`, from the
   `versionCatalog` component: the `.toml` file, a POM with `toml` packaging, a name, a description and no dependencies, and
   module metadata with one variant, `versionCatalogElements`; signed off `-SNAPSHOT`; no jar, no sources jar, no javadoc
   jar. It has no main source ([5.1](#51-the-module-and-its-publication)).
2. **The published file.** The catalog holds every entry of `gradle/libs.versions.toml` with the values the file gives, and
   the framework's three plugins, each `{id = "<id>", version = "<framework version>" }`, under the aliases `build-base`,
   `build-jvm-library` and `build-publishing`. Its `[versions]` table holds the file's seven versions and no other; it has
   no `[bundles]` table ([5.2](#52-the-three-plugins-in-the-catalog), [5.3](#53-what-gradle-publishes)).
3. **A clash of aliases fails the build.** An alias of the three that the file also writes fails a test of the module, in
   any table and in any spelling. Gradle itself only warns and lets the file's entry replace the one added in code
   ([5.2](#52-the-three-plugins-in-the-catalog)).
4. **Tests pin the contract,** in the module itself, in Kotlin, in named sets: the three plugin entries; the alias set of each
   table as literal lists; every source entry present with its values and nothing else; the three ids equal to the ids the
   plugin modules declare; the POM and the module metadata; the module's test-set folders. They compare parsed entries,
   never text, read the module's own generated files and start no nested build ([5.4](#54-the-modules-tests)).
5. **Dokka only where a javadoc jar renders.** `buildframework.publication` applies Dokka and its theme to a module that
   applies both `java-gradle-plugin` and the Kotlin JVM plugin, in either order, and to no other. The three plugin modules
   keep their API reference unchanged; the catalog module gets none ([5.5](#55-dokka-only-where-a-javadoc-jar-renders)).
6. **Configuration cache and isolated projects.** The build keeps the cache on. The file reaches the catalog through the
   isolated-projects view of the root directory, and an edit of the file reruns the generation
   ([5.1](#51-the-module-and-its-publication), [A2](#3-assumptions), [A4](#3-assumptions)).
7. **Stability.** From `1.0.0` the alias names and the coordinates are Stable Core; the versions the entries hold are not
   promised. The tests of requirement 4 are what holds the alias names ([5.7](#57-stability-tiers)).
8. **Tests in their sets** ([9](#9-test-plan)), and no run of a test suite that belongs only to a module this unit leaves
   untouched.
9. **The README, the CHANGELOG and CONTRIBUTING** say what is now true ([8](#8-documentation-impact)).
10. **Neither version line moves** and the repository builds with its tests green.

Out of scope: [4](#4-non-goals) lists what other units and issues own.

### How the acceptance criteria of the issue are met

| # | Criterion | Met by |
|---|---|---|
| 1 | `build-catalog` publishes `gradle/libs.versions.toml` as a version catalog, with the three plugins at the build's version under the aliases `build-base`, `build-jvm-library` and `build-publishing`. | [5.1](#51-the-module-and-its-publication) to [5.3](#53-what-gradle-publishes); `build-catalog/build.gradle.kts`; `CatalogPluginsGatingTest` (the three entries), `CatalogPublicationGatingTest` (the POM and the module metadata); stages `module` and `catalog-tests` |
| 2 | Tests pin the catalog's plugin entries and its alias set. | [5.4](#54-the-modules-tests); `CatalogPluginsGatingTest`, `CatalogAliasesGatingTest`, `CatalogContentGatingTest`, `CatalogTomlDeterministicTest`; stages `reader` and `catalog-tests` |
| 3 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`. | Stage `verification` in [13](#13-sequencing-and-follow-ups); [11](#11-version-control): `gradle.properties` is not touched |
| 4 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]`. | [8](#8-documentation-impact); stage `prose` |

## 2. Current state

**Baseline.** `main` at `310b65f`: the projects `build-base`, `build-jvm-library`, `build-publishing` and `test-harness`
(`settings.gradle.kts:23-27`) and the included build `build-logic`. No build was run for this plan: what it says of the
repository is read from the code, and what it says of Gradle, the Maven publish plugin and Dokka is the research's, each
claim of which is tied to a source at a pinned tag ([`research/README.md`](research/README.md#verification-results)).

**Where the unit plugs in.**

- **The file.** `gradle/libs.versions.toml` names itself the source of the published catalog (`:1-3`). It holds seven
  versions, five plugin aliases (`kotlin-jvm`, `dokka`, `detekt`, `binary-compatibility-validator`,
  `vanniktech-maven-publish`) and three library aliases (`junit-bom`, `kotlin-test-junit5`, `logback-classic`), each
  entry on one line, a library written `{ module = "group:name", version.ref = "…" }`. It holds none of the framework's
  own plugins, whose version is the build's own. `build-logic`'s `CatalogsGatingTest` pins the file's five plugin aliases
  and three library aliases
  (`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt`).
- **The version line.** `gradle.properties:6` sets `version=1.0.0-SNAPSHOT` for every project, and `:2` the group; the
  comment at `:4-5` names `build-catalog` among the four modules of the framework line, and `CONTRIBUTING.md:165-166`
  says the same. No module's script sets a version of its own.
- **The publication convention.** `build-logic/src/main/kotlin/buildframework.publication.gradle.kts`:
  - it applies the Maven publish plugin's base plugin and calls `coordinates(project.group, project.name,
    project.version)` once, when it is applied (`:28-35`);
  - it picks the platform by the kind plugin, whenever that is applied: `GradlePlugin(JavadocJar.Dokka(…),
    SourcesJar.Sources())` for `java-gradle-plugin` (`:39-42`) and `VersionCatalog()` for `version-catalog` (`:43-46`);
  - it applies `org.jetbrains.dokka` and `themeDokka()` to every module that applies the Kotlin JVM plugin (`:49-56`);
  - it adds the `test` file repository (`:58-60`).

  A module that applies `version-catalog` and the convention gets the one publication `maven` with a signing task, the
  test repository, no Dokka and no jar tasks; `PublicationConventionComponentTest` pins this for a catalog module that
  applies no Kotlin plugin (`catalog - …`, `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:115-169`).
  The tests of that class find the publication and its tasks without evaluating the project, so
  `generatePomFileForMavenPublication` and `generateMetadataFileForMavenPublication` exist when a module's script runs.
- **No module applies `version-catalog` today, and no Kotlin/JVM module applies the publication convention without
  `java-gradle-plugin`.** The three published modules are Gradle plugin modules (`build-base/build.gradle.kts:11-16` and
  its two siblings); `test-harness` applies no publication convention and is not in the Dokka aggregate. So the Dokka
  hook at `:51-55` has only ever run for a plugin module, and a catalog module that applies the Kotlin plugin for its tests
  would be the first Kotlin module without `java-gradle-plugin` to reach it.
- **The test conventions.** `buildframework.kotlin-jvm` applies the Kotlin JVM plugin on the JDK 21 toolchain with the
  standard library on `implementation`; `buildframework.test-sets` applies `java`, the `testSets` extension (one `Test`
  task per declared set, each failing on an empty run, and `test` narrowed to the declared sets that start no nested
  build) and JUnit 5 with `kotlin.test`. A module that applies neither detekt, explicit API mode nor the API check adds
  none of them: `buildframework.plugin-module` brings those.
- **The model of the module's test wiring** is `build-base/build.gradle.kts:84-100`: the system property
  `buildframework.repository.dir`, the files the gating tests read and the task that generates the POM as inputs of
  `gatingTest` and `test` with relative path sensitivity, and the test-set folders as a directory input that does not
  ignore empty folders. The regions "the files the gating tests read" of `build-jvm-library/build.gradle.kts` and
  `build-publishing/build.gradle.kts` repeat it.
- **The model of the readers** is `build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/CatalogFile.kt`,
  a line reader of the file's tables that throws on a malformed line and is not tested on its own, and
  `RepositoryFiles.kt` beside it. The harness has the readers of the generated files:
  `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/RepositoryFiles.kt` (`REPOSITORY_PROPERTY`,
  `repositoryDirectory`, `catalogVersion`), `PomFile.kt` (`PomFile.parse(Path): Result<PomFile>`) and `ModuleMetadata.kt`
  (`ModuleMetadata.parse(Path): Result<ModuleMetadata>`).
- **The plugin ids.** Each plugin module declares its id in its `gradlePlugin` block:
  `build-base/build.gradle.kts:21`, `build-jvm-library/build.gradle.kts:20` and `build-publishing/build.gradle.kts:20`.
- **Why the framework's own publishing plugin does not publish the catalog.** The architecture's layout section says the
  catalog "has no Kotlin plugin, which the publishing plugin rejects" ([5](../architecture.md#5-the-repositorys-layout)).
  The module this unit adds applies the Kotlin JVM plugin for its tests, so that sentence no longer describes it; the
  conclusion stands for another reason. The publishing plugin publishes Kotlin/JVM libraries and refuses a module that
  applies `version-catalog` (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:14`;
  README lines 287 to 289), whatever else the module applies. The catalog is published by this repository's own
  convention, as the plugin modules are.
- **The README, the CHANGELOG and CONTRIBUTING** have no part for the catalog. The README has a section for each plugin
  (`README.md:11`, `:53`, `:138`) and a Building section (`:293-306`); `CHANGELOG.md` has its `## [Unreleased]` at `:9`;
  CONTRIBUTING names the commit scopes at `:158-161`, the conventions at `:70-76` and the harness rules at `:122-150`.
- **The state board** `docs/dashboards/` draws `build-catalog` as planned (`docs/dashboards/systems.json:22`).

**Outside-world facts this unit rests on.** Each is read from source or the manual at the version named and is in the
research; none was run in this repository.

- **A project's `catalog { versionCatalog { … } }` block is the catalog builder, which mixes the import of a file with
  entries added in code.** `from(files(…))` only records the import; the file is read, and its entries added, when the
  catalog's model is first read, which is after every entry added in code. Under one alias a plugin, library or bundle of
  the file replaces the entry added in code, with a warning in the log; a version added in code stays and the file's is
  dropped without a word. Gradle fails on neither
  ([`catalog-generation.md`](research/catalog-generation.md), sections 3.1 and 3.2; Gradle 9.7.1).
- **The published file is Gradle's own rendering of the catalog, not a copy of the source.** A three-line header; `[metadata]`
  with `format.version`; then `[versions]`, `[libraries]`, `[bundles]` and `[plugins]` in that order, each left out when
  empty; entries sorted by alias with `_` and `.` written as `-`; a library as `{group = "…", name = "…", version.ref =
  "…" }`; a plugin as `{id = "…", version.ref = "…" }`, or `{id = "…", version = "…" }` when the version is given in code;
  the source's comments and blank lines dropped; `\n` line ends, UTF-8
  ([`catalog-generation.md`](research/catalog-generation.md), section 3.4, with the worked example of the file as it stands
  plus the three plugins). Ktor, Micronaut and Kotlin Wrappers publish files of this form.
- **The file is written to the module's `build/version-catalog/libs.versions.toml` and is the publication's artifact.** The
  task's one input is the catalog's model; the source file reaches the configuration cache's inputs as a file opened while
  the build is configured ([`catalog-generation.md`](research/catalog-generation.md), sections 3.3 and 3.5).
- **`configure(VersionCatalog())` of `com.vanniktech.maven.publish` 0.37.0** makes one publication, `maven`, from the
  `versionCatalog` component, with no javadoc jar and no sources jar. `java` and the Kotlin JVM plugin applied beside
  `version-catalog` change nothing in it: the `java` component is another component that nothing adds to the publication,
  and the base plugin reacts to the Kotlin plugin only with a check of its minimum version. Only
  `configureBasedOnAppliedPlugins()`, which the convention never calls, would pick `KotlinJvm` before `version-catalog`
  ([`catalog-module-tests.md`](research/catalog-module-tests.md), sections 3.1 to 3.3).
- **The module gains the JVM lifecycle and one harmless artifact:** `compileKotlin` and `compileJava` have no source, `jar`
  builds an empty jar on `assemble` which no publication includes and no signing task covers, and the test tasks run on
  `check` ([`catalog-module-tests.md`](research/catalog-module-tests.md), section 3.4).
- **Under isolated projects another project may not reach this module's tasks or build directory,** so the module's tests
  live in the module ([`catalog-module-tests.md`](research/catalog-module-tests.md), sections 3.5 and 4).
- **The publishing plugin's javadoc jar finds the Dokka task by name inside the registration of the jar task** (`JavadocJar.kt`
  at 0.37.0), so a plugin module's javadoc jar finds it whichever order its plugins are applied in
  ([`catalog-module-tests.md`](research/catalog-module-tests.md), section 3.6 and the verification results).

**What the landed units hand this one.**

- **`repository-build` ([#3][i3]):** the version-catalog platform of `buildframework.publication`, and
  `gradle/libs.versions.toml` as the published catalog's source, the second catalog file never published.
- **`test-harness` ([#4][i4]):** the readers above, and `api(gradleTestKit())`, which puts Gradle's own Kotlin standard
  library 2.4.0 beside the module's on a dependent's test classpath, so a module whose tests depend on it compiles them at
  API version 2.4 (`CONTRIBUTING.md:136`).
- **`ci` ([#5][i5]):** the catalog's tests start no nested build, so they run in the first job, whose `./gradlew build`
  reaches the module with no workflow change.
- **`base-plugin` ([#6][i6]), `jvm-library-plugin` ([#7][i7]), `publishing-plugin` ([#8][i8]), `publication-checks`
  ([#9][i9]):** the three plugin ids, the file unchanged, Dokka 2.3.1 in the file this module publishes, and nothing else.

## 3. Assumptions

| # | Assumption | What changes if it is false |
|---|---|---|
| A1 | Gradle 9.7.1 replaces a code entry with the file's entry of the same alias, with a warning and no failure, for a plugin in a project's `catalog` block. Read from the builder's source and Gradle's own test of the settings form; not run for a project. | Nothing in the module: the test of requirement 3 fails on an alias clash whichever side Gradle favours, and on a Gradle that fails the build the test is redundant. Only the comment in the script, which names the behaviour, is corrected. |
| A2 | An edit of `gradle/libs.versions.toml` reruns `generateCatalogAsToml` with the configuration cache on, because the file is opened while the model is built and the cache fingerprints it. Derived from the source; stage `verification` runs it by hand ([9](#9-test-plan)). | The task gets the file as a declared input in the module's script (`tasks.named("generateCatalogAsToml") { inputs.file(…) }`, at the path the catalog block uses), so an edit reruns it; the rest of the design stands. |
| A3 | `java` and the Kotlin JVM plugin beside `version-catalog` leave the publication as the catalog alone: one publication, `toml` packaging, no dependencies, one variant, no jar. Read from the plugins' source; no upstream test covers the combination and none was run. The module's own publication tests are the check. | A POM test or the module-metadata test fails at the first run. The module's script or the convention then keeps the extra component, variant or dependency out; if the combination cannot be kept clean, the Kotlin plugin leaves the module and its tests move to Java, which `buildframework.test-sets` already supports through `java`. |
| A4 | `from(files(isolated.rootProject.projectDirectory.file("gradle/libs.versions.toml")))` is safe under `-Dorg.gradle.unsafe.isolated-projects=true`: it reads the isolated view of the root's directory and no other project's state, as `build-base/build.gradle.kts:88` and `buildframework.plugin-module` already do. The build does not turn isolated projects on, and the form was not run under it. | The path is written `layout.settingsDirectory.file("gradle/libs.versions.toml")`, which names the same directory and needs no other project; nothing else changes. |
| A5 | A module compiled for Java 21 resolves the harness's Java 17 variant, and its tests compile at Kotlin API version 2.4 with Gradle's Kotlin 2.4.0 standard library beside the module's 2.5.0. The harness is compiled for Java 17 so that a plugin module's tests can depend on it; no module of the build at Java 21 depends on it yet. | The module's Kotlin `jvmTarget` and Java compatibility are set to 17, as `test-harness/build.gradle.kts` sets them for itself. |
| A6 | The generated file is the worked example of [`catalog-generation.md`](research/catalog-generation.md) section 3.4 (derived from Gradle's writer, not produced by a build). | Only the parse rules of the reader and the pinned order of the tables change: the tests compare parsed entries, and a spelling the reader does not know fails the parse with its line number, so the first run shows it. |
| A7 | The `.module` lists the catalog's one file by a name that ends in `.toml` (Ktor's lists `<artifactId>-<version>.toml`). | The test asserts the one file by the name the first run shows; it asserts only the extension and the count until then. |
| A8 | Gradle 9.9.x writes the same form as 9.7.1 (the writer, the task and the model are unchanged in 9.9.4) and keeps the file-wins order. | The tests run on the wrapper's Gradle, so a move of the wrapper that changes either fails the tests of requirements 2 and 3 at the move, which is where it belongs. |

## 4. Non-goals

- **The tests that tie a plugin module to the file.** That each plugin module's runtime classpath holds the file's version of
  every plugin it carries and that its generated constants equal the file belong to each plugin's own unit; `build-base` and
  its siblings already carry them (`PublishedPluginGatingTest`, `BuildVersionsGatingTest`). This module reads the three
  plugin modules' scripts for one fact only: their plugin ids.
- **The catalog as a library imports it, and Maven Central.** Importing the catalog by its coordinates, resolving its
  accessors in a library's `plugins {}` block and a publication that a consumer resolves belong to the acceptance tests
  ([#12][i12]); Central meets the catalog first at the first release ([#14][i14]), as the design's assumption A11 says.
  Central takes no `-SNAPSHOT`, so nothing here uploads.
- **The README's account of how a library applies the framework:** the settings' repositories, the root block of a
  multi-module library and the Gradle range are the first release's ([#14][i14]). This unit's README part is the catalog's
  own.
- **A TOML library** in the module's tests, and a reader in the harness. The reader is in the module's test support; the
  acceptance tests may move it ([12](#12-interfaces-with-sibling-units)).
- **A version alias for the framework,** the plugins' version through `versionRef`, and a `[bundles]` table. Every alias is
  Stable Core from `1.0.0`; the published `[versions]` is the file's.
- **Reading the plugin ids from the plugin modules in the module's script,** which would read other projects' state, and
  generating the file from the plugins. The ids are written in the catalog module and in each plugin module and compared in a
  test.
- **A change to `gradle/libs.versions.toml`.** The file is not edited by this unit.
- **A publication for a Kotlin/JVM module that is not a Gradle plugin** ([#39][i39]); it brings Dokka with its own
  platform ([5.5](#55-dokka-only-where-a-javadoc-jar-renders)).
- **Editing `../architecture.md`.** The sentence at section 5 that the catalog "has no Kotlin plugin" is corrected by the
  as-built record, as the earlier units' corrections are.
- **Putting the catalog module in the root Dokka aggregate,** in a CI job of its own, or under a check of the framework's
  own publishing plugin. `./gradlew build` already reaches it.

## 5. Design

```mermaid
flowchart LR
    toml[("gradle/libs.versions.toml")]
    props[("gradle.properties: version")]
    script["build-catalog/build.gradle.kts: catalog block, three plugin entries"]
    gen["generateCatalogAsToml"]
    out[("build/version-catalog/libs.versions.toml")]
    pom["generatePomFileForMavenPublication"]
    mod["generateMetadataFileForMavenPublication"]
    pub["publication maven: .toml, .pom, .module"]
    plugins[("build-base, build-jvm-library, build-publishing: build.gradle.kts, gradlePlugin ids")]
    tests["gatingTest and test of build-catalog"]

    toml --> gen
    script --> gen
    props -. "project.version" .-> script
    gen --> out
    out --> pub
    pom --> pub
    mod --> pub
    out --> tests
    pom --> tests
    mod --> tests
    toml --> tests
    props --> tests
    plugins --> tests
```

The unit has four parts: the module and its publication ([5.1](#51-the-module-and-its-publication)), the three plugins added
in code ([5.2](#52-the-three-plugins-in-the-catalog)), the module's tests ([5.4](#54-the-modules-tests)) and the convention
change the module needs ([5.5](#55-dokka-only-where-a-javadoc-jar-renders)); the prose is in
[8](#8-documentation-impact). The two things left for later are in [4](#4-non-goals).

### 5.1 The module and its publication

**Placement.** The module `build-catalog` at the repository's root, in the framework version line. `settings.gradle.kts`
gains `include("build-catalog")`, between `build-base` and `build-jvm-library`, so the includes stay in alphabetical order
under the comment that says the unit that adds a module adds its include.

**The script** applies, in this order, `version-catalog` and the three conventions the module needs:

| Plugin | Why |
|---|---|
| `version-catalog` | Gradle's catalog plugin: the `catalog` extension, `generateCatalogAsToml`, the `versionCatalog` component |
| `buildframework.kotlin-jvm` | the Kotlin JVM plugin on the JDK 21 toolchain, for the module's Kotlin tests |
| `buildframework.test-sets` | the named test-set tasks and JUnit 5 |
| `buildframework.publication` | the catalog's publication, signed off `-SNAPSHOT`, its POM and the `test` repository |

It does not apply `buildframework.nested-build-tests`: the module's tests start no nested build, so they run in the first
CI job. The order of the three conventions is not significant (each reacts to what is applied, whenever it is applied).

**The catalog block** imports the file and adds the three plugins:

```kotlin
catalog {
    versionCatalog {
        from(files(isolated.rootProject.projectDirectory.file("gradle/libs.versions.toml")))
        plugin("build-base", "io.github.spartanlaboratories.build.base").version(project.version.toString())
        plugin("build-jvm-library", "io.github.spartanlaboratories.build.jvm-library").version(project.version.toString())
        plugin("build-publishing", "io.github.spartanlaboratories.build.publishing").version(project.version.toString())
    }
}
```

- **The file's path** is the isolated-projects view of the root directory, the form the repository's scripts already use.
  `rootProject.file(…)` calls a method of another project, which isolated projects forbid; the settings directory through
  the project layout and a path relative to the module name the same file and are the fallback of [A4](#3-assumptions).
- **`project.version.toString()`, not `version`,** because inside the builder `version(…)` is the builder's own function.
  The block runs when the script reaches it, so the version is read then; `gradle.properties` sets it before any script, and
  the module sets none of its own.
- **The version is given on each entry, never through a version alias.** A `versionRef` would add an entry to the
  published `[versions]` that the file does not have, and every alias name is Stable Core from `1.0.0`.
- **The order of the statements does not decide the order of the entries:** Gradle stores the code's entries when the
  script runs and imports the file when it first reads the model, and the generated file sorts every table by alias.
- **The catalog's `description`** is not part of the model and is not written to the `.toml`; the module sets none.

**The POM** is set as the plugin modules set theirs:

```kotlin
mavenPublishing {
    pom {
        name = "build-catalog"
        description = "The version catalog of the Spartan Laboratories build framework: the versions its conventions " +
            "use and its three plugins, under aliases a library names."
    }
}
```

The coordinates come from the convention: group `io.github.spartanlaboratories` (`gradle.properties:2`), artifact id the
project's name, `build-catalog`, and the framework version (`gradle.properties:6`).

**What is published.** `buildframework.publication` calls `mavenPublishing.configure(VersionCatalog())` when `version-catalog`
is applied, and applies the base plugin and names the platform itself, so the Kotlin plugin does not change the platform.
The publication is `maven`, from the `versionCatalog` component: `build-catalog-<version>.toml` (the file
`generateCatalogAsToml` writes, byte for byte), the `.pom` with `<packaging>toml</packaging>`, and the `.module` with one
variant, `versionCatalogElements`, whose attributes are `org.gradle.category` `platform` and `org.gradle.usage`
`version-catalog` and whose one file is the `.toml`. Each is signed at a release version and unsigned at `-SNAPSHOT`.
The module's empty `jar`, built by `assemble`, belongs to the `java` component and is in no publication. The convention
must never be changed to the Maven publish plugin's non-base plugin id or to `configureBasedOnAppliedPlugins()`, which
would pick `KotlinJvm` before the catalog; the module's publication tests pin the result.

**Where it is reached.** `./gradlew build` builds the module (the catalog, its POM and metadata through the tests' inputs,
the empty jar) and runs its `check`; the module declares no nested-build set, so no CI job changes. It declares no
`dokka(project(":build-catalog"))` at the root: it has no API reference.

### 5.2 The three plugins in the catalog

The three entries are written in the catalog block, at the plugin ids the three plugin modules declare in their
`gradlePlugin` blocks:

| Alias | Plugin id | Declared in |
|---|---|---|
| `build-base` | `io.github.spartanlaboratories.build.base` | `build-base/build.gradle.kts:21` |
| `build-jvm-library` | `io.github.spartanlaboratories.build.jvm-library` | `build-jvm-library/build.gradle.kts:20` |
| `build-publishing` | `io.github.spartanlaboratories.build.publishing` | `build-publishing/build.gradle.kts:20` |

- **Written in both places, compared in a test.** The ids are the string literals of the catalog module and of each plugin
  module, and the module's tests compare them ([5.4](#54-the-modules-tests)). The catalog module reads no other project.
- **The three aliases are not in the file.** Their version is the build's own, which the file cannot carry, and an entry the
  file wrote would replace the code's with only a warning. Gradle gives no setting that makes a clash fail
  ([A1](#3-assumptions)), so the test that none of the three is an alias of the source file, in any table and in any
  spelling (`_`, `.` and `-` are one separator, so `build_base` is `build-base`), is what fails the build.
- **Accessors.** A library that names the catalog `spartan` reaches the three as `spartan.plugins.build.base`,
  `spartan.plugins.build.jvm.library` and `spartan.plugins.build.publishing`. No rule of Gradle's alias names is broken by
  these or by the file's aliases: an alias is a lower-case word of at least two characters, a library alias may not equal or
  start with `bundles`, `versions` or `plugins`, `extensions`, `convention` and `class` are reserved, and `build` is only a
  group of the `plugins` namespace, with no alias `build` of its own
  ([`catalog-generation.md`](research/catalog-generation.md), section 3.6).

### 5.3 What Gradle publishes

For the file as it stands and the three plugins at `1.0.0-SNAPSHOT`, `generateCatalogAsToml` writes
(`build-catalog/build/version-catalog/libs.versions.toml`):

```toml
#
# This file has been generated by Gradle and is intended to be consumed by Gradle
#
[metadata]
format.version = "1.1"

[versions]
binary-compatibility-validator = "0.18.2"
detekt = "2.0.0-alpha.7"
dokka = "2.3.1"
junit = "5.14.5"
kotlin = "2.5.0"
logback = "1.6.8"
vanniktech-maven-publish = "0.37.0"

[libraries]
junit-bom = {group = "org.junit", name = "junit-bom", version.ref = "junit" }
kotlin-test-junit5 = {group = "org.jetbrains.kotlin", name = "kotlin-test-junit5", version.ref = "kotlin" }
logback-classic = {group = "ch.qos.logback", name = "logback-classic", version.ref = "logback" }

[plugins]
binary-compatibility-validator = {id = "org.jetbrains.kotlinx.binary-compatibility-validator", version.ref = "binary-compatibility-validator" }
build-base = {id = "io.github.spartanlaboratories.build.base", version = "1.0.0-SNAPSHOT" }
build-jvm-library = {id = "io.github.spartanlaboratories.build.jvm-library", version = "1.0.0-SNAPSHOT" }
build-publishing = {id = "io.github.spartanlaboratories.build.publishing", version = "1.0.0-SNAPSHOT" }
detekt = {id = "dev.detekt", version.ref = "detekt" }
dokka = {id = "org.jetbrains.dokka", version.ref = "dokka" }
kotlin-jvm = {id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }
vanniktech-maven-publish = {id = "com.vanniktech.maven.publish", version.ref = "vanniktech-maven-publish" }

```

(The example is derived from Gradle's writer, not produced by a build, [A6](#3-assumptions); the first run of the module
produces the real file, and stage `verification` compares the two.)

- **It is not the source text.** The header, the order of the tables, the order of the entries, the split of `module =
  "g:a"` into `group` and `name` and the dropped comments differ from the source, and the meaning does not. A test that
  compares the two texts fails; the module's tests compare parsed entries.
- **Seven versions, three libraries, eight plugins.** The eight plugins are the file's five and the three added. The
  published `[versions]` is the file's: the three plugins carry a literal version.
- **A version of the file that a plugin of the file refers to by `version.ref` is kept as a reference**, not resolved.
- **What the module's tests rely on:** the tables are `[metadata]`, `[versions]`, `[libraries]` and `[plugins]` in that
  order, with no `[bundles]`; a plugin of the three is `{id = "…", version = "…" }`, which they read as its two fields.

### 5.4 The module's tests

**Sets.** The module declares the gating set and the deterministic set: `testSets { declare(TestSet.GATING,
TestSet.DETERMINISTIC) }`. The gating tests are the module's pre-commit checks of what it publishes (R-12: they cover the
new module before it is committed, and read the files its own build generates, as `build-base`'s read its POM). The reader
they stand on is a pure function of text, whose behaviour on both forms of the file is worth knowing before a real file is
read: its tests are the deterministic set's, which R-12 reserves for pure input-to-output mappings, and they read no file
and no property. The module declares no component or integration set: it has no code of its own and starts no nested
build. A declared set with no tests fails its run, so each set lands with its first test
([13](#13-sequencing-and-follow-ups)).

**Packages and paths.** Under `build-catalog/src/test/kotlin/com/spartanlabs/testing/`: `gating/build/catalog/`,
`deterministic/build/catalog/` and `support/catalog/`. The plugin modules' packages are `gating.build`,
`gating.build.jvm` and `gating.build.publishing`; the catalog's is `gating.build.catalog`.

**Wiring in the module's script.** The tests read files, so the script gives the two tasks that run them (`gatingTest` and
`test`, as in the plugin modules) the repository's directory and the files as inputs:

```kotlin
//region tests
testSets { declare(TestSet.GATING, TestSet.DETERMINISTIC) }

kotlin { compilerOptions { apiVersion.set(KotlinVersion.KOTLIN_2_4) } }

dependencies { testImplementation(project(":test-harness")) }
//endregion

//region the files the gating tests read
val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath

listOf("gatingTest", "test").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir)
        inputs.files("../gradle/libs.versions.toml", "../gradle.properties", "build.gradle.kts")
            .withPropertyName("repositoryFiles").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files("../build-base/build.gradle.kts", "../build-jvm-library/build.gradle.kts", "../build-publishing/build.gradle.kts")
            .withPropertyName("pluginModuleScripts").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generateCatalogAsToml")).withPropertyName("generatedCatalog")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generatePomFileForMavenPublication")).withPropertyName("publishedPom")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generateMetadataFileForMavenPublication")).withPropertyName("publishedModuleMetadata")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/test/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion
```

- **API version 2.4.** The module's tests depend on the harness, whose `api(gradleTestKit())` puts Gradle's Kotlin 2.4.0
  standard library beside the module's; `CONTRIBUTING.md:136` requires such a module to compile its tests at API version
  2.4 or lower. The import is `org.jetbrains.kotlin.gradle.dsl.KotlinVersion`, as `test-harness/build.gradle.kts` imports it.
- **The three generating tasks are inputs,** so a change to the file, to the three entries or to the POM reruns the tests,
  and the files exist when they run. A directory input ignores empty folders unless told otherwise, and the test of the
  set folders counts an empty one.
- **The plugin modules' scripts are inputs** because the test reads one `id = "…"` line of each; an edit of an id reruns it.
- **The comment above `testSets` and the script's own text must not contain the string `testSets {` before the
  declaration:** `TestSetsGatingTest` reads the declared sets from the text after its first occurrence.

**The reader, `CatalogToml`** (module's test support, `support/catalog/CatalogToml.kt`): a small line reader of the kind
`CatalogFile` is, which reads both forms of the catalog file and no more. No TOML library is added: both files hold one
entry per line, a quoted string in `[versions]` and an inline table of quoted strings elsewhere. It is not moved into the
harness; the acceptance tests may move it ([12](#12-interfaces-with-sibling-units)).

```kotlin
internal class CatalogToml private constructor(/* tables: table name to alias to raw value, in file order */) {
    val tableNames: List<String>                                   // the tables in file order, [metadata] among them
    fun versions(): Map<String, String>                            // alias -> version
    fun libraries(): Map<String, Map<String, String>>              // alias -> group, name, version | version.ref
    fun plugins(): Map<String, Map<String, String>>                // alias -> id, version | version.ref
    fun aliases(): Set<String>                                     // every alias of versions, libraries, bundles, plugins
    companion object {
        fun parse(text: String): Result<CatalogToml>
        fun normalized(alias: String): String                      // `_` and `.` written `-`, as Gradle writes them
    }
}
```

- **Normalised aliases.** Every key the maps and `aliases()` return is normalised, so `build_base`, `build.base` and
  `build-base` are one alias (Gradle's rule). A key inside an inline table (`version.ref`) is a field, not an alias, and is
  kept as written.
- **Both forms read to one shape.** A library's `module = "group:name"` is split into `group` and `name`; the generated
  form already has them. A version is `version` (a literal) or `version.ref` (a reference), the two forms the files use.
  The values are unquoted strings. A bundle is kept raw and only its alias is reported.
- **A form it does not know fails the parse.** The reader accepts only the tables `metadata`, `versions`, `libraries`,
  `bundles` and `plugins`; in an inline table only the keys `module`, `group`, `name`, `id`, `version` and `version.ref`,
  each a quoted string (so `version = { ref = "…" }` fails); a `module` that is not `group:name`; an entry before the first
  table; a line with no `=`; and two keys that normalise to one alias in a table. A comment (`#`) and a blank line are
  skipped, `\r\n` and `\n` are read alike, and a value holds no comma.
- **Failure.** `parse` returns `Result.failure(IllegalArgumentException("line <n>: …"))` for each of the above: a repository
  file the tests cannot read is an expected failure of the environment the test reports with its line, as the harness's
  `PomFile.parse` and `ModuleMetadata.parse` return theirs. The accessors cannot fail; the parse has already checked what
  they return. `normalized` is pure.

**Test support that loads the files** (`support/catalog/PublishedCatalog.kt`, `FrameworkPlugins.kt`):

```kotlin
internal object FrameworkPlugins {
    val IDS: Map<String, String>                    // the three aliases to their ids, written out: the expected values
}
internal object PublishedCatalog {
    fun source(): CatalogToml                       // gradle/libs.versions.toml
    fun generated(): CatalogToml                    // build-catalog/build/version-catalog/libs.versions.toml
    fun frameworkVersion(): String                  // `version` of gradle.properties
    fun pom(): PomFile                              // build-catalog/build/publications/maven/pom-default.xml
    fun moduleMetadata(): ModuleMetadata            // build-catalog/build/publications/maven/module.json
    fun declaredPluginId(module: String): String    // the one `id = "…"` of <module>/build.gradle.kts's gradlePlugin block
}
```

- **Error handling.** Each loader unwraps its `Result` with `getOrThrow()` at the one place that reads the file, so a failing
  test shows the harness's or the reader's message: `repositoryDirectory` throws `IllegalStateException` when the test runs
  outside `gatingTest` and `test` (its message says so); a missing file throws `IOException`; `declaredPluginId` throws
  `IllegalArgumentException` unless the `gradlePlugin` block holds exactly one `id = "…"`. These are an environment or
  programmer fault, not a result a caller handles. Each function reads the file at the call and keeps no state.
- **`FrameworkPlugins.IDS` is the expected value, written out in the test.** The harness holds none (the design's rule that a
  test writes the expected ids out); the catalog's script, this map and each plugin module's script are the three places the
  id is written, and the tests compare them.
- **`declaredPluginId`** reads the text after `gradlePlugin {` and matches `(?m)^\s*id = "([^"]+)"`; the plugin modules' scripts
  write the id on its own line, and `id("…")` calls (with a parenthesis) do not match.

**What the gating tests lock down** ([9](#9-test-plan) names each class and test):

1. the three plugin entries of the generated file, parsed to exactly `{id, version}` at the framework version read from
   `gradle.properties` (the way `build-base`'s `BuildVersionsGatingTest` reads it);
2. the tables in the order `[metadata]`, `[versions]`, `[libraries]`, `[plugins]`, and no `[bundles]`;
3. the alias set of each table, as literal sorted lists: seven versions, three libraries, eight plugins;
4. every entry of the source file present in the generated file with the same values, with `module` split before the
   comparison, and nothing in the generated file that is neither the source's nor one of the three;
5. every `version.ref` of the generated file names a version of its `[versions]` table;
6. none of the three aliases is an alias of the source file, in any table and any spelling;
7. the three ids equal the ids the plugin modules declare;
8. the POM: name, description, coordinates, `toml` packaging, no dependencies;
9. the module metadata: exactly one variant, `versionCatalogElements`, with `org.gradle.category` `platform` and
   `org.gradle.usage` `version-catalog`, one `.toml` file, no dependencies and no dependency constraints;
10. the module's test-set folders equal the sets it declares.

The pinned lists of item 3 mean that an alias added to, renamed in or removed from the file fails this module's tests until
the list changes with it: that is the point, every alias being Stable Core from `1.0.0`. `CatalogsGatingTest` of
`build-logic` pins the file's own five plugin and three library aliases too; the two stay, because that one ties the
file to the generated constants and this one holds what a library sees.

### 5.5 Dokka only where a javadoc jar renders

**The change.** `buildframework.publication` applies Dokka, its theme and the log line only to a module that applies both
`java-gradle-plugin` and the Kotlin JVM plugin, in either order. The condition is a hook nested inside a hook, so it holds
whichever plugin comes first and fires once, when the second arrives:

```kotlin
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
```

The header comment of the script (lines 16 to 21) now says "Dokka with the organization's theme for a Gradle plugin module".
`themeDokka()` and `RepositoryBuild` are unchanged.

| A module applies | Platform | Dokka |
|---|---|---|
| `java-gradle-plugin` and the Kotlin JVM plugin, in either order | `GradlePlugin(JavadocJar.Dokka(…), SourcesJar.Sources())` | applied and themed |
| `java-gradle-plugin` alone | `GradlePlugin(…)` | none (nothing to document without Kotlin, as before) |
| `version-catalog`, with or without the Kotlin JVM plugin | `VersionCatalog()` | none |
| the Kotlin JVM plugin alone | none (no publication) | none |

- **Why this condition.** The catalog publishes no javadoc jar, so nothing Dokka renders in the module is published. Dokka
  runs with `failOnWarning`, and what Dokka 2.3.1 does with a module whose `main` source set is empty (an empty page, with
  or without a warning) was not observed, so applying it there would leave an unobserved path in the documentation job
  for a page nothing publishes ([`catalog-module-tests.md`](research/catalog-module-tests.md), section 3.6 and the verification
  results). A check of what is applied at one moment (`hasPlugin("version-catalog")` inside the Kotlin hook) depends on the
  order the module applies its plugins in, which the convention avoids everywhere else; the nested hooks do not.
- **The three plugin modules keep their API reference.** Each applies `java-gradle-plugin` through
  `buildframework.plugin-module`, so the convention gives them Dokka as before, whether it is applied before or after the
  kind plugins; the publishing plugin's javadoc jar names the Dokka task inside the jar task's registration, so it finds the
  task in either order ([Current state](#2-current-state), the facts about the javadoc jar). The nested-build test
  `PluginModuleConventionsIntegrationTest` publishes a plugin module with the changed convention and reads its
  `-javadoc.jar` back.
- **Unpublished build logic, no tier.** This is a change to the repository's own conventions, which nothing a library
  receives depends on: no stability tier is involved.
- **What follows for a later publication.** A publication for a Kotlin/JVM module that is not a Gradle plugin ([#39][i39])
  brings Dokka with its own platform, and its branch of the convention must leave out a module that applies
  `version-catalog` (which also applies the Kotlin plugin) as well as a plugin module, whichever order the plugins are
  applied in.

### 5.6 Failures, mutability and concurrency

R-29: an expected failure is a `Result`; a programmer's or environment's fault is thrown; a `Result` is unwrapped where it
becomes the test's.

| Signature | Returns on failure | Expected or programmer error | Unwrapped |
|---|---|---|---|
| `CatalogToml.parse(text): Result<CatalogToml>` | a failure holding `IllegalArgumentException("line n: …")` | expected: the file is repository content a test may meet malformed | `PublishedCatalog.source()` and `generated()`, `getOrThrow()` |
| `CatalogToml.versions()`, `libraries()`, `plugins()`, `aliases()`, `tableNames` | none: the parse has checked what they return | — | — |
| `CatalogToml.normalized(alias)` | none: pure | — | — |
| `PublishedCatalog.source()`, `generated()`, `pom()`, `moduleMetadata()` | throws `IllegalStateException` (property unset), `IOException` (no file), or the parse's `IllegalArgumentException` | programmer or environment: the test runs outside its tasks, or before the generating tasks | the test fails with the message |
| `PublishedCatalog.frameworkVersion()` | throws when `version` is absent (`checkNotNull`) | programmer or environment | the test |
| `PublishedCatalog.declaredPluginId(module)` | throws `IllegalArgumentException` unless exactly one id is declared | programmer | the test |
| `catalog { versionCatalog { … } }` | Gradle fails the build when the file is missing or not a `.toml`, when the file has a syntax error or when an alias breaks Gradle's rules, as the catalog is first read | expected: a build file fault | Gradle |
| the build-logic hook | none: it registers; Dokka's own application failures are Gradle's | — | — |

- **Mutability.** Every function and class above is stateless or immutable: `CatalogToml` holds read-only maps built once by
  `parse`, and no accessor mutates; the loaders read at each call.
- **Concurrency.** Gradle runs a test class's tests on one thread of the test worker; the tests share no state, read files
  and write none, so two classes may run in parallel. The generating tasks have finished before a test runs, because they are
  the test tasks' inputs.
- **Style (R-27, R-10035).** An `internal object` as a namespace of loaders, a class with a private constructor and a
  `companion` factory that returns `Result`, immutable `Map`s, `when` over chains of `if`, no `!!`, explicit visibility on
  every declaration.

### 5.7 Stability tiers

| Surface | Tier |
|---|---|
| The catalog's coordinates `io.github.spartanlaboratories:build-catalog` and its `toml` packaging | Stable Core, closed, from `1.0.0` |
| The catalog's alias names: the file's and `build-base`, `build-jvm-library`, `build-publishing` | Stable Core, closed; grows only by new aliases |
| The versions the entries hold | No promise: they move with the carried tools and the framework's releases |
| The generated file's text, header, ordering and spelling | No promise: Gradle's own rendering |
| The module's test support and tests, `build-logic`'s hook | Not API: unpublished |

The module adds no Experimental seam. A move of the wrapper's Gradle may change the rendering; the tests compare parsed
entries, so only the alias set, the entries and the three plugins are held.

## 6. File-by-file changes

Paths are from the repository's root. Test files are under `build-catalog/src/test/kotlin/com/spartanlabs/testing/`, written
`T/`. Every new Kotlin file carries the repository's `//region` import layout and the KDoc register of the existing test
support (what, never how; `@param`, `@return`, `@throws`).

### 6.1 `settings.gradle.kts` (changed)

Adds `include("build-catalog")` between `include("build-base")` and `include("build-jvm-library")`. Failure: a build whose
`build-catalog/` directory has no build script still configures; none here. Logging: none.

### 6.2 `build-catalog/build.gradle.kts` (new)

The script of [5.1](#51-the-module-and-its-publication) and [5.4](#54-the-modules-tests): the header comment (what the module
is, that it has no main source and why the Kotlin plugin is applied), `plugins { `version-catalog`;
id("buildframework.kotlin-jvm"); id("buildframework.test-sets"); id("buildframework.publication") }`, the `catalog` block, the
`mavenPublishing { pom { … } }` block, the tests region and the files region. The imports are
`com.spartanlabs.buildlogic.TestSet` and `org.jetbrains.kotlin.gradle.dsl.KotlinVersion`.

| Region | Content | Stage |
|---|---|---|
| plugins, the catalog, the POM | as in 5.1 | `module` |
| `testSets { declare(TestSet.DETERMINISTIC) }` | the deterministic set | `reader` |
| tests: `declare(TestSet.GATING, TestSet.DETERMINISTIC)`, API version 2.4, `testImplementation(project(":test-harness"))`, the files region | as in 5.4 | `catalog-tests` |

Failure: the module fails the build at configuration when the file is missing or malformed (Gradle's message). Logging: none
of its own; the conventions log ([7](#7-logging-events)). No `src/main`.

### 6.3 `build-logic/src/main/kotlin/buildframework.publication.gradle.kts` (changed)

The API documentation region becomes the nested hooks of [5.5](#55-dokka-only-where-a-javadoc-jar-renders). The header
comment (lines 16 to 21) and the region comment (line 50) are reworded to say Dokka is for a Gradle plugin module. Nothing
else changes. Failure: none new. Logging: the line `buildframework: Dokka applied and themed in {}` is logged for a
plugin module only.

**The root `build.gradle.kts`, its comments alone.** Its header (lines 1 and 2) calls the aggregate one "over the
published Kotlin modules", and the comment over the aggregate (line 14) says each published Kotlin module joins it, which
`build-catalog`, a published module with the Kotlin plugin and no API reference, would contradict. The header says "one
Dokka aggregate over the published modules that render an API reference", and line 14 becomes: "Each published module
that renders an API reference joins the aggregate with dokka(project(...)) here when it is added to the build." The three
`dokka(project(...))` lines stay.

### 6.4 `build-logic` tests (changed)

Paths under `build-logic/src/test/kotlin/com/spartanlabs/testing/`.

- `component/buildlogic/PublicationConventionComponentTest.kt`:
  - the test at line 308, "a Kotlin module with neither kind plugin has Dokka and no publication", becomes "…has neither
    Dokka nor a publication": no `org.jetbrains.dokka` plugin, no `dokkaGeneratePublicationHtml`, no publication;
  - new, in the `version-catalog kind` region: a catalog module that also applies the Kotlin JVM plugin, with the three plugins
    (`version-catalog`, `org.jetbrains.kotlin.jvm`, `buildframework.publication`) applied in each of the six orders: no Dokka
    plugin and no `dokkaGeneratePublicationHtml`, the publications exactly `maven`, and none of `sourcesJar`, `javadocJar`,
    `dokkaJavadocJar` among the tasks (the case at line 162 covers a catalog module alone). The project is not evaluated,
    as the catalog cases beside it are; the gating test evaluates;
  - new, in the `Dokka` region: a Gradle plugin module that applies `java-gradle-plugin`, the Kotlin JVM plugin and the
    convention in each of the six orders has the Dokka plugin, `dokkaGeneratePublicationHtml` and the theme (one
    stylesheet from the root directory); and a module with `java-gradle-plugin` alone has no Dokka;
  - the existing plugin-module cases keep passing, `pluginModule(conventionFirst = true)` included; the case "the javadoc and
    sources jars exist" gains the convention-first order (the `conventionFirst` helper at line 75);
  - the class's KDoc follows: Dokka for a Gradle plugin module in any order, none for a catalog module or a Kotlin module
    with neither kind plugin.
- `gating/buildlogic/ConventionsApplyGatingTest.kt`: the case at line 103, "a version catalog module applies its convention and
  evaluates", becomes "…its conventions…": it applies `version-catalog`, `buildframework.kotlin-jvm`,
  `buildframework.test-sets` and `buildframework.publication`, declares `TestSet.GATING` and `TestSet.DETERMINISTIC`,
  evaluates, and asserts the coordinates of `maven`, the tasks `gatingTest` and `deterministicTest` and no
  `dokkaGeneratePublicationHtml`. The class's KDoc names the module shapes as before.
- `gating/buildlogic/RootBuildFilesGatingTest.kt` line 101: the expected include list becomes `build-base`, `build-catalog`,
  `build-jvm-library`, `build-publishing`, `test-harness`, in file order. The test at line 190, `the root Dokka aggregate
  has each published Kotlin module`, is renamed `the root Dokka aggregate has each published module with an API
  reference`, for the same reason as the root comments (6.3), and the class KDoc's "its Dokka aggregate has each
  published Kotlin module" (line 28) is reworded the same way; the test's list of three stays.

### 6.5 `T/support/catalog/CatalogToml.kt` (new)

The reader of [5.4](#54-the-modules-tests), with its KDoc (the forms it reads, the forms it refuses, `@param`, `@return`,
`@throws`). Stage `reader`. Logging: none.

### 6.6 `T/support/catalog/PublishedCatalog.kt`, `T/support/catalog/FrameworkPlugins.kt` (new)

The loaders and the expected ids of [5.4](#54-the-modules-tests). Stage `catalog-tests`. Logging: none; a failure is the
test's message.

### 6.7 `T/deterministic/build/catalog/CatalogTomlDeterministicTest.kt` (new)

[9.1](#91-deterministic-set-deterministicbuildcatalog). Stage `reader`.

### 6.8 `T/gating/build/catalog/` (new)

`CatalogPluginsGatingTest.kt`, `CatalogAliasesGatingTest.kt`, `CatalogContentGatingTest.kt`,
`CatalogPublicationGatingTest.kt` and `TestSetsGatingTest.kt`: [9.2](#92-gating-set-gatingbuildcatalog). Stage `catalog-tests`.

### 6.9 `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` (changed)

[8](#8-documentation-impact). Stage `prose`.

### 6.10 What does not change

`gradle/libs.versions.toml` and `gradle.properties` (both version lines stay at `1.0.0-SNAPSHOT`); the root
`build.gradle.kts` but for its comments (the aggregate keeps its three members, since the catalog has no API reference);
`.github/workflows/ci.yml` (its commands name no module); `RepositoryBuild.kt` and `themeDokka()`; the three plugin modules
and `test-harness` (nothing is added to the harness); `build-logic/src/test/…/CatalogsGatingTest.kt`; `docs/dashboards/`
(brought to the build with the as-built record, [8](#8-documentation-impact)).

## 7. Logging events

R-30: build logic logs through Gradle's logger at levels a person reading `--info` expects, and this change adds no
statement of its own beyond keeping the conventions' lines true.

| Event | Level | Text (no promise) |
|---|---|---|
| `buildframework.publication` picks the catalog platform | info | `buildframework: publication platform VersionCatalog in :build-catalog` (existing) |
| The convention applies Dokka and its theme | info | `buildframework: Dokka applied and themed in {}`, now for a Gradle plugin module only (existing line, narrower) |
| `buildframework.test-sets` declares a set | info | `buildframework: declared test set {} in :build-catalog` for `gating` and `deterministic` (existing) |
| The convention adds the test repository | info | `buildframework: test repository at {} in :build-catalog` (existing) |
| An entry of the file takes the alias of an entry added in code | warn | Gradle's own `Duplicate entry for plugin '…': … is replaced with …`; the module's tests turn it into a failure |
| `generateCatalogAsToml`, the POM and the module metadata | Gradle's own | none added |

The module's script and its test support log nothing: a test reports through its assertion, and the catalog block is
declarative.

## 8. Documentation impact

**Levels (R-11).** Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched. Level 2 (the
Dokka API reference) is unchanged: the three plugin modules render the same pages, and the catalog has none. Level 4 (the
boards) follows from the documents.

- **Level 1.** The KDoc of `CatalogToml`, `PublishedCatalog`, `FrameworkPlugins` and the test classes (the register of the
  existing test support and test classes: "Gating tests - …" and "Deterministic tests - …"). The script comments of
  `build-catalog/build.gradle.kts`: what the module is and why the Kotlin plugin is applied; why `project.version` and not
  `version`; why the version is on each entry and not a version alias; why the three aliases are not in the file and that
  Gradle lets the file's entry win with a warning, so the tests are the failure; why the three generating tasks are inputs of
  the tests. The reworded header and region comments of `buildframework.publication.gradle.kts`. Inline comments say why
  only.
- **Level 3, `README.md` (R-135: it needs this update).**
  - **A section, `## The version catalog`, between "The publishing plugin" and "Building",** where it reads after the three
    plugins it names and before the build commands. It holds: the coordinates
    `io.github.spartanlaboratories:build-catalog:<version>` and `toml` packaging, and that nothing is published yet (the
    Status section says so); what the catalog holds (the versions the conventions use, the carried tools' plugins and three
    libraries, and the framework's three plugins at the framework's version); a table of the aliases and their accessors
    (`<catalog>.plugins.build.base`, `.build.jvm.library`, `.build.publishing`, and `<catalog>.plugins.kotlin.jvm`,
    `.dokka`, `.detekt`, `.binary.compatibility.validator`, `.vanniktech.maven.publish`, the three libraries and
    `<catalog>.versions.<alias>`); the stability sentence: from `1.0.0` the alias names and the coordinates are part of the
    framework's API, a removed or renamed alias is a major release, a new one a feature release, and the versions the
    entries hold move with the framework's releases; and a short snippet that imports the catalog under a name of the
    library's choosing and uses an alias:

    ```kotlin
    // settings.gradle.kts
    dependencyResolutionManagement {
        versionCatalogs {
            create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }
        }
    }

    // build.gradle.kts
    plugins { alias(spartan.plugins.build.jvm.library) }
    ```

    with the sentence that the repositories a library declares, the root block of a multi-module library and the rest of
    how a library applies the framework are the first release's account, and that the version `1.0.0` is the first
    release's.
  - **Building (lines 297 to 300):** names `build-catalog` among the modules whose gating, component and deterministic tests
    `./gradlew build` runs (the catalog's are the gating and deterministic sets), and, in the sentence on the API reference
    (lines 302 to 306), that `build-catalog` has no pages: it has no code to document.
  - **The publishing plugin's section:** unchanged; its sentence that the plugin does not publish a version catalog
    (lines 287 to 289) stays true and is why this repository publishes the catalog with its own convention.
- **Level 3, `CHANGELOG.md`.** One `### Added` bullet under `## [Unreleased]`, beside the other modules' bullets, in the
  framework line's file:

  > `build-catalog`, the framework's version catalog (`io.github.spartanlaboratories:build-catalog`, `toml` packaging, no
  > jars): it publishes `gradle/libs.versions.toml`, the versions the conventions use, with the three plugins of the
  > framework added at the build's version under the aliases `build-base`, `build-jvm-library` and `build-publishing`, so a
  > library takes the carried tools' versions and the framework's plugins from one pin; its tests pin the plugin entries
  > and the alias set, every alias name being part of the framework's API from `1.0.0`.

  There is **no `Changed` entry for the narrowing of Dokka.** It changes `build-logic`, which is unpublished, and no module's
  output: the three plugin modules render the same pages and publish the same javadoc jars, and no module of the build had
  a Kotlin plugin without `java-gradle-plugin` and the publication convention. A reader of the framework line sees nothing
  of it.
- **Level 3, `CONTRIBUTING.md`.**
  - The `buildframework.publication` row of the conventions table (line 76): "the publishing plugin with every choice
    explicit, signing, the POM, Dokka with the organization's theme on a Gradle plugin module, the `test` repository".
  - The `buildframework.kotlin-jvm` row (line 72), whose "Applied by" names an unpublished Kotlin/JVM module: it names the
    catalog module too, which applies it for its tests alone.
  - A paragraph, "A catalog module", after "A plugin module": `build-catalog` applies `version-catalog`,
    `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.publication`, and no nested-build
    convention; the Kotlin plugin is there for its tests, and the module has no main source and no API reference; its
    `catalog` block imports `gradle/libs.versions.toml` and adds the three plugins at the build's version; the plugin ids
    are written there and in each plugin module and compared by the module's tests; its tests read its own generated
    catalog, POM and module metadata.
  - "The catalogs" (lines 152 to 156): the three framework plugins are added in code by `build-catalog` and are never
    written in `gradle/libs.versions.toml`, since Gradle lets a file entry replace the one added in code with only a
    warning and a test of the module fails the build on it; an alias added to, renamed in or removed from the file changes
    a Stable Core name and the module's pinned alias lists with it.
  - The commit scopes (lines 158 to 161): `build-catalog` added.
  - The commands table: `./gradlew :build-catalog:check`, the module's gating and deterministic tests with the generation
    of the catalog, its POM and its metadata.
- **Level 3, the plans.** [`consequences.md`](consequences.md) beside this plan holds what the change does to its
  surroundings and leaves behind; `final-implementation.md` holds the as-built record. The parent's
  [`consequences.md`](../consequences.md) holds one line for this unit, and the parent design a dated note beside its
  section 5, where it says the catalog has no Kotlin plugin.
- **Level 4.** `docs/dashboards/` draws `build-catalog` as planned; it is brought to the build when the work is recorded as
  built (R-136). No stage of this unit writes it.

## 9. Test plan

Every test is in a named set (R-12), its path is under `build-catalog/src/test/kotlin/com/spartanlabs/testing/<set>/build/catalog/`
and its frameworks are JUnit 5 with `kotlin.test`'s assertions (R-1162), imported as the siblings do
(`org.junit.jupiter.api.Test as JUnitTest`). The module's two sets are `gating` and `deterministic`, which
`TestSetsGatingTest` compares with the folders. There is no mock: the gating tests read the files the build generates and the
deterministic tests read literal text. No test starts a nested build.

**Runs.** Only what exercises the change runs (R-1025, R-12):

- `./gradlew :build-catalog:check`: the new module's gating and deterministic tests, with the generation of the catalog, the
  POM and the module metadata;
- `./gradlew :build-logic:check`: the convention change and its tests;
- `./gradlew :build-base:gatingTest :build-jvm-library:gatingTest :build-publishing:gatingTest`: the plugin modules' gating
  sets, which read the POM the publication convention generates and the generated constants; they run because the
  convention changed under them;
- `./gradlew dokkaGeneratePublicationHtml`: the three plugin modules' pages are the same as before the change (the page
  lists under each module's `build/dokka/html` are recorded in stage `convention`, before the script changes, and
  compared), and the catalog module has no such task;
- `./gradlew :test-harness:integrationTest --tests "*PluginModuleConventionsIntegrationTest"`: the nested-build class whose
  sample applies the changed convention, from a copy of `build-logic`; it publishes a plugin module and reads its javadoc
  jar, POM and module metadata back. The harness's other nested-build classes apply no publication convention, so they do
  not run;
- the check by hand, with the configuration cache on, below;
- `./gradlew build`, which the issue's third criterion asks for.

No other set of `build-base`, `build-jvm-library`, `build-publishing` or `test-harness` runs on its own, before or after: the
change leaves their code untouched, and `./gradlew build` shows their tasks up to date or passing. Their API references are
shown unchanged by the page lists above, and the published POM of each by their gating tests.

### 9.1 Deterministic set (`deterministic/build/catalog/`)

The reader is tested on literal text, in both forms, with no file and no property.

| Class (new) | Test | Locks down |
|---|---|---|
| `CatalogTomlDeterministicTest` | the generated form | the worked example of [5.3](#53-what-gradle-publishes) read whole: the tables in order `metadata`, `versions`, `libraries`, `plugins`; the counts 7, 3 and 8; a plugin written `{id = "…", version = "…" }` read as exactly `id` and `version`; a plugin with `version.ref` read as `id` and `version.ref`; a library with its space before the closing brace |
| | the source form | a library's `module = "group:name"` split into `group` and `name`; `version.ref` kept; the file's comment header, blank lines and `#` lines skipped |
| | the two forms read alike | the same library and the same plugin written in the source form and in the generated form read to equal maps |
| | aliases are normalised | `build_base` and `build.base` read as `build-base`; two keys that normalise to one fail the parse |
| | `aliases()` spans the tables | the aliases of every table, a bundle's among them, so a clash is seen in any table |
| | line ends | `\r\n` and `\n` text read alike |
| | refusals | each is a failed `Result` that names its line: an entry before any table, an unknown table, a line with no `=`, an unquoted value in `[versions]`, an unknown key in an inline table, `version = { ref = "x" }`, a `module` with no colon |

### 9.2 Gating set (`gating/build/catalog/`)

| Class (new) | Test | Locks down |
|---|---|---|
| `CatalogPluginsGatingTest` | the published plugins hold the three at the build's version | each of `build-base`, `build-jvm-library`, `build-publishing` in the generated `[plugins]` parses to exactly `id` (from `FrameworkPlugins.IDS`) and `version` (the `version` line of `gradle.properties`), and no `version.ref` |
| | none of the three aliases is an alias of the source file | the normalised three, intersected with `source().aliases()`, are empty: any table, any spelling. This test fails the build where Gradle only warns |
| | the three ids are the ids the plugin modules declare | `declaredPluginId(alias)` of each module equals the generated entry's `id` and the expected id |
| `CatalogAliasesGatingTest` | the tables and their order | `tableNames` is `metadata`, `versions`, `libraries`, `plugins` |
| | no bundles | there is no `bundles` table |
| | the versions | the sorted aliases equal `binary-compatibility-validator`, `detekt`, `dokka`, `junit`, `kotlin`, `logback`, `vanniktech-maven-publish` |
| | the libraries | the sorted aliases equal `junit-bom`, `kotlin-test-junit5`, `logback-classic` |
| | the plugins | the sorted aliases equal `binary-compatibility-validator`, `build-base`, `build-jvm-library`, `build-publishing`, `detekt`, `dokka`, `kotlin-jvm`, `vanniktech-maven-publish` |
| | every reference resolves | each `version.ref` of a library and a plugin of the generated file names an alias of its `[versions]` |
| `CatalogContentGatingTest` | the versions are the file's | the generated `versions()` equal the source's |
| | the libraries are the file's | the generated `libraries()` equal the source's, `module` split into `group` and `name` |
| | the plugins are the file's and the three | the generated `plugins()` without the three aliases equal the source's, entry for entry |
| `CatalogPublicationGatingTest` | the POM's name and description | `name` is `build-catalog`, `description` is the module's sentence, literally |
| | the POM's coordinates | `groupId` `io.github.spartanlaboratories`, `artifactId` `build-catalog`, `version` the `gradle.properties` line |
| | the POM is a catalog's | `packaging` is `toml` and `dependencies()` is empty |
| | one variant, a catalog's | the module metadata's variants are exactly `versionCatalogElements`, whose `org.gradle.category` is `platform` and `org.gradle.usage` is `version-catalog` |
| | one `.toml` file | the variant's `files` has one entry and it ends in `.toml`; no dependency, no dependency constraint; so no jar |
| `TestSetsGatingTest` | the folders are the declared sets | the folders of `src/test/kotlin/com/spartanlabs/testing`, `support` aside, are `deterministic` and `gating`, and equal the sets the script declares (as `build-jvm-library`'s test does) |

### 9.3 `build-logic` (changed)

| Set and class | Locks down |
|---|---|
| component, `PublicationConventionComponentTest` (changed) | a Kotlin module with neither kind plugin has neither Dokka nor a publication; a catalog module that also applies the Kotlin plugin, in each of six orders, has no Dokka plugin, no `dokkaGeneratePublicationHtml`, exactly the publication `maven` and no `sourcesJar`, `javadocJar` or `dokkaJavadocJar`; a plugin module has Dokka, its task and its theme in each of six orders; `java-gradle-plugin` alone has no Dokka; the convention-first plugin module has its `dokkaJavadocJar` and `sourcesJar`; the other plugin-module and Dokka cases pass unchanged |
| gating, `ConventionsApplyGatingTest` (changed) | the catalog module's four conventions apply together, evaluate, give `maven` its coordinates and the test-set tasks, and no Dokka task |
| gating, `RootBuildFilesGatingTest` (changed) | the settings include `build-base`, `build-catalog`, `build-jvm-library`, `build-publishing` and `test-harness`, in file order; the root Dokka aggregate still has the three Gradle plugin modules alone, under the test's new name |

### 9.4 The check by hand, and what cannot be automated

**By hand, once, in stage `verification`, with the configuration cache on (the build's default):**

1. `./gradlew :build-catalog:generateCatalogAsToml`; compare `build-catalog/build/version-catalog/libs.versions.toml` with
   the worked example of [5.3](#53-what-gradle-publishes), byte for byte, `\n` line ends included.
2. Change one version in `gradle/libs.versions.toml` (for example `logback`), run it again: Gradle says the configuration
   cache entry could not be reused because the file changed, the entry is stored again and the task runs, and the output
   holds the new version ([A2](#3-assumptions)).
3. Restore the file (`git diff gradle/libs.versions.toml` is empty), run it a third time, and compare with the example again.
4. Optionally, `./gradlew :build-catalog:generateCatalogAsToml -Dorg.gradle.unsafe.isolated-projects=true`: the module's
   script reports no violation ([A4](#3-assumptions)). A report of another project's script is not this unit's.

**What cannot be tested automatically here:**

- **A library importing the catalog by its coordinates** and its accessors compiling in a `plugins {}` block: the acceptance
  tests ([#12][i12]). Nothing in this repository resolves the published catalog.
- **Maven Central's acceptance of a `toml` artifact** under the namespace and a release's signature: the first release
  ([#14][i14]).
- **Gradle's warning on a duplicate entry** in the build log: the tests stand in for it by failing on the clash; no test
  provokes the warning.
- **Dokka on an empty module:** unobserved and not needed, since the module gets none.

## 10. Risks and edge cases

- **The file's entry wins, silently.** An entry named `build-base` added to `libs.versions.toml` by habit would replace the
  code's entry and publish the file's version, with a warning in the log as the only trace. The test of requirement 3 is the
  guard, and CONTRIBUTING says so. `project.version` is captured when the block runs, so a version set later in the script
  is not published; the module sets none.
- **Two pins of one alias set.** An alias added to, renamed in or removed from the file fails `CatalogsGatingTest` and this
  module's `CatalogAliasesGatingTest`. The change is a deliberate one-line edit of each list, and a rename or a removal is a
  break of the framework's API and a major release from `1.0.0` (R-150), which the review of those two edits makes visible.
- **The published `[versions]` holds seven entries the library may not use.** They are the conventions' versions, which is
  what the catalog is for; the framework carries them and their move is a release of its own (the design's
  [section 9](../architecture.md#9-extension-and-stability)).
- **A Gradle that changes the writer or the precedence.** The tests run on the wrapper's Gradle, and fail at the move
  ([A8](#3-assumptions)). Gradle 9.9's catalog builder deprecates a plugin version declared with constraints other than a
  required version and refuses `*/` and `\u` in ids and versions; neither touches `version(String)`.
- **Line ends.** `.gitattributes` sets `* text=auto`, so a Windows checkout may hold the source file with `\r\n`; the reader
  reads both, and Gradle writes `\n`.
- **The empty jar.** `assemble` builds a jar that nothing publishes or signs. A reader of `build/libs` is not looking at what is
  published; the publication tests list the files of the POM and the module metadata instead.
- **A later Kotlin/JVM publication ([#39][i39]).** A branch of the convention that reacts to the Kotlin plugin would reach this
  module as well; it must exclude a module that applies `version-catalog`, in either order, or `configure(…)` is called twice
  and the build fails.
- **A markers or other module on the publication convention.** The multiplatform markers apply neither plugin id the Dokka hook
  waits for, so the convention gave them no Dokka before and gives them none now; their own convention applies and themes
  Dokka ([12](#12-interfaces-with-sibling-units)).
- **Cross-repo.** None: no other repository reads the catalog yet. A library adopts it in its own issue after the first
  release.
- **Open neighbouring issues.** [#36][i36]: `publishToMavenCentral()` in the convention reads the Gradle properties that
  release automatically; the catalog's publication is a module of that convention and gets the fix with the others, which this
  unit does not touch. [#33][i33]: the POM's SCM address and licence text are the convention's `organizationDefaults()`; the
  module's POM test reads neither, so the fix changes nothing here. [#32][i32]: a signing key on the machine signs a test
  publication at a snapshot version; it applies to this module as to the others and is [#12][i12]'s. [#35][i35]: the gating
  sets of two plugin modules test no behaviour; this module's gating set tests what it publishes, and is not part of it.
  [#23][i23]: the catalog module stays on `build-logic` after the first release, as every module but the two test modules.
- **Performance.** The module adds a handful of file reads to the build's first job, the generation of a one-page file and the
  compile of eight small test classes.

## 11. Version control

- **Branch:** `feat/issue-10-published-version-catalog`, which exists. This plan proposes no branch name and no commit
  sequence.
- **Must land together as one coherent unit, `feat:` (scope `build-catalog`):** the include in `settings.gradle.kts`, the
  module's script, its test support and its tests, and the changed include list of `RootBuildFilesGatingTest` (an include with
  no module, or a module with no include in the list, fails the build; a declared set with no test fails its run).
- **The convention change** (`buildframework.publication.gradle.kts`, `PublicationConventionComponentTest`,
  `ConventionsApplyGatingTest`, and the root `build.gradle.kts`'s comments) lands with the module or before it, and never
  after: without it the module gets Dokka. It may stand alone as `build:` with the scope `build-logic`, which moves no
  version.
- **`docs:` with the work:** the README, the CHANGELOG and CONTRIBUTING changes, and this plan and its records.
- **Neither version line moves:** `gradle.properties` and the framework's version stay at `1.0.0-SNAPSHOT`.
- **Not in this work's commits:** the working tree's changes to the boards under `docs/plans/` (`board.js`, `board.json`,
  `index.html`, and the `plan.js`, `plan.json` and `dashboard.html` of `1-jvm-build-framework/`,
  `9-published-output-checks/` and `10-published-version-catalog/`) are the boards' own updates: no commit of this work's
  code carries them, and no step of this plan edits them.
- **Commit scopes** for this work: `build-catalog`, `build-logic` and `docs`. Each commit carries the trailer the
  organization's commit guidelines ask for.

## 12. Interfaces with sibling units

**Expects from (landed):**

- **`repository-build` ([#3][i3]).**
  - `gradle/libs.versions.toml`, unchanged, as the catalog's source, and `gradle.properties` with `group` (`:2`) and
    `version` (`:6`) for every project. The module reads the version through `project.version` and the tests read the line.
  - The settings' mode `FAIL_ON_PROJECT_REPOS` and Maven Central as the only repository: the module declares no repository,
    and its catalog import resolves no artifact.
  - `buildframework.kotlin-jvm`, `buildframework.test-sets` (`TestSetsExtension.declare(vararg TestSet)`; `TestSet.GATING`,
    `TestSet.DETERMINISTIC`) and `buildframework.publication`: the `VersionCatalog()` platform (`:43-46`),
    `coordinates(group, name, version)` (`:33`), `organizationDefaults()`, `addTestRepository()`, `themeDokka()` and
    `RepositoryBuild.DOKKA_PUBLICATION_TASK`. The change to the Dokka hook is this unit's own (5.5).
- **`test-harness` ([#4][i4]).**
  - `REPOSITORY_PROPERTY` (`"buildframework.repository.dir"`) and `repositoryDirectory: File`, which throws
    `IllegalStateException` when the property is unset; the module's script sets the property on `gatingTest` and `test`.
  - `PomFile.parse(file: Path): Result<PomFile>` with `text(path: String): String?` and `dependencies():
    List<PomFile.Dependency>`; `ModuleMetadata.parse(file: Path): Result<ModuleMetadata>` with `variants:
    List<Variant>`, and `Variant.name`, `.attributes: Map<String, Any?>`, `.files: List<String>`, `.dependencies` and
    `.dependencyConstraints`.
  - `catalogVersion(key, repository)` is not used: the module's comparison reads both files whole.
  - `api(gradleTestKit())` and the Java 17 compile level (A5), and the rule of `CONTRIBUTING.md:136`. The harness is not
    changed.
- **`ci` ([#5][i5]).** The jobs' commands name no module; the module's `check` runs in `Build (gradlew build)` and its Dokka task
  does not exist, so `API docs (Dokka)` is unaffected. No workflow edit.
- **`base-plugin` ([#6][i6]), `jvm-library-plugin` ([#7][i7]), `publishing-plugin` ([#8][i8]).** The three plugin ids in each
  module's `gradlePlugin` block (`build-base/build.gradle.kts:21`, `build-jvm-library/build.gradle.kts:20`,
  `build-publishing/build.gradle.kts:20`); the alias `build-base` names the first, `build-jvm-library` the second and
  `build-publishing` the third. The file the catalog publishes names Dokka 2.3.1, which `build-publishing` carries. The
  publishing plugin's refusal of a `version-catalog` module (`SupportedModule.kt:14`) is why the catalog is published by
  the repository's convention. No change to any of the three.
- **`publication-checks` ([#9][i9]).** Nothing: the checks are not applied to the framework's own modules.

**Provides to (not yet landed):**

- **`acceptance` ([#12][i12]).**
  - The catalog's coordinates `io.github.spartanlaboratories:build-catalog:<framework version>`, the artifact
    `build-catalog-<version>.toml` with `toml` packaging, the one publication `maven`, published by
    `publishAllPublicationsToTestRepository` to `build-catalog/build/test-repo` as the other modules are.
  - **The catalog is the one module of the framework line with no jar.** The design's check of the framework's own files
    ([section 6.9](../architecture.md#69-the-acceptance-tests-acceptance-tests)) gives "every module of the framework line"
    its jar, sources jar, Dokka javadoc jar, POM and module metadata; for `build-catalog` it finds the `.toml`, the POM with
    `toml` packaging and the module metadata with the one variant `versionCatalogElements`, and no jar of any kind.
  - The aliases and accessors: `<catalog>.plugins.build.base`, `.build.jvm.library`, `.build.publishing`, and the file's own.
  - The entries of its `[plugins]` at the build's version are exactly the three framework plugin ids, which the acceptance
    tests assert of the published file (the design's section 6.9); the other five are the carried tools' plugins at the
    file's versions, and `[versions]` holds no framework version.
  - The reader `CatalogToml` in the module's test support, `internal`, which that unit may move to `test-harness`; this unit
    does not.
  - The import of the catalog by its coordinates, with Maven Central as the only other repository, and a library's
    resolution of its aliases are that unit's; nothing here proves them.
- **`first-release` ([#14][i14]).** The catalog published with the three plugins at `1.0.0` in the one invocation over the
  framework line's modules, signed; the README section of this unit as the base of the README's account of how a library
  applies the framework (the settings' repositories, the root block, the Gradle range), which extends it and keeps the
  snippet's version; the alias names and the coordinates freeze there as Stable Core.
- **`markers` ([#11][i11]).** `buildframework.publication` applies Dokka only to a module with both `java-gradle-plugin` and the
  Kotlin JVM plugin, so the markers' multiplatform module configures its own Dokka in its own convention. `themeDokka()` reads
  the Kotlin JVM extension (`KotlinJvmProjectExtension`), so that convention builds its own theming for a multiplatform
  module. The `VersionCatalog()` and `GradlePlugin(…)` platforms of the convention are not touched.
- **`project-site` ([#13][i13]).** Nothing: the catalog has no API pages and is not in the root aggregate; the README's catalog
  section is the site's source for a page on it, if it has one.
- **A Kotlin/JVM publication ([#39][i39]).** The condition of 5.5: a branch that reacts to the Kotlin plugin leaves out a module
  that applies `version-catalog`, whichever order the plugins are applied in.

## 13. Sequencing and follow-ups

Order: `convention` lands first, or with `module`; `module`, `reader` and `catalog-tests` then land in that order, each
leaving the repository building with its tests green and its declared sets with tests; `prose` can start after `module` and is
finished last; `verification` closes the unit. A declared test set with no test fails its run, so the set of a stage is
declared in the stage that adds its first test.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `convention` | Dokka only where a javadoc jar renders | The publication convention applies Dokka and its theme only to a module with both `java-gradle-plugin` and the Kotlin JVM plugin, in either order, with its tests. | work | `convention-baseline: Record the plugin modules' API reference pages`; `convention-script: Nest the Dokka hook inside the java-gradle-plugin hook and reword its comments and the root script's comments on the aggregate`; `convention-component: Change and add the publication convention's component tests`; `convention-gating: Change the conventions-applied gating test` |
| `module` | The catalog module | `build-catalog` is a project of the build that publishes the file as a catalog, with the three plugins added at the build's version. | work | `module-include: Include build-catalog in the settings`; `module-script: Write build-catalog/build.gradle.kts`; `module-root-test: Add build-catalog to the root-files gating test and rename its aggregate test`; `module-generate: Generate the catalog, its POM and its metadata and read them` |
| `reader` | The catalog reader | A pure reader of both forms of the catalog file exists in the module's test support, with its deterministic tests. | work | `reader-class: Write CatalogToml`; `reader-tests: Write CatalogTomlDeterministicTest`; `reader-set: Declare the deterministic set` |
| `catalog-tests` | The catalog's tests | The plugin entries, the alias set, the content, the publication and the test-set folders of the module are pinned by gating tests. | work | `tests-script: Declare the gating set, the harness, the API version and the inputs`; `tests-support: Write PublishedCatalog and FrameworkPlugins`; `tests-plugins: Write CatalogPluginsGatingTest`; `tests-aliases: Write CatalogAliasesGatingTest`; `tests-content: Write CatalogContentGatingTest`; `tests-publication: Write CatalogPublicationGatingTest`; `tests-sets: Write TestSetsGatingTest` |
| `prose` | The documents | The README, the CHANGELOG and CONTRIBUTING say what the catalog module is and how it is held. | work | `prose-readme: Write the README's catalog section and the Building sentences`; `prose-changelog: Write the CHANGELOG entry`; `prose-contributing: Write CONTRIBUTING's part`; `prose-kdoc: Write the KDoc and the script comments` |
| `verification` | The repository check | The module, build-logic, the plugin modules' gating sets, the API reference, the nested build of a plugin module and the whole build pass, the cache check by hand is done and the outcomes are recorded. | check | `verify-catalog: Run ./gradlew :build-catalog:check`; `verify-logic: Run ./gradlew :build-logic:check`; `verify-plugin-modules: Run the three plugin modules' gating sets`; `verify-docs: Run ./gradlew dokkaGeneratePublicationHtml and compare the page lists with the baseline`; `verify-nested: Run PluginModuleConventionsIntegrationTest of test-harness`; `verify-cache: Run the configuration-cache check by hand`; `verify-build: Run ./gradlew build`; `verify-record: Record the outcomes` |

`convention-baseline` runs `./gradlew dokkaGeneratePublicationHtml` on the unchanged convention and records the page lists
under each plugin module's `build/dokka/html`; `verify-docs` compares them.

**Follow-ups, deliberately left.**

- **The tests that tie a plugin module to the file** stay in each plugin's unit ([4](#4-non-goals)).
- **The acceptance tests** ([#12][i12]) import the catalog from the file repository and assert its three plugin ids; they may
  move `CatalogToml` to the harness.
- **The first release** ([#14][i14]) publishes the catalog and writes the README's account of how a library applies the
  framework.
- **A publication for a Kotlin/JVM module that is not a Gradle plugin** ([#39][i39]) excludes a module that applies
  `version-catalog`.
- **The parent design's section 5** says the catalog has no Kotlin plugin; the module applies it for its tests and is
  published by the repository's convention because the framework's publishing plugin refuses a catalog. The sentence takes
  a dated correction beside it ([8](#8-documentation-impact)). The state board `docs/dashboards/` draws the module as planned
  until it is drawn as built.
- **Open issues #23, #32, #33, #35 and #36** touch the repository's conventions or tests this module shares
  ([10](#10-risks-and-edge-cases)); none belongs to this unit.

## 14. Considerations

None.

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i32]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
