# Issue #7 — The JVM library plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-7-jvm-library-plugin`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

A section number below is one of the plan's, unless the text names another file.

## As built

The code of the module, of `build-base` and of the root build files is the plan's
([section 6](plan.md#6-file-by-file-changes)). What differs is in the module's tests, in comments and in the prose, and
is listed under [Deviations](#deviations).

- **The module.** `build-jvm-library`, package `com.spartanlabs.build.jvm`, holds the plugin
  `io.github.spartanlaboratories.build.jvm-library`. Four conventions of `build-logic` build it as a published plugin
  module ([section 5.1](plan.md#51-the-module-and-its-build-script)). It is in the root settings, in the root API
  reference and in the two lists of `RootBuildFilesGatingTest`. Its classes are internal, so its API dump,
  `build-jvm-library/api/build-jvm-library.api`, is an empty file.
- **The version check.** `checkFrameworkVersion` is the first statement of `apply`, before the base plugin is applied
  ([section 5.2](plan.md#52-the-version-check)).
- **The plugins it applies.** The base plugin, `java-library`, the Kotlin JVM plugin and the binary-compatibility
  validator, in that order ([section 5.3](plan.md#53-the-plugins-it-applies)). It reads no setting while it is applied
  ([section 5.4](plan.md#54-no-setting-is-read-while-the-plugin-is-applied)).
- **The Kotlin versions.** `kotlinLanguageVersion` is the convention of the compiler's language version, so what a
  script sets in Kotlin's own block wins, also when it is set before the plugin is applied. The API version is passed on
  only when a library sets `kotlinApiVersion`. Until then the compiler takes the language version it compiles at
  ([section 5.5](plan.md#55-the-kotlin-versions)).
- **The Java floor.** `javaFloor` is the convention of Kotlin's `jvmTarget`. Each Kotlin compile task takes its limit on
  the Java API, `-Xjdk-release`, from its own `jvmTarget`, and the `release` of every Java compile task follows the
  `jvmTarget` of Kotlin's target. A script that sets a release on both compile tasks of a source set gives that source
  set a release of its own ([section 5.6](plan.md#56-the-java-floor)).
- **Explicit API mode.** It is on unless the build has chosen a mode before the plugin is applied, and a script can turn
  it off afterwards ([section 5.7](plan.md#57-explicit-api-mode)).
- **The values.** Three functions check the settings' values and name the setting of one that is not valid
  ([section 5.10](plan.md#510-checking-the-values)).
- **The API check.** It leaves out what carries the library's marker or a marker of the validator's own extension
  ([section 5.8](plan.md#58-the-binary-compatibility-check)).
- **The test sets.** The plugin calls the base plugin's target seam once, with the `test` source set
  ([section 5.9](plan.md#59-the-call-to-the-target-seam)).
- **`build-base`.** `kotlinApiVersion` has no default
  ([section 6.10](plan.md#610-build-basesrcmainkotlincomspartanlabsbuildbuildbasepluginkt)). The KDoc of `javaFloor`,
  the two Kotlin versions and `experimentalMarker` says which plugin reads them and what values they take. The API dump
  of `build-base` is unchanged.
- **The tests.** The classes of [section 9](plan.md#9-test-plan), in the gating, component, deterministic and
  integration sets of `build-jvm-library`, and the changed tests of `build-base` and `build-logic`. Three classes assert
  more than the plan has them assert (deviation 3).
- **The prose.** `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the texts of
  [section 8](plan.md#8-documentation-impact), but for the time of the first nested-build run (deviation 1) and the
  README's sentence on which value a build needs (deviation 2).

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
| 5 | The unit's tests settle assumption A1 of the design (section [3](../architecture.md#3-assumptions)); where it is false, what section 3 names for that case is done | Met; A1 holds ([`consequences.md`](consequences.md#9-the-plans-assumptions), section 9). `ApiValidationIntegrationTest` runs the validator on classes of the carried Kotlin plugin. |
| 6 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT` | Met ([Verification](#verification)); `gradle.properties` is unchanged. |
| 7 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]` | Met: the README's section **The JVM library plugin**, and the last entry of the root `CHANGELOG.md` under `### Added`. |

## Deviations

1. **The README and `CONTRIBUTING.md` give a range for the time of the first nested-build run**
   ([section 8](plan.md#8-documentation-impact), the README's **Testing** and the nested-build row of
   `CONTRIBUTING.md`'s command table), up to seven minutes, and not "about five minutes". The plan's number is from its
   trial builds, and the plan has it corrected when the run measures another
   ([section 6](plan.md#stage-verification), stage `verification`): from an empty TestKit home the command took between
   4 minutes 10 seconds and 7 minutes 15 seconds ([Verification](#verification)). That every nested build shares one
   home, which the first run fills, is the design's
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
2. **The README says which values a build needs** ([section 8](plan.md#8-documentation-impact), the paragraph after the
   settings table of **The JVM library plugin**). The plan's text, "every build that needs it, one that compiles or runs
   `apiBuild`", can be read as if every build that compiles needed the marker. The README says that a build that
   compiles needs the floor and the Kotlin versions, and that the marker is needed only when `apiBuild` runs. The plugin
   does what [section 5.10](plan.md#510-checking-the-values) designs. The design under it is that every setting is wired
   lazily ([`../architecture.md`](../architecture.md#63-the-base-plugin-build-base), section 6.3, "Settings rules").
3. **Three test classes assert more than the plan has them assert** ([section 9](plan.md#9-test-plan)), so `check` runs
   68 tests in the module, 28 of them component tests, and not 66 and 26. They are in the sets the design gives them
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
   - `CompilerSettingsComponentTest` has two more tests:
     `jvmTarget set on Kotlin's target before the plugin is applied moves both compilers`, and
     `a release set on both compile tasks before the plugin is applied holds`. The plan has a value that is set before
     the plugin in the block of Kotlin's extension alone. The test of a source set that a script adds later also covers
     its Kotlin compile task. The test of a script's compiler arguments also covers one added on the compile tasks, as
     the README recommends. The names of both say so.
   - `AppliedPluginsComponentTest` gives `staticAnalysis.configFile` a provider that fails, as it does the other
     settings, so `applying the plugin reads no setting` covers every setting of `spartanBuild`.
   - `ApiValidationIntegrationTest` has in its sample a marker nested in a class, `sample.Api$Marker`, named on the
     validator's own extension, and a class that carries it and is left out of the dump. The plan has a nested name in
     the check of the values alone. The scripts of the sample are in a function of their own, `moduleScripts`, because
     detekt limits a function to 60 lines.
4. **The sources' comments are not the plan's, word for word** (sections [6](plan.md#6-file-by-file-changes) and
   [9](plan.md#9-test-plan), whose code blocks hold the files with their comments). They are worded in the sources, to
   the organization's documentation levels (R-11). The design behind the plan says nothing of comments
   ([`../architecture.md`](../architecture.md#64-the-jvm-library-plugin-build-jvm-library), section 6.4).
   - *KDoc that says more.* For `SpartanBuildExtension`, what setting a value late does. For `javaFloor`, that neither
     compiler may use a newer Java API, and what a floor above 22 needs. For `BuildJvmLibraryPlugin`, that a mode of
     explicit API the build has chosen stays, that a `jvmTarget` on a Kotlin compile task needs the same `release` on
     the Java compile task of its source set, and what the plugin fails with beside another `build-base`. For the
     tests' `repositoryDirectory`, what reading it in a task that does not set it fails with.
   - *KDoc that is more exact.* The base plugin gives `javaFloor` and `kotlinLanguageVersion` their defaults, where the
     plan's text has it do nothing with them. The name of a marker nested in a class stands beside the form a Kotlin
     script writes it in. The library's own detekt configuration is in the settings directory, where two texts of
     `build-base` had the build's root directory. One of the two is in `StaticAnalysisSettings.kt`, a file the plan
     leaves alone.
   - *Reasons in line comments.* What the plugin's class opts in for, how Kotlin writes Java 8, why a segment of a name
     may hold `$`, when the base plugin looks for the library's detekt file, and, in the tests, what a regular
     expression matches and why a path is compared in its canonical form.
   - *Regions.* `CompilerSettingsComponentTest`, `CompilationIntegrationTest` and `RootBuildFilesGatingTest` have their
     tests in regions, and three tests therefore stand in another place in their file.

No other code, test or prose differs from the plan.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home, in a
fresh copy of the repository with the files as they are. The times are of the whole command, with the Gradle caches
filled, and the TestKit home too except where the table says it was empty.

| Run | Time | Outcome |
|---|---|---|
| `./gradlew build --rerun-tasks` | 52 seconds | Passes, its 52 tasks all run, with `apiCheck`, `validatePlugins` and detekt: 119 tests in `build-logic` (gating 47, component 59, deterministic 13), 52 in `build-base` (gating 8, component 33, deterministic 11), 68 in `build-jvm-library` (gating 6, component 28, deterministic 34) and 234 in `test-harness` (gating 16, component 127, deterministic 91). |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, from an empty TestKit home | 4 minutes 10 seconds | Passes: 21 tests in `:build-base:integrationTest`, 22 in `:build-jvm-library:integrationTest`, 31 in `:test-harness:integrationTest` and 27 in `:test-harness:nonfunctionalTest`. It fills the home with 1.28 GB (1.20 GiB). |
| `./gradlew :build-jvm-library:integrationTest --rerun` | 35 seconds | Passes: 22 tests in five classes. |
| `./gradlew dokkaGeneratePublicationHtml` | 23 seconds | Passes with no documentation warning, and renders 24 pages, 22 of them `build-base`'s. The index names `build-base` alone, the folder `build-jvm-library` is empty, and none of the 81 files under `build/dokka/html` holds `1.0.0-SNAPSHOT`. |

No test failed or was skipped.

The times vary from run to run. On the same machine the second command also took 6 minutes 56 seconds and 7 minutes 15
seconds from an empty TestKit home, both without the nested marker in the sample of `ApiValidationIntegrationTest`, and
the third took up to 1 minute 19 seconds.

None of these runs was on Linux or on a hosted runner. The pull request's first run on one is later than this file:
[`consequences.md`](consequences.md#9-the-plans-assumptions) section 9 says what it settles and where its outcome is
recorded.

[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
