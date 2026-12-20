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
  - [#8][i8], the publishing plugin. Its `consequences.md` carried this test as a follow-up (section 7: "the cause
    found, and the test made to observe the creation of the tasks in a way that cannot be lost") and as a known gap
    (section 8: "What keeps the lines out of the build's output is not known"), and its `final-implementation.md` marks
    its acceptance row 8 as met but for this test. This change closes both: the cause is found and the tests no longer
    observe through the output. The closed marks, each with a link here, are in
    [section 7's row](../1-jvm-build-framework/8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves) and in
    [section 8's entry](../1-jvm-build-framework/8-publishing-plugin/consequences.md#8-known-gaps) of that file. The
    "not known" of section 8 and the exception of acceptance row 8 no longer hold, and section 8's entry says so; its
    `final-implementation.md` stays as it landed.
  - [#42][i42], the API docs job. Its `consequences.md` (follow-up 2, the `main` row of its assumptions and the second
    of its known gaps) names this issue as open and as the reason the `Plugin tests (TestKit)` job of
    [the run on `main`][run-main] failed. Those entries stay as that change landed, and follow-up 4 closes them.

## 2. Follow-ups

1. **Report the race to Gradle.** `compileKotlinScriptModuleTo` replaces and restores the process's `System.out` and
   `System.err` without a lock, so two compiles that overlap can leave a stale stream installed (plan, section 2).
   Gradle is not a repository of the organizations, so whether to file it is left open. The measurement of the plan is
   the reproduction: a build of two projects that share one script, which prints a line at configuration time, run with
   `-Dorg.gradle.unsafe.isolated-projects=true` and no compiled copy of the script in the Gradle user home. A
   stand-alone build for the report is not written. Open.
2. **Convert another printed line when one is seen to be lost.** `LibrarySamples.createdTasks` reads what
   `LibrarySamples.CREATED` records. A sample whose printed line a test reads, and that is seen to lose it, records in
   the same way, with a reader beside `createdTasks`. Open, and it applies only if a line is lost again.
3. **Check the explanation at the next wrapper change.** The KDoc of `LibrarySamples.CREATED`, the comment in its script
   and the bullet of `CONTRIBUTING.md` say what Gradle 9.7.1 does. If a later Gradle has fixed its compiler, they are
   shortened; the records need no change. Open, and it is due with the next wrapper change.
4. **Mark the entries of [#42][i42] closed once a run on `main` passes the job.** They name this issue as open:
   follow-up 2, the `main` row of its assumptions and the second of its known gaps. When a run on `main` after this
   change passes `Plugin tests (TestKit)`, each takes a closed mark with a link here, and no other edit. A run that
   fails a corrected test does not close them, and its failure names the plugin's tasks (section 3). Open, and it waits
   for that run.

## 3. The plan's assumptions

The assumptions behind the plan's [regression test](plan.md#4-regression-test) (section 4) and
[Risks](plan.md#5-risks) (section 5), and their outcome in [the build](final-implementation.md#verification). None
failed.

| Assumption | Outcome |
|---|---|
| The failed hosted run lost its line by the mechanism of [section 2](plan.md#2-root-cause) (Risks 3) | Not established, and no run of the build can establish it: the second known gap (section 4). The corrected tests read what the build created whatever its output does, so they do not depend on it. If a hosted run fails one of them, the failure names the plugin's tasks, and the cause of the earlier failure becomes a known gap of its own. |
| The mechanism is the same on a hosted Linux runner as on the machine it was measured on (Risks 3) | Not established: every run is on one Windows machine, the third known gap (section 4). The fix does not depend on it. If it differs, the KDoc of `LibrarySamples.CREATED`, the comment in its script and the bullet of `CONTRIBUTING.md` are reworded to say where it was seen. |
| Isolated projects and the configuration cache take a file written at configuration time (Risks 4) | Holds: `the plugin works with isolated projects, and the configuration cache is reused` passes in every run with the write in the sample. |
| A build whose script has replaced its own standard output is in the state in which Gradle's compiler can leave a build, and it does not disturb the daemon's later builds (regression test, plan section 4) | Holds in every run, and nothing beyond the runs confirms it. The test's stream discards every thread's prints, and the one the compiler leaves discards those of the compiling thread (plan, section 2): the test shows that the printed line is lost and the record is not, and the likeness of the two states is read from the mechanism. That the builds that follow it are undisturbed is observed, the classes that run after the test in the module's integration set reading their builds' output and passing, and Gradle documents no such guarantee. A Gradle that stops a script from replacing its standard output fails the test at its first assertion, with the build's output. |

## 4. Known gaps

- **The cause stays in Gradle.** A `println` of a script of a multi-project build under isolated projects can still lose
  its line while the scripts compile (plan, Risks 2). The two tests that read the creation of tasks no longer depend on
  it, and the printed lines the other tests read are not seen to be exposed.
- **The nested build's output in the failed hosted run is not known.** That its failure was this mechanism's rests on
  its signature (plan, Risks 3): the job log holds the failing assertion at `BuildFeaturesIntegrationTest.kt:101` and
  none of the nested build's output.
- **The tests have run on Windows alone.** Every run of the build, and every measurement of the plan, is on one Windows
  11 machine (plan, Risks 3). The first run of the module's integration set on Linux is the hosted job
  `Plugin tests (TestKit)`.
- **The race has no test of its own.** No test makes two of Gradle's script compiles overlap.
  `CreationRecordIntegrationTest` shows that the records survive a script whose standard output is gone, not that they
  survive what the compiler does (plan, section 4, *What it does not prove*).

[i40]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40
[i42]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/42
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[run-main]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49540466173
