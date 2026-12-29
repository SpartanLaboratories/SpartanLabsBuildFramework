# Issue #69 — The test fixtures of a published module (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-69-test-fixtures`.
- **Consequences:** [`consequences.md`](consequences.md).

A section number below is one of the plan's.

## As built

`spartanBuild.testFixtures.publication` says what a module's publication does with its test fixtures, and
`verifyTestFixturesPublication` holds the publication to it. The types, the signatures, the texts of the failures, the
reports and the log lines are the ones the plan gives.

- **The setting** (section [5.1](plan.md#51-the-setting)) is in a block of its own and has no default. Its value
  `PUBLISHED` takes the opt-in of `@ExperimentalSpartanBuildApi`, whose message now says that a change may come in a
  minor release. The value is final once the script and its `afterEvaluate` actions have run, or once one of those
  actions has read what the module publishes.
- **Kept out** (section [5.2](plan.md#52-kept-out)), no variant of the fixtures is published, that of their sources
  included, and their libraries are not in the POM. The other modules of the build can still use them. Where an action
  before the plugin's own chooses the module's jars and reads its artifacts, Gradle takes no change of what is published
  any more: a module that keeps its fixtures out then fails, and any other goes on.
- **Published on purpose** (sections [5.3](plan.md#53-published-on-purpose) and
  [5.4](plan.md#54-the-coordinates-a-consumer-asks-for)), the fixtures are in the API reference, compile in the explicit
  API mode of the module's own code and carry the capability of the coordinates the module is published under, beside
  the project's own where the two differ. A Gradle plugin module has no POM warning for them. In a module that does not
  publish its fixtures on purpose, the mode that its script or another plugin chose for them stands.
- **Two limits** (section [5.4](plan.md#54-the-coordinates-a-consumer-asks-for)) hold for published fixtures of a module
  whose coordinates are not the group and the name of its project. In both, Gradle refuses the build in its own words:
  - a consumer that uses the fixtures of two modules whose projects share a group and a name;
  - a module where something resolves a class path that holds the fixtures, or reads the artifacts of the publication,
    while the module is still being configured.
- **The check** (section [5.5](plan.md#55-the-check)) reads the module metadata a consumer receives. It is on `check` and
  before every publication of a module that publishes a jar, and is skipped while the setting is unset. A capability
  that names the published module itself is none of test fixtures, whatever the module is called; the module is known
  by the name it is published under.
- **The other checks** (section [5.6](plan.md#56-what-the-other-checks-read)) read the fixtures and the libraries they
  bring only while the fixtures are published on purpose. They leave out the module's own jar, and a file that belongs
  to no module, such as Gradle's own API, since no consumer gets it.
- **The documents and the version** (sections [8.1](plan.md#81-the-documents-that-move) to
  [8.3](plan.md#83-the-version)). The README, the CHANGELOG and `CONTRIBUTING.md` describe the setting and the check,
  and the framework's design has three dated notes, in its sections 6.5, 6.6 and 9. The version moves from `1.1.0`,
  which was released without this work, to `1.2.0`, and the entries stand in a section of their own for it.

## Deviations

None from the plan as it stands. It was revised after the first review; what differs from
[the first plan](superseded/plan-2026-12-29.md), and the commit that brought it:

| Difference | Why | Commit |
|---|---|---|
| The explicit API mode of the fixtures is written only in a module that publishes them on purpose (section [5.3](plan.md#53-published-on-purpose)). | It was written in every module, and one a script had chosen was lost. | `2df79a0` |
| The setting is final once the script and its `afterEvaluate` actions have run, or once one of them has read what the module publishes (section [5.1](plan.md#51-the-setting)). It was final at the plugin's first reading. | The compile task of the fixtures now asks for the setting, which may be before the script has set it. | `2df79a0` |
| A module that does not keep its fixtures out goes on where its artifacts were read before the plugin's turn (section [5.2](plan.md#52-kept-out)). | Gradle's refusal failed a module that had set nothing. | `2df79a0` |
| The Java-floor and logging-backend checks leave out files of no module on the fixtures' class path (section [5.6](plan.md#56-what-the-other-checks-read)). | No consumer gets them, and `gradleTestKit()` in the fixtures failed both checks. | `2df79a0` |
| A capability that names the published module itself is none of test fixtures (section [5.5](plan.md#55-the-check)). | A module called `http-test-fixtures` failed the check. | `2df79a0` |
| Two limits of published fixtures are named (section [5.4](plan.md#54-the-coordinates-a-consumer-asks-for)). | Gradle refuses both cases, and the first plan did not say so. | `5a0a524` |
| More test cases: a catalog in which the setting is unset, and the coordinates that decide the capability (section [9.2](plan.md#92-build-publishing-in-memory)). | Nothing listed would have noticed a fault there. | `b101adb` |
| More test cases: a catalog that asks to publish fixtures, fixtures used by another module of the build, and the line at info level (sections [9.2](plan.md#92-build-publishing-in-memory) and [9.3](plan.md#93-build-publishing-nested-builds)). | The first review found them missing. | `78cd8bb` |
| A build that asks for fixtures that are kept out must fail on the library's coordinates and `test-fixtures` (section [9.4](plan.md#94-acceptance-tests-end-to-end)). | Gradle prints no name of a capability, so the first form proved too little. | `2df79a0` |
| Two more limits are named: the mode of the fixtures' compile task is final once something has read it (section [5.3](plan.md#53-published-on-purpose)), and the check knows a module by its published name alone (section [5.5](plan.md#55-the-check)). | A build or a check fails there, and the plan did not say so. | `572e271` |
| More test cases: two outcomes of the explicit API mode, coordinates that differ in the group alone, and Gradle's refusals after an early reading, with their words (section [9.2](plan.md#92-build-publishing-in-memory)). | Only trials had shown them, or a test took any failure for the right one. | `572e271` |
| The version is `1.2.0`, and not `1.1.0` (section [8.3](plan.md#83-the-version)). | `1.1.0` was released without this work. | `562e0ad` |

## Verification

On 2026-12-29, at version `1.2.0`, on Linux, on the finished code and with most of the nested builds' downloads already
in place. A time is that of the whole command.

| Command | Result | Time |
|---|---|---|
| `./gradlew :build-publishing:check` | passed, 489 tests in `test`, with detekt and `apiCheck` | 1 min 44 s |
| `./gradlew assemble` | passed, 7 tasks run and 38 up to date | 9 s |
| `./gradlew dokkaGeneratePublicationHtml --rerun-tasks` | passed, all 23 tasks run, without a warning; `build/dokka/html` has pages for `TestFixturesSettings` and `TestFixturesPublication` | 1 min 12 s |
| `./gradlew :build-base:test --rerun :build-base:integrationTest --rerun :build-publishing:test --rerun :build-publishing:integrationTest --rerun :acceptance-tests:test --rerun :acceptance-tests:e2eTest --rerun :acceptance-tests:nonfunctionalTest --rerun --continue` | passed, 836 tests: 87, 21, 489, 124, 11, 99 and 5 | 11 min 35 s |
| `./gradlew :build-logic:test --tests '*ReleaseDocumentsGatingTest' --rerun` | passed, 3 tests | 4 s |

The last two rows ran before the last changes to the code, which reworded KDoc and line comments alone.

- **No test failed or was skipped** in these runs.
- **What the sets had before this work:** 101 tests in `:build-publishing:integrationTest`, and 94 and 4 in the two
  acceptance sets ([#68's record](../68-kotlin-consumer-floor/final-implementation.md#verification)). The times are
  single runs.
- **The README and `CONTRIBUTING.md` keep the time they give for a first run,** about half an hour, which was not
  measured.
- **Not shown by these runs:** what section [9.5](plan.md#95-what-is-not-proved) lists.
