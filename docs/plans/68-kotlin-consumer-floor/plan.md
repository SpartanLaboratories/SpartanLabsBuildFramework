# Plan: the Kotlin a library promises its consumers

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#68][i68], "The Kotlin a library promises its consumers",
  point by point in [section 1](#how-the-points-of-the-issue-are-met).
- **Architecture:** unit 7, slug `kotlin-consumer-floor`, of the roadmap after 1.0.0: sections 8 and 10.1 of its
  [architecture](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order). The framework's design is
  [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md), sections 6.3, 6.4 and 6.6.
- **Research:** [`research/README.md`](research/README.md) and its three findings files.
- **Branch:** `feat/issue-68-kotlin-consumer-floor`, cut from `main` at `197ce0f`. The plan is committed with the work.
- **What this plans:** the setting `spartanBuild.kotlinFloor`, the published standard library that follows it, the
  published-output check `verifyKotlinFloor`, the documents and the tests.
- **Status:** planning only. **Target version:** `1.1.0` while that is unreleased when this lands, `1.2.0` otherwise.

Paths are shortened once. `B/` is `build-base/src/main/kotlin/com/spartanlabs/build/`, `J/` is
`build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/` and `M/` is
`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/`. `TB/`, `TJ/` and `TM/` are
`src/test/kotlin/com/spartanlabs/testing/` of those three modules, and `A/` is that folder of `acceptance-tests`. Line
numbers are those of the baseline.

## 1. Requirements

`spartanBuild` gains a setting for the Kotlin a library promises to those who compile against it, `kotlinFloor`, the
counterpart of `javaFloor`, and `build-publishing` gains a published-output check that holds a module to it,
`verifyKotlinFloor`.

1. The setting names the Kotlin release the library is built to, in full: `kotlinFloor = "2.3.0"` means language
   version 2.3 and standard library 2.3.0.
2. It has no default. Unset, nothing moves: every class path, published file and check is what it is today, and
   `verifyKotlinFloor` is skipped.
3. While it is set, it is the default of the language version, which the API version follows as it does today, and of
   the `kotlin-stdlib` the library publishes. What a script states itself wins, wherever it stands and in either order
   of the plugins. The check then fails it when it is above the floor.
4. The check reads what a consumer's compiler reads: the module's own classes and module files, the standard library
   its consumers compile against, and what its `api` dependencies expose, their standard library and their own Kotlin
   classes. It names the dependency at fault. Versions compare by major and minor number: lower passes, and so does a
   newer patch of the floor's own line, as 2.3.21 does at a floor of 2.3.0. `implementation` dependencies are not looked
   at.
5. A missing standard library is never a finding. The module's own classes are held to the floor all the same: a Gradle
   plugin module may compile against Gradle's own standard library, and its classes are still read by its consumers'
   compiler. A version catalog publishes no jar, and the check is off there.
6. The check is always part of `check` in a module that publishes a jar. It has no switch of its own: the setting is the
   switch, also when it comes from an environment variable, a system property or a `ValueSource`. It deletes the report
   of an earlier run before anything can fail. Its texts say "module" and not "library".
7. A value that is no Kotlin release in full, such as `"2.3"`, fails every build that needs it with a message that
   names the setting. A build that does not need it, such as `help`, runs. `"2.2.0"` is accepted, with the Kotlin
   plugin's own warning that 2.2 is deprecated.
8. In a module without the JVM library plugin the setting moves nothing, as `javaFloor` moves nothing there, and the
   check still holds the module to it.
9. A library's tests keep the standard library that `kotlin-test` 2.5.0 asks for.
10. The setting's name and the task's name are Stable Core: they stay through `1.x`.

### How the points of the issue are met

| # | Point | Built in | Proved by |
|---|---|---|---|
| 1 | A setting for the Kotlin a library promises its consumers, open by parameter as `javaFloor` is. | [5.1](#51-the-setting) | `KotlinFloorDeterministicTest`, `SpartanBuildExtensionComponentTest` |
| 2 | The published standard library follows it. | [5.2](#52-the-published-standard-library) | `KotlinStandardLibraryComponentTest`, `CompilationIntegrationTest`, `KotlinFloorEndToEndTest` |
| 3 | A published-output check holds what is published to it. | [5.3](#53-the-check) to [5.6](#56-findings-and-texts) | `VerifyKotlinFloorComponentTest`, `KotlinFloorCheckIntegrationTest`, `KotlinFloorEndToEndTest` |
| 4 | Unset, a library publishes what it does today. | [5.1](#51-the-setting) to [5.3](#53-the-check) | `ChecksWiringIntegrationTest`, `LibraryConventionsEndToEndTest` |
| 5 | A module that publishes no Kotlin standard library passes the check. | [5.3](#53-the-check) | `KotlinDslModuleEndToEndTest`, `VersionCatalogModuleComponentTest` |

Point 5 departs from the issue's words in one place. A missing standard library is no finding, but the module's own
classes are held to the floor too: a consumer's compiler reads them whatever standard library is published. So a Gradle
plugin module without a published standard library fails when its classes are above the floor.

## 2. Current state

Baseline of the code: `197ce0f`.

### 2.1 What the framework does today

1. **The settings.** `SpartanBuildExtension` (`B/SpartanBuildExtension.kt:37`) has `javaFloor` (`:46`),
   `javaToolchain` (`:54`), `kotlinLanguageVersion` (`:62`) and `kotlinApiVersion` (`:71`). The base plugin lays the
   conventions and makes three settings final once read (`B/BuildBasePlugin.kt:27-41`). The language version's
   convention is the constant `"2.5"` (`:31`).
2. **The compilers.** The JVM library plugin gives Kotlin's options the language version, the API version and the
   `jvmTarget` as conventions (`J/BuildJvmLibraryPlugin.kt:80-108`), and every Kotlin compile task its
   `-Xjdk-release` (`:97-100`). An unknown version fails with the message of `J/SettingValues.kt:46-50`.
3. **The standard library.** No source of the three plugin modules names it. A library publishes the one the Kotlin
   plugin adds, at the plugin's own version.
4. **The checks.** `configureChecks` (`M/Checks.kt:43-50`) is called at `M/BuildPublishingPlugin.kt:72`. It registers
   the release-metadata check in every module and, once the Kotlin plugin is applied, the four checks of the jar
   (`:64-87`). Each check of the jar builds none of its inputs while it is off (`:199-209`).
5. **The published outputs** a check reads come from one interface (`M/PublishedOutputs.kt:33-48`), implemented for
   Kotlin/JVM (`:84-108`). The module's kind, `ModuleKind`, says which publication is the main one and whether it has a
   jar.
6. **The API reference** reads the language version from the compile options (`M/KotlinVersions.kt`,
   `M/ApiDocs.kt:63-66`), so it follows whatever default those options get.

A module with the Kotlin plugin alone, and one with `kotlin-dsl`, take no version from `spartanBuild`.

### 2.2 The facts this work rests on

- **The language version of the Kotlin plugin 2.5.0.** 2.1 and lower are not supported, 2.2 is deprecated with a
  warning, and 2.5 is the default ([research](research/README.md#facts-beside-the-findings)).
- **A compiler reads one line ahead, mostly.** Kotlin does not promise it
  ([evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html)).
- **The standard library's version** is `coreLibrariesVersion`, a plain `String`, on the Kotlin plugin 2.5.0. From
  2.5.20-Beta1 it is the property `coreKotlinLibrariesVersion`, final once read, whose default is `compilerVersion`
  ([findings](research/published-standard-library.md)).
- **What tells a jar's Kotlin** is the `@kotlin.Metadata` annotation of each class and the head of each
  `META-INF/*.kotlin_module`; a compiler refuses a module file even where nothing of the jar is used
  ([findings](research/kotlin-version-of-a-jar.md)).
- **What a consumer compiles against** is the module's `api` and `compileOnlyApi` dependencies, resolved as a compile
  class path. The module's own compile class path does not show it, since `implementation` dependencies raise its
  versions ([findings](research/consumer-compile-class-path.md)).
- **Every part was tried** in throwaway builds on Gradle 9.7.1 with the configuration cache, on the Kotlin plugin 2.5.0
  and 2.5.20-Beta1, beside the framework's released plugins and in each kind of module
  ([research](research/README.md#tried-beside-the-findings)).

### 2.3 Where this repository holds a Kotlin floor by hand

None of these changes here. A module of this repository can state the setting only once a release of the framework that
has it builds the module.

| Where | What it holds | Verdict |
|---|---|---|
| `build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts:31-32` and `gradle/build.versions.toml` | the markers: language and API version 2.3, standard library 2.3.0 | stays; moves to the setting with [#80][i80], from which on a release of the framework builds the markers |
| `build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts:28-33` | the framework's own modules at 2.4 | stays; from [#79][i79] on a release of the framework builds these modules, and they can state the setting once that release has it |
| `test-harness/build.gradle.kts:33`, `acceptance-tests/build.gradle.kts:32` | an API version in modules that are not published, pinned by a gating test of each | stays |
| `A/support/acceptance/LibrarySample.kt:240-247` | a strict pin of `kotlin-stdlib` | stays; other tests hold the pin |

### 2.4 What the tests and documents pin

| What | Where | Moves with |
|---|---|---|
| The names of the checks' tasks | `TM/gating/build/publishing/ChecksNamesGatingTest.kt:20-43` | [5.3](#53-the-check) |
| The five checks of a library | `TM/gating/build/publishing/PluginAppliesGatingTest.kt:66-77` | [5.3](#53-the-check) |
| A script that sets every setting | `TB/integration/build/BuildScriptIntegrationTest.kt:36-47` | [5.1](#51-the-setting) |
| The message of an unknown language version | `TJ/deterministic/build/jvm/SettingValuesDeterministicTest.kt:62-70` | [5.2](#52-the-published-standard-library) |
| Every Kotlin block of the README builds | `A/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt` | [8.1](#81-the-documents-that-move) |
| The README's coordinate and the CHANGELOG's section are at the version | `ReleaseDocumentsGatingTest` of `build-logic` | [8.3](#83-the-version) |

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| 1 | The forms of [section 6](#6-file-by-file-changes) compile in these modules in explicit API mode and pass detekt. They were tried at Kotlin 2.4 in throwaway builds, with Gradle's plugin validation, and not as part of this repository. | The form changes in its file, the design does not, and `final-implementation.md` says what differs. |
| 2 | The final release of 2.5.20 keeps the beta's property: its name, its `compilerVersion` default and its finality. | A build with the setting fails loudly while it is configured, and a fix release follows. |
| 3 | An IDE import of a library with the setting works. None was tried. | The part that fails on import is mended; the design does not rest on an IDE. |
| 4 | The design holds on Gradle's newer 9.x releases. No build on 9.9.4 was tried. | It is found when [#70][i70] moves the tested Gradle, and mended there. |
| 5 | CI reaches Maven Central for the Kotlin plugin 2.5.20-Beta1, a released and immutable artifact. | The end-to-end class that names it fails and says so. |

## 4. Non-goals

- **Multiplatform modules,** which are [#15][i15]'s.
- **The floors that libraries and this repository hold by hand.** Each moves with its own work
  ([2.3](#23-where-this-repository-holds-a-kotlin-floor-by-hand)).
- **`implementation` dependencies,** and the standard library a consumer runs with.
- **An allowance of one line ahead.** Kotlin does not promise it. It can be added later without a break.
- **A switch for the check, or a list of dependencies it passes over.** Nothing needs one, and each can be added later
  without a break.
- **The open defects of the other checks:** an earlier report left in place ([#87][i87]), a setting from a value source
  that leaves a check out of `check` ([#91][i91]), texts that say library ([#92][i92]) and two jars of one name
  ([#95][i95]). The new check has none of them, and the other checks are not changed here.

## 5. Design

The setting is one value with three readers: the base plugin takes the default language version from it, the JVM library
plugin the default version of the published standard library, and the publishing plugin's check the line that nothing
published may be above.

| Module | Language version | Published `kotlin-stdlib` | `verifyKotlinFloor`, setting set |
|---|---|---|---|
| with the JVM library plugin | the floor's | the floor | holds the module |
| a Gradle plugin module or a library with the Kotlin plugin alone | unchanged | unchanged | holds the module |
| `kotlin-dsl` without the JVM library plugin | unchanged | none | holds the classes and `api` dependencies |
| version catalog | – | none | off |

The second and third rows are of modules without the JVM library plugin. With it, a Gradle plugin module is in the first
row.

### 5.1 The setting

- **`kotlinFloor: Property<String>`** on `SpartanBuildExtension`, between `javaToolchain` and `kotlinLanguageVersion`.
  It has no convention.
- **The language version follows it.** `kotlinLanguageVersion`'s convention becomes the floor's `major.minor`, and
  `"2.5"` while the floor is unset. The API version needs nothing: unset, it is the language version.
- **The floor is validated where it is read,** inside the `map` that derives the language version. An invalid one throws
  only when a build reads the language version, and its message names `kotlinFloor`. A bare substring would blame
  `kotlinLanguageVersion` for `'2'`.
- **It is final once read.** On the Kotlin plugin 2.5.0 the published standard library is written once, after the
  scripts, so a later value has to be an error and not half applied. Nothing reads it before that.
- **One rule and one message** serve every reader, `kotlinFloorRelease` in `build-base`. It is public behind
  `@ExperimentalSpartanBuildApi`, because `build-jvm-library`, `build-publishing` and later [#15][i15]'s plugin need it
  and `internal` does not cross modules. `checkFrameworkVersion` already guarantees one version of `build-base` beside
  them.
- **What is a release:** three whole numbers from 0 to 255 whose `kotlin.KotlinVersion` prints exactly what was
  written. That refuses `2.3`, `2.3.0-RC`, `2.3.0.1`, `+2.3.0`, `2.03.0`, digits of other scripts and a number above
  255, without a regular expression.

**Not:** a value type of the framework's own, since Kotlin's compares and prints already. A provider on the extension,
which is one more public member while the task needs the text. A copy of the rule in each module: `FrameworkVersion.kt`
is copied because it checks the version of `build-base` itself, which does not hold here.

### 5.2 The published standard library

The JVM library plugin feeds the Kotlin plugin's own value for the version. The Kotlin plugin then handles by itself a
`kotlin-stdlib` the script declares, a BOM or a constraint, `kotlin.stdlib.default.dependency=false`,
`kotlin-stdlib-jdk8`, and `kotlin-reflect` or `kotlin-test` declared without a version, which follow the floor.

The plugin carries both ways to feed that value:

| | Kotlin plugin 2.5.0, which the framework carries | From 2.5.20 |
|---|---|---|
| The value | `coreLibrariesVersion`, a plain string | `coreKotlinLibrariesVersion`, a property |
| The way | written once, in an `afterEvaluate` action inside another, where it is still the plugin's own version | the property's convention, given while the plugin is applied |
| Found | as a member of the extension | by its name, since the framework cannot compile against a newer Kotlin plugin than it carries |

- **A root script may name a newer Kotlin plugin,** and the build then uses it (`README.md:143-145`, and the roadmap's
  [assumption A11](../65-roadmap-after-1-0-0/architecture.md#3-assumptions)). The released framework runs on
  2.5.20-Beta1 today: `check`, the API reference and a publish pass.
- **The 2.5.0 way alone does not serve there.** It reads, compares and writes, and reading the new property makes it
  final: every build with the setting fails while it is configured, "The value for extension 'kotlin' property
  'coreKotlinLibrariesVersion' is final and cannot be changed any further."
- **Writing without comparing** would overwrite what a script stated.
- **`afterEvaluate` stands here** although Gradle advises against it, because the Kotlin plugin 2.5.0 takes the value as
  a plain string. The publishing plugin has an action inside another for the same reason of order
  (`M/BuildPublishingPlugin.kt:75-86`).

What the plugin does on 2.5.0: the standard library is written once the scripts have run. A `coreLibrariesVersion` that
a script states at the plugin's own version looks like none stated. A script that resolves a class path while it runs
has the plugin's version fixed there, and the check finds it.

**An invalid floor** leaves the standard library alone, so `help` runs. Every Kotlin compile task gets the validated
floor as an optional input and fails on it. Without that input, a script that states the language version itself would
compile and publish the Kotlin plugin's own standard library without a word.

**What fails elsewhere.** A floor of `"9.9.0"` is a release by its form and fails on the language version, so that
failure also says that the setting follows `kotlinFloor` while it is unset. A floor of 2.1 or older fails in the
compiler's own words, and a release that does not exist fails when Gradle resolves it. The plugin checks no more, as
with the other settings.

### 5.3 The check

`verifyKotlinFloor` is the fifth check of the jar and the sixth published-output check.

- **Registered** with the other checks of the jar, once the Kotlin plugin is applied.
- **Part of `check`** in every module that publishes a jar, whether or not the setting is set.
- **Skipped** in a module that publishes none, and while `kotlinFloor` is unset.
- **Builds nothing while off.** Each input is switched by `publishesJar && kotlinFloor is set`, always through
  `flatMap`, and both sides of a switched file input are the `elements` of a file collection. With `map`, a floor from
  an environment variable, a system property or a `ValueSource` loses the tasks that build the files. With an empty file
  property on the side that is off, the build fails: "Cannot query the value of this provider because it has no value
  available." The other checks keep their `filesWhen`: their callers lose nothing by it, and [#91][i91] is a change of
  its own.
- **Not before a publication,** as `verifyJavaFloor` is not.

```mermaid
flowchart LR
    F["spartanBuild.kotlinFloor"] --> T["verifyKotlinFloor"]
    J["the module's jar"] --> T
    M["module metadata of the main publication"] --> T
    A["api and compileOnlyApi"] --> C["kotlinFloorClasspath"]
    C -->|"jars and their components"| T
    C -->|"resolved graph, as records"| T
    T --> R["report, or one VerificationException"]
```

### 5.4 What consumers compile against

A resolvable configuration of the check's own, `kotlinFloorClasspath`, holds it.

- **Parents:** `api`, and `compileOnlyApi` where `java-library` is applied.
- **Attributes:** those of `compileClasspath`, with library elements `jar`. They are copied lazily with
  `attributes.addAllLater`, which is incubating, unchanged from Gradle 9.1.0 to 9.9.4, and has no stable equal: a copy
  made when the configuration is created would read the attributes too early in a build that realizes every
  configuration.
- **Stable API otherwise:** `register` with `isCanBeConsumed = false`, and not the incubating `resolvable`.
- **Artifacts of module and project components only.** A file that belongs to neither, Gradle's API with its own Kotlin
  among them, is in no consumer's metadata.
- **Registered once,** in the Kotlin hook of `configureChecks`, and looked up by name in `kotlinJvmOutputs`. A
  registration inside that function would be a second one: the component tests call it on projects that have both
  plugins already.

**The resolved graph** is turned into plain serializable records before it reaches the task, `ConsumerGraph`:
`ResolvedComponentResult` itself is no input, and plain values work under Gradle's advice both before and after 9.8.
The records hold each `kotlin-stdlib*` module at its selected version, who asks for which version through which of the
module's own dependencies, Gradle's selection reasons, and for each component the dependencies of the script it comes
through. Two steps stay apart: Gradle's types to records, which the nested builds prove, and records to findings, a pure
function with deterministic tests.

- **The selected version decides,** not a request.
- **Askers above the floor are named,** each with the dependency of the script it comes through. An asker that is the
  module itself is the script's own declaration. An asker whose version is a range or does not parse is not counted as
  above.
- **Where no asker is above the floor,** because a `force` or a rule raised the version or a range let it in, the
  finding gives Gradle's reasons for it, all of them and in Gradle's order.
- **The requested version** is read from `ModuleComponentSelector.versionConstraint`, not from the display name.
- **A selected version without two leading whole numbers** fails the check.
- **The jar of a standard library** is scanned like any other, but a component already reported by its version is not
  reported again.

**The module metadata** is read for one case the class path does not show: `versionMapping` publishes the versions of
the module's own class paths. In the variants whose `org.gradle.usage` is `java-api`, both `dependencies` and
`dependencyConstraints` count, since a dependency without a version has it in the constraints. The version is
`strictly`, else `requires`, else `prefers`, and ranges are passed over. A module is reported from the metadata only
where the class path has no finding for it.

### 5.5 What a jar says

The plugin reads it with a small reader of its own. `kotlin-metadata-jvm` reads no class file, ASM refuses class files
newer than it knows, and neither is on the plugin's run-time class path today, which keeps its POM as it is. For a jar
or a folder:

- every `*.class` outside `META-INF/` that carries `Lkotlin/Metadata;` in `RuntimeVisibleAnnotations`, of the kinds 1,
  2 and 5 (`k`; absent means 1): its `mv`, and whether `xi` has the bit 2 of a pre-release compiler (absent means 0);
- the head of every `META-INF/<name>.kotlin_module`, one level deep: a big-endian count, then that many numbers. A count
  below 0 or above 1024 is a corrupted file.

It is a finding when the major and minor number are above the floor's, or when the pre-release bit is set, since every
release compiler refuses such a class at any version. A missing minor number is 0, and an empty version is no finding.
A `u4` length is read as unsigned. What does not parse is a failure, never a pass.

`KotlinLine(major, minor)` stands for "major and minor". `kotlin.KotlinVersion` does not fit there: with it 2.3.21 is
above 2.3.0, and a number above 255 in a file is refused.

The reader's walk over a jar or folder is its own. `JavaFloorScan`'s decides by versioned folders and reads eight bytes
of each class, so sharing it would add a parameter for each difference.

### 5.6 Findings and texts

One finding stands for each jar and version: it names one entry and counts the rest. A class of a pre-release compiler
has a finding of its own kind, whatever its version. The order is the module's own classes, module metadata, standard
libraries, classes of dependencies.

```text
> :lib:verifyKotlinFloor: the module breaks its Kotlin 2.3.0 floor (Kotlin metadata and kotlin-stdlib up to 2.3):
  - lib-2.0.jar!com/example/Widget.class: Kotlin metadata 2.5.0, above 2.3 (and 41 more entries of this jar)
  - org.jetbrains.kotlin:kotlin-stdlib:2.5.0, above 2.3: asked for by com.example:newer:1.0, through project ':middle'
  - newer-1.0.jar!com/example/newer/Newer.class: Kotlin metadata 2.5.0, above 2.3 (and 12 more entries of this jar), of com.example:newer:1.0, through project ':middle'
```

The other forms, letter for letter:

```text
maven/module.json: variant 'apiElements' publishes org.jetbrains.kotlin:kotlin-stdlib:2.4.10, above 2.3
org.jetbrains.kotlin:kotlin-stdlib:2.5.0, above 2.3: asked for by this module's script
org.jetbrains.kotlin:kotlin-stdlib:2.5.0, above 2.3: no dependency asks for a fixed version above 2.3; Gradle's reasons for it: requested, forced
lib-2.0.jar!com/example/Widget.class: compiled by a pre-release Kotlin compiler (metadata 2.3.0), which every release compiler refuses
```

- "(and 1 more entry of this jar)" and "of this folder" are the other forms of the count, and a finding of one entry has
  none.
- Several askers of one version are joined with "; ". An asker that is itself the script's dependency has no "through".
- A dependency's finding ends ", of <component>", and ", through <dependencies>" unless the component is the script's
  own dependency. Components go by Gradle's display names.

The hint, the failure's last line: "Compile the module at the floor, take an older version of the dependency or declare
it with implementation, or raise spartanBuild.kotlinFloor. A compiler often reads one line ahead, which Kotlin does not
promise, so the check holds the module to the floor's own line."

The report, `build/reports/kotlin-floor/verifyKotlinFloor.txt`:

```text
kotlin floor 2.3.0 (Kotlin metadata and kotlin-stdlib up to 2.3): 12 Kotlin classes in 1 jar, 1 metadata file, 340 Kotlin classes in 5 dependency jars
```

### 5.7 Failures, mutability and concurrency

- **Expected failures are `Result` inside and one exception at the edge:** `InvalidUserDataException` for the setting,
  `VerificationException` for findings, `GradleException` for a file that is missing or cannot be read, as the other
  checks have, and for a version that cannot be compared.
- **Nothing passes unread.** A file the reader cannot parse fails the check.
- **Immutable.** Records, stamps and scans are values with read-only lists and maps. No object keeps state between
  calls.
- **Threads.** Plugins and registrations run on the thread that configures the project. Scans run synchronously on the
  task's thread. A scan opens one entry at a time and closes its archive.

### 5.8 Seams and tiers

| Surface | Open or closed | Tier |
|---|---|---|
| `spartanBuild.kotlinFloor` | open by parameter | Stable Core |
| The task name `verifyKotlinFloor` | closed | Stable Core |
| `kotlinFloorRelease` | closed, behind `@ExperimentalSpartanBuildApi` | Experimental |
| The configuration's name, the report and the failure texts | – | no promise, as today |
| The task, the scans and the records | closed: `internal` | not API |

No Supported Extension seam is added, so no module gains `markers-core`.

## 6. File-by-file changes

Every public or `internal` type, function and property gets KDoc that says what and not how, with `@param`, `@return`
and `@throws` where they apply. Detekt's limits hold with no baseline entry: 11 functions a file with private ones
counted, 60 lines and complexity 14 a function, 5 parameters a function and 6 a constructor, 2 `return`s, 2 `throw`s
and no spread operator. It also refuses a number other than -1, 0, 1 and 2 outside a named constant, and a file that
begins with its only class and has another name. Log lines are [section 7](#7-logging-events)'s.

### 6.1 `B/SpartanBuildExtension.kt`, changed

The new property, after `javaToolchain` (`:54`), and the new KDoc of `kotlinLanguageVersion` (`:56-62`):

```kotlin
/**
 * The Kotlin release the library promises to those who compile against it, written in full, such as `"2.3.0"`. No
 * default.
 *
 * In a module with the JVM library plugin, its major and minor number are the default of [kotlinLanguageVersion], and
 * the release is the default of the `kotlin-stdlib` the library publishes. A language version or a standard library
 * that a script states itself wins. In a module with the publishing plugin, `verifyKotlinFloor` holds what is
 * published to it.
 *
 * A value that is no Kotlin release in full fails a build that needs it. It is final once read: a script that sets it
 * after that fails.
 */
public abstract val kotlinFloor: Property<String>

/**
 * The Kotlin language version the library compiles at, as `"major.minor"`. Default: the major and minor number of
 * [kotlinFloor] while that is set, and `"2.5"` otherwise.
 *
 * It is for the plugin that compiles the library; the base plugin only gives the setting its default. A version the
 * Kotlin plugin does not know fails a build that needs the value.
 */
public abstract val kotlinLanguageVersion: Property<String>
```

The class KDoc's sentence on final settings (`:24-28`) names `[kotlinFloor]` beside the three, and adds: "A plugin may
read [kotlinFloor] as soon as the script has run."

### 6.2 `B/BuildBasePlugin.kt`, changed

In `setDefaults` (`:27-41`), which gains `@OptIn(ExperimentalSpartanBuildApi::class)`:

```kotlin
kotlinLanguageVersion.convention(
    kotlinFloor.map { floor -> kotlinFloorRelease(floor).getOrThrow().let { "${it.major}.${it.minor}" } }
        .orElse(DEFAULT_KOTLIN_VERSION),
)
// ...
listOf(javaToolchain, kotlinFloor, testSets.packageRoot, testSets.packageSuffix).forEach { it.finalizeValueOnRead() }
```

Nothing is read while the plugin is applied. A `map` that throws fails whatever reads the language version.

### 6.3 `B/KotlinFloor.kt`, new

```kotlin
/**
 * The Kotlin release that `spartanBuild.kotlinFloor` names.
 *
 * It is Experimental: it is for the plugins built on the base plugin, and may change in a minor release.
 *
 * @param floor the value of the setting.
 * @return the release, or a failure holding an [org.gradle.api.InvalidUserDataException] when [floor] is not a release
 *   written in full: three numbers from 0 to 255 joined by dots, with no sign, leading zero or suffix.
 */
@ExperimentalSpartanBuildApi
public fun kotlinFloorRelease(floor: String): Result<KotlinVersion>   // kotlin.KotlinVersion of the standard library
```

The body splits at `.`, reads each part with `toIntOrNull`, keeps numbers from 0 to
`KotlinVersion.MAX_COMPONENT_VALUE`, builds a `KotlinVersion` from three of them and accepts it when it prints exactly
`floor`. The failure's message: "spartanBuild.kotlinFloor is not a Kotlin release: '2.3'. It takes a release in full,
such as '2.3.0'." Pure, with no thread assumption.

### 6.4 `B/ExperimentalSpartanBuildApi.kt`, changed, KDoc alone

The list of what carries the marker (`:3-10`) gains `[kotlinFloorRelease]`.

### 6.5 `build-base/api/build-base.api`, changed

One line, `getKotlinFloor`, from `./gradlew apiDump`. The dump leaves the marked function out. `build-jvm-library` and
`build-publishing` have no API change.

### 6.6 `J/KotlinStandardLibrary.kt`, new

```kotlin
/**
 * Makes `spartanBuild.kotlinFloor` the default of the version of the Kotlin standard library the module publishes.
 * Unset, and with a value that is no release, the version is the Kotlin plugin's.
 *
 * It is for the thread that configures the project.
 *
 * @param kotlin the module's Kotlin extension.
 * @param floor the setting.
 */
@OptIn(ExperimentalSpartanBuildApi::class, ExperimentalKotlinGradlePluginApi::class, ExperimentalBuildToolsApi::class)
internal fun Project.followKotlinFloor(kotlin: KotlinJvmProjectExtension, floor: Property<String>) {
    // An invalid floor leaves the standard library alone: every Kotlin compile task fails on it and names the setting.
    val release = floor.map { kotlinFloorRelease(it).getOrNull()?.toString() }
    val property = coreKotlinLibrariesVersion(kotlin)
    if (property != null) {
        property.convention(release.orElse(kotlin.compilerVersion))
    } else {
        // Inside another afterEvaluate, so that it runs after every action the script and the plugins have added.
        afterEvaluate { afterEvaluate { writeStandardLibrary(kotlin, release) } }
    }
}

// The floor is asked first: with none, the extension's value is not read, so a build without the setting is untouched.
private fun Project.writeStandardLibrary(kotlin: KotlinJvmProjectExtension, release: Provider<String>)

/**
 * The Kotlin plugin's property for the version of the core Kotlin libraries, which it has from 2.5.20 on.
 *
 * @param kotlin the module's Kotlin extension; any object, so that a stand-in serves.
 * @return the property of a public method `getCoreKotlinLibrariesVersion()` without parameters; `null` without one.
 */
internal fun coreKotlinLibrariesVersion(kotlin: Any): Property<String>?
```

- `writeStandardLibrary` sets `kotlin.coreLibrariesVersion` to the release when there is one and the value still equals
  `getKotlinPluginVersion()`.
- `compilerVersion` is the Kotlin plugin's own default of the property, so unset nothing moves.
- The lookup is by reflection and casts the result, unchecked. A method that throws, or one of another type, is an
  incompatible Kotlin plugin and throws as it is.
- Nothing fails here otherwise, and nothing is mutable but the value of the Kotlin plugin it writes.

### 6.7 `J/BuildJvmLibraryPlugin.kt`, changed

- `apply` (`:58-69`) calls `target.followKotlinFloor(…)` with the Kotlin extension and `settings.kotlinFloor`, beside
  `configureCompilers`.
- `configureCompilers` (`:80-108`) makes `settings.kotlinFloor.map { kotlinFloorRelease(it).getOrThrow().toString() }`
  and, in its `configureEach` over `KotlinJvmCompile` (`:97-100`), adds it as an input:

  ```kotlin
  // Also fails the compilation on an invalid floor where the script states the language version itself.
  task.inputs.property("spartanBuild.kotlinFloor", release).optional(true)
  ```

- The class KDoc (`:32-54`) says that while `spartanBuild.kotlinFloor` is set it is the default of the language version
  and of the published `kotlin-stdlib`, and its list of what a script's own value wins over gains the standard library.

### 6.8 `J/SettingValues.kt`, changed

`kotlinVersion` (`:46-50`) keeps its signature. Its message gains, for `kotlinLanguageVersion` alone, a last sentence:
"While it is unset, it follows spartanBuild.kotlinFloor." `kotlinApiVersion`'s message does not change.

### 6.9 `M/KotlinLine.kt`, new

```kotlin
/**
 * A Kotlin version's major and minor number, which is all a compiler compares.
 *
 * @property major the major number.
 * @property minor the minor number.
 */
internal data class KotlinLine(val major: Int, val minor: Int) : Comparable<KotlinLine> {
    override fun compareTo(other: KotlinLine): Int
    override fun toString(): String          // "2.3"

    companion object {
        /** The line of a version that starts with two whole numbers; `null` for any other, a range included. */
        fun of(version: String): KotlinLine?
    }
}
```

`of` accepts `2.3`, `2.3.0`, `2.3.0-RC` and `2.3.+`, and gives `null` for `[2.0,3.0)`, `2.+`, `2.5+` and an empty
string. A `null` is an answer, not a failure.

### 6.10 `M/KotlinClassFile.kt`, new

```kotlin
/**
 * What a class or a module file states of the compiler that made it.
 *
 * @property version the metadata version's numbers; empty when it states none.
 * @property preRelease whether a pre-release compiler made the class.
 */
internal data class KotlinStamp(val version: List<Int>, val preRelease: Boolean)

/** Reads the `@kotlin.Metadata` annotation of a class file. */
internal object KotlinClassFile {
    /**
     * The stamp of one class.
     *
     * @param input the class file; the caller closes it.
     * @return the stamp; `null` for a class without the annotation or of a kind a compiler does not judge; or a failure
     *   for bytes that are no class file, a constant of an unknown tag or a file that ends early.
     */
    fun stamp(input: InputStream): Result<KotlinStamp?>
}
```

It reads the constant pool (UTF-8 and integer constants kept; `long` and `double` take two slots; every other known tag
skipped by its length), passes the interfaces, fields and methods, and reads `RuntimeVisibleAnnotations` among the
class's attributes. The KDoc names the file format, and every number of the format has a named constant. Detekt's limits
split it into small functions, the constant pool a private class of its own. No Gradle type.

### 6.11 `M/ConsumerClassPath.kt`, new

```kotlin
/** The configuration that holds what a consumer compiles against through the module. */
internal const val KOTLIN_FLOOR_CLASSPATH = "kotlinFloorClasspath"

/**
 * Registers [KOTLIN_FLOOR_CLASSPATH]. It is for a module with the Kotlin JVM plugin, and is called once.
 *
 * @throws org.gradle.api.InvalidUserDataException when the configuration exists.
 */
internal fun Project.registerConsumerClassPath()

/**
 * What a consumer compiles against, resolved only when a value of it is asked for.
 *
 * @param configuration the configuration to resolve.
 */
internal class ConsumerClassPath(configuration: Provider<Configuration>) {
    /** The artifacts of module and project components, in the order of the class path. */
    val artifacts: Provider<Set<ResolvedArtifactResult>>

    /** The root of the resolved graph. */
    val root: Provider<ResolvedComponentResult>
}
```

- The registration sets `isCanBeConsumed = false`, the description "What a consumer compiles against through this
  module's api dependencies, as verifyKotlinFloor reads it.", which the `dependencies` report shows, `extendsFrom(api)`,
  `attributes.addAllLater(compileClasspath.attributes)` and then the library elements `jar`.
- `pluginManager.withPlugin("java-library")` adds `compileOnlyApi` as a parent.
- `artifacts` goes through `incoming.artifactView { componentFilter { … } }.artifacts.resolvedArtifacts`, and `root`
  through `incoming.resolutionResult.rootComponent`, each by `flatMap`, which keeps the tasks that build project jars.
- A dependency that cannot be resolved fails in Gradle's own words.

### 6.12 `M/ConsumerGraph.kt`, new

```kotlin
/** Who asks for one version: [asker] is `null` for the module itself; [through] are dependencies of its script. */
internal data class VersionRequest(val asker: String?, val version: String, val through: List<String>) : Serializable

/** One `kotlin-stdlib*` module at its selected [version], with Gradle's [reasons] for it. */
internal data class StandardLibrary(
    val module: String,
    val version: String,
    val requests: List<VersionRequest>,
    val reasons: List<String>,
) : Serializable

/** What the check keeps of a resolved graph. [through] maps a component to the script's dependencies it comes from. */
internal data class ConsumerGraph(
    val libraries: List<StandardLibrary>,
    val through: Map<String, List<String>>,
) : Serializable

/**
 * The records of a resolved graph.
 *
 * @param root the graph's root component.
 * @return the records, whose names are Gradle's display names.
 */
internal fun consumerGraph(root: ResolvedComponentResult): ConsumerGraph
```

- The walk from each dependency of the root passes over constraint edges. The requests count them: a constraint of the
  script raises a version too.
- A request's version is the constraint's required version, else its strict one, else its preferred one, else empty.
- The reasons are the `description` of each of the component's `selectionReason.descriptions`.
- Each record has a `private companion object` with `private const val serialVersionUID = 1L`, which detekt asks of a
  `Serializable` class.
- The function is total: it has no failure of its own. An unresolved edge is left to Gradle's resolution failure.

### 6.13 `M/KotlinFloorScan.kt`, new

```kotlin
/** A version of a standard library that a variant of a module metadata file publishes. */
internal data class PublishedStandardLibrary(val module: String, val version: String, val variant: String)

/** The scans of the Kotlin-floor check. They touch no Gradle type and keep no state. */
internal object KotlinFloorScan {
    /**
     * @param root a jar, or a folder of classes.
     * @param floor the line nothing may be above.
     * @param origin what each finding says of where the jar comes from; empty for the module's own.
     * @return the judged classes' count with a finding for each version and kind; or a failure when [root] does not
     *   exist, cannot be read as a zip file, or holds a class or a module file that does not parse.
     */
    fun classes(root: File, floor: KotlinLine, origin: String = ""): Result<FloorScan>

    /**
     * @param file a module metadata file.
     * @return the `kotlin-stdlib*` versions of its `java-api` variants; or a failure when [file] cannot be read, is not
     *   a JSON object or has no `variants` list.
     */
    fun publishedStandardLibraries(file: File): Result<List<PublishedStandardLibrary>>
}
```

- Entries of a jar come in the archive's order; files of a folder are sorted by their relative path, so the entry a
  finding names does not depend on the file system.
- The module file's head is read here. A module file counts no class.
- The JSON is read with `groovy.json.JsonSlurper`, as `M/JavaFloorScan.kt` reads it.

### 6.14 `M/KotlinFloorFindings.kt`, new

```kotlin
/**
 * @return a finding for each standard library above [floor]; or a failure holding a
 *   [org.gradle.api.GradleException] when a selected version does not start with two whole numbers.
 */
internal fun standardLibraryFindings(graph: ConsumerGraph, floor: KotlinLine): Result<List<LibraryFinding>>

/** The findings of the published versions above [floor], but for the modules [reported] already. */
internal fun publishedFindings(
    label: String,
    published: List<PublishedStandardLibrary>,
    floor: KotlinLine,
    reported: Set<String>,
): List<String>

/** What a finding says of a dependency's origin: ", of <component>, through <dependencies>". */
internal fun ConsumerGraph.originOf(component: String): String

/** One standard library above the floor: its `group:name:version` and the finding's line. */
internal data class LibraryFinding(val component: String, val text: String)
```

The class stands last, for detekt's rule on a file's name. All pure. `reported` holds `group:name`. `label` is the
metadata file's folder and name, as the Java floor's scan writes it.

### 6.15 `M/VerifyKotlinFloor.kt`, new

```kotlin
@CacheableTask
internal abstract class VerifyKotlinFloor : DefaultTask() {
    @get:Input @get:Optional abstract val kotlinFloor: Property<String>
    @get:Classpath abstract val jars: ConfigurableFileCollection
    @get:InputFiles @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection
    @get:Classpath abstract val dependencies: ListProperty<File>
    @get:Input abstract val dependencyNames: ListProperty<String>
    @get:Input @get:Optional abstract val graph: Property<ConsumerGraph>
    @get:OutputFile abstract val report: RegularFileProperty

    /**
     * @throws InvalidUserDataException when [kotlinFloor] is not a Kotlin release in full.
     * @throws VerificationException listing the findings when the module breaks the floor.
     * @throws GradleException when a file cannot be read or a selected version cannot be compared.
     */
    @TaskAction
    fun verify()
}
```

- `@Classpath` and not `@CompileClasspath`, which ignores module files.
- `dependencyNames` is the component of each file of `dependencies`, in the same order. It is never a map by file name,
  which takes two jars of one name for one. A difference in length is a programmer error and throws.
- The action, in this order: `clearReport`; `kotlinFloorRelease(…).getOrThrow()`; the standard libraries' findings; the
  own jars; the module metadata; the dependencies' jars, but for the components already reported; then
  `verificationFailure(heading, findings, hint)` or the report. Each scan is unwrapped with `orUnreadable`.
- The findings are listed in the order of [5.6](#56-findings-and-texts), which is not the order they are computed in.

### 6.16 `M/KotlinFloorCheck.kt`, new

```kotlin
internal fun Project.registerKotlinFloor(
    floor: Property<String>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
): TaskProvider<VerifyKotlinFloor>

private fun Project.elementsWhen(on: Provider<Boolean>, files: Any): Provider<Set<FileSystemLocation>> {
    val all = objects.fileCollection().from(files)
    val none = objects.fileCollection()
    return on.flatMap { if (it) all.elements else none.elements }
}
```

- `on` is `publishesJar.zip(floor.map { true }.orElse(false)) { jar, set -> jar && set }`. It validates nothing.
- `jars` and `moduleMetadata` take `elementsWhen(on, outputs.jar)` and `elementsWhen(on, outputs.moduleMetadata)`.
- `dependencies` and `dependencyNames` are `on.flatMap` to `outputs.consumerClasspath.artifacts`, or to an empty set,
  then mapped to each artifact's `file` and to its component's `displayName`, from the one set.
- `graph` is `on.flatMap` to `outputs.consumerClasspath.root.map(::consumerGraph)`, or to an absent property.
- `onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }` and `onlyIf("spartanBuild.kotlinFloor is set") { floor.isPresent }`.
- Group `verification`; description "Checks that the module's classes, and what its consumers compile against, hold to
  spartanBuild.kotlinFloor."; report `reports/kotlin-floor/verifyKotlinFloor.txt` under the build directory.

A file of its own: the registration and its helper would make `Checks.kt` 12 functions.

### 6.17 `M/Checks.kt`, changed

- `VERIFY_KOTLIN_FLOOR = "verifyKotlinFloor"` beside the other names (`:19-32`).
- `configureChecks(settings, javaFloor, kotlinFloor: Property<String>)` (`:43-50`). Its Kotlin hook first calls
  `registerConsumerClassPath()`, then `registerJarChecks` with `kotlinJvmOutputs(metadata)`.
- `registerJarChecks(settings, javaFloor, kotlinFloor, outputs, publishesJar)` (`:64-87`) registers the check and joins
  it in the existing `whenOn(publishesJar, javaFloor, kotlinFloor)`. `map` is safe there: the module's kind has no known
  producer, so Gradle unpacks it.
- `CHECKS` (`:92`) is 5, the region (`:90`) and the KDocs (`:36-63`) say five, and `PUBLISHES_A_JAR` (`:95`) becomes
  `internal`, with KDoc.
- The file keeps 10 functions.

### 6.18 `M/PublishedOutputs.kt`, changed

- `PublishedOutputs` (`:33-48`) gains `val consumerClasspath: ConsumerClassPath`, "What a consumer compiles against
  through the module.". [#15][i15] hands in one for each target through it.
- `KotlinJvmOutputs` (`:84-108`) takes it as its sixth constructor parameter.
- `kotlinJvmOutputs` (`:134-144`) passes `ConsumerClassPath(configurations.named(KOTLIN_FLOOR_CLASSPATH))`. Its KDoc
  says that the configuration is registered before the call, which `configureChecks` does.

### 6.19 `M/JavaFloorScan.kt`, changed, KDoc alone

`FloorScan` (`:32-45`) is reused. Its `classes` counts what a scan examined, the Kotlin classes of `KotlinFloorScan`
included, and its `violations` are the lines of a floor, Java's or Kotlin's.

### 6.20 `M/ChecksSettings.kt`, `M/BuildPublishingPlugin.kt`, changed

- `ChecksSettings`' KDoc (`:16-27`): the Kotlin-floor check runs while `spartanBuild.kotlinFloor` is set, and the floors
  the checks hold the module to are `spartanBuild.javaFloor` and `spartanBuild.kotlinFloor`.
- `BuildPublishingPlugin`: the call at `:72` passes `settings.kotlinFloor`, and the class KDoc's list (`:26-27`) says
  that the checks of the jar run by the settings of `checks` and of `spartanBuild`.

### 6.21 Tests and repository files

The tests are [section 9](#9-test-plan)'s. `README.md` and `CHANGELOG.md`, and `gradle.properties` in one form of the
version, are [section 8](#8-documentation-impact)'s. No build script, catalog entry or dependency changes.

## 7. Logging events

Gradle's own logger, at `info` for what a plugin did and `debug` for detail, in the wording of the lines that exist.
A version is no secret, and no path of the machine is logged.

| Where | Level | Event |
|---|---|---|
| `KotlinStandardLibrary.kt`, property way | info | "spartanBuild: {} gives the Kotlin plugin's coreKotlinLibrariesVersion the default of spartanBuild.kotlinFloor" |
| the same, when the value is written | info | "spartanBuild: {} publishes kotlin-stdlib {} by spartanBuild.kotlinFloor" |
| the same, a floor set and the script's version kept | debug | "spartanBuild: {} keeps the kotlin-stdlib version {} that its script states" |
| `Checks.kt`, in place of the line at `:80-86` | info | "spartanBuild: registered {} checks of the published jar in {}; {} and {} join check, and the others join it by their settings" |
| `VerifyKotlinFloor.kt`, after the scans | debug | "spartanBuild: {} scanned {}, {} and {} of dependencies" |
| `VerifyKotlinFloor.kt`, the report written | debug | "spartanBuild: {} wrote {}" |
| `VerifyKotlinFloor.kt`, passed | info | "spartanBuild: {} passed: {}" |

None of these lines is part of the surface. The end-to-end test reads the line of the property way, to see which way
ran, and no other test pins a line.

## 8. Documentation impact

The README says what "floor" means here, how to choose a value, what follows it and what a script can still set, with
the samples; the KDoc says what each declaration promises; the CHANGELOG names both additions; and the landed documents
that say otherwise are amended. A row in the settings tables alone would leave a reader without the meaning of the word
and without a way to choose a value. A page of its own on the project site would be the only one there for a single
setting.

- **Level 1, KDoc and line comments:** the API contracts of the setting, `kotlinFloorRelease` and every new
  declaration; the system integration of the class-file reader, the module file's head and the module metadata; the
  lifecycle overviews of both plugins' classes; the comments on the format's constants and on the two
  `afterEvaluate`s.
- **Level 2, the API reference:** the pages of `SpartanBuildExtension`, `kotlinFloorRelease`, the marker and
  `ChecksSettings`, from that KDoc.
- **Level 3:** the README, the CHANGELOG, this plan and the landed documents.
- **Level 4:** the boards, not edited here.

### 8.1 The documents that move

The texts are drafts, to be fitted to each file. Each place is given by its line at the baseline.

**`README.md`**

- **Lines 143-145:** "… and the framework is tested with its own versions alone, but for one test of the published
  standard library on the next Kotlin plugin."
- **Line 161:** "the five published-output checks" becomes "the six published-output checks".
- **Lines 171-173:** "… or, in a library without a `kotlinFloor`, a newer Kotlin standard library in what the library
  publishes."
- **Lines 193-202,** the settings table. A new row after `javaToolchain`: "`kotlinFloor` | none | the Kotlin release
  the library promises to those who compile against it, in full, such as `"2.3.0"`". The default of
  `kotlinLanguageVersion` becomes "`"2.5"`, or that of `kotlinFloor` while it is set".
- **Lines 204-206:** `kotlinFloor` joins the settings that are final once read, with: "The JVM library plugin reads
  `kotlinFloor` as soon as the script has run, so a script sets it in its body or in its own `afterEvaluate`."
- **Lines 218-219:** "**The Java floor, the Kotlin floor and versions and the marker** are for the plugin that compiles
  the library", with the link to the JVM library plugin's section as today, and: "The publishing plugin's checks hold a
  module to both floors."
- **Lines 231-236,** the sample: `kotlinFloor = "2.3.0"` in place of `kotlinLanguageVersion = "2.4"`.
- **Lines 239-244,** the table: a row "`kotlinFloor` | Kotlin compiles at its language version and the library publishes
  `kotlin-stdlib` at that release, while the tests keep that of `kotlin-test`". The row of `kotlinLanguageVersion` adds:
  "until it is set, that of `kotlinFloor` while that is set".
- **Lines 246-251:** "A build that compiles needs the floors and the Kotlin versions", and: "A Kotlin floor is valid
  when it is a release in full. One of 2.1 or older fails in the compiler's own words, and a release that does not exist
  fails when Gradle resolves it."
- **Lines 269-273,** "What a script can still set", add: "A `languageVersion` in `compilerOptions` and a
  `coreLibrariesVersion` in the `kotlin { }` block win over `kotlinFloor`, and the Kotlin-floor check then fails a
  library where one is above it. On the Kotlin plugin 2.5.0, a `coreLibrariesVersion` at the plugin's own version counts
  as none stated, and a script that resolves a class path while it runs gets the plugin's standard library there."
- **A new bullet** before the one on explicit API mode (line 253):

  > **The Kotlin floor** is the Kotlin a library promises to those who compile against it, as `javaFloor` is the Java it
  > promises to those who run it, and names the release the library is built to. A consumer on that release or a newer
  > one compiles against the library. A compiler often reads one line ahead, as Kotlin 2.2.0 reads the markers, which
  > are built to 2.3.0, but Kotlin does not promise it: a library that promises Kotlin 2.2 sets `"2.2.0"`. That is the
  > lowest the carried Kotlin plugin compiles for, with a deprecation warning, which fails a build that turns warnings
  > into errors until it passes `-Xsuppress-version-warnings`. What the API exposes has to be at the floor too, so a
  > library with the marker of `markers-core` in its API sets none lower than `"2.3.0"`.

- **Lines 390-421,** the Gradle plugin sample: `kotlinFloor = "2.4.0"` in place of `kotlinLanguageVersion = "2.4"`,
  under its comment "The Kotlin of the Gradle the plugin runs in: 2.4 in Gradle 9.7."
- **Lines 478-504,** the published-output checks. A new entry after `verifyJavaFloor`:

  > `verifyKotlinFloor`: nothing a consumer's compiler reads is above the major and minor number of `kotlinFloor`: the
  > classes and module files of the module's jar, the `kotlin-stdlib` its consumers compile against, and what its `api`
  > dependencies expose, their standard library and their own Kotlin classes. A newer patch of the floor's line passes,
  > and so does a missing standard library. `implementation` dependencies are not looked at. It names the dependency at
  > fault.

  The sentence on what `check` runs becomes: "`check` runs the Java-floor, Kotlin-floor and release-metadata checks
  always, …", followed by: "The Kotlin-floor check has no switch of its own: it is part of `check` in every module that
  publishes a jar and is skipped while `kotlinFloor` is unset."
- **Lines 512-528,** a module with the Kotlin plugin alone, one sentence and no new block: "With a `kotlinFloor` set,
  its script sets `coreLibrariesVersion` and the `languageVersion` itself, since the setting moves neither without the
  JVM library plugin."
- **Lines 685-696,** what the acceptance tests check, add: "a library with a Kotlin floor that a consumer on an older
  Kotlin compiles against, and its publication on the next Kotlin plugin".

`ReadmeSnippetsEndToEndTest` builds every Kotlin block that names no file as a module of its own, so each changed block
has to configure as it stands.

The word "floor" in the markers' section (`README.md:643-646`) means the oldest compiler that reads them; the new
bullet's first sentence tells the two apart. That section does not change.

**`CHANGELOG.md`,** two entries under "Added":

- "`spartanBuild.kotlinFloor`, the Kotlin release a library promises to those who compile against it, written in full,
  such as `"2.3.0"`, with no default. With the JVM library plugin it is, while set, the default of the Kotlin language
  version and of the `kotlin-stdlib` the library publishes. (#68)"
- "`verifyKotlinFloor`, a published-output check of the publishing plugin: it holds a module's classes, the standard
  library its consumers compile against and what its `api` dependencies expose to `kotlinFloor`. It is part of `check`
  in a module that publishes a jar, and skipped while the setting is unset. (#68)"

**KDoc** is [section 6](#6-file-by-file-changes)'s. **`CONTRIBUTING.md` and the project site** name no check, and stay,
but for a measured time in `CONTRIBUTING.md:29` ([section 9](#97-runs-and-time)).

### 8.2 The landed documents

**The roadmap,** [`../65-roadmap-after-1-0-0/architecture.md`](../65-roadmap-after-1-0-0/architecture.md), three
passages amended in place, since they state what this unit adds:

1. **Line 1016,** section 10.1. Today: "The check passes a module that publishes no standard library". New: "A missing
   standard library is no finding for the check, and the module's own classes are held all the same".
2. **Line 1122,** section 10.4. Today: "Its check passes a module that publishes no Kotlin standard library: a Gradle
   plugin module compiles against Gradle's own, and a version catalog has none". New: "A missing Kotlin standard library
   is no finding for its check, and the module's own classes are held all the same: a Gradle plugin module may compile
   against Gradle's own. A version catalog publishes no jar, and the check is off there".
3. **Line 883,** section 8. "the name of a sixth published-output check" of `test-fixtures` becomes "the name of a
   seventh published-output check".

Line 156, in section 2.2, gives what [#69][i69] asked for at the roadmap's baseline, "a sixth check", and stays, as do
the other statements of that section's state.

**The framework's design,** [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md), two
dated callouts in its own form, `> **Corrected <date> (#68 as built):** …`, written when the change is built:

- in section 6.3, after the settings root (lines 471-476) or the settings rules (498-499): the setting `kotlinFloor`,
  which is a release in full where the other Kotlin settings are `major.minor`;
- in section 6.6, after line 598: the check `verifyKotlinFloor`, what it reads, and that its name joins the task names
  of section 9.

Every other landed record stays.

### 8.3 The version

A feature release by R-150: one setting and one check are added, and nothing a library publishes today changes.

- **`1.1.0` not released yet** (the state at the baseline: `gradle.properties:6` says `1.1.0`, `CHANGELOG.md:11` has its
  section, and the latest release is `1.0.1`): no version moves, since the step a feature calls for, from `1.0.1` to
  `1.1.0`, is already set for the next release. The two entries join `## [1.1.0]`, under "Added", as [#37][i37] and
  [#73][i73] joined `## [1.0.1]` after that version was set and before it was released.
- **`1.1.0` released first:** `1.2.0`. `gradle.properties:6`, the README's coordinate (`README.md:29`) and a new
  `## [1.2.0] - <date>` section move in the same change, which `ReleaseDocumentsGatingTest` holds.

`markersVersion` does not move, and this work publishes nothing.

### 8.4 The boards

The boards under `docs/dashboards/` and `docs/plans/` have an owner of their own and are not edited here.

## 9. Test plan

Three kinds of proof, each needed:

- **In-memory modules and pure functions** show the rules and the wiring.
- **Nested builds** show the three plugins on real files, the configuration cache and isolated projects.
- **An end-to-end proof** shows what no build of the three plugins can: a compiler of an older Kotlin reads the library,
  and a build on the next Kotlin plugin publishes the promised standard library.

Without the end-to-end proof, a stand-in for the newer Kotlin plugin proves only what the test assumes, and nothing
shows that an older compiler reads the library. Consumers on every Kotlin release known today would prove more than can
be promised, since the Kotlin plugin 2.5.0 compiles for nothing below 2.2, and each costs a build.

No in-memory test resolves a file: Windows does not delete an open one.

### 9.1 `build-base`

| Set | Class (under `TB/`) | Locks down |
|---|---|---|
| deterministic | `deterministic/build/KotlinFloorDeterministicTest`, new | accepted releases (`2.3.0`, `2.3.21`, `0.0.0`, `255.255.255`); each refused form of [5.1](#51-the-setting); the message letter for letter |
| component | `component/build/SpartanBuildExtensionComponentTest` (from `:53`) | no default; the language version follows the floor; an own value wins in either order; final once read; an invalid floor fails only when the language version is read, and names `kotlinFloor` |
| integration | `integration/build/BuildScriptIntegrationTest` (`:36-47`) | its script, which sets every setting, sets `kotlinFloor = "2.4.0"` |

### 9.2 `build-jvm-library`

| Set | Class (under `TJ/`) | Locks down |
|---|---|---|
| deterministic | `deterministic/build/jvm/SettingValuesDeterministicTest` (`:62-70`) | the message of the language version, with its new sentence, and that of the API version without it |
| component | `component/build/jvm/KotlinStandardLibraryComponentTest`, new | on the plugin 2.5.0 the floor set before and after the plugin and in `afterEvaluate`; the script's own `coreLibrariesVersion`; an unset and an invalid floor; the lookup on a stand-in with `getCoreKotlinLibrariesVersion(): Property<String>` and on one without |
| component | `component/build/jvm/AppliedPluginsComponentTest` (from `:56`) | nothing reads `kotlinFloor` while the plugins are applied |
| component | `component/build/jvm/CompilerSettingsComponentTest` | the language version follows the floor; an own `languageVersion` wins |
| integration | `integration/build/jvm/CompilationIntegrationTest` | a library with a floor: the metadata version of its classes and `kotlin-stdlib` on its main class paths, while its tests keep 2.5.0 |
| integration | `integration/build/jvm/InvalidSettingIntegrationTest` | floor `"2.3"`: `help` passes; a compilation fails and names the setting, also where the script states the language version itself |

### 9.3 `build-publishing`, in memory

| Set | Class (under `TM/`) | Locks down |
|---|---|---|
| deterministic | `deterministic/build/publishing/KotlinLineDeterministicTest`, new | `of` for each form of [6.9](#69-mkotlinlinekt-new); order; a newer patch equals its line; numbers above 255 |
| deterministic | `deterministic/build/publishing/KotlinFloorFindingsDeterministicTest`, new | a standard library above, at and below the floor; several askers; the script's own declaration; a range and an unreadable request; a `force` with its reasons; a selected version that cannot be compared; published versions, with a module already reported; each text letter for letter |
| deterministic | `deterministic/build/publishing/KotlinClassFileDeterministicTest`, new | class files crafted in memory: each kind; no annotation; the pre-release bit; `mv` absent, empty and of one number; `long` and `double` constants; a `u4` length above `Int`; and each malformed form: wrong magic, unknown tag, short file |
| component | `component/build/publishing/KotlinFloorScanComponentTest`, new | real jars and a folder; module files with a bad count and a short head; a class under `META-INF/` passed over; one finding for each version with its count; `JarClasses.kotlinMetadataVersions` of `test-harness` as an independent reader; the module metadata's `strictly`, `requires`, `prefers`, constraints and ranges |
| component | `component/build/publishing/VerifyKotlinFloorComponentTest`, new, in the form of `VerifyJavaFloorComponentTest` | pass and the report's line; each kind of finding and their order; the old report gone on a finding, an invalid floor and an unreadable file; no finding for a missing standard library; a reported library not reported again by its classes |
| component | `component/build/publishing/ChecksRegistrationComponentTest` | the five checks of the jar; on `check` also where a value source gives the floor; `jar` and `generateMetadataFileForMavenPublication` among the tasks of its inputs with a constant and with a value source, and neither while unset; the reasons it is skipped; the configuration's attributes and parents; and that registering the checks reads no floor (from `:246`) |
| component | `GradlePluginModuleComponentTest` (`:272`), `VersionCatalogModuleComponentTest` (`:72`, `:192`) | registered and on `check` in a plugin module; off in a catalog, with Kotlin and without |
| component | `component/build/publishing/ApiDocsComponentTest` | the reference reads the sources at the floor's language version |
| gating | `gating/build/publishing/ChecksNamesGatingTest` (`:20-43`), `PluginAppliesGatingTest` (`:40`, `:62-86`) | the sixth name; a library has the check on `check` |

`PublishedOutputsComponentTest` does not change and runs: it builds the outputs on projects with both plugins.

### 9.4 `build-publishing`, nested builds

Each class runs whole builds of sample modules, which apply the framework's plugins as a library does.

| Class (under `TM/integration/build/publishing/`) | Locks down |
|---|---|
| `KotlinFloorCheckIntegrationTest`, new: one build of several modules with `--continue`, as `JavaFloorCheckIntegrationTest` does it. The newer dependency is a module of that build without a floor, which publishes standard library 2.5.0 | passes: own classes alone; the newer `implementation` dependency; a plugin module with Gradle's own API. Fails, naming the dependency: the same dependency as `api`, in a `java-library` and in a module with the Kotlin plugin alone; a declared standard library above the floor; `versionMapping` with the newer `implementation` dependency; a module with the Kotlin plugin alone for its own classes; one compiled at language version 2.6, experimental in the Kotlin plugin 2.5.0, at a floor of `"2.6.0"`, for the pre-release flag alone. And the floor from a system property or an environment variable, with the jars built |
| `ChecksWiringIntegrationTest` (`:71-116`) | unset: the check is skipped and the published standard library is the Kotlin plugin's |
| `ConfigurationCacheReuseIntegrationTest`, `BuildFeaturesIntegrationTest` | the entry is stored and reused with a floor set; isolated projects |
| `GradlePluginPublicationIntegrationTest` (`:160`), `VersionCatalogPublicationIntegrationTest` (`:156`) | the check runs in a plugin module with a floor; a catalog's `check` does not run it |

### 9.5 `acceptance-tests`, end to end

| Class (under `A/e2e/build/acceptance/`) | Locks down |
|---|---|
| `KotlinFloorEndToEndTest`, new | the three builds below |
| `KotlinDslModuleEndToEndTest` (`:81`) | the sample sets `kotlinFloor = "2.4.0"`, and `verifyKotlinFloor` succeeds without a published standard library |
| `LibraryConventionsEndToEndTest` (`:41`, `:184-185`) | in a library without a floor, `verifyKotlinFloor` is skipped |
| `ReadmeSnippetsEndToEndTest` | unchanged: it builds the README's changed blocks |

`KotlinFloorEndToEndTest`:

1. **A library workspace of two modules,** one with `kotlinFloor = "2.2.0"` and one without, published to a file
   repository of its own at a snapshot version. `verifyKotlinFloor` succeeds in the first.
2. **A consumer workspace of two modules on the Kotlin plugin 2.2.0,** one for each library, run once with `--continue`.
   The first compiles. The second fails with "Module was compiled with an incompatible version of Kotlin".
3. **One library build whose root script names the Kotlin plugin 2.5.20-Beta1** beside the framework's plugins, with
   `kotlinFloor = "2.3.0"`: its POM and module metadata ask for `kotlin-stdlib` 2.3.0, `verifyKotlinFloor` succeeds,
   and its output, at `--info`, holds the line of the property way, so the test cannot pass on the carried plugin.

The patterns are `LibraryReleaseEndToEndTest` (a repository and a consumer of its own), `RootScriptsEndToEndTest` (a
root script with another Kotlin plugin) and
`markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/MarkersConsumers.kt` (a consumer on Kotlin
2.2.0). `LibrarySample` does not serve as it stands: its strict pin leaves no standard library of the Kotlin plugin's
making. The beta's version is one constant, which moves to the final 2.5.20, and the third build goes when the framework
itself is on it.

### 9.6 What is not proved

An IDE import, Gradle releases after 9.7.1, and consumers on Kotlin releases other than 2.2.0.

### 9.7 Runs and time

- While the work goes on, the `check` of the module changed.
- At the end: `./gradlew build`;
  `./gradlew :build-base:integrationTest :build-jvm-library:integrationTest :build-publishing:integrationTest`;
  `./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest`; and
  `./gradlew dokkaGeneratePublicationHtml`.
- All three modules change and the acceptance tests apply all three, so none of these sets belongs to an untouched
  module. The nested sets of `markers-core` and `test-harness` do, and are not run.
- A nested-build task may take 30 minutes (`NESTED_BUILD_TIMEOUT`,
  `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:100`), and its CI job 60
  (`.github/workflows/ci.yml:81`).
- The sets are timed before and after. The last figures are in
  [#78's record](../78-plugin-and-catalog-modules/final-implementation.md). The documented time is corrected in
  `README.md:675` and `CONTRIBUTING.md:29` where it no longer holds.

## 10. Risks and edge cases

**What the check does not see**

- A `force` or a resolution rule on every configuration changes what the check reads and not what consumers get, and can
  hide a fault.
- An `api` library that `versionMapping` raises in the published files is not seen, only its standard library.
- The classes of a further variant, such as a feature's or test fixtures', are not read: the jar is the module's main
  one. The standard library such a variant asks for is seen in the module metadata.
- An inline function compiled against a standard library that an `implementation` dependency raised can call what the
  floor's does not have.
- A class without a stable ABI, as an unusual compiler argument makes it, is refused by consumers and not looked for.
- Maven takes the nearest version and not the highest. Gradle's reading, which the check follows, is the stricter one in
  the case compared.

**What a library's build meets**

- Strict dependency locking needs lock state for `kotlinFloorClasspath`, which Gradle's failure says.
- The `dependencies` report resolves the configuration also while the setting is unset.
- The check is stricter than compilers by design: a dependency one line above fails although it compiles today. The hint
  says so.
- `allWarningsAsErrors` fails at `2.2.0` on the deprecation warning, until the script passes
  `-Xsuppress-version-warnings`.
- A library with `markers-core` as `api` fails at `2.2.0`: the markers are built to 2.3.0.
- The cache keys of the Kotlin compile tasks change once, by the new input.
- A floor given by a system property or an environment variable is read after the scripts, and so is an input of the
  configuration cache.
- Scanning costs time in every module with the setting: about 0.1 s for `kotlin-stdlib` and 1.4 s for a jar of 59 MB.

**What the framework carries**

- `AttributeContainer.addAllLater` is incubating. It is a new call of an incubating method, beside
  `ConfigurableFileCollection.convention` (`M/ApiDocs.kt:40-41`), and [#70][i70] meets both when the tested Gradle
  moves.
- 2.5.20 is a beta. A changed name or finality would fail builds with the setting, loudly, while they are configured.
  Builds without the setting do not read the value.

**The tests**

- The end-to-end builds need the network, and Maven Central answers some bursts with HTTP 429.

No published API of a library changes, and nothing is persisted. No other repository changes with this work.

## 11. Version control

- **Branch:** `feat/issue-68-kotlin-consumer-floor`.
- **`feat`, landing together:** the code of the three modules with its tests, the API dump, the README, the CHANGELOG
  and, in the second form of [8.3](#83-the-version), the version. Scopes are those of `CONTRIBUTING.md:340-344`:
  `build-base`, `build-jvm-library`, `build-publishing`, `acceptance-tests` and `docs`.
- **`docs`:** this plan, its research, `consequences.md`, `final-implementation.md`, the roadmap's passages and the
  design's callouts.
- **Kept out:** the boards and any `hs_err_pid*.log`.
- Commit messages end with the attribution trailers the repository's commits carry.

## 12. Interfaces with sibling units

### Expects from

| Unit or issue | What this work rests on |
|---|---|
| base plugin ([#6][i6]) | `SpartanBuildExtension` (`B/SpartanBuildExtension.kt:37`), its conventions and final settings (`B/BuildBasePlugin.kt:27-41`), `@ExperimentalSpartanBuildApi` |
| JVM library plugin ([#7][i7]) | `configureCompilers` (`J/BuildJvmLibraryPlugin.kt:80-108`), the form of `J/SettingValues.kt:46-50` |
| publishing plugin and checks ([#8][i8], [#9][i9]) | the call at `M/BuildPublishingPlugin.kt:72`, `M/Checks.kt:64-87`, `M/CheckResults.kt`, `FloorScan` (`M/JavaFloorScan.kt:32-45`) |
| `plugin-and-catalog-modules` ([#78][i78]) | `ModuleKind.publishesJar`, `registerJarChecks`, `PublishedMetadata` (`M/PublishedOutputs.kt:21-27`) |
| acceptance tests and harness ([#12][i12], [#4][i4]) | `NestedBuild`, `ProjectWorkspace`, `JarClasses.kotlinMetadataVersions` (`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/JarClasses.kt:80`) |
| markers ([#11][i11]) | the two promises of `README.md:640-646`: Java 11 classes, and a Kotlin 2.2.0 compiler reads them |

### Provides to

| Unit or issue | What it gets |
|---|---|
| `multiplatform-library-plugin` ([#15][i15]) | the setting; `kotlinFloorRelease`; `PublishedOutputs.consumerClasspath`, for each target's class path; the new parameters of `configureChecks` and `registerJarChecks`. Its standard library differs by target: the JVM's at the floor, the others' at the Kotlin plugin's |
| `test-fixtures` ([#69][i69]) | its check is the seventh. The `java-api` variants of published fixtures have their standard library held by version in the module metadata; their classes are not held |
| [#71][i71] | nothing changes in the Java floor's check |
| [#70][i70] | the new incubating call, `AttributeContainer.addAllLater` |
| `self-publication` ([#79][i79]) and `markers-on-a-release` ([#80][i80]) | the setting, by which the framework's own modules state their floor once a release has it |
| `markers-web-targets` ([#20][i20]) | the new targets state the Kotlin their consumers need |
| the moves of WebTools ([WebTools#128][wt128]), MyGameTools ([MyGameTools#162][mgt162]), GeneralTools ([GeneralTools#41][gt41]) and SpartanGraphics ([SpartanGraphics#20][sg20]) | the setting, each with a value of its own ([`consequences.md`](consequences.md#3-adoption) section 3): none below `"2.3.0"` once the marker of `markers-core` is in the library's API |

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `setting` | The setting | The framework knows the Kotlin release a library promises, and the language version follows it | work | |
| `standard-library` | The published standard library | A library with the setting publishes the standard library of the promised release | work | |
| `kotlin-check` | The check | The publishing plugin holds what a module publishes to the promised release | work | `reader`: the version line and the reader; `classpath`: the consumers' class path and its records; `scans`: the scans and findings; `task`: the task; `registration`: the registration; `tests`: the tests |
| `nested-builds` | Nested builds | The three plugins work together on real builds | work | |
| `acceptance` | Acceptance | An older Kotlin reads a library that promises it | work | |
| `prose` | Documents | The README, the change log and the design records describe the setting and the check | work | |
| `verification` | Verification | The whole repository passes, with outcomes and times recorded | check | `verify-build`: the build; `verify-integration`: the integration sets; `verify-acceptance`: the acceptance sets; `verify-docs`: the API reference; `verify-record`: the record |

### Order

Each work stage leaves its module's `check` green with no failing or skipped test, so an assertion is written in the
stage that makes it true. A module's integration set is timed before its first change.

| Stage | Takes of section 6 | Takes of section 9 |
|---|---|---|
| `setting` | 6.1 to 6.5 | 9.1's deterministic and component classes |
| `standard-library` | 6.6 to 6.8 | 9.2's deterministic and component classes |
| `kotlin-check` | 6.9 to 6.20 | 9.3 |
| `nested-builds` | – | the integration classes of 9.1, 9.2 and 9.4 |
| `acceptance` | – | 9.5 |
| `prose` | 6.21, with section 8 | `ReadmeSnippetsEndToEndTest`, `ReleaseDocumentsGatingTest` |
| `verification` | – | the runs of 9.7 |

`verify-docs` runs `dokkaGeneratePublicationHtml` and searches `build/dokka/html` for `kotlinFloor`. `verify-record`
records the outcomes and the measured times in `final-implementation.md`.

### Follow-ups

- Once the framework's own Kotlin plugin is 2.5.20 or later, the property alone replaces both ways of
  [5.2](#52-the-published-standard-library), the lookup goes, and so does the end-to-end build on the beta.

## 14. Considerations

None.

[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i71]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71
[i73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i80]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/80
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[i92]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/92
[i95]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/95
[wt128]: https://github.com/SpartanLaboratories/WebTools/issues/128
[mgt162]: https://github.com/SpartanLabsGaming/MyGameTools/issues/162
[gt41]: https://github.com/SpartanLaboratories/GeneralTools/issues/41
[sg20]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/20
