# Systems design: the JVM build framework

Covers: [SpartanLaboratories/SpartanLabsBuildFramework#1](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1),
"JVM build framework: convention plugins, version catalog and the organization's markers".

This document designs the systems of the framework: the published modules, this repository's own build, how the systems
depend on one another, how they meet the build logic the libraries carry today, and the units the work is built in.

Status: systems design — implementation plans to follow.

Related: the research index, [`research/README.md`](research/README.md), whose Summary this design rests on. A findings
file is cited where a statement depends on it.

## 1. Requirements

The framework is the organization's build logic for JVM libraries. A library applies it at one pinned version instead of
keeping convention plugins of its own.

**What is published**, on Maven Central only, under `io.github.spartanlaboratories`:

| Artifact | What it is | Plugin id | Version line |
|---|---|---|---|
| `build-base` | The base plugin: the conventions that do not depend on the Kotlin target | `io.github.spartanlaboratories.build.base` | framework |
| `build-jvm-library` | The JVM library plugin, on the base plugin | `io.github.spartanlaboratories.build.jvm-library` | framework |
| `build-publishing` | The publishing plugin | `io.github.spartanlaboratories.build.publishing` | framework |
| `build-catalog` | The version catalog | none | framework |
| `markers-core`, with `markers-core-jvm` | The organization's markers | none | markers |

- Each plugin is a separately published module, so a library pulls only what it applies.
- The plugins' code is in package `com.spartanlabs.build`, the markers in `com.spartanlabs.annotation`.
- There is no umbrella module and no settings plugin.

**What a library gets.** A JVM library that applies the JVM library and publishing plugins gets the conventions
KotlinBottools' build logic applies today, with its own values as settings: its group and version (Gradle's own `group`
and `version`), its opt-in marker, its POM metadata, and every other value that is KotlinBottools' own today.

**Defaults for a library that sets nothing:**

- Java floor 11 on a JDK 21 toolchain;
- Kotlin language and API version 2.5, on the Kotlin Gradle plugin 2.5.0 the plugins carry, so a library's Kotlin moves
  with the framework;
- detekt's default rule set with `SuspendFunSwallowedCancellation` active, and the library's own
  `config/detekt/detekt.yml` layered on top when the file exists;
- the logging-backend check on, the umbrella-jar checks off;
- the organization's POM defaults: licence Apache 2.0, developer `SpaSinghOut`.

**Checks.** The Java-floor check, the logging-backend check, the release-metadata check and the umbrella-jar checks are
the framework's. The release-metadata check is generic: its strict pins are a setting, and its release tag is read from
one Gradle property with a generic name, the same in every library.

**Versions and the release.**

- There are two version lines. The plugin modules and the catalog share one and are released together. The markers have
  their own and are released only when they change.
- Every build is `1.0.0-SNAPSHOT` until every unit of this design has landed. The last unit releases both lines at `1.0.0`
  together.
- From `1.0.0` the plugin ids, the settings and their defaults, the task names and the catalog's alias names are Stable
  Core (R-131): no incompatible change before `2.0.0`. Every release of the framework line is versioned by what it does
  to that surface (section 9).
- Each line keeps its own CHANGELOG: the root `CHANGELOG.md` for the framework line, `markers-core/CHANGELOG.md` for the
  markers. The root file names each markers release in one line, with a link to its section in the markers' file.

**Gradle.** The plugins work on Gradle 9.7.1, which KotlinBottools, WebTools, MyGameTools and MyGameServer build
with, and are tested on it. Later 9.x releases are meant to work.

**The catalog** holds the versions the conventions use and the framework's three plugins at the release version, nothing
else.

**The markers module** is a Kotlin Multiplatform library with one JVM target. Its root POM depends on `markers-core-jvm`,
so a Maven-only consumer resolves the classes. A JVM-only library depends on it like on any other library and stays a
plain JVM build. Targets can be added later without a change for its users. Its first release holds `@SupportedExtension`
alone, in KotlinBottools' shape. It targets Java 11 and stays readable by a Kotlin 2.2.0 compiler. A library's own opt-in
marker stays in the library.

**This repository.** Its own build logic builds every module of the first release, and its tests always take the
framework's plugins built from source. After the first release, the latest release, at a version this repository pins
and moves after each release, builds its two unpublished Kotlin/JVM modules, `test-harness` and `acceptance-tests`, and
its own build logic builds every other module (section 5, follow-up F10). It has its own CI, with the Dokka job R-104
requires, and its own project site.

> **Corrected 2026-12-25 (#23 as built):** the latest release builds the two modules now. It is named in the settings,
> by the version of the published catalog they import, and not in the second catalog file (section 5). The other modules
> are to follow, as [section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build) of the
> roadmap says.

> **Corrected 2026-12-29 (#79 as built):** the latest release also builds `build-base`, `build-jvm-library`,
> `build-publishing` and `build-catalog`. `build-logic` still builds `markers-core` and `markers-core-commoncheck`.

**Acceptance.**

1. The five artifacts above are on Maven Central under `io.github.spartanlaboratories`.
2. A JVM library that applies the JVM library and publishing plugins gets KotlinBottools' conventions with its own settings.
3. Each plugin's behaviour is tested once, in this repository, with Gradle TestKit.
4. The README says how a library applies the framework, and each line's CHANGELOG records the first release.

## 2. Current state

**Baseline.** `main` at `5227d77`. The repository holds a one-line `README.md`. Nothing is built.

**The source being made generic** is KotlinBottools' `build-logic` at `23d2ab4`:

- `bottools.kotlin-library` applies Kotlin/JVM, `java-library`, the binary-compatibility validator and detekt
  (`KotlinBottools/build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts:11-16`). It sets the toolchain, explicit
  API mode, the language version and the floor (`:21-37`), the opt-in marker (`:42`), detekt with a required root file and
  the per-compilation tasks on `check` (`:46-57`), the test dependencies (`:61-68`) and the seven test-set tasks (`:72`).
  It also declares `mavenCentral()` on the project (`:18`).
- `bottools.published-library` applies that plugin, Dokka and `com.vanniktech.maven.publish`
  (`KotlinBottools/build-logic/src/main/kotlin/bottools.published-library.gradle.kts:17-21`). It sets the group and version
  from constants (`:23-24`), the coordinates (`:32`), the platform `KotlinJvm` with a Dokka javadoc jar (`:34`), the POM
  (`:36-58`), the Dokka theme, `failOnWarning`, `reportUndocumented` and source links (`:67-87`), and three checks joined
  to `check`, with the release-metadata check before every publication (`:91-106`).
- `BotToolsBuild` holds what is KotlinBottools' own as constants
  (`KotlinBottools/build-logic/src/main/kotlin/BotToolsBuild.kt:42-106`): the group, the version, toolchain and floor 21,
  the test package root, the marker name, the umbrella and its modules. It also holds the registration functions
  (`:152`, `:186`, `:221`, `:254`). The release-metadata registration reads the version eagerly (`:255`) and the Gradle
  property `bottools.releaseTag` (`:256`). A test set's package carries the suffix `bottools` (`:29`).
- The checks are a task class and a pure scan each: `VerifyJavaFloor` and `JavaFloorScan`, `VerifyNoLoggingBackend` and
  `LoggingBackendScan`, `VerifyReleasableMetadata` and `ReleasableMetadataScan`, `VerifyUmbrellaSourcesJar`,
  `VerifyUmbrellaJavadocJar` and `UmbrellaJarScan`, all in `KotlinBottools/build-logic/src/main/kotlin/`. The umbrella
  module registers the two umbrella tasks and sets the strict pins itself (`KotlinBottools/bottools/build.gradle.kts:22`,
  `:35`, `:43`).
- The build logic is precompiled script plugins in a `kotlin-dsl` build (`KotlinBottools/build-logic/build.gradle.kts:9`)
  with the carried plugins as literal marker dependencies (`:14-20`). Its nested-build tests share one TestKit home behind
  a single-permit build service (`:62-67`).
- The root of the build is outside the two plugins: the `apply false` lines (`KotlinBottools/build.gradle.kts:14-15`), the
  Dokka aggregate and its theme (`:27-36`) and `verifyDocsAggregate` (`:45`).

**The other libraries** carry drifted copies of the same conventions: WebTools (`WebTools/build-logic`, at `3cbbd37`),
MyGameTools (`MyGameTools/build-logic`, at `a8589e9`) and GeneralTools (`GeneralTools/build-logic`, multiplatform, at
`56d93e9` on the branch of its multiplatform move, GeneralTools#7; its `master` has no `build-logic`). They differ in
floor, toolchain, Kotlin version, test package pattern, theme, default branch and organization; the table is in
[`research/codebase-blast-radius.md`](research/codebase-blast-radius.md), section 1.

**Two more repositories carry publication logic of their own.** SpartanGraphics is building build logic for
SpartanGraphics#3, not yet committed, on its branch `feature/3-g1-build-skeleton`: Kotlin/JVM, multiplatform and
publishing conventions, the Kotlin Gradle plugin's own ABI validation, and a BOM module with a coverage check.
MyGameServer configures its single module's publication in its root script (`MyGameServer/build.gradle.kts:29-59`, at
`cb146a8`).

**`@SupportedExtension` exists three times:**
`KotlinBottools/bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt`,
`MyGameTools/gametools-core/src/main/kotlin/com/spartanlabs/gaming/annotation/SupportedExtension.kt` and
`GeneralTools/src/commonMain/kotlin/generaltools/SupportedExtension.kt` (package `com.spartanlabs.generaltools`, without
the `CONSTRUCTOR` target).

**Outside facts the design rests on**, each from the research Summary and its findings file:

- **Plugin form.** Published convention plugins are binary plugins. A precompiled script plugin's id is tied to its package
  and file name, and every script of a `kotlin-dsl` module becomes a public plugin id
  ([`plugin-implementation-and-compatibility.md`](research/plugin-implementation-and-compatibility.md)).
- **Kotlin metadata.** Gradle 9.7.1 embeds Kotlin 2.4.0 and compiles a library's build scripts with it. That compiler reads
  metadata up to 2.5.0, and the 2.5.0 compiler writes metadata equal to its language version (same file).
- **Self-application.** A build cannot apply a plugin it produces to its own modules. With the plugin modules in an
  included build, the main build's other modules could apply them, the plugin modules still could not
  ([`version-catalog-publication.md`](research/version-catalog-publication.md),
  [`plugin-testing-harness.md`](research/plugin-testing-harness.md)).
- **A released version beside its own source.** A module can apply an earlier release of the plugins from Central while
  the same build compiles the next version: Gradle puts a project in an external module's place only for an included
  build's projects, or for the main build's when the build includes itself with `includeBuild(".")`. The released
  classes stay on the build script's class path, and TestKit's injected class path comes before any repository, so the
  integration tests run the code being built. Requested in the root `plugins {}` block beside other plugins, each carried
  tool loads once, at the newer of the versions asked for
  ([`self-hosting-gradle-mechanics.md`](research/self-hosting-gradle-mechanics.md)).
- **Building with one's own release.** Published plugin projects that apply their own plugin to themselves apply a
  released version, pinned in a file of their build logic and moved by a bot within days of each release
  (`com.vanniktech.maven.publish`, Spotless, detekt for its plugin module). None built its first release with itself, and
  every recovery from a bad release found is a revert of the pin or a local fallback
  ([`self-hosting-prior-art.md`](research/self-hosting-prior-art.md)).
- **Publication.** `com.vanniktech.maven.publish` 0.37.0 detects the platform after every plugin is applied through
  `configureBasedOnAppliedPlugins`, which is marked incubating. `configure(...)` finalizes the platform, so a second call
  fails ([`publishing-plugin-shape.md`](research/publishing-plugin-shape.md)).
- **Collection settings.** On Gradle 9.7.1, `add` on a collection property that holds only a convention discards the
  convention. Only `append` extends it (the verification results in [`research/README.md`](research/README.md)).
  > **Corrected 2026-12-14 (#7 as built):** `append` is not public on Gradle 9.7.1, and a plugin that calls it does not
  > compile. `set(provider { … })` with the earlier values is the way to add to a convention. The provider takes them
  > from where the convention takes them, because one that reads the property it sets fails. See
  > [`7-jvm-library-plugin/plan.md`](7-jvm-library-plugin/plan.md#58-the-binary-compatibility-check), section 5.8.
- **The binary-compatibility check.** The validator 0.18.2 is in maintenance mode. The Kotlin Gradle plugin's own ABI
  validation is experimental at 2.5.0 and changed its task names and DSL in 2.3.20 and 2.4.0
  ([`abi-validation-tool.md`](research/abi-validation-tool.md)).
- **detekt.** Only the 2.0 alpha line reads Kotlin 2.5.0 class metadata; 1.23.8, the last 1.x, cannot. 2.0.0-alpha.7 is
  its newest release. Its Gradle plugin joins only the plain `detekt` task to `check`. A bump can add findings and can
  make a library's own configuration file invalid
  ([`detekt-version-and-baseline.md`](research/detekt-version-and-baseline.md)).
- **TestKit.** The injected plugin classpath puts every plugin in one build-wide classloader scope, so behaviour that
  depends on how a library resolves the plugins can be tested only against published artifacts
  ([`plugin-testing-harness.md`](research/plugin-testing-harness.md)).
- **Central.** A verified namespace covers every group under it, so the plugins' marker artifacts publish under
  `io.github.spartanlaboratories`. Central takes no `-SNAPSHOT`. A catalog publishes with `toml` packaging and no jars
  ([`plugin-distribution-and-consumer-setup.md`](research/plugin-distribution-and-consumer-setup.md),
  [`version-catalog-publication.md`](research/version-catalog-publication.md)).
- **The Gradle range.** The Kotlin Gradle plugin 2.5.0 documents support for Gradle 8.14 to 9.8.1.
- **The release process.** A release is cut from the merged default branch, one Gradle invocation for every module whose
  version moved (`./gradlew <:module:publishAndReleaseToMavenCentral …>`), after `./gradlew <:module:build …>` passes. A
  repository whose modules carry their own versions is tagged once per module as `<artifactId>-<version>`. Each GitHub
  release opens with the body of `CHANGELOG.md`'s `## [<version>] - <date>` section.

## 3. Assumptions

Nothing in the research ran a build. Each assumption below is first proved or disproved by the tests of the unit named,
and the settings surface freezes at the release unit, not when a unit lands, so a unit may still correct a shape.

| # | Assumption | If it is false | Proved by |
|---|---|---|---|
| A1 | The validator 0.18.2 works on the Kotlin Gradle plugin 2.5.0. | The JVM library plugin registers `apiDump` and `apiCheck` over the Kotlin plugin's experimental validation instead, with the opt-in inside the plugin. The Stable Core names do not change. | `jvm-library-plugin` |
| A2 | detekt 2.0.0-alpha.7 runs `SuspendFunSwallowedCancellation` on Kotlin 2.5 sources. | The default rule cannot be delivered on Kotlin 2.5.0; the work stops at that unit for a new requirement. | `base-plugin` (seeded-violation test) |
| A3 | `configureBasedOnAppliedPlugins` gives one result whichever of the library plugin and the publishing plugin is applied first. | The publishing plugin calls `configure(KotlinJvm(...))` itself when the Kotlin/JVM plugin is applied. Only Kotlin/JVM modules are supported at `1.0.0` (section 6.5), so one call is enough. | `publishing-plugin` |
| A4 | A block the publishing plugin attaches to `spartanBuild` gets a type-safe accessor in a library's script; `@DslMarker` works with Gradle's `Action` receivers; Gradle instantiates an abstract settings type with a protected constructor. | The publishing plugin's settings become a second top-level extension. The settings then have two entry points, and section 6.3 is revised before the release unit. | `publishing-plugin` |
| A5 | The markers' root-POM rewrite works with the configuration cache. | The markers' publication tasks are declared incompatible with the configuration cache. Only this repository's build is affected. | `markers` |
| A6 | A Kotlin 2.2.0 compiler on Java 11 compiles against the published markers, and a consumer that reads only the POM resolves the classes. | The markers move to language and API version 2.2 with the standard library at 2.2.0, and this build carries the Kotlin plugin's deprecation warning for 2.2 until that version is removed. | `markers` |
| A7 | The Kotlin Gradle plugin 2.5.0 runs under TestKit on Gradle 9.7.1, which Gradle's own tested range does not yet name. | The Gradle or Kotlin pin moves before the first release; this design's Kotlin fact is revisited. | `base-plugin` |
| A8 | Dokka 2.3.0 with `failOnWarning` and `reportUndocumented` passes on Kotlin 2.5.0 sources, and the unreleased fix for Dokka issue 4620 is not needed by a sample library. | The publishing unit documents the case and the framework moves to the first Dokka release that carries the fix. `failOnWarning` stays on: R-104 requires it. | `publishing-plugin` |
| A9 | One CI job runs every nested-build test set in acceptable time on a hosted runner. | The CI unit's job is split by test set. No other system changes. | `ci`, then `acceptance` |
| A10 | The root Dokka aggregate runs with no member module. | The `ci` unit lands after `base-plugin` instead of before it. | `ci` |
| A11 | Central accepts the three plugin marker artifacts (`pom` packaging, signed, with POM metadata) and the catalog under the namespace. | The release unit corrects the own-build publication convention before the release is retried. | `acceptance` (file repository), `first-release` |

> **Corrected 2026-12-13 (#6 as built):** A4 held in two of its three parts. A block attached to `spartanBuild` gets a
> type-safe accessor in a library's script, and `@DslMarker` works with Gradle's `Action` receivers. The third part
> failed: Gradle cannot create an abstract settings type whose only constructor is protected, with `@Inject` or without
> it. The settings types of `build-base` have an `internal` constructor, which is absent from the API dump and out of
> reach of Kotlin code outside the module. The assumption stays with the publishing plugin for its own blocks. See
> [`6-base-plugin/final-implementation.md`](6-base-plugin/final-implementation.md#as-built).

> **Corrected 2026-12-15 (#8 as built):** A3 holds. With the JVM library plugin or the Kotlin plugin alone, applied
> before the publishing plugin or after it, the publication has the same jar, sources jar, API reference, POM and module
> metadata. A4 holds for the publishing plugin's blocks as well, which have an `internal` constructor. A8 is false on
> Dokka 2.3.0 in one case: the API reference of a class that inherits a private property of a type its own library does
> not see fails with a warning about the unresolved type. Dokka 2.3.1 carries the fix of issue 4620 and passes, so the
> framework carries 2.3.1, and `failOnWarning` stays on. See
> [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#3-assumptions), section 3.

> **Corrected 2026-12-22 (#11 as built):** A5 and A6 hold. A multiplatform library on the markers' conventions, the
> root-POM rewrite included, stores the configuration cache on its first publication and reuses it on the second, and
> publishes with isolated projects on and no configuration-cache problem. Two Kotlin 2.2.0 consumers compiled for
> Java 11 against the published markers, one that reads the Gradle module metadata
> and one that reads only the POM, resolve `markers-core-jvm` and the standard library 2.3.0 alone and compile against
> the annotation. The markers stay at language and API version 2.3, with the standard library at 2.3.0. See
> [`11-markers/final-implementation.md`](11-markers/final-implementation.md#acceptance), criteria 2, 4 and 6.

> **Settled 2026-12-25 (#23 as built):** A11 holds. Maven Central validated and published `1.0.0` on 2026-12-24, the
> three plugin markers and the catalog among its files, and this repository's build takes the catalog and the JVM
> library plugin from there. See
> [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2.

## 4. Non-goals

Left out of this work, each a named follow-up:

- **F1. The multiplatform library plugin** (`build-multiplatform-library`), on the same base plugin, in its own issue.
  It is the first second user of the base plugin's target seam (section 9) and brings Kotlin Multiplatform support to the
  publishing plugin.
- **F2. An umbrella module** that bundles the plugins, once there is more for it to cover.
- **F3. The root of a multi-module library**: the Dokka aggregate and its theme, the `apply false` lines,
  `verifyDocsAggregate`, the foojay toolchain resolver, and the construction of an umbrella module (the folded sources jar
  and the aggregated javadoc). The three plugins do not cover them. The README documents the root block a library writes.
- **F4. A settings plugin.** Adding one later is additive: it would be a new id.
- **F5. The move to the Kotlin Gradle plugin's ABI validation**, once it drops its opt-in. The names `apiDump` and
  `apiCheck` and the dump location stay; the dumps' contents change once. The release is versioned as any carried-tool
  move is (section 9). The validator's catalog entry stays, unused, until `2.0.0`, since every alias name is Stable Core.
- **F6. More targets for the markers** (JavaScript, Wasm). GeneralTools needs them.
- **F7. Moving each library onto the framework**, one issue per library, after the first release (section 8).
- **F8. Values shared by a library's modules.** Each module has its own `spartanBuild`; a value every module repeats is
  written in each module's script or in the library's own convention. Property-backed conventions can be added later
  without a break.
- **F9. Shipping the organization's Dokka theme with the framework.** At `1.0.0` each library keeps its theme files at
  R-104's paths.
- **F10. Building `test-harness` and `acceptance-tests` with the latest release**, in its own issue once `1.0.0` is on
  Central, as section 5's "After the first release" describes: the pinned release in the second catalog file, the root
  `apply false` line, the two modules on the JVM library plugin by catalog alias, and a `.github/dependabot.yml` that
  moves the pin alone. Nothing in this work can do it: nothing is on Central before the first release.
  > **Corrected 2026-12-25 (#23 as built):** done, with one difference. The release is named in the settings, by the
  > version of the published catalog they import: GitHub refuses Dependabot's change to a catalog file that the settings
  > declare, which the second catalog file is. See
  > [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#51-what-names-the-release), section 5.1.

Not part of this repository at all: KotlinBottools' gating and end-to-end tests of its own root scripts and workflows,
which stay in KotlinBottools. There is no release workflow: a release goes through the organization's release process.

## 5. The repository's layout

> **Corrected 2026-12-06 (#3 as built):** the root `build.gradle.kts` holds more than the aggregate and the plugin
> classpath. It also applies `base`, and its `check` depends on `build-logic`'s `check`
> (`tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":check")) }`), so the root `check` runs
> `build-logic`'s tests. See
> [`3-repository-build/final-implementation.md`](3-repository-build/final-implementation.md#build-skeleton).

> **Corrected 2026-12-13 (#5 as built):** the root `build.gradle.kts` also registers a task for each of the three test
> sets that start nested builds (`integrationTest`, `e2eTest`, `nonfunctionalTest`), so a command at the root can name a
> set before any module declares it. See [`5-ci/final-implementation.md`](5-ci/final-implementation.md#as-built).

> **Corrected 2026-12-23 (#13 as built):** the root `integrationTest` and `nonfunctionalTest` also depend on
> `build-logic`'s tasks of those names (`dependsOn(gradle.includedBuild("build-logic").task(":integrationTest"))`, and
> the same for `:nonfunctionalTest`), because a task name given at the root selects no task of an included build. A
> command at the root, and CI's job of each of the two sets, so also runs `build-logic`'s integration and nonfunctional
> sets, which are the project site's checks (section 6.11) and start no nested build. See
> [`13-project-site/final-implementation.md`](13-project-site/final-implementation.md#as-built).

> **Corrected 2026-12-25 (#23 as built):** the settings name the latest release, by the version of the published catalog
> they import, and `.github/dependabot.yml` lets Dependabot move that version. The second catalog file names no release.
> The root `build.gradle.kts` also requests that release's JVM library plugin, detekt and the validator, with
> `apply false`. See [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#5-design), section 5.

```
SpartanLabsBuildFramework/
  settings.gradle.kts        includes build-logic and the modules; Maven Central only
  build.gradle.kts           the root: the Dokka aggregate and the plugin classpath, nothing else
  CHANGELOG.md               the framework line's changes; the markers' are in markers-core/CHANGELOG.md
  gradle/libs.versions.toml  the published catalog's source: the conventions' versions and nothing else
  gradle/<second catalog>    versions only this repository's build needs; after the first release, the pinned release
  build-logic/               unpublished, included: this repository's own conventions
  build-base/                published plugin module        (framework line)
  build-jvm-library/         published plugin module        (framework line)
  build-publishing/          published plugin module        (framework line)
  build-catalog/             published catalog              (framework line)
  markers-core/              published, multiplatform       (markers line)
  markers-core-commoncheck/  unpublished: compiles the markers' shared code for JavaScript
  test-harness/              unpublished: the TestKit harness
  acceptance-tests/          unpublished: the tests of the framework as a library consumes it
  website/, docs/brand/, docs/dokka/styles/   the project site and the branding (R-104)
  .github/workflows/         ci.yml, pages.yml
  .github/dependabot.yml     after the first release: moves the pinned release, and nothing else (F10)
```

Every published module is a project of the root build, not of an included build, because a release names its modules as
`:module:task` in one invocation of the root build.

**This repository builds itself with its own unpublished build logic.** The included `build-logic` build configures the
plugin modules, the catalog, the markers and their check module, and the two test modules until a release builds them
(below). The framework's plugins built from source reach a build only inside the tests, as injected classpaths or from a
file repository. The reasons:

- A plugin module cannot apply the plugins this build produces, in any layout. Moving the plugin modules into an included
  build so that the catalog and the markers could apply them would still leave the three plugin modules on separate
  conventions, so there would be two sets of conventions for publishing instead of one.
- Neither remaining module fits the plugins. The catalog has no Kotlin plugin, which the publishing plugin rejects. The
  markers are multiplatform, which no plugin of this design covers, and R-133 already requires an included `build-logic`
  for their configuration.
  > **Corrected 2026-12-21 (#10 as built):** the catalog module applies the Kotlin JVM plugin, for its tests alone. The
  > publishing plugin refuses it all the same, because it applies `version-catalog`, a kind of module that plugin does
  > not publish. The catalog is still published through `build-logic`'s convention, as this section has it. See
  > [`10-published-version-catalog/plan.md`](10-published-version-catalog/plan.md#2-current-state), section 2.
- A markers release built by unreleased plugin code would tie the markers' version line to the framework line's state on
  the day of the release.
- An included build's modules are not addressable as `:module:task` from the root, which the release needs.

The cost is that the conventions the framework ships are not what builds the framework. The acceptance tests close that
gap: they assert the framework's own published files (section 6.9).

**After the first release.** The first release can be built no other way: nothing is on Central before it, and Central
takes no `-SNAPSHOT`. After it, the latest release builds the two unpublished Kotlin/JVM modules, `test-harness` and
`acceptance-tests`, through the JVM library plugin, beside the next version's source, and `build-logic` builds every
other module (F10; [`self-hosting-gradle-mechanics.md`](research/self-hosting-gradle-mechanics.md),
[`self-hosting-prior-art.md`](research/self-hosting-prior-art.md)). The two modules then apply the framework as the README
tells a library to, by catalog alias with the root `apply false` line, against the artifacts as Central serves them,
which nothing else in this repository does: its tests take the plugins built from source. No other module can be built
whole by a release: at `1.0.0` the publishing plugin accepts a Kotlin/JVM module only (section 6.5), the published
modules are three Gradle plugin modules, a catalog and a multiplatform module, and no plugin of the framework compiles
for JavaScript.

> **Corrected 2026-12-25 (#23 as built):** the two modules are built so. What this says of the other modules holds for
> `1.0.0`: the roadmap adds the kinds of module that are missing, and moves each module once a release can build it
> ([section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build)).

- **The pin.** The release is named by an exact version in the second catalog file's `[plugins]` table and requested in
  the root `plugins {}` block with `alias(...) apply false`, beside `build-logic`'s conventions. The two resolve into one
  class path, and each carried tool loads once, at the newer of the two versions, which keeps the Kotlin Gradle plugin's
  once-per-build rule and the single upload service a release needs. A commit always builds with the release it names,
  so a release tag rebuilds as it was. The release process never commits, so the version moves in a pull request of its
  own once Central serves the release: one from Dependabot, limited to that entry, since a carried tool's move in the
  published catalog is a release of its own (section 9), or one written by hand. The pull request runs this repository's
  checks, so a release that breaks this build is never taken up, and one found defective later is undone by moving the
  version back in the change that fixes it.
  > **Corrected 2026-12-25 (#23 as built):** the version is that of the published catalog the settings import. The
  > release and `build-logic` do not resolve into one class path: for every module Gradle loads what the root
  > `plugins {}` block asks for, and hides the copies `build-logic` brings. So the root script names detekt and the
  > validator too, from `gradle/libs.versions.toml`, as it names the Kotlin plugin and Dokka. Of two versions asked for
  > there, the newer loads. See
  > [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#52-one-copy-of-each-carried-tool), section 5.2.
- **Two versions in one build.** Gradle puts a project in an external module's place only for an included build's
  projects, or for the main build's when the build includes itself with `includeBuild(".")`. No included build carries
  the framework's coordinates and the build never includes itself, so nothing takes the release's place. Its classes stay
  on the build script's class path: compilation, `validatePlugins`, the test JVM and TestKit's nested builds use class
  paths of their own, and TestKit's injected class path comes before any repository, so the tests always run the code
  being built.
- **What it costs.** The two modules are configured by the release's code, so a setting added in the next version
  reaches their scripts only once that version is released and pinned. Their scripts turn explicit API mode and the
  binary-compatibility check off through the Kotlin and validator DSLs (section 7.2). A Kotlin move in the catalog runs
  the pinned release on a newer Kotlin Gradle plugin than it was built against, whose API Kotlin keeps stable as an aim,
  not as a promise to other plugins; a release that does not run on it leaves the two modules to `build-logic` until the
  next release.
  > **Corrected 2026-12-25 (#23 as built):** `test-harness` turns off explicit API mode, the binary-compatibility check
  > and detekt. `acceptance-tests` turns off detekt alone: it has no main source, and its empty dump is committed.
- **`build-logic` stays**, for the first release, for every module kind no release supports, and as the way back. A
  module never takes the same convention from a release and from `build-logic`, whose task names would collide, so
  `build-logic` lays its Kotlin/JVM, test-set, nested-build and publication conventions out as separate plugins
  (section 6.1).

## 6. System inventory

### 6.1 The repository build (`build-logic/`, root scripts, the two catalog files)

**Responsibility:** configure this repository's own modules, from one source of versions, without the framework's plugins.

> **Corrected 2026-12-25 (#23 as built):** the framework's latest release configures `test-harness` and
> `acceptance-tests` through its JVM library plugin. This part configures the other modules, still without the
> framework's plugins, and gives the two the nested-build convention. See
> [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#53-what-each-module-takes-and-from-where), section 5.3.

> **Corrected 2026-12-29 (#79 as built):** the release's plugins configure and publish the four modules of the framework
> line too. This part configures the markers' modules, and gives the modules on the release the plugin-module,
> nested-build and test-repository conventions.

- **Placement.** An included, unpublished `build-logic` build of precompiled script plugins, as the libraries' build logic
  is today; the root `settings.gradle.kts` and `build.gradle.kts`; `gradle/libs.versions.toml` and a second catalog file.
- **Owns.**
  - The convention for a plugin module: the Kotlin Gradle plugin 2.5.0 with `java-gradle-plugin`, not `kotlin-dsl`;
    language and API version 2.4; Java 17 bytecode and `org.gradle.jvm.version` 17; explicit API mode; a
    binary-compatibility check over the module's public API; detekt with the baseline the framework ships.
  - The convention for a published module: `com.vanniktech.maven.publish`, the Dokka javadoc jar and the sources jar for a
    Kotlin module, signing, the organization's POM, and a file repository inside the build directory that the tests
    resolve from. It declares each module's `coordinates(...)` at its line's version, which is how the organization's
    release process recognises a published module and its version.
    > **Corrected 2026-12-21 (#10 as built):** the convention applies Dokka, whose output is the javadoc jar, to a module
    > with both `java-gradle-plugin` and the Kotlin JVM plugin, and to no other. The catalog module applies the Kotlin
    > plugin for its tests, publishes neither jar and has no Dokka, so the root aggregate below is over the published
    > modules that render an API reference. Whether a Kotlin/JVM module that is not a Gradle plugin gets a javadoc jar
    > and a sources jar is #39's. See
    > [`10-published-version-catalog/plan.md`](10-published-version-catalog/plan.md#55-dokka-only-where-a-javadoc-jar-renders),
    > section 5.5.
  - The conventions for the markers: the multiplatform library with its JVM target, and the JavaScript compile check.
  - The conventions for tests: one task per test set that has tests, failing on an empty run, and the support for tasks
    that start nested builds (one TestKit home, one single-permit lock, the project directories).
  - The conventions laid out by concern, as separate plugins for Kotlin/JVM, the test sets, nested-build tests and
    publication, so a module can take one concern from a release of the framework and another from here without a
    convention applied twice (section 5, "After the first release"). No included build carries the framework's
    coordinates.
  - The two version lines: one declaration for the framework line, read by the four modules of that line, and one for the
    markers. `CONTRIBUTING.md` says where each is set, which artifacts share it (R-25) and which CHANGELOG records each.
  - The root project: the Dokka aggregate over the published Kotlin modules, with the theme, and the Kotlin and Dokka
    plugins on the root classpath (R-104).
    > **Corrected 2026-12-25 (#23 as built):** the latest release's JVM library plugin, detekt and the validator are on
    > the root classpath too (section 5, "The pin").
- **Does not own.** Any convention a library receives. Nothing here is published, and nothing here has a stability tier.
- **Why 2.4 and Java 17 for the plugin modules.** A library's scripts compile against the settings types with Gradle's
  embedded Kotlin, which reads metadata up to 2.5.0; language version 2.4 leaves a margin for the next Kotlin the framework
  carries. Gradle pins the standard library on the script classpath to its embedded version, so the API version is 2.4
  too. Gradle 9 runs on Java 17 or newer, and two carried plugins are Java 17 bytecode themselves. The plugin modules'
  floor is therefore 17 and the markers' floor is 11; R-134 sets 11 as the lowest floor and allows a higher one.

### 6.2 The version catalog (`gradle/libs.versions.toml`, `build-catalog`)

**Responsibility:** be the single source of every version the conventions use, and publish it.

- **Owns.**
  - The file: Kotlin 2.5.0 and its JVM plugin, Dokka, detekt, the validator, `com.vanniktech.maven.publish`, the JUnit BOM,
    `kotlin-test-junit5` and logback.
  - The module `build-catalog`: the `version-catalog` plugin over that file, plus the framework's three plugins added at the
    module's version under the aliases `build-base`, `build-jvm-library` and `build-publishing`.
  - The alias set, pinned by a test: every alias name is Stable Core (section 9).
- **Three readers of the one file.** The catalog module publishes it. The plugin modules and `build-logic` read it as
  `libs`, so the plugins a plugin module carries are at the file's versions. The versions a plugin adds to a library at
  run time (the JUnit BOM, `kotlin-test-junit5`, logback) are generated from it into constants of `build-base`.
- **Does not own.** An entry only this repository's build needs (the multiplatform plugin, the markers' standard-library
  pin, test tooling): those live in the second catalog file, because publishing from the file publishes every entry. A
  plugin never reads a library's own catalog.
  > **Corrected 2026-12-22 (#11 as built):** the multiplatform plugin needs no entry in either file: the Kotlin JVM
  > plugin's marker on `build-logic`'s classpath brings `org.jetbrains.kotlin.multiplatform` with it, at the same
  > version. The second catalog file holds the markers' standard-library pin. See
  > [`11-markers/plan.md`](11-markers/plan.md#23-outside-world-facts-this-unit-rests-on), section 2.3.

### 6.3 The base plugin (`build-base`)

**Responsibility:** hold the settings that describe a library, and apply the conventions that do not depend on the Kotlin
target.

- **Placement.** Module `build-base`, package `com.spartanlabs.build`, plugin id `io.github.spartanlaboratories.build.base`.
- **Owns.**
  - **The settings root.** One extension, `spartanBuild`, with the settings that describe the library whichever Kotlin
    target it has: the Java floor, the toolchain, the Kotlin language and API version, the opt-in marker, the test sets
    (the package root and an optional suffix) and the static analysis (the library's configuration file). The base plugin
    registers it; the publishing plugin attaches further blocks to it (section 6.5).
    > **Corrected 2026-12-28 (#68 as built):** from `1.1.0` the root also holds `kotlinFloor`, the Kotlin release a
    > library promises to those who compile against it. It is a release in full, such as `"2.3.0"`, where the other
    > Kotlin settings are `"major.minor"`, and it has no default. While it is set, it is the default of the Kotlin
    > language version and of the standard library the JVM library plugin publishes. See
    > [`68-kotlin-consumer-floor/final-implementation.md`](../68-kotlin-consumer-floor/final-implementation.md).
  - **The toolchain.** Where Gradle or Kotlin already holds the value, the base plugin sets a convention there, so the
    native DSL still overrides it.
  - **detekt.** It applies detekt and supplies the baseline: a file shipped in the module, written by a cacheable task to
    the build directory and placed first in detekt's configuration, with the library's root `config/detekt/detekt.yml` last
    and only when it exists. It joins the type-resolving task of each compilation to `check` by reacting to the Kotlin
    plugin ids, naming no target. This sits in the base plugin because the base plugin carries detekt, detekt itself
    reacts to those ids, and a later target plugin then needs no detekt code.
    > **Corrected 2026-12-13 (#6 as built):** the base plugin applies detekt when a module applies the Kotlin JVM plugin
    > or Kotlin Multiplatform, and not to every module. detekt's plugin names types of the Kotlin Gradle plugin in its
    > own signatures, and its POM does not declare that plugin, so it cannot be applied where the class path has none,
    > and `build-base` carries none. See
    > [`6-base-plugin/final-implementation.md`](6-base-plugin/final-implementation.md#as-built).
  - **The named test sets.** The seven sets, their task names (`gatingTest` to `uatTest`), the rule that selects a set by
    package, and the test dependencies (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`, the launcher, logback for the
    tests only). The base plugin does not know where a target's test classes are; a target plugin hands them over through
    the target seam below.
  - **The target seam.** What a target plugin calls on the base plugin: register the test-set tasks for a set of test
    classes and a runtime classpath, and add the test dependencies to the target's test configurations.
  - **The generated constants**: the run-time versions from the catalog, and the framework's own version.
- **Does not own.** Applying a Kotlin plugin, compiler options, the binary-compatibility check, anything about
  publication. It declares no repository: a library's settings do.
- **Settings rules.** These hold for every settings type of the framework:
  - A settings type is an abstract class with Gradle-managed members and a protected constructor; a nested block is a
    nested member with an `Action` method. Signatures name only Gradle's own types. A version is an integer for Java and a
    `"major.minor"` string for Kotlin, so no third party's enum enters a Stable Core signature.
    > **Corrected 2026-12-13 (#6 as built):** the constructor of a settings type is `internal`, not protected, for the
    > reason in section 3's note on A4. See
    > [`6-base-plugin/final-implementation.md`](6-base-plugin/final-implementation.md#as-built).
  - Every default is a convention, and every setting is wired lazily: nothing is read while a plugin is applied.
  - No collection setting holds a default that a library is meant to extend. Where the framework has a list of its own
    (the barred logging modules), the list stays inside the framework, the setting holds only the library's additions, and
    the check combines the two. A collection setting that does carry a default (the theme's assets) is replaced whole by
    any value a library sets. `add` therefore never drops a default silently.
    > **Corrected 2026-12-15 (#8 as built):** a collection setting that carries a default follows Gradle. On a file
    > collection, which the theme's style sheets and assets are, `from(…)` adds to the default, and `setFrom(…)` and `=`
    > replace it whole. See [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#511-the-theme-and-the-footer),
    > section 5.11.
  - Gradle properties are not the settings API. The release tag is the one input external by nature.
  - A default with no single organization-wide value is not invented: the unit that owns the setting either leaves it
    without a default or derives it. A year is never a constant default.
- **Logging.** Every plugin and task of the framework logs through Gradle's own logger, at the levels a build reads
  (`lifecycle`, `quiet` and the rest), and carries no logging library: a library's build classpath gains none, and the
  standard library on it stays the one Gradle pins. R-30, which has all Kotlin code log through kotlin-logging, gains a
  sentence for build logic (section 8.7).

### 6.4 The JVM library plugin (`build-jvm-library`)

**Responsibility:** make a module a Kotlin/JVM library of the organization.

- **Placement.** Module `build-jvm-library`, plugin id `io.github.spartanlaboratories.build.jvm-library`.
- **Owns.** Applying the base plugin and Kotlin/JVM; the language and API version from the settings; `jvmTarget`,
  `-Xjdk-release` and the Java compatibility from the floor, which also writes `org.gradle.jvm.version` on the published
  variants; explicit API mode; the binary-compatibility check (the validator, applied per module, `apiDump` and `apiCheck`,
  dumps in `api/`), with the library's opt-in marker added so that markers a library sets on the validator's own extension
  are kept; and the call to the base plugin's target seam with the `test` source set.
- **Does not own.** A settings block. Its settings describe the library and live on `spartanBuild`, so the later
  multiplatform library plugin reads the same ones. It knows nothing of the publishing plugin.

### 6.5 The publishing plugin: publication and API documentation (`build-publishing`)

**Responsibility:** publish a library module to Maven Central with its documentation.

- **Placement.** Module `build-publishing`, plugin id `io.github.spartanlaboratories.build.publishing`.
- **Owns.**
  - Applying the base plugin, Dokka and the base plugin of `com.vanniktech.maven.publish`.
  - The publication: Maven Central, signing of every publication, the sources jar, the javadoc jar as the output of
    `dokkaGeneratePublicationHtml`, and the POM from the settings. The coordinates are Gradle's `group`, the project name
    and `version`; the plugin sets none and reads the version lazily.
  - The platform: one detection after every plugin is applied, so applying the publishing plugin before or after the
    library plugin gives one result.
  - The API documentation: `failOnWarning`, `reportUndocumented`, the language version from the settings, the theme and
    the source links.
    > **Corrected 2026-12-15 (#8 as built):** Dokka reads the sources at the Kotlin versions the library compiles at,
    > from the options of Kotlin's target, and at Kotlin's own default language version where they name none. The JVM
    > library plugin fills those options from the settings, so in a library that applies it Dokka follows
    > `kotlinLanguageVersion` and `kotlinApiVersion`. See
    > [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#510-the-kotlin-versions-dokka-reads-at), section 5.10.
  - Four settings blocks attached to `spartanBuild`, present only where the plugin is applied: the repository (its URL and
    default branch, from which the POM's URL, the SCM entries and the source links derive), the POM (name, description,
    licence, developer, organization, and a hook over Gradle's own `MavenPom`), the API documentation (style sheets,
    assets, footer) and the checks (section 6.6).
    > **Corrected 2026-12-15 (#8 as built):** three settings are required and have no default: the repository's address,
    > the POM's description and the footer of the API reference. A missing one fails only the tasks that need it, with a
    > message that names the setting. See
    > [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#56-the-required-settings), section 5.6.

    > **Corrected 2026-12-28 (#69 as built):** from `1.2.0` there is a fifth block, `testFixtures`. Its one setting,
    > `publication`, keeps a module's test fixtures out of its publication or publishes them on purpose. It has no
    > default: unset, they are published as Gradle publishes them. Published on purpose, they are in the API reference,
    > compile in the explicit API mode of the module's own code and are found by the coordinates the module is published
    > under. See
    > [`69-test-fixtures/final-implementation.md`](../69-test-fixtures/final-implementation.md).
  - Failing with one clear error on a module it does not support.
- **Does not own.** Applying a Kotlin plugin. The root Dokka aggregate. A library's credentials and signing key, which
  stay Gradle properties of the library's environment.
- **Supported modules at `1.0.0`.** A Kotlin/JVM module. The plugin keeps the detection that also recognises a
  multiplatform module and a Gradle plugin module, but rejects them, as it rejects a version catalog module, with one clear
  error until the framework has conventions and tests for them. Support for each arrives later as an addition, the
  multiplatform module with F1, so what the plugin does on one is not frozen before a plugin that needs it has shown what
  it needs.

  > **Corrected 2026-12-27 (#78 as built):** from `1.1.0` the plugin also publishes a Gradle plugin module written in
  > Kotlin and a version catalog, each in its own form ([the plan](../78-plugin-and-catalog-modules/plan.md)).

### 6.6 The published-output checks (`build-publishing`)

**Responsibility:** fail a build whose published output breaks an organization rule.

- **Placement.** In `build-publishing`, registered by the publishing plugin: each check reads what a publication produces
  (the jar, the module metadata, the resolved runtime classpath).
- **Owns.** Four checks, each a pure scan with no Gradle type and a task around it:

  | Check | Task | Default | What a library sets |
  |---|---|---|---|
  | Java floor: the jars, the module metadata and the runtime classpath hold to the floor (R-134) | `verifyJavaFloor` | on | the floor, on `spartanBuild` |
  | Logging backend: no backend on the runtime classpath (R-30) | `verifyNoLoggingBackend` | on | off; further barred modules |
  | Release metadata: the metadata is fit to publish at its version, and that version is the release tag's when a release passes one | `verifyReleasableMetadata` | on | the strict pins |
  | Umbrella jars: an umbrella's sources and javadoc jars hold its modules' | `verifyUmbrellaSourcesJar`, `verifyUmbrellaJavadocJar` | off | the modules |

  > **Corrected 2026-12-28 (#68 as built):** from `1.1.0` there is a fifth check, `verifyKotlinFloor`, and its name
  > joins the task names of section 9. It holds to `spartanBuild.kotlinFloor` what a consumer's compiler reads: the
  > Kotlin classes and module files of the module's jar, the standard library its consumers compile against, and the
  > Kotlin classes of its `api` dependencies. It is part of `check` and is skipped while the setting is unset. See
  > [`68-kotlin-consumer-floor/final-implementation.md`](../68-kotlin-consumer-floor/final-implementation.md).

  > **Corrected 2026-12-28 (#69 as built):** from `1.2.0` there is a sixth check, `verifyTestFixturesPublication`, and
  > its name joins the task names of section 9. It holds the module metadata a consumer receives to
  > `spartanBuild.testFixtures.publication`: no variant of test fixtures where the setting keeps them out, and one a
  > consumer's tests can use where it publishes them. It is part of `check`, runs before every publication as the
  > release-metadata check does, and is skipped while the setting is unset. Where a module publishes its test fixtures
  > on purpose, the Java-floor and Kotlin-floor checks read them and their libraries too, and the logging-backend check
  > reads their runtime classpath. See
  > [`69-test-fixtures/final-implementation.md`](../69-test-fixtures/final-implementation.md).

- **Wiring.** Every enabled check, and the module's Dokka task, are joined to `check`. The release-metadata check runs
  before every publication to any repository.
- **The release tag.** A release passes its tag in one Gradle property whose name is generic and the same in every
  library. The check accepts the tag as the version itself, as the version with a leading `v`, or as
  `<artifactId>-<version>`: the three forms the organization's release tags take. A build that passes no tag has its
  metadata checked without one.
- **Generic forms.** The Java-floor check is KotlinBottools' form, which lets a module with no source pass
  (`KotlinBottools/build-logic/src/main/kotlin/VerifyJavaFloor.kt:91`); WebTools' copy fails any jar without a class. The
  umbrella checks derive their expectation from the modules' real sources, so MyGameTools' count and package-name guards
  give way to them.
- **Inputs by module kind.** The checks take their inputs (which jar, which classpath, which sources) from one place that
  knows the applied Kotlin plugin. At `1.0.0` it knows Kotlin/JVM; a later target plugin adds a kind there.
- **Does not own.** Building an umbrella. `verifyDocsAggregate`, which checks a root aggregate the plugins do not create.

### 6.7 The markers (`markers-core`, `markers-core-commoncheck`)

**Responsibility:** give every library one `@SupportedExtension`.

- **Placement.** `markers-core`: Kotlin Multiplatform, one `jvm()` target, sources in `commonMain`, package
  `com.spartanlabs.annotation`, on the markers' version line. `markers-core-commoncheck`: unpublished, compiles
  `markers-core`'s shared sources for JavaScript (R-133's non-JVM compile), with a guard that the shared directory holds
  sources, since a wrong path would otherwise pass with nothing compiled.
- **Owns.** The annotation in KotlinBottools' shape; the root POM's dependency on `markers-core-jvm`; Java 11 on the JVM
  variants, set by hand because the Kotlin plugin does not set it on a multiplatform target; language and API version 2.3
  with the standard library pinned at 2.3.0, which a Kotlin 2.2.0 compiler reads, with no deprecation warning in this
  build (a consumer on Kotlin 2.2.0 resolves the standard library 2.3.0 through the markers); a Dokka javadoc jar on every
  publication; and the proof for its consumers: a Kotlin 2.2.0 JVM build on Java 11 and a consumer that reads only the
  POM, both against a file repository.
- **Does not own.** Any library's opt-in marker. Any tie to the plugin modules: no plugin adds the markers to a library,
  and no plugin module depends on them (section 9).

### 6.8 The test harness (`test-harness`)

**Responsibility:** let a test describe a sample build, run it as a nested build, and read what it produced.

- **Placement.** Unpublished module, package `com.spartanlabs.testing.support.build`.
- **Owns.** KotlinBottools' `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `TestReports`, `ModuleMetadata` and
  `JarClasses` (`KotlinBottools/build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/`) and
  WebTools' `PomFile`, `ResolutionReport` and `ThrowawayPgpKey`
  (`WebTools/build-logic/src/test/kotlin/com/spartanlabs/testing/support/webtools/buildlogic/`), made generic; and the
  plugin source, a closed choice between two ways a sample build gets the plugins: injected from a module's classpath,
  or resolved from a file repository at a version. The plugin source decides the sample's generated settings.
- **Does not own.** Expected values. A test writes the expected ids, task names and versions out and never imports them
  from production code, so a renamed Stable Core name fails a test.

### 6.9 The acceptance tests (`acceptance-tests`)

**Responsibility:** prove the framework as a library consumes it, from published files alone.

- **Placement.** Unpublished module that depends on the file-repository publication of every module of the framework line.
- **Owns.** The end-to-end and nonfunctional sets:
  - the acceptance itself: a JVM library that applies the JVM library and publishing plugins by catalog alias gets every
    convention of section 1, with its own settings;
  - a multi-module library with the root `apply false` lines and the Dokka aggregate, and the failing case without them;
  - a library that requests its own Kotlin plugin version;
  - the catalog imported by coordinates, with Maven Central as the only other repository;
  - publication unsigned at a snapshot version and signed with a throwaway key, and a consumer resolving the result;
  - configuration-cache store and reuse, and one run with isolated projects;
  - **the framework's own files**: every module of the framework line has its jar, sources jar, Dokka javadoc jar, POM
    and module metadata; the plugin classes are Java 17 with metadata a Gradle 9.7.1 script compiler reads; the three
    marker artifacts exist; the catalog's plugins are exactly the three ids at the build's version. This stands in for
    the checks the framework's own modules cannot apply.
    > **Corrected 2026-12-23 (#12 as built):** the catalog has no jar of any kind: it publishes its `.toml`, its POM and
    > its module metadata, and the tests hold it to those files. What a file repository proves of A11 (section 3): the
    > coordinates under the namespace, the three markers' POMs with `pom` packaging, their one dependency and the
    > entries Central requires, the catalog's `toml` packaging and POM entries, checksums beside every file, and a
    > library's release signed with a throwaway key. The test publication is unsigned at every version: the signing of
    > the framework's own modules at a release version is shown in the tests of `test-harness` and `build-logic`, and
    > Central's acceptance of their files waits for the first upload, in #14. See
    > [`12-acceptance-tests/plan.md`](12-acceptance-tests/plan.md#55-assumption-a11-as-far-as-a-file-repository-proves-it),
    > section 5.5.
- **Does not own.** One plugin's behaviour in isolation: those tests are in the plugin's own module (section 7.3). The
  markers: their tests are with the markers, so the two version lines stay independent.

### 6.10 Continuous integration (`.github/workflows/ci.yml`)

**Responsibility:** run the build, the Dokka job and the nested-build tests on every push and pull request to `main`.

- **Owns.** Three jobs, whose names become the required checks of `main`: the build (`./gradlew build`), the API docs
  (`./gradlew dokkaGeneratePublicationHtml`, R-104), and the plugin tests (the test sets that start nested builds). The
  commands name set-level tasks, never modules, so a unit that adds a module does not edit the workflow. Actions are
  pinned by commit, `setup-gradle` stays on its v5 line, and the workflow holds `contents: read` only, as
  `KotlinBottools/.github/workflows/ci.yml` does.
- **Does not own.** Releases, and the ruleset on `main` that requires the three jobs: a repository setting applied outside
  the tree.

### 6.11 The project site (`website/`, `docs/brand/`, `docs/dokka/styles/`, `.github/workflows/pages.yml`)

**Responsibility:** publish the landing page and the aggregated API reference at `/api/` (R-104).

- **Owns.** The landing page, the Pages workflow with the deploy permissions on the deploy job only, and the check that
  the aggregated Dokka output exists. The branding files are added by the repository build, because every module's Dokka
  configuration reads them.
  > **Corrected 2026-12-23 (#13 as built):** the workflow's build job also checks each module's pages: it fails when the
  > aggregated output has no `index.html`, and when a module of the aggregate whose API dump lists a declaration has no
  > `index.html` of its own there. The site's other checks are tests of `build-logic`: the workflow and the pages' links
  > in its gating set, the readers and link rules those tests share in its deterministic set, and two sets new to
  > `build-logic`, both off `check` and neither starting a nested build: an integration set that runs the workflow's
  > assembly script with bash, on Linux alone, and a nonfunctional set that checks the pages' accessibility basics and
  > that the site loads no code or style from another origin. The root's tasks of those two sets reach them (section 5),
  > so CI's jobs of the two sets run them with `ci.yml` unchanged. The site commits no logo: the workflow copies
  > `docs/brand/` into it at publish time. See
  > [`13-project-site/final-implementation.md`](13-project-site/final-implementation.md#as-built).
- **Does not own.** The Dokka aggregate, which is the root project's. The repository's Pages source, a repository setting.

## 7. Interactions

### 7.1 In this repository

```mermaid
flowchart TD
  TOML[("gradle/libs.versions.toml")]

  subgraph unpublished["Unpublished"]
    BL["build-logic: own conventions"]
    TH["test-harness"]
    AT["acceptance-tests"]
    CC["markers-core-commoncheck"]
  end

  subgraph frameworkLine["Framework version line"]
    BB["build-base"]
    BJ["build-jvm-library"]
    BP["build-publishing (publication, API docs, checks)"]
    BC["build-catalog"]
  end

  subgraph markersLine["Markers version line"]
    MC["markers-core"]
  end

  BJ -->|"depends on, applies"| BB
  BP -->|"depends on, applies"| BB
  BC -.->|"publishes"| TOML
  BB -.->|"constants generated from"| TOML
  BL -.->|"reads as libs"| TOML
  BL ==>|"configures"| frameworkLine
  BL ==>|"configures"| MC
  BL ==>|"configures"| CC
  CC -.->|"compiles the shared sources of"| MC
  BB -.->|"tests use"| TH
  BJ -.->|"tests use"| TH
  BP -.->|"tests use"| TH
  MC -.->|"tests use"| TH
  AT -->|"file repository"| frameworkLine
  AT --> TH
```

- **Dependency direction.** `build-jvm-library` and `build-publishing` each depend on `build-base`, and not on each other.
  Nothing depends on `build-catalog` at build time; it shares the file. `markers-core` depends on no framework module and
  no framework module depends on it.
- **What crosses each boundary.**
  - `build-jvm-library` to `build-base`: a call (apply the plugin, read the settings, call the target seam).
  - `build-publishing` to `build-base`: a call (apply the plugin, attach its blocks to `spartanBuild`, read the floor and the
    Kotlin language version).
    > **Corrected 2026-12-15 (#8 as built):** the publishing plugin reads the framework version of `build-base` first,
    > then attaches its blocks. The Kotlin versions come from the options of Kotlin's target and not from `build-base`,
    > for the reason in section 6.5's note. The floor is read by the checks, which arrive with #9.
  - The plugin modules to the catalog file: shared state, read at build time, guarded by tests (each plugin module's
    runtime classpath holds the file's version of every plugin it carries; the generated constants equal the file).
  - `acceptance-tests` to the framework line: files in a repository, nothing else. It never sees a project dependency on
    a plugin module.
- **One framework version in a build.** The three plugin modules are released together and depend on one another at that
  version. A build that mixes versions fails with a clear message instead of running: the target seam is Experimental
  (section 9), so two versions of it are not interchangeable. The catalog is a library's one pin, which keeps this from
  arising in a library that follows the README.

### 7.2 In a library's build

```mermaid
flowchart LR
  SCRIPT["the module's script: spartanBuild"]
  EXT["settings (build-base)"]
  BASE["base plugin"]
  JVM["JVM library plugin"]
  PUB["publishing plugin"]
  DET["detekt, baseline task"]
  SETS["test-set tasks, test dependencies"]
  KGP["Kotlin/JVM"]
  ABI["binary-compatibility validator"]
  DOK["Dokka"]
  VMP["com.vanniktech.maven.publish (base)"]
  CHK["published-output checks"]
  CHECK(["check"])
  PUBLISH(["publish tasks"])

  SCRIPT --> EXT
  BASE -->|"registers"| EXT
  BASE --> DET
  BASE --> SETS
  JVM -->|"applies"| BASE
  JVM --> KGP
  JVM --> ABI
  JVM -->|"target seam: test classes, classpath"| SETS
  PUB -->|"applies"| BASE
  PUB -->|"attaches blocks"| EXT
  PUB --> DOK
  PUB --> VMP
  PUB --> CHK
  EXT -.->|"providers"| KGP
  EXT -.->|"providers"| DOK
  EXT -.->|"providers"| VMP
  EXT -.->|"providers"| CHK
  DET --> CHECK
  ABI --> CHECK
  DOK --> CHECK
  CHK --> CHECK
  CHK -->|"release metadata, before"| PUBLISH
```

- Settings flow one way, as providers, from `spartanBuild` to the third-party plugins and to the checks. No plugin reads
  another project's settings, so the plugins work with isolated projects.
- The JVM library plugin and the publishing plugin never call each other. Each reacts to what is applied. A module may
  apply the JVM library plugin alone (an unpublished module), and the order of the two does not matter.
- A library's script may still reach the third-party DSLs (`kotlin`, `dokka`, `detekt`, `apiValidation`,
  `mavenPublishing`). The framework sets conventions there and does not fight an override, but promises nothing about
  those DSLs (section 9).

### 7.3 Where each plugin gets tested

| Test set | Where | The plugins come from | Starts nested builds |
|---|---|---|---|
| gating, component, deterministic | each module | nowhere: scans, settings types, defaults, the agreement of names across scripts, catalog and workflows | no |
| integration | the plugin module that owns the behaviour, one class per behaviour, ported from KotlinBottools | the module's injected classpath | yes |
| end-to-end, nonfunctional | `acceptance-tests`; the markers' own in `markers-core` | a file repository the build publishes to first | yes |

A change to one plugin runs that module's sets and the sets of the modules that depend on it (R-12). There is no
user-acceptance set. Every nested-build task shares one TestKit home behind one single-permit lock. A test publication is
never signed with a real key: at a snapshot version it is unsigned, and at a release version the harness supplies a
throwaway key, so the tests pass unchanged on the release commit.

> **Corrected 2026-12-22 (#11 as built):** a test publication is unsigned at every version and needs no key. Each module
> decides from its own publish tasks: a build that publishes it only to its `test` repository signs nothing of it,
> whatever key the machine holds, and one that also publishes it elsewhere signs every file, its copies in the `test`
> repository included. The tests pass unchanged on the release commit with no key, and the harness's throwaway key
> serves the tests that sign on purpose, or that hold a key so that an unsigned result can fail. See
> [`11-markers/plan.md`](11-markers/plan.md#54-the-signing-rule), section 5.4.

## 8. Integration with existing systems

No library moves in this work, so no existing file changes now. Each row below is a follow-up under F7, in the library's
own issue after the first release. MyGameClient and OrganizationPage publish nothing to Maven Central and are not
affected.

### 8.1 KotlinBottools (moves first, and fully)

| Existing file | Superseded by | Verdict |
|---|---|---|
| `build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts` | `build-base` and `build-jvm-library` | Follow-up: removed; its modules apply the JVM library plugin |
| `build-logic/src/main/kotlin/bottools.published-library.gradle.kts` | `build-publishing` | Follow-up: removed; its modules apply the publishing plugin |
| `build-logic/src/main/kotlin/BotToolsBuild.kt` | Settings, Gradle's `group` and `version`, the catalog | Follow-up: removed. `UMBRELLA` and `FEATURE_MODULES` stay KotlinBottools' own and need a new home |
| `JavaFloorScan.kt`, `VerifyJavaFloor.kt` | The Java-floor check | Follow-up: removed |
| `LoggingBackendScan.kt`, `VerifyNoLoggingBackend.kt` | The logging-backend check | Follow-up: removed |
| `ReleasableMetadataScan.kt`, `VerifyReleasableMetadata.kt` | The release-metadata check | Follow-up: removed; the pins set at `bottools/build.gradle.kts:22` become a setting |
| `UmbrellaJarScan.kt`, `VerifyUmbrellaSourcesJar.kt`, `VerifyUmbrellaJavadocJar.kt` | The umbrella-jar checks | Follow-up: removed; the registrations at `bottools/build.gradle.kts:35` and `:43` become a setting. The umbrella's construction stays in that script (F3) |
| `build-logic/build.gradle.kts`, `build-logic/settings.gradle.kts` | Nothing: the build is removed | Follow-up |
| `build-logic/src/test/`: the component, deterministic and integration tests of the conventions, `PublishToMavenLocalEndToEndTest`, `ConfigurationCacheReuseNonFunctionalTest`, the harness | This repository's tests | In scope now as ports; KotlinBottools' copies are removed in its move |
| `build-logic/src/test/`: `RootScriptsAgreementGatingTest`, `WorkflowsAgreementGatingTest`, `DokkaAggregationEndToEndTest`, `StrictPinConsumerEndToEndTest`, `ProjectSiteAccessibilityNonFunctionalTest` | Nothing: they test KotlinBottools' own scripts, workflows and site | Stay in KotlinBottools; they need a home once `build-logic` is gone |
| `settings.gradle.kts` (the included build and the plugin version lines), `build.gradle.kts` (the `apply false` lines, the aggregate) | The README's settings block and root block | Follow-up: rewritten by hand; not covered by a plugin (F3) |
| `config/detekt/detekt.yml` | The baseline shipped in `build-base` | Follow-up: dropped, or kept for KotlinBottools' own overrides |
| `bottools-core/.../annotation/SupportedExtension.kt` | `markers-core` | Follow-up: replaced; the package changes to `com.spartanlabs.annotation`. KotlinBottools is at `1.0.0-SNAPSHOT` with no release tag, so the change breaks no released API |

**What its move needs:** floor 21, its marker name, the test package suffix `bottools`, its repository URL and branch
`main`, its POM texts, the strict pins and the umbrella modules as settings; its `release.yml` passing the tag in the
framework's release-tag property instead of `bottools.releaseTag` (`KotlinBottools/.github/workflows/release.yml:41`); Kotlin
2.5.0-RC to 2.5.0; the serialization compiler plugin requested at the catalog's Kotlin version; its required CI job
`build-logic (TestKit)` removed together with the ruleset entry; its `CONTRIBUTING.md`, `CHANGELOG.md` and
`docs/dashboards/systems.json` lines that name `build-logic`. **What blocks it:** only the first release.

### 8.2 WebTools (its JVM modules first)

| Existing file | Superseded by | Verdict |
|---|---|---|
| `build-logic/src/main/kotlin/webtools.kotlin-jvm-library.gradle.kts` | `build-jvm-library` and `build-publishing` | Follow-up: removed once `webtools-udp`, `-scraping` and `-browser` move |
| `build-logic/src/main/kotlin/webtools.published-library.gradle.kts` | `build-publishing` | Follow-up: stays until the multiplatform modules move too |
| `build-logic/src/main/kotlin/WebToolsBuild.kt` (the floor, the test levels, `registerVerifyJavaFloor`) | Settings, the test sets, the Java-floor check | Follow-up: stays while the multiplatform plugins use it |
| `build-logic/src/main/kotlin/JavaFloorScan.kt`, `VerifyJavaFloor.kt` | The Java-floor check | Follow-up: stay while the multiplatform plugin uses them |
| `build-logic/src/main/kotlin/webtools.kotlin-multiplatform-library.gradle.kts`, `webtools.kotlin-common-check.gradle.kts` | Nothing in this design | Follow-up after F1 |
| Its tests of the JVM conventions | This repository's tests | Follow-up: removed with the files they test |

**What its move needs:** Kotlin 2.2.0 to 2.5.0; a JDK 21 toolchain where it has none, with a newer foojay resolver;
explicit API mode, the binary-compatibility check and its dumps, detekt and the two metadata checks arriving for the
first time in the JVM modules; per-module versions kept in each module. **What blocks it:** the first release for the JVM
modules; F1 for `webtools-http` and `webtools-feeds`, whose hand-built test-fixtures variant no plugin covers. Until F1,
WebTools carries both the framework and a reduced `build-logic`.

### 8.3 MyGameTools (all JVM; the most new conventions)

| Existing file | Superseded by | Verdict |
|---|---|---|
| `build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts` | `build-base` and `build-jvm-library` | Follow-up: removed. The `api` dependencies it adds to every module (`:18-25`) are the library's own and move to its module scripts |
| `build-logic/src/main/kotlin/gametools.published-library.gradle.kts` | `build-publishing` | Follow-up: removed |
| `build-logic/src/main/kotlin/GameServerPortsLock.kt` | Nothing: it is MyGameTools' own | Stays, in a reduced build logic or in the module scripts. It reaches the test-set tasks by their Stable Core names |
| `gametools/build.gradle.kts:72-107` (the inline umbrella guards) | The umbrella-jar checks | Follow-up: replaced by the setting, with three modules |
| Its two umbrella tests in `build-logic/src/test/` | This repository's tests of the umbrella checks | Follow-up: removed |
| `gametools-core/.../annotation/SupportedExtension.kt` | `markers-core` | Follow-up: replaced. The package change is in a published library's API, so it is a breaking change for MyGameTools, in a major release of its own |

**What its move needs:** Kotlin 2.2.0 to 2.5.0, Dokka 2.2.0 to 2.3.0; a Java floor where it has none; explicit API mode
across a code base that has no `public` modifiers; the first binary-compatibility dumps; detekt; `failOnWarning`, which
R-104 already requires of it; group `io.github.spartanlabsgaming`, the Gaming theme with two logos and an HTML footer,
its organization URL and the test package root `com.spartanlabs.gaming.testing` as settings; toolchain 23 kept or moved
to 21. **What blocks it:** only the first release.

> **Corrected 2026-12-15 (#8 as built):** the framework carries Dokka 2.3.1, for the reason in section 3's note on A8.

### 8.4 GeneralTools (waits for the multiplatform library plugin)

| Existing file | Superseded by | Verdict |
|---|---|---|
| `build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts` | Nothing in this design | Follow-up after F1 |
| `build-logic/src/main/kotlin/generaltools.published-library.gradle.kts` | `build-publishing`, once it accepts a multiplatform module | Follow-up after F1 |
| `build-logic/src/main/kotlin/generaltools.test-sets.gradle.kts`, `.../build/TestLevels.kt` | The named test sets | Follow-up after F1; its `-PtestLevel` filter gives way to the seven tasks |
| `.../build/GeneralToolsBuild.kt`, `Catalog.kt`, `Rehearsal.kt` | The settings and the catalog in part | Follow-up after F1; the rehearsal repository is GeneralTools' own |
| `src/commonMain/kotlin/generaltools/SupportedExtension.kt` | `markers-core`, once it has JavaScript and Wasm targets | Follow-up after F6. Its copy has no `CONSTRUCTOR` target and is used in shared code, so the JVM-only markers cannot replace it |

**What blocks it:** F1, F6, its Gradle wrapper (9.0.0), and its own unfinished multiplatform move, GeneralTools#7, on
whose branch its build logic is.

### 8.5 SpartanGraphics (its build logic in progress)

The verdicts are for the build logic of SpartanGraphics#3 as it stands on its branch; its default branch has no
`build-logic` yet. Its helper files are in `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/`.

| Existing file | Superseded by | Verdict |
|---|---|---|
| `build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts`, which also applies the publishing convention | `build-jvm-library` and `build-publishing` | Follow-up: removed once `graphics-desktop` moves. The dependencies it adds to every module (the BOM platform, the pinned standard library, kotlin-logging, slf4j) are the library's own and move to its module scripts |
| `build-logic/src/main/kotlin/spartangraphics.kmp-library.gradle.kts` | Nothing in this design | Follow-up after F1, for `graphics-core` |
| `build-logic/src/main/kotlin/spartangraphics.publishing.gradle.kts` | `build-publishing` | Follow-up: stays while `graphics-core` and `graphics-bom` use it; a BOM is no module kind of this design |
| `SpartanBuild.kt`, `Catalog.kt` | Settings | Follow-up: removed with the conventions that read them |
| `Floor.kt` (language and API version 2.2, from the catalog's floor entry) | The Kotlin language and API version setting | Follow-up |
| `PublicApi.kt` (explicit API mode; the Kotlin Gradle plugin's ABI validation through `checkKotlinAbi`) | `build-jvm-library`'s explicit API mode and binary-compatibility check | Follow-up: the JVM module goes from the Kotlin plugin's validation to `apiDump` and `apiCheck`, or waits for F5 |
| `TestSets.kt` (a `-PtestSet` filter over six sets) | The named test sets | Follow-up: the filter gives way to the seven tasks |
| `Docs.kt` (Dokka, and the `verifyDokkaSourceSets` check) | `build-publishing`'s API documentation | Follow-up: the Dokka conventions move; `verifyDokkaSourceSets` has no counterpart in this design and stays SpartanGraphics' own |
| `VerifyBomCoverage.kt` | Nothing in this design | Stays SpartanGraphics' own |

**What its move needs:** Kotlin 2.4.21 to 2.5.0; its language and API version 2.2 and its floor and toolchain 21 as
settings; detekt and the published-output checks for the first time. **What blocks it:** the first release for
`graphics-desktop`; F1 for `graphics-core`; SpartanGraphics#3 itself.

### 8.6 MyGameServer (one published module, no build logic)

| Existing file | Superseded by | Verdict |
|---|---|---|
| `build.gradle.kts:29-59`, the `mavenPublishing` block (Maven Central, signing, the coordinates, the POM) | `build-publishing` | Follow-up: replaced by the publishing plugin and its settings |
| `build.gradle.kts:1-7`, the plugins (Kotlin/JVM 1.9.24 with the serialization plugin, `application`, `kotlin-dsl`, `com.vanniktech.maven.publish` 0.36.0) | `build-publishing`, and `build-jvm-library` if the module takes the library conventions | Follow-up |

**What its move needs:** Kotlin 1.9.24 to 2.5.0; the base plugin's conventions (the toolchain, detekt, the test sets) and
the published-output checks arriving for the first time. Whether an application takes the JVM library plugin's explicit
API mode and binary-compatibility check is settled in its own move. **What blocks it:** only the first release.

### 8.7 Organization rules and documents

Each row but the last is a cross-repository follow-up in `SpartanLaboratories/.github`. The rules that name
per-repository build logic stay true until a library moves; R-25, R-30, R-135 and the release process change before this
work needs them, as their rows say.

> **Corrected 2026-12-23 (#14 as built):** R-150 (Versioning) has replaced R-25, so R-25 reads as R-150 wherever this
> document names it. The three changes the first release needed are made; the rows below say which.

| Rule or document | What it says today | What happens |
|---|---|---|
| R-1091, in R-133 | A multiplatform library keeps its conventions in an included `build-logic` | Unchanged by this work: no multiplatform library can move before F1. This repository's own `build-logic` meets it for the markers. Revised with F1 |
| R-134's worked example | Names WebTools' constant and its `verifyJavaFloor` | Repointed at the framework's floor setting and check once WebTools' JVM modules move |
| R-104 (R-1017, R-1018, R-1021) and its worked example, MyGameTools | "In a build with a convention plugin for published modules, apply Dokka there"; every publishing convention sets the Dokka javadoc jar; the theme in each module | The module-level lines become "the framework's publishing plugin does this". The root-level lines (the aggregate, `apply false`) stay as they are until F3 |
| R-12's paragraph on a build file moved onto shared build logic | Describes how such a move is proved | Unchanged; it governs how each library's move is verified |
| R-25 | A version moves when a consumer would see a difference in an artifact's API, its behaviour, the dependencies it publishes or the artifact itself, and a breaking change is always a major release | Gains a sentence before the first release: build tooling that carries third-party tools is versioned by what a release does to its own surface (section 9); what a carried tool's move does to a consumer's own checks, or to the standard library a consumer publishes, does not make the release major. **Closed** by [SpartanLaboratories/.github#35](https://github.com/SpartanLaboratories/.github/issues/35), in a wider form: R-150, which replaced R-25, says of every published library that what a dependency's new version does to the library's own public surface decides how far the library's version moves. It lists no build tool's surface: the framework says what its own is (section 9) |
| R-30 | All Kotlin code logs through kotlin-logging | Gains a sentence before `base-plugin` lands: Gradle plugin and task code logs through Gradle's logger (section 6.3) |
| R-135 | Every repository keeps one `CHANGELOG.md` | Gains a sentence before the first release: a repository with a second version line keeps that line's CHANGELOG in the line's module, and the root file names each of its releases with a link. **Closed** by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33) |
| The organization's release process | Identifies a published module as one that applies `com.vanniktech.maven.publish` and declares `coordinates(...)`, and opens each GitHub release with a section of the repository's `CHANGELOG.md` | Before the first release, opens a module's release with the module's own `CHANGELOG.md` when it has one, so a markers release reads `markers-core/CHANGELOG.md`. Before the first library moves, recognises a module published through the framework's publishing plugin, which applies the base plugin of `com.vanniktech.maven.publish` and declares no `coordinates(...)`. **Closed** for the change before the first release by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33). The change before the first library moves is open |
| Each library's `docs/dashboards/systems.json`, `CONTRIBUTING.md`, `README.md` | Name `build-logic` and its tasks | Rewritten in each library's move |

## 9. Extension and stability

The framework is a library of build logic, so R-132 applies to it in this form: the conventions are the mechanism, and
every value a library might reasonably disagree with is a setting whose default is the organization's.

| Surface | Open or closed | Tier |
|---|---|---|
| The three plugin ids | Closed: fixed strings | Stable Core |
| The extension name `spartanBuild`, its settings types, their members, block shapes and element types | Open by parameter: every policy value is a setting. Closed to subclassing: Gradle creates the instances. Grows only by new members and new blocks | Stable Core |
| Every setting's default | Part of the setting: a new setting's default reproduces the earlier behaviour, and a changed default is a major release. The default Kotlin language and API version therefore stays 2.5 through `1.x` | Stable Core |
| The task names: `gatingTest`, `componentTest`, `integrationTest`, `deterministicTest`, `e2eTest`, `nonfunctionalTest`, `uatTest`; `apiDump`, `apiCheck`; `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar`, `verifyUmbrellaJavadocJar`; `dokkaGeneratePublicationHtml` | Closed | Stable Core. Where a name is a third party's today (`apiDump`, `apiCheck`, the Dokka task), the framework keeps the name if the tool behind it changes |
| The dump location `api/<project>.api` | Closed | Stable Core |
| The release-tag property's name | Closed: a library's release passes it, and a renamed property would drop the tag from the check without a failure | Stable Core |
| The artifact coordinates, the catalog's coordinates | Closed | Stable Core |
| The catalog's alias names | Closed: a library's scripts name them, and a removed or renamed alias fails its script compile; none can be put behind an opt-in. Grows only by new aliases | Stable Core. The versions the entries hold are not promised: they move with the carried tools |
| The versions of the carried tools (Kotlin, Dokka, detekt, the validator, the publishing plugin, the JUnit BOM, logback) | Not a library's to set, apart from the Kotlin language and API version | No promise: a move is versioned by what it does to the surface above (Versioning, below) |
| The base plugin's target seam (test-set registration and test dependencies for a target) | Open: it exists so another target plugin can be built on the base. Public, behind an opt-in marker that `build-base` owns | Experimental: no plugin outside this repository's first target plugin has been built against it. It graduates when F1 is built on it |
| detekt's task names | — | No promise. What is promised is that `check` type-resolves every compilation with the baseline; detekt's 2.0 milestone may still rename its tasks |
| The third-party DSLs reachable from a library's script | The library's escape hatch | No promise |
| The checks' report files and failure texts | — | No promise |
| The plugin, task and scan classes | Closed: internal | Not API |
| `com.spartanlabs.annotation.SupportedExtension`: its name, package, targets and retention; `markers-core`'s coordinates | Closed: an annotation | Stable Core, on the markers' version line |
| The supported Gradle range | — | A documented statement: built and tested on 9.7.1; later 9.x is expected to work; a Gradle release that breaks the carried Kotlin plugin is answered by a framework release that carries a newer one. The plugins do not refuse a newer Gradle |

> **Corrected 2026-12-22 (#11 as built):** the markers' Stable Core surface also holds two floors: the classes run on
> Java 11, and a Kotlin 2.2.0 compiler reads them. Raising either is a major release of the markers line, and the README
> and `markers-core/CHANGELOG.md` say so. `SupportedExtensionComponentTest`, `MarkersPublicationGatingTest` and
> `MarkersConsumersEndToEndTest` hold both. See [`11-markers/plan.md`](11-markers/plan.md#52-the-two-floors),
> section 5.2.

- **No Supported Extension surface at `1.0.0`.** Every seam a library reaches is a setting, and the settings are Stable
  Core. The plugin modules therefore do not depend on `markers-core`, and the two version lines share no dependency. If a
  Supported Extension seam is added later, `build-base` gains a dependency on a released `markers-core`.
- **Additive growth.** A new setting arrives with a default that reproduces the earlier behaviour. A new call is an
  overload, never a new parameter. The plugin modules' own binary-compatibility check covers the settings types, and a
  test compiles each script snippet the README documents.
- **The framework's own opt-in marker** lives in `build-base`, as a library's does in the library.
  > **Corrected 2026-12-28 (#69 as built):** from `1.2.0` the marker is also on one value of a setting,
  > `TestFixturesPublication.PUBLISHED`. So "the settings are Stable Core" above holds for every setting except this
  > value and what follows from it alone. Those are Experimental, since one library's hand-built variant was all the
  > evidence for them, and graduate once a consumer has built against them. The rest of the block `testFixtures` and the
  > name of its check's task are Stable Core. See
  > [`69-test-fixtures/final-implementation.md`](../69-test-fixtures/final-implementation.md).
- **Versioning.** A release of the framework line is versioned under R-25 by what it does to the framework's own surface:
  the plugin ids, the settings and their defaults, the task names and the catalog's alias names. A release that breaks any of
  it is a major release, one that adds to it a feature release, and one that changes none of it a fix release (R-25's
  `fix:` row). A move of a carried tool is versioned the same way. What it does to a library's own build does not
  count: new findings in its `check`, a `detekt.yml` that no longer validates, an `apiCheck` that fails until new dumps are
  written, a standard library that moves in what the library publishes. A carried-tool move changes the dependencies the
  plugins publish, so it always moves a version, and the CHANGELOG records it under `Changed`, naming the tool, both
  versions and what a library may see (R-135). A breaking change to the Experimental target seam is no major release
  (R-25). R-25 does not name build tooling that carries other tools; it gains a sentence for it (section 8.7). The
  markers line is versioned as any library is, by what a release does to the annotation and its coordinates.
  > **Corrected 2026-12-23 (#14 as built):** the rule is R-150, which says this of every published library (section
  > 8.7). The framework's own surface also holds the place of the API dump, the name of the release-tag property and
  > the coordinates. [`README.md`](../../../README.md#how-releases-are-versioned) lists it for a library.

## 10. Alternatives considered

- **The plugin modules in an included build, so the catalog and the markers apply the framework's plugins.** It would
  exercise the publishing plugin on real modules of this repository. It does not fit: the plugin modules themselves would
  still need conventions of their own, the catalog and the multiplatform markers are the two kinds of module the plugins
  do not support, a markers release would be built by unreleased plugin code, and a release could not name the plugin
  modules from the root build. It would also put the unreleased plugins in the place of any released version this
  repository applies: an included build's projects take the place of external modules with their coordinates, and its
  plugins mask a Central plugin of the same id. It would win if the framework's plugins supported a Gradle plugin module,
  a catalog and a multiplatform module, and if releases were cut per build.
- **`build-logic` building every module after the first release as well.** Nothing would move after a release, but the
  framework's conventions would then run on sample libraries in the tests and never on a module of this repository, and
  nothing here would use the artifacts as Central serves them. It would win if no bot and no one moved the pin after a
  release: a pin nobody moves goes stale, as the binary-compatibility validator's pin on itself has, a minor line behind
  its latest release.
- **The plugin modules' compile, analysis and test conventions from the latest release too**, with `build-logic` keeping
  their publication, their `java-gradle-plugin` wiring and their nested-build test support. Each plugin module would be
  configured from two sources, and the JVM library plugin beside `java-gradle-plugin` on one module is untested, for
  little more than the two test modules give.
- **The latest release building every module, each kind once the framework supports it.** Its next steps need
  publishing support for a Gradle plugin module and for a catalog, which no library uses, and the release process would
  first have to recognise a module that declares no `coordinates(...)`. The markers' step waits for F1 and can be weighed
  with it.
  > **Corrected 2026-12-25 (#23 as built):** the roadmap takes up this alternative and the one before it: the plugin
  > modules and the catalog first, the markers after them
  > ([section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build)).
- **A dynamic version (`latest.release`, `1.+`) in place of the pin.** Gradle accepts one in a plugins block and caches
  it for 24 hours, so one commit could resolve another release on another day: a release tag could not be rebuilt as it
  was, and a defective release would reach every build, the build of its own fix included, until the dynamic version
  was replaced by an exact one. A lock file would make it reproducible, but the lock file would then be the pin, and no
  bot moves a build script's lock file.
- **Precompiled script plugins for the published plugins**, as every library's build logic is written today. Gradle
  advises against publishing them, a script's id is tied to its package and file name, so the ids could not sit under
  `io.github.spartanlaboratories.build` with the code in `com.spartanlabs.build`, and every script would become a public
  plugin id. They stay the form of this repository's unpublished `build-logic`.
- **One settings extension per plugin.** Three top-level names that share nothing, for one product a library configures as
  one thing. It is the fallback if assumption A4 fails.
- **Gradle properties as the settings.** They are untyped, and every name would become a Stable Core string.
- **One publishing plugin per target, or a platform call made by each library plugin.** The first adds Stable Core ids
  that detection makes unnecessary. The second couples two published modules and leaves a module with no library plugin
  unconfigured.
- **The per-compilation detekt wiring in the JVM library plugin**, over its compilations, as KotlinBottools has it. The
  multiplatform library plugin would then repeat it. The base plugin carries detekt and can react to the Kotlin plugin ids
  as detekt does.
- **A catalog declared in code with the file generated from it, or versions kept in the plugins with the catalog
  generated from them.** The same build cannot import a generated file in its settings, and the catalog module would have
  to read other projects' state, which isolated projects forbid.
- **The Kotlin Gradle plugin's own ABI validation now.** Its opt-in "may be changed or removed in any future release", and
  its names have changed twice. It becomes the tool once it is stable (F5).
- **A separate JVM-only markers artifact.** Adding targets later would change what its users depend on.
- **A default list inside a collection setting, with `append` documented.** A library that wrote `add` would silently
  check against none of the framework's barred modules. Keeping the framework's list out of the setting removes the
  mistake.
- **The framework's own checks applied to the framework's modules.** Not possible in a build that produces them; the
  acceptance tests assert the same facts from the published files.

## 11. Decomposition

Each unit is a sub-issue of #1, lands on its own, leaves the repository building with its tests green, and stays at
`1.0.0-SNAPSHOT`. Each unit adds its part to the README and its entry under `## [Unreleased]` in the CHANGELOG of its
version line (R-135).

| # | Slug | Title | Scope | Blocked by |
|---|---|---|---|---|
| 1 | `repository-build` | The repository's own build | The Gradle 9.7.1 wrapper, the settings and root scripts, `gradle/libs.versions.toml` with the conventions' versions and the second catalog file, the included `build-logic` with the conventions of section 6.1 for plugin modules, published modules and tests (not the markers' conventions), laid out as separate plugins by concern, with no included build that carries the framework's coordinates, the two version declarations at `1.0.0-SNAPSHOT`, the root Dokka aggregate with the branding files, the licence, `CONTRIBUTING.md`, the root `CHANGELOG.md` for the framework line with its `Unreleased` section, and the README's first form. No published module yet. | — |
| 2 | `test-harness` | The TestKit harness | Module `test-harness` (section 6.8): the ported workspace, nested-build, sample-project and report readers, the plugin source with its two forms, the throwaway signing key, and their component tests. A smoke test proves a nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves from a file repository. | `repository-build` |
| 3 | `ci` | Continuous integration | `ci.yml` with the three jobs of section 6.10, pinned actions, and the agreement test of the job names. Names the ruleset on `main` as a repository setting to apply. | `repository-build`, `test-harness` |
| 4 | `base-plugin` | The base plugin | Module `build-base` (section 6.3): `spartanBuild` and the base settings types, the toolchain convention, detekt with the baseline task, the layering of a library's file and the per-compilation wiring, the named test sets and the test dependencies behind the target seam, the opt-in marker for that seam, the generated constants with the framework's own version, the logging rule of section 6.3, and its tests by set, among them the seeded-violation test. Proves assumptions A2 and A7. | `repository-build`, `test-harness` |
| 5 | `jvm-library-plugin` | The JVM library plugin | Module `build-jvm-library` (section 6.4): Kotlin/JVM, the language and API version, the floor's compiler options and Java compatibility, explicit API mode, the binary-compatibility check with the opt-in marker, the call to the target seam, the failure on a `build-base` of another framework version (section 7.1), and its tests. Proves assumption A1. | `base-plugin` |
| 6 | `publishing-plugin` | The publishing plugin: publication and API documentation | Module `build-publishing` without the checks (section 6.5): the publication, signing, the jars, the POM, the platform detection in both application orders, the Dokka conventions, the four settings blocks (the checks block as a shell), the rejection of unsupported modules, the failure on a `build-base` of another framework version (section 7.1), and its tests. Proves assumptions A3, A4 and A8. | `base-plugin` |
| 7 | `publication-checks` | The published-output checks | The four checks of section 6.6 in `build-publishing`: the scans and tasks made generic from KotlinBottools', their settings, their wiring to `check` and before publication, the lazy version read, and their tests by set. | `publishing-plugin` |
| 8 | `version-catalog` | The published version catalog | Module `build-catalog` (section 6.2): the catalog publication with the three plugin aliases at the build's version, and the tests of its plugin entries and its alias set. The tests that tie a plugin module to the file belong to each plugin's unit. | `repository-build` |
| 9 | `markers` | The markers module | Modules `markers-core` and `markers-core-commoncheck` (section 6.7) with their conventions in `build-logic`: the annotation, the root-POM rewrite, Java 11, language and API version 2.3 with the standard library at 2.3.0, the JavaScript compile check with its guard, the consumer proofs against a file repository, and `markers-core/CHANGELOG.md` with its `Unreleased` section. Proves assumptions A5 and A6. | `repository-build`, `test-harness` |
| 10 | `acceptance` | The acceptance tests | Module `acceptance-tests` (section 6.9): the end-to-end and nonfunctional sets over the published file repository, the issue's second acceptance criterion as a test, and the assertions on the framework's own files. Proves assumption A11 as far as a file repository can, and measures A9. | `jvm-library-plugin`, `publication-checks`, `version-catalog`, `test-harness` |
| 11 | `project-site` | The project site | `website/`, `pages.yml` and the site's checks (section 6.11). Names the Pages source as a repository setting to apply. | `ci`, `base-plugin` |
| 12 | `first-release` | The first release | Both version lines to `1.0.0`; the README's account of how a library applies the framework (the settings block, the module block, the root block of a multi-module library, a plugin the framework does not carry, the Gradle range, how the framework's releases are versioned), with the test in `acceptance-tests` that compiles each of its script snippets (section 9); the first `## [1.0.0]` section in each line's CHANGELOG, the root file naming the markers release with a link to it; the settings surface frozen. The release itself follows the landing, as one invocation over the five modules. | every other unit |

**Landing order:** as numbered. Units 4 to 9 need not be strictly serial: `version-catalog` and `markers` depend only on
the first two units, and `jvm-library-plugin` and `publishing-plugin` both follow `base-plugin` without depending on each
other. `project-site` may land any time after its two blockers.

**Where each open point of the research is settled:**

| Open point | Settled |
|---|---|
| The catalog's aliases; versioning a carried-tool move; the ABI tool's one-time dump change | Section 9: every alias name is Stable Core, and every release, these moves included, is versioned by what it does to the framework's own surface |
| The release-metadata check on a Gradle plugin module, a catalog and a multiplatform root | None is a supported module at `1.0.0` (section 6.5); the rule for each arrives with its support |
| The default branch, the footer text, the POM's inception year | `publishing-plugin`, under the rule of section 6.3 that no library's value and no constant year becomes a default |
| Signing in the tests at a release version | Section 7.3: a throwaway key from the harness |
| Dokka issue 4620 | Assumption A8, in `publishing-plugin` |
| Gradle after 9.8.1 | Section 9: a documented range, no refusal |
| Building this repository's own modules with a release of the framework | Section 5: after the first release, the latest release builds the two test modules at a pinned version (F10); `build-logic` builds the rest |
| Which mechanism generates the constants; the settings' exact names and minor defaults; the release-tag property's name; the CI job split | The unit that owns each |

> **Settled 2026-12-15 (#8 as built):** the default branch is `HEAD`, GitHub's own name for whichever branch is the
> default. The footer is required: it has no default. The POM's inception year has no default either, and the POM leaves
> it out while it is unset. Dokka issue 4620 is settled by Dokka 2.3.1 (section 3's note on A8). See
> [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#55-the-four-blocks), section 5.5.

> **Corrected 2026-12-22 (#11 as built):** signing in the tests at a release version is settled with no key: a test
> publication is unsigned at every version (section 7.3's note). See
> [`11-markers/plan.md`](11-markers/plan.md#54-the-signing-rule), section 5.4.

## 12. Risks at the systems level

- **Two copies of the conventions in this repository.** `build-logic` configures the framework's modules by hand, so it
  can drift from what the plugins give a library. The acceptance tests assert the published files; the baseline file and
  the catalog are shared, not copied.
- **A frozen surface on unproven ground.** The settings shape rests on assumption A4 and on three pre-release or incubating
  tools (detekt 2.0.0-alpha.7, `configureBasedOnAppliedPlugins`, Dokka with an unreleased fix). The freeze is at the last
  unit, after every assumption has been tested.
- **A library's script compile depends on the plugin modules' metadata version.** A plugin module compiled at a language
  version above what Gradle's embedded Kotlin reads breaks every library's script compile. The acceptance tests assert the
  metadata version of the published plugin jars.
- **Every library meets the defaults at once when it moves**: Kotlin 2.5.0, explicit API mode, detekt, the checks. That
  cost is each library's move (section 8); the framework keeps it visible by making every such value a setting.
- **Cross-repository.** `SpartanLaboratories/.github`: the rules of section 8.7, among them the sentences R-25, R-30 and
  R-135 gain and the release process's reading of a module's own CHANGELOG, which the first release needs.
  KotlinBottools, WebTools, MyGameTools, GeneralTools, SpartanGraphics and MyGameServer: one move each. SpartanGraphics#3
  is building a fifth library's own conventions while this work is built, which raises the cost of that library's move.
  No protocol or shared type changes; the one type that moves between repositories is `@SupportedExtension`, whose
  package change is a breaking change for MyGameTools and GeneralTools when they adopt it.
- **Repository settings outside the tree.** The ruleset that requires the CI jobs and the Pages source are set by hand;
  until then the workflows run but gate nothing.
- **Performance shape.** Every integration, end-to-end and nonfunctional test starts a nested Gradle build, and the
  published-repository tests first publish the framework line's modules, three of them with Dokka jars. The time is
  unmeasured (assumption A9). One nested run per test class, many assertions on it, keeps the count low.
  > **Corrected 2026-12-23 (#12 and #13 as built):** `build-logic`'s integration and nonfunctional tests, the project
  > site's checks, start no nested build (section 6.11). The time is measured: A9 is false on a hosted runner, so CI
  > runs each set that starts nested builds in a job of its own, and the required plugin-test check passes only when
  > each of those jobs passes. See
  > [`12-acceptance-tests/final-implementation.md`](12-acceptance-tests/final-implementation.md#acceptance),
  > criterion 4, and [`13-project-site/final-implementation.md`](13-project-site/final-implementation.md#verification).
- **The first release is one event with five modules and three marker artifacts.** Central's validation of the marker
  artifacts and the catalog is first met then (assumption A11). A failed validation publishes nothing, so both lines stay
  unreleased together.
