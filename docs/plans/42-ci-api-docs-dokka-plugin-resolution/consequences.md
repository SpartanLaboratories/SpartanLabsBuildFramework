# Consequences: the API docs job and a plugin version that no cache holds

What the change of [`plan.md`](plan.md) does to its surroundings and leaves behind, for
[SpartanLaboratories/SpartanLabsBuildFramework#42][i42].

## 1. What the change touches

- **Published artifacts:** none. No module's output differs, so no version moves (R-150).
- **Builds:** every Gradle build of this repository takes the two retry settings, the three CI jobs and a developer's
  machine alike. A build that finds what it needs in its caches or from a healthy Maven Central is unaffected; one whose
  repository keeps failing waits up to 30 seconds, once, where it waited 3.
- **Files:** `gradle.properties` (read by `RootBuildFilesGatingTest` alone), that test, the list under "Continuous
  integration" in `CONTRIBUTING.md`, and `CHANGELOG.md` (`### Fixed`, under `## [Unreleased]`). `ci.yml`, the cache
  inputs and the repositories are as they were.
- **Neighbouring work:** [#5][i5] (the workflow) and [#8][i8] (the Dokka bump) need no edit: nothing in their plans
  becomes untrue.

## 2. Follow-ups

1. **Record the answer if the message comes again.** If a hosted job fails again with `Plugin [id: ...] was not found`
   after this change, the retries are not what was missing, and the next change records what Maven Central answered: a
   step `- if: failure()` in the failing job that asks it for the marker from the same runner and prints the status
   line and the CDN's headers, for example
   `curl --silent --show-error --head --max-time 20 https://repo.maven.apache.org/maven2/org/jetbrains/dokka/org.jetbrains.dokka.gradle.plugin/maven-metadata.xml`.
   `WorkflowsGatingTest` allows one `if:` form, `- if: failure()`, and one `./gradlew` command per job, so it is taught
   that step in the same change.
2. **The flaky plugin test.** In the failed run on `main` ([49540466173][run-main]) the `Plugin tests (TestKit)` job
   failed one of the 30 tests of `:build-publishing:integrationTest`: `BuildFeaturesIntegrationTest`, "a build that does
   not upload to Maven Central creates neither task of the upload()", at `BuildFeaturesIntegrationTest.kt:101`. The
   first nested build ended `BUILD SUCCESSFUL in 13s`, but its output lacked the line the sample build prints for the
   task it creates (`:a:publishMavenPublicationToLocalRepository created`, from `LibrarySamples.kt`). The same test
   passed on the same code in the pull request's run. A defect of its own, with an issue of its own; this change does
   not touch it.
3. **Measure again at each wrapper change.** Resolve a plugin from a local server that answers every request with 503
   and count the requests: 5 with the two settings, 3 without them. A count of 3 with the settings in place means
   Gradle no longer reads their names.

## 3. Known gaps

- **The cause of the two failed requests is not established.** What Maven Central answered is on no log. The change
  widens the patience for the answers Gradle retries; it cannot be shown to cover these two failures (plan, Risks 1
  and 2).
- **`main` stays red until a run on it passes.** The last run on `main` failed two jobs. This change is for the first;
  the second is follow-up 2.

[i42]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/42
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[run-main]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49540466173
