# This repository's build refuses a release of one module beside an upload of another (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-57-own-release-guard`.
- **Consequences:** [`../consequences.md`](../consequences.md), the file of the unit whose work this fix corrects, holds
  its known gaps and marks closed the one it fixes ([section 8](../consequences.md#8-known-gaps)). The first release's
  file marks its two rows on that gap
  ([section 6](../../14-first-release/consequences.md#6-the-landed-units-follow-ups-and-known-gaps) and
  [section 7](../../14-first-release/consequences.md#7-follow-ups-this-unit-leaves)).

A section number below is one of the plan's.

## As built

- **The check** ([section 3](plan.md#3-fix)). `PublicationDefaults.kt` has a region "the upload to Maven Central and its
  release": `Project.refuseReleasingUpload()`, which `buildframework.publication` calls after its `mavenPublishing { }`
  block; `checkUploadWithoutRelease`, which decides; and `InjectedBuildFeatures`, through which a precompiled script
  plugin reads Gradle's `BuildFeatures`. When the task graph is ready, before any task runs, it passes a module that the
  build does not upload or that it also releases, and an upload at a `-SNAPSHOT` version. Any other upload fails beside
  another module's release and, with isolated projects on, in a build with other projects; otherwise it passes. The two
  failure messages are `build-publishing`'s, word for word.
- **The tests** ([section 4](plan.md#4-regression-test)). `MultiModulePublicationReleaseIntegrationTest`, in
  `test-harness`'s integration set, makes seven dry runs of the two publishing modules of
  `ConventionSamples.publishingModules()`, with a test for each. `UploadWithoutReleaseDeterministicTest`, in
  `build-logic`'s deterministic set, has 12 cases of the decision and its messages. `build-logic` also has
  `UploadWithoutReleaseGatingTest` (deviation 4) and one test more in `PublicationConventionComponentTest`
  (deviation 3).
- **The documents** ([section 3](plan.md#3-fix)). `CONTRIBUTING.md` states the refusal in its release instructions,
  which no longer link to #57, and in the row of `buildframework.publication`. `CHANGELOG.md` records it under
  `### Fixed` of `## [Unreleased]`, the descriptions of `gatingTest` and `deterministicTest` in
  `build-logic/build.gradle.kts` name the decision, and the convention's header states what fails. `README.md` and
  `markers-core/CHANGELOG.md` are as they were.

No version moves and no published file changes: both version lines stay at `1.0.0`.

## Deviations

1. **`InjectedBuildFeatures` carries KDoc, and the plan's line comment stands where an instance is made**
   ([`plan.md`](plan.md#3-fix) section 3, `PublicationDefaults.kt`, which has the comment above the interface). The
   interface and its property `buildFeatures` are `internal`, and the documentation standard asks for KDoc on every
   `internal` declaration. The reason, that a precompiled script plugin has no constructor to inject into and reads the
   service through an instance that `ObjectFactory` makes, is a comment in `refuseReleasingUpload()`.
2. **The test commands took the repository's mirror of Maven Central** ([`plan.md`](plan.md#4-regression-test)
   section 4, **Run**). Maven Central answered HTTP 429 ("too many requests"), so each command ran with
   `-I .github/gradle/maven-central-mirror.init.gradle.kts`, and the nested builds had the same script in
   `build/testkit/home/init.d`, as CI's have
   ([#46's record](../../5-ci/46-nested-builds-maven-central-429/final-implementation.md#as-built)). The tasks and the
   test filters are the plan's.
3. **`PublicationConventionComponentTest` has one more test**, which the plan does not list
   ([`plan.md`](plan.md#4-regression-test) section 4):
   `release - an upload has the two tasks and the version that the check of an upload reads`. On a version-catalog module
   at `1.0.0`, `prepareMavenCentralPublishing` and `enableAutomaticMavenCentralPublishing` are registered, and the
   first's input `version` is `1.0.0`. The check finds all three by name, so `check` notices when a later Maven publish
   plugin renames one. `build-publishing` has a [component test](../../8-publishing-plugin/plan.md#publicationcomponenttestkt)
   of the two tasks too.
4. **`UploadWithoutReleaseGatingTest` is a further new class**, which the plan does not list
   ([`plan.md`](plan.md#4-regression-test) section 4), in `build-logic`'s gating set, whose task description names it.
   Beside another module's release, `checkUploadWithoutRelease` passes an upload at `1.0-SNAPSHOT` and fails one at
   `1.0`. The decision stands between a build and a release, which cannot be undone, so the pre-commit set covers it, as
   [`build-publishing`'s](../../8-publishing-plugin/plan.md#uploadwithoutreleasegatingtestkt) does for its own.

## Acceptance

| Requirement ([section 1](plan.md#1-requirements)) | Outcome |
|---|---|
| 1. An upload at a release version without the module's own release, beside another module's release, fails before any task runs, and the failure names the module and the release | Met. The integration test's mixed build; and on this repository's build `:build-base:publishAndReleaseToMavenCentral :markers-core:publishToMavenCentral`, which passed before ([section 2](plan.md#2-root-cause)), fails with no task listed and names `:markers-core` and `:build-base`'s release task |
| 2. A release of every uploaded module, a snapshot upload beside a release, publishing to `test` and to Maven local, and, with isolated projects off, an upload alone pass | Met. The integration test has a build of each, and `publishToMavenCentral` and `publishAndReleaseToMavenCentral` pass on this repository's build |
| 3. With isolated projects on, an upload at a release version without the module's release fails, a release of every uploaded module passes, and there is no configuration-cache problem | Met. The integration test's two builds with isolated projects. On this repository's build `:build-base:publishToMavenCentral` is refused with them on, a [known gap](../consequences.md#8-known-gaps) |

## Verification

Run on 2026-12-26, on Linux, with the mirror of Maven Central (deviation 2).

| What ran | Result |
|---|---|
| `build-logic`'s `test` (gating, component, deterministic), `integrationTest` and `nonfunctionalTest` | 245, 7 and 12 tests, none failed or skipped |
| `test-harness`'s `integrationTest` and `nonfunctionalTest` with `--tests "*.buildlogic.*"` | 38 and 11 tests, none failed or skipped, the new class's seven among them |
| Dry runs of this repository's build: the mixed build of the first requirement, `publishToMavenCentral`, `publishAndReleaseToMavenCentral`, and `:build-base:publishToMavenCentral` with isolated projects on | refused, passed, passed, refused |

A dry run runs none of the tasks it lists, and nothing was uploaded to Maven Central.
