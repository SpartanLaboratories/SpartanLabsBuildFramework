# Issue #7 — The JVM library plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-7-jvm-library-plugin`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

A section number below is one of the plan's, unless the text names another file.

## As built

The code, the tests and the prose are the texts of the plan (sections [6](plan.md#6-file-by-file-changes),
[8](plan.md#8-documentation-impact) and [9](plan.md#9-test-plan)), but for three test classes and two places of the
prose ([Deviations](#deviations)). The production code has no deviation.

- **The module.** `build-jvm-library`, package `com.spartanlabs.build.jvm`, holds the plugin
  `io.github.spartanlaboratories.build.jvm-library` ([section 5.1](plan.md#51-the-module-and-its-build-script)). It is
  in the root settings, in the root API reference and in the two lists of `RootBuildFilesGatingTest`. Its API dump is an
  empty file.
- **The version check.** `checkFrameworkVersion` is the first statement of `apply`
  ([section 5.2](plan.md#52-the-version-check)).
- **The plugins it applies.** The base plugin, `java-library`, the Kotlin JVM plugin and the binary-compatibility
  validator, in that order ([section 5.3](plan.md#53-the-plugins-it-applies)). It reads no setting while it is applied.
- **The compilers.** The Kotlin language version and Kotlin's `jvmTarget` have their conventions from `spartanBuild`, so
  what a script sets in Kotlin's own block wins, also when it is set before the plugin is applied
  ([section 5.5](plan.md#55-the-kotlin-versions)). The API version is passed on only when a library sets
  `kotlinApiVersion`. Until then the compiler takes the language version it compiles at.
- **The Java floor.** Each Kotlin compile task takes its limit on the Java API, `-Xjdk-release`, from its own
  `jvmTarget`. The `release` of every Java compile task follows the `jvmTarget` of Kotlin's target, so a source set can
  have a release of its own when a script sets it on both compile tasks ([section 5.6](plan.md#56-the-java-floor)).
- **Explicit API mode.** It is on unless the build has chosen a mode before the plugin is applied, and a script can turn
  it off afterwards ([section 5.7](plan.md#57-explicit-api-mode)).
- **The values.** Three functions check the settings' values and name the setting of one that is not valid
  ([section 5.10](plan.md#510-checking-the-values)).
- **The API check.** It leaves out what carries the library's marker or a marker of the validator's own extension
  ([section 5.8](plan.md#58-the-binary-compatibility-check)).
- **The test sets.** The plugin calls the base plugin's target seam once, with the `test` source set
  ([section 5.9](plan.md#59-the-call-to-the-target-seam)).
- **`build-base`.** `kotlinApiVersion` has no default
  ([section 6.10](plan.md#610-build-basesrcmainkotlincomspartanlabsbuildbuildbasepluginkt)). The KDoc of four settings
  says which plugin reads them and what values they take. Its API dump is unchanged.

### Where the build differs from the design's wording

The design's [section 6.4](../architecture.md#64-the-jvm-library-plugin-build-jvm-library) has `jvmTarget`,
`-Xjdk-release` and the Java compatibility come from the floor. Two things are built as
[section 5.6](plan.md#56-the-java-floor) plans them:

- The floor is the convention of Kotlin's `jvmTarget` alone. The limit on the Java API of the Kotlin sources
  (`-Xjdk-release`) follows the `jvmTarget` of each Kotlin compile task, because the compiler refuses a limit that
  differs from it. The Java release follows the `jvmTarget` of Kotlin's target, because the Kotlin plugin fails a build
  whose two releases differ.
- The Java release is the `release` option of each Java compile task, and not Java's `sourceCompatibility` and
  `targetCompatibility`, which take no provider. Gradle publishes it as `org.gradle.jvm.version`.

## Acceptance

The acceptance criteria of [#7][i7], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | The module `build-jvm-library`, under the plugin id `io.github.spartanlaboratories.build.jvm-library`, applies the base plugin and Kotlin/JVM, and sets the language and API version, the floor's compiler options and Java compatibility, and explicit API mode from the settings on `spartanBuild` | Met, with explicit API mode on and no setting for it. What a script sets in Kotlin's own block wins over the settings. `AppliedPluginsComponentTest`, `CompilerSettingsComponentTest`, `CompilationIntegrationTest` and `PublishedPluginGatingTest` hold it. |
| 2 | The binary-compatibility check is applied with the library's opt-in marker (`apiDump`, `apiCheck`, dumps in `api/`), and the plugin calls the base plugin's target seam with the `test` source set | Met. `ApiValidationComponentTest` and `ApiValidationIntegrationTest` hold the check, and `TestSourceSetComponentTest` the call. |
| 3 | A build with a `build-base` of another framework version fails with a clear message instead of running | Met. `FrameworkVersionDeterministicTest` has the message, and `FrameworkVersionIntegrationTest` the failing build, with one class standing for the other `build-base`. |
| 4 | The module's tests are in their sets | Met. `TestSetsGatingTest` holds the declared sets to the folders of the tests. |
| 5 | The unit's tests settle assumption A1 of the design (section [3](../architecture.md#3-assumptions)); where it is false, what section 3 names for that case is done | Met; A1 holds. `ApiValidationIntegrationTest` runs the validator on classes of the carried Kotlin plugin. |
| 6 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT` | Met ([Verification](#verification)); `gradle.properties` is unchanged. |
| 7 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]` | Met: the README's section **The JVM library plugin**, and the last entry of the root `CHANGELOG.md` under `### Added`. |

## Deviations

- **The time of the nested-build sets.** The README (**Testing**) and `CONTRIBUTING.md` (the table of commands) say
  "five to seven minutes" where the plan's [section 8](plan.md#8-documentation-impact) has "about five minutes". The two
  runs from an empty TestKit home took about seven minutes each ([Verification](#verification)), and the plan's own took
  5 minutes 0 seconds to 6 minutes 22 seconds.
- **When a value is needed.** The README's paragraph after the settings table (**The JVM library plugin**) says that a
  build that compiles needs the floor and the Kotlin versions, and that the marker is needed only when `apiBuild` runs.
  The text of the plan's [section 8](plan.md#8-documentation-impact) can be read as if every build that compiles needed
  the marker too.
- **`CompilerSettingsComponentTest`** goes beyond the plan's [section 9](plan.md#9-test-plan), with 17 tests for 15. Two
  are new: a release set on both compile tasks before the plugin is applied holds, and so does a `jvmTarget` set on
  Kotlin's target before. The test on a source set added later also covers its Kotlin compile task, and the test on
  compiler arguments also covers one added on the compile tasks, the way the README recommends; both have a name that
  says so. The plan covers values set before the plugin is applied in Kotlin's own block alone.
- **`AppliedPluginsComponentTest`** covers `staticAnalysis.configFile` too in `applying the plugin reads no setting`, so
  that the test holds every setting. The plan's [section 9](plan.md#9-test-plan) leaves that one out.
- **`ApiValidationIntegrationTest`** has a marker nested in a class in its sample, named with `$` on the validator's own
  extension, and a class that carries it and is left out of the dump. The plan's [section 9](plan.md#9-test-plan) has
  the nested name in the check of the values alone. The scripts of the sample's modules are in a function of their own,
  `moduleScripts`, because detekt limits a function to 60 lines.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. The
times are of the whole command, with the Gradle caches filled, and the TestKit home too except where the table says it
was empty.

| Run | Time | Outcome |
|---|---|---|
| `./gradlew :build-jvm-library:check --rerun-tasks` | 27 seconds | Passes, with `apiCheck`, `validatePlugins` and detekt: 68 tests (gating 6, component 28, deterministic 34). |
| `./gradlew :build-jvm-library:integrationTest --rerun` | 57 seconds | Passes: 22 tests in five classes. |
| `./gradlew build --rerun-tasks` | 33 seconds | Passes, its 42 tasks all run: 119 tests in `build-logic` (gating 47, component 59, deterministic 13), 52 in `build-base` (gating 8, component 33, deterministic 11), 68 in `build-jvm-library` and 234 in `test-harness` (gating 16, component 127, deterministic 91). |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, from an empty TestKit home, twice | 6 minutes 56 seconds and 7 minutes 15 seconds | Passes both times: 21 tests in `:build-base:integrationTest`, 22 in `:build-jvm-library:integrationTest`, 31 in `:test-harness:integrationTest` and 27 in `:test-harness:nonfunctionalTest`. It fills the home with 1.25 GB and 1.28 GB. |
| `./gradlew dokkaGeneratePublicationHtml` | 17 seconds | Passes with no documentation warning, and renders 24 pages, 22 of them `build-base`'s. The index names `build-base` alone, the folder `build-jvm-library` is empty, and none of the 81 files under `build/dokka/html` holds `1.0.0-SNAPSHOT`. |

No test failed or was skipped.

The times vary with the machine's load and the network. Of the last run from an empty TestKit home, this module's
classes took 58 seconds. Both of these runs were made without the nested marker in the sample of
`ApiValidationIntegrationTest`; the run of this module's integration tests alone has it.

None of these runs was on Linux or on a hosted runner. The pull request's first run on one is later than this file:
[`consequences.md`](consequences.md#9-the-plans-assumptions) section 9 says what it settles and where its outcome is
recorded.

[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
