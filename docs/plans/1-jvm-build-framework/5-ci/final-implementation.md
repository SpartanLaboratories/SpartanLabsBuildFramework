# Issue #5 — Continuous integration (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-5-ci`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

## As built

- **The root tasks.** `build.gradle.kts` registers `integrationTest`, `e2eTest` and `nonfunctionalTest`, each printing
  one line, as [`plan.md`](plan.md#52-the-root-tasks) section 5.2 has them. `RootBuildFilesGatingTest` compares their
  names with `TestSet.nestedBuildTaskNames`.
- **The workflow.** `.github/workflows/ci.yml` has the keys and values of [`plan.md`](plan.md#61-githubworkflowsciyml)
  section 6.1, with one plugin-test job. The workflow folder is an input of `build-logic`'s `gatingTest` and `test`.
- **The agreement test.** `WorkflowsGatingTest` has eleven tests: the nine of
  [`plan.md`](plan.md#62-workflowsgatingtestkt) section 6.2 and two more (deviation 2).
- **The prose.** `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the texts of
  [`plan.md`](plan.md#63-the-root-script-the-build-script-the-root-files-test-and-the-prose) section 6.3.

The plugin-test job is not split ([`plan.md`](plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4), and the
ruleset on `main` is not applied: it is a [follow-up](consequences.md#7-follow-ups-this-unit-leaves).

## Acceptance

The acceptance criteria of [#5][i5], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | `ci.yml` runs the three jobs on every push and pull request to `main`, with commands that name set-level tasks, never modules | Met by the file; `WorkflowsGatingTest` holds its names, triggers, conditions and commands. Its first run on GitHub is the pull request's (criterion 5). |
| 2 | Actions pinned by commit; `contents: read` only | Met; `WorkflowsGatingTest` holds both. |
| 3 | The agreement test of the job names passes | Met ([Verification](#verification)). |
| 4 | The ruleset on `main` named as a repository setting to apply | Met: [`plan.md`](plan.md#55-the-ruleset-on-main) section 5.5 names it and section 6.5 has its body. |
| 5 | A9 and A10 first settled by this unit, with the architecture's remedy where one is false | Settled by the pull request's first run, which is later than this file: [`consequences.md`](consequences.md#9-the-plans-assumptions) section 9 says how, and where the outcome is recorded. |
| 6 | The repository builds with its tests green; both version lines at `1.0.0-SNAPSHOT` | Met ([Verification](#verification)); `gradle.properties` is unchanged. |
| 7 | The README has this unit's part, the CHANGELOG its entry | Met: the README's section **Continuous integration** and the entry under `## [Unreleased]`. |

## Deviations

1. **`./gradlew build --warning-mode all` prints one warning** ([`plan.md`](plan.md#9-test-plan) section 9, whose
   command table expects none). It is Gradle's deprecation of a toolchain "installed via auto-provisioning without
   toolchain repositories", raised while `:test-harness` is configured. It comes from the machine's JDK 21, is a known
   gap of the repository's build
   ([`../3-repository-build/consequences.md`](../3-repository-build/consequences.md#8-known-gaps), section 8), and is
   not from this change: the root tasks add no warning here, as they added none in the sample of
   [`research/README.md`](research/README.md#the-probe). Nothing was changed for it.

2. **`WorkflowsGatingTest` has eleven tests, not nine** ([`plan.md`](plan.md#62-workflowsgatingtestkt) sections 6.2 and
   9), so the gating set of `build-logic` has 46, not 44. The code of the plan's nine stands as written; two follow
   them, and the class KDoc has a paragraph for their rules:
   - `the CI workflow has three Gradle commands, with no option that leaves work out`: `./gradlew` occurs three times in
     `ci.yml`, and `--stacktrace` and `--continue` are the commands' only options. The plan's commands test reads only a
     command on its step's first line and leaves its options out, so a command in a named step or a block, or an option
     such as `--dry-run` or `--exclude-task`, passed it. What neither test reads, a command's second line, is a [known
     gap](consequences.md#8-known-gaps).
   - `only a newer push to a pull request cancels a CI run`: the concurrency block is the one of section 6.1, and no job
     has one of its own. The plan has no test of it.

   Both are in the gating set, where the design has the checks of what scripts, catalog and workflows must agree on
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3), and both hold with the
   split of section 6.4 too.

3. **The sources' comments are not the plan's, word for word** ([`plan.md`](plan.md#6-file-by-file-changes) sections 6.1
   to 6.3), to the organization's documentation levels (R-11). No key, value, code or test differs for it, and the
   design the plan details fixes no comment
   ([`../architecture.md`](../architecture.md#610-continuous-integration-githubworkflowsciyml), section 6.10).
   - `ci.yml` also says why its token may only read, that no step after a checkout holds it, that each job that runs
     Gradle installs the toolchain's JDK, and what a job's limit is for.
   - `WorkflowsGatingTest` says how the files are read beside the code that reads them, and no longer in the class KDoc:
     the line ends, the values `inEachJob` returns, the trigger block and the release of `setup-gradle`. It marks two
     texts as YAML for the editor.
   - `RootBuildFilesGatingTest` and the root `build.gradle.kts` both say that the test reads the list of set tasks from
     the script's text, so a reformatted loop fails it.
   - `build-logic/build.gradle.kts` names more of the files the gating tests read, above `repositoryDir`.

No other code, test or prose differs from the plan.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The
times are of the whole command, with the Gradle caches and the TestKit home (1.1 GB) filled. Each run is of the code as
it stands, some under other comments; the first is of the files as they are.

| Run | Time | Outcome |
|---|---|---|
| `./gradlew :build-logic:gatingTest` | 5 seconds | Passes: 46 tests in seven classes, 11 of them in `WorkflowsGatingTest` and 14 in `RootBuildFilesGatingTest`. |
| `./gradlew e2eTest` | 1 second | Passes; `:e2eTest` alone runs, and prints its line. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --dry-run` | 1 second | Selects `:integrationTest`, `:test-harness:integrationTest`, `:e2eTest`, `:nonfunctionalTest` and `:test-harness:nonfunctionalTest`, with what the module's two need. |
| `./gradlew build --warning-mode all` | 10 seconds | Passes, with the one warning of deviation 1 when the build is configured, and none when the configuration cache entry is reused. `:build-logic:test` runs 113 tests and `:test-harness:test` 234. Compilation was up to date. |
| `./gradlew dokkaGeneratePublicationHtml` | 2 seconds | Passes with no member module; the task was up to date. |
| `./gradlew dokkaGeneratePublicationHtml --rerun` | 6 seconds | Passes with no member module and no Dokka warning; the task ran. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue` | 1 minute 57 seconds | Passes. `:test-harness:integrationTest` runs 31 tests in three classes (70 seconds) and `:test-harness:nonfunctionalTest` 27 in nine (42 seconds). The three root tasks print their lines. |

No test failed or was skipped.

Each of the two tests of deviation 2 fails when its rule is broken in `ci.yml`: the first on a Gradle command added in a
named step, on one added in a `run: |` block, on `--dry-run` and on `--exclude-task=check`; the second on a group named
after the branch, on `cancel-in-progress: false` and on a job with a concurrency block of its own.

With the patch of [`plan.md`](plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4 applied to a copy of the
tree, the gating set passes with 46 tests too. It fails there with a set left out of the matrix, and with a limit of 45
minutes on the job of the sets.

[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
