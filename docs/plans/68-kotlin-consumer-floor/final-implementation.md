# Issue #68 — The Kotlin a library promises its consumers (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-68-kotlin-consumer-floor`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to its surroundings (sections 1 to 6),
  the follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

`spartanBuild.kotlinFloor` names the Kotlin release a library promises to those who compile against it, and
`verifyKotlinFloor` holds what a module publishes to it. The types, the signatures, the texts of the failures and the
log lines are the ones the plan gives. What differs from it is in the [deviations](#deviations) below. Which files are
new and which change is in [`consequences.md`](consequences.md#2-blast-radius-in-this-repository) section 2.

- **The setting** (section [5.1](plan.md#51-the-setting)) is on the base plugin's extension, without a default. While it
  is set, its major and minor number are the default of the Kotlin language version. `kotlinFloorRelease` holds the rule
  of its form, behind `@ExperimentalSpartanBuildApi`.
- **The published standard library** (section [5.2](plan.md#52-the-published-standard-library)) follows it in a module
  with the JVM library plugin: through the Kotlin plugin's `coreLibrariesVersion` on the plugin 2.5.0 that the framework
  carries, and through the property `coreKotlinLibrariesVersion` where the Kotlin plugin has one. A version a script
  states wins. Every Kotlin compile task fails on a floor that is no release.
- **The check** (sections [5.3](plan.md#53-the-check) to [5.6](plan.md#56-findings-and-texts)) reads the classes and the
  module files of the module's jar, the standard library its consumers compile against, the published module metadata
  and the jars of its `api` dependencies. It is on `check` in every module that publishes a jar, and is skipped, with
  nothing built or resolved for it, while the setting is unset.
- **The tests** (section [9](plan.md#9-test-plan)). Twelve classes are new: nine the plan gives, in the sets it gives,
  and a `KotlinFloorGatingTest` in each of the three plugins' modules ([deviation 5](#deviations)).
- **The documents and the version** (sections [8.1](plan.md#81-the-documents-that-move) to
  [8.3](plan.md#83-the-version)). The README and the CHANGELOG describe the setting and the check. Three passages of the
  roadmap are amended, and the framework's design has two dated callouts, in its sections 6.3 and 6.6. The version stays
  `1.1.0`, which is not released yet, and the entries stand in its section.

## Acceptance

The points of the table in [section 1](plan.md#how-the-points-of-the-issue-are-met), in their order.

| # | Point | As built |
|---|---|---|
| 1 | A setting for the Kotlin a library promises its consumers, open by parameter as `javaFloor` is | Met by `spartanBuild.kotlinFloor`. `KotlinFloorDeterministicTest` holds which values are releases, and `SpartanBuildExtensionComponentTest` that it has no default, that the language version follows it and that a script's own wins |
| 2 | The published standard library follows it | Met. `KotlinStandardLibraryComponentTest` holds the way of the carried Kotlin plugin, with the versions a script states, and the lookup of the newer one's property. `CompilationIntegrationTest` has the classes and the main class paths of a library at its floor and its tests at 2.5.0. In `KotlinFloorEndToEndTest` a consumer on Kotlin 2.2.0 compiles against a library that promises 2.2.0, and a library on the Kotlin plugin 2.5.20-Beta1 publishes the standard library of its floor, or the version its script states |
| 3 | A published-output check holds what is published to it | Met by `verifyKotlinFloor`. `KotlinFloorCheckIntegrationTest` has each kind of finding on real builds, with the dependency, the constraint or the `force` it comes from, and what passes. `VerifyKotlinFloorComponentTest` holds their order and texts |
| 4 | Unset, a library publishes what it does today | Met. In `ChecksWiringIntegrationTest` two libraries without a floor skip the check and publish the Kotlin plugin's standard library, and in `LibraryConventionsEndToEndTest` the check is skipped in `check`. On the Kotlin plugin 2.5.20-Beta1, `KotlinFloorEndToEndTest` has a library without a floor that publishes that plugin's own standard library |
| 5 | A module that publishes no Kotlin standard library passes the check | Met for the standard library, and the module's own classes are held all the same, which no one test shows on such a module ([known gap](consequences.md#8-known-gaps)). In `KotlinDslModuleEndToEndTest` a `kotlin-dsl` module that publishes none passes. In `VersionCatalogModuleComponentTest` the check is off in a catalog |

## Deviations

1. **A local value has another name** (section [6.7](plan.md#67-jbuildjvmlibrarypluginkt-changed)). In
   `BuildJvmLibraryPlugin.configureCompilers` the floor's release is `kotlinRelease`, not `release`, since the function
   already has a `release`, that of the Java compiler. The plan has the name from the sketch in
   [`published-standard-library.md`](research/published-standard-library.md#recommendation).
2. **The KDoc differs from the plan's in three points** (section [6](plan.md#6-file-by-file-changes)).
   - That of `kotlinLanguageVersion` also says that an invalid floor fails a build that needs the value while the
     setting is unset. Section [5.1](plan.md#51-the-setting) has it so, and
     [throwaway builds](research/README.md#tried-beside-the-findings) showed it.
   - That of `coreKotlinLibrariesVersion` says that the Kotlin plugin has the property from 2.5.20-Beta1 on, and not
     from 2.5.20 on, since the beta has it already
     ([`published-standard-library.md`](research/published-standard-library.md#the-next-kotlin-release-replaces-the-value)).
   - That of the internal declarations has the parameters, the properties and the failures that the plan's sketches
     leave out. Two failures of `KotlinClassFile.stamp` are among them: an annotation's value of an unknown type, and an
     integer value that points at no integer constant. Both follow from section [5.5](plan.md#55-what-a-jar-says), where
     what does not parse is a failure
     ([`kotlin-version-of-a-jar.md`](research/kotlin-version-of-a-jar.md#the-candidate-readers)).
3. **The test support of `build-jvm-library` has a function the plan does not list** (section
   [9.2](plan.md#92-build-jvm-library)). `InMemoryProjects.kt` there gains `Project.evaluated()`, the same helper that
   the test support of `build-publishing` has. On the Kotlin plugin 2.5.0 the published standard library gets its
   version once the scripts have run
   ([`published-standard-library.md`](research/published-standard-library.md#which-moment-is-late-enough)), so
   `KotlinStandardLibraryComponentTest` and that module's `KotlinFloorGatingTest` have to evaluate their in-memory
   projects.
4. **The test support of `build-publishing` has a file and a constant the plan does not list** (sections
   [9.3](plan.md#93-build-publishing-in-memory) and [9.4](plan.md#94-build-publishing-nested-builds)).
   - `KotlinFiles.kt` makes class files, module files and jars in memory, of any metadata version, kind and flags, since
     no compiler makes a class of each form the check reads
     ([`kotlin-version-of-a-jar.md`](research/kotlin-version-of-a-jar.md#2-the-two-places) sections 1, 2 and 4).
     `KotlinClassFileDeterministicTest`, `KotlinFloorScanComponentTest`, `VerifyKotlinFloorComponentTest` and that
     module's `KotlinFloorGatingTest` share it.
   - `CheckSamples.kt` gains `KOTLIN_FLOOR`, the floor `"2.4.0"` that the samples of `BuildFeaturesIntegrationTest`,
     `ConfigurationCacheReuseIntegrationTest` and `VersionCatalogPublicationIntegrationTest` set.
5. **There are tests the plan does not list** (section [9](plan.md#9-test-plan)). Each holds something that the design
   or a finding says and the listed cases leave untested.
   - **`KotlinFloorGatingTest`** in `build-base`, `build-jvm-library` and `build-publishing`: the gating set of each
     module fails too when the floor's main effect there breaks.
   - **`KotlinFloorCheckIntegrationTest`** (section [9.4](plan.md#94-build-publishing-nested-builds)). The grounds are
     in [`consumer-compile-class-path.md`](research/consumer-compile-class-path.md#3-versions) sections 3, 5 and 6.
     - A dependency that comes through a module of the script's own `api` is named with that module, also where the
       script or a platform constrains it (section [5.6](plan.md#56-findings-and-texts)).
     - A standard library is above the floor by a strict or a preferred version of the script, by a constraint of the
       script or of a platform, and by a `force`, which is given with Gradle's reasons (section
       [5.4](plan.md#54-what-consumers-compile-against)).
     - An `api` dependency that cannot be resolved fails in Gradle's own words, in a build of its own (section
       [6.11](plan.md#611-mconsumerclasspathkt-new)).
     - The Gradle plugin module has the floor `"2.3.0"` and a count of the jars the check read. Gradle's own API brings
       `kotlin-stdlib` 2.4.0, so the case fails where that API is not left out.
   - **`KotlinFloorScanComponentTest`** (section [9.3](plan.md#93-build-publishing-in-memory)): a class of a pre-release
     compiler as a finding of its own; a module file deeper under `META-INF/`, or outside it, passed over; a class that
     does not parse; a file that is no zip file and one that does not exist; and a metadata file that is missing, no
     JSON, no object or without variants (section [5.5](plan.md#55-what-a-jar-says)). What a compiler reads of a jar is
     in [`kotlin-version-of-a-jar.md`](research/kotlin-version-of-a-jar.md#2-the-two-places) sections 1, 2 and 4.
   - **`VerifyKotlinFloorComponentTest`** (section 9.3): the module's own jar and a module metadata file that cannot be
     read, dependencies that do not match their names, and a selected version that cannot be compared (sections 5.4 and
     [5.7](plan.md#57-failures-mutability-and-concurrency)).
   - **`KotlinClassFileDeterministicTest`** (section 9.3): an annotation without a kind, and the two malformed values of
     deviation 2.
   - **`KotlinStandardLibraryComponentTest`** (section [9.2](plan.md#92-build-jvm-library)): a version the script states
     in an `afterEvaluate`, and one that is the Kotlin plugin's own, as in the table of
     [`published-standard-library.md`](research/published-standard-library.md#what-the-script-states-wins-observed-setting-230-corelibrariesversion-set-in-the-late-action).
   - **`KotlinFloorEndToEndTest`** (section [9.5](plan.md#95-acceptance-tests-end-to-end)), on the Kotlin plugin
     2.5.20-Beta1: also a library without a floor and one whose script states the version
     ([`published-standard-library.md`](research/published-standard-library.md#the-next-kotlin-release-replaces-the-value)).
   - **`ConfigurationCacheAndIsolatedProjectsNonFunctionalTest`,** whose set the plan only runs (section
     [9.7](plan.md#97-runs-and-time)): both modules have a floor and one is an `api` dependency of the other. The check
     runs in the build that stores the entry, is up to date in the one that reuses it, and runs under isolated projects
     ([`consumer-compile-class-path.md`](research/consumer-compile-class-path.md#7-laziness) section 7).

## Verification

On 2026-12-28, at version `1.1.0`, each command with `--max-workers=2` on Linux, with the nested builds' downloads
already in place. Each task of a set that starts nested builds had `--rerun`:

| Command | Result | Time |
|---|---|---|
| `./gradlew build` | passed; `build-base` 87 tests, `build-jvm-library` 88, `build-publishing` 407, `build-logic` 245, `test-harness` 306, `markers-core` 19, `build-catalog` 18 and `acceptance-tests` 11 (most tasks up to date) | 8 s |
| `./gradlew :build-base:test :build-jvm-library:test :build-publishing:test :acceptance-tests:test`, each run again | passed, with the counts above | 31 s |
| `./gradlew :build-base:integrationTest` | passed, 21 tests | 45 s; before this work, 21 tests in 1 min 21 s |
| `./gradlew :build-jvm-library:integrationTest` | passed, 27 tests | 33 s; before this work, 24 tests in 50 s |
| `./gradlew :build-publishing:integrationTest` | passed, 101 tests | 2 min 56 s; before this work, 81 tests in 3 min 42 s |
| `./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest` | passed, 94 and 4 tests | 6 min 9 s; [#78's record](../78-plugin-and-catalog-modules/final-implementation.md#verification) has 85 and 3 tests in 4 min 3 s |
| `./gradlew dokkaGeneratePublicationHtml` | passed; `build/dokka/html` has a page for `kotlinFloor` and one for `kotlinFloorRelease`, and the pages of `kotlinLanguageVersion` and `ChecksSettings` name the setting | 26 s |

- **No test failed or was skipped** in these runs.
- **The same tests passed again with `main` at `bf1340b` merged in,** which adds a workflow and changes
  `CONTRIBUTING.md` and a test of `build-logic`: 840 in the four modules this change touches, with the counts above, and
  the 245 of `build-logic`.
- **The sets that start nested builds ran before the last changes,** which are in KDoc, in comments and in line breaks
  alone. On the final files `./gradlew build dokkaGeneratePublicationHtml` passes.
- **The times before and after are single runs,** so the shorter times of the integration sets say nothing of this
  change. The three integration sets and the acceptance sets together take ten to twelve minutes here. The README and
  `CONTRIBUTING.md` keep the time they give for a first run, which was not measured
  ([known gap](consequences.md#8-known-gaps)).
- **Not shown by these runs:** the final Kotlin plugin 2.5.20, an IDE import, a Gradle newer than 9.7.1, and the same
  tests on GitHub's runners ([`consequences.md`](consequences.md#9-the-plans-assumptions) section 9, assumptions 2 to
  5).
