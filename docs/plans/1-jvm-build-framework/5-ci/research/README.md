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
- **The JDK.** [`nested-build-jdk.md`](../../4-test-harness/research/nested-build-jdk.md): `actions/setup-java` installs a
  JDK 21 before the Gradle step and exports `JAVA_HOME`, so Gradle, the test tasks and their nested builds all run on it,
  with no toolchain download.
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
  - How established Gradle-plugin builds run their TestKit tests on hosted runners: the publishing plugin, Dokka, detekt,
    Kover, the Android cache-fix plugin.
- **Findings:** [`nested-build-job.md`](nested-build-job.md)

### 2. A test set's task name at the root before a module declares the set

How can `./gradlew integrationTest e2eTest nonfunctionalTest`, run at the root, name every nested-build set when no module
declares one of them yet? Today Gradle fails such a command with "Task 'e2eTest' not found in root project".

- **Options.**
  - (a) The root build script registers a task with no action for each of these names. Gradle runs a name given without a
    path in every project that has it.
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
