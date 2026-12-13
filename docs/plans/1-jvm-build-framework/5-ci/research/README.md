# Research: continuous integration

The workflow `.github/workflows/ci.yml` runs this repository's build, its API documentation job and the test sets that
start nested builds on every push and pull request to `main`
([architecture section 6.10](../../architecture.md#610-continuous-integration-githubworkflowsciyml)). Its three jobs
become the required checks of `main`, and its commands name tasks by test set, never modules.

## What the questions take as given

- **How a job becomes a required check.** KotlinBottools' finding
  [`github-workflows-and-settings.md`](https://github.com/SpartanLaboratories/KotlinBottools/blob/d08368e1ea900371c2d33e8df98bc4c5a1ee988e/docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/research/github-workflows-and-settings.md),
  read on 2026-11-18, answers it for a workflow of this shape:
  - a check's name is its job's name alone;
  - a workflow that a filter leaves out keeps its required checks pending, a job skipped by `if:` reports success, and a
    run started on demand satisfies no required check;
  - the request body of the ruleset and how it reads back;
  - each action's release and commit, and why `setup-gradle` stays on its v5 line.

  What can have moved since then is read again: the actions' releases, the hosted image, and the ruleset as it stands on
  KotlinBottools.
- **The JDK.** [`nested-build-jdk.md`](../../4-test-harness/research/nested-build-jdk.md): `actions/setup-java` installs
  a JDK 21 before the Gradle step and exports `JAVA_HOME`, so Gradle, the test tasks and their nested builds all run on
  it, with no toolchain download.
- **What the Gradle action caches.** [`plugin-testing-harness.md`](../../research/plugin-testing-harness.md), claim 18:
  `setup-gradle` v5.0.2 saves and restores the `caches` and `notifications` directories of the Gradle user home. The
  nested builds' own Gradle user home, `build/testkit/home`, is not among them, so it is empty on every hosted run.
- **The build as it stands.**
  - Gradle 9.7.1, with the configuration cache on.
  - Six test sets have a Gradle task, `<set>Test`. A module has the tasks of the sets it declares; `test-harness`, the
    only module, declares every set but `e2e`.
  - Three sets start nested builds: `integration`, `e2e` and `nonfunctional`. Their tasks are not on `check`, run one at
    a time behind a build service with a single permit, share one TestKit home, and each has a timeout of 30 minutes.
  - On a Windows machine with a fast connection, `./gradlew integrationTest nonfunctionalTest` takes about 2 minutes 35
    seconds from an empty TestKit home, which it fills with 1.1 GB, and about 1 minute 30 seconds with the home filled,
    both at one pace of the machine
    ([run times](../../4-test-harness/final-implementation.md#nested-build-run-times)). Nothing has run on Linux or on a
    hosted runner yet.

## Questions

### 1. How the nested-build sets run on a hosted runner

How should the test sets that start nested builds run on a GitHub-hosted runner: in one job or in several, and with or
without keeping their downloads from one run to the next?

- **Options.**
  - (a) One job that runs every nested-build set, from an empty TestKit home each time.
  - (b) One job per set. Each pays the checkout, the compilation and an empty TestKit home again, and each adds a
    required check.
  - (c) One job with the downloads of the TestKit home kept between runs by `actions/cache`.
  - (d) One job whose nested builds read the outer build's downloads, which `setup-gradle` already keeps: Gradle's
    read-only dependency cache (`GRADLE_RO_DEP_CACHE`), or a TestKit home under the Gradle user home.
- **Requirements an answer must meet.**
  - Every nested-build set runs on every push and pull request to `main`, with the token limited to `contents: read`.
  - A unit that adds a module, or declares a further set in one, edits no workflow.
  - A nested build that hangs ends without someone cancelling it, and what ended names the test set.
  - A pull request from a fork runs the same job.
  - A cache, if there is one, never makes a run pass that an empty home would fail.
- **Evidence that would settle it.**
  - The time of a comparable suite on `ubuntu-latest`: KotlinBottools' job `build-logic (TestKit)`, whose runs and logs
    are public, and how much of that time goes to downloads, to compilation and to the tests.
  - This repository's two measured times above, and what they say about the share of the downloads.
  - GitHub's rules for caches: size per repository, eviction, which runs may write and which may read, and the time to
    save and restore about 1 GB.
  - What `setup-gradle` v5.0.2 writes on a pull request and on a push to the default branch.
  - Whether Gradle 9.7.1 documents `GRADLE_RO_DEP_CACHE` for the builds TestKit starts, and its limits.
  - The current `ubuntu-latest` image: its size, its processors and memory, and its JDKs.
  - How established Gradle-plugin builds run their TestKit tests on hosted runners: the publishing plugin, Dokka,
    detekt, Kover, the Android cache-fix plugin.
- **Findings:** [`nested-build-job.md`](nested-build-job.md)

### 2. A test set's task name at the root before a module declares the set

How can `./gradlew integrationTest e2eTest nonfunctionalTest`, run at the root, name every nested-build set when no
module declares one of them yet? Today Gradle fails such a command with "Task 'e2eTest' not found in root project".

- **Options.**
  - (a) The root build script registers a task with no action for each of these names. Gradle runs a name given without
    a path in every project that has it.
  - (b) A convention of `build-logic`, applied to the root, registers the same tasks from the enum that names the sets.
  - (c) One root task of its own name that depends on every module's nested-build tasks.
  - (d) The command names only the sets a module declares, and the workflow changes when a module declares another.
- **Requirements an answer must meet.**
  - Each module that declares a set runs it, and a set no module declares passes.
  - The modules' own tasks keep their lock, their timeout and their reports, and stay off `check`.
  - No module lists the root's tasks, and the root lists no module.
  - Gradle 9.7.1 stores and reuses the configuration cache for the command and prints no deprecation warning.
  - A set's name stands in one place, or a test ties each copy to it.
  - Someone who runs a set that no module declares can see that nothing ran.
- **Evidence that would settle it.**
  - Gradle 9.7.1's documentation of how a task name given without a path selects tasks across projects, and of lifecycle
    tasks.
  - What a small multi-project build on Gradle 9.7.1 does with each option: the tasks that run, their outcomes, the
    configuration cache, `help --task`, `tasks`, and a name that no project has.
  - Whether the options hold under isolated projects, where one project may not reach into another.
  - How established multi-project builds give a root-level name to tasks that only some modules have.
- **Findings:** [`set-level-task-names.md`](set-level-task-names.md)

## Verification results

The claims the recommendations rest on were re-checked against their sources on 2026-12-13:

- from [`nested-build-job.md`](nested-build-job.md), its claims 1 to 9, 11 to 13, 15 and 16;
- from [`set-level-task-names.md`](set-level-task-names.md), its claims 1, 2, 5 to 7 and 13 to 15;
- from KotlinBottools' finding, its claims 1, 4 to 7, 9, 10 and 17 to 19, and the ruleset as it stands there;
- seven more, on the concurrency group, the actions' inputs, the form of a pin's version comment and `--continue`, each
  named where the summary uses it.

Each source was opened again at the tag, commit or version the claim names: Gradle at `v9.7.1`, `gradle/actions` at
`v5.0.2`, GitHub's documentation and REST description at their state of that day. No claim fails. The claims left out
carry no recommendation: in the first file the TestKit environment map and the console's header rule, in the second the
three on a convention at the root.

### Holds, with a narrower reading

- **What runs when a job overruns its own time limit** ([`nested-build-job.md`](nested-build-job.md), claims 11 and 12).
  GitHub documents the limit as a cancellation ("The maximum number of minutes to let a job run before GitHub
  automatically cancels it") and `failure()` as true "when any previous step of a job fails". No page says that a step
  with `if: failure()` is left out then: that is the reading of the two sentences together. The summary relies on the
  weaker statement, that no page promises such a step runs.
- **A required check has to have succeeded in the past seven days.** The sentence is in GitHub's page on troubleshooting
  required checks. The pages on rulesets do not have it, and nothing says whether it binds a ruleset made through the
  REST API. A ruleset made after the three jobs have run on `main` satisfies it either way.
- **`*` in an upload path stands for one directory level.** `actions/upload-artifact`'s README shows it in an example
  and leaves the grammar to `@actions/glob`.

### Moved since the earlier finding

- **The hosted image.** `ubuntu-latest` is Ubuntu 26.04 since November 2026. Its default JDK is 25; on the 24.04 image
  it was 17, which is what [`nested-build-jdk.md`](../../4-test-harness/research/nested-build-jdk.md), claim 18,
  describes. Both images hold a JDK 21 as `JAVA_HOME_21_X64`.
- **`gradle/actions`.** The newest release is v6.5.0, of 2026-12-11. The v5 line has none after v5.0.2.
- **The other three actions** are at the releases the finding names, and the tags resolve to the commits it names.

### The probe

The behaviour of the root tasks (claims 3, 4, 8, 9 and 16 of [`set-level-task-names.md`](set-level-task-names.md)) is
measured, not quoted. The sample was run again on Gradle 9.7.1 with the task block the summary recommends:

- the command with all three names passes, runs the two tasks of the module that has them, stores the configuration
  cache and reuses it on the second run, with no warning under `--warning-mode all`;
- the same holds with `--isolated-projects`;
- `gradle e2eTest` passes with no module declaring it and prints the task's line, and `gradle help --task e2eTest` then
  lists the root's task alone;
- `gradle check --dry-run` lists none of the three;
- a command with an option that only test tasks have (`gradle integrationTest --tests …`) reaches the module's test task
  while the root has no task of that name, and fails with "Unknown command-line option '--tests'" once it has (claim 16,
  with Gradle's source);
- a callback on the task graph prints nothing on the second run, which reuses the configuration cache, and fails with
  `--isolated-projects`, as a root task that reads the modules' tasks does.

### Claims about this repository

Checked against the code at `753b937`:

- the root build script applies `base` and Dokka and no convention of `build-logic`, so `TestSet` is not on its
  classpath (`build.gradle.kts`);
- `TestSet.nestedBuildTaskNames` is `integrationTest`, `e2eTest` and `nonfunctionalTest`
  (`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSet.kt`);
- the lock, the two TestKit properties and the 30-minute timeout go to the tasks of type `Test` with those names, so a
  root task that is not a `Test` gets none of them (`TestKitHomeLock.kt` beside it);
- the toolchain is a JDK 21 and Gradle downloads none (`RepositoryBuild.JDK_TOOLCHAIN`, `gradle.properties`);
- `gradlew` is committed as executable, and `.gitattributes` keeps its line endings;
- one test depends on the operating system, and it has a branch for each: a directory link is a junction on Windows and
  a symbolic link elsewhere (`ProjectWorkspaceNonFunctionalTest`).

## Summary

### The plugin-test job

**Found** ([`nested-build-job.md`](nested-build-job.md), F1 to F9).

- KotlinBottools runs a larger suite of the same shape in one job with no cache of its TestKit home. Eight of nine runs
  passed, in 7 minutes 55 seconds to 11 minutes 50 seconds; the ninth, its first run on Linux, failed on one test's
  expectation.
- From those runs and this repository's local times, this repository's sets take an estimated 3.5 to 11 minutes as one
  job, most likely 5 to 8.
- A filled TestKit home saves about one minute on the machine the sets were measured on. Restoring an entry of 1.1 GB
  takes an estimated 10 to 30 seconds of that back on every run, and saving one 20 to 35 seconds on a push to `main`.
  The entry also shares the repository's 10 GB with the caches of the other jobs.
- A Gradle task that overruns its timeout fails as any task does: the message names the task, the step fails, and a
  later step with `if: failure()` runs. A job that overruns its own limit is cancelled.
- None of five established Gradle-plugin builds splits its nested-build tests by test set or keeps a TestKit directory.

**Recommended.**

- One job runs `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, from an empty TestKit home.
  - `--continue` lets every set report, whatever another's outcome. A hosted run is the repository's only run on Linux,
    and without the flag the first failing set hides the others, as in KotlinBottools' first run.
- The job's limit is 60 minutes. One set that hangs ends after its own 30, which leaves 30 for the rest of the job.
- On a failure the job uploads the reports and the results of every module, by paths that name no module.
- `actions/setup-java` installs a JDK 21 before the Gradle step: the image's default is another.
- One job is enough while it ends within 15 minutes, which leaves room above the slowest estimate for a slow runner.
  Past that the job is split by test set, a matrix over the three set names behind one job that carries the required
  name, so the required checks stay three.

**Where the sources disagree.** The finding derives a limit of 100 minutes from three sets of 30. The 30 minutes belong
to a task, and each further module that declares a set adds one, so no sum of task limits bounds the job for good. 60
minutes covers one hung set beside the whole suite, which is the case to cover.

**Does not fit.**

- One job per set: three checkouts, compilations and empty homes, and two more required checks, for a suite of minutes.
- `actions/cache` of the TestKit home: the saving is about what the cache costs, and a hit passes where an empty home
  would fail.
- `GRADLE_RO_DEP_CACHE`: an incubating feature that Gradle's documentation says not to point at a home another build is
  writing, which the outer build's is.

### A set's task name at the root

**Found** ([`set-level-task-names.md`](set-level-task-names.md), F1 to F12).

- Gradle runs a task name given without a path in every project that has it, and fails only when none does. A root task
  of that name makes the name valid, and the modules' tasks run as before, behind their lock.
- One thing changes with it: at the root, an option that only test tasks have, `--tests` among them, fails on the bare
  name, since the root's task does not know it. A module's task takes it by its path, and the bare name with a filter
  fails without the root's task too, as soon as a second module declares the set.
- A root task that reaches into the modules fails under isolated projects. So does any way for it to learn that no
  module has the set.
- A root task without an action shows as `UP-TO-DATE`, which reads as a check that passed.

**Recommended.**

- The root build script registers one task for each of the three names, with `tasks.register`, in the group
  `verification`, with a description. Its one action prints that the set runs in each module that declares it, and that
  `./gradlew help --task <set>Test` lists them.
- A gating test of `build-logic` compares the names in the root script, and those in the workflow's command, with
  `TestSet.nestedBuildTaskNames`.

**Does not fit.**

- A convention of `build-logic` at the root: a sixth convention, and every plugin `build-logic` carries on the root's
  plugin classpath, to spare a list of three names that a test guards.
- One aggregating root task: it fails under isolated projects, or when a module lacks a set it names.
- A root task of type `Test` with no classes, which would take `--tests`: a terminal's default console prints nothing of
  it, so a set no module declares looks tested.
- Naming only the sets a module declares: the workflow would change with each set a module adds.

### The workflow, its required checks and the ruleset

**Found** (KotlinBottools' finding and workflow, read again as above).

- A check's name is its job's name. Required checks "do not take workflow, matrix, or event trigger types into account".
- A workflow left out by a filter keeps its checks pending, and a job skipped by `if:` reports success. A run started on
  demand satisfies no required check.
- In one concurrency group a newly queued run replaces a pending one, so a group named after the branch can drop a push
  to `main` without running it. GitHub documents the run's id as the fallback that gives every run outside a pull
  request a group of its own.
- Dependabot rewrites a pin's version comment only when it stands on the line of the pin.
- The ruleset on KotlinBottools' `main` requires its jobs by name from GitHub Actions (app id 15368), a branch up to
  date with `main` and merge commits, and refuses deletions and force pushes, with no bypass. Rulesets are available to
  public repositories on the free plan.

**Recommended.**

- The triggers are a push to `main`, a pull request to `main`, and on demand, with no path filter and no condition on a
  job.
- The concurrency group is `ci-${{ github.event.pull_request.number || github.run_id }}` with
  `cancel-in-progress: true`: a newer push to a pull request cancels its older run, and every push to `main` runs to its
  end.
- Every action is pinned to a commit, with its release on the same line: `actions/checkout` v7.0.1
  (`3d3c42e5aac5ba805825da76410c181273ba90b1`), `actions/setup-java` v6.3.0
  (`d1374f8ac74474200d16ef8ecee22c7ae7a51880`), `gradle/actions/setup-gradle` v5.0.2
  (`0723195856401067f7a2779048b490ace7a47d7c`) and `actions/upload-artifact` v7.0.2
  (`cf430e030ddbb5b0abf93d22962f4752f3646cd9`).
- The workflow holds `contents: read`, and the checkout keeps no token for the later steps
  (`persist-credentials: false`). Uploading an artifact needs no further permission.
- The ruleset is KotlinBottools' with this repository's three names. It is made after the three jobs have run on `main`.
