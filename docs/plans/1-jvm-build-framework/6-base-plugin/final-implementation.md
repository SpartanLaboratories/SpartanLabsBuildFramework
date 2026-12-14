# Issue #6 — The base plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-6-base-plugin`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

A section number below is one of the plan's, unless the text names another file.

## As built

The code of the module, of `build-logic` and of `test-harness` is the plan's
([section 6](plan.md#6-file-by-file-changes)). What differs is in the module's tests, in comments and in the prose, and
is listed under [Deviations](#deviations).

- **The module.** `build-base`, package `com.spartanlabs.build`, holds the plugin
  `io.github.spartanlaboratories.build.base`. The four conventions of `build-logic` build it as a published plugin
  module ([section 5.1](plan.md#51-the-module-and-its-build-script)). `build-base/api/build-base.api` is the file
  `apiDump` writes: the text of [section 6.13](plan.md#613-build-baseapibuild-baseapi) and the empty line the validator
  ends a dump with.
- **The settings and the toolchain.** `spartanBuild` has the eight settings and the defaults of
  [section 5.2](plan.md#52-the-settings-root). Its three types are abstract classes with an `internal` constructor. The
  toolchain setting is the convention of Gradle's own property ([section 5.3](plan.md#53-the-toolchain-convention)).
  > **Corrected 2026-12-14 (#7 as built):** `kotlinApiVersion` has no default. Until a library sets it, the API version
  > is the language version the library compiles at, also one its script sets in Kotlin's own block. See
  > [`../7-jvm-library-plugin/plan.md`](../7-jvm-library-plugin/plan.md#55-the-kotlin-versions), section 5.5.
- **detekt.** It comes with the module's Kotlin plugin, JVM or Multiplatform, and a module with neither has none
  ([section 5.4](plan.md#54-detekts-configuration)). `writeDetektBaselineConfig` writes the framework's configuration to
  `build/spartan-build/detekt-baseline.yml`, which the analyses read under the library's own file.
  `detektGenerateConfig` writes detekt's defaults to `build/spartan-build/detekt-defaults.yml`, which none of them
  reads. `check` runs the analysis of each JVM compilation ([section 5.5](plan.md#55-the-analysis-on-check)).
- **The test sets and the target seam.** `registerTestSetTasks`, `addTestDependencies` and
  `SpartanBuildFramework.version` are public behind `@ExperimentalSpartanBuildApi` (sections
  [5.6](plan.md#56-the-named-test-sets) and [5.7](plan.md#57-the-target-seam-and-its-opt-in-marker)).
- **The generated constants.** `BuildVersions` holds the framework's version and the notations of five test
  dependencies. A task of the type `GenerateBuildVersions`, new in `build-logic`, writes it
  ([section 5.8](plan.md#58-the-generated-constants)).
- **`build-logic` and `test-harness`.** `buildframework.plugin-module` leaves what carries the opt-in marker out of a
  module's API dump. `test-harness` is compiled for Java 17, so its variants carry `org.gradle.jvm.version=17`
  ([section 5.10](plan.md#510-what-build-logic-and-the-harness-gain)).
- **The tests.** The classes of [section 9](plan.md#9-test-plan), in the gating, component, deterministic and
  integration sets of `build-base` and in the three sets of `build-logic`. Four of them assert more than the plan has
  them assert (deviation 2).
- **The prose.** `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the texts of
  [section 8](plan.md#8-documentation-impact), but for two numbers (deviation 1) and the README's sentence on the order
  of the settings (deviation 3).

## Acceptance

The acceptance criteria of [#6][i6], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | The module `build-base` registers `spartanBuild` with the base settings types, under the plugin id `io.github.spartanlaboratories.build.base`, and sets the toolchain convention | Met. `SpartanBuildExtensionComponentTest` has the settings, their defaults and the toolchain, and `PublishedPluginGatingTest` the plugin id. |
| 2 | detekt is applied with the baseline the module ships, written by its task and placed first, a library's own file layered last when it exists, and each compilation's type-resolving task joined to `check` | Met, with detekt applied when the module applies a Kotlin plugin: the design's [section 6.3](../architecture.md#63-the-base-plugin-build-base) has a dated note on it. detekt has a type-resolving task for JVM compilations alone. `DetektConventionComponentTest`, `DetektLayeringIntegrationTest` and `MultiplatformIntegrationTest` hold it. |
| 3 | The named test sets and the test dependencies are reached through the target seam, which carries its opt-in marker | Met. `TargetSeamComponentTest` and `TestSetSelectionIntegrationTest` call the seam, and `BuildScriptIntegrationTest` shows that a call without the opt-in does not compile. |
| 4 | The generated constants hold the run-time versions from the catalog and the framework's own version | Met. `BuildVersionsGatingTest` compares them with `gradle/libs.versions.toml` and `gradle.properties`. |
| 5 | Every plugin and task logs through Gradle's own logger, and the module carries no logging library | Met. `BuildScriptIntegrationTest` reads the events in a build's output at info level, and `PublishedPluginGatingTest` finds no logging library on the plugin's class path or in its POM. |
| 6 | The module's tests are in their sets, the seeded-violation test among them | Met. `StaticAnalysisIntegrationTest` has the seeded violation, and `TestSetsGatingTest` holds the declared sets to the folders of the tests. |
| 7 | The unit's tests settle assumptions A2 and A7 of the design (section [3](../architecture.md#3-assumptions)); where one is false, what section 3 names for that case is done | Met; both hold ([`consequences.md`](consequences.md#9-the-plans-assumptions), section 9). |
| 8 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT` | Met ([Verification](#verification)); `gradle.properties` is unchanged. |
| 9 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]` | Met: the README's section **The base plugin**, and the last entry of the root `CHANGELOG.md` under `### Added`. |

## Deviations

1. **The README and `CONTRIBUTING.md` name other numbers for the first nested-build run**
   ([section 8](plan.md#8-documentation-impact), the README's **Testing** and the nested-build row of
   `CONTRIBUTING.md`'s command table): "about 1.2 GB" and "about four minutes", not "about 1.3 GB" and "about five
   minutes". The plan's numbers are a trial run's, and it has them corrected when the run measures others
   ([section 6](plan.md#stage-verification), stage `verification`): the run from an empty TestKit home took 4 minutes 2
   seconds and left 1.24 GB there. That every nested build shares one home, which the first run fills, is the design's
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
2. **Four test classes of `build-base` assert more than the plan has them assert** ([section 9](plan.md#9-test-plan)),
   so `check` runs 52 tests there, 33 of them component tests and 11 deterministic, and not 49, 31 and 10. They are in
   the sets the design gives them ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section
   7.3).
   - `DetektConventionComponentTest` has two more tests. In
     `a JVM target with a name of its own has its analyses on check under that name`, with `jvm("desktop")`, `check`
     depends on `detekt`, `detektMainDesktop` and `detektTestDesktop`: the plan's multiplatform test has a target named
     `jvm`, whose name and platform are the same word, so it does not tell the two apart. In
     `a compilation added later to a multiplatform target has its analysis on check`, a compilation `extra` of that
     target adds `detektExtraDesktop`: the plan adds one later only with the Kotlin JVM plugin. The test of detekt's
     default configuration also asserts the description of `detektGenerateConfig`.
   - `TargetSeamComponentTest` compares each set task's description with that of its `TestSet`, where the plan asserts
     that it is not blank, and asserts that the JUnit BOM is declared as a platform that is not enforced.
   - `WriteDetektBaselineConfigComponentTest` also asserts the description of `writeDetektBaselineConfig`.
   - `TestSetDeterministicTest` has one more test, `a package name may have digits and underscores`: the plan has the
     names that are refused, and accepted ones of letters and dots alone.
3. **The README and two KDoc texts correct what the plan's texts say of the settings.** The plugin does what sections
   [5.2](plan.md#52-the-settings-root) and [5.6](plan.md#56-the-named-test-sets) design, and these two have both points
   right. The design under them is that every setting is wired lazily and none is read while the plugin is applied
   ([`../architecture.md`](../architecture.md#63-the-base-plugin-build-base), section 6.3, "Settings rules").
   - *The order of the settings.* The README text of [section 8](plan.md#8-documentation-impact) and the KDoc of
     `SpartanBuildExtension`
     ([section 6.10](plan.md#610-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt)) say that the order
     does not matter. Three settings are final once read, `javaToolchain` and the two package settings, so a script that
     sets one of them after it was read fails. The README and the KDoc name the three.
   - *Where a malformed package setting fails.* The table of
     [section 5.7](plan.md#57-the-target-seam-and-its-opt-in-marker),
     [section 5.11](plan.md#511-error-handling-mutability-and-concurrency) and the KDoc of `registerTestSetTasks`
     ([section 6.18](plan.md#618-build-basesrcmainkotlincomspartanlabsbuildtargetseamkt)) name an
     `InvalidUserDataException` as what the creation of a set's task fails with. It fails with a `GradleException` whose
     cause is that exception. The KDoc says so, and its `@throws` lines name only what the call of the function itself
     throws.
4. **The sources' comments are not the plan's, word for word** (sections [6](plan.md#6-file-by-file-changes) and
   [9](plan.md#9-test-plan), whose code blocks hold the files with their comments). They are worded in the sources, to
   the organization's documentation levels (R-11). The design behind the plan says nothing of comments
   ([`../architecture.md`](../architecture.md#63-the-base-plugin-build-base), section 6.3).
   - *KDoc that says more.* For `javaFloor`, the two Kotlin versions and `experimentalMarker`, that the base plugin
     leaves the value to the plugin that compiles the library. For the seam's two functions, when they are called and on
     which thread. For `applyDetekt`, the file that holds the framework's overrides and the task that writes it. For
     `GenerateBuildVersions`, what a constant's name and value may hold.
   - *Reasons outside the KDoc.* Why `CompilationAnalysis` and `WriteDetektBaselineConfig` exist, and which copies
     `build-logic/build.gradle.kts` keeps, are line comments under the KDoc and no part of it.
   - *Test code.* The functions of the test support have their `@param` and `@return`, some tests say where a value or a
     text they expect comes from, and more strings have the `//language=` hint for Kotlin or a regular expression.
   - *Comments that the plan leaves alone.* The root script's on the API reference without a module version is reworded,
     `buildframework.plugin-module` also says why it reads the root directory through `isolated`, and two files of
     `test-harness`'s tests say more in one comment each.
   - *Three imports* stand in another region of their file: `ProjectBuilder` in `DetektConventionComponentTest` and in
     `InMemoryProjects.kt`, and `InvalidUserDataException` in `TestSetDeterministicTest`.

No other code, test or prose differs from the plan.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The
times are of the whole command, with the Gradle caches filled, and the TestKit home too except where the table says it
was empty. The first three runs are of the files as they are, and the fourth is of the same code under other comments.
The fifth is of the code before the stage `detekt-defaults` ([section 13](plan.md#stages)), which adds one integration
test and no nested build.

| Run | Time | Outcome |
|---|---|---|
| The `check` tasks of `build-logic`, `build-base` and `test-harness` | 15 seconds | Passes, with `apiCheck`, `validatePlugins` and detekt: 119 tests in `build-logic` (gating 47, component 59, deterministic 13) and 52 in `build-base` (gating 8, component 33, deterministic 11). The 234 tests of `test-harness` were up to date, having passed on the same sources. |
| `integrationTest` of `build-base` and of `test-harness`, and `nonfunctionalTest` of `test-harness` | 4 minutes 24 seconds | Passes: 21 tests in seven classes (1 minute 24 seconds), 31 in three (1 minute 47 seconds) and 27 in nine (1 minute 4 seconds). |
| `./gradlew dokkaGeneratePublicationHtml`, its three Dokka tasks run again | 20 seconds | Passes with no documentation warning, and renders 24 pages, 22 of them `build-base`'s. None of the 81 files under `build/dokka/html` holds `1.0.0-SNAPSHOT`. |
| `./gradlew build --rerun-tasks` | 14 seconds | Passes, its 26 tasks all run, with the 119, 52 and 234 tests of the first row. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, from an empty TestKit home | 4 minutes 2 seconds | Passes: 20 tests in `:build-base:integrationTest`, 31 in `:test-harness:integrationTest` and 27 in `:test-harness:nonfunctionalTest`. It fills the home with 1.24 GB. |

No test failed or was skipped.

None of these runs was on Linux or on a hosted runner. The pull request's first run on one is later than this file:
[`consequences.md`](consequences.md#9-the-plans-assumptions) section 9 says what it settles and where its outcome is
recorded.

[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
