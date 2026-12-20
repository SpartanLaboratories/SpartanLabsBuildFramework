# Plan: the API docs job and a plugin version that no cache holds

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#42][i42], "CI's API docs job fails to resolve the Dokka
  2.3.1 plugin from Maven Central". The version came with [#8][i8] ([PR #41][pr41]); the job is [#5][i5]'s.
- **Architecture:** none. This is a fix to the repository's build settings and belongs to no unit of a design.
- **Branch:** `fix/issue-42-api-docs-dokka-plugin-resolution`, cut from `main`. This plan document is committed with the
  work it describes.
- **What this plans:** two Gradle settings in `gradle.properties` that make Gradle keep asking a repository that answers
  with a failure worth a retry for 30 seconds instead of 3, the gating test that keeps them, and the two paragraphs of
  prose that say what they cover.
- **Status:** planning only. **Target version:** none moves; a `build:` change moves no version (R-150).

## 1. Requirements

1. **A plugin version no cache holds does not fail the job on a short fault.** A hosted job that requests the marker of
   a plugin version for the first time, as the Dokka bump did, does not fail because Maven Central's first answers were
   a failure that Gradle retries (a server error, a request timeout, "too many requests", a dropped connection) and
   that clears within 30 seconds.
2. **The patience is the repository's.** Gradle retries a failing repository request 5 times, the first wait being
   2 seconds and each next wait twice the last (2, 4, 8 and 16 seconds, 30 in all), in every Gradle build of this
   repository: the three CI jobs and a developer's machine alike. The answers Gradle never retries (401, 403, 404, an
   unknown host, a TLS error) are not changed.
3. **Nothing else moves.** `ci.yml`, the cache inputs, the repositories (Maven Central alone) and the Dokka version stay
   as they are.
4. **The settings are kept.** A gating test fails when either setting is missing or has another value.
5. **The prose is current.** `CONTRIBUTING.md` says what `Plugin [id: ...] was not found` on a hosted run can mean, and
   `CHANGELOG.md` has the entry under `## [Unreleased]`.

## 2. Root cause

**Where it fails.** `build.gradle.kts:5-11`, the root project's `plugins { ... alias(libs.plugins.dokka) }`. While it
configures the build, before any task runs, Gradle requests the marker
`org.jetbrains.dokka:org.jetbrains.dokka.gradle.plugin:2.3.1` from the one plugin repository that
`settings.gradle.kts:5-8` names, `mavenCentral()`. A marker that a restored cache holds costs no request, so the request
is made on the first build of a plugin version, as in a version bump.

**What it is.** One request, and a first answer that is not a success ends the build:

- Gradle reports every failure of that request, of any status or kind, as `Plugin [id: ...] was not found ... (could not
  resolve plugin artifact ...)`, and keeps the cause out of the message. The check is true only when the lenient
  artifact view of the marker has no failure (`ArtifactRepositoriesPluginResolver.java:179-187`, the message at `:72`,
  Gradle 9.7.1). Measured against a local server that answered every request with one status, 404, 403 and 503 gave the
  same message and a stack trace with no cause; the failed CI jobs ran with `--stacktrace` and show none either.
- Gradle retries a request only for the answers it holds to be transient (5xx, 408, 429, a dropped, reset or timed-out
  connection), 3 tries in all with waits of 1 and 2 seconds, and never for 401 and 403
  (`ErrorHandlingModuleComponentRepository.java:130` and `:264-269`; `NetworkingIssueVerifier.java:42-67` and `:69-86`).
  A fault that outlasts those 3 seconds is final.
- `gradle.properties:1-29` leaves both numbers at Gradle's defaults. What the repository controls is how long the
  request is retried, and that is 3 seconds.

**What does not explain it.** The docs job's three attempts on the commit that bumped Dokka restored the same cache
entry, written on `main` on 2026-12-14 while Dokka was 2.3.0, and ended failed, passed, failed (table below). The two
attempts of the pull request only read the cache (`cache-read-only`), and no run that could write to it had requested
2.3.1 before the failed run on `main`, so no restored entry held anything about that version, neither the marker nor a
record of its absence. The build and plugin-test jobs of the same runs restored equivalent entries and fetched the same
marker without trouble. The marker exists on Maven Central (`200` on 2026-12-20, `Last-Modified` 2026-12-08). A cache
key that follows `gradle/libs.versions.toml`, a cache cleanup or `--refresh-dependencies` would therefore have changed
nothing in these runs, and a cold cache turns every dependency into a request, which is the thing that fails.

| Docs job | Runner (log header) | Cache | Result |
|---|---|---|---|
| [49109568214][run-13], 2026-12-13, `feat/issue-5-ci` | AWS us-west-2 | none | passed, all of it fetched |
| 49227665005, 2026-12-14 | AWS us-west-2 | restored | passed |
| [49538282225][run-pr], 2026-12-15, [PR #41][pr41], attempt 1 | AWS us-west-2 | restored, read only | failed in 15 s |
| the same run, attempt 2 | Azure eastus2 | restored, read only | passed |
| [49540466173][run-main], push to `main`, 2026-12-15 | AWS us-west-2 | restored, read and write | failed in 17 s |

Both failures were on AWS us-west-2 runners and the other attempt, on Azure, passed, yet an AWS us-west-2 job with an
empty cache fetched everything it needed two days earlier, so the region is not blocked as such: the fault was
intermittent or tied to a path or an hour. The answer the failed requests got is on no log, so which kind of failure it
was is not known (Risks, 1).

## 3. Fix

1. **`gradle.properties`.** After the Dokka lines (line 29), a blank line and:

   ```properties
   # How long Gradle keeps asking a repository that answers with a failure worth a retry: a server error (5xx), a
   # request timeout or "too many requests" (408, 429), a dropped connection. Gradle's defaults are 3 tries from 1 s,
   # doubled at each retry: 3 s in all. These are 5 tries from 2 s: 2, 4, 8 and 16 s. A build that needs a plugin
   # version no cache holds makes one such request, and Gradle reports its failure, of any kind, as "Plugin [id: ...]
   # was not found". Gradle never retries 401, 403, 404, an unknown host or a TLS error, so these settings do not
   # change them. Both names are Gradle's internal ones: check that they still act when the wrapper moves.
   systemProp.org.gradle.internal.repository.max.tentatives=5
   systemProp.org.gradle.internal.repository.initial.backoff=2000
   ```

2. **`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt`.** The class
   KDoc's first sentence (line 24) gains the new subject: "`gradle.properties` declares the group, the two version
   lines, the build's switches and Gradle's retries of a failing repository;". In the region `gradle.properties and the
   wrapper`, after `gradle properties sets the build's switches`, the test of section 4. No import is added.
3. **`CONTRIBUTING.md`.** One bullet ends the list under "Continuous integration": "**`Plugin [id: ...] was not
   found` on a hosted run is not always a missing plugin.** Gradle reports any failed request for a plugin's marker
   that way and hides the cause, a 403 or a dropped connection among them. `gradle.properties` makes Gradle retry the
   answers worth a retry for up to 30 seconds. If the message still comes, check that the version is on Maven Central,
   then re-run the job once."
4. **`CHANGELOG.md`.** Under `## [Unreleased]`, after `### Added`, a `### Fixed` heading with the entry: "The `API docs
   (Dokka)` job no longer fails on the first request for a plugin version that no cache holds when Maven Central
   answers it with a failure that clears within 30 seconds: `gradle.properties` sets Gradle's retries of a failing
   repository to 5 tries from 2 seconds, where they were 3 from 1."

Not changed, on purpose: `ci.yml` and `WorkflowsGatingTest` (a retry of the Gradle step would re-run a build that fails
for a real reason, and the test allows one `./gradlew` command per job and no `continue-on-error`); the cache inputs;
the Dokka version; the repositories (the Gradle Plugin Portal stays unnamed, as `RootBuildFilesGatingTest` requires);
the README (no command, module or build step changes).

## 4. Regression test

- **Set, package, path:** gating, `com.spartanlabs.testing.gating.buildlogic`,
  `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt`.

  ```kotlin
  @JUnitTest
  fun `gradle properties widens Gradle's retries of a failing repository`() {
      val properties = properties("gradle.properties")

      assertEquals("5", properties.getProperty("systemProp.org.gradle.internal.repository.max.tentatives"))
      assertEquals("2000", properties.getProperty("systemProp.org.gradle.internal.repository.initial.backoff"))
  }
  ```

- **Fails today, passes after:** the first assertion. `Properties.getProperty` returns `null` for a key the file does
  not hold, so the assertion fails now (`"5"` expected, `null` found) and holds once section 3 item 1 is in.
- **Run:** `./gradlew :build-logic:gatingTest --tests
  "com.spartanlabs.testing.gating.buildlogic.RootBuildFilesGatingTest"`. The rest of the gating set and the other
  modules' tests do not exercise the change.
- **What it does not prove.** A test cannot make Maven Central fail, so the effect of the two settings was measured
  instead: Gradle 9.7.1 resolving `plugins { id("org.jetbrains.dokka") version "2.3.1" }` from a local HTTP server that
  answers every request with one status. With the defaults a 503 got 3 `HEAD` requests, 1 and 2 seconds apart. With the
  two settings, tried with a first wait of 500 ms, a 503 got 5, 0.5, 1, 2 and 4 seconds apart, and a 429 got 5; the
  first wait only scales the others. A 403 and a 404 each got one request and were not retried. Whether the hosted
  runs pass is the only proof that the fault is covered, and one pass is not that (Risks, 2).

## 5. Risks

1. **Coverage.** The settings help only with answers Gradle retries. The kind of the two failed requests is on no log,
   so it is an assumption that they were of a kind it retries: had they been a 403, a 404, an unknown host or a TLS
   error, a job can still fail on its first try and the re-run is the recovery, as before. `consequences.md` holds the
   step that would record the kind.
2. **A pass proves little.** The fault is intermittent: the second attempt on the same commit passed without the
   settings. A pass of the pull request's own run does not show that the settings work; only the runs that follow it,
   over time, can.
3. **Gradle's internals.** The two names are Gradle-internal and undocumented, read at
   `ErrorHandlingModuleComponentRepository.java:130` in 9.7.1. A new wrapper can rename or drop them, and the gating
   test would still pass. `RootBuildFilesGatingTest` names the wrapper's version, so a wrapper change meets the same
   file: repeat the measurement of section 4 then.
4. **Cost.** A request that keeps failing now takes up to 30 seconds to fail instead of 3. After its last try Gradle
   treats the repository as unavailable for the rest of the build (`ErrorHandlingModuleComponentRepository.java:269`,
   `ConnectionFailureRepositoryDisabler.java:49-63`), so the wait is paid once per build. The settings reach every
   Gradle build of the repository, a developer's included; a build that finds what it needs is unaffected.
5. **`main` may stay red for another reason.** The failed run on `main` also failed its `Plugin tests (TestKit)` job:
   `BuildFeaturesIntegrationTest` "a build that does not upload to Maven Central creates neither task of the upload()"
   failed at `BuildFeaturesIntegrationTest.kt:101`, and passed on the same code in the pull request's run. The nested
   build had succeeded and resolved Dokka, so it is no resolution failure. It is out of this fix's reach and is
   recorded in `consequences.md`.

## 6. Version control

- **Branch:** `fix/issue-42-api-docs-dokka-plugin-resolution`, cut from `main`.
- **One `build:` change.** `gradle.properties`, the gating test, `CONTRIBUTING.md` and `CHANGELOG.md` land together with
  this folder's `plan.md` and `consequences.md`. The type moves no version, because no published artifact differs
  (R-150); the branch's `fix/` prefix names the issue's kind, not the commit's type.
- **Kept out of it:** the generated board files, `docs/plans/board.js`, `docs/plans/board.json`,
  `docs/plans/index.html` and this folder's `dashboard.html`, `plan.js` and `plan.json`, which the boards' own commits
  carry.

[i42]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/42
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[pr41]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/pull/41
[run-13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49109568214
[run-pr]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49538282225
[run-main]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49540466173
