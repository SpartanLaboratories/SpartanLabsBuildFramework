# Plan: the latest release builds test-harness and acceptance-tests

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#23][i23], "test-harness and acceptance-tests built by the
  latest release", follow-up F10 of the design of [#1][i1]. The same change marks, in the older documents, what only the
  release of 2026-12-24 could show ([8.2](#82-what-maven-central-serves-for-100),
  [8.3](#83-marks-on-the-older-documents)).
- **Architecture:** unit 2, slug `self-hosting`, of the roadmap after 1.0.0: [section
  7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build) of its architecture, with the unit's row
  in section 10.1. The framework's design is
  [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md), sections 4 (F10), 5 ("After
  the first release"), 6.1 and 10. Evidence this plan rests on: the roadmap's findings,
  [`own-build-on-a-release.md`](../65-roadmap-after-1-0-0/research/own-build-on-a-release.md), and the design's
  [`self-hosting-gradle-mechanics.md`](../1-jvm-build-framework/research/self-hosting-gradle-mechanics.md). This plan
  has no research of its own.
- **Branch:** `feat/issue-23-self-hosting`, cut from `main` at `c60fbcf`. The plan is committed with the work.
- **What this plans:** the import of the released catalog in the settings, the root's lines, the two modules' scripts on
  the release's JVM library plugin, the Dependabot file, the tests that hold these to each other, the contributors'
  guide, and the marks on the older documents.
- **Status:** planning only. No version moves: nothing published changes.

## 1. Requirements

1. The framework's latest release, as Maven Central serves it, builds `test-harness` and `acceptance-tests` through its
   JVM library plugin. `build-logic` builds every other module.
2. The release is named once, at one exact version, by the import of the released catalog in the settings. The root
   script requests the plugin with `alias(...) apply false`, and the two modules apply it by alias, as the README tells
   a library to.
3. `build-logic` takes nothing from a release and always builds without one.
4. Each of the two modules switches off, in its own script, what its sources do not meet as they are. No source file of
   either module changes to meet it.
5. Everything the two modules' tests check today is still checked, under the same tasks. A setting of the two scripts
   that could go wrong without a failure gets a test. Each setting the test harness has today is kept, or its change is
   named ([section 7](#7-the-harnesss-settings-carried-over)).
6. Dependabot may move the version of the imported catalog and nothing else. It offers a later release only where that
   release and the version in the settings end in the same letter, or neither ends in one. The other moves are made by
   hand, such as `1.0.0` to `1.0.0a`, and `1.0.0a` to `1.0.1` ([5.1](#51-what-names-the-release)).
7. No published file changes and no version moves.
8. CI, the release workflow and the Pages workflow run as before.
9. The older documents say what the release of 2026-12-24 settled, with the evidence, and what stays open.

### How the points of the issue are met

| # | Point | Built in | Proved by |
|---|---|---|---|
| 1 | The settings import the released catalog. | [6.1](#61-settingsgradlekts) | `RootBuildFilesGatingTest` |
| 2 | The root `plugins {}` block requests the JVM library plugin with `apply false`. | [6.2](#62-buildgradlekts) | `RootBuildFilesGatingTest` |
| 3 | The two modules apply it by catalog alias. | [6.3](#63-test-harnessbuildgradlekts), [6.4](#64-acceptance-testsbuildgradlekts-and-its-api-dump) | `HarnessModuleGatingTest`, `AcceptanceModuleGatingTest`, and every set of both modules |
| 4 | Each module switches off what its sources do not meet. | [6.3](#63-test-harnessbuildgradlekts), [6.4](#64-acceptance-testsbuildgradlekts-and-its-api-dump) | the modules' `check` |
| 5 | A Dependabot file lets the version of the imported catalog move, and nothing else. The moves that Dependabot does not offer, `1.0.0` to `1.0.0a` and `1.0.0a` to `1.0.1` among them, are made by hand ([5.1](#51-what-names-the-release)). | [6.5](#65-githubdependabotyml-new) | `RootBuildFilesGatingTest` for the file. What Dependabot offers is read in its source, and no run here has shown it. |

## 2. Current state

**Baseline.** `main` at `c60fbcf`, where both version lines are `1.0.0` (`gradle.properties:6`, `:10`), the versions on
Maven Central. Since the tag `1.0.0` (`5fc7442`) no file of `build-base`, `build-jvm-library`, `build-publishing` or
`build-catalog` has changed, so the line numbers this plan gives for them are the release's too.

### 2.1 The build today

| Place | Today | What this unit does there |
|---|---|---|
| `settings.gradle.kts:1-3`, `:15-18` | The header says that every convention comes from `build-logic`; one catalog, `buildLibs`, beside Gradle's default `libs`. | The third catalog, `spartan`, and the header. |
| `build.gradle.kts:1-4`, `:6-12` | `base`, the Kotlin JVM plugin with `apply false`, Dokka. | Three more lines and the header. |
| `test-harness/build.gradle.kts:18-22`, `:24-42`, `:44-68`, `:70-72` | The conventions `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`; Java 17 and API version 2.4 through Kotlin's and Java's own blocks; the dependencies; the five declared sets. | The release's plugin and the nested-build convention; both levels in `spartanBuild`; what is switched off; the same dependencies and the standard library; the five sets named. |
| `acceptance-tests/build.gradle.kts:19-23`, `:25-41`, `:43-47` | The same three conventions and compiler settings; the three declared sets and the harness. | The same as above, with detekt alone switched off and logback left out of the tests' run time. |
| `build-logic/src/main/kotlin/buildframework.kotlin-jvm.gradle.kts:10-19`; `buildframework.test-sets.gradle.kts:18-62` | What the two modules take today: the toolchain and the standard library; the set tasks, the selection on `test` and the JUnit dependencies. | Unchanged. `build-catalog` keeps both for its tests, and the plugin modules and `markers-core` keep the second. |
| `build-logic/src/main/kotlin/buildframework.nested-build-tests.gradle.kts:6-11` | The lock, the TestKit home and the timeout on the three nested-build tasks, "whichever plugin registers them". | Unchanged. Both modules keep it. |
| `build-logic/build.gradle.kts:138-143`, `:150-173` | The repository files `build-logic`'s tests read, as inputs of those tests. | The Dependabot file joins them. |
| `RootBuildFilesGatingTest`, both `TestSetsGatingTest` classes, `AcceptanceModuleGatingTest` | They read the scripts as text. The last three fail on the new scripts: they look for the three conventions and for `testSets { declare(...) }`. | They hold the new text to the same rules. |
| `.github/` | No Dependabot file. | A new one. |
| `CONTRIBUTING.md:27-28`, `:137`, `:141`, `:146`, `:152`, `:229`, `:258`, `:270-273`, `:295`, `:327` | They say or imply that `build-logic` builds the two modules. | They say what the release builds, with a section of their own after `:159` and a line after `:348`. |
| `CHANGELOG.md:9-14` | `## [Unreleased]` with a `### Fixed` group. | A `### Changed` group before it. |

### 2.2 What the release's plugin does in a module

From the source of `build-jvm-library` and `build-base` (paths under `src/main/kotlin/com/spartanlabs/build/` of each).
The plugin:

- applies the base plugin, `java-library`, the Kotlin JVM plugin and the binary-compatibility validator
  (`jvm/BuildJvmLibraryPlugin.kt:109-114`); detekt comes with the base plugin once the Kotlin plugin is there
  (`BuildBasePlugin.kt:53-62`), and `check` runs its `detektMain` and `detektTest` (`CompilationAnalysis.kt:43-49`);
- turns explicit API mode on where no mode is chosen (`jvm/BuildJvmLibraryPlugin.kt:68`);
- compiles Kotlin and Java at the Java floor of `spartanBuild`, and Kotlin at its language version (default 2.5) and its
  API version (`jvm/BuildJvmLibraryPlugin.kt:59-87`), on the JDK 21 toolchain (`BuildBasePlugin.kt:44-49`, `:68`);
- registers one task for each of the organization's seven test sets, each of which passes when it selects no test
  (`TargetSeam.kt:33-48`), and leaves Gradle's `test` task without a filter, so `test` runs every set;
- adds the JUnit BOM, Jupiter and `kotlin-test-junit5` to the tests, and the JUnit launcher and logback to their run
  time (`TargetSeam.kt:67-77`).

It brings the Kotlin plugin, detekt and the validator with it. It brings neither Dokka nor the Maven publish plugin,
which come with the publishing plugin.

### 2.3 What the two modules meet of it

On `1.0.0` with nothing switched off:

| Convention | `test-harness` | `acceptance-tests` |
|---|---|---|
| Explicit API mode | 20 declarations name no visibility, so the main source does not compile: `ModuleMetadata.kt:80-85`, `:96` (10), `PomFile.kt:77-81` (5), `ResolutionReport.kt:43-47` (5). | Met: it has no main source. |
| The API check | No dump. | No dump. The plugin writes an empty one, since nothing is public. |
| detekt | 344 findings: `MaxLineLength` 223, `StringShouldBeRawString` 105, `MagicNumber` 16. | 57 findings: `MaxLineLength` 53, `StringShouldBeRawString` 2, `NestedBlockDepth` 1, `LongMethod` 1. |
| `test` | It would run the integration and nonfunctional sets too. | It would run the end-to-end and nonfunctional sets too. |
| logback at run time | It has it already. | It does not have it. The harness brings Gradle's own slf4j provider, and slf4j would find two. |

The three source files stand in `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`.

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| 1 | The hosted runners resolve the release through CI's mirror as a build here did ([5.6](#56-ci-the-release-workflow-and-the-pages-workflow)). | The mirror stands before Maven Central and does not replace it, so a file it lacks comes from Central. If neither answers, the required checks fail before the merge. |
| 2 | Dependabot reads the version of a catalog that the settings import, and GitHub accepts its change to `settings.gradle.kts` (the roadmap's assumption A12; [findings](../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#5-what-can-name-the-release), section 5: two such pull requests merged in other repositories on 2026-12-23 and 2026-12-24). It has not run in this repository. | Every move is made by hand, in a change of its own, as those that Dependabot never offers are ([5.1](#51-what-names-the-release)). Nothing else rests on it. |
| 3 | A later release runs on this build's Gradle and beside its own tools (the roadmap's assumption A11). | The change that would take it up fails its checks and is not made. |

## 4. Non-goals

- Changing the sources of the two modules so that they meet explicit API mode, the API dump or detekt: the unit
  `test-modules-conventions` of the roadmap
  ([section 10.3](../65-roadmap-after-1-0-0/architecture.md#103-what-waits-and-for-what)).
- The release building any other module: the roadmap's units `self-publication` (5b, [#79][i79]) and
  `markers-on-a-release` (13a, [#80][i80]).
- `build-logic` taking anything from a release, or a helper in it for the test-set lines of the two scripts
  ([5.5](#55-the-test-sets)).
- A mirror for the Pages workflow ([#74][i74]), which resolves the release from Maven Central as it resolves the build's
  other plugins.
- Dependabot for any other dependency, for the wrapper or for the actions of the workflows.
- The neighbouring issues
  ([the roadmap, section 2.2](../65-roadmap-after-1-0-0/architecture.md#22-the-open-issues-of-this-repository)):
  - [#38][i38], the in-memory project helper is tested in `build-base`, and [#35][i35], a smoke test of the plugin's
    behaviour in two gating sets. Both come after this one.
  - [#29][i29], the system type and the adoption state of entries of the state board.
  - [#57][i57], a release of one module beside an upload of another is not refused.
  - [#70][i70], the one Gradle version the framework is built and tested on.
  - [#71][i71], the Java floor's check for a module that is not published.
- An edit of the README, of `gradle/build.versions.toml` or of `gradle/libs.versions.toml`.

## 5. Design

The two modules apply the framework exactly as the README tells a library to do in a module that is not published: with
the first plugin alone (`README.md:76`). They take one convention from `build-logic`, the nested-build one, which no
release holds.

```mermaid
flowchart LR
    settings["settings.gradle.kts<br/>imports the released catalog as spartan"] --> root["build.gradle.kts<br/>build.jvm.library, apply false"]
    root --> two["test-harness<br/>acceptance-tests"]
    logic["build-logic"] --> others["every other module"]
    logic -- "nested-build-tests" --> two
```

### 5.1 What names the release

- One line in the settings, `create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }`. The
  catalog's own entries carry the plugins' versions, so `spartan.plugins.build.jvm.library` needs none, and every plugin
  of the framework this build ever applies follows the one line. The name `spartan` is the one the README gives.
- The catalog resolves from the repositories of `dependencyResolutionManagement`, which are Maven Central alone
  (`settings.gradle.kts:14`). The plugin resolves from `pluginManagement`'s (`:7`). Neither block changes.
- One exact version. With a range or `+`, one commit would build with different releases on different days.
- It is not `version` of `gradle.properties`, which names what this source is and moves at a release. The two are equal
  at `1.0.0` only because nothing has been released since. No test ties one to the other or names `1.0.0`: the test asks
  for one exact release version, so a change that moves it needs no edit of a test.
- Not in `gradle/build.versions.toml`: GitHub refuses Dependabot's change to a catalog file that the settings declare
  ([findings](../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#5-what-can-name-the-release), section 5). Not
  in `gradle/libs.versions.toml`: `build-catalog` publishes every entry of that file.
- Dependabot offers a later release only where that release and the version in the settings end in the same letter, or
  neither ends in one. A bug fix of the framework may add a letter (`README.md:166-167`), so the moves in the last
  column are made by hand:

  | The settings at | It offers | It does not offer |
  |---|---|---|
  | `1.0.0` | `1.0.1`, `1.1.0`, `2.0.0` | `1.0.0a`, `1.0.1a` |
  | `1.0.0a` | `1.0.1a`, `1.1.0a` | `1.0.0b`, `1.0.1`, `1.1.0`, `2.0.0` |

  This is read in Dependabot's source as of 2026-12-23, and no run here has shown it ([assumption 2](#3-assumptions)).
  Dependabot drops each release whose [ending is not that of the current version][dependabot-ending]. Before that, while
  the current version is no pre-release, it drops [every pre-release][dependabot-prerelease], and it takes
  [an `a` or a `b`][dependabot-letters] for the mark of one.
- A version that Maven Central does not serve fails the build at its start:
  `Could not resolve all artifacts for configuration 'incomingCatalogForSpartan0'` and
  `Could not find io.github.spartanlaboratories:build-catalog:9.9.9`, with the address it looked at.
- `build-logic` has settings of its own (`build-logic/settings.gradle.kts`), which import the two catalog files alone.
  A gating test holds that its settings, its script and those two files name nothing of the framework's group, so it
  builds whatever a release does.

### 5.2 One copy of each carried tool

- Gradle gives each module a script class loader whose parent is the root script's. A class the parent has is taken from
  there. What the root's `plugins {}` block resolves therefore serves every module, and the copy a `build-logic`
  convention brings to a module is hidden behind it. Within the root's block the usual rule for one class path holds: of
  two versions the newer wins
  ([`self-hosting-gradle-mechanics.md`](../1-jvm-build-framework/research/self-hosting-gradle-mechanics.md), F4).
- Today the root names the Kotlin plugin and Dokka, so detekt and the validator come from `build-logic`, at the versions
  of `gradle/libs.versions.toml`. With the release's plugin on the root script and nothing else, every module, the
  plugin modules and `markers-core` included, would get the release's detekt and validator, and a newer version in
  `gradle/libs.versions.toml` would do nothing.
- So the root names both, from this build's own catalog, with `apply false`, as it already names the Kotlin plugin.
  Measured, with detekt 2.0.0-alpha.7 in the release (`build-catalog` and `markers-core-commoncheck` have no detekt):

  | The build | detekt in every module that has it |
  |---|---|
  | Today, with `gradle/libs.versions.toml` at 2.0.0-alpha.8 | alpha.8 |
  | The release's plugin on the root script alone, `libs` at alpha.8 | alpha.7: the newer version in the file does nothing |
  | detekt and the validator named beside it, `libs` at alpha.8 | alpha.8 |
  | The same, `libs` at alpha.6 | alpha.7, the release's |

- What follows: a tool moved in `gradle/libs.versions.toml` moves for every module at once, as today; a version below
  the release's does nothing; a tool that a later release adds to its plugin gets its line in the block. The Kotlin
  plugin is still loaded once for the whole build. A gating test holds the block's lines, so a line cannot be dropped as
  unused.
- Dokka needs no such line: the root applies it itself, and the JVM library plugin does not bring it.

### 5.3 What each module takes, and from where

| What | Today | With this change |
|---|---|---|
| The Kotlin JVM plugin and the JDK 21 toolchain | `buildframework.kotlin-jvm` | The release. |
| Java 17, Kotlin API version 2.4 | The script, in Kotlin's and Java's blocks. | The script, in `spartanBuild { }`. |
| The standard library | `buildframework.kotlin-jvm` | The script. `gradle.properties:17` turns the Kotlin plugin's own dependency off, and the release's plugin, which leaves it to the Kotlin plugin, adds none. |
| The set tasks | `buildframework.test-sets`, for the declared sets. | The release, for all seven. The script says which the module has ([5.5](#55-the-test-sets)). |
| JUnit, `kotlin-test` | `buildframework.test-sets` | The release, at the same versions. |
| The lock, the TestKit home and projects folder, the 30-minute timeout | `buildframework.nested-build-tests` | The same. |
| Explicit API mode, the API check, detekt | None. | The release. The script switches off what the sources do not meet ([5.4](#54-what-the-sources-do-not-meet)). |

- The release's plugin is applied first and the convention second. The convention configures its three tasks by name,
  whichever plugin registers them (`buildframework.nested-build-tests.gradle.kts:6-9`).
- The configurations of both modules were compared before and after: the class paths, their attributes, and each named
  set's filter, system properties, timeout, launcher and failure on no match are the same. The differences are those
  that [section 7](#7-the-harnesss-settings-carried-over) names.
- `java-library` adds a class-folder variant, so the modules that test with the harness compile against its class folder
  and no longer its jar. The classes are the same files, and the tests of every module still run on the jar.
- `acceptance-tests` leaves logback out of its run time, so its tests log through Gradle's own slf4j provider, as today.
- Four settings could go wrong in a script while the module's other tests in `check` still passed, so gating tests hold
  them ([6.8](#68-test-harnesss-tests), [6.9](#69-acceptance-tests-tests)): Java 17, the Kotlin API version, the
  standard library and, in `acceptance-tests`, the run time without logback. The first is read from the header of a
  class file, and the last in the test JVM. The other two show in nothing that is built, so their tests read the script:
  the class files of both modules are the same at API version 2.4 and 2.5, and the standard library also comes with
  other libraries.

### 5.4 What the sources do not meet

- `test-harness` switches off three conventions: explicit API mode
  (`kotlin { explicitApi = ExplicitApiMode.Disabled }`), the API check (`apiValidation { validationDisabled = true }`)
  and detekt (every `Detekt` task disabled). `acceptance-tests` switches off detekt alone. Each goes through the tool's
  own setting or task, in one region of the script that says why. The README names the first as the way to turn the mode
  off.
- `acceptance-tests` keeps explicit API mode and the API check, which cost it nothing: it has no main source. `apiCheck`
  needs the empty dump `api/acceptance-tests.api`, committed as the README asks of a module without a public
  declaration.
- detekt is switched off by its tasks and not by a configuration of its own: a rule file per module would list what no
  one acts on, and would have to be kept valid against each new detekt.
- The work this leaves, the unit `test-modules-conventions`, is in
  [section 13](#13-sequencing-and-follow-ups).

### 5.5 The test sets

- The value `testSets` in each script names the sets the module has. Two statements make it count: each named set's task
  fails when it selects no test, as a set declared through `buildframework.test-sets` does today; and `test` selects the
  named sets that start no nested build, so `check` stays free of them. `TestSet` and `selectedByTest` are
  `build-logic`'s own (`TestSet.kt:15`, `:58-59`), which the nested-build convention brings to the script.
- A script that named none of the gating, component and deterministic sets would leave `test` without a filter, and
  `test` would run everything. Both modules name the gating set.
- Two gating tests per module read the script: the named sets are exactly the set folders, and the two statements stand.
  The first also has the list of the module's sets, so a set that a module gains or loses changes the folder, the script
  and that list.
- A set the module does not have now has a task that passes without a test, so `./gradlew e2eTest` also runs
  `:test-harness:e2eTest`, which finds nothing.
- `buildframework.test-sets` cannot stay beside the release's plugin: both register the same task names. A helper in
  `build-logic` for the two statements would serve two modules; [#79][i79], which moves four more, is the place to weigh
  one.

### 5.6 CI, the release workflow and the Pages workflow

- **CI** (`ci.yml`) needs no edit. Its init script puts the mirror before Maven Central in the settings' plugin and
  dependency repositories, and the catalog import resolves from the second. A build with an empty Gradle home and that
  script asked the mirror for the catalog, the plugin's marker and both plugin modules, and Maven Central for none of
  them.
- **The release workflow** (`release.yml`) runs on a pull request only when it changes `gradle.properties` or
  `release.yml` itself, and by hand. This change touches neither, and Dependabot's touches `settings.gradle.kts` alone.
  A pull request that moves `version` leaves the settings at the release Maven Central serves, so its rehearsal never
  asks for the version it is about to publish.
- **The organization's workflow it calls** (`library-rehearse.yml` in SpartanLaboratories/.github) runs each module's
  `build` and `publishToMavenLocal` with no mirror. The catalog import and the release's plugin then come from Maven
  Central, as every other plugin of this build does there. Both steps passed here without the mirror.
- **The Pages workflow** resolves the release from Maven Central too. Its missing mirror is [#74][i74].

### 5.7 Seams, openness and stability

- Nothing here is published and nothing has a stability tier.
- The seams inside the build are the catalog's name and aliases, which are the published catalog's;
  `buildframework.nested-build-tests`, which configures tasks another plugin registers; and the value `testSets`, which
  the gating test reads as text, so its list must not nest a parenthesis.
- The way back for a module is its former script: `buildframework.kotlin-jvm` and `buildframework.test-sets` stay in
  `build-logic`, where other modules apply them and its tests cover them.
- Errors, mutability, concurrency: a wrong version fails at the start ([5.1](#51-what-names-the-release)); no task gains
  shared state; the configuration cache is stored and reused, and both modules' `check` passes with isolated projects
  on. No logging event is added.

### 5.8 When a release is at fault

- A release that fails this build's checks: the change that would take it up is not merged.
- A fault found after it was taken up: the version goes back in the change that fixes it.
- A fault in a tool the release carries: a newer version of the tool goes into `gradle/libs.versions.toml` or into the
  root script's own line, and the whole build takes it.
- The roadmap's table for the later steps is in its
  [section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build).

## 6. File-by-file changes

Every block is the full text of what changes. A `diff` block applies to the file at `c60fbcf`.

### 6.1 `settings.gradle.kts`

```diff
@@ -1,4 +1,5 @@
-// The root build: every published and test module of the framework is a project of this build, and its conventions
-// come from the included build-logic. This build's own plugins and dependencies resolve from Maven Central alone;
-// build-logic's settings declare the repositories of its own build.
+// The root build: every published and test module of the framework is a project of this build. The conventions of
+// test-harness and acceptance-tests come from the framework's latest release, those of every other module from the
+// included build-logic. This build's own plugins and dependencies resolve from Maven Central alone; build-logic's
+// settings declare the repositories of its own build.
 
@@ -15,4 +16,8 @@
     // libs is gradle/libs.versions.toml, Gradle's default; buildLibs holds what only this repository's build needs.
+    // spartan is the catalog of the framework's latest release. Its version names that release for every plugin of the
+    // framework this build applies, and it stands here alone: .github/dependabot.yml says which of its moves Dependabot
+    // makes and which are made by hand.
     versionCatalogs {
         create("buildLibs") { from(files("gradle/build.versions.toml")) }
+        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }
     }
```

### 6.2 `build.gradle.kts`

The header comment and the `plugins` block become the following. The rest of the file stays.

```kotlin
// The root project has no source. It holds the project-wide API reference, one Dokka aggregate over the published
// modules that have Kotlin source, the plugin classpath that aggregate and the framework's latest release need, and a
// task for each test set that starts nested builds. Its check also runs build-logic's tests, and its integrationTest
// and nonfunctionalTest run build-logic's sets of those names.

plugins {
    base
    // Dokka and the Kotlin Gradle plugin share one plugin classloader on the root classpath. Without the Kotlin plugin
    // there, the aggregate renders every module empty.
    alias(libs.plugins.kotlin.jvm) apply false
    alias(libs.plugins.dokka)
    // The framework's latest release, which builds test-harness and acceptance-tests, brings detekt and the validator
    // into that classloader, and every module gets the copy loaded there, whatever version build-logic asks for. Both
    // are named here from this build's own catalog too, and Gradle loads the newer of the two versions.
    alias(spartan.plugins.build.jvm.library) apply false
    alias(libs.plugins.detekt) apply false
    alias(libs.plugins.binary.compatibility.validator) apply false
}
```

### 6.3 `test-harness/build.gradle.kts`

From the top of the file to the end of the region "test sets" it becomes the following. The three regions after it, the
files the samples copy, the files the gating tests read and the planted variables, stay as they are.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.selectedByTest
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import dev.detekt.gradle.Detekt
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
//endregion

// The TestKit harness: lets a test describe a sample build, run it as a nested build and read what it produced. The
// framework's latest release builds it, at the version the root settings import the catalog at. It is never published
// and is not a member of the Dokka aggregate, so it applies no publication convention. Its tests are the
// organization's sets: gating, component and deterministic run under `test` and `check`; integration and nonfunctional
// start nested builds, run on their own tasks and are not on `check`.

plugins {
    alias(spartan.plugins.build.jvm.library)
    id("buildframework.nested-build-tests")
}

//region compilation
spartanBuild {
    // A plugin module is Java 17, and so are the variants its test class paths ask for: a harness of a newer Java would
    // not resolve there.
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    // gradleTestKit() puts Gradle's own Kotlin standard library, 2.4.0, beside this module's 2.5.0 on every classpath the
    // harness reaches, in no guaranteed order. At API version 2.4 every standard-library call compiled here exists in
    // both, whichever comes first, as in buildframework.plugin-module for its own reason.
    kotlinApiVersion = "2.4"
}
//endregion

//region the conventions of a published library that the sources do not meet
// The plugin holds a library to explicit API mode, a committed API dump and the organization's detekt rules. The
// harness is not published, and its sources meet none of the three.
kotlin { explicitApi = ExplicitApiMode.Disabled }
apiValidation { validationDisabled = true }
tasks.withType<Detekt>().configureEach { enabled = false }
//endregion

//region dependencies
dependencies {
    // gradle.properties turns the Kotlin plugin's own standard-library dependency off, so the module declares it.
    implementation(kotlin("stdlib"))
    // GradleRunner and BuildResult are in the harness's signatures. This is also everything of Gradle the harness uses:
    // TestKit, the Gradle API, Groovy and Gradle's slf4j 2 API and provider.
    api(gradleTestKit())

    // R-30: kotlin-logging on slf4j, internal to the harness. kotlin-logging's POM does not bring slf4j-api, so it is declared.
    implementation(buildLibs.kotlin.logging)
    implementation(buildLibs.slf4j.api)
    // Gradle module metadata (.module files) as a JSON tree: no compiler plugin, no reflection.
    implementation(buildLibs.kotlinx.serialization.json)
    // The throwaway signing key. Gradle's own copy of BouncyCastle is relocated and not on the classpath under these names.
    implementation(buildLibs.bouncycastle.bcpg)

    // LogbackProviderSessionListener implements a JUnit Platform interface; the framework's plugin adds the launcher at
    // run time only. Versionless: the JUnit BOM manages it.
    testImplementation(buildLibs.junit.platform.launcher)
    // The logging backend of this module's own tests only: a library ships none, and a consumer's tests get Gradle's provider.
    // LogbackProviderSessionListener names it only while slf4j binds: as a system property of the Test tasks, the name
    // would also reach the copies of slf4j in Gradle's test worker and in the Tooling API, which cannot load logback, and
    // every nested build. The framework's plugin adds logback at run time only; the tests compile against it as well: they
    // record the harness's log events with logback's own appender, and the listener's component test binds to a logback
    // context of its own.
    testImplementation(libs.logback.classic)
}
//endregion

//region test sets
// The sets this module has. The framework's plugin registers a task for each of the organization's sets, lets one
// without tests pass, and runs every set under `test`. A set named here fails when it selects no test, and `test`
// selects those of them that start no nested build.
val testSets = setOf(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION, TestSet.NONFUNCTIONAL)

testSets.forEach { set -> tasks.named<Test>(set.taskName) { filter.isFailOnNoMatchingTests = true } }
tasks.test { filter { selectedByTest(testSets).forEach(::includeTestsMatching) } }
//endregion
```

### 6.4 `acceptance-tests/build.gradle.kts` and its API dump

From the top of the file to the end of the region "tests" it becomes the following. The regions after it (the four
publications, the README, the files the gating tests read) stay. New file `acceptance-tests/api/acceptance-tests.api`,
empty: `./gradlew :acceptance-tests:apiDump` writes it.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.selectedByTest
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import dev.detekt.gradle.Detekt
//endregion

// The acceptance tests: the framework-line modules as a library meets them, from the files they publish. The tests read
// the four modules' test publications and run nested builds that take the plugins and the catalog from those files
// alone. The framework's latest release builds the module itself, at the version the root settings import the catalog
// at. The module is never published and is not a member of the Dokka aggregate, so it applies no publication
// convention. Its tests are the organization's sets: gating runs under `test` and `check`; end-to-end and nonfunctional
// start nested builds, run on their own tasks and are not on `check`.

plugins {
    alias(spartan.plugins.build.jvm.library)
    id("buildframework.nested-build-tests")
}

//region compilation
spartanBuild {
    // The harness is Java 17, the floor of a plugin module, and so are the variants the tests' class paths ask for.
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    // The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, so the
    // tests compile at API version 2.4, where every standard-library call exists in both.
    kotlinApiVersion = "2.4"
}
//endregion

//region the convention of the framework's plugin that the sources do not meet
// The tests do not meet the organization's detekt rules.
tasks.withType<Detekt>().configureEach { enabled = false }
//endregion

//region tests
// The sets this module has. The framework's plugin registers a task for each of the organization's sets, lets one
// without tests pass, and runs every set under `test`. A set named here fails when it selects no test, and `test`
// selects those of them that start no nested build.
val testSets = setOf(TestSet.GATING, TestSet.E2E, TestSet.NONFUNCTIONAL)

testSets.forEach { set -> tasks.named<Test>(set.taskName) { filter.isFailOnNoMatchingTests = true } }
tasks.test { filter { selectedByTest(testSets).forEach(::includeTestsMatching) } }

dependencies {
    // gradle.properties turns the Kotlin plugin's own standard-library dependency off, so the module declares it.
    implementation(kotlin("stdlib"))
    testImplementation(project(":test-harness"))
}

// The framework's plugin adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests
// log through, and beside logback slf4j would find two.
configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
//endregion
```

### 6.5 `.github/dependabot.yml`, new

```yaml
# Dependabot moves one version: that of the framework's latest release, which the settings name in the catalog they
# import and which builds test-harness and acceptance-tests. Every other version of this build moves by hand. A step
# that adds, changes or drops a letter at the end of this one is made by hand too: Dependabot offers none from 1.0.0 to
# 1.0.0a, or from 1.0.0a to 1.0.0b or 1.0.1.
version: 2
updates:
  - package-ecosystem: gradle
    directory: /
    schedule:
      interval: weekly
    allow:
      - dependency-name: io.github.spartanlaboratories:build-catalog
    commit-message:
      prefix: build
```

The interval is weekly because the framework releases at most a few times a month, and a few days' delay costs nothing.
`allow` keeps the update to the one name, although Dependabot reads every catalog and script of the build.
Dependabot's security updates are switched off for this repository, so nothing but this update opens a pull request. The
prefix gives the commit the type its change has. The comment says which moves are made by hand
([5.1](#51-what-names-the-release)).

### 6.6 `build-logic/build.gradle.kts`

```diff
@@ -139,4 +139,4 @@
  * The absolute path of the repository's root, for the gating, integration and nonfunctional tests, which read its
- * catalogs, properties, scripts, workflows, `.gitattributes` and `.gitignore`, README and changelogs, branding files,
- * Dokka styles, project site and API dumps.
+ * catalogs, properties, scripts, workflows, Dependabot file, `.gitattributes` and `.gitignore`, README and changelogs,
+ * branding files, Dokka styles, project site and API dumps.
  */
@@ -165,2 +165,3 @@
         "../.github/gradle/maven-central-mirror.init.gradle.kts",
+        "../.github/dependabot.yml",
         // The project site: its files, which the site's tests read and the assembly test copies, and the API dump of each
```

The new line stands on its own: `WorkflowsGatingTest` looks for the init script's line as it is. A test of
`RootBuildFilesGatingTest` looks for the new one ([6.7](#67-build-logics-tests)): without it, Gradle would take the
tests as up to date after a change to the Dependabot file.

### 6.7 `build-logic`'s tests

`RootBuildFilesGatingTest.kt`: five new tests, one shared helper in place of the lines the markers' check test had, and
the class KDoc.

```diff
@@ -31,10 +31,13 @@
  * Gradle's retries of a failing repository and how long a release waits for Maven Central, by a name the Maven publish
  * plugin on the build's classpath knows; the wrapper names Gradle 9.7.1 with a checksum; the root settings include
- * build-logic alone as a build and each module as a project, name the root project, never name the Gradle Plugin
- * Portal and resolve from Maven Central alone, failing on a project repository; the root script's `check` runs
- * build-logic's, its Dokka aggregate has each published module with an API reference, the repository's name, no module
- * version, `failOnWarning`, the organization's theme and footer, and it has a task for each test set that starts nested
- * builds, and its `integrationTest` and `nonfunctionalTest` depend on build-logic's; the root settings import
- * `buildLibs`, and build-logic's both catalog files; the script of `markers-core-commoncheck` applies
+ * build-logic alone as a build and each module as a project, name the root project, never name the Gradle Plugin Portal
+ * and resolve from Maven Central alone, failing on a project repository; the root script's `check` runs build-logic's,
+ * its Dokka aggregate has each published module with an API reference, the repository's name, no module version,
+ * `failOnWarning`, the organization's theme and footer, and it has a task for each test set that starts nested builds,
+ * and its `integrationTest` and `nonfunctionalTest` depend on build-logic's; the root settings import `buildLibs` and,
+ * as `spartan`, the catalog of one release of the framework, and build-logic's settings both catalog files; build-logic
+ * takes nothing from a release; the root script loads the release's JVM library plugin with detekt and the validator of
+ * this build's own catalog and applies none of them; Dependabot may move the release's version and nothing else, and
+ * its file is an input of the tests that read it; the script of `markers-core-commoncheck` applies
  * `buildframework.common-check`, which is all that compiles the markers for JavaScript; `.gitignore` keeps the `build`
  * directories under `src/main` and `src/test`; `.gitattributes` keeps `gradlew` at LF, batch files at CRLF and the jar
@@ -50,4 +53,9 @@
         Properties().apply { load(StringReader(readRepositoryFile(path))) }
 
+    // The lines of a build script's plugins block, up to its closing brace, without the blank ones and the comments.
+    private fun pluginLines(path: String): List<String> = readRepositoryFile(path).lines().map(String::trim)
+        .dropWhile { it != "plugins {" }.drop(1).takeWhile { it != "}" }
+        .filterNot { it.isEmpty() || it.startsWith("//") }
+
     //region gradle.properties and the wrapper
     @JUnitTest
@@ -171,4 +179,20 @@
 
     @JUnitTest
+    fun `the root settings import the catalog of one release of the framework as spartan`() {
+        val settings = readRepositoryFile("settings.gradle.kts")
+
+        assertTrue(
+            // The spartan catalog created from the framework's published one, at the exact version of a release: a
+            // range, a "+" or a -SNAPSHOT is no match. The import is all its block holds, so a line that overrides an
+            // entry of the catalog is no match either.
+            //language=RegExp
+            Regex("""create\("spartan"\)\s*\{\s*from\("io\.github\.spartanlaboratories:build-catalog:\d+\.\d+\.\d+[a-z]?"\)\s*\}""")
+                .containsMatchIn(settings),
+        )
+        // The settings name nothing else of the framework, so no second version of it.
+        assertEquals(2, settings.split("io.github.spartanlaboratories").size)
+    }
+
+    @JUnitTest
     fun `build-logic's settings import libs and buildLibs from the two catalog files`() {
         val settings = readRepositoryFile("build-logic/settings.gradle.kts")
@@ -186,8 +210,33 @@
         )
     }
+
+    @JUnitTest
+    fun `build-logic takes nothing from a release of the framework`() {
+        // Its settings, its script and the two catalog files they read: none names the framework's group, so it builds
+        // whatever a release does.
+        listOf(
+            "build-logic/settings.gradle.kts", "build-logic/build.gradle.kts",
+            "gradle/libs.versions.toml", "gradle/build.versions.toml",
+        ).forEach { assertFalse("io.github.spartanlaboratories" in readRepositoryFile(it), it) }
+    }
     //endregion
 
     //region the root build script
     @JUnitTest
+    fun `the root script loads the release's JVM library plugin with the tools it carries and applies none of them`() {
+        assertEquals(
+            listOf(
+                "base",
+                "alias(libs.plugins.kotlin.jvm) apply false",
+                "alias(libs.plugins.dokka)",
+                "alias(spartan.plugins.build.jvm.library) apply false",
+                "alias(libs.plugins.detekt) apply false",
+                "alias(libs.plugins.binary.compatibility.validator) apply false",
+            ),
+            pluginLines("build.gradle.kts"),
+        )
+    }
+
+    @JUnitTest
     fun `the root check depends on build-logic's check`() {
         assertTrue(
@@ -265,10 +314,43 @@
     @JUnitTest
     fun `markers-core-commoncheck applies buildframework common-check alone`() {
-        val script = readRepositoryFile("markers-core-commoncheck/build.gradle.kts").lines().map(String::trim)
-        // The lines of the plugins block, up to its closing brace, without the blank ones and the comments.
-        val applied = script.dropWhile { it != "plugins {" }.drop(1).takeWhile { it != "}" }
-            .filterNot { it.isEmpty() || it.startsWith("//") }
+        assertEquals(
+            listOf("""id("buildframework.common-check")"""),
+            pluginLines("markers-core-commoncheck/build.gradle.kts"),
+        )
+    }
+    //endregion
+
+    //region Dependabot
+    @JUnitTest
+    fun `Dependabot may move the catalog the root settings import and nothing else`() {
+        // The file whole, without its comments, so a second update or a second allowed name fails.
+        assertEquals(
+            //language=yaml
+            """
+            |version: 2
+            |updates:
+            |  - package-ecosystem: gradle
+            |    directory: /
+            |    schedule:
+            |      interval: weekly
+            |    allow:
+            |      - dependency-name: io.github.spartanlaboratories:build-catalog
+            |    commit-message:
+            |      prefix: build
+            """.trimMargin(),
+            readRepositoryFile(".github/dependabot.yml").trim().lines().filterNot { it.startsWith("#") }
+                .joinToString("\n"),
+        )
+    }
+
+    @JUnitTest
+    fun `a change to the Dependabot file reruns the tests that read it`() {
+        // The lines of the input list in readsRepositoryFiles(), from the function's head to the list's end. A line
+        // that is commented out does not equal the entry.
+        val inputs = readRepositoryFile("build-logic/build.gradle.kts")
+            .substringAfter("fun Test.readsRepositoryFiles() {", "").substringAfter("inputs.files(", "")
+            .substringBefore(").withPropertyName(\"repositoryFiles\")").lines().map { it.trim() }
 
-        assertEquals(listOf("""id("buildframework.common-check")"""), applied)
+        assertTrue("\"../.github/dependabot.yml\"," in inputs, "$inputs")
     }
     //endregion
```

`ConventionsApplyGatingTest.kt`, its KDoc alone: an unpublished Kotlin module is a shape the conventions serve, and no
module of this repository has it any more.

```diff
@@ -38,7 +38,7 @@
 /**
- * Gating tests - the conventions applied together, in each module shape this repository's modules take: an unpublished
- * Kotlin module, a Gradle plugin module, a version catalog module, a multiplatform library module and its JavaScript
- * check module each apply their conventions and evaluate without failure, with one mark of each convention present. The
- * test's Gradle user home gives `markersVersion` and switches the warning for a JavaScript target with no environment
- * off, as the repository's `gradle.properties` does.
+ * Gating tests - the conventions applied together, in each module shape they serve: an unpublished Kotlin module, a
+ * Gradle plugin module, a version catalog module, a multiplatform library module and its JavaScript check module each
+ * apply their conventions and evaluate without failure, with one mark of each convention present. The test's Gradle
+ * user home gives `markersVersion` and switches the warning for a JavaScript target with no environment off, as the
+ * repository's `gradle.properties` does.
  */
```

### 6.8 `test-harness`'s tests

`TestSetsGatingTest.kt`:

```diff
@@ -6,7 +6,13 @@
 //endregion
 
+//region 3. Utility / Catch-all
+// 3.1 Java Standard library
+import java.io.File
+//endregion
+
 //region 4. Programming Infrastructure and Support
 // 4.3 Testing
 import kotlin.test.assertEquals
+import kotlin.test.assertTrue
 import org.junit.jupiter.api.Test as JUnitTest
 //endregion
@@ -14,21 +20,24 @@
 /**
  * Gating tests - the module's test sets: the folders of its test sources under `com/spartanlabs/testing`, `support`
- * aside, are the five sets, exactly the sets its build script declares, so no test sits in a set that no task of the
- * module runs.
+ * aside, are the five sets, exactly the sets its build script names, so no test sits in a set the script does not
+ * know; and the script makes the task of each of them fail when it selects no test, and `test` run those of them that
+ * start no nested build.
  */
 class TestSetsGatingTest {
 
+    private val module: File = repositoryDirectory.resolve("test-harness")
+
+    private val script: String = module.resolve("build.gradle.kts").readText()
+
     @JUnitTest
-    fun `the set folders under testing are exactly the sets the build script declares`() {
-        val module = repositoryDirectory.resolve("test-harness")
+    fun `the set folders under testing are exactly the sets the build script names`() {
         val folders = module.resolve("src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
             .filter { it.isDirectory && it.name != "support" }
             .map { it.name }
             .sorted()
-        val declarations = module.resolve("build.gradle.kts").readText()
-            .substringAfter("testSets {")
-            .substringBefore("}")
+        // The text up to the first closing parenthesis, so the list must not nest another.
+        val names = script.substringAfter("val testSets = setOf(").substringBefore(")")
         //language=RegExp
-        val declared = Regex("""TestSet\.([A-Z0-9]+)""").findAll(declarations)
+        val named = Regex("""TestSet\.([A-Z0-9]+)""").findAll(names)
             .map { it.groupValues[1].lowercase() }
             .sorted()
@@ -36,5 +45,15 @@
 
         assertEquals(listOf("component", "deterministic", "gating", "integration", "nonfunctional"), folders)
-        assertEquals(folders, declared)
+        assertEquals(folders, named)
+    }
+
+    @JUnitTest
+    fun `a named set fails without a test, and test runs the named sets that start no nested build`() {
+        val lines = script.lines()
+
+        listOf(
+            "testSets.forEach { set -> tasks.named<Test>(set.taskName) { filter.isFailOnNoMatchingTests = true } }",
+            "tasks.test { filter { selectedByTest(testSets).forEach(::includeTestsMatching) } }",
+        ).forEach { assertTrue(it in lines, it) }
     }
 }
```

`HarnessModuleGatingTest.kt`, new, beside it. Its three tests hold the script's two plugins and that nothing in it
publishes; Java 17, by the header of one of the module's class files; and, by the script's own lines, the Kotlin API
version and the standard library:

```kotlin
package com.spartanlabs.testing.gating.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.ByteBuffer
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the module's build. The script, read as text, applies the JVM library plugin of the framework's latest
 * release by its alias, at no version of its own, then the nested-build convention, and nothing that publishes; it
 * holds the module to Kotlin's API version 2.4 and declares the standard library. The module's own class files are Java
 * 17's.
 */
class HarnessModuleGatingTest {

    private val script: String = repositoryDirectory.resolve("test-harness/build.gradle.kts").readText()

    @JUnitTest
    fun `the script applies the release's plugin, then the nested-build convention, and nothing that publishes`() {
        val plugins = script.substringAfter("plugins {").substringBefore("}")

        assertEquals(
            listOf("alias(spartan.plugins.build.jvm.library)", """id("buildframework.nested-build-tests")"""),
            plugins.lines().map { it.trim() }.filter { it.isNotEmpty() },
        )
        listOf("buildframework.publication", "build.publishing", "maven-publish", "maven.publish")
            .forEach { assertFalse(it in script, it) }
    }

    @JUnitTest
    fun `the module compiles for Java 17`() {
        // A class file's header is eight bytes; the last two are its major version, big-endian.
        val type = ModuleMetadata::class.java
        val header = checkNotNull(type.getResourceAsStream("${type.simpleName}.class")).use { it.readNBytes(8) }

        assertEquals(JAVA_17_MAJOR, ByteBuffer.wrap(header).getShort(6).toInt())
    }

    @JUnitTest
    fun `the script holds the module to Kotlin's API version 2 4 and declares the standard library`() {
        // Whole lines, so a statement that is commented out is no match. No class file records the API version, and the
        // standard library also reaches the class path through the module's other libraries, so neither shows in what
        // is built.
        val lines = script.lines().map(String::trim)

        listOf("""kotlinApiVersion = "2.4"""", """implementation(kotlin("stdlib"))""").forEach { assertTrue(it in lines, it) }
    }

    private companion object {
        // The class-file major version of Java 17: the release number plus 44.
        const val JAVA_17_MAJOR = 61
    }
}
```

### 6.9 `acceptance-tests`' tests

`TestSetsGatingTest.kt`:

```diff
@@ -6,7 +6,13 @@
 //endregion
 
+//region 3. Utility / Catch-all
+// 3.1 Java Standard library
+import java.io.File
+//endregion
+
 //region 4. Programming Infrastructure and Support
 // 4.3 Testing
 import kotlin.test.assertEquals
+import kotlin.test.assertTrue
 import org.junit.jupiter.api.Test as JUnitTest
 //endregion
@@ -14,22 +20,24 @@
 /**
  * Gating tests - the module's test sets: the folders of its test sources under `com/spartanlabs/testing`, `support`
- * aside, are the three sets, exactly the sets its build script declares, so no test sits in a set that no task of the
- * module runs.
+ * aside, are the three sets, exactly the sets its build script names, so no test sits in a set the script does not
+ * know; and the script makes the task of each of them fail when it selects no test, and `test` run those of them that
+ * start no nested build.
  */
 class TestSetsGatingTest {
 
+    private val module: File = repositoryDirectory.resolve("acceptance-tests")
+
+    private val script: String = module.resolve("build.gradle.kts").readText()
+
     @JUnitTest
-    fun `the set folders under testing are exactly the sets the build script declares`() {
-        val module = repositoryDirectory.resolve("acceptance-tests")
+    fun `the set folders under testing are exactly the sets the build script names`() {
         val folders = module.resolve("src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
             .filter { it.isDirectory && it.name != "support" }
             .map { it.name }
             .sorted()
-        // The text up to the first closing brace, so the block must not nest another.
-        val declarations = module.resolve("build.gradle.kts").readText()
-            .substringAfter("testSets {")
-            .substringBefore("}")
+        // The text up to the first closing parenthesis, so the list must not nest another.
+        val names = script.substringAfter("val testSets = setOf(").substringBefore(")")
         //language=RegExp
-        val declared = Regex("""TestSet\.([A-Z0-9]+)""").findAll(declarations)
+        val named = Regex("""TestSet\.([A-Z0-9]+)""").findAll(names)
             .map { it.groupValues[1].lowercase() }
             .sorted()
@@ -37,5 +45,15 @@
 
         assertEquals(listOf("e2e", "gating", "nonfunctional"), folders)
-        assertEquals(folders, declared)
+        assertEquals(folders, named)
+    }
+
+    @JUnitTest
+    fun `a named set fails without a test, and test runs the named sets that start no nested build`() {
+        val lines = script.lines()
+
+        listOf(
+            "testSets.forEach { set -> tasks.named<Test>(set.taskName) { filter.isFailOnNoMatchingTests = true } }",
+            "tasks.test { filter { selectedByTest(testSets).forEach(::includeTestsMatching) } }",
+        ).forEach { assertTrue(it in lines, it) }
     }
 }
```

`AcceptanceModuleGatingTest.kt`: the test of the plugins changes, two new tests hold what the harness's class holds of
its module, and the other four tests stay:

```diff
@@ -8,4 +8,9 @@
 //endregion
 
+//region 3. Utility / Catch-all
+// 3.1 Java Standard library
+import java.nio.ByteBuffer
+//endregion
+
 //region 4. Programming Infrastructure and Support
 // 4.3 Testing
@@ -17,10 +22,12 @@
 
 /**
- * Gating tests - the module's build script and its place in the build, read as text: the script applies the Kotlin/JVM,
- * test-set and nested-build conventions, in that order, and no publication convention, so the module is never
- * published; its end-to-end and nonfunctional sets publish the four framework-line modules to their test repositories
- * first, by each task's path, the same four the tests' repositories serve, read each test repository as an input and
- * receive the repository's root and the build's version as system properties; the end-to-end set reads the README as an
- * input; and the root settings include the module.
+ * Gating tests - the module's build script and its place in the build, read as text, and the module's class files,
+ * which are Java 17's: the script applies the JVM library plugin of the framework's latest release by its alias, at no
+ * version of its own, then the nested-build convention, and nothing that publishes, so the module is never published;
+ * it holds the module to Kotlin's API version 2.4 and declares the standard library; its end-to-end and nonfunctional
+ * sets publish the four framework-line modules to their test repositories first, by each task's path, the same four the
+ * tests' repositories serve, read each test repository as an input and receive the repository's root and the build's
+ * version as system properties; the end-to-end set reads the README as an input; and the root settings include the
+ * module.
  */
 class AcceptanceModuleGatingTest {
@@ -30,14 +37,31 @@
 
     @JUnitTest
-    fun `the script applies the three conventions in order and no publication convention`() {
+    fun `the script applies the release's plugin, then the nested-build convention, and nothing that publishes`() {
         val plugins = script.substringAfter("plugins {").substringBefore("}")
 
         assertEquals(
-            listOf("buildframework.kotlin-jvm", "buildframework.test-sets", "buildframework.nested-build-tests")
-                .map { """id("$it")""" },
+            listOf("alias(spartan.plugins.build.jvm.library)", """id("buildframework.nested-build-tests")"""),
             plugins.lines().map { it.trim() }.filter { it.isNotEmpty() },
         )
-        assertFalse("buildframework.publication" in script)
-        assertFalse("maven-publish" in script)
+        listOf("buildframework.publication", "build.publishing", "maven-publish", "maven.publish")
+            .forEach { assertFalse(it in script, it) }
+    }
+
+    @JUnitTest
+    fun `the module compiles for Java 17`() {
+        // A class file's header is eight bytes; the last two are its major version, big-endian.
+        val type = AcceptanceModuleGatingTest::class.java
+        val header = checkNotNull(type.getResourceAsStream("${type.simpleName}.class")).use { it.readNBytes(8) }
+
+        assertEquals(JAVA_17_MAJOR, ByteBuffer.wrap(header).getShort(6).toInt())
+    }
+
+    @JUnitTest
+    fun `the script holds the module to Kotlin's API version 2 4 and declares the standard library`() {
+        // Whole lines, so a statement that is commented out is no match. No class file records the API version, and the
+        // standard library also reaches the class path through the harness, so neither shows in what is built.
+        val lines = script.lines().map(String::trim)
+
+        listOf("""kotlinApiVersion = "2.4"""", """implementation(kotlin("stdlib"))""").forEach { assertTrue(it in lines, it) }
     }
 
@@ -88,3 +112,8 @@
         assertTrue("""include("acceptance-tests")""" in settings)
     }
+
+    private companion object {
+        // The class-file major version of Java 17: the release number plus 44.
+        const val JAVA_17_MAJOR = 61
+    }
 }
```

`LoggingProviderGatingTest.kt`, new, beside it. Its two tests run in the module's test JVM: slf4j finds Gradle's own
provider, which the harness brings, and no other, and is bound to it; and neither of logback's two artifacts is on the
class path:

```kotlin
package com.spartanlabs.testing.gating.build.acceptance

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.ServiceLoader
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.LoggerFactory
import org.slf4j.spi.SLF4JServiceProvider
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the logging provider in the module's test JVM: slf4j finds Gradle's own provider, which the harness
 * brings, and no other, and is bound to it; and logback, which the framework's JVM library plugin adds to the tests'
 * run time, is not on the class path.
 */
class LoggingProviderGatingTest {

    @JUnitTest
    fun `slf4j finds Gradle's provider alone and is bound to it`() {
        val providers = ServiceLoader.load(SLF4JServiceProvider::class.java).map { it.javaClass.name }

        assertEquals(listOf("org.gradle.internal.logging.slf4j.StaticLoggerProvider"), providers)
        assertEquals(
            "org.gradle.internal.logging.slf4j.OutputEventListenerBackedLoggerContext",
            LoggerFactory.getILoggerFactory().javaClass.name,
        )
    }

    @JUnitTest
    fun `logback is not on the test run-time class path`() {
        // One class of each of logback's two artifacts, logback-classic and logback-core.
        listOf("ch/qos/logback/classic/LoggerContext.class", "ch/qos/logback/core/Context.class")
            .forEach { assertNull(javaClass.classLoader.getResource(it), it) }
    }
}
```

### 6.10 `CONTRIBUTING.md` and `CHANGELOG.md`

`CONTRIBUTING.md`:

````diff
@@ -26,4 +26,4 @@
 | `./gradlew dokkaGeneratePublicationHtml` | the API reference, aggregated at the root; not part of `check` |
-| `./gradlew apiDump` | writes the public API of each plugin module and of `markers-core` into its `api/` directory; a change to the API comes with its new dump |
-| `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it |
+| `./gradlew apiDump` | writes the public API of each plugin module and of `markers-core` into its `api/` directory; a change to the API comes with its new dump. It also writes the empty dump of `acceptance-tests`, which has no main source |
+| `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it. `test-harness` and `acceptance-tests` have a task for every set, and one they do not name passes without a test |
 | `./gradlew integrationTest e2eTest nonfunctionalTest` | the sets that start nested builds, in each module that declares one; the root `integrationTest` and `nonfunctionalTest` also run `build-logic`'s sets of those names; not on `check`; the first run downloads about 1.5 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes about half an hour on a fast connection |
@@ -136,3 +136,6 @@
 accessibility and the check that it loads no code or style from another origin, are off `check` and run under the root's
-`integrationTest` and `nonfunctionalTest`. Each convention is a separate concern, applied by id:
+`integrationTest` and `nonfunctionalTest`. Its conventions build every module but `test-harness` and `acceptance-tests`,
+which take the nested-build convention alone from it
+([The modules the latest release builds](#the-modules-the-latest-release-builds)). Each convention is a separate
+concern, applied by id:
 
@@ -140,3 +143,3 @@
 |---|---|---|
-| `buildframework.kotlin-jvm` | an unpublished Kotlin/JVM module, and the catalog module for its tests alone | the Kotlin JVM plugin, the JDK 21 toolchain, the standard library on `implementation` |
+| `buildframework.kotlin-jvm` | the catalog module, for its tests alone | the Kotlin JVM plugin, the JDK 21 toolchain, the standard library on `implementation` |
 | `buildframework.plugin-module` | a Gradle plugin module | `java-gradle-plugin` and the Kotlin JVM plugin, language and API version 2.4, Java 17 bytecode, explicit API mode, the binary-compatibility validator, which leaves out what the framework's opt-in marker marks, detekt, the standard library as `compileOnly` |
@@ -145,3 +148,3 @@
 | `buildframework.common-check` | a `<library>-commoncheck` module | the Kotlin Multiplatform plugin with a JavaScript target that compiles `<library>/src/commonMain/kotlin` and runs nothing, the guard `verifySharedSources` before the compilation, the compilation on `check` |
-| `buildframework.test-sets` | any module with tests, after the convention or plugin of its kind | the `testSets` extension, one `Test` task per declared set over the kind's test source set (`test` with `java`, `jvmTest` on a multiplatform module, which also gets a `test` task that runs `jvmTest`), the selection on that source set's test task, the JUnit dependencies; it applies neither `java` nor a Kotlin plugin |
+| `buildframework.test-sets` | any module with tests but `test-harness` and `acceptance-tests`, after the convention or plugin of its kind | the `testSets` extension, one `Test` task per declared set over the kind's test source set (`test` with `java`, `jvmTest` on a multiplatform module, which also gets a `test` task that runs `jvmTest`), the selection on that source set's test task, the JUnit dependencies; it applies neither `java` nor a Kotlin plugin |
 | `buildframework.nested-build-tests` | a module with a set that starts nested builds | the single-permit lock, the two TestKit system properties and the timeout on `integrationTest`, `e2eTest` and `nonfunctionalTest` |
@@ -151,3 +154,3 @@
 
-A module declares its test sets in its script:
+A module that applies `buildframework.test-sets` declares its test sets in its script:
 
@@ -159,2 +162,31 @@
 
+## The modules the latest release builds
+
+`test-harness` and `acceptance-tests`, which are never published, are built by the framework's latest release as Maven
+Central serves it, and not by the plugins beside them in this repository. They apply the framework as the README tells a
+library to: the root settings import the released catalog as `spartan`, the root script requests the JVM library plugin
+with `apply false`, and each of the two applies `alias(spartan.plugins.build.jvm.library)`. After it each applies
+`buildframework.nested-build-tests`, the one convention it takes from `build-logic`.
+
+- **The release is named in one place**, the version of the catalog that `settings.gradle.kts` imports. Once Maven
+  Central serves the next release, that version moves in a change of its own, opened by Dependabot or by hand:
+  `.github/dependabot.yml` lets Dependabot move this version and no other. What the release newly reports or needs, such
+  as a finding, a dump to write again or a setting, is added to that change by hand. A release that breaks this build
+  fails the change's checks and is not taken up. One found faulty later is undone by setting the version back.
+- **A step that adds, changes or drops the letter** at the end of the version is made by hand: Dependabot offers none
+  from `1.0.0` to `1.0.0a`, or from `1.0.0a` to `1.0.0b` or `1.0.1`.
+- **A change to a plugin module reaches the two modules with the release that holds it**, and not before.
+- **Each tool that plugin brings loads once for the whole build.** Gradle loads the copy the root script's `plugins { }`
+  block asks for, gives it to every module and hides the one `build-logic` brings. So the root script also names each of
+  them, the Kotlin plugin, detekt and the validator, from `gradle/libs.versions.toml`, and Gradle takes the newer of the
+  two versions: a tool moved in that file moves for every module at once. A version below the release's has no effect
+  there, and a tool that a later release adds gets its line in the block.
+- **What their sources do not meet is switched off in their scripts**: detekt in both, and in `test-harness` explicit
+  API mode and the API dump as well. `acceptance-tests` keeps those two on. It has no main source, so its dump is empty,
+  and it is committed because `apiCheck` fails without it.
+- **Their test sets** are named in the script's `testSets`. The plugin registers a task for every set, lets one without
+  tests pass, and runs all of them under `test`. The two statements below that value make a named set fail when it
+  selects no test, and keep the sets that start nested builds out of `test`. A module that gains or loses a set changes
+  that value and the list in its `TestSetsGatingTest`, which fails until both match the set folders.
+
 ## A plugin module
@@ -228,3 +260,4 @@
 
-`test-harness` is the repository's TestKit harness. It is never published, and its package is
+`test-harness` is the repository's TestKit harness. It is never published, the framework's latest release builds it
+([The modules the latest release builds](#the-modules-the-latest-release-builds)), and its package is
 `com.spartanlabs.testing.support.build`.
@@ -257,3 +290,5 @@
   slf4j binds, before any test runs. Set on a `Test` task, the property also reaches the copies of slf4j in Gradle's
-  test worker and in the Tooling API, which cannot load logback and print an error, and every nested build.
+  test worker and in the Tooling API, which cannot load logback and print an error, and every nested build. A module on
+  the framework's JVM library plugin has logback at run time already: it names it in the same way, or leaves it out of
+  `testRuntimeClasspath`, as `acceptance-tests` does.
 - The harness is compiled for Java 17, the level of a plugin module, so that a plugin module's tests can depend on it: a
@@ -269,6 +304,6 @@
 
-`acceptance-tests` holds the framework's acceptance tests. It applies `buildframework.kotlin-jvm`,
-`buildframework.test-sets` and `buildframework.nested-build-tests`, declares the sets `gating`, `e2e` and
-`nonfunctional`, and is never published: it applies no publication convention, is not in the API reference and reads
-no signing key.
+`acceptance-tests` holds the framework's acceptance tests. The framework's latest release builds the module
+([The modules the latest release builds](#the-modules-the-latest-release-builds)), while its tests take the framework
+from the source beside it. It has the sets `gating`, `e2e` and `nonfunctional`, and is never published: it applies no
+publication convention, is not in the API reference and reads no signing key.
 
@@ -294,3 +329,5 @@
 needs and is never published: the test harness's libraries, the versionless JUnit entries and the markers' standard
-library, `markers-kotlin`, which reaches a consumer only as the dependency of the markers' POM and module metadata.
+library, `markers-kotlin`, which reaches a consumer only as the dependency of the markers' POM and module metadata. The
+third catalog, `spartan`, has no file here: it is the published catalog of the framework's latest release, which the
+root settings import ([The modules the latest release builds](#the-modules-the-latest-release-builds)).
 
@@ -326,3 +363,4 @@
   section, `## [<version>] - <date>`, change with the entry in `gradle.properties`. `ReleaseDocumentsGatingTest` fails
-  until they agree.
+  until they agree. The version in `settings.gradle.kts` is not one of them: it names a release that Maven Central
+  serves ([The modules the latest release builds](#the-modules-the-latest-release-builds)).
 - `main` stays at the last version set; there is no `-SNAPSHOT` between releases. Publishing a module anywhere but to
@@ -348 +386,3 @@
   `gradle.properties`.
+- **After a framework release**, this repository's own build moves to it in a change of its own
+  ([The modules the latest release builds](#the-modules-the-latest-release-builds)).
````

`CHANGELOG.md`, under `## [Unreleased]`, before `### Fixed`:

```markdown
### Changed

- The framework's latest release, taken from Maven Central through its published catalog as a library takes it, builds
  this repository's modules `test-harness` and `acceptance-tests`. `build-logic` builds every other module, and no
  published file changes (#23).
```

### 6.11 What does not change

- Both catalog files, `gradle.properties` and the wrapper.
- Every file under `build-logic/src/main`, and `build-logic`'s settings.
- The four framework modules, `markers-core` and `markers-core-commoncheck`.
- Every workflow and the mirror's init script.
- The README, which describes the framework for a library and says nothing of who builds these two modules.
- The project site.

## 7. The harness's settings, carried over

[Section 12 of the harness's plan](../1-jvm-build-framework/4-test-harness/plan.md#12-interfaces-with-sibling-units)
lists what the module's script must carry over.

| Setting | Today | With this change |
|---|---|---|
| `api(gradleTestKit())` | The script. | **Kept.** |
| The four libraries on `implementation` | The script. | **Kept.** |
| The JUnit Platform launcher on `testImplementation` | The script. | **Kept.** |
| logback on `testImplementation` | The script. | **Kept.** The release adds it to the run time as well, at the same version. |
| No system property for the slf4j provider on a `Test` task | The script sets none. | **Kept:** the plugin sets none either. |
| Kotlin API version 2.4 | `compilerOptions.apiVersion` | **Kept,** through `spartanBuild.kotlinApiVersion`. |
| Java 17: class files, Java API, the variants' level | `jvmTarget`, `-Xjdk-release`, `java { }` | **Kept,** through `spartanBuild.javaFloor`. Java's compile tasks now also get `release` 17 (the module has no Java source). |
| The JDK 21 toolchain | `buildframework.kotlin-jvm` | **Kept,** by the release's default. |
| The standard library on `implementation` | `buildframework.kotlin-jvm` | **Changed:** the script declares it. |
| Kotlin language version | Not set, so the compiler's own, 2.5. | **Changed:** set to 2.5, the plugin's default. The class files are the same. |
| The five sets | `testSets { declare(...) }` of `buildframework.test-sets` | **Changed:** `val testSets` and two statements ([5.5](#55-the-test-sets)). The list had them stay on `buildframework.test-sets`, whose task names the release's plugin takes. Same tasks, same selection, same failure on an empty set. |
| The files the convention samples copy, with their property | The script. | **Kept.** |
| The files the gating tests read, empty folders counted | The script. | **Kept.** |
| The two planted variables of `nonfunctionalTest` | The script. | **Kept.** |
| `buildframework.nested-build-tests` | Applied third. | **Kept,** applied second. |
| Explicit API mode and the API check off | The convention has neither. | **Kept** off, through their own settings. |
| detekt | The convention has none. | **Changed:** the release brings it, and the script disables its tasks. |
| The release's place | None. | **Changed** against that list: the settings, not a `[plugins]` table of `gradle/build.versions.toml` ([5.1](#51-what-names-the-release)). |

What is new and has no counterpart today:

- tasks for the two sets the module does not have (`e2eTest`, `uatTest`), which pass without a test;
- `check` also depends on `apiCheck` and on detekt's tasks, which are skipped;
- the class-folder variant of `java-library`.

The same additions come to `acceptance-tests`, for the sets it does not have. Its own settings (the four publications,
the README and the version property) stay as they are.

The module's main classes and its test classes are the same, byte for byte, but for the gating tests this change writes.

## 8. Documentation impact

### 8.1 What moves

| Document | What changes | Level |
|---|---|---|
| KDoc and comments | The comments of the settings, the root script, the two module scripts, the Dependabot file and `build-logic/build.gradle.kts`; the KDoc of the two new test classes and of the changed ones | 1: the API contracts (KDoc) and the line comments |
| `CONTRIBUTING.md` | The section on the modules the latest release builds, and the places that said otherwise | 3 |
| `CHANGELOG.md` | The entry of this change | 3 |

The older documents get the marks of [8.3](#83-marks-on-the-older-documents). No API reference changes (level 2), and
the README stays.

### 8.2 What Maven Central serves for `1.0.0`

The evidence for the marks, read on 2026-12-26 (UTC) from
`https://repo1.maven.org/maven2/io/github/spartanlaboratories/`:

- The nine version folders at `1.0.0` serve the 32 files that the plan of the first release lists
  ([section 5.7](../1-jvm-build-framework/14-first-release/plan.md#57-the-release)), no more and no fewer, each with its
  signature (`.asc`) and its MD5 and SHA-1 checksums. Each `maven-metadata.xml` gives `1.0.0` as latest and release,
  last updated on 2026-12-24 at 05:28 UTC.
- The three plugin markers, `io.github.spartanlaboratories.build.base`, `.jvm-library` and `.publishing`, are each a POM
  with packaging `pom`, a name, a description, an address, a licence, a developer and the source's address, and one
  dependency, the marker's own module at `1.0.0`.
- The catalog, `build-catalog`, is the `.toml`, the POM and the module metadata, and no jar. The `.toml` holds seven
  versions, three libraries and eight plugins, the framework's three at `1.0.0`. Its SHA-1 is
  `b875ac377794b0873718815e8f6aef6e1402ca11`.
- `markers-core` and `markers-core-jvm`: the first's POM depends on the second, and the second on `kotlin-stdlib` 2.3.0.
  The JVM variants are at Java 11.
- The change of [#14][i14] landed at 05:10 UTC on 2026-12-24 (`5fc7442`), and the GitHub releases `1.0.0` and
  `markers-core-1.0.0`, which the release process makes once the release build has ended, were published at 05:21 UTC.
  So Maven Central's validation ended well within the hour the build waits.
- This build resolves the catalog and the JVM library plugin from there.

What it settles:

- A11 of the design: Maven Central accepts the three plugin markers and the catalog.
- The first publication of the catalog ([#10][i10]) and of the markers ([#11][i11]).
- Central's validation of the framework's own artifacts, the row that [#12][i12] left.
- Assumptions 1 to 3 of the plan of [#14][i14], and the rows of section 7 of its consequences that wait for the release.

What stays open:

- No build has resolved `markers-core` from Maven Central yet (the roadmap's assumption A1). The first library that
  moves does.
- The Central Portal's own state of the deployment was not read. The files served show the publication.
- Dependabot has not run here ([assumption 2](#3-assumptions)).
- No later release has built this repository ([assumption 3](#3-assumptions)).

### 8.3 Marks on the older documents

Each place below gets its mark and no other edit, once the change is built. `<date>` is the day the mark is written. A
**callout** stands under the text it corrects, with that text's indentation, after a blank line under a paragraph and
directly under a bullet. A **row** takes its text at the end of its last cell, after a full stop, which is added where
the cell has none. Landed unit plans get no mark: their `consequences.md` holds the row.

**`docs/plans/1-jvm-build-framework/architecture.md`**

- Section 1, a callout under the paragraph "**This repository.**" (`:75-79`):

  ```markdown
  > **Corrected <date> (#23 as built):** the latest release builds the two modules now. It is named in the settings,
  > by the version of the published catalog they import, and not in the second catalog file (section 5). The other modules
  > are to follow, as [section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build) of the
  > roadmap says.
  ```

- Section 3, a callout under the last one of the section (`:224-230`):

  ```markdown
  > **Settled <date> (#23 as built):** A11 holds. Maven Central validated and published `1.0.0` on 2026-12-24, the
  > three plugin markers and the catalog among its files, and this repository's build takes the catalog and the JVM
  > library plugin from there. See
  > [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2.
  ```

- Section 4, a callout under the bullet "**F10.**" (`:254-257`):

  ```markdown
  > **Corrected <date> (#23 as built):** done, with one difference. The release is named in the settings, by the
  > version of the published catalog they import: GitHub refuses Dependabot's change to a catalog file that the settings
  > declare, which the second catalog file is. See
  > [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#51-what-names-the-release), section 5.1.
  ```

- Section 5, a callout under the last of those above the layout (`:274-279`):

  ```markdown
  > **Corrected <date> (#23 as built):** the settings name the latest release, by the version of the published catalog
  > they import, and `.github/dependabot.yml` lets Dependabot move that version. The second catalog file names no release.
  > The root `build.gradle.kts` also requests that release's JVM library plugin, detekt and the validator, with
  > `apply false`. See [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#5-design), section 5.
  ```

- Section 5, a callout under the paragraph "**After the first release.**" (`:327-336`):

  ```markdown
  > **Corrected <date> (#23 as built):** the two modules are built so. What this says of the other modules holds for
  > `1.0.0`: the roadmap adds the kinds of module that are missing, and moves each module once a release can build it
  > ([section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build)).
  ```

- Section 5, a callout under the bullet "**The pin.**" (`:338-346`):

  ```markdown
  > **Corrected <date> (#23 as built):** the version is that of the published catalog the settings import. The
  > release and `build-logic` do not resolve into one class path: for every module Gradle loads what the root
  > `plugins {}` block asks for, and hides the copies `build-logic` brings. So the root script names detekt and the
  > validator too, from `gradle/libs.versions.toml`, as it names the Kotlin plugin and Dokka. Of two versions asked for
  > there, the newer loads. See
  > [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#52-one-copy-of-each-carried-tool), section 5.2.
  ```

- Section 5, a callout under the bullet "**What it costs.**" (`:353-358`):

  ```markdown
  > **Corrected <date> (#23 as built):** `test-harness` turns off explicit API mode, the binary-compatibility check
  > and detekt. `acceptance-tests` turns off detekt alone: it has no main source, and its empty dump is committed.
  ```

- Section 6.1, a callout under the paragraph "**Responsibility:**" (`:368`):

  ```markdown
  > **Corrected <date> (#23 as built):** the framework's latest release configures `test-harness` and
  > `acceptance-tests` through its JVM library plugin. This part configures the other modules, still without the
  > framework's plugins, and gives the two the nested-build convention. See
  > [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#53-what-each-module-takes-and-from-where), section 5.3.
  ```

- Section 6.1, a callout under the bullet on the root project (`:396-397`):

  ```markdown
  > **Corrected <date> (#23 as built):** the latest release's JVM library plugin, detekt and the validator are on
  > the root classpath too (section 5, "The pin").
  ```

- Section 10, a callout under the bullet "**The latest release building every module, each kind once the framework
  supports it.**" (`:987-990`):

  ```markdown
  > **Corrected <date> (#23 as built):** the roadmap takes up this alternative and the one before it: the plugin
  > modules and the catalog first, the markers after them
  > ([section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build)).
  ```

**`docs/plans/1-jvm-build-framework/consequences.md`**

- Section 2, a callout under the bullet "**After the first release**" (`:67-68`):

  ```markdown
  > **Corrected <date> (#23 as built):** the release is named in the settings, by the version of the published
  > catalog they import, and not in the second catalog file
  > ([`architecture.md`](architecture.md#5-the-repositorys-layout) section 5).
  ```

- Section 8, the row "F10" (`:235`):

  ```markdown
  **Closed** by [#23](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23), with the release named in the settings, by the version of the published catalog they import ([`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#51-what-names-the-release), section 5.1)
  ```

**`docs/plans/1-jvm-build-framework/3-repository-build/consequences.md`**

- Section 5, a callout under the bullet of [#23][i23] (`:108-110`):

  ```markdown
  > **Corrected <date> ([#23][i23] as built):** the release is named in the settings, by the version of the
  > published catalog they import, and not in `gradle/build.versions.toml` (section 6).
  ```

- Section 6, the row "The pinned release in `gradle/build.versions.toml`" (`:120`):

  ```markdown
  **Closed** by [#23][i23], with the release named in the settings, by the version of the published catalog they import ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#51-what-names-the-release), section 5.1)
  ```

**`docs/plans/1-jvm-build-framework/4-test-harness/consequences.md`**

- Section 7, the row "`test-harness` on the framework's JVM library plugin" (`:151`):

  ```markdown
  **Closed** by [#23][i23], which keeps each of those settings or names what takes its place ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#7-the-harnesss-settings-carried-over), section 7)
  ```

**`docs/plans/1-jvm-build-framework/10-published-version-catalog/consequences.md`**

- Section 7, the row "The catalog published at `1.0.0`" (`:168`):

  ```markdown
  **Closed** for the catalog too: Maven Central has served it since 2026-12-24 ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2)
  ```

- Section 9, a callout under the closing paragraph on A11 (`:221-222`):

  ```markdown
  > **Settled <date> ([#23][i23] as built):** Maven Central took it in the release of 2026-12-24
  > ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2).
  ```

**`docs/plans/1-jvm-build-framework/11-markers/consequences.md`**

- Section 7, the row "The markers' first release at `1.0.0`" (`:235`):

  ```markdown
  **Closed** for the markers too: Maven Central has served both artifacts, signed, since 2026-12-24 ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2). No build has resolved them from there yet
  ```

**`docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md`**

- Section 7, the row "Central's validation of the framework's own artifacts" (`:196`):

  ```markdown
  **Closed** by the release of 2026-12-24, which Maven Central validated and published ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2)
  ```

- Section 9, the row "A11 of the design" (`:261`):

  ```markdown
  **Settled** by the release of 2026-12-24: Maven Central accepted them ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2)
  ```

**`docs/plans/1-jvm-build-framework/14-first-release/consequences.md`**

- Section 7, the row "The release" (`:199`):

  ```markdown
  **Closed** by the release of 2026-12-24, from `5fc7442`, with the tags `1.0.0` and `markers-core-1.0.0` and their GitHub releases ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2)
  ```

- Section 7, the row "The publication confirmed" (`:200`):

  ```markdown
  **Closed** by what Maven Central serves: the nine folders, with the 32 files of the plan's list and a signature for each. The deployment's state on the Central Portal was not read ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2)
  ```

- Section 7, the row "The rows that only the release closes" (`:201`):

  ```markdown
  **Closed** by [#23][i23], which marks each ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#83-marks-on-the-older-documents), section 8.3)
  ```

- Section 7, the row "`test-harness` and `acceptance-tests` built by the latest release" (`:203`):

  ```markdown
  **Closed** by [#23][i23] ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#5-design), section 5)
  ```

- Section 8, a callout under the bullet "**What only the release shows.**" (`:214-216`):

  ```markdown
  > **Settled <date> ([#23][i23] as built):** the release of 2026-12-24 showed all of it: its files are signed, and
  > Maven Central validated them and serves them
  > ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section
  > 8.2).
  ```

- Section 9, row 1 (`:243`):

  ```markdown
  **Settled** by the release of 2026-12-24: the validation accepted them ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2)
  ```

- Section 9, row 2 (`:244`):

  ```markdown
  **Settled** by the same release, whose files are served with their signatures
  ```

- Section 9, row 3 (`:245`):

  ```markdown
  **Settled** by the same release: its GitHub releases, which follow the end of its build, were made within 12 minutes of the landing
  ```

**`docs/plans/65-roadmap-after-1-0-0/architecture.md`**

- Section 7.1, a callout under the paragraph "**What names the release.**" (`:587-598`):

  ```markdown
  > **Corrected <date> ([#23][i23] as built):** a version that `build-logic` asks for does not count. For every module
  > Gradle loads what the root script's `plugins {}` block asks for, the newer version where that block brings a tool
  > twice, and hides the copies `build-logic` brings. So the root script also names each tool that a released plugin
  > brings, from `gradle/libs.versions.toml`. The same goes for what this section says of a newer version of a carried
  > tool, under the table that follows. See
  > [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#52-one-copy-of-each-carried-tool), section 5.2. And
  > Dependabot makes no step that adds, changes or drops a letter at the end of the version, as from `1.0.0` to `1.0.0a`
  > or from `1.0.0a` to `1.0.1`: those are made by hand
  > ([section 5.1](../23-self-hosting/plan.md#51-what-names-the-release) there).
  ```

- Section 10.1, row 2: `[#23][i23], amended` becomes `[#23][i23], landed`, as row 1 reads once its unit has landed.

- Section 11, a callout under the bullet "**Two sources of conventions in this build, from unit 2 until 13a.**"
  (`:1143-1148`):

  ```markdown
  > **Corrected <date> ([#23][i23] as built):** the newest version that the root script asks for loads. The one
  > `build-logic` asks for does not count (section 7.1).
  ```

**`docs/plans/65-roadmap-after-1-0-0/consequences.md`**

- Section 8.2, the row "The conventions unit 2 switches off" (`:166`):

  ```markdown
  Shown by [#23][i23]: detekt in both, and in `test-harness` explicit API mode and the API dump as well ([`../23-self-hosting/consequences.md`](../23-self-hosting/consequences.md#7-follow-ups-this-unit-leaves), section 7)
  ```

- Section 10, the row "A12" (`:218`):

  ```markdown
  **Since [#23][i23] (<date>):** open until Dependabot opens its first change here, which the first release may not bring: it makes no step that adds, changes or drops a letter at the end of the version ([`../23-self-hosting/consequences.md`](../23-self-hosting/consequences.md#9-the-plans-assumptions), section 9)
  ```

These were checked and stay true, so they get no mark:

- `docs/plans/1-jvm-build-framework/5-ci/consequences.md:106-107`;
- `docs/plans/1-jvm-build-framework/6-base-plugin/consequences.md:142`;
- the consequences of units 7, 8, 9 and 13 of the design;
- section 12 of the design;
- the rows of other units' section 6 and "Neighbouring issues" that point at a row marked here.

### 8.4 The boards

The boards under `docs/plans/` show the same rows (A11 on the board of [#1][i1]; the rows of [#10][i10], [#11][i11],
[#12][i12] and [#14][i14]; the unit's row on the board of the roadmap) and follow the documents. The state boards under
`docs/dashboards/` say that `build-logic` configures this repository's own modules "without the framework's plugins",
which this change ends for two of them. [#29][i29] gives those boards the build's adoption state. Both kinds change with
their own commits once the change is built, never by an edit of this change.

## 9. Test plan

### 9.1 The tests

| Set | Class and path | What it locks down |
|---|---|---|
| gating | `RootBuildFilesGatingTest` (five new tests), `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/` | The settings import the catalog of one exact release as `spartan`, override nothing of it and name nothing else of the framework; `build-logic` takes nothing from a release; the root's `plugins` block, line by line; the Dependabot file, whole, and its line among the inputs of the tests that read it. |
| gating | `TestSetsGatingTest` (one changed, one new), `test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/` | The set folders are the module's five sets and exactly the ones the script names; a named set fails without a test, and `test` runs the named sets that start no nested build. |
| gating | `HarnessModuleGatingTest` (new, three tests), same folder | The script applies the release's plugin by alias, then the nested-build convention, and nothing that publishes; the module's class files are Java 17's; the script sets Kotlin's API version 2.4 and declares the standard library. |
| gating | `TestSetsGatingTest` (one changed, one new), `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/` | As the harness's class, for this module's three sets. |
| gating | `AcceptanceModuleGatingTest` (one changed, two new), same folder | As `HarnessModuleGatingTest`, for this module. |
| gating | `LoggingProviderGatingTest` (new, two tests), same folder | In the module's test JVM slf4j finds one provider, Gradle's own, and is bound to it; logback is not on the class path. |

No check is lost. The changed tests hold the two scripts to what they held them to before. The standard library's line
stood in `buildframework.kotlin-jvm`, whose component test holds it there (`KotlinJvmConventionComponentTest`). The two
scripts declare the library themselves now, so a gating test of each module holds the line. The JDK 21 toolchain, the
set tasks and JUnit come from the release, and the component tests of `build-base` hold them. No test held the modules'
Java level, their Kotlin API version or the logging provider of `acceptance-tests`, and the new ones do.

No other set gets a test, since the change is build scripts. That the two modules work on the release is shown by their
own sets, which run on it, the end-to-end set of `acceptance-tests` among them. A nested build that applies the released
plugin from Maven Central would test the release, not this source.

### 9.2 Runs (R-1025)

```bash
./gradlew build
./gradlew dokkaGeneratePublicationHtml
./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest --continue
```

- The root's plugin class path is every module's, so every module's compilation, analysis and API check exercise the
  change, and `build` runs them.
- The API reference is made with the same class path.
- The third command runs the nested-build sets of the two modules this change touches.

The nested-build sets of `build-base`, `build-jvm-library`, `build-publishing` and `markers-core` are not run here:
those modules' class files, published files and run-time class paths are the same before and after
([9.3](#93-the-published-files-compared)). Neither are `build-logic`'s own integration and nonfunctional sets: they
test the Pages workflow's assembly script, the init script of CI's mirror and the project site, and none of these
changes. CI runs every set on the pull request.

Counts and times of trials of the whole change, in copies of the repository, on Windows on 2026-12-25:

| Module | `check` | `integrationTest` | `e2eTest` | `nonfunctionalTest` |
|---|---|---|---|---|
| `test-harness` | 306 (302 before) | 50 | none | 34 |
| `acceptance-tests` | 11 (6 before) | none | 72 | 3 |
| `build-logic` | 231 (226 before) | not run | none | not run |

None failed and none was skipped. `./gradlew build` took 43 s, and the third command 9 min 17 s with a filled TestKit
home.

### 9.3 The published files, compared

The five published modules, published unsigned from the tree before and the tree after the change, give the same files:
41 each, with no difference but the time in Maven Local's own index. The script below, saved outside the repository,
does it. It uses no key of the machine, uploads nothing, and is not committed. The tree before is `git archive c60fbcf`,
unpacked in an empty folder: `mkdir <tree before> && git archive c60fbcf | tar -x -C <tree before>`.

```bash
#!/usr/bin/env bash
# Publishes the five modules of two trees of this repository, unsigned, each to a folder of its own, and compares the
# files. In bash (Git Bash on Windows): bash compare.sh <tree before> <tree after> <new folder outside both>
set -euo pipefail

# Gradle takes a folder in the form of its own platform.
native() { if command -v cygpath > /dev/null; then cygpath -m "$1"; else echo "$1"; fi; }

publish() { # tree, name of the folder
  (cd "$1" && sh ./gradlew :build-base:publishToMavenLocal :build-catalog:publishToMavenLocal \
    :build-jvm-library:publishToMavenLocal :build-publishing:publishToMavenLocal :markers-core:publishToMavenLocal \
    --init-script "$out/unsigned.init.gradle" --no-configuration-cache "-Dmaven.repo.local=$out/$2" < /dev/null)
}

mkdir "$3"
out=$(native "$(cd "$3" && pwd)")
# No signatures: two signatures of the same file differ, and no key of the machine is needed for a comparison.
echo 'allprojects { tasks.withType(org.gradle.plugins.signing.Sign).configureEach { enabled = false } }' \
  > "$out/unsigned.init.gradle"
publish "$1" before
publish "$2" after

echo "$(find "$out/after" -type f | wc -l) files"
# maven-metadata-local.xml is Maven Local's own index, with the time it was written.
diff -r --exclude=maven-metadata-local.xml "$out/before" "$out/after" && echo "no difference"
```

Also compared in the trial: the class files of the five published modules, the run-time class paths of their tests, and
the 67 pages of the API reference are the same.

### 9.4 Faults put in on purpose

Each was tried and seen to fail, and undone. The implementer repeats the last one, the set named without a test, since
it shows [requirement 5](#1-requirements).

| Fault | What fails |
|---|---|
| A second name under `allow` in the Dependabot file | `RootBuildFilesGatingTest` |
| The catalog at `1.+` | `RootBuildFilesGatingTest` |
| The released catalog imported by `build-logic`'s settings | `RootBuildFilesGatingTest` |
| A version of the released catalog overridden where the settings import it | `RootBuildFilesGatingTest` |
| The Dependabot file's line taken out of `build-logic`'s input list, or commented out | `RootBuildFilesGatingTest` |
| The root script without detekt's line | `RootBuildFilesGatingTest` |
| The harness's script without the statement that makes a named set fail | The harness's `TestSetsGatingTest` |
| A set folder that the harness's `testSets` does not name | The same class |
| The harness's two plugin lines in the other order | `HarnessModuleGatingTest` |
| The Maven publish plugin applied in one of the two scripts | That module's class, `HarnessModuleGatingTest` or `AcceptanceModuleGatingTest` |
| `javaFloor` at 21 in one of them | The same class. With the harness at 21, the test class path of `build-base` does not resolve either |
| `kotlinApiVersion` at 2.5 in one of them, or its line gone | The same class |
| The standard library's line gone from one of them | The same class |
| The `javaFloor` line gone from one of them | The build, before any test: the plugin's default is Java 11 |
| `acceptance-tests` without the statement that leaves logback out | `LoggingProviderGatingTest` |
| `acceptance-tests` without its dump | `:acceptance-tests:apiCheck`: `Please ensure that ':apiDump' was executed` |
| The catalog at a version Maven Central does not serve | Every build, at its start ([5.1](#51-what-names-the-release)) |
| `TestSet.E2E` named in the harness's script, which has no such test | `:test-harness:e2eTest`: `No tests found for given includes: [com.spartanlabs.testing.e2e.*]` |

### 9.5 What only a run on GitHub shows

- CI on hosted runners with the release resolved through the mirror: the pull request's own checks.
- The first pull request of Dependabot, after the next release of the framework that it offers
  ([5.1](#51-what-names-the-release)). Whether it reads the settings shows right after the merge: the repository's page
  Insights, Dependency graph, Dependabot lists the files it monitors.
- `release.yml` with the import in the settings: the next pull request that moves a version.

## 10. Risks and edge cases

| Risk or edge case | What answers it |
|---|---|
| The release is taken up late, so a fix or a new setting reaches the two modules one release late. | Expected. [5.8](#58-when-a-release-is-at-fault) for a fault. A tool moves at once ([5.2](#52-one-copy-of-each-carried-tool)). |
| A newer tool in `gradle/libs.versions.toml` than the release was built with. | The release's plugins run on it, as a library's can (`README.md:143-145`). If they fail, `check` of the two modules fails in the change that moves the tool. |
| Someone drops the root's detekt and validator lines as unused. | The gating test and the comment beside them. |
| A set folder added to one of the two modules, or taken from it. | `TestSetsGatingTest` fails until the script and the list in the test both match the folders. |
| A step that adds, changes or drops the letter at the end of the version, such as `1.0.0` to `1.0.0a`, or `1.0.0a` to `1.0.1`. | Dependabot does not offer it, and nothing reports a release it passes over ([5.1](#51-what-names-the-release)). `CONTRIBUTING.md` and the comment in the Dependabot file say that such a step is made by hand. |
| Maven Central throttles the build outside CI's mirror (HTTP 429): the organization's rehearsal, the Pages workflow. | Four more small artifacts on top of what those builds ask for today: the catalog, the plugin's marker and two plugin modules. Run again; [#74][i74] for Pages. |
| A pull request of Dependabot gets none of the repository's secrets. | CI uses none, and its token only reads (`ci.yml:21-22`). |
| An offline build with an empty Gradle home. | It cannot start without the release, as it cannot without its other plugins today. |
| The release is withdrawn. | Maven Central does not remove a published version. |
| The two version numbers are read as one. | [5.1](#51-what-names-the-release), the comment in the settings and `CONTRIBUTING.md`. |
| A change to the framework's plugins breaks the way these two modules use them. | Nothing fails until the release that holds it is taken up; then that change's checks do. The plugins' own tests and `acceptance-tests`' end-to-end set cover the source meanwhile. |
| `./gradlew uatTest` now runs in the two modules. | It selects nothing and passes. |

## 11. Version control

- **Branch:** `feat/issue-23-self-hosting`, which exists; this plan proposes no other.
- **Units that belong together**, each with its conventional type, in one pull request of type `build`:

| Unit | Type |
|---|---|
| The settings, the root script, both module scripts, the empty dump, the Dependabot file with its line in `build-logic`'s input list, and the gating tests that hold them: they fail apart from each other. | `build` |
| `CONTRIBUTING.md` and `CHANGELOG.md` | `docs`, or with the first |
| This plan, `consequences.md`, `final-implementation.md` and the marks on the older documents | `docs` |

- No version moves: a `build:` change moves none (`CONTRIBUTING.md:324`), and no published file changes.
- **Kept out:** the boards under `docs/plans/` and `docs/dashboards/`; `hs_err_pid*.log`.
- **Commit scopes** are those of `CONTRIBUTING.md:303-307`. Each commit carries the trailer the organization's commit
  guidelines ask for.

## 12. Interfaces with sibling units

The roadmap's section 10.1 has the units' numbers and names; its section 7.1 says what each step does here. What this
change means for the other issues is in [`consequences.md`](consequences.md).

### Expects from

| Unit | What this unit relies on | Pinned to |
|---|---|---|
| the first release ([#14][i14]) | The catalog, the JVM library plugin's marker and modules at `1.0.0`. | [8.2](#82-what-maven-central-serves-for-100) |
| the JVM library plugin ([#7][i7]) and base plugin ([#6][i6]) | The ids, `spartanBuild`'s `javaFloor` and `kotlinApiVersion`, the seven task names, that a mode a script sets wins. | `README.md:26-31`, `:226-263`; the lines of [2.2](#22-what-the-releases-plugin-does-in-a-module) |
| the repository's build ([#3][i3]) | `buildframework.nested-build-tests` configuring tasks by name; `TestSet`, `selectedByTest`. | `buildframework.nested-build-tests.gradle.kts:6-11`; `TestSet.kt:15`, `:58-59` |
| CI's mirror ([#46][i46]) | The init script orders the settings' repositories, so the catalog import goes through it. | `.github/gradle/maven-central-mirror.init.gradle.kts` |

### Provides to

| Unit | What it gets |
|---|---|
| `self-publication` (5b, [#79][i79]) | The import and the root's block, to which it adds the publishing plugin and the Maven publish plugin (a tool that plugin brings); the two test-set statements, for which it can weigh a helper; the end of `buildframework.kotlin-jvm` with `build-catalog`'s tests. |
| `markers-on-a-release` (13a, [#80][i80]) | The same import and block. |
| `roots-adopt`, unit 20 of the roadmap, which follows unit 19 ([#17][i17], [#18][i18]) | The root's `plugins` block and the settings' import, as the lines it replaces. |
| `test-modules-conventions` | The counts of [2.3](#23-what-the-two-modules-meet-of-it) and the lines to delete. |
| [#29][i29] | The state its board gives this repository's build: it applies the framework from now on, with additions. |
| [#38][i38] and [#35][i35] | Nothing they need is missing. They come next. |

### Unlanded siblings

None of them is needed first.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `release` | The release the build takes | The settings name the framework's latest release, the root script loads its JVM library plugin with the tools it brings, and Dependabot may move the version. | work | `release-settings: Import the released catalog`; `release-root: Load the plugin and its tools`; `release-dependabot: Let Dependabot move the version`; `release-gating: Hold the three by gating tests` |
| `harness` | The test harness on the release | The release builds `test-harness`, with each of its settings kept or its change named. | work | `harness-script: Write the module's script`; `harness-gating: Hold the script by gating tests` |
| `acceptance` | The acceptance tests on the release | The release builds `acceptance-tests`, whose tests still take the framework from this source. | work | `acceptance-script: Write the module's script`; `acceptance-dump: Commit the empty API dump`; `acceptance-gating: Hold the script by gating tests` |
| `prose` | The contributors' guide and the changelog | The guide says which modules the latest release builds and how its version moves. | work | `prose-contributing: Write the guide's section and correct its rows`; `prose-changelog: Write the changelog's entry` |
| `marks` | The marks on the older documents | The older documents say what the first release settled and where the release is named. | work | `marks-design: Mark the framework's design`; `marks-units: Mark the units' consequences`; `marks-roadmap: Mark the roadmap` |
| `verification` | The verification | Both modules pass every test on the release, and no published file has changed. | check | `verify-build: ./gradlew build`; `verify-docs: The API reference`; `verify-nested: The nested-build sets of both modules`; `verify-published: The published files, compared`; `verify-fault: A named set without a test fails` |

### Order

The stages are built in the order of the table. `release` comes first, because both scripts need the import and the
root's line. Each stage leaves `./gradlew build` green: a build after each of the first three passed.

| Stage | From section 6 |
|---|---|
| `release` | 6.1, 6.2, 6.5, 6.6, 6.7 |
| `harness` | 6.3, 6.8 |
| `acceptance` | 6.4, 6.9 |
| `prose` | 6.10 |
| `marks` | [8.3](#83-marks-on-the-older-documents) |

### Follow-ups

- The unit `test-modules-conventions`: the 20 declarations, the harness's dump, the 344 and 57 findings
  ([2.3](#23-what-the-two-modules-meet-of-it)), then the lines of 6.3 and 6.4 that switch the conventions off go. The
  roadmap's section 10.3 makes it due once this unit has shown it. It has no issue yet.
- The version moves after each release of the framework, by hand where Dependabot does not offer the move
  ([5.1](#51-what-names-the-release)). The first move shows assumption 3, and the first that Dependabot opens shows
  assumption 2.
- The Pages workflow's mirror: [#74][i74].
- [#38][i38] and [#35][i35] come next.

## 14. Considerations

None.

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i71]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71
[i74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i80]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/80
[dependabot-ending]: https://github.com/dependabot/dependabot-core/blob/b6ba589ca30383994116ac28643e89a5012f81f6/maven/lib/dependabot/maven/shared/shared_version_finder.rb#L171-L185
[dependabot-prerelease]: https://github.com/dependabot/dependabot-core/blob/b6ba589ca30383994116ac28643e89a5012f81f6/common/lib/dependabot/package/package_latest_version_finder.rb#L250-L260
[dependabot-letters]: https://github.com/dependabot/dependabot-core/blob/b6ba589ca30383994116ac28643e89a5012f81f6/gradle/lib/dependabot/gradle/version.rb#L27-L41
