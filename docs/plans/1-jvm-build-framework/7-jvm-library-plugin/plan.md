# Plan: the JVM library plugin

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#7][i7], "The JVM library plugin", a sub-issue of [#1][i1]
  ("JVM build framework").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 5, slug `jvm-library-plugin` (section 11, row 5;
  the design in [section 6.4](../architecture.md#64-the-jvm-library-plugin-build-jvm-library), with sections 3
  (assumption A1), 4, 6.3, 7.1 to 7.3, 9, 10 and 12 of the same file). What the later units take from this one is in
  [`../consequences.md`](../consequences.md#6-sibling-units), section 6.
- **Branch:** `feat/issue-7-jvm-library-plugin`, cut from `main` at `4630322`. This plan document is committed with the
  work it describes.
- **What this plans:** the module `build-jvm-library` (package `com.spartanlabs.build.jvm`, plugin id
  `io.github.spartanlaboratories.build.jvm-library`): the version check against the `build-base` it runs with, the
  plugins it applies, the Kotlin language and API version, the Java floor as Kotlin's and Java's compile target,
  explicit API mode, the binary-compatibility check with the library's own opt-in marker, the call to the base plugin's
  target seam, and the check of the setting values; the module's tests in their sets; in `build-base`, an API version
  with no default and the KDoc of four settings; and the prose.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT` (`feat:`,
  `fix:` and `docs:` changes before the first release move no version, R-150).

## 1. Requirements

1. **The module.** `build-jvm-library` is a project of the root build, directly under the root directory, and the second
   published Kotlin module. Its package is `com.spartanlabs.build.jvm`, its plugin id is
   `io.github.spartanlaboratories.build.jvm-library` and its plugin class is `BuildJvmLibraryPlugin`, which is
   `internal`. The same four conventions as `build-base` build it. It carries `build-base`, the Kotlin JVM plugin and
   the binary-compatibility validator as `implementation`, the two plugins by `marker()` from
   `gradle/libs.versions.toml`, which does not change. Its generated `BuildVersions` holds `FRAMEWORK` alone and is in
   the module's own package. It joins the root settings and the root API reference, and with them the two lists of
   `RootBuildFilesGatingTest` ([5.1](#51-the-module-and-its-build-script)).
2. **The version check.** The first statement of `apply` compares the framework version of the `build-base` on the class
   path with the module's own, as strings, snapshots included. A difference fails the build with a message that names
   both versions and says what to do. Nothing else of `build-base` is called before it ([5.2](#52-the-version-check)).
3. **The plugins it applies,** in this order: the base plugin by its id, `java-library`, the Kotlin JVM plugin and the
   validator. detekt comes with the base plugin's reaction to the Kotlin plugin ([5.3](#53-the-plugins-it-applies)).
4. **No setting is read while the plugin is applied, and none is finalized.** Each value reaches its tool as a provider.
   The settings that are final once read stay the three of `build-base`. A value the build sets on Kotlin's or Java's
   own side wins over the settings, set before this plugin is applied or after
   ([5.4](#54-no-setting-is-read-while-the-plugin-is-applied), [5.13](#513-what-a-librarys-script-can-still-set)).
5. **The Kotlin versions.** `kotlinLanguageVersion` and `kotlinApiVersion` are the conventions of `languageVersion` and
   `apiVersion` in the `compilerOptions` of Kotlin's extension. `kotlinApiVersion` has no default: until a library sets
   it, the API version is the language version the library compiles at, also one a script sets in Kotlin's own block
   ([5.5](#55-the-kotlin-versions)).
6. **The floor.** `javaFloor` is the convention of Kotlin's `jvmTarget`. The Java API limit of the Kotlin sources
   (`-Xjdk-release`) follows the `jvmTarget` of each Kotlin compile task, and the `release` option of every Java compile
   task follows the one of Kotlin's target. Gradle publishes the latter as `org.gradle.jvm.version`
   ([5.6](#56-the-java-floor)).
7. **Explicit API mode** is on for every library and has no setting. A script can choose another mode in Kotlin's own
   block ([5.7](#57-explicit-api-mode)).
8. **The binary-compatibility check.** The validator is applied per module, with the tasks `apiDump` and `apiCheck` (on
   `check`) and dumps in `api/<project>.api`. What carries the library's opt-in marker, and what carries a marker a
   script sets on the validator's own extension, is left out ([5.8](#58-the-binary-compatibility-check)).
9. **The target seam.** The plugin calls the seam of the base plugin once, with the `test` source set
   ([5.9](#59-the-call-to-the-target-seam)).
10. **The values are checked** one by one, by three internal functions that return `Result` and fail with an
    `InvalidUserDataException` that names the setting ([5.10](#510-checking-the-values)).
11. **Logging.** One event at info level, through Gradle's logger. No logging library ([5.11](#511-logging)).
12. **Tiers.** The plugin id, the task names `apiDump` and `apiCheck`, the dump location and the meaning of the four
    settings are Stable Core. The seam the plugin calls is Experimental. Everything the module declares is `internal`,
    so its API dump is an empty file, which is committed ([5.12](#512-stability-tiers)).
13. **Two changes in `build-base`.** `kotlinApiVersion` loses its default ([5.5](#55-the-kotlin-versions)), and the KDoc
    of four settings (`javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion`, `experimentalMarker`) says what values
    they take and that the plugin that compiles the library reads them. No declaration changes, so the module's API dump
    stays as it is.
14. **Tests.** The module's tests are in the gating, component, deterministic and integration sets. They settle
    assumption A1 of the design ([3](#3-assumptions)).
15. **The build stays green.** The repository builds with its tests green, and both version lines stay at
    `1.0.0-SNAPSHOT`.
16. **Prose.** The README has a section for this unit and the corrections that follow from it. `CONTRIBUTING.md` and the
    root `CHANGELOG.md` say what the unit adds ([8](#8-documentation-impact)).
17. **The landed units' follow-ups that belong here.** The seven rules that bind every plugin module, and the bullets
    for this unit in the records of the build, the harness, the continuous integration and the base plugin. Section
    [13](#13-sequencing-and-follow-ups) maps each to where it is met.

Out of scope: [4](#4-non-goals) lists what other units and issues own.

### How the acceptance criteria of the issue are met

The first criterion lists what comes from the settings on `spartanBuild`. Four values do: the language version, the API
version, the floor (which is the compiler options and the Java compatibility) and the opt-in marker. Explicit API mode
has no setting in the design ([section 6.3](../architecture.md#63-the-base-plugin-build-base) lists the settings), so it
is always on, and a script turns it off in Kotlin's own block.

| # | Criterion | Met by |
|---|---|---|
| 1 | The module `build-jvm-library`, under the plugin id `io.github.spartanlaboratories.build.jvm-library`, applies the base plugin and Kotlin/JVM, and sets the language and API version, the floor's compiler options and Java compatibility, and explicit API mode from the settings on `spartanBuild`. | [5.1](#51-the-module-and-its-build-script), [5.3](#53-the-plugins-it-applies) to [5.7](#57-explicit-api-mode); `AppliedPluginsComponentTest`, `CompilerSettingsComponentTest`, `CompilationIntegrationTest`, `PublishedPluginGatingTest`; stages `module` and `compilers`. Explicit API mode is on with no setting. |
| 2 | The binary-compatibility check is applied with the library's opt-in marker (`apiDump`, `apiCheck`, dumps in `api/`), and the plugin calls the base plugin's target seam with the `test` source set. | [5.8](#58-the-binary-compatibility-check), [5.9](#59-the-call-to-the-target-seam); `ApiValidationComponentTest`, `ApiValidationIntegrationTest`, `TestSourceSetComponentTest`; stage `api-and-tests` |
| 3 | A build with a `build-base` of another framework version fails with a clear message instead of running. | [5.2](#52-the-version-check); `FrameworkVersionDeterministicTest`, `FrameworkVersionIntegrationTest`; stage `module` |
| 4 | The module's tests are in their sets. | [9](#9-test-plan); `TestSetsGatingTest` keeps the declared sets and the folders of the test sources equal |
| 5 | The unit's tests settle assumption A1 of the design (section [3](../architecture.md#3-assumptions)); where it is false, what section 3 names for that case is done. | [3](#3-assumptions): A1 holds, so the design's fallback is not needed. `ApiValidationIntegrationTest` keeps it |
| 6 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`. | Stage `verification` in [13](#13-sequencing-and-follow-ups); [11](#11-version-control) |
| 7 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]`. | [8](#8-documentation-impact); stage `prose` |

## 2. Current state

**Baseline.** `main` at `4630322`, the merge of pull request #30, which landed the base plugin. The build has the
projects `build-base` and `test-harness` beside the included `build-logic`. The root API reference has one member,
`build-base`. Both version lines are `1.0.0-SNAPSHOT`.

**Where the unit plugs in.**

| Place | At `4630322` | What this unit does there |
|---|---|---|
| `settings.gradle.kts:23-25` | The comment "the unit that adds a module adds its include here", `include("build-base")` and `include("test-harness")`. | `include("build-jvm-library")` between the two includes ([6.6](#66-settingsgradlekts)). |
| `build.gradle.kts:13-29` | The "API reference" region. Its comment (`:14`) says each published Kotlin module joins the aggregate with `dokka(project(...))` here; the one line is `:15`. | A second `dokka(project(":build-jvm-library"))` line, so the line becomes a block ([6.7](#67-buildgradlekts)). |
| `build.gradle.kts:49-50` | The root `check` runs `build-logic`'s. | Nothing. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:23-33`, `:85-95`, `:149-157` | The class KDoc; the test that the root settings include each module (the expected list is `:90`); the test of the Dokka aggregate (the expected list is `:152`). | The two lists name the new module ([6.8](#68-build-logicsrctestkotlincomspartanlabstestinggatingbuildlogicrootbuildfilesgatingtestkt)). The KDoc stays true. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:31-35`, `:46-50`, `:53-57`, `:60-65` | The KDoc of `javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion` and `experimentalMarker`. The first three say "The base plugin sets no compiler option from it", the last "The base plugin does nothing with it". | Each says what values it takes and that the plugin that compiles the library reads it, and the one of `kotlinApiVersion` that it has no default ([6.9](#69-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt)). The KDoc of the class (`:9-27`) names the three settings that are final once read and stays as it is. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildFramework.kt:4-5`, `:14-15` | The object behind `@ExperimentalSpartanBuildApi` and its `version` getter, which returns the generated constant at run time. | Read by `apply`, in the version check. No change. |
| `build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt:33`, `:67` | `Project.registerTestSetTasks(testClassesDirs, runtimeClasspath)` and `Project.addTestDependencies(implementation, runtimeOnly)`. | Called once each ([5.9](#59-the-call-to-the-target-seam)). No change. |
| `build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt:19-25`, `:32`, `:42-47`, `:51-60` | `apply` registers `spartanBuild` and reads no setting; the default of `kotlinApiVersion` is the value of `kotlinLanguageVersion`; the toolchain convention reacts to `java-base`; detekt is applied in the reactions to the Kotlin JVM plugin and Kotlin Multiplatform. | Applied by id. The default of `kotlinApiVersion` goes ([6.10](#610-build-basesrcmainkotlincomspartanlabsbuildbuildbasepluginkt)). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt:33-37`, `:53-64`, `:67-76` | The class KDoc; the test of every default; the test that the API version follows the language version until it is set. | The two tests expect an API version that is absent until it is set ([9](#build-bases-changed-test)). |
| `build-base/build.gradle.kts:11-16`, `:19-32`, `:36-41`, `:47-61`, `:65`, `:90-100` | The four conventions, the plugin and its POM, the carried and compile-only plugins, the generated `BuildVersions`, the declared sets, the files the gating tests read. | The model of the new module's script ([5.1](#51-the-module-and-its-build-script)). No change. |
| `build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:17-22`, `:24-46`, `:55` | The four plugins a plugin module applies; its own language version, Java 17 target, explicit API mode and Java compatibility; the framework's opt-in marker in `apiValidation { nonPublicMarkers }`. | Applied to the new module like to `build-base`. The new plugin does for a library what lines `:24-46` do for a plugin module, from the settings; the two do not share code, since `build-logic` is never published. |
| `build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts:22`, `:36-41`; `buildframework.nested-build-tests.gradle.kts:11`; `buildframework.publication.gradle.kts:23-25`, `:28-35`, `:39-42`, `:51-55` | The `testSets` extension and the JUnit dependencies; the lock and the timeout of the nested-build sets; the publishing base plugin, the Gradle plugin platform and Dokka for a Kotlin module. | Used by the new module's script. No change. |
| `gradle/libs.versions.toml:6`, `:9`, `:15`, `:18` | `kotlin = "2.5.0"`, `binary-compatibility-validator = "0.18.2"`, and the two plugin entries `kotlin-jvm` and `binary-compatibility-validator`. | Read by `marker()`. No new entry and no change. |
| `gradle.properties:6` | `version=1.0.0-SNAPSHOT`. | Read by the generated `BuildVersions`. No change. |
| `.github/workflows/ci.yml:65`, `:84` | The commands `./gradlew dokkaGeneratePublicationHtml` and `./gradlew integrationTest e2eTest nonfunctionalTest --continue --stacktrace`, which name no module. | Nothing: the module joins both by its set and its own task. |
| `README.md:11-50`, `:52-64`, `:66-77`; `CONTRIBUTING.md:27`, `:84-102`, `:130-133`; `CHANGELOG.md:31-35` | The section on the base plugin and its last bullet (`:50`); the build and API-reference sentences (`:56-63`) and the Testing numbers (`:74-75`); the command table's nested-build row, the section on a plugin module and the commit scopes; the entry of `build-base`. | [8](#8-documentation-impact). |

**What the landed units built, as this unit meets it.**

- **The build** ([#3][i3], [`consequences.md`](../3-repository-build/consequences.md#4-sibling-units)): the four
  conventions a plugin module applies, each by its file-name id; `GenerateBuildVersions`, `marker()` and `notation()` in
  `build-logic`'s main sources; a module that applies `buildframework.publication` sits directly under the root
  directory, in a directory named as its project. Gradle 9.7.1, the configuration cache on, no toolchain download.
- **The harness** ([#4][i4], [`consequences.md`](../4-test-harness/consequences.md#4-sibling-units)):
  `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `PluginSource.Injected` and the report readers. It is compiled for
  Java 17, the level of a plugin module, so this module's tests can depend on it. `build-base` ran the first nested
  builds that inject a module's own plugins.
- **The continuous integration** ([#5][i5], [`consequences.md`](../5-ci/consequences.md#4-sibling-units)): the
  plugin-test job runs every module's `integrationTest`, `e2eTest` and `nonfunctionalTest` by name, and the Dokka job
  runs `dokkaGeneratePublicationHtml`. This module joins both with no edit to the workflow.
- **The base plugin** ([#6][i6], [`consequences.md`](../6-base-plugin/consequences.md#4-sibling-units)): the settings
  `spartanBuild` with `javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion` and `experimentalMarker`, none checked
  and none read while the plugin is applied; detekt with the Kotlin plugin; the seam of two functions and the version
  accessor, all behind `ExperimentalSpartanBuildApi`; the generated `BuildVersions`; and the seven rules that bind every
  later plugin module, which [13](#13-sequencing-and-follow-ups) maps to this unit.

**Measured in trial builds on 2026-12-13**, on Gradle 9.7.1 and a JDK 21, on Windows. The design below rests on them.

- **Assumption A1 holds.** In a module with the Kotlin JVM plugin 2.5.0 the validator 0.18.2 registers `apiBuild`,
  `apiDump` and `apiCheck`, puts `apiCheck` on `check` and reads classes with Kotlin 2.5.0 metadata. Before the first
  dump `apiCheck` fails with "Expected file with API declarations 'api\sample.api' does not exist. Please ensure that
  ':apiDump' was executed in order to get an API dump to compare the build against" (the separator is the system's, so
  no test asserts the path). After a change it fails with "API check failed for project sample.", the difference, and
  "You can run :sample:apiDump task to overwrite API declarations". A module without a public declaration has an empty
  dump.
- **Adding to a convention.** `append` and `appendAll` exist on Gradle's internal `CollectionPropertyInternal` only, not
  on the public `HasMultipleValues`, `SetProperty` or `ListProperty` (seen with `javap` in `gradle-core-api-9.7.1.jar`
  and `gradle-model-core-9.7.1.jar`), and code that calls them does not compile. `add` on a property that holds only a
  convention drops the convention's values. `set(provider { … })` gives the earlier values and the new one when the
  provider reads them where the convention does, and fails with "Circular evaluation detected" when it reads the
  property it sets.
- **A nested marker.** A marker nested in a class is written with `$` (`sample.Api$Marker`, and in a Kotlin string
  `\$`), and what carries it is left out of the dump. Written with a dot (`sample.Api.Marker`) it is accepted, and what
  carries it stays in the dump.
- **A library that sets nothing** compiles at Kotlin 2.5, to class files of Java 11 (major version 55) from Kotlin and
  from Java, with Kotlin metadata 2.5.0, and `org.gradle.jvm.version` is 11 on `apiElements` and `runtimeElements`. With
  `javaFloor = 17` and `kotlinLanguageVersion = "2.4"` the numbers are 61, 2.4.0 and 17, also in a library with no Java
  source. The `java` extension still shows the toolchain's 21.
  `java { sourceCompatibility = …; targetCompatibility = … }` at 17 changed neither the class files (55) nor the
  attribute (11).
- **A script that sets a Java release itself.** Kotlin's extension, its target and each Kotlin compile task have a
  `jvmTarget`, and each Java compile task has a `release`. A library with the floor of 11 set 17 in each of these
  places. The limit on the Java API and the Java release were taken from four places in turn:

  | The script sets 17 on | Both from the extension's `jvmTarget` | Both from the target's | The limit from each Kotlin compile task's, the Java release from the target's | The limit from each Kotlin compile task's, the Java release from the Kotlin compile task of the same source set |
  |---|---|---|---|---|
  | Kotlin's extension | compiles | compiles | compiles | compiles |
  | Kotlin's target | fails | compiles | compiles | compiles |
  | both compile tasks of a source set | fails | fails | compiles | compiles |
  | a Kotlin compile task alone | fails | fails | fails | compiles |
  | a Java compile task alone | fails | fails | fails | fails |

  Where it compiles, the class files of Kotlin and of Java are of that release, and so is the published attribute when
  the place covers `main`. Where both tasks are set, the failure is the compiler's "'-Xjdk-release=11' option conflicts
  with '-jvm-target 17'. Please remove the '-jvm-target' option". Everywhere else it is the Kotlin plugin's
  "Inconsistent JVM-target compatibility detected for tasks 'compileJava' (11) and 'compileKotlin' (17).", which it
  gives for a source set with no Java source too. With the Kotlin plugin alone and a toolchain of 21, a script that sets
  17 on the extension, on the Kotlin compile tasks or on the Java ones gets the same failure. Where another project of
  the build depends on the library, the fourth column creates its `compileKotlin` and its `compileJava`, the others its
  `compileJava` alone.

  In the third column, tests at 21 that call `Thread.ofVirtual()` from Kotlin and from Java compile in a library for 11,
  and the same call in its main source is refused. `JvmTarget.JVM_1_8`, on the extension or on the target, gives class
  files, limit, Java releases and published attribute of 8. A library with kapt, whose stub tasks are Kotlin compile
  tasks too, compiles at 11, with 17 on the target and with 17 on both compile tasks of `main`.
- **A value set before the plugin is applied.** A build can give Kotlin's extension values before this plugin does: in a
  script that applies the Kotlin plugin first, or in a reaction to the Kotlin plugin, which runs while this plugin
  applies it. With `set`, the plugin replaced a language version of 2.4, an API version of 2.3, a `jvmTarget` of 17 and
  explicit API mode turned off. With conventions, and explicit API mode turned on only where no mode is chosen, the
  library compiled with all four.
- **A script that sets the language version and no API version.** A library was compiled with the language version
  lowered to 2.4 in each place where a script can set it: once with the default `kotlinApiVersion` has at `4630322`, the
  value of `kotlinLanguageVersion`, and once with no API version.

  | Where the script sets 2.4 | API version from that default | No API version |
  |---|---|---|
  | `spartanBuild { kotlinLanguageVersion = … }` | compiles | compiles |
  | `kotlin { compilerOptions { … } }` | fails | compiles |
  | `kotlin { target { compilerOptions { … } } }` | fails | compiles |
  | `kotlin { sourceSets { … } }`, in a set's `languageSettings` | fails | compiles |
  | `compilerOptions` of the Kotlin compile tasks | fails | compiles |

  The failure is "-api-version (2.5) cannot be greater than -language-version (2.4)." With the Kotlin plugin alone, the
  last four compile. With no API version the compiler takes the language version: a call of `Iterable.isSorted()`, which
  the standard library has since 2.4, compiles in a library that sets nothing, and fails with "Unresolved reference
  'isSorted'" where the language version is 2.3, by the setting or in Kotlin's own block. With no API version, detekt's
  analysis passes in all five places, and the configuration cache and isolated projects work.
- **A script's own compiler arguments.** With `freeCompilerArgs.add(…)`, on Kotlin's extension, its target or a compile
  task, a call of `Thread.ofVirtual()` in a library of floor 11 still fails with "Unresolved reference 'ofVirtual'".
  With `freeCompilerArgs.set(…)` it fails too where the extension or the target is set, since the limit is each compile
  task's, and compiles where the compile task is, into a class file of Java 11.
- **Every place a script can set a value in.** Each value the plugin hands to a tool was set in each place that has it,
  one place to a library, in some 200 sample libraries: [5.13](#513-what-a-librarys-script-can-still-set) has the
  outcome.
- **A value that is not valid fails a build that needs it,** and no other: a build of `help` alone passes. The floor
  shows as "Failed to query the value of task ':library:compileJava' property 'options.release'. >
  spartanBuild.javaFloor is not a Java release from 11 to 28: '8'. It takes the oldest release the library runs on, such
  as 17." (28 is the newest target the Kotlin plugin 2.5.0 knows.) The versions and the marker show under "Configuration
  cache state could not be cached: field …", with the same kind of message as the cause.
- **The compilers' own messages**, which the plugin does not repeat: a floor of 25 on the JDK 21 toolchain,
  "'-Xjdk-release=25' option is not supported by used JDK: …"; an API version 2.5 over a language version 2.4,
  "-api-version (2.5) cannot be greater than -language-version (2.4)."; a language version 1.9, "Language version 1.9 is
  no longer supported; use version 2.2 or greater instead."
- **From a file repository** (the two modules published unsigned at a snapshot version), a library of one module, and
  one of two modules side by side, pass `apiDump` and then `check`, with the root line
  `id("io.github.spartanlaboratories.build.jvm-library") version "…" apply false` and without it. The root script needs
  no line for the Kotlin plugin, because this plugin carries it.
- **A root script's own line for the Kotlin plugin or the base plugin.** The plugins one script names resolve together,
  each at the newest version asked for, and a module's script runs what the root script already has on its class path.
  Measured with `compileKotlin`, from a file repository, in a library of two modules whose scripts name this plugin:

  | The root script names, with `apply false` | Kotlin plugin of the modules | Result |
  |---|---|---|
  | this plugin, with the Kotlin plugin 2.4.0 or 2.2.0 | 2.5.0 | passes |
  | this plugin, with the base plugin | 2.5.0 | passes |
  | the Kotlin plugin 2.5.0, without this plugin | 2.5.0 | passes |
  | the Kotlin plugin 2.4.20, 2.4.0, 2.3.20 or 2.2.0, without this plugin | the root's | fails; the whole message is "'kotlin.enums.EnumEntries org.jetbrains.kotlin.gradle.dsl.KotlinVersion.getEntries()'", a method that the older plugin does not have. `help` passes |
  | the base plugin, without this plugin | 2.5.0 | fails with "Failed to apply plugin class 'dev.detekt.gradle.plugin.DetektBasePlugin'", the case in [#6's section 8](../6-base-plugin/consequences.md#8-known-gaps) |

  A module's own script that names the Kotlin plugin 2.4.0 beside this plugin runs 2.5.0 and passes.
- **Two framework versions in one build.** With `build-base` at `1.0.1-SNAPSHOT` requested beside `build-jvm-library` at
  `1.0.0-SNAPSHOT`, in either order, Gradle puts the newer `build-base` on the class path and the plugin fails to apply:
  "Failed to apply plugin 'io.github.spartanlaboratories.build.jvm-library'. > build-jvm-library 1.0.0-SNAPSHOT cannot
  run with build-base 1.0.1-SNAPSHOT: the plugins of the build framework work together at one version only. Apply every
  one of them at the same version."
- **A limit: a library project below another one.** `:core` and `:core:extra`, both with the plugin, fail while the
  build is configured: "Failed to apply plugin 'org.jetbrains.kotlinx.binary-compatibility-validator'. > Cannot add a
  configuration with name 'bcv-rt-jvm-cp' as a configuration with that name already exists."; with isolated projects,
  "Project ':core' cannot access 'Project.configurations' functionality on subprojects via 'allprojects'". The validator
  configures the project it is applied in and every project below it. Modules side by side work, with the configuration
  cache and with isolated projects. A library in the root project with a plain project below it works, and
  `apiValidation { ignoredProjects.add("…") }` leaves the lower project out of the check.
- **A limit: a floor above 22.** A floor above 22 compiles, and then `apiBuild` fails with "Unsupported class file major
  version 67" at 23. The validator reads class files with ASM 9.6, which knows Java up to 22. With
  `dependencies { "bcv-rt-jvm-cp"("org.ow2.asm:asm-tree:9.9") }` in the library's script, a floor and a toolchain of 23
  pass `apiDump` and `check`. No move of an organization library in the design's [section
  8](../architecture.md#8-integration-with-existing-systems) needs a floor above 22.
- **The API reference.** A module without a public declaration renders no page. The root aggregate passes with
  `failOnWarning`: its index names `build-base` alone, and its folder for this module is empty. This module's own
  javadoc jar holds a manifest only.
- **The published POM** has three dependencies, all in runtime scope: `build-base` at the framework's version, and the
  markers of the Kotlin JVM plugin and of the validator at the catalog's versions. No logging library is on the plugin's
  class path.
- **The Gradle features.** The configuration cache is stored with no problem and reused, also with isolated projects.
- **Tests and times.** The module's `test` reports 66 tests (gating 6, component 26, deterministic 34 with each
  parameterized value counted) and `integrationTest` reports 22 in five classes, with 14 nested builds, in about 40
  seconds. From an empty TestKit home, `./gradlew integrationTest e2eTest nonfunctionalTest --continue` over all modules
  took between 5 minutes 0 seconds and 6 minutes 22 seconds, about 55 seconds of it in this module's classes, and left
  1.24 GB. The run fills the home from the network, so its time varies. Before this module it took 4 minutes 2 seconds
  and left 1.24 GB
  ([`../6-base-plugin/final-implementation.md`](../6-base-plugin/final-implementation.md#verification)). Hosted, the
  plugin-test job took 4 minutes 45 seconds with `build-base`'s sets (the resolution comment of [#6][i6]), and about one
  to one and a half minutes more are expected with this module's.

**The port from KotlinBottools.** Read at its `build-logic` (the script
`src/main/kotlin/bottools.kotlin-library.gradle.kts` and the tests under
`src/test/kotlin/com/spartanlabs/testing/integration/bottools/buildlogic/`), these are the cases of the three named
classes and where each goes.

| KotlinBottools case | Here |
|---|---|
| `KotlinLibraryConventionIntegrationTest`: a declaration with no visibility modifier fails | `CompilationIntegrationTest`, `a declaration without a visibility modifier is refused` |
| the same: Java bytecode | `CompilationIntegrationTest`, `Kotlin and Java classes are compiled for the floor`: the class files of Kotlin and of Java, at the default floor and at 17 |
| the same: `check` runs `detektMain` and `detektTest` | `ApiValidationIntegrationTest`, `check passes once there is a dump, and runs the check of the API, the tests and detekt` |
| the same: a module with no main source | `ApiValidationIntegrationTest`: its module `empty` passes `apiCheck`, and its dump is empty. The NO-SOURCE outcomes are the tools' own and are not asserted |
| the same: a test set's task runs a JUnit 5 test | `ApiValidationIntegrationTest`, `a test set runs the library's tests` |
| the same: logback on the test run time alone | `TestSourceSetComponentTest`, `the test configurations have the organization's test dependencies`: logback is declared in `testRuntimeOnly` and nowhere else |
| the same: language and API version 2.5 | `CompilerSettingsComponentTest`, `a library that sets nothing compiles Kotlin 2_5 for Java 11 in explicit API mode`: the language version is 2.5, and the API version is left to the compiler, which takes the same |
| the same: Kotlin 2.5 metadata | `CompilationIntegrationTest`, `the Kotlin metadata is of the language version` |
| the same: the build runs the Kotlin plugin of the build's version | `PublishedPluginGatingTest`, `the plugin's class path holds the carried plugins at the catalog's versions and no logging library` |
| `ApiValidationIntegrationTest`: no dump fails | `ApiValidationIntegrationTest` of the same name here, `apiCheck fails before there is a dump` |
| the same: the dump has the public class | `the dump has the public classes and leaves out what carries a marker` |
| the same: what the marker carries leaves the dump while the marker's class stays | the same test |
| the same: `apiCheck` passes after the dump | `check passes once there is a dump, and runs the check of the API, the tests and detekt` |
| the same: a function added afterwards fails | `a changed public API fails apiCheck, and the failure shows the change` |
| the same: a module with no source | `the dump of a module with no source is empty` |
| the same: `check` depends on `apiCheck` | `ApiValidationComponentTest`, `check runs the binary-compatibility check` |
| `PublishedJvmVersionAttributeIntegrationTest`: both variants declare the Java release | `CompilationIntegrationTest`, `the published variants declare the floor` |

## 3. Assumptions

The labels below are this plan's own. Each says how the assumption is settled and what is done if it is false.

| # | Assumption | How it is settled | If it is false |
|---|---|---|---|
| J1 | Resolved from a repository, the plugin behaves as it does from an injected class path. The tests here inject it, and they stand for a mixed-version build with a one-class directory at the front of the class path. | It held in trial builds, from a file repository, for a library of one module and one of two ([2](#2-current-state)), and for the mixed-version build as Gradle resolves it. `acceptance-tests` ([#12][i12]) proves both from the published files and keeps them under test. | The correction is in this module's publication, or in the plugin, in the unit that finds it. |
| J2 | The module's tests pass on Linux. They were tried on Windows. | The pull request's own run shows it. | A fix on the branch, in a commit of its own, typed and scoped for what it fixes. |
| J3 | The plugin-test job stays under the 15 minutes of the CI unit with this module's sets. Hosted, with `build-base`'s sets alone, the job took 4 minutes 45 seconds; this module adds about one to one and a half minutes (its classes take about 55 seconds of the same command on a developer's machine). | The pull request's run shows the job's time. | The job is split by test set, with the patch of [`../5-ci/plan.md`](../5-ci/plan.md#64-the-split-applied-only-if-c1-is-false), section 6.4. The required names do not change. |

**The assumption of the design that this unit settles.**

| Assumption | Outcome | Kept by |
|---|---|---|
| A1 of the design: the validator 0.18.2 works on the Kotlin Gradle plugin 2.5.0 | Holds. The validator registers `apiBuild`, `apiDump` and `apiCheck`, puts `apiCheck` on `check` and reads Kotlin 2.5.0 classes, in one module and in modules side by side, with the configuration cache and with isolated projects. The design's fallback, the Kotlin plugin's own validation behind `apiDump` and `apiCheck`, is not needed. | `ApiValidationIntegrationTest` |

## 4. Non-goals

- **The multiplatform library plugin** ([#15][i15]). It reads the same four settings and calls the same seam for its own
  target.
- **The root of a multi-module library** ([#17][i17]).
- **Values shared by a library's modules** ([#21][i21]). Each module has its own `spartanBuild`.
- **The move to the Kotlin plugin's own ABI validation** ([#19][i19]). The names `apiDump` and `apiCheck` and the dump
  location stay when it comes.
- **This repository's own test modules on a release of the plugin** ([#23][i23]).
- **Publication, API documentation and the published-output checks** ([#8][i8], [#9][i9]). The module's publication is
  the repository build's convention.
- **The version catalog** ([#10][i10]).
- **The README's account of how a library applies the framework** ([#14][i14]).
- **Checks the compilers make themselves:** a floor above the toolchain's JDK, an API version above the language
  version, a language version the compiler no longer supports, and whether an annotation of the marker's name exists.
- **Support for library projects below one another, and for floors above 22 without the library's own line.** Both
  limits are the validator's, and both end with [#19][i19].
- **A change to `ci.yml`.** The module joins the jobs by its sets and its own Dokka task.
- **A change to KotlinBottools.**
- **[#26][i26] and [#27][i27],** defects of the harness with issues of their own.

## 5. Design

`apply` runs four steps in a fixed order. The version check comes first, because the seam of another framework version
may lack what the rest calls.

```mermaid
flowchart TD
  A["apply(target)"] --> B{"checkFrameworkVersion(SpartanBuildFramework.version)"}
  B -->|"the versions differ"| X["InvalidUserDataException, thrown by getOrThrow: the build fails and nothing else of build-base is called"]
  B -->|"equal"| C["apply by id: the base plugin, java-library, the Kotlin JVM plugin, the validator"]
  C --> D["configureCompilers(settings): Kotlin versions, jvmTarget, -Xjdk-release, Java release, explicit API mode"]
  D --> E["excludeMarkedApi(settings): nonPublicMarkers of each KotlinApiBuildTask"]
  E --> F["addTestSets(): registerTestSetTasks and addTestDependencies, once"]
  F --> G["log at info: JVM library plugin applied in the project"]
```

The plugin reads no setting while it is applied. Every value reaches its tool as a provider, and a value that is not
valid fails a build that needs it. The flow of the floor, the one setting with three consumers, is:

```mermaid
flowchart LR
  FLOOR["spartanBuild.javaFloor"] -->|"jvmTarget(floor), Result unwrapped by the provider"| EXT["jvmTarget of Kotlin's extension"]
  EXT --> TGT["jvmTarget of Kotlin's target"]
  TGT --> KT["jvmTarget of each Kotlin compile task"]
  KT --> CLS["class files of Kotlin"]
  KT -->|"-Xjdk-release=N"| API["the Java API the Kotlin sources may use"]
  TGT --> REL["release of each Java compile task"]
  REL --> JCLS["class files of Java, and the Java API its sources may use"]
  REL -->|"the one of compileJava"| ATTR["org.gradle.jvm.version of apiElements and runtimeElements"]
```

The arrows into a `jvmTarget` and into a `release` are Gradle conventions. A value that a script sets in one of these
places replaces what comes from the left of it, and what is on the right follows.

### 5.1 The module and its build script

[`build-jvm-library/build.gradle.kts`](#61-build-jvm-librarybuildgradlekts) is the whole script, built like
`build-base`'s. Its parts:

- **The four conventions** `buildframework.plugin-module`, `buildframework.test-sets`,
  `buildframework.nested-build-tests` and `buildframework.publication`.
  `gradlePlugin { plugins.register("buildJvmLibrary") { … } }` names the id and the class. The POM's name is
  `build-jvm-library`, and its description says what the plugin is.
- **What it carries.** `implementation(project(":build-base"))`, `implementation(libs.plugins.kotlin.jvm.marker())` and
  `implementation(libs.plugins.binary.compatibility.validator.marker())`. The published POM names all three in runtime
  scope, `build-base` at the framework's version and the two plugins at the catalog's versions, so a library that
  applies this plugin gets the Kotlin plugin and the validator at those versions and its root script needs no line for
  either. A root script that has one all the same is in [10](#10-risks-and-edge-cases). The Kotlin plugin is carried,
  and not compile-only as in `build-base`, because this plugin applies it. Carried in one place, it is also on the class
  path of the base plugin, whose detekt wiring needs its types. The module needs no `samplePlugins` configuration for
  the same reason: the Kotlin plugin is on its test class path and on the class path TestKit injects.
- **The generated constants.** A task `generateBuildVersions` of the shared type writes `BuildVersions` with `FRAMEWORK`
  alone, into the package `com.spartanlabs.build.jvm`. The object is `internal`, which compiles to a public class: two
  objects of one name in one package on a library's class path would hide each other, so this module's is not in
  `com.spartanlabs.build`, where `build-base`'s is.
- **The test sets.**
  `testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION) }`, and
  `testImplementation(project(":test-harness"))`. A declared set whose task finds no test fails, so all four are
  declared in the first stage, which writes a test for each. `TestSetsGatingTest` keeps the declared sets and the
  folders of the test sources equal.
- **The inputs of the gating tasks.** As in `build-base`: `gatingTest` and `test` read `gradle.properties`,
  `gradle/libs.versions.toml`, the module's own script and the generated POM, and count the set folders of the test
  sources, empty ones too. Each is a declared input, and the directory reaches the tests as the system property
  `buildframework.repository.dir`.
- **No catalog entry is new,** and neither catalog file changes.

### 5.2 The version check

`checkFrameworkVersion(buildBase, own)` compares the version of the `build-base` on the class path,
`SpartanBuildFramework.version`, with this module's `BuildVersions.FRAMEWORK`, as strings. A snapshot is a version like
any other, so `1.0.0-SNAPSHOT` passes against itself and fails against `1.0.1-SNAPSHOT` or `1.0.0`.

- **It is the first statement of `apply`,** before the base plugin is applied, because applying it runs the other
  version's `BuildBasePlugin`, and because the extension, the seam and the generated constants of another version may
  differ from what the rest of this class calls. The seam is Experimental ([5.12](#512-stability-tiers)), so two
  versions of it are not interchangeable. The accessor itself is read at run time through a getter and is never compiled
  into a caller, which is why it can be read from a `build-base` of another version.
- **The message** names both versions and says what to do: "build-jvm-library $own cannot run with build-base
  $buildBase: the plugins of the build framework work together at one version only. Apply every one of them at the same
  version."
- **How a build gets two versions.** Gradle puts one version of a module on the plugin class path, the newer one. A
  build that requests `build-base` at a newer version beside this plugin gets the newer `build-base`, and the check
  fails in this plugin, as measured ([2](#2-current-state)).
- **How it is tested.** The deterministic test calls the function with both versions. The integration test puts a
  one-class directory first on the injected class path: its `SpartanBuildFramework` says another version, so the build
  runs against what stands for a `build-base` of that version. It runs at info level and asserts that the line the base
  plugin logs when it is applied is missing, which a check made after the base plugin would not pass. A real
  mixed-version resolution needs two published versions and is for `acceptance-tests` (J1).
- **The failure.** The function returns `Result.failure(InvalidUserDataException)`. `apply` unwraps it with
  `getOrThrow()`, and Gradle reports "Failed to apply plugin 'io.github.spartanlaboratories.build.jvm-library'." with
  the message as its cause. The failure is raised and not logged.

The `publishing-plugin` unit ([#8][i8]) has its own copy of the function, with its own module's name in the message and
the same form.

### 5.3 The plugins it applies

`apply` applies four plugins by id, in this order, from one list `APPLIED_PLUGINS`:

1. `io.github.spartanlaboratories.build.base`, by its id, because its class is `internal`. It registers `spartanBuild`,
   which the rest reads, and the toolchain convention.
2. `java-library`. KotlinBottools' convention has it, and a library needs the `api` configuration. It also gives the
   `test` source set and the `java` component, which the publishing plugin and Gradle's variants read.
3. `org.jetbrains.kotlin.jvm`.
4. `org.jetbrains.kotlinx.binary-compatibility-validator`.

detekt is not applied here. The base plugin applies it in its reaction to the Kotlin JVM plugin, so it comes in either
order of a library's own Kotlin plugin line and this plugin (`AppliedPluginsComponentTest` shows both orders). Applying
a plugin that is already applied is a no-op, which is why a script that names the Kotlin plugin itself, before or after
this plugin, gets the same result.

### 5.4 No setting is read while the plugin is applied

No setting is read while `apply` runs. Each of the four values is mapped to the tool's own, and the mapping runs when
the tool's property is queried. Two consequences follow:

- The settings of a script are read after the script has run, so their order in it does not matter, and a script may set
  them after the plugin is applied. `AppliedPluginsComponentTest` sets every setting to a provider that fails when read,
  applies the plugin, and shows that no setting was read.
- No setting is finalized on read. The settings that are final once read stay `javaToolchain`, `testSets.packageRoot`
  and `testSets.packageSuffix`, which the base plugin's own conventions read. The README's sentence on them and the KDoc
  of `SpartanBuildExtension` are not changed for this unit, and the same test shows that all three can still be set
  after the plugin is applied.

**A value of the build's own wins, whichever comes first.** The Kotlin versions, `jvmTarget` and the Java release are
given as conventions, and explicit API mode is turned on only where no mode is chosen. With `set`, the plugin would
replace what the build put there before: the script or plugin that applies the Kotlin plugin first, or a reaction to the
Kotlin plugin, which runs while this plugin applies it ([2](#2-current-state)). `SpartanBuildExtension` promises that
neither the order of the settings in a script nor the order of the plugins matters, and this keeps it for Kotlin's own
block.

### 5.5 The Kotlin versions

`configureCompilers` gives two conventions in `kotlin.compilerOptions`, which holds for every compilation of the module:

- `languageVersion` from `kotlinLanguageVersion`, mapped with `kotlinVersion("kotlinLanguageVersion", value)`;
- `apiVersion` from `kotlinApiVersion`, mapped with `kotlinVersion("kotlinApiVersion", value)`. While the setting is
  absent, `apiVersion` is too.

**The API version follows the language version the library compiles at.** Where the compiler is told no API version, it
takes the language version, as with the Kotlin plugin alone. That holds wherever the language version is set: in
`spartanBuild`, in the `compilerOptions` of Kotlin's extension or of its target, in the `languageSettings` of a source
set, or on a compile task ([2](#2-current-state)). A script that sets the language version in Kotlin's own block has
nothing else to set.

**`kotlinApiVersion` therefore has no default.** It is an optional setting, like `experimentalMarker`: absent until a
library sets it. The line of `BuildBasePlugin` that gives it the value of `kotlinLanguageVersion` goes
([6.10](#610-build-basesrcmainkotlincomspartanlabsbuildbuildbasepluginkt)). With that default the compiler is always
told an API version, the one of `spartanBuild`, and a script that lowers the language version in Kotlin's own block
fails with "-api-version (2.5) cannot be greater than -language-version (2.4)". Three ways keep that line, and none does
as well:

- **An API version held at or below `kotlin.compilerOptions.languageVersion`** follows that property alone. A language
  version of the target, of a source set or of a compile task still fails.
- **No API version passed on while the two settings are equal.** No public call of Gradle tells a property that has its
  default from one that a script has set to the same value. A library that sets both to `"2.4"`, and the language
  version to 2.5 in Kotlin's own block, then compiles against 2.5, and nothing says so.
- **The default cleared by this plugin** compiles in every one of those places. `build-base` would then document a
  default that no library compiled by this plugin has, and the next plugin that compiles one would have to clear it too.

**What fails.** A value that is not valid fails under its own setting's name. While `kotlinApiVersion` is absent, a
language version that is not valid is the only failure, so nothing reports it under the other setting's name. An API
version that a library sets above the language version, and a language version the compiler no longer supports, are the
compiler's to refuse, in its own words ([2](#2-current-state)).

### 5.6 The Java floor

`javaFloor` is the convention of `jvmTarget` in the `compilerOptions` of Kotlin's extension, mapped with
`jvmTarget(floor)`. Kotlin's target takes it from the extension, and each Kotlin compile task from the target, until a
script sets another on one of them. Two more values follow a `jvmTarget`, and not the setting:

- **`-Xjdk-release`,** added to the `freeCompilerArgs` of each Kotlin compile task as
  `jvmTarget.map { "-Xjdk-release=${it.target}" }`, from the `jvmTarget` of the same task. It limits the Java API the
  Kotlin sources may use. `jvmTarget` alone sets the version of the class files and checks nothing else.
- **The `release` option of every Java compile task,** whose convention is the `jvmTarget` of Kotlin's target. That
  covers each `JavaCompile` task of the project: the ones of `main` and `test`, the one of a source set added later, and
  one of no source set. The option limits the Java API of the Java sources. Gradle publishes the one of `compileJava` as
  `org.gradle.jvm.version` of `apiElements` and `runtimeElements`, also in a library with no Java source.

**Why each follows where it does.** The compiler refuses a limit that differs from its own `jvmTarget`, so the limit is
read where the compiler reads `jvmTarget`, on the task, and fits wherever that was set. The Kotlin plugin refuses a
source set whose Kotlin compile task has another release than its Java one, so the Java release is read from the target,
the last place that holds for the whole module. A `jvmTarget` on the extension or on the target then moves the class
files, the limit, the Java release and the published attribute together.

**A release of one source set is set on both of its compile tasks.** Tests for a newer Java than the library's are the
common case. The limit follows the Kotlin task, the script sets the `release` of the Java one, and the rest of the
library keeps the floor. The README has the lines. With one of the two tasks set alone, the Kotlin plugin fails the
build and names both tasks with their releases, as it does in a build without this plugin. That stays, and
[`consequences.md`](consequences.md#8-known-gaps) has it among the known gaps.

**Two other ways** were tried ([2](#2-current-state)):

- **The limit from Kotlin's target too,** as one argument on Kotlin's extension. It is shorter, and leaves no way to
  give a source set its own release: with both tasks set, the compiler refuses the limit of the target. A script would
  have to replace the task's whole argument list.
- **Each Java compile task paired with the Kotlin compile task of its source set.** It also holds for a `jvmTarget` on a
  Kotlin compile task alone. It needs the pairing, through the compilations of Kotlin's target, and the target's value
  for a Java compile task of no source set, and Gradle then creates the library's `compileKotlin` each time another
  project reads its variants. A `release` on the Java task alone fails all the same, so an author still has to know that
  the two tasks must agree. What it saves is one line, in a build that fails at its first compile without it.

The task's `release` option is used and not `java { targetCompatibility }`, because that takes a plain value and no
provider: the plugin would have to read the setting while it is applied, before the script has set it. The consequence
is that Java's own `sourceCompatibility` and `targetCompatibility` in the `java` block have no effect: at 17 they change
neither the class files nor the attribute ([2](#2-current-state)). The `java` extension still shows the toolchain's 21,
which is the base plugin's `javaToolchain`: the toolchain is the JDK that compiles, the floor is the release the library
runs on.

`JavaVersion.toVersion(target).majorVersion.toInt()` turns Kotlin's `"17"` into the integer the option takes, and its
`"1.8"` into 8.

### 5.7 Explicit API mode

`kotlin.explicitApi()` turns strict explicit API mode on for every library, unless the build has chosen a mode already:
Kotlin's `explicitApi` is `null` until one is chosen ([5.4](#54-no-setting-is-read-while-the-plugin-is-applied)). It has
no setting: the design's list of settings ([section 6.3](../architecture.md#63-the-base-plugin-build-base)) has none,
and every library of the organization is built with it. A script can turn it off in Kotlin's own block, which wins. The
Kotlin plugin checks the main source alone: a test, or a source set the script adds, needs no modifier.
`CompilationIntegrationTest` shows that a declaration of the main source without a visibility modifier fails the
compilation.

### 5.8 The binary-compatibility check

The validator is applied by the plugin, per module, and not at the root. Applied at the root, it configures every
project below it, and each of those reads its parents' extensions, which isolated projects forbid; applied per module,
it finds the module's own extension first and reads no parent
([`abi-validation-tool.md`](../research/abi-validation-tool.md)). It gives the tasks `apiBuild`, `apiDump` and
`apiCheck`, puts `apiCheck` on `check`, and writes the dump to `api/<project>.api`. Assumption A1 holds
([3](#3-assumptions)), so the Kotlin plugin's own validation is not used: it is experimental at 2.5.0 and changed its
task names and its DSL in 2.3.20 and 2.4.0 ([design section 10](../architecture.md#10-alternatives-considered)). The
move to it is [#19][i19], and the names and the location then stay.

**The opt-in marker.** `excludeMarkedApi` sets, for each `KotlinApiBuildTask`,
`nonPublicMarkers.set(provider { validation.nonPublicMarkers + listOfNotNull(marker.orNull) })`:

- The validator's extension, `apiValidation`, holds `nonPublicMarkers` as a plain mutable set, which cannot follow a
  setting. The task's property can.
- `add` on the task's property would drop the extension's markers: the validator fills that property as a convention
  from its extension, and `add` on a property that holds only a convention starts from an empty value.
- `append`, which extends a convention, is not public in Gradle 9.7.1. It is on the internal
  `CollectionPropertyInternal`, and plugin code that calls it does not compile ([2](#2-current-state)). The design and
  its research name it as the call to use, and a callout in each corrects that ([6](#with-the-as-built-record)).
- `set(provider { … })` reads the extension's set and the library's marker when the task's value is needed. A marker
  that a script adds to the extension, with `add` or by replacing the set, is therefore kept, and so is a marker set
  after the task exists, in `spartanBuild` or on the extension (`ApiValidationComponentTest`, each case). It reads the
  extension and not the task's own property, because a provider that reads the property it sets fails.

A marker nested in a class is written with `$` before its own name, as the validator compares whole names:
`sample.Api$Marker`, which a Kotlin script writes as `sample.Api\$Marker`. With a dot it is a qualified name like any
other, so the plugin accepts it and nothing is left out of the dump ([2](#2-current-state)). The KDoc of
`experimentalMarker` and the README say so ([8](#8-documentation-impact)). What carries the marker, and what carries a
marker of the extension, is left out of the dump while the marker's own class stays in it
(`ApiValidationIntegrationTest`). A library with no marker leaves nothing out.

**The dump of this module is empty.** The classes and functions of `build-jvm-library` are `internal`, so
`api/build-jvm-library.api` is an empty file. It is committed: `apiCheck` fails when the file is missing. The first dump
is written by `./gradlew :build-jvm-library:apiDump`, in a command of its own before `check`, since `apiCheck` is not
ordered after `apiDump`.

### 5.9 The call to the target seam

`addTestSets` calls the seam once, with the library's `test` source set, which `java-library` provides and the Kotlin
plugin compiles into:

```kotlin
registerTestSetTasks(test.output.classesDirs, files(Callable { test.runtimeClasspath }))
addTestDependencies(test.implementationConfigurationName, test.runtimeOnlyConfigurationName)
```

- **The class path is read when a task needs it.** A script that adds to the source set's class path
  (`runtimeClasspath += …`) replaces the collection, so a file collection captured at apply time would miss the
  addition. `files(Callable { … })` asks the source set each time. `TestSourceSetComponentTest` replaces the class path
  after the plugin is applied and shows that every set's task has the new one.
- **The seam is called once.** A second call fails on the first task's name, with Gradle's own message
  ([`TargetSeam.kt:33`](../../../../build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt)). A library applies
  one library plugin. The multiplatform library plugin ([#15][i15]) calls the seam with its own target.
- **The opt-in.** The class carries `@OptIn(ExperimentalSpartanBuildApi::class)`. It offers nothing to other plugins, so
  nothing it declares carries the marker.

### 5.10 Checking the values

Three `internal` functions in `SettingValues.kt` take one setting's value and return the tool's own, or a failure whose
message names the setting, which the tools' messages do not. Each returns `Result`; the providers unwrap with
`getOrThrow()`, which is Gradle's boundary: the exception reaches the task that queries the value, and Gradle wraps it
("Failed to query the value of task …").

| Function | Valid | Message of the failure |
|---|---|---|
| `jvmTarget(floor: Int): Result<JvmTarget>` | a whole number from 11, the organization's floor, up to the newest target the Kotlin plugin knows (28 with the Kotlin plugin 2.5.0) | "spartanBuild.javaFloor is not a Java release from 11 to $newest: '$floor'. It takes the oldest release the library runs on, such as 17." |
| `kotlinVersion(setting: String, version: String): Result<KotlinVersion>` | a `"major.minor"` string of a version the Kotlin plugin knows | "spartanBuild.$setting is not a version the Kotlin plugin knows: '$version'. It takes \"major.minor\", such as '2.5'." |
| `annotationName(marker: String): Result<String>` | a qualified name: two or more Java identifiers joined by dots (so `$` is allowed, and no part starts with a digit) | "spartanBuild.experimentalMarker is not a qualified name: '$marker'. It takes the annotation's name with its package, such as 'com.example.ExperimentalExampleApi'." |

- **Why a name needs a package.** The validator compares whole names, so a name given without its package would leave
  nothing out of the dump, and no build would say so.
- **Not checked,** because the compilers say it clearly themselves: a floor above the toolchain's JDK, an API version
  above the language version, a language version the compiler no longer supports. Whether an annotation of the marker's
  name exists is not checked either: a well-formed name that no annotation has leaves nothing out and fails no build
  ([10](#10-risks-and-edge-cases)).
- **When it fails.** A value that is not valid fails a build that needs it, so a build of `help` alone passes. The floor
  appears as "Failed to query the value of task ':library:compileJava' property 'options.release'", the Kotlin versions
  and the marker under "Configuration cache state could not be cached: field …", each with the message above as its
  cause. `InvalidSettingIntegrationTest` runs `apiBuild` in one library for each setting and asserts that the output has
  "> spartanBuild.<setting> is not ".

### 5.11 Logging

The plugin logs through Gradle's logger, `project.logger`, and the module has no logging library.
`PublishedPluginGatingTest` asserts that the plugin's class path holds the Kotlin plugin and the validator at the
catalog's versions and no file named for slf4j, logback, log4j, kotlin-logging or commons-logging, and that the POM's
three dependencies are the ones of [2](#2-current-state). The one event is in [7](#7-logging-events). The version
check's failure is an exception whose message names both versions and the invalid values' failures name their settings,
so none of them is logged as well.

### 5.12 Stability tiers

- **Stable Core,** frozen with the first release ([#14][i14]), not when this unit lands: the plugin id; the task names
  `apiDump` and `apiCheck`; the dump location `api/<project>.api`; and the meaning of the four settings that this plugin
  reads (what each of them does to the compilers and the check, as the README says). The design's [section
  9](../architecture.md#9-extension-and-stability) lists the first three.
- **Experimental:** the target seam this plugin calls. It graduates when the multiplatform library plugin is built on it
  ([#15][i15]).
- **Not promised:** the plugin's classes and functions, which are `internal`; the texts of the failures; the validator's
  own configuration `bcv-rt-jvm-cp`, which the README names for floors above 22; and the way the Java release is set
  (the `release` option of each Java compile task).
- **The API dump** is therefore an empty file, and `apiCheck` of this module fails if a public declaration is added by
  mistake.

### 5.13 What a library's script can still set

The table has each value the plugin hands to a tool, each place where a script can set it, and what happens there. Every
row was measured ([2](#2-current-state)), in libraries with the floor of 11 and with the Kotlin plugin's check of the
releases on. "Kotlin's block" is `kotlin { compilerOptions { … } }` and `kotlin { target { compilerOptions { … } } }`; a
Kotlin compile task can also be reached through its compilation, with the same outcome.

| Value | Where a script sets it | What happens |
|---|---|---|
| Language version | `spartanBuild`, or Kotlin's block | It holds for every compilation, and the Kotlin metadata of the classes is of that version. Kotlin's block wins over the setting. |
| | the `languageSettings` of a source set, or a Kotlin compile task | It holds there, and wins over the two above. The task wins over the source set. |
| API version | the same places | The same. While none is set, each compilation takes its own language version ([5.5](#55-the-kotlin-versions)). |
| `jvmTarget` | `javaFloor`, or Kotlin's block | The class files of Kotlin and Java, the limit on the Java API, every Java release and the published `org.gradle.jvm.version` move together, also for a source set added later and for Gradle's test fixtures. The target wins over the extension, and the extension over the setting. |
| | both compile tasks of a source set, the Java one by its `release` | It holds for that source set, with the limit. For `main` it is the published release too. |
| | a Kotlin compile task alone, also by a toolchain given to that task | The Kotlin plugin fails the build: "Inconsistent JVM-target compatibility detected". |
| Limit on the Java API | `freeCompilerArgs.add(…)` with other arguments, in any place; `set` in Kotlin's block | The limit stays beside them. |
| | `freeCompilerArgs.set(…)` on a Kotlin compile task | The limit goes with the rest of the list. Kotlin code of that task may call a newer Java API, and its class files keep their release. |
| | an `-Xjdk-release` of the script's own | In Kotlin's block it changes nothing: the plugin's comes after it, and the compiler warns where the two differ. On a Kotlin compile task the compiler refuses one that differs from `jvmTarget`. |
| Java release | `release` of a Java compile task | It wins for that task. Where the source set has Kotlin sources, the Kotlin plugin fails the build unless the Kotlin compile task has the same `jvmTarget`. |
| | `sourceCompatibility` and `targetCompatibility` of the `java` block | Nothing changes: the `release` option wins over them. |
| | the same two on a Java compile task | The release stays. A `targetCompatibility` that differs from it fails the build where the source set has Kotlin sources, with the Kotlin plugin's message. |
| | `--release` in the `compilerArgs` of a Java compile task | Gradle fails the task: "Cannot specify --release via `CompileOptions.compilerArgs` when using `CompileOptions.release`." |
| | a toolchain: `javaToolchain`, `java { toolchain { … } }` or `kotlin { jvmToolchain(…) }` | The JDK that compiles changes, and no release does. Gradle's and Kotlin's own calls win over `javaToolchain`, as the base plugin has it. |
| Explicit API mode | `explicitApi` of Kotlin's extension | It wins: off, or warnings in place of errors. |
| | `-Xexplicit-api` as a compiler argument | In Kotlin's block the mode of the extension comes after it and holds. On a Kotlin compile task the argument holds. |
| Markers of the API check | `experimentalMarker`; `nonPublicMarkers` of `apiValidation`, added to or replaced; `add` on the task `apiBuild` | What carries any of them is left out of the dump. The validator's own `ignoredClasses` and `validationDisabled` work beside them. |
| | `set` on the task `apiBuild` | It replaces them all, the library's own marker too. |
| Class path of the test sets | the `test` source set: its `runtimeClasspath`, output, resources or dependencies, by Gradle's block or by Kotlin's | `test` and the task of every set follow it. |
| | `classpath` of one test task | It holds for that task alone. |

**Set before the plugin is applied,** by a build that applies the tool's plugin first or reacts to it, the values of
Kotlin's block, of the compile tasks, of `apiValidation` and of the `test` source set come out as in the table, with
three exceptions:

- `explicitApi = null` is no choice of a mode, so strict mode comes on.
- A `set` of a Kotlin compile task's arguments keeps the limit, which the plugin adds after it.
- A marker added on the task `apiBuild` is lost, because the plugin puts its own list there. `apiValidation` is the
  place for a marker, in either order.

**With the Kotlin plugin's check of the releases switched off,** a `jvmTarget` on a Kotlin compile task alone gives
class files of Kotlin at that release, while the Java ones and the published release stay at the one of Kotlin's target.

The component set holds the places the README names, and `CompilationIntegrationTest` compiles for the two compile
tasks, for Kotlin's target and for one task alone ([9](#9-test-plan)).

### 5.14 Error handling, mutability and concurrency

- **Expected failures are `Result` inside and an exception at Gradle's boundary.** The expected failures are a
  build-base of another version and a value of a setting that is not valid. `checkFrameworkVersion`, `jvmTarget`,
  `kotlinVersion` and `annotationName` return `Result` and never throw. `Result` is unwrapped in five places and no
  other: `apply` for the version check, and the four providers of `configureCompilers` and `excludeMarkedApi`, which
  hold the floor, the language version, the API version and the marker. Each failure holds an
  `InvalidUserDataException`, Gradle's type for a user's mistake in a build.
- **Programmer errors throw Gradle's own exceptions** and are not caught: `getByType` for an extension that is missing
  (`UnknownDomainObjectException`), and the seam's failures (the base plugin missing, a task of a set's name existing, a
  configuration of an unknown name). The module's `apply` makes none of them happen, since the base plugin and
  `java-library` are applied before.
- **Mutability.** Every value is a `val`, and every collection is read-only: `APPLIED_PLUGINS` is an immutable list in a
  private companion, and the markers are `validation.nonPublicMarkers + listOf…`, a new read-only set built by each
  query. The only mutable state is the validator's own extension and Gradle's properties, which their owners hold.
- **Concurrency.** No state is shared between projects: each project has its own extension, and the plugin keeps nothing
  in a field that another project could read. It reads no other project's state, so it works with isolated projects, and
  nothing is read while it is applied, so it works with the configuration cache. Both were measured. The providers hold
  no state: they read the project's own settings and, for the marker, the validator's extension of the same project. The
  seam is called while the project is configured, on the thread that configures it.

## 6. File-by-file changes

Paths are relative to the repository root. The tables name each change by stage; the whole files and the diffs are in
6.1 to 6.10, the log event in [7](#7-logging-events), the tests in [9](#9-test-plan) and the prose in
[8](#8-documentation-impact). Every declaration of the module is `internal` or, where a row says so, `private`.

### Stage `module`

| File | Change |
|---|---|
| `settings.gradle.kts` | [6.6](#66-settingsgradlekts). `include("build-jvm-library")` between the two includes. |
| `build.gradle.kts` | [6.7](#67-buildgradlekts). The one-line `dependencies { dokka(project(":build-base")) }` becomes a block with a second line, `dokka(project(":build-jvm-library"))`. |
| `build-jvm-library/build.gradle.kts` (new) | [6.1](#61-build-jvm-librarybuildgradlekts). The whole script, with all four sets declared: the gating, component, deterministic and integration sets each get a test in this stage. |
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/FrameworkVersion.kt` (new) | [6.3](#63-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmframeworkversionkt). `internal fun checkFrameworkVersion(buildBase: String, own: String = BuildVersions.FRAMEWORK): Result<Unit>`. It fails with an `InvalidUserDataException` that names both versions, and never throws. |
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt` (new) | [6.2](#62-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmbuildjvmlibrarypluginkt). Written in this stage with `apply` holding the version check, the application of `APPLIED_PLUGINS` and the log line only. The imports it needs are `ExperimentalSpartanBuildApi`, `SpartanBuildFramework`, `Plugin` and `Project`. The `settings` line, the three calls on it and the three private functions come in the next two stages. |
| `build-jvm-library/api/build-jvm-library.api` (new) | [6.5](#65-build-jvm-libraryapibuild-jvm-libraryapi). Empty. Written by `./gradlew :build-jvm-library:apiDump`. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt` | [6.8](#68-build-logicsrctestkotlincomspartanlabstestinggatingbuildlogicrootbuildfilesgatingtestkt). The two expected lists name the module. The include makes the test fail without them, so they go with the module. |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/PluginIds.kt`, `RepositoryFiles.kt`, `InMemoryProjects.kt`, `LibrarySamples.kt` (new) | [9](#test-support). |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt`, `PublishedPluginGatingTest.kt`, `TestSetsGatingTest.kt` (new) | [9](#gating-set). |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt` (new) | [9](#component-set). |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/FrameworkVersionDeterministicTest.kt` (new) | [9](#deterministic-set). |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt` (new) | [9](#integration-set). |

### Stage `compilers`

| File | Change |
|---|---|
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt` (new) | [6.4](#64-build-jvm-librarysrcmainkotlincomspartanlabsbuildjvmsettingvalueskt). Written without `annotationName`, `NAME_SEGMENT` and `QUALIFIED_NAME`: `jvmTarget(floor: Int): Result<JvmTarget>`, `kotlinVersion(setting: String, version: String): Result<KotlinVersion>` and the private `orInvalid`. Each fails with an `InvalidUserDataException` that names the setting, and never throws. |
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt` | `private fun Project.configureCompilers(settings: SpartanBuildExtension)` and its call, with the `settings` line of `apply`; the imports of `SpartanBuildExtension`, `JavaVersion`, `JavaCompile`, `KotlinJvmProjectExtension` and `KotlinJvmCompile`. The `Result`s of the floor and of the two versions are unwrapped in the providers. |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt` (new) | [9](#deterministic-set). Written without the import of `annotationName` and without the last two tests, `a marker with its package is taken as it is` and `a marker that is no qualified name fails`. |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt` (new) | [9](#component-set). |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt` (new) | [9](#integration-set). |
| `build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt` | [6.10](#610-build-basesrcmainkotlincomspartanlabsbuildbuildbasepluginkt). `kotlinApiVersion.convention(kotlinLanguageVersion)` goes, and a comment in its place says why the setting has no default. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt` | [6.9](#69-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt). The first paragraph of `kotlinApiVersion`'s KDoc alone: no default, and what the API version is until it is set. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt` | [9](#build-bases-changed-test). Two tests expect an API version that is absent until it is set. |

### Stage `api-and-tests`

| File | Change |
|---|---|
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt` | `annotationName(marker: String): Result<String>` with `NAME_SEGMENT` and `QUALIFIED_NAME`. The file is complete. |
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt` | `private fun Project.excludeMarkedApi(settings: SpartanBuildExtension)` and `private fun Project.addTestSets()` with their calls; the imports of `ApiValidationExtension`, `KotlinApiBuildTask`, `JavaPluginExtension`, `SourceSet`, `Callable`, `addTestDependencies` and `registerTestSetTasks`. The file is complete. |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt` | The import of `annotationName` and the two marker tests. The file is complete. |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt`, `TestSourceSetComponentTest.kt` (new) | [9](#component-set). |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/ApiValidationIntegrationTest.kt`, `BuildFeaturesIntegrationTest.kt`, `InvalidSettingIntegrationTest.kt` (new) | [9](#integration-set). |

### Stage `prose`

| File | Change |
|---|---|
| `README.md` | The section **The JVM library plugin**, the last bullet of **The base plugin**, the two sentences of **Building** and the time in **Testing** ([8](#8-documentation-impact)). |
| `CONTRIBUTING.md` | The command table's nested-build row, the section **A plugin module** (the examples, a bullet on a plugin that builds on the base plugin, the carried plugins and the empty dump) and the commit scopes. |
| `CHANGELOG.md` | The entry under `## [Unreleased]`, `### Added`, after the entry of `build-base`. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt` | [6.9](#69-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt). The rest of the KDoc of four settings: who reads each, and the values it takes. No declaration changes, so `build-base.api` stays as it is. |

### Stage `verification`

| File | Change |
|---|---|
| none | The commands of [13](#13-sequencing-and-follow-ups) run. The outcomes and the run times go into the unit's as-built record. If the nested-build run measures other numbers than the two the README and `CONTRIBUTING.md` name, those two numbers are corrected in the same stage. |

### With the as-built record

When the build is done, its record is written under `docs/plans/1-jvm-build-framework/7-jvm-library-plugin/`, as for the
earlier units.

| Place | What it says |
|---|---|
| `7-jvm-library-plugin/final-implementation.md` | What was built, the deviations from this plan, and the verification runs with their times. It also records where the build differs from the wording of the design's [section 6.4](../architecture.md#64-the-jvm-library-plugin-build-jvm-library): the Java limit of the Kotlin sources follows the `jvmTarget` of each Kotlin compile task, the Java release follows the one of Kotlin's target, and the Java release is the `release` option of each Java compile task and not Java's compatibility settings. |
| `7-jvm-library-plugin/consequences.md` | What this unit's build does to the repository and what it leaves: the published artifact, the blast radius, the sibling units (its section 4, with the rules for the units after it), the follow-ups, the known gaps and the outcome of the plan's assumptions. |
| `consequences.md` of the parent, section 6 | One line for the unit, after the one for unit 4, in the form of the lines of units 1 to 4: "Unit 5 `jvm-library-plugin`, as built:", a link to the unit's `consequences.md`, and "section 4." |
| `architecture.md` of the parent, section 2, and its `research/README.md`, **Verification results** | One dated callout each, which corrects what they say of `append`. Their texts are below. |
| `6-base-plugin/final-implementation.md`, section **As built** | One dated callout, which corrects what it says of the settings' defaults. Its text is below. |

**The three callouts.** Each is dated the day it is written. It goes inside the list item it corrects, directly under
the item's last line and indented by two spaces, so that the list stays one list. The text above it stays as it is.

In `architecture.md`, under `:165`, the last line of **Collection settings**:

```markdown
  > **Corrected <date> (#7 as built):** `append` is not public on Gradle 9.7.1, and a plugin that calls it does not
  > compile. `set(provider { … })` with the earlier values is the way to add to a convention. The provider takes them
  > from where the convention takes them, because one that reads the property it sets fails. See
  > [`7-jvm-library-plugin/plan.md`](7-jvm-library-plugin/plan.md#58-the-binary-compatibility-check), section 5.8.
```

In `6-base-plugin/final-implementation.md`, under `:23`, the last line of **The settings and the toolchain**:

```markdown
  > **Corrected <date> (#7 as built):** `kotlinApiVersion` has no default. Until a library sets it, the API version is
  > the language version the library compiles at, also one its script sets in Kotlin's own block. See
  > [`../7-jvm-library-plugin/plan.md`](../7-jvm-library-plugin/plan.md#55-the-kotlin-versions), section 5.5.
```

In `research/README.md`, under `:457`, the last line of the first item of **Does not hold** (claim 9 of
`settings-dsl-shape.md`):

```markdown
  > **Did not hold in the build, <date> (#7 as built):** `append` and `appendAll` are not public on Gradle 9.7.1. They
  > are on the internal `CollectionPropertyInternal`, and plugin code that calls them does not compile. The way to add
  > to a convention is `set(provider { … })` with the earlier values, which the provider takes from where the
  > convention takes them: for the validator's task, from the validator's extension. A provider that reads the
  > property it sets fails with "Circular evaluation detected". This also corrects two passages of the
  > [summary](#summary) that name `append` as the call to use, **Collection defaults** and **The opt-in marker**. See
  > [`7-jvm-library-plugin/plan.md`](../7-jvm-library-plugin/plan.md#58-the-binary-compatibility-check), section 5.8.
```

This last callout covers every passage of that file that names `append`. It names the two of the summary, **Collection
defaults** (`:640-648`) and the last sentence of **The opt-in marker** (`:734`), and neither gets a callout of its own,
so that the correction has one place. The first of them already sends its reader to the verification results. The second
does not, and a later unit that adds a marker the same way finds the call in
[`consequences.md`](consequences.md#4-sibling-units), section 4. In `architecture.md`, [section
10](../architecture.md#10-alternatives-considered) names `append` in an alternative that the design declines, and needs
no callout.

### 6.1 `build-jvm-library/build.gradle.kts`

The whole script. The conventions and the plugin's registration are the first two regions, the carried plugins the
third, and the rest follow `build-base`'s script: the generated `BuildVersions` in the module's own package, the
declared sets, and the files the gating tests read.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.GenerateBuildVersions
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.marker
//endregion

// The JVM library plugin: Kotlin/JVM on the base plugin, explicit API mode and the binary-compatibility check.

plugins {
    id("buildframework.plugin-module")
    id("buildframework.test-sets")
    id("buildframework.nested-build-tests")
    id("buildframework.publication")
}

//region the plugin and its publication
gradlePlugin {
    plugins.register("buildJvmLibrary") {
        id = "io.github.spartanlaboratories.build.jvm-library"
        implementationClass = "com.spartanlabs.build.jvm.BuildJvmLibraryPlugin"
    }
}

mavenPublishing {
    pom {
        name = "build-jvm-library"
        description = "The JVM library plugin of the Spartan Laboratories build framework: Kotlin/JVM on the base " +
            "plugin, with explicit API mode and the binary-compatibility check."
    }
}
//endregion

//region the base plugin and the carried plugins
dependencies {
    implementation(project(":build-base"))
    // Carried: a library that applies this plugin gets both at these versions.
    implementation(libs.plugins.kotlin.jvm.marker())
    implementation(libs.plugins.binary.compatibility.validator.marker())
}
//endregion

//region the generated BuildVersions
// The version the plugin compares with the one of the build-base it runs with.
val generateBuildVersions = tasks.register<GenerateBuildVersions>("generateBuildVersions") {
    description = "Writes BuildVersions.kt, the framework's version."
    packageName = "com.spartanlabs.build.jvm"
    constants.put("FRAMEWORK", version.toString())
    outputDirectory = layout.buildDirectory.dir("generated/buildVersions/kotlin")
}

kotlin {
    sourceSets.named("main") { kotlin.srcDir(generateBuildVersions.flatMap { it.outputDirectory }) }
}
//endregion

//region tests
testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION) }

dependencies { testImplementation(project(":test-harness")) }
//endregion

//region the files the gating tests read
// The gating tests compare the generated constant and the published POM with the files they come from, and the folders of
// the test sets with the sets declared above, so those files are inputs of gatingTest and test, the two tasks that run
// them. A directory input ignores empty folders unless told otherwise.
val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath

listOf("gatingTest", "test").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir)
        inputs.files("../gradle/libs.versions.toml", "../gradle.properties", "build.gradle.kts")
            .withPropertyName("repositoryFiles").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generatePomFileForPluginMavenPublication")).withPropertyName("publishedPom")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/test/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion
```

### 6.2 `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt`

The plugin. `apply` returns nothing. Its one expected failure, a `build-base` of another version, is unwrapped from
`checkFrameworkVersion(…)` by `getOrThrow()` at its first statement. The three private functions return nothing and have
no failure of their own: the failures of the values are raised later, where the providers unwrap them
(`configureCompilers`: the floor, the language version and the API version; `excludeMarkedApi`: the marker). A
programmer error, such as a project without the Kotlin extension, throws Gradle's `UnknownDomainObjectException`. It
logs one event at info level ([7](#7-logging-events)).

```kotlin
package com.spartanlabs.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.SpartanBuildExtension
import com.spartanlabs.build.SpartanBuildFramework
import com.spartanlabs.build.addTestDependencies
import com.spartanlabs.build.registerTestSetTasks
//endregion

//region 2. Intended Function
import kotlinx.validation.ApiValidationExtension
import kotlinx.validation.KotlinApiBuildTask
import org.gradle.api.JavaVersion
import org.gradle.api.Plugin
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.SourceSet
import org.gradle.api.tasks.compile.JavaCompile
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.concurrent.Callable
//endregion

/**
 * The JVM library plugin, `io.github.spartanlaboratories.build.jvm-library`: makes a module a Kotlin/JVM library of the
 * organization. It applies the base plugin, `java-library`, the Kotlin JVM plugin and the binary-compatibility
 * validator, hands the settings of `spartanBuild` to the compilers and the validator, turns explicit API mode on, and
 * gives the `test` source set the named test sets and the test dependencies.
 *
 * It reads no setting while it is applied. The Kotlin versions and the `jvmTarget` that a script sets in Kotlin's own
 * block or on a compile task win over the settings, and so does the `release` of a Java compile task, also when they
 * are set before this plugin is applied.
 */
@OptIn(ExperimentalSpartanBuildApi::class)
internal class BuildJvmLibraryPlugin : Plugin<Project> {
    override fun apply(target: Project) {
        // Comes first: a build-base of another version may lack what the rest of this class calls.
        checkFrameworkVersion(SpartanBuildFramework.version).getOrThrow()

        APPLIED_PLUGINS.forEach(target.pluginManager::apply)
        val settings = target.extensions.getByType(SpartanBuildExtension::class.java)
        target.configureCompilers(settings)
        target.excludeMarkedApi(settings)
        target.addTestSets()
        target.logger.info("spartanBuild: JVM library plugin {} applied in {}", BuildVersions.FRAMEWORK, target.path)
    }

    private fun Project.configureCompilers(settings: SpartanBuildExtension) {
        val floor = settings.javaFloor.map { jvmTarget(it).getOrThrow() }
        val language = settings.kotlinLanguageVersion.map { kotlinVersion("kotlinLanguageVersion", it).getOrThrow() }
        // Absent until a library sets it. While it is absent, the compiler takes the language version it compiles at,
        // which may be one the script sets in Kotlin's own block.
        val api = settings.kotlinApiVersion.map { kotlinVersion("kotlinApiVersion", it).getOrThrow() }
        val kotlin = extensions.getByType(KotlinJvmProjectExtension::class.java)
        // Conventions, and explicit API mode only where no mode is chosen: a build may have set its own values already,
        // for example in reaction to the Kotlin plugin, which is applied just above.
        if (kotlin.explicitApi == null) kotlin.explicitApi()
        kotlin.compilerOptions {
            languageVersion.convention(language)
            apiVersion.convention(api)
            jvmTarget.convention(floor)
        }
        // jvmTarget sets the class files' version alone; this limits the Java API the sources may use as well. Each
        // compile task takes it from its own jvmTarget, because the compiler refuses a limit that differs from it.
        tasks.withType(KotlinJvmCompile::class.java).configureEach { task ->
            val options = task.compilerOptions
            options.freeCompilerArgs.add(options.jvmTarget.map { "-Xjdk-release=${it.target}" })
        }
        // The task's option and not `java { targetCompatibility }`, which takes no provider. Gradle publishes it as the
        // library's org.gradle.jvm.version, also when the library has no Java source. It follows the jvmTarget of
        // Kotlin's target, which is the extension's until a script sets another there: the Kotlin plugin fails a build
        // with releases that differ.
        val release = kotlin.target.compilerOptions.jvmTarget
            .map { JavaVersion.toVersion(it.target).majorVersion.toInt() }
        tasks.withType(JavaCompile::class.java).configureEach { it.options.release.convention(release) }
    }

    private fun Project.excludeMarkedApi(settings: SpartanBuildExtension) {
        val validation = extensions.getByType(ApiValidationExtension::class.java)
        val marker = settings.experimentalMarker.map { annotationName(it).getOrThrow() }
        // The validator's extension holds plain values, which cannot follow a setting; its task's property can. The
        // markers a script sets on the extension are kept.
        tasks.withType(KotlinApiBuildTask::class.java).configureEach { task ->
            task.nonPublicMarkers.set(provider { validation.nonPublicMarkers + listOfNotNull(marker.orNull) })
        }
    }

    private fun Project.addTestSets() {
        val test = extensions.getByType(JavaPluginExtension::class.java).sourceSets
            .getByName(SourceSet.TEST_SOURCE_SET_NAME)
        // Read when a task needs it: a script that adds to the source set's class path replaces the collection.
        registerTestSetTasks(test.output.classesDirs, files(Callable { test.runtimeClasspath }))
        addTestDependencies(test.implementationConfigurationName, test.runtimeOnlyConfigurationName)
    }

    private companion object {
        /** The ids of the plugins a library gets from this one. */
        val APPLIED_PLUGINS = listOf(
            "io.github.spartanlaboratories.build.base",
            "java-library",
            "org.jetbrains.kotlin.jvm",
            "org.jetbrains.kotlinx.binary-compatibility-validator",
        )
    }
}
```

### 6.3 `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/FrameworkVersion.kt`

The version check as a pure function of two strings. It returns `Result.success(Unit)` for equal versions and
`Result.failure(InvalidUserDataException)` with the message of [5.2](#52-the-version-check) otherwise. It is unwrapped
in `apply`.

```kotlin
package com.spartanlabs.build.jvm

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

/**
 * Checks that this module and the `build-base` it runs with are of one framework version.
 *
 * @param buildBase the version of the `build-base` on the class path.
 * @param own the version of this module.
 * @return success, or a failure holding an [InvalidUserDataException] that names both versions.
 */
internal fun checkFrameworkVersion(buildBase: String, own: String = BuildVersions.FRAMEWORK): Result<Unit> =
    if (buildBase == own) {
        Result.success(Unit)
    } else {
        Result.failure(
            InvalidUserDataException(
                "build-jvm-library $own cannot run with build-base $buildBase: the plugins of the build framework " +
                    "work together at one version only. Apply every one of them at the same version.",
            ),
        )
    }
```

### 6.4 `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/SettingValues.kt`

The three value checks. Each returns `Result` and never throws: a value that is not valid is a failure holding an
`InvalidUserDataException` whose message names the setting ([5.10](#510-checking-the-values)). The private `orInvalid`
turns a `null` into that failure. The floor's lower bound is the organization's Java floor, a constant of the file.

```kotlin
package com.spartanlabs.build.jvm

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// What the settings of `spartanBuild` mean to the tools. Each function takes one setting's value and gives the tool's
// own, or a failure whose message names the setting, which the tools' messages do not.

/** The organization's Java floor (R-134): a library may have a higher one, and none has a lower one. */
private const val OLDEST_JAVA_FLOOR = 11

//language=RegExp
private const val NAME_SEGMENT = """\p{javaJavaIdentifierStart}\p{javaJavaIdentifierPart}*"""

// At least two segments: the validator compares whole names, so a name given without its package would leave nothing
// out of the dump, and no build would say so.
//language=RegExp
private val QUALIFIED_NAME = Regex("""$NAME_SEGMENT(\.$NAME_SEGMENT)+""")

/**
 * The Java release Kotlin compiles a library to.
 *
 * @param floor the value of `spartanBuild.javaFloor`.
 * @return the release as the Kotlin plugin's target, or a failure holding an [InvalidUserDataException] when [floor] is
 *   below 11 or above the newest release the Kotlin plugin knows.
 */
internal fun jvmTarget(floor: Int): Result<JvmTarget> =
    JvmTarget.entries.firstOrNull { floor >= OLDEST_JAVA_FLOOR && it.target == "$floor" }.orInvalid {
        val newest = JvmTarget.entries.last().target
        "spartanBuild.javaFloor is not a Java release from $OLDEST_JAVA_FLOOR to $newest: '$floor'. It takes the " +
            "oldest release the library runs on, such as 17."
    }

/**
 * A Kotlin language or API version.
 *
 * @param setting the name of the setting in `spartanBuild` that holds [version], for the failure's message.
 * @param version the setting's value.
 * @return the version as the Kotlin plugin has it, or a failure holding an [InvalidUserDataException] when the Kotlin
 *   plugin knows no such version. A version it knows may still be one its compiler no longer or not yet supports.
 */
internal fun kotlinVersion(setting: String, version: String): Result<KotlinVersion> =
    KotlinVersion.entries.firstOrNull { it.version == version }.orInvalid {
        "spartanBuild.$setting is not a version the Kotlin plugin knows: '$version'. It takes \"major.minor\", " +
            "such as '2.5'."
    }

/**
 * The name of a library's opt-in marker.
 *
 * @param marker the value of `spartanBuild.experimentalMarker`.
 * @return the name, or a failure holding an [InvalidUserDataException] when it is not a name with a package. Whether an
 *   annotation of that name exists is not checked.
 */
internal fun annotationName(marker: String): Result<String> =
    marker.takeIf(QUALIFIED_NAME::matches).orInvalid {
        "spartanBuild.experimentalMarker is not a qualified name: '$marker'. It takes the annotation's name with its " +
            "package, such as 'com.example.ExperimentalExampleApi'."
    }

private fun <T : Any> T?.orInvalid(message: () -> String): Result<T> =
    if (this != null) Result.success(this) else Result.failure(InvalidUserDataException(message()))
```

### 6.5 `build-jvm-library/api/build-jvm-library.api`

An empty file, of zero bytes, because every class of the module is `internal`. `apiDump` writes it, and `apiCheck` fails
without it.

### 6.6 `settings.gradle.kts`

```diff
--- a/settings.gradle.kts
+++ b/settings.gradle.kts
@@ -22,4 +22,5 @@
 
 // Each module is a project of this build; the unit that adds a module adds its include here.
 include("build-base")
+include("build-jvm-library")
 include("test-harness")
```

### 6.7 `build.gradle.kts`

```diff
--- a/build.gradle.kts
+++ b/build.gradle.kts
@@ -12,7 +12,10 @@
 
 //region API reference
 // Each published Kotlin module joins the aggregate with dokka(project(...)) here when it is added to the build.
-dependencies { dokka(project(":build-base")) }
+dependencies {
+    dokka(project(":build-base"))
+    dokka(project(":build-jvm-library"))
+}
 
 dokka {
     moduleName.set("SpartanLabsBuildFramework")
```

### 6.8 `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt`

The two lists of the test class that every plugin module joins ([13](#13-sequencing-and-follow-ups)). The tests keep
their names, since they say "each module" and "each published Kotlin module". The class KDoc stays true.

```diff
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
@@ -87,7 +87,7 @@
         val settings = readRepositoryFile("settings.gradle.kts")
 
         assertEquals(
-            listOf("build-base", "test-harness"),
+            listOf("build-base", "build-jvm-library", "test-harness"),
             // The parenthesis follows `include` at once, so an includeBuild(...) is not a match.
             //language=RegExp
             Regex("""include\("([^"]+)"\)""").findAll(settings).map { it.groupValues[1] }.toList(),
@@ -149,7 +149,7 @@
     @JUnitTest
     fun `the root Dokka aggregate has each published Kotlin module`() {
         assertEquals(
-            listOf(":build-base"),
+            listOf(":build-base", ":build-jvm-library"),
             //language=RegExp
             Regex("""dokka\(project\("([^"]+)"\)\)""").findAll(readRepositoryFile("build.gradle.kts"))
                 .map { it.groupValues[1] }.toList(),
```

### 6.9 `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt`

The KDoc of the four settings the plugin reads says what values they take, and that the plugin that compiles the library
reads them. The one of `kotlinApiVersion` says that it has no default and what the API version is until it is set, and
the one of `experimentalMarker` how the name of a nested marker is written. It changes no declaration, so `build-base`'s
API dump stays as it is, and the class KDoc's list of the settings that are final once read stays as it is.

```diff
--- a/build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt
+++ b/build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt
@@ -29,9 +29,10 @@
 @SpartanBuildDsl
 public abstract class SpartanBuildExtension internal constructor() {
     /**
-     * The oldest Java release the library runs on. Default: 11.
+     * The oldest Java release the library runs on, 11 or newer. Default: 11.
      *
-     * The base plugin sets no compiler option from it: it is for the plugin that compiles the library.
+     * The plugin that compiles the library compiles Kotlin and Java for it; the base plugin does nothing with it. A
+     * release below 11, or one the Kotlin plugin does not know, fails a build that needs the value.
      */
     public abstract val javaFloor: Property<Int>
 
@@ -46,14 +47,17 @@
     /**
      * The Kotlin language version the library compiles at, as `"major.minor"`. Default: `"2.5"`.
      *
-     * The base plugin sets no compiler option from it: it is for the plugin that compiles the library.
+     * It is for the plugin that compiles the library; the base plugin does nothing with it. A version the Kotlin plugin
+     * does not know fails a build that needs the value.
      */
     public abstract val kotlinLanguageVersion: Property<String>
 
     /**
-     * The Kotlin API version the library compiles against, as `"major.minor"`. Default: [kotlinLanguageVersion].
+     * The Kotlin API version the library compiles against, as `"major.minor"`. No default: unset, it is the language
+     * version the library compiles at, also one a script sets in Kotlin's own block.
      *
-     * The base plugin sets no compiler option from it: it is for the plugin that compiles the library.
+     * It is for the plugin that compiles the library; the base plugin does nothing with it. A version the Kotlin plugin
+     * does not know fails a build that needs the value.
      */
     public abstract val kotlinApiVersion: Property<String>
 
@@ -61,7 +65,10 @@
      * The fully qualified name of the library's own opt-in marker, the annotation on its experimental API. No default:
      * a library without one sets nothing.
      *
-     * The base plugin does nothing with it: it is for the plugin that compiles the library.
+     * The plugin that checks the library's public API leaves out what carries it; the base plugin does nothing with it.
+     * A name without its package fails a build that needs the value. A name that no annotation has leaves nothing out
+     * and fails no build. A marker nested in a class is written with `$` before its own name, such as
+     * `sample.Api\$Marker` in a Kotlin script; with a dot it is accepted and leaves nothing out.
      */
     public abstract val experimentalMarker: Property<String>
 
```

### 6.10 `build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt`

The default of `kotlinApiVersion` goes ([5.5](#55-the-kotlin-versions)), and a comment in its place, among the other
defaults, says why there is none. Nothing else of the class changes, and nothing else in `build-base` reads the setting.

```diff
--- a/build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt
+++ b/build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt
@@ -29,7 +29,8 @@
             javaFloor.convention(DEFAULT_JAVA_FLOOR)
             javaToolchain.convention(DEFAULT_JAVA_TOOLCHAIN)
             kotlinLanguageVersion.convention(DEFAULT_KOTLIN_VERSION)
-            kotlinApiVersion.convention(kotlinLanguageVersion)
+            // kotlinApiVersion has no default: unset, it is the language version the library compiles at, also one a
+            // script sets in Kotlin's own block.
             testSets.packageRoot.convention(DEFAULT_TEST_PACKAGE_ROOT)
             // A value set after the base plugin's conventions have used the old one would change nothing, so it fails.
             listOf(javaToolchain, testSets.packageRoot, testSets.packageSuffix).forEach { it.finalizeValueOnRead() }
```

## 7. Logging events

R-30 asks for logging at lifecycle events, data flows and failure states. The one event of this unit is a lifecycle
event at `info`, through Gradle's logger. The expected failures are raised as exceptions whose messages name the
versions or the setting, and are not logged.

| Event text | Level | When | Where |
|---|---|---|---|
| `spartanBuild: JVM library plugin {} applied in {}` (the framework version, the project path) | `info` | The plugin is applied | `BuildJvmLibraryPlugin.apply` |

`InvalidSettingIntegrationTest` runs a nested build with `--info` and asserts the line for every project of its sample.
The tests log nothing: an assertion's message carries what failed. The base plugin's own events
(`spartanBuild: base plugin {} applied in {}`, the registered set tasks and the added test dependencies) are its own.

## 8. Documentation impact

- **Level 1, inline documentation.**
  - API contracts: the `internal` functions `checkFrameworkVersion`, `jvmTarget`, `kotlinVersion` and `annotationName`
    carry KDoc with `@param` and `@return`, which names the exception their failure holds (R-11), and the plugin class's
    KDoc says what it applies and that it reads no setting while it is applied. The four settings of
    `SpartanBuildExtension` say who reads them and what values they take, `kotlinApiVersion` that it has no default, and
    `experimentalMarker` how the name of a nested marker is written.
  - System integration: the plugin class's KDoc says which values of a script win over the settings, also when they are
    set before the plugin is applied. The comments inside `configureCompilers` say what the API version is while it is
    absent, why the values are conventions, why the limit follows each Kotlin compile task and the Java release Kotlin's
    target, and why the task's `release` option is used. The ones in `excludeMarkedApi` and `addTestSets` say why a
    provider and a callable are used.
  - Topology and lifecycle: the version check is the first statement of `apply`, and its comment says why.
  - Navigation: imports are grouped in the organization's regions, `//language=` hints mark the Kotlin, Java and regular
    expressions inside strings, and no line of a test file is longer than 120 characters, which detekt enforces on the
    tests too.
- **Level 2, the API reference.** `build-jvm-library` has no public declaration, so it renders no page and the root
  aggregate lists `build-base` alone. The KDoc of the four settings of `build-base` is part of its pages.
  `failOnWarning` is on, and stage `verification` runs the aggregate.
- **Level 3.**
  - **README.** R-135 requires the update: this change adds the second published module and changes what the build runs.
    The diff below has the new section **The JVM library plugin**, between **The base plugin** and **Building**. Its row
    of `kotlinApiVersion` says what the API version is until it is set, and its row of `experimentalMarker` how the name
    of a nested marker is written. The base plugin's table says that `kotlinApiVersion` has no default, and its bullet
    on the floor, the versions and the marker points to the new section; **Building** names the new module's tests and
    says that the API reference has pages for `build-base` alone, because `build-jvm-library` has no public API;
    **Testing** keeps "about 1.2 GB" and changes "about four minutes" to "about five minutes", which stage
    `verification` measures again. The status paragraph stays true. Every script line of the new section is a line that
    a test of [9](#9-test-plan) compiles: the settings block in `CompilationIntegrationTest` and
    `ApiValidationIntegrationTest`, the lines that compile the tests for Java 21 in `CompilationIntegrationTest`,
    `apiValidation { nonPublicMarkers.add(…) }` in `ApiValidationIntegrationTest`, and the validator's ASM line in the
    same class. What the section says a script can still set is what [5.13](#513-what-a-librarys-script-can-still-set)
    has, and no more: it names Kotlin's block, the two compile tasks of a source set and the `java` block.

    ````diff
    --- a/README.md
    +++ b/README.md
    @@ -27,7 +27,7 @@
     | `javaFloor` | `11` | the oldest Java release the library runs on |
     | `javaToolchain` | `21` | the JDK release that compiles and tests the library |
     | `kotlinLanguageVersion` | `"2.5"` | the Kotlin language version the library compiles at |
    -| `kotlinApiVersion` | `kotlinLanguageVersion` | the Kotlin API version the library compiles against |
    +| `kotlinApiVersion` | none | the Kotlin API version the library compiles against; unset, it is the language version |
     | `experimentalMarker` | none | the library's own opt-in marker, by its fully qualified name |
     | `testSets.packageRoot` | `"com.spartanlabs.testing"` | the package above every test set's |
     | `testSets.packageSuffix` | none | the package between a test set's and the library's own |
    @@ -47,7 +47,92 @@
     - **The test sets** are one task per named set, `gatingTest` to `uatTest`, each for the classes of one package. The
       plugin that brings the library's Kotlin target adds them, together with JUnit 5, `kotlin-test` and logback for the
       tests. They are not on `check`, whose `test` runs every class, and a set with no tests passes.
    -- **The Java floor, the Kotlin versions and the marker** are for the plugin that compiles the library.
    +- **The Java floor, the Kotlin versions and the marker** are for the plugin that compiles the library, which is
    +  [the JVM library plugin](#the-jvm-library-plugin).
    +
    +## The JVM library plugin
    +
    +`build-jvm-library` makes a module a Kotlin/JVM library of the organization:
    +`io.github.spartanlaboratories.build.jvm-library`. It applies the base plugin, `java-library`, the Kotlin JVM plugin and
    +the binary-compatibility validator, in that order, and hands the settings of `spartanBuild` to the compilers and to the
    +validator. detekt comes with the base plugin as soon as the Kotlin plugin is applied. This plugin brings the Kotlin
    +plugin and the validator with it, so a library's root script needs no line for either. A root script that names the
    +Kotlin plugin or the base plugin names this plugin beside it, with `apply false`: without that line, an older Kotlin
    +plugin or the base plugin in the root script makes the build of the modules fail, with an error that does not say why.
    +
    +```kotlin
    +spartanBuild {
    +    javaFloor = 17
    +    kotlinLanguageVersion = "2.4"
    +    experimentalMarker = "sample.ExperimentalSampleApi"
    +}
    +```
    +
    +| Setting | What the plugin does with it |
    +|---|---|
    +| `javaFloor` | Kotlin and Java compile for that Java release, and neither may use a newer Java API. Gradle publishes the release as `org.gradle.jvm.version` of the library's variants. It is a whole number from 11 to the newest release the Kotlin plugin knows |
    +| `kotlinLanguageVersion` | the Kotlin compiler's language version, which is also the version of the Kotlin metadata in the library's classes |
    +| `kotlinApiVersion` | the Kotlin compiler's API version; until it is set, the compiler takes the language version, also one a script sets in Kotlin's own block |
    +| `experimentalMarker` | the annotation whose declarations the API check leaves out of the dump, named with its package; one nested in a class is written with `$` before its own name, such as `sample.Api\$Marker` in a Kotlin script, since with a dot it is accepted and leaves nothing out |
    +
    +A value that is not valid fails every build that needs it, one that compiles or runs `apiBuild`, with a message that
    +names the setting. A build that needs none of the values, such as `help`, still runs. A Kotlin version is valid when
    +the Kotlin plugin knows it, and a marker when it is a name with a package. The plugin checks no more: a floor above the
    +JDK that compiles, an API version above the language version and a language version the compiler no longer supports
    +fail in the compiler's own words, and a marker that no annotation has leaves nothing out of the dump and fails no
    +build.
    +
    +- **Explicit API mode** is on for every library and has no setting: a declaration of the main source without a
    +  visibility modifier fails the compilation. A script can turn it off in Kotlin's own `kotlin { }` block.
    +- **The API check** is the validator, applied to the library's own module. `./gradlew apiDump` writes the public API to
    +  `api/<project>.api`, and `apiCheck`, which is part of `check`, compares the compiled classes with that file. A new
    +  library runs `apiDump` once and commits the file: `apiCheck` fails until it exists. It fails again when the public API
    +  changes, and a new `apiDump` records the change. A module without a public declaration has an empty file, which is
    +  committed too. What carries `experimentalMarker` is left out of the dump, with what carries a marker the script adds
    +  to the validator's own extension:
    +
    +  ```kotlin
    +  apiValidation { nonPublicMarkers.add("sample.InternalSampleApi") }
    +  ```
    +
    +- **The test sets and the test dependencies** are those of the base plugin, on the library's `test` source set. Each
    +  set's task runs the classes of that source set in its package, on the source set's run-time class path, also after a
    +  script has added to that path.
    +- **What a script can still set.** A `languageVersion`, an `apiVersion` or a `jvmTarget` in the `compilerOptions` of
    +  Kotlin's own `kotlin { }` block, or of its `target`, wins over the settings, also when it is set before this plugin is
    +  applied. The limit on the Java API, the release of the Java compile tasks and the published `org.gradle.jvm.version`
    +  follow that `jvmTarget`, and not `javaFloor`, so a script that sets it moves them together with the class files.
    +
    +  One source set can have a release of its own, with its own limit on the Java API, such as tests for a newer Java than
    +  the library's. A script sets it on both compile tasks of the source set, also when it has no Java source, because the
    +  Kotlin plugin fails a build where the two differ:
    +
    +  ```kotlin
    +  tasks.compileTestKotlin {
    +      compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_21 }
    +  }
    +  tasks.compileTestJava { options.release = 21 }
    +  ```
    +
    +  A script adds compiler arguments of its own with `freeCompilerArgs.add(…)`: on a compile task, `set` replaces the
    +  list, and the limit on the Java API goes with it. Java's own `sourceCompatibility` and `targetCompatibility` in the
    +  `java { }` block have no effect: the plugin sets the `release` option of each Java compile task, which they do not
    +  override.
    +- **Two limits, both of the validator.** A library project below another one that has the plugin, `:core` and
    +  `:core:extra`, fails while it is configured, because the validator configures the project it is applied to and every
    +  project below it. Put the modules of a library side by side. A library in the root project with a plain project below
    +  it works, and the validator's own `ignoredProjects` setting leaves the lower project out of the check. A floor above
    +  22 compiles, and then `apiBuild` fails with "Unsupported class file major version", because the validator reads class
    +  files with ASM 9.6, which knows Java up to 22. A newer ASM in the library's script fixes it; `bcv-rt-jvm-cp` is the
    +  validator's own configuration, whose name the framework does not promise:
    +
    +  ```kotlin
    +  dependencies { "bcv-rt-jvm-cp"("org.ow2.asm:asm-tree:9.9") }
    +  ```
    +
    +- **One framework version.** The plugins of the framework work together at one version only. A build that applies this
    +  plugin with a `build-base` of another version fails when the plugin is applied, with a message that names both
    +  versions.
     
     ## Building
     
    @@ -55,12 +140,13 @@
     
         ./gradlew build
     
    -builds the repository, runs the gating, component and deterministic tests of `build-base` and `test-harness`, and also
    -runs `build-logic`'s tests.
    +builds the repository, runs the gating, component and deterministic tests of `build-base`, `build-jvm-library` and
    +`test-harness`, and also runs `build-logic`'s tests.
     
         ./gradlew dokkaGeneratePublicationHtml
     
    -renders the API reference of the published modules, so far `build-base`, into `build/dokka/html`.
    +renders the API reference of the published modules into `build/dokka/html`. It has pages for `build-base` alone:
    +`build-jvm-library` has no public API.
     [`CONTRIBUTING.md`](CONTRIBUTING.md) lists the other commands and how the build is laid out.
     
     ## Testing
    @@ -72,7 +158,7 @@
         ./gradlew integrationTest e2eTest nonfunctionalTest
     
     runs them. The first run downloads what the nested builds need, about 1.2 GB, into `build/testkit/home`, so it needs the
    -network; on a fast connection it takes about four minutes. A nested build runs on the JVM that runs the test, which
    +network; on a fast connection it takes about five minutes. A nested build runs on the JVM that runs the test, which
     Gradle starts on the JDK 21 toolchain; started from an IDE on another JDK, the test fails with Gradle's "no matching
     toolchains" message.
     
    ````

  - **CONTRIBUTING.** The nested-build row gets the new time; the section **A plugin module** names both modules as
    examples, says that a plugin that brings a Kotlin target carries the Kotlin plugin and the validator, gains the
    bullet on a plugin that builds on the base plugin (the base plugin by its id, and the version check), and says that
    the dump of `build-jvm-library` is empty and committed; the commit scopes gain `build-jvm-library`. Every other
    sentence that names `build-base` alone was read: the plugin-module row of the conventions table, the harness section
    and the versioning section hold for both modules as they stand.

    ```diff
    --- a/CONTRIBUTING.md
    +++ b/CONTRIBUTING.md
    @@ -24,7 +24,7 @@
     | `./gradlew dokkaGeneratePublicationHtml` | the API reference, aggregated at the root; not part of `check` |
     | `./gradlew apiDump` | writes each plugin module's public API into its `api/` directory; a change to the API comes with its new dump |
     | `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it |
    -| `./gradlew integrationTest e2eTest nonfunctionalTest` | the sets that start nested builds, in each module that declares one; not on `check`; the first run downloads about 1.2 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes about four minutes on a fast connection |
    +| `./gradlew integrationTest e2eTest nonfunctionalTest` | the sets that start nested builds, in each module that declares one; not on `check`; the first run downloads about 1.2 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes about five minutes on a fast connection |
     | `./gradlew :test-harness:test` | the harness's own gating, component and deterministic tests, which `build` also runs |
     
     The root project has a task for each of the three sets that start nested builds. It runs nothing itself: it keeps the
    @@ -85,11 +85,16 @@
     
     A module that holds a plugin of the framework applies `buildframework.plugin-module`, `buildframework.test-sets`,
     `buildframework.nested-build-tests` and `buildframework.publication`, declares its plugin in `gradlePlugin`, and sets
    -the name and the description of its POM. `build-base/build.gradle.kts` is the example.
    +the name and the description of its POM. `build-base/build.gradle.kts` and `build-jvm-library/build.gradle.kts` are the
    +examples.
     
     - **The plugins it carries** come from their catalog entries: `implementation(libs.plugins.detekt.marker())`. A plugin
       it only reacts to is `compileOnly`, and one class of the module alone names that plugin's types: Gradle then loads the
    -  class only where the plugin is applied.
    +  class only where the plugin is applied. A plugin that brings a Kotlin target carries the Kotlin plugin and the
    +  validator the same way: `build-jvm-library` does.
    +- **A plugin that builds on the base plugin** applies it by its id, since its class is internal, and compares
    +  `SpartanBuildFramework.version` with its own `BuildVersions.FRAMEWORK` before it calls anything else of `build-base`,
    +  failing with a message that names both versions. `checkFrameworkVersion` in `build-jvm-library` is the example.
     - **The versions it needs at run time** are constants of a generated object, because a library's build has neither this
       repository's catalogs nor its `gradle.properties`. The module registers `GenerateBuildVersions` with its own package:
       two modules' objects in one package would hide each other.
    @@ -98,7 +103,8 @@
     - **What only the framework's other plugins call** carries `@ExperimentalSpartanBuildApi`.
     - **It logs** through Gradle's logger, at info level, and carries no logging library.
     - **A change to its public API** comes with a new dump, which `./gradlew apiDump` writes to the module's `api/`
    -  directory.
    +  directory. The dump of `build-jvm-library` is empty, because its classes are internal, and it is committed all the
    +  same: `apiCheck` fails without it.
     - **detekt analyses its tests too**, at the default rule set's 120 characters a line.
     
     ## The test harness
    @@ -129,8 +135,8 @@
     
     ## Commit scopes
     
    -`build`, `ci` and `docs`, `build-base`, `test-harness` and `build-logic`, and the scopes the other modules add as they
    -arrive.
    +`build`, `ci` and `docs`, `build-base`, `build-jvm-library`, `test-harness` and `build-logic`, and the scopes the other
    +modules add as they arrive.
     
     ## Versioning
     
    ```

  - **CHANGELOG.** One entry under `## [Unreleased]`, `### Added`, after the last. The entry of `build-base` says "the
    settings `spartanBuild` with their defaults" and stays true. The default that goes was in no release, so it gets no
    entry.

    ```diff
    --- a/CHANGELOG.md
    +++ b/CHANGELOG.md
    @@ -33,3 +33,9 @@
       reads the framework's configuration under the library's own and has the type-resolving analysis of each JVM
       compilation on `check`; and, for the plugins that bring a Kotlin target, a task per named test set, the test
       dependencies and the framework's version, behind the opt-in marker `ExperimentalSpartanBuildApi`.
    +- `build-jvm-library`, the JVM library plugin `io.github.spartanlaboratories.build.jvm-library` (package
    +  `com.spartanlabs.build.jvm`): it applies the base plugin, `java-library`, the Kotlin JVM plugin and the
    +  binary-compatibility validator; compiles Kotlin and Java for the Java floor of `spartanBuild`, and Kotlin at its
    +  language and API version, in explicit API mode; has `apiDump` and `apiCheck`, with dumps in `api/` that leave out what
    +  carries the library's own opt-in marker; gives the `test` source set the named test sets and the test dependencies;
    +  and fails, when it is applied, on a `build-base` of another framework version.
    ```

  - **The unit's folder and the parent.** This plan, the unit's `consequences.md` and `final-implementation.md` (R-138),
    the line of the parent's `consequences.md`, and the callouts in the parent's `architecture.md` and
    `research/README.md` and in the base plugin's `final-implementation.md` ([6](#with-the-as-built-record)).
- **Level 4.** The state and work boards, which the board tooling keeps; none is edited by hand.

## 9. Test plan

**The rules.**

- **Packages.** `com.spartanlabs.testing.<set>.build.jvm` for a test, in the module `build-jvm-library`, under
  `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/<set>/build/jvm/`. The helpers are in
  `com.spartanlabs.testing.support.jvm`, which does not clash with the `support.base` of `build-base` or the harness's
  `support.build`. A set folder's name is the set's id, and `TestSetsGatingTest` keeps the folders and the declared sets
  equal.
- **Names.** A class is named for what it tests and its set: `<Subject>GatingTest`, `<Subject>ComponentTest`,
  `<Subject>DeterministicTest`, `<Subject>IntegrationTest`.
- **Counts.** A test is a test method; a parameterized test counts as one. Gradle's reports count each value, so
  `:build-jvm-library:check` reports 66 tests (gating 6, component 26, deterministic 34) where the tables show 40
  methods, and `:build-jvm-library:integrationTest` reports 22 where the tables show 19. The 14 nested builds are
  counted in the table of the integration set. The counts at the end of each stage are in the table of commands below.
- **detekt analyses the tests too,** with its default rules: `MaxLineLength` 120, KDoc included,
  `StringShouldBeRawString` and `MatchingDeclarationName`. A test file therefore wraps its lines at 120, writes a
  multi-line string as a raw string and names a file for the one class it holds.
- **`Project.apply`.** `Project` has a member `apply` that wins over Kotlin's scope function, so a test applies plugins
  through `pluginManager.apply` and builds its project with `also`, as `inMemoryProject` does.
- **No nested build names a plugin's version.** The samples take the plugin from the injected class path and ask for it
  by id alone.
- **The sets that have no test here.** The end-to-end and nonfunctional sets belong to `acceptance-tests` ([architecture
  section 7.3](../architecture.md#73-where-each-plugin-gets-tested)), and there is no user-acceptance set. The module
  declares four sets.
- **No nested build uses a second JDK.** CI has a JDK 21 alone, and a test that needs another adds it to the workflow.
  Floors above the toolchain are the compiler's own failure and are not tested ([Not automated, and
  why](#not-automated-and-why)).

### Test support

In `com.spartanlabs.testing.support.jvm`, `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/`.
Stage `module` writes all four.

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/PluginIds.kt`

The ids of the plugins the tests apply or look for, written out. The harness holds no expected value, and neither does
this.

```kotlin
package com.spartanlabs.testing.support.jvm

/** The ids of the plugins the tests apply or look for. */
internal object PluginIds {
    const val JVM_LIBRARY: String = "io.github.spartanlaboratories.build.jvm-library"
    const val BASE: String = "io.github.spartanlaboratories.build.base"
    const val API_VALIDATOR: String = "org.jetbrains.kotlinx.binary-compatibility-validator"
    const val DETEKT: String = "dev.detekt"
    const val KOTLIN_JVM: String = "org.jetbrains.kotlin.jvm"
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/RepositoryFiles.kt`

The repository directory, which `gatingTest` and `test` hand to the test JVM as `buildframework.repository.dir`, and one
catalog version read from `libs.versions.toml`. `catalogVersion` fails with the standard library's exception when the
file has no such line or more than one.

```kotlin
package com.spartanlabs.testing.support.jvm

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/** The repository's root directory, which the tasks `gatingTest` and `test` hand to the test JVM. */
internal val repositoryDirectory: File
    get() = File(
        checkNotNull(System.getProperty("buildframework.repository.dir")) {
            "System property buildframework.repository.dir is not set; run through the gatingTest or test task of " +
                "build-jvm-library"
        },
    )

/**
 * A version of the published catalog, read from its line `<key> = "<version>"`. It fails when the file has no such line
 * or more than one.
 *
 * @param key the version's key in `gradle/libs.versions.toml`.
 * @return the version the file holds under the key.
 */
internal fun catalogVersion(key: String): String =
    //language=RegExp
    Regex("""(?m)^$key = "([^"]+)"""").findAll(repositoryDirectory.resolve("gradle/libs.versions.toml").readText())
        .single().groupValues[1]
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/InMemoryProjects.kt`

An in-memory project with plugins applied by id in the order given, the JVM library plugin alone by default, and the
`spartanBuild` of a project.

```kotlin
package com.spartanlabs.testing.support.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
//endregion

//region 2. Intended Function
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
//endregion

/**
 * An in-memory project with plugins applied by id, in the order given.
 *
 * @param directory a directory of the test's own. The project's directory is `project` in it, and the Gradle user home
 *   is `home`.
 * @param plugins the plugins' ids; the JVM library plugin alone by default.
 * @return the project, not evaluated.
 */
internal fun inMemoryProject(directory: File, vararg plugins: String = arrayOf(PluginIds.JVM_LIBRARY)): Project =
    ProjectBuilder.builder()
        .withProjectDir(directory.resolve("project").apply(File::mkdirs))
        .withGradleUserHomeDir(directory.resolve("home"))
        .build()
        .also { project -> plugins.forEach(project.pluginManager::apply) }

/** The settings the base plugin registered. */
internal val Project.spartanBuild: SpartanBuildExtension
    get() = extensions.getByType(SpartanBuildExtension::class.java)
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/LibrarySamples.kt`

What the sample libraries of the integration tests are made of: a build script that applies the plugin and then the ids
it is given, and the one public class `sample.Greeter`, in the module the caller names.

```kotlin
package com.spartanlabs.testing.support.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/** What the sample libraries of the integration tests are made of. No sample names a plugin's version. */
internal object LibrarySamples {
    /**
     * A library's build script.
     *
     * @param body what follows the `plugins` block.
     * @param plugins the ids of the plugins applied after the JVM library plugin, in order.
     * @return the script's text.
     */
    fun script(body: String = "", plugins: List<String> = emptyList()): String {
        val applied = (listOf(PluginIds.JVM_LIBRARY) + plugins).joinToString("\n") {
            //language=kotlin
            """|    id("$it")"""
        }
        //language=kotlin
        return """
            |plugins {
            $applied
            |}
            |
            |$body
            |""".trimMargin()
    }

    /**
     * Adds `sample.Greeter`, a public class whose function `greet` takes a name.
     *
     * @param module the directory of the module the class is in; the root project's by default.
     * @param members further members of the class.
     * @return the sample with the file, in place of an earlier one.
     */
    fun SampleProject.withGreeter(module: String = ".", members: String = ""): SampleProject =
        withFile(
            "$module/src/main/kotlin/sample/Greeter.kt".removePrefix("./"),
            //language=kotlin
            """
            |package sample
            |
            |public class Greeter {
            |    public fun greet(name: String): String = "Hello, " + name
            |$members
            |}
            |""".trimMargin(),
        )
}
```

### Gating set

Three classes, six tests, no nested build. They read files and the module's own resources and start no build.

| Class | Test | What it locks down |
|---|---|---|
| `BuildVersionsGatingTest` | `the framework version is the version line of gradle properties` | `BuildVersions.FRAMEWORK` equals `version` in `gradle.properties`. |
| `PublishedPluginGatingTest` | `the published POM has the module's name and description` | The generated POM names the module `build-jvm-library` and holds its description, which the test writes out. |
| `PublishedPluginGatingTest` | `the published POM names build-base, the Kotlin plugin and the validator and nothing else` | The POM's three dependencies are `build-base` at the framework's version and the two plugin markers at the catalog's versions, all in runtime scope. |
| `PublishedPluginGatingTest` | `the plugin's class path holds the carried plugins at the catalog's versions and no logging library` | The injected class path has one Kotlin plugin jar of the catalog's version and `binary-compatibility-validator-<version>.jar`, and no file for slf4j, logback, log4j, kotlin-logging or commons-logging. |
| `PublishedPluginGatingTest` | `the plugin's id names its class` | `META-INF/gradle-plugins/io.github.spartanlaboratories.build.jvm-library.properties` names `com.spartanlabs.build.jvm.BuildJvmLibraryPlugin`. |
| `TestSetsGatingTest` | `the set folders under testing are exactly the sets the build script declares` | The folders are `component`, `deterministic`, `gating` and `integration`, and equal the declared sets. |

All three classes are stage `module`.

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt`

The generated constant against the file it comes from.

```kotlin
package com.spartanlabs.testing.gating.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.BuildVersions
import com.spartanlabs.testing.support.jvm.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Gating tests - the generated constant: the framework's version is the version line of `gradle.properties`. */
class BuildVersionsGatingTest {

    @JUnitTest
    fun `the framework version is the version line of gradle properties`() {
        val properties = Properties().apply { repositoryDirectory.resolve("gradle.properties").reader().use(::load) }

        assertEquals(properties.getProperty("version"), BuildVersions.FRAMEWORK)
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt`

What the module hands to a library's build. It reads the generated POM, which `build.gradle.kts` declares as an input,
so Gradle runs the POM's task first.

```kotlin
package com.spartanlabs.testing.gating.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.BuildVersions
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.catalogVersion
import com.spartanlabs.testing.support.jvm.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - what the module hands to a library's build: its POM has the module's name and description and names
 * `build-base` at the framework's version, the Kotlin JVM plugin and the binary-compatibility validator at the
 * catalog's versions and nothing else; its class path holds those two and no logging library; and the plugin's id names
 * its class.
 */
class PublishedPluginGatingTest {

    private val loggingLibraries = listOf("slf4j", "logback", "log4j", "kotlin-logging", "commons-logging")

    private fun properties(resource: String): Properties {
        val stream = checkNotNull(PublishedPluginGatingTest::class.java.getResourceAsStream(resource)) { resource }
        return Properties().apply { stream.use(::load) }
    }

    private fun publishedPom(): PomFile {
        val file = repositoryDirectory.resolve("build-jvm-library/build/publications/pluginMaven/pom-default.xml")
        return PomFile.parse(file.toPath()).getOrThrow()
    }

    @JUnitTest
    fun `the published POM has the module's name and description`() {
        val pom = publishedPom()

        assertEquals("build-jvm-library", pom.text("name"))
        assertEquals(
            "The JVM library plugin of the Spartan Laboratories build framework: Kotlin/JVM on the base plugin, with " +
                "explicit API mode and the binary-compatibility check.",
            pom.text("description"),
        )
    }

    @JUnitTest
    fun `the published POM names build-base, the Kotlin plugin and the validator and nothing else`() {
        val dependencies = publishedPom().dependencies()

        assertEquals(
            setOf(
                listOf("io.github.spartanlaboratories", "build-base", BuildVersions.FRAMEWORK, "runtime"),
                pluginMarker(PluginIds.KOTLIN_JVM, catalogVersion("kotlin")),
                pluginMarker(PluginIds.API_VALIDATOR, catalogVersion("binary-compatibility-validator")),
            ),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) }.toSet(),
        )
        assertEquals(3, dependencies.size)
    }

    private fun pluginMarker(id: String, version: String) = listOf(id, "$id.gradle.plugin", version, "runtime")

    @JUnitTest
    fun `the plugin's class path holds the carried plugins at the catalog's versions and no logging library`() {
        val files = properties("/plugin-under-test-metadata.properties").getProperty("implementation-classpath")
            .split(File.pathSeparator).map { File(it).name }
        val validator = catalogVersion("binary-compatibility-validator")

        // The Kotlin plugin has a jar for each range of Gradle versions; its name ends with the range.
        assertEquals(1, files.count { it.startsWith("kotlin-gradle-plugin-${catalogVersion("kotlin")}") }, "$files")
        assertEquals(1, files.count { it == "binary-compatibility-validator-$validator.jar" }, "$files")
        assertEquals(emptyList(), files.filter { file -> loggingLibraries.any { it in file } })
    }

    @JUnitTest
    fun `the plugin's id names its class`() {
        val descriptor = properties("/META-INF/gradle-plugins/${PluginIds.JVM_LIBRARY}.properties")

        assertEquals("com.spartanlabs.build.jvm.BuildJvmLibraryPlugin", descriptor.getProperty("implementation-class"))
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt`

The folders of the test sources and the declared sets agree, so no test sits in a set that no task runs.

```kotlin
package com.spartanlabs.testing.gating.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.jvm.repositoryDirectory
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the module's test sets: the folders of its test sources under `com/spartanlabs/testing`, `support`
 * aside, are exactly the sets its build script declares, so no test sits in a set that no task of the module runs.
 */
class TestSetsGatingTest {

    @JUnitTest
    fun `the set folders under testing are exactly the sets the build script declares`() {
        val module = repositoryDirectory.resolve("build-jvm-library")
        val folders = module.resolve("src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
            .filter { it.isDirectory && it.name != "support" }
            .map { it.name }
            .sorted()
        // The text up to the first closing brace, so the block must not nest another.
        val declarations = module.resolve("build.gradle.kts").readText()
            .substringAfter("testSets {")
            .substringBefore("}")
        //language=RegExp
        val declared = Regex("""TestSet\.([A-Z0-9]+)""").findAll(declarations)
            .map { it.groupValues[1].lowercase() }
            .sorted()
            .toList()

        assertEquals(listOf("component", "deterministic", "gating", "integration"), folders)
        assertEquals(folders, declared)
    }
}
```

### Component set

Four classes, 26 tests, no nested build. Every test builds an in-memory project with `ProjectBuilder`.

| Class | Test | What it locks down |
|---|---|---|
| `AppliedPluginsComponentTest` | `the plugin brings the base plugin, the Kotlin plugin, the validator and detekt` | The base plugin, `java-library`, the Kotlin plugin, the validator and detekt are all applied. |
| `AppliedPluginsComponentTest` | `a module that applies the Kotlin plugin itself gets the same, before or after` | The same five ids when the script applies the Kotlin plugin before this plugin and after it. |
| `AppliedPluginsComponentTest` | `applying the plugin reads no setting` | With every setting a provider that fails when read, applying the plugin passes, and the three settings that are final once read can still be set afterwards. |
| `CompilerSettingsComponentTest` | `a library that sets nothing compiles Kotlin 2_5 for Java 11 in explicit API mode` | In the main and the test compilation of Kotlin: language version 2.5, no API version, which leaves it to the compiler, `jvmTarget` 11, `-Xjdk-release=11`; the `release` of both Java compile tasks is 11; explicit API mode is strict. |
| `CompilerSettingsComponentTest` | `settings made after the plugin is applied reach both compilers` | A floor of 17, language version 2.4 and API version 2.3 set after the plugin reach every compilation and both Java compile tasks. |
| `CompilerSettingsComponentTest` | `what a script sets in Kotlin's own block wins, after the plugin is applied or before` | `explicitApi`, `languageVersion`, `apiVersion` and `jvmTarget` of Kotlin's extension win, set after the plugin is applied or between the Kotlin plugin and this one, and the limit and the Java releases follow that `jvmTarget`. |
| `CompilerSettingsComponentTest` | `jvmTarget set on Kotlin's target alone moves both compilers` | A `jvmTarget` of 17 on Kotlin's target reaches both compilations of Kotlin with the limit, and the `release` of both Java compile tasks. |
| `CompilerSettingsComponentTest` | `jvmTarget of Java 8 in Kotlin's own block gives the Java releases 8` | `JvmTarget.JVM_1_8`, which Kotlin writes `"1.8"`, gives both Java compile tasks the `release` 8. |
| `CompilerSettingsComponentTest` | `the newest release the Kotlin plugin knows reaches both compilers as the floor` | The last `JvmTarget` of the Kotlin plugin as `javaFloor` gives both compilers that release, so Gradle's `JavaVersion` knows it too. |
| `CompilerSettingsComponentTest` | `a language version set alone leaves the API version to the compiler, also in Kotlin's own block` | A language version of 2.4, set in `spartanBuild`, in the `compilerOptions` of Kotlin's extension or in those of its target, reaches both compilations of Kotlin, and neither is told an API version. |
| `CompilerSettingsComponentTest` | `an API version that is set stays, also beside a language version of Kotlin's own block` | With both settings at `"2.4"` and a language version of 2.5 in Kotlin's own block, the API version is 2.4. |
| `CompilerSettingsComponentTest` | `compiler arguments a script adds or sets in Kotlin's own block are kept beside the limit on the Java API` | After `freeCompilerArgs.add(…)` and after `freeCompilerArgs.set(…)` on Kotlin's extension, both compilations of Kotlin have `-Xjdk-release=11` and the script's own argument. |
| `CompilerSettingsComponentTest` | `Java's own compatibility settings leave the Java releases at the floor` | With `sourceCompatibility` and `targetCompatibility` of 17 on the `java` extension, the `release` of both Java compile tasks stays 11. |
| `CompilerSettingsComponentTest` | `a source set a script adds later compiles Java for the floor` | The Java compile task of a source set created after the plugin is applied has the `release` 11. |
| `CompilerSettingsComponentTest` | `a release set on both compile tasks of a source set holds for that source set alone` | With `jvmTarget` 17 on `compileTestKotlin` and `release` 17 on `compileTestJava`, the test source has 17 and the limit of 17, and the main source keeps 11 and its limit. |
| `CompilerSettingsComponentTest` | `a floor that is not valid fails both compilers, and the failure names the setting` | A floor of 8 fails when the compiler's `jvmTarget`, its arguments and the Java release are queried, each with an `InvalidUserDataException` that starts "spartanBuild.javaFloor is not ". |
| `CompilerSettingsComponentTest` | `a language version that is not valid fails under its own name, and the API version stays unset` | A language version of `"2.5.0"` fails `languageVersion` under `kotlinLanguageVersion`, and `apiVersion` is absent, so it cannot fail in its place. |
| `CompilerSettingsComponentTest` | `an API version that is not valid fails, and the failure names the setting` | An API version of `"2.5.0"` fails `apiVersion` under `kotlinApiVersion`. |
| `ApiValidationComponentTest` | `check runs the binary-compatibility check` | `check` depends on `apiCheck`. |
| `ApiValidationComponentTest` | `a library without a marker leaves nothing out` | `apiBuild`'s `nonPublicMarkers` is empty. |
| `ApiValidationComponentTest` | `the library's marker joins the ones a script adds to the validator's own extension` | The library's marker and one added to `apiValidation` are both in the set. |
| `ApiValidationComponentTest` | `the library's marker stays when a script replaces the validator's own markers` | The same, when the script assigns a new set to the validator's extension. |
| `ApiValidationComponentTest` | `markers set after the task exists are left out too` | The task `apiBuild` is created first. The library's marker and one added to `apiValidation`, both set after that, are in the task's set. |
| `ApiValidationComponentTest` | `a marker without its package fails, and the failure names the setting` | Querying the set fails with a message that starts "spartanBuild.experimentalMarker is not ". |
| `TestSourceSetComponentTest` | `each set runs the source set's classes on its class path, also one a script puts there later` | For each of the seven sets: the classes are the `test` source set's output, and the class path is the one a script put there after the plugin was applied. |
| `TestSourceSetComponentTest` | `the test configurations have the organization's test dependencies` | `testImplementation` has the JUnit BOM, JUnit Jupiter and `kotlin-test-junit5`; `testRuntimeOnly` has the launcher and logback and nothing else. |

`AppliedPluginsComponentTest` is stage `module`; `CompilerSettingsComponentTest` is stage `compilers`;
`ApiValidationComponentTest` and `TestSourceSetComponentTest` are stage `api-and-tests`.

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt`

The plugins the plugin brings, in either order of the script's own Kotlin plugin, and the settings it leaves unread.

```kotlin
package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.inMemoryProject
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what applying the plugin does to an in-memory project: the plugins it brings, also beside a Kotlin
 * plugin the script applies itself, and the settings it leaves unread.
 */
class AppliedPluginsComponentTest {

    @TempDir lateinit var directory: File

    private val brought = listOf(
        PluginIds.BASE,
        "java-library",
        PluginIds.KOTLIN_JVM,
        PluginIds.API_VALIDATOR,
        PluginIds.DETEKT,
    )

    @JUnitTest
    fun `the plugin brings the base plugin, the Kotlin plugin, the validator and detekt`() {
        val project = inMemoryProject(directory)

        assertEquals(brought, brought.filter(project.pluginManager::hasPlugin))
    }

    @JUnitTest
    fun `a module that applies the Kotlin plugin itself gets the same, before or after`() {
        val before = inMemoryProject(directory.resolve("a"), PluginIds.KOTLIN_JVM, PluginIds.JVM_LIBRARY)
        val after = inMemoryProject(directory.resolve("b"), PluginIds.JVM_LIBRARY, PluginIds.KOTLIN_JVM)

        listOf(before, after).forEach { project ->
            assertEquals(brought, brought.filter(project.pluginManager::hasPlugin))
        }
    }

    @JUnitTest
    fun `applying the plugin reads no setting`() {
        val project = inMemoryProject(directory, PluginIds.BASE)
        val settings = project.spartanBuild
        with(settings) {
            javaFloor.set(project.provider { error("the floor was read") })
            kotlinLanguageVersion.set(project.provider { error("the language version was read") })
            kotlinApiVersion.set(project.provider { error("the API version was read") })
            experimentalMarker.set(project.provider { error("the marker was read") })
        }

        project.pluginManager.apply(PluginIds.JVM_LIBRARY)

        assertTrue(project.pluginManager.hasPlugin(PluginIds.JVM_LIBRARY))
        // These three are final once read, so setting them fails if the plugin has read them.
        settings.javaToolchain.set(17)
        settings.testSets.packageRoot.set("com.example.testing")
        settings.testSets.packageSuffix.set("example")
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt`

What the Kotlin and the Java compiler are told, for the main and the test source: the defaults, the settings made after
the plugin, what a script sets in Kotlin's own block, on the compile tasks or on the `java` extension, and the failure
of a value that is not valid.

```kotlin
package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.inMemoryProject
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.JavaVersion
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.compile.JavaCompile
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what the Kotlin and the Java compiler of an in-memory library are told, for its main and its test
 * source: the defaults, the settings a script makes after the plugin is applied, what a script sets in Kotlin's own
 * block, on the compile tasks or on the `java` extension, and the failure of a setting that is not valid.
 */
class CompilerSettingsComponentTest {

    @TempDir lateinit var directory: File

    private val Project.kotlin: KotlinJvmProjectExtension
        get() = extensions.getByType(KotlinJvmProjectExtension::class.java)

    private fun Project.kotlinOptions(): List<KotlinJvmCompilerOptions> =
        listOf("compileKotlin", "compileTestKotlin")
            .map { tasks.named(it, KotlinJvmCompile::class.java).get().compilerOptions }

    private fun Project.javaReleases(): List<Int> =
        listOf("compileJava", "compileTestJava")
            .map { tasks.named(it, JavaCompile::class.java).get().options.release.get() }

    // An API version of null is one left to the compiler, which takes the language version.
    private fun Project.assertCompilers(language: KotlinVersion, api: KotlinVersion?, target: JvmTarget) {
        kotlinOptions().forEach { options ->
            assertEquals(language, options.languageVersion.get())
            assertEquals(api, options.apiVersion.orNull)
            assertEquals(target, options.jvmTarget.get())
            assertTrue("-Xjdk-release=${target.target}" in options.freeCompilerArgs.get())
        }
        assertEquals(List(2) { target.target.toInt() }, javaReleases())
    }

    // Gradle and the Kotlin plugin wrap the failure, each in a message of its own.
    private fun assertNamesSetting(setting: String, read: Provider<*>) {
        val failure = assertFailsWith<Exception> { read.get() }
        val cause = generateSequence<Throwable>(failure) { it.cause }.firstOrNull { it is InvalidUserDataException }
        assertTrue(assertNotNull(cause, "$failure").message.orEmpty().startsWith("spartanBuild.$setting is not "))
    }

    @JUnitTest
    fun `a library that sets nothing compiles Kotlin 2_5 for Java 11 in explicit API mode`() {
        val project = inMemoryProject(directory)

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, null, JvmTarget.JVM_11)
        assertEquals(ExplicitApiMode.Strict, project.kotlin.explicitApi)
    }

    @JUnitTest
    fun `settings made after the plugin is applied reach both compilers`() {
        val project = inMemoryProject(directory)

        with(project.spartanBuild) {
            javaFloor.set(17)
            kotlinLanguageVersion.set("2.4")
            kotlinApiVersion.set("2.3")
        }

        project.assertCompilers(KotlinVersion.KOTLIN_2_4, KotlinVersion.KOTLIN_2_3, JvmTarget.JVM_17)
    }

    private fun KotlinJvmProjectExtension.setOwnValues() {
        explicitApi = ExplicitApiMode.Disabled
        with(compilerOptions) {
            languageVersion.set(KotlinVersion.KOTLIN_2_4)
            apiVersion.set(KotlinVersion.KOTLIN_2_3)
            jvmTarget.set(JvmTarget.JVM_17)
        }
    }

    @JUnitTest
    fun `what a script sets in Kotlin's own block wins, after the plugin is applied or before`() {
        val after = inMemoryProject(directory.resolve("after"))
        after.kotlin.setOwnValues()
        val before = inMemoryProject(directory.resolve("before"), PluginIds.KOTLIN_JVM)
        before.kotlin.setOwnValues()
        before.pluginManager.apply(PluginIds.JVM_LIBRARY)

        listOf(after, before).forEach { project ->
            project.assertCompilers(KotlinVersion.KOTLIN_2_4, KotlinVersion.KOTLIN_2_3, JvmTarget.JVM_17)
            assertEquals(ExplicitApiMode.Disabled, project.kotlin.explicitApi)
        }
    }

    @JUnitTest
    fun `jvmTarget set on Kotlin's target alone moves both compilers`() {
        val project = inMemoryProject(directory)

        project.kotlin.target.compilerOptions.jvmTarget.set(JvmTarget.JVM_17)

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, null, JvmTarget.JVM_17)
    }

    @JUnitTest
    fun `jvmTarget of Java 8 in Kotlin's own block gives the Java releases 8`() {
        val project = inMemoryProject(directory)

        // Kotlin writes this one release with a dot: "1.8".
        project.kotlin.compilerOptions.jvmTarget.set(JvmTarget.JVM_1_8)

        assertEquals(listOf(8, 8), project.javaReleases())
    }

    @JUnitTest
    fun `the newest release the Kotlin plugin knows reaches both compilers as the floor`() {
        val project = inMemoryProject(directory)
        val newest = JvmTarget.entries.last()

        project.spartanBuild.javaFloor.set(newest.target.toInt())

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, null, newest)
    }

    @JUnitTest
    fun `a language version set alone leaves the API version to the compiler, also in Kotlin's own block`() {
        val settings = listOf<(Project) -> Unit>(
            { it.spartanBuild.kotlinLanguageVersion.set("2.4") },
            { it.kotlin.compilerOptions.languageVersion.set(KotlinVersion.KOTLIN_2_4) },
            { it.kotlin.target.compilerOptions.languageVersion.set(KotlinVersion.KOTLIN_2_4) },
        )

        settings.forEachIndexed { index, set ->
            val project = inMemoryProject(directory.resolve("$index"))

            set(project)

            project.assertCompilers(KotlinVersion.KOTLIN_2_4, null, JvmTarget.JVM_11)
        }
    }

    @JUnitTest
    fun `an API version that is set stays, also beside a language version of Kotlin's own block`() {
        val project = inMemoryProject(directory)

        with(project.spartanBuild) {
            kotlinLanguageVersion.set("2.4")
            kotlinApiVersion.set("2.4")
        }
        project.kotlin.compilerOptions.languageVersion.set(KotlinVersion.KOTLIN_2_5)

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, KotlinVersion.KOTLIN_2_4, JvmTarget.JVM_11)
    }

    @JUnitTest
    fun `compiler arguments a script adds or sets in Kotlin's own block are kept beside the limit on the Java API`() {
        val argument = "-Xcontext-sensitive-resolution"
        val changes = listOf<(ListProperty<String>) -> Unit>({ it.add(argument) }, { it.set(listOf(argument)) })

        changes.forEachIndexed { index, change ->
            val project = inMemoryProject(directory.resolve("$index"))

            change(project.kotlin.compilerOptions.freeCompilerArgs)

            project.kotlinOptions().map { it.freeCompilerArgs.get() }.forEach { arguments ->
                listOf("-Xjdk-release=11", argument).forEach { assertTrue(it in arguments, "$arguments") }
            }
        }
    }

    @JUnitTest
    fun `Java's own compatibility settings leave the Java releases at the floor`() {
        val project = inMemoryProject(directory)

        with(project.extensions.getByType(JavaPluginExtension::class.java)) {
            sourceCompatibility = JavaVersion.VERSION_17
            targetCompatibility = JavaVersion.VERSION_17
        }

        assertEquals(listOf(11, 11), project.javaReleases())
    }

    @JUnitTest
    fun `a source set a script adds later compiles Java for the floor`() {
        val project = inMemoryProject(directory)

        val added = project.extensions.getByType(JavaPluginExtension::class.java).sourceSets.create("added")

        val task = project.tasks.named(added.compileJavaTaskName, JavaCompile::class.java).get()
        assertEquals(11, task.options.release.get())
    }

    @JUnitTest
    fun `a release set on both compile tasks of a source set holds for that source set alone`() {
        val project = inMemoryProject(directory)

        project.tasks.named("compileTestKotlin", KotlinJvmCompile::class.java)
            .configure { it.compilerOptions.jvmTarget.set(JvmTarget.JVM_17) }
        project.tasks.named("compileTestJava", JavaCompile::class.java).configure { it.options.release.set(17) }

        val options = project.kotlinOptions()
        assertEquals(listOf(JvmTarget.JVM_11, JvmTarget.JVM_17), options.map { it.jvmTarget.get() })
        val arguments = options.map { it.freeCompilerArgs.get() }
        assertEquals(listOf(true, false), arguments.map { "-Xjdk-release=11" in it }, "$arguments")
        assertEquals(listOf(false, true), arguments.map { "-Xjdk-release=17" in it }, "$arguments")
        assertEquals(listOf(11, 17), project.javaReleases())
    }

    @JUnitTest
    fun `a floor that is not valid fails both compilers, and the failure names the setting`() {
        val project = inMemoryProject(directory)

        project.spartanBuild.javaFloor.set(8)

        assertNamesSetting("javaFloor", project.kotlinOptions().first().jvmTarget)
        assertNamesSetting("javaFloor", project.kotlinOptions().first().freeCompilerArgs)
        assertNamesSetting(
            "javaFloor",
            project.tasks.named("compileJava", JavaCompile::class.java).get().options.release,
        )
    }

    @JUnitTest
    fun `a language version that is not valid fails under its own name, and the API version stays unset`() {
        val project = inMemoryProject(directory)

        project.spartanBuild.kotlinLanguageVersion.set("2.5.0")

        assertNamesSetting("kotlinLanguageVersion", project.kotlinOptions().first().languageVersion)
        assertNull(project.kotlinOptions().first().apiVersion.orNull)
    }

    @JUnitTest
    fun `an API version that is not valid fails, and the failure names the setting`() {
        val project = inMemoryProject(directory)

        project.spartanBuild.kotlinApiVersion.set("2.5.0")

        assertNamesSetting("kotlinApiVersion", project.kotlinOptions().first().apiVersion)
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt`

The check as the in-memory project holds it: on `check`, and the markers the check leaves out.

```kotlin
package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.jvm.inMemoryProject
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 2. Intended Function
import kotlinx.validation.ApiValidationExtension
import kotlinx.validation.KotlinApiBuildTask
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the binary-compatibility check of an in-memory library: it is part of `check`, and it leaves out
 * what carries the library's opt-in marker or a marker the script sets on the validator's own extension.
 */
class ApiValidationComponentTest {

    @TempDir lateinit var directory: File

    private val marker = "com.example.ExperimentalExampleApi"
    private val other = "com.example.InternalExampleApi"

    private val Project.validation: ApiValidationExtension
        get() = extensions.getByType(ApiValidationExtension::class.java)

    private fun Project.markersLeftOut(): Set<String> =
        tasks.named("apiBuild", KotlinApiBuildTask::class.java).get().nonPublicMarkers.get()

    @JUnitTest
    fun `check runs the binary-compatibility check`() {
        val check = inMemoryProject(directory).tasks.getByName("check")

        assertTrue("apiCheck" in check.taskDependencies.getDependencies(check).map { it.name })
    }

    @JUnitTest
    fun `a library without a marker leaves nothing out`() {
        assertEquals(emptySet(), inMemoryProject(directory).markersLeftOut())
    }

    @JUnitTest
    fun `the library's marker joins the ones a script adds to the validator's own extension`() {
        val project = inMemoryProject(directory)

        project.spartanBuild.experimentalMarker.set(marker)
        project.validation.nonPublicMarkers.add(other)

        assertEquals(setOf(marker, other), project.markersLeftOut())
    }

    @JUnitTest
    fun `the library's marker stays when a script replaces the validator's own markers`() {
        val project = inMemoryProject(directory)

        project.spartanBuild.experimentalMarker.set(marker)
        project.validation.nonPublicMarkers = mutableSetOf(other)

        assertEquals(setOf(marker, other), project.markersLeftOut())
    }

    @JUnitTest
    fun `markers set after the task exists are left out too`() {
        val project = inMemoryProject(directory)
        val apiBuild = project.tasks.named("apiBuild", KotlinApiBuildTask::class.java).get()

        project.spartanBuild.experimentalMarker.set(marker)
        project.validation.nonPublicMarkers.add(other)

        assertEquals(setOf(marker, other), apiBuild.nonPublicMarkers.get())
    }

    @JUnitTest
    fun `a marker without its package fails, and the failure names the setting`() {
        val project = inMemoryProject(directory)

        project.spartanBuild.experimentalMarker.set("ExperimentalExampleApi")

        val failure = assertFailsWith<Exception> { project.markersLeftOut() }
        val messages = generateSequence<Throwable>(failure) { it.cause }.map { it.message.orEmpty() }.toList()
        assertTrue(messages.any { it.startsWith("spartanBuild.experimentalMarker is not ") }, "$messages")
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt`

The seam's call on the `test` source set. The class path is replaced with plain files, because an in-memory project has
no repository to resolve the source set's own path from.

```kotlin
package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.jvm.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.SourceSet
import org.gradle.api.tasks.testing.Test
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the `test` source set of an in-memory library: each named test set runs its classes on its class
 * path, also when a script replaces that path later, and its configurations hold the organization's test dependencies.
 */
class TestSourceSetComponentTest {

    @TempDir lateinit var directory: File

    private val sets = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    private val Project.testSource: SourceSet
        get() = extensions.getByType(JavaPluginExtension::class.java).sourceSets.getByName("test")

    private fun Project.setTask(set: String): Test = tasks.named("${set}Test", Test::class.java).get()

    private fun Project.declared(configuration: String): Set<String> =
        configurations.getByName(configuration).dependencies.map { "${it.group}:${it.name}" }.toSet()

    @JUnitTest
    fun `each set runs the source set's classes on its class path, also one a script puts there later`() {
        val project = inMemoryProject(directory)
        val classes = project.testSource.output.classesDirs.files
        val classpath = project.files("classes", "library.jar")

        // Plain files, because an in-memory project has no repository to resolve the source set's own path from.
        project.testSource.runtimeClasspath = classpath

        assertTrue(classes.any { it.endsWith("classes/kotlin/test") }, "$classes")
        sets.map { project.setTask(it) }.forEach { task ->
            assertEquals(classes, task.testClassesDirs.files, task.name)
            assertEquals(classpath.files, task.classpath.files, task.name)
        }
    }

    @JUnitTest
    fun `the test configurations have the organization's test dependencies`() {
        val project = inMemoryProject(directory)

        val implementation = project.declared("testImplementation")
        listOf(
            "org.junit:junit-bom",
            "org.junit.jupiter:junit-jupiter",
            "org.jetbrains.kotlin:kotlin-test-junit5",
        ).forEach { assertTrue(it in implementation, "$implementation") }
        assertEquals(
            setOf("org.junit.platform:junit-platform-launcher", "ch.qos.logback:logback-classic"),
            project.declared("testRuntimeOnly"),
        )
    }
}
```

### Deterministic set

Two classes, eight tests (34 as Gradle counts, each parameterized value one), no nested build.

| Class | Test | What it locks down |
|---|---|---|
| `FrameworkVersionDeterministicTest` | `the same version passes` | Equal versions give a success. |
| `FrameworkVersionDeterministicTest` | `an older, a newer or a snapshot version fails, and the failure names both` | A parameterized test over `1.1.0`, `1.2.1`, `2.0.0`, `1.2.0-SNAPSHOT` and the empty string, against `1.2.0`: an `InvalidUserDataException` with the whole message. |
| `SettingValuesDeterministicTest` | `a floor from 11 up is the Kotlin target of that release` | 11 and 17 map to `JVM_11` and `JVM_17`, and the newest target maps to itself. |
| `SettingValuesDeterministicTest` | `a floor below 11 or unknown to the Kotlin plugin fails` | A parameterized test over -1, 0, 1, 8, 9, 10 and 99: the whole message, with the newest target. |
| `SettingValuesDeterministicTest` | `a Kotlin version is the Kotlin plugin's of that name` | `"2.5"` and `"2.4"` map to the plugin's versions. |
| `SettingValuesDeterministicTest` | `a version the Kotlin plugin does not know fails, and the failure names the setting it is in` | A parameterized test over `""`, `"2"`, `"2.5.0"`, `" 2.5"`, `"2,5"`, `"KOTLIN_2_5"` and `"9.9"`, for each of the two settings: the whole message. |
| `SettingValuesDeterministicTest` | `a marker with its package is taken as it is` | A parameterized test over four names, one of them nested (`a.Api$Marker`). |
| `SettingValuesDeterministicTest` | `a marker that is no qualified name fails` | A parameterized test over eight names (the empty string, a name without a package, and malformed ones, one of them with a part that starts with a digit): the whole message. |

`FrameworkVersionDeterministicTest` is stage `module`; `SettingValuesDeterministicTest` is stage `compilers`, but for
the last two tests and the import of `annotationName`, which are stage `api-and-tests`.

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/FrameworkVersionDeterministicTest.kt`

The comparison of the framework versions as a pure function.

```kotlin
package com.spartanlabs.testing.deterministic.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.checkFrameworkVersion
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Deterministic tests - the comparison of the framework versions: any difference fails, and nothing else does. */
class FrameworkVersionDeterministicTest {

    @JUnitTest
    fun `the same version passes`() {
        assertTrue(checkFrameworkVersion(buildBase = "1.2.0", own = "1.2.0").isSuccess)
    }

    @ParameterizedTest
    @ValueSource(strings = ["1.1.0", "1.2.1", "2.0.0", "1.2.0-SNAPSHOT", ""])
    fun `an older, a newer or a snapshot version fails, and the failure names both`(buildBase: String) {
        val failure = checkFrameworkVersion(buildBase, own = "1.2.0").exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "build-jvm-library 1.2.0 cannot run with build-base $buildBase: the plugins of the build framework work " +
                "together at one version only. Apply every one of them at the same version.",
            failure.message,
        )
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/SettingValuesDeterministicTest.kt`

The three value checks as pure functions, with the values that must fail and the messages written out.

```kotlin
package com.spartanlabs.testing.deterministic.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.annotationName
import com.spartanlabs.build.jvm.jvmTarget
import com.spartanlabs.build.jvm.kotlinVersion
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - what each setting of `spartanBuild` means to the tools: the Java floor, the Kotlin versions and
 * the opt-in marker, and the failure that names the setting of a value that is not valid.
 */
class SettingValuesDeterministicTest {

    private fun assertInvalid(message: String, result: Result<*>) {
        val failure = assertIs<InvalidUserDataException>(result.exceptionOrNull())
        assertEquals(message, failure.message)
    }

    @JUnitTest
    fun `a floor from 11 up is the Kotlin target of that release`() {
        assertEquals(JvmTarget.JVM_11, jvmTarget(11).getOrThrow())
        assertEquals(JvmTarget.JVM_17, jvmTarget(17).getOrThrow())
        assertEquals(JvmTarget.entries.last(), jvmTarget(JvmTarget.entries.last().target.toInt()).getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(ints = [-1, 0, 1, 8, 9, 10, 99])
    fun `a floor below 11 or unknown to the Kotlin plugin fails`(floor: Int) {
        val newest = JvmTarget.entries.last().target

        assertInvalid(
            "spartanBuild.javaFloor is not a Java release from 11 to $newest: '$floor'. It takes the oldest release " +
                "the library runs on, such as 17.",
            jvmTarget(floor),
        )
    }

    @JUnitTest
    fun `a Kotlin version is the Kotlin plugin's of that name`() {
        assertEquals(KotlinVersion.KOTLIN_2_5, kotlinVersion("kotlinLanguageVersion", "2.5").getOrThrow())
        assertEquals(KotlinVersion.KOTLIN_2_4, kotlinVersion("kotlinApiVersion", "2.4").getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "2", "2.5.0", " 2.5", "2,5", "KOTLIN_2_5", "9.9"])
    fun `a version the Kotlin plugin does not know fails, and the failure names the setting it is in`(version: String) {
        listOf("kotlinLanguageVersion", "kotlinApiVersion").forEach { setting ->
            assertInvalid(
                "spartanBuild.$setting is not a version the Kotlin plugin knows: '$version'. It takes " +
                    "\"major.minor\", such as '2.5'.",
                kotlinVersion(setting, version),
            )
        }
    }

    @ParameterizedTest
    @ValueSource(strings = ["com.example.ExampleApi", "a.B", "com.acme2.my_library.Marker", "a.Api\$Marker"])
    fun `a marker with its package is taken as it is`(marker: String) {
        assertEquals(marker, annotationName(marker).getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(
        strings = [
            "",
            "Marker",
            "com.example.",
            ".Marker",
            "com..Marker",
            "com.example.*",
            "com/Marker",
            "com.example.1Marker",
        ],
    )
    fun `a marker that is no qualified name fails`(marker: String) {
        assertInvalid(
            "spartanBuild.experimentalMarker is not a qualified name: '$marker'. It takes the annotation's name with " +
                "its package, such as 'com.example.ExperimentalExampleApi'.",
            annotationName(marker),
        )
    }
}
```

### Integration set

Five classes, 19 tests (22 as Gradle counts), 14 nested builds, all with `PluginSource.Injected`. They run through
`./gradlew :build-jvm-library:integrationTest`, not on `check`, and take about 40 seconds with the TestKit home filled.
A class whose tests read the same builds runs them once, in `@BeforeAll` with `@TestInstance(PER_CLASS)`.

| Class | Test | Nested builds | What it locks down |
|---|---|---|---|
| `FrameworkVersionIntegrationTest` | `the plugin does not apply on a build-base of another framework version` | 1 | With a directory first on the class path whose `SpartanBuildFramework` says `0.9.0`, `help --info` fails with "> build-jvm-library <version> cannot run with build-base 0.9.0: the plugins of the build …". The output has no "spartanBuild: base plugin", which the base plugin logs when it is applied: the check comes first. |
| `CompilationIntegrationTest` | `Kotlin and Java classes are compiled for the floor` | 2 for the class: a build of five libraries, four of them published (`jar`, `testClasses`, `generateMetadataFileForMavenPublication`), and one of four libraries that must fail | The class files of `Greeter` (Kotlin) and `Counter` (Java) have major version 55 in the library that sets nothing and 61 in the one with a floor of 17. |
| `CompilationIntegrationTest` | `the published variants declare the floor` | | `apiElements` and `runtimeElements` declare `org.gradle.jvm.version` 11 and 17, and 11 in the third library, which has no Java source. |
| `CompilationIntegrationTest` | `jvmTarget set on Kotlin's target alone moves the class files and the published release` | | In the fourth library, whose script sets `jvmTarget` 17 in `kotlin { target { compilerOptions { … } } }` and nothing else, the class files of Kotlin and of Java have major version 61, and both variants declare 17. |
| `CompilationIntegrationTest` | `the tests of a library can be compiled for a newer Java than the library` | | The fifth library sets 21 on both compile tasks of its tests, with the lines of the README. Its Kotlin and its Java test source call a Java 21 method and compile, and the library's class has major version 55. |
| `CompilationIntegrationTest` | `the Kotlin metadata is of the language version` | | The `Metadata` annotation of `Greeter` has version 2.5.0, and 2.4.0 in the library with language version 2.4. |
| `CompilationIntegrationTest` | `a language version set in Kotlin's own block alone is the one the library compiles at` | | The third library, whose script sets the language version 2.4 in `kotlin { compilerOptions { … } }` and nothing else, compiles, and the `Metadata` of its `Greeter` has version 2.4.0. |
| `CompilationIntegrationTest` | `a declaration without a visibility modifier is refused` | | `:visibility:compileKotlin` fails with "Visibility must be specified in explicit API mode". |
| `CompilationIntegrationTest` | `a Java API newer than the floor is refused, in Kotlin and in Java` | | `compileKotlin` fails with "Unresolved reference 'ofVirtual'" and `compileJava` fails and shows the refused line. |
| `CompilationIntegrationTest` | `jvmTarget set on a Kotlin compile task alone is refused` | | `:one-task:compileKotlin` fails with the Kotlin plugin's "Inconsistent JVM-target compatibility detected". |
| `ApiValidationIntegrationTest` | `apiCheck fails before there is a dump` | 4 for the class: `apiCheck --continue` (fails), `apiDump`, `check gatingTest`, and `apiCheck` after a change (fails) | `:library:apiCheck` and `:empty:apiCheck` fail, and the output has "Expected file with API declarations". |
| `ApiValidationIntegrationTest` | `the dump has the public classes and leaves out what carries a marker` | | The dump has `Greeter` and the two marker classes, and neither `Preview` (the library's marker) nor `Inner` (a marker set on the validator's extension). |
| `ApiValidationIntegrationTest` | `the dump of a module with no source is empty` | | `empty/api/empty.api` is empty. The script of `empty` has the validator's ASM line of the README. |
| `ApiValidationIntegrationTest` | `check passes once there is a dump, and runs the check of the API, the tests and detekt` | | `apiCheck`, `test`, `detektMain`, `detektTest` and `check` of the library, and `apiCheck` of `empty`, succeed. |
| `ApiValidationIntegrationTest` | `a test set runs the library's tests` | | `gatingTest` ran `GreeterGatingTest`, the test class in the gating package. |
| `ApiValidationIntegrationTest` | `a changed public API fails apiCheck, and the failure shows the change` | | After a function is added, `:library:apiCheck` fails and the output has "farewell". |
| `BuildFeaturesIntegrationTest` | `the plugin works with isolated projects, and the configuration cache is reused` | 2, a library of two modules with a marker | The first run stores the entry with isolated projects on and no "problem"; the second reuses it. |
| `InvalidSettingIntegrationTest` | `a build that needs none of the values passes, and says at info level where the plugin is applied` | 5 for the class: `help --info`, then `apiBuild` of each of four libraries, each of which fails | The output of `help --info` has "spartanBuild: JVM library plugin <version> applied in :<library>" for each of the four. |
| `InvalidSettingIntegrationTest` | `a build that needs the value fails, and its output names the setting` | | A parameterized test over `javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion` and `experimentalMarker`: the build fails and has "> spartanBuild.<setting> is not ". |

Stage `module` writes `FrameworkVersionIntegrationTest`, stage `compilers` `CompilationIntegrationTest`, and stage
`api-and-tests` the other three.

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/FrameworkVersionIntegrationTest.kt`

A build with another framework version of `build-base`, as a library gets it that asks for the plugins at two versions.
The directory with the one class stands for it: the real mixed-version resolution is for `acceptance-tests` (J1).

```kotlin
package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.jvm.LibrarySamples
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
import javax.tools.ToolProvider
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a build whose `build-base` is of another framework version, as a library gets it that requests
 * the framework's plugins at two versions: the plugin fails before it applies the base plugin, and the failure names
 * both versions.
 */
class FrameworkVersionIntegrationTest {

    @TempDir lateinit var directory: File

    private val injectedClasspath: List<File>
        get() {
            val stream = javaClass.classLoader.getResourceAsStream("plugin-under-test-metadata.properties")
            val metadata = Properties().apply { checkNotNull(stream).use(::load) }
            return metadata.getProperty("implementation-classpath").split(File.pathSeparator).map(::File)
        }

    // A directory with the one class of build-base that says its version, which here says another. First on the class
    // path, it stands for a build-base of that version.
    private fun buildBase(version: String): File {
        val source = directory.resolve("SpartanBuildFramework.java")
        source.writeText(
            //language=JAVA
            """
            |package com.spartanlabs.build;
            |
            |public final class SpartanBuildFramework {
            |    public static final SpartanBuildFramework INSTANCE = new SpartanBuildFramework();
            |
            |    public String getVersion() {
            |        return "$version";
            |    }
            |}
            |""".trimMargin(),
        )
        val classes = directory.resolve("classes").apply(File::mkdirs)
        assertEquals(0, ToolProvider.getSystemJavaCompiler().run(null, null, null, "-d", classes.path, source.path))
        return classes
    }

    @JUnitTest
    fun `the plugin does not apply on a build-base of another framework version`() {
        val sample = SampleProject.singleProject(PluginSource.Injected, "sample", LibrarySamples.script())
        val classpath = listOf(buildBase("0.9.0")) + injectedClasspath

        val output = ProjectWorkspace.create("fv").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).runner("help", "--info").withPluginClasspath(classpath)
                .buildAndFail().output
        }

        //language=RegExp
        val message = Regex("""> build-jvm-library \S+ cannot run with build-base 0\.9\.0: the plugins of the build """)
        assertTrue(message.containsMatchIn(output), output)
        // The base plugin logs this at info level when it is applied.
        assertFalse("spartanBuild: base plugin" in output, output)
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/CompilationIntegrationTest.kt`

What the compilers make of a library and what they refuse. Two published libraries, one that sets nothing and one that
sets a floor and a language version, show the Java release of their classes, the Java version their published variants
declare and the version of their Kotlin metadata. A third has no Java source, and its script sets the language version
in Kotlin's own block alone: it compiles at that version, and its variants declare the floor. A fourth sets `jvmTarget`
on Kotlin's target alone, and a fifth compiles its tests for a newer Java than itself. Three libraries that set nothing
and one that sets `jvmTarget` on one compile task show the refusals.

```kotlin
package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.jvm.LibrarySamples
import com.spartanlabs.testing.support.jvm.LibrarySamples.withGreeter
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URLClassLoader
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - what the compilers make of a library and what they refuse. Two published libraries, one that sets
 * nothing and one that sets a floor and a language version, show the Java release of their Kotlin and Java classes, the
 * Java version their published variants declare and the version of their Kotlin metadata. A third, published without a
 * Java source, shows that its variants declare the floor too, and that a language version set in Kotlin's own block
 * alone is the one the library compiles at. A fourth sets `jvmTarget` on Kotlin's target alone, and a fifth compiles
 * its tests for a newer Java than itself. Three libraries that set nothing show a declaration without a visibility
 * modifier, and a Java 21 method called from Kotlin and from Java, failing the compilation. One that sets `jvmTarget`
 * on a Kotlin compile task alone fails too.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class CompilationIntegrationTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()
    private lateinit var published: ProjectWorkspace
    private lateinit var compiled: BuildResult
    private lateinit var refused: BuildResult

    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun compile() {
        published = workspace("cp", publishedLibraries())
        compiled = NestedBuild(published, PluginSource.Injected)
            .build("jar", "testClasses", "generateMetadataFileForMavenPublication")

        refused = NestedBuild(workspace("cr", refusedLibraries()), PluginSource.Injected)
            .buildAndFail("compileKotlin", "compileJava", "--continue")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        workspaces.forEach { it.close() }
    }

    private fun publishedLibraries(): SampleProject {
        //language=kotlin
        val publication = """
            |publishing { publications { create<MavenPublication>("maven") { from(components["java"]) } } }
            |""".trimMargin()
        //language=kotlin
        val settings = """
            |spartanBuild {
            |    javaFloor = 17
            |    kotlinLanguageVersion = "2.4"
            |}
            |""".trimMargin()
        //language=kotlin
        val kotlinBlock = """
            |kotlin { compilerOptions { languageVersion = org.jetbrains.kotlin.gradle.dsl.KotlinVersion.KOTLIN_2_4 } }
            |""".trimMargin()
        //language=kotlin
        val kotlinTarget = """
            |kotlin { target { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17 } } }
            |""".trimMargin()
        //language=kotlin
        val testTasks = """
            |tasks.compileTestKotlin {
            |    compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_21 }
            |}
            |tasks.compileTestJava { options.release = 21 }
            |""".trimMargin()
        val modules = mapOf(
            "plain" to LibrarySamples.script(publication, listOf("maven-publish")),
            "raised" to LibrarySamples.script(settings + publication, listOf("maven-publish")),
            "lowered" to LibrarySamples.script(kotlinBlock + publication, listOf("maven-publish")),
            "moved" to LibrarySamples.script(kotlinTarget + publication, listOf("maven-publish")),
            "newer-tests" to LibrarySamples.script(testTasks),
        )
        //language=JAVA
        val counter = """
            |package sample;
            |
            |public class Counter { }
            |""".trimMargin()
        return SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGreeter("plain")
            .withGreeter("raised")
            .withGreeter("lowered")
            .withGreeter("moved")
            .withGreeter("newer-tests")
            .withFile("plain/src/main/java/sample/Counter.java", counter)
            .withFile("raised/src/main/java/sample/Counter.java", counter)
            .withFile("moved/src/main/java/sample/Counter.java", counter)
            .withFile("newer-tests/src/test/kotlin/sample/Later.kt", KOTLIN_CALL)
            .withFile("newer-tests/src/test/java/sample/LaterInJava.java", JAVA_CALL)
    }

    private fun refusedLibraries(): SampleProject {
        //language=kotlin
        val kotlinTask = """
            |tasks.compileKotlin { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17 } }
            |""".trimMargin()
        val modules = listOf("visibility", "kotlin-call", "java-call").associateWith { LibrarySamples.script() } +
            ("one-task" to LibrarySamples.script(kotlinTask))
        return SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGreeter("one-task")
            .withFile(
                "visibility/src/main/kotlin/sample/Open.kt",
                //language=kotlin
                """
                |package sample
                |
                |class Open
                |""".trimMargin(),
            )
            .withFile("kotlin-call/src/main/kotlin/sample/Later.kt", KOTLIN_CALL)
            .withFile("java-call/src/main/java/sample/LaterInJava.java", JAVA_CALL)
    }

    private fun jar(module: String): Path = published.resolve("$module/build/libs/$module.jar")

    // The version the Kotlin compiler wrote into the class, read as a consumer's compiler reads it.
    private fun metadataVersion(module: String): List<Int> =
        URLClassLoader(arrayOf(jar(module).toUri().toURL()), javaClass.classLoader).use { loader ->
            loader.loadClass("sample.Greeter").getAnnotation(Metadata::class.java).metadataVersion.toList()
        }

    private fun jvmVersions(module: String): List<Int> {
        val file = published.resolve("$module/build/publications/maven/module.json")
        val metadata = ModuleMetadata.parse(file).getOrThrow()
        return listOf("apiElements", "runtimeElements").map { metadata.jvmVersion(it).getOrThrow() }
    }

    @JUnitTest
    fun `Kotlin and Java classes are compiled for the floor`() {
        // A class file's major version is its Java release plus 44.
        listOf("plain" to 55, "raised" to 61).forEach { (module, major) ->
            assertEquals(
                mapOf("sample/Greeter.class" to major, "sample/Counter.class" to major),
                JarClasses.majors(jar(module)).getOrThrow(),
            )
        }
    }

    @JUnitTest
    fun `the published variants declare the floor`() {
        assertEquals(listOf(11, 11), jvmVersions("plain"))
        assertEquals(listOf(17, 17), jvmVersions("raised"))
        // This one has no Java source.
        assertEquals(listOf(11, 11), jvmVersions("lowered"))
    }

    @JUnitTest
    fun `jvmTarget set on Kotlin's target alone moves the class files and the published release`() {
        assertEquals(
            mapOf("sample/Greeter.class" to 61, "sample/Counter.class" to 61),
            JarClasses.majors(jar("moved")).getOrThrow(),
        )
        assertEquals(listOf(17, 17), jvmVersions("moved"))
    }

    @JUnitTest
    fun `the tests of a library can be compiled for a newer Java than the library`() {
        // These tests call a Java 21 method, from Kotlin and from Java.
        listOf("compileTestKotlin", "compileTestJava").forEach {
            assertEquals(TaskOutcome.SUCCESS, compiled.task(":newer-tests:$it")?.outcome, compiled.output)
        }
        assertEquals(mapOf("sample/Greeter.class" to 55), JarClasses.majors(jar("newer-tests")).getOrThrow())
    }

    @JUnitTest
    fun `the Kotlin metadata is of the language version`() {
        assertEquals(listOf(2, 5, 0), metadataVersion("plain"))
        assertEquals(listOf(2, 4, 0), metadataVersion("raised"))
    }

    @JUnitTest
    fun `a language version set in Kotlin's own block alone is the one the library compiles at`() {
        assertEquals(listOf(2, 4, 0), metadataVersion("lowered"))
    }

    @JUnitTest
    fun `a declaration without a visibility modifier is refused`() {
        assertEquals(TaskOutcome.FAILED, refused.task(":visibility:compileKotlin")?.outcome, refused.output)
        assertTrue("Visibility must be specified in explicit API mode" in refused.output, refused.output)
    }

    @JUnitTest
    fun `a Java API newer than the floor is refused, in Kotlin and in Java`() {
        assertEquals(TaskOutcome.FAILED, refused.task(":kotlin-call:compileKotlin")?.outcome, refused.output)
        assertEquals(TaskOutcome.FAILED, refused.task(":java-call:compileJava")?.outcome, refused.output)
        // The Java compiler's messages are in the machine's language, but it always shows the line it refuses.
        listOf("Unresolved reference 'ofVirtual'", "Object later = Thread.ofVirtual();").forEach {
            assertTrue(it in refused.output, refused.output)
        }
    }

    @JUnitTest
    fun `jvmTarget set on a Kotlin compile task alone is refused`() {
        assertEquals(TaskOutcome.FAILED, refused.task(":one-task:compileKotlin")?.outcome, refused.output)
        assertTrue("Inconsistent JVM-target compatibility detected" in refused.output, refused.output)
    }

    private companion object {
        /** A Kotlin source that calls a Java 21 method. */
        //language=kotlin
        val KOTLIN_CALL = """
            |package sample
            |
            |public val later: Any = Thread.ofVirtual()
            |""".trimMargin()

        /** The same call from Java. */
        //language=JAVA
        val JAVA_CALL = """
            |package sample;
            |
            |public class LaterInJava {
            |    Object later = Thread.ofVirtual();
            |}
            |""".trimMargin()
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/ApiValidationIntegrationTest.kt`

The binary-compatibility check over the life of a library, and a module with no source beside it. It settles assumption
A1. The module `empty` has the validator's ASM line of the README, so the line is shown to resolve and to be accepted;
no test runs a floor above 22.

```kotlin
package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.jvm.LibrarySamples
import com.spartanlabs.testing.support.jvm.LibrarySamples.withGreeter
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the binary-compatibility check over the life of a library, and of a module with no source beside
 * it, whose script gives the validator a newer ASM as the README shows: `apiCheck` fails before there is a dump;
 * `apiDump` writes `api/<project>.api` without what carries the library's opt-in marker or a marker set on the
 * validator's own extension; `check` and a test set then pass; and a change of the public API fails `apiCheck`. The
 * validator reads classes the carried Kotlin compiled.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ApiValidationIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var beforeTheDump: BuildResult
    private lateinit var afterTheDump: BuildResult
    private lateinit var afterTheChange: BuildResult

    private val gating = "com.spartanlabs.testing.gating.GreeterGatingTest"

    @BeforeAll
    fun runTheChecks() {
        workspace = ProjectWorkspace.create("av").getOrThrow()
        val sample = librarySample()
        workspace.write(sample).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        beforeTheDump = build.buildAndFail("apiCheck", "--continue")
        build.build("apiDump")
        afterTheDump = build.build("check", "gatingTest")
        //language=kotlin
        val farewell = """    public fun farewell(name: String): String = "Goodbye, " + name"""
        workspace.write(sample.withGreeter("library", farewell)).getOrThrow()
        afterTheChange = build.buildAndFail("apiCheck")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun librarySample(): SampleProject {
        //language=kotlin
        val markers = """
            |spartanBuild { experimentalMarker = "sample.ExperimentalSampleApi" }
            |
            |apiValidation { nonPublicMarkers.add("sample.InternalSampleApi") }
            |""".trimMargin()
        //language=kotlin
        val newerAsm = """dependencies { "bcv-rt-jvm-cp"("org.ow2.asm:asm-tree:9.9") }"""
        val modules = mapOf("library" to LibrarySamples.script(markers), "empty" to LibrarySamples.script(newerAsm))
        return SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGreeter("library")
            .withFile(
                "library/src/main/kotlin/sample/Markers.kt",
                //language=kotlin
                """
                |package sample
                |
                |@RequiresOptIn
                |@Retention(AnnotationRetention.BINARY)
                |public annotation class ExperimentalSampleApi
                |
                |@RequiresOptIn
                |@Retention(AnnotationRetention.BINARY)
                |public annotation class InternalSampleApi
                |""".trimMargin(),
            )
            .withFile(
                "library/src/main/kotlin/sample/Marked.kt",
                //language=kotlin
                """
                |package sample
                |
                |@ExperimentalSampleApi
                |public class Preview
                |
                |@InternalSampleApi
                |public class Inner
                |""".trimMargin(),
            )
            .withFile(
                "library/src/test/kotlin/com/spartanlabs/testing/gating/GreeterGatingTest.kt",
                //language=kotlin
                """
                |package com.spartanlabs.testing.gating
                |
                |import kotlin.test.assertEquals
                |import org.junit.jupiter.api.Test
                |import sample.Greeter
                |
                |class GreeterGatingTest {
                |    @Test
                |    fun greets() = assertEquals("Hello, you", Greeter().greet("you"))
                |}
                |""".trimMargin(),
            )
    }

    private fun dump(module: String): String = Files.readString(workspace.resolve("$module/api/$module.api"))

    @JUnitTest
    fun `apiCheck fails before there is a dump`() {
        listOf("library", "empty").forEach { module ->
            assertEquals(TaskOutcome.FAILED, beforeTheDump.task(":$module:apiCheck")?.outcome, beforeTheDump.output)
        }
        assertTrue("Expected file with API declarations" in beforeTheDump.output, beforeTheDump.output)
    }

    @JUnitTest
    fun `the dump has the public classes and leaves out what carries a marker`() {
        //language=RegExp
        val classes = Regex("""(?m)^public .*(?:class|interface) (?:abstract interface annotation class )?(\S+)""")
            .findAll(dump("library")).map { it.groupValues[1] }.toSet()

        assertEquals(
            setOf("sample/Greeter", "sample/ExperimentalSampleApi", "sample/InternalSampleApi"),
            classes,
            dump("library"),
        )
    }

    @JUnitTest
    fun `the dump of a module with no source is empty`() {
        assertEquals("", dump("empty"))
    }

    @JUnitTest
    fun `check passes once there is a dump, and runs the check of the API, the tests and detekt`() {
        listOf("apiCheck", "test", "detektMain", "detektTest", "check").forEach { task ->
            assertEquals(TaskOutcome.SUCCESS, afterTheDump.task(":library:$task")?.outcome, afterTheDump.output)
        }
        assertEquals(TaskOutcome.SUCCESS, afterTheDump.task(":empty:apiCheck")?.outcome, afterTheDump.output)
    }

    @JUnitTest
    fun `a test set runs the library's tests`() {
        assertEquals(setOf(gating), TestReports.resultClasses(workspace, "gatingTest", "library").getOrThrow())
    }

    @JUnitTest
    fun `a changed public API fails apiCheck, and the failure shows the change`() {
        assertEquals(TaskOutcome.FAILED, afterTheChange.task(":library:apiCheck")?.outcome, afterTheChange.output)
        assertTrue("farewell" in afterTheChange.output, afterTheChange.output)
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt`

Isolated projects and the configuration cache over a library of two modules.

```kotlin
package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.jvm.LibrarySamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - Gradle's configuration cache and isolated projects, in a build of two libraries with a marker:
 * the first build stores the cache with no problem, and the second reuses it.
 */
class BuildFeaturesIntegrationTest {

    @JUnitTest
    fun `the plugin works with isolated projects, and the configuration cache is reused`() {
        //language=kotlin
        val library = LibrarySamples.script("""spartanBuild { experimentalMarker = "sample.ExperimentalSampleApi" }""")
        val modules = mapOf("a" to library, "b" to library)
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
        val arguments = arrayOf("check", "gatingTest", "--dry-run", "-Dorg.gradle.unsafe.isolated-projects=true")

        val (first, second) = ProjectWorkspace.create("bf").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            val build = NestedBuild(workspace, PluginSource.Injected)
            build.build(*arguments).output to build.build(*arguments).output
        }

        listOf("Isolated Projects is an incubating feature.", "Configuration cache entry stored.").forEach {
            assertTrue(it in first, first)
        }
        assertFalse("problem" in first, first)
        assertTrue("Configuration cache entry reused." in second, second)
    }
}
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/InvalidSettingIntegrationTest.kt`

One library for each setting the plugin checks, with a value that is not valid, and the log line of the plugin in each.

```kotlin
package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.jvm.LibrarySamples
import com.spartanlabs.testing.support.jvm.LibrarySamples.withGreeter
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - libraries with a setting whose value is not valid, one library for each setting the plugin
 * checks: a build that needs the value fails and shows the message that names the setting, and a build that needs none
 * of them passes with the plugin applied in every library.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class InvalidSettingIntegrationTest {

    // Each setting's value as a script writes it. Each library is named after its setting.
    private val values = mapOf(
        "javaFloor" to "8",
        "kotlinLanguageVersion" to "\"2.5.0\"",
        "kotlinApiVersion" to "\"2\"",
        "experimentalMarker" to "\"ExperimentalSampleApi\"",
    )

    private lateinit var workspace: ProjectWorkspace
    private lateinit var build: NestedBuild

    @BeforeAll
    fun writeTheLibraries() {
        val modules = values.mapValues { (setting, value) ->
            //language=kotlin
            LibrarySamples.script("spartanBuild { $setting = $value }")
        }
        val libraries = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)

        workspace = ProjectWorkspace.create("is").getOrThrow()
        workspace.write(modules.keys.fold(libraries) { sample, module -> sample.withGreeter(module) }).getOrThrow()
        build = NestedBuild(workspace, PluginSource.Injected)
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `a build that needs none of the values passes, and says at info level where the plugin is applied`() {
        val output = build.build("help", "--info").output

        values.keys.forEach { library ->
            //language=RegExp
            val event = Regex("""spartanBuild: JVM library plugin \S+ applied in :$library\b""")
            assertTrue(event.containsMatchIn(output), output)
        }
    }

    @ParameterizedTest
    @ValueSource(strings = ["javaFloor", "kotlinLanguageVersion", "kotlinApiVersion", "experimentalMarker"])
    fun `a build that needs the value fails, and its output names the setting`(setting: String) {
        val output = build.buildAndFail(":$setting:apiBuild").output

        assertTrue("> spartanBuild.$setting is not " in output, output)
    }
}
```

### build-base's changed test

One class of `build-base`, in its component set, changes in stage `compilers`: `SpartanBuildExtensionComponentTest`. It
keeps its nine tests, so `:build-base:check` reports the same 52 tests (gating 8, component 33, deterministic 11).

| Set | Class | Test | What it locks down |
|---|---|---|---|
| component | `SpartanBuildExtensionComponentTest` | `every setting has its default, and the optional ones are absent` | `kotlinApiVersion` is absent in a project that sets nothing, like `experimentalMarker` and `testSets.packageSuffix`. |
| component | `SpartanBuildExtensionComponentTest` | `the API version is absent until it is set, whatever the language version` | A language version of `"2.4"` leaves `kotlinApiVersion` absent. Once both are set, each has its own value. |

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt
@@ -32,8 +32,8 @@
 
 /**
  * Component tests - the settings and the toolchain convention on an in-memory project: the extension's name, each
- * default, the settings that have none, the API version that follows the language version, the nested blocks, and the
- * toolchain that follows its setting, in a multiplatform module too, until a script sets Gradle's or Kotlin's own.
+ * default, the settings that have none, the API version that the language version leaves absent, the nested blocks, and
+ * the toolchain that follows its setting, in a multiplatform module too, until a script sets Gradle's or Kotlin's own.
  */
 class SpartanBuildExtensionComponentTest {
 
@@ -56,19 +56,19 @@
         assertEquals(11, settings.javaFloor.get())
         assertEquals(21, settings.javaToolchain.get())
         assertEquals("2.5", settings.kotlinLanguageVersion.get())
-        assertEquals("2.5", settings.kotlinApiVersion.get())
         assertEquals("com.spartanlabs.testing", settings.testSets.packageRoot.get())
+        assertNull(settings.kotlinApiVersion.orNull)
         assertNull(settings.experimentalMarker.orNull)
         assertNull(settings.testSets.packageSuffix.orNull)
         assertNull(settings.staticAnalysis.configFile.orNull)
     }
 
     @JUnitTest
-    fun `the API version follows the language version until it is set`() {
+    fun `the API version is absent until it is set, whatever the language version`() {
         val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild
 
         settings.kotlinLanguageVersion.set("2.4")
-        assertEquals("2.4", settings.kotlinApiVersion.get())
+        assertNull(settings.kotlinApiVersion.orNull)
 
         settings.kotlinApiVersion.set("2.3")
         assertEquals("2.3", settings.kotlinApiVersion.get())
```

### build-logic's changed test

One class of `build-logic`, in its gating set, changes in stage `module`: `RootBuildFilesGatingTest`. Its diff is in
[6.8](#68-build-logicsrctestkotlincomspartanlabstestinggatingbuildlogicrootbuildfilesgatingtestkt). It adds no test, so
`:build-logic:check` reports the same 119 tests (gating 47, component 59, deterministic 13).

| Set | Class | Test | What it locks down |
|---|---|---|---|
| gating | `RootBuildFilesGatingTest` | `the root settings include each module of the repository` | The `include(...)` lines of the root settings are `build-base`, `build-jvm-library` and `test-harness`, in that order. |
| gating | `RootBuildFilesGatingTest` | `the root Dokka aggregate has each published Kotlin module` | The root script's `dokka(project(...))` lines are `:build-base` and `:build-jvm-library`. |

**Which existing tests run again, and why.** Only what the change touches. The module's own sets run in full at each
stage. `build-logic`'s gating, component and deterministic sets run through `:build-logic:check` in stage `module`,
since the class that changes is one of them and `check` is the task that runs the sets. `build-base` loses a default in
stage `compilers`, so its gating, component and deterministic sets run there through `:build-base:check`, which also
shows that its published API is the same. Its integration set runs in stage `verification`: one script of it sets the
API version, and no test of it reads the default. In stage `prose` the module changes in KDoc alone, and
`:build-base:compileKotlin` and `:build-base:apiCheck` are enough. `test-harness` is not touched, and no stage before
`verification` runs a suite of it. The commands of stage `verification` are the repository's own gate, the issue's sixth
criterion and the jobs of CI: they run every module's sets by task name, `test-harness`'s included, and the numbers of
the README are measured by the nested-build command.

**Commands that verify the unit,** in the order of [13](#13-sequencing-and-follow-ups):

| Command | Shows |
|---|---|
| `./gradlew :build-jvm-library:apiDump` | The dump is written, empty. It is its own command: `apiCheck` is not ordered after `apiDump`. |
| `./gradlew :build-jvm-library:check :build-logic:check`, then `./gradlew :build-jvm-library:integrationTest` | At the end of stage `module`: 15 tests in `check` of the module (gating 6, component 3, deterministic 6), `apiCheck`, `validatePlugins` and detekt pass, the 119 tests of `build-logic` pass with the module included, and the one integration test passes. |
| `./gradlew :build-base:check :build-jvm-library:check`, then `./gradlew :build-jvm-library:integrationTest` | At the end of stage `compilers`: the 52 tests of `build-base`, 46 tests of the module (gating 6, component 18, deterministic 22) and 10 integration tests. |
| `./gradlew :build-jvm-library:check`, then `./gradlew :build-jvm-library:integrationTest` | At the end of stage `api-and-tests`: 66 tests (gating 6, component 26, deterministic 34) and 22 integration tests, with the 14 nested builds. |
| `./gradlew :build-base:compileKotlin :build-base:apiCheck` | At the end of stage `prose`: `build-base` compiles with the new KDoc and its API is the committed one. |
| `./gradlew build` | The repository builds with every task run. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, with `build/testkit/home` removed first | The third CI job's command from an empty TestKit home: it takes 5 to 6 minutes, as the network allows, and fills the home with about 1.2 GB. |
| `./gradlew dokkaGeneratePublicationHtml` | The second job's command: the aggregate lists `build-base` alone, and `build-jvm-library`'s own task passes with no page. |

### Not automated, and why

- **A repository in place of the injected class path, and a real mixed-version resolution.** Measured in trial builds
  ([2](#2-current-state)). TestKit's injected class path is one for the whole build, so no test of the module can show
  either; `acceptance-tests` ([#12][i12]) does (J1). `FrameworkVersionIntegrationTest` puts a one-class directory first
  on the class path instead.
- **Floors above 22.** They need a second JDK for the toolchain and a newer ASM for the validator, while CI has one JDK.
  The README's line for them is accepted in a module with no source, and measured in a trial build with a floor and a
  toolchain of 23.
- **A root script's own line for the Kotlin plugin or the base plugin.** It needs the plugins from a repository: the
  injected class path holds one Kotlin plugin for every script of the build. Measured in trial builds
  ([2](#2-current-state)).
- **Every place of [5.13](#513-what-a-librarys-script-can-still-set).** The tests hold what the README promises: the
  settings, Kotlin's extension and target, the two compile tasks of a source set, the `java` block, the validator's
  extension and the class path of the `test` source set. They also hold the refusal of one compile task alone. The other
  rows are the tools' own behaviour on values the plugin hands them once, and were measured in trial builds
  ([2](#2-current-state)).
- **Library projects below one another.** The failure is the validator's and Gradle's text, which a test would only
  repeat. The README states the limit.
- **The rendered API reference.** That this module renders no page and the aggregate lists `build-base` alone is a
  search of the output of stage `verification`. No test reads the rendered pages.
- **Linux.** J2 is settled by the pull request's run.

## 10. Risks and edge cases

- **Library projects below one another do not work.** A library project below another one that has the plugin (`:core`
  and `:core:extra`) fails while the build is configured, with the validator's "Cannot add a configuration with name
  'bcv-rt-jvm-cp'", and with isolated projects with "cannot access 'Project.configurations' functionality on subprojects
  via 'allprojects'". The validator configures the project it is applied in and every project below it. Modules side by
  side work, and so does a library in the root project with a plain project below it, which the validator's own
  `ignoredProjects` setting leaves out of the check. The README states the limit. It ends when the Kotlin plugin's own
  validation replaces the validator ([#19][i19]), and until then the plugin cannot lift it: the validator is applied per
  module, and a library that nests its modules applies it at two levels of one tree.
- **A floor above 22 fails at `apiBuild`.** The compile passes, and the validator reads class files with ASM 9.6, which
  knows Java up to 22: "Unsupported class file major version 67" at 23. A newer ASM in the library's own script fixes
  it, as the README shows. No move of an organization library in the design's [section
  8](../architecture.md#8-integration-with-existing-systems) needs a floor above 22, and the line is for the first
  library that does. The limit ends with [#19][i19] too.
- **A move of the Kotlin plugin or of Gradle can break the validator.** The validator 0.18.2 is in maintenance mode
  ([design section 2](../architecture.md#2-current-state)). `ApiValidationIntegrationTest` notices at once, since it
  runs the whole life of a dump on the carried versions. The answer is the design's fallback for A1: the plugin then
  registers `apiDump` and `apiCheck` over the Kotlin plugin's own validation, with the opt-in inside the plugin, and the
  Stable Core names do not change.
- **A well-formed marker that no annotation has leaves nothing out, and nothing says so.** `com.exmaple.ExperimentalApi`
  is a qualified name; the validator compares whole names, so a misspelled one hides nothing, and the marked members
  stay in the dump, where a library sees them. The plugin cannot know a library's annotations. The failure of a name
  without a package is the one check that is made.
- **A script that sets `jvmTarget` publishes another release than `javaFloor` says.** The Java release and
  `org.gradle.jvm.version` follow it, because a build whose releases differ fails. The Java-floor check of [#9][i9] is
  there to find a published release that is not the floor.
- **A release set on one compile task of a source set fails the build.** The message is the Kotlin plugin's. It names
  both tasks with their releases, and proposes a toolchain, which sets no release here. The README says that the release
  is set on both tasks, and gives the lines.
- **A script that assigns the `freeCompilerArgs` of a Kotlin compile task with `set`** drops the limit on the Java API
  with the rest of the list ([2](#2-current-state)), and nothing says so. The README tells an author to add arguments
  and not to replace them.
- **A script that sets `kotlinApiVersion`, and a lower language version in Kotlin's own block, does not compile.** It
  has set the two against each other, and the compiler's message names both versions. The plugin changes neither.
- **The validator's internal configuration name is in the README's line.** `bcv-rt-jvm-cp` is the validator's own and
  not the framework's promise. The README says so, and a move of the validator that renames it breaks one line of a
  library's script, not the plugin. `ApiValidationIntegrationTest` has the line in a module with no source and fails if
  the name goes.
- **`JavaVersion.toVersion` is limited by Gradle's own list of Java releases.** Gradle 9.7.1 names releases up to 30,
  and the Kotlin plugin 2.5.0 up to 28, so every valid floor maps to its own release. A Kotlin plugin that knows a
  release above Gradle's would map it wrongly. `CompilerSettingsComponentTest` sets the newest release the Kotlin plugin
  knows and fails then.
- **Two copies of the conventions.** `buildframework.plugin-module` sets the compile target, explicit API mode and the
  validator of a plugin module by hand, and this plugin does the same for a library from the settings. The two can
  drift. The acceptance tests assert the published files ([design section
  12](../architecture.md#12-risks-at-the-systems-level)).
- **A root script that names the Kotlin plugin or the base plugin, and not this plugin.** The modules then run what the
  root script has on its class path. With an older Kotlin plugin there, the build fails with the name of a method and no
  reason; with the base plugin there, it fails with detekt's message ([2](#2-current-state)). One rule covers both: a
  root script that names either names this plugin beside it, with `apply false`. The README states it, and so does the
  account of [#14][i14]. The plugin checks for neither case, as the base plugin does not for its own ([#6's section
  8](../6-base-plugin/consequences.md#8-known-gaps)): both fail before a class is compiled, and a root script with no
  line for any of these plugins works. What makes the older Kotlin plugin fail is that 2.5.0 is the first of the
  measured versions with the method, so after a move of the carried Kotlin plugin a library whose root script names
  2.5.0 alone could run on 2.5.0 with no failure. The change that moves it looks at this case again.
- **The seam called twice.** A second call fails on the first task's name, with Gradle's message. A library that applies
  this plugin and another plugin that calls the seam learns it at its first build.
- **The job's time and the TestKit home.** The 14 nested builds add about one to one and a half minutes to the
  plugin-test job, which took 4 minutes 45 seconds hosted (J3). The home stays at about 1.2 GB, and the runner's disk
  holds 14 GB.
- **The network.** `ApiValidationIntegrationTest` resolves `org.ow2.asm:asm-tree:9.9` from Maven Central, like the
  nested builds resolve everything else.
- **Line endings.** The new files are written with LF, and `.gitattributes` holds `* text=auto`. The tests read their
  files by line and by text and were tried on Windows.
- **A rule of the module's own detekt analysis.** detekt runs on the module's tests with the default rules (the
  120-character line, raw strings, `MatchingDeclarationName`); a new test file that breaks one fails `check`.
- **Breaking changes.** None: nothing is published and the settings are not frozen before the first release.
  `build-base` changes in the KDoc of four settings and in the default of `kotlinApiVersion`. A library that sets
  nothing compiles at Kotlin 2.5 with that default and without it. What a script cannot do is read
  `spartanBuild.kotlinApiVersion` before it has set it: the setting is absent, as `experimentalMarker` is.
- **Cross-repository.** None. KotlinBottools' convention is the source of the port and is not changed.

## 11. Version control

- **Branch:** `feat/issue-7-jvm-library-plugin`, cut from `main` at `4630322`. The topic branch exists; this plan never
  creates or switches one.
- **What lands together, and its type** (each unit builds and passes the tests it carries; the commits are made through
  the repository's version-control process, carry no attribution trailer and name no commit hash or pull request):

  | Unit | Type | Holds |
  |---|---|---|
  | The API version with no default, and the KDoc of four settings | `fix:`, scope `build-base` | `BuildBasePlugin.kt`, `SpartanBuildExtension.kt` and `SpartanBuildExtensionComponentTest.kt`. The published API stays the same. It goes before the module, whose tests expect an API version that is absent until it is set. |
  | The module with its tests, the two root-script lines and the change to `RootBuildFilesGatingTest` | `feat:`, scope `build-jvm-library` | stages `module`, `compilers` and `api-and-tests`: everything under `build-jvm-library/`, the `include` in `settings.gradle.kts`, the `dokka(project(":build-jvm-library"))` line in `build.gradle.kts`, and `RootBuildFilesGatingTest.kt`. The root-script lines and their test go with the module, since the include makes the test fail without them. |
  | The prose | `docs:` | stage `prose`: `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md`. |
  | The unit's documents | `docs:` | this plan, the unit's `consequences.md` and `final-implementation.md`, the line of the parent's `consequences.md`, and the callouts in the parent's `architecture.md` and `research/README.md` and in the base plugin's `final-implementation.md`. |

  A fix that the first run needs is a commit of its own, typed for what it fixes.
- **No version moves.** Nothing precedes the first release, so the framework line stays at `1.0.0-SNAPSHOT`, the version
  it is built towards, until the first release ([#14][i14]) sets it, whatever the type of a change (R-150). `feat:` is
  not a minor release here.
- **Kept out of every commit above:** the board files under `docs/plans/` (`board.js`, `board.json`, `index.html`, and
  each issue folder's `dashboard.html`, `plan.js` and `plan.json`). The board tooling writes them, and they go in
  commits of their own. Nine of them are modified in the working tree now: `board.js`, `board.json`, `index.html`, and
  `dashboard.html`, `plan.js` and `plan.json` of `1-jvm-build-framework` and of `1-jvm-build-framework/6-base-plugin`.
  The three of this unit's folder are new.

## 12. Interfaces with sibling units

Each unit is named by its slug and issue. "From here" is what this unit provides and fixes; "to here" is what it
expects. The units are those of the design's [section 11](../architecture.md#11-decomposition).

- **`repository-build` ([#3][i3]), landed.**
  - *To here:* the conventions `buildframework.plugin-module`, `buildframework.test-sets`,
    `buildframework.nested-build-tests` and `buildframework.publication`, each applied once by its id; in
    `com.spartanlabs.buildlogic`, `abstract class GenerateBuildVersions : DefaultTask()` with
    `packageName: Property<String>`, `constants: MapProperty<String, String>` and `outputDirectory: DirectoryProperty`,
    `fun Provider<PluginDependency>.marker(): Provider<String>`, `enum class TestSet` with the entries `GATING`,
    `COMPONENT`, `DETERMINISTIC` and `INTEGRATION` and `TestSetsExtension.declare(vararg sets: TestSet)`;
    `RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR` (17) and `EXPERIMENTAL_MARKER`; the root aggregate with `failOnWarning`;
    both catalog files; a module that sits directly under the root, in a directory named as its project.
  - *From here:* the module in the root settings and in the aggregate; the commit scope `build-jvm-library`. Nothing in
    `build-logic` changes but one test.
- **`test-harness` ([#4][i4]), landed.**
  - *To here:* the harness's public API as this module's tests use it, with its signatures as built:

    ```kotlin
    ProjectWorkspace.create(
        label: String,
        projectsDirectory: String? = System.getProperty(PROJECTS_PROPERTY),
        random: Random = Random.Default,
    ): Result<ProjectWorkspace>
    ProjectWorkspace.write(sample: SampleProject): Result<Unit>
    ProjectWorkspace.resolve(relativePath: String): Path
    ProjectWorkspace.close()
    SampleProject.singleProject(
        source: PluginSource,
        rootProjectName: String,
        buildScript: String,
        gradleProperties: String = GRADLE_PROPERTIES,
    ): SampleProject
    SampleProject.multiProject(
        source: PluginSource,
        rootProjectName: String,
        rootScript: String,
        modules: Map<String, String>,
        gradleProperties: String = GRADLE_PROPERTIES,
    ): SampleProject
    SampleProject.withFile(relativePath: String, content: String = ""): SampleProject
    PluginSource.Injected
    NestedBuild(
        workspace: ProjectWorkspace,
        pluginSource: PluginSource,
        projectDir: Path = workspace.dir,
        testKitDirectory: File? = System.getProperty(TESTKIT_HOME_PROPERTY)?.let(::File),
        environment: Map<String, String> = System.getenv(),
    )
    NestedBuild.build(vararg args: String): BuildResult
    NestedBuild.buildAndFail(vararg args: String): BuildResult
    NestedBuild.runner(vararg args: String): GradleRunner
    TestReports.resultClasses(workspace: ProjectWorkspace, taskName: String, projectDir: String = ""): Result<Set<String>>
    PomFile.parse(file: Path): Result<PomFile>
    PomFile.text(path: String): String?
    PomFile.dependencies(): List<PomFile.Dependency>
    JarClasses.majors(jar: Path): Result<Map<String, Int>>
    ModuleMetadata.parse(file: Path): Result<ModuleMetadata>
    ModuleMetadata.jvmVersion(variantName: String): Result<Int>
    ```

    It also expects the lock, the two TestKit system properties and the 30-minute timeout of `integrationTest`.
  - *From here:* the second module whose integration tests take its own plugin from the injected class path, with the
    harness at Java 17 and its assumption A1 shown again (every test class that names TestKit compiles). No change to
    the harness; [#26][i26] and [#27][i27] are not part of this unit.
- **`ci` ([#5][i5]), landed.**
  - *To here:* the three required jobs, whose commands name set-level tasks (`./gradlew build`,
    `./gradlew dokkaGeneratePublicationHtml` and `./gradlew integrationTest e2eTest nonfunctionalTest --continue`); a
    runner with a JDK 21 and no other; the plugin-test job's 15-minute bound and the split of its section 6.4.
  - *From here:* the module's `integrationTest` in the third job and its own Dokka task in the second, with no edit to
    the workflow. The job's time grows by about one to one and a half minutes (J3).
- **`base-plugin` ([#6][i6]), landed.**
  - *To here:* the plugin by its id `io.github.spartanlaboratories.build.base`, whose class is `internal`; the extension
    `spartanBuild` of type `SpartanBuildExtension` with `javaFloor: Property<Int>` (default 11),
    `kotlinLanguageVersion: Property<String>` (default `"2.5"`), `kotlinApiVersion: Property<String>` (default the
    language version's provider, which this unit takes away) and `experimentalMarker: Property<String>` (absent by
    default); the three settings that are final once read (`javaToolchain`, `testSets.packageRoot`,
    `testSets.packageSuffix`); `SpartanBuildFramework.version: String`, a getter that reads the generated constant at
    run time; `Project.registerTestSetTasks(testClassesDirs: FileCollection, runtimeClasspath: FileCollection)` and
    `Project.addTestDependencies(implementation: String, runtimeOnly: String)`, both `@ExperimentalSpartanBuildApi`,
    each failing with Gradle's exceptions; detekt applied in the reaction to the Kotlin JVM plugin; the generated
    `BuildVersions` in the package `com.spartanlabs.build`.
  - *From here:* `kotlinApiVersion` is absent until a library sets it ([5.5](#55-the-kotlin-versions)), and the KDoc of
    the four settings says who reads them and which values they take. No declaration of `build-base` changes, and its
    API dump stays as it is. The seam is called for the first time from a plugin, for a JVM library, once, with the
    `test` source set.
- **Every plugin module ([#7][i7], [#8][i8]).** The seven rules of
  [`../6-base-plugin/consequences.md`](../6-base-plugin/consequences.md#4-sibling-units) hold here and are met as
  [13](#13-sequencing-and-follow-ups) shows.
- **`publishing-plugin` ([#8][i8]).**
  - *To here:* nothing.
  - *From here:* a module with this plugin has `java-library`, the component `java` that the publishing plugin
    publishes, and `org.gradle.jvm.version` on its variants, which Gradle writes into the published module metadata. The
    design gives the API documentation the language version of the settings ([section
    6.5](../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing)).
    `spartanBuild.kotlinLanguageVersion` holds what the script set there. A library whose script sets another one in
    Kotlin's own block compiles at that one, and the `compilerOptions` of Kotlin's target hold it. The form of the
    version check, of which `build-publishing` has its own copy with its own name in the message. Neither plugin calls
    the other, so this one asks for no order of the two in a script. The module's tests would be the third to hold a
    copy of two test helpers ([13](#follow-ups)).
- **`publication-checks` ([#9][i9]).** Reads `spartanBuild.javaFloor`. The class files and `org.gradle.jvm.version` are
  of the floor unless a script sets `jvmTarget` in Kotlin's own block, or a release on the compile tasks of `main`, so
  the Java-floor check there finds a library that published another release. The check of the value's range is internal
  to this module and sits between the setting and the compilers: `spartanBuild.javaFloor` itself holds whatever the
  script set. A value that is not valid already fails the compile tasks, with a message that names the setting.
- **`version-catalog` ([#10][i10]).** The plugin's alias is `build-jvm-library`, at the build's version; no entry of
  `gradle/libs.versions.toml` is added or changed here. The tests that tie this plugin module to the file are this
  unit's `PublishedPluginGatingTest`.
- **`acceptance` ([#12][i12]).** Proves the published plugin from a file repository (J1): a library of one module and
  one of two, with and without the root line; the mixed-version build as Gradle resolves it; and the library that
  requests its own Kotlin plugin, which names it beside this plugin in the root script. All were tried in trial builds
  and have no test here ([2](#2-current-state)). Its assertion on each framework module's javadoc jar meets one with a
  manifest and no page in this module, which has no public API. It measures the plugin-test job's time again.
- **`project-site` ([#13][i13]).** The root API reference has no page for this module, since it has no public API, and
  lists `build-base` alone.
- **`first-release` ([#14][i14]).** Freezes the plugin id, the task names `apiDump` and `apiCheck`, the dump location
  and the meaning of the four settings, with no default for `kotlinApiVersion`. Its account of how a library applies the
  framework says: `apiDump` once for a new library, with the file committed; modules side by side and not below one
  another; a floor above 22 needs the library's own line; and a root script needs no line for any of these plugins,
  while one that names the base plugin or the Kotlin plugin names this plugin beside it
  ([10](#10-risks-and-edge-cases)).
- **`multiplatform-library-plugin` ([#15][i15]).** Reads the same four settings and calls the same seam for its own
  target. An absent `kotlinApiVersion`, handed on as it is, leaves the API version to the compiler wherever a script
  sets the language version. The values go to Kotlin's options as conventions, and `-Xjdk-release` to each Kotlin
  compile task of a JVM target, from that task's own `jvmTarget`, for the reasons of
  [5.4](#54-no-setting-is-read-while-the-plugin-is-applied) and [5.6](#56-the-java-floor). The three value checks of
  `SettingValues.kt` are `internal` here, and it needs the same, so where they live then is its design.
- **The root of a multi-module library ([#17][i17]).** Its root block names this plugin with `apply false` and no Kotlin
  plugin line.
- **The Kotlin plugin's own ABI validation ([#19][i19]).** Replaces the validator inside this plugin and removes
  `excludeMarkedApi`. The task names, the dump location and the opt-in marker stay.
- **Values shared by a library's modules ([#21][i21]).** Property-backed conventions are added to the settings with no
  break, since every default is a convention. The providers here follow them.
- **This repository's own test modules on a release of the plugin ([#23][i23]).** Takes this plugin by its catalog
  alias; nothing here prepares or blocks it.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `module` | Module and version check | build-jvm-library is in the build, applies the base plugin, Kotlin/JVM and the API validator, and refuses a build-base of another framework version. | work | `include: Add the module to the settings and the API reference`; `script: Write the module's build script`; `version: Write the version check`; `plugin: Write the plugin class with the applied plugins`; `dump: Write the empty API dump`; `tests: Write the support, gating, component, deterministic and integration tests` |
| `compilers` | Compiler settings | The language and API version, the Java floor and explicit API mode reach the Kotlin and Java compilers from spartanBuild, and a value that is not valid fails with its setting's name. | work | `values: Write the checks of the floor and the versions`; `compilers: Configure the Kotlin and Java compilers and explicit API mode`; `tests: Write the deterministic, component and integration tests` |
| `api-and-tests` | API check and test sets | The API check leaves out what carries the library's marker, and the test source set has the named test sets and the test dependencies. | work | `marker: Check the marker's name`; `api: Leave the marker's members out of the dump`; `sets: Call the target seam with the test source set`; `tests: Write the component and integration tests` |
| `prose` | Prose | The README, CONTRIBUTING, the CHANGELOG and the KDoc of four settings say what the unit adds. | work | `readme: Write the README's part`; `contributing: Write CONTRIBUTING's part`; `changelog: Write the CHANGELOG entry`; `kdoc: Say in the KDoc of four settings which plugin reads them` |
| `verification` | Verification | The whole build, the nested-build sets and the API reference have run and their outcomes are recorded. | check | `build: Run ./gradlew build`; `nested-builds: Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue`; `api-reference: Run ./gradlew dokkaGeneratePublicationHtml and search its pages`; `record: Record the outcomes` |

### Order

1. **`module`.** Files in order: the `include` in `settings.gradle.kts`, the two `dokka(...)` lines in
   `build.gradle.kts`, the changes to `RootBuildFilesGatingTest.kt`, `build-jvm-library/build.gradle.kts`,
   `FrameworkVersion.kt`, `BuildJvmLibraryPlugin.kt` in its first form; the support files `PluginIds`,
   `RepositoryFiles`, `InMemoryProjects` and `LibrarySamples`; the gating tests `BuildVersionsGatingTest`,
   `PublishedPluginGatingTest` and `TestSetsGatingTest`; `AppliedPluginsComponentTest`,
   `FrameworkVersionDeterministicTest` and `FrameworkVersionIntegrationTest`. It ends with
   `./gradlew :build-jvm-library:apiDump`, which writes the empty dump, then, as its own command,
   `./gradlew :build-jvm-library:check :build-logic:check`, then `./gradlew :build-jvm-library:integrationTest`. The
   dump task and the check do not run in one invocation: `apiCheck` is not ordered after `apiDump`, so it could read the
   file before it is written.
2. **`compilers`.** In `build-base`, the default of `kotlinApiVersion` with its KDoc and the two tests of
   `SpartanBuildExtensionComponentTest`. In the module, `SettingValues.kt` without the marker's check, the rest of
   `configureCompilers` and its call in `BuildJvmLibraryPlugin.kt`, `SettingValuesDeterministicTest` without the
   marker's two tests, `CompilerSettingsComponentTest` and `CompilationIntegrationTest`. It ends with
   `./gradlew :build-base:check :build-jvm-library:check`, then `./gradlew :build-jvm-library:integrationTest`.
3. **`api-and-tests`.** `annotationName` in `SettingValues.kt`, `excludeMarkedApi` and `addTestSets` in
   `BuildJvmLibraryPlugin.kt`, the marker's two tests in `SettingValuesDeterministicTest`, `ApiValidationComponentTest`,
   `TestSourceSetComponentTest`, `ApiValidationIntegrationTest`, `BuildFeaturesIntegrationTest` and
   `InvalidSettingIntegrationTest`. It ends with `./gradlew :build-jvm-library:check`, then
   `./gradlew :build-jvm-library:integrationTest`.
4. **`prose`.** `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and the rest of the KDoc of `SpartanBuildExtension.kt`.
   It ends with `./gradlew :build-base:compileKotlin :build-base:apiCheck`, and the links of the prose resolve.
5. **`verification`.** `./gradlew build`; `./gradlew integrationTest e2eTest nonfunctionalTest --continue` from an empty
   TestKit home (`build/testkit/home` removed first: the nested builds of `test-harness` take `build-logic` as an input,
   and the numbers of the README are this command's); `./gradlew dokkaGeneratePublicationHtml` and a search of
   `build/dokka/html`: the index names `build-base` alone, `build-jvm-library` has no page, and no page holds
   `1.0.0-SNAPSHOT`. The outcomes and the run times go into the unit's as-built record, and the numbers of the README
   and `CONTRIBUTING.md` are corrected if the run measures others.

After the stages, the pull request's first run settles J2 and J3. What fails there is fixed on the branch.

### Follow-ups

- **The README's account of applying the framework in [#14][i14],** with `apiDump` once, modules side by side, floors
  above 22, and the rule on the root script ([12](#12-interfaces-with-sibling-units)).
- **The test helpers with [#8][i8].** `RepositoryFiles.kt` and the function `inMemoryProject` are copies of
  `build-base`'s, with another package and the module's own name in a message. A third copy, in `build-publishing`, is
  the point at which they move into `test-harness`. Two stay here, since this unit changes nothing in the harness.
- **The next move of the carried Kotlin plugin** looks at the root script that names an older one alone
  ([10](#10-risks-and-edge-cases)).
- **The two limits of the validator** end with [#19][i19]; until then the README states them.
- **The published form and the mixed-version build with [#12][i12],** which prove J1, and the plugin-test job's time
  with every module's sets, split by test set if it takes 15 minutes or more.
- **The same three value checks in [#15][i15],** where they live then.
- **R-30's sentence for Gradle's logger,** still open in the organization's rules, as for the base plugin: this module
  logs through Gradle's logger and carries no logging library.

**What this unit does with the landed units' follow-ups.**

| Follow-up | Here |
|---|---|
| Rule 1 of the base plugin's record: apply the base plugin by its id ([#6's section 4](../6-base-plugin/consequences.md#4-sibling-units)) | The first entry of `APPLIED_PLUGINS` is `io.github.spartanlaboratories.build.base`; `AppliedPluginsComponentTest` ([5.3](#53-the-plugins-it-applies)) |
| Rule 2: compare `SpartanBuildFramework.version` with the module's own `BuildVersions.FRAMEWORK` before anything else of `build-base` is called | `checkFrameworkVersion`, the first statement of `apply` ([5.2](#52-the-version-check)) |
| Rule 3: generate `BuildVersions` into a package of its own | `com.spartanlabs.build.jvm` ([5.1](#51-the-module-and-its-build-script)); `BuildVersionsGatingTest` |
| Rule 4: opt in to `ExperimentalSpartanBuildApi` for what is called, and mark what is offered | `@OptIn` on the plugin class; the module offers nothing ([5.9](#59-the-call-to-the-target-seam)) |
| Rule 5: finalize on read a setting that is read before the script has finished | None is read while the plugin is applied, so none is finalized, and the list of three settings is unchanged ([5.4](#54-no-setting-is-read-while-the-plugin-is-applied)) |
| Rule 6: settings types are abstract classes with an `internal` constructor and `@SpartanBuildDsl` | The module has no settings type: its settings are `build-base`'s |
| Rule 7: join the root settings, the root API reference and the two lists of `RootBuildFilesGatingTest` | [6.6](#66-settingsgradlekts), [6.7](#67-buildgradlekts) and [6.8](#68-build-logicsrctestkotlincomspartanlabstestinggatingbuildlogicrootbuildfilesgatingtestkt) |
| The base plugin's bullet for this unit: read and validate the four settings, call the seam once with the `test` source set, carry the Kotlin plugin | [5.5](#55-the-kotlin-versions), [5.6](#56-the-java-floor), [5.10](#510-checking-the-values), [5.9](#59-the-call-to-the-target-seam) and [5.1](#51-the-module-and-its-build-script) |
| The base plugin's follow-up for [#14][i14]: a root script that names the base plugin or a plugin that brings it names the Kotlin plugin too, unless one of those carries it | This plugin carries it, so a root script that names this plugin needs no line for the Kotlin plugin. One that names the base plugin or the Kotlin plugin names this plugin beside it ([10](#10-risks-and-edge-cases)), which [#14][i14]'s account states |
| The build's bullet for this unit ([#3's section 4](../3-repository-build/consequences.md#4-sibling-units)): the same four conventions; the module in the settings and in the root aggregate | [5.1](#51-the-module-and-its-build-script), [6.6](#66-settingsgradlekts), [6.7](#67-buildgradlekts) |
| The harness's bullet ([#4's section 4](../4-test-harness/consequences.md#4-sibling-units)): `testImplementation(project(":test-harness"))` with `PluginSource.Injected`, and the harness's own assumption A1 | The integration set's five classes; every class that names TestKit compiles, so A1 holds again |
| The continuous integration's bullet ([#5's section 4](../5-ci/consequences.md#4-sibling-units)): nested-build sets add to the plugin-test job's time, which A9 bounds | J3; the job is measured again by [#12][i12] |
| #4's follow-up, R-10068 and R-10069 on a component test's own temporary directory | Open, in the organization's rules. The component classes of this module build their projects in a directory of the test's own (`@TempDir`), on the reading that `build-base` and `test-harness` take |
| [#26][i26] and [#27][i27] | Stay with their issues. |

## 14. Considerations

None. What earlier documents say of `append` and of the default of `kotlinApiVersion` is corrected by three callouts,
written with the as-built record ([6](#with-the-as-built-record)).

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
