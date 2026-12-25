# Issue #5 — Continuous integration (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#5][i5], unit `ci` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `753b937`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 12 for the seams with the other units,
  section 13 for the follow-ups); [`final-implementation.md`](final-implementation.md) (what was built, the deviations
  and the measurements); [`research/README.md`](research/README.md).

## 1. Published artifacts

None. The unit is a workflow, three tasks of the root build, tests of `build-logic` and prose. Nothing joins the root
Dokka aggregate, and both version lines stay at `1.0.0-SNAPSHOT`.

## 2. Blast radius in this repository

- **New:** `.github/workflows/ci.yml`, the repository's first workflow, and `WorkflowsGatingTest` in `build-logic`.
- **Changed at the root:** `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, which run
  nothing and print one line each ([`plan.md`](plan.md#52-the-root-tasks) section 5.2).
- **Changed in `build-logic/`:** the workflow folder is an input of `gatingTest` and `test`, so a changed workflow runs
  both again. `RootBuildFilesGatingTest` compares the root's three tasks with `TestSet`. No convention, helper or
  constant changes. `test-harness`'s `integrationTest` and `nonfunctionalTest` take `build-logic`'s build script as an
  input, so both run again once.
- **What a push or a pull request to `main` does now:** it runs the build, the API reference and the nested-build sets,
  each on a fresh Linux runner with a JDK 21. A change to documents or board files alone does the same, because a path
  filter would leave the required checks pending. Runs are free for a public repository; a pull request waits for them
  once the ruleset is on (section 7).
  > **Changed 2026-12-25 ([#46][i46] as built):** each job that runs Gradle first installs an init script, so its builds
  > and their nested builds ask Google's mirror of Maven Central before Central. See
  > [`46-nested-builds-maven-central-429/final-implementation.md`](46-nested-builds-maven-central-429/final-implementation.md).
- **What changes for a command at the root:**
  - `./gradlew e2eTest`, which fails at the baseline with "Task 'e2eTest' not found in root project", passes and says
    where the set runs.
  - An option that only test tasks have, `--tests` and `--fail-fast` among them, fails on the bare names
    `integrationTest`, `e2eTest` and `nonfunctionalTest` with "Unknown command-line option". A filtered run names the
    module's task: `./gradlew :test-harness:integrationTest --tests "*NestedBuildSmokeIntegrationTest"`.
- **What a workflow's token may do:** the repository's default for a workflow is `write`. `ci.yml` narrows its own token
  to `contents: read`; any later workflow has to state its permissions too.
- **The repository's Actions cache** fills from runs on `main`, with the jobs' Gradle homes. The TestKit home is not in
  it, so the plugin-test job downloads about 1 GB on every run.
- **Prose:** `README.md` (the **Testing** command and a **Continuous integration** section), `CONTRIBUTING.md` (the
  command table, the root tasks, a **Continuous integration** section, the commit scope `ci` and the versioning of a
  `ci:` change) and `CHANGELOG.md` (an entry under `## [Unreleased]` / `### Added`).

## 3. Adoption

Nothing to adopt: the repository had no workflow. `ci.yml` follows KotlinBottools' at [`d08368e`][kb-ci] and differs
from it as [`plan.md`](plan.md#2-current-state) section 2 says. No library's workflow changes.

## 4. Sibling units

[#3][i3] `repository-build` and [#4][i4] `test-harness` have landed, and this unit's seams with them are pinned to their
code as built. What each later unit takes from this one is the parent's [section 6](../consequences.md#6-sibling-units);
the values this unit fixes at each seam are in [`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12.

Five things bind every later unit:

- A module joins the jobs by declaring its test sets and, when it is published, by its own Dokka task. No unit edits the
  workflow to add a module.
- `Build (gradlew build)`, `API docs (Dokka)` and `Plugin tests (TestKit)` are the names the ruleset on `main` requires.
  A renamed job takes the ruleset, `WorkflowsGatingTest` and `CONTRIBUTING.md` with it.
- `ci.yml` has three Gradle commands, each on its step's `run:` line, with `--stacktrace` and `--continue` as their only
  options. A further command or option changes `WorkflowsGatingTest` with it.
- The runner gets a JDK 21 and no other. A test that needs another JDK adds it to the workflow, and to the test of the
  jobs' JDK, in the same change.
- Every action in every workflow is pinned to a commit with its release on the same line, or `WorkflowsGatingTest`
  fails.

> **Changed 2026-12-25 ([#46][i46] as built):** two more things bind. A job added to `ci.yml` that runs Gradle takes the
> step that installs the mirror's init script directly before its Gradle command. A sample whose build scripts name
> Maven Central reads the mirror's address from the system property `buildframework.central.mirror`, ahead of
> `mavenCentral()`. See [`46-nested-builds-maven-central-429/plan.md`](46-nested-builds-maven-central-429/plan.md#3-fix),
> section 3.

What each unit meets:

- **[#6][i6] `base-plugin`:** its module is the second whose nested-build sets run in the plugin-test job. From
  `build-base` on, `./gradlew dokkaGeneratePublicationHtml` also runs each published module's own task of that name, so
  the second job renders each module's own pages beside the aggregate.
- **[#7][i7] `jvm-library-plugin`, [#8][i8] `publishing-plugin` and [#9][i9] `publication-checks`:** their nested-build
  sets add to the plugin-test job's time, which A9 bounds (section 9).
- **[#10][i10] `version-catalog`:** its tests start no nested build, so they run in the first job.
- **[#11][i11] `markers`:** the consumer proof on Java 11 is the first test that may need a second JDK on the runner.
  > **Corrected 2026-12-22 (#11 as built):** it needs none: the consumers compile for Java 11 on the JDK 21 toolchain,
  > and `ci.yml` is unchanged. See
  > [`../11-markers/consequences.md`](../11-markers/consequences.md#6-the-landed-units-follow-ups-and-known-gaps),
  > section 6.
- **[#12][i12] `acceptance`:** the first module that declares `e2e`; the root's task of that name then has a module's
  beside it. It measures A9 again. The patch that splits the plugin-test job
  ([`plan.md`](plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4) is written against this unit's files as
  built and holds all that a split changes: the workflow, `WorkflowsGatingTest` with its comments, and
  `CONTRIBUTING.md`. Where a later unit has changed one of the three, the same edits are made by hand.
  > **Corrected 2026-12-22 (#11 as built):** `markers-core` is the first module that declares `e2e`, and the plugin-test
  > job runs its task with no change to the workflow. See
  > [`../11-markers/consequences.md`](../11-markers/consequences.md#4-sibling-units), section 4.
- **[#13][i13] `project-site`:** the actions of `pages.yml` are under the pin test from the day it exists, and the
  workflow states its own permissions.
- **[#14][i14] `first-release`:** nothing to change here; the version lines are not in the workflow.

## 5. Neighbouring issues

- **[#26][i26] and [#27][i27]**, open: defects in `test-harness`. This unit changes neither; the tests that each fix
  brings run in these jobs by their sets.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release. The `.github/dependabot.yml`
  it brings moves the framework's pinned release, and no action.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md) and
[#4's file](../4-test-harness/consequences.md) that concern it:

| Row | Here |
|---|---|
| #3, follow-up ([section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves)), which #4 carries in the last row of its [section 6](../4-test-harness/consequences.md#6-the-landed-siblings-follow-ups-and-known-gaps): a lifecycle task at the root for a set's task name, and the API documentation job's command | Closed: the root has a task for each set that starts nested builds ([`plan.md`](plan.md#52-the-root-tasks) section 5.2), and the second job runs `./gradlew dokkaGeneratePublicationHtml` |
| #3, known gap ([section 8](../3-repository-build/consequences.md#8-known-gaps)): a JDK 21 that only an earlier download provides | Closed for a runner, where each job installs one. It stays for a contributor's machine, which needs a JDK 21 that Gradle finds, as `CONTRIBUTING.md` says |
| #4, follow-up ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): the plugin-test job | Closed: the third job, on a JDK 21 |
| #4, follow-up (section 7): whether that job splits the sets across jobs or caches the TestKit home's downloads | Closed: neither. One job runs the sets from an empty home ([`plan.md`](plan.md#51-the-workflow) section 5.1), and is split by test set only if it takes 15 minutes or more |

[#4's section 4](../4-test-harness/consequences.md#4-sibling-units) says that GitHub's hosted images set `JAVA_HOME` to
a JDK 17. That was the Ubuntu 24.04 image. `ubuntu-latest` is Ubuntu 26.04 since November 2026, with a JDK 25 as its
default ([`research/README.md`](research/README.md#moved-since-the-earlier-finding)). The remedy is the same: the step
that installs a 21.

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The plan's three assumptions settled on a hosted runner ([section 9](#9-the-plans-assumptions)) | The pull request's first run, before the merge | The outcome of each, and a split or a fix where one fails |
| The ruleset on `main` that requires the three jobs, a branch up to date with `main` and a merge commit | A repository setting, applied by hand once the three jobs have succeeded in a run on `main`, then read back, `require_extra_approval_for_unattributed_changes` included ([`plan.md`](plan.md#55-the-ruleset-on-main) section 5.5, with its body in section 6.5) | The jobs gate a merge. Until then they run and gate nothing, and `main` takes a direct push, a squash merge and a rebase merge |
| A9 measured with every module's sets in the plugin-test job | [#12][i12] | The job split by test set if it then takes 15 minutes or more, with the patch of [`plan.md`](plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4. **Measured** by [#12][i12] from an empty TestKit home on the work machine; the job's time on the first run of its pull request settles A9 before the merge, with the split where the job takes 15 minutes or more ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9) |
| **[#46][i46]:** the site's workflow takes the step that installs the mirror's init script ([`plan.md` of the fix](46-nested-builds-maven-central-429/plan.md#5-risks), section 5) | [#74][i74]: a later change to `.github/workflows/pages.yml` | The site's build asks the mirror first, so Maven Central's 429 does not fail a publication of the site. Until then `pages.yml` resolves from Central alone |
| **[#46][i46]:** the mirror on a hosted runner ([`plan.md` of the fix](46-nested-builds-maven-central-429/plan.md#4-regression-test), section 4) | The pull request's first CI run, before the merge | No build from an empty Gradle home has resolved through the mirror yet; the nested builds of that CI run, whose home starts empty, are the first. The CI run is later than this file, so this file does not say how it came out |

The other two follow-ups of [`plan.md`](plan.md#13-sequencing-and-follow-ups) section 13 are `pages.yml`, which is
[#13][i13]'s own work (section 4), and the action pins, which stay a known gap (section 8).

## 8. Known gaps

- **No test compares the ruleset with the tree.** `WorkflowsGatingTest` holds the three names as text, because it cannot
  read GitHub's settings. A name changed in the ruleset alone shows as a check that never reports.
- **A workflow file that only GitHub finds invalid.** The gating tests read `ci.yml` as text, and no YAML parser or
  schema is on their classpath. A mistake they do not look for shows as a workflow-file error on the pull request.
- **A command's second line is not read.** `WorkflowsGatingTest` reads each Gradle command of `ci.yml` to the end of its
  line. YAML lets a `run:` value go on to a further-indented line, and an option or a task there, such as
  `--exclude-task=check`, passes every test. No command of `ci.yml` goes on to a second line.
- **No tool moves or watches the action pins.** They stay at their releases until someone moves them, as
  `CONTRIBUTING.md` describes. Each pin's comment has the form Dependabot rewrites, so a later
  `.github/dependabot.yml` can take them over with no change to the workflow.
- **No test watches the plugin-test job's time.** Each unit that adds nested builds adds to it, and nothing fails before
  the job's 60-minute limit. The time shows in each run.
- **No job runs on Windows.** The junction that `ProjectWorkspaceNonFunctionalTest` makes there is tested on a
  contributor's machine alone.
- **A mirror that throttles or is down fails CI ([#46][i46]).** Gradle 9.7.1 goes on to the repository behind the mirror
  when the mirror answers 404 or 403. A 429, a 503 or a refused connection fails the resolution, and Central is not
  asked (checked against a local server). The fix's
  [`plan.md`](46-nested-builds-maven-central-429/plan.md#5-risks), section 5, names "not found" alone for going on.
  Removing the install step restores Central.
- **A later sample that names Central in its build scripts ([#46][i46]).** It asks Central alone unless it reads
  `buildframework.central.mirror`, and no test finds such a sample; `MarkersConsumersGatingTest` holds the one there is.

## 9. The plan's assumptions

The three assumptions of [`plan.md`](plan.md#3-assumptions) section 3 are a follow-up (section 7, first row): the pull
request's first run, the first on a hosted runner, settles them before the merge. It is later than this file, so this
file does not say how they came out: the run's link, the three jobs' times and the outcome of each assumption are in the
resolution comment of [#5][i5]. [`plan.md`](plan.md#54-the-first-hosted-run-and-the-split) section 5.4 says what is done
where one fails; a split or a fix is made on the same branch and recorded in
[`final-implementation.md`](final-implementation.md).

| Assumption | What is known without the run |
|---|---|
| C1: the parent's A9, one job runs every nested-build set in acceptable time, under 15 minutes | An estimate of 3.5 to 11 minutes ([`research/README.md`](research/README.md#the-plugin-test-job)); the time on the machine the work was done on is in [`final-implementation.md`](final-implementation.md#verification) |
| C2: the parent's A10, the root Dokka aggregate runs with no member module | It holds on the machine the work was done on ([`final-implementation.md`](final-implementation.md#verification)) |
| C3: GitHub accepts the workflow file, and the build and every test pass on Linux | Nothing has run on Linux before it |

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
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[i74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[kb-ci]: https://github.com/SpartanLaboratories/KotlinBottools/blob/d08368e1ea900371c2d33e8df98bc4c5a1ee988e/.github/workflows/ci.yml
