# Issue #69 — The test fixtures of a published module (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-69-test-fixtures`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to its surroundings (sections 1 to 6),
  the follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

`spartanBuild.testFixtures.publication` says what a module's publication does with its test fixtures, and
`verifyTestFixturesPublication` holds the publication to it. The types, the signatures, the texts of the failures, the
reports and the log lines are the ones the plan gives. Which files are new and which change is in
[`consequences.md`](consequences.md#2-blast-radius-in-this-repository) section 2, and what a module or its consumer can
still meet is among the [known gaps](consequences.md#8-known-gaps).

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
- **The check** (section [5.5](plan.md#55-the-check)) reads the module metadata a consumer receives. It is on `check`
  and before every publication of a module that publishes a jar, and is skipped while the setting is unset. A capability
  that names the published module itself is none of test fixtures, whatever the module is called; the module is known by
  the name it is published under.
- **The other checks** (section [5.6](plan.md#56-what-the-other-checks-read)) read the fixtures and the libraries they
  bring only while the fixtures are published on purpose. They leave out the module's own jar, and a file that belongs
  to no module, such as Gradle's own API, since no consumer gets it.
- **The tests** (section [9](plan.md#9-test-plan)). Nine classes are new, eight in `build-publishing` and one in
  `acceptance-tests`, each in the set the plan gives.
- **The documents and the version** (sections [8.1](plan.md#81-the-documents-that-move) to
  [8.3](plan.md#83-the-version)). The README, the CHANGELOG and `CONTRIBUTING.md` describe the setting and the check,
  and the framework's design has three dated notes, in its sections 6.5, 6.6 and 9. The version moves from `1.1.0`,
  which was released without this work, to `1.2.0`, and the entries stand in a section of their own for it.

## Acceptance

The points of the table in [section 1](plan.md#how-the-points-of-the-issue-are-met), in their order.

| # | Point | As built |
|---|---|---|
| 1 | Settings for a module's test fixtures | Met by one setting with the values `KEPT_OUT` and `PUBLISHED`. `AppliedPluginsComponentTest` holds that it has no default and that nothing reads it before the script has run. In `SettingsBlocksIntegrationTest` a script sets it and reads it back. `TestFixturesPublicationComponentTest` holds which value counts where an `afterEvaluate` sets one |
| 2 | Kept out of the publication, with a published-output check, the seventh | Met. `TestFixturesPublicationComponentTest` has neither kind of module publish a variant, in every order of the plugins. In `TestFixturesPublicationIntegrationTest` the module metadata and the POM hold nothing of the fixtures, and the check names two variants that a script adds. In `TestFixturesEndToEndTest` another build compiles against such a library and does not find its fixtures. `ChecksNamesGatingTest` holds the seven names |
| 3 | Published as a variant on purpose | Met. `TestFixturesPublicationIntegrationTest` has the variants, the capability of other coordinates and the pages of the reference, and a fixture without KDoc or without a modifier fails. In `TestFixturesChecksIntegrationTest` the two floors and the logging rule hold for the fixtures and for what they bring. In `TestFixturesEndToEndTest` another build compiles and runs its tests against them |
| 4 | Unset, fixtures are published as Gradle publishes them today | Met. `TestFixturesPublicationComponentTest` has the three variants of a library and the two of a plugin module, in every order of the plugins. In it a mode that a script chose for the fixtures stands, and a module goes on where its artifacts are read early. `ChecksRegistrationComponentTest` and `TestFixturesChecksComponentTest` hold that no check builds anything for the fixtures, and in `LibraryConventionsEndToEndTest` the new check is skipped in `check` |
| 5 | What KotlinBottools' move ([KotlinBottools#89][kb89]) showed: three variants, the sources' one among them, and a publication that is added only after the script ran | Met. The framework adds its publication after the script too, and in `TestFixturesPublicationComponentTest` a library that keeps its fixtures out publishes none of the three, also where the script applies `java-test-fixtures` only in an `afterEvaluate` |
| 6 | What WebTools' multiplatform move needs | Met for what this work settles: the names say nothing of the JVM, and `ChecksNamesGatingTest` holds the check's. The multiplatform support is [#15][i15]'s (section [12](plan.md#provides-to)) |
| 7 | Whether the classes of published fixtures are held to the Kotlin floor | They are. `VerifyKotlinFloorComponentTest` holds the findings and their texts, and `TestFixturesChecksIntegrationTest` has them on a real build |
| 8 | Which kinds of module the check is for | A library and a Gradle plugin module. `GradlePluginModuleComponentTest` has it before the module's own publication and a marker's, and `VersionCatalogModuleComponentTest` has it off in a catalog, at each value and unset |

## Deviations

From the plan as it stands:

1. **Six test classes hold cases the plan does not list** (sections [9.2](plan.md#92-build-publishing-in-memory) to
   [9.4](plan.md#94-acceptance-tests-end-to-end)). Each case holds something the design says and the listed cases leave
   untested, in the set that the framework's design gives it ([its section 7.3][fd-73]). There is no test class that the
   plan does not name.
   - **`VerifyTestFixturesPublicationComponentTest`:** a variant with two capabilities of test fixtures is named with
     both, and at `PUBLISHED` the variant of the fixtures' sources alone is not enough (section
     [5.5](plan.md#55-the-check)).
   - **`TestFixturesChecksComponentTest`:** what the three other checks build where the script applies
     `java-test-fixtures` only in an `afterEvaluate`, and that a module without that plugin has no configuration more
     (section [5.6](plan.md#56-what-the-other-checks-read)).
   - **`VerifyKotlinFloorComponentTest` and `VerifyNoLoggingBackendComponentTest`:** two lists of different length fail
     each check (section [5.8](plan.md#58-failures-mutability-and-concurrency)). In the first, a standard library that
     the module metadata and the fixtures' class path both give is reported once (section 5.6).
   - **`TestFixturesPublicationIntegrationTest`:** the POM warnings of a Gradle plugin module are there while the
     setting is unset, and gone where it publishes its fixtures on purpose (section
     [5.3](plan.md#53-published-on-purpose)).
   - **`TestFixturesEndToEndTest`:** the check passes in each library before it is published (section 5.5).
2. **The README says two things more than the plan's text for it** (section [8.1](plan.md#81-the-documents-that-move)):
   that a build fails where something reads the explicit API mode of published fixtures before the plugin has set it,
   and by what the check knows a variant of test fixtures. Both are the plan's own (sections 5.3 and 5.5) and rest on
   its trials (section [2.2](plan.md#22-the-facts-this-work-rests-on)). The author of a library can meet either.

## Differences from the superseded plan

These are no deviations: the plan as it stands has them all. The table gives what differs from the version that plan
replaces, [`superseded/plan-2026-12-29.md`](superseded/plan-2026-12-29.md): why it differs, what that part of the design
rests on, in [the roadmap][rm] or [the framework's design][fd], and the commits that hold it.

| Difference | Why | Rests on | Commits |
|---|---|---|---|
| The explicit API mode of the fixtures is written only in a module that publishes them on purpose (section [5.3](plan.md#53-published-on-purpose)), and not in every module that has them | Written everywhere, it replaced a mode that a script or another plugin had chosen, also while the setting is unset, where nothing may move | [Roadmap, 8][rm-8] | `2df79a0`, `5a0a524` |
| The setting is final once the script and its `afterEvaluate` actions have run, or once one of them has read what the module publishes (section [5.1](plan.md#51-the-setting)), and not at the plugin's first reading | The plugin asks for it as Gradle makes the fixtures' compile task, which may be before the script has set it | [Design, 6.5][fd-65] | `2df79a0`, `5a0a524` |
| A module that does not keep its fixtures out goes on where its artifacts were read before the plugin's turn (section [5.2](plan.md#52-kept-out)) | Gradle's refusal failed a module that had set nothing | [Roadmap, 8][rm-8] | `2df79a0` |
| The Java-floor and the logging-backend check leave out files of no module on the fixtures' class path (section [5.6](plan.md#56-what-the-other-checks-read)) | No consumer gets them, and fixtures that bring `gradleTestKit()` failed both checks | [Design, 6.6][fd-66] | `2df79a0`, `5a0a524` |
| A capability that names the published module itself is none of test fixtures (section [5.5](plan.md#55-the-check)) | A library called `http-test-fixtures` failed the check while it kept its fixtures out | [Design, 6.6][fd-66] | `2df79a0` |
| Two limits of a module under other coordinates than its project's are named: two modules whose projects share a group and a name, and fixtures in use while the module is still being configured (section [5.4](plan.md#54-the-coordinates-a-consumer-asks-for)) | Gradle refuses both, and that version does not say so | [Design, 6.5][fd-65] | `5a0a524` |
| Two more limits are named: the mode of the fixtures' compile task is final once something has read it (section 5.3), and the check knows a module by its published name alone (section 5.5) | The build or the check fails there, and that version does not say so | [Roadmap, 8][rm-8]; [design, 6.6][fd-66] | `572e271`, `9deefea` |
| Test cases for a catalog in which the setting is unset, and for the coordinates that decide the capability (section [9.2](plan.md#92-build-publishing-in-memory)) | No case that version lists fails on a fault there | [Design, 7.3][fd-73] | `b101adb` |
| Test cases for a catalog at `PUBLISHED`, for fixtures that another module of the build uses, and for the line at info level (sections 9.2 and [9.3](plan.md#93-build-publishing-nested-builds)) | The design says all three, and no case that version lists holds them | [Design, 7.3][fd-73] | `78cd8bb` |
| Where another build asks for fixtures that are kept out, the test wants the library's coordinates and `test-fixtures` in Gradle's refusal (section [9.4](plan.md#94-acceptance-tests-end-to-end)) | A test of the failure alone takes any failure for this one | [Design, 7.3][fd-73] | `2df79a0` |
| Test cases for two outcomes of the explicit API mode, for coordinates that differ in the group alone, and for Gradle's refusals after an early reading, with their words (section 9.2) | Trials alone had shown the first two, and a test that expects a refusal took any failure for it | [Design, 7.3][fd-73] | `572e271` |
| The KDoc and the line comments of seven source files say more, or say it otherwise (section [6](plan.md#6-file-by-file-changes)) | They left open when each check reads the fixtures, why a refusal of Gradle's is caught, and what the scan reads of the file | – | `7c7b2c2`, `25b1ebf` |
| The version is `1.2.0`, and not `1.1.0` (section [8.3](plan.md#83-the-version)) | `1.1.0` was released without this work, and a new setting is a feature release | [Roadmap, 10.2][rm-102] | `562e0ad` |

## Verification

On 2026-12-29, at version `1.2.0`, on Linux, on the finished code and with most of the nested builds' downloads already
in place. A time is the one Gradle gives for the build.

| Command | Result | Time |
|---|---|---|
| `./gradlew :build-publishing:check` | passed, 489 tests in `test`, with detekt and `apiCheck` | 1 min 44 s |
| `./gradlew :build-base:check :acceptance-tests:check` | passed, 87 and 11 tests in `test`, with `apiCheck` in both, and with detekt and Gradle's plugin validation in `build-base` | 1 min 9 s |
| `./gradlew assemble` | passed, 7 tasks run and 38 up to date | 9 s |
| `./gradlew dokkaGeneratePublicationHtml --rerun-tasks` | passed, all 23 tasks run, without a warning; `build/dokka/html` has pages for `TestFixturesSettings` and `TestFixturesPublication` | 1 min 12 s |
| `./gradlew :build-base:test --rerun :build-base:integrationTest --rerun :build-publishing:test --rerun :build-publishing:integrationTest --rerun :acceptance-tests:test --rerun :acceptance-tests:e2eTest --rerun :acceptance-tests:nonfunctionalTest --rerun --continue` | passed, 836 tests: 87, 21, 489, 124, 11, 99 and 5 | 11 min 35 s |
| `./gradlew :build-logic:test --tests '*ReleaseDocumentsGatingTest' --rerun` | passed, 3 tests | 4 s |

The last two rows ran before the last changes to the code, which reworded KDoc and line comments alone.

The sets of the changed modules that start nested builds, each row in a run of its own:

| Set | Before this work | With it |
|---|---|---|
| `:build-base:integrationTest` | 21 tests, 1 min 46 s | 21 tests, 50 s |
| `:build-publishing:integrationTest` | 101 tests, 4 min 8 s | 124 tests, 4 min 12 s |
| `:acceptance-tests:e2eTest` and `:acceptance-tests:nonfunctionalTest` | 94 and 4 tests, 6 min 9 s with `--max-workers=2` ([#68's record][r68]) | 99 and 5 tests, 9 min 23 s |

- **No test failed or was skipped** with this work. Detekt is off in `acceptance-tests` ([#82][i82]).
- **The times of the second table are single runs,** so a small difference says nothing of this change. The runs with
  this work are from before the last changes to the code, which added no test to these sets.
- **The README and `CONTRIBUTING.md` keep the time they give for a first run,** about half an hour, which was not
  measured.
- **Not shown by these runs:** what section [9.5](plan.md#95-what-is-not-proved) lists.

[fd]: ../1-jvm-build-framework/architecture.md
[fd-65]: ../1-jvm-build-framework/architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing
[fd-66]: ../1-jvm-build-framework/architecture.md#66-the-published-output-checks-build-publishing
[fd-73]: ../1-jvm-build-framework/architecture.md#73-where-each-plugin-gets-tested
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i82]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/82
[kb89]: https://github.com/SpartanLaboratories/KotlinBottools/issues/89
[r68]: ../68-kotlin-consumer-floor/final-implementation.md#verification
[rm]: ../65-roadmap-after-1-0-0/architecture.md
[rm-8]: ../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability
[rm-102]: ../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies
