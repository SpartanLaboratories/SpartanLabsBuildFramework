# As built: CI's builds ask a mirror of Maven Central first

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-46-testkit-maven-central-429`.
- **Consequences:** [`../consequences.md`](../consequences.md), the file of the CI unit whose work this fix corrects,
  holds its follow-ups ([section 7](../consequences.md#7-follow-ups-this-unit-leaves)) and known gaps
  ([section 8](../consequences.md#8-known-gaps)).

## As built

- **The init script,** `.github/gradle/maven-central-mirror.init.gradle.kts`: the statements of
  [`plan.md`](plan.md#3-fix) section 3, item 1. It puts Google's mirror of Maven Central before the repositories of
  settings that name Central or the Plugin Portal, and gives the mirror's address in the system property
  `buildframework.central.mirror`.
- **The workflow.** The jobs `build`, `docs` and `nested-build-set` of `.github/workflows/ci.yml` each install the
  script into `~/.gradle` and `build/testkit/home` directly before their Gradle command.
- **The sample.** Each module of `markers-core`'s consumer sample adds the mirror of that property ahead of
  `mavenCentral()`.
- **The tests.** `WorkflowsGatingTest` holds the step, the script and the script's declaration as an input of the tests
  that read it. `MarkersConsumersGatingTest` holds the sample's line. `MavenCentralMirrorIntegrationTest` holds the
  order of the repositories Gradle ends up with, in three offline nested builds.
- **The prose.** `CONTRIBUTING.md` has the bullet under *Continuous integration*, the commands table's row of
  `:build-logic:integrationTest` and the paragraph on `build-logic`'s test sets.

No version line moves: nothing published changes.

## Acceptance

The requirements of [`plan.md`](plan.md#1-requirements) section 1, in their order.

| # | Requirement | As built |
|---|---|---|
| 1 | No build of `ci.yml` depends on Maven Central answering it | Met by the files: each job that runs Gradle installs the script for its own build and its nested builds, and the one sample whose build scripts name Central takes the mirror's address. The run on a hosted runner is a [follow-up](../consequences.md#7-follow-ups-this-unit-leaves). |
| 2 | What the mirror does not hold yet still resolves | Met: Gradle goes on to the repository behind the mirror when the mirror does not have a file. A mirror that throttles or is down is a [known gap](../consequences.md#8-known-gaps). |
| 3 | Nothing else about resolution changes | Met: the script changes no repository a build script names and adds none where settings name neither Central nor the Portal for dependencies, which the integration tests hold; an `exclusiveContent` filter keeps its groups off the mirror (checked on Gradle 9.7.1). Outside `ci.yml` nothing installs the script, so no property is set. |
| 4 | The three required checks keep their names and what they check | Met: no job's name or Gradle command changed, and `WorkflowsGatingTest` holds both. |
| 5 | A module whose nested-build tests join later needs no change to the workflow | Met: the script is installed in the Gradle home that every module's nested builds share. |

## Verification

Run on Windows 11 with Gradle 9.7.1, on the code as it stands:
`./gradlew :build-logic:gatingTest :build-logic:integrationTest :markers-core:gatingTest :markers-core:e2eTest` passes.

| Test set | Tests |
|---|---|
| `build-logic`, gating | 86 in ten classes, 16 of them in `WorkflowsGatingTest` |
| `build-logic`, integration | The 3 of `MavenCentralMirrorIntegrationTest`; the 4 of the Pages assembly are skipped outside Linux |
| `markers-core`, gating | 10 in three classes, 1 of them `MarkersConsumersGatingTest`'s |
| `markers-core`, end-to-end | 9 in two classes, 5 of them `MarkersConsumersEndToEndTest`'s |

## Deviations

- **The gating tests assert more than the plan lists** ([plan section 4](plan.md#4-regression-test)).
  `WorkflowsGatingTest` holds every statement of the init script, in order, not the mirror's address alone, so a change
  to the script changes the test's copy too. `MarkersConsumersGatingTest` holds the whole line that reads the address
  and adds the repository, not the reading alone. A further test of `WorkflowsGatingTest` holds the script's entry in
  the input list of `readsRepositoryFiles()`, without which a change to the script would not rerun the tests that read
  it. A statement that is changed, dropped or commented out then fails on `check`, which the integration and end-to-end
  sets are not on.
- **Two more texts were updated to stay true** ([plan section 3](plan.md#3-fix), which does not list them): the comment
  above the root `integrationTest` in the root `build.gradle.kts`, which said that `build-logic`'s integration set
  starts no nested build, and the paragraph on the test sets in the `build-logic` section of `CONTRIBUTING.md`, which
  described that set as the Pages workflow's assembly script alone.
- **The comments go beyond the plan's** ([plan section 3](plan.md#3-fix), items 1, 2, 4 and 5), to the organization's
  documentation levels. No statement differs for it.
  - The init script says when it runs, what a failing mirror does and that it is security-sensitive, a host other than
    Central being asked first for what the builds run; `ci.yml` says that the job trusts the mirror's files.
  - `MarkersConsumers` says beside its settings, no longer in its KDoc, why they set no repositories mode, and the KDoc
    of `classFileNames` says that it matches a substring of the class file's bytes.
  - `WorkflowsGatingTest` has region markers, and notes beside the code on what its existing tests read.
