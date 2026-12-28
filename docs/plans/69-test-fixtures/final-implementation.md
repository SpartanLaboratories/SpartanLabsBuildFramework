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
  minor release. The value is final once the plugin has read it.
- **Kept out** (section [5.2](plan.md#52-kept-out)), no variant of the fixtures is published, that of their sources
  included, and their libraries are not in the POM.
- **Published on purpose** (sections [5.3](plan.md#53-published-on-purpose) and
  [5.4](plan.md#54-the-coordinates-a-consumer-asks-for)), the fixtures are in the API reference, compile in the explicit
  API mode of the module's own code and carry the capability of the coordinates the module is published under. A Gradle
  plugin module has no POM warning for them.
- **The check** (section [5.5](plan.md#55-the-check)) reads the module metadata a consumer receives. It is on `check` and
  before every publication of a module that publishes a jar, and is skipped while the setting is unset.
- **The other checks** (section [5.6](plan.md#56-what-the-other-checks-read)) read the fixtures and the libraries they
  bring only while the fixtures are published on purpose.
- **The documents and the version** (sections [8.1](plan.md#81-the-documents-that-move) to
  [8.3](plan.md#83-the-version)). The README, the CHANGELOG and `CONTRIBUTING.md` describe the setting and the check,
  and the framework's design has three dated notes, in its sections 6.5, 6.6 and 9. The version stays `1.1.0`, which is
  not released yet, and the entries stand in its section.

## Deviations

1. **There are test cases the plan does not list** (sections
   [9.2](plan.md#92-build-publishing-in-memory) and [9.3](plan.md#93-build-publishing-nested-builds)). Each holds
   something the design says that no listed case would notice if it broke.
   - `VersionCatalogModuleComponentTest`: a catalog with Kotlin in which the setting is unset as well. The check then has
     two reasons to be skipped (section [5.5](plan.md#55-the-check)), and the listed case, with the setting on, does not
     show which one a build reports. It is that the module publishes no jar.
   - `TestFixturesPublicationComponentTest`: coordinates that the script states in an `afterEvaluate`. The capability is
     taken from the coordinates after those actions (section
     [5.4](plan.md#54-the-coordinates-a-consumer-asks-for)), and coordinates stated earlier do not show that.
   - `TestFixturesPublicationComponentTest`: other coordinates while the fixtures are kept out or the setting is unset.
     No capability is added there, since unset nothing moves (section [1](plan.md#1-requirements)), and the listed cases
     look at published fixtures alone.
   - `VersionCatalogModuleComponentTest`: a catalog with Kotlin and test fixtures whose setting is `PUBLISHED`. It
     publishes its TOML file alone, and the test-fixtures check is out of `check` and skipped because the module
     publishes no jar. No check builds the jar of the fixtures. The listed case has the setting at `KEPT_OUT`, with
     which the fixtures are not read in any kind of module.
   - `TestFixturesPublicationIntegrationTest`: another module of the same build compiles a test against fixtures that are
     kept out, and one against fixtures published under another artifact id, asked for by the project. Both settings
     leave the use inside the build as it is (sections [5.2](plan.md#52-kept-out) and
     [5.4](plan.md#54-the-coordinates-a-consumer-asks-for)). Each has a nested build of its own, since fixtures that are
     not found fail a whole build.
   - `TestFixturesPublicationIntegrationTest`: the line at info level (section
     [5.3](plan.md#53-published-on-purpose)) is there for a module that publishes its fixtures on purpose, and not for
     one with the same setting and no `java-test-fixtures`.

## Verification

On 2026-12-28, at version `1.1.0`, on Linux, on the finished code and with the nested builds' downloads already in
place. `--rerun` makes a task run again whose result is up to date; a time is that of the whole command.

| Command | Result | Time |
|---|---|---|
| `./gradlew assemble` | passed, 12 tasks run and 33 up to date | 3 s |
| `./gradlew :build-base:check :build-publishing:check :acceptance-tests:check` | passed, 5 tasks run and 50 up to date, the tests and detekt among them | 2 s |
| `./gradlew :build-base:test --rerun :build-publishing:test --rerun :acceptance-tests:test --rerun` | passed, 87, 478 and 11 tests | 1 min 5 s |
| `./gradlew :build-logic:test --tests '*ReleaseDocumentsGatingTest' --rerun` | passed, 3 tests | 3 s |
| `./gradlew :build-base:integrationTest --rerun` | passed, 21 tests | 51 s; before this work, 21 tests in 1 min 47 s |
| `./gradlew :build-publishing:integrationTest --rerun` | passed, 121 tests | 3 min 28 s; before this work, 101 tests in 4 min 8 s |
| `./gradlew :acceptance-tests:e2eTest --rerun :acceptance-tests:nonfunctionalTest --rerun` | passed, 99 and 5 tests | 9 min 23 s; [#68's record](../68-kotlin-consumer-floor/final-implementation.md#verification) has 94 and 4 tests in 6 min 9 s |
| `./gradlew dokkaGeneratePublicationHtml` | passed; `build/dokka/html` has pages for `TestFixturesSettings` and `TestFixturesPublication` | 38 s |

- **No test failed or was skipped** in these runs.
- **Four test cases came after these runs:** one in `VersionCatalogModuleComponentTest` and three in
  `TestFixturesPublicationIntegrationTest`. With them `./gradlew :build-publishing:check` passed with 479 tests in
  `test`, and `TestFixturesPublicationIntegrationTest`, run by itself, with 14. The other integration classes were not
  run again.
- **The times are single runs.** The acceptance sets were not timed on the code before this work.
- **The README and `CONTRIBUTING.md` keep the time they give for a first run,** about half an hour, which was not
  measured.
- **Not shown by these runs:** what section [9.5](plan.md#95-what-is-not-proved) lists.
