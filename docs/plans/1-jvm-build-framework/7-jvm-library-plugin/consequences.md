# Issue #7 — The JVM library plugin (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#7][i7], unit `jvm-library-plugin` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `4630322`.
- **Related:** [`plan.md`](plan.md) (section 2 for the trial builds, section 3 for the assumptions, section 12 for the
  seams with the other units, section 13 for the follow-ups); [`final-implementation.md`](final-implementation.md) (what
  was built, the deviations and the measurements).

## 1. Published artifacts

`build-jvm-library` is the framework's second published module. This unit publishes nothing: both version lines stay at
`1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s. That release takes from here:

- **Two artifacts:** `io.github.spartanlaboratories:build-jvm-library`, as Java 17 class files, and the marker of the
  plugin id `io.github.spartanlaboratories.build.jvm-library`.
- **Three dependencies,** all in runtime scope: `build-base` at the framework's version, and the markers of the Kotlin
  JVM plugin and of the binary-compatibility validator at the catalog's versions. A library that applies the plugin gets
  these on its build's class path, with detekt through `build-base`, and no logging library.
  > **Corrected 2026-12-23 (#34 as built):** `build-base` is in compile scope, and on the API variant of the module
  > metadata, so a convention plugin in a library's own build logic compiles `spartanBuild { }` with this plugin's
  > marker alone. The two markers stay in runtime scope. See
  > [`34-build-base-compile-scope/final-implementation.md`](34-build-base-compile-scope/final-implementation.md).
- **No public API.** Every class is internal. The committed dump `build-jvm-library/api/build-jvm-library.api` is an
  empty file, and the javadoc jar holds a manifest and no page. Maven Central takes such a jar where there is no
  documentation to give ([its requirements](https://central.sonatype.org/publish/requirements/)).

What a library sees of the plugin is in the parent's [section 1](../consequences.md#1-published-artifacts), but for six
things:

- **The API version follows the language version the library compiles at,** also one its script sets in Kotlin's own
  block, until the library sets `kotlinApiVersion`. That setting has no default: it is absent until a script sets it
  ([`plan.md`](plan.md#55-the-kotlin-versions) section 5.5).
- **The Java release follows Kotlin's `jvmTarget`.** `javaFloor` is its default. The limit on the Java API, the Java
  compile tasks and the published `org.gradle.jvm.version` follow the `jvmTarget` of Kotlin's own block, the one of its
  target included, so a script that sets it there moves them all. One source set, such as the tests, can have a release
  of its own, set on both of its compile tasks ([`plan.md`](plan.md#56-the-java-floor) section 5.6).
- **What a build sets in Kotlin's own block wins over the settings,** also when it is set before the plugin is applied.
  Every place a script can set a value in, with its outcome, is in
  [`plan.md`](plan.md#513-what-a-librarys-script-can-still-set) section 5.13.
- **Java's own `sourceCompatibility` and `targetCompatibility` in the `java` block have no effect** (section 8).
- **A value that is not valid fails every build that needs it,** with a message that names the setting
  ([`plan.md`](plan.md#510-checking-the-values) section 5.10).
- **A root script that names the Kotlin plugin or the base plugin names this plugin beside it,** with `apply false`. The
  parent's [section 4](../consequences.md#4-downstream-consumers) says that a library with its own Kotlin plugin version
  gets the higher of the two: that holds where one script names both plugins, and not where the root script names an
  older Kotlin plugin alone ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10).

## 2. Blast radius in this repository

- **New:** the module `build-jvm-library/`: its script, the plugin in `com.spartanlabs.build.jvm`, the empty API dump,
  and its tests in `com.spartanlabs.testing.<set>.build.jvm`.
- **Changed at the root:** `settings.gradle.kts` includes `build-jvm-library`, and `build.gradle.kts` adds it to the
  root API reference.
- **Changed in `build-logic/`:** one test, `RootBuildFilesGatingTest`, whose two lists name the module.
- **Changed in `build-base/`:** `kotlinApiVersion` has no default, where it had the value of `kotlinLanguageVersion`,
  and two tests of `SpartanBuildExtensionComponentTest` hold that. The KDoc of `javaFloor`, `kotlinLanguageVersion`,
  `kotlinApiVersion` and `experimentalMarker` says which plugin reads them and what values they take, and the one of
  `staticAnalysis.configFile` names the settings directory, where it had the build's root directory. The public API and
  its dump are the same.
- **Not changed:** `gradle/libs.versions.toml`, the conventions of `build-logic`, `test-harness` and the workflow.
- **What `./gradlew build` does now:** it also compiles `build-jvm-library`, runs its gating, component and
  deterministic sets through `test`, compares its public API with the empty dump, validates the plugin and runs detekt
  over its main and test sources. A change to `gradle/libs.versions.toml`, `gradle.properties`, the module's script or
  its set folders runs those tests again, and so does a change to `build-base`, which the module is built on.
- **What the nested-build sets do now:** `./gradlew integrationTest` also runs this module's 14 nested builds, in about
  a minute. A first run of `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, from an empty TestKit home,
  takes 4 to 7 minutes, where it took about 4, and still leaves about 1.2 GB there
  ([`final-implementation.md`](final-implementation.md#verification)).
- **What `./gradlew dokkaGeneratePublicationHtml` does now:** it also runs the module's own task, which writes no page.
  The root API reference has `build-base` as its one member with pages, as before.
- **The CI jobs** take the module with no edit to the workflow. On a hosted runner the plugin-test job took 4 minutes 45
  seconds without it, and about 6 minutes are expected with it (section 9).
- **Earlier documents:** four have a dated note on what this unit made no longer current. Two are the parent's,
  [`architecture.md`](../architecture.md#2-current-state) (section 2) and
  [`research/README.md`](../research/README.md#does-not-hold) (**Does not hold**), on `append`. Two are the base
  plugin's, [`final-implementation.md`](../6-base-plugin/final-implementation.md#as-built) (**As built**) and
  [`consequences.md`](../6-base-plugin/consequences.md#4-sibling-units) (section 4), on the default of
  `kotlinApiVersion`.
- **Prose:** `README.md` (a section **The JVM library plugin**, a bullet and a table row of **The base plugin**, two
  sentences of **Building**, the time in **Testing**), `CONTRIBUTING.md` (the command table, the section **A plugin
  module**, the commit scope `build-jvm-library`) and `CHANGELOG.md` (an entry under `## [Unreleased]` / `### Added`).

## 3. Adoption

Nothing in this repository moves onto the plugin with this unit, and no library does before its own move, as the
parent's [section 3](../consequences.md#3-adoption) says. Two mechanisms do the same work, and both stay until then:

- **`buildframework.plugin-module`** compiles this repository's own plugin modules: the language version, Java 17,
  explicit API mode and the validator, set by hand, because a build cannot apply a plugin it is still building.
  `test-harness` and `acceptance-tests` move onto a release of this plugin in [#23][i23].
  > **Corrected 2026-12-29 (#79 as built):** the latest release's JVM library plugin compiles the plugin modules.
  > `buildframework.plugin-module` adds the `compileOnly` standard library and `-Xsam-conversions=class` alone.
- **KotlinBottools' convention `bottools.kotlin-library`** is the source of the port, with its tests;
  [`plan.md`](plan.md#2-current-state) section 2 says where each test case went. KotlinBottools removes its own copy in
  its move.

## 4. Sibling units

[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci` and [#6][i6] `base-plugin` have landed, and this
unit's seams with them are pinned to their code as built. What each later unit takes from this one is the parent's
[section 6](../consequences.md#6-sibling-units); the values this unit fixes at each seam are in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12.

Seven things bind every plugin module ([#6's section 4](../6-base-plugin/consequences.md#4-sibling-units)), and this
unit adds none. `build-jvm-library` is the first module built on the base plugin, so its version check, the package of
its `BuildVersions` and its lines in the root scripts are the example for the next.

One fact concerns any later plugin that adds to a collection property which another tool fills by convention. `append`,
the call the design's research names for it, is not public on Gradle 9.7.1. Such a plugin sets the property to a
provider of the earlier values and its own, and the provider reads the earlier values where the convention does, as
`excludeMarkedApi` reads the validator's extension ([`plan.md`](plan.md#58-the-binary-compatibility-check) section 5.8).

Another concerns any later plugin that takes a version from the settings. `kotlinLanguageVersion` and `javaFloor` hold
what a script sets in `spartanBuild`. A script can set the language version and `jvmTarget` in Kotlin's own block
instead, and the library then compiles at those. The `compilerOptions` of Kotlin's target hold what the library compiles
at, with the settings as their defaults. The compile tasks of one source set, such as the tests', can differ from them.

A third concerns any later plugin that hands a setting to another tool. A build can have set a value on the tool before
the plugin is applied: in a script or plugin that applies the tool's plugin first, or in a reaction to it. `convention`
leaves that value, and `set` replaces it. This plugin gives Kotlin's and Java's values as conventions
([`plan.md`](plan.md#54-no-setting-is-read-while-the-plugin-is-applied) section 5.4).

What each unit meets:

- **[#8][i8] `publishing-plugin`:** a module with this plugin has `java-library`, the component `java`, and
  `org.gradle.jvm.version` on its variants. Its design gives the API documentation the language version of the settings,
  which is not the library's own where the script sets one in Kotlin's own block. The publishing plugin has its own copy
  of the version check, with its own name in the message. Its tests would hold the third copy of two helpers (section
  7).
- **[#9][i9] `publication-checks`:** `spartanBuild.javaFloor` holds whatever the script set. Its value is checked on the
  way to the compilers and not on the setting itself. The class files and the published release follow the `jvmTarget`
  of Kotlin's own block, or a release set on the compile tasks of `main`, so the Java-floor check is what finds a
  library whose script moved them away from the floor.
- **[#10][i10] `version-catalog`:** the alias `build-jvm-library` names this plugin. `gradle/libs.versions.toml` is
  unchanged.
- **[#11][i11] `markers`:** nothing.
- **[#12][i12] `acceptance`:** three cases that need the plugins from a repository, all tried by hand: a library of one
  module and one of two, with a line in the root script and without it; a build with two framework versions; and a
  library that requests its own Kotlin plugin, which passes when its root script names this plugin beside it. The
  javadoc jar of this module has no page, so an assertion on every module's cannot ask for one. It keeps the machine's
  signing key out of the publication its tests read (section 7), and measures the plugin-test job's time again.
  > **Corrected 2026-12-22 (#11 as built):** the machine's key is kept out of every test publication already: a build
  > that publishes a module only to its `test` repository signs nothing of it. See
  > [`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4.
- **[#13][i13] `project-site`:** the index of the root API reference names `build-base` alone. The rendered output has
  an empty folder `build-jvm-library`.
- **[#14][i14] `first-release`:** the plugin id, the tasks `apiDump` and `apiCheck`, the dump's location and the meaning
  of the four settings freeze there, with no default for `kotlinApiVersion`. Its account of how a library applies the
  framework holds four rules from this unit (section 7).

## 5. Neighbouring issues

- **[#15][i15]**, open: the multiplatform library plugin. It reads the same four settings and calls the same seam, for
  its own target. An absent `kotlinApiVersion`, handed on as it is, leaves the API version to the compiler there too. On
  a JVM target, `-Xjdk-release` goes to each Kotlin compile task, from that task's own `jvmTarget`, as here. The checks
  of the settings' values are internal to this module (section 7). If it applies the validator, its marker joins the
  validator's as this plugin's does (section 4).
- **[#17][i17]**, open: the root of a multi-module library. Whatever writes that root block keeps the rule on the root
  script (section 7).
- **[#19][i19]**, open: the Kotlin plugin's own ABI validation in place of the validator. It ends two known gaps
  (section 8). The task names, the dump's location and the opt-in marker stay.
- **[#21][i21]**, open: values shared by a library's modules. The plugin takes each setting as a provider, so a default
  that reads a property reaches the compilers and the API check with no change here.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release, with this plugin (section 3).
- **[#26][i26] and [#27][i27]**, open: defects in `test-harness`. This unit changes neither, and no test of
  `build-jvm-library` depends on either.
- **[#29][i29]**, open: the system type of each system in `docs/dashboards/systems.json`. `jvm-library-plugin` is one of
  its entries.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md), [#4's
file](../4-test-harness/consequences.md), [#5's file](../5-ci/consequences.md) and [#6's
file](../6-base-plugin/consequences.md) that concern it:

| Row | Here |
|---|---|
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): the four conventions of `build-base`, and the module in the settings and in the root API reference | Met, with the two lists of `RootBuildFilesGatingTest` |
| #4, follow-up ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): the integration sets of the plugin modules with `PluginSource.Injected` | Closed for this module: five classes with 14 nested builds |
| #4, follow-up (section 7): what the organization's definitions of the component and integration sets (R-10068, R-10069) say of a temporary directory of the test's own | Still open, in the organization's rules. The four component classes of `build-jvm-library` work on such a directory and are in the component set on the same reading |
| #5, follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): the plugin-test job's time with every module's sets | Carried on: this module's set joins the job, and [#12][i12] measures it with every module's |
| #6, [section 4](../6-base-plugin/consequences.md#4-sibling-units): the seven things that bind every plugin module, and what this unit reads, calls and carries | Met ([`plan.md`](plan.md#follow-ups) section 13) |
| #6, follow-up ([section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the base plugin taken from a repository, and a library's root script without its `apply false` lines | Carried on to [#12][i12], with this plugin too. A library of two modules with no line in its root script passes, because this plugin carries the Kotlin plugin |
| #6, follow-up (section 7): the rule on the root script in the README's account of applying the framework | Carried on to [#14][i14], in the wider form of section 7 here |
| #6, follow-up (section 7): the target seam out of the Experimental tier | Still [#15][i15]'s. This plugin is the first that calls the seam |
| #6, follow-up (section 7): R-30's sentence for Gradle's logger | Still open, in the organization's rules. This module logs through Gradle's logger too |
| #6, known gap ([section 8](../6-base-plugin/consequences.md#8-known-gaps)): a root script that names the base plugin and not the Kotlin plugin fails with detekt's message | Stays. This plugin's line beside the base plugin's is enough, because it brings the Kotlin plugin |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The plan's J2 and J3 settled on a hosted runner (section 9) | The pull request's first run, before the merge | The outcome of each, and a fix, or the plugin-test job split by test set, where one fails |
| The plugin taken from a repository, a build with two framework versions, and a library that requests its own Kotlin plugin | [#12][i12] | All three under test (the plan's J1). **Closed** by [#12][i12]: the plugin from a file repository in a library of one module and in the root scripts of one with two, `FrameworkVersionsEndToEndTest` for the two framework versions, and the root scripts that request a Kotlin plugin of their own, an older one beside this plugin and the catalog's alone ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#6-the-landed-units-follow-ups-and-known-gaps), section 6) |
| The machine's signing key kept out of the framework's own test publication | [#12][i12], whose tests read that publication | What the design's [section 7.3](../architecture.md#73-where-each-plugin-gets-tested) asks: a test publication is never signed with a real key, and at a snapshot version it is unsigned. `publishAllPublicationsToTestRepository` signs with the key of the machine's Gradle home where there is one, also at a snapshot version. **Closed** by [#11][i11]: a build that publishes a module only to its `test` repository signs nothing of it, at any version, whatever key the machine holds ([`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4) |
| Four rules in the README's account of how a library applies the framework: `apiDump` once for a new library, with its file committed; the modules of a library side by side; a line of the library's own for a floor above 22; and the root script | [#14][i14] | A library author who reads them before a build fails. The rule on the root script holds for both plugins: one that names the base plugin or the Kotlin plugin names this plugin beside it, with `apply false`, and one with no line for any of them works. **Closed** by [#14][i14]: the README has the four, in [a module](../../../../README.md#a-module) and [the root script of a library of several modules](../../../../README.md#the-root-script-of-a-library-of-several-modules) |
| One home for the helpers `RepositoryFiles.kt` and `inMemoryProject` | [#8][i8], whose tests need them third | The two in `test-harness`, and no copy in a plugin module |
| Where the checks of the settings' values live | [#15][i15] | The same failures for a multiplatform library, with no second copy |
| What a library gets when its root script names an older Kotlin plugin alone | The change that next moves the Kotlin plugin of the catalog | The case looked at again. It fails today because the older plugin lacks a method; after a move, a library could run on the older plugin with no failure |
| The message under isolated projects and its tests taken out with the validator. Left by [#37][i37], whose fix explains the validator's failure there and leaves the limit ([`37-isolated-projects-root-library/plan.md`](37-isolated-projects-root-library/plan.md#5-risks-and-edge-cases), section 5) | [#19][i19] | With no validator there is nothing to explain: `ValidatorFailure.kt`, its handling in the plugin, the tests that hold them and the README's sentences on the limit go, and [#37][i37] closes |

The other follow-ups of [`plan.md`](plan.md#follow-ups) section 13 are the two limits of the validator, which [#19][i19]
ends (section 8), and two that this unit carries on, R-30's sentence and the plugin-test job's time (section 6).

## 8. Known gaps

- **Library projects below one another do not work.** `:core` and `:core:extra`, both with the plugin, fail while the
  build is configured, with the validator's message. Modules side by side work. The README says so, and [#19][i19] ends
  it.
- **A floor above 22 needs a line in the library's script.** Without it the compile passes and `apiBuild` fails with
  "Unsupported class file major version", because the validator reads class files with a version of ASM that knows Java
  up to 22. The README has the line, and [#19][i19] ends the need for it.
- **A misspelled marker leaves nothing out, without a word.** A name without its package fails. A qualified name that no
  annotation has hides nothing, and the marked members stay in the dump. So does the name of a marker nested in a class,
  written with a dot where it takes `$`; the README and the setting's KDoc say how it is written.
- **A release set on one compile task of a source set fails the build.** `jvmTarget` on a Kotlin compile task alone, on
  all of them or on one, and `release` on a Java compile task alone, where the source set has Kotlin sources, end in the
  Kotlin plugin's "Inconsistent JVM-target compatibility detected". The Kotlin plugin gives it without this plugin too.
  The message names both tasks with their releases. The toolchain it proposes changes neither release here, because the
  floor sets them. Set on both tasks, the release holds, and the README has the lines. Why the Java task does not follow
  the Kotlin one is in [`plan.md`](plan.md#56-the-java-floor) section 5.6.
- **Java's `sourceCompatibility` and `targetCompatibility` in the `java` block are ignored without a word,** and the
  `java` extension shows the toolchain's release whatever the floor is. The class files and the published
  `org.gradle.jvm.version` are the floor's. Set on a Java compile task they do not change the release either, and a
  `targetCompatibility` that differs from it fails the build with the same message of the Kotlin plugin.
- **A script that replaces the `freeCompilerArgs` of a Kotlin compile task drops the limit on the Java API.**
  `freeCompilerArgs.set(…)` on the task takes the plugin's argument out with the rest, and the Kotlin code of that task
  may then call a Java API newer than its release. `add` keeps the limit, and so does `set` in Kotlin's own block.
- **A marker set on the validator's task `apiBuild` can be lost, or take the library's own with it.** One added there
  before the plugin is applied is replaced, and a `set` there after it drops the library's marker. The place that holds
  in either order is `apiValidation { nonPublicMarkers }`, which the README names.
- **A root script that names an older Kotlin plugin, and not this plugin, fails with the name of a method.** The message
  does not say that the root script needs this plugin's line. Nothing in the plugin checks for it.
- **The plugin has no page in the API reference.** What it does is in the README, and in the KDoc of the four settings
  of `build-base`.
- **With Gradle's isolated projects the plugin cannot be applied to a project that has projects below it,** the root
  project or any other, because the validator configures each of them. [#37][i37]'s fix changes the message alone
  ([`37-isolated-projects-root-library/final-implementation.md`](37-isolated-projects-root-library/final-implementation.md#as-built)):
  the issue stays open, its rest waiting for [#19][i19], which ends this limit as it ends the first two gaps above. The
  message offers two ways out: a module of the library's own with no project below it, or isolated projects off. For two
  library projects below one another, the second leads to the failure of the first gap above. Gradle's message stands
  alone where Gradle defers the violations, as in its diagnostics mode, and where a script applies the validator ahead
  of this plugin.

> **Corrected 2026-12-27 (#37 as built):** the plan says that a library in the root project with a plain project below
> it works, and that `ignoredProjects` leaves the lower project out of the check
> ([`plan.md`](plan.md#2-current-state), section 2). Both hold only without Gradle's isolated projects: with them that
> build fails
> ([`37-isolated-projects-root-library/final-implementation.md`](37-isolated-projects-root-library/final-implementation.md#as-built)).

## 9. The plan's assumptions

The three assumptions of [`plan.md`](plan.md#3-assumptions) section 3 are follow-ups (section 7): the pull request's
first run on a hosted runner settles J2 and J3 before the merge, and [#12][i12] settles J1. That run is later than this
file, so this file does not say how the two came out: the run's link, the plugin-test job's time and the outcome of each
are in the resolution comment of [#7][i7]. Where one fails, the fix, or the split of the job by test set that
[`../5-ci/plan.md`](../5-ci/plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4 holds ready, is made on the
same branch and recorded in [`final-implementation.md`](final-implementation.md).

| Assumption | What is known without the run |
|---|---|
| J1: taken from a repository, the plugin behaves as it does from an injected class path | It held in trial builds from a file repository, of a library of one module and of one with two, and the build with two framework versions failed as designed ([`plan.md`](plan.md#2-current-state) section 2). **Holds** in [#12][i12]'s tests ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9) |
| J2: the module's tests pass on Linux | They pass on Windows ([`final-implementation.md`](final-implementation.md#verification)) |
| J3: the plugin-test job stays under 15 minutes with this module's sets | About 6 minutes are expected. The job took 4 minutes 45 seconds without them, and they take up to a minute of the same command on the machine the work was done on. The slowest run of that command there took 7 minutes 15 seconds, half of the limit ([`final-implementation.md`](final-implementation.md#verification)) |

This unit also settles one assumption of the design, and shows one of a landed unit again. What keeps each under test is
in [`plan.md`](plan.md#3-assumptions) sections 3 and 13.

| Assumption | Outcome |
|---|---|
| A1 of the [design](../architecture.md#3-assumptions): the validator 0.18.2 works on the Kotlin Gradle plugin 2.5.0 | Holds, in one module and in modules side by side, with the configuration cache and with isolated projects. The design's fallback is not needed |
| A1 of [#4][i4]: `testImplementation(project(":test-harness"))` brings TestKit to a consumer's tests | Holds for a second plugin module |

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
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
