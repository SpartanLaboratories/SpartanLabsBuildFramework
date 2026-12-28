# Issue #68 — The Kotlin a library promises its consumers (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-68-kotlin-consumer-floor`.
- **Consequences:** [`consequences.md`](consequences.md).

A section number below is one of the plan's, unless the text names another file.

## As built

`spartanBuild.kotlinFloor` names the Kotlin release a library promises to those who compile against it, and
`verifyKotlinFloor` holds what a module publishes to it. The types, the signatures, the texts of the failures and the
log lines are the ones the plan gives, but for the [deviations](#deviations) below. What the change does to its
surroundings is in [`consequences.md`](consequences.md).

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
| 5 | A module that publishes no Kotlin standard library passes the check | Met for the standard library, and the module's own classes are held all the same. In `KotlinDslModuleEndToEndTest` a `kotlin-dsl` module that publishes none passes. In `VersionCatalogModuleComponentTest` the check is off in a catalog |

## Deviations

1. **The test support of `build-jvm-library` has one function the plan does not list** (section
   [9.2](plan.md#92-build-jvm-library)). `InMemoryProjects.kt` there gains `Project.evaluated()`, the same helper that
   the test support of `build-publishing` has. The Kotlin plugin 2.5.0 takes the standard library's version once the
   scripts have run, so `KotlinStandardLibraryComponentTest` has to evaluate its in-memory projects.
2. **The test support of `build-publishing` has one file the plan does not list** (section
   [9.3](plan.md#93-build-publishing-in-memory)). `KotlinFiles.kt` makes class files, module files and jars in memory,
   of any metadata version, kind and flags. `KotlinClassFileDeterministicTest`, `KotlinFloorScanComponentTest` and
   `VerifyKotlinFloorComponentTest` share it, since no compiler makes a class of each form the check reads.
3. **`KotlinFloorCheckIntegrationTest` has a case the plan does not list** (section
   [9.4](plan.md#94-build-publishing-nested-builds)): the module `chained` reaches the newer module through a module of
   its own `api`. It shows on a real graph the ", through <dependencies>" of section
   [5.6](plan.md#56-findings-and-texts), which the other cases, whose script declares the newer module, do not have.
4. **A local value has another name** (section [6.7](plan.md#67-jbuildjvmlibrarypluginkt-changed)). In
   `BuildJvmLibraryPlugin` the floor's release is `kotlinRelease`, not `release`, since the function already has a
   `release` for the Java compiler.
5. **There are tests the plan does not list** (section [9](plan.md#9-test-plan)), for forms and failures that its own
   leave open:
   - `KotlinFloorGatingTest` in `build-base`, `build-jvm-library` and `build-publishing`, so that the gating set of each
     module has the floor's main effect.
   - In `KotlinFloorCheckIntegrationTest`, a strict and a preferred declaration of the standard library, a constraint of
     the script and of a platform, a dependency that either of them only constrains and that another brings in, a
     `force` with Gradle's own reasons, and an `api` dependency that cannot be resolved, in a build of its own.
     The Gradle plugin module there has the floor 2.3.0 and not 2.4.0, and its report has the count of the jars read.
     Gradle's own API brings `kotlin-stdlib` 2.4.0, so the case fails when `ConsumerClassPath` does not leave that API
     out.
   - In `VerifyKotlinFloorComponentTest`, a module's jar and a module metadata file that cannot be read, and
     dependencies that do not match their names. In `KotlinClassFileDeterministicTest`, the two malformed values of an
     annotation. In `KotlinStandardLibraryComponentTest`, a version stated in an `afterEvaluate` and one that is the
     Kotlin plugin's own.
   - In `KotlinFloorEndToEndTest`, a library without a floor and one that states its version, both on the Kotlin plugin
     2.5.20-Beta1.
   - In `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest`, a floor on both modules, the one an `api` dependency
     of the other, with the check in each build.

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
- **The times before and after are single runs,** so the shorter times of the integration sets say nothing of this
  change. The three integration sets and the acceptance sets together take about ten minutes here. The README and
  `CONTRIBUTING.md` keep the time they give for a first run, about half an hour with its downloads, which was not
  measured.
- **One fallback of `consumerGraph` has no test:** the strict version of a request that has no required one. Gradle's
  `strictly` sets both, so no declaration of a script reaches it; a module file that names `strictly` alone would.

The outcome of the plan's [assumptions](plan.md#3-assumptions):

| # | Assumption | Outcome |
|---|---|---|
| 1 | The forms of section 6 compile in these modules and pass detekt | Holds. The build, `validatePlugins` and detekt pass, with no new entry in a baseline |
| 2 | The final release of 2.5.20 keeps the beta's property | Open until that release. On 2.5.20-Beta1 the property way works |
| 3 | An IDE import of a library with the setting works | Open. None was tried |
| 4 | The design holds on Gradle's newer 9.x releases | Open. Every run here is on Gradle 9.7.1 |
| 5 | CI reaches Maven Central for the Kotlin plugin 2.5.20-Beta1 | Open until CI's first run. The runs here fetched it |
