# Consequences: the API docs job and a plugin version that no cache holds

What the change of [`plan.md`](plan.md) does to its surroundings and leaves behind, for
[SpartanLaboratories/SpartanLabsBuildFramework#42][i42]. The build as it landed is
[`final-implementation.md`](final-implementation.md).

## 1. What the change touches

- **Published artifacts:** none. No module's output differs, so no version moves (R-150).
- **Builds:** every Gradle build of this repository takes the two retry settings, the three CI jobs and a developer's
  machine alike. A build that finds what it needs in its caches or from a healthy Maven Central is unaffected; one whose
  repository keeps failing waits up to 30 seconds, once, where it waited 3.
- **Files:** `gradle.properties` (read by `RootBuildFilesGatingTest` alone), that test, the list under "Continuous
  integration" in `CONTRIBUTING.md`, and `CHANGELOG.md` (`### Fixed`, under `## [Unreleased]`). `ci.yml`, the cache
  inputs and the repositories are as they were.
- **Neighbouring work:** [#5][i5] (the workflow) and [#8][i8] (the Dokka bump) need no edit: nothing in their plans
  becomes untrue, and no follow-up or known gap of theirs is closed. [#40][i40], open, is the plugin test that failed
  in the same run on `main` (section 2, follow-up 2).

## 2. Follow-ups

1. **Record the answer if the message comes again.** If a hosted job fails again with `Plugin [id: ...] was not found`
   after this change, the retries are not what was missing, and the next change records what Maven Central answered: a
   step `- if: failure()` in the failing job that asks it for the marker from the same runner and prints the status
   line and the CDN's headers, for example
   `curl --silent --show-error --head --max-time 20 https://repo.maven.apache.org/maven2/org/jetbrains/dokka/org.jetbrains.dokka.gradle.plugin/maven-metadata.xml`.
   `WorkflowsGatingTest` allows one `if:` form, `- if: failure()`, and one `./gradlew` command per job, so it is taught
   that step in the same change. Open, and it applies only if the message recurs.
2. **The flaky plugin test is [#40][i40], open.** In the failed run on `main` ([49540466173][run-main]) the
   `Plugin tests (TestKit)` job failed one of the 30 tests of `:build-publishing:integrationTest`:
   `BuildFeaturesIntegrationTest`, "a build that does not upload to Maven Central creates neither task of the
   upload()", at `BuildFeaturesIntegrationTest.kt:101`. The first nested build ended `BUILD SUCCESSFUL in 13s`, but its
   output lacked the line the sample build prints for the task it creates
   (`:a:publishMavenPublicationToLocalRepository created`, from `LibrarySamples.kt`). The same test passed on the same
   code in the pull request's run. [#40][i40] tracks the test and records this run; this change does not touch it.
3. **Measure again at each wrapper change.** Resolve a plugin from a local server that answers every request with 503
   and count the requests: 5 with the two settings, 3 without them. A count of 3 with the settings in place means
   Gradle no longer reads their names. Open: the measurement at the committed values is in
   [`final-implementation.md`](final-implementation.md#verification), and the next is due with the next wrapper change.

## 3. The plan's assumptions

The assumptions behind the plan's [Risks](plan.md#5-risks) (section 5), and their outcome in
[the build](final-implementation.md#verification). None failed.

| Assumption | Outcome |
|---|---|
| The two failed requests were of a kind Gradle retries (Risks 1) | Not established, and no run of the build can establish it: the first known gap (section 4). |
| Gradle 9.7.1 reads the two internal names (Risks 3) | Holds: the committed file puts both into the build, and a failing server gets 5 requests 2, 4, 8 and 16 seconds apart. Follow-up 3 repeats the check at each wrapper change. |
| A request that keeps failing costs its 30 seconds once per build (Risks 4) | Holds for a build with one such request, which waited 30.1 seconds. That the wait is paid once is read from Gradle's source, as the plan has it, and not measured. |
| `main` may stay red for another reason (Risks 5) | Holds: [#40][i40], follow-up 2. |

## 4. Known gaps

- **The cause of the two failed requests is not established.** What Maven Central answered is on no log. The change
  widens the patience for the answers Gradle retries; it cannot be shown to cover these two failures (plan, Risks 1
  and 2), and a pass of a hosted run after it proves little, as the same commit passed on a second attempt without it.
- **`main` stays red until a run on it passes.** The last run on `main` ([49540466173][run-main]) failed two jobs, and
  no run has followed it. This change is for the first, the API docs job. The second is [#40][i40], follow-up 2, which
  fails at times, so a run passes only when that test passes as well.

[i42]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/42
[i40]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[run-main]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49540466173
