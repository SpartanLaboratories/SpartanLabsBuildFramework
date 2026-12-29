# Issue #6 — The base plugin (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#6][i6], unit `base-plugin` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `0bc78d2`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 12 for the seams with the other units,
  section 13 for the follow-ups); [`final-implementation.md`](final-implementation.md) (what was built, the deviations
  and the measurements).

## 1. Published artifacts

`build-base` is the framework's first published module. This unit publishes nothing: both version lines stay at
`1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s. That release takes from here:

- **Two artifacts:** `io.github.spartanlaboratories:build-base`, as Java 17 class files, and the marker of the plugin id
  `io.github.spartanlaboratories.build.base`.
- **One dependency.** The POM names detekt's Gradle plugin at the catalog's version and nothing else. A library that
  applies the base plugin gets detekt on its build's class path, and neither a Kotlin plugin nor a logging library.
- **The public API** in the committed dump `build-base/api/build-base.api`: three settings types and two annotations.
  The target seam's two functions and the framework's version are public behind `@ExperimentalSpartanBuildApi` and stay
  out of the dump.

What a library sees of the module is in the parent's [section 1](../consequences.md#1-published-artifacts), but for two
things ([`plan.md`](plan.md#54-detekts-configuration) section 5.4):

- **detekt comes with the module's Kotlin plugin**, so a module that applies none gets the settings and the toolchain
  convention alone.
- **detekt's own task `detektGenerateConfig` writes detekt's default configuration to the build directory**, to
  `build/spartan-build/detekt-defaults.yml` in the module, where no analysis reads it. With detekt's plugin alone it
  writes the library's `config/detekt/detekt.yml`. Here the library's author writes that file, with the rules it
  changes.

## 2. Blast radius in this repository

- **New:** the module `build-base/`: its script, the plugin in `com.spartanlabs.build`, the detekt configuration the
  framework ships, the API dump, and its tests in `com.spartanlabs.testing.<set>.build`. In `build-logic`, the task type
  `GenerateBuildVersions` and the helpers `marker()` and `notation()`, which every plugin module uses, with a test class
  for the task and one for the helpers.
- **Changed at the root:** `settings.gradle.kts` includes `build-base`, and `build.gradle.kts` adds it to the root API
  reference.
- **Changed in `build-logic/`:** `buildframework.plugin-module` leaves what carries the framework's opt-in marker out of
  a module's API dump. `RootBuildFilesGatingTest` holds two lists, the projects of the settings and the members of the
  API reference, and a unit that adds a module extends them. The descriptions of `componentTest` and `deterministicTest`
  name what the two sets gain.
- **Changed in `test-harness/`:** it is compiled for Java 17 and no longer for 21, so that a plugin module's tests can
  depend on it, and comments in two of its test files are corrected. What it does is the same.
- **What `./gradlew build` does now:** it also compiles `build-base`, runs its gating, component and deterministic sets
  through `test`, compares its public API with the dump, validates the plugin and runs detekt over its main and test
  sources. A change to `gradle/libs.versions.toml`, `gradle.properties`, the module's script or its set folders runs
  those tests again.
- **What the nested-build sets do now:** `./gradlew integrationTest` also runs `build-base`'s 22 nested builds. A first
  run of `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, from an empty TestKit home, takes about 4
  minutes and leaves about 1.2 GB there, where it took about 2 minutes 40 seconds and left about 1 GB
  ([`final-implementation.md`](final-implementation.md#verification)).
- **What `./gradlew dokkaGeneratePublicationHtml` does now:** it writes the root API reference into `build/dokka/html`,
  with `build-base` as its one member, and the module's own pages into `build-base/build/dokka/html`. It wrote no page
  before.
- **The CI jobs** take the module with no edit to the workflow. On a hosted runner the plugin-test job took about 6
  minutes without it, and about 9 are expected with it (section 9).
- **The convention samples** of `test-harness` copy `build-logic`'s main sources and its build script, so each sample
  compiles the two new files, and `test-harness`'s `integrationTest` and `nonfunctionalTest` run again once.
- **Prose:** `README.md` (a section **The base plugin**, two sentences of **Building**, the numbers of **Testing**),
  `CONTRIBUTING.md` (a section **A plugin module**, the command table, the row of `buildframework.plugin-module`, the
  harness's Java level, the commit scope `build-base`) and `CHANGELOG.md` (an entry under `## [Unreleased]` /
  `### Added`).

## 3. Adoption

Nothing in this repository moves onto the base plugin with this unit. Two mechanisms do the same work for the
repository's own modules, and both stay:

- **`buildframework.test-sets`**, with its own `TestSet`, registers the set tasks of this repository's modules, because
  a build cannot apply a plugin it is still building. `test-harness` and `acceptance-tests` move onto a release of the
  framework in [#23][i23].
  > **Corrected 2026-12-29 (#79 as built):** the plugin modules and the catalog take their set tasks from the release
  > and name them with `declareTestSets`. `buildframework.test-sets` serves `markers-core` alone.
- **`build-logic/build.gradle.kts`** keeps its own copies of `GenerateBuildVersions`, `marker()` and `notation()`,
  because a build cannot use its main classes in its own script
  ([`plan.md`](plan.md#510-what-build-logic-and-the-harness-gain) section 5.10).

The conventions and their tests are ported from KotlinBottools; [`plan.md`](plan.md#2-current-state) section 2 says
where each test case went. KotlinBottools does not change, and no library does before its own move, as the parent's
[section 3](../consequences.md#3-adoption) says.

## 4. Sibling units

[#3][i3] `repository-build`, [#4][i4] `test-harness` and [#5][i5] `ci` have landed, and this unit's seams with them are
pinned to their code as built. What each later unit takes from this one is the parent's
[section 6](../consequences.md#6-sibling-units); the values this unit fixes at each seam are in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12.

Seven things bind every later plugin module, [#7][i7] and [#8][i8] first:

- It applies the base plugin by its id. The plugin's class is internal.
- Before it calls anything else of `build-base`, it compares `SpartanBuildFramework.version` with its own
  `BuildVersions.FRAMEWORK` and fails clearly on a difference.
- It generates its `BuildVersions` into a package of its own, never `com.spartanlabs.build`: two objects of one name in
  one package hide each other on a library's class path.
- It opts in to `ExperimentalSpartanBuildApi` for what it calls of the base plugin, and what it offers the framework's
  other plugins carries the same marker.
- A setting it reads before the build script has finished, it finalizes on read itself. The base plugin does so for the
  three settings its own conventions read, and for no other. The README's sentence on the order of the settings names
  the three, and so does the KDoc of `SpartanBuildExtension`: a unit that finalizes another one on read adds it there.
- Its settings types are abstract classes with an `internal` constructor and `@SpartanBuildDsl`. With a protected
  constructor, Gradle cannot create the type.
- It joins the root settings and the root API reference, and with them the two lists of `RootBuildFilesGatingTest`.

What each unit meets:

- **[#7][i7] `jvm-library-plugin`:** `javaFloor`, the two Kotlin versions and `experimentalMarker` are on
  `spartanBuild`, with no check of their values: this unit reads and validates them. It calls the target seam once, with
  the `test` source set. It carries the Kotlin plugin, and detekt comes with that.
  > **Corrected 2026-12-14 (#7 as built):** `kotlinApiVersion` no longer has the default that
  > [`plan.md`](plan.md#52-the-settings-root) section 5.2 gives it. What a library gets instead is in
  > [`../7-jvm-library-plugin/consequences.md`](../7-jvm-library-plugin/consequences.md#1-published-artifacts),
  > section 1.
- **[#8][i8] `publishing-plugin`:** in a module with no Kotlin plugin the base plugin applies, brings no detekt and does
  not fail, so this unit's own error for an unsupported module is the one a library sees. A block attached to
  `spartanBuild` gets a type-safe accessor in a library's script, and `@DslMarker` works with `Action` receivers: both
  parts of the design's A4 that this unit's plugin relies on hold.
- **[#9][i9] `publication-checks`:** the floor the checks hold to is `spartanBuild.javaFloor`, 11 unless a library sets
  it.
- **[#10][i10] `version-catalog` and [#11][i11] `markers`:** nothing. `gradle/libs.versions.toml` is unchanged, and no
  plugin module depends on the markers.
- **[#12][i12] `acceptance`:** the base plugin from a file repository (the plan's B1) and the multi-module library, with
  its root lines and without them. Both were tried by hand and have no test here
  ([`plan.md`](plan.md#not-automated-and-why) section 9). It measures the plugin-test job's time again.
- **[#13][i13] `project-site`:** the root API reference has its first pages, and no page of it shows a module version,
  so there is none to settle.
- **[#14][i14] `first-release`:** the settings freeze there. Its account of how a library applies the framework holds
  one rule from this unit: a root script that names the base plugin, or a plugin that brings it, names the Kotlin plugin
  too, unless one of those plugins carries it ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10).

## 5. Neighbouring issues

- **[#15][i15]**, open: the multiplatform library plugin, the second user of the target seam, which leaves the
  Experimental tier with it. `MultiplatformIntegrationTest` already makes the seam's call for a JVM target.
- **[#17][i17]**, open: the root of a multi-module library. Whatever writes that root block keeps the rule on the root
  script (section 4, [#14][i14]).
- **[#21][i21]**, open: values shared by a library's modules. Every default here is a convention, so a default that
  reads a property is added without a break.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release. `test-harness` takes its Java
  level from `javaFloor` then, and that level may be 17 at most: a plugin module's test class path asks for 17, and a
  variant of a newer level does not resolve there.
- **[#26][i26] and [#27][i27]**, open: defects in `test-harness`. This unit changes neither, and no test of `build-base`
  depends on either.
- **[#29][i29]**, open: the system type of each system in `docs/dashboards/systems.json`. `base-plugin` is one of its
  entries.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md),
[#4's file](../4-test-harness/consequences.md) and [#5's file](../5-ci/consequences.md) that concern it:

| Row | Here |
|---|---|
| #3, follow-up ([section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves)): `build-base`'s opt-in marker in `buildframework.plugin-module` | Closed ([`plan.md`](plan.md#510-what-build-logic-and-the-harness-gain) section 5.10) |
| #3, follow-up (section 6): the root aggregate's first member, its rendered index, and the README's sentence that the command writes no page | Closed: `build-base` is the member, no rendered page shows a module version (U7, section 9), and the sentence is replaced |
| #3, follow-up (section 6): R-30's sentence for Gradle's logger | Still open, in the organization's rules (section 7) |
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): the detekt baseline exists before a module applies `buildframework.plugin-module` | Met: it is a resource of `build-base`, added with the module's script |
| #4, follow-up ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): the first nested build with `PluginSource.Injected`, with assumption A1 | Closed for the base plugin: its integration set runs 22 of them. A1 holds, once the harness is compiled for Java 17: `testImplementation(project(":test-harness"))` alone brings TestKit. The integration sets of [#7][i7] and [#8][i8] are theirs |
| #4, follow-up (section 7): what the organization's definitions of the component and integration sets (R-10068, R-10069) say of a temporary directory of the test's own | Still open, in the organization's rules. Four of the five component classes of `build-base` work on such a directory and are in the component set on the same reading as `test-harness`'s |
| #5, follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): the plugin-test job's time with every module's sets | Carried on: this module's sets join the job, and [#12][i12] measures it with every module's |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| R-30 says that Gradle plugin and task code logs through Gradle's logger | The organization's rules. It was due before this unit lands ([parent section 5](../consequences.md#5-the-organizations-rules-and-documents)) and is still open | The rule and the design agree. Today R-30 has all Kotlin code log through kotlin-logging, with no exception for build logic, while `build-base` logs through Gradle's logger and carries no logging library, as the design's [section 6.3](../architecture.md#63-the-base-plugin-build-base) has it. Without the sentence, every plugin module departs from the rule's text |
| R-104 says whether a module that is not published joins the root API reference | The organization's rules | One reading of its line "Declare each module with `dokka(project(":module"))`". The design's aggregate is over the published Kotlin modules ([section 6.1](../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files)), so `test-harness` is left out of it on purpose, as [WebTools][webtools-root] leaves out its own unpublished modules. If the line means every module, `test-harness` applies Dokka and joins, and so do `acceptance-tests` and `markers-core-commoncheck` in their units |
| The plan's B2 and B3 settled on a hosted runner (section 9) | The pull request's first run, before the merge | The outcome of each, and a fix, or the plugin-test job split by test set, where one fails |
| The base plugin taken from a repository, and a library's root script without its `apply false` lines | [#12][i12] | Both under test (the plan's B1). **Closed** by [#12][i12]: `BasePluginEndToEndTest` takes the base plugin from a file repository into a library of two modules, with an empty root script and with one that names the Kotlin plugin and the base plugin `apply false` ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#6-the-landed-units-follow-ups-and-known-gaps), section 6) |
| The rule on the root script in the README's account of applying the framework | [#14][i14] | A library author who reads it before the build fails. **Closed** by [#14][i14]: the README has it in [the root script of a library of several modules](../../../../README.md#the-root-script-of-a-library-of-several-modules) |
| The target seam out of the Experimental tier | [#15][i15] | The two functions in the API dump, and a promise to the plugins built on them |

The last follow-up of [`plan.md`](plan.md#follow-ups) section 13, the plugin-test job's time with every module's sets,
is [#5][i5]'s, carried on (section 6, last row).

## 8. Known gaps

- **A library's root script that names the base plugin and not the Kotlin plugin fails with detekt's message.** The
  build stops with "Failed to apply plugin class 'dev.detekt.gradle.plugin.DetektBasePlugin'", which does not say that
  the root script needs the Kotlin plugin. Nothing in the base plugin checks for it.
- **A rename of detekt's tasks takes the analysis off `check` without a word.** The base plugin finds a compilation's
  analysis by the name detekt gives it, and detekt's alpha promises no name. The tests here fail on a detekt that
  renames them, so no framework release carries one unnoticed; a library that asks for a newer detekt than the
  framework's gets no such warning, and its `check` runs the plain `detekt` task alone.
- **The file of detekt's defaults can be an earlier detekt's.** `detektGenerateConfig` leaves a file that exists as it
  is, so after a library moves to a framework release with another detekt, `build/spartan-build/detekt-defaults.yml`
  holds the earlier defaults until `clean`. Only an author who copies rules from it meets this: no analysis reads the
  file.
- **A test package root with a spelling mistake passes.** A value that is no package name fails, but a well-formed one
  that no class of the library is in selects nothing, and a set with no tests passes, since a library has only the sets
  it needs.
- **A JavaScript or native compilation is not analysed with types.** detekt registers no such task for them, so a rule
  that needs types reports nothing in the code that only they compile.

## 9. The plan's assumptions

The three assumptions of [`plan.md`](plan.md#3-assumptions) section 3 are follow-ups (section 7): the pull request's
first run on a hosted runner settles B2 and B3 before the merge, and [#12][i12] settles B1. That run is later than this
file, so this file does not say how the two came out: the run's link, the plugin-test job's time and the outcome of each
are in the resolution comment of [#6][i6]. Where one fails, the fix, or the split of the job by test set that
[`../5-ci/plan.md`](../5-ci/plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4 holds ready, is made on the
same branch and recorded in [`final-implementation.md`](final-implementation.md).

| Assumption | What is known without the run |
|---|---|
| B1: taken from a repository, the plugin behaves as it does from an injected class path | It held in trial builds of a library of one module and of one with two, from a file repository ([`plan.md`](plan.md#2-current-state) section 2). **Holds** in [#12][i12]'s tests ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9) |
| B2: the module's tests pass on Linux | They pass on Windows ([`final-implementation.md`](final-implementation.md#verification)) |
| B3: the plugin-test job stays under 15 minutes with this module's sets | About 9 minutes are expected. The job's Gradle step took a little more than twice what the same command takes on the machine the work was done on, and that is now a little more than 4 minutes ([`final-implementation.md`](final-implementation.md#verification)) |

This unit also settles assumptions of the design and of the landed units. What keeps each under test is in the same
section of the plan.

| Assumption | Outcome |
|---|---|
| A2 of the [design](../architecture.md#3-assumptions): detekt 2.0.0-alpha.7 runs `SuspendFunSwallowedCancellation` on Kotlin 2.5 sources | Holds, in one module and across two |
| A7 of the design: the Kotlin Gradle plugin 2.5.0 runs under TestKit on Gradle 9.7.1 | Holds, for Kotlin/JVM and for Kotlin Multiplatform |
| A4 of the design: what the publishing plugin needs to attach its blocks to `spartanBuild` | Holds in two parts of three. Gradle cannot create a settings type with a protected constructor, so the framework's have an `internal` one. The assumption stays with [#8][i8] for that plugin's own blocks |
| U7 of [#3][i3]: the root API reference shows no module version | Holds on every rendered page |
| A1 of [#4][i4]: `testImplementation(project(":test-harness"))` brings TestKit to a consumer's tests | Holds, with the harness compiled for Java 17 |

[webtools-root]: https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc/build.gradle.kts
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
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
