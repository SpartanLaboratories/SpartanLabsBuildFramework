# The binary-compatibility check

Read on 2026-12-06. Kotlin 2.5.0 was released on 2026-12-02; every "at 2.5.0" below is read from the `v2.5.0` tag.

## 1. Question

Which binary-compatibility check should the JVM library plugin apply on the Kotlin Gradle plugin 2.5.0: the kotlinx
binary-compatibility validator (`org.jetbrains.kotlinx.binary-compatibility-validator`, 0.18.2) or the Kotlin Gradle
plugin's own ABI validation (`kotlin { abiValidation { } }`)?

An answer has to meet these requirements.

- The check's task names and dump location are Stable Core from `1.0.0` (no incompatible change before `2.0.0`).
- The library's opt-in marker, a fully qualified annotation name the library gives the plugin, keeps a declaration out of
  the dump.
- The check is joined to `check`, and each library commits its dumps.
- The multiplatform library plugin can use the same check later.
- KotlinBottools' committed dumps (`<module>/api/<module>.api`) keep working, or the cost of the move is stated.
- The plugins carry the Kotlin Gradle plugin 2.5.0 and move to later Kotlin releases, so the tool has to stay workable
  across them.
- The plugins work with the configuration cache and with isolated projects, and every setting is wired lazily.

## 2. Bottom line

- **The Kotlin Gradle plugin's ABI validation is still experimental at 2.5.0.** Its opt-in annotation
  `@ExperimentalAbiValidation` is `@RequiresOptIn(..., Level.ERROR)` with the text "may be changed or removed in any future
  release", and the documentation page carries the experimental label. JetBrains' tracker says its "stabilization" was
  completed in August 2026, but 2.5.0 (December 2026) still ships the opt-in and the label: the stable declaration has not
  happened yet, and no date for it was found.
- **Its names and DSL have moved twice since the first shape in 2.2.0 (in 2.3.20 and in 2.4.0)**, which matters because the
  check's task names and dump location become Stable Core. Tasks: `checkLegacyAbi`/`updateLegacyAbi` (2.2, 2.3) became
  `checkKotlinAbi`/`updateKotlinAbi` (2.4.0), the old names kept as temporary deprecated aliases that the source says are to be
  removed. DSL: `abiValidation { enabled }`, `variants {}` and `legacyDump {}` (2.2, 2.3) now throw at 2.4.0 and later;
  `filters { excluded {} }` was renamed `exclude {}` in 2.3.20 and throws since 2.4.0. The documentation page still shows
  `excluded {}`, which throws at 2.5.0. What did not move is the dump location (`api/`) and file name (`<project name>.api`).
- **The validator is frozen and unchanged in what matters here.** Tasks `apiDump`/`apiCheck`, dump `<module>/api/<module>.api`,
  `apiCheck` joined to `check`. It is in maintenance mode, not experimental; 0.18.2 (2026-09-02) is the newest release and is
  on Maven Central with its plugin marker. Its README says new features are stopped "in favor of adding them to the
  experimental binary compatibility validation in the Kotlin Gradle plugin", and support "for current versions of Kotlin
  continue to be delivered". No end-of-life date is stated.
- **KotlinBottools' move costs nothing under the validator and one re-dump under the Kotlin Gradle plugin.** Today it holds one
  279-byte dump (two annotation classes) and five zero-byte dumps. The two tools write the same file name in the same
  directory. The only public comparison (ktlint's move) shows the Kotlin Gradle plugin's dump drops a few lines the validator
  writes (`public static final field ... Ljava/lang/String;` and `synthetic fun <init> (... DefaultConstructorMarker;)V`
  lines), so a switching library re-dumps once; the task names and its tests change too.
- **Recommendation: option (c), the validator now with a stated migration to the Kotlin Gradle plugin's validation.** Stable
  Core names should not sit on a tool its vendor marks changeable in any release; the validator's names and format are fixed.
  The migration is triggered when JetBrains removes `@ExperimentalAbiValidation`, and it has to keep the Stable Core task
  names by registering them in the framework (section 6). The validator has no public run on 2.5.0, so the framework's own
  TestKit tests are what establishes that it works there.

## 3. Findings

### F1. The Kotlin Gradle plugin's ABI validation is experimental at 2.5.0 (established: source at the tag, documentation, tracker)

- `ExperimentalAbiValidation` is `@RequiresOptIn("The ABI Validation DSL is experimental and may be changed or removed in
  any future release.", RequiresOptIn.Level.ERROR)`; "The marked DSL may be changed or removed as development continues.
  Therefore, there are no compatibility guarantees." The file was last changed in January 2025 and is identical at
  `v2.5.0` ([ExperimentalAbiValidation.kt at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/ExperimentalAbiValidation.kt)).
  Every DSL interface (`AbiValidationExtension`, `AbiFiltersSpec`) and the implementation carry it.
- The documentation page is labelled `experimental-general`, and its enabling example uses
  `@OptIn(org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation::class) abiValidation()`
  ([page source](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/gradle/gradle-binary-compatibility-validation.md),
  last changed 2026-04-28 "ABI validation updates for Kotlin 2.4.0").
- "What's new in Kotlin 2.5.0" (released 2026-12-02) has no ABI-validation entry, so 2.5.0 does not announce a stable
  declaration ([whatsnew25.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/whatsnew/whatsnew25.md)).
  The 2.2.0 note introduced it as experimental: "You can try it out in toy projects, but we don't recommend using it in
  production yet" and "The original binary compatibility validator continues to be maintained during this experimental phase"
  ([whatsnew22.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/whatsnew/whatsnew22.md)); the 2.4.0
  note says it "streamlines the DSL ... and deprecates some parts"
  ([whatsnew24.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/whatsnew/whatsnew24.md)).
- JetBrains' tracker for the work, KT-71297, records "Completed Binary Compatibility Validator (BCV) stabilization and
  merged it into the Kotlin Gradle plugin after processing community feedback" under August 2026, and the Kotlin roadmap of
  August 2026 lists it as completed
  ([KT-71297](https://youtrack.jetbrains.com/issue/KT-71297),
  [roadmap](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/roadmap.md)). Neither says the DSL is stable,
  and the shipped 2.5.0 still requires the opt-in. Whether 2.6.0 drops it is not stated anywhere found.
- The Kotlin stability table (`components-stability.md`) has no row for it.

### F2. Task names, check wiring, dump location and DSL at 2.5.0 (established: source at the tag)

- Tasks: `checkKotlinAbi` (`KotlinAbiCheckTaskImpl.NAME`) and `updateKotlinAbi` (`KotlinAbiUpdateTask.NAME`), group
  `verification`; the dump task is hidden and writes to `build/kotlin/abi`.
- Wiring: the setup action does `tasks.named("check") { checkTask -> checkTask.dependsOn(abiValidation.checkTaskProvider) }`
  once the extension is activated. Activation happens on `abiValidation()`, `abiValidation { ... }` or reading the property.
  No activation, no tasks, no `check` wiring ([AbiValidationAction.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/AbiValidationAction.kt),
  [Configs.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/Configs.kt)).
- Location: `referenceDumpDir` defaults to `<projectDir>/api`; the JVM file is `<project name>.api`, the klib file
  `<project name>.klib.api` ([AbiValidationPaths.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/AbiValidationPaths.kt)).
  This is the validator's location and file name.
- Filters: `abiValidation { filters { exclude { annotatedWith.add("<fqn>") } } }`. `annotatedWith` and `byNames` are
  `SetProperty<String>` (lazy: a provider can be added). `annotatedWith` must name an annotation with BINARY or RUNTIME
  retention ([AbiFiltersSpec.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiFiltersSpec.kt)).
  The documentation's "A rule can be based on ... the name of an annotation that has BINARY or RUNTIME retention".
- Other settings: `referenceDumpDir`, `keepLocallyUnsupportedTargets` (multiplatform, default true), `binariesSource`
  (`MAIN_COMPILATION` default, `NON_TEST_COMPILATIONS`, `MAVEN_PUBLICATIONS`), `checkTaskProvider`, `updateTaskProvider`
  ([AbiValidationExtension.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiValidationExtension.kt)).
- Engine: since 2.4.0 the check runs through the Kotlin build tools API, and the toolchain used is the one of the project's
  compiler version, so it follows the Kotlin version the framework carries. For compilers older than 2.4.0-Beta2 it uses a
  2.4.x toolchain ([Configs.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/Configs.kt)).
- Project isolation: JetBrains states "The current implementation of BCV in KGP is already written in a project isolation
  way" ([KT-78262](https://youtrack.jetbrains.com/issue/KT-78262)).
- Gradle: "Kotlin 2.5.0 is fully compatible with Gradle 8.14 through 9.8.1", which covers 9.7.1
  ([whatsnew25.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/whatsnew/whatsnew25.md)).
- Multiplatform: the same `abiValidation { }` block serves JVM, Android and multiplatform projects
  (`finalizeMultiplatformVariant`); a multiplatform project gets `<name>.api` plus `<name>.klib.api` in the same directory and
  the same two task names.

### F3. The Kotlin Gradle plugin's validation changed names and DSL in 2.3.20 and 2.4.0 (established: source at several tags)

| Release | What changed |
|---|---|
| 2.2.0, 2.3.0 | `abiValidation { enabled = true }`, `variants {}`, `legacyDump {}`; tasks `checkLegacyAbi`/`updateLegacyAbi`; filters `excluded {}`/`included {}` |
| 2.3.20 | filters renamed `exclude {}`/`include {}`; the old names kept as `DeprecationLevel.ERROR` aliases that still delegate |
| 2.4.0 | `enabled`, `variants`, `legacyDump`, `klib {}` become `DeprecationLevel.ERROR` and now throw; the old filter names throw; tasks renamed `checkKotlinAbi`/`updateKotlinAbi`; `referenceDumpDir`, `checkTaskProvider`, `updateTaskProvider`, `binariesSource` added |
| 2.5.0 | same as 2.4.0 for the extension; `checkLegacyAbi`/`updateLegacyAbi` still registered as warning aliases |

Sources: [AbiValidationExtension.kt at v2.3.0](https://github.com/JetBrains/kotlin/blob/v2.3.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiValidationExtension.kt),
[at v2.4.0](https://github.com/JetBrains/kotlin/blob/v2.4.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiValidationExtension.kt),
[AbiFiltersSpec.kt at v2.3.20](https://github.com/JetBrains/kotlin/blob/v2.3.20/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiFiltersSpec.kt)
and [at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiFiltersSpec.kt),
[Configs.kt at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/Configs.kt).
The comment in `Configs.kt` on the aliases: "Although BCV is still in an experimental state, some projects (for example,
coroutines) use it, so it will be convenient if we implement a smooth migration method. Short deprecation cycle: create tasks
with old names and deprecation warnings (current state); throw exception if tasks with old names are used; remove tasks with
old names". So the alias tasks are expected to be removed, and the tasks' names are the part JetBrains has already treated as
disposable.

The documentation lags the source: the page's filter example uses `excluded {}`, which throws at 2.5.0.

### F4. The validator is in maintenance mode, current, and on Maven Central (established: README, releases, Central)

- README: "This plugin is in maintenance mode. Fixes for critical bugs and support for current versions of Kotlin continue to
  be delivered. The implementation of new features has been stopped in favor of adding them to the experimental binary
  compatibility validation in the Kotlin Gradle plugin." The project badge is "Kotlin Alpha"
  ([README at the default branch](https://github.com/Kotlin/binary-compatibility-validator/blob/master/README.md)).
- Releases: 0.18.0 (2025-06-24), 0.18.1 (2025-07-09), 0.18.2 (2026-09-02, "Prevent configuration crash on hosts unrecognized
  by Kotlin/Native"). Between 0.18.1 and 0.18.2 the default branch took a documentation edit and that one fix; two issues are open, both about
  Android with AGP 9. 0.18.2 is the newest on Central; the plugin marker
  `org.jetbrains.kotlinx.binary-compatibility-validator:org.jetbrains.kotlinx.binary-compatibility-validator.gradle.plugin:0.18.2`
  is there too ([releases](https://github.com/Kotlin/binary-compatibility-validator/releases),
  [Central metadata](https://repo1.maven.org/maven2/org/jetbrains/kotlinx/binary-compatibility-validator/maven-metadata.xml)).
- Tasks and files: `apiDump` and `apiCheck`; the dump is `<project>/api/<project name>.api`; `apiCheck` "is automatically
  inserted into `check` pipeline". Multiplatform JVM-only builds use the same files; klib support is experimental and
  writes `<project name>.klib.api` beside it.
- Requirements: Gradle 6.1.1 or newer, Kotlin 1.6.20 or newer. It was built against Kotlin 1.9.22 with the Kotlin libraries
  `compileOnly`, and at run time adds `kotlin-metadata-jvm` at the project's Kotlin plugin version (read in the earlier
  finding of KotlinBottools, section F9 of its
  [`documentation-abi-and-publishing-gates.md`](https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/research/documentation-abi-and-publishing-gates.md)).
  `kotlin-metadata-jvm` 2.5.0 is on Central.
- On Kotlin 2.5.0 there is no public build found that applies it. The nearest public builds: kotlinx.serialization on Kotlin
  2.4.10 with validator 0.18.1; Okio on Kotlin 2.2.21 with 0.18.2
  ([serialization `libs.versions.toml`](https://github.com/Kotlin/kotlinx.serialization/blob/master/gradle/libs.versions.toml),
  [okio `libs.versions.toml`](https://github.com/square/okio/blob/master/gradle/libs.versions.toml)). The KGP types it links
  (`KotlinCommonOptions`, `KotlinTarget`, `KotlinPlatformType`) still exist at 2.5.0. That it works on 2.5.0 rests on source
  reading, not on a run.

### F5. The validator's marker setting and its isolation behaviour (established: source at 0.18.2)

- `nonPublicMarkers` is `public var nonPublicMarkers: MutableSet<String> = HashSet()`: a plain set, not a lazy property. The
  build task reads it through `project.provider { ... }`, so an entry added before the task graph is built is honoured, but a
  value that comes from a Gradle property or a settings object has to be resolved and added at a point where it is known. The
  Kotlin Gradle plugin's `annotatedWith` takes a provider directly
  ([ApiValidationExtension.kt](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/ApiValidationExtension.kt)).
- The marker's effect: both tools are documented to leave an annotated declaration out of the dump, and the annotation class
  itself stays in the dump (KotlinBottools' committed dump lists `ExperimentalBotToolsApi`). That the two drop the same
  declarations for a member and a nested class was not run (Gaps).
- Isolated projects: `BinaryCompatibilityValidatorPlugin.apply` calls `allprojects { configureProject(...) }`, and
  `Project.apiValidationExtensionOrNull` walks `generateSequence(this) { it.parent }` reading each parent's `extensions`
  until it finds one. The first project with the extension ends the walk. Applied once per module, as KotlinBottools' convention
  does, the module's own extension is found first and no parent is read; applied to the root only, as the README
  recommends, every module reads the root. The reporter in issue 298 hit "cannot access `Project.extensions` functionality on
  another project" under isolated projects, and the maintainer replied that "the migrated BCV is not prone to this particular
  issue, and resolving it for this project might be challenging because it may break projects using it". The tracker issue
  KT-78262 is `Declined` ([issue 298](https://github.com/Kotlin/binary-compatibility-validator/issues/298),
  [BuildTaskBase.kt at 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/BuildTaskBase.kt)).
  The per-module reading is derived from source; no isolated-projects run was made.

### F6. Other builds (common practice)

- **ktlint** (`pinterest/ktlint`, `master` on Kotlin 2.5.0): `@OptIn(ExperimentalAbiValidation::class) abiValidation()` for every
  published project; its move from the validator (pull request 3344, merged 2026-08-01) removed `kotlinx-binary-compatibility-validator`
  from the catalog and changed each committed `.api` by deleting a few lines
  ([KotlinCommonPlugin.kt](https://github.com/pinterest/ktlint/blob/master/build-logic/src/main/kotlin/KotlinCommonPlugin.kt),
  [PR 3344](https://github.com/pinterest/ktlint/pull/3344)). It uses no filters, so it says nothing about marker exclusion.
- **kotlinx.coroutines** (`kotlin_version=2.2.20`) and **kotlinx-io** (Kotlin 2.3.0): both use the Kotlin Gradle plugin's validation
  with the 2.2/2.3 DSL, `abiValidation { enabled = ... }` and `dependsOn(tasks.checkLegacyAbi)`. `enabled` throws on Kotlin 2.4.0 and later, so each has to rewrite its
  build when it moves up. **Ktor** (Kotlin 2.3.21) sets `enabled` through a bridge helper typed on the extension classes
  ([coroutines convention](https://github.com/Kotlin/kotlinx.coroutines/blob/master/buildSrc/src/main/kotlin/kotlin-jvm-conventions.gradle.kts),
  [kotlinx-io convention](https://github.com/Kotlin/kotlinx-io/blob/master/build-logic/src/main/kotlin/kotlinx/io/conventions/kotlinx-io-compatibility.gradle.kts),
  [Ktor convention](https://github.com/ktorio/ktor/blob/main/build-logic/src/main/kotlin/ktorbuild.compatibility.gradle.kts)).
- **kotlinx.serialization** (2.4.10) and **Okio** (2.2.21) still use the validator.

### F7. Dump format and KotlinBottools' dumps (common practice and observation of files)

- The Kotlin Gradle plugin's 2.2/2.3 extension named its dump "legacy" because it was "the legacy format (created by the
  Binary compatibility validator plugin)", and the dump engine files carry the validator's names (earlier finding F9). In
  ktlint's move the new dumps differ from the old by deleted lines only: `public static final field NAME Ljava/lang/String;`
  and `public synthetic fun <init> (...Lkotlin/jvm/internal/DefaultConstructorMarker;)V`. The cause of those deletions was not
  determined.
- KotlinBottools holds `bottools-core/api/bottools-core.api` (279 bytes: the two annotation classes `ExperimentalBotToolsApi`
  and `SupportedExtension`) and zero-byte dumps for five more modules. None contains a static-final field line or a
  `DefaultConstructorMarker` line. Whether `abiValidation()` reproduces them byte for byte, including the zero-byte files, was
  not run; the dump task writes `<project>.api` for an empty class set
  ([KotlinAbiDumpTaskImpl.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/tasks/abi/KotlinAbiDumpTaskImpl.kt)).
- KotlinBottools' `CONTRIBUTING.md` names `./gradlew apiDump`, and its `ApiValidationIntegrationTest` asserts `apiCheck` and
  `apiDump`. A move to the Kotlin Gradle plugin's tasks renames both.

## 4. How comparable projects do it

- **KotlinBottools** (`build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts`): applies
  `org.jetbrains.kotlinx.binary-compatibility-validator` per module and sets
  `apiValidation { nonPublicMarkers.add(BotToolsBuild.EXPERIMENTAL_MARKER) }`. The validator is read, not the Kotlin plugin's.
- **WebTools**: the validator in its multiplatform convention plugin only (earlier finding, section 4).
- **ktlint**: `@OptIn(ExperimentalAbiValidation::class) abiValidation()` in a binary plugin (`KotlinCommonPlugin`), on
  `kotlinExtension as KotlinJvmExtension`. The closest public build to this one's ABI setup, without a marker filter.
- **kotlinx.coroutines, kotlinx-io, Ktor**: the experimental Kotlin Gradle plugin DSL, at the Kotlin versions where it still
  had the 2.2/2.3 shape (F6).
- **kotlinx.serialization, Okio**: the validator.

## 5. Pitfalls and regrets

- **Experimental names under a stability promise.** `checkKotlinAbi`/`updateKotlinAbi` are the names JetBrains chose in 2.4.0
  after `checkLegacyAbi`/`updateLegacyAbi`; the opt-in text allows a further change in any release. A framework that exposes
  them as Stable Core names takes that risk onto itself, and a wrong guess is an incompatible change for every library.
- **The documentation lags the source.** The page shows `excluded {}`, which throws at 2.5.0; the earlier finding's "both
  spellings exist" no longer holds. A convention plugin written from the page fails at configuration.
- **A migration changes the committed dumps.** Under a stability promise, a switch from the validator's output to the Kotlin
  plugin's makes `apiCheck`/`checkKotlinAbi` fail on every library's first build after the framework upgrade until each runs the
  update task and commits the diff. ktlint's diff shows removed lines only, but it is a behaviour change nonetheless.
- **The validator applied to the root.** The README's advice (apply to the root only) is the form that is not isolated-projects
  safe; the per-module form is.
- **The validator's plain `MutableSet`.** The framework's settings are wired lazily; the validator needs the marker's value
  resolved when it is added (a one-line `afterEvaluate` or an equivalent).
- **A frozen tool on a moving compiler.** The validator links Kotlin Gradle plugin and compiler-library types
  (`KotlinCommonOptions`, `KotlinNativeTarget`, `HostManager`, `ExperimentalLibraryAbiReader`); it was last released against Kotlin
  1.9.22 with `compileOnly`, and a later Kotlin that removes one of those types would break it at class loading. None removed at
  2.5.0 among those checked (the others were not).
- **Empty modules.** `apiCheck` and `checkKotlinAbi` both fail until a dump file exists, and a module with no source needs a
  committed zero-byte file under the validator; the Kotlin plugin's behaviour for a zero-byte reference was not run.

## 6. Recommendation for this repository

Carry **option (c): the validator 0.18.2 now, applied once per module by the JVM library plugin, with a stated migration to
the Kotlin Gradle plugin's ABI validation.**

- **Why not the Kotlin Gradle plugin's validation now.** The check's task names and dump location are Stable Core, and the
  tool that offers them is, by its own opt-in, free to change both in any release. It changed names or DSL in 2.3.20 and
  2.4.0 (F3), and the documentation still describes spellings that throw. Using it now means the framework either promises names
  JetBrains does not, or hides them behind names of its own on day one. The validator's task names, file location, file format
  and marker setting are the ones the project already has, and a frozen project does not rename them. It costs KotlinBottools nothing to
  move.
- **Why not the validator for good.** It is in maintenance mode, it links compiler and Kotlin Gradle plugin types, and the
  one vendor statement about its future points to the Kotlin plugin. A framework that moves to later Kotlin releases cannot
  assume it keeps running; its end date is not stated.
- **What the migration has to preserve.** When the Kotlin plugin's validation drops `@ExperimentalAbiValidation`, the framework
  can switch the engine without an incompatible change only if the Stable Core names stay `apiDump` and `apiCheck`: the
  framework registers those two tasks itself and has them depend on `updateKotlinAbi` and `checkKotlinAbi`, with `check`
  depending on the check. The dump directory and file name need no change. The dump contents change, which libraries meet as a
  one-time re-dump (F7); whether that ships in a minor release, behind a setting that defaults to the validator, or only in
  `2.0.0` is a decision for the design, since a library's `apiCheck` fails until it re-dumps. The framework's own TestKit tests,
  which already assert the two tasks, the dump location and the marker exclusion for KotlinBottools, are the proof for each Kotlin
  bump; they are also the only run evidence on 2.5.0, since no public build applies the validator there.
- **Triggers to reconsider.** Reverse to the Kotlin plugin's validation before `1.0.0` if the validator fails the tests on
  2.5.0, if JetBrains declares the Kotlin plugin's validation stable, or if a Kotlin release breaks the validator and a
  validator release does not follow within the Kotlin release's cycle.
- **Multiplatform.** Either tool serves the multiplatform library plugin with the same directory; the validator's klib support
  is experimental and the Kotlin plugin's is part of the same experimental DSL. The decision above does not close that door.

## 7. Load-bearing claims

1. **The Kotlin Gradle plugin's ABI validation DSL is experimental at 2.5.0.** Quote: "The ABI Validation DSL is experimental
   and may be changed or removed in any future release." (`@RequiresOptIn` with `Level.ERROR`.) Source:
   [ExperimentalAbiValidation.kt at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/ExperimentalAbiValidation.kt). Kotlin 2.5.0, read 2026-12-06.
2. **The documentation labels it experimental and requires the opt-in.** Quote: `<primary-label ref="experimental-general"/>`
   and `@OptIn(org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation::class)`. Source:
   [gradle-binary-compatibility-validation.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/gradle/gradle-binary-compatibility-validation.md), last changed 2026-04-28, read 2026-12-06.
3. **Kotlin 2.5.0's notes announce no stable declaration.** The page "What's new in Kotlin 2.5.0", "Released: December 2, 2026",
   has no ABI-validation or binary-compatibility entry (a negative claim; the page's Gradle section lists the Kotlin settings
   plugin and the unused-return-value DSL only). Source:
   [whatsnew25.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/whatsnew/whatsnew25.md), read 2026-12-06.
4. **JetBrains reports the stabilization as complete, without a stable label.** Quote: "Completed Binary Compatibility Validator
   (BCV) stabilization and merged it into the Kotlin Gradle plugin after processing community feedback." Source:
   [KT-71297](https://youtrack.jetbrains.com/issue/KT-71297) (REST: `/api/issues/KT-71297`), entry "AUGUST 2026", read 2026-12-06.
5. **Task names and `check` wiring at 2.5.0.** Quotes: `const val NAME: String = "checkKotlinAbi"`, `const val NAME = "updateKotlinAbi"`,
   and `tasks.named("check") { checkTask -> checkTask.dependsOn(abiValidation.checkTaskProvider) }`. Sources:
   [KotlinAbiCheckTaskImpl.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/tasks/abi/KotlinAbiCheckTaskImpl.kt),
   [KotlinAbiUpdateTask.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/tasks/abi/KotlinAbiUpdateTask.kt),
   [AbiValidationAction.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/AbiValidationAction.kt). v2.5.0.
6. **Dump location and file name at 2.5.0.** Quote: `internal const val LEGACY_DEFAULT_REFERENCE_DUMP_DIR = "api"` and
   `internal const val LEGACY_JVM_DUMP_EXTENSION = ".api"`; the file is `projectName + LEGACY_JVM_DUMP_EXTENSION`. Source:
   [AbiValidationPaths.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/AbiValidationPaths.kt),
   [Configs.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/Configs.kt). v2.5.0.
7. **The old task names are temporary aliases.** Quote: "Short deprecation cycle: - create tasks with old names and deprecation
   warnings (current state) - throw exception if tasks with old names are used - remove tasks with old names". Source:
   [Configs.kt at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/Configs.kt). v2.5.0.
8. **The marker filter is `filters { exclude { annotatedWith } }`, and the old spelling throws at 2.5.0.** Quotes: `val annotatedWith:
   SetProperty<String>` (in `AbiFilterSetSpec`) and `get() = error("'excluded' property for filters is deprecated. Use 'exclude'
   instead.")`. Source:
   [AbiFiltersSpec.kt at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiFiltersSpec.kt). v2.5.0.
9. **The 2.2/2.3 DSL (`enabled`, `legacyDump`, `variants`) no longer works.** Quote: `error("Property 'enabled' was removed, to enable ABI
   validation call function abiValidation(), abiValidation { ... } or read abiValidation property.")`. Source:
   [AbiValidationExtension.kt at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/AbiValidationExtension.kt). v2.5.0.
10. **The 2.2.0 note introduced it as experimental.** Quote: "You can try it out in toy projects, but we don't recommend using
    it in production yet." and "The original binary compatibility validator continues to be maintained during this
    experimental phase." Source: [whatsnew22.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/whatsnew/whatsnew22.md). Kotlin 2.2.0.
11. **Kotlin 2.5.0 works with Gradle 9.7.1.** Quote: "Kotlin 2.5.0 is fully compatible with Gradle 8.14 through 9.8.1."
    Source: [whatsnew25.md](https://github.com/JetBrains/kotlin-web-site/blob/master/docs/topics/whatsnew/whatsnew25.md). Kotlin 2.5.0.
12. **The validator is in maintenance mode, with Kotlin support still delivered.** Quote: "This plugin is in maintenance mode.
    Fixes for critical bugs and support for current versions of Kotlin continue to be delivered. The implementation of new
    features has been stopped in favor of adding them to the experimental binary compatibility validation in the Kotlin Gradle
    plugin". Source: [README](https://github.com/Kotlin/binary-compatibility-validator/blob/master/README.md), read 2026-12-06 (0.18.2).
13. **The validator's tasks and `check` wiring.** Quote: "`apiCheck` — builds the project and checks that project's public API is
    the same as golden value in project `api` subfolder. This task is automatically inserted into `check` pipeline". Source:
    [README](https://github.com/Kotlin/binary-compatibility-validator/blob/master/README.md), 0.18.2.
14. **0.18.2 is the newest validator release and is on Central.** Quote: `<release>0.18.2</release>`, `<lastUpdated>20260902154228</lastUpdated>`.
    Source: [maven-metadata.xml](https://repo1.maven.org/maven2/org/jetbrains/kotlinx/binary-compatibility-validator/maven-metadata.xml), read 2026-12-06. The release page: "Prevent configuration crash on hosts unrecognized by Kotlin/Native" ([0.18.2](https://github.com/Kotlin/binary-compatibility-validator/releases/tag/0.18.2)).
15. **The validator's marker setting is a plain set.** Quote: `public var nonPublicMarkers: MutableSet<String> = HashSet()`. Source:
    [ApiValidationExtension.kt at 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/ApiValidationExtension.kt). 0.18.2.
16. **The validator's extension lookup walks parent projects, and the isolated-projects fix was declined.** Quote (source):
    `generateSequence(this) { it.parent } .map { it.extensions.findByType(ApiValidationExtension::class.java) } .firstOrNull { it != null }`
    in [BinaryCompatibilityValidatorPlugin.kt at 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/BinaryCompatibilityValidatorPlugin.kt);
    quote (reply): "the migrated BCV [is not prone to this particular issue], and resolving it for this project might be
    challenging because it may break projects using it." in [issue 298](https://github.com/Kotlin/binary-compatibility-validator/issues/298);
    quote (tracker): "The current implementation of BCV in KGP is already written in a project isolation way" in
    [KT-78262](https://youtrack.jetbrains.com/issue/KT-78262) (state `Declined`). 0.18.2, read 2026-12-06.
17. **ktlint runs the Kotlin plugin's validation on Kotlin 2.5.0 and its dumps changed by deleted lines only.** Quote: `@OptIn(ExperimentalAbiValidation::class)
    abiValidation()` in [KotlinCommonPlugin.kt](https://github.com/pinterest/ktlint/blob/master/build-logic/src/main/kotlin/KotlinCommonPlugin.kt)
    and `kotlin = "2.5.0"` in its `gradle/libs.versions.toml`; the diff of [PR 3344](https://github.com/pinterest/ktlint/pull/3344)
    ("Migrate BCV", merged 2026-08-01) shows e.g. `-	public synthetic fun <init> (Lkotlin/jvm/functions/Function0;Lcom/pinterest/ktlint/rule/engine/core/api/RuleId;Lkotlin/jvm/internal/DefaultConstructorMarker;)V`. Read 2026-12-06.
18. **kotlinx.coroutines and kotlinx-io use the old experimental DSL on older Kotlin.** Quote: `abiValidation { enabled = abiCheckEnabled }`
    and `dependsOn(tasks.checkLegacyAbi)`, with `kotlin_version=2.2.20`. Sources:
    [coroutines `kotlin-jvm-conventions.gradle.kts`](https://github.com/Kotlin/kotlinx.coroutines/blob/master/buildSrc/src/main/kotlin/kotlin-jvm-conventions.gradle.kts),
    [kotlinx-io `kotlinx-io-compatibility.gradle.kts`](https://github.com/Kotlin/kotlinx-io/blob/master/build-logic/src/main/kotlin/kotlinx/io/conventions/kotlinx-io-compatibility.gradle.kts). Read 2026-12-06.
19. **The Kotlin plugin's ABI toolchain follows the project's compiler version.** Quote: "For all other versions, the toolchain
    corresponding to [compilerVersion] will be used". Source:
    [Configs.kt at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/abi/internal/Configs.kt). v2.5.0.

## 8. Gaps

- **No run was made.** Nothing was built or executed, so these are from source and files only: that the validator 0.18.2
  runs on the Kotlin Gradle plugin 2.5.0, that it works per module under isolated projects, that `abiValidation()` writes the
  same bytes for KotlinBottools' six committed dumps (including the zero-byte ones), and that the `exclude { annotatedWith }`
  filter drops the same declarations as `nonPublicMarkers` for a class, a member and a nested class. The framework's TestKit
  tests decide each.
- **No stable date.** No statement was found on when, or whether in 2.6.0, JetBrains removes `@ExperimentalAbiValidation`; the
  tracker's "stabilization completed" (August 2026) sits beside a 2.5.0 that is still experimental. The roadmap's next update is
  February 2027.
- **No validator end-of-life date**, and no statement on how long "support for current versions of Kotlin" runs.
- **The cause of the dump differences** in ktlint's move (static-final field lines, synthetic constructor lines) was not
  determined, so whether KotlinBottools' or another library's dump would change on a given class was not established beyond the
  six KotlinBottools files, none of which contains those constructs.
- **WebTools, MyGameTools and GeneralTools dumps** were not read; only KotlinBottools' were (WebTools applies the validator in its
  multiplatform convention plugin, per the earlier finding).
- **Public use of the validator on Kotlin 2.5.0** was searched for (kotlinx.serialization, Okio, ktlint, Ktor, coroutines,
  kotlinx-io) and not found; the code-search API was rate-limited, so the search covered those six repositories' build files, not
  the wider ecosystem.
