# Consequences: observing the creation of a task in the plugin's integration tests

What the change of [`plan.md`](plan.md) does to its surroundings and leaves behind, for
[SpartanLaboratories/SpartanLabsBuildFramework#40][i40]. The build as it landed is
[`final-implementation.md`](final-implementation.md).

## 1. What the change touches

- **Published artifacts:** none. No module's output differs, so no version moves (R-150).
- **Files:** in `build-publishing`'s test sources, `LibrarySamples.kt` (`CREATED` records where it printed, and
  `createdTasks` is new), `BuildFeaturesIntegrationTest.kt` and `ReleaseIntegrationTest.kt`, and the new
  `CreationRecordIntegrationTest.kt`; `CONTRIBUTING.md` (one bullet under "The test harness") and `CHANGELOG.md`
  (`### Fixed`, under `## [Unreleased]`). The plugin, `test-harness`, the other modules, `ci.yml` and the TestKit
  settings are as they were.
- **The module's integration set** has 31 tests where it had 30. The new one is a nested build of one library. No
  other class of the set uses a member that changes.
- **Adoption:** `LibrarySamples.CREATED` is internal to the module's test sources, and the two classes above are all
  that use it. Both read the records. The printed lines that other tests read stay as plan section 3 says, and none of
  them is read where two scripts compile at once.
- **Neighbouring work:**
  - [#8][i8], the publishing plugin. Its `consequences.md` carries this test as a follow-up (section 7: "the cause
    found, and the test made to observe the creation of the tasks in a way that cannot be lost") and as a known gap
    (section 8: "What keeps the lines out of the build's output is not known"), and its `final-implementation.md` marks
    its acceptance row 8 as met but for this test. This change closes the follow-up and the gap: the cause is found and
    the tests no longer observe through the output. Both entries take a closed mark that links here, and the "not
    known" of section 8 a note that it no longer holds.
  - [#42][i42], the API docs job. Its `consequences.md` (follow-up 2, and the second of its known gaps) names this
    issue as the reason the `Plugin tests (TestKit)` job of [the run on `main`][run-main] failed. A run on `main`
    after this change is the first evidence that the job no longer fails for it.

## 2. Follow-ups

1. **Report the race to Gradle.** `compileKotlinScriptModuleTo` replaces and restores the process's `System.out` and
   `System.err` without a lock, so two compiles that overlap can leave a stale stream installed (plan, section 2).
   Gradle is not a repository of the organizations, so whether to file it is left open. The measurement of the plan is
   the reproduction: a build of two projects that share one script, which prints a line at configuration time, run with
   `-Dorg.gradle.unsafe.isolated-projects=true` and no compiled copy of the script in the Gradle user home. A
   stand-alone build for the report is not written.
2. **Convert another printed line when one is seen to be lost.** `LibrarySamples.createdTasks` reads what
   `LibrarySamples.CREATED` records. A sample whose printed line a test reads, and that is seen to lose it, records in
   the same way, with a reader beside `createdTasks`. Open, and it applies only if a line is lost again.
3. **Check the explanation at the next wrapper change.** The KDoc of `LibrarySamples.CREATED` and the bullet of
   `CONTRIBUTING.md` say what Gradle 9.7.1 does. If a later Gradle has fixed its compiler, both are shortened; the
   records need no change.

## 3. The plan's assumptions

The assumptions behind the plan's [Risks](plan.md#5-risks) (section 5).

| Assumption | If it fails |
|---|---|
| The failed hosted run lost its line by the mechanism of [section 2](plan.md#2-root-cause) (Risks 3) | The records read what the build created whatever its output does, so the corrected tests are as reliable as before. The cause of that failure becomes a known gap of its own, and a failure of a corrected test names the plugin's tasks. |
| The mechanism is the same on a hosted Linux runner as on the machine it was measured on (Risks 3) | The fix does not depend on it. The KDoc of `LibrarySamples.CREATED` and the bullet of `CONTRIBUTING.md` are reworded to say where it was seen. |
| Isolated projects and the configuration cache take a file written at configuration time (Risks 4) | `the plugin works with isolated projects, and the configuration cache is reused` fails on the problem in the first build's output, and the sample records the creation another way, for example from a task's own action. |

## 4. Known gaps

- **The cause stays in Gradle.** A `println` of a script of a multi-project build under isolated projects can still lose
  its line while the scripts compile (plan, Risks 2). The two tests that read the creation of tasks no longer depend on
  it, and the printed lines the other tests read are not seen to be exposed.
- **The nested build's output in the failed hosted run is not known.** That its failure was this mechanism's rests on
  its signature (plan, Risks 3): the job log holds the failing assertion at `BuildFeaturesIntegrationTest.kt:101` and
  none of the nested build's output.

[i40]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40
[i42]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/42
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[run-main]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49540466173
