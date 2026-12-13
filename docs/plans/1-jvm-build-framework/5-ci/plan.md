# Plan: continuous integration

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#5][i5], "Continuous integration", a sub-issue of
  [#1][i1] ("JVM build framework").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 3, slug `ci` (section 11, row 3; the design in
  [section 6.10](../architecture.md#610-continuous-integration-githubworkflowsciyml); the assumptions A9 and A10 in
  [section 3](../architecture.md#3-assumptions)). What the later units take from this one is in
  [`../consequences.md`](../consequences.md#6-sibling-units), section 6. This unit's research is
  [`research/README.md`](research/README.md), [`research/nested-build-job.md`](research/nested-build-job.md) and
  [`research/set-level-task-names.md`](research/set-level-task-names.md).
- **Branch:** `feat/issue-5-ci`, cut from `main`. This plan document is committed with the work it describes.
- **What this plans:** `.github/workflows/ci.yml` with its three jobs (the build, the API reference, the tests that
  start nested builds), a task at the root project for the name of each test set that starts nested builds, the gating
  test that keeps the workflow in agreement with the build, the ruleset on `main` as a repository setting to apply, and
  how the first hosted run settles assumptions A9 and A10.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT` (`build:`,
  `ci:` and `docs:` changes move no version, R-150).

## 1. Requirements

1. **The workflow.** `.github/workflows/ci.yml` runs three jobs on every push to `main`, every pull request to `main`
   and on demand: `Build (gradlew build)`, `API docs (Dokka)` and `Plugin tests (TestKit)`. No path filter and no
   condition can leave a job out.
2. **Commands name sets, never modules.** The jobs run `./gradlew build`, `./gradlew dokkaGeneratePublicationHtml` and
   `./gradlew integrationTest e2eTest nonfunctionalTest --continue`. A module joins them by declaring its test sets,
   with no edit to the workflow. The command of the third job is valid before any module declares `e2e`: the root
   project has a task for each of the three names.
3. **A JDK 21.** Each job installs a Temurin 21 before the Gradle step. The build downloads no toolchain, and the
   hosted image's default JDK is 25.
4. **Pins and permission.** Every action is pinned to a commit, with its release in a comment on the same line;
   `setup-gradle` stays on its v5 line. The workflow holds `contents: read` and nothing else.
5. **Concurrency.** A newer push to a pull request cancels the run before it; every push to `main` runs to its end.
6. **The agreement test.** A gating test of `build-logic` keeps the job names, the triggers, the commands, the JDK, the
   plugin-test job's limit, the permission and the form of every pin in agreement with the build's own constants.
7. **The ruleset.** The ruleset on `main` that requires the three jobs is a repository setting applied by hand after the
   merge. This plan names it, holds its request body and says how to read it back.
8. **Assumptions A9 and A10.** The first hosted run, which is the pull request's own, settles both before the merge.
   Where one is false, what the architecture's [section 3](../architecture.md#3-assumptions) names for that case is
   done: A9, the plugin-test job is split by test set; A10, this unit lands after `base-plugin`.
9. **The build stays green.** The repository builds with its tests green, and both version lines stay at
   `1.0.0-SNAPSHOT`.
10. **Prose.** The README has this unit's part, and the root `CHANGELOG.md` (the framework line's) has its entry under
    `## [Unreleased]`. `CONTRIBUTING.md` says what the jobs run and what a change to the workflow has to keep.
11. **The landed units' follow-ups that belong here.** A lifecycle task at the root for a set's name; the API
    documentation job's command; the plugin-test job on a JDK 21 runner; whether that job splits the sets or caches the
    TestKit home; the JDK 21 gap of the repository build. Section 13 maps each to where it is met.

Out of scope: [#26][i26] and [#27][i27] (defects in `test-harness`, each with an issue of its own) and every other
follow-up of the landed units.

### How the acceptance criteria of the issue are met

| # | Criterion | Met by |
|---|---|---|
| 1 | `ci.yml` runs the three jobs on every push and pull request to `main`, with commands that name set-level tasks | [5.1](#51-the-workflow), [5.2](#52-the-root-tasks), [6.1](#61-githubworkflowsciyml); the names, triggers and commands tests of [9](#9-test-plan) |
| 2 | Actions pinned by commit; `contents: read` only | [5.1](#51-the-workflow); the pin, `setup-gradle` and permission tests of [9](#9-test-plan) |
| 3 | The agreement test of the job names passes | [5.3](#53-the-gating-tests), [6.2](#62-workflowsgatingtestkt); stage `workflow` |
| 4 | The ruleset is named as a repository setting to apply | [5.5](#55-the-ruleset-on-main), [6.5](#65-outside-the-tree-the-ruleset-on-main), [13](#13-sequencing-and-follow-ups) |
| 5 | A9 and A10 first settled here; the architecture's remedy where one is false | [3](#3-assumptions) (C1, C2), [5.4](#54-the-first-hosted-run-and-the-split), [6.4](#64-the-split-applied-only-if-c1-is-false) |
| 6 | The repository builds with its tests green; both lines at `1.0.0-SNAPSHOT` | stage `verification` in [13](#13-sequencing-and-follow-ups); [11](#11-version-control) |
| 7 | The README has this unit's part; the CHANGELOG has its entry | [5.6](#56-the-prose), [6.3](#63-the-root-script-the-build-script-the-root-files-test-and-the-prose) |

## 2. Current state

**Baseline.** `main` at `753b937` (the merge of #25), with this unit's research committed above it on the branch. There
is no `.github/` folder. Read from GitHub on 2026-12-13: the repository is public, Actions are enabled and allow every
action, no workflow has run, no ruleset exists, `main` has no branch protection, the default token permission of a
workflow is `write`, and merge commits, squash merges and rebase merges are all allowed. The explicit `permissions:`
block below therefore matters, and the ruleset is what makes a merge commit the only method.

**Where the unit plugs in.**

| Place | At `753b937` | What this unit does there |
|---|---|---|
| `build.gradle.kts:1-2`, `:12-25`, `:27-28` | The header comment says the root holds the Dokka aggregate and its plugin classpath; the aggregate; the `check` that depends on `build-logic`'s `check`. | A region of three lazy tasks between the aggregate and `check`; the two comments are reworded. |
| `build-logic/build.gradle.kts:115-125` | `readsRepositoryFiles()` declares the repository files the gating tasks read as inputs (`:117-124`); `gatingTest` and `test` call it. | The workflow folder joins the inputs, so a changed workflow re-runs both tasks. |
| `build-logic/build.gradle.kts:140-144` | The description of `gatingTest`. | Names the workflows. |
| `build-logic/src/test/kotlin/.../gating/buildlogic/RootBuildFilesGatingTest.kt:113-120`, `:22-31` | The test of the root `check`; the class KDoc. | One test after it; the KDoc names the root tasks. |
| `build-logic/src/test/kotlin/.../support/buildlogic/RepositoryFiles.kt:14-30` | `repositoryRoot` and `readRepositoryFile`, which every gating test reads files through. | Used as they are. |
| `RepositoryBuild.kt:15`, `:36`, `:80` | `JDK_TOOLCHAIN` (21), `DOKKA_PUBLICATION_TASK`, `NESTED_BUILD_TIMEOUT` (30 minutes). | The agreement test compares the workflow with each. |
| `TestSet.kt:47` | `TestSet.nestedBuildTaskNames`: `integrationTest`, `e2eTest`, `nonfunctionalTest`. | The agreement test and the root-script test compare with it. |
| `TestKitHomeLock.kt:40-55` | `configureNestedBuildTests` gives the lock, the two system properties and the timeout to the tasks of type `Test` with those three names (`:46-47`). | Nothing. The root tasks are not `Test` tasks, so they get none of it. |
| `test-harness/build.gradle.kts:60`, `:71-78` | Declares the gating, component, deterministic, integration and nonfunctional sets, and takes `build-logic`'s settings, build script and sources as inputs of the two nested-build tasks. | Nothing changes in the module. Editing `build-logic/build.gradle.kts` makes `integrationTest` and `nonfunctionalTest` run again. |
| `gradle.properties:19`, `:22` | The configuration cache on; `org.gradle.java.installations.auto-download=false`. | Nothing. The second is why each job installs a JDK 21. |
| `README.md:25-36`, `CONTRIBUTING.md:20-31`, `:80-82`, `:92`, `CHANGELOG.md:9-26` | The Testing section; the command table, the commit scopes and the versioning line; the `Unreleased` section. | Section 5.6. |
| `architecture.md:235-246` | A dated callout and a tree whose line for `build.gradle.kts` reads "the root: the Dokka aggregate and the plugin classpath, nothing else". | A second dated callout, written with the as-built record. |

**What the landed units built, as this unit meets it.**

- **The build** ([#3][i3], [`consequences.md`](../3-repository-build/consequences.md#4-sibling-units)): the root `build`
  and `check`, whose `check` runs `build-logic`'s; `dokkaGeneratePublicationHtml`, off `check`, which passes with no
  member module (the architecture's A10 holds locally: [#3][i3] and [#4][i4] each ran it with none). `gradlew` is
  committed with mode 100755 and `.gitattributes` keeps its line endings at LF, so a Linux checkout runs it. Gradle
  9.7.1 with the configuration cache on. The toolchain is a JDK 21 (`RepositoryBuild.JDK_TOOLCHAIN`) and the build
  downloads none.
- **The harness** ([#4][i4], [`consequences.md`](../4-test-harness/consequences.md#4-sibling-units)): `test-harness`
  declares `gatingTest`, `componentTest`, `deterministicTest`, `integrationTest` and `nonfunctionalTest`; there is no
  `e2eTest` anywhere. The two that start nested builds are off `check`, run one at a time behind the build service
  `testKitHomeLock`, share one TestKit home at the root's `build/testkit/home`, and end after 30 minutes each.
  A nested build runs on the JVM that runs the test, which Gradle starts on the JDK 21 toolchain. `./gradlew build` runs
  the other three.
- **The TestKit home is empty on a hosted runner.** The Gradle action keeps the `caches` and `notifications` directories
  of the Gradle user home, and the nested builds' own home is not among them
  ([`plugin-testing-harness.md`](../research/plugin-testing-harness.md), claim 18). A run fills it with about 1.1 GB.
- **Run times** ([`final-implementation.md`](../4-test-harness/final-implementation.md#nested-build-run-times)): about
  2 minutes 35 seconds for `integrationTest nonfunctionalTest` from an empty home on a Windows machine, and about 1
  minute 30 seconds with the home filled. Nothing has run on Linux or on a hosted runner.
- **One operating-system branch in the tests.** `ProjectWorkspaceNonFunctionalTest` makes its directory link as a
  junction on Windows and as a symbolic link elsewhere, so only a run on another system reaches the second.

**The precedent.** KotlinBottools' [`ci.yml`][kb-ci] and [`WorkflowsAgreementGatingTest`][kb-test], at commit
`d08368e1ea900371c2d33e8df98bc4c5a1ee988e`. This unit's workflow has the same three-job shape, triggers, limits and
pins. It differs in:

- its commands, which name tasks of the root build; KotlinBottools' third job runs the sets of its `build-logic` alone;
- its concurrency group, the run's id outside a pull request, so a push to `main` is never replaced while it waits;
- a pin's release, in a comment on the pin's own line, where a test can read it;
- `--continue` in the plugin-test job, whose reports are uploaded by paths that name no module.

**Verified facts about the outside world.** Each is read, with its source, in the research; none is re-quoted here.

| Fact | Source |
|---|---|
| `ubuntu-latest` is Ubuntu 26.04 since November 2026. Its default JDK is 25; a JDK 21 is preinstalled as `JAVA_HOME_21_X64`. A public repository's runner has 4 vCPU, 16 GB of memory and 14 GB of disk, which holds the 1.1 GB TestKit home. | [`nested-build-job.md`](research/nested-build-job.md#f7-the-hosted-image-today-established-runner-images-the-job-logs); [`README.md`](research/README.md#moved-since-the-earlier-finding) |
| The four actions and their commits: `actions/checkout` v7.0.1 `3d3c42e5aac5ba805825da76410c181273ba90b1`; `actions/setup-java` v6.3.0 `d1374f8ac74474200d16ef8ecee22c7ae7a51880`; `gradle/actions/setup-gradle` v5.0.2 `0723195856401067f7a2779048b490ace7a47d7c`; `actions/upload-artifact` v7.0.2 `cf430e030ddbb5b0abf93d22962f4752f3646cd9`. The v5 line of `gradle/actions` has no release after v5.0.2; v6.5.0 is the newest. From v6 on, the default caching of `setup-gradle` is a separately licensed component. | [`README.md`](research/README.md#summary) and [what moved since](research/README.md#moved-since-the-earlier-finding); [KotlinBottools' finding][kb-finding] |
| A check's name is its job's name alone. A workflow that a filter leaves out keeps its required checks pending; a job skipped by `if:` reports success; a run started on demand satisfies no required check. A required check has to have succeeded in the past seven days. | [`README.md`](research/README.md#what-the-questions-take-as-given); [holds with a narrower reading](research/README.md#holds-with-a-narrower-reading); [KotlinBottools' finding][kb-finding] |
| In one concurrency group a newly queued run replaces a pending one, so a group named after the branch can drop a push to `main`; the run's id gives every run outside a pull request a group of its own. | [`README.md`](research/README.md#the-workflow-its-required-checks-and-the-ruleset) |
| Dependabot rewrites a pin's version comment only when it stands on the line of the pin. | the same section |
| The ruleset on KotlinBottools' `main`: required jobs by name from GitHub Actions (app id 15368), a branch up to date with `main`, merge commits, no deletion, no force push, no bypass. Rulesets are available to public repositories on the free plan. | the same section; [KotlinBottools' finding][kb-finding] |
| What `setup-gradle` v5.0.2 writes: it restores the Gradle home on every run and saves only from the default branch. | [`nested-build-job.md`](research/nested-build-job.md#f5-what-setup-gradle-v502-saves-and-when-it-writes-established-the-actions-own-documentation-and-source) |
| A Gradle task that overruns its timeout fails as any task does, so a later step with `if: failure()` runs; a job that overruns its own limit is cancelled, and no page promises that a `failure()` step runs then. | [`nested-build-job.md`](research/nested-build-job.md#f8-a-jobs-time-limit-against-a-tasks-established-githubs-and-gradles-documentation-one-point-not-observed); [`README.md`](research/README.md#holds-with-a-narrower-reading) |
| Gradle runs a task name given without a path in every project that has it, and fails only when none does; a root task of the name makes it valid. An option that only test tasks have fails on the bare name once the root has a task of that name. Root tasks that read the modules fail under isolated projects. | [`set-level-task-names.md`](research/set-level-task-names.md#f1-a-bare-task-name-selects-the-task-in-every-project-below-the-current-one-established-gradle-docs-and-source); [F12](research/set-level-task-names.md#f12-with-a-root-task-of-the-sets-name-an-option-that-only-test-tasks-have-fails-on-that-name-gradles-source-and-probe); [`README.md`](research/README.md#the-probe) |
| A comparable suite in one job on `ubuntu-latest`: eight of nine KotlinBottools runs passed in 7 minutes 55 seconds to 11 minutes 50 seconds; this repository's sets are estimated at 3.5 to 11 minutes, most likely 5 to 8. | [`nested-build-job.md`](research/nested-build-job.md#f4-a-range-for-this-repositorys-suite-on-the-same-runner-estimate-arithmetic-shown); [`README.md`](research/README.md#the-plugin-test-job) |

## 3. Assumptions

The architecture's A9 and A10 are this unit's to settle. The labels below are this plan's own.

| # | Assumption | How it is settled | If it is false |
|---|---|---|---|
| C1 | The architecture's A9: one job runs every nested-build test set in acceptable time on a hosted runner. "Acceptable" is under 15 minutes for the job: room above the research's slowest estimate, 11 minutes, for a slow runner. | The `Plugin tests (TestKit)` job of the pull request's first run passes in under 15 minutes. The `acceptance` unit ([#12][i12]) measures it again with every module's sets in the job. | The job takes 15 minutes or more, or its 60-minute limit cancels it. It is split by test set, on this branch, before the merge ([5.4](#54-the-first-hosted-run-and-the-split), [6.4](#64-the-split-applied-only-if-c1-is-false)). The three required names stay, so the ruleset does not change. |
| C2 | The architecture's A10: the root Dokka aggregate runs with no member module. | `API docs (Dokka)` passes in the pull request's first run. It already passes locally: [#3][i3] and [#4][i4] each ran the task with no module in the aggregate. | This unit lands after `base-plugin` ([#6][i6]), as the architecture says. Its branch waits, and the workflow is unchanged. |
| C3 | GitHub accepts the workflow file, and the build and every test pass on Linux. No parser or schema check is on the test classpath, and nothing has run on Linux. | The pull request's first run starts and its three jobs pass. An invalid file shows as a workflow-file error with no jobs. | The fault is fixed on this branch before the merge, whichever unit wrote the code, in a commit of its own typed and scoped for what it fixes. No job is left out to get past a failure. |

## 4. Non-goals

- **A release workflow.** A release goes through the organization's release process, as the architecture's
  [section 4](../architecture.md#4-non-goals) says.
- **Automatic moves of the action pins.** They move by hand, as CONTRIBUTING says. The `.github/dependabot.yml` of the
  architecture's F10 comes after the first release and moves the pinned release of the framework, nothing else.
- **A secret scan** workflow, as KotlinBottools has.
- **Windows or macOS jobs.** Every job runs on one Linux runner.
- **`pages.yml`** and the Pages source: [#13][i13].
- **Applying the ruleset** as part of the tree's change. It is a repository setting, applied by hand after the merge
  ([5.5](#55-the-ruleset-on-main)).
- **The repository's merge settings and its default token permission.** The workflow's own `permissions:` block makes
  the second irrelevant to it; the ruleset makes the first irrelevant to `main`.
- **A cache of the TestKit home**, or Gradle's read-only dependency cache ([5.1](#51-the-workflow)).
- **[#26][i26] and [#27][i27]**, defects in `test-harness` with issues of their own, and every other follow-up of the
  landed units.

## 5. Design

```mermaid
flowchart LR
    A["Implementation on the branch,<br/>local runs of the three commands"] --> B["Pull request opened:<br/>the first hosted run"]
    B --> C{"Three jobs pass,<br/>plugin tests under 15 minutes?"}
    C -->|"a failure on Linux"| F["Fix on the branch"] --> B
    C -->|"plugin tests too slow"| S["Split the plugin-test job"] --> B
    C -->|"yes"| M["Merge"]
    M --> R["Run on main:<br/>each job succeeds"]
    R --> RS["Apply the ruleset, read it back"]
```

### 5.1 The workflow

[`ci.yml`](#61-githubworkflowsciyml) is the whole workflow. Its shape:

| Job id | Name (the required check) | Command | Limit | Uploads on failure |
|---|---|---|---|---|
| `build` | `Build (gradlew build)` | `./gradlew build --stacktrace` | 30 minutes | `build-reports`: `build/reports/` and `*/build/reports/` |
| `docs` | `API docs (Dokka)` | `./gradlew dokkaGeneratePublicationHtml --stacktrace` | 30 minutes | nothing |
| `plugin-tests` | `Plugin tests (TestKit)` | `./gradlew integrationTest e2eTest nonfunctionalTest --continue --stacktrace` | 60 minutes | `plugin-test-reports`: `*/build/reports/tests/` and `*/build/test-results/` |

- **Triggers.** A push to `main`, a pull request to `main`, and `workflow_dispatch`. A run on demand satisfies no
  required check, and works only once the file is on `main`. The triggers have no path filter and no job has a
  condition: a workflow that a filter leaves out keeps its required checks pending, and a job skipped by `if:` reports
  success. The one `if:` in the file is `failure()` on the two upload steps.
- **Concurrency.** The group is `ci-${{ github.event.pull_request.number || github.run_id }}` with
  `cancel-in-progress: true`. A newer push to a pull request cancels its older run. Every other run is alone in its
  group, so a push to `main` is never replaced while it waits.
- **The JDK.** `actions/setup-java` installs a Temurin 21 before the Gradle step in each job and exports it as
  `JAVA_HOME`. Gradle then runs on it, and prefers the JVM it runs on to any other installation when it looks for the
  toolchain's JDK ([`nested-build-jdk.md`](../4-test-harness/research/nested-build-jdk.md), F3). The build downloads no
  toolchain (`org.gradle.java.installations.auto-download=false`) and the image's default JDK is 25, so without the step
  the build would depend on Gradle finding the image's own JDK 21, which nothing here establishes.
- **The pins.** Each action is at a commit, with the release in a comment on the same line: Dependabot rewrites a
  comment only there. `setup-gradle` stays on its v5 line. Nothing moves the pins automatically: CONTRIBUTING says how
  to move one by hand.
- **Permissions.** `contents: read`, at the workflow's top, and no job has a block of its own. The checkout sets
  `persist-credentials: false`, so no later step holds the token. Uploading an artifact needs no further permission. No
  job uses a secret. A pull request from a fork runs the same jobs with a read-only token.
- **One plugin-test job, no cache of the TestKit home.** One job is enough while it ends within 15 minutes. A job for
  each set costs three checkouts, compilations and empty homes, and one more job to gather their results under the
  required name. A cache would save about what it costs, and a restored home lets a run pass that an empty one fails
  ([research](research/README.md#the-plugin-test-job)).
- **`--continue`.** Every set reports whatever another's outcome. The hosted run is the repository's only run on Linux,
  and without the flag the first failing set hides the others.
- **The 60 minutes.** A task that starts nested builds ends itself after 30, so one hung set fails its own task, whose
  message names the set, and the upload step still runs. The job's limit holds that set and the rest of the job. A sum
  of task limits is no bound, because each module that declares a set adds one.
- **Reports.** On failure the build and plugin-test jobs upload their reports, by paths that name no module: `*` stands
  for one directory level, so `*/build/reports/` reaches every module and `build-logic`. The two artifacts' names are
  distinct within a run. An upload with no matching file only warns.
- **Runner label.** `ubuntu-latest`, as KotlinBottools does. A move of the label to a newer image changes the operating
  system under the suite ([10](#10-risks-and-edge-cases)).

### 5.2 The root tasks

The root build script registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, lazily, in the group
`verification`, each with a description and one action that prints one line. They exist because the third job's command
names `e2eTest`, which no module declares yet, and Gradle fails a name that no project has with "Task 'e2eTest' not
found in root project". A task of the name at the root makes it valid.

| Command at the root | Tasks selected |
|---|---|
| `./gradlew integrationTest e2eTest nonfunctionalTest` | `:integrationTest`, `:test-harness:integrationTest`, `:e2eTest`, `:nonfunctionalTest`, `:test-harness:nonfunctionalTest` |
| `./gradlew e2eTest` | `:e2eTest` alone: it passes and prints the line |
| `./gradlew :test-harness:integrationTest --tests "*NestedBuildSmokeIntegrationTest"` | the module's task alone, with its filter |
| `./gradlew check` | none of the three |

The first command is stored in the configuration cache and reused with no warning, also with isolated projects on
([the probe](research/README.md#the-probe)).

- **The names** are those of `TestSet.nestedBuildTaskNames`. `build-logic`'s classes are not on the root script's
  classpath, so the script lists the three names and `RootBuildFilesGatingTest` compares the list with the enum.
- **They are not `Test` tasks.** `configureNestedBuildTests` gives its lock, timeout and TestKit properties to tasks of
  type `Test` with those names (`TestKitHomeLock.kt:46-47`), so the root tasks get none, and `check` does not run them.
  The modules' own tasks keep their lock, timeout and reports.
- **The action prints one line**: "`<set>Test` runs in each module that declares the set: `./gradlew help --task
  <set>Test` lists them." Without an action the task shows as `UP-TO-DATE`, which reads as a check that passed. A root
  task cannot learn that no module has the set: reading other projects' tasks fails under isolated projects.
- **Only these three sets get one.** The other three run inside `test` and `check`, and a module declares them today.
- **What changes for someone at the root.** An option that only test tasks have (`--tests`, `--fail-fast`) fails on the
  bare name of these three sets with "Unknown command-line option '--tests'", because Gradle applies an option to every
  selected task, and the root's task does not know it. The module's path takes it. Without the root tasks the bare name
  with a filter would fail as soon as a second module declares the set, so the root tasks only bring that day forward.
  CONTRIBUTING says so.
- **Not used.** A convention of `build-logic` at the root: a sixth convention, and `build-logic`'s whole plugin
  classpath on the root's, to spare a list of three names that a test guards. One aggregating root task: it fails under
  isolated projects. A root task of type `Test`: a terminal's default console prints nothing for it, so a set no module
  declares looks tested. Naming only the sets a module declares: the workflow would change with each set a module adds.
  See [`set-level-task-names.md`](research/set-level-task-names.md).

### 5.3 The gating tests

`WorkflowsGatingTest` ([6.2](#62-workflowsgatingtestkt)) is the agreement test. It is in the gating set, in
`build-logic`, beside `RootBuildFilesGatingTest`, and it reads `ci.yml` by its indentation (two spaces a level): no YAML
parser is on the test classpath. The names of the three jobs are written out in it, because it cannot read the ruleset
on GitHub, which holds them too.

| Test | Rule |
|---|---|
| names | The jobs' names, in order, are the three the ruleset requires. |
| triggers | The `on:` block is exactly a push to `main`, a pull request to `main` and `workflow_dispatch`: a filter would be one more line. |
| conditions | The only `if:` lines are `failure()` on a step, and `continue-on-error` appears nowhere. Either would let a required check report success for a command that did not run or did not pass. |
| commands | The tasks named by the three commands, without options, are `build`, `RepositoryBuild.DOKKA_PUBLICATION_TASK` and `TestSet.nestedBuildTaskNames`: no module path and no further task. |
| JDK | Each job installs `RepositoryBuild.JDK_TOOLCHAIN`. |
| limit | The plugin-test job's limit is at least twice `RepositoryBuild.NESTED_BUILD_TIMEOUT`. |
| permission | `contents: read` is the workflow's only permission, and no job has a block. |
| pins | In every file of `.github/workflows/`, each `uses:` has the form `owner/repository[/path]@<40 hexadecimal digits> # vX.Y.Z`. |
| `setup-gradle` | Every `setup-gradle` release is a v5 one. |

The pin test reads every workflow file, so `pages.yml`'s actions are checked as soon as it exists; the permission,
trigger, name and command tests read `ci.yml` alone. `build-logic`'s `readsRepositoryFiles` declares
`../.github/workflows` as an input of `gatingTest` and `test`, so a changed workflow runs them again. The root-script
test of `RootBuildFilesGatingTest` reads the list of names out of `build.gradle.kts` and compares it with
`TestSet.nestedBuildTaskNames`. Both classes read text and start no build.

### 5.4 The first hosted run and the split

A hosted run exists only once the branch is pushed and its pull request is open, which is the landing. So the local runs
show that the three commands pass, and the pull request's first run settles the assumptions before the merge:

- **C1 (A9)** holds when `Plugin tests (TestKit)` passes in under 15 minutes. The time is the job's, from the run's
  summary.
- **C2 (A10)** holds when `API docs (Dokka)` passes.
- **C3** holds when the run starts and the three jobs pass. Otherwise the fault is fixed on this branch and the run
  repeats.
- **If C1 is false**, the job is split by test set on this branch before the merge, with the patch of
  [6.4](#64-the-split-applied-only-if-c1-is-false). A matrix runs one job for each set, and a job that needs them all
  keeps the name `Plugin tests (TestKit)`, so the required names stay three and the ruleset does not change. That job
  runs `if: always()` and fails unless every set passed, because a skipped job reports success.
- **If C2 is false**, this unit lands after `base-plugin`, with the workflow unchanged.

**What is left to record afterwards.** The run is later than the documents that land with it, so none of them waits for
it:

- The link of the run, the three jobs' times (`gh run view <id> --json jobs`) and the outcomes of C1 and C2 go into the
  issue's resolution comment.
- A split or a fix changes what was built, so the as-built record gains it in the same push.
- The `acceptance` unit ([#12][i12]) measures C1 again, with every module's sets in the job.

### 5.5 The ruleset on `main`

A repository setting, applied by hand after the merge, once the three jobs have each succeeded in the run of the push to
`main`. GitHub asks that a required check has succeeded in the past seven days, and does not say whether that binds a
ruleset made through its API. Made after that run, the ruleset meets it in either case.

- **The body** is in [6.5](#65-outside-the-tree-the-ruleset-on-main): KotlinBottools' ruleset with this repository's
  three names. 15368 is the GitHub Actions app.
- **Apply:** `gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/rulesets --input <the body in a file>`.
- **Read back:** `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework/rulesets/<id>` (no bypass actor), and
  `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework/rules/branches/main` (four rules; exactly the three
  contexts; strict; merge commits alone). The pull request rule also shows
  `require_extra_approval_for_unattributed_changes`, which the body does not set: GitHub turns it on by default, and
  KotlinBottools' ruleset reads back with it `true`. It asks for one more approval on a pull request that Copilot opens
  with no person behind it, and [has no effect while the ruleset requires no approval][gh-extra-approval]. So
  `required_approving_review_count` has to read back as `0`, and then either value of the setting is right.
- **What it brings:** no direct push, force push or deletion of `main`; a pull request with no required review; the
  three checks on a branch that is up to date with `main`; merge commits only, which is the organization's contributing
  guide as a setting.
- Until it is applied the jobs run and gate nothing.

### 5.6 The prose

- **README.** The Testing section's command gains `e2eTest`, and a new section **Continuous integration** between
  Testing and Documentation says what the workflow runs and points at CONTRIBUTING. The Documentation section stays as
  it is: the board tooling maintains it.
- **CONTRIBUTING.** The nested-build row of the command table names the three sets; a paragraph says the root has a task
  for each, runs nothing itself and takes no test filter, with the module-path form of a filtered run; a section
  **Continuous integration** has a table of the three jobs, and bullets on the names as a contract outside the tree, on
  a module joining the jobs with no edit, on the pins and how to move one, and on the uploaded reports. The commit
  scopes gain `ci`, and the versioning line names `ci:` beside `build:`.
- **CHANGELOG.** One entry under `## [Unreleased]`, `### Added`, of the root file: the framework line's.

The parent architecture gets one dated callout [with the as-built record](#with-the-as-built-record).

### 5.7 Error handling, mutability and concurrency

- **Errors.** No code here has an expected failure to hand on, so there is no `Result` (R-29). The root tasks' action
  only logs. A broken rule fails its test by an assertion. A missing `ci.yml` makes `readRepositoryFile` throw, since
  the file is part of the tree. A missing workflow folder gives no files, and the pin test fails on the empty list.
- **Mutability.** Every value is a `val`, and every list and set is read-only.
- **Concurrency.** None in the code. The workflow's three jobs do not depend on each other, and its concurrency group is
  described in [5.1](#51-the-workflow).

## 6. File-by-file changes

Paths are relative to the repository root. The tables name each change; the code is in 6.1 to 6.5. The one log event
is in [7](#7-logging-events).

### Stage `set-tasks`

| File | Change |
|---|---|
| `build.gradle.kts` | A region "the test sets that start nested builds" between the Dokka aggregate and the `check` line (after `:25`): `listOf("integrationTest", "e2eTest", "nonfunctionalTest").forEach { setTask -> tasks.register(setTask) { ... } }`, in the group `verification`, with the description and the `doLast` that logs one lifecycle line. The header comment (`:1-2`) names the tasks, and the comment above `check` (`:27`) says the tasks are not on `check`. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt` | The import of `TestSet`; the test `the root script has a task for each set that starts nested builds` after `:120`; the class KDoc names the tasks. The test reads the script's list by a regular expression and compares it as a set with `TestSet.nestedBuildTaskNames`. |

### Stage `workflow`

| File | Change |
|---|---|
| `.github/workflows/ci.yml` (new) | [6.1](#61-githubworkflowsciyml). The comments carry the why: the names are the ruleset's, no filter or condition, the concurrency group, the JDK, the pins and `setup-gradle`'s v5 line, the limits. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt` (new) | [6.2](#62-workflowsgatingtestkt). Nine tests. Its class KDoc begins "Gating tests -", as the others do. |
| `build-logic/build.gradle.kts` | `fileTree("../.github/workflows")` in `readsRepositoryFiles()`'s inputs (after `:123`); the description of `gatingTest` (`:141-143`) names the workflows. A `fileTree` of a missing folder is empty, as `../docs/brand` already is in the nested samples that copy this script and do not copy it. |

### Stage `prose`

| File | Change |
|---|---|
| `README.md` | The Testing command; the section **Continuous integration**. |
| `CONTRIBUTING.md` | The command-table row; the root-tasks paragraph; the section **Continuous integration**; the commit scopes; the versioning line. |
| `CHANGELOG.md` | The entry under `## [Unreleased]`, `### Added`. |

### With the as-built record

`docs/plans/1-jvm-build-framework/architecture.md` gains a callout in section 5, under the one that is there, dated the
day it is written. It supersedes the tree's comment on `build.gradle.kts`, which stays as it is:

```markdown
> **Corrected <date> (#5 as built):** the root `build.gradle.kts` also registers a task for each of the three test
> sets that start nested builds (`integrationTest`, `e2eTest`, `nonfunctionalTest`), so a command at the root can name a
> set before any module declares it. See [`5-ci/final-implementation.md`](5-ci/final-implementation.md).
```

### 6.1 `.github/workflows/ci.yml`

```yaml
name: CI

# The names of the three jobs are the checks that the ruleset on main requires. The ruleset is a repository setting
# outside the tree, so rename a job only together with it. The triggers have no path filter and no job has an `if:`,
# because a workflow that a filter skips leaves its required checks pending, and a job that an `if:` skips reports
# success.
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch: # a run of any branch that has no pull request yet; it satisfies no required check

# A newer push to a pull request cancels the run before it. Any other run is alone in its group, so every push to main
# runs to its end.
concurrency:
  group: ci-${{ github.event.pull_request.number || github.run_id }}
  cancel-in-progress: true

permissions:
  contents: read

# Every action is pinned to the commit of the release named beside it. setup-gradle stays on its v5 line: from v6 on,
# its default caching is a separately licensed component.
jobs:
  build:
    name: Build (gradlew build)
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      # The build downloads no toolchain, and the image's default JDK is not a 21.
      - uses: actions/setup-java@d1374f8ac74474200d16ef8ecee22c7ae7a51880 # v6.3.0
        with:
          distribution: temurin
          java-version: "21"
      - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
      - run: ./gradlew build --stacktrace
      - if: failure()
        uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
        with:
          name: build-reports
          path: |
            build/reports/
            */build/reports/

  docs:
    name: API docs (Dokka)
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-java@d1374f8ac74474200d16ef8ecee22c7ae7a51880 # v6.3.0
        with:
          distribution: temurin
          java-version: "21"
      - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
      - run: ./gradlew dokkaGeneratePublicationHtml --stacktrace

  plugin-tests:
    name: Plugin tests (TestKit)
    runs-on: ubuntu-latest
    # A task that starts nested builds ends itself after 30 minutes. Twice that holds one such task and the rest of the
    # job, so a nested build that hangs fails its own task, and the reports below are still uploaded.
    timeout-minutes: 60
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-java@d1374f8ac74474200d16ef8ecee22c7ae7a51880 # v6.3.0
        with:
          distribution: temurin
          java-version: "21"
      - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
      # Every test set that starts nested builds, by its task's name and never by a module's path, so a module joins by
      # declaring the set. With --continue each set reports, whatever the outcome of another.
      - run: ./gradlew integrationTest e2eTest nonfunctionalTest --continue --stacktrace
      - if: failure()
        uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
        with:
          name: plugin-test-reports
          path: |
            */build/reports/tests/
            */build/test-results/
```

### 6.2 `WorkflowsGatingTest.kt`

The whole of `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt`:

```kotlin
package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.time.Duration
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the workflows. The three jobs of `ci.yml` have the names that the ruleset on `main` requires, and no
 * filter or condition can skip one. Their commands are the root `build`, the API reference and every test set that
 * starts nested builds, by the tasks' names and never by a module's path. Each job installs the toolchain's JDK, the
 * plugin-test job may last twice as long as one nested-build task, and `contents: read` is the only permission. In
 * every workflow file each action is pinned to a commit, with its release beside it, and `setup-gradle` is at a v5
 * release.
 *
 * No YAML parser is on the test classpath: the files are read by their indentation, two spaces a level.
 */
class WorkflowsGatingTest {

    private val ci: String = readRepositoryFile(".github/workflows/ci.yml").replace("\r", "")

    // What the one group of a pattern matches in ci.yml, in the file's order: one value for each job. The patterns tell
    // the levels apart by their indentation: a job's own keys have four spaces, its steps six, an action's inputs ten.
    private fun inEachJob(pattern: Regex): List<String> = pattern.findAll(ci).map { it.groupValues[1] }.toList()

    // The `uses:` entries of every workflow file, each with the comment that follows it.
    private val uses: List<String> = repositoryRoot.resolve(".github/workflows").listFiles().orEmpty()
        .flatMap { it.readLines() }.map { it.trim().removePrefix("- ") }.filter { it.startsWith("uses:") }

    @JUnitTest
    fun `the CI jobs have the names the ruleset on main requires`() {
        assertEquals(
            listOf("Build (gradlew build)", "API docs (Dokka)", "Plugin tests (TestKit)"),
            //language=RegExp
            inEachJob(Regex("""(?m)^ {4}name: (.+)$""")),
        )
    }

    @JUnitTest
    fun `the CI workflow runs on every push and pull request to main`() {
        // A filter on paths, branches or event types would be one more line here.
        assertEquals(
            listOf("push:", "branches: [main]", "pull_request:", "branches: [main]", "workflow_dispatch:"),
            ci.substringAfter("\non:\n").substringBefore("\n\n").lines().map { it.substringBefore(" #").trim() },
        )
    }

    @JUnitTest
    fun `no CI job or command has a condition or continues on an error`() {
        // Either would let a required check report success for a command that did not run or did not pass. The one
        // condition in the file is that of the steps that upload reports.
        assertEquals(
            setOf("      - if: failure()"),
            ci.lines().filter { it.trimStart(' ', '-').startsWith("if:") }.toSet(),
        )
        assertFalse("continue-on-error:" in ci)
    }

    @JUnitTest
    fun `the CI commands name the build, the API reference and every set that starts nested builds`() {
        //language=RegExp
        val commands = inEachJob(Regex("""(?m)^ {6}- run: \./gradlew (.+)$"""))

        assertEquals(
            listOf(setOf("build"), setOf(RepositoryBuild.DOKKA_PUBLICATION_TASK), TestSet.nestedBuildTaskNames),
            // The task names of each command: its words without the options.
            commands.map { command -> command.split(" ").filterNot { it.startsWith("--") }.toSet() },
        )
    }

    @JUnitTest
    fun `every CI job installs the toolchain's JDK`() {
        assertEquals(
            List(3) { RepositoryBuild.JDK_TOOLCHAIN.toString() },
            //language=RegExp
            inEachJob(Regex("""(?m)^ {10}java-version: "(.+)"$""")),
        )
    }

    @JUnitTest
    fun `the plugin-test job may last twice as long as one nested-build task`() {
        //language=RegExp
        val limit = Duration.ofMinutes(inEachJob(Regex("""(?m)^ {4}timeout-minutes: (\d+)$""")).last().toLong())

        assertTrue(limit >= RepositoryBuild.NESTED_BUILD_TIMEOUT.multipliedBy(2), "the job's limit is $limit")
    }

    @JUnitTest
    fun `contents read is the only permission of the CI workflow`() {
        assertTrue("\npermissions:\n  contents: read\n\n" in ci)
        // No job has a permissions block of its own.
        //language=RegExp
        assertEquals(1, Regex("""(?m)^\s*permissions:""").findAll(ci).count())
    }

    @JUnitTest
    fun `every action of every workflow is pinned to a commit with its release beside it`() {
        // The owner, the repository and a path inside it, then the commit's 40 hexadecimal digits and the release.
        //language=RegExp
        val pinned = Regex("""uses: [\w.-]+/[\w./-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+""")

        assertTrue(uses.isNotEmpty())
        assertEquals(emptyList(), uses.filterNot { pinned.matches(it) })
    }

    @JUnitTest
    fun `setup-gradle is at a v5 release`() {
        // From v6 on, the action's default caching is a separately licensed component.
        val releases = uses.filter { "/setup-gradle@" in it }.map { it.substringAfter("# ") }

        assertTrue(releases.isNotEmpty() && releases.all { it.startsWith("v5.") }, "$releases")
    }
}
```

### 6.3 The root script, the build script, the root-files test and the prose

Every other change, as one patch against the baseline, which `git apply` takes at the repository root. It holds the root
script, `build-logic/build.gradle.kts`, `RootBuildFilesGatingTest.kt`, `README.md`, `CONTRIBUTING.md` and
`CHANGELOG.md`:

```diff
--- a/build.gradle.kts
+++ b/build.gradle.kts
@@ -1,5 +1,6 @@
 // The root project has no source. It holds the project-wide API reference, one Dokka aggregate over the published
-// Kotlin modules, and the plugin classpath that aggregate needs; its check also runs build-logic's.
+// Kotlin modules, the plugin classpath that aggregate needs, and a task for each test set that starts nested builds.
+// Its check also runs build-logic's.
 
 plugins {
     base
@@ -24,5 +25,22 @@
 }
 //endregion
 
-// The root check runs build-logic's tests. dokkaGeneratePublicationHtml is not on check.
+//region the test sets that start nested builds
+// Gradle runs a task name given without a path in every project that has the task, and fails when none has. These tasks
+// keep each set's name valid while no module declares the set; a module that declares it runs its own task. The names
+// are those of build-logic's TestSet, which is not on this script's classpath: RootBuildFilesGatingTest compares them.
+listOf("integrationTest", "e2eTest", "nonfunctionalTest").forEach { setTask ->
+    tasks.register(setTask) {
+        group = "verification"
+        description = "Runs $setTask in each module that declares the set. The root project has no tests of its own."
+        doLast {
+            logger.lifecycle(
+                "$setTask runs in each module that declares the set: ./gradlew help --task $setTask lists them.",
+            )
+        }
+    }
+}
+//endregion
+
+// The root check runs build-logic's tests. dokkaGeneratePublicationHtml and the tasks above are not on check.
 tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":check")) }
--- a/build-logic/build.gradle.kts
+++ b/build-logic/build.gradle.kts
@@ -121,6 +121,7 @@
         fileTree("src/main/kotlin") { include("*.gradle.kts") },
         fileTree("../docs/brand"),
         fileTree("../docs/dokka/styles"),
+        fileTree("../.github/workflows"),
     ).withPropertyName("repositoryFiles").withPathSensitivity(PathSensitivity.RELATIVE)
 }
 
@@ -139,8 +140,8 @@
 
 registerBuildLogicTestSetTask(
     "gating",
-    "Gating - build-logic's pre-commit checks of the catalogs, the root files, the convention ids, the branding, " +
-        "the test JVMs' environment and the conventions applied together.",
+    "Gating - build-logic's pre-commit checks of the catalogs, the root files, the workflows, the convention ids, " +
+        "the branding, the test JVMs' environment and the conventions applied together.",
 ).configure { readsRepositoryFiles() }
 registerBuildLogicTestSetTask(
     "component",
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
@@ -2,6 +2,7 @@
 
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
+import com.spartanlabs.buildlogic.TestSet
 import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
 //endregion
 
@@ -23,11 +24,11 @@
  * Gating tests - the root files: `gradle.properties` declares the group, the two version lines and the build's
  * switches; the wrapper names Gradle 9.7.1 with a checksum; the root settings include build-logic alone as a build and
  * test-harness alone as a project, name the root project, never name the Gradle Plugin Portal and resolve from Maven
- * Central alone, failing on a project repository;
- * the root script's `check` runs build-logic's and its Dokka aggregate has the repository's name, no module version,
- * `failOnWarning`, the organization's theme and footer; the root settings import `buildLibs`, and build-logic's both
- * catalog files; `.gitignore` keeps the `build` directories under `src/main` and `src/test`; `.gitattributes` keeps
- * `gradlew` at LF, batch files at CRLF and the jar binary.
+ * Central alone, failing on a project repository; the root script's `check` runs build-logic's, its Dokka aggregate has
+ * the repository's name, no module version, `failOnWarning`, the organization's theme and footer, and it has a task for
+ * each test set that starts nested builds; the root settings import `buildLibs`, and build-logic's both catalog files;
+ * `.gitignore` keeps the `build` directories under `src/main` and `src/test`; `.gitattributes` keeps `gradlew` at LF,
+ * batch files at CRLF and the jar binary.
  */
 class RootBuildFilesGatingTest {
 
@@ -120,6 +121,16 @@
     }
 
     @JUnitTest
+    fun `the root script has a task for each set that starts nested builds`() {
+        // The names of the list whose items are registered as tasks.
+        //language=RegExp
+        val names = Regex("""listOf\(([^)]+)\)\.forEach \{ setTask ->\s+tasks\.register\(setTask\)""")
+            .find(readRepositoryFile("build.gradle.kts"))?.groupValues?.get(1).orEmpty()
+
+        assertEquals(TestSet.nestedBuildTaskNames, names.split(", ").map { it.trim('"') }.toSet())
+    }
+
+    @JUnitTest
     fun `the root Dokka aggregate has the repository's name, no module version, failOnWarning, the theme and the footer`() {
         val build = readRepositoryFile("build.gradle.kts")
 
--- a/README.md
+++ b/README.md
@@ -28,13 +28,19 @@
 build and read what it produced. It is never published. The tests that start nested builds are not part of
 `./gradlew build`:
 
-    ./gradlew integrationTest nonfunctionalTest
+    ./gradlew integrationTest e2eTest nonfunctionalTest
 
 runs them. The first run downloads what the nested builds need, about 1 GB, into `build/testkit/home`, so it needs the
 network; on a fast connection it takes two to three minutes. A nested build runs on the JVM that runs the test, which
 Gradle starts on the JDK 21 toolchain; started from an IDE on another JDK, the test fails with Gradle's "no matching
 toolchains" message.
 
+## Continuous integration
+
+`.github/workflows/ci.yml` runs the build, the API reference and the tests that start nested builds on every push and
+pull request to `main`. [`CONTRIBUTING.md`](CONTRIBUTING.md#continuous-integration) says what each job runs and what a
+change to the workflow has to keep.
+
 ## Documentation
 
 - State boards: [`docs/dashboards/`](docs/dashboards/index.html) shows the repository's systems as built at a named commit, with planned systems drawn dashed.
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -23,13 +23,40 @@
 | `./gradlew :build-logic:check` | `build-logic`'s own tests: its gating, component and deterministic sets |
 | `./gradlew dokkaGeneratePublicationHtml` | the API reference, aggregated at the root; not part of `check` |
 | `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it |
-| `./gradlew integrationTest nonfunctionalTest` | the sets that start nested builds, in `test-harness`; not on `check`; the first run downloads about 1 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes two to three minutes on a fast connection |
+| `./gradlew integrationTest e2eTest nonfunctionalTest` | the sets that start nested builds, in each module that declares one; not on `check`; the first run downloads about 1 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes two to three minutes on a fast connection |
 | `./gradlew :test-harness:test` | the harness's own gating, component and deterministic tests, which `build` also runs |
 
+The root project has a task for each of the three sets that start nested builds. It runs nothing itself: it keeps the
+set's name valid while no module declares the set. It also takes no test filter, so a filtered run names the module's
+task:
+
+    ./gradlew :test-harness:integrationTest --tests "*NestedBuildSmokeIntegrationTest"
+
 A test that starts a nested build runs it on the JVM that runs the test. Gradle starts that JVM on the JDK 21 toolchain,
 so under Gradle it is always a JDK 21. Started from an IDE on another JDK, the nested build fails with Gradle's "no
 matching toolchains" message: run these tests through Gradle, or select a JDK 21 for the IDE's test run.
 
+## Continuous integration
+
+`.github/workflows/ci.yml` runs three jobs on every push and pull request to `main`, each on a fresh Linux runner with
+a JDK 21:
+
+| Job | Runs |
+|---|---|
+| `Build (gradlew build)` | `./gradlew build` |
+| `API docs (Dokka)` | `./gradlew dokkaGeneratePublicationHtml` |
+| `Plugin tests (TestKit)` | `./gradlew integrationTest e2eTest nonfunctionalTest` |
+
+- **The jobs' names are a contract.** They are the checks that a ruleset on `main` requires. The ruleset is a repository
+  setting, set by hand outside this tree, so a job is renamed only together with it. `build-logic`'s
+  `WorkflowsGatingTest` checks the names, the commands and that every action is pinned.
+- **A module joins the jobs without a change to the workflow**: the commands name no module, and Gradle runs a named
+  task in every module that has it.
+- **Every action is pinned** to the commit of a release, with the release in a comment on the same line. To move a pin,
+  read the release's commit with `gh api repos/<owner>/<repository>/commits/<tag> --jq .sha` and change both.
+  `setup-gradle` stays on its v5 line: from v6 on, its default caching is a separately licensed component.
+- **A failed build or plugin-test job uploads its reports** as an artifact of the run.
+
 ## `build-logic`
 
 The included `build-logic` build holds this repository's own conventions. It is never published. Each convention is a
@@ -79,7 +106,7 @@
 
 ## Commit scopes
 
-`build` and `docs`, `test-harness` and `build-logic`, and the scopes the other modules add as they arrive.
+`build`, `ci` and `docs`, `test-harness` and `build-logic`, and the scopes the other modules add as they arrive.
 
 ## Versioning
 
@@ -89,4 +116,4 @@
   recorded in `markers-core/CHANGELOG.md`, which arrives with the markers module, and the root `CHANGELOG.md` names each
   markers release in one line.
 - Every build is `1.0.0-SNAPSHOT` until the framework's first release, which moves both entries to `1.0.0`.
-- A `build:` change moves no version.
+- A `build:` or `ci:` change moves no version.
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -24,3 +24,7 @@
   sample in its workspace and of a workspace's deletion, the file repositories as the only source of the groups they
   list, and the refusal of a repository declared in a project), a smoke test of a nested build on Gradle 9.7.1 with the
   JDK 21 toolchain, and nested-build tests of `build-logic`'s conventions.
+- Continuous integration: `.github/workflows/ci.yml` runs the build, the API reference and the tests that start nested
+  builds on every push and pull request to `main`; the root project has a task for each test set that starts nested
+  builds, so a command can name a set that no module declares; a gating test checks the jobs' names, their commands and
+  that every action is pinned.
```

### 6.4 The split, applied only if C1 is false

If the plugin-test job takes 15 minutes or more, or its limit cancels it, this patch is applied. It is written against
the files as they are built, whose comments are not word for word those of [6.1](#61-githubworkflowsciyml) and
[6.2](#62-workflowsgatingtestkt) ([`final-implementation.md`](final-implementation.md#deviations), deviation 3). It
changes the workflow, its gating test with that test's comments, and `CONTRIBUTING.md`; `README.md` and `CHANGELOG.md`
read true either way, since they name the tests and not the shape of the job:

```diff
--- a/.github/workflows/ci.yml
+++ b/.github/workflows/ci.yml
@@ -1,9 +1,9 @@
 name: CI
 
-# The names of the three jobs are the checks that the ruleset on main requires. The ruleset is a repository setting
-# outside the tree, so rename a job only together with it. The triggers have no path filter and no job has an `if:`,
-# because a workflow that a filter skips leaves its required checks pending, and a job that an `if:` skips reports
-# success.
+# The names of the jobs build, docs and plugin-tests are the checks that the ruleset on main requires. The ruleset is a
+# repository setting outside the tree, so rename one only together with it. The triggers have no path filter and no
+# `if:` can skip one of the three, because a workflow that a filter skips leaves its required checks pending, and a job
+# that an `if:` skips reports success.
 on:
   push:
     branches: [main]
@@ -64,12 +64,18 @@
       - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
       - run: ./gradlew dokkaGeneratePublicationHtml --stacktrace
 
-  plugin-tests:
-    name: Plugin tests (TestKit)
+  # Every test set that starts nested builds, each in a job of its own, by its task's name and never by a module's path,
+  # so a module joins by declaring the set.
+  nested-build-set:
+    name: Nested builds (${{ matrix.set }})
     runs-on: ubuntu-latest
     # A task that starts nested builds ends itself after 30 minutes. Twice that holds one such task and the rest of the
     # job, so a nested build that hangs fails its own task, and the reports below are still uploaded.
     timeout-minutes: 60
+    strategy:
+      fail-fast: false
+      matrix:
+        set: [integrationTest, e2eTest, nonfunctionalTest]
     steps:
       - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
         with:
@@ -79,13 +85,22 @@
           distribution: temurin
           java-version: "21"
       - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
-      # Every test set that starts nested builds, by its task's name and never by a module's path, so a module joins by
-      # declaring the set. With --continue each set reports, whatever the outcome of another.
-      - run: ./gradlew integrationTest e2eTest nonfunctionalTest --continue --stacktrace
+      - run: ./gradlew ${{ matrix.set }} --continue --stacktrace
       - if: failure()
         uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
         with:
-          name: plugin-test-reports
+          name: plugin-test-reports-${{ matrix.set }}
           path: |
             */build/reports/tests/
             */build/test-results/
+
+  # One check for the three sets, under the name the ruleset requires. Without always() a failed set would skip this
+  # job, and a skipped job reports success.
+  plugin-tests:
+    name: Plugin tests (TestKit)
+    needs: nested-build-set
+    if: always()
+    runs-on: ubuntu-latest
+    timeout-minutes: 5
+    steps:
+      - run: test "${{ needs.nested-build-set.result }}" = success
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt
@@ -22,10 +22,11 @@
 //endregion
 
 /**
- * Gating tests - the workflows. The three jobs of `ci.yml` have the names that the ruleset on `main` requires, and no
- * filter or condition can skip one. Their commands are the root `build`, the API reference and every test set that
- * starts nested builds, by the tasks' names and never by a module's path. Each job installs the toolchain's JDK, the
- * plugin-test job may last twice as long as one nested-build task, and `contents: read` is the only permission. In
+ * Gating tests - the workflows. Three jobs of `ci.yml` have the names that the ruleset on `main` requires, and no
+ * filter or condition can skip one. The commands are the root `build`, the API reference and every test set that starts
+ * nested builds, by the tasks' names and never by a module's path; each such set has a job of its own, and the job
+ * `Plugin tests (TestKit)` passes only when all of them did. Each job that runs Gradle installs the toolchain's JDK,
+ * the job of a set may last twice as long as one nested-build task, and `contents: read` is the only permission. In
  * every workflow file each action is pinned to a commit, with its release beside it, and `setup-gradle` is at a v5
  * release.
  *
@@ -39,9 +40,9 @@
     private val ci: String = readRepositoryFile(".github/workflows/ci.yml").replace("\r", "")
 
     // The values of a pattern's one group in ci.yml, one for each match, in the file's order. That is one value for
-    // each job only when the pattern matches once in each. The plugin-test job is the file's last, so the
-    // test of its limit takes the last match. The patterns tell the levels apart by their indentation: a job's own keys
-    // have four spaces, its steps six, an action's inputs ten.
+    // each job only when the pattern matches once in each. The job of the sets is the file's third, so the test of its
+    // limit takes the third match. The patterns tell the levels apart by their indentation: a job's own keys have four
+    // spaces, its steps six, an action's inputs ten.
     private fun inEachJob(pattern: Regex): List<String> = pattern.findAll(ci).map { it.groupValues[1] }.toList()
 
     // The `uses:` entries of every workflow file, each with the comment that follows it.
@@ -51,7 +52,10 @@
     @JUnitTest
     fun `the CI jobs have the names the ruleset on main requires`() {
         assertEquals(
-            listOf("Build (gradlew build)", "API docs (Dokka)", "Plugin tests (TestKit)"),
+            listOf(
+                "Build (gradlew build)", "API docs (Dokka)",
+                "Nested builds (\${{ matrix.set }})", "Plugin tests (TestKit)",
+            ),
             //language=RegExp
             inEachJob(Regex("""(?m)^ {4}name: (.+)$""")),
         )
@@ -69,13 +73,15 @@
 
     @JUnitTest
     fun `no CI job or command has a condition or continues on an error`() {
-        // Either would let a required check report success for a command that did not run or did not pass. The one
-        // condition in the file is that of the steps that upload reports.
+        // Either would let a required check report success for a command that did not run or did not pass. The two
+        // conditions in the file are that of the steps that upload reports and that of the job that reads the result of
+        // the sets.
         assertEquals(
-            setOf("      - if: failure()"),
+            setOf("      - if: failure()", "    if: always()"),
             ci.lines().filter { it.trimStart(' ', '-').startsWith("if:") }.toSet(),
         )
         assertFalse("continue-on-error:" in ci)
+        assertTrue("      - run: test \"\${{ needs.nested-build-set.result }}\" = success" in ci.lines())
     }
 
     @JUnitTest
@@ -84,14 +90,15 @@
         val commands = inEachJob(Regex("""(?m)^ {6}- run: \./gradlew (.+)$"""))
 
         assertEquals(
-            listOf(setOf("build"), setOf(RepositoryBuild.DOKKA_PUBLICATION_TASK), TestSet.nestedBuildTaskNames),
-            // The task names of each command: its words without the options.
-            commands.map { command -> command.split(" ").filterNot { it.startsWith("--") }.toSet() },
+            listOf("build", RepositoryBuild.DOKKA_PUBLICATION_TASK, "\${{ matrix.set }}"),
+            // The task of each command: what stands before its options.
+            commands.map { it.substringBefore(" --") },
         )
+        assertTrue("        set: [${TestSet.nestedBuildTaskNames.joinToString()}]" in ci.lines())
     }
 
     @JUnitTest
-    fun `every CI job installs the toolchain's JDK`() {
+    fun `every CI job that runs Gradle installs the toolchain's JDK`() {
         assertEquals(
             List(3) { RepositoryBuild.JDK_TOOLCHAIN.toString() },
             //language=RegExp
@@ -100,9 +107,9 @@
     }
 
     @JUnitTest
-    fun `the plugin-test job may last twice as long as one nested-build task`() {
+    fun `the job of a nested-build set may last twice as long as one nested-build task`() {
         //language=RegExp
-        val limit = Duration.ofMinutes(inEachJob(Regex("""(?m)^ {4}timeout-minutes: (\d+)$""")).last().toLong())
+        val limit = Duration.ofMinutes(inEachJob(Regex("""(?m)^ {4}timeout-minutes: (\d+)$"""))[2].toLong())
 
         assertTrue(limit >= RepositoryBuild.NESTED_BUILD_TIMEOUT.multipliedBy(2), "the job's limit is $limit")
     }
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -38,24 +38,26 @@
 
 ## Continuous integration
 
-`.github/workflows/ci.yml` runs three jobs on every push and pull request to `main`, each on a fresh Linux runner with
-a JDK 21:
+`.github/workflows/ci.yml` runs these jobs on every push and pull request to `main`, each on a fresh Linux runner, with
+a JDK 21 where it runs Gradle:
 
 | Job | Runs |
 |---|---|
 | `Build (gradlew build)` | `./gradlew build` |
 | `API docs (Dokka)` | `./gradlew dokkaGeneratePublicationHtml` |
-| `Plugin tests (TestKit)` | `./gradlew integrationTest e2eTest nonfunctionalTest` |
+| `Nested builds (<set>Test)` | `./gradlew <set>Test`, one job for each set that starts nested builds |
+| `Plugin tests (TestKit)` | no Gradle task: it passes when the job of every set did |
 
-- **The jobs' names are a contract.** They are the checks that a ruleset on `main` requires. The ruleset is a repository
-  setting, set by hand outside this tree, so a job is renamed only together with it. `build-logic`'s
-  `WorkflowsGatingTest` checks the names, the commands and that every action is pinned.
+- **Three names are a contract.** `Build (gradlew build)`, `API docs (Dokka)` and `Plugin tests (TestKit)` are the
+  checks that a ruleset on `main` requires. The ruleset is a repository setting, set by hand outside this tree, so one
+  of them is renamed only together with it. `build-logic`'s `WorkflowsGatingTest` checks the names, the commands and
+  that every action is pinned.
 - **A module joins the jobs without a change to the workflow**: the commands name no module, and Gradle runs a named
   task in every module that has it.
 - **Every action is pinned** to the commit of a release, with the release in a comment on the same line. To move a pin,
   read the release's commit with `gh api repos/<owner>/<repository>/commits/<tag> --jq .sha` and change both.
   `setup-gradle` stays on its v5 line: from v6 on, its default caching is a separately licensed component.
-- **A failed build or plugin-test job uploads its reports** as an artifact of the run.
+- **A failed build or nested-build job uploads its reports** as an artifact of the run.
 
 ## `build-logic`
 
```

### 6.5 Outside the tree: the ruleset on `main`

The request body of the ruleset. [5.5](#55-the-ruleset-on-main) says how to apply it and how to read it back. No other
file of the repository holds it:

```json
{
  "name": "main",
  "target": "branch",
  "enforcement": "active",
  "bypass_actors": [],
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false,
        "allowed_merge_methods": ["merge"] } },
    { "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "do_not_enforce_on_create": false,
        "required_status_checks": [
          { "context": "Build (gradlew build)", "integration_id": 15368 },
          { "context": "API docs (Dokka)", "integration_id": 15368 },
          { "context": "Plugin tests (TestKit)", "integration_id": 15368 } ] } }
  ]
}
```

## 7. Logging events

R-30 asks for logging at lifecycle events, data flows and failure states. This unit has one lifecycle event of its own.

| Event | Level | Where |
|---|---|---|
| A root set task runs: "`<set>Test` runs in each module that declares the set: `./gradlew help --task <set>Test` lists them." | `lifecycle`, through the task's logger | the `doLast` of each of the three root tasks |

The tests log nothing: an assertion's message carries what failed. The jobs add `--stacktrace` to each Gradle command,
so a failure's log carries its cause, and the failed build and plugin-test jobs upload their reports.

## 8. Documentation impact

- **Level 1.** The comments of `ci.yml` (the names as the ruleset's, no filter or condition, the concurrency group, the
  JDK, the pins, `setup-gradle`'s v5 line, the 60 minutes) and of the root script's region; the class KDoc of
  `WorkflowsGatingTest` (begins "Gating tests -") and of `RootBuildFilesGatingTest`; the description of `gatingTest`.
- **Level 2.** None: nothing here is published and nothing joins the Dokka aggregate. A published API's reference does
  not change.
- **Level 3.** `README.md` (R-135 requires the update: this change adds a workflow, a build step and a command to what
  lands on `main`), `CONTRIBUTING.md`, the root `CHANGELOG.md` (the framework line's) with its `Unreleased` entry, and
  this unit's folder: this plan, the research, `consequences.md` and `final-implementation.md` (R-138). One dated
  callout in the parent [`architecture.md`](../architecture.md#5-the-repositorys-layout) section 5
  ([6](#with-the-as-built-record)).
- **Level 4.** The state and work boards, which the board tooling keeps; none is edited by hand.
- **Moves with the change:** the header comment of the root script, the comment above `check`, the description of
  `gatingTest`, the class KDoc of `RootBuildFilesGatingTest` and CONTRIBUTING's commit scopes and versioning line.

## 9. Test plan

Every test below is in the gating set, package `com.spartanlabs.testing.gating.buildlogic`, in a class under the path
`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/` (`WorkflowsGatingTest.kt`, new, and
`RootBuildFilesGatingTest.kt`, changed). They start no build. Each fails when its rule is broken: a renamed job; a path
filter; a condition on a job or on a command's step; `continue-on-error` at either level; a module path or a further
task in a command; a set left out of a command; another JDK in one job; a 45-minute limit on the plugin-test job; a
second permission; a permission on a job; an action named by its tag; a pin whose comment names only the major release;
`setup-gradle` at v6; an unpinned action in a second workflow file; a set left out of the root script. A file with
carriage returns passes.

| Set | Class | Test | Locks down |
|---|---|---|---|
| gating | `WorkflowsGatingTest` (new) | `the CI jobs have the names the ruleset on main requires` | The three names, in order. |
| gating | `WorkflowsGatingTest` | `the CI workflow runs on every push and pull request to main` | The `on:` block holds a push and a pull request to `main` and `workflow_dispatch`, and no filter. |
| gating | `WorkflowsGatingTest` | `no CI job or command has a condition or continues on an error` | The `failure()` of the upload steps is the file's only condition; no `continue-on-error`. |
| gating | `WorkflowsGatingTest` | `the CI commands name the build, the API reference and every set that starts nested builds` | The task names of the three commands are `build`, `RepositoryBuild.DOKKA_PUBLICATION_TASK` and `TestSet.nestedBuildTaskNames`. |
| gating | `WorkflowsGatingTest` | `every CI job installs the toolchain's JDK` | Three jobs, each at `RepositoryBuild.JDK_TOOLCHAIN`. |
| gating | `WorkflowsGatingTest` | `the plugin-test job may last twice as long as one nested-build task` | The last job's limit is at least twice `RepositoryBuild.NESTED_BUILD_TIMEOUT`. |
| gating | `WorkflowsGatingTest` | `contents read is the only permission of the CI workflow` | The top-level block, and exactly one `permissions:` in the file. |
| gating | `WorkflowsGatingTest` | `every action of every workflow is pinned to a commit with its release beside it` | At least one `uses:`; each is `owner/repository[/path]@<40 hexadecimal digits> # vX.Y.Z`. |
| gating | `WorkflowsGatingTest` | `setup-gradle is at a v5 release` | Every `setup-gradle` comment begins `v5.`. |
| gating | `RootBuildFilesGatingTest` (changed, 13 tests to 14) | `the root script has a task for each set that starts nested builds` | The names registered at the root are `TestSet.nestedBuildTaskNames`. |

The gating set of `build-logic` has 44 tests with the change, 34 before. With the split of
[6.4](#64-the-split-applied-only-if-c1-is-false) the number is the same: the commands test then expects a job for each
set, the conditions test the `always()` and the command of the job that gathers the results.

**Which existing tests run again, and why.** Only what the change touches.

- `build-logic`'s gating and `test` tasks, because the workflow folder is now an input and the root script and
  `RootBuildFilesGatingTest` changed.
- `test-harness`'s `integrationTest` and `nonfunctionalTest`, because they take `build-logic/build.gradle.kts` as an
  input (`test-harness/build.gradle.kts:71-78`), which this unit edits. They are the third job's own command, so they
  run in the verification. `test-harness`'s gating, component and deterministic sets read nothing this unit changes, so
  `./gradlew build` runs them only where Gradle holds no earlier result. The unit runs that command because it is the
  first job's and the issue's sixth criterion, not to test the harness.

**Commands that verify the unit** (in the order of [13](#13-sequencing-and-follow-ups)):

| Command | Shows |
|---|---|
| `./gradlew :build-logic:gatingTest` | The 44 gating tests pass. |
| `./gradlew e2eTest` | The root task passes and prints its line. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --dry-run` | The five tasks of [5.2](#52-the-root-tasks). |
| `./gradlew build --warning-mode all` | The first job's command passes with no warning. |
| `./gradlew dokkaGeneratePublicationHtml` | The second job's command passes with no member module (C2, locally). |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue` | The third job's command passes, on the machine the work is done on. |

**Not automated, and why.**

- **The hosted run.** It exists only at the landing. The pull request's first run is the check of C1 to C3.
- **The ruleset.** It is a setting outside the tree. The two read-back commands of [5.5](#55-the-ruleset-on-main) check
  it.
- **YAML validity and GitHub's schema.** No parser or schema is on the test classpath; the first run shows an invalid
  file as a workflow-file error.
- **The root tasks' behaviour.** The gating test checks the names, not the run. Every plugin-test job exercises the
  tasks: the job's command selects them, and the build fails on a missing name.
- **The reports' upload paths.** Only a failed run produces them; an upload with no file warns.

## 10. Risks and edge cases

- **The first Linux run.** The harness's operating-system branch (the junction and the symbolic link), the file system's
  case sensitivity, a path's length and the line endings are the places to look. KotlinBottools' first hosted run failed
  on one test's expectation. A failure is fixed on the branch (C3).
- **A test filter at the root.** With the change, `./gradlew integrationTest --tests ...` fails with "Unknown
  command-line option '--tests'". A module's path takes the filter, and CONTRIBUTING says so. Without the root tasks the
  same command fails once a second module declares the set.
- **The three names are a contract outside the tree.** The ruleset holds them, and the test holds them: a rename without
  the ruleset leaves a required check that never reports, so every pull request waits for ever. CONTRIBUTING and the
  workflow's header say so.
- **A documentation-only change also runs and waits for the three jobs.** A path filter would leave the checks pending.
  So every change, the plan documents and the board files among them, costs a run, and reaches `main` only by a pull
  request once the ruleset is on.
- **The ruleset is strict.** A branch that another merge has overtaken has to be updated, and its checks run again,
  before it merges.
- **Pull requests from forks** run the same jobs with a read-only token and no secret. A first-time contributor's run
  may wait for approval, which is a repository setting this unit does not touch.
- **The runner image moves under `ubuntu-latest`.** It changed from 24.04 to 26.04 in November 2026, with the default
  JDK from 17 to 25; the `setup-java` step makes that harmless. Another move changes the operating system under a suite
  that has run on one image. The remedy is the label `ubuntu-26.04`, at the price of editing it when that image retires.
- **An artifact's name is used once in a run.** The two uploads have distinct names (`build-reports`,
  `plugin-test-reports`), and the split puts the set's name into the second.
- **A failing nested-build set does not hide the others** (`--continue`): the log has every set's outcome, and the job
  fails if any set did.
- **The test reads text.** A reformatted but valid YAML (another indentation, a flow-style job) fails it, on purpose:
  the test reads one layout, and a reading that guessed at another could pass a file that breaks a rule.
- **The first run from an empty Gradle cache is slower** than later ones: the action saves only from `main`, so a pull
  request restores `main`'s cache and the first run has none. The 15 minutes of C1 are judged on that run, which is the
  pessimistic one.
- **A job that overruns its own limit is cancelled, and no `failure()` step is promised to run then.** The task's 30
  minutes fire first, so the reports are uploaded; the job's 60 is the backstop.
- **No bypass actor.** A change to the workflow that fails every job cannot be merged until its own run passes. The
  repository's administrator can remove the ruleset, which is outside the tree.
- **Cross-repository.** None: no other repository reads this workflow. The ruleset is on this repository alone.
- **Concurrency.** A newer push to a pull request cancels its older run, which GitHub shows as cancelled, not failed.

## 11. Version control

- **Branch:** `feat/issue-5-ci`, cut from `main`. The topic branch exists; this plan never creates or switches one.
- **What lands together, and its type** (each unit builds and passes the tests it carries; the commits are made through
  the repository's version-control process, and carry no attribution trailer; none names a commit hash or a pull
  request):

  | Unit | Type | Holds |
  |---|---|---|
  | The root tasks with their gating test | `build:` | stage `set-tasks`: `build.gradle.kts` and `RootBuildFilesGatingTest.kt`. |
  | The workflow with its gating test and the declared input | `ci:` | stage `workflow`: `ci.yml`, `WorkflowsGatingTest.kt` and `build-logic/build.gradle.kts`. The test and the input go with the workflow, since the test reads it and the input re-runs the test when it changes. |
  | The prose | `docs:` | stage `prose`: `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md`. |
  | The unit's documents | `docs:` | this plan, `consequences.md` and `final-implementation.md`, with the parent architecture's callout. The research is on the branch already. |

  A fix that the first run needs is a commit of its own, typed for what it fixes; the split, if it is needed, is a `ci:`
  commit.
- **No version moves.** `build:`, `ci:` and `docs:` change nothing a consumer of a published artifact sees (R-150). Both
  lines stay at `1.0.0-SNAPSHOT`.
- **Kept out of every commit above:** the board files under `docs/plans/` (`board.js`, `board.json`, `index.html`, and
  each issue folder's `dashboard.html`, `plan.js` and `plan.json`). The board tooling writes them, and they go in
  commits of their own.

## 12. Interfaces with sibling units

Each unit is named by its slug and issue. "From here" is what this unit provides and fixes; "to here" is what it
expects. The units are those of the architecture's [section 11](../architecture.md#11-decomposition).

- **`repository-build` ([#3][i3]), landed.**
  - *To here:* the root `build` and `check` (which runs `build-logic`'s); `dokkaGeneratePublicationHtml`, off `check`,
    passing with no member module (A10, locally); `RepositoryBuild.JDK_TOOLCHAIN`, `DOKKA_PUBLICATION_TASK` and
    `NESTED_BUILD_TIMEOUT`, and `TestSet.nestedBuildTaskNames`; `readRepositoryFile` and `repositoryRoot`; the gating
    task's declared inputs; `gradlew` at mode 100755 and LF; the build with no toolchain download.
  - *From here:* the root script's three tasks and its two reworded comments; one more input of the gating tasks; one
    more test in `RootBuildFilesGatingTest`; the README, CONTRIBUTING and CHANGELOG parts; the commit scope `ci`. The
    JDK 21 gap of its known gaps is closed for the runner, which installs one.
- **`test-harness` ([#4][i4]), landed.**
  - *To here:* `integrationTest` and `nonfunctionalTest` in `test-harness`, with the lock, the 30-minute timeout and the
    TestKit home at the root's `build/testkit/home`, empty on a runner; the sets that start nested builds off `check`
    and the other three on it; the two nested-build tasks' inputs, among them `build-logic/build.gradle.kts`.
  - *From here:* nothing changes in the module. Its nested-build sets run in the third job, and its gating, component
    and deterministic sets in the first. [#26][i26] and [#27][i27] are not part of this unit.
- **`base-plugin` ([#6][i6]).**
  - *To here:* its module declares sets, `integration` among them, and joins the root aggregate with
    `dokka(project(":build-base"))`.
  - *From here:* the jobs run its sets and its Dokka with no edit to the workflow. From this unit on,
    `dokkaGeneratePublicationHtml` by its bare name also runs each published module's own task of that name, so the
    second job grows with each published module. Its `integration` set runs the first nested build with
    `PluginSource.Injected`, in the third job.
- **`jvm-library-plugin` ([#7][i7]) and `publishing-plugin` ([#8][i8]).**
  - *From here:* the same: their sets join the third job and their modules the second by declaration. No job uses a
    secret, so a test publication at a release version signs with the harness's throwaway key.
- **`publication-checks` ([#9][i9]).** *From here:* its tests in `build-publishing` join by their sets: those that start
  nested builds in the third job, the others in the first.
- **`version-catalog` ([#10][i10]).** *From here:* its tests join by their sets: those of its plugin entries and its
  alias set start no nested build, so they run in the first job. The second job's command passes by a module with no
  Dokka task.
- **`markers` ([#11][i11]).** *From here:* its modules join the first job, `markers-core` the second by its own Dokka
  task, and its consumer proofs, which start nested builds, the third. A runner has the network that the JavaScript
  target's downloads need. The jobs install a JDK 21 alone: a test that needs another JDK (the consumer proof on Java
  11, if the 21 cannot stand in for it) adds it to the workflow and to the JDK test in the same change.
- **`acceptance` ([#12][i12]).**
  - *From here:* the third job runs `e2eTest`, with no edit to the workflow, as soon as a module declares `e2e`;
    `acceptance-tests` is the first that does.
  - *To here:* it measures C1 again, with every module's sets in the job, and applies the split of
    [6.4](#64-the-split-applied-only-if-c1-is-false) if the job is then too slow.
- **`project-site` ([#13][i13]).** *From here:* the pin test reads every workflow file, so `pages.yml`'s actions are
  checked as soon as it exists (a commit with `# vX.Y.Z` on the same line); the permission and trigger tests read
  `ci.yml` alone, so `pages.yml`'s deploy permissions are its own. The Pages source is its own repository setting.
- **`first-release` ([#14][i14]).** *From here:* both version lines move to `1.0.0` with no workflow edit; the gating
  test of the root files already accepts that. A release workflow is its own file and, once present, its actions are
  checked by the pin test.
- **To every later unit.** The three job names are a contract with the ruleset; a module joins by declaring its test
  sets, with no workflow edit; the root task names are the enum's; a JDK 21 alone is installed.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `set-tasks` | Root set tasks | The root project has a task for each test set that starts nested builds, and a test ties the names to the enum. | work | `root-tasks: Register the three root tasks`; `root-test: Add the root-script test` |
| `workflow` | Workflow | The three jobs and their agreement test exist, and a changed workflow runs the gating tasks again. | work | `ci-yml: Write ci.yml`; `workflows-test: Write WorkflowsGatingTest`; `workflows-input: Declare the workflow folder as an input` |
| `prose` | Prose | The README, CONTRIBUTING and the CHANGELOG say what the unit adds. | work | `readme: Write the README's part`; `contributing: Write CONTRIBUTING's part`; `changelog: Write the CHANGELOG entry` |
| `verification` | Verification | The three jobs' commands have been run on the machine and their outcomes recorded. | check | `build: Run ./gradlew build`; `dokka: Run ./gradlew dokkaGeneratePublicationHtml`; `plugin-tests: Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue`; `record: Record the outcomes` |

### Order

1. `set-tasks`. Run `./gradlew :build-logic:gatingTest` (the root-script test passes), `./gradlew e2eTest` (prints the
   line) and `./gradlew integrationTest e2eTest nonfunctionalTest --dry-run` (the five tasks).
2. `workflow`. Run `./gradlew :build-logic:gatingTest`: the 44 gating tests pass, 9 of them the workflow's.
3. `prose`. Nothing runs; the links resolve.
4. `verification`: `./gradlew build --warning-mode all`, `./gradlew dokkaGeneratePublicationHtml` and
   `./gradlew integrationTest e2eTest nonfunctionalTest --continue`. The last is the first run of the nested-build sets
   with this change; `test-harness`'s two nested-build tasks run again because the build script they copy changed. The
   outcomes and the run times go into the unit's `final-implementation.md`.

After the stages, which the version-control process carries out:

5. **The pull request's first run** settles C1 to C3 ([5.4](#54-the-first-hosted-run-and-the-split)). A failure is fixed
   on the branch, a plugin-test job that is too slow is split, and the run repeats until the three jobs pass in time.
6. **The merge.** The run on `main` shows each job succeed.
7. **The ruleset** ([5.5](#55-the-ruleset-on-main)): apply, read back. The run's link and the three jobs' times go into
   the issue's resolution comment, with the outcomes of C1 and C2.

### Follow-ups

- **The ruleset on `main`**, applied by hand after the merge, with the body of
  [6.5](#65-outside-the-tree-the-ruleset-on-main). Until then the jobs gate nothing.
- **C1 again, in [#12][i12]**, with every module's sets in the job; the split of 6.4 if it is then needed.
- **`pages.yml` and the Pages source, [#13][i13]**, whose actions the pin test already covers.
- **The pins**, moved by hand as releases arrive; no automation is planned here.

**What this unit does with the landed units' follow-ups.**

| Follow-up | Here |
|---|---|
| A lifecycle task at the root for a set's task name, and the API documentation job's command ([#3's section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves); [#4's section 6](../4-test-harness/consequences.md#6-the-landed-siblings-follow-ups-and-known-gaps), last row) | The three root tasks ([5.2](#52-the-root-tasks)); the second job's command. |
| The plugin-test job on a JDK 21 runner ([#4's section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)) | The third job, with `setup-java` at 21. |
| Whether the plugin-test job splits the sets or caches the TestKit home (the same section) | One job and no cache, unless C1 fails: then the split of 6.4. |
| The JDK 21 gap ([#3's known gaps](../3-repository-build/consequences.md#8-known-gaps)) | Closed for the runner by `setup-java`. It stays for a contributor's machine, which needs a JDK 21 of its own. |

## 14. Considerations

None.

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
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
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[kb-ci]: https://github.com/SpartanLaboratories/KotlinBottools/blob/d08368e1ea900371c2d33e8df98bc4c5a1ee988e/.github/workflows/ci.yml
[kb-test]: https://github.com/SpartanLaboratories/KotlinBottools/blob/d08368e1ea900371c2d33e8df98bc4c5a1ee988e/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/bottools/buildlogic/WorkflowsAgreementGatingTest.kt
[gh-extra-approval]: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets#additional-approval-for-unattributed-copilot-pull-requests
[kb-finding]: https://github.com/SpartanLaboratories/KotlinBottools/blob/d08368e1ea900371c2d33e8df98bc4c5a1ee988e/docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/research/github-workflows-and-settings.md
