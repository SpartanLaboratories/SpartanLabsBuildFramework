# Issue #23 — The latest release builds test-harness and acceptance-tests (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-23-self-hosting`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to the repository (section 2), the
  follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

The framework's latest release, `1.0.0` as Maven Central serves it, builds `test-harness` and `acceptance-tests`.
`build-logic` builds every other module. Every statement and every test is the one the plan gives in
[section 6](plan.md#6-file-by-file-changes). Some comments say more than there, which is the one deviation below.

- **The release is named once** (sections [5.1](plan.md#51-what-names-the-release) and
  [6.1](plan.md#61-settingsgradlekts)). `settings.gradle.kts` imports
  `io.github.spartanlaboratories:build-catalog:1.0.0` as the catalog `spartan`.
- **The root script** (sections [5.2](plan.md#52-one-copy-of-each-carried-tool) and
  [6.2](plan.md#62-buildgradlekts)) requests the release's JVM library plugin with `apply false`. Beside it stand detekt
  and the binary-compatibility validator, from `gradle/libs.versions.toml`, so the whole build loads one copy of each.
- **The two modules' scripts** (sections [5.3](plan.md#53-what-each-module-takes-and-from-where) to
  [5.5](plan.md#55-the-test-sets), [6.3](plan.md#63-test-harnessbuildgradlekts) and
  [6.4](plan.md#64-acceptance-testsbuildgradlekts-and-its-api-dump)) apply that plugin by its alias, then
  `buildframework.nested-build-tests`. Each sets Java 17 and Kotlin's API version 2.4, declares the standard library and
  names the module's test sets, five in `test-harness` and three in `acceptance-tests`.
- **What the scripts switch off** (section [5.4](plan.md#54-what-the-sources-do-not-meet)) is detekt in both modules,
  and in `test-harness` explicit API mode and the API check too. `acceptance-tests` has an empty API dump,
  `api/acceptance-tests.api`, and leaves logback out of its tests' run time.
- **Dependabot** (section [6.5](plan.md#65-githubdependabotyml-new)). `.github/dependabot.yml` allows the imported
  catalog and nothing else. It looks once a week, and its commits have the type `build`.
- **The tests** (sections [6.6](plan.md#66-build-logicbuildgradlekts) to [6.9](plan.md#69-acceptance-tests-tests) and
  [9.1](plan.md#91-the-tests)). Fourteen are new, all in the gating set: five in `build-logic`, four in `test-harness`
  and five in `acceptance-tests`. The classes `HarnessModuleGatingTest` and `LoggingProviderGatingTest` are new too.
- **The documents** (sections [6.10](plan.md#610-contributingmd-and-changelogmd) and
  [8.3](plan.md#83-marks-on-the-older-documents)). `CONTRIBUTING.md` has the section
  [The modules the latest release builds](../../../CONTRIBUTING.md#the-modules-the-latest-release-builds), and
  `CHANGELOG.md` has the entry of this change under `## [Unreleased]`. Ten older documents have the 32 marks of section
  8.3, the dated ones of 2026-12-25, and the roadmap's table of units gives this one as landed.

No version line moves: nothing published changes.

### Where the build differs from the design's wording

The framework's design is [`architecture.md` of #1](../1-jvm-build-framework/architecture.md), and
[`architecture.md` of the roadmap](../65-roadmap-after-1-0-0/architecture.md) plans this unit. Some passages of both say
other than the build shows, and each has a dated correction beside it:

- **What names the release.** The design (sections 1, 4 under F10, and 5) pins it in the second catalog file. The
  settings name it, since GitHub refuses Dependabot's change to a catalog file that the settings declare
  ([section 5.1](plan.md#51-what-names-the-release)).
- **Which copy of a tool loads.** The design (section 5, "The pin.") and the roadmap (sections 7.1 and 11) also count
  the version that `build-logic` asks for. Gradle loads what the root script's `plugins {}` block asks for, and hides
  the copy `build-logic` brings ([section 5.2](plan.md#52-one-copy-of-each-carried-tool)).
- **What the two modules switch off.** The design (section 5, "What it costs.") names explicit API mode and the
  binary-compatibility check for both. `test-harness` switches off these two and detekt, `acceptance-tests` detekt alone
  ([section 5.4](plan.md#54-what-the-sources-do-not-meet)).
- **What configures the two modules.** The design (section 6.1) has `build-logic` configure every module, with the
  Kotlin plugin and Dokka on the root's class path. The release configures these two, and its plugin, detekt and the
  validator are on that class path as well ([section 5.3](plan.md#53-what-each-module-takes-and-from-where)).
- **Which moves Dependabot makes.** The roadmap (section 7.1) has it move the version. It makes no step that adds,
  changes or drops a letter at the end of the version ([section 5.1](plan.md#51-what-names-the-release)).

## Acceptance

The requirements of [section 1](plan.md#1-requirements), in their order. The section's table says which of them meet the
five points of [#23][i23].

| # | Requirement | As built |
|---|---|---|
| 1 | The latest release, as Maven Central serves it, builds the two modules through its JVM library plugin, and `build-logic` every other module | Met. `HarnessModuleGatingTest` and `AcceptanceModuleGatingTest` hold the scripts to that plugin, and every set of both modules passes on it ([Verification](#verification)) |
| 2 | The release is named once, at one exact version, by the import in the settings. The root script requests the plugin with `apply false`, and the two modules apply it by alias | Met. `RootBuildFilesGatingTest` holds the settings and the root script's `plugins` block, and the two classes of row 1 the aliases |
| 3 | `build-logic` takes nothing from a release and builds without one | Met. `RootBuildFilesGatingTest`, `build-logic takes nothing from a release of the framework` |
| 4 | Each module switches off in its own script what its sources do not meet, and no source changes for it | Met. Outside the gating set no source of either module changes |
| 5 | What the two modules' tests check stays checked, under the same tasks. A setting that could go wrong without a failure has a test, and each setting of the harness is kept or its change is named | Met. The integration, end-to-end and nonfunctional sets have the tests they had, and `check` has nine more. [Section 7](plan.md#7-the-harnesss-settings-carried-over) gives each setting of the harness with what became of it |
| 6 | Dependabot may move the version of the imported catalog and nothing else. It offers no step that adds, changes or drops the letter, which is made by hand | Met by the file, which `RootBuildFilesGatingTest` holds whole. Dependabot has not run here yet ([assumption 2](consequences.md#9-the-plans-assumptions)) |
| 7 | No published file changes and no version moves | Met. The published files and the API reference are the same as before ([Verification](#verification)), and `gradle.properties` is unchanged |
| 8 | CI, the release workflow and the Pages workflow run as before | Met by the files: no workflow changes, and each resolves the release where it resolves the build's other plugins ([section 5.6](plan.md#56-ci-the-release-workflow-and-the-pages-workflow)). Their first runs are [follow-ups](consequences.md#7-follow-ups-this-unit-leaves) |
| 9 | The older documents say what the release of 2026-12-24 settled, with the evidence, and what stays open | Met. The marks of [section 8.3](plan.md#83-marks-on-the-older-documents), with the evidence in [section 8.2](plan.md#82-what-maven-central-serves-for-100) |

## Deviations

1. **The comments go beyond the plan's blocks** (sections [6.1](plan.md#61-settingsgradlekts),
   [6.3](plan.md#63-test-harnessbuildgradlekts) to [6.5](plan.md#65-githubdependabotyml-new) and
   [6.7](plan.md#67-build-logics-tests) to [6.9](plan.md#69-acceptance-tests-tests)). In eight files a comment says more
   exactly what holds there than the block in the plan does, as R-11 (Documentation levels) asks of a comment. No
   statement, no test and no assertion differs, so the plan's blocks stay as they are and the files have the current
   text.
   - **`settings.gradle.kts`.** The two modules take their JVM library conventions from the release and their
     nested-build convention from `build-logic`, where the plan's header gives the release all of them. That a module
     takes one concern from a release and another from `build-logic` is how the design lays the conventions out
     ([`architecture.md` of #1](../1-jvm-build-framework/architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files),
     section 6.1). The comment on `spartan` also says that no other file of the build names the release.
   - **`.github/dependabot.yml`** names the version whose letter it means, the release's.
   - **The two module scripts** say what the plugin does and what the script changes about it: the plugin leaves `test`
     to run every set, and the script narrows it to the named sets that start no nested build. The script of
     `acceptance-tests` says that the module itself is Java 17, and not the harness alone.
   - **Four gating test classes** say what a reading stands for. In `test-harness` one class stands for every class of
     the main source set. In `acceptance-tests`, which has no main source, the class read is the test class. In
     `RootBuildFilesGatingTest` the settings' text, split at the framework's group, has two parts, so the group stands
     there once. And the two names in `LoggingProviderGatingTest` are Gradle's internal classes
     ([`harness-classpath.md`](../1-jvm-build-framework/4-test-harness/research/harness-classpath.md#f3-the-slf4j-surface-inside-the-gradle-api-jar-measured-source-gradle-971),
     F3), which is a [known gap](consequences.md#8-known-gaps).

## Verification

Run on 2026-12-25, on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.

| Command | Result | Tests |
|---|---|---|
| `./gradlew build` | passes | 940: `build-logic` 231, `test-harness` 306, `acceptance-tests` 11, `build-base` 56, `build-jvm-library` 68, `build-publishing` 231, `build-catalog` 18, `markers-core` 19 |
| `./gradlew` with `:test-harness:integrationTest`, `:test-harness:nonfunctionalTest`, `:acceptance-tests:e2eTest` and `:acceptance-tests:nonfunctionalTest`, each with `--rerun` | every set passes, the first when run again | 159: 50, 34, 72 and 3 |
| `./gradlew dokkaGeneratePublicationHtml` | passes, with no warning. Its 124 files, 67 pages among them, are the same as before the change | – |
| The script of [section 9.3](plan.md#93-the-published-files-compared) | the five published modules give the same 41 files before and after the change | – |

- **`build` ran on the files as they stand.** Gradle kept the results of the tests that take in nothing this change
  touches: those of `build-base`, `build-jvm-library` and `build-catalog`, 142 of the 940.
- **The nested-build sets** ran before the last changes to comments, documents and gating tests. They neither read nor
  run any of these.
- **One nested build crashed.** In the run of the four sets the Gradle process of one nested build ended without an
  answer (`DaemonDisappearedException`), because its Java virtual machine crashed. That failed
  `KotlinModuleConventionsIntegrationTest` of `test-harness`, whose integration set passed when run again. The work
  machine's virtual machines have crashed in earlier runs too
  ([`final-implementation.md` of #14](../1-jvm-build-framework/14-first-release/final-implementation.md#verification)).
- **The faults of [section 9.4](plan.md#94-faults-put-in-on-purpose)** each fail what the section says, a named set
  without a test among them. Each is undone.
- **Not run here:** the nested-build sets of the other modules and the two of `build-logic`, for the reason
  [section 9.2](plan.md#92-runs-r-1025) gives. None of these runs was on a hosted runner. CI runs every set there, and
  its first run on this change is a [follow-up](consequences.md#7-follow-ups-this-unit-leaves).

[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
