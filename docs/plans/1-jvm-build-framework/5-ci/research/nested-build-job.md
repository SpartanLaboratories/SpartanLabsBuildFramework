# Research: how the nested-build test sets run on a hosted runner

Read on 2026-12-13. Versions and image numbers are those of that day.

## 1. Question

How should the test sets that start nested Gradle builds through TestKit (`integration`, `e2e`, `nonfunctional`) run on
a GitHub-hosted runner: in one job or several, and with or without keeping the nested builds' downloads from one run to
the next? An answer has to meet these requirements:

- every nested-build set runs on every push and pull request to `main`, with `contents: read` only;
- a unit that adds a module, or declares another set in one, edits no workflow;
- a nested build that hangs ends without someone cancelling it, and what ended names the test set;
- a pull request from a fork runs the same job;
- a cache, if there is one, never makes a run pass that an empty TestKit home would fail.

## 2. Bottom line

- **Use one job, no cache of the TestKit home, no read-only dependency cache.** A comparable suite that is larger than
  this repository's (KotlinBottools, `build-logic (TestKit)`: three nested-build sets, 20 classes) runs in 7 minutes 55
  seconds to 8 minutes 39 seconds on `ubuntu-latest` from an empty TestKit home in five of its nine runs, 9.5 to 12
  minutes in three (a slow runner, or an empty outer Gradle cache), and one run failed on a test after 4 minutes. This
  repository's suite is smaller, so an estimate of 3.5 to 11 minutes for the job (about 5 to 8 most likely) follows from
  the arithmetic in F4. That is inside "acceptable", so assumption A9 holds on the evidence there is, and the split by
  test set is not needed now.
- **A TestKit-home cache would save about a minute at most and costs more than it returns.** The one measured
  empty-against-filled pair for this repository's suite is 155 against 92 seconds at equal machine pace, a gap of 63
  seconds that mixes downloads with Gradle's generated caches. A 1.1 GB entry must be restored on every run (an
  estimated 10 to 30 seconds), written on every push to `main` (20 to 35 seconds), and sits in a 10 GB per-repository
  budget that the three jobs' Gradle caches share. It also lets a run pass on artifacts an empty home would have to
  fetch.
- **`GRADLE_RO_DEP_CACHE` does not fit.** Gradle 9.7.1 documents it as an incubating feature that reads a seeded *copy*
  of `modules-2` and says not to point it at a live Gradle home that a build is writing; the outer build's home is
  exactly that. It covers dependency artifacts and metadata only, not the generated Gradle API jar or compiled build
  scripts.
- **The task timeout must fire before the job timeout, and `if: failure()` only works if it does.** A Gradle task
  timeout fails the task (`Execution failed for task ':<path>' ... > Timeout has been exceeded`), which names the set
  and leaves the job in an ordinary failed state, so a `failure()` upload step runs. A job-level `timeout-minutes` is a
  cancellation: `failure()` is not true during it. With three sequential sets of 30 minutes each, a job limit of **100
  minutes** (3 x 30 plus 10 for the work around the tasks) keeps that order for any single hang whatever the earlier
  sets did; the expected run is 3.5 to 11 minutes.
- **The runner image moved.** `ubuntu-latest` is Ubuntu 26.04 (image 20261129.15.1), not 24.04. Its default JDK is 25,
  not 17; JDK 21 is preinstalled (`JAVA_HOME_21_X64`), so `actions/setup-java` with 21 resolves it from the tool cache
  in under a second and nothing about the planned order changes. A public-repository job gets 4 vCPU and 16 GB.

## 3. Findings

### F1. Real hosted times: KotlinBottools' `build-logic (TestKit)` (established by the logs themselves)

Source: the runs of `ci.yml` in
[SpartanLaboratories/KotlinBottools](https://github.com/SpartanLaboratories/KotlinBottools), jobs and logs read with `gh
api` on 2026-12-13. The job runs `./gradlew -p build-logic test integrationTest e2eTest nonfunctionalTest --stacktrace`
on `ubuntu-latest` (workflow at
[`d08368e`](https://github.com/SpartanLaboratories/KotlinBottools/blob/d08368e1ea900371c2d33e8df98bc4c5a1ee988e/.github/workflows/ci.yml)),
with `timeout-minutes: 60`, Temurin 21 from the tool cache, `setup-gradle` v5.0.2 (default includes, so the TestKit home
`build-logic/build/testkit/home` is not saved) and nothing else cached. Every run was on image `ubuntu-26.04`, version
20261129.15.1, and Gradle printed `Using 4 worker leases`.

| Run | Event | Outer Gradle cache | Job | Gradle step | Gradle's own `BUILD` time |
|---|---|---|---|---|---|
| 49093136378 | push to `main` | hit | 8 min 08 s | 7 min 35 s | 7 min 34 s |
| 49092364433 | pull request | hit | 7 min 55 s | 7 min 42 s | 7 min 42 s |
| 47697619536 | push to `main` | hit | 8 min 19 s | 7 min 55 s | 7 min 54 s |
| 47696711487 | pull request | hit | 8 min 05 s | 7 min 50 s | 7 min 49 s |
| 47671544120 | push to `main` | hit | 8 min 39 s | 8 min 12 s | 8 min 12 s |
| 47670399785 | pull request | hit | 10 min 25 s | 10 min 13 s | 10 min 12 s |
| 47547100140 | push to `main` | none (first) | 9 min 30 s | 8 min 55 s | 8 min 54 s |
| 47545774784 | pull request | none (first) | 11 min 50 s | 11 min 39 s | 11 min 37 s |
| 47545011055 | pull request | none (first) | 4 min 18 s | 4 min 04 s | 4 min 03 s, failed |

The steps around the Gradle step are short and steady:
set-up of the job 2 to 4 s, checkout 1 to 6 s, `setup-java` under 1 s, `setup-gradle` with a warm cache 2 to 7 s, and
the post step 0 to 1 s on a pull request (`Cache is read-only: will not save state`), 13 to 21 s on a push to `main`
(the cache save and Gradle's cleanup run).

**Split by task.** Gradle's plain console groups a task's output and prints its `> Task :x` header when the task
completes, or after 30 seconds if the task is still running and has printed nothing
(`GroupingProgressLogEventGenerator.HIGH_WATERMARK_FLUSH_TIMEOUT` is 30 s, and `onComplete` flushes the header; read on
the Gradle default branch on 2026-12-13, because the file was not found under the v9.7.1 tag path). The logs bear this
out: every `:integrationTest` header is exactly 30.0 s after the `:test` header in all nine runs, and a compile task
that follows another 11 s later has a header 0.1 s before the next task. So a header's timestamp is the task's *end* for
a task under 30 s and its *start plus 30 s* for a longer one that prints nothing. Reading it that way (accuracy about
one to two seconds):

| Run | Outer build to `compileTestKotlin` | `test` | `integrationTest` | `e2eTest` | `nonfunctionalTest` |
|---|---|---|---|---|---|
| 49093136378 | 33 s | 3.6 s | 189 s | 195 s | 34 s |
| 49092364433 | 30 s | 3.9 s | 195 s | 197 s | 36 s |
| 47697619536 | 32 s | 3.9 s | 190 s | 212 s | 38 s |
| 47696711487 | 32 s | 4.1 s | 192 s | 205 s | 37 s |
| 47671544120 | 34 s | 4.5 s | 198 s | 216 s | 39 s |
| 47670399785 (slow runner) | 43 s | 5.4 s | 252 s | 264 s | 48 s |
| 47547100140 (no cache) | 79 s | 4.8 s | 198 s | 214 s | 39 s |
| 47545774784 (no cache) | 102 s | 7.0 s | 255 s | 282 s | 53 s |
| 47545011055 (no cache, failed) | 68 s | 4.0 s | 171 s, failed | not run | not run |

The sum of the first row, 33 + 4 + 189 + 195 + 34 = 455 s, matches the 7 min 34 s build time. The variance between runs
of the same commit class is about 30 percent (rows 6 and 8 against the others). The outer build's cache saves 30 to 60
seconds in the compile phase and nothing in the three nested-build tasks.

**What run 47545011055 failed on.** One test, not the environment: `DetektSuspendFunSwallowedCancellationIntegrationTest
> without the configuration file detekt fails, naming the missing file() FAILED`, an `AssertionFailedError` at
`DetektSuspendFunSwallowedCancellationIntegrationTest.kt:152`; `66 tests completed, 1 failed`, Gradle task
`:integrationTest FAILED`, build `BUILD FAILED in 4m 3s`. It was the first run of that workflow on a hosted runner.
Gradle ran the other 65 tests of the set to the end (2 min 51 s), the `if: failure()` upload step ran, and `e2eTest` and
`nonfunctionalTest` never started because the command had no `--continue`.

### F2. This repository's measured times, and what they say about the downloads (common practice for the arithmetic; measured once, on one machine)

Source: `docs/plans/1-jvm-build-framework/4-test-harness/final-implementation.md`, section "Nested-build run times"
(Windows 11, fast connection, Gradle 9.7.1).

- Subset, empty home: the convention samples' first run, `integrationTest` plus `nonfunctionalTest`, took 130 s and left
  1.1 GB; with the home filled the two took 51 + 31 = 82 s. The gap is 48 s of 130 s, 37 percent. The Kotlin module
  sample alone fell from 71 s to 23 s.
- Full suite: 150 s with the home filled, but on a slower moment of the machine. At the pace of the subset runs the
  record's own arithmetic gives 92 s filled and 155 s for a first run: a gap of **63 s, 41 percent**. The two figures
  quoted side by side in this folder's README (2 minutes 35 seconds from empty, 2 minutes 30 seconds filled) are not at
  the same pace and so understate the gap.
- What the gap contains: downloads (Kotlin compiler, the plugins, JUnit, Dokka's generator, from Maven Central and the
  Plugin Portal) *and* what Gradle generates into the home the first time (the generated Gradle API jar, about 195 MB
  per Gradle version, compiled build scripts, transformed jars). Every sample compiles its own copy of `build-logic` in
  both cases. The record does not separate the two, so 63 s is an upper bound on what a cache of the downloads alone
  could save on that machine.

### F3. GitHub's cache rules (established: GitHub's documentation, read 2026-12-13)

Source: [Dependency caching
reference](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching); [actions/cache
README](https://github.com/actions/cache/blob/main/README.md) (latest release v6.1.0, 2026-06-26).

- **Size and eviction:** 10 GB per repository by default; entries not accessed for 7 days are removed; when the total
  goes over, GitHub saves the new entry and evicts until it is under the limit. Use beyond 10 GB is billed; the page
  names no charge below it, public repository or not.
- **Read scope:** a run restores entries of its own branch or the default branch. A pull request run also restores the
  base branch's. Entries a pull request run creates are scoped to its merge ref (`refs/pull/.../merge`) and cannot be
  restored by the base branch or by other pull requests. A fork's pull request reads the base branch's entries.
- **Write scope:** only `push`, `workflow_dispatch`, `repository_dispatch`, `delete`, `registry_package`, `page_build`
  and `schedule` can create or overwrite entries in the default branch's scope; other triggers that resolve to it get
  read-only access, and a failed save in that mode does not fail the step. `pull_request` is unaffected because it
  writes to its merge ref only. The runner log header of the KotlinBottools runs shows `Cache mode: write`.
- **Immutability:** an entry cannot be changed. A cache keyed on a content hash never refreshes under that key; a
  `restore-keys` fallback restores the most recently created partial match.
- **Rates:** 200 uploads and 1500 downloads per minute per repository, far above one job.
- **Observed speed** (KotlinBottools logs, entries made by `setup-gradle`): restoring four large entries of 42, 89, 137
  and 144 MB (about 430 MB together, restored in parallel) took 3.2 to 3.6 s, with per-entry rates of 23 to 55 MB/s
  reported by the action; saving 144 MB took 3.2 s (63 MB/s) and 94 MB took 4.3 s (34 MB/s). No entry near 1 GB was
  observed. *Estimate for 1.1 GB, by scaling:* restore 10 to 30 s, save 20 to 35 s.

### F4. A range for this repository's suite on the same runner (estimate; arithmetic shown)

Suite sizes (classes that start nested builds; counted in `build-logic/src/test` of KotlinBottools at `d08368e` and in
`test-harness/src/test` here):

| Set | KotlinBottools classes (tests) | KotlinBottools task time on `ubuntu-latest` | Per class | This repository now |
|---|---|---|---|---|
| `integration` | 14 (103) | 189 to 198 s | 13.5 to 14.1 s | 3 classes (smoke test with 19 methods and 8 shared builds; Kotlin module sample; plugin module sample) |
| `e2e` | 4 (19) | 195 to 216 s | 49 to 54 s | none yet (the module that declares it comes later) |
| `nonfunctional` | 2 (12) | 34 to 39 s | 17 to 19.5 s | 5 of 9 classes start nested builds (configuration-cache sample, and four others) |

(Warm, typical runs; the three slow runs of F1 are 1.3 times these.) The two suites use the same harness shape: one
shared TestKit home per outer build, one workspace per class, samples that carry a copy of `build-logic`.

- *Low estimate, by class rates:* 3 x 13.8 s + 5 x 18 s = 41 + 90 = 131 s. *High, by treating this repository's three
  integration classes as heavy as KotlinBottools' end-to-end classes* (each compiles a copy of `build-logic`, as theirs
  do): 3 x 51 s + 5 x 18 s = 153 + 90 = 243 s. So the sets take 2.2 to 4.1 minutes at KotlinBottools' per-class rates,
  and these already include an empty home.
- *Cross-check, by the local times:* 155 s from an empty home, locally (F2), at a hosted-to-local slowdown that cannot
  be measured here. At 1 to 2.5 times: 2.6 to 6.5 minutes; with the local one-sided gap of 63 s added again for a slower
  hosted CPU, up to about 9 minutes.
- *Around the tasks:* 7 s of set-up, 30 to 43 s of outer-build work before the first test task with the Gradle cache
  warm (79 to 102 s with none), 0 to 20 s after. About 1 to 1.7 minutes.
- **Job: about 3.5 to 11 minutes; most likely 5 to 8.** A later `e2e` set from the module that publishes the framework
  line would add its classes at about 50 s each (3 to 4 classes: 2.5 to 3.5 minutes).

This is an estimate: the two suites differ in what their samples build (KotlinBottools' use detekt and Dokka; this
repository's plugin sample runs Dokka twice), and no run has happened on Linux here.

### F5. What `setup-gradle` v5.0.2 saves, and when it writes (established: the action's own documentation and source)

Sources: [`docs/setup-gradle.md`](https://github.com/gradle/actions/blob/v5.0.2/docs/setup-gradle.md) and
[`setup-gradle/action.yml`](https://github.com/gradle/actions/blob/v5.0.2/setup-gradle/action.yml) at v5.0.2;
[`GradleUserHomeCache`](https://github.com/gradle/actions/blob/v5.0.2/sources/src/caching/gradle-user-home-cache.ts).

- **Saves:** the `caches` and `notifications` directories of the Gradle user home (the include default), the wrapper
  distribution, and anything named by `gradle-home-cache-includes`, described as "Paths within Gradle User Home to
  cache". Known subdirectories (`modules-2`, `transforms`, generated jars, compiled scripts, wrapper zips) are stored as
  separate de-duplicated entries; the remaining paths go into one `gradle-home-v1|...` entry that is written on every
  run that writes.
- **Writes:** `cache-read-only` defaults to `false` on the repository's default branch and `true` elsewhere. A pull
  request run restores from the default branch's entries and saves nothing (log: `Cache is read-only: will not save
  state for use in subsequent builds`); a push to `main` saves.
- **Key:** operating system, **job id**, a hash of the matrix and workflow name, and the commit; restore falls back from
  the commit to the same job, then the same operating system. A plugin-test job therefore has its own entries.
- **Outside the home:** the includes are resolved with `path.resolve(gradleUserHome, rawPath)`, so a `../` or absolute
  path would resolve outside the home in the code, but the input is documented as paths *within* the home and that is
  all the action promises. A TestKit home would have to move to a directory under the Gradle user home (build-logic
  today puts it at `build/testkit/home` of the root project) and be listed in the includes to be saved. Such a path
  would land in the single per-run entry, not in a de-duplicated one.
- **Warning from the action:** "When using `setup-gradle` we recommend that you avoid using other mechanisms to save and
  restore the Gradle User Home", which includes a separate `actions/cache` of the same tree.
- **Fork note:** the action's configuration-cache saving is off for fork pull requests; the Gradle home cache is not
  affected.

### F6. Reusing the outer build's downloads in TestKit's builds (established: Gradle 9.7.1 documentation and source)

Sources: [Dependency caching, "Sharing the dependency cache with other Gradle
instances"](https://docs.gradle.org/9.7.1/userguide/dependency_caching.html) and the same text in the [v9.7.1
source](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/dependency-management/dependency_caching.adoc);
[`DefaultArtifactCaches`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/DefaultArtifactCaches.java);
[TestKit](https://docs.gradle.org/9.7.1/userguide/test_kit.html).

- **What it is:** an environment variable, `GRADLE_RO_DEP_CACHE`, pointing at a directory that contains `modules-2`.
  Gradle reads it without locking, looks in it before downloading, and adds anything missing to the build's own writable
  home. It is "an incubating feature". "The cache can be incomplete; however, an empty shared cache will only add
  overhead."
- **Where it is read:** `System.getenv("GRADLE_RO_DEP_CACHE")` in the build's JVM, with an incubating-feature notice
  when it is set and a warning when the directory or its `modules-2` is missing.
- **Does a TestKit build read it?** The harness (`NestedBuild.runner`) calls
  `withEnvironment(scrubbedEnvironment(...))`, that is the test JVM's environment minus `ORG_GRADLE_PROJECT_*`.
  `DefaultGradleRunner` forks the build with that map (`effectiveEnvironment.putAll(environment)` on the Gradle default
  branch, 2026-12-13), so a variable exported by the workflow step reaches the nested build and the nested build's own
  `System.getenv` sees it. This follows from the code; no run was made.
- **Limits:**
  - the documentation tells the reader to seed the cache by *copying* `$GRADLE_USER_HOME/caches/modules-<version>`
    without `*.lock` and `gc.properties`, and says "You shouldn't use an existing Gradle installation cache as the
    read-only cache, because this directory may contain locks and may be modified by the seeding build". Pointing the
    variable at the outer build's live `~/.gradle/caches` is that case: the outer daemon is writing it while nested
    builds read it with no lock;
  - it supplies dependency artifacts and metadata only: not the generated Gradle API jar, compiled `kotlin-dsl` scripts,
    transforms or anything else the nested home generates (F2 puts part of the 63 s gap there);
  - how much of the nested builds' downloads the outer build has already resolved is not measured (the nested samples
    run their own `build-logic` copy with `RepositoriesMode.FAIL_ON_PROJECT_REPOS` against Maven Central, and the Plugin
    Portal for `kotlin-dsl`; the outer build's set of repositories differs);
  - an incubating feature notice appears in every nested build that reads it, which a test that asserts on a nested
    build's output would meet;
  - the outer build would also read it, with the "empty cache adds overhead" caveat.
- **TestKit's home:** "TestKit re-uses a Gradle User Home between tests", and the nested build does not inherit
  `~/.gradle` settings or caches. With no `withTestKitDir` the directory is a per-user temporary directory on the
  current Gradle (`UserTemporaryTestKitDirProvider`, `.gradle-test-kit-<user>` under the temp directory; default branch,
  2026-12-13), not a place under the Gradle user home.

### F7. The hosted image today (established: runner-images, the job logs)

Sources: [runner-images README](https://github.com/actions/runner-images/blob/main/README.md); [Ubuntu 26.04
image](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2604-Readme.md) and [Ubuntu 24.04
image](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md), image version
20261129.15.1; [announcement issue 14748](https://github.com/actions/runner-images/issues/14748); [hosted runner
reference](https://docs.github.com/en/actions/reference/runners/github-hosted-runners).

- `ubuntu-latest` is Ubuntu 26.04. The README table lists the label `ubuntu-latest` or `ubuntu-26.04` for the 26.04
  image and only `ubuntu-24.04` for the older one; issue 14748 rolled the label out "over a period of several weeks
  beginning October 19, 2026" to finish "by November 19, 2026"; every KotlinBottools run of December 5 to 13 ran on
  `ubuntu-26.04`. The documentation page for runners still points the label at the 24.04 README: the page lags.
- Java on the 26.04 image: 11.0.33, 17.0.21, **21.0.13+2** (`JAVA_HOME_21_X64`), **25.0.5+2 (default)**. On the 24.04
  image 17.0.21 was the default and 8 and 25 were also present. So a statement that the default is JDK 17 describes the
  24.04 image, which `ubuntu-latest` no longer is.
- The log of a job with `actions/setup-java` at 21 reads `Resolved Java 21.0.13+2 from tool-cache`, then `Setting Java
  21.0.13+2 as the default`, and sets `JAVA_HOME` to the tool-cache path; the step took under one second. A job that
  omitted the step would start Gradle on 25. The JDK 21 toolchain, on which the conventions compile and run the tests
  and their nested builds, would then depend on Gradle detecting the image's own 21, which is not established.
- Hardware for a public repository: 4 vCPU, 16 GB memory, 14 GB SSD; "Use of the standard GitHub-hosted runners is free
  and unlimited on public repositories." (Private repositories get 2 vCPU and 8 GB.) The 1.1 GB TestKit home fits the
  disk.
- The image also carries Gradle 9.9.3 on `PATH`; the build uses its wrapper, and `setup-gradle`'s post step used the
  installed one only for its cleanup.

### F8. A job's time limit against a task's (established: GitHub's and Gradle's documentation; one point not observed)

Sources: [workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax),
[workflow cancellation](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-cancellation),
[expressions: status check functions](https://docs.github.com/en/actions/reference/workflows-and-actions/expressions),
[`Task.getTimeout`](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/Task.html),
[`TaskTimeoutIntegrationTest`](https://github.com/gradle/gradle/blob/master/subprojects/core/src/integTest/groovy/org/gradle/api/tasks/TaskTimeoutIntegrationTest.groovy).

- **Job limit:** `timeout-minutes` is "the maximum number of minutes to let a job run before GitHub automatically
  cancels it", default 360, and a limit above the runner's own is cut to it. GitHub's text calls it a cancellation. In
  the cancellation process the server re-evaluates the `if` of every unfinished step; a step whose condition is true
  still runs (a step with no condition counts as `success()`, so it does not); the running step gets `SIGINT`, then
  `SIGTERM` after 7500 ms, then the process tree is killed after 2500 ms more; after a 5-minute cancellation period the
  server terminates what is left. `failure()` is "true when any previous step of a job fails", `cancelled()` is true "if
  the workflow was canceled", and `always()` runs "even when canceled" but GitHub warns it can make a run "hang until it
  times out". So after a job-level timeout a step with `if: failure()` is not expected to run; only `always()` or
  `cancelled()` steps are, inside the 5 minutes. **Not found:** a primary statement of the job's conclusion on a timeout
  (the runner annotation reads "has exceeded the maximum execution time" followed by "The operation was canceled"); no
  timed-out job in the public repositories read was available to look at.
- **Task limit:** the thread running a task with `timeout` set is interrupted when it overruns, and the build fails with
  `Execution failed for task ':<path>' ... > Timeout has been exceeded`. Gradle's own tests cover a `Test` task whose
  tests block (`timeout stops long running tests`). That is an ordinary task failure: the step fails, `failure()` is
  true, a `failure()` step runs, and the message names the task and so the set. The 30-minute limit of
  `RepositoryBuild.NESTED_BUILD_TIMEOUT` is applied to each of the three tasks by `configureNestedBuildTests`.
- **Whether the HTML and XML reports exist after a task timeout** was not established: `AbstractTestTask.executeTests`
  creates the report generator inside a try-with-resources block, which closes on an exception, but the code was not run
  here. The binary results directory is written while the tests run.
- **Which should fire first.** The task limit, so that the failure is the task's and the upload step runs. Three sets
  are serialized by the single-permit lock, so with `--continue` a worst case is three overruns and the job needs 3 x 30
  min plus the time around the tasks; without it, the build stops at the first overrun, and the job needs the sets
  before it, plus 30, plus the time around. 100 minutes covers both.

### F9. Prior art: how established Gradle plugin builds run their TestKit tests (common practice)

Workflow files read at the commits below on 2026-12-13.

| Project and commit | Jobs | What the matrix is over | Cache of a TestKit directory | `timeout-minutes` |
|---|---|---|---|---|
| [vanniktech/gradle-maven-publish-plugin `9c10915`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/9c10915991dd62f5390bc1c1dd4c5a5ccf3f6c63/.github/workflows/build.yml), `build.yml` | one `build` job runs `./gradlew build`, which holds the functional tests; a `build-status` job (`needs`, `if: always()`) is the required check | test JDK (17, latest) x configuration method (DSL, PROPERTIES, BASE): six jobs | none; `setup-gradle` defaults | none (6 h) |
| [Kotlin/dokka `8223bc7`](https://github.com/Kotlin/dokka/blob/8223bc7ae084a93ad291c3c5456e41bf17461110/.github/workflows/tests-smoke.yml), `tests-smoke.yml`, `tests-thorough.yml` | one `check --continue` job per cell, `if: failure()` upload of `**/build/reports/` | operating system; JDK 8/11/17/21 in the post-merge workflow | none | none |
| [detekt/detekt `43961be`](https://github.com/detekt/detekt/blob/43961be46a331c19c66899b994a05e47b479e354/.github/workflows/pre-merge.yaml), `pre-merge.yaml` | one `gradle` job runs `publishToMavenLocal`, `build` and the `detekt-gradle-plugin` build (its TestKit tests); separate jobs for other checks | JDK 17/21/25 on Ubuntu, plus Windows and macOS on 25 | none; `setup-gradle` with an encryption key | none |
| [gradle/android-cache-fix-gradle-plugin `9921d10`](https://github.com/gradle/android-cache-fix-gradle-plugin/blob/9921d10c6aaf3aa6ab9b98279129af29d6e93d85/.github/workflows/build-verification.yml), `build-verification.yml` | sanity check, unit tests, and one job per tested Android version | the Android Gradle plugin versions the plugin supports (from a JSON file) | none: `setup-gradle` with `cache-disabled: true` and a Develocity artifact cache | none |
| [gradle-nexus/publish-plugin `1783537`](https://github.com/gradle-nexus/publish-plugin/blob/1783537e39884d8e84039bc9c4756072771f2309/.github/workflows/main.yml), `main.yml` | one job, `build compatTestJava11` | operating system | none | none |

- No project splits TestKit tests by *test set* into separate jobs. Matrices run over **what the plugin is tested
  against**: JDK, operating system, tool version.
- None of those workflows carries a `timeout-minutes` (a search of the files for `timeout-minutes`, `testkit`,
  `actions/cache` and `GRADLE_RO_DEP_CACHE` found none), so the 6-hour default is what ends a hang.
- Kover's repository has no pull-request build workflow on GitHub Actions (`docs.yml`, `new-issue.yml` only).
- Dokka and the Android cache-fix plugin pay for Develocity; vanniktech and detekt use `setup-gradle` alone. Nobody
  among them keeps the TestKit directory between runs.
- KotlinBottools itself, the closest relative of this repository, runs all its nested-build sets in one job.

## 4. How comparable projects do it

See F9 for the table. The shape that recurs: one `./gradlew` command per job that includes the functional tests, a
matrix only over an external variable (JDK, operating system, supported tool versions), the Gradle home cache from
`setup-gradle` and nothing for TestKit's own directory, and a failure-only artifact upload of the reports. vanniktech
adds the one pattern that matters if a matrix ever appears: a final `build-status` job with `needs` and `if: always()`
that reads `toJSON(needs.*.result)` and fails on `failure` or `cancelled`, so branch protection names one stable check
whatever the matrix holds (`.github/workflows/build.yml` at `9c10915`).

## 5. Pitfalls

- **A long task's header is early.** In a plain-console log (F1) a task that prints nothing has its header 30 s after
  its start when it runs longer than that, and at its end when it is shorter. Subtracting one header from the next
  without allowing for this makes every task look 30 s longer or shorter than it was.
- **A TestKit cache entry is written by a push to `main` and the Gradle home's entry is too.** Each `setup-gradle` run
  that writes adds a new per-run entry for its job; a 1.1 GB TestKit entry per push to `main`, beside the existing
  Gradle caches (about 430 MB per job), fills the 10 GB budget in about nine pushes and evicts the entries the other
  jobs need. Pull requests restore main's entry and cannot save to it; a pull-request entry (merge-ref scope) is for
  that pull request only.
- **A bursty repository loses its cache.** Entries not accessed in 7 days are evicted; the KotlinBottools runs on 12-06
  and 12-13 are exactly a week apart, and a TestKit entry written by one push on a quiet week is gone by the next.
- **A hit hides failures.** A restored home holds artifacts an empty home would have to fetch. A run that passes only
  because an artifact is cached passes where an empty home would fail.
- **`failure()` does not run after a job-level timeout.** Using the job limit as the hang guard loses both the set's
  name and the report upload. `always()` would run the upload but GitHub says it can make a run hang until it times out.
- **A job limit below the sum of the task limits gives up the ordering.** Three tasks of 30 minutes each and a job limit
  of 60 let the job limit fire first when two sets are slow but not hung.
- **The first hosted run is the first Linux run.** The harness has not run on Linux. KotlinBottools' first hosted run
  failed on a test of its own (F1), and the cold runs took 9.5 to 11.8 minutes (the outer build's cache was empty too).
- **`ubuntu-latest` moves.** It changed from 24.04 to 26.04 between October 19 and November 19, 2026, with a default JDK
  change from 17 to 25 that a `setup-java` step makes harmless. Anything that relied on an image's default would have
  changed under it.
- **Run-to-run variance is about 30 percent** (F1), so a limit tuned to a typical run will be crossed by a slow runner.

## 6. Recommendation for this repository

**One job, `./gradlew integrationTest e2eTest nonfunctionalTest`, from an empty TestKit home each run, with a job limit
of 100 minutes.** In shape:

- `runs-on: ubuntu-latest`; `actions/setup-java` with Temurin 21 before `setup-gradle` v5.0.2 (default settings: it
  restores the Gradle home on every run, saves only from `main`); no `actions/cache` step, no `GRADLE_RO_DEP_CACHE`, no
  `gradle-home-cache-includes`.
- The Gradle step may use `--continue`, so that one run reports every set that fails rather than the first; the job
  limit of 100 minutes is chosen for that case. Without `--continue`, about 45 would do.
- `timeout-minutes: 100` on the job. The per-set 30-minute task timeouts are the hang guard and the job limit is the
  backstop behind them.
- A final upload step with `if: failure()` of `**/build/test-results/` and `**/build/reports/tests/`, as KotlinBottools
  does (its upload is of `build-logic/build/reports/tests/`); add the test-results directory because the binary results
  are written while tests run.
- The job's name is the required check; no `paths` filter on the workflow and no `if:` on the job.

**Why.** The time needed is a matter of minutes (F1, F4), a single job already runs a larger suite of the same shape in
about eight, and the one thing a cache could improve, at most 63 seconds on this repository's own measurements (F2), is
about the cost of restoring and saving a 1.1 GB entry on every run (F3). It would also need the TestKit home moved under
the Gradle user home, or a second cache mechanism that the action itself advises against, and it weakens the rule that a
run must pass from an empty home.

**What was rejected, and why.**

- *(b) a job per set.* Each of three jobs repeats the checkout, set-up and outer compile (about 1 to 1.7 minutes each,
  more with a cold Gradle cache) and a cold home, adds required checks, and a unit that declares another set would edit
  the workflow and the repository ruleset. The wall-clock gain, roughly the longest set instead of their sum, is not
  needed at 5 to 8 minutes. If a measured median ever passes about 15 minutes, split with a matrix over the set names
  behind one `needs`-based aggregate job, as vanniktech does, so the required check name does not change.
- *(c) `actions/cache` of the TestKit home.* The saving is bounded by 63 seconds before restore and save costs (F2, F3);
  the 10 GB budget is shared; an exact-key entry is immutable (F3), so it would go stale or need restore keys; a hit can
  pass where an empty home fails. A TestKit home inside the Gradle user home saved through `gradle-home-cache-includes`
  is the same entry in a worse place (F5).
- *(d) `GRADLE_RO_DEP_CACHE` from the outer build's home.* Documented as unsupported for a live home and an incubating
  feature; covers artifacts, not what Gradle generates; its benefit is not measured (F6). If the downloads should ever
  be shared, the documented route is a seeded *copy* of `modules-2` made after the outer build has finished, which no
  single Gradle step in this job can do.

**The time limit, derived.** Task limits: 3 x 30 min. Time around the tasks: about 7 s of set-up, up to 100 s of outer
build with a cold Gradle cache, up to 20 s of post steps. 3 x 30 + 10 = 100 minutes keeps "a task's limit fires before
the job's" for any one hang whatever the earlier sets took. If a shorter backstop is wanted, the lever is the sets' own
timeout (30 minutes against an expected 0.5 to 4 minutes per set), not the job's.

**Runner label.** `ubuntu-latest` as KotlinBottools does; `ubuntu-26.04` instead would stop a later move of the label
from changing the OS under a suite that has never run on Linux, at the price of editing the label when 26.04 is retired.

## 7. Load-bearing claims

1. **`ubuntu-latest` is Ubuntu 26.04.** README of actions/runner-images, table row: "Ubuntu 26.04 ... | x64 |
   `ubuntu-latest` or `ubuntu-26.04` |"; and issue 14748: "We plan to complete the migration by November 19, 2026."
   <https://github.com/actions/runner-images/blob/main/README.md>,
   <https://github.com/actions/runner-images/issues/14748>; read 2026-12-13; the KotlinBottools job logs print `Image:
   ubuntu-26.04`, `Version: 20261129.15.1`.
2. **JDK 21 is preinstalled and the default is 25 on that image.** Ubuntu2604-Readme, Java table: "| 21.0.13+2 |
   JAVA_HOME_21_X64 |" and "| 25.0.5+2 (default) | JAVA_HOME_25_X64 |".
   <https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2604-Readme.md>, image version 20261129.15.1.
   On 24.04: "| 17.0.21+2 (default) | JAVA_HOME_17_X64 |"
   (<https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md>, same date).
3. **A public repository's standard Linux runner has 4 vCPU and 16 GB, and is free.** "Use of the standard GitHub-hosted
   runners is free and unlimited on public repositories." and the table row "Linux | 4 | 16 GB | 14 GB | x64 |
   `ubuntu-latest`, ..." <https://docs.github.com/en/actions/reference/runners/github-hosted-runners>, read 2026-12-13.
4. **Cache size and eviction.** "By default, the limit is 10 GB per repository." and "GitHub will remove any cache
   entries that have not been accessed in over 7 days."
   <https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching>, read 2026-12-13.
5. **Cache read and write scope.** "Workflow runs can restore caches created in either the current branch or the default
   branch (usually `main`)."; "It cannot be restored by the base branch or other pull requests targeting that base
   branch."; "only these workflow triggers can create or overwrite caches in the default branch's scope"; "You cannot
   change the contents of an existing cache." Same page, same date.
6. **`setup-gradle` v5.0.2 writes only on the default branch and saves only paths within the home.** `cache-read-only`:
   "By default this value is 'false' for workflows on the GitHub default branch and 'true' for workflows on other
   branches."; `gradle-home-cache-includes`: "Paths within Gradle User Home to cache."; "As well as any wrapper
   distributions, the action will attempt to save and restore the `caches` and `notifications` directories from Gradle
   User Home." <https://github.com/gradle/actions/blob/v5.0.2/setup-gradle/action.yml>,
   <https://github.com/gradle/actions/blob/v5.0.2/docs/setup-gradle.md>, tag v5.0.2.
7. **`setup-gradle` advises against a second mechanism and writes an entry per run.** "When using `setup-gradle` we
   recommend that you avoid using other mechanisms to save and restore the Gradle User Home."; "In addition, it writes a
   new cache entry on every GitHub Actions run." Same document, tag v5.0.2.
8. **The read-only dependency cache is incubating, read from a seeded copy, not from a live home.** "NOTE: The shared
   read-only dependency cache is an incubating feature."; "You shouldn't use an existing Gradle installation cache as
   the read-only cache, because this directory may contain locks and may be modified by the seeding build."; "The cache
   can be incomplete; however, an empty shared cache will only add overhead."
   <https://docs.gradle.org/9.7.1/userguide/dependency_caching.html> (source: tag v9.7.1, `dependency_caching.adoc`),
   read 2026-12-13.
9. **Gradle reads the variable with `System.getenv`.** `String roCache = System.getenv(READONLY_CACHE_ENV_VAR);` in
   `DefaultArtifactCaches`,
   <https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/DefaultArtifactCaches.java>,
   tag v9.7.1.
10. **A TestKit build is forked with the environment map it is given.** `effectiveEnvironment.putAll(environment);` in
    `DefaultGradleRunner`,
    <https://github.com/gradle/gradle/blob/master/platforms/plugin-dev/test-kit/src/main/java/org/gradle/testkit/runner/internal/DefaultGradleRunner.java>,
    default branch on 2026-12-13 (not pinned: the 9.7.1 path was not found).
11. **Job timeout is a cancellation; conditions are re-evaluated.** "The maximum number of minutes to let a job run
    before GitHub automatically cancels it. Default: 360"
    (<https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax>); "For jobs that continue to
    run, the server re-evaluates `if` conditions for the unfinished steps." and "After the 5 minute cancellation timeout
    period, the server will forcibly terminate all jobs"
    (<https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-cancellation>); both read 2026-12-13.
12. **`failure()` and `always()`.** "Returns `true` when any previous step of a job fails."; "Causes the step to always
    execute, and returns `true`, even when canceled."; "otherwise the workflow may hang until it times out."
    <https://docs.github.com/en/actions/reference/workflows-and-actions/expressions>, read 2026-12-13.
13. **A Gradle task timeout is an ordinary task failure that names the task, and covers `Test` tasks.** "The Thread
    executing this task will be interrupted if the task takes longer than the specified amount of time to run."
    (<https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/Task.html>); the documented output "Execution failed for task
    ':hangingTask' (registered in build file 'build.gradle'). > Timeout has been exceeded" (`taskTimeout.out` in the
    Gradle repository); and the integration test `timeout stops long running tests` that asserts "Execution failed for
    task ':test' ..." with cause "Timeout has been exceeded"
    (<https://github.com/gradle/gradle/blob/master/subprojects/core/src/integTest/groovy/org/gradle/api/tasks/TaskTimeoutIntegrationTest.groovy>,
    default branch, 2026-12-13).
14. **Gradle's plain console prints a long silent task's header after 30 s.** `public static final long
    HIGH_WATERMARK_FLUSH_TIMEOUT = TimeUnit.SECONDS.toMillis(30);` and `onComplete` calling `group.flushOutput()` in
    `GroupingProgressLogEventGenerator`,
    <https://github.com/gradle/gradle/blob/master/platforms/observability/logging/src/main/java/org/gradle/internal/logging/sink/GroupingProgressLogEventGenerator.java>,
    default branch, 2026-12-13; corroborated by the logs of F1.
15. **Observed hosted times.** The job and step times of F1 come from the public runs listed there
    (<https://github.com/SpartanLaboratories/KotlinBottools/actions/workflows/ci.yml>); each can be read with `gh api
    repos/SpartanLaboratories/KotlinBottools/actions/runs/<id>/jobs`. Verbatim from run 49093136378's log: `BUILD
    SUCCESSFUL in 7m 34s` and `Cache is read-only: will not save state for use in subsequent builds.` (the latter in run
    49092364433).
16. **Prior art.** vanniktech `build.yml` at `9c10915`: `test_java_version:` ... `test_config_method: ["DSL",
    "PROPERTIES", "BASE"]` and `run: ./gradlew build --stacktrace -PtestJavaVersion=...`; Dokka `tests-smoke.yml` at
    `8223bc7`: `./gradlew check --stacktrace --continue`; detekt `pre-merge.yaml` at `43961be`: `run: ./gradlew
    -pdetekt-gradle-plugin build -x detekt`; android-cache-fix `build-verification.yml` at `9921d10`: `cache-disabled:
    true`. Links in F9.

## 8. Gaps

- **No run of this repository's suite on a hosted runner, or on Linux.** F4 is an estimate from a larger sibling suite
  and from a Windows desktop; the hosted-to-local slowdown (1 to 2.5 times) is an assumption, not a measurement. The
  estimate would be replaced by one run.
- **The downloads' share of the empty-home cost is not separated.** F2's 63 s mixes downloads with Gradle-generated home
  content. A run with a filled home and a run with the network cut would separate them; neither was made.
- **The nested builds' downloads were not compared with the outer build's.** How much of the 1.1 GB the outer build
  already holds is unknown, so no figure says what a read-only cache would save.
- **A job-level timeout's conclusion is not documented in the sources read**, and none was observed. The recommendation
  does not depend on it: it relies on the task limit firing first.
- **Reports after a Gradle task timeout are unverified.** The upload paths include the results directory in case the
  HTML report is not written.
- **Whether a nested build started by TestKit's forked daemon prints an incubating notice or reads
  `GRADLE_RO_DEP_CACHE`** follows from the code but was not run.
- **The large-entry restore and save speed (1.1 GB) is extrapolated** from entries of up to 144 MB.
- **GitHub's cost for caches on a public repository** is not stated on the page beyond "usage beyond 10 GB is billed".
- **The ruleset and required-check findings** of the earlier KotlinBottools research were not re-read; this question did
  not need them.
- **No source fixes what an acceptable time is.** The recommendation treats under about 15 minutes as acceptable and
  names 15 minutes as the point to revisit the split.
