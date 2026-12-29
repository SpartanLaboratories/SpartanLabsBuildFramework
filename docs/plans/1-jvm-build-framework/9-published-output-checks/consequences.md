# Issue #9 — The published-output checks (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#9][i9], unit `publication-checks` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `a66ec8b`.
- **Related:** [`plan.md`](plan.md) (section 2 for the facts tried in scratch builds, section 3 for the assumptions,
  section 12 for the seams with the other units, section 13 for the follow-ups), and the as-built record,
  [`final-implementation.md`](final-implementation.md), with the build's deviations from the plan and its runs.

## 1. Published artifacts

This unit publishes nothing: both version lines stay at `1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s. It
changes one published module, `io.github.spartanlaboratories:build-publishing`, with the plugin
`io.github.spartanlaboratories.build.publishing`:

- **New public API:** the settings types `LoggingBackendSettings`, `ReleaseMetadataSettings` and `UmbrellaJarsSettings` in
  `com.spartanlabs.build.publishing`, and the members `loggingBackend`, `releaseMetadata` and `umbrellaJars` of
  `ChecksSettings`, each with its `Action` method. `build-publishing/api/build-publishing.api` holds them. The tasks, the
  scans and the module-kind seam are internal.
- **The same three dependencies.** The checks read JSON with the Groovy JSON that Gradle's own API carries, so the
  plugin's POM still names `build-base`, the Dokka marker and the Maven publish plugin's marker alone, and a library's
  build class path gains nothing.
- **The API reference** gains the pages of the three settings types.

What a library sees of the plugin is in the parent's [section 1](../consequences.md#1-published-artifacts), with these
additions:

- **`check` runs the checks.** By default it runs `verifyJavaFloor`, `verifyNoLoggingBackend` and
  `verifyReleasableMetadata`, and in a module whose `checks.umbrellaJars.modules` holds a module, `verifyUmbrellaSourcesJar`
  and `verifyUmbrellaJavadocJar` too. `check` now also builds the jar and the module metadata of the publication
  `maven`, and with the metadata the sources jar, which it lists; it builds the javadoc jar only in a module whose
  umbrella checks run. The module metadata does not wait on the API reference, so in a build whose API reference fails,
  `--continue` still runs the floor and release-metadata checks
  ([`final-implementation.md`](final-implementation.md#deviations), deviation 1). A check whose inputs have not changed
  is up to date, and its result can come from the build cache (deviation 2).
- **Every publication waits on `verifyReleasableMetadata`,** to Maven Local, to Maven Central and to any repository a
  script adds. A failure stops the publication, and the upload to Maven Central with it, which runs at the end of a build
  and not after a failure.
- **With the Kotlin plugin alone, `check` fails at the default floor of 11** until the script sets Kotlin's `jvmTarget`
  and the Java release to the floor: Kotlin compiles at the toolchain's release, 21, and the check finds class files of
  major 65 and an `org.gradle.jvm.version` of 21 ([`plan.md`](plan.md#512-the-kotlin-plugin-alone) section 5.12). With
  the JVM library plugin, a script that moves `jvmTarget` above the floor fails the same check.
- **A floor below 11 fails `verifyJavaFloor`,** and an unset floor fails it with the message of the other required
  settings. With the JVM library plugin, that plugin refuses such a floor before any check runs; with the Kotlin plugin
  alone, the check is the one place that does.
- **A logging backend on `runtimeClasspath` fails `check`:** an slf4j provider or binder in a jar, or one of the 16 modules
  the framework bars, or a module the library adds to `additionalBarredModules`. A backend in `testRuntimeOnly` passes.
  `loggingBackend { enabled = false }` takes the check off `check`.
- **The release tag** is passed as `-PspartanBuild.releaseTag=<tag>`: a POSIX shell cannot `export` the dotted name as an
  `ORG_GRADLE_PROJECT_` variable. Each module accepts its version, `v` and its version, or
  `<artifactId>-<version>`. An invocation of several modules that share a version takes the first two forms; a tag of
  the third form passes only the module it names, so it goes to an invocation of that module alone, and modules with
  different versions in one invocation cannot share a tag. An empty tag fails. With no tag, the metadata is checked
  without one ([`plan.md`](plan.md#54-the-release-metadata-check-and-the-release-tag) section 5.4).
- **The module metadata is checked at every version:** its version must be the published one, and each strict pin of
  `releaseMetadata.strictPins` must appear as `strictly` at its version on a dependency or a constraint of a library
  variant, so a pinned module that no library variant depends on fails. At a release version, one that does not end in
  `-SNAPSHOT`, a dependency or a constraint of a library variant that asks for a snapshot fails as well.
- **The umbrella checks** take the folder names of the modules under the settings directory and read the Kotlin files
  under each one's `src/main/kotlin` alone. The umbrella's own construction stays in its script
  ([`plan.md`](plan.md#4-non-goals) section 4).
- **A check that is off is `SKIPPED` when run by name,** and `--info` gives the setting it waits on, so a root-level
  `./gradlew verifyNoLoggingBackend` does not fail a module that switched it off. A skipped check builds none of its
  inputs.

## 2. Blast radius in this repository

- **Changed in `build-publishing/`:** `ChecksSettings.kt` (the three types and members), `BuildPublishingPlugin.kt` (the
  block kept, one convention, the call that registers the checks, and its KDoc), `Publication.kt` (the publication's
  name constant made `internal`, and the KDoc of two functions); new main files for the registration (`Checks.kt`), the
  module-kind seam (`PublishedOutputs.kt`), the shared helpers (`CheckResults.kt`) and the four scans with their tasks;
  the API dump; and the build script, whose integration set gets the repository's property and the catalog file as an
  input ([`plan.md`](plan.md#611-buildgradlekts-changed) section 6.11).
- **Tests of `build-publishing`:** the new classes of [`plan.md`](plan.md#9-test-plan) section 9 in all four sets, a new
  support file `CheckSamples.kt`, and `InMemoryLibraries.kt` with an accessor for the block. Changed:
  `AppliedPluginsComponentTest`, `PluginAppliesGatingTest`, `SettingsBlocksGatingTest`, `MissingSettingIntegrationTest`,
  `PublicationIntegrationTest`, `BuildFeaturesIntegrationTest` and `SettingsBlocksIntegrationTest`.
  `MissingSettingIntegrationTest` keeps its set of failed tasks, the POM and the API reference, and the logging, floor and
  release-metadata checks pass beside them ([`final-implementation.md`](final-implementation.md#deviations),
  deviation 1).
- **Changed at the root:** `README.md` (the publishing plugin's section, and notes in the base plugin's and the JVM
  library plugin's), `CHANGELOG.md` and `CONTRIBUTING.md`.
- **Not changed:** `build-base`, `build-jvm-library`, `test-harness`, `build-logic`, `settings.gradle.kts`, the root
  `build.gradle.kts`, `gradle/libs.versions.toml`, `gradle.properties` and the workflows.
- **What the builds do now:** `./gradlew build` runs the module's new component, deterministic and gating tests;
  `./gradlew :build-publishing:integrationTest`, in the plugin-test job, runs the tests of the seven new nested-build
  classes beside the others, and [`final-implementation.md`](final-implementation.md#verification) has the set's size
  and time. The framework's own modules are not held to the checks, so their `check` is unchanged.

## 3. Adoption

Nothing in this repository moves onto the checks, and no library does before its own move (F7), as the parent's
[section 3](../consequences.md#3-adoption) says. Until then the same work is done in three places:

- **KotlinBottools' build logic** is the source of the port: the four scans and five tasks in
  `build-logic/src/main/kotlin/`, their registration in `BotToolsBuild.kt` and in
  `bottools.published-library.gradle.kts:90-107`, and the umbrella's pins and tasks in `bottools/build.gradle.kts` (`:22`,
  `:35`, `:43`). In its move they are removed: the pins go to `checks.releaseMetadata.strictPins`, the umbrella's modules to
  `checks.umbrellaJars.modules`, and its release workflow passes `-PspartanBuild.releaseTag` where it passes
  `-Pbottools.releaseTag` (`.github/workflows/release.yml:41`). Its tests of the checks are ported here
  ([`plan.md`](plan.md#9-test-plan) section 9) and its copies removed; its tests of its own scripts, workflows and site
  stay ([`../architecture.md`](../architecture.md#81-kotlinbottools-moves-first-and-fully) section 8.1).
- **MyGameTools' inline umbrella guards** (`gametools/build.gradle.kts:72-107`) and its two umbrella tests are replaced by
  the umbrella setting with three modules ([`../architecture.md`](../architecture.md#83-mygametools-all-jvm-the-most-new-conventions)
  section 8.3).
- **WebTools' Java-floor check** stays while its multiplatform modules use it; its JVM modules take the framework's floor
  setting and check in their move ([`../architecture.md`](../architecture.md#82-webtools-its-jvm-modules-first) section 8.2).

## 4. Sibling units

[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7]
`jvm-library-plugin` and [#8][i8] `publishing-plugin` have landed, and this unit's seams with them are pinned to their
code as built in [`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. What each later unit takes from this
one:

- **[#10][i10] `version-catalog` and [#11][i11] `markers`:** nothing. The tests read the catalog's `logback` version; the
  catalog is not changed.
- **[#12][i12] `acceptance`:** the five task names, the three blocks with their settings, `spartanBuild.releaseTag` and its
  three forms, all Stable Core. The acceptance tests take the plugin from a repository, run `check` and a publication of
  a sample library, and show that the checks run there and that Groovy's JSON is visible to the plugin
  ([`plan.md`](plan.md#3-assumptions) A1). Since the framework's own modules are not held to the checks, those tests also
  assert the same facts of the framework's published files ([`plan.md`](plan.md#4-non-goals) section 4).
- **[#13][i13] `project-site`:** the three settings types' pages in the API reference, and the README's account of the
  checks.
- **[#14][i14] `first-release`:** the names this unit adds freeze there, and the block `checks` is looked at once more
  before they do (section 7). The framework's own release runs none of the checks.
  > **Corrected 2026-12-29 (#79 as built):** the latest release checks and publishes the framework line's four
  > modules, so the framework's own releases of that line run the checks.
- **[#15][i15] `multiplatform-library-plugin`:** a second kind of the module-kind seam, in `build-publishing`, that calls the
  same registration from its own `withPlugin(…)`. Nothing in the registration names a Kotlin/JVM type. The umbrella
  checks read each folded module's `src/main/kotlin`, the Kotlin/JVM layout, in the registration and in
  `UmbrellaJarScan`; an umbrella of multiplatform modules needs their source folders there.
- **[#17][i17], the root of a multi-module library:** the umbrella's construction and the root aggregate's check are left
  to it. The umbrella checks' `modules` are folder names under the settings directory, and a library's root gets no check
  of its own.

## 5. Neighbouring issues

- **[#16][i16]**, open: an umbrella module that bundles the framework's plugins. The framework's own modules are not held
  to the checks ([`plan.md`](plan.md#4-non-goals) section 4), so such a module gets no umbrella-jar check from this unit.
- **[#21][i21]**, open: values a library's modules share. The strict pins and the further barred modules are such values;
  until it lands, a library repeats them in each module's script or sets them in a convention of its own.
- **[#29][i29]**, open: the system type of each system in `docs/dashboards/systems.json`. `published-output-checks` is
  one of its entries.
- **[#32][i32]**, open: the machine's signing key in the framework's own test publication. Still [#12][i12]'s;
  `SigningIntegrationTest` is unchanged.
  > **Corrected 2026-12-22 (#11 as built):** fixed by [#11][i11]: a build that publishes a module only to its `test`
  > repository signs nothing of it. See [`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule),
  > section 5.4.
- **[#37][i37]**, open: with isolated projects, the JVM library plugin fails in a root project with any project below it.
  No sample of this unit has that shape: a sample of several modules has a root with no plugin.
- **[#38][i38]**, open: the in-memory project helper is tested in `build-base`, because the harness's test JVMs bind
  logback, where Gradle's `ProjectBuilder` cannot run. This module's component tests already run in-memory projects, and
  the new ones do the same; the logging check's samples take `logback-classic` in nested builds alone, never on the
  module's test class path.
- **[#26][i26], [#27][i27], [#33][i33] to [#36][i36] and [#39][i39]**, open: none concerns the checks, and none of the open
  issues from #32 to #39 belongs to this unit.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md), [#4's
file](../4-test-harness/consequences.md), [#5's file](../5-ci/consequences.md), [#6's
file](../6-base-plugin/consequences.md), [#7's file](../7-jvm-library-plugin/consequences.md), [#8's
file](../8-publishing-plugin/consequences.md) and [#40's file](../../40-build-features-test-first-build-output/consequences.md)
that concern it:

| Row | Here |
|---|---|
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): no convention of the repository applies the checks to the framework's modules | Holds ([`plan.md`](plan.md#4-non-goals) section 4); [#12][i12] asserts the same facts of the published files |
| #4, [section 4](../4-test-harness/consequences.md#4-sibling-units): a sample that asks for a resolution report names a configuration | Not needed: the tests read task outcomes, the checks' reports and the published module metadata, and ask for no resolution report |
| #4, follow-up ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): what the organization's definitions of the component and integration sets (R-10068, R-10069) say of a temporary directory of the test's own | Still open, in the organization's rules: [SpartanLaboratories/.github#31](https://github.com/SpartanLaboratories/.github/issues/31). The new component classes that write jars and metadata files in a `@TempDir` are in the component set on the same reading |
| #5, follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): the plugin-test job's time with every module's sets | Carried on: this module's set grows by the tests of seven new classes ([`final-implementation.md`](final-implementation.md#verification)), and [#12][i12] measures the job with every module's (section 7) |
| #6, [section 4](../6-base-plugin/consequences.md#4-sibling-units): the floor the checks hold to is `spartanBuild.javaFloor`, 11 unless a library sets it; the rules that bind every plugin module | Met: `verifyJavaFloor` reads the floor through a provider when the task graph is built, and the three new settings types follow the rules ([`plan.md`](plan.md#51-the-settings-on-checks) section 5.1) |
| #6, follow-up ([section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves)): R-30's sentence for Gradle's logger | Still open, in the organization's rules. The checks log through Gradle's logger too |
| #7, [section 4](../7-jvm-library-plugin/consequences.md#4-sibling-units): `spartanBuild.javaFloor` holds whatever the script set, and the class files follow Kotlin's `jvmTarget`, so the Java-floor check is what finds a library whose script moved them | Met ([`plan.md`](plan.md#52-the-java-floor-check) sections 5.2 and 5.12), with a note in the README's section on the JVM library plugin |
| #7, follow-up ([section 7](../7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves)): where the checks of the settings' values live | Still [#15][i15]'s. The floor's minimum is now refused in two places: by the JVM library plugin on the way to the compilers, and by `verifyJavaFloor`, which a module with the Kotlin plugin alone reaches |
| #7, follow-up (section 7): the machine's signing key kept out of the framework's own test publication | Still [#12][i12]'s ([#32][i32]). **Closed** by [#11][i11], which fixes [#32][i32] ([`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4) |
| #8, [section 4](../8-publishing-plugin/consequences.md#4-sibling-units): the block `checks`, `mavenPublications`, the publication `maven` made after the script, `required` and `missingSetting`, and tasks that join `check` where the POM and the API reference do | Met: `checks` is kept and filled; the version checked is the publication `maven`'s, read when the task graph is built; an unset floor takes `missingSetting`'s message; the tasks join `check` inside the same `withPlugin` |
| #8, section 4: the four facts for later plugins | Met: the floor is checked in the task's action, not in a stored provider; no step is added after the script; the framework's barred modules are inside the check, so no setting has a default that `set` or `=` could drop; the three blocks hand the script settings types, each with the marker |
| #8, follow-up ([section 7](../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the names of the settings, looked at once more before they freeze, the block `checks` once it is filled | Carried on to [#14][i14], with the names this unit adds (section 7) |
| #8, follow-up (section 7): the release process for a module without `coordinates(…)` | Still the organization's; section 7 adds the release tag to the same process |
| #40, known gap ([section 4](../../40-build-features-test-first-build-output/consequences.md#4-known-gaps)): a `println` of a script of a multi-project build under isolated projects can lose its line while the scripts compile | Not reached: the new nested builds read task outcomes, the checks' reports and Gradle's failure text, never a line a script prints |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The release tag passed by the organization's release process in `spartanBuild.releaseTag`, each module's tag to an invocation of that module alone where the modules carry their own versions | The organization's rules (the release process), before the first library moves, beside the parent's [section 5](../consequences.md#5-the-organizations-rules-and-documents) rows | A release's tag compared with each module's published version. Until then a tag is compared only where a library's own workflow passes it |
| KotlinBottools' release workflow passing `-PspartanBuild.releaseTag` (`.github/workflows/release.yml:41`) | KotlinBottools' move (F7) | The check of its tag it has today, under the framework's name |
| The checks taken from a repository: Groovy's JSON at run time, and `check` and a publication of a sample library with the published plugin | [#12][i12] | The plan's A1 settled, and the checks under test as a library meets them. **Closed** by [#12][i12]: `check` of a library in `LibraryConventionsEndToEndTest` and its publication in `LibraryReleaseEndToEndTest`, with the plugin from a file repository, where A1 holds ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9) |
| The names this unit adds (`loggingBackend`, `releaseMetadata`, `umbrellaJars` and their settings, the five task names and `spartanBuild.releaseTag`), looked at once more with the block `checks` | [#14][i14], before the names freeze | Names a library keeps from the first release on. **Closed** by [#14][i14]: every name is kept ([`../14-first-release/plan.md`](../14-first-release/plan.md#52-the-settings-surface-frozen), section 5.2) |
| A second kind of the module-kind seam, for a multiplatform module | [#15][i15] | The checks for a multiplatform library, from the one publishing plugin |
| Each library onto the checks: KotlinBottools' checks with its pins and umbrella, MyGameTools' umbrella guards, and WebTools' Java-floor check for its JVM modules (section 3) | Each library's own issue (F7) | One copy of each check, the framework's |
| A module name that the include pattern of the umbrella checks' source files cannot match, such as `./core`, with its sources in the checks' inputs. Left by [#63][i63], whose fix covers the module's folder alone ([`63-umbrella-missing-module-folder/plan.md`](63-umbrella-missing-module-folder/plan.md#5-risks-and-edge-cases), section 5) | [#84][i84] | A file added to such a module and missing from the jar runs the check again. Until then the last passing result stands |
| A versioned class held to its own folder's release, in a folder above the floor (section 8). Left by [#73][i73], whose floor rule leaves that folder out ([`73-java-floor-versioned-classes/plan.md`](73-java-floor-versioned-classes/plan.md#5-risks-and-edge-cases), section 5) | [#86][i86] | A class built for a newer release than its folder names fails a check |
| `verifyJavaFloor`'s report deleted before `javaFloor` is checked (section 8). Found with [#73][i73], which corrects the KDoc alone ([`73-java-floor-versioned-classes/final-implementation.md`](73-java-floor-versioned-classes/final-implementation.md#deviations), deviation 3) | [#87][i87] | A run that refuses the floor leaves no report of an earlier pass |
| The same exclusion in the copies of the check in KotlinBottools, which the scan came from, and in WebTools. Left by [#73][i73], which corrects the framework's alone ([`73-java-floor-versioned-classes/plan.md`](73-java-floor-versioned-classes/plan.md#2-root-cause), section 2) | [KotlinBottools#102][kb102], [WebTools#131][wt131] | Each library's check holds the versioned classes that its floor's release loads. Until then, or until the library takes the framework's check, its own leaves them unread |
| The first-run time of the sets that start nested builds, measured again with this unit's tests, in the README's section on testing and in CONTRIBUTING | [#12][i12], with the plugin-test job's time of every module's sets | A stated time that holds for the sets as they are (section 8). **Closed** by [#12][i12]: measured again from an empty TestKit home with every module's sets, the README and `CONTRIBUTING.md` say about thirteen minutes and about 1.5 GB ([`../12-acceptance-tests/final-implementation.md`](../12-acceptance-tests/final-implementation.md#verification)); the plugin-test job's time is read on the first run of [#12][i12]'s pull request ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9) |

Each follow-up of [`plan.md`](plan.md#13-sequencing-and-follow-ups) section 13 is a row above, but the open issues #32
to #39, which section 5 takes up. Its measured time in the README and CONTRIBUTING is the last row: the build measured
this module's set on a warm TestKit home, and not the first run that those two files state.

## 8. Known gaps

What the build leaves open. What the design leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **The logging-backend check keys a module's coordinates by its file name.** Two artifacts of the runtime classpath
  with the same file name from different groups overwrite each other's coordinates, so a barred module can be missed
  there by its coordinates; the scan of each file's content for slf4j's provider files still applies.
- **The first-run time that the README and CONTRIBUTING state predates this unit.** They give five and a half to eleven
  minutes for the sets that start nested builds, from an empty TestKit home, as [#8][i8] measured them. On a warm
  TestKit home this unit's tests make `build-publishing`'s set run about four minutes longer
  ([`final-implementation.md`](final-implementation.md#verification)), and the first run was not measured again. It is
  measured with every module's sets in [#12][i12] (section 7). **Closed** by [#12][i12]: the README and
  `CONTRIBUTING.md` give about thirteen minutes, from its measure with every module's sets
  ([`../12-acceptance-tests/final-implementation.md`](../12-acceptance-tests/final-implementation.md#verification))
- **No test uploads to Maven Central.** The dry runs show every upload task after `verifyReleasableMetadata`, and the
  upload at the end of the build does not run after a failure ([`plan.md`](plan.md#2-current-state) section 2). An
  upload with the check before it first runs at [#14][i14]'s first release
  ([`plan.md`](plan.md#94-integration-set-integrationbuildpublishing-nested-builds) section 9.4).
  > **Corrected 2026-12-23 (#14 as built):** the framework's own release runs none of the checks (section 4), so the
  > first upload with the check before it is that of the first library that moves onto the framework.
  >
  > **Corrected 2026-12-29 (#79 as built):** the latest release checks and publishes the framework line's four
  > modules, so the framework's own releases of that line run the checks.
- **A wrong module name that names a folder with no Kotlin source passes the umbrella checks.** Since the fix of
  [#63][i63], a name in `checks.umbrellaJars.modules` that is no folder under the settings directory fails both checks,
  but a folder with no Kotlin source asks nothing of either jar. So, beside a listed module that has sources, a wrong
  name that happens to name such a folder passes where the meant module's files are missing from the jars
  ([`63-umbrella-missing-module-folder/plan.md`](63-umbrella-missing-module-folder/plan.md#5-risks-and-edge-cases), section 5).
- **The names `""`, `"."` and `".."` get no finding for a missing folder.** Each is a directory that exists, the settings
  directory itself for the first two and the one above it for `".."`, so [#63][i63]'s fix reports none of them. Where
  that directory's `src/main/kotlin` holds no Kotlin file, such a name also asks nothing of either jar.
- **Above the floor, no check holds a versioned class to its folder's release.** `verifyJavaFloor` leaves out a
  `META-INF/versions/N/` folder with `N` above the floor, so a class there built for a release after `N`, such as
  class-file major 67 in `versions/22`, passes, and fails to load on Java 22. It takes a wrongly built jar. Left by
  [#73][i73]; [#86][i86] holds it (section 7).
- **A refused floor leaves an earlier report.** `verifyJavaFloor` checks `javaFloor` before it deletes its report,
  so a run with no floor or one below 11 fails and leaves the last pass's line under `build/reports/java-floor/`,
  where the plan has a failing run leave none ([`plan.md`](plan.md#59-reports-and-logging), section 5.9). The other
  checks delete theirs first. The task's KDoc says so since [#73][i73]; [#87][i87] holds it (section 7).

> **Corrected 2026-12-26 (#63 as built):** the plan's non-goal that a module name that is not well formed is taken as
> written ([`plan.md`](plan.md#4-non-goals), section 4) no longer holds for a name that is no folder under the settings
> directory: since [#63][i63] both umbrella checks fail on it
> ([`63-umbrella-missing-module-folder/final-implementation.md`](63-umbrella-missing-module-folder/final-implementation.md#as-built)).

> **Corrected 2026-12-27 (#73 as built):** the plan takes the scan's multi-release exclusion unchanged from
> KotlinBottools and skips the entries under `META-INF/versions/` ([`plan.md`](plan.md#52-the-java-floor-check),
> sections 5.2 and 6.6). Since [#73][i73] only the classes of a release folder above the floor are left out
> ([`73-java-floor-versioned-classes/final-implementation.md`](73-java-floor-versioned-classes/final-implementation.md#as-built)).

## 9. The plan's assumptions

The seven assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and their outcome:

| Assumption | Outcome |
|---|---|
| A1: Groovy's JSON is visible to the plugin at run time | Holds where the nested builds take the plugin from the injected class path: the checks that read module metadata pass and fail there as their tests say. From a file repository it is [#12][i12]'s (section 7). **Holds** there, in [#12][i12]'s tests ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9) |
| A2: a lazy lookup finds the task or publication the script's end creates | Holds: in the nested builds the floor and release-metadata checks read the module metadata of the publication `maven`, which the plugin makes after the script; `ChecksRegistrationComponentTest`, and `BuildFeaturesIntegrationTest` with the configuration cache and isolated projects |
| A3: the release tag is no configuration-cache input | Holds: `ConfigurationCacheReuseIntegrationTest`, `a build with another tag reuses the cache, and the check sees the tag` |
| A4: the `onlyIf` spec that captures a provider is stored in the configuration cache | Holds: the nested builds that skip a check run with the configuration cache on, in `LoggingBackendCheckIntegrationTest`, `UmbrellaJarsIntegrationTest` and `ChecksWiringIntegrationTest` |
| A5: Gradle decorates and instantiates an `internal abstract` task class, and `validatePlugins` takes it | Holds: `ChecksRegistrationComponentTest` realizes each task, and `validatePlugins` passes on `check`, with the classes cacheable ([`final-implementation.md`](final-implementation.md#deviations), deviation 2) |
| A6: the samples resolve `logback-classic` at the catalog's version | Holds: `LoggingBackendCheckIntegrationTest`, `logback-classic in implementation fails, and is named` |
| A7: the added nested builds stay within their time limits | Holds for the task, far inside its 30 minutes ([`final-implementation.md`](final-implementation.md#verification)), with the classes sharing builds (deviation 8). The plugin-test job's time on a hosted runner is its first run on the pull request, before the merge |

This unit also shows again the design's [A4](../architecture.md#3-assumptions), for the three new blocks: each gets its
accessor inside `checks`, and the marker keeps a misplaced block from compiling (`SettingsBlocksIntegrationTest`). It adds
to the time the design's A9 bounds, which [#12][i12] measures with every module's sets.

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
[i16]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/16
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i32]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i63]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63
[i73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[kb102]: https://github.com/SpartanLaboratories/KotlinBottools/issues/102
[wt131]: https://github.com/SpartanLaboratories/WebTools/issues/131
