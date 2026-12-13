# Plan: the base plugin

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#6][i6], "The base plugin", a sub-issue of [#1][i1] ("JVM
  build framework").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 4, slug `base-plugin` (section 11, row 4; the
  design in [section 6.3](../architecture.md#63-the-base-plugin-build-base), with sections 2 to 5, 6.8, 6.10, 7, 8.7 and
  9 of the same file; the assumptions A2, A4 and A7 in [section 3](../architecture.md#3-assumptions)). What the later
  units take from this one is in [`../consequences.md`](../consequences.md#6-sibling-units), section 6.
- **Branch:** `feat/issue-6-base-plugin`, cut from `main` at `0bc78d2`. This plan document is committed with the work it
  describes.
- **What this plans:** the module `build-base` (package `com.spartanlabs.build`, plugin id
  `io.github.spartanlaboratories.build.base`): the settings `spartanBuild`, the toolchain convention, detekt with the
  framework's configuration under the library's own and each JVM compilation's type-resolving analysis on `check`, the
  named test sets and the test dependencies behind an opt-in target seam, and the run-time versions as generated
  constants; the shared build logic and the harness's Java level it needs; its tests in their sets; and the prose.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT` (`build:`,
  `feat:` and `docs:` changes before the first release move no version, R-150).

## 1. Requirements

1. **The module.** `build-base` is a project of the root build and the first published Kotlin module. Its plugin id is
   `io.github.spartanlaboratories.build.base` and its package is `com.spartanlabs.build`. It is the first member of the
   root API reference.
2. **The settings root.** The plugin registers one extension, `spartanBuild`, with the eight settings of
   [5.2](#52-the-settings-root). Every default is a convention, nothing is read while the plugin is applied, and every
   signature names only Gradle's own types. No Kotlin code outside the module can create or subclass a settings type.
3. **The toolchain convention.** The JDK release of `spartanBuild` is the default of Gradle's own `java { toolchain {
   languageVersion } }`, so a script that sets Gradle's or Kotlin's own toolchain overrides it
   ([5.3](#53-the-toolchain-convention)).
4. **detekt.** A module that applies the Kotlin JVM plugin or Kotlin Multiplatform gets detekt with its default rule
   set, the framework's configuration over it and the library's own `config/detekt/detekt.yml` last, when the file
   exists. The framework's configuration is a resource of the module, written to the build directory by a cacheable
   task. `check` runs the type-resolving analysis of each JVM compilation. detekt's own task `detektGenerateConfig`
   writes detekt's default configuration to a file that no analysis reads ([5.4](#54-detekts-configuration),
   [5.5](#55-the-analysis-on-check)).
5. **The named test sets and the test dependencies.** Two functions on `Project`, behind the opt-in marker
   `ExperimentalSpartanBuildApi`, register the seven set tasks over one Kotlin target's test classes and add the test
   dependencies to that target's configurations. The framework's own version is read through a third declaration behind
   the same marker ([5.6](#56-the-named-test-sets), [5.7](#57-the-target-seam-and-its-opt-in-marker)).
6. **The generated constants.** `BuildVersions` holds the framework's version and the notations of the test
   dependencies, generated from the catalog files into the module's own package ([5.8](#58-the-generated-constants)).
7. **Logging.** Every plugin and task of the module logs through Gradle's logger, and the module's class path holds no
   logging library ([5.9](#59-logging)).
8. **Tests.** The module's tests are in the gating, component, deterministic and integration sets, with the
   seeded-violation test among the integration tests. They settle the assumptions A2 and A7 ([3](#3-assumptions)). What
   `build-logic` gains has its tests in `build-logic`'s own sets.
9. **The build stays green.** The repository builds with its tests green, and both version lines stay at
   `1.0.0-SNAPSHOT`.
10. **Prose.** The README has this unit's part and its two sentences about the build and the API reference corrected,
    and the numbers of its Testing section updated. `CONTRIBUTING.md` says what a plugin module is and applies. The root
    `CHANGELOG.md` (the framework line's) has its entry under `## [Unreleased]`. Two comments of the harness's tests
    that this unit makes stale are corrected ([8](#8-documentation-impact)).
11. **The landed units' follow-ups that belong here.**
    - The framework's opt-in marker is in `apiValidation { nonPublicMarkers }` of `buildframework.plugin-module`, and
      its name is a constant of `RepositoryBuild`.
    - The detekt baseline file exists before any module applies that convention.
    - `build-base` is the first member of the root API reference. Its rendered index is checked for a module version,
      and the README's sentence that the command writes no page is corrected.
    - The first nested build that injects a module's own plugins runs, and with it the harness's assumption A1.

    Section 13 maps each to where it is met.

Out of scope: [4](#4-non-goals) lists what other units and issues own.

### How the acceptance criteria of the issue are met

| # | Criterion | Met by |
|---|---|---|
| 1 | The module registers `spartanBuild` with the base settings types, under the plugin id, and sets the toolchain convention | [5.1](#51-the-module-and-its-build-script), [5.2](#52-the-settings-root), [5.3](#53-the-toolchain-convention); the gating, component and integration tests of [9](#9-test-plan); stage `module` |
| 2 | detekt is applied with the baseline the module ships, written by its task and placed first, a library's own file last when it exists, and each compilation's type-resolving task joined to `check` | [5.4](#54-detekts-configuration), [5.5](#55-the-analysis-on-check). detekt is applied with the module's Kotlin plugin, not by the base plugin alone: its plugin cannot be created without the Kotlin Gradle plugin on the class path, which `build-base` does not carry (see 5.4). Stage `detekt` |
| 3 | The named test sets and the test dependencies are reached through the target seam, which carries its opt-in marker | [5.6](#56-the-named-test-sets), [5.7](#57-the-target-seam-and-its-opt-in-marker); stage `test-sets` |
| 4 | The generated constants hold the run-time versions from the catalog and the framework's own version | [5.8](#58-the-generated-constants); `BuildVersionsGatingTest`; stages `build-logic` and `module` |
| 5 | Every plugin and task logs through Gradle's own logger, and the module carries no logging library | [5.9](#59-logging), [7](#7-logging-events); `PublishedPluginGatingTest` |
| 6 | The module's tests are in their sets, the seeded-violation test among them | [9](#9-test-plan); `StaticAnalysisIntegrationTest` |
| 7 | The unit's tests settle A2 and A7; where one is false, what section 3 of the design names is done | [3](#3-assumptions): both hold, kept by `StaticAnalysisIntegrationTest` |
| 8 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT` | stages `verification` and `detekt-defaults` in [13](#13-sequencing-and-follow-ups); [11](#11-version-control) |
| 9 | The README has this unit's part, and the CHANGELOG has its entry | [8](#8-documentation-impact); stage `prose` |

## 2. Current state

**Baseline.** `main` at `0bc78d2`, the merge of pull request #28, which landed continuous integration. The build has one
project, `test-harness`, beside the included `build-logic`. No published module is in it, so the root Dokka aggregate
has no member and `dokkaGeneratePublicationHtml` writes no page.

**Where the unit plugs in.**

| Place | At `0bc78d2` | What this unit does there |
|---|---|---|
| `settings.gradle.kts:23-24` | The comment "the unit that adds a module adds its include here" and `include("test-harness")`. | `include("build-base")` before it. |
| `build.gradle.kts:13-26` | The "API reference" region: its comment (`:14`) says each published Kotlin module joins the aggregate with `dokka(project(...))` here; the `dokka { }` block is `:15-25`. | One line, `dependencies { dokka(project(":build-base")) }`, after the comment. |
| `build.gradle.kts:46-47` | The root `check` runs `build-logic`'s. | Nothing. |
| `build-logic/build.gradle.kts:16-17`, `:41-77`, `:80-85`, `:87-98` | The build's own copies of `marker()`, of the task type `GenerateBuildVersions`, of `notation()` and the task that generates `BuildVersions` for `build-logic`. | Nothing changes ([5.10](#510-what-build-logic-and-the-harness-gain)). |
| `build-logic/build.gradle.kts:149`, `:153` | The descriptions of `componentTest` and `deterministicTest`, which say what each set covers. | Each names what this unit adds to its set ([5.10](#510-what-build-logic-and-the-harness-gain)). |
| `build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:17-22`, `:50`, `:53-59`, `:60-65` | The four plugins; the standard library as `compileOnly`; detekt, whose comment (`:55-56`) says the baseline file "arrives with build-base"; `check` depending on each compilation's own analysis task. | A region between `:51` and `:53` adds the opt-in marker to `apiValidation { nonPublicMarkers }`; the comment at `:55-56` is reworded. |
| `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:21`, `:28` | `PLUGIN_MODULE_JAVA_FLOOR` (17) and `DETEKT_BASELINE_PATH`, the path of the baseline resource that this unit creates. | `EXPERIMENTAL_MARKER` after `:28`. |
| `build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts:22`, `:36-41`; `TestSetsExtension.kt:63-91` | The `testSets` extension; `declare`, which registers a set's task with `isFailOnNoMatchingTests = true` (`:80`, `:91`); the JUnit dependencies from `build-logic`'s own `BuildVersions`. | Used by `build-base`'s script: the module declares four sets. |
| `buildframework.nested-build-tests.gradle.kts:11`; `TestKitHomeLock.kt:47` | The lock, the two TestKit properties and the timeout of the tasks `integrationTest`, `e2eTest` and `nonfunctionalTest`. | Used by `build-base`'s `integrationTest`. |
| `buildframework.publication.gradle.kts:23-46`, `:51-55` | The publishing base plugin with every choice explicit, the platform from `java-gradle-plugin`, Dokka for a Kotlin module. | Used; the module's script sets the POM's name and description. |
| `test-harness/build.gradle.kts:22-31`, `:37` | The compile options (API version 2.4 only) and `api(gradleTestKit())`. | `jvmTarget`, `-Xjdk-release` and `java { … }` at 17 after `:28` and `:30`. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:23-32`, `:84-94`, `:134-146` | The class KDoc; the test that the root settings include `test-harness` alone; the test of the Dokka aggregate. | The KDoc; the list test names both projects; a new test after `:146` lists the aggregate's members. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt:38-43`, `:104-113` | The class KDoc; the detekt test. | The KDoc names the marker; a new test before `:104`. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt:41-42`; `.../support/buildlogic/ConventionSamples.kt:76-77` | Two comments that say the baseline file "does not exist yet". | Reworded: the file now exists in the repository, and the sample has none. |
| `gradle/libs.versions.toml:6`, `:8`, `:11-12`, `:15`, `:17`, `:22-24`; `gradle/build.versions.toml:12-13`; `gradle.properties:6` | The versions and entries the constants read, and `version=1.0.0-SNAPSHOT`. | Read, not changed: no new catalog entry. |
| `README.md:15-23`, `:25-36`; `CONTRIBUTING.md:26`, `:68`, `:83-99`, `:107-109`; `CHANGELOG.md:27-30` | The build and API-reference sentences, the Testing section; the nested-build row, the `plugin-module` row, the harness section, the commit scopes; the `Unreleased` entries. | [8](#8-documentation-impact). |
| `../architecture.md:196`, `:390-395`, `:405-407`; `../4-test-harness/final-implementation.md:152-160` | A4's row; the detekt bullet and the settings rule of section 6.3; the harness's A1 bullet with `org.gradle.jvm.version=21`. | One dated callout each ([6](#with-the-as-built-record)). |

**What the landed units built, as this unit meets it.**

- **The build** ([#3][i3], [`consequences.md`](../3-repository-build/consequences.md#4-sibling-units)): the four
  conventions a plugin module applies, `buildframework.plugin-module`, `.test-sets`, `.nested-build-tests` and
  `.publication`, each by its file-name id. The first reads detekt's configuration from a file at
  `RepositoryBuild.DETEKT_BASELINE_PATH`, which detekt fails on while it is missing, so the file has to exist before the
  module applies the convention. `RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR` is 17. A module that applies
  `buildframework.publication` sits directly under the root directory, in a directory named as its project. Gradle
  9.7.1, the configuration cache on, no toolchain download.
- **The harness** ([#4][i4], [`consequences.md`](../4-test-harness/consequences.md#4-sibling-units)):
  `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `PluginSource` and the report readers. `PluginSource.Injected`
  runs a nested build with `GradleRunner.withPluginClasspath()`, which reads the metadata that `java-gradle-plugin`
  generates. No nested build has used it yet. `test-harness` is compiled for Java 21, so its variants carry
  `org.gradle.jvm.version=21`. A module whose tests depend on it compiles them at Kotlin API version 2.4 or lower, which
  `buildframework.plugin-module` already sets.
- **The CI** ([#5][i5], [`consequences.md`](../5-ci/consequences.md#4-sibling-units)): the plugin-test job runs every
  module's `integrationTest`, `e2eTest` and `nonfunctionalTest` by name, from a TestKit home that is empty on a runner,
  and the Dokka job runs `dokkaGeneratePublicationHtml`, which from the first published module on also runs that
  module's own task of that name. This unit's module joins both with no edit to the workflow.

**Measured in trial builds on 2026-12-13**, on Gradle 9.7.1 and a JDK 21, on Windows. The design below rests on them.

- **The assumptions.** A2 holds: detekt 2.0.0-alpha.7 reports `SuspendFunSwallowedCancellation` on Kotlin 2.5.0 sources,
  in one module and across two. The plain `detekt` task, which detekt puts on `check`, passes on the same sources: it
  has no class path and the rule needs types. A7 holds: the Kotlin Gradle plugin 2.5.0, JVM and Multiplatform, runs in
  nested builds on Gradle 9.7.1, and Gradle prints no warning about it. Assumption U7 of the repository build holds: no
  rendered page of the root API reference, its index included, shows the build's version. A module's own Dokka
  publication under `build-base/build/dokka` does name it; that one is the javadoc jar's source and is not the
  aggregate. Assumption A1 of the harness holds: `testImplementation(project(":test-harness"))` alone puts TestKit on
  the test class path.
- **Two things the design's text has otherwise.**
  1. The settings types' constructor. An abstract settings type whose only constructor is protected cannot be created:
     Gradle fails with "No constructors of type SpartanBuildExtension match parameters: []", with `@Inject` on it too.
     An `internal` constructor works and is absent from the API dump. It is public in the bytecode, which Gradle needs,
     and out of reach of Kotlin code outside the module, which can neither create nor subclass the type.
  2. detekt comes with the module's Kotlin plugin, not unconditionally. detekt's plugin class names types of the Kotlin
     Gradle plugin in its own method signatures, and its POM does not declare that plugin. `dev.detekt` applied in a
     build whose plugin class path has no Kotlin Gradle plugin fails with "Could not generate a decorated class for type
     DetektBasePlugin", caused by `NoClassDefFoundError: org/jetbrains/kotlin/gradle/plugin/KotlinSourceSet`.
     `build-base` carries no Kotlin plugin, and the publishing plugin applies the base plugin without one, also in a
     module it must reject with its own clear error (a version catalog).
- **Where a library names the two plugins.** The module was published to a file repository, and small libraries took it
  from there by id and version. `check` passes in a library of one module, and in one of two modules whose root script
  names the Kotlin plugin and the base plugin with `apply false`. It passes too when the root names the Kotlin plugin
  alone and the module names the base plugin, because a module sees its root's plugins. The reverse fails while the
  build is configured: with the base plugin named in the root and the Kotlin plugin in the module alone, Gradle reports
  "Failed to apply plugin class 'dev.detekt.gradle.plugin.DetektBasePlugin'", for the missing
  `org/jetbrains/kotlin/gradle/plugin/KotlinBasePlugin`.
- **Extensions.** An extension attached to `spartanBuild` (it is `ExtensionAware`, as every object Gradle creates) gets
  a type-safe accessor in a Kotlin script. `@DslMarker` on the settings types makes an outer setting named in a nested
  block a compile error.
- **The harness's Java level.** With `test-harness` at Java 21 and a plugin module at Java 17, whose test class path
  asks for 17, `testImplementation(project(":test-harness"))` fails: "No matching variant of project :test-harness was
  found … compatible with Java 17". With the harness at `RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR` the dependency
  resolves, and every test of the harness (gating, component, deterministic, integration, nonfunctional) passes. Nothing
  else in the harness changes, and no test of it pins the level.
- **Defaults and the toolchain.** The defaults are 11, 21, `"2.5"`, an API version equal to the language version, no
  marker, `"com.spartanlabs.testing"`, no suffix and no detekt file. The toolchain setting reaches Kotlin's compilation,
  the compiler's `jvmTarget` default and the set tasks' launcher. `java { toolchain { … } }` and `kotlin {
  jvmToolchain(…) }` win over it. A multiplatform module gets it too: the Kotlin plugin applies `java-base`. A value set
  after it was read fails: "The value for extension 'spartanBuild' property 'javaToolchain' is final and cannot be
  changed any further."
- **detekt.**
  - `check` depends on `detekt`, `detektMain`, `detektTest` and `test` in a Kotlin/JVM module, whichever of the two
    plugins comes first, and a source set added later joins with its own task (`detektFixtures`). In a multiplatform
    module with `jvm`, `js` and `linuxX64` it depends on `detekt`, `detektMainJvm`, `detektTestJvm` and the targets'
    tests: detekt registers no type-resolving task for JavaScript and native compilations. `detektMainJvm` also analyses
    `commonMain`.
  - The configuration files are the framework's, then the library's. With the root's file created, changed or deleted
    between builds, the configuration cache notices by itself ("the file system entry 'config\detekt\detekt.yml' has
    been created"). After `clean`, with the configuration cache reused, the framework's file is written again. A setting
    that names a missing file fails the analysis: `path "…" does not exist.`
  - An absent `RegularFileProperty` inside detekt's file collection fails the build, hence the empty list.
  - detekt's own task `detektGenerateConfig` writes detekt's whole default configuration, 868 lines, to the last file of
    `detekt.config`, or to `config/detekt/detekt.yml` under the root when `config` is empty, and leaves a file that
    exists as it is. `SuspendFunSwallowedCancellation` is off in it: written to the library's own file, which is read
    last, it hides the seeded violation. In one invocation with `check` the build fails, whether the file is the
    framework's or the library's: "Task ':detekt' uses this output of task ':detektGenerateConfig' without declaring an
    explicit or implicit dependency." With a file that no analysis reads, the task runs alone and beside `check`, in
    each module of a library and for Multiplatform, with the configuration cache and with isolated projects.
  - detekt analyses the module's test sources as well, with its default rules: `MaxLineLength` 120 (KDoc included),
    `StringShouldBeRawString` and `MatchingDeclarationName`.
- **The test sets.** The set tasks are in the group `verification`, run on the JUnit Platform, filter
  `<root>.<set>[.<suffix>].*`, and include classes in deeper packages. An empty set passes, none is on `check`, and
  `test` runs every class. A second registration fails: "Cannot add task 'gatingTest' as a task with that name already
  exists." A malformed package setting fails when a set's task is created ("Could not create task ':gatingTest'.",
  caused by the setting's own message); `help`, `check` and every other task still run.
- **The seam and the marker.** Without the opt-in, a script that calls the seam or reads `SpartanBuildFramework` does
  not compile, with the marker's message.
- **The Gradle features.** The configuration cache is stored with no problem and reused. With isolated projects
  (`-Dorg.gradle.unsafe.isolated-projects=true`) there is no problem.
- **The published module.** The POM has one dependency, `dev.detekt:dev.detekt.gradle.plugin:2.0.0-alpha.7`, runtime
  scope. The variants are at Java 17 and `apiElements` has no dependencies. The plugin marker's POM carries the same
  name and description. The plugin's class path holds no logging library.
- **Gradle's API.** `NamedDomainObjectCollection.named(Spec)` is incubating, so the wiring filters `tasks.names`;
  `getSettingsDirectory()`, `TaskContainer.names` and `finalizeValueOnRead()` are stable.
- **Test code.** `Project.apply` is a member of Gradle's `Project` and wins over Kotlin's `apply` in test code.

**The port from KotlinBottools.** Read at its `build-logic/src/test/kotlin` (`com/spartanlabs/testing/<set>/bottools/
buildlogic`), these are the cases of the named classes and where each goes. A case that tests what a later unit builds
is left to it.

| KotlinBottools case | Here |
|---|---|
| `BotToolsBuildComponentTest`: the seven tasks, in order, and no others | `TargetSeamComponentTest`, `each set has a task that runs its package…`: the seven names. The function returns nothing, so no provider list is compared, and "no others" is not asserted. |
| the same: a plain `Test` task in the group `verification`; on the JUnit Platform | the same test: the group and `JUnitPlatformOptions` of each task. |
| the same: the description is the set's, with a full stop | `TestSetDeterministicTest`, `each set has its description`: the seven texts, written out. The test above asserts that each task has one. |
| the same: the package filter, no failure on no matching tests | the same test and `a set with no tests passes, and no set is on check`; the suffix and the root are added by `the package settings move every set's package`. |
| the same: the classes and class path it was given | the same test: the names of both file collections. |
| the same: a second registration fails | `a second call fails on the first task's name`. |
| the same: a test set rejects a blank id | not ported: `TestSet` is an enum with fixed ids. `TestSetDeterministicTest`'s parameterized case takes its place: a value that is no package name fails and names its setting. |
| `BotToolsBuildDeterministicTest`: the class-file major version of a release (two cases) | left to `publication-checks` ([#9][i9]), whose Java-floor check owns the mapping. |
| the same: the seven ids in order; the task names | `TestSetDeterministicTest`, `the seven sets have the organization's ids…`. |
| the same: the package patterns | `a set's filter is the root, the set and the suffix, with everything below`. |
| the same: the feature modules | not ported: KotlinBottools' own umbrella modules stay there ([architecture section 8.1](../architecture.md#81-kotlinbottools-moves-first-and-fully)). |
| the same: the floor and the toolchain are two constants, both 21 | `SpartanBuildExtensionComponentTest`, `every setting has its default…`: two settings, 11 and 21. |
| `TestSetSelectionIntegrationTest`: each set's task runs the class of its own package | `TestSetSelectionIntegrationTest`, `a set's task runs the classes below its package and suffix and no other`, for `gatingTest` and `componentTest`; the seven tasks come from one loop, and the nested build runs `e2eTest` beside them. |
| the same: `test` runs every class; a set with no test passes | `test runs every class`; `a set with no tests passes`. |
| the same: classes outside the sets run in no set's task | in part: the class under another suffix (`gating.other`) runs in `test` and not in `gatingTest`. A class outside every set's package is not built. |
| the same: `check` runs no set's task; the seven tasks are listed under `verification` | in memory, `TargetSeamComponentTest`: no set on `check`, the group of each task. No nested `--dry-run` or task report. |
| `DetektSuspendFunSwallowedCancellationIntegrationTest`: `runCatching` around a suspend call fails `check` at `detektMain` | `StaticAnalysisIntegrationTest` (across two modules), `DetektLayeringIntegrationTest` (in one) and `MultiplatformIntegrationTest` (in common code). |
| the same: the plain `detekt` task passes on the same project | `StaticAnalysisIntegrationTest`, `the plain detekt task has no classpath and finds nothing`. |
| the same: across two modules | `StaticAnalysisIntegrationTest`, `check fails at the analysis of the compilation alone…`. |
| the same: a compliant shape passes; the body `suspendCatching` ships with passes; braces around `ensureActive()` fail | in part: `check passes once the violation is gone`, with the call written without `runCatching`. The shapes of `suspendCatching` test detekt's rule and KotlinBottools' own function, not this module's wiring. |
| the same: no configuration file, detekt fails naming the file | `DetektLayeringIntegrationTest`, `a file that a setting names and that does not exist fails the build by its path`. The framework supplies its file, so the case is the library's named file. |
| the same: the rule switched off in the file passes | `DetektLayeringIntegrationTest`, `a module below the root reads the root's file last…`. |
| the same: every fixture compiles; no detekt run meets compiler errors | not ported: the finding of the rule and "Analysis failed with 1 issues." show that types resolve, since the rule reports nothing without them. |
| `KotlinLibraryConventionIntegrationTest`, toolchain part: Java 21 bytecode | left to `jvm-library-plugin` ([#7][i7]), which owns the compiler options. This unit tests the toolchain setting in memory. |
| the same, test parts: `check` runs `detektMain` and `detektTest` | `DetektConventionComponentTest`, `the analysis of each JVM compilation is on check…`, in memory. |
| the same: a set's task runs a JUnit 5 test; logback on the test runtime class path alone | `TestSetSelectionIntegrationTest` runs JUnit 5 tests through the seam's dependencies; `TargetSeamComponentTest` asserts that logback is declared in `testRuntimeOnly`, not that it resolves. |
| the same: explicit API mode; language and API version 2.5; metadata; the Kotlin plugin's version; a module with no main source | left to `jvm-library-plugin` ([#7][i7]). |

## 3. Assumptions

The labels below are this plan's own. Each says what is done if it is false.

| # | Assumption | How it is settled | If it is false |
|---|---|---|---|
| B1 | Resolved from a repository, the plugin behaves as it does from an injected class path. The tests here inject it. | It held in a trial build, from a file repository, for a library of one module and one of two ([2](#2-current-state)). `acceptance-tests` ([#12][i12]) proves it from the published files and keeps it under test. | The correction is in this module's publication, in the unit that finds it. |
| B2 | The module's tests pass on Linux. They were tried on Windows. | The pull request's own run shows it. | A fix on the branch, in a commit of its own, typed and scoped for what it fixes. |
| B3 | The plugin-test job stays under the 15 minutes of the CI unit with this module's sets. Hosted, before this module, the job took about 6 minutes (5 minutes 44 seconds and 6 minutes 14 seconds on its first two runs), of which its Gradle step took 5 minutes 30 and 5 minutes 40 seconds. That is about twice the 2 minutes 35 to 42 seconds the same command takes from an empty TestKit home on a developer's machine. With this module the command takes 4 minutes 50 seconds there, so about ten minutes are expected hosted. | The pull request's run shows the job's time. | The job is split by test set, with the patch of [`../5-ci/plan.md`](../5-ci/plan.md#64-the-split-applied-only-if-c1-is-false), section 6.4. The required names do not change. |

**The assumptions of the design and of the landed units that this unit settles.**

| Assumption | Outcome | Kept by |
|---|---|---|
| A2 of the design: detekt 2.0.0-alpha.7 runs `SuspendFunSwallowedCancellation` on Kotlin 2.5 sources | Holds, in one module and across two. | `StaticAnalysisIntegrationTest`, `DetektLayeringIntegrationTest` |
| A7: the Kotlin Gradle plugin 2.5.0 runs under TestKit on Gradle 9.7.1 | Holds for the JVM and Multiplatform plugins; Gradle prints no warning. | `StaticAnalysisIntegrationTest` and `MultiplatformIntegrationTest` run it in nested builds |
| A4, in part: a block attached to `spartanBuild` gets a type-safe accessor; `@DslMarker` works with `Action` receivers; Gradle creates an abstract settings type with a protected constructor | The first two hold. The third does not: the constructor is `internal` ([5.2](#52-the-settings-root)). The assumption stays with the publishing plugin ([#8][i8]) for its own blocks. | `BuildScriptIntegrationTest` for `@DslMarker`; the accessor was measured in a trial build |
| U7 of the repository build: the root aggregate shows no module version | Holds in a trial build. | The search of the rendered pages in stage `verification` ([9](#not-automated-and-why)) |
| A1 of the harness: `testImplementation(project(":test-harness"))` puts TestKit on a consumer's test class path | Holds, once the harness is at Java 17 ([5.10](#510-what-build-logic-and-the-harness-gain)). | Every test class of the module that names `GradleRunner` or `BuildResult` compiles |

## 4. Non-goals

- **The multiplatform library plugin** ([#15][i15]). The base plugin's own wiring already reacts to Kotlin
  Multiplatform, and the seam takes any target's tests. The plugin that builds on it for that target is that issue's.
- **Values shared by a library's modules and property-backed conventions** ([#21][i21]). Each module has its own
  `spartanBuild`.
- **Applying a Kotlin plugin, compiler options, the API check, and the validation of the floor's and the Kotlin
  versions' values** ([#7][i7]). The settings hold the values; the library plugin reads and validates them.
- **Publication, API documentation and the checks** ([#8][i8], [#9][i9]). This unit publishes nothing; the module's
  publication is the repository build's convention.
- **Failing on a `build-base` of another framework version** ([#7][i7] and [#8][i8]). This unit gives them the version
  ([5.7](#57-the-target-seam-and-its-opt-in-marker)).
- **The README's account of how a library applies the framework** ([#14][i14]).
- **A type-resolving analysis of JavaScript and native compilations.** detekt has none.
- **A change to `ci.yml`.** The module joins the jobs by its sets and its own Dokka task.
- **[#26][i26] and [#27][i27]**, defects of the harness with issues of their own.
- **The organization's logging rule R-30**, which names kotlin-logging for all Kotlin code and gains a sentence for
  Gradle's logger in its own repository ([13](#follow-ups)).

## 5. Design

```mermaid
flowchart TD
    A["A library applies a plugin built on the base plugin"] --> B["BuildBasePlugin.apply:<br/>register spartanBuild, set its conventions"]
    B --> C{"java-base applied,<br/>now or later?"}
    C -->|"yes"| D["toolchain convention on<br/>Gradle's own property"]
    B --> E{"Kotlin JVM or Multiplatform applied,<br/>now or later?"}
    E -->|"yes"| F["apply detekt, write the framework's file by a task,<br/>join each compilation's analysis to check"]
    G["The plugin that brings the Kotlin target"] -->|"target seam, opt-in"| H["registerTestSetTasks,<br/>addTestDependencies"]
    H --> I["seven set tasks, test dependencies"]
```

The plugin reads no setting while it is applied. Each reaction is registered with `withPlugin`, so the order in which a
library's plugins are applied does not change the result.

### 5.1 The module and its build script

[`build-base/build.gradle.kts`](#64-build-basebuildgradlekts) is the whole script. Its parts:

- **The four conventions** `buildframework.plugin-module`, `buildframework.test-sets`,
  `buildframework.nested-build-tests` and `buildframework.publication`, so the module is built like every plugin module
  of the repository. `gradlePlugin { plugins.register("buildBase") { … } }` names the id and the class; the POM's name
  is `build-base` and its description says what the plugin is.
- **What it carries and what it compiles against.** `implementation(libs.plugins.detekt.marker())` carries detekt's
  plugin: the published POM names it at the catalog's version, runtime scope, and a library that applies the base plugin
  gets it. `compileOnly(libs.plugins.kotlin.jvm.marker())` lets `CompilationAnalysis` name Kotlin Gradle plugin types
  without bringing the plugin. The plugin that brings the Kotlin target brings the Kotlin Gradle plugin
  ([`../consequences.md`](../consequences.md#1-published-artifacts), section 1), so a library gets one copy, at the
  version its own plugins ask for.
- **`samplePlugins`.** The module's tests need a plugin that the module does not carry. The dependency-scope
  configuration `samplePlugins` holds the Kotlin Gradle plugin's marker, and it serves two class paths. Through
  `configurations.testImplementation { extendsFrom(…) }` the test class path has it, so the component tests apply
  `org.jetbrains.kotlin.jvm` in memory and compile against its types. Through `samplePluginsClasspath`, a resolvable
  configuration of the runtime usage added to `tasks.pluginUnderTestMetadata`, the class path that TestKit injects into
  a nested build has it. The base plugin then loads from the same class path as the Kotlin plugin, as it does in a
  library that names both in one script ([10](#10-risks-and-edge-cases)).
- **The generated constants.** A task `generateBuildVersions` of the shared type, in the package `com.spartanlabs.build`
  ([5.8](#58-the-generated-constants)), with its output directory added to the `main` source set.
- **The test sets.** `testSets { declare(…) }` names the sets that have tests: stage `module` declares `GATING` and
  `COMPONENT`, stage `detekt` adds `INTEGRATION` and stage `test-sets` adds `DETERMINISTIC`. A declared set whose task
  finds no test fails, so a set is declared in the stage that gives it its first test. `TestSetsGatingTest` keeps the
  declared sets and the folders of the test sources equal.
- **The inputs of the gating tasks.** `gatingTest` and `test` read the repository's `gradle.properties` and
  `gradle/libs.versions.toml`, the module's own script and the generated POM, and count the set folders of the test
  sources, empty ones too (`ignoreEmptyDirectories(false)`). Each is a declared input, so a change re-runs the tests
  that read it. The POM is declared through the task `generatePomFileForPluginMavenPublication`, which then runs first.
  The directory the tests read reaches them as the system property `buildframework.repository.dir`.
- **No new catalog entry.** Every version comes from an entry of `gradle/libs.versions.toml` or
  `gradle/build.versions.toml`, and neither file changes.
- **The committed API dump.** `build-base/api/build-base.api` is part of the module and is written by `apiDump`
  ([6](#613-build-baseapibuild-baseapi)).

### 5.2 The settings root

The settings are an extension, `spartanBuild`, of every project that applies the plugin. Each of the three types is an
abstract class whose members are Gradle's managed properties, in the shape of the design's [section
6.3](../architecture.md#63-the-base-plugin-build-base).

| Setting | Type | Default | Read by |
|---|---|---|---|
| `javaFloor` | `Property<Int>` | 11 | the plugins that compile and check the library ([#7][i7], [#8][i8]) |
| `javaToolchain` | `Property<Int>` | 21 | the base plugin's toolchain convention; finalized on read |
| `kotlinLanguageVersion` | `Property<String>`, `"major.minor"` | `"2.5"` | [#7][i7], [#8][i8]; the default of `kotlinApiVersion` |
| `kotlinApiVersion` | `Property<String>`, `"major.minor"` | the language version | [#7][i7] |
| `experimentalMarker` | `Property<String>`, a qualified name | none | [#7][i7] |
| `testSets.packageRoot` | `Property<String>` | `"com.spartanlabs.testing"` | the seam; finalized on read |
| `testSets.packageSuffix` | `Property<String>` | none | the seam; finalized on read |
| `staticAnalysis.configFile` | `RegularFileProperty` | `config/detekt/detekt.yml` in the build's root directory when the file exists, else none | the detekt convention |

- **A convention, never a value.** Every default is `convention(…)`, so a script's value replaces it and unsetting the
  value restores it. `kotlinApiVersion`'s convention is the language version's provider, so the API version follows the
  language version until it is set.
- **Optional settings.** `experimentalMarker` and `testSets.packageSuffix` have no default, and
  `staticAnalysis.configFile` has one only while the root's file exists. An unset one is absent, never blank, and what
  reads it takes it as absent: a library without a marker sets nothing.
- **The constructor is `internal`.** The design names a protected constructor; Gradle cannot create a type that has only
  that ([2](#2-current-state)). An `internal` constructor works and is absent from the API dump, and Kotlin code outside
  the module can neither create the type nor subclass it. The classes carry "Not for subclassing: Gradle creates the
  instance" in their KDoc.
- **`@SpartanBuildDsl`**, a `@DslMarker`, is on all three types. Inside `testSets { }` a script that writes `javaFloor`
  without saying `spartanBuild.` does not compile.
- **Nested blocks.** `testSets` and `staticAnalysis` are `@get:Nested` members, each with a method that takes an
  `Action<in …>` and runs it at once. A Kotlin script writes a block, a Groovy script a closure.
- **Only Gradle's own types.** `Property`, `RegularFileProperty` and `Action` are the only types in a signature. A Java
  release is an `Int` and a Kotlin version a `"major.minor"` string, so no third party's enum enters a Stable Core
  signature.
- **Finalized on read: three settings.** `javaToolchain`, `testSets.packageRoot` and `testSets.packageSuffix` call
  `finalizeValueOnRead()`. The base plugin's own conventions consume them, the toolchain convention and the set tasks'
  filter, so a value set after they read it would be ignored silently. It fails instead, with Gradle's own message. The
  other settings are not finalized because the base plugin does not read them: `javaFloor`, the two Kotlin versions and
  the marker are read by the plugins that build on it, and `configFile` is read when detekt's configuration is resolved,
  after the script has run.
- **Two abstract classes carry a suppression.** `TestSetsSettings` and `StaticAnalysisSettings` have no implementation,
  and detekt's `AbstractClassCanBeInterface` would turn them into interfaces. They stay abstract classes because a
  library could implement an interface, and a setting added later would break it.
- **Stable Core, frozen with the first release.** The extension's name, the settings' names, types and defaults are
  Stable Core ([architecture section 9](../architecture.md#9-extension-and-stability)). They are frozen at the first
  release ([#14][i14]), not when this unit lands. They grow by new members with a default that reproduces the earlier
  behaviour.

### 5.3 The toolchain convention

`BuildBasePlugin.defaultToolchain` reacts to `java-base` and sets
`java.toolchain.languageVersion.convention(settings.javaToolchain.map(JavaLanguageVersion::of))`.

- **Why `java-base`.** The Java plugins and the Kotlin plugins, Multiplatform included, apply it, so one reaction covers
  every module that has a toolchain, whichever plugin comes first. A module with no Java plugin has none.
- **A convention on Gradle's own property.** The native DSL still overrides it: `java { toolchain { … } }` and `kotlin {
  jvmToolchain(…) }` win, because Kotlin's `jvmToolchain` writes to Gradle's extension. It reaches Kotlin's compilation,
  the compiler's `jvmTarget` default and the set tasks' launcher.
- **What overrides it, and what fails.** Only those two. The setting itself, once read, is final: setting it later fails
  the build.

### 5.4 detekt's configuration

- **Why detekt comes with the Kotlin plugin.** detekt's plugin names Kotlin Gradle plugin types in its own signatures
  and its POM does not declare that plugin, so applying it where the class path has none fails ([2](#2-current-state)).
  `build-base` carries no Kotlin plugin, and the base plugin must not fail in a module without one: the publishing
  plugin applies it there too, and rejects such a module, a version catalog for one, with an error of its own.
  `BuildBasePlugin.analyseKotlin` therefore applies detekt in the reactions to `org.jetbrains.kotlin.jvm` and
  `org.jetbrains.kotlin.multiplatform`, which reach every module that has Kotlin code and no other. A module applies
  only one of the two, so nothing is applied twice. detekt comes in either order of the Kotlin plugin and the base
  plugin. One way of naming the two in a library's scripts fails, and [10](#10-risks-and-edge-cases) says which.
- **The baseline is a resource and a cacheable task, not a file written while configuring.**
  [`detekt-baseline.yml`](#65-build-basesrcmainresourcesmeta-infspartanlabsdetekt-baselineyml) is in the jar.
  `WriteDetektBaselineConfig` is a `@CacheableTask` whose input is the resource's text and whose output is
  `build/spartan-build/detekt-baseline.yml`. A file written while configuring would be missing after `clean` in a build
  that reuses its configuration cache, since configuration does not run again. A task output is restored: after `clean`
  with the cache reused, the file is written again.
- **The order of the files.** `detekt.config.setFrom(<the framework's file>, <the library's file>)`. detekt merges the
  files rule by rule and the later wins, so the framework's file comes first and a library's file last. detekt's own
  default rule set is under both: the convention sets `buildUponDefaultConfig` to true, as a convention.
- **The root's file is a lazy convention.** `staticAnalysis.configFile` has the convention
  `provider { rootConfig.takeIf { it.asFile.exists() } }`, with `rootConfig` the file `config/detekt/detekt.yml` under
  `layout.settingsDirectory`, the root of the build, so every module of a library reads the same file. The existence
  check is made when the value is read, and the configuration cache tracks the file: creating, changing or deleting it
  between builds invalidates the entry, with no code of the plugin's own.
- **No file is an empty list.** The collection takes `configFile.map { listOf(it) }.orElse(emptyList())`. An absent
  `RegularFileProperty` inside detekt's file collection fails the build, so an absent file is an empty list.
- **A named file that is missing fails.** A library that sets `configFile` to a file that does not exist gets detekt's
  own failure, `path "…" does not exist.`; the root's file never fails, because it is a convention only while it exists.
- **detekt's own task writes detekt's defaults to a file of their own.** `detektGenerateConfig` writes detekt's whole
  default configuration, for the author of a library's file to copy from, and by default it writes to the last of the
  configuration files. Neither file that can be last is the place for it ([2](#2-current-state)):
  - the framework's, in a library without a file of its own: the task replaces the overrides that the analyses are to
    read, or finds the file already written and writes nothing;
  - the library's own: a full copy of detekt's defaults, read last, undoes the framework's overrides, the ones a later
    release adds among them.

  The analyses read that file in both cases, so the task could not run in one invocation with `check`. The convention
  gives the task `build/spartan-build/detekt-defaults.yml`, which no analysis reads. A library's file needs only the
  rules it changes, since `buildUponDefaultConfig` is true, and its author copies them from there. The place is the
  convention of the task's own property, so a script that names another file wins. The task is configured by its type,
  `DetektGenerateConfigTask`, and not by its name. The framework promises neither the task nor the file's place, as it
  promises no task name of detekt ([architecture section 9](../architecture.md#9-extension-and-stability)).
- **The same resource configures this repository's own plugin modules.** `buildframework.plugin-module` points detekt at
  the resource's path in the sources, `RepositoryBuild.DETEKT_BASELINE_PATH`, so `build-base`, `build-jvm-library` and
  `build-publishing` are analysed with the rules the framework gives a library. `DetektBaselineGatingTest` keeps the
  file to its one rule.

### 5.5 The analysis on check

- **What detekt puts on `check`, and what it cannot find there.** detekt joins its plain `detekt` task to `check`. That
  task has no class path, so a rule that needs types never runs in it: it passes on the seeded violation.
  `SuspendFunSwallowedCancellation` is such a rule.
- **One task for each compilation.** detekt registers a type-resolving task for a compilation: `detekt<Compilation>`
  with the Kotlin JVM plugin (`detektMain`, `detektTest`, and the one of a source set added later) and
  `detekt<Compilation><Target>` with Kotlin Multiplatform (`detektMainJvm`, `detektTestJvm`). `CompilationAnalysis`
  makes `check` depend on each. `joinJvmCompilations` configures the compilations of the single target;
  `joinMultiplatformCompilations` those of every target, targets added later included.
- **Looked up by name when the task graph is built.** The dependency is `provider { tasks.names.filter { it == analysis
  } }`. detekt registers its task in a reaction of its own, which may run after this one, and registers none for some
  compilations. A lookup at configuration would miss the first and fail on the second; the name lookup finds the task if
  it exists and adds nothing if not. `tasks.names` is used because `NamedDomainObjectCollection.named(Spec)` is
  incubating.
- **`CompilationAnalysis` is the one class that names Kotlin Gradle plugin types.** `build-base` compiles against that
  plugin and does not carry it. The class is loaded only in a module that applies a Kotlin plugin, where the plugin is
  on the class path; the class that every module loads, `BuildBasePlugin`, names none.
- **Nothing for JavaScript and native.** detekt registers no type-resolving task for them, so a multiplatform library's
  `check` has the analysis of its JVM compilations alone.

### 5.6 The named test sets

- **The enum.** `TestSet` (internal) holds the seven sets: `GATING`, `COMPONENT`, `INTEGRATION`, `DETERMINISTIC`, `E2E`,
  `NONFUNCTIONAL` and `UAT`, each with its `id`, its description, its `taskName` (`gatingTest` to `uatTest`) and
  `packagePattern(root, suffix)`. The ids and task names are Stable Core ([architecture section
  9](../architecture.md#9-extension-and-stability)).
- **The pattern.** `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`, so a set's classes include those in deeper packages.
  The library's own package therefore sits below the set's, as `com.spartanlabs.testing.gating.<suffix>`.
- **Validation is a `Result`.** `packagePattern` returns `Result<String>`: a failure holds an `InvalidUserDataException`
  that names the setting (`spartanBuild.testSets.packageRoot is not a package name: '…'`) and says what it takes. The
  task's creation unwraps it with `getOrThrow()`, so the failure reaches the library as Gradle's "Could not create task
  ':gatingTest'.", caused by that message. `help`, `check` and every other task still run.
- **Why a malformed value must fail.** A task of an empty set passes, so a pattern that selects nothing would pass for
  ever: a stray dot, a blank, a wildcard or a space in a package name. Each segment has to be a Java identifier
  (`\p{javaJavaIdentifierStart}\p{javaJavaIdentifierPart}*`), joined by single dots.
- **An empty set passes.** A library has the sets it needs, and each set's name stays valid in every module, so the task
  does not fail on no matching tests. `buildframework.test-sets` fails on an empty run for this repository's own
  modules, where an empty set means a lost test class; a library's sets are its own.
- **Off `check`.** No set task is on `check`. `test` is untouched: it runs every test class of the module, whatever its
  set.

### 5.7 The target seam and its opt-in marker

What a plugin that brings a Kotlin target calls on the base plugin. The base plugin does not know where a target's test
classes are or what its configurations are called.

| Function | Parameters | Does | Fails with |
|---|---|---|---|
| `Project.registerTestSetTasks(testClassesDirs: FileCollection, runtimeClasspath: FileCollection)` | the target's compiled test classes; what the tests run on, the test classes included | Registers a `Test` task for each of the seven sets: group `verification`, JUnit Platform, the filter of [5.6](#56-the-named-test-sets), no failure on no matching test. None is on `check`. | `UnknownDomainObjectException` if the base plugin is not applied; `InvalidUserDataException` if a task of a set's name exists, as on a second call, and, when a set's task is created, for a package setting that is no package name. |
| `Project.addTestDependencies(implementation: String, runtimeOnly: String)` | the names of the target's test implementation and runtime-only configurations | Adds the JUnit BOM as a platform, JUnit Jupiter and `kotlin-test-junit5` to the first and the JUnit Platform launcher and logback, the tests' logging backend alone, to the second. Runs every `Test` task of the project on the JUnit Platform, those registered later too. | `UnknownDomainObjectException` for a configuration name the project lacks ("Configuration with name 'nope' not found."). |

- **The two call forms.** A Kotlin/JVM module's plugin calls
  `registerTestSetTasks(sourceSets["test"].output.classesDirs, sourceSets["test"].runtimeClasspath)` and
  `addTestDependencies("testImplementation", "testRuntimeOnly")`. A multiplatform JVM target's plugin passes its
  `jvmTest` compilation: `jvmTest.output.classesDirs`, `files(jvmTest.output.allOutputs,
  jvmTest.runtimeDependencyFiles)`, and `addTestDependencies("jvmTestImplementation", "jvmTestRuntimeOnly")`.
  `BaseSamples.JVM_SEAM` and `MultiplatformIntegrationTest` have both forms.
- **`SpartanBuildFramework.version`** is the framework's version, for a plugin that compares it with the version it was
  built as, before it calls anything else of the module. It is a getter, `public val version: String get() =
  BuildVersions.FRAMEWORK`, and never a constant: a compiler copies a constant into its caller, and a plugin of another
  release would then compare its own copy with itself. Its name and type stay as they are until `2.0.0`, although the
  marker promises less, because a plugin of another version has to be able to read it. The API dump leaves the class
  out, since it carries the marker, so `SpartanBuildFrameworkComponentTest` writes the name and type out.
- **The marker.** `@ExperimentalSpartanBuildApi` is a `@RequiresOptIn` at level `ERROR`, with `@MustBeDocumented` and
  binary retention, on classes, constructors, functions, properties and type aliases. It marks the two functions and
  `SpartanBuildFramework`. A script or plugin that uses them without `@OptIn(ExperimentalSpartanBuildApi::class)` does
  not compile, with the message "Only plugins built on the base plugin call this. It is experimental: it may change in a
  minor release." The annotation class is in the dump and stays when nothing carries it any more, so an opt-in keeps
  compiling. What carries the marker is absent from the dump: `buildframework.plugin-module` adds the marker's name,
  `RepositoryBuild.EXPERIMENTAL_MARKER`, to `apiValidation { nonPublicMarkers }`.
- **Experimental until the multiplatform plugin is built on it.** The seam graduates when [#15][i15] builds on it. Until
  then a breaking change to it is no major release, and a library's build script has no use for it.
- **A new call is an overload**, never a new parameter, so a plugin built on this version keeps compiling.

### 5.8 The generated constants

- **A task type in `build-logic`.** `GenerateBuildVersions` is a `@CacheableTask` with `packageName`, `constants` (a
  `MapProperty<String, String>`) and `outputDirectory`. It writes `BuildVersions.kt`, an `internal object` of string
  constants in the package's own directory, in the order of the constants' names so the output is stable. Every plugin
  module registers it; two modules share the type and not the object.
- **Each module's own package.** The object is `internal`, which compiles to a public class. Two plugin modules on one
  class path with an object of one name in one package would hide each other, so each module generates it into a package
  of its own, and `build-base`'s is `com.spartanlabs.build`.
- **`FRAMEWORK` and the five notations.** `FRAMEWORK` is the project's version, `version.toString()`. `JUNIT_BOM`,
  `JUNIT_JUPITER`, `KOTLIN_TEST_JUNIT5`, `JUNIT_PLATFORM_LAUNCHER` and `LOGBACK` are the full notations of their catalog
  entries, written by `notation()`: `JUNIT_JUPITER` and `JUNIT_PLATFORM_LAUNCHER` have no version, since the BOM manages
  both. A library's build has neither this repository's catalog files nor its `gradle.properties`, so the plugin cannot
  read them at run time; the build reads them and hands the values over.
- **The gating test against the files.** `BuildVersionsGatingTest` reads `gradle.properties` and
  `gradle/libs.versions.toml` and compares: `FRAMEWORK` with `version`, and each notation with the catalog's version
  written out in the test, never read through the generator's own helper.

### 5.9 Logging

Every plugin and task logs through Gradle's own logger: `project.logger` and the task's `logger`. The module has no
logging library, so a library's build class path gains none and the standard library on it stays the one Gradle pins.
`PublishedPluginGatingTest` asserts that the plugin's class path holds detekt at the catalog's version and no file named
for slf4j, logback, log4j, kotlin-logging or commons-logging, and that the POM's one dependency is detekt's plugin.
Every event is at `info`, so a build that is not run with `--info` stays quiet, and the events are those of
[7](#7-logging-events). The one expected failure, a malformed package setting, reaches the library as an exception whose
message names the setting, so it is not logged as well. R-30 names kotlin-logging for all Kotlin code; the sentence that
gives build logic Gradle's logger belongs in the organization's repository and lands before this unit
([13](#follow-ups)).

### 5.10 What build-logic and the harness gain

- **`GenerateBuildVersions`, `marker()` and `notation()` in `build-logic`'s main sources**
  (`com.spartanlabs.buildlogic`, [6.1](#61-build-logicsrcmainkotlincomspartanlabsbuildlogicgeneratebuildversionskt) and
  [6.2](#62-build-logicsrcmainkotlincomspartanlabsbuildlogiccatalognotationskt)). Every plugin module registers the task
  and carries its plugins by `marker()`. `build-logic/build.gradle.kts` keeps its own copies at `:16-17`, `:41-77` and
  `:80-85`, unchanged, because a build cannot use its own main classes in its build script. The two copies differ in
  what they write: `build-logic`'s object is `public` in `com.spartanlabs.buildlogic` and holds four constants, a
  module's is `internal` in its own package. The KDoc of the new files names the copy.
  `GenerateBuildVersionsComponentTest` tests the task, and `CatalogNotationsDeterministicTest` the two helpers.
- **The marker's name** is `RepositoryBuild.EXPERIMENTAL_MARKER`, `"com.spartanlabs.build.ExperimentalSpartanBuildApi"`,
  next to `DETEKT_BASELINE_PATH`. `buildframework.plugin-module` adds it to `apiValidation { nonPublicMarkers }`, so
  every plugin module's dump leaves out what carries the marker and a change to it fails no check.
  `PluginModuleConventionComponentTest` asserts the set.
- **Two descriptions in `build-logic/build.gradle.kts`.** The description of each of `build-logic`'s set tasks says what
  its set covers, so `componentTest`'s names the task that generates a plugin module's versions, and
  `deterministicTest`'s the catalog helpers.
- **The harness at Java 17.** `test-harness` gets `jvmTarget` and `-Xjdk-release` of
  `RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR`, and Java's source and target compatibility of the same release, which
  write `org.gradle.jvm.version` on its variants. A plugin module is Java 17, and the test class path of a Java 17
  module asks for a variant of 17: a harness at 21 does not resolve there. The toolchain stays a JDK 21. The harness
  uses no API above 17, which `-Xjdk-release` enforces.

### 5.11 Error handling, mutability and concurrency

- **Expected failures are `Result` inside and an exception at Gradle's boundary.** The expected failure is a library's
  malformed package setting: `TestSet.packagePattern` returns `Result<String>`, and the task's creation turns a failure
  into the `InvalidUserDataException` Gradle reports. That is the one unwrapping. A named detekt file that is missing is
  detekt's own failure.
- **Programmer errors throw Gradle's own exceptions.** A seam called without the base plugin
  (`UnknownDomainObjectException`), called twice (`InvalidUserDataException`), given an unknown configuration name
  (`UnknownDomainObjectException`), or a setting changed after it was read (`IllegalStateException`) is a mistake of the
  plugin or script that does it. `baselineConfig()` uses `checkNotNull` for the resource in the module's own jar. None
  is caught.
- **Mutability.** Every value is a `val`, and every collection is read-only. The only mutable state is Gradle's managed
  properties of the extension, which Gradle owns. `TestSet` is an enum, `CompilationAnalysis` and
  `SpartanBuildFramework` are objects without state, and the defaults are `const val`s of a private companion.
- **No state is shared between projects.** Each project gets its own extension, and the plugin keeps nothing in a field
  that another project could read. It reads no other project's state, so it works with isolated projects, and nothing is
  read while it is applied, so it works with the configuration cache. Both were measured. No code of the module is
  concurrent; Gradle may configure projects in parallel and the module relies on nothing else.

## 6. File-by-file changes

Paths are relative to the repository root. The tables name each change; the whole files are in 6.1 to 6.18 and the log
events in [7](#7-logging-events). The tests are in [9](#9-test-plan), the prose in [8](#8-documentation-impact).

### Stage `build-logic`

| File | Change |
|---|---|
| `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/GenerateBuildVersions.kt` (new) | [6.1](#61-build-logicsrcmainkotlincomspartanlabsbuildlogicgeneratebuildversionskt). `abstract class GenerateBuildVersions : DefaultTask()`: `packageName: Property<String>`, `constants: MapProperty<String, String>`, `outputDirectory: DirectoryProperty`, one `@TaskAction fun generate()`. It returns nothing and has no expected failure; a file system failure is an exception of the task. |
| `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/CatalogNotations.kt` (new) | [6.2](#62-build-logicsrcmainkotlincomspartanlabsbuildlogiccatalognotationskt). `fun Provider<PluginDependency>.marker(): Provider<String>` and `fun Provider<MinimalExternalModuleDependency>.notation(): Provider<String>`, both lazy. |
| `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt` | `const val EXPERIMENTAL_MARKER: String` after `:28`, with its KDoc. |
| `build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts` | The region "the public API" between `:51` and `:53`: `apiValidation { nonPublicMarkers.add(RepositoryBuild.EXPERIMENTAL_MARKER) }`. The comment at `:55-56` says the file is a resource of `build-base`. |
| `test-harness/build.gradle.kts` | The imports of `RepositoryBuild` and `JvmTarget`; in `compilerOptions`, `jvmTarget` and `-Xjdk-release`; a `java { }` block with the two compatibility settings, all at `RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR`. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/GenerateBuildVersionsComponentTest.kt` (new) | [9](#build-logics-tests). One test. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt` | The class KDoc names the marker; one test, `what carries the framework's opt-in marker is left out of the API dump`, before `:104`. |

The hunks of `RepositoryBuild.kt`, the convention and the harness script are in
[6.3](#63-the-changes-to-existing-files).

### Stage `module`

| File | Change |
|---|---|
| `settings.gradle.kts` | `include("build-base")` before `include("test-harness")`. |
| `build.gradle.kts` | `dependencies { dokka(project(":build-base")) }` after the comment at `:14`. |
| `build-base/build.gradle.kts` (new) | [6.4](#64-build-basebuildgradlekts), with `declare(TestSet.GATING, TestSet.COMPONENT)` in this stage. |
| `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml` (new) | [6.5](#65-build-basesrcmainresourcesmeta-infspartanlabsdetekt-baselineyml). It exists here, since the module's own convention lists it. |
| `build-base/src/main/kotlin/com/spartanlabs/build/ExperimentalSpartanBuildApi.kt` (new) | [6.6](#66-build-basesrcmainkotlincomspartanlabsbuildexperimentalspartanbuildapikt). The marker. Its KDoc names the seam's two functions, which exist from stage `test-sets`; nothing that runs before stage `verification` resolves those links. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildDsl.kt` (new) | [6.7](#67-build-basesrcmainkotlincomspartanlabsbuildspartanbuilddslkt). |
| `build-base/src/main/kotlin/com/spartanlabs/build/TestSetsSettings.kt` (new) | [6.8](#68-build-basesrcmainkotlincomspartanlabsbuildtestsetssettingskt). `packageRoot` and `packageSuffix`, `Property<String>`. |
| `build-base/src/main/kotlin/com/spartanlabs/build/StaticAnalysisSettings.kt` (new) | [6.9](#69-build-basesrcmainkotlincomspartanlabsbuildstaticanalysissettingskt). `configFile: RegularFileProperty`. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt` (new) | [6.10](#610-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt). The five top-level settings and the two nested blocks. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildFramework.kt` (new) | [6.11](#611-build-basesrcmainkotlincomspartanlabsbuildspartanbuildframeworkkt). |
| `build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt` (new) | [6.12](#612-build-basesrcmainkotlincomspartanlabsbuildbuildbasepluginkt). Written in this stage without `analyseKotlin` and the call of it in `apply`, which stage `detekt` adds. |
| `build-base/api/build-base.api` (new) | [6.13](#613-build-baseapibuild-baseapi), written by `./gradlew :build-base:apiDump`. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/PluginIds.kt`, `RepositoryFiles.kt`, `InMemoryProjects.kt` (new) | [9](#test-support). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt`, `PublishedPluginGatingTest.kt`, `DetektBaselineGatingTest.kt` (new) | [9](#gating-set). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt`, `SpartanBuildFrameworkComponentTest.kt` (new) | [9](#component-set). |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt` | The KDoc; the test of the project list renamed `the root settings include each module of the repository` and expecting `build-base` and `test-harness`; the test `the root Dokka aggregate has each published Kotlin module` after `:146`. [9](#build-logics-tests). |

### Stage `detekt`

| File | Change |
|---|---|
| `build-base/src/main/kotlin/com/spartanlabs/build/WriteDetektBaselineConfig.kt` (new) | [6.14](#614-build-basesrcmainkotlincomspartanlabsbuildwritedetektbaselineconfigkt). `internal abstract class WriteDetektBaselineConfig : DefaultTask()`: `content: Property<String>`, `configFile: RegularFileProperty`, `fun write()`. |
| `build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt` (new) | [6.15](#615-build-basesrcmainkotlincomspartanlabsbuilddetektconventionkt). `internal fun Project.applyDetekt(settings: StaticAnalysisSettings)`. It throws if detekt's plugin cannot be created, which is a programmer error: the receiver has the Kotlin plugin on its class path. Written in this stage without what it does with `DetektGenerateConfigTask`, which stage `detekt-defaults` adds. |
| `build-base/src/main/kotlin/com/spartanlabs/build/CompilationAnalysis.kt` (new) | [6.16](#616-build-basesrcmainkotlincomspartanlabsbuildcompilationanalysiskt). `joinJvmCompilations(project)`, `joinMultiplatformCompilations(project)`. |
| `build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt` | The private function `analyseKotlin` and its call in `apply`. |
| `build-base/build.gradle.kts` | `TestSet.INTEGRATION` joins the declared sets. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/BaseSamples.kt` (new) | [9](#test-support). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt`, `WriteDetektBaselineConfigComponentTest.kt` (new) | [9](#component-set). The first without the two tests that stage `detekt-defaults` adds. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/StaticAnalysisIntegrationTest.kt`, `DetektLayeringIntegrationTest.kt`, `ModuleWithoutKotlinIntegrationTest.kt` (new) | [9](#integration-set). The second on a library of one project, without the test that stage `detekt-defaults` adds. |

### Stage `test-sets`

| File | Change |
|---|---|
| `build-base/src/main/kotlin/com/spartanlabs/build/TestSet.kt` (new) | [6.17](#617-build-basesrcmainkotlincomspartanlabsbuildtestsetkt). `internal enum class TestSet(val id: String, val description: String)` with `val taskName: String` and `fun packagePattern(root: String, suffix: String?): Result<String>`. |
| `build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt` (new) | [6.18](#618-build-basesrcmainkotlincomspartanlabsbuildtargetseamkt). The two `@ExperimentalSpartanBuildApi` functions, each returning `Unit`. |
| `build-base/build.gradle.kts` | `TestSet.DETERMINISTIC` joins the declared sets. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/TestSetDeterministicTest.kt` (new) | [9](#deterministic-set). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt` (new) | [9](#component-set). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt` (new) | [9](#gating-set). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/MultiplatformIntegrationTest.kt`, `TestSetSelectionIntegrationTest.kt`, `BuildScriptIntegrationTest.kt`, `BuildFeaturesIntegrationTest.kt` (new) | [9](#integration-set). |

### Stage `prose`

| File | Change |
|---|---|
| `README.md` | The two sentences of **Building**, the numbers of **Testing**, and the new section **The base plugin** between **Status** and **Building** ([8](#8-documentation-impact)). |
| `CONTRIBUTING.md` | The new section **A plugin module**, the `buildframework.plugin-module` row, the `apiDump` row, the two numbers of the command table, a bullet of **The test harness** and the commit scope `build-base`. |
| `CHANGELOG.md` | The entry under `## [Unreleased]`, `### Added`, after the last. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt`, `.../support/buildlogic/ConventionSamples.kt` | Two comments, as [8](#8-documentation-impact) shows. |

### Stage `verification`

| File | Change |
|---|---|
| none | The three commands of [13](#13-sequencing-and-follow-ups) run. The outcomes and the run times go into the unit's as-built record. If the nested-build run measures other numbers than the two the README and `CONTRIBUTING.md` name, those two numbers are corrected in the same stage. |

### Stage `detekt-defaults`

| File | Change |
|---|---|
| `build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt` | The import of `DetektGenerateConfigTask`, the sentence of the KDoc on `detektGenerateConfig`, and, before the log line, the block that gives each task of that type its description and its file ([6.15](#615-build-basesrcmainkotlincomspartanlabsbuilddetektconventionkt)). Nothing public changes, so `build-base.api` stays as it is. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt` | The imports of `DetektGenerateConfigTask` and `ProjectBuilder`, the class KDoc, and two tests: `a module below the root reads the root's file`, and `detekt's default configuration is written to a file of its own, which no analysis reads` ([9](#component-set)). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/DetektLayeringIntegrationTest.kt` | The library gets its one module below the root, so the paths of the tasks and of the module's script change; the two builds without a file at the root run `detektGenerateConfig` beside `detektMain`; the first test is renamed and one is added, `detekt's default configuration is written beside an analysis and switches no rule off`; the class KDoc ([9](#integration-set)). |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/CatalogNotationsDeterministicTest.kt` (new) | [9](#build-logics-tests). Three tests. |
| `build-logic/build.gradle.kts` | The descriptions of `componentTest` and `deterministicTest` ([6.3](#63-the-changes-to-existing-files)). |
| `README.md` | What the **detekt** bullet of **The base plugin** says of the library's own file and of `detektGenerateConfig` ([8](#8-documentation-impact)). |

### With the as-built record

Each of these is a blockquote written under the section named, `> **Corrected <date> (#6 as built):** …`, dated the day
it is written and ending with a link to `6-base-plugin/final-implementation.md` (from the parent's folder) or to
`../6-base-plugin/final-implementation.md` (from the harness's). The first three are in
`docs/plans/1-jvm-build-framework/architecture.md`, the last in
`docs/plans/1-jvm-build-framework/4-test-harness/final-implementation.md`.

| Place | What the callout says |
|---|---|
| Section 3, under the table (A4, `:196`) | A4 held in two of its three parts: a block attached to `spartanBuild` gets a type-safe accessor in a library's script, and `@DslMarker` works with Gradle's `Action` receivers. The third failed: Gradle cannot create an abstract settings type whose only constructor is protected, also with `@Inject`. The settings types of `build-base` have an `internal` constructor, which is absent from the API dump and out of reach of Kotlin code outside the module. The assumption stays with the publishing plugin for its own blocks. |
| Section 6.3, "Settings rules" (`:405-407`) | A settings type is an abstract class with Gradle-managed members and an `internal` constructor, not a protected one, for the reason of A4's callout. |
| Section 6.3, "detekt" (`:390-395`) | The base plugin applies detekt when a module applies the Kotlin JVM plugin or Kotlin Multiplatform, not unconditionally: detekt's plugin names Kotlin Gradle plugin types in its own signatures and its POM does not declare that plugin, so it cannot be applied where the class path has none, and `build-base` carries none. |
| `4-test-harness/final-implementation.md`, the A1 bullet (`:152-160`) | The harness is compiled for Java 17, the level of a plugin module, so its variants carry `org.gradle.jvm.version=17` and a plugin module's test class path resolves it. With 21, `testImplementation(project(":test-harness"))` of a Java 17 module fails to resolve. |

### 6.1 `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/GenerateBuildVersions.kt`

The task type every plugin module registers. It writes an `internal` object in the package it is given, which is why a
module's constants never share a name with another's, and it sorts the constants by name so its output is stable and its
cached result is reusable.

````kotlin
package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.file.DirectoryProperty
import org.gradle.api.provider.MapProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputDirectory
import org.gradle.api.tasks.TaskAction
//endregion

/**
 * Writes `BuildVersions.kt`, an `internal object` of string constants: the versions a plugin module needs at run time,
 * when a library's build has neither this repository's catalog files nor its Gradle properties.
 *
 * A module adds the output directory to its main source set, so the object is compiled into the module:
 *
 * ```kotlin
 * val generateBuildVersions = tasks.register<GenerateBuildVersions>("generateBuildVersions") {
 *     packageName = "com.spartanlabs.build"
 *     constants.put("FRAMEWORK", version.toString())
 *     outputDirectory = layout.buildDirectory.dir("generated/buildVersions/kotlin")
 * }
 * kotlin { sourceSets.named("main") { kotlin.srcDir(generateBuildVersions.flatMap { it.outputDirectory }) } }
 * ```
 *
 * build-logic's own `BuildVersions` comes from a task of the same name in `build-logic/build.gradle.kts`: a build cannot
 * use its own main classes in its build script.
 */
@CacheableTask
abstract class GenerateBuildVersions : DefaultTask() {
    /** The package of the generated object: the module's own, so two modules' objects never share a name. */
    @get:Input
    abstract val packageName: Property<String>

    /** Each constant's name and value. */
    @get:Input
    abstract val constants: MapProperty<String, String>

    /** The source root the file is written under, in the package's own directory. */
    @get:OutputDirectory
    abstract val outputDirectory: DirectoryProperty

    /** Writes the file, the constants in the order of their names. */
    @TaskAction
    fun generate() {
        val values = constants.get().toSortedMap()
        val directory = outputDirectory.get().asFile.resolve(packageName.get().replace('.', '/'))
        directory.mkdirs()
        val members = values.entries.joinToString("\n\n") { (name, value) ->
            //language=kotlin
            "    /** `$value`. */\n    const val $name: String = \"$value\""
        }
        directory.resolve("BuildVersions.kt").writeText(
            //language=kotlin
            """
            |package ${packageName.get()}
            |
            |/** The versions this module needs at run time. Generated by the task `$name`; never edited by hand. */
            |internal object BuildVersions {
            |$members
            |}
            |""".trimMargin(),
        )
        logger.info("buildframework: wrote {} constants to {}", values.size, directory)
    }
}
````

### 6.2 `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/CatalogNotations.kt`

The two helpers that turn a catalog entry into a string a module can use. `build-logic/build.gradle.kts` holds copies of
both, since a build cannot use its own main classes in its script; the KDoc says so.

```kotlin
package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.provider.Provider
import org.gradle.plugin.use.PluginDependency
//endregion

/**
 * A plugin's marker coordinates, `<id>:<id>.gradle.plugin:<version>`, from its catalog entry. With the marker on its
 * class path, a plugin module applies the plugin by id, at the catalog's version.
 *
 * `build-logic/build.gradle.kts` holds a copy of this function and of [notation]: a build cannot use its own main
 * classes in its build script.
 *
 * @return the coordinates, as lazy as the catalog entry.
 */
fun Provider<PluginDependency>.marker(): Provider<String> =
    map { plugin -> "${plugin.pluginId}:${plugin.pluginId}.gradle.plugin:${plugin.version.requiredVersion}" }

/**
 * A library's dependency notation, `<group>:<name>[:<version>]`, from its catalog entry; an entry with no version gives
 * a notation with none.
 *
 * @return the notation, as lazy as the catalog entry.
 */
fun Provider<MinimalExternalModuleDependency>.notation(): Provider<String> =
    map { library ->
        listOf(library.module.group, library.module.name, library.versionConstraint.requiredVersion)
            .filter(String::isNotEmpty)
            .joinToString(":")
    }
```

### 6.3 The changes to existing files

The changes to files that exist at `0bc78d2`, apart from the tests of `build-logic` ([9](#build-logics-tests)), the
harness's two comments and the prose ([8](#8-documentation-impact)), as one diff against that commit. The changes to
`settings.gradle.kts` and `build.gradle.kts` belong to stage `module`, the one to `build-logic/build.gradle.kts` to
stage `detekt-defaults`, and the other three to stage `build-logic`. The comment of the convention is reworded because
the file now exists.

```diff
--- a/settings.gradle.kts
+++ b/settings.gradle.kts
@@ -21,4 +21,5 @@
 rootProject.name = "SpartanLabsBuildFramework"
 
 // Each module is a project of this build; the unit that adds a module adds its include here.
+include("build-base")
 include("test-harness")
--- a/build.gradle.kts
+++ b/build.gradle.kts
@@ -12,6 +12,8 @@
 
 //region API reference
 // Each published Kotlin module joins the aggregate with dokka(project(...)) here when it is added to the build.
+dependencies { dokka(project(":build-base")) }
+
 dokka {
     moduleName.set("SpartanLabsBuildFramework")
     // No module version: the aggregate spans the framework line and the markers line.
--- a/test-harness/build.gradle.kts
+++ b/test-harness/build.gradle.kts
@@ -1,10 +1,12 @@
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
+import com.spartanlabs.buildlogic.RepositoryBuild
 import com.spartanlabs.buildlogic.TestSet
 //endregion
 
 //region 3. Utility / Catch-all
 // 3.3 Third party
+import org.jetbrains.kotlin.gradle.dsl.JvmTarget
 import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
 //endregion
 
@@ -26,8 +28,17 @@
         // harness reaches, in no guaranteed order. At API version 2.4 every standard-library call compiled here exists in
         // both, whichever comes first, as in buildframework.plugin-module for its own reason.
         apiVersion.set(KotlinVersion.KOTLIN_2_4)
+        // A plugin module is Java 17, and so are the variants its test class paths ask for: a harness of a newer Java would
+        // not resolve there.
+        jvmTarget.set(JvmTarget.fromTarget(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR.toString()))
+        freeCompilerArgs.add("-Xjdk-release=${RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR}")
     }
 }
+
+java {
+    sourceCompatibility = JavaVersion.toVersion(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR)
+    targetCompatibility = JavaVersion.toVersion(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR)
+}
 //endregion
 
 //region dependencies
--- a/build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts
+++ b/build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts
@@ -50,10 +50,15 @@
 dependencies { compileOnly("org.jetbrains.kotlin:kotlin-stdlib:$embeddedKotlinVersion") }
 //endregion
 
+//region the public API
+// What carries the framework's opt-in marker is no promise, so the dump leaves it out and a change to it fails no check.
+apiValidation { nonPublicMarkers.add(RepositoryBuild.EXPERIMENTAL_MARKER) }
+//endregion
+
 //region static analysis
 detekt {
-    // The baseline holds only the overrides; detekt's default rule set stays under it. The file arrives with build-base,
-    // and detekt fails a run on a listed file that does not exist.
+    // The baseline holds only the overrides; detekt's default rule set stays under it. The file is a resource of
+    // build-base, and detekt fails a run on a listed file that does not exist.
     buildUponDefaultConfig = true
     config.setFrom(isolated.rootProject.projectDirectory.file(RepositoryBuild.DETEKT_BASELINE_PATH))
 }
--- a/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt
+++ b/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt
@@ -26,6 +26,12 @@
      * exist.
      */
     const val DETEKT_BASELINE_PATH: String = "build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml"
+
+    /**
+     * The framework's own opt-in marker, declared in `build-base`: what it marks may change in a minor release, so the
+     * binary-compatibility validator leaves it out of every plugin module's API dump.
+     */
+    const val EXPERIMENTAL_MARKER: String = "com.spartanlabs.build.ExperimentalSpartanBuildApi"
     //endregion
 
     //region publication and API reference
--- a/build-logic/build.gradle.kts
+++ b/build-logic/build.gradle.kts
@@ -146,11 +146,12 @@
 ).configure { readsRepositoryFiles() }
 registerBuildLogicTestSetTask(
     "component",
-    "Component - each convention applied by id to an in-memory project, and the test JVM's environment.",
+    "Component - each convention applied by id to an in-memory project, the task that generates a plugin module's " +
+        "versions, and the test JVM's environment.",
 )
 registerBuildLogicTestSetTask(
     "deterministic",
-    "Deterministic - pure checks of the test sets and their selection.",
+    "Deterministic - pure checks of the test sets, their selection and the catalog helpers.",
 )
 
 // `test` runs the three sets and is on `check`. It fails on an empty run too.
```

### 6.4 `build-base/build.gradle.kts`

The module's script, in its final form. Stage `module` declares `GATING` and `COMPONENT` in `testSets`, stage `detekt`
adds `INTEGRATION` and stage `test-sets` adds `DETERMINISTIC`. The configuration `samplePlugins` is the least obvious
part: the module compiles against the Kotlin Gradle plugin without carrying it, and both the tests' class path and the
class path TestKit injects take it from there.

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.GenerateBuildVersions
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.marker
import com.spartanlabs.buildlogic.notation
//endregion

// The base plugin: the settings that describe a library, and the conventions that do not depend on its Kotlin target.

plugins {
    id("buildframework.plugin-module")
    id("buildframework.test-sets")
    id("buildframework.nested-build-tests")
    id("buildframework.publication")
}

//region the plugin and its publication
gradlePlugin {
    plugins.register("buildBase") {
        id = "io.github.spartanlaboratories.build.base"
        implementationClass = "com.spartanlabs.build.BuildBasePlugin"
    }
}

mavenPublishing {
    pom {
        name = "build-base"
        description = "The base plugin of the Spartan Laboratories build framework: a library's settings, its " +
            "toolchain, detekt with the organization's configuration, and the named test sets."
    }
}
//endregion

//region the carried plugins
dependencies {
    // Carried: a library that applies the base plugin gets detekt at this version.
    implementation(libs.plugins.detekt.marker())
    // Not carried: the plugin that brings the Kotlin target brings this one. CompilationAnalysis alone names its types.
    compileOnly(libs.plugins.kotlin.jvm.marker())
}
//endregion

//region the generated BuildVersions
// The versions the plugin needs at run time, when a library's build has neither this repository's catalogs nor its
// Gradle properties: the framework's own, and those of the test dependencies it adds.
val generateBuildVersions = tasks.register<GenerateBuildVersions>("generateBuildVersions") {
    description = "Writes BuildVersions.kt, the framework's version and those of the test dependencies it adds."
    packageName = "com.spartanlabs.build"
    constants.put("FRAMEWORK", version.toString())
    constants.put("JUNIT_BOM", libs.junit.bom.notation())
    constants.put("JUNIT_JUPITER", buildLibs.junit.jupiter.notation())
    constants.put("KOTLIN_TEST_JUNIT5", libs.kotlin.test.junit5.notation())
    constants.put("JUNIT_PLATFORM_LAUNCHER", buildLibs.junit.platform.launcher.notation())
    constants.put("LOGBACK", libs.logback.classic.notation())
    outputDirectory = layout.buildDirectory.dir("generated/buildVersions/kotlin")
}

kotlin {
    sourceSets.named("main") { kotlin.srcDir(generateBuildVersions.flatMap { it.outputDirectory }) }
}
//endregion

//region tests
testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION) }

// The Kotlin Gradle plugin for the tests. The module compiles against it without bringing it: a library's build gets it
// from the plugin that brings the Kotlin target. The component tests apply it in memory. The sample builds of the
// integration tests take every plugin from this module's class path, so it joins the plugin under test there.
val samplePlugins = configurations.dependencyScope("samplePlugins")
val samplePluginsClasspath = configurations.resolvable("samplePluginsClasspath") {
    extendsFrom(samplePlugins.get())
    attributes { attribute(Usage.USAGE_ATTRIBUTE, objects.named(Usage.JAVA_RUNTIME)) }
}
configurations.testImplementation { extendsFrom(samplePlugins.get()) }
tasks.pluginUnderTestMetadata { pluginClasspath.from(samplePluginsClasspath) }

dependencies {
    "samplePlugins"(libs.plugins.kotlin.jvm.marker())
    testImplementation(project(":test-harness"))
}
//endregion

//region the files the gating tests read
// The gating tests compare the generated constants with the files they come from, the published POM with the catalog,
// and the folders of the test sets with the sets declared above, so those files are inputs of gatingTest and test, the
// two tasks that run them. A directory input ignores empty folders unless told otherwise.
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

### 6.5 `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml`

The framework's overrides of detekt's default rule set and nothing else: the rule that needs types, switched on. The
repository's own plugin modules read this file in the sources, the plugin writes its text to the build directory.

```yaml
# The framework's overrides of detekt's default rule set, and nothing else.
coroutines:
  SuspendFunSwallowedCancellation:
    active: true
```

### 6.6 `build-base/src/main/kotlin/com/spartanlabs/build/ExperimentalSpartanBuildApi.kt`

The framework's own opt-in marker. It is public and stays in the dump; what it marks is left out. Its level is `ERROR`,
so a call without the opt-in does not compile.

```kotlin
package com.spartanlabs.build

/**
 * Marks what a plugin built on the base plugin calls and no library's build script needs: the target seam
 * ([registerTestSetTasks] and [addTestDependencies]) and [SpartanBuildFramework].
 *
 * What carries it is Experimental: it may change in a minor release. A caller opts in with
 * `@OptIn(ExperimentalSpartanBuildApi::class)`; without it the call does not compile. The annotation itself stays when
 * nothing carries it any more, so an opt-in keeps compiling.
 */
@RequiresOptIn(
    message = "Only plugins built on the base plugin call this. It is experimental: it may change in a minor release.",
    level = RequiresOptIn.Level.ERROR,
)
@MustBeDocumented
@Retention(AnnotationRetention.BINARY)
@Target(
    AnnotationTarget.CLASS,
    AnnotationTarget.CONSTRUCTOR,
    AnnotationTarget.FUNCTION,
    AnnotationTarget.PROPERTY,
    AnnotationTarget.TYPEALIAS,
)
public annotation class ExperimentalSpartanBuildApi
```

### 6.7 `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildDsl.kt`

The DSL marker of the three settings types. It targets classes only.

````kotlin
package com.spartanlabs.build

/**
 * The DSL marker of the settings blocks under `spartanBuild`: inside a nested block, a script that names a setting of
 * an outer block without saying so does not compile.
 *
 * ```kotlin
 * spartanBuild {
 *     testSets { javaFloor = 17 } // does not compile: javaFloor is a setting of the outer block
 * }
 * ```
 */
@DslMarker
@MustBeDocumented
@Retention(AnnotationRetention.BINARY)
@Target(AnnotationTarget.CLASS)
public annotation class SpartanBuildDsl
````

### 6.8 `build-base/src/main/kotlin/com/spartanlabs/build/TestSetsSettings.kt`

The package settings of the test sets. The suppression of `AbstractClassCanBeInterface` and its comment say why it is
not an interface.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.provider.Property
//endregion

/**
 * The settings that tell the framework where a library's tests are: each named test set is the classes of one package,
 * `<packageRoot>.<set>` or, with a suffix, `<packageRoot>.<set>.<packageSuffix>`, and the packages below it.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class TestSetsSettings internal constructor() {
    /**
     * The package above every test set's. Default: `com.spartanlabs.testing`, so `gatingTest` runs the tests of
     * `com.spartanlabs.testing.gating`.
     *
     * It is a package name. Any other value, or a value set after a test task read it, fails the build.
     */
    public abstract val packageRoot: Property<String>

    /**
     * The package between a test set's and the library's own, for a library whose tests share [packageRoot] with other
     * libraries: with `"example"`, `gatingTest` runs the tests of `com.spartanlabs.testing.gating.example`. No default.
     *
     * It is a package name. Any other value, or a value set after a test task read it, fails the build.
     */
    public abstract val packageSuffix: Property<String>
}
```

### 6.9 `build-base/src/main/kotlin/com/spartanlabs/build/StaticAnalysisSettings.kt`

The static analysis settings: one optional file. A file named here has to exist.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.file.RegularFileProperty
//endregion

/**
 * The settings of detekt's analysis of a library.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class StaticAnalysisSettings internal constructor() {
    /**
     * The library's own detekt configuration file, layered over the framework's: where both set a rule, the library's
     * wins. Default: `config/detekt/detekt.yml` in the build's root directory when that file exists, else none.
     *
     * A file named here has to exist: detekt fails the build on a missing one.
     */
    public abstract val configFile: RegularFileProperty
}
```

### 6.10 `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt`

The settings root. Its constructor is `internal` and the comment above the class says why; the two nested members are
`@get:Nested` with an `Action` method each.

````kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Action
import org.gradle.api.provider.Property
import org.gradle.api.tasks.Nested
//endregion

/**
 * The settings that describe a library to the build framework: the extension `spartanBuild` of every module that
 * applies one of its plugins.
 *
 * ```kotlin
 * spartanBuild {
 *     javaFloor = 17
 *     experimentalMarker = "com.example.ExperimentalExampleApi"
 *     testSets { packageSuffix = "example" }
 * }
 * ```
 *
 * Every setting has a default or is optional. The settings are read when a task needs them, after the script has run,
 * so their order in a script and the order of the plugins do not matter. Not for subclassing: Gradle creates the
 * instance, one for each project.
 */
// The constructor is internal, not protected: Gradle creates no type whose only constructor is protected.
@SpartanBuildDsl
public abstract class SpartanBuildExtension internal constructor() {
    /** The oldest Java release the library runs on. Default: 11. */
    public abstract val javaFloor: Property<Int>

    /**
     * The JDK release that compiles and tests the library. Default: 21.
     *
     * It is the default of Gradle's own `java { toolchain { languageVersion } }`, which overrides it where a script
     * sets it. Setting it after the toolchain was read fails the build.
     */
    public abstract val javaToolchain: Property<Int>

    /** The Kotlin language version the library compiles at, as `"major.minor"`. Default: `"2.5"`. */
    public abstract val kotlinLanguageVersion: Property<String>

    /** The Kotlin API version the library compiles against, as `"major.minor"`. Default: [kotlinLanguageVersion]. */
    public abstract val kotlinApiVersion: Property<String>

    /**
     * The fully qualified name of the library's own opt-in marker, the annotation on its experimental API. No default:
     * a library without one sets nothing.
     */
    public abstract val experimentalMarker: Property<String>

    /** The named test sets' settings. */
    @get:Nested
    public abstract val testSets: TestSetsSettings

    /**
     * Configures [testSets].
     *
     * @param action configures the test sets' settings; it runs at once.
     */
    public fun testSets(action: Action<in TestSetsSettings>) {
        action.execute(testSets)
    }

    /** The static analysis' settings. */
    @get:Nested
    public abstract val staticAnalysis: StaticAnalysisSettings

    /**
     * Configures [staticAnalysis].
     *
     * @param action configures the static analysis' settings; it runs at once.
     */
    public fun staticAnalysis(action: Action<in StaticAnalysisSettings>) {
        action.execute(staticAnalysis)
    }
}
````

### 6.11 `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildFramework.kt`

The framework's version for the plugins built on it. The value is a getter on purpose; a constant would be copied into
the caller.

```kotlin
package com.spartanlabs.build

/** The release of the build framework this copy of `build-base` is part of, for the plugins built on it. */
@ExperimentalSpartanBuildApi
public object SpartanBuildFramework {
    /**
     * The framework version, for example `1.0.0`. The framework's plugins are released together and work only with the
     * `build-base` of their own version, so each one compares this with the version it was built as before it calls
     * anything else here.
     *
     * Read at run time and never compiled into a caller. This name and this type stay as they are until `2.0.0`,
     * although the marker promises less: a plugin of another version has to be able to read it.
     */
    public val version: String
        get() = BuildVersions.FRAMEWORK
}
```

### 6.12 `build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt`

The plugin, in its final form. Stage `module` writes it without `analyseKotlin` and the call of it in `apply`, which
stage `detekt` adds. The defaults are conventions, and the three settings the plugin's own conventions consume are
finalized on read. detekt is applied in the reactions to the two Kotlin plugin ids.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Plugin
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.jvm.toolchain.JavaLanguageVersion
//endregion

/**
 * The base plugin, `io.github.spartanlaboratories.build.base`: the conventions of a library that do not depend on its
 * Kotlin target. It registers the settings `spartanBuild`, makes the toolchain setting the default of Gradle's own, and
 * brings detekt to a module that applies the Kotlin JVM plugin or Kotlin Multiplatform.
 *
 * It reads no setting while it is applied, and applies neither Kotlin plugin itself. The named test sets come in
 * through [registerTestSetTasks] and [addTestDependencies], which the plugin that brings the Kotlin target calls.
 */
internal class BuildBasePlugin : Plugin<Project> {
    override fun apply(target: Project) {
        val settings = target.extensions.create(EXTENSION_NAME, SpartanBuildExtension::class.java)
        target.setDefaults(settings)
        target.defaultToolchain(settings)
        target.analyseKotlin(settings.staticAnalysis)
        target.logger.info("spartanBuild: base plugin {} applied in {}", BuildVersions.FRAMEWORK, target.path)
    }

    private fun Project.setDefaults(settings: SpartanBuildExtension) {
        with(settings) {
            javaFloor.convention(DEFAULT_JAVA_FLOOR)
            javaToolchain.convention(DEFAULT_JAVA_TOOLCHAIN)
            kotlinLanguageVersion.convention(DEFAULT_KOTLIN_VERSION)
            kotlinApiVersion.convention(kotlinLanguageVersion)
            testSets.packageRoot.convention(DEFAULT_TEST_PACKAGE_ROOT)
            // A value set after the base plugin's conventions have used the old one would change nothing, so it fails.
            listOf(javaToolchain, testSets.packageRoot, testSets.packageSuffix).forEach { it.finalizeValueOnRead() }
        }
        val rootConfig = layout.settingsDirectory.file(ROOT_DETEKT_CONFIG)
        settings.staticAnalysis.configFile.convention(provider { rootConfig.takeIf { it.asFile.exists() } })
    }

    // A convention, so a toolchain the script sets in Gradle's or Kotlin's own DSL wins.
    private fun Project.defaultToolchain(settings: SpartanBuildExtension) {
        pluginManager.withPlugin("java-base") {
            extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion
                .convention(settings.javaToolchain.map(JavaLanguageVersion::of))
        }
    }

    // detekt's plugin cannot be created without the Kotlin Gradle plugin on its class path, and a module without Kotlin
    // has no code for it, so detekt comes with the Kotlin plugin. A module can apply only one of the two.
    private fun Project.analyseKotlin(settings: StaticAnalysisSettings) {
        pluginManager.withPlugin("org.jetbrains.kotlin.jvm") {
            applyDetekt(settings)
            CompilationAnalysis.joinJvmCompilations(this)
        }
        pluginManager.withPlugin("org.jetbrains.kotlin.multiplatform") {
            applyDetekt(settings)
            CompilationAnalysis.joinMultiplatformCompilations(this)
        }
    }

    private companion object {
        const val EXTENSION_NAME = "spartanBuild"

        const val DEFAULT_JAVA_FLOOR = 11
        const val DEFAULT_JAVA_TOOLCHAIN = 21
        const val DEFAULT_KOTLIN_VERSION = "2.5"
        const val DEFAULT_TEST_PACKAGE_ROOT = "com.spartanlabs.testing"

        /** The library's own detekt configuration, relative to the build's root directory. */
        const val ROOT_DETEKT_CONFIG = "config/detekt/detekt.yml"
    }
}
```

### 6.13 `build-base/api/build-base.api`

The committed dump, written by `apiDump`. It holds the three settings types, the two annotations and nothing that
carries the opt-in marker, so it does not change in the stages after `module`: they add internal types and what the
marker marks.

```text
public abstract interface annotation class com/spartanlabs/build/ExperimentalSpartanBuildApi : java/lang/annotation/Annotation {
}

public abstract interface annotation class com/spartanlabs/build/SpartanBuildDsl : java/lang/annotation/Annotation {
}

public abstract class com/spartanlabs/build/SpartanBuildExtension {
	public abstract fun getExperimentalMarker ()Lorg/gradle/api/provider/Property;
	public abstract fun getJavaFloor ()Lorg/gradle/api/provider/Property;
	public abstract fun getJavaToolchain ()Lorg/gradle/api/provider/Property;
	public abstract fun getKotlinApiVersion ()Lorg/gradle/api/provider/Property;
	public abstract fun getKotlinLanguageVersion ()Lorg/gradle/api/provider/Property;
	public abstract fun getStaticAnalysis ()Lcom/spartanlabs/build/StaticAnalysisSettings;
	public abstract fun getTestSets ()Lcom/spartanlabs/build/TestSetsSettings;
	public final fun staticAnalysis (Lorg/gradle/api/Action;)V
	public final fun testSets (Lorg/gradle/api/Action;)V
}

public abstract class com/spartanlabs/build/StaticAnalysisSettings {
	public abstract fun getConfigFile ()Lorg/gradle/api/file/RegularFileProperty;
}

public abstract class com/spartanlabs/build/TestSetsSettings {
	public abstract fun getPackageRoot ()Lorg/gradle/api/provider/Property;
	public abstract fun getPackageSuffix ()Lorg/gradle/api/provider/Property;
}
```

### 6.14 `build-base/src/main/kotlin/com/spartanlabs/build/WriteDetektBaselineConfig.kt`

The cacheable task that writes the framework's detekt configuration. It exists so that the file is an output of a task
and not a side effect of configuring.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction
//endregion

/**
 * Writes the framework's detekt configuration to the build directory, where detekt reads it: detekt takes its
 * configuration as files, and the framework ships its own inside `build-base`'s jar.
 *
 * A task and not the plugin writes it, so a build that reuses the configuration cache after `clean` still has the file.
 */
@CacheableTask
internal abstract class WriteDetektBaselineConfig : DefaultTask() {
    /** The configuration's text. */
    @get:Input
    abstract val content: Property<String>

    /** The file detekt reads. */
    @get:OutputFile
    abstract val configFile: RegularFileProperty

    /** Writes [content] to [configFile]. */
    @TaskAction
    fun write() {
        val file = configFile.get().asFile
        file.writeText(content.get())
        logger.info("spartanBuild: wrote the framework's detekt configuration to {}", file)
    }
}
```

### 6.15 `build-base/src/main/kotlin/com/spartanlabs/build/DetektConvention.kt`

Applies detekt, registers the task above, sets the order of the configuration files and gives detekt's own
`detektGenerateConfig` its file. The empty list for no file is not obvious: an absent file property inside detekt's
collection fails the build. Stage `detekt` writes it without the import of `DetektGenerateConfigTask`, the KDoc's
sentence on `detektGenerateConfig` and the block on that type, which stage `detekt-defaults` adds.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import dev.detekt.gradle.DetektGenerateConfigTask
import dev.detekt.gradle.extensions.DetektExtension
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.BufferedReader
//endregion

/** The framework's detekt configuration in this jar; `build-logic` reads the same file from this module's sources. */
private const val BASELINE_RESOURCE = "/META-INF/spartanlabs/detekt-baseline.yml"

/**
 * Applies detekt with its default rule set, the framework's overrides of it, and over both the library's own file.
 * detekt's task `detektGenerateConfig` writes the default rule set's configuration to the build directory, for the
 * author of that file to copy rules from.
 *
 * @receiver a project with the Kotlin Gradle plugin on its class path, which detekt's plugin needs.
 * @param settings names the library's own file, if it has one.
 */
internal fun Project.applyDetekt(settings: StaticAnalysisSettings) {
    pluginManager.apply("dev.detekt")
    val baseline = tasks.register("writeDetektBaselineConfig", WriteDetektBaselineConfig::class.java) { task ->
        task.description = "Writes the framework's detekt configuration, which a library's own file overrides."
        task.content.set(provider { baselineConfig() })
        task.configFile.set(layout.buildDirectory.file("spartan-build/detekt-baseline.yml"))
    }
    extensions.configure(DetektExtension::class.java) { detekt ->
        detekt.buildUponDefaultConfig.convention(true)
        // detekt merges the files rule by rule and the later file wins: the framework's first, the library's last. An
        // absent provider in a file collection fails, so no file is an empty list.
        detekt.config.setFrom(
            baseline.flatMap { it.configFile },
            settings.configFile.map { listOf(it) }.orElse(emptyList()),
        )
    }
    // By default this task writes to the last file of `config`. In a library without its own that is the framework's,
    // which the analyses read; in a library's own, read last, detekt's defaults would undo the framework's overrides.
    tasks.withType(DetektGenerateConfigTask::class.java).configureEach { task ->
        task.description = "Writes detekt's default configuration to the build directory, to copy rules from."
        task.configFile.convention(layout.buildDirectory.file("spartan-build/detekt-defaults.yml"))
    }
    logger.info("spartanBuild: detekt analyses the Kotlin compilations of {}", path)
}

private fun baselineConfig(): String =
    checkNotNull(WriteDetektBaselineConfig::class.java.getResourceAsStream(BASELINE_RESOURCE)) {
        "build-base has no $BASELINE_RESOURCE"
    }.bufferedReader().use(BufferedReader::readText)
```

### 6.16 `build-base/src/main/kotlin/com/spartanlabs/build/CompilationAnalysis.kt`

The only class that names Kotlin Gradle plugin types. The task is found by name when the graph is built, since detekt
registers it in a reaction of its own and for some compilations not at all.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Project
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmExtension
import org.jetbrains.kotlin.gradle.plugin.KotlinCompilation
import org.jetbrains.kotlin.gradle.plugin.KotlinTargetsContainer
//endregion

/**
 * Joins the detekt task that resolves types for a Kotlin compilation to `check`, for each compilation a module has.
 *
 * detekt joins only its plain `detekt` task to `check`, and that task has no classpath, so a rule that needs types
 * never runs there. The task of a compilation is `detekt<Compilation>` with the Kotlin JVM plugin and
 * `detekt<Compilation><Target>` with Kotlin Multiplatform. detekt registers one only where it can resolve types, so a
 * JavaScript or native compilation adds nothing to `check`.
 *
 * This is the only code that names types of the Kotlin Gradle plugin. `build-base` compiles against that plugin without
 * bringing it, and Gradle loads this class only in a module that applies one of the Kotlin plugins.
 */
internal object CompilationAnalysis {
    /**
     * Joins the compilations of a project that applies the Kotlin JVM plugin, the ones added later included.
     *
     * @param project the project.
     */
    fun joinJvmCompilations(project: Project) {
        project.extensions.getByType(KotlinJvmExtension::class.java).target.compilations
            .configureEach { compilation -> project.joinToCheck(compilation, target = "") }
    }

    /**
     * Joins the compilations of every target of a project that applies Kotlin Multiplatform, the ones added later
     * included.
     *
     * @param project the project.
     */
    fun joinMultiplatformCompilations(project: Project) {
        project.extensions.getByType(KotlinTargetsContainer::class.java).targets.configureEach { target ->
            target.compilations.configureEach { compilation -> project.joinToCheck(compilation, target.name) }
        }
    }

    private fun Project.joinToCheck(compilation: KotlinCompilation<*>, target: String) {
        val analysis = "detekt${compilation.name.capitalized()}${target.capitalized()}"
        // Looked up by name when the task graph is built: detekt registers the task in a reaction of its own, which may
        // run after this one, and for some compilations never.
        val registered = provider { tasks.names.filter { it == analysis } }
        tasks.named("check") { check -> check.dependsOn(registered) }
    }

    private fun String.capitalized() = replaceFirstChar(Char::uppercaseChar)
}
```

### 6.17 `build-base/src/main/kotlin/com/spartanlabs/build/TestSet.kt`

The seven sets, their task names and the package pattern that selects each. The pattern is a `Result`; the regular
expression requires each segment to be a Java identifier.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

/**
 * One of the organization's seven named test sets (R-12).
 *
 * @property id the set's package segment, and the stem of its task's name.
 * @property description the set's name in full, as its task's description has it.
 */
internal enum class TestSet(val id: String, val description: String) {
    /** Local development gating / pre-commit validation. */
    GATING("gating", "Local development gating / pre-commit validation tests."),

    /** Isolated component behaviour / business logic. */
    COMPONENT("component", "Isolated component behaviour / business-logic tests."),

    /** Integration and external interfaces. */
    INTEGRATION("integration", "Integration and external-interface tests."),

    /** Deterministic logic, input to output. */
    DETERMINISTIC("deterministic", "Deterministic input-to-output tests."),

    /** End-to-end system integration. */
    E2E("e2e", "End-to-end system integration tests."),

    /** Non-functional validation. */
    NONFUNCTIONAL("nonfunctional", "Non-functional validation tests."),

    /** User acceptance / exploratory evaluation. */
    UAT("uat", "User-acceptance and exploratory evaluation (manual; mostly disabled)."),
    ;

    /** The set's task name: `gatingTest` … `uatTest`. */
    val taskName: String get() = "${id}Test"

    /**
     * The test filter that selects the set: `<root>.<id>.*`, or `<root>.<id>.<suffix>.*`.
     *
     * @param root the package above every set's.
     * @param suffix the package between the set's and the library's own, or null for none.
     * @return the pattern, or a failure holding an [InvalidUserDataException] that names the setting whose value is no
     *   package name.
     */
    fun packagePattern(root: String, suffix: String?): Result<String> {
        val invalid = listOfNotNull("packageRoot" to root, suffix?.let { "packageSuffix" to it })
            .firstOrNull { (_, value) -> !PACKAGE_NAME.matches(value) }
        return if (invalid == null) {
            Result.success(listOfNotNull(root, id, suffix, "*").joinToString("."))
        } else {
            Result.failure(
                InvalidUserDataException(
                    "spartanBuild.testSets.${invalid.first} is not a package name: '${invalid.second}'. It takes " +
                        "names separated by single dots, such as 'com.example.testing'.",
                ),
            )
        }
    }

    private companion object {
        // A stray dot, a blank or a wildcard would make a pattern that selects nothing, and the task of an empty set
        // passes, so each segment has to be a Java identifier.
        //language=RegExp
        const val SEGMENT = """\p{javaJavaIdentifierStart}\p{javaJavaIdentifierPart}*"""
        val PACKAGE_NAME = Regex("""$SEGMENT(\.$SEGMENT)*""")
    }
}
```

### 6.18 `build-base/src/main/kotlin/com/spartanlabs/build/TargetSeam.kt`

The target seam: the two functions a plugin that brings a Kotlin target calls. They are public, marked with the opt-in,
and absent from the dump.

```kotlin
package com.spartanlabs.build

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.file.FileCollection
import org.gradle.api.tasks.testing.Test
import org.gradle.language.base.plugins.LifecycleBasePlugin
//endregion

// The target seam: what a plugin that brings a Kotlin target calls on the base plugin, which does not know where a
// target's test classes are or what its test configurations are called.

/**
 * Registers a [Test] task for each of the seven named test sets over the tests of one Kotlin target: `gatingTest`,
 * `componentTest`, `integrationTest`, `deterministicTest`, `e2eTest`, `nonfunctionalTest` and `uatTest`.
 *
 * Each runs on the JUnit Platform, sits in the `verification` group and selects its set by package, from the settings
 * `spartanBuild.testSets`. A set with no tests passes. No set task is added to `check`.
 *
 * @receiver a project with the base plugin applied.
 * @param testClassesDirs the target's compiled test classes.
 * @param runtimeClasspath what the tests run on, the test classes included.
 * @throws org.gradle.api.UnknownDomainObjectException if the base plugin is not applied.
 * @throws org.gradle.api.InvalidUserDataException if a task of one of the names exists, as it does on a second call;
 *   or, when a set's task is created, if a package setting is not a package name.
 */
@ExperimentalSpartanBuildApi
public fun Project.registerTestSetTasks(testClassesDirs: FileCollection, runtimeClasspath: FileCollection) {
    val settings = extensions.getByType(SpartanBuildExtension::class.java).testSets
    TestSet.entries.forEach { set ->
        tasks.register(set.taskName, Test::class.java) { task ->
            task.group = LifecycleBasePlugin.VERIFICATION_GROUP
            task.description = set.description
            task.testClassesDirs = testClassesDirs
            task.classpath = runtimeClasspath
            task.useJUnitPlatform()
            task.filter.includeTestsMatching(
                set.packagePattern(settings.packageRoot.get(), settings.packageSuffix.orNull).getOrThrow(),
            )
            // A library has the sets it needs, and the set's name stays valid in every module.
            task.filter.isFailOnNoMatchingTests = false
        }
    }
    logger.info("spartanBuild: registered {} in {}", TestSet.entries.joinToString { it.taskName }, path)
}

/**
 * Adds the organization's test dependencies to the test configurations of one Kotlin target, at the framework's
 * versions, and runs every [Test] task of the project on the JUnit Platform.
 *
 * [implementation] gets the JUnit BOM as a platform, JUnit Jupiter and `kotlin-test-junit5`; [runtimeOnly] gets the
 * JUnit Platform launcher and logback, the logging backend of the tests alone.
 *
 * @receiver the project whose configurations the two names are.
 * @param implementation the name of the target's test implementation configuration, for example `testImplementation`.
 * @param runtimeOnly the name of the target's test runtime-only configuration, for example `testRuntimeOnly`.
 * @throws org.gradle.api.UnknownDomainObjectException if the project has no configuration of one of the names.
 */
@ExperimentalSpartanBuildApi
public fun Project.addTestDependencies(implementation: String, runtimeOnly: String) {
    with(dependencies) {
        add(implementation, platform(BuildVersions.JUNIT_BOM))
        add(implementation, BuildVersions.JUNIT_JUPITER)
        add(implementation, BuildVersions.KOTLIN_TEST_JUNIT5)
        add(runtimeOnly, BuildVersions.JUNIT_PLATFORM_LAUNCHER)
        add(runtimeOnly, BuildVersions.LOGBACK)
    }
    tasks.withType(Test::class.java).configureEach(Test::useJUnitPlatform)
    logger.info("spartanBuild: added the test dependencies to {} and {} in {}", implementation, runtimeOnly, path)
}
```

## 7. Logging events

R-30 asks for logging at lifecycle events, data flows and failure states. Every event of this unit is a lifecycle event
at `info`, through Gradle's logger. The expected failure is raised as an exception whose message names the setting, and
is not logged.

| Event text | Level | When | Where |
|---|---|---|---|
| `spartanBuild: base plugin {} applied in {}` (the framework version, the project path) | `info` | The plugin is applied | `BuildBasePlugin.apply` |
| `spartanBuild: detekt analyses the Kotlin compilations of {}` (the project path) | `info` | detekt is applied, with the Kotlin plugin | `applyDetekt` in `DetektConvention.kt` |
| `spartanBuild: wrote the framework's detekt configuration to {}` (the file) | `info` | The task writes its file | `WriteDetektBaselineConfig.write` |
| `spartanBuild: registered {} in {}` (the seven task names, joined; the project path) | `info` | The set tasks are registered | `registerTestSetTasks` |
| `spartanBuild: added the test dependencies to {} and {} in {}` (the two configuration names; the project path) | `info` | The test dependencies are added | `addTestDependencies` |
| `buildframework: wrote {} constants to {}` (the count; the directory) | `info` | The generator writes `BuildVersions.kt` | `GenerateBuildVersions.generate`, in `build-logic` |

`BuildScriptIntegrationTest` runs a nested build with `--info` and asserts the first five. The tests log nothing: an
assertion's message carries what failed.

## 8. Documentation impact

- **Level 1, inline documentation.**
  - API contracts: every settings type, the marker, the seam's two functions and `SpartanBuildFramework` carry KDoc with
    `@param`, `@return` and `@throws` where they apply; the internal classes (`BuildBasePlugin`, `TestSet`,
    `CompilationAnalysis`, `WriteDetektBaselineConfig`, `applyDetekt`) carry KDoc too (R-11). The class KDoc of
    `RootBuildFilesGatingTest` and of `PluginModuleConventionComponentTest` is updated.
  - System integration: `WriteDetektBaselineConfig` writes a file, and its KDoc says why a task writes it and where.
  - Topology and lifecycle: `BuildBasePlugin`'s KDoc says that it reads no setting while it is applied and applies no
    Kotlin plugin.
  - Navigation: imports are grouped in the organization's regions, `//language=` hints mark the Kotlin and regular
    expressions inside strings, and a test file ends no line over 120 characters, which detekt enforces on the tests
    too.
  - A comment that moves with the change: the one at `buildframework.plugin-module.gradle.kts:55-56`.
- **Level 2, the API reference.** `build-base` joins the root aggregate, and its public declarations are documented
  (`failOnWarning` is on). Its index is searched in stage `verification` for a module version.
- **Level 3.**
  - **README.** R-135 requires the update: this change adds the first published module and changes what the build runs.
    The first two replacements are in **Building**:
    - the sentence after `./gradlew build` (lines `:17-18`) reads "builds the repository, runs the gating, component and
      deterministic tests of `build-base` and `test-harness`, and also runs `build-logic`'s tests.";
    - the sentence after `./gradlew dokkaGeneratePublicationHtml` (line `:22`) reads "renders the API reference of the
      published modules, so far `build-base`, into `build/dokka/html`."

    In **Testing** (`:33-34`) "about 1 GB" becomes "about 1.3 GB" and "two to three minutes" becomes "about five
    minutes", which stage `verification` measures again. The new section sits between **Status** and **Building**. Stage
    `prose` writes it without two statements of its **detekt** bullet, which stage `detekt-defaults` adds: that the
    library's file needs only the rules it changes, and what `./gradlew detektGenerateConfig` writes. The status
    paragraph stays true.

    ````markdown
    ## The base plugin

    `build-base` is the plugin the framework's other plugins build on: `io.github.spartanlaboratories.build.base`. It holds
    what does not depend on a library's Kotlin target, and it registers the settings that describe the library to every one
    of them, `spartanBuild`:

    ```kotlin
    spartanBuild {
        javaFloor = 17
        experimentalMarker = "com.example.ExperimentalExampleApi"
        testSets { packageSuffix = "example" }
    }
    ```

    | Setting | Default | What it says |
    |---|---|---|
    | `javaFloor` | `11` | the oldest Java release the library runs on |
    | `javaToolchain` | `21` | the JDK release that compiles and tests the library |
    | `kotlinLanguageVersion` | `"2.5"` | the Kotlin language version the library compiles at |
    | `kotlinApiVersion` | `kotlinLanguageVersion` | the Kotlin API version the library compiles against |
    | `experimentalMarker` | none | the library's own opt-in marker, by its fully qualified name |
    | `testSets.packageRoot` | `"com.spartanlabs.testing"` | the package above every test set's |
    | `testSets.packageSuffix` | none | the package between a test set's and the library's own |
    | `staticAnalysis.configFile` | `config/detekt/detekt.yml` at the root, if it exists | the library's own detekt configuration |

    The settings are read after the script has run, so their order does not matter.

    - **The toolchain** setting is the default of Gradle's own: a script that sets `java { toolchain { … } }` or
      `kotlin { jvmToolchain(…) }` overrides it.
    - **detekt** comes with the module's Kotlin plugin. It runs its default rule set, the framework's overrides and the
      library's own file, and where two of them set a rule, the later one wins. The library's file therefore needs only the
      rules it changes; `./gradlew detektGenerateConfig` writes detekt's whole default configuration to each module's
      `build/spartan-build/detekt-defaults.yml`, to copy them from. `check` runs the analysis that resolves types for each
      JVM compilation, which finds, for example, a `runCatching` that swallows a coroutine's cancellation.
    - **The test sets** are one task per named set, `gatingTest` to `uatTest`, each for the classes of one package. The
      plugin that brings the library's Kotlin target adds them, together with JUnit 5, `kotlin-test` and logback for the
      tests. They are not on `check`, whose `test` runs every class, and a set with no tests passes.
    - **The Java floor, the Kotlin versions and the marker** are for the plugin that compiles the library.
    ````

  - **CONTRIBUTING.** The new section sits between "`build-logic`" and "The test harness".

    ```markdown
    ## A plugin module

    A module that holds a plugin of the framework applies `buildframework.plugin-module`, `buildframework.test-sets`,
    `buildframework.nested-build-tests` and `buildframework.publication`, declares its plugin in `gradlePlugin`, and sets
    the name and the description of its POM. `build-base/build.gradle.kts` is the example.

    - **The plugins it carries** come from their catalog entries: `implementation(libs.plugins.detekt.marker())`. A plugin
      it only reacts to is `compileOnly`, and one class of the module alone names that plugin's types: Gradle then loads the
      class only where the plugin is applied.
    - **The versions it needs at run time** are constants of a generated object, because a library's build has neither this
      repository's catalogs nor its `gradle.properties`. The module registers `GenerateBuildVersions` with its own package:
      two modules' objects in one package would hide each other.
    - **Its tests** reach a plugin it does not carry through the configuration `samplePlugins`, which joins the test class
      path and the plugins injected into a nested build.
    - **What only the framework's other plugins call** carries `@ExperimentalSpartanBuildApi`.
    - **It logs** through Gradle's logger, at info level, and carries no logging library.
    - **A change to its public API** comes with a new dump, which `./gradlew apiDump` writes to the module's `api/`
      directory.
    - **detekt analyses its tests too**, at the default rule set's 120 characters a line.
    ```

    The `buildframework.plugin-module` row (`:68`) gains "the binary-compatibility validator, which leaves out what the
    framework's opt-in marker marks". The command table gains a row for `./gradlew apiDump` ("writes each plugin
    module's public API into its `api/` directory; a change to the API comes with its new dump") and its nested-build
    row (`:26`) gets the same two numbers as the README, "about 1.3 GB" and "about five minutes on a fast connection".
    "The test harness" gains the bullet "The harness is compiled for Java 17, the level of a plugin module, so that a
    plugin module's tests can depend on it: a test class path asks for the module's own Java level, and a variant of a
    newer level does not resolve there." The commit scopes (`:109`) gain `build-base`.
  - **CHANGELOG.** One entry under `## [Unreleased]`, `### Added`, after the last (`:30`).

    ```markdown
    - `build-base`, the base plugin `io.github.spartanlaboratories.build.base` (package `com.spartanlabs.build`): the
      settings `spartanBuild` with their defaults; the JDK toolchain; detekt, which comes with the module's Kotlin plugin,
      reads the framework's configuration under the library's own and has the type-resolving analysis of each JVM
      compilation on `check`; and, for the plugins that bring a Kotlin target, a task per named test set, the test
      dependencies and the framework's version, behind the opt-in marker `ExperimentalSpartanBuildApi`.
    ```

  - **Two comments of the harness's tests go stale** and are corrected: the class KDoc of
    `PluginModuleConventionsIntegrationTest`, and the KDoc of `ConventionSamples.pluginModule()`. Both say the baseline
    file "does not exist yet"; it does now, in the repository, and the sample has none.

    ```diff
    --- a/test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt
    +++ b/test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt
    @@ -38,8 +38,8 @@
      * plugin module, published twice to its `test` repository: the implementation with its jars, POM and module metadata
      * and no signature at a snapshot version, the plugin marker with its dependency on the implementation, Java 17 classes
      * and variants, the POM's name and description and the variants' usage and files as the sample declares them, the
    - * repository emptied before the second publication, detekt configured with a baseline file that does not exist yet,
    - * and no configuration-cache problem.
    + * repository emptied before the second publication, detekt configured with a baseline file that the sample does not
    + * have, and no configuration-cache problem.
      *
      * The sample reaches the conventions through an included copy of `build-logic`. Both publications run before the
      * methods, with a stray file planted in the repository between them, so every method reads the files of the second
    --- a/test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt
    +++ b/test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt
    @@ -73,8 +73,8 @@
          * Sample two, a Gradle plugin module named `sample-plugin` in the group `sample.conventions` at `1.0.0-SNAPSHOT`: it
          * applies `buildframework.plugin-module` and `buildframework.publication` and registers one plugin,
          * `sample.conventions.greeter`. It holds the plugin's documented class and the two files the publication's Dokka
    -     * theme copies from the root project directory, as placeholders. It holds no detekt baseline: the file does not
    -     * exist in the repository yet either.
    +     * theme copies from the root project directory, as placeholders. It holds no detekt baseline: no build of the sample
    +     * runs detekt.
          *
          * @return the sample.
          */
    ```

  - **The unit's folder and the parent.** This plan, the unit's `consequences.md` and `final-implementation.md` (R-138),
    and the four callouts of [6](#with-the-as-built-record).
- **Level 4.** The state and work boards, which the board tooling keeps; none is edited by hand.

## 9. Test plan

**The rules.**

- **Packages.** `com.spartanlabs.testing.<set>.build` for a test, in the module `build-base`, under
  `build-base/src/test/kotlin/com/spartanlabs/testing/<set>/build/`. The helpers are in
  `com.spartanlabs.testing.support.base`. A set folder's name is the set's id, and `TestSetsGatingTest` keeps the
  folders and the declared sets equal.
- **Names.** A class is named for what it tests and its set: `<Subject>GatingTest`, `<Subject>ComponentTest`,
  `<Subject>DeterministicTest`, `<Subject>IntegrationTest`.
- **Counts.** A test is a test method; a parameterized or dynamic test counts as one. Gradle's reports count each value
  and each dynamic case, so `:build-base:check` reports 49 tests (gating 8, component 31, deterministic 10) where the
  tables show 40 methods, and `:build-base:integrationTest` reports 21 where the tables show 19. Before stage
  `detekt-defaults` they report 47 (component 29) and 20.
- **detekt analyses the tests too**, with its default rules: `MaxLineLength` 120, KDoc included,
  `StringShouldBeRawString` and `MatchingDeclarationName`. A test file therefore wraps its lines at 120, writes a
  multi-line string as a raw string and names a file for the one class it holds.
- **`Project.apply`.** `Project` has a member `apply` that wins over Kotlin's scope function, so a test applies plugins
  through `pluginManager.apply` and builds its project with `also`, as `inMemoryProject` does.
- **The sets that have no test here.** The end-to-end and nonfunctional sets belong to `acceptance-tests` ([architecture
  section 7.3](../architecture.md#73-where-each-plugin-gets-tested)), and there is no user-acceptance set. The module
  declares four sets.
- **No nested build uses a second JDK.** CI has a JDK 21 alone, and a test that needs another adds it to the workflow.
  The component tests cover the toolchain setting in memory.

### Test support

In `com.spartanlabs.testing.support.base`, `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/`. Stage
`module` writes the first three, stage `detekt` the fourth.

#### `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/PluginIds.kt`

The ids of the plugins the tests apply, written out. The harness holds no expected value, and neither does this.

```kotlin
package com.spartanlabs.testing.support.base

/** The ids of the plugins the tests apply. */
internal object PluginIds {
    const val BASE: String = "io.github.spartanlaboratories.build.base"
    const val DETEKT: String = "dev.detekt"
    const val KOTLIN_JVM: String = "org.jetbrains.kotlin.jvm"
    const val KOTLIN_MULTIPLATFORM: String = "org.jetbrains.kotlin.multiplatform"
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/RepositoryFiles.kt`

The repository directory, which `gatingTest` and `test` hand to the test JVM as `buildframework.repository.dir`, and one
catalog version read from `libs.versions.toml`.

```kotlin
package com.spartanlabs.testing.support.base

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/** The repository's root directory, which the tasks `gatingTest` and `test` hand to the test JVM. */
internal val repositoryDirectory: File
    get() = File(
        checkNotNull(System.getProperty("buildframework.repository.dir")) {
            "System property buildframework.repository.dir is not set; run through the gatingTest or test task of " +
                "build-base"
        },
    )

/**
 * A version of the published catalog.
 *
 * @param key the version's key in `gradle/libs.versions.toml`.
 * @return the version the file holds under the key.
 */
internal fun catalogVersion(key: String): String =
    //language=RegExp
    Regex("""(?m)^$key = "([^"]+)"""").findAll(repositoryDirectory.resolve("gradle/libs.versions.toml").readText())
        .single().groupValues[1]
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/InMemoryProjects.kt`

An in-memory project with plugins applied in the order given, the `spartanBuild` of a project, and what `check` depends
on directly.

```kotlin
package com.spartanlabs.testing.support.base

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.testfixtures.ProjectBuilder
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * An in-memory project with plugins applied by id, in the order given.
 *
 * @param directory an empty directory of the test, which gets the project's own directory and its Gradle user home.
 * @param plugins the plugins' ids.
 * @return the project, not evaluated.
 */
internal fun inMemoryProject(directory: File, vararg plugins: String): Project =
    ProjectBuilder.builder()
        .withProjectDir(directory.resolve("project").apply(File::mkdirs))
        .withGradleUserHomeDir(directory.resolve("home"))
        .build()
        .also { project -> plugins.forEach(project.pluginManager::apply) }

/** The settings the base plugin registered. */
internal val Project.spartanBuild: SpartanBuildExtension
    get() = extensions.getByType(SpartanBuildExtension::class.java)

/**
 * What `check` depends on directly.
 *
 * @return the tasks' names.
 */
internal fun Project.checkDependencies(): Set<String> {
    val check = tasks.getByName("check")
    return check.taskDependencies.getDependencies(check).map { it.name }.toSet()
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/BaseSamples.kt`

What the integration tests' sample builds are made of: the plugin lists, the seam's two calls, the seeded violation and
the build scripts. No sample names a plugin's version.

```kotlin
package com.spartanlabs.testing.support.base

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/** What the sample builds of the integration tests are made of. No sample names a plugin's version. */
internal object BaseSamples {
    /** A Kotlin/JVM module's plugins: the Kotlin plugin, then the base plugin. */
    val KOTLIN_JVM: List<String> = listOf(PluginIds.KOTLIN_JVM, PluginIds.BASE)

    /** A multiplatform module's plugins: the Kotlin plugin, then the base plugin. */
    val KOTLIN_MULTIPLATFORM: List<String> = listOf(PluginIds.KOTLIN_MULTIPLATFORM, PluginIds.BASE)

    /** The call of the target seam a Kotlin/JVM module's plugin makes. */
    //language=kotlin
    val JVM_SEAM: String = """
        |registerTestSetTasks(sourceSets["test"].output.classesDirs, sourceSets["test"].runtimeClasspath)
        |addTestDependencies("testImplementation", "testRuntimeOnly")
        |""".trimMargin()

    /** A suspend function that detekt's rules have nothing against. */
    //language=kotlin
    private val ECHO = """
        |package sample.a
        |
        |import kotlin.coroutines.resume
        |import kotlin.coroutines.suspendCoroutine
        |
        |suspend fun echo(value: Int): Int = suspendCoroutine { it.resume(value) }
        |""".trimMargin()

    /** The seeded violation: `runCatching` around a suspend call also catches the cancellation. */
    //language=kotlin
    private val SWALLOW = """
        |package sample.b
        |
        |import sample.a.echo
        |
        |suspend fun call(value: Int): Result<Int> = runCatching { echo(value) }
        |""".trimMargin()

    /** The same call with the violation gone. */
    //language=kotlin
    private val PASS = """
        |package sample.b
        |
        |import sample.a.echo
        |
        |suspend fun call(value: Int): Int = echo(value)
        |""".trimMargin()

    /**
     * A build script.
     *
     * @param plugins the ids of its `plugins` block, in order.
     * @param body what follows the block.
     * @return the script's text.
     */
    fun script(plugins: List<String>, body: String = ""): String {
        val applied = plugins.joinToString("\n") { """|    id("$it")""" }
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
     * A build script that calls the target seam, with the opt-in and the imports the call needs.
     *
     * @param plugins the ids of its `plugins` block, in order.
     * @param body what follows the block: the settings and the seam's calls.
     * @return the script's text.
     */
    //language=kotlin
    fun seamScript(plugins: List<String>, body: String): String = """
        |@file:OptIn(ExperimentalSpartanBuildApi::class)
        |
        |import com.spartanlabs.build.ExperimentalSpartanBuildApi
        |import com.spartanlabs.build.addTestDependencies
        |import com.spartanlabs.build.registerTestSetTasks
        |
        |""".trimMargin() + script(plugins, body)

    /** The file of the function the violation calls, for a source directory such as `a/src/main/kotlin`. */
    fun SampleProject.withEcho(sourceDirectory: String): SampleProject =
        withFile("$sourceDirectory/sample/a/Echo.kt", ECHO)

    /** The file with the violation, for a source directory such as `b/src/main/kotlin`. */
    fun SampleProject.withViolation(sourceDirectory: String): SampleProject =
        withFile("$sourceDirectory/sample/b/Caller.kt", SWALLOW)

    /** The same file with the violation gone. */
    fun SampleProject.withoutViolation(sourceDirectory: String): SampleProject =
        withFile("$sourceDirectory/sample/b/Caller.kt", PASS)

    /**
     * A test class with one passing test.
     *
     * @param sourceDirectory the test sources' directory, such as `src/test/kotlin`.
     * @param name the class's fully qualified name.
     */
    fun SampleProject.withTest(sourceDirectory: String, name: String): SampleProject =
        withFile(
            "$sourceDirectory/${name.replace('.', '/')}.kt",
            //language=kotlin
            """
            |package ${name.substringBeforeLast('.')}
            |
            |import org.junit.jupiter.api.Test
            |
            |class ${name.substringAfterLast('.')} {
            |    @Test
            |    fun passes() = Unit
            |}
            |""".trimMargin(),
        )
}
```

### Gating set

Four classes, eight tests, no nested build. They read files and the module's own resources and start no build.

| Class | Test | What it asserts |
|---|---|---|
| `BuildVersionsGatingTest` | `the framework version is the version line of gradle properties` | `BuildVersions.FRAMEWORK` equals `version` in `gradle.properties`. |
| `BuildVersionsGatingTest` | `each test dependency is the one its catalog entry names` | The BOM, `kotlin-test-junit5` and logback notations equal the catalog's versions written out; the Jupiter and launcher notations have no version. |
| `PublishedPluginGatingTest` | `the published POM has the module's name and description` | The generated POM names the module `build-base` and holds its description, which the test writes out. |
| `PublishedPluginGatingTest` | `the published POM names detekt at the catalog's version and nothing else` | The generated POM's one dependency is `dev.detekt:dev.detekt.gradle.plugin` at the catalog's version, runtime scope. |
| `PublishedPluginGatingTest` | `the plugin's class path holds detekt at the catalog's version and no logging library` | The injected class path has `detekt-gradle-plugin-<version>.jar` and no file for slf4j, logback, log4j, kotlin-logging or commons-logging. |
| `PublishedPluginGatingTest` | `the plugin's id names its class` | `META-INF/gradle-plugins/io.github.spartanlaboratories.build.base.properties` names `com.spartanlabs.build.BuildBasePlugin`. |
| `DetektBaselineGatingTest` | `the shipped configuration switches on SuspendFunSwallowedCancellation and sets nothing else` | The resource's lines, without comments and blanks, are the three lines of the one rule. |
| `TestSetsGatingTest` | `the set folders under testing are exactly the sets the build script declares` | The folders are `component`, `deterministic`, `gating` and `integration`, and equal the declared sets. |

`BuildVersionsGatingTest`, `PublishedPluginGatingTest` and `DetektBaselineGatingTest` are stage `module`;
`TestSetsGatingTest` is stage `test-sets`.

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt`

The generated constants against the files they come from.

```kotlin
package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.BuildVersions
import com.spartanlabs.testing.support.base.catalogVersion
import com.spartanlabs.testing.support.base.repositoryDirectory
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

/**
 * Gating tests - the generated constants: the framework's version is the version line of `gradle.properties`, and each
 * test dependency is the one its catalog entry names.
 */
class BuildVersionsGatingTest {

    @JUnitTest
    fun `the framework version is the version line of gradle properties`() {
        val properties = Properties().apply { repositoryDirectory.resolve("gradle.properties").reader().use(::load) }

        assertEquals(properties.getProperty("version"), BuildVersions.FRAMEWORK)
    }

    @JUnitTest
    fun `each test dependency is the one its catalog entry names`() {
        val kotlin = catalogVersion("kotlin")

        assertEquals("org.junit:junit-bom:${catalogVersion("junit")}", BuildVersions.JUNIT_BOM)
        assertEquals("org.jetbrains.kotlin:kotlin-test-junit5:$kotlin", BuildVersions.KOTLIN_TEST_JUNIT5)
        assertEquals("ch.qos.logback:logback-classic:${catalogVersion("logback")}", BuildVersions.LOGBACK)
        // The JUnit BOM manages both, so neither names a version.
        assertEquals("org.junit.jupiter:junit-jupiter", BuildVersions.JUNIT_JUPITER)
        assertEquals("org.junit.platform:junit-platform-launcher", BuildVersions.JUNIT_PLATFORM_LAUNCHER)
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt`

What the module hands to a library's build. It reads the generated POM, which `build.gradle.kts` declares as an input,
so Gradle runs the POM's task first.

```kotlin
package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.catalogVersion
import com.spartanlabs.testing.support.base.repositoryDirectory
import com.spartanlabs.testing.support.build.PomFile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - what the module hands to a library's build: its POM has the module's name and description and names
 * detekt at the catalog's version and nothing else, its class path holds that detekt and no logging library, and the
 * plugin's id names its class.
 */
class PublishedPluginGatingTest {

    private val loggingLibraries = listOf("slf4j", "logback", "log4j", "kotlin-logging", "commons-logging")

    private fun properties(resource: String): Properties {
        val stream = checkNotNull(PublishedPluginGatingTest::class.java.getResourceAsStream(resource)) { resource }
        return Properties().apply { stream.use(::load) }
    }

    private fun publishedPom(): PomFile {
        val file = repositoryDirectory.resolve("build-base/build/publications/pluginMaven/pom-default.xml")
        return PomFile.parse(file.toPath()).getOrThrow()
    }

    @JUnitTest
    fun `the published POM has the module's name and description`() {
        val pom = publishedPom()

        assertEquals("build-base", pom.text("name"))
        assertEquals(
            "The base plugin of the Spartan Laboratories build framework: a library's settings, its toolchain, " +
                "detekt with the organization's configuration, and the named test sets.",
            pom.text("description"),
        )
    }

    @JUnitTest
    fun `the published POM names detekt at the catalog's version and nothing else`() {
        val dependencies = publishedPom().dependencies()

        assertEquals(
            listOf(listOf("dev.detekt", "dev.detekt.gradle.plugin", catalogVersion("detekt"), "runtime")),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) },
        )
    }

    @JUnitTest
    fun `the plugin's class path holds detekt at the catalog's version and no logging library`() {
        val files = properties("/plugin-under-test-metadata.properties").getProperty("implementation-classpath")
            .split(File.pathSeparator).map { File(it).name }

        assertTrue("detekt-gradle-plugin-${catalogVersion("detekt")}.jar" in files, files.toString())
        assertEquals(emptyList(), files.filter { file -> loggingLibraries.any { it in file } })
    }

    @JUnitTest
    fun `the plugin's id names its class`() {
        val descriptor = properties("/META-INF/gradle-plugins/${PluginIds.BASE}.properties")

        assertEquals("com.spartanlabs.build.BuildBasePlugin", descriptor.getProperty("implementation-class"))
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/DetektBaselineGatingTest.kt`

The shipped configuration holds its one rule.

```kotlin
package com.spartanlabs.testing.gating.build

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the detekt configuration the module ships: it switches on `SuspendFunSwallowedCancellation` and holds
 * nothing else, so every other rule stays as detekt's default rule set has it.
 */
class DetektBaselineGatingTest {

    @JUnitTest
    fun `the shipped configuration switches on SuspendFunSwallowedCancellation and sets nothing else`() {
        val resource = DetektBaselineGatingTest::class.java.getResource("/META-INF/spartanlabs/detekt-baseline.yml")
        val settings = checkNotNull(resource).readText().lines().filterNot { it.isBlank() || it.startsWith("#") }

        assertEquals(listOf("coroutines:", "  SuspendFunSwallowedCancellation:", "    active: true"), settings)
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt`

The folders of the test sources and the declared sets agree, so no test sits in a set that no task runs.

```kotlin
package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.repositoryDirectory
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
        val module = repositoryDirectory.resolve("build-base")
        val folders = module.resolve("src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
            .filter { it.isDirectory && it.name != "support" }
            .map { it.name }
            .sorted()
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

Five classes, 28 tests (31 as Gradle counts), no nested build. Every test builds an in-memory project with
`ProjectBuilder`.

| Class | Test | What it asserts |
|---|---|---|
| `SpartanBuildExtensionComponentTest` | `the plugin registers its settings as spartanBuild` | The extension named `spartanBuild` is the `SpartanBuildExtension`. |
| `SpartanBuildExtensionComponentTest` | `every setting has its default, and the optional ones are absent` | 11, 21, `"2.5"`, `"2.5"`, `"com.spartanlabs.testing"`; no marker, no suffix, no file. |
| `SpartanBuildExtensionComponentTest` | `the API version follows the language version until it is set` | The API version tracks the language version, then stays at its own value. |
| `SpartanBuildExtensionComponentTest` | `a nested block configures the settings it is named after` | `testSets { }` and `staticAnalysis { }` set their members. |
| `SpartanBuildExtensionComponentTest` | `the library's detekt file is the root's when it exists, also when it is created later` | The convention is absent without the file and the file's path once it exists. |
| `SpartanBuildExtensionComponentTest` | `the toolchain is the setting's, whichever plugin is applied first` | 21 and a set 17 reach Gradle's toolchain with `java-library` applied before or after the base plugin. |
| `SpartanBuildExtensionComponentTest` | `the toolchain of a multiplatform module is the setting's` | 17 set on `spartanBuild` reaches Gradle's toolchain in a module with Kotlin Multiplatform. |
| `SpartanBuildExtensionComponentTest` | `a toolchain set in Gradle's or Kotlin's own block wins over the setting` | Both `languageVersion.set(17)` and `jvmToolchain(17)` give 17. |
| `SpartanBuildExtensionComponentTest` | `the toolchain setting fails when it is set after the toolchain was read` | `IllegalStateException`, with "property 'javaToolchain' is final". |
| `SpartanBuildFrameworkComponentTest` | `the version is read through a getter of a fixed name and type, and no field holds it` | `getVersion` returns `String`, equals `BuildVersions.FRAMEWORK`, and the class's one field is `INSTANCE`. |
| `DetektConventionComponentTest` | `a module without a Kotlin plugin gets no detekt` | With `java-library` and no Kotlin plugin, `dev.detekt` is not applied and `check` depends on `test` alone. |
| `DetektConventionComponentTest` | `detekt comes with the Kotlin plugin, whichever of the two is applied first` | A dynamic test, four cases: JVM and Multiplatform, each in both orders. detekt is applied, builds upon its defaults and has the one file `detekt-baseline.yml`. |
| `DetektConventionComponentTest` | `the library's own file is read after the framework's` | With `config/detekt/detekt.yml` present, the files are `detekt-baseline.yml`, then `detekt.yml`. |
| `DetektConventionComponentTest` | `a module below the root reads the root's file` | In a module whose parent is the root, with `config/detekt/detekt.yml` at the root, the files are `detekt-baseline.yml`, then `detekt.yml`. |
| `DetektConventionComponentTest` | `a file the settings name takes the place of the root's` | With the root's file present, the files are `detekt-baseline.yml`, then the named one. |
| `DetektConventionComponentTest` | `detekt's default configuration is written to a file of its own, which no analysis reads` | `detektGenerateConfig` writes to `build/spartan-build/detekt-defaults.yml`, and the files detekt reads are `detekt-baseline.yml` alone. |
| `DetektConventionComponentTest` | `the analysis of each JVM compilation is on check, one added later included` | `check` depends on `detekt`, `detektMain`, `detektTest` and, for a source set added later, `detektFixtures`. |
| `DetektConventionComponentTest` | `a multiplatform module has the analysis of its JVM compilations on check, and none of the others` | With `jvm`, `js` and `linuxX64`: `detekt`, `detektMainJvm` and `detektTestJvm`. |
| `WriteDetektBaselineConfigComponentTest` | `the task writes the shipped configuration to the build directory, over an earlier file` | `write()` replaces a longer earlier file with the resource's text, at `build/spartan-build/detekt-baseline.yml`. |
| `TargetSeamComponentTest` | `each set has a task that runs its package of the given classes on the given class path` | For each of the seven: group `verification`, a description, the filter `com.spartanlabs.testing.<set>.*`, the given classes and class path, the JUnit Platform. |
| `TargetSeamComponentTest` | `the package settings move every set's package` | With a root and a suffix set, each filter is `<root>.<set>.<suffix>.*`. |
| `TargetSeamComponentTest` | `a set with no tests passes, and no set is on check` | No set fails on no matching tests; `check` depends on `test` alone. |
| `TargetSeamComponentTest` | `a second call fails on the first task's name` | `InvalidUserDataException`, "Cannot add task 'gatingTest' as a task with that name already exists." |
| `TargetSeamComponentTest` | `a package setting that is no package name fails when a set's task is created` | `GradleException` whose cause is an `InvalidUserDataException` naming `spartanBuild.testSets.packageSuffix`. |
| `TargetSeamComponentTest` | `a package setting changed after a set's task read it fails` | `IllegalStateException` for both package settings. |
| `TargetSeamComponentTest` | `the set tasks need the base plugin` | `UnknownDomainObjectException` without the plugin. |
| `TargetSeamComponentTest` | `the test dependencies are in the configurations named, and every test task runs on the JUnit Platform` | The three and the two notations of `BuildVersions` in the two configurations; `test` and a task registered later use the JUnit Platform. |
| `TargetSeamComponentTest` | `an unknown configuration fails by its name` | `UnknownDomainObjectException`, "Configuration with name 'nope' not found." |

`SpartanBuildExtensionComponentTest` and `SpartanBuildFrameworkComponentTest` are stage `module`;
`DetektConventionComponentTest` and `WriteDetektBaselineConfigComponentTest` are stage `detekt`, but for the module
below the root and detekt's default configuration, which are stage `detekt-defaults`; `TargetSeamComponentTest` is stage
`test-sets`.

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt`

The settings and the toolchain convention on an in-memory project.

```kotlin
package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.inMemoryProject
import com.spartanlabs.testing.support.base.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.jvm.toolchain.JavaLanguageVersion
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNull
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the settings and the toolchain convention on an in-memory project: the extension's name, each
 * default, the settings that have none, the API version that follows the language version, the nested blocks, and the
 * toolchain that follows its setting, in a multiplatform module too, until a script sets Gradle's or Kotlin's own.
 */
class SpartanBuildExtensionComponentTest {

    @TempDir lateinit var directory: File

    private fun Project.toolchain(): Int =
        extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion.get().asInt()

    @JUnitTest
    fun `the plugin registers its settings as spartanBuild`() {
        val project = inMemoryProject(directory, PluginIds.BASE)

        assertSame(project.spartanBuild, project.extensions.getByName("spartanBuild"))
    }

    @JUnitTest
    fun `every setting has its default, and the optional ones are absent`() {
        val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild

        assertEquals(11, settings.javaFloor.get())
        assertEquals(21, settings.javaToolchain.get())
        assertEquals("2.5", settings.kotlinLanguageVersion.get())
        assertEquals("2.5", settings.kotlinApiVersion.get())
        assertEquals("com.spartanlabs.testing", settings.testSets.packageRoot.get())
        assertNull(settings.experimentalMarker.orNull)
        assertNull(settings.testSets.packageSuffix.orNull)
        assertNull(settings.staticAnalysis.configFile.orNull)
    }

    @JUnitTest
    fun `the API version follows the language version until it is set`() {
        val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild

        settings.kotlinLanguageVersion.set("2.4")
        assertEquals("2.4", settings.kotlinApiVersion.get())

        settings.kotlinApiVersion.set("2.3")
        assertEquals("2.3", settings.kotlinApiVersion.get())
        assertEquals("2.4", settings.kotlinLanguageVersion.get())
    }

    @JUnitTest
    fun `a nested block configures the settings it is named after`() {
        val project = inMemoryProject(directory, PluginIds.BASE)
        val settings = project.spartanBuild
        val file = project.layout.projectDirectory.file("own.yml")

        settings.testSets { it.packageSuffix.set("example") }
        settings.staticAnalysis { it.configFile.set(file) }

        assertEquals("example", settings.testSets.packageSuffix.get())
        assertEquals(file, settings.staticAnalysis.configFile.get())
    }

    @JUnitTest
    fun `the library's detekt file is the root's when it exists, also when it is created later`() {
        val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild.staticAnalysis
        val file = directory.resolve("project/config/detekt/detekt.yml")

        assertNull(settings.configFile.orNull)

        file.parentFile.mkdirs()
        file.writeText("")
        assertEquals(file.canonicalFile, settings.configFile.get().asFile.canonicalFile)
    }

    @JUnitTest
    fun `the toolchain is the setting's, whichever plugin is applied first`() {
        val baseFirst = inMemoryProject(directory.resolve("a"), PluginIds.BASE, "java-library")
        val baseLast = inMemoryProject(directory.resolve("b"), "java-library", PluginIds.BASE)
        baseLast.spartanBuild.javaToolchain.set(17)

        assertEquals(21, baseFirst.toolchain())
        assertEquals(17, baseLast.toolchain())
    }

    @JUnitTest
    fun `the toolchain of a multiplatform module is the setting's`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM)

        project.spartanBuild.javaToolchain.set(17)

        assertEquals(17, project.toolchain())
    }

    @JUnitTest
    fun `a toolchain set in Gradle's or Kotlin's own block wins over the setting`() {
        val gradle = inMemoryProject(directory.resolve("a"), PluginIds.BASE, "java-library")
        val kotlin = inMemoryProject(directory.resolve("b"), PluginIds.BASE, PluginIds.KOTLIN_JVM)

        gradle.extensions.getByType(JavaPluginExtension::class.java).toolchain.languageVersion
            .set(JavaLanguageVersion.of(17))
        kotlin.extensions.getByType(KotlinJvmProjectExtension::class.java).jvmToolchain(17)

        assertEquals(17, gradle.toolchain())
        assertEquals(17, kotlin.toolchain())
    }

    @JUnitTest
    fun `the toolchain setting fails when it is set after the toolchain was read`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")
        project.toolchain()

        val failure = assertFailsWith<IllegalStateException> { project.spartanBuild.javaToolchain.set(17) }

        assertTrue("property 'javaToolchain' is final" in failure.message.orEmpty(), failure.message)
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildFrameworkComponentTest.kt`

Writes out the name and type of the getter the API dump does not guard.

```kotlin
@file:OptIn(ExperimentalSpartanBuildApi::class)

package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.BuildVersions
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.SpartanBuildFramework
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the framework's version as a plugin of another release reads it: through a getter whose name and
 * type never change, and from no field, whose value a compiler could copy into the caller. The API dump leaves this
 * class out, so the names are written out here.
 */
class SpartanBuildFrameworkComponentTest {

    @JUnitTest
    fun `the version is read through a getter of a fixed name and type, and no field holds it`() {
        val type = Class.forName("com.spartanlabs.build.SpartanBuildFramework")
        val version = type.getMethod("getVersion")

        assertEquals(String::class.java, version.returnType)
        assertEquals(BuildVersions.FRAMEWORK, version.invoke(SpartanBuildFramework))
        assertEquals(listOf("INSTANCE"), type.declaredFields.map { it.name })
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt`

detekt in either order of the plugins and for each kind of compilation, the configuration files it reads and the one its
own task writes. The dynamic test runs four cases, each in a directory of its own.

```kotlin
package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.checkDependencies
import com.spartanlabs.testing.support.base.inMemoryProject
import com.spartanlabs.testing.support.base.spartanBuild
//endregion

//region 2. Intended Function
import dev.detekt.gradle.DetektGenerateConfigTask
import dev.detekt.gradle.extensions.DetektExtension
import org.gradle.api.Project
import org.gradle.api.tasks.SourceSetContainer
import org.gradle.testfixtures.ProjectBuilder
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.DynamicTest
import org.junit.jupiter.api.TestFactory
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - detekt on an in-memory project: it comes with the Kotlin plugin and not without it, in either order
 * of the plugins, builds upon its default rule set, reads the framework's configuration first and the library's last,
 * the root's file, in a module below the root too, or the one the settings name in its place, has the analysis of each
 * JVM compilation on `check`, and writes its own default configuration to a file that no analysis reads.
 */
class DetektConventionComponentTest {

    @TempDir lateinit var directory: File

    private fun Project.configFiles(): List<String> =
        extensions.getByType(DetektExtension::class.java).config.files.map { it.name }

    private fun Project.analyses(): Set<String> = checkDependencies().filter { it.startsWith("detekt") }.toSet()

    @JUnitTest
    fun `a module without a Kotlin plugin gets no detekt`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")

        assertFalse(project.pluginManager.hasPlugin(PluginIds.DETEKT))
        assertEquals(setOf("test"), project.checkDependencies())
    }

    @TestFactory
    fun `detekt comes with the Kotlin plugin, whichever of the two is applied first`(): List<DynamicTest> =
        listOf(
            listOf(PluginIds.BASE, PluginIds.KOTLIN_JVM),
            listOf(PluginIds.KOTLIN_JVM, PluginIds.BASE),
            listOf(PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM),
            listOf(PluginIds.KOTLIN_MULTIPLATFORM, PluginIds.BASE),
        ).mapIndexed { index, plugins ->
            DynamicTest.dynamicTest(plugins.joinToString(", then ")) {
                val project = inMemoryProject(directory.resolve("$index"), *plugins.toTypedArray())

                assertTrue(project.pluginManager.hasPlugin(PluginIds.DETEKT))
                assertTrue(project.extensions.getByType(DetektExtension::class.java).buildUponDefaultConfig.get())
                assertEquals(listOf("detekt-baseline.yml"), project.configFiles())
            }
        }

    @JUnitTest
    fun `the library's own file is read after the framework's`() {
        directory.resolve("project/config/detekt").mkdirs()
        directory.resolve("project/config/detekt/detekt.yml").writeText("")
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_JVM)

        assertEquals(listOf("detekt-baseline.yml", "detekt.yml"), project.configFiles())
    }

    @JUnitTest
    fun `a module below the root reads the root's file`() {
        directory.resolve("project/config/detekt").mkdirs()
        directory.resolve("project/config/detekt/detekt.yml").writeText("")
        val module = ProjectBuilder.builder().withName("module").withParent(inMemoryProject(directory))
            .withProjectDir(directory.resolve("project/module").apply(File::mkdirs)).build()

        listOf(PluginIds.BASE, PluginIds.KOTLIN_JVM).forEach(module.pluginManager::apply)

        assertEquals(listOf("detekt-baseline.yml", "detekt.yml"), module.configFiles())
    }

    @JUnitTest
    fun `a file the settings name takes the place of the root's`() {
        directory.resolve("project/config/detekt").mkdirs()
        directory.resolve("project/config/detekt/detekt.yml").writeText("")
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_JVM)

        project.spartanBuild.staticAnalysis.configFile.set(project.layout.projectDirectory.file("own.yml"))

        assertEquals(listOf("detekt-baseline.yml", "own.yml"), project.configFiles())
    }

    @JUnitTest
    fun `detekt's default configuration is written to a file of its own, which no analysis reads`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_JVM)

        val written = project.tasks.named("detektGenerateConfig", DetektGenerateConfigTask::class.java).get().configFile

        assertEquals(project.layout.buildDirectory.file("spartan-build/detekt-defaults.yml").get(), written.get())
        assertEquals(listOf("detekt-baseline.yml"), project.configFiles())
    }

    @JUnitTest
    fun `the analysis of each JVM compilation is on check, one added later included`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.BASE)

        project.extensions.getByType(SourceSetContainer::class.java).create("fixtures")

        assertEquals(setOf("detekt", "detektMain", "detektTest", "detektFixtures"), project.analyses())
    }

    @JUnitTest
    fun `a multiplatform module has the analysis of its JVM compilations on check, and none of the others`() {
        val project = inMemoryProject(directory, PluginIds.BASE, PluginIds.KOTLIN_MULTIPLATFORM)

        with(project.extensions.getByType(KotlinMultiplatformExtension::class.java)) {
            jvm()
            js { nodejs() }
            linuxX64()
        }

        assertEquals(setOf("detekt", "detektMainJvm", "detektTestJvm"), project.analyses())
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt`

The task called directly, over a file that is already there.

```kotlin
package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.WriteDetektBaselineConfig
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.inMemoryProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the task that writes the framework's detekt configuration: it writes the configuration the module
 * ships to the build directory, over a file that is there.
 */
class WriteDetektBaselineConfigComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the task writes the shipped configuration to the build directory, over an earlier file`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.BASE)
        val task = project.tasks.named("writeDetektBaselineConfig", WriteDetektBaselineConfig::class.java).get()
        val file = directory.resolve("project/build/spartan-build/detekt-baseline.yml")
        val shipped = WriteDetektBaselineConfig::class.java.getResource("/META-INF/spartanlabs/detekt-baseline.yml")
        file.parentFile.mkdirs()
        file.writeText("an earlier and longer text than the configuration's\n".repeat(10))

        task.write()

        assertEquals(file.canonicalFile, task.configFile.get().asFile.canonicalFile)
        assertEquals(checkNotNull(shipped).readText(), file.readText())
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt`

The seam: both functions, their results and each of their failures.

```kotlin
@file:OptIn(ExperimentalSpartanBuildApi::class)

package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.BuildVersions
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.addTestDependencies
import com.spartanlabs.build.registerTestSetTasks
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.checkDependencies
import com.spartanlabs.testing.support.base.inMemoryProject
import com.spartanlabs.testing.support.base.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.UnknownDomainObjectException
import org.gradle.api.tasks.testing.Test
import org.gradle.api.tasks.testing.junitplatform.JUnitPlatformOptions
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the target seam on an in-memory project: the seven set tasks with their classes, class path, filter
 * and platform, none of them on `check`; the test dependencies in the configurations named; and the failures of a
 * second call, a package setting that is no package name or comes too late, an unknown configuration and a project
 * without the base plugin.
 */
class TargetSeamComponentTest {

    @TempDir lateinit var directory: File

    private val sets = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    // Not Kotlin's `apply`: Project has a member of that name, which wins.
    private fun projectWithSets(): Project =
        inMemoryProject(directory, PluginIds.BASE, "java-library").also { project ->
            project.registerTestSetTasks(project.files("classes"), project.files("classes", "library.jar"))
        }

    private fun Project.testTask(name: String): Test = tasks.named(name, Test::class.java).get()

    private fun Project.declared(configuration: String): List<String> =
        configurations.getByName(configuration).dependencies
            .map { listOfNotNull(it.group, it.name, it.version).joinToString(":") }

    @JUnitTest
    fun `each set has a task that runs its package of the given classes on the given class path`() {
        val project = projectWithSets()

        sets.forEach { set ->
            val task = project.testTask("${set}Test")
            assertEquals("verification", task.group, set)
            assertTrue(task.description.orEmpty().isNotBlank(), set)
            assertEquals(setOf("com.spartanlabs.testing.$set.*"), task.filter.includePatterns, set)
            assertEquals(listOf("classes"), task.testClassesDirs.files.map { it.name }, set)
            assertEquals(listOf("classes", "library.jar"), task.classpath.files.map { it.name }, set)
            assertIs<JUnitPlatformOptions>(task.options, set)
        }
    }

    @JUnitTest
    fun `the package settings move every set's package`() {
        val project = projectWithSets()

        project.spartanBuild.testSets.packageRoot.set("com.example.testing")
        project.spartanBuild.testSets.packageSuffix.set("library")

        sets.forEach { set ->
            val filter = project.testTask("${set}Test").filter
            assertEquals(setOf("com.example.testing.$set.library.*"), filter.includePatterns, set)
        }
    }

    @JUnitTest
    fun `a set with no tests passes, and no set is on check`() {
        val project = projectWithSets()

        sets.forEach { set -> assertFalse(project.testTask("${set}Test").filter.isFailOnNoMatchingTests, set) }
        assertEquals(setOf("test"), project.checkDependencies())
    }

    @JUnitTest
    fun `a second call fails on the first task's name`() {
        val project = projectWithSets()

        val failure = assertFailsWith<InvalidUserDataException> {
            project.registerTestSetTasks(project.files(), project.files())
        }

        assertEquals("Cannot add task 'gatingTest' as a task with that name already exists.", failure.message)
    }

    @JUnitTest
    fun `a package setting that is no package name fails when a set's task is created`() {
        val project = projectWithSets()
        project.spartanBuild.testSets.packageSuffix.set("a b")

        val cause = assertFailsWith<GradleException> { project.testTask("gatingTest") }.cause

        assertIs<InvalidUserDataException>(cause)
        assertTrue("spartanBuild.testSets.packageSuffix is not a package name: 'a b'." in cause.message.orEmpty())
    }

    @JUnitTest
    fun `a package setting changed after a set's task read it fails`() {
        val project = projectWithSets()
        project.testTask("gatingTest")

        listOf(project.spartanBuild.testSets.packageRoot, project.spartanBuild.testSets.packageSuffix).forEach {
            assertFailsWith<IllegalStateException> { it.set("com.example.testing") }
        }
    }

    @JUnitTest
    fun `the set tasks need the base plugin`() {
        val project = inMemoryProject(directory, "java-library")

        assertFailsWith<UnknownDomainObjectException> { project.registerTestSetTasks(project.files(), project.files()) }
    }

    @JUnitTest
    fun `the test dependencies are in the configurations named, and every test task runs on the JUnit Platform`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")

        project.addTestDependencies("testImplementation", "testRuntimeOnly")

        with(BuildVersions) {
            assertEquals(listOf(JUNIT_BOM, JUNIT_JUPITER, KOTLIN_TEST_JUNIT5), project.declared("testImplementation"))
            assertEquals(listOf(JUNIT_PLATFORM_LAUNCHER, LOGBACK), project.declared("testRuntimeOnly"))
        }
        project.tasks.register("later", Test::class.java)
        listOf("test", "later").forEach { assertIs<JUnitPlatformOptions>(project.testTask(it).options, it) }
    }

    @JUnitTest
    fun `an unknown configuration fails by its name`() {
        val project = inMemoryProject(directory, PluginIds.BASE, "java-library")

        val failure = assertFailsWith<UnknownDomainObjectException> {
            project.addTestDependencies("nope", "testRuntimeOnly")
        }

        assertEquals("Configuration with name 'nope' not found.", failure.message)
    }
}
```

### Deterministic set

One class, four tests (ten as Gradle counts, the parameterized one running its seven values), no nested build.

| Class | Test | What it asserts |
|---|---|---|
| `TestSetDeterministicTest` | `the seven sets have the organization's ids, and each task is named after its set` | The ids in order, and `<id>Test`. |
| `TestSetDeterministicTest` | `each set has its description` | The seven descriptions, written out. |
| `TestSetDeterministicTest` | `a set's filter is the root, the set and the suffix, with everything below` | `com.spartanlabs.testing.gating.*` and `example.e2e.library.core.*`. |
| `TestSetDeterministicTest` | `a value that is no package name fails and the failure names its setting` | A parameterized test over seven values (`""`, `"com.example."`, `".com"`, `"com..example"`, `"com.example.*"`, `"com example"`, `"1com"`): an `InvalidUserDataException` for the root and for the suffix, with the message naming the setting. |

#### `build-base/src/test/kotlin/com/spartanlabs/testing/deterministic/build/TestSetDeterministicTest.kt`

The sets, with their descriptions, and the pattern as pure functions, with the seven values that must fail.

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.TestSet
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.gradle.api.InvalidUserDataException
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the named test sets: their ids, task names and descriptions, the filter of each from the
 * package settings, and the failure that names a setting whose value is no package name.
 */
class TestSetDeterministicTest {

    @JUnitTest
    fun `the seven sets have the organization's ids, and each task is named after its set`() {
        val ids = listOf("gating", "component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

        assertEquals(ids, TestSet.entries.map { it.id })
        assertEquals(ids.map { "${it}Test" }, TestSet.entries.map { it.taskName })
    }

    @JUnitTest
    fun `each set has its description`() {
        assertEquals(
            listOf(
                "Local development gating / pre-commit validation tests.",
                "Isolated component behaviour / business-logic tests.",
                "Integration and external-interface tests.",
                "Deterministic input-to-output tests.",
                "End-to-end system integration tests.",
                "Non-functional validation tests.",
                "User-acceptance and exploratory evaluation (manual; mostly disabled).",
            ),
            TestSet.entries.map { it.description },
        )
    }

    @JUnitTest
    fun `a set's filter is the root, the set and the suffix, with everything below`() {
        val withoutSuffix = TestSet.GATING.packagePattern("com.spartanlabs.testing", null)
        val withSuffix = TestSet.E2E.packagePattern("example", "library.core")

        assertEquals("com.spartanlabs.testing.gating.*", withoutSuffix.getOrThrow())
        assertEquals("example.e2e.library.core.*", withSuffix.getOrThrow())
    }

    @ParameterizedTest
    @ValueSource(strings = ["", "com.example.", ".com", "com..example", "com.example.*", "com example", "1com"])
    fun `a value that is no package name fails and the failure names its setting`(value: String) {
        val root = TestSet.GATING.packagePattern(value, null).exceptionOrNull()
        val suffix = TestSet.GATING.packagePattern("com.example", value).exceptionOrNull()

        assertIs<InvalidUserDataException>(root)
        assertIs<InvalidUserDataException>(suffix)
        assertEquals(message("packageRoot", value), root.message)
        assertEquals(message("packageSuffix", value), suffix.message)
    }

    private fun message(setting: String, value: String): String =
        "spartanBuild.testSets.$setting is not a package name: '$value'. It takes names separated by single dots, " +
            "such as 'com.example.testing'."
}
```

### Integration set

Seven classes, 19 tests (21 as Gradle counts), 22 nested builds, all with `PluginSource.Injected`: the first nested
builds of the repository that take a module's own plugin. They run through `./gradlew :build-base:integrationTest`, not
on `check`, and take about 50 seconds with the TestKit home filled (42 to 57 seconds of test time in a trial run). The
four whose tests read the same builds run them once, in `@BeforeAll` with `@TestInstance(PER_CLASS)`.

| Class | Test | Nested builds | What it asserts |
|---|---|---|---|
| `StaticAnalysisIntegrationTest` | `the plain detekt task has no classpath and finds nothing` | 3 for the class: `detekt`, then `check --continue` with the violation, then `check --continue` without it | `:b:detekt` succeeds on the seeded violation. |
| `StaticAnalysisIntegrationTest` | `check fails at the analysis of the compilation alone, on the swallowed cancellation alone` | | Only `:b:detektMain` fails, with `[SuspendFunSwallowedCancellation]` and "Analysis failed with 1 issues." The violation is in module `b`, the suspend function in module `a`. |
| `StaticAnalysisIntegrationTest` | `check passes once the violation is gone, from the reused configuration cache` | | `:b:detektMain` succeeds and "Configuration cache entry reused." |
| `DetektLayeringIntegrationTest` | `a module below the root reads the root's file last, so a rule it switches off is off` | 6 for the class, in a library whose one module, below the root, holds the violation | With the root's file switching the rule off, `:module:detektMain` succeeds. |
| `DetektLayeringIntegrationTest` | `the framework's configuration holds where the root's file says nothing, and without the file` | | With a file that overrides another rule, and with no file, the rule's finding is in the output. |
| `DetektLayeringIntegrationTest` | `the framework's configuration is written again after clean, from the reused configuration cache` | | After `clean`, "Configuration cache entry reused.", `:module:writeDetektBaselineConfig` succeeds and the finding is back. |
| `DetektLayeringIntegrationTest` | `detekt's default configuration is written beside an analysis and switches no rule off` | | In the two builds without a file at the root, one of them after `clean`, `:module:detektGenerateConfig` succeeds beside `detektMain`, and the rule's finding is in the output. |
| `DetektLayeringIntegrationTest` | `a file that a setting names and that does not exist fails the build by its path` | | `path ".*missing.yml" does not exist.` |
| `ModuleWithoutKotlinIntegrationTest` | `the plugin applies beside a plugin that brings no Kotlin, and adds no detekt task` | 3, one per value (`base`, `java-library`, `version-catalog`) | With the Kotlin Gradle plugin's files taken out of the injected class path, which the test checks first, `tasks --all` succeeds and its output holds no "detekt". |
| `MultiplatformIntegrationTest` | `a set's task runs the JVM target's tests of the set alone` | 2 for the class: `gatingTest`, then `check --continue` | `:gatingTest` succeeds and runs `SampleGatingTest` alone, of the two test classes in the sample's `jvmTest`. |
| `MultiplatformIntegrationTest` | `check fails at the JVM compilation's analysis on a violation in the common code` | | Only `:detektMainJvm` fails, with the rule in the output. |
| `TestSetSelectionIntegrationTest` | `a set's task runs the classes below its package and suffix and no other` | 1 for the class: `gatingTest componentTest e2eTest test`, with the suffix `library` | `gatingTest` runs the gating class and `componentTest` the one in the deeper package; the class under another suffix runs in neither. |
| `TestSetSelectionIntegrationTest` | `a set with no tests passes` | | `:e2eTest` succeeds. |
| `TestSetSelectionIntegrationTest` | `test runs every class` | | `test` runs all three classes. |
| `BuildScriptIntegrationTest` | `a script sets every setting through the accessor, and the plugin says what it did at info level` | 1 | Every setting is written in the Kotlin DSL; the gating filter and the floor read back; the five info lines of [7](#7-logging-events) are in the output. |
| `BuildScriptIntegrationTest` | `a setting of the outer block does not compile in a nested one` | 1 | `javaFloor` in `testSets { }` and in `staticAnalysis { }` each fails to compile, with "'val javaFloor: Property<Int>' cannot be called in this context". |
| `BuildScriptIntegrationTest` | `a call of the target seam does not compile without the opt-in` | 1 | The build fails with the marker's message. |
| `BuildScriptIntegrationTest` | `a package root that is no package name fails a set's task and no other` | 2: `gatingTest` fails, `check` passes | The failure names `spartanBuild.testSets.packageRoot` and `'com.example.'`. |
| `BuildFeaturesIntegrationTest` | `the plugin works with isolated projects, and the configuration cache is reused` | 2, a library of two modules with detekt and the set tasks | The first run stores the entry with isolated projects on and no "problem"; the second reuses it. |

Stage `detekt` writes the first three classes of the table, stage `test-sets` the other four. Stage `detekt-defaults`
gives the library of `DetektLayeringIntegrationTest` its module below the root, runs `detektGenerateConfig` in two of
its builds and adds the test on detekt's default configuration. It adds no nested build.

#### `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/StaticAnalysisIntegrationTest.kt`

The seeded violation: module `b` swallows the cancellation of a suspend function of module `a`. It settles A2 and, by
running the Kotlin plugin 2.5.0 in a nested build, A7.

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withEcho
import com.spartanlabs.testing.support.base.BaseSamples.withViolation
import com.spartanlabs.testing.support.base.BaseSamples.withoutViolation
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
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
 * Integration tests - the seeded violation: a library whose module `b` swallows the cancellation of a suspend function
 * of module `a` fails `check` at the analysis of `b`'s compilation, and passes once the violation is gone.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class StaticAnalysisIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var plain: BuildResult
    private lateinit var seeded: BuildResult
    private lateinit var corrected: BuildResult

    @BeforeAll
    fun checkTheLibraryWithAndWithoutTheViolation() {
        workspace = ProjectWorkspace.create("sa").getOrThrow()
        val modules = mapOf(
            "a" to BaseSamples.script(BaseSamples.KOTLIN_JVM),
            "b" to BaseSamples.script(BaseSamples.KOTLIN_JVM, """dependencies { implementation(project(":a")) }"""),
        )
        workspace.write(
            SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
                .withEcho("a/src/main/kotlin").withViolation("b/src/main/kotlin"),
        ).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        plain = build.build("detekt")
        seeded = build.buildAndFail("check", "--continue")
        workspace.write(SampleProject.EMPTY.withoutViolation("b/src/main/kotlin")).getOrThrow()
        corrected = build.build("check", "--continue")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the plain detekt task has no classpath and finds nothing`() {
        assertEquals(TaskOutcome.SUCCESS, plain.task(":b:detekt")?.outcome)
    }

    @JUnitTest
    fun `check fails at the analysis of the compilation alone, on the swallowed cancellation alone`() {
        assertEquals(listOf(":b:detektMain"), seeded.tasks(TaskOutcome.FAILED).map { it.path })
        assertTrue("[SuspendFunSwallowedCancellation]" in seeded.output, seeded.output)
        assertTrue("Analysis failed with 1 issues." in seeded.output, seeded.output)
    }

    @JUnitTest
    fun `check passes once the violation is gone, from the reused configuration cache`() {
        assertEquals(TaskOutcome.SUCCESS, corrected.task(":b:detektMain")?.outcome)
        assertTrue("Configuration cache entry reused." in corrected.output, corrected.output)
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/DetektLayeringIntegrationTest.kt`

The layering of the library's file over the framework's, in a module below the root, with `clean` and a reused
configuration cache in between. Two of the builds run detekt's own configuration task beside the analysis. The builds
run once, in `@BeforeAll`, and the tests read their results.

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withEcho
import com.spartanlabs.testing.support.base.BaseSamples.withViolation
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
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
 * Integration tests - the library's detekt configuration over the framework's, on a library whose one module, below the
 * root, holds the seeded violation: a file at the root that switches the rule off lets the analysis pass, one that sets
 * another rule does not, and without the file the framework's configuration holds again, `clean` and a reused
 * configuration cache included, also after detekt has written its own default configuration, where the rule is off; a
 * file that a setting names and that does not exist fails the build.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DetektLayeringIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var switchedOff: BuildResult
    private lateinit var otherRule: BuildResult
    private lateinit var withoutFile: BuildResult
    private lateinit var cleaned: BuildResult
    private lateinit var missingFile: BuildResult

    @BeforeAll
    fun analyseTheLibraryUnderEachConfiguration() {
        workspace = ProjectWorkspace.create("dl").getOrThrow()
        val script = BaseSamples.script(BaseSamples.KOTLIN_JVM)
        workspace.write(
            SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("module" to script))
                .withEcho("module/src/main/kotlin").withViolation("module/src/main/kotlin")
                .withFile(ROOT_FILE, switchOff("coroutines", "SuspendFunSwallowedCancellation")),
        ).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        switchedOff = build.build("detektMain")
        workspace.write(SampleProject.EMPTY.withFile(ROOT_FILE, switchOff("style", "MagicNumber"))).getOrThrow()
        otherRule = build.buildAndFail("detektMain")
        Files.delete(workspace.resolve(ROOT_FILE))
        withoutFile = build.buildAndFail("detektGenerateConfig", "detektMain")
        build.build("clean")
        cleaned = build.buildAndFail("detektGenerateConfig", "detektMain")

        val naming = BaseSamples.script(
            BaseSamples.KOTLIN_JVM,
            """spartanBuild { staticAnalysis { configFile = file("missing.yml") } }""",
        )
        workspace.write(SampleProject.EMPTY.withFile("module/build.gradle.kts", naming)).getOrThrow()
        missingFile = build.buildAndFail("detektMain")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `a module below the root reads the root's file last, so a rule it switches off is off`() {
        assertEquals(TaskOutcome.SUCCESS, switchedOff.task(":module:detektMain")?.outcome)
    }

    @JUnitTest
    fun `the framework's configuration holds where the root's file says nothing, and without the file`() {
        listOf(otherRule, withoutFile).forEach { result ->
            assertTrue("[SuspendFunSwallowedCancellation]" in result.output, result.output)
        }
    }

    @JUnitTest
    fun `the framework's configuration is written again after clean, from the reused configuration cache`() {
        assertTrue("Configuration cache entry reused." in cleaned.output, cleaned.output)
        assertEquals(TaskOutcome.SUCCESS, cleaned.task(":module:writeDetektBaselineConfig")?.outcome)
        assertTrue("[SuspendFunSwallowedCancellation]" in cleaned.output, cleaned.output)
    }

    @JUnitTest
    fun `detekt's default configuration is written beside an analysis and switches no rule off`() {
        listOf(withoutFile, cleaned).forEach { result ->
            assertEquals(TaskOutcome.SUCCESS, result.task(":module:detektGenerateConfig")?.outcome)
            assertTrue("[SuspendFunSwallowedCancellation]" in result.output, result.output)
        }
    }

    @JUnitTest
    fun `a file that a setting names and that does not exist fails the build by its path`() {
        //language=RegExp
        val message = Regex("""path ".*missing\.yml" does not exist\.""")

        assertTrue(message.containsMatchIn(missingFile.output), missingFile.output)
    }

    private companion object {
        const val ROOT_FILE = "config/detekt/detekt.yml"

        //language=yaml
        fun switchOff(ruleSet: String, rule: String): String = """
            |$ruleSet:
            |  $rule:
            |    active: false
            |""".trimMargin()
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/ModuleWithoutKotlinIntegrationTest.kt`

The base plugin where no Kotlin Gradle plugin is on the class path at all, for three kinds of module. This is what the
publishing plugin meets on a version catalog.

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
//endregion

/**
 * Integration tests - the base plugin in a build that has no Kotlin Gradle plugin at all, as a version-catalog module
 * or a plugin that brings no Kotlin target gives it: it applies, and adds no detekt task.
 */
class ModuleWithoutKotlinIntegrationTest {

    private val injectedClasspath: List<File>
        get() {
            val stream = javaClass.classLoader.getResourceAsStream("plugin-under-test-metadata.properties")
            val metadata = Properties().apply { checkNotNull(stream).use(::load) }
            return metadata.getProperty("implementation-classpath").split(File.pathSeparator).map(::File)
        }

    // The injected class path with the Kotlin Gradle plugin's files taken out.
    private fun classpathWithoutKotlin(): List<File> {
        val injected = injectedClasspath
        val remaining = injected.filterNot { "org.jetbrains.kotlin" in it.path }
        assertTrue(remaining.size < injected.size, "nothing was taken out of $injected")
        assertEquals(emptyList(), remaining.map { it.name }.filter { it.startsWith("kotlin-gradle-plugin") })
        return remaining
    }

    @ParameterizedTest
    @ValueSource(strings = ["base", "java-library", "version-catalog"])
    fun `the plugin applies beside a plugin that brings no Kotlin, and adds no detekt task`(plugin: String) {
        val script = BaseSamples.script(listOf(plugin, PluginIds.BASE), "spartanBuild { javaFloor = 17 }")

        val output = ProjectWorkspace.create("nk").getOrThrow().use { workspace ->
            workspace.write(SampleProject.singleProject(PluginSource.Injected, "sample", script)).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).runner("tasks", "--all")
                .withPluginClasspath(classpathWithoutKotlin()).build().output
        }

        assertTrue("BUILD SUCCESSFUL" in output, output)
        assertFalse("detekt" in output.lowercase(), output)
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/MultiplatformIntegrationTest.kt`

The base plugin beside Kotlin Multiplatform, with the seam called for the JVM target's `jvmTest` compilation.

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withEcho
import com.spartanlabs.testing.support.base.BaseSamples.withTest
import com.spartanlabs.testing.support.base.BaseSamples.withViolation
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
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

/** Integration tests - the base plugin beside Kotlin Multiplatform. */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class MultiplatformIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var tested: BuildResult
    private lateinit var checked: BuildResult

    @BeforeAll
    fun testAndCheckTheLibrary() {
        workspace = ProjectWorkspace.create("mp").getOrThrow()
        //language=kotlin
        val seam = """
            |kotlin { jvm() }
            |
            |val jvmTest = kotlin.targets["jvm"].compilations["test"]
            |registerTestSetTasks(
            |    jvmTest.output.classesDirs,
            |    files(jvmTest.output.allOutputs, jvmTest.runtimeDependencyFiles),
            |)
            |addTestDependencies("jvmTestImplementation", "jvmTestRuntimeOnly")
            |""".trimMargin()
        val script = BaseSamples.seamScript(BaseSamples.KOTLIN_MULTIPLATFORM, seam)
        workspace.write(
            SampleProject.singleProject(PluginSource.Injected, "sample", script)
                .withEcho("src/commonMain/kotlin").withViolation("src/commonMain/kotlin")
                .withTest("src/jvmTest/kotlin", "com.spartanlabs.testing.gating.SampleGatingTest")
                .withTest("src/jvmTest/kotlin", "com.spartanlabs.testing.component.SampleComponentTest"),
        ).getOrThrow()
        val build = NestedBuild(workspace, PluginSource.Injected)

        tested = build.build("gatingTest")
        checked = build.buildAndFail("check", "--continue")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `a set's task runs the JVM target's tests of the set alone`() {
        assertEquals(TaskOutcome.SUCCESS, tested.task(":gatingTest")?.outcome)
        assertEquals(
            setOf("com.spartanlabs.testing.gating.SampleGatingTest"),
            TestReports.resultClasses(workspace, "gatingTest").getOrThrow(),
        )
    }

    @JUnitTest
    fun `check fails at the JVM compilation's analysis on a violation in the common code`() {
        assertEquals(listOf(":detektMainJvm"), checked.tasks(TaskOutcome.FAILED).map { it.path })
        assertTrue("[SuspendFunSwallowedCancellation]" in checked.output, checked.output)
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/TestSetSelectionIntegrationTest.kt`

Which classes each set's task runs, and that `test` runs all of them. The tests run, so the dependencies the seam adds
resolve and work together.

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.base.BaseSamples.withTest
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - which classes each set's task runs in a Kotlin/JVM library with a package suffix: its own set's,
 * below its own suffix, and nothing else; a set with no tests passes; `test` runs every class. The tests run, so the
 * test dependencies the seam adds resolve and work together.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestSetSelectionIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    private val gating = "com.spartanlabs.testing.gating.library.SampleGatingTest"
    private val otherLibrary = "com.spartanlabs.testing.gating.other.OtherGatingTest"
    private val component = "com.spartanlabs.testing.component.library.inner.SampleComponentTest"

    @BeforeAll
    fun runTheSets() {
        workspace = ProjectWorkspace.create("ts").getOrThrow()
        val script = BaseSamples.seamScript(
            BaseSamples.KOTLIN_JVM,
            """spartanBuild { testSets { packageSuffix = "library" } }""" + "\n\n" + BaseSamples.JVM_SEAM,
        )
        val sample = listOf(gating, otherLibrary, component).fold(
            SampleProject.singleProject(PluginSource.Injected, "sample", script),
        ) { project, name -> project.withTest("src/test/kotlin", name) }
        workspace.write(sample).getOrThrow()

        result = NestedBuild(workspace, PluginSource.Injected).build("gatingTest", "componentTest", "e2eTest", "test")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun classesRunBy(task: String): Set<String> = TestReports.resultClasses(workspace, task).getOrThrow()

    @JUnitTest
    fun `a set's task runs the classes below its package and suffix and no other`() {
        assertEquals(setOf(gating), classesRunBy("gatingTest"))
        assertEquals(setOf(component), classesRunBy("componentTest"))
    }

    @JUnitTest
    fun `a set with no tests passes`() {
        assertEquals(TaskOutcome.SUCCESS, result.task(":e2eTest")?.outcome)
    }

    @JUnitTest
    fun `test runs every class`() {
        assertEquals(setOf(gating, otherLibrary, component), classesRunBy("test"))
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildScriptIntegrationTest.kt`

What a library's build script can and cannot say: every setting, the DSL marker, the opt-in and a malformed package
root.

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Integration tests - what a library's build script can and cannot say. */
class BuildScriptIntegrationTest {

    // Runs `use` on a nested build of one project with the given script, in a workspace of its own.
    private fun <T> withScript(script: String, use: (NestedBuild) -> T): T =
        ProjectWorkspace.create("bs").getOrThrow().use { workspace ->
            workspace.write(SampleProject.singleProject(PluginSource.Injected, "sample", script)).getOrThrow()
            use(NestedBuild(workspace, PluginSource.Injected))
        }

    private fun assertOutput(expected: String, result: BuildResult) =
        assertTrue(expected in result.output, result.output)

    @JUnitTest
    fun `a script sets every setting through the accessor, and the plugin says what it did at info level`() {
        //language=kotlin
        val body = """
            |spartanBuild {
            |    javaFloor = 17
            |    javaToolchain = 21
            |    kotlinLanguageVersion = "2.4"
            |    kotlinApiVersion = "2.4"
            |    experimentalMarker = "com.example.ExperimentalExampleApi"
            |    testSets {
            |        packageRoot = "com.example.testing"
            |        packageSuffix = "example"
            |    }
            |    staticAnalysis { configFile = layout.projectDirectory.file("detekt.yml") }
            |}
            |
            |tasks.register("settings") {
            |    val filter = tasks.named<Test>("gatingTest").map { it.filter.includePatterns.toString() }
            |    val floor = spartanBuild.javaFloor
            |    doLast { println("filter=" + filter.get() + " floor=" + floor.get()) }
            |}
            |
            |""".trimMargin() + BaseSamples.JVM_SEAM
        val script = BaseSamples.seamScript(BaseSamples.KOTLIN_JVM, body)

        val result = withScript(script) { it.build("settings", "writeDetektBaselineConfig", "--info") }

        assertOutput("filter=[com.example.testing.gating.example.*] floor=17", result)
        listOf(
            "spartanBuild: base plugin ",
            "spartanBuild: detekt analyses the Kotlin compilations of :",
            "spartanBuild: registered gatingTest, componentTest, integrationTest, deterministicTest, e2eTest, " +
                "nonfunctionalTest, uatTest in :",
            "spartanBuild: added the test dependencies to testImplementation and testRuntimeOnly in :",
            "spartanBuild: wrote the framework's detekt configuration to ",
        ).forEach { assertOutput(it, result) }
    }

    @JUnitTest
    fun `a setting of the outer block does not compile in a nested one`() {
        val blocks = listOf("testSets { javaFloor = 17 }", "staticAnalysis { javaFloor = 17 }")
        val body = blocks.joinToString("\n", "spartanBuild {\n", "\n}") { "    $it" }

        val result = withScript(BaseSamples.script(BaseSamples.KOTLIN_JVM, body)) { it.buildAndFail("help") }

        // Gradle prints each error under the line of the script it is on.
        blocks.forEach { block ->
            val error = Regex(
                Regex.escape(block) + """\s+\^ """ +
                    Regex.escape("'val javaFloor: Property<Int>' cannot be called in this context"),
            )
            assertTrue(error.containsMatchIn(result.output), result.output)
        }
    }

    @JUnitTest
    fun `a call of the target seam does not compile without the opt-in`() {
        val call = """addTestDependencies("testImplementation", "testRuntimeOnly")"""
        val script = "import com.spartanlabs.build.addTestDependencies\n\n" +
            BaseSamples.script(BaseSamples.KOTLIN_JVM, call)

        val result = withScript(script) { it.buildAndFail("help") }

        assertOutput("Only plugins built on the base plugin call this. It is experimental", result)
    }

    @JUnitTest
    fun `a package root that is no package name fails a set's task and no other`() {
        val script = BaseSamples.seamScript(
            BaseSamples.KOTLIN_JVM,
            """spartanBuild { testSets { packageRoot = "com.example." } }""" + "\n\n" + BaseSamples.JVM_SEAM,
        )

        val (failed, _) = withScript(script) { it.buildAndFail("gatingTest") to it.build("check") }

        assertOutput("spartanBuild.testSets.packageRoot is not a package name: 'com.example.'.", failed)
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/integration/build/BuildFeaturesIntegrationTest.kt`

Isolated projects and the configuration cache over a library of two modules.

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.base.BaseSamples
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - Gradle's configuration cache and isolated projects, in a library of two modules that have
 * detekt and the set tasks: the first build stores the cache with no problem, and the second reuses it.
 */
class BuildFeaturesIntegrationTest {

    @JUnitTest
    fun `the plugin works with isolated projects, and the configuration cache is reused`() {
        val module = BaseSamples.seamScript(BaseSamples.KOTLIN_JVM, BaseSamples.JVM_SEAM)
        val modules = mapOf("a" to module, "b" to module)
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

### build-logic's tests

Two new classes and two changed ones, in `build-logic`'s own sets, none starting a nested build:
`GenerateBuildVersionsComponentTest` (new, stage `build-logic`), `CatalogNotationsDeterministicTest` (new, stage
`detekt-defaults`), `PluginModuleConventionComponentTest` (stage `build-logic`) and `RootBuildFilesGatingTest` (stage
`module`). With them, `:build-logic:check` reports 119 tests: gating 47, component 59 and deterministic 13.

| Set | Class | Test | What it asserts |
|---|---|---|---|
| component | `GenerateBuildVersionsComponentTest` (new, 1 test) | `the generated object is internal, in the module's package, with its constants in the order of their names` | The file is at `<package as path>/BuildVersions.kt`, `internal object BuildVersions`, each constant a documented `const val … : String`, in name order. |
| deterministic | `CatalogNotationsDeterministicTest` (new, 3 tests) | `a plugin's marker is its id, the id with gradle plugin after it, and its version` | `marker()` gives `org.example.tool:org.example.tool.gradle.plugin:1.2.3`. |
| deterministic | `CatalogNotationsDeterministicTest` | `a library's notation is its group, name and version` | `notation()` gives `org.example:library:1.2.3`. |
| deterministic | `CatalogNotationsDeterministicTest` | `a library with no version has a notation with none` | `notation()` gives `org.example:library`, with no colon after it. |
| component | `PluginModuleConventionComponentTest` (changed, 10 tests to 11) | `what carries the framework's opt-in marker is left out of the API dump` | `nonPublicMarkers` of the validator is exactly `com.spartanlabs.build.ExperimentalSpartanBuildApi`. |
| gating | `RootBuildFilesGatingTest` (changed, 14 tests to 15) | `the root settings include each module of the repository` (renamed) | The `include(...)` lines of the root settings are `build-base` and `test-harness`, in that order. |
| gating | `RootBuildFilesGatingTest` | `the root Dokka aggregate has each published Kotlin module` (new) | The root script's `dokka(project(...))` lines are `:build-base`. |

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/GenerateBuildVersionsComponentTest.kt`

The generator called directly: the object's text for two constants given out of order.

```kotlin
package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.GenerateBuildVersions
import com.spartanlabs.testing.support.buildlogic.conventionProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the task that generates a plugin module's `BuildVersions`: an internal object in the package given,
 * in that package's directory, with each constant as a string, in the order of their names.
 */
class GenerateBuildVersionsComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    @JUnitTest
    fun `the generated object is internal, in the module's package, with its constants in the order of their names`() {
        val task = conventionProject(projectDir, gradleUserHome).tasks
            .register("generateBuildVersions", GenerateBuildVersions::class.java).get()
        task.packageName.set("com.example.plugin")
        task.constants.set(mapOf("SECOND" to "org.example:library:2.0", "FIRST" to "1.0.0-SNAPSHOT"))
        task.outputDirectory.set(projectDir.resolve("generated"))

        task.generate()

        assertEquals(
            //language=kotlin
            """
            |package com.example.plugin
            |
            |/** The versions this module needs at run time. Generated by the task `generateBuildVersions`; never edited by hand. */
            |internal object BuildVersions {
            |    /** `1.0.0-SNAPSHOT`. */
            |    const val FIRST: String = "1.0.0-SNAPSHOT"
            |
            |    /** `org.example:library:2.0`. */
            |    const val SECOND: String = "org.example:library:2.0"
            |}
            |""".trimMargin(),
            projectDir.resolve("generated/com/example/plugin/BuildVersions.kt").readText(),
        )
    }
}
```

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/CatalogNotationsDeterministicTest.kt`

The two helpers called directly, on hand-written stand-ins for the entries Gradle reads from a catalog file. A stand-in
answers only what the helpers ask, and any other call on it fails, naming the method. The test reads no catalog and uses
no internal class of Gradle.

```kotlin
package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.marker
import com.spartanlabs.buildlogic.notation
//endregion

//region 2. Intended Function
import org.gradle.api.Transformer
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.ModuleIdentifier
import org.gradle.api.artifacts.VersionConstraint
import org.gradle.api.provider.Provider
import org.gradle.plugin.use.PluginDependency
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Proxy
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the catalog helpers: a plugin's entry gives its marker's coordinates, and a library's entry its
 * notation, with the version where the entry has one.
 */
class CatalogNotationsDeterministicTest {

    @JUnitTest
    fun `a plugin's marker is its id, the id with gradle plugin after it, and its version`() {
        assertEquals(
            "org.example.tool:org.example.tool.gradle.plugin:1.2.3",
            plugin(id = "org.example.tool", version = "1.2.3").marker().get(),
        )
    }

    @JUnitTest
    fun `a library's notation is its group, name and version`() {
        assertEquals("org.example:library:1.2.3", library("org.example", "library", version = "1.2.3").notation().get())
    }

    @JUnitTest
    fun `a library with no version has a notation with none`() {
        assertEquals("org.example:library", library("org.example", "library", version = "").notation().get())
    }
}

// Stand-ins for the entries Gradle reads from a catalog file. Each answers what the helpers ask and fails on the rest.

private fun plugin(id: String, version: String): Provider<PluginDependency> = Entry(
    object : PluginDependency {
        override fun getPluginId() = id

        override fun getVersion() = version(version)
    },
)

private fun library(group: String, name: String, version: String): Provider<MinimalExternalModuleDependency> = Entry(
    object : MinimalExternalModuleDependency by unused() {
        override fun getModule() = object : ModuleIdentifier {
            override fun getGroup() = group

            override fun getName() = name
        }

        override fun getVersionConstraint() = version(version)
    },
)

/** The version of an entry; an entry that names none has the empty one. */
private fun version(required: String): VersionConstraint = object : VersionConstraint by unused() {
    override fun getRequiredVersion() = required
}

private class Entry<T : Any>(private val value: T) : Provider<T> by unused() {
    override fun get(): T = value

    override fun <S : Any> map(transformer: Transformer<out S?, in T>): Provider<S> =
        Entry(checkNotNull(transformer.transform(value)))
}

private inline fun <reified T : Any> unused(): T = T::class.java.cast(
    Proxy.newProxyInstance(T::class.java.classLoader, arrayOf(T::class.java)) { _, method, _ ->
        throw UnsupportedOperationException("The stand-in has no ${method.name}.")
    },
)
```

#### The changes to two existing test classes

As one diff against `0bc78d2`: the marker test and the class KDoc of `PluginModuleConventionComponentTest` (stage
`build-logic`), and the project list, the aggregate test and the class KDoc of `RootBuildFilesGatingTest` (stage
`module`).

```diff
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PluginModuleConventionComponentTest.kt
@@ -38,8 +38,9 @@
 /**
  * Component tests - `buildframework.plugin-module` applied by id to an in-memory project: the four plugins, Kotlin 2.4
  * for Java 17 on the JDK 21 toolchain in explicit API mode, the API check and detekt's per-compilation tasks on `check`,
- * detekt's baseline under the root project directory, in a subproject too, the standard library as compileOnly at
- * Gradle's embedded version, and one evaluation of the whole project.
+ * the framework's opt-in marker kept out of the API dump, detekt's baseline under the root project directory, in a
+ * subproject too, the standard library as compileOnly at Gradle's embedded version, and one evaluation of the whole
+ * project.
  */
 class PluginModuleConventionComponentTest {
 
@@ -102,6 +103,14 @@
     }
 
     @JUnitTest
+    fun `what carries the framework's opt-in marker is left out of the API dump`() {
+        assertEquals(
+            setOf("com.spartanlabs.build.ExperimentalSpartanBuildApi"),
+            project().extensions.getByType(ApiValidationExtension::class.java).nonPublicMarkers,
+        )
+    }
+
+    @JUnitTest
     fun `detekt builds upon its defaults with the one baseline file`() {
         val detekt = project().extensions.getByType(DetektExtension::class.java)
 
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
@@ -23,10 +23,11 @@
 /**
  * Gating tests - the root files: `gradle.properties` declares the group, the two version lines and the build's
  * switches; the wrapper names Gradle 9.7.1 with a checksum; the root settings include build-logic alone as a build and
- * test-harness alone as a project, name the root project, never name the Gradle Plugin Portal and resolve from Maven
- * Central alone, failing on a project repository; the root script's `check` runs build-logic's, its Dokka aggregate has
- * the repository's name, no module version, `failOnWarning`, the organization's theme and footer, and it has a task for
- * each test set that starts nested builds; the root settings import `buildLibs`, and build-logic's both catalog files;
+ * each module as a project, name the root project, never name the Gradle Plugin Portal and resolve from Maven Central
+ * alone, failing on a project repository; the root script's `check` runs build-logic's, its Dokka aggregate has each
+ * published Kotlin module, the repository's name, no module version, `failOnWarning`, the organization's theme and
+ * footer, and it has a task for each test set that starts nested builds; the root settings import `buildLibs`, and
+ * build-logic's both catalog files;
  * `.gitignore` keeps the `build` directories under `src/main` and `src/test`; `.gitattributes` keeps `gradlew` at LF,
  * batch files at CRLF and the jar binary.
  */
@@ -82,11 +83,11 @@
     }
 
     @JUnitTest
-    fun `the root settings include the project test-harness alone`() {
+    fun `the root settings include each module of the repository`() {
         val settings = readRepositoryFile("settings.gradle.kts")
 
         assertEquals(
-            listOf("test-harness"),
+            listOf("build-base", "test-harness"),
             // The parenthesis follows `include` at once, so an includeBuild(...) is not a match.
             //language=RegExp
             Regex("""include\("([^"]+)"\)""").findAll(settings).map { it.groupValues[1] }.toList(),
@@ -146,6 +147,16 @@
     }
 
     @JUnitTest
+    fun `the root Dokka aggregate has each published Kotlin module`() {
+        assertEquals(
+            listOf(":build-base"),
+            //language=RegExp
+            Regex("""dokka\(project\("([^"]+)"\)\)""").findAll(readRepositoryFile("build.gradle.kts"))
+                .map { it.groupValues[1] }.toList(),
+        )
+    }
+
+    @JUnitTest
     fun `gitignore keeps the build directories under src main and src test`() {
         val lines = readRepositoryFile(".gitignore").lines().map(String::trim)
 
```

**Which existing tests run again, and why.** Only what the change touches. `build-logic`'s gating, component and
deterministic tests, since the convention and the root files changed. `test-harness`'s gating, component and
deterministic tests, since its script changed, and its `integrationTest` and `nonfunctionalTest`, which take
`build-logic`'s main sources and its build script as inputs (`test-harness/build.gradle.kts:63-79`): the two new files
and the two descriptions change them, and every convention sample compiles them in its copy. `build-base`'s own sets run
in full.

**Commands that verify the unit**, in the order of [13](#13-sequencing-and-follow-ups):

| Command | Shows |
|---|---|
| `./gradlew :build-logic:check :test-harness:check` | The shared build logic compiles and its tests pass; the harness at Java 17 passes its gating, component and deterministic sets. |
| `./gradlew :build-base:apiDump`, then `./gradlew :build-base:check :build-logic:check` | The dump is written; the module's gating and component tests, `apiCheck`, `validatePlugins` and detekt pass, and the root files' tests pass with the module included. |
| `./gradlew :build-base:check`, then `./gradlew :build-base:integrationTest` | At the end of stage `detekt`, the tests written so far pass; at the end of `test-sets`, the 47 tests of `check` and the 20 of `integrationTest`. |
| `./gradlew build` | The repository builds with every task run. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue` | The third CI job's command, from an empty TestKit home: it takes about 4 minutes 50 seconds and fills the home with about 1.3 GB. |
| `./gradlew dokkaGeneratePublicationHtml` | The second job's command: the aggregate with `build-base`. |
| `./gradlew :build-logic:check :build-base:check`, then `./gradlew integrationTest nonfunctionalTest --continue` | At the end of `detekt-defaults`, the 119 tests of `build-logic`, and the 49 and 21 of `build-base`; the nested builds of `test-harness` pass with the changed `build-logic/build.gradle.kts` in their samples. `./gradlew build` follows. |

### Not automated, and why

- **The root API reference's index shows no module version (U7).** A search of the rendered pages under
  `build/dokka/html` for `1.0.0-SNAPSHOT` belongs to stage `verification`. No test reads the rendered pages, and the
  aggregate has one module only until the next unit.
- **The hosted run.** B1 to B3 are settled by a pull request's run and by `acceptance-tests`, which are later than any
  test here.
- **The accessor of a block attached to `spartanBuild`.** It was measured in a trial build with an extension attached to
  `spartanBuild`; `build-base` attaches none, so the publishing plugin's own test ([#8][i8]) keeps it.
- **The module published and resolved from a repository, and the ways a library can name the two plugins.** Measured in
  trial builds ([2](#2-current-state)). TestKit's injected class path is one for the whole build, so no test of the
  module can show either; `acceptance-tests` ([#12][i12]) does (B1).
- **`detektGenerateConfig` in a multiplatform module, with isolated projects, and with a file that a script names.**
  Measured in trial builds ([2](#2-current-state)). One convention serves every module, and the tests show it with the
  Kotlin JVM plugin.

## 10. Risks and edge cases

- **detekt is an alpha, and its task names carry no promise.** 2.0.0-alpha.7 is the newest release, and its milestone
  may rename its tasks. The promise this unit keeps is that `check` type-resolves every compilation with the framework's
  configuration. The tests that notice a rename are `DetektConventionComponentTest` (the names on `check`),
  `StaticAnalysisIntegrationTest`, `DetektLayeringIntegrationTest` and `MultiplatformIntegrationTest`, which name the
  failed task. A rename makes one name unfound by the lookup, and `check` then runs the plain `detekt` task alone: the
  four tests fail first. Two of detekt's types are named in the module's source, `DetektExtension` and
  `DetektGenerateConfigTask`: a detekt without one of them fails this module's compilation, and the configuration of a
  library that asks for such a detekt itself.
- **The file of detekt's defaults is as old as its first write.** detekt's task leaves a file that exists as it is, so
  after a move to another detekt `build/spartan-build/detekt-defaults.yml` holds the earlier version's defaults until
  `clean`. No analysis reads the file, so nothing else is affected. The module does not delete it before the task runs,
  because a script can point the task at a file its author keeps.
- **The base plugin has to see the Kotlin plugin.** detekt's plugin names Kotlin Gradle plugin types, so it cannot be
  created where neither its own script nor one above it names that plugin. One layout of a library meets this: the root
  script names the base plugin with `apply false`, and the modules alone name the Kotlin plugin. The build then fails
  while it is configured, with detekt's message ([2](#2-current-state)). The rule for a library is that a root script
  that names the base plugin names the Kotlin plugin too. A library on the JVM library plugin never meets it, since that
  plugin carries the Kotlin plugin. The README's account of applying the framework ([#14][i14]) states the rule, and
  `acceptance-tests` ([#12][i12]) builds a multi-module library with its root lines, and the failing case without them.
- **A well-formed but wrong package root selects nothing, and passes.** `com.exmaple.testing` is a package name; no
  class is in it, and an empty set passes. The settings cannot know a library's packages. The set's task does not fail
  for it by design ([5.6](#56-the-named-test-sets)).
- **The seam called twice.** The second call fails on the first task's name, with Gradle's message. A library whose
  plugins both call it learns at its first build.
- **A module that applies the base plugin alone.** It gets the extension, the toolchain convention and no detekt; with
  no Kotlin plugin the seam has nothing to register tests over. The publishing plugin's own error for an unsupported
  module is the one a library then sees ([#8][i8]).
- **A value set after it was read.** `javaToolchain` and the two package settings fail with Gradle's "is final" message.
  A plugin that reads one of the other settings before the script has finished finalizes it on read itself
  ([12](#12-interfaces-with-sibling-units)).
- **The TestKit home and the job's time.** The nested builds of this module add 22 builds to the plugin-test job, which
  was about 6 minutes hosted and is expected near ten (B3). The first run on a runner fills the TestKit home with about
  1.3 GB; the runner's disk holds 14 GB.
- **Line endings.** The new files are written with LF, and `.gitattributes` holds `* text=auto`. The tests read their
  files by line and by text and were tried on Windows.
- **The version accessor's promise.** The API dump does not guard `SpartanBuildFramework.version`, because the marker
  keeps the class out of it. `SpartanBuildFrameworkComponentTest` does, for its name, its type and the absence of a
  field.
- **A rule of the module's own detekt analysis.** detekt runs on the module's tests with the default rules (the
  120-character line, raw strings, `MatchingDeclarationName`); a new test file that breaks one fails `check`.
- **The root aggregate's second job grows.** From this unit on, `dokkaGeneratePublicationHtml` by its bare name also
  runs the module's own task of that name, so the second CI job renders the module's pages beside the aggregate.
- **Breaking changes.** None: nothing is published and the settings are not frozen before the first release. A change to
  `buildframework.plugin-module` reaches `test-harness`'s convention samples, which copy `build-logic`.
- **Cross-repository.** None in the tree. The organization's repository holds R-30, whose sentence for Gradle's logger
  lands there ([13](#follow-ups)).

## 11. Version control

- **Branch:** `feat/issue-6-base-plugin`, cut from `main` at `0bc78d2`. The topic branch exists; this plan never creates
  or switches one.
- **What lands together, and its type** (each unit builds and passes the tests it carries; the commits are made through
  the repository's version-control process, carry no attribution trailer and name no commit hash or pull request):

  | Unit | Type | Holds |
  |---|---|---|
  | The shared build logic and the harness's Java level, with their tests | `build:` | stage `build-logic`: `GenerateBuildVersions.kt`, `CatalogNotations.kt`, `RepositoryBuild.kt`, the plugin-module convention, `test-harness/build.gradle.kts`, `GenerateBuildVersionsComponentTest.kt` and the change to `PluginModuleConventionComponentTest.kt`; of stage `detekt-defaults`, `CatalogNotationsDeterministicTest.kt` and `build-logic/build.gradle.kts`. |
  | The module with its tests, the two root-script lines and the changes to `RootBuildFilesGatingTest` | `feat:`, scope `build-base` | stages `module`, `detekt` and `test-sets`, with what stage `detekt-defaults` changes in the module: everything under `build-base/`, the `include` in `settings.gradle.kts`, the `dokka(project(":build-base"))` line in `build.gradle.kts`, and `RootBuildFilesGatingTest.kt`. The root-script lines and their test go with the module, since the include makes the test fail without them. |
  | The prose and the two comments | `docs:` | stage `prose`, with the README's lines of stage `detekt-defaults`: `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and the two comments of the harness's tests. |
  | The unit's documents | `docs:` | this plan, the unit's `consequences.md` and `final-implementation.md`, with the callouts in the parent and in the harness's record. |

  A fix that the first run needs is a commit of its own, typed for what it fixes.
- **No version moves.** Nothing precedes the first release, so the framework line stays at `1.0.0-SNAPSHOT`, the version
  it is built towards, until the first release ([#14][i14]) sets it, whatever the type of a change (R-150). `feat:` is
  not a minor release here.
- **Kept out of every commit above:** the board files under `docs/plans/` (`board.js`, `board.json`, `index.html`, and
  each issue folder's `dashboard.html`, `plan.js` and `plan.json`). The board tooling writes them, and they go in
  commits of their own.

## 12. Interfaces with sibling units

Each unit is named by its slug and issue. "From here" is what this unit provides and fixes; "to here" is what it
expects. The units are those of the design's [section 11](../architecture.md#11-decomposition).

- **`repository-build` ([#3][i3]), landed.**
  - *To here:* `buildframework.plugin-module`, which applies `java-gradle-plugin`, the Kotlin JVM plugin, the validator
    and detekt, and points detekt at `RepositoryBuild.DETEKT_BASELINE_PATH`; `buildframework.test-sets`, whose `testSets
    { declare(vararg sets: TestSet) }` registers a set's task with `isFailOnNoMatchingTests = true`;
    `buildframework.nested-build-tests`; `buildframework.publication`, which applies Dokka to a Kotlin module and takes
    the POM's name and description from the module; `RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR` (17), `JDK_TOOLCHAIN`
    (21) and `DETEKT_BASELINE_PATH`; the root aggregate with no member and `failOnWarning`; both catalog files; a module
    that sits directly under the root, in a directory named as its project.
  - *From here:* `RepositoryBuild.EXPERIMENTAL_MARKER` and its use in `apiValidation { nonPublicMarkers }`;
    `GenerateBuildVersions(packageName, constants, outputDirectory)`; `Provider<PluginDependency>.marker()` and
    `Provider<MinimalExternalModuleDependency>.notation()`; the baseline resource; `build-base` in the settings and in
    the aggregate; the commit scope `build-base`.
- **`test-harness` ([#4][i4]), landed.**
  - *To here:* `ProjectWorkspace.create(label): Result<ProjectWorkspace>` and `write(sample): Result<Unit>`;
    `SampleProject.singleProject(source, rootProjectName, buildScript)` and `multiProject(source, rootProjectName,
    rootScript, modules)`; `PluginSource.Injected`; `NestedBuild(workspace, pluginSource)` with `build`, `buildAndFail`,
    `run` and `runner`; `TestReports.resultClasses(workspace, taskName): Result<Set<String>>`; `PomFile.parse(path)`;
    the lock, the two TestKit system properties and the 30-minute timeout.
  - *From here:* the harness at Java 17, so a plugin module's tests can depend on it; the first nested builds that take
    a module's own plugin from its injected class path; assumption A1 shown. [#26][i26] and [#27][i27] are not part of
    this unit.
- **`ci` ([#5][i5]), landed.**
  - *To here:* the three required jobs, whose commands name set-level tasks; a runner with a JDK 21 and no other; the
    pin test; the plugin-test job's 15-minute bound and the split of its section 6.4.
  - *From here:* the module's `integrationTest` in the third job and its own Dokka task in the second, with no edit to
    the workflow. The job's time grows by this module's sets (B3).
- **Every plugin module ([#7][i7], [#8][i8]).**
  - Apply the base plugin by its id, never by class: the class is `internal`.
  - Before calling anything else of `build-base`, compare `SpartanBuildFramework.version` with the module's own
    `BuildVersions.FRAMEWORK`, and fail clearly on a difference.
  - Generate `BuildVersions` in a package of its own, never `com.spartanlabs.build`.
  - Carry plugins with `marker()`, and opt in to `ExperimentalSpartanBuildApi`.
  - A setting it reads before the script has finished it finalizes on read itself.
  - Give its settings types an `internal` constructor and `@SpartanBuildDsl`.
  - Add its own `include` to the root settings, its line `dokka(project(":…"))` to the root script, its POM name and
    description, and its name to the two lists of `RootBuildFilesGatingTest`.
- **`jvm-library-plugin` ([#7][i7]).** Reads `javaFloor`, `kotlinLanguageVersion`, `kotlinApiVersion` and
  `experimentalMarker` (absent by default) and validates their values. Calls the seam once, with the `test` source set's
  output and runtime class path and `testImplementation` and `testRuntimeOnly`. Carries the Kotlin plugin, which puts it
  on the base plugin's class path.
- **`publishing-plugin` ([#8][i8]).** Can apply the base plugin in a module without a Kotlin plugin, and gets no detekt
  and no failure there, so its own error for an unsupported module is the one a library sees. Attaches its blocks to
  `spartanBuild` as an `ExtensionAware`.
- **`publication-checks` ([#9][i9]).** Nothing new from this unit.
- **`acceptance` ([#12][i12]).** Proves the published plugin from a file repository (B1), and measures the plugin-test
  job's time again with every module's sets.
- **`project-site` ([#13][i13]).** The root API reference has `build-base`'s pages, the first of its members.
- **`first-release` ([#14][i14]).** Freezes the settings, and its account of how a library applies the framework says
  that a root script that names the base plugin names the Kotlin plugin too.
- **`multiplatform-library-plugin` ([#15][i15]).** Builds the multiplatform form of the seam's call, in full, on the
  seam, which then graduates from Experimental.
- **The root of a multi-module library ([#17][i17]).** Its root block names the Kotlin plugin, with `apply false`,
  wherever it names the base plugin or a plugin that brings the base plugin and no Kotlin plugin.
- **Values shared by a library's modules ([#21][i21]).** Property-backed conventions are added to the settings with no
  break, since every default is a convention.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `build-logic` | Shared build logic | A plugin module gets its run-time constants and its carried plugins' coordinates from build-logic, its API dump leaves out experimental members, and its tests can depend on the harness. | work | `generator: Write GenerateBuildVersions`; `notations: Write the catalog helpers`; `marker: Leave the opt-in marker's members out of the dump`; `harness: Compile the harness for Java 17`; `tests: Write and extend the component tests` |
| `module` | Module and settings | build-base is in the build, registers spartanBuild with its defaults, sets the toolchain convention and holds its generated constants. | work | `include: Add the module, its script and the detekt configuration`; `aggregate: Add the module to the API reference`; `settings: Write the settings types, the annotations and the version accessor`; `plugin: Write the plugin`; `dump: Write the API dump`; `tests: Write the gating and component tests` |
| `detekt` | detekt | detekt comes with the Kotlin plugin, reads the framework's configuration under the library's, and check runs each compilation's analysis. | work | `task: Write the configuration's task`; `convention: Apply and configure detekt`; `check: Join each compilation's analysis to check`; `tests: Write the component and integration tests` |
| `test-sets` | Test sets and seam | A plugin that brings a Kotlin target registers the seven set tasks and the test dependencies through one opt-in seam. | work | `sets: Write the named test sets`; `seam: Write the target seam`; `tests: Write the deterministic, component, gating and integration tests` |
| `prose` | Prose | The README, CONTRIBUTING, the CHANGELOG and two comments of the harness's tests say what the unit adds. | work | `readme: Write the README's part`; `contributing: Write CONTRIBUTING's part`; `changelog: Write the CHANGELOG entry`; `comments: Correct the two stale comments` |
| `verification` | Verification | The whole build, the nested-build sets and the API reference have run and their outcomes are recorded. | check | `build: Run ./gradlew build`; `nested-builds: Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue`; `api-reference: Run ./gradlew dokkaGeneratePublicationHtml and search its pages for a version`; `record: Record the outcomes` |
| `detekt-defaults` | detekt's defaults | detekt's own task writes detekt's default configuration to a file that no analysis reads, a module below the root is shown to read the root's detekt file, and the catalog helpers have their tests. | work | `task: Give detekt's own configuration task its file, with its tests`; `root-file: Show a module below the root reading the root's file`; `helpers: Test the catalog helpers and bring the sets' descriptions up to date`; `readme: Say in the README what the library's file needs and where detekt's defaults are written`; `record: Run the stage's commands and record the outcomes` |

### Order

1. **`build-logic`.** Files in order: `GenerateBuildVersions.kt`, `CatalogNotations.kt`, `RepositoryBuild.kt`,
   `buildframework.plugin-module.gradle.kts`, `test-harness/build.gradle.kts`, `GenerateBuildVersionsComponentTest.kt`,
   the change to `PluginModuleConventionComponentTest.kt`. It ends with `./gradlew :build-logic:check
   :test-harness:check`.
2. **`module`.** Files in order: the `include` in `settings.gradle.kts`, the `dokka(...)` line in `build.gradle.kts`,
   `build-base/build.gradle.kts`, `detekt-baseline.yml`, `ExperimentalSpartanBuildApi.kt`, `SpartanBuildDsl.kt`,
   `TestSetsSettings.kt`, `StaticAnalysisSettings.kt`, `SpartanBuildExtension.kt`, `SpartanBuildFramework.kt`,
   `BuildBasePlugin.kt` without the detekt call; the support files `PluginIds`, `RepositoryFiles` and
   `InMemoryProjects`; the gating tests `BuildVersionsGatingTest`, `PublishedPluginGatingTest` and
   `DetektBaselineGatingTest`; the component tests `SpartanBuildExtensionComponentTest` and
   `SpartanBuildFrameworkComponentTest`; the changes to `RootBuildFilesGatingTest`. It ends with `./gradlew
   :build-base:apiDump`, which writes the dump, and then, as its own command, `./gradlew :build-base:check
   :build-logic:check`. The dump task and the check do not run in one invocation: `apiCheck` is not ordered after
   `apiDump`, so it could read the file before it is written. In this stage the KDoc of the marker names the seam's two
   functions, which exist from stage `test-sets` on; nothing that runs before stage `verification` resolves those
   links.
3. **`detekt`.** `WriteDetektBaselineConfig.kt`, `DetektConvention.kt`, `CompilationAnalysis.kt`, the rest of
   `BuildBasePlugin.kt`, `INTEGRATION` in the script; `BaseSamples`, `DetektConventionComponentTest`,
   `WriteDetektBaselineConfigComponentTest`, `StaticAnalysisIntegrationTest`, `DetektLayeringIntegrationTest` and
   `ModuleWithoutKotlinIntegrationTest`. It ends with `./gradlew :build-base:check`, then `./gradlew
   :build-base:integrationTest`.
4. **`test-sets`.** `TestSet.kt`, `TargetSeam.kt`, `DETERMINISTIC` in the script; `TestSetDeterministicTest`,
   `TargetSeamComponentTest`, `TestSetsGatingTest`, `MultiplatformIntegrationTest`, `TestSetSelectionIntegrationTest`,
   `BuildScriptIntegrationTest` and `BuildFeaturesIntegrationTest`. It ends with `./gradlew :build-base:check`, then
   `./gradlew :build-base:integrationTest`.
5. **`prose`.** `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and the two comments. Nothing runs; the links resolve.
6. **`verification`.** `./gradlew build`; `./gradlew integrationTest e2eTest nonfunctionalTest --continue` from an empty
   TestKit home; `./gradlew dokkaGeneratePublicationHtml` and a search of `build/dokka/html` for `1.0.0-SNAPSHOT`. The
   outcomes and the run times go into the unit's as-built record.
7. **`detekt-defaults`.** It runs last, since it changes files that `detekt` and `prose` write. Files in order:
   `DetektConvention.kt`, `DetektConventionComponentTest.kt`, `DetektLayeringIntegrationTest.kt`,
   `CatalogNotationsDeterministicTest.kt`, the two descriptions in `build-logic/build.gradle.kts`, `README.md`. It ends
   with `./gradlew :build-logic:check :build-base:check`, then `./gradlew integrationTest nonfunctionalTest --continue`,
   then `./gradlew build`. The second command runs the nested builds of `test-harness` too: they take
   `build-logic/build.gradle.kts` as an input. The published API does not change, so the dump and the API reference are
   not written again. The outcomes go into the unit's as-built record.

After the stages, the pull request's first run settles B2 and B3. What fails there is fixed on the branch.

### Follow-ups

- **R-30's sentence**, in the organization's repository, before this unit lands: Gradle plugin and task code logs
  through Gradle's logger ([`../consequences.md`](../consequences.md#5-the-organizations-rules-and-documents), section
  5). Until it lands, R-30 names kotlin-logging for all Kotlin code, which this module does not use.
- **The seam graduates with [#15][i15]**, when the multiplatform library plugin is built on it.
- **The published form with [#12][i12]**, which proves B1.
- **The root-script rule in [#14][i14]'s account** of applying the framework: a root script that names the base plugin
  names the Kotlin plugin too.
- **The plugin-test job's time**, measured again by [#12][i12] with every module's sets, and split by test set if it
  takes 15 minutes or more.

**What this unit does with the landed units' follow-ups.**

| Follow-up | Here |
|---|---|
| `build-base`'s opt-in marker in `buildframework.plugin-module`, and the marker's name as a constant ([#3's section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves)) | `apiValidation { nonPublicMarkers.add(RepositoryBuild.EXPERIMENTAL_MARKER) }`, [5.10](#510-what-build-logic-and-the-harness-gain); stage `build-logic` |
| The detekt baseline file exists before any module applies `buildframework.plugin-module`; `build-base` is in the settings and in the aggregate ([#3's section 4](../3-repository-build/consequences.md#4-sibling-units)) | The resource, [6.5](#65-build-basesrcmainresourcesmeta-infspartanlabsdetekt-baselineyml), and the two root-script lines; stage `module` |
| The root aggregate's first member: its rendered index shows no module version (U7), and the README sentence that the command writes no page ([#3's section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves), last row) | `dokka(project(":build-base"))`; the search of the pages in stage `verification`; the sentence replaced ([8](#8-documentation-impact)). If a version shows, [#13][i13] settles how the aggregate names the two version lines |
| The first nested build with `PluginSource.Injected`, and A1 of the harness ([#4's section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)) | The integration set's seven classes; A1 holds, with the harness at Java 17 ([5.10](#510-what-build-logic-and-the-harness-gain)) |
| R-30's sentence for Gradle's logger ([#3's section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves)) | The follow-up above, outside the tree |
| The plugin-test job's time with this module's sets ([#5's section 4](../5-ci/consequences.md#4-sibling-units)) | B3; the job is measured again by [#12][i12] |
| [#26][i26] and [#27][i27] | Stay with their issues. |

## 14. Considerations

None. The design settles every choice a library could notice: the settings and their defaults, the opt-in, the task
names, where detekt's defaults are written and the failure of a malformed value. Nothing waits for an answer.

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
