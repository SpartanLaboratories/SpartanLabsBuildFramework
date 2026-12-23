# Issue #36 — No Gradle property makes an upload of the framework's modules a release (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-36-publication-auto-release`.
- **Records:** the note, the follow-ups and the known gap this fix leaves are in [#3's
  `consequences.md`](../consequences.md), sections 3, 6 and 8. The follow-ups it closes are marked in
  [#8's](../../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves) and
  [#11's](../../11-markers/consequences.md#7-follow-ups-this-unit-leaves).

A section number below is one of the plan's.

## As built

- **The call** ([section 3](plan.md#3-fix)). `buildframework.publication` imports `DeploymentValidation` and calls
  `publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)`. With both
  arguments given, the Maven publish plugin takes neither from a Gradle property: `publishToMavenCentral` releases
  nothing in a build that releases no module, and `publishAndReleaseToMavenCentral` releases once Maven Central has
  validated the upload.
- **Comments** ([section 3](plan.md#3-fix)). The convention's header states that an upload releases nothing, that
  `publishAndReleaseToMavenCentral` releases, and that a release is irreversible. The call's comment states what the two
  arguments do, that they are given so no property of the plugin chooses them, and when a release uploads and how long
  it then waits (deviation 1).
- **The regression test** ([section 4](plan.md#4-regression-test)). `PublicationConventionComponentTest` has
  `release - no Gradle property makes an upload release, and a release waits for Central's validation`, and a sentence
  on it in the class's KDoc. With `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` in
  the `gradle.properties` of the test's Gradle user home, a version-catalog module's upload does not depend on
  `enableAutomaticMavenCentralPublishing`, its release does, and the validation is `VALIDATED`.
- **The changelog and the guide** ([section 3](plan.md#3-fix)). `CHANGELOG.md` records the fix under `### Fixed` of
  `## [Unreleased]`, and the row of `buildframework.publication` in `CONTRIBUTING.md` states that an upload to Maven
  Central releases nothing, whatever Gradle property is set. `markers-core/CHANGELOG.md` takes no entry.

No version moves and no published file changes: both version lines stay at `1.0.0-SNAPSHOT`.

## Deviations

1. **The comments say more than the plan's** ([section 3](plan.md#3-fix), which gives one comment line on the call and
   one sentence for the header). The header adds that a release is the irreversible step. The call's comment adds what
   each argument does, that a release uploads once, after the build's tasks and only where the build succeeds, and that
   it then waits for the validation for up to 15 minutes or `SONATYPE_CLOSE_TIMEOUT_SECONDS`. None of this shows in the
   call: the plugin uploads and waits in a build service as the build ends
   ([`MavenCentralBuildService.kt`][plugin-service]), under a limit that a Gradle property sets
   ([`Properties.kt`][plugin-timeout]). The test has line comments on the settings it writes and on the task it looks
   for.
2. **The change is typed `build`, not `fix`** ([section 6](plan.md#6-version-control), which names one `fix:` change).
   It changes the repository's own build and nothing a library receives, and a change no consumer would see takes a
   commit type that moves no version (R-1124, "When a version moves").

## Acceptance

| Requirement ([section 1](plan.md#1-requirements)) | Outcome |
|---|---|
| 1. `publishToMavenCentral` uploads and releases nothing, whatever Gradle property is set | Met in a build that releases no module. Beside the release of another module, the upload is released with it, a [known gap](../consequences.md#8-known-gaps). The test sets `mavenCentralAutomaticPublishing`; the other spelling, `SONATYPE_AUTOMATIC_RELEASE`, is not read either, as the argument is given |
| 2. `publishAndReleaseToMavenCentral` still releases, and waits until Central has validated the upload, whatever Gradle property is set | Met. The test holds the release task's dependency, and `VALIDATED` against `mavenCentralDeploymentValidation=NONE`. The wait itself is the plugin's: no test runs it, and it [ends at a timeout](../consequences.md#8-known-gaps) |

## Verification

Run on 2026-12-23, on Windows.

| What ran | Result |
|---|---|
| `PublicationConventionComponentTest`, with the test added and the convention unchanged | 28 tests, 1 failed: the release test |
| `PublicationConventionComponentTest`, with the fix | passed |
| `./gradlew :build-logic:check` | passed |

The test configures a project and reads its tasks, so nothing is uploaded. The integration tests of `test-harness` that
apply the convention in nested builds were not run on this machine: CI runs them for every pull request to `main`
(`.github/workflows/ci.yml`).

[plugin-service]: https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt#L126-L198
[plugin-timeout]: https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Properties.kt#L84-L87
