# Plan: the test fixtures of a published module

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#69][i69], "Test fixtures of a published module",
  point by point in [section 1](#how-the-points-of-the-issue-are-met).
- **Architecture:** unit 8, slug `test-fixtures`, of the roadmap after 1.0.0: sections
  [8](../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability) and
  [10.1](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order) of its architecture. The framework's design
  is [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md), sections 6.5, 6.6 and 9.
- **Branch:** `feat/issue-69-test-fixtures`, cut from `main` at `52c27b7`. The plan is committed with the work. The
  branch holds most of the work at `78cd8bb`; [section 13](#from-the-code-at-78cd8bb) lists what this plan asks beyond
  that.
- **What this plans:** the setting `spartanBuild.testFixtures.publication`, what the publishing plugin does for each of
  its two values, the published-output check `verifyTestFixturesPublication`, what three other checks read of published
  test fixtures, the documents and the tests.
- **Status:** planning only. **Target version:** `1.2.0` ([8.3](#83-the-version)).

Paths are shortened once. `B/` is `build-base/src/main/kotlin/com/spartanlabs/build/` and `M/` is
`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/`. `TB/` and `TM/` are
`src/test/kotlin/com/spartanlabs/testing/` of those two modules, and `A/` is that folder of `acceptance-tests`. Line
numbers are those of the baseline, save in the diffs of [section 13](#from-the-code-at-78cd8bb).

## 1. Requirements

`spartanBuild` gains a setting for what a module's publication does with the module's test fixtures, the source set that
Gradle's plugin `java-test-fixtures` adds, and `build-publishing` gains a published-output check that holds the
publication to it.

1. One setting, `spartanBuild { testFixtures { publication = ... } }`: a property of an enum type with the two values
   `KEPT_OUT` and `PUBLISHED`, in a block `testFixtures` of its own beside `repository`, `pom`, `apiDocs` and `checks`.
   A later value replaces an earlier one.
2. It has no default. Unset, nothing moves: the published files, the outcome of `check` and the three checks that read
   more under `PUBLISHED` are what they are today, and the new check is skipped. An explicit API mode that a script or
   another plugin has chosen for the fixtures stands, and a module in which something reads the artifacts of the
   publication early is configured as it is today.
3. `KEPT_OUT`: the publication holds no variant of test fixtures, neither the two a consumer's tests can use nor the one
   with their sources, and none of the fixtures' libraries in the POM. It holds in a library and in a Gradle plugin
   module, in every order of the plugins and where the script applies `java-test-fixtures` only in an `afterEvaluate`,
   although the publication is added only after the module's script has run. Where Gradle no longer lets the plugin
   leave them out, the build fails and says so. The other modules of the build can still use the fixtures, and an
   explicit API mode that a script or another plugin has chosen for them stands.
4. `PUBLISHED`: the fixtures are published as Gradle writes them. They are in the module's API reference and so in its
   javadoc jar, and they compile in the explicit API mode of the module's own code, so a public declaration of theirs
   without KDoc or without a visibility modifier fails the build. A script can turn each of the two off in the tool's
   own settings; [5.3](#53-published-on-purpose) says when a mode of its own wins. A consumer finds them by the
   coordinates the module is published under, with the two limits of
   [5.4](#54-the-coordinates-a-consumer-asks-for). In a Gradle plugin module Gradle's two warnings about the POM are
   silenced, as they already are in a library.
5. A seventh published-output check, the task `verifyTestFixturesPublication`, holds the publication to the setting, for
   both values: `KEPT_OUT` fails when the publication holds fixtures; `PUBLISHED` fails when it holds none, and the
   message says to apply `java-test-fixtures` or to remove the setting. A module that keeps fixtures out and has none
   passes, also one whose own name ends in `-test-fixtures`. It reads the module metadata a consumer receives and fails
   when there is nothing to read.
6. The check is part of `check` in every module that publishes a jar and runs before every publication, a plugin
   marker's included. It has no switch of its own: the setting is the switch, also when it comes from an environment
   variable, a system property or a `ValueSource`. It deletes the report of an earlier run before anything can fail.
   Its texts say "module" and not "library".
7. While fixtures are published on purpose, `verifyJavaFloor` and `verifyKotlinFloor` hold their classes and the
   libraries they bring a consumer's tests, and `verifyNoLoggingBackend` reads their runtime class path. Each finding on
   a class path of the fixtures says so. What stands there and reaches no consumer, such as Gradle's own API or a plain
   file, none of the three reads. Unset and kept out, the three read what they read today.
   `checks.loggingBackend.enabled` and `checks.loggingBackend.additionalBarredModules` hold for the module and its
   fixtures alike.
8. The setting is for a library and for a Gradle plugin module. A version catalog publishes no fixtures: the setting has
   no effect there and the check does not run.
9. Only `PUBLISHED` takes the opt-in `@OptIn(ExperimentalSpartanBuildApi::class)`. A script that keeps fixtures out
   needs none.
10. The tiers. Stable Core: the block `testFixtures`, its type, the property `publication`, the enum type
    `TestFixturesPublication`, the value `KEPT_OUT` and the task's name. Experimental: the value `PUBLISHED` and all
    that follows from it alone.

### How the points of the issue are met

| # | Point | Built in | Proved by |
|---|---|---|---|
| 1 | Settings for a module's test fixtures. | [5.1](#51-the-setting) | `AppliedPluginsComponentTest`, `TestFixturesPublicationComponentTest`, `SettingsBlocksIntegrationTest` |
| 2 | Kept out of the publication, with a published-output check, the seventh. | [5.2](#52-kept-out), [5.5](#55-the-check) | `VerifyTestFixturesPublicationComponentTest`, `TestFixturesPublicationIntegrationTest`, `TestFixturesEndToEndTest` |
| 3 | Published as a variant on purpose. | [5.3](#53-published-on-purpose), [5.4](#54-the-coordinates-a-consumer-asks-for), [5.6](#56-what-the-other-checks-read) | `TestFixturesPublicationIntegrationTest`, `TestFixturesChecksIntegrationTest`, `TestFixturesEndToEndTest` |
| 4 | Unset, fixtures are published as Gradle publishes them today. | [5.1](#51-the-setting), [5.2](#52-kept-out), [5.3](#53-published-on-purpose), [5.5](#55-the-check), [5.6](#56-what-the-other-checks-read) | `TestFixturesPublicationComponentTest`, `ChecksRegistrationComponentTest`, `LibraryConventionsEndToEndTest` |
| 5 | What KotlinBottools' move ([KotlinBottools#89][kb89]) showed: three variants, the sources' one among them, and a publication that is added only after the script ran. | [5.2](#52-kept-out) | `TestFixturesPublicationComponentTest` |
| 6 | What WebTools' multiplatform move needs. The names of the setting and the check say nothing of the JVM; the multiplatform support itself is [#15][i15]'s. | [5.9](#59-seams-and-tiers), [section 12](#12-interfaces-with-sibling-units) | `ChecksNamesGatingTest` |
| 7 | Whether the classes of published fixtures are held to the Kotlin floor, which [#68's record](../68-kotlin-consumer-floor/consequences.md#4-sibling-units) leaves to this design: they are. | [5.6](#56-what-the-other-checks-read) | `VerifyKotlinFloorComponentTest`, `TestFixturesChecksIntegrationTest` |
| 8 | Which kinds of module the check is for, which [#78's record](../78-plugin-and-catalog-modules/consequences.md#4-sibling-units) leaves to this design: a library and a Gradle plugin module. | [5.5](#55-the-check) | `VersionCatalogModuleComponentTest`, `GradlePluginModuleComponentTest` |

The issue calls the check the sixth. It is the seventh, since [#68][i68] added `verifyKotlinFloor`. This plan, the
README and the roadmap count the checks' tasks, of which an umbrella has two. The framework's design, section 6.6,
counts those two as one check, so its note on this one says "a sixth check".

## 2. Current state

Baseline of the code: `52c27b7`.

### 2.1 What the framework does today

1. **The blocks.** `BuildPublishingPlugin` creates the four blocks (`M/BuildPublishingPlugin.kt:62-65`), lays their
   conventions (`:66-68`) and calls `configureChecks` (`:72`). Its `afterEvaluate` action (`:75-86`) requires a
   supported module (`:76`), adds the publication (`:77`) and then adds a second action (`:81-85`).
2. **The checks.** `configureChecks` (`M/Checks.kt:48-61`) registers the release-metadata check in every module and,
   once the Kotlin plugin is applied, the five checks of the jar (`:56-60`, `CHECKS = 5` at `:112`). A check is skipped
   with `PUBLISHES_A_JAR` (`:115`), joins `check` through `whenOn` (`:218-220`), and takes its files through `filesWhen`
   (`:225`). The logging check's coordinates are `coordinatesOf` (`:232`).
3. **The kinds and publications.** `ModuleKind` (`M/ModuleKind.kt:28-42`) says whether a kind publishes a jar, and
   `moduleKind()` is at `:61-65`. The publications are `maven` (`PUBLICATION`, `M/Publication.kt:29`) and `pluginMaven`
   (`PLUGIN_PUBLICATION`, `:32`), and `addPublication` (`:85-104`) makes them. `PublishedMetadata`
   (`M/PublishedOutputs.kt:21-27`) gives the module metadata of the main one.
4. **What the checks share.** `elementsWhen` (`M/KotlinFloorCheck.kt:52-59`); `kotlinFloorClasspath`
   (`M/ConsumerClassPath.kt:15`, `:24-41`); `consumerGraph` (`M/ConsumerGraph.kt:82`) and `scriptDependencies`
   (`:98-118`); and in `M/CheckResults.kt` `verificationFailure`, `orUnreadable`, `clearReport`, `writeReport`,
   `reportName` and `counted`.
5. **The marker.** `ExperimentalSpartanBuildApi` (`B/ExperimentalSpartanBuildApi.kt`) says in its KDoc and its message
   that no library's script needs it (`:3-13`). It compiles on an enum entry.
6. **Test fixtures.** No module of the repository applies `java-test-fixtures`, and no source or build script names
   the source set `testFixtures`.

### 2.2 The facts this work rests on

**What a module with `java-test-fixtures` publishes today,** tried at the baseline on Gradle 9.7.1:

- A library publishes three variants, `testFixturesApiElements`, `testFixturesRuntimeElements` and
  `testFixturesSourcesElements`. A Gradle plugin module publishes the first two, with two warnings that the POM cannot
  hold them.
- The fixtures' libraries are in the POM as optional dependencies. A POM cannot hold the variants themselves, so a
  consumer of the fixtures needs Gradle.
- The fixtures are not in the API reference and compile without explicit API mode. `check` already runs detekt on them.
- `verifyJavaFloor` fails when a fixtures variant declares a newer Java, and reads none of their classes.
  `verifyKotlinFloor` holds the standard library their `java-api` variant names (`M/KotlinFloorScan.kt:42-43` and the
  KDoc at `:93`), and passes with a class of theirs above the floor. `verifyNoLoggingBackend` passes with a backend on
  their runtime class path.

**From outside:**

- Gradle publishes fixtures as further variants of the module metadata, with a capability named after the main component
  plus `-test-fixtures`, and documents the skip for leaving them out
  ([testing guide](https://docs.gradle.org/9.7.1/userguide/java_testing.html#sec:publishing_test_fixtures)). The guide's
  skip names the two variants a consumer's tests use, not that of the sources. Tried: the capability is named after the
  project, also where the module is published under another artifact id.
- A capability asked for by feature is derived from the module's identity: "a feature named 'test-fixtures' would have a
  capability 'group:name-test-fixtures:version'"
  ([`ModuleDependencyCapabilitiesHandler`](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/artifacts/ModuleDependencyCapabilitiesHandler.html)).
- A variant is left out of a component with
  [`AdhocComponentWithVariants.withVariantsFromConfiguration`](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/component/AdhocComponentWithVariants.html).
- Explicit API mode analyses only production sources
  ([Kotlin 1.4](https://kotlinlang.org/docs/whatsnew14.html#explicit-api-mode-for-library-authors)).
- A declaration behind an [opt-in requirement](https://kotlinlang.org/docs/opt-in-requirements.html) is named only by
  code that opts in.
- Dokka leaves a source set out with
  [`suppress`](https://kotlinlang.org/docs/dokka-gradle-configuration-options.html#source-set-configuration), whose
  convention is on for one that is not published
  ([`KotlinAdapter.kt`](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt#L129)).
- The Maven publish plugin 0.37.0 adds the sources variant of the fixtures and silences the POM warnings for a library
  and not for a Gradle plugin
  ([`Platform.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt#L653-L667)),
  and gives the project the publication's group and version, not its artifact id
  ([`TestFixtures.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/workaround/TestFixtures.kt#L46-L51)).

**Every part was tried** in throwaway builds on Gradle 9.7.1 with the configuration cache, on the Kotlin plugin 2.5.0,
the code of [section 6](#6-file-by-file-changes) as it stands included, on copies of this repository at the baseline and
at `78cd8bb`:

- **Kept out:** no variant in a library in every order of the plugins, with the script's own
  `configure(KotlinJvm(...))`, and in a Gradle plugin module; none in either where the script applies
  `java-test-fixtures` only in its `afterEvaluate`; the fixtures' libraries are out of the POM; a value set in the
  script's later `afterEvaluate` counts; another module of the build still uses the fixtures.
- **Published:** the reference has the fixtures' pages in every order of the plugins and in a plugin module, and so has
  a reference that aggregates the module's, an umbrella's javadoc jar included; an undocumented fixture fails
  `dokkaGeneratePublicationHtml`; one without a modifier fails `compileTestFixturesKotlin` ("Visibility must be
  specified in explicit API mode."); each opt-out of a script wins; a plugin module has no POM warning; fixtures from
  the script's `afterEvaluate` are published in full, the sources variant of a library included; and a module without
  test fixtures fails the check and logs nothing about published ones.
- **Another build** compiles and runs its tests against the published fixtures of a library and of a plugin module, and
  finds none of a module that keeps them out. A build that includes the library's own build with `includeBuild` takes
  the fixtures from the project, by its group and name, and there finds the kept-out ones too.
- **Other coordinates:** without the added capability another build does not find the fixtures; with it, it does, with
  another artifact id and with another group, in both kinds; the other modules of the build still find them; a
  capability the script adds itself is not doubled; the POM names no dependency on the module itself.
- **Two modules whose projects share a group and a name,** `:x:core` and `:y:core` published as `x-core` and `y-core`:
  another build finds the fixtures of either alone, and Gradle refuses it when it asks for both. With projects named
  like their artifacts it takes both.
- **A class path resolved in an `afterEvaluate`** is refused only where the plugin adds a capability, and only one that
  holds the fixtures: `testRuntimeClasspath` and `testFixturesCompileClasspath` are, `compileClasspath` and
  `runtimeClasspath` are not.
- **The explicit API mode,** in 2,160 evaluated modules of both kinds: the orders of the plugins, six moments at which
  something makes the compile task of the fixtures, the setting unset or given in the script's body or in an
  `afterEvaluate`, and a mode that a script chooses before the publishing plugin comes or after it. In the 1,296 that
  are unset or kept out the mode is the baseline's. In the 288 that are published and in which nothing chooses a mode
  after the plugin it is the module's own. In the other 576, and in 64 more that take `PUBLISHED` back,
  [5.3](#53-published-on-purpose) says which one wins.
- **The artifacts of the publication read in an `afterEvaluate`.** Where the plugin's action comes first, a module goes
  on whatever the setting says, unless the plugin adds a capability, and a value set after the reading is refused. Where
  the reading comes first, in a library that chooses its jars itself in the same action, one that is unset or publishes
  its fixtures goes on as at the baseline, and one that keeps them out fails with Gradle's refusal. In a Gradle plugin
  module a reading that early fails at the baseline too.
- **The three other checks:** the texts of [5.7](#57-findings-and-texts) are their output. The fixtures' class path can
  select another version than the module's (`slf4j-api` 2.0.19 beside 2.0.17). Gradle's test kit and a plain jar that
  the fixtures bring are passed over.
- **A library called `http-test-fixtures`** passes the check while it keeps fixtures out, and fails it at `PUBLISHED`
  while it has none.
- **The setting from an environment variable** with the configuration cache: the entry is stored, reused, and
  invalidated when the variable changes. Isolated projects with the configuration cache report no problem.
- **The repository with the change:** `build-publishing` compiles; detekt, `apiCheck` and `validatePlugins` pass; its
  gating, component, deterministic and integration tests of the baseline pass unchanged, and so do the acceptance tests
  with the README of [8.1](#81-the-documents-that-move). One existing test of the whole repository breaks:
  `BuildScriptIntegrationTest` of `build-base`, "a call of the target seam does not compile without the opt-in"
  (`TB/integration/build/BuildScriptIntegrationTest.kt:90-100`), whose assertion (`:99`) pins the marker's old message.
  With the tests of [section 9](#9-test-plan), the 484 tests of `build-publishing` in memory, its 124 with nested builds
  and the end-to-end tests of the fixtures and of the README's blocks pass.

### 2.3 What the tests and documents pin

| What | Where | Moves with |
|---|---|---|
| The names of the checks' tasks | `TM/gating/build/publishing/ChecksNamesGatingTest.kt:27` | [5.5](#55-the-check) |
| "the six checks" of a library | `TM/gating/build/publishing/PluginAppliesGatingTest.kt:72` | [5.5](#55-the-check) |
| The registration of the checks | `TM/component/build/publishing/ChecksRegistrationComponentTest.kt:83` | [5.5](#55-the-check) |
| "the four blocks" | `TM/component/build/publishing/AppliedPluginsComponentTest.kt:64`, `README.md:336` | [5.1](#51-the-setting) |
| The marker's message | `TB/integration/build/BuildScriptIntegrationTest.kt:99` | [6.1](#61-build-base-experimentalspartanbuildapikt-changed) |
| Every Kotlin block of the README builds | `A/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt` | [8.1](#81-the-documents-that-move) |
| The README's coordinate and the CHANGELOG's section are at the version | `ReleaseDocumentsGatingTest` of `build-logic` | [8.3](#83-the-version) |
| The report of the Kotlin floor ends " in 3 dependency jars" | `A/nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt:111` | [9.4](#94-acceptance-tests-end-to-end) |

### 2.4 The two libraries whose needs this meets

- **KotlinBottools** keeps its fixtures out by hand. Its convention
  (`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:36-49`) skips the three variants itself, after
  making the publication itself so that the third one exists (`:28-33`), and registers a check of its own,
  `verifyNoPublishedTestFixtures` (`:51-58`), beside `VerifyNoPublishedTestFixtures.kt` and `TestFixturesScan.kt`
  there. The names differ from this work's, so the two checks can stand side by side until its own goes.
- **WebTools'** `webtools-http` publishes its fixtures by hand on a multiplatform module
  (`webtools-http/build.gradle.kts:72-172`): in the reference, in strict explicit API mode, with hand-declared variants,
  silenced POM warnings and the fixtures added to `verifyJavaFloor`. That is the evidence for what `PUBLISHED` does.

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| 1 | The code of [section 6](#6-file-by-file-changes) compiles in the module and passes detekt, as it did on a copy of this repository. | The form changes in its file, the design does not, and `final-implementation.md` says what differs. |
| 2 | No other work moves the version before this one lands: `main` says `1.1.0`, the last release. | The version is still the next feature release after the last one. Where `main` says that already, no version file moves, and the two entries join its section of the CHANGELOG. |
| 3 | Gradle keeps the names of the two variants, the capability's suffix and the configurations' names. | Kept out, the check fails and names the variant that stayed; published, the evaluation or the check fails. It is met when [#70][i70] moves the tested Gradle. |
| 4 | The Maven publish plugin keeps the name `testFixturesSourcesElements`. | The same: the check names it. |
| 5 | What a multiplatform module needs can be added without changing the names. | `PUBLISHED` may change in a minor release; what `KEPT_OUT` means holds. |
| 6 | One hand-built variant shows what publishing on purpose needs. | That is why `PUBLISHED` is Experimental. |

## 4. Non-goals

- **A multiplatform module's fixtures,** which are [#15][i15]'s.
- **Applying `java-test-fixtures`,** which a module does itself.
- **A sources variant for the fixtures of a Gradle plugin module.** It has none today.
- **The binary-compatibility dump and `apiCheck` for published fixtures.**
- **A separate switch for the fixtures in a check.**
- **Fixtures of the modules an umbrella folds in.**
- **The open defects of the other checks:** an earlier report left in place ([#87][i87]), a setting from a value source
  that leaves a check out of `check` ([#91][i91]), texts that say library ([#92][i92]), two jars of one name
  ([#95][i95]), and files on a module's own runtime class path that no consumer gets, which `verifyJavaFloor` and
  `verifyNoLoggingBackend` read, so that a Gradle plugin module with `implementation(gradleTestKit())` fails both
  ([#98][i98]). The new code has none of the five.
- **The moves of KotlinBottools and WebTools onto the setting,** each its own work.

## 5. Design

One setting says what a module's publication does with the module's test fixtures. The publishing plugin carries it out,
and a check holds the published files to it. Nothing else changes for a module that does not set it.

| Module | unset | `KEPT_OUT` | `PUBLISHED` |
|---|---|---|---|
| a library | Gradle publishes the fixtures' two variants, the Maven publish plugin a third with their sources; check skipped | no variant; check holds it | the three variants; reference, explicit API mode; the three checks read them; check holds it |
| a Gradle plugin module | the two variants, no sources variant; two POM warnings; check skipped | no variant; check holds it | the two variants, no sources variant; warnings silenced; the rest as a library |
| a version catalog | no fixtures | no effect; check does not run | no effect; check does not run |

```mermaid
flowchart LR
    S["testFixtures.publication"]
    S -->|unset| U["fixtures published as Gradle publishes them"]
    S -->|KEPT_OUT| K["variants of the fixtures skipped"]
    S -->|PUBLISHED| P["variants published, documented, in explicit API mode, found by the coordinates"]
    U --> M["publication and its module metadata"]
    K --> M
    P --> M
    M --> C["verifyTestFixturesPublication, with check and before every publication"]
    S --> C
    P --> O["verifyJavaFloor, verifyKotlinFloor, verifyNoLoggingBackend, with check"]
```

### 5.1 The setting

- **`TestFixturesSettings` with `publication: Property<TestFixturesPublication>`,** created as the block `testFixtures`
  in `BuildPublishingPlugin.apply`, as the four other blocks are. It is an enum and not a Boolean, because three states
  must be told apart (unset, out, in) and because the opt-in can stand on one value alone.
- **The opt-in stands on the enum entry `PUBLISHED`.** Tried in build scripts: `@file:OptIn(...)` works, `@OptIn(...)`
  on the enclosing `spartanBuild` block works, on the assignment alone it does not; without it the script does not
  compile. `valueOf("PUBLISHED")` and a Groovy script get round it.
- **No convention is set:** absent means as Gradle publishes.
- **Final once it counts.** The plugin makes the value final when every `afterEvaluate` action of the script has run,
  and before that where one of them has Gradle work out what the module publishes. A value set later fails the build in
  Gradle's own words ("The value for extension 'testFixtures' property 'publication' is final and cannot be changed any
  further."), because it would otherwise reach some of what follows from it and not the rest. A value set in an
  `afterEvaluate` of the script counts.
- **A script imports** `com.spartanlabs.build.publishing.TestFixturesPublication`.

**Not:** a Boolean; the opt-in on the whole block or type, since a script that keeps fixtures out would need it too; the
setting inside `checks`, since it changes what is published and not what a check does; `finalizeValueOnRead()`, since
the plugin asks for the setting as soon as Gradle makes the compile task of the fixtures
([5.3](#53-published-on-purpose)), which may be before the script gives it.

### 5.2 Kept out

- **The skip.** In the plugin's `afterEvaluate`, right after `addPublication(kind)`, for a kind that publishes a jar:
  `(components["java"] as AdhocComponentWithVariants).withVariantsFromConfiguration(<variant>)` with an action that
  calls `skip()` while the setting is `KEPT_OUT`, for each of `testFixturesApiElements`, `testFixturesRuntimeElements`
  and `testFixturesSourcesElements` that the module has. This is the way Gradle's own guide documents; the guide does
  not name the sources variant, which the Maven publish plugin adds together with the publication.
- **After `addPublication`,** because the sources variant exists only from then on, which KotlinBottools' move showed.
- **Once `java-test-fixtures` is applied,** by `pluginManager.withPlugin`: at once in a module that has it, and
  otherwise when an `afterEvaluate` action applies it. The Maven publish plugin's action for the same plugin is
  registered before, with the publication, so the sources variant is there then too. Every variant that
  `java-test-fixtures` makes is thus left out, and one that the check still finds comes from the script or from another
  plugin, as its message says.
- **The setting is read inside the action.** Gradle runs it when it works out what the module publishes, so a value set
  in a later `afterEvaluate` counts, and a module that does not set it keeps every variant. The action makes the value
  final, since one set after that would come too late.
- **Gradle may refuse the skip.** Once something has read the artifacts of the publication, Gradle takes no change of
  what the module publishes ("Gradle Module Metadata can't be modified after an eagerly populated publication."). In a
  library that happens where an `afterEvaluate` action registered before the publishing plugin's chooses the jars with
  `configure(…)` and reads the artifacts. A module that does not keep its fixtures out has nothing to change, so the
  refusal is passed over there. One that does fails with it after every action, when the setting is known. The way round
  is to read the artifacts in an action registered after the plugin's.
- **The names are listed and not matched by a prefix:** Gradle refuses an action for a configuration that is no variant,
  and a filter over `configurations.matching { }` also returns names of configurations not yet realized.
- **The fixtures' libraries leave the POM with the variants,** where they are optional dependencies otherwise.
- **`testFixtures(project(":core"))` keeps working:** the project's outgoing configurations are untouched.

**Not:** the skip registered only where the setting already says `KEPT_OUT`, which would miss a value from a later
`afterEvaluate`. **Not:** the skip registered while the plugin is applied, when the sources variant does not exist yet.

### 5.3 Published on purpose

Everything here is switched by one condition: the module's kind publishes a jar and the setting is `PUBLISHED`. A module
without `java-test-fixtures` gets none of it, the log line included; the check says what is missing there.

- **The API reference.** Dokka leaves the source set `testFixtures` out by convention, since the Kotlin plugin does not
  call it a published one. The plugin sets the convention of its `suppress` to false, so a script's own
  `suppress = true` wins. The source links already cover every source set (`linkSources`).
- **The explicit API mode.** The Kotlin plugin sets the mode of every compilation but the main one to `Disabled` itself,
  so a convention would lose. The plugin sets the value on `compileTestFixturesKotlin`, to the mode of the module's own
  code, and only in a module that publishes its fixtures on purpose. In any other it writes nothing, so a mode that a
  script or another plugin has chosen stands. It asks for the setting when Gradle makes the task. A task made before the
  setting says `PUBLISHED` gets the mode in the plugin's `afterEvaluate`, or after every action where one of those gives
  the value. With the Kotlin plugin alone the main code has no explicit API mode, and the fixtures get none either. This
  stands in a file of its own, because its class names types of the Kotlin plugin, which the module compiles against and
  does not bring, as `M/KotlinVersions.kt` does.
- **A mode of the script's own** on that task wins where it comes after the plugin's. One that an `afterEvaluate` sets
  does wherever the script's body says `PUBLISHED`. One that the body sets does too, unless something has made the task
  before the setting is said, such as a `tasks.withType<KotlinCompile> { … }` above it or in a convention plugin, or
  `java-test-fixtures` comes only in an `afterEvaluate`. Where only an `afterEvaluate` says `PUBLISHED`, a task made
  before that gets the module's own mode whatever the script sets. A mode chosen before the publishing plugin came is
  replaced as well, since to publish the fixtures on purpose is to ask for the module's own. Nor can it be told apart
  from the value of the Kotlin plugin: to read the property makes it final, and nothing says who set it. A mode that the
  plugin has replaced does not come back where a later value takes `PUBLISHED` back: the task then has `Disabled`.
- **A mode that something has read is final,** as the Kotlin plugin has it. Where a script reads the mode of this task
  and says `PUBLISHED` only after that, Gradle fails the build ("The value for task '…' property 'explicitApiMode' is
  final and cannot be changed any further."). Said before the reading, `PUBLISHED` works, and unset or kept out the
  reading does no harm.
- **The POM warnings** of a Gradle plugin module are silenced for the two library variants. In a library the Maven
  publish plugin already does it for all three.
- **One info line** says that the module publishes its fixtures on purpose.
- **Fixtures of a Gradle plugin module have no sources variant,** as today.

**Not:** a mode written in every module, `Disabled` where the fixtures are not published on purpose, which would take
from a module that says nothing the mode it has chosen for its fixtures. **Not:** the mode written only after every
action, which would beat one that the script sets.

### 5.4 The coordinates a consumer asks for

A consumer writes `testFixtures("group:name:version")`, and Gradle looks for the capability `group:name-test-fixtures`.
The variants carry the capability of the project, `<project group>:<project name>-test-fixtures`. A module may be
published under other coordinates (`README.md`, "The library's publication", and the Gradle plugin's bullet), and then
nobody would find its fixtures by them.

So the plugin adds the capability of the published coordinates to each variant of the fixtures, only where the two
differ, beside the project's own, by which the other modules of the build find them. Where they are equal, the metadata
is exactly Gradle's. The coordinates are read in the innermost `afterEvaluate`, so those a script sets in an
`afterEvaluate` of its own count.

Two limits stand, only in a module whose coordinates are not its project's. In both Gradle refuses the build in its own
words:

- **A consumer of two modules whose projects share a group and a name,** such as `:x:core` and `:y:core` published as
  `x-core` and `y-core`. The fixtures of both carry `<group>:core-test-fixtures`, and Gradle lets one of them on a class
  path ("Cannot select module with conflict on capability …"). Either is found alone.
- **A configuration already in use.** While the module is still being configured, something resolves a class path that
  holds the fixtures, such as `testRuntimeClasspath`, or reads the artifacts of the publication ("Cannot declare
  capability '…' on configuration '…' after the configuration was consumed as a variant.", and "… was published as a
  variant.").

A project that has the group and the name of its artifact meets neither. Its name is set in `settings.gradle.kts`.

**Not:** adding it always, since where the two are the same the capability a consumer asks for is there already, and the
metadata of such a module stays what Gradle writes. **Not:** putting it in the place of the project's own, by which
`testFixtures(project(":core"))` finds the fixtures inside the build. **Not:** a capability that Gradle works out from a
provider when it first needs it. Gradle refuses nothing then, but where a class path is resolved before an
`afterEvaluate` of the script states the coordinates, the published files hold the project's name alone, and a consumer
does not find the fixtures although no build has failed.

### 5.5 The check

- **The scan.** `TestFixturesScan` reads one module metadata file and touches no Gradle type. A variant is one of test
  fixtures when it carries a capability whose name ends in `-test-fixtures`, or when its own name starts with
  `testFixtures`; both are case-sensitive. A capability that names the published module itself, which the file gives as
  its `component`, does not count, since the module may be called `http-test-fixtures`. That is the name it is published
  under. The project's own name still counts where the two differ, and a published file then holds it only where a script
  declares it as a capability itself. Variants of every category are
  read, since the sources of the fixtures are published too. `isLibrary` is false for a variant of category
  `documentation`. It returns `Result`: a file that is missing, is not JSON, is no object or has no `variants` list is a
  failure.
- **The task.** `VerifyTestFixturesPublication` is cacheable. It deletes the report, scans, and fails with "cannot be
  checked" when no variant is there. Under `KEPT_OUT` it lists each variant of test fixtures with what gave it away;
  under `PUBLISHED` it fails when none of them is one a consumer's tests can use. The `when` over the enum is
  exhaustive, so a value added later does not compile until the check knows it.
- **Registered** with the Kotlin plugin, as the checks of the jar are, so it exists in every library and Gradle plugin
  module: both need the Kotlin JVM plugin (`requireSupportedModule`, `M/SupportedModule.kt:49-78`). A catalog without
  Kotlin has no such task; one with Kotlin for its tests has it and skips it, outside `check` and its publications.
- **On `check` and before every `AbstractPublishToMaven` task** in a module that publishes a jar, whether or not the
  setting is set. `whenOn(publishesJar, …)` holds no setting, so the task-list defect of [#91][i91] cannot arise.
- **Skipped,** with these reasons in this order: "the module publishes a jar", "spartanBuild.testFixtures.publication is
  set". While skipped it builds none of its inputs (`elementsWhen`, `flatMap`).
- **It reads the main publication's metadata** (`PublishedMetadata.moduleMetadata`), of `maven` or of `pluginMaven`.

**Not:** a check for each value, which is two names in the surface for one question. A switch, since the setting is it.
Reading Gradle's component instead of the file, since the file is what a consumer receives, whoever added the variant.

### 5.6 What the other checks read

`checkTestFixtures` adds inputs to the three registered tasks once `java-test-fixtures` is applied. A module without
that plugin gets nothing new.

| Check | Switched by | What it reads of the fixtures |
|---|---|---|
| `verifyJavaFloor` | published on purpose | the fixtures' jar, and the artifacts of `testFixturesRuntimeClasspath` that the module's own runtime class path does not hold |
| `verifyKotlinFloor` | published on purpose and `kotlinFloor` set | the fixtures' jar, and what a consumer's tests compile against through the fixtures, resolved in a new configuration |
| `verifyNoLoggingBackend` | published on purpose and `loggingBackend.enabled` | the artifacts of `testFixturesRuntimeClasspath` with their coordinates |

- **Every switch goes through `flatMap`,** so a setting from a value source keeps the tasks that build the files
  ([#91][i91]), and nothing is built while a switch is off.
- **The new configuration** is `kotlinFloorTestFixturesClasspath`, the twin of `kotlinFloorClasspath`: its parents are
  `testFixturesApi` and `testFixturesCompileOnlyApi`, the attributes of `testFixturesCompileClasspath` are copied
  lazily, and its library elements are `jar`.
- **Only what a consumer gets is read,** an artifact of a module or of a project of the build. Both class paths of the
  fixtures go through `ConsumerClassPath`, which leaves out a file that belongs to neither: Gradle's own API and test
  kit, and a plain `files(…)`. No published metadata can name such a file. The test kit's jars would fail
  `verifyJavaFloor` and, by the provider file they hold, `verifyNoLoggingBackend`.
- **The fixtures' own jar is not scanned for a logging backend,** as the module's own jar is not.
- **The module's own jar is left out of all of them by its file,** since the fixtures depend on their module. For the
  same reason `scriptDependencies` passes over the edge from the root to itself, so a finding names the script's
  dependency and never the module.
- **The fixtures' class paths are read apart from the module's,** because each is resolved for itself and can select
  another version of a library both have. What stands on both is reported once, as the module's.
- **Artifacts and coordinates travel as two lists made from one,** never as a map by file name, which takes two jars of
  one name from different modules for one ([#95][i95]).
- **The metadata checks of today go on as they are.** `verifyJavaFloor` already reads the Java version each library
  variant declares, the fixtures' two among them; `verifyKotlinFloor` the standard library of every `java-api` variant;
  and `verifyReleasableMetadata` the snapshot dependencies and strict pins of every library variant. So a fixtures
  variant can already fail them today, and nothing changes in that.

**Not:** tasks of their own for the fixtures, which are three more names in the surface for the same rules. **Not:** the
fixtures' libraries as part of the module's own class path, where a finding could not say where it is and a second
version would be lost.

### 5.7 Findings and texts

Letter for letter, with sample names.

The new check's failures:

```text
:core:verifyTestFixturesPublication: the module publishes test fixtures, which spartanBuild.testFixtures.publication keeps out:
  - maven/module.json: variant 'testFixturesExtraElements' is named after the test fixtures
  - maven/module.json: variant 'fakesApiElements' carries the capability com.example:core-test-fixtures
The plugin leaves out the variants java-test-fixtures makes, so the script or another plugin has added these. Take them out, or remove the setting.

:core:verifyTestFixturesPublication: the module publishes no test fixtures, although spartanBuild.testFixtures.publication is PUBLISHED:
  - no variant a consumer's tests can use among 3 variants in 1 metadata file
Apply java-test-fixtures, take away what leaves its variants out of the publication, or remove the setting.

:core:verifyTestFixturesPublication: the module's publication cannot be checked for test fixtures:
  - no variant to check in the module metadata: [module.json]
```

Its report, `build/reports/test-fixtures-publication/verifyTestFixturesPublication.txt`, for each value:

```text
test fixtures kept out: no variant of test fixtures among 3 variants in 1 metadata file
test fixtures published: 3 variants of test fixtures among 6 variants in 1 metadata file
```

The failures of the three other checks:

```text
:core:verifyJavaFloor: the library breaks its Java 11 floor (class-file major 55, org.gradle.jvm.version 11):
  - core-1.0.0-test-fixtures.jar!com/example/Fixture.class: class-file major 65 (Java 21), above 55 (Java 11)
  - jetty-util-12.0.16.jar!org/eclipse/jetty/util/ArrayUtil.class: class-file major 61 (Java 17), above 55 (Java 11), on the test fixtures' runtime classpath

:core:verifyKotlinFloor: the module breaks its Kotlin 2.3.0 floor (Kotlin metadata and kotlin-stdlib up to 2.3):
  - core-1.0.0-test-fixtures.jar!META-INF/com.example_core_testFixtures.kotlin_module: Kotlin metadata 2.5.0, above 2.3 (and 1 more entry of this jar)
  - org.jetbrains.kotlin:kotlin-stdlib:2.5.0, above 2.3: asked for by org.jetbrains.kotlin:kotlin-test:2.5.0, on the test fixtures' compile classpath
  - kotlin-test-2.5.0.jar!META-INF/org.jetbrains.kotlin_kotlin-test.kotlin_module: Kotlin metadata 2.5.0, above 2.3 (and 9 more entries of this jar), of org.jetbrains.kotlin:kotlin-test:2.5.0, on the test fixtures' compile classpath
Compile the module and its test fixtures at the floor, take an older version of the dependency or declare it with implementation, in the test fixtures with testFixturesImplementation, or raise spartanBuild.kotlinFloor. A compiler often reads one line ahead, which Kotlin does not promise, so the check holds the module to the floor's own line.

:core:verifyNoLoggingBackend: the runtime classpath of a published module or of its test fixtures holds a logging backend:
  - logback-classic-1.6.8.jar (ch.qos.logback:logback-classic:1.6.8): holds META-INF/services/org.slf4j.spi.SLF4JServiceProvider
  - logback-classic-1.6.8.jar (ch.qos.logback:logback-classic:1.6.8): is the barred module ch.qos.logback:logback-classic
  - logback-core-1.6.8.jar (ch.qos.logback:logback-core:1.6.8): is the barred module ch.qos.logback:logback-core
  - slf4j-simple-2.0.17.jar (org.slf4j:slf4j-simple:2.0.17): holds META-INF/services/org.slf4j.spi.SLF4JServiceProvider, on the test fixtures' runtime classpath
  - slf4j-simple-2.0.17.jar (org.slf4j:slf4j-simple:2.0.17): is the barred module org.slf4j:slf4j-simple, on the test fixtures' runtime classpath
A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.
Published test fixtures ship no logging backend: the consumer's tests choose one. Declare it in testFixturesCompileOnly, or keep what needs it in the module's own tests.
```

Their reports:

```text
java floor 11 (class-file major <= 55): 1 class in 1 jar, 4 library variants in 1 metadata file, 1065 classes on the runtime classpath; test fixtures: 1 class in 1 jar, 1 class more on their runtime classpath
kotlin floor 2.3.0 (Kotlin metadata and kotlin-stdlib up to 2.3): 1 Kotlin class in 1 jar, 1 metadata file, 840 Kotlin classes in 2 dependency jars; test fixtures: 1 Kotlin class in 1 jar, 0 Kotlin classes in 0 dependency jars more
no logging backend on the runtime classpath: 2 artifacts checked; 1 artifact more on the test fixtures' runtime classpath
```

- A variant found by its capability is named with it; one found by its name alone "is named after the test fixtures".
- At most 20 findings are listed and the rest counted (`MAX_LISTED`), the module's own first.
- The logging check keeps today's heading ("the runtime classpath of a published library holds a logging backend:") and
  today's hint while no finding is the fixtures'. With one of the fixtures, the heading names both, and each hint stands
  only where it has a finding. A finding of the fixtures ends ", on the test fixtures' runtime classpath".
- The Kotlin check's hint names `testFixturesImplementation` only where a finding is the fixtures'.
- The parts "; test fixtures: …" and "; … more on the test fixtures' runtime classpath" stand only where the check read
  fixtures; the lines of every other module are today's.
- The Java-floor heading that says "library" is [#92][i92]'s.

### 5.8 Failures, mutability and concurrency

- **Expected failures are `Result` inside and one exception at the edge:** `VerificationException` for findings,
  `GradleException` for a file that cannot be read. A fixtures configuration that does not resolve fails in Gradle's own
  words.
- **Immutable, but for one list.** The scan's records are data classes of values with read-only lists, no object keeps
  state between calls, and no new declaration has a `var`. The list is `followExplicitApiMode`'s, of the compile tasks
  made before the setting is given. Only the thread that configures the project uses it, and it is emptied once they
  have their mode.
- **Threads.** Plugins and registrations run on the thread that configures the project. The scan runs synchronously on
  the task's thread.
- **`IllegalStateException` from `check(...)`** stands only for two lists of different length, a fault of the plugin
  itself.

Each new or changed function, by how it fails; "none" means it has no failure of its own:

| Function | Fails how | Kind |
|---|---|---|
| a value set on `publication` once it is final | Gradle's final-value error | a fault of the script; thrown |
| `publishesTestFixtures`, `configureTestFixtures` | none | – |
| `skipTestFixtures` | a `GradleException`: Gradle's refusal once something has read the artifacts ([5.2](#52-kept-out)), or its own error when the `java` component is missing | its one caller, `keepOutTestFixtures`, decides |
| `keepOutTestFixtures` | the same exception after every action, in a module that keeps its fixtures out; in any other it is passed over | the order of the script's actions, or a fault of the plugin; thrown |
| `publishTestFixtures` | Gradle's refusal of the capability for a configuration in use ([5.4](#54-the-coordinates-a-consumer-asks-for)), and its own exception when the main publication is missing | the order of the script's actions, or a fault of the plugin; thrown |
| `followExplicitApiMode` | `UnknownTaskException` without test fixtures; and Gradle's final-value error, while the project is configured, for a compile task whose mode was read before the setting said `PUBLISHED` ([5.3](#53-published-on-purpose)) | a fault of the caller, or the order of the script's actions; thrown |
| `TestFixturesScan.scan` | `Result.failure` | expected; `VerifyTestFixturesPublication.verify` unwraps it with `orUnreadable` into a `GradleException` |
| `VerifyTestFixturesPublication.verify` | `VerificationException`, `GradleException` | findings; a file that cannot be read |
| `registerTestFixturesCheck`, `checkTestFixtures` | Gradle's own exception when a task exists or is missing | a fault of the plugin; thrown |
| `registerTestFixturesClassPath` | `InvalidUserDataException` when the configuration exists | a fault of the caller; thrown |
| `testFixturesOutputs` | `UnknownDomainObjectException` without test fixtures or the configuration | a fault of the caller; thrown |
| `JavaFloorScan.classFiles`, `KotlinFloorScan.classes` | `Result.failure`, as today | expected; the task unwraps each with `orUnreadable` |
| the three checks' `verify` | as today | a fixtures file that cannot be read fails as a module's does |
| `whenOn`, `elementsWhen` | none | – |

### 5.9 Seams and tiers

| Surface | Open or closed | Tier |
|---|---|---|
| `spartanBuild.testFixtures`, `publication`, `TestFixturesSettings`, `TestFixturesPublication`, `KEPT_OUT` | open by parameter | Stable Core |
| `TestFixturesPublication.PUBLISHED`, behind `@ExperimentalSpartanBuildApi`, and what follows from it alone: the reference, the explicit API mode, the silenced warnings, the capability of the published coordinates, what the four checks do with published fixtures | open by parameter | Experimental: the evidence is one hand-built variant on a multiplatform module, in `webtools-http` |
| The task name `verifyTestFixturesPublication` | closed | Stable Core |
| The configuration's name, the report, the log lines and the failure texts | – | no promise, as today |
| The scan, the task and the functions | closed: `internal` | not API |

- **The task's name is Stable Core for both values.** A module that keeps its fixtures out has this name in its build,
  so it is part of the settled half. A task's name is one string with one tier, and a string looked up by name cannot
  stand behind an opt-in marker, which an Experimental seam must. The roadmap's
  [row](../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability) covers the settings "and the name of a
  seventh published-output check", with Stable Core for keeping fixtures out, and the framework's design places task
  names in Stable Core ([section 9](../1-jvm-build-framework/architecture.md#9-extension-and-stability)). The name names
  the subject, the fixtures' publication, so it still fits if the publishing half changes. What the check does under
  `PUBLISHED` is Experimental with the value.
- **The enum is closed:** the plugin acts on each value, and a script cannot add one. A value added later is a feature.
- **No Supported Extension seam is added,** so no module gains `markers-core`.
- **`PUBLISHED` graduates** once a consumer has built against it. That changes neither the setting's nor the task's
  name.

## 6. File-by-file changes

Every public or `internal` declaration has KDoc that says what and not how. The blocks leave out the imports, and a
diff's `-` numbers are lines of the baseline. Detekt's limits hold with no baseline entry: 11 functions a file with
private ones counted (`M/Checks.kt` has 10, so the new registrations are in files of their own), 60 lines and complexity
14 a function, 5 parameters a function and 6 a constructor, 2 `return`s, 2 `throw`s, no spread operator, no number other
than -1, 0, 1 and 2 outside a named constant, 120 characters a line, and a file that begins with its only class bears
its name. Import regions follow the files that exist: `//region 1. Organization Internal` with
`// 1.1 Spartan Laboratories`, `//region 2. Intended Function`, and `//region 3. Utility / Catch-all` with
`// 3.1 Java Standard library`. Log lines are [section 7](#7-logging-events)'s.

### 6.1 `build-base`: `ExperimentalSpartanBuildApi.kt`, changed

The KDoc and the message, which no longer say that only plugins call what carries the marker.

```diff
@@ -1,15 +1,18 @@
 package com.spartanlabs.build

 /**
- * Marks what a plugin built on the base plugin calls and no library's build script needs: the target seam
- * ([registerTestSetTasks] and [addTestDependencies]), [kotlinFloorRelease] and [SpartanBuildFramework].
+ * Marks the experimental part of the framework's API. A plugin built on the base plugin calls most of it: the target
+ * seam ([registerTestSetTasks] and [addTestDependencies]), [kotlinFloorRelease] and [SpartanBuildFramework]. A
+ * library's build script has a use for one part, the value `TestFixturesPublication.PUBLISHED` of the publishing
+ * plugin.
  *
  * What carries it is Experimental: it may change in a minor release. A caller opts in with
- * `@OptIn(ExperimentalSpartanBuildApi::class)`; without it the call does not compile. The annotation itself stays when
- * nothing carries it any more, so an opt-in keeps compiling.
+ * `@OptIn(ExperimentalSpartanBuildApi::class)`; without it the code that names it does not compile. The annotation
+ * itself stays when nothing carries it any more, so an opt-in keeps compiling.
  */
 @RequiresOptIn(
-    message = "Only plugins built on the base plugin call this. It is experimental: it may change in a minor release.",
+    message = "This is experimental: it may change in a minor release of the build framework. Opt in with " +
+        "@OptIn(ExperimentalSpartanBuildApi::class).",
     level = RequiresOptIn.Level.ERROR,
 )
 @MustBeDocumented
```

### 6.2 `M/TestFixturesSettings.kt`, new

The block's type and the enum.

```kotlin
/**
 * The settings of a module's test fixtures, the source set `testFixtures` that Gradle's plugin `java-test-fixtures`
 * adds to a module. They say what the module's publication does with the fixtures, and have no effect on a version
 * catalog.
 *
 * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
 * Gradle's providers.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// Gradle generates the implementation of these abstract properties.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class TestFixturesSettings internal constructor() {
    /**
     * What the module's publication does with its test fixtures. No default: unset, Gradle publishes the fixtures of a
     * module that applies `java-test-fixtures`, and the task `verifyTestFixturesPublication` is skipped.
     *
     * The value that counts is the one that stands once the script and its `afterEvaluate` actions have run. It is
     * final from then on, or from when one of those actions reads what the module publishes: a value set later fails
     * the build.
     */
    public abstract val publication: Property<TestFixturesPublication>
}

/** What a module's publication does with the module's test fixtures. */
public enum class TestFixturesPublication {
    /**
     * The publication holds no test fixtures: the plugin leaves their variants out, and the task
     * `verifyTestFixturesPublication` fails where the publication holds one all the same. The other modules of the
     * build can still use the fixtures.
     */
    KEPT_OUT,

    /**
     * The publication holds the test fixtures on purpose, for a consumer's tests to ask for with
     * `testFixtures("group:name:version")`, and the task `verifyTestFixturesPublication` fails where it holds none. The
     * fixtures are in the API reference and compile in the explicit API mode of the module's own code. The Java-floor
     * and Kotlin-floor checks read them and the libraries they bring a consumer, and the logging-backend check reads
     * those libraries.
     *
     * Experimental: it may change in a minor release, and a script that names it opts in with
     * `@OptIn(ExperimentalSpartanBuildApi::class)`.
     */
    @ExperimentalSpartanBuildApi
    PUBLISHED,
}
```

### 6.3 `M/BuildPublishingPlugin.kt`, changed

Creates the block and calls the three steps: the explicit API mode while the plugin is applied, the skip after
`addPublication`, and what publishing on purpose needs in the innermost `afterEvaluate`, once it has made the setting
final.

```diff
@@ -18,10 +18,10 @@
 /**
  * The publishing plugin, `io.github.spartanlaboratories.build.publishing`: publishes a Kotlin/JVM library, a module of
  * Gradle plugins written in Kotlin or a Gradle version catalog to Maven Central. It applies the base plugin, Dokka and
- * `com.vanniktech.maven.publish.base`, adds the blocks `repository`, `pom`, `apiDocs` and `checks` to `spartanBuild`,
- * fills the POMs and the API reference from them, signs every publication, makes `check` generate the POMs, and runs
- * the release-metadata check with `check` and before every publication. What a module gets beside that follows from its
- * kind:
+ * `com.vanniktech.maven.publish.base`, adds the blocks `repository`, `pom`, `apiDocs`, `checks` and `testFixtures` to
+ * `spartanBuild`, fills the POMs and the API reference from them, signs every publication, makes `check` generate the
+ * POMs, and runs the release-metadata check with `check` and before every publication. What a module gets beside that
+ * follows from its kind:
  *
  * - A library is published as `maven`, with its jar, its sources and its API reference. `check` generates the
  *   reference and runs the checks of the published jar, by the settings of `checks` and of `spartanBuild`.
@@ -32,6 +32,10 @@
  *   checks of the jar are off for it and, unless its script turns Dokka's publication on, so is the API reference. The
  *   release-metadata check reads the versions of its entries by default.
  *
+ * The test fixtures of a library or a Gradle plugin are published as Gradle publishes them, unless the block
+ * `testFixtures` keeps them out or publishes them on purpose; the test-fixtures check then holds the publication to it,
+ * with `check` and before every publication.
+ *
  * It reads no setting while it is applied, and the plugins that give a module its kind may come before it or after it.
  * A value that a script sets on Dokka or on a publication's POM itself wins. The main publication is the plugin's, and
  * a script chooses its jars with `mavenPublishing { configure(…) }`.
@@ -63,25 +67,31 @@
         val pom = blocks.create("pom", PomSettings::class.java, target.mavenPublications)
         val apiDocs = blocks.create("apiDocs", ApiDocsSettings::class.java)
         val checks = blocks.create("checks", ChecksSettings::class.java)
+        val testFixtures = blocks.create("testFixtures", TestFixturesSettings::class.java)
         repository.sourceRef.convention(DEFAULT_SOURCE_REF)
         checks.loggingBackend.enabled.convention(true)
         checks.releaseMetadata.failOnCatalogSnapshots.convention(true)

         target.configurePublication(pom, repository, features.isolatedProjects.active)
         target.configureApiDocs(apiDocs)
-        target.configureChecks(checks, settings.javaFloor, settings.kotlinFloor)
+        target.configureChecks(checks, settings.javaFloor, settings.kotlinFloor, testFixtures.publication)
+        target.configureTestFixtures(testFixtures.publication)
         // One action, whose first step stops the others: Gradle runs each action even when an earlier one has failed,
         // and a module of another kind is to fail with one error.
         target.afterEvaluate { project ->
             val kind = project.requireSupportedModule()
             project.addPublication(kind)
-            // Gradle runs an action added here after every one the script and the plugins have added. The first two ask
-            // whether a setting has a value, so a value that one of those actions sets counts too; the third lays its
-            // defaults after java-gradle-plugin has laid each declaration's own.
+            project.keepOutTestFixtures(kind, testFixtures.publication)
+            // Gradle runs an action added here after every one the script and the plugins have added. The first two and
+            // the last ask what a setting says, so a value that one of those actions sets counts too; the third lays
+            // its defaults after java-gradle-plugin has laid each declaration's own.
             project.afterEvaluate {
                 it.linkSources(repository)
                 it.nameOrganization(pom.organization)
                 it.describeMarkers(pom)
+                // A value set after this would reach some of what follows from it and not the rest.
+                testFixtures.publication.finalizeValue()
+                it.publishTestFixtures(kind, testFixtures.publication)
             }
         }
         target.logger.info("spartanBuild: publishing plugin {} applied in {}", BuildVersions.FRAMEWORK, target.path)
```

### 6.4 `M/TestFixtures.kt`, new

What the setting does to the publication. It imports `org.gradle.api.GradleException`,
`org.gradle.api.component.AdhocComponentWithVariants` and `org.gradle.api.provider.Property`.

```kotlin
//region the names
/** The id of Gradle's plugin that gives a module test fixtures. */
internal const val TEST_FIXTURES_PLUGIN = "java-test-fixtures"

/** The source set of the test fixtures. */
private const val TEST_FIXTURES = "testFixtures"

/** The two variants a consumer's tests compile and run against. */
private val LIBRARY_VARIANTS = listOf("testFixturesApiElements", "testFixturesRuntimeElements")

/** Every variant of the fixtures: those two, and the one of their sources, which the Maven publish plugin adds. */
private val VARIANTS = LIBRARY_VARIANTS + "testFixturesSourcesElements"
//endregion

//region what the setting does
/**
 * Whether the module publishes its test fixtures on purpose: whether its kind publishes a jar and the setting says so.
 *
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 * @return a provider that reads the setting and the module's kind when it is asked.
 */
@OptIn(ExperimentalSpartanBuildApi::class)
internal fun Project.publishesTestFixtures(publication: Provider<TestFixturesPublication>): Provider<Boolean> {
    val onPurpose = publication.map { it == TestFixturesPublication.PUBLISHED }.orElse(false)
    return moduleKind().zip(onPurpose) { kind, published -> kind.publishesJar && published }
}

/**
 * Makes test fixtures that are published on purpose compile in the explicit API mode of the module's own code. It does
 * nothing in a module without the Kotlin JVM plugin or without `java-test-fixtures`; either may be applied before this
 * plugin or after it. The setting is read when Gradle makes the compile task of the fixtures.
 *
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 */
internal fun Project.configureTestFixtures(publication: Provider<TestFixturesPublication>) {
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) { followExplicitApiMode(publishesTestFixtures(publication)) }
    }
}

/**
 * Leaves the variants of the test fixtures out of the module's publication where the setting keeps them out. It is for
 * a module whose script has run and is supported, and comes after [addPublication], with which the variant of the
 * sources joins the others. An `afterEvaluate` action may still apply `java-test-fixtures` after it, or set the value:
 * the setting is asked when Gradle works out what the module publishes, and is final from then on. It does nothing in
 * a module without test fixtures and in one of a kind that publishes no jar.
 *
 * Gradle refuses the change once something has read the artifacts of the publication. A module that does not keep its
 * fixtures out has nothing to change and goes on; one that does fails with Gradle's refusal after every action.
 *
 * @param kind the module's kind.
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 */
internal fun Project.keepOutTestFixtures(kind: ModuleKind, publication: Property<TestFixturesPublication>) {
    if (!kind.publishesJar) return
    pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) {
        // Gradle refuses the action once something has read the publication's artifacts. That matters only to a module
        // that keeps its fixtures out, and the value may still change until every action has run.
        try {
            skipTestFixtures(publication)
        } catch (refusal: GradleException) {
            afterEvaluate { if (publication.orNull == TestFixturesPublication.KEPT_OUT) throw refusal }
        }
    }
}

private fun Project.skipTestFixtures(publication: Property<TestFixturesPublication>) {
    val java = components.getByName("java") as AdhocComponentWithVariants
    // By name, and only those the module has: Gradle refuses an action for a configuration that is no variant.
    VARIANTS.mapNotNull(configurations::findByName).forEach { variant ->
        java.withVariantsFromConfiguration(variant) { details ->
            // A value set after this would come too late for what the module publishes.
            publication.finalizeValue()
            if (publication.orNull == TestFixturesPublication.KEPT_OUT) details.skip()
        }
    }
}

/**
 * Puts test fixtures that are published on purpose in the API reference, unless the script takes them out itself, and
 * has a consumer find them by the coordinates the module is published under, where those are not the project's own. In
 * a Gradle plugin module it also silences Gradle's warnings that the POM cannot hold their variants, as the Maven
 * publish plugin does in a library. It does nothing in a module without test fixtures. It is for a module whose script
 * and `afterEvaluate` actions have run: it reads the setting, which is final by then, and the coordinates.
 *
 * @param kind the module's kind.
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 */
internal fun Project.publishTestFixtures(kind: ModuleKind, publication: Provider<TestFixturesPublication>) {
    if (!publishesTestFixtures(publication).get()) return
    pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) {
        extensions.getByType(DokkaExtension::class.java).dokkaSourceSets
            .matching { sourceSet -> sourceSet.name == TEST_FIXTURES }
            .configureEach { sourceSet -> sourceSet.suppress.convention(false) }
        // The Maven publish plugin silences these warnings in a library alone, so they are silenced here.
        if (kind == ModuleKind.GRADLE_PLUGIN) {
            val main = mavenPublications.getByName(PLUGIN_PUBLICATION)
            LIBRARY_VARIANTS.forEach(main::suppressPomMetadataWarningsFor)
            nameTestFixtures(main)
        } else {
            nameTestFixtures(mavenPublications.getByName(PUBLICATION))
        }
        logger.info("spartanBuild: {} publishes its test fixtures on purpose", path)
    }
}

// A consumer asks for the test fixtures of the module as it is published, and Gradle names their capability after the
// project. The capability of the project stays, for the other modules of the build.
private fun Project.nameTestFixtures(main: MavenPublication) {
    val published = "${main.groupId}:${main.artifactId}"
    if (published == "$group:$name") return
    VARIANTS.mapNotNull(configurations::findByName).forEach {
        it.outgoing.capability("$published-test-fixtures:${main.version}")
    }
}
//endregion
```

### 6.5 `M/TestFixturesExplicitApi.kt`, new

The explicit API mode, apart from the rest because it names the Kotlin plugin's types. It imports
`org.jetbrains.kotlin.gradle.tasks.KotlinCompile`.

```kotlin
/** The task that compiles the test fixtures' Kotlin. */
private const val COMPILE_TEST_FIXTURES = "compileTestFixturesKotlin"

/**
 * Compiles the module's test fixtures in the explicit API mode of its own code where they are published on purpose. In
 * any other module their mode is never written, and one that a script or another plugin has chosen stands. It is for a
 * module with the Kotlin JVM plugin and `java-test-fixtures`.
 *
 * The mode is set as Gradle makes the compile task, and one that is set on the task after that wins. A task that is
 * made before the setting publishes the fixtures gets the mode once the module's script has run, or after every
 * `afterEvaluate` action where one of those sets the value. Where something has read the mode of such an early task
 * before the setting publishes the fixtures, the mode is final and Gradle fails the build.
 *
 * @param published whether the module publishes its test fixtures on purpose.
 * @throws org.gradle.api.UnknownTaskException when the module has no test fixtures.
 */
// A file of its own, whose class names the Kotlin plugin's types: the module compiles against that plugin, and runs
// without it in a build that has none.
internal fun Project.followExplicitApiMode(published: Provider<Boolean>) {
    val kotlin = extensions.getByType(KotlinJvmProjectExtension::class.java)
    val own = providers.provider { kotlin.explicitApi ?: ExplicitApiMode.Disabled }
    // Set, and no convention: the Kotlin plugin has set a value itself, off for every compilation but the main one. It
    // is off here too where a later value of the setting takes the fixtures back.
    val mode = published.zip(own) { on, mode -> if (on) mode else ExplicitApiMode.Disabled }
    // The compile tasks made before the setting publishes the fixtures, which get the mode later, once it does.
    val early = mutableListOf<KotlinCompile>()
    tasks.named(COMPILE_TEST_FIXTURES, KotlinCompile::class.java) { task ->
        if (published.get()) task.explicitApiMode.set(mode) else early += task
    }
    val catchUp = {
        if (early.isNotEmpty() && published.get()) {
            early.forEach { task -> task.explicitApiMode.set(mode) }
            early.clear()
        }
    }
    // Before the script's own actions, so that a mode one of them sets wins, and after them, for a value one sets.
    afterEvaluate { project ->
        catchUp()
        project.afterEvaluate { catchUp() }
    }
}
```

### 6.6 `M/TestFixturesScan.kt`, new

Tells which variants of a module metadata file are test fixtures.

```kotlin
/**
 * A variant of test fixtures in a module metadata file. Immutable.
 *
 * @property name the variant's name.
 * @property capabilities the capabilities of test fixtures it carries, each as `group:name`; empty when its name alone
 *   tells what it is.
 * @property isLibrary whether it is one a consumer's tests can use: whether its category is another than
 *   `documentation`, which the variant of the fixtures' sources has.
 */
internal data class FixturesVariant(val name: String, val capabilities: List<String>, val isLibrary: Boolean)

/**
 * What a scan of a module metadata file found. Immutable.
 *
 * @property variants how many variants the file has.
 * @property fixtures the variants of test fixtures among them, in the file's order.
 */
internal data class FixturesScan(val variants: Int, val fixtures: List<FixturesVariant>)

/**
 * The scan of the test-fixtures check: it reads a module metadata file as a consumer receives it, and tells which of
 * its variants are test fixtures. It touches no Gradle type. It runs synchronously on the thread of the task that calls
 * it and keeps no state between calls.
 *
 * A variant is one of test fixtures when it carries a capability whose name ends in `-test-fixtures`, by which a
 * consumer asks for a module's fixtures, or when its own name starts with `testFixtures`, as Gradle names them. A
 * capability that names the published module itself does not count: the module may be called `http-test-fixtures`. The
 * module is known by its published coordinates, so a capability of the project's own name still counts where the two
 * differ. Variants of every category are read, since the sources of the fixtures are published too.
 */
internal object TestFixturesScan {
    //region constants
    private const val NAME_PREFIX = "testFixtures"
    private const val CAPABILITY_SUFFIX = "-test-fixtures"
    private const val CATEGORY = "org.gradle.category"
    //endregion

    /**
     * Finds the variants of test fixtures in a module metadata file, the JSON document in Gradle's module metadata
     * format that Gradle publishes with a module. It reads the group and the module of the `component`, which is the
     * published module, and of each of the `variants` its name, its `capabilities` and the attribute
     * `org.gradle.category`. A variant of test fixtures of the category `documentation` holds the fixtures' sources and
     * is no library. In a file without `component` no capability is left out as the module's own.
     *
     * @param file the module metadata file Gradle writes for the publication.
     * @return the scan; or a failure when [file] cannot be read, is not a JSON object or has no `variants` list.
     */
    fun scan(file: File): Result<FixturesScan> = runCatching {
        val root = JsonSlurper().parse(file) as? Map<*, *>
            ?: throw IllegalArgumentException("$file is not a JSON object")
        val variants = (root["variants"] as? List<*>)?.filterIsInstance<Map<*, *>>()
            ?: throw IllegalArgumentException("No 'variants' list in $file")
        val module = (root["component"] as? Map<*, *>)?.let { "${it["group"]}:${it["module"]}" }
        FixturesScan(variants.size, variants.mapNotNull { fixtures(it, module) })
    }

    // The variant, when it is one of test fixtures. The module is the published one, as `group:name`.
    private fun fixtures(variant: Map<*, *>, module: String?): FixturesVariant? {
        val name = "${variant["name"]}"
        val capabilities = (variant["capabilities"] as? List<*>).orEmpty().filterIsInstance<Map<*, *>>()
            .map { "${it["group"]}:${it["name"]}" }
            .filter { it.endsWith(CAPABILITY_SUFFIX) && it != module }
        val category = (variant["attributes"] as? Map<*, *>)?.get(CATEGORY)
        return FixturesVariant(name, capabilities, isLibrary = category != "documentation")
            .takeIf { capabilities.isNotEmpty() || name.startsWith(NAME_PREFIX) }
    }
}
```

### 6.7 `M/VerifyTestFixturesPublication.kt`, new

The task.

```kotlin
/**
 * The task `verifyTestFixturesPublication`: fails when the module's publication does not do with the module's test
 * fixtures what the setting says.
 *
 * It reads the module metadata a consumer receives, and [TestFixturesScan] tells which variants are test fixtures.
 * Where [publication] keeps the fixtures out, it fails on each such variant, one of their sources included. Where
 * [publication] publishes them, it fails when no such variant is one a consumer's tests can use. It fails too when
 * there is nothing to check, no variant in [moduleMetadata].
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes a line to it when it passes.
 * Its result is cacheable: unchanged metadata is not read again, in this build or from Gradle's build cache.
 */
@CacheableTask
internal abstract class VerifyTestFixturesPublication : DefaultTask() {
    /** What the publication does with the test fixtures, `spartanBuild.testFixtures.publication`. */
    @get:Input
    @get:Optional
    abstract val publication: Property<TestFixturesPublication>

    /** The module metadata file of the module's main publication. */
    @get:InputFiles
    // The file's content is checked; its folder only names the publication in a finding.
    @get:PathSensitive(PathSensitivity.NAME_ONLY)
    abstract val moduleMetadata: ConfigurableFileCollection

    /** The line written when the publication does what the setting says. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws VerificationException when the publication does not do what [publication] says or has nothing to check.
     * @throws GradleException when a file cannot be read.
     */
    @OptIn(ExperimentalSpartanBuildApi::class)
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        clearReport(reportFile)
        val scans = moduleMetadata.files.sortedBy { it.path }
            .map { it to TestFixturesScan.scan(it).orUnreadable(path, it) }
        val variants = scans.sumOf { (_, scan) -> scan.variants }
        logger.debug("spartanBuild: {} scanned {}", path, counted(variants, "variant"))
        if (variants == 0) throw nothingToCheck()

        val checked = "${counted(variants, "variant")} in ${counted(scans.size, "metadata file")}"
        val line = when (publication.get()) {
            TestFixturesPublication.KEPT_OUT -> checkKeptOut(scans, checked)
            TestFixturesPublication.PUBLISHED -> checkPublished(scans, checked)
        }
        writeReport(reportFile, line)
        logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
        logger.info("spartanBuild: {} passed: {}", path, line)
    }

    private fun nothingToCheck(): VerificationException = verificationFailure(
        "$path: the module's publication cannot be checked for test fixtures:",
        listOf("no variant to check in the module metadata: ${moduleMetadata.files.map(File::getName)}"),
    )

    // The findings of a module that keeps its fixtures out, as a failure; or the report's line.
    private fun checkKeptOut(scans: List<Pair<File, FixturesScan>>, checked: String): String {
        val findings = scans.flatMap { (file, scan) ->
            scan.fixtures.map { "${reportName(file)}: variant '${it.name}' ${reason(it)}" }
        }
        if (findings.isNotEmpty()) {
            throw verificationFailure(
                "$path: the module publishes test fixtures, which spartanBuild.testFixtures.publication keeps out:",
                findings,
                KEPT_OUT_HINT,
            )
        }
        return "test fixtures kept out: no variant of test fixtures among $checked"
    }

    // The finding of a module that publishes its fixtures, as a failure; or the report's line.
    private fun checkPublished(scans: List<Pair<File, FixturesScan>>, checked: String): String {
        val fixtures = scans.flatMap { (_, scan) -> scan.fixtures }
        if (fixtures.none { it.isLibrary }) {
            throw verificationFailure(
                "$path: the module publishes no test fixtures, although spartanBuild.testFixtures.publication is " +
                    "PUBLISHED:",
                listOf("no variant a consumer's tests can use among $checked"),
                PUBLISHED_HINT,
            )
        }
        return "test fixtures published: ${counted(fixtures.size, "variant")} of test fixtures among $checked"
    }

    private fun reason(variant: FixturesVariant): String =
        if (variant.capabilities.isEmpty()) {
            "is named after the test fixtures"
        } else {
            "carries the capability ${variant.capabilities.joinToString(" and ")}"
        }

    private companion object {
        const val KEPT_OUT_HINT = "The plugin leaves out the variants java-test-fixtures makes, so the script or " +
            "another plugin has added these. Take them out, or remove the setting."
        const val PUBLISHED_HINT = "Apply java-test-fixtures, take away what leaves its variants out of the " +
            "publication, or remove the setting."
    }
}
```

### 6.8 `M/TestFixturesCheck.kt`, new

Its registration. It imports `org.gradle.api.publish.maven.tasks.AbstractPublishToMaven`.

```kotlin
/**
 * Registers the test-fixtures check. In a module that publishes a jar it joins `check` and runs before every
 * publication, a plugin marker's included; in one that publishes none it does neither. It is skipped while the setting
 * is unset and in a module that publishes no jar, and then builds none of its inputs. The setting is not read here.
 *
 * @param publication the setting `spartanBuild.testFixtures.publication`.
 * @param metadata the published metadata of the module.
 * @param publishesJar whether the module's kind publishes a jar.
 */
internal fun Project.registerTestFixturesCheck(
    publication: Provider<TestFixturesPublication>,
    metadata: PublishedMetadata,
    publishesJar: Provider<Boolean>,
) {
    // Whether the setting has a value, whichever of the two it is: the check runs for both.
    val on = publishesJar.zip(publication.map { true }.orElse(false)) { jar, set -> jar && set }
    val moduleMetadata = elementsWhen(on, metadata.moduleMetadata)
    val check = tasks.register(VERIFY_TEST_FIXTURES_PUBLICATION, VerifyTestFixturesPublication::class.java) { task ->
        task.group = LifecycleBasePlugin.VERIFICATION_GROUP
        task.description = "Checks that the module's publication does with its test fixtures what " +
            "spartanBuild.testFixtures.publication says."
        task.publication.set(publication)
        task.moduleMetadata.from(moduleMetadata)
        task.report.set(
            layout.buildDirectory.file("reports/test-fixtures-publication/$VERIFY_TEST_FIXTURES_PUBLICATION.txt"),
        )
        task.onlyIf(PUBLISHES_A_JAR) { publishesJar.get() }
        task.onlyIf("spartanBuild.testFixtures.publication is set") { publication.isPresent }
    }
    tasks.named(LifecycleBasePlugin.CHECK_TASK_NAME) { task -> task.dependsOn(whenOn(publishesJar, check)) }
    tasks.withType(AbstractPublishToMaven::class.java).configureEach { it.dependsOn(whenOn(publishesJar, check)) }
    logger.info(
        "spartanBuild: registered {} in {}; in a module that publishes a jar it joins check and runs before every " +
            "publication",
        VERIFY_TEST_FIXTURES_PUBLICATION,
        path,
    )
}
```

### 6.9 `M/ConsumerClassPath.kt`, changed

The second class path. What the two share is one private function. The KDoc of `ConsumerClassPath` now covers a class
path to run with too.

```diff
@@ -1,6 +1,7 @@
 package com.spartanlabs.build.publishing

 //region 2. Intended Function
+import org.gradle.api.NamedDomainObjectProvider
 import org.gradle.api.Project
 import org.gradle.api.artifacts.Configuration
 import org.gradle.api.artifacts.component.ModuleComponentIdentifier
@@ -14,6 +15,9 @@
 /** The configuration that holds what a consumer compiles against through the module. */
 internal const val KOTLIN_FLOOR_CLASSPATH = "kotlinFloorClasspath"

+/** The configuration that holds what a consumer's tests compile against through the module's test fixtures. */
+internal const val KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH = "kotlinFloorTestFixturesClasspath"
+
 /**
  * Registers [KOTLIN_FLOOR_CLASSPATH]: the module's `api` dependencies, and its `compileOnlyApi` dependencies where
  * `java-library` is applied, resolved as its own compile class path is, to jars. It is for a module with the Kotlin JVM
@@ -22,27 +26,51 @@
  * @throws org.gradle.api.InvalidUserDataException when the configuration exists.
  */
 internal fun Project.registerConsumerClassPath() {
-    val registered = configurations.register(KOTLIN_FLOOR_CLASSPATH) { classPath ->
-        classPath.isCanBeConsumed = false
-        classPath.description = "What a consumer compiles against through this module's api dependencies, as " +
-            "$VERIFY_KOTLIN_FLOOR reads it."
-        classPath.extendsFrom(configurations.getByName("api"))
-        // Lazily: a copy made here would read the attributes before the plugins and the script have set them all, in a
-        // build that realizes every configuration at once.
-        classPath.attributes.addAllLater(configurations.getByName("compileClasspath").attributes)
-        classPath.attributes.attribute(
-            LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE,
-            objects.named(LibraryElements::class.java, LibraryElements.JAR),
-        )
-    }
+    val registered = registerClassPath(KOTLIN_FLOOR_CLASSPATH, "api dependencies", "compileClasspath")
+    registered.configure { classPath -> classPath.extendsFrom(configurations.getByName("api")) }
     pluginManager.withPlugin("java-library") {
         registered.configure { classPath -> classPath.extendsFrom(configurations.getByName("compileOnlyApi")) }
     }
 }

 /**
- * What a consumer compiles against, resolved only when a value of it is asked for, while the thread that asks waits. A
- * dependency that cannot be resolved fails the build in Gradle's own words.
+ * Registers [KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH]: the `testFixturesApi` and `testFixturesCompileOnlyApi` dependencies
+ * of the module, the module itself among them, resolved as the compile class path of its test fixtures is, to jars. It
+ * is for a module with `java-test-fixtures`, and is called once.
+ *
+ * @throws org.gradle.api.InvalidUserDataException when the configuration exists.
+ */
+internal fun Project.registerTestFixturesClassPath() {
+    registerClassPath(KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH, "test fixtures", "testFixturesCompileClasspath")
+        .configure { classPath ->
+            listOf("testFixturesApi", "testFixturesCompileOnlyApi").map(configurations::getByName)
+                .forEach { classPath.extendsFrom(it) }
+        }
+}
+
+// A consumer's class path, without dependencies yet: resolved as the module's own class path of the name `like` is, to
+// jars.
+private fun Project.registerClassPath(
+    name: String,
+    through: String,
+    like: String,
+): NamedDomainObjectProvider<Configuration> = configurations.register(name) { classPath ->
+    classPath.isCanBeConsumed = false
+    classPath.description = "What a consumer compiles against through this module's $through, as " +
+        "$VERIFY_KOTLIN_FLOOR reads it."
+    // Lazily: a copy made here would read the attributes before the plugins and the script have set them all, in a
+    // build that realizes every configuration at once.
+    classPath.attributes.addAllLater(configurations.getByName(like).attributes)
+    classPath.attributes.attribute(
+        LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE,
+        objects.named(LibraryElements::class.java, LibraryElements.JAR),
+    )
+}
+
+/**
+ * What a consumer gets on a class path through the module, to compile against or to run with, resolved only when a
+ * value of it is asked for, while the thread that asks waits. A dependency that cannot be resolved fails the build in
+ * Gradle's own words.
  *
  * @param configuration the configuration to resolve.
  */
```

### 6.10 `M/ConsumerGraph.kt`, changed

The root's edge to itself is passed over, since test fixtures depend on their own module.

```diff
@@ -96,10 +96,11 @@
 }

 // The dependencies of the root by which each component is reached, breadth first. A constraint brings no component in,
-// so its edge is passed over.
+// so its edge is passed over, and so is the edge from the root to itself: test fixtures depend on their own module.
 private fun scriptDependencies(root: ResolvedComponentResult): Map<ResolvedComponentResult, Set<String>> {
     val through = linkedMapOf<ResolvedComponentResult, LinkedHashSet<String>>()
-    root.resolvedDependencies().filterNot { it.isConstraint }.map { it.selected }.distinct().forEach { declared ->
+    val direct = root.resolvedDependencies().filterNot { it.isConstraint || it.selected == root }.map { it.selected }
+    direct.distinct().forEach { declared ->
         val open = ArrayDeque(listOf(declared))
         val seen = hashSetOf(root, declared)
         while (open.isNotEmpty()) {
```

### 6.11 `M/TestFixturesOutputs.kt`, new

What the three other checks read of the fixtures, and how it is handed to them. The type of `testFixturesJar` is
`org.gradle.jvm.tasks.Jar`.

```kotlin
/**
 * What the checks read of a module's test fixtures. Each is lazy, as every published output is.
 *
 * @property jar the archive of the fixtures' jar.
 * @property runtimeArtifacts what a consumer's tests load with the fixtures: the artifacts of their runtime class path,
 *   without the module's own jar. A file of no module, such as Gradle's own API, is in no consumer's metadata and is
 *   left out.
 * @property consumerArtifacts what a consumer's tests compile against through the fixtures, without the module's own
 *   jar.
 * @property consumerRoot the root of the resolved graph [consumerArtifacts] come from.
 */
internal class TestFixturesOutputs(
    val jar: Provider<RegularFile>,
    val runtimeArtifacts: Provider<List<ResolvedArtifactResult>>,
    val consumerArtifacts: Provider<List<ResolvedArtifactResult>>,
    val consumerRoot: Provider<ResolvedComponentResult>,
)

/**
 * The outputs of this module's test fixtures. It is for a module with `java-test-fixtures` and the configuration
 * [KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH].
 *
 * @param ownJar the archive of the module's own jar, which the fixtures depend on.
 * @return the outputs.
 * @throws org.gradle.api.UnknownDomainObjectException when the module has no test fixtures or no such configuration.
 */
internal fun Project.testFixturesOutputs(ownJar: Provider<RegularFile>): TestFixturesOutputs {
    // By its file: the module's own jar is an artifact of the project, as the jar of another module of the build is.
    fun Provider<Set<ResolvedArtifactResult>>.withoutOwn(): Provider<List<ResolvedArtifactResult>> =
        zip(ownJar) { artifacts, own -> artifacts.filterNot { it.file == own.asFile } }

    val runtime = ConsumerClassPath(configurations.named("testFixturesRuntimeClasspath"))
    val consumer = ConsumerClassPath(configurations.named(KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH))
    return TestFixturesOutputs(
        jar = tasks.named("testFixturesJar", Jar::class.java).flatMap { it.archiveFile },
        runtimeArtifacts = runtime.artifacts.withoutOwn(),
        consumerArtifacts = consumer.artifacts.withoutOwn(),
        consumerRoot = consumer.root,
    )
}

/**
 * Makes the Java-floor and Kotlin-floor checks read a module's test fixtures and their libraries beside the module
 * itself, and the logging-backend check read those libraries. Each check reads them only while the fixtures are
 * published on purpose. The Kotlin-floor check also needs [kotlinFloor] to be set, and the logging-backend check needs
 * to be on. A check that does not read them builds none of them. It is for a module whose checks of the jar are
 * registered.
 *
 * @param published whether the module publishes its test fixtures on purpose.
 * @param loggingBackend whether the logging-backend check is on, `spartanBuild.checks.loggingBackend.enabled`.
 * @param kotlinFloor the setting `spartanBuild.kotlinFloor`.
 * @param outputs the outputs of the test fixtures.
 */
internal fun Project.checkTestFixtures(
    published: Provider<Boolean>,
    loggingBackend: Provider<Boolean>,
    kotlinFloor: Provider<String>,
    outputs: TestFixturesOutputs,
) {
    val loaded = artifactsWhen(published, outputs.runtimeArtifacts)
    tasks.named(VERIFY_JAVA_FLOOR, VerifyJavaFloor::class.java) { task ->
        task.testFixturesJars.from(elementsWhen(published, outputs.jar))
        task.testFixturesRuntimeClasspath.from(loaded.map { all -> all.map { it.file } })
    }

    val logging = published.zip(loggingBackend) { fixtures, on -> fixtures && on }
    val logged = artifactsWhen(logging, outputs.runtimeArtifacts)
    tasks.named(VERIFY_NO_LOGGING_BACKEND, VerifyNoLoggingBackend::class.java) { task ->
        // Both from the one list, so that each file has the coordinates of its own module, whatever the files' names.
        task.testFixturesFiles.set(logged.map { all -> all.map { it.file } })
        task.testFixturesCoordinates.set(logged.map { all -> all.map(::coordinatesOf) })
    }

    // Whether the setting is set, and not whether it is valid: the task's own action refuses a value that is not.
    val floor = published.zip(kotlinFloor.map { true }.orElse(false)) { fixtures, set -> fixtures && set }
    val compiled = artifactsWhen(floor, outputs.consumerArtifacts)
    val noGraph = objects.property(ConsumerGraph::class.java)
    tasks.named(VERIFY_KOTLIN_FLOOR, VerifyKotlinFloor::class.java) { task ->
        task.testFixturesJars.from(elementsWhen(floor, outputs.jar))
        task.testFixturesDependencies.set(compiled.map { all -> all.map { it.file } })
        task.testFixturesDependencyNames.set(
            compiled.map { all -> all.map { it.id.componentIdentifier.displayName } },
        )
        task.testFixturesGraph.set(floor.flatMap { if (it) outputs.consumerRoot.map(::consumerGraph) else noGraph })
    }
}

// The artifacts, or none while nothing reads them. flatMap: it keeps the tasks that build them also where a value
// source gives a setting.
private fun Project.artifactsWhen(
    on: Provider<Boolean>,
    artifacts: Provider<List<ResolvedArtifactResult>>,
): Provider<List<ResolvedArtifactResult>> {
    val none = objects.listProperty(ResolvedArtifactResult::class.java)
    return on.flatMap { if (it) artifacts else none }
}

// The module an artifact comes from; empty for one of no module, such as the jar of another project of the build.
private fun coordinatesOf(artifact: ResolvedArtifactResult): String =
    (artifact.id.componentIdentifier as? ModuleComponentIdentifier)
        ?.let { "${it.group}:${it.module}:${it.version}" }.orEmpty()
```

### 6.12 `M/Checks.kt`, changed

The task's name, the registrations and `whenOn`, which becomes `internal`. The descriptions of the three existing check
tasks do not change, and neither do `CHECKS = 5` and "the five checks of the jar": the new check stands beside them.

```diff
@@ -28,6 +28,9 @@
 /** The task of the release-metadata check. */
 internal const val VERIFY_RELEASABLE_METADATA = "verifyReleasableMetadata"

+/** The task of the test-fixtures check. */
+internal const val VERIFY_TEST_FIXTURES_PUBLICATION = "verifyTestFixturesPublication"
+
 /** The task of the umbrella's sources-jar check. */
 internal const val VERIFY_UMBRELLA_SOURCES_JAR = "verifyUmbrellaSourcesJar"

@@ -38,17 +41,21 @@
 //region registration
 /**
  * Registers the published-output checks of a module: the release-metadata check in every module, and, once the
- * Kotlin plugin is applied, before or after this plugin, the configuration [KOTLIN_FLOOR_CLASSPATH] and the five checks
- * of the jar. It reads no setting.
+ * Kotlin plugin is applied, before or after this plugin, the configuration [KOTLIN_FLOOR_CLASSPATH], the five checks
+ * of the jar and the test-fixtures check. Once `java-test-fixtures` is applied too, before or after this plugin, it
+ * registers the configuration [KOTLIN_FLOOR_TEST_FIXTURES_CLASSPATH] and has the checks of the jar that look at
+ * classes and dependencies read the test fixtures as well, while they are published on purpose. It reads no setting.
  *
  * @param settings the block `checks`.
  * @param javaFloor the setting `spartanBuild.javaFloor`.
  * @param kotlinFloor the setting `spartanBuild.kotlinFloor`.
+ * @param testFixtures the setting `spartanBuild.testFixtures.publication`.
  */
 internal fun Project.configureChecks(
     settings: ChecksSettings,
     javaFloor: Property<Int>,
     kotlinFloor: Property<String>,
+    testFixtures: Provider<TestFixturesPublication>,
 ) {
     val kind = moduleKind()
     val metadata = publishedMetadata(kind)
@@ -56,7 +63,14 @@
     pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
         registerConsumerClassPath()
         val publishesJar = kind.map { module -> module.publishesJar }
-        registerJarChecks(settings, javaFloor, kotlinFloor, kotlinJvmOutputs(metadata), publishesJar)
+        val outputs = kotlinJvmOutputs(metadata)
+        registerJarChecks(settings, javaFloor, kotlinFloor, outputs, publishesJar)
+        registerTestFixturesCheck(testFixtures, metadata, publishesJar)
+        pluginManager.withPlugin(TEST_FIXTURES_PLUGIN) {
+            registerTestFixturesClassPath()
+            val published = publishesTestFixtures(testFixtures)
+            checkTestFixtures(published, settings.loggingBackend.enabled, kotlinFloor, testFixturesOutputs(outputs.jar))
+        }
     }
 }

@@ -215,8 +229,14 @@
 //endregion

 //region helpers
-// The tasks, or none while the check is off; read when the task graph is built.
-private fun whenOn(on: Provider<Boolean>, vararg tasks: TaskProvider<*>): Provider<List<TaskProvider<*>>> =
+/**
+ * What a task depends on while a switch is on.
+ *
+ * @param on the switch; it is read when the task graph is built.
+ * @param tasks the tasks.
+ * @return a provider of the tasks, or of none while [on] holds false.
+ */
+internal fun whenOn(on: Provider<Boolean>, vararg tasks: TaskProvider<*>): Provider<List<TaskProvider<*>>> =
     on.map { if (it) tasks.toList() else emptyList() }

 // The files, or none while the check is off. `map` hands a file tree over whole, with the root its paths are relative
```

### 6.13 `M/KotlinFloorCheck.kt`, changed

`elementsWhen` becomes `internal`, with KDoc.

```diff
@@ -49,10 +49,16 @@
     }
 }

-// The files, or none while the check is off. flatMap, and the elements of a collection on both sides: with map a floor
-// from a value source would lose the tasks that build the files, and an empty file property on the side that is off
-// would fail the build.
-private fun Project.elementsWhen(on: Provider<Boolean>, files: Any): Provider<Set<FileSystemLocation>> {
+/**
+ * What an input of a check holds while a switch is on.
+ *
+ * @param on the switch; it is read when the input is.
+ * @param files the files, in any form [Project.files] takes.
+ * @return a provider of the files, or of none while [on] holds false. It keeps the tasks that build them.
+ */
+// flatMap, and the elements of a collection on both sides: with map a switch from a value source would lose the tasks
+// that build the files, and an empty file property on the side that is off would fail the build.
+internal fun Project.elementsWhen(on: Provider<Boolean>, files: Any): Provider<Set<FileSystemLocation>> {
     val all = objects.fileCollection().from(files)
     val none = objects.fileCollection()
     return on.flatMap { if (it) all.elements else none.elements }
```

### 6.14 `M/JavaFloorScan.kt`, changed

A violation can say where its jar comes from, as the Kotlin floor's already can.

```diff
@@ -96,15 +96,17 @@
      *
      * @param root a jar, or a folder of class files.
      * @param maxMajor the highest class-file major version allowed, such as 61 for Java 17.
+     * @param origin what each violation says of where [root] comes from; empty for the module's own.
      * @return the scan, with a violation for each class above [maxMajor] or without a class file's header; or a failure
      *   when [root] does not exist, is a file that cannot be read as a zip file, or holds a class that cannot be read.
      */
-    fun classFiles(root: File, maxMajor: Int): Result<FloorScan> = runCatching {
-        when {
+    fun classFiles(root: File, maxMajor: Int, origin: String = ""): Result<FloorScan> = runCatching {
+        val scan = when {
             root.isDirectory -> scanFolder(root, maxMajor)
             root.isFile -> scanJar(root, maxMajor)
             else -> throw FileNotFoundException("$root does not exist")
         }
+        scan.copy(violations = scan.violations.map { it + origin })
     }

     /**
```

### 6.15 `M/VerifyJavaFloor.kt`, changed

```diff
@@ -34,6 +34,9 @@
  * [moduleMetadata]. Where [sources] holds no file, a jar with no class passes with a count of zero classes; the module
  * metadata still needs a library variant.
  *
+ * Where the module publishes its test fixtures on purpose, the classes of [testFixturesJars] and of
+ * [testFixturesRuntimeClasspath] are held to the floor as the module's are.
+ *
  * Once [javaFloor] is accepted, it deletes [report] before it checks anything, so a check that fails leaves none, and
  * it writes a line to it when it passes. A run that refuses [javaFloor] leaves an earlier report in place. Its result
  * is cacheable: an unchanged module is not scanned again, in this build or from Gradle's build cache.
@@ -64,6 +67,17 @@
     @get:PathSensitive(PathSensitivity.RELATIVE)
     abstract val sources: ConfigurableFileCollection

+    /** The jar of the test fixtures; empty unless the module publishes them on purpose. */
+    @get:Classpath
+    abstract val testFixturesJars: ConfigurableFileCollection
+
+    /**
+     * What a consumer's tests load with those fixtures, the module's own jar left out: the jars and folders of their
+     * runtime class path. A file [runtimeClasspath] holds too is checked once, as the module's.
+     */
+    @get:Classpath
+    abstract val testFixturesRuntimeClasspath: ConfigurableFileCollection
+
     /** The line written when the module holds to the floor. */
     @get:OutputFile
     abstract val report: RegularFileProperty
@@ -85,14 +99,19 @@
         val own = checkJars(maxMajor)
         val variants = checkMetadata(floor)
         val dependencies = checkRuntime(maxMajor)
+        val fixtures = scanAll(testFixturesJars.files) { JavaFloorScan.classFiles(it, maxMajor) }
+        val loaded = checkTestFixturesRuntime(maxMajor)
+        val ofFixtures = testFixturesPart(fixtures, loaded)
         logger.debug(
-            "spartanBuild: {} scanned {}, {} and {} on the runtime classpath",
+            "spartanBuild: {} scanned {}, {} and {} on the runtime classpath{}",
             path,
             counted(own.classes, "class"),
             counted(variants.classes, "library variant"),
             counted(dependencies.classes, "class"),
+            ofFixtures,
         )
-        val findings = own.violations + variants.violations + dependencies.violations + checkEmpty(own, variants)
+        val findings = own.violations + variants.violations + dependencies.violations + checkEmpty(own, variants) +
+            fixtures.violations + loaded.violations
         if (findings.isNotEmpty()) {
             throw verificationFailure(
                 "$path: the library breaks its Java $floor floor (class-file major $maxMajor, " +
@@ -104,7 +123,7 @@
         val line = "java floor $floor (class-file major <= $maxMajor): ${counted(own.classes, "class")} in " +
             "${counted(jars.files.size, "jar")}, ${counted(variants.classes, "library variant")} in " +
             "${counted(moduleMetadata.files.size, "metadata file")}, ${counted(dependencies.classes, "class")} on " +
-            "the runtime classpath"
+            "the runtime classpath$ofFixtures"
         writeReport(reportFile, line)
         logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
         logger.info("spartanBuild: {} passed: {}", path, line)
@@ -118,6 +137,21 @@
     private fun checkRuntime(maxMajor: Int): FloorScan =
         scanAll(runtimeClasspath.files) { JavaFloorScan.classFiles(it, maxMajor) }

+    private fun checkTestFixturesRuntime(maxMajor: Int): FloorScan =
+        scanAll(testFixturesRuntimeClasspath.files - runtimeClasspath.files) {
+            JavaFloorScan.classFiles(it, maxMajor, ", on the test fixtures' runtime classpath")
+        }
+
+    // What the report's line says of the test fixtures; empty where the check reads none.
+    private fun testFixturesPart(fixtures: FloorScan, loaded: FloorScan): String =
+        if (testFixturesJars.isEmpty) {
+            ""
+        } else {
+            "; test fixtures: ${counted(fixtures.classes, "class")} in " +
+                "${counted(testFixturesJars.files.size, "jar")}, ${counted(loaded.classes, "class")} more on their " +
+                "runtime classpath"
+        }
+
     private fun checkEmpty(own: FloorScan, variants: FloorScan): List<String> = listOfNotNull(
         "no class to check in the module's jars: ${jars.files.map(File::getName)}"
             .takeIf { own.classes == 0 && !sources.isEmpty },
```

### 6.16 `M/VerifyKotlinFloor.kt`, changed

```diff
@@ -11,6 +11,7 @@
 import org.gradle.api.GradleException
 import org.gradle.api.InvalidUserDataException
 import org.gradle.api.file.ConfigurableFileCollection
+import org.gradle.api.file.FileCollection
 import org.gradle.api.file.RegularFileProperty
 import org.gradle.api.provider.ListProperty
 import org.gradle.api.provider.Property
@@ -39,6 +40,9 @@
  * and when a `kotlin-stdlib*` module is above that line in [graph] or in an API variant of [moduleMetadata]. A newer
  * patch of the floor's own line passes. A module without a standard library passes too, as long as its classes hold.
  *
+ * Where the module publishes its test fixtures on purpose, it reads in the same way what a consumer's tests compile
+ * against through them: [testFixturesJars], [testFixturesDependencies] and [testFixturesGraph].
+ *
  * It deletes [report] before anything can fail, so a check that fails leaves none, and writes a line to it when it
  * passes. Its result is cacheable: an unchanged module is not scanned again, in this build or from Gradle's build
  * cache.
@@ -74,6 +78,29 @@
     @get:Optional
     abstract val graph: Property<ConsumerGraph>

+    /** The jar of the test fixtures; empty unless the module publishes them on purpose. */
+    @get:Classpath
+    abstract val testFixturesJars: ConfigurableFileCollection
+
+    /**
+     * The jars a consumer's tests compile against through those fixtures, the module's own jar left out. A file
+     * [dependencies] holds too is checked once, as the module's.
+     */
+    @get:Classpath
+    abstract val testFixturesDependencies: ListProperty<File>
+
+    /** The component of each file of [testFixturesDependencies], by Gradle's display name, in the same order. */
+    @get:Input
+    abstract val testFixturesDependencyNames: ListProperty<String>
+
+    /**
+     * The records of the class path [testFixturesDependencies] are the jars of; absent unless the module publishes its
+     * test fixtures on purpose.
+     */
+    @get:Input
+    @get:Optional
+    abstract val testFixturesGraph: Property<ConsumerGraph>
+
     /** The line written when the module holds to the floor. */
     @get:OutputFile
     abstract val report: RegularFileProperty
@@ -95,34 +122,41 @@
         val upTo = "Kotlin metadata and kotlin-stdlib up to $floor"

         val libraries = standardLibraryFindings(graph.get(), floor).getOrThrow()
-        val own = jars.files.sortedBy { it.path }
-            .map { KotlinFloorScan.classes(it, floor).orUnreadable(path, it) }
-            .fold(FloorScan.EMPTY, FloorScan::plus)
-        val published = checkMetadata(floor, libraries)
+        val fixtures = checkTestFixtures(floor, libraries)
+        val own = checkJars(jars, floor)
+        val published = checkMetadata(floor, libraries + fixtures.libraries)
         val exposed = checkDependencies(floor, libraries)
         val ownCount = counted(own.classes, "Kotlin class")
         val metadataCount = counted(moduleMetadata.files.size, "metadata file")
         val exposedCount = counted(exposed.classes, "Kotlin class")
         logger.debug(
-            "spartanBuild: {} scanned {}, {} and {} of dependencies",
+            "spartanBuild: {} scanned {}, {} and {} of dependencies{}",
             path,
             ownCount,
             metadataCount,
             exposedCount,
+            fixtures.line,
         )

-        val findings = own.violations + published + libraries.map { it.text } + exposed.violations
+        val ofModule = own.violations + published + libraries.map { it.text } + exposed.violations
+        val findings = ofModule + fixtures.findings
         if (findings.isNotEmpty()) {
-            throw verificationFailure("$path: the module breaks its Kotlin $release floor ($upTo):", findings, HINT)
+            val hint = if (fixtures.findings.isEmpty()) HINT else FIXTURES_HINT
+            throw verificationFailure("$path: the module breaks its Kotlin $release floor ($upTo):", findings, hint)
         }

         val line = "kotlin floor $release ($upTo): $ownCount in ${counted(jars.files.size, "jar")}, $metadataCount, " +
-            "$exposedCount in ${counted(dependencies.get().size, "dependency jar")}"
+            "$exposedCount in ${counted(dependencies.get().size, "dependency jar")}${fixtures.line}"
         writeReport(reportFile, line)
         logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
         logger.info("spartanBuild: {} passed: {}", path, line)
     }

+    private fun checkJars(files: FileCollection, floor: KotlinLine): FloorScan =
+        files.files.sortedBy { it.path }
+            .map { KotlinFloorScan.classes(it, floor).orUnreadable(path, it) }
+            .fold(FloorScan.EMPTY, FloorScan::plus)
+
     // The class path already shows most of what the metadata publishes; what it does not is a version that only the
     // published files have.
     private fun checkMetadata(floor: KotlinLine, libraries: List<LibraryFinding>): List<String> {
@@ -133,23 +167,63 @@
         }
     }

-    // A standard library reported by its version is not reported again by its classes.
-    private fun checkDependencies(floor: KotlinLine, libraries: List<LibraryFinding>): FloorScan {
-        val files = dependencies.get()
-        val names = dependencyNames.get()
+    private fun checkDependencies(floor: KotlinLine, libraries: List<LibraryFinding>): FloorScan =
+        scanAll(named(dependencies.get(), dependencyNames.get()), libraries) { file, name ->
+            KotlinFloorScan.classes(file, floor, graph.get().originOf(name))
+        }
+
+    // What the check says of the test fixtures. Their class path is resolved apart from the module's, so it can select
+    // another version of a library both have; what is on both is reported as the module's.
+    private fun checkTestFixtures(floor: KotlinLine, ofModule: List<LibraryFinding>): FixturesFindings {
+        val consumed = testFixturesGraph.orNull ?: return FixturesFindings.NONE
+        val libraries = standardLibraryFindings(consumed, floor).getOrThrow()
+            .filterNot { found -> ofModule.any { it.component == found.component } }
+        val own = checkJars(testFixturesJars, floor)
+        val onModule = dependencies.get().toSet()
+        val more = named(testFixturesDependencies.get(), testFixturesDependencyNames.get())
+            .filterNot { (file, _) -> file in onModule }
+        val exposed = scanAll(more, ofModule + libraries) { file, name ->
+            KotlinFloorScan.classes(file, floor, consumed.originOf(name) + ON_FIXTURES)
+        }
+        return FixturesFindings(
+            libraries = libraries,
+            findings = own.violations + libraries.map { it.text + ON_FIXTURES } + exposed.violations,
+            line = "; test fixtures: ${counted(own.classes, "Kotlin class")} in " +
+                "${counted(testFixturesJars.files.size, "jar")}, ${counted(exposed.classes, "Kotlin class")} in " +
+                "${counted(more.size, "dependency jar")} more",
+        )
+    }
+
+    private fun named(files: List<File>, names: List<String>): List<Pair<File, String>> {
         check(files.size == names.size) { "$path: ${files.size} dependencies with ${names.size} names" }
-        val reported = libraries.map { it.component }.toSet()
         return files.zip(names)
-            .filterNot { (_, name) -> name in reported }
-            .map { (file, name) ->
-                KotlinFloorScan.classes(file, floor, graph.get().originOf(name)).orUnreadable(path, file)
-            }
+    }
+
+    // A standard library reported by its version is not reported again by its classes.
+    private fun scanAll(
+        dependencies: List<Pair<File, String>>,
+        reported: List<LibraryFinding>,
+        scan: (File, String) -> Result<FloorScan>,
+    ): FloorScan =
+        dependencies.filterNot { (_, name) -> reported.any { it.component == name } }
+            .map { (file, name) -> scan(file, name).orUnreadable(path, file) }
             .fold(FloorScan.EMPTY, FloorScan::plus)
+
+    // What the check found of the test fixtures, and what the report's line says of them.
+    private class FixturesFindings(val libraries: List<LibraryFinding>, val findings: List<String>, val line: String) {
+        companion object {
+            val NONE = FixturesFindings(emptyList(), emptyList(), "")
+        }
     }

     private companion object {
+        const val ON_FIXTURES = ", on the test fixtures' compile classpath"
+        const val READS_AHEAD = "A compiler often reads one line ahead, which Kotlin does not promise, so the check " +
+            "holds the module to the floor's own line."
         const val HINT = "Compile the module at the floor, take an older version of the dependency or declare it " +
-            "with implementation, or raise spartanBuild.kotlinFloor. A compiler often reads one line ahead, which " +
-            "Kotlin does not promise, so the check holds the module to the floor's own line."
+            "with implementation, or raise spartanBuild.kotlinFloor. $READS_AHEAD"
+        const val FIXTURES_HINT = "Compile the module and its test fixtures at the floor, take an older version of " +
+            "the dependency or declare it with implementation, in the test fixtures with testFixturesImplementation, " +
+            "or raise spartanBuild.kotlinFloor. $READS_AHEAD"
     }
 }
```

### 6.17 `M/VerifyNoLoggingBackend.kt`, changed

```diff
@@ -5,6 +5,7 @@
 import org.gradle.api.GradleException
 import org.gradle.api.file.ConfigurableFileCollection
 import org.gradle.api.file.RegularFileProperty
+import org.gradle.api.provider.ListProperty
 import org.gradle.api.provider.MapProperty
 import org.gradle.api.provider.SetProperty
 import org.gradle.api.tasks.CacheableTask
@@ -15,6 +16,11 @@
 import org.gradle.api.tasks.VerificationException
 //endregion

+//region 3. Utility / Catch-all
+// 3.1 Java Standard library
+import java.io.File
+//endregion
+
 /**
  * The task `verifyNoLoggingBackend`: fails when the module's runtime classpath holds a logging backend.
  *
@@ -24,6 +30,10 @@
  * [additionalBarredModules], whatever it holds. The slf4j API, the bridges that route another logging API to slf4j, and
  * kotlin-logging pass, and so does an empty classpath. The module's own jar is not one of [files].
  *
+ * Where the module publishes its test fixtures on purpose, the files of their runtime classpath,
+ * [testFixturesFiles], are held to the same: the backend of a consumer's tests is the consumer's choice. The jar of
+ * the fixtures is not one of them.
+ *
  * It deletes [report] at the start of each run, so a failing run leaves none, and writes a line to it when it passes.
  * Its result is cacheable: an unchanged classpath is not scanned again, in this build or from Gradle's build cache.
  */
@@ -44,7 +54,22 @@
     @get:Input
     abstract val additionalBarredModules: SetProperty<String>

-    /** The line written when the runtime classpath holds no logging backend. */
+    /**
+     * The files of the runtime classpath of the test fixtures, the module's own jar left out; empty unless the module
+     * publishes them on purpose. A file [files] holds too is checked once, as the module's.
+     */
+    @get:Classpath
+    abstract val testFixturesFiles: ListProperty<File>
+
+    /**
+     * The module each file of [testFixturesFiles] comes from, as `group:module:version`, in the same order. A file
+     * whose text is empty, since it has no coordinates, such as one of another module of the build, is checked by its
+     * content alone.
+     */
+    @get:Input
+    abstract val testFixturesCoordinates: ListProperty<String>
+
+    /** The line written when neither runtime classpath holds a logging backend. */
     @get:OutputFile
     abstract val report: RegularFileProperty

@@ -63,18 +88,53 @@
         val checked = files.files.sortedBy { it.path }

         val findings = checked.flatMap { LoggingBackendScan.scan(it, moduleOf[it.name], barred).orUnreadable(path, it) }
-        logger.debug("spartanBuild: {} scanned {}", path, counted(checked.size, "artifact"))
-        if (findings.isNotEmpty()) {
-            throw verificationFailure(
-                "$path: the runtime classpath of a published library holds a logging backend:",
-                findings,
-                "A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.",
-            )
+        val loaded = testFixturesArtifacts()
+        val ofFixtures = loaded.flatMap { (file, module) ->
+            LoggingBackendScan.scan(file, module, barred).orUnreadable(path, file).map { "$it, $ON_FIXTURES" }
+        }
+        val fixturesPart = if (testFixturesFiles.get().isEmpty()) {
+            ""
+        } else {
+            "; ${counted(loaded.size, "artifact")} more $ON_FIXTURES"
         }
+        logger.debug("spartanBuild: {} scanned {}{}", path, counted(checked.size, "artifact"), fixturesPart)
+        if (findings.isNotEmpty() || ofFixtures.isNotEmpty()) throw failure(findings, ofFixtures)

-        val line = "no logging backend on the runtime classpath: ${counted(checked.size, "artifact")} checked"
+        val line = "no logging backend on the runtime classpath: ${counted(checked.size, "artifact")} checked" +
+            fixturesPart
         writeReport(reportFile, line)
         logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
         logger.info("spartanBuild: {} passed: {}", path, line)
     }
+
+    // What the test fixtures bring beside the module, each file with its module; null for a file of no module.
+    private fun testFixturesArtifacts(): List<Pair<File, String?>> {
+        val artifacts = testFixturesFiles.get()
+        val modules = testFixturesCoordinates.get()
+        check(artifacts.size == modules.size) { "$path: ${artifacts.size} artifacts with ${modules.size} coordinates" }
+        val ofModule = files.files
+        return artifacts.zip(modules)
+            .filterNot { (file, _) -> file in ofModule }
+            .map { (file, module) -> file to module.ifEmpty { null } }
+    }
+
+    private fun failure(ofModule: List<String>, ofFixtures: List<String>): VerificationException {
+        val holder = if (ofFixtures.isEmpty()) "a published library" else "a published module or of its test fixtures"
+        val hints = listOfNotNull(
+            HINT.takeIf { ofModule.isNotEmpty() },
+            FIXTURES_HINT.takeIf { ofFixtures.isNotEmpty() },
+        )
+        return verificationFailure(
+            "$path: the runtime classpath of $holder holds a logging backend:",
+            ofModule + ofFixtures,
+            hints.joinToString("\n"),
+        )
+    }
+
+    private companion object {
+        const val ON_FIXTURES = "on the test fixtures' runtime classpath"
+        const val HINT = "A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly."
+        const val FIXTURES_HINT = "Published test fixtures ship no logging backend: the consumer's tests choose one. " +
+            "Declare it in testFixturesCompileOnly, or keep what needs it in the module's own tests."
+    }
 }
```

### 6.18 `M/ChecksSettings.kt`, changed, KDoc alone

```diff
@@ -18,8 +18,9 @@
  * logging-backend check run by default; the Kotlin-floor check runs while `spartanBuild.kotlinFloor` is set, and the
  * two umbrella-jar checks run once [umbrellaJars] names a module. A script switches the logging-backend check off,
  * bars more modules, states the strict pins and names an umbrella's modules here. The floors the checks hold the module
- * to are `spartanBuild.javaFloor` and `spartanBuild.kotlinFloor`. A version catalog has the release-metadata check
- * alone.
+ * to are `spartanBuild.javaFloor` and `spartanBuild.kotlinFloor`. The check of the module's test fixtures follows
+ * `spartanBuild.testFixtures.publication`; where that publishes them, the two floors' checks read the fixtures too, and
+ * the logging-backend check reads their runtime classpath. A version catalog has the release-metadata check alone.
  *
  * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
  * Gradle's providers.
@@ -73,7 +74,8 @@
 //region the blocks inside checks
 /**
  * The settings of the logging-backend check, which fails when the module's runtime classpath holds a logging backend.
- * A published module ships none: the application chooses one.
+ * A published module ships none: the application chooses one. The check reads the runtime classpath of the module's
+ * test fixtures too where the module publishes them on purpose, and each setting here holds for both.
  *
  * A script sets them on the thread that evaluates it, and the plugin reads them on that thread or later, through
  * Gradle's providers.
```

### 6.19 The API dump and the build script of `build-publishing`

`build-publishing/api/build-publishing.api`, from `./gradlew apiDump`. `PUBLISHED` is not in it, because the validator
leaves out what carries the marker (`RepositoryBuild.EXPERIMENTAL_MARKER`,
`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:47`). `build-base`'s dump does not change.

```diff
@@ -57,6 +57,17 @@
 	public abstract fun getUrl ()Lorg/gradle/api/provider/Property;
 }

+public final class com/spartanlabs/build/publishing/TestFixturesPublication : java/lang/Enum {
+	public static final field KEPT_OUT Lcom/spartanlabs/build/publishing/TestFixturesPublication;
+	public static fun getEntries ()Lkotlin/enums/EnumEntries;
+	public static fun valueOf (Ljava/lang/String;)Lcom/spartanlabs/build/publishing/TestFixturesPublication;
+	public static fun values ()[Lcom/spartanlabs/build/publishing/TestFixturesPublication;
+}
+
+public abstract class com/spartanlabs/build/publishing/TestFixturesSettings {
+	public abstract fun getPublication ()Lorg/gradle/api/provider/Property;
+}
+
 public abstract class com/spartanlabs/build/publishing/UmbrellaJarsSettings {
 	public abstract fun getModules ()Lorg/gradle/api/provider/SetProperty;
 }
```

`build-publishing/build.gradle.kts`, a comment:

```diff
@@ -41,7 +41,8 @@
     // plugin's base id as well, com.vanniktech.maven.publish.base, which is the one this plugin applies.
     implementation(libs.plugins.dokka.marker())
     implementation(libs.plugins.vanniktech.maven.publish.marker())
-    // Not carried: the plugin that brings the Kotlin target brings this one. KotlinVersions alone names its types.
+    // Not carried: the plugin that brings the Kotlin target brings this one. KotlinVersions and the file
+    // TestFixturesExplicitApi alone name its types.
     compileOnly(libs.plugins.kotlin.jvm.marker())
 }
 //endregion
```

### 6.20 Tests and repository files

The tests are [section 9](#9-test-plan)'s. `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` and `gradle.properties` are
[section 8](#8-documentation-impact)'s. No catalog entry and no dependency changes. `M/VerifyReleasableMetadata.kt`,
`M/MetadataCheck.kt` and `build-jvm-library` do not change.

## 7. Logging events

Gradle's own logger, as `CONTRIBUTING.md` has it for the framework's plugins, which carry no logging library. No line is
part of the surface, and none holds a secret.

| Where | Level | Event |
|---|---|---|
| `M/TestFixtures.kt` | info | "spartanBuild: {} publishes its test fixtures on purpose" |
| `M/TestFixturesCheck.kt` | info | "spartanBuild: registered {} in {}; in a module that publishes a jar it joins check and runs before every publication" |
| `M/VerifyTestFixturesPublication.kt`, after the scans | debug | "spartanBuild: {} scanned {}" |
| `M/VerifyTestFixturesPublication.kt`, the report written | debug | "spartanBuild: {} wrote {}" |
| `M/VerifyTestFixturesPublication.kt`, passed | info | "spartanBuild: {} passed: {}" |
| the debug lines after the scans of the three other tasks | debug | each gains the fixtures' part at its end |

## 8. Documentation impact

The README says what the two values do, with the samples; the KDoc says what each declaration promises; the CHANGELOG
names both additions; `CONTRIBUTING.md` says that the marker now reaches a library's script; and the framework's design,
which lists the blocks and the checks, takes a dated note for each.

- **Level 1, KDoc and line comments:** the API contracts of the block, the enum and every new declaration; the system
  integration: the names of Gradle's and the Maven publish plugin's variants and configurations, the module metadata the
  scan reads and the Kotlin plugin's explicit API mode; the lifecycle overview of the publishing plugin's class; and the
  comments on the order of the `afterEvaluate` actions and on the providers.
- **Level 2, the API reference:** the pages of `TestFixturesSettings`, `TestFixturesPublication`,
  `ExperimentalSpartanBuildApi` and `ChecksSettings`, from that KDoc.
- **Level 3:** the README, the CHANGELOG, `CONTRIBUTING.md`, this plan, `consequences.md`, `final-implementation.md` and
  the landed documents.
- **Level 4:** the boards, not edited here.

**Not:** the KDoc and the CHANGELOG alone, since the README names every block, every setting and every check, and its
numbers would be wrong; it is also where a script's author finds the samples. **Not:** the framework's design written
anew where it lists the blocks and the checks, since it records what was designed for `1.0.0`; a dated note beside the
passage says what holds from which version.

### 8.1 The documents that move

**`README.md`,** each place given by its line at the baseline:

- `:29`: the version of the catalog ([8.3](#83-the-version)).
- `:162`: seven published-output checks.
- `:177-179`: what carries the marker, and the one value of it that a library's script meets.
- `:336`: five blocks.
- After `:372`, in the settings table: the row of `testFixtures.publication`.
- A new bullet, "Test fixtures.", between `:495` and `:496`.
- A new entry after `:511-514`, for `verifyTestFixturesPublication`.
- `:520-526`, the paragraph on `check`, and a new paragraph after it.
- `:562-569`, "The API reference".
- `:597-600`: five blocks.
- `:713-725`, what the acceptance tests check.

Every other mention stays true: `:76` "none of the three blocks", `:374-375` "The fourth block, `checks`", `:266` on
explicit API mode, and `:528-529` on a plugin module and a catalog.

`ReadmeSnippetsEndToEndTest` builds every Kotlin block that names no file as a module of its own, and `ReadmeLibrary`
puts a `plugins { }` block with the two framework plugins before a block that has none. So a block with imports has its
own `plugins { }` after them, and the block with the opt-outs applies `java-test-fixtures`, without which
`compileTestFixturesKotlin` does not exist. The three blocks were built that way.

````diff
@@ -26,7 +26,7 @@
 dependencyResolutionManagement {
     repositories { mavenCentral() }
     versionCatalogs {
-        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.1.0") }
+        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.2.0") }
     }
 }

@@ -159,7 +159,7 @@

 - the ids of the three plugins;
 - the settings of `spartanBuild` and their defaults;
-- the names of the tasks: those of the seven test sets, `apiDump` and `apiCheck`, the six published-output checks and
+- the names of the tasks: those of the seven test sets, `apiDump` and `apiCheck`, the seven published-output checks and
   `dokkaGeneratePublicationHtml`;
 - the place of the API dump, `api/<project>.api`, and the name of the Gradle property `spartanBuild.releaseTag`;
 - the coordinates of the artifacts and the alias names of the catalog.
@@ -174,9 +174,11 @@
 [`CHANGELOG.md`](CHANGELOG.md) names each such move under "Changed", with the tool, both versions and what a library may
 see.

-What `build-base` marks with `@ExperimentalSpartanBuildApi` may change in a minor release, except
-`SpartanBuildFramework.version`, whose name and type stay until `2.0.0`. The markers have their own version line and
-their own promises ([The markers](#the-markers)).
+What carries `@ExperimentalSpartanBuildApi` may change in a minor release, except `SpartanBuildFramework.version`, whose
+name and type stay until `2.0.0`. Most of it is for plugins built on the base plugin. A library's script meets it in one
+value, `TestFixturesPublication.PUBLISHED` of [the publishing plugin](#the-publishing-plugin), and what the framework
+does with test fixtures published on purpose may change with it. The markers have their own version line and their own
+promises ([The markers](#the-markers)).

 ## The base plugin

@@ -333,7 +335,7 @@
 `build-publishing` publishes a module to Maven Central, signed: `io.github.spartanlaboratories.build.publishing`. The
 module is a Kotlin/JVM library, a Gradle plugin written in Kotlin, or a Gradle version catalog; the first two go with
 their sources and their API reference. The plugin applies the base plugin, Dokka and
-`com.vanniktech.maven.publish.base`, in that order, and adds four blocks to `spartanBuild`. It brings no Kotlin plugin,
+`com.vanniktech.maven.publish.base`, in that order, and adds five blocks to `spartanBuild`. It brings no Kotlin plugin,
 so a library applies it beside the JVM library plugin, in either order:

 ```kotlin
@@ -370,6 +372,7 @@
 | `checks.releaseMetadata.strictPins` | none | each dependency, as `group:module`, that the module pins with `strictly`, to the version it pins; a value may be a provider; no effect on a version catalog |
 | `checks.releaseMetadata.failOnCatalogSnapshots` | `true` | for a version catalog, whether the release-metadata check fails a release with a `-SNAPSHOT` version in an entry; the release of a library or a Gradle plugin always fails on a snapshot dependency |
 | `checks.umbrellaJars.modules` | none | for an umbrella module, the folders under the settings directory of the modules its jars fold in |
+| `testFixtures.publication` | none | what the publication does with the module's test fixtures: `KEPT_OUT` leaves them out, and `PUBLISHED`, which is experimental, publishes them on purpose; unset, they are published as Gradle publishes them; no effect on a version catalog |

 On `apiDocs.styleSheets` and `apiDocs.assets`, `from(…)` adds to the default, and `setFrom(…)` and `=` replace it. The
 fourth block, `checks`, holds the settings of the published-output checks:
@@ -493,6 +496,77 @@
   spartanBuild { checks { releaseMetadata { failOnCatalogSnapshots = false } } }
   ```

+- **Test fixtures.** Where a library or a Gradle plugin module applies Gradle's plugin `java-test-fixtures`, Gradle
+  publishes the source set `testFixtures` with the module, as variants of its own that a POM cannot hold.
+  `testFixtures.publication` says what the module means to do with them. `KEPT_OUT` leaves them out of the publication:
+
+  ```kotlin
+  import com.spartanlabs.build.publishing.TestFixturesPublication
+
+  plugins {
+      alias(spartan.plugins.build.jvm.library)
+      alias(spartan.plugins.build.publishing)
+      `java-test-fixtures`
+  }
+
+  spartanBuild { testFixtures { publication = TestFixturesPublication.KEPT_OUT } }
+  ```
+
+  The other modules of the build can still use them, with `testFixtures(project(":core"))`. The published test fixtures
+  of another module cannot: whoever takes those would be asked for fixtures that nobody publishes, and no check sees it.
+
+  `PUBLISHED` publishes them on purpose, for the tests of a consumer, who asks for them by the coordinates the module is
+  published under: `testImplementation(testFixtures("com.example:sample:1.0.0"))`. It is experimental, so a script that
+  names it opts in:
+
+  ```kotlin
+  import com.spartanlabs.build.ExperimentalSpartanBuildApi
+  import com.spartanlabs.build.publishing.TestFixturesPublication
+
+  plugins {
+      alias(spartan.plugins.build.jvm.library)
+      alias(spartan.plugins.build.publishing)
+      `java-test-fixtures`
+  }
+
+  @OptIn(ExperimentalSpartanBuildApi::class)
+  spartanBuild { testFixtures { publication = TestFixturesPublication.PUBLISHED } }
+  ```
+
+  Fixtures published on purpose are part of what the module offers others. They are in the API reference, so each public
+  declaration needs KDoc, and they compile in the explicit API mode of the main source. The two floors' checks read
+  their classes and the libraries they bring a consumer's tests, and the logging-backend check reads their runtime
+  classpath. The API dump leaves them out, so `apiCheck` does not see a change in them. A script leaves the reference or
+  the explicit API mode out in the tools' own settings:
+
+  ```kotlin
+  import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
+  import org.jetbrains.kotlin.gradle.tasks.KotlinCompile
+
+  plugins {
+      alias(spartan.plugins.build.jvm.library)
+      alias(spartan.plugins.build.publishing)
+      `java-test-fixtures`
+  }
+
+  dokka { dokkaSourceSets.named("testFixtures") { suppress = true } }
+  tasks.named<KotlinCompile>("compileTestFixturesKotlin") { explicitApiMode = ExplicitApiMode.Disabled }
+  ```
+
+  A mode set there wins, unless something has made that compile task before the script says `PUBLISHED`, such as a
+  `tasks.withType<KotlinCompile> { … }` above it or in a convention plugin. The script then says `PUBLISHED` in its
+  body and sets the mode in an `afterEvaluate`.
+
+  Where a module's coordinates differ from the group and the name of its project, its fixtures carry both: the
+  coordinates for a consumer, and the project's for the other modules of the build. Gradle then refuses a consumer that
+  uses the fixtures of two modules whose projects share a group and a name, such as `:x:core` and `:y:core`. It also
+  refuses to add the coordinates where something resolves a class path that holds the fixtures, such as
+  `testRuntimeClasspath`, or reads the artifacts of the module's publication, while the module is still being
+  configured. A project with the group and the name of its artifact meets neither; `settings.gradle.kts` sets the name.
+
+  Unset, Gradle publishes the fixtures as it always does, and the framework adds nothing to them. The setting is final
+  once the script and its `afterEvaluate` actions have run, or once one of those actions has read what the module
+  publishes.
 - **The published-output checks** look at what the module publishes. Each fails with a message that names what it
   found, and writes a line under `build/reports/` when it passes. A check whose inputs have not changed does not run
   again, and its result can come from Gradle's build cache:
@@ -512,18 +586,27 @@
     release version, carries each pin of `strictPins` as `strictly`, and matches the release tag when there is one. Of
     a version catalog it asks for the version and the tag, and, while `failOnCatalogSnapshots` is true, that no entry of
     the published file asks for a `-SNAPSHOT` version at a release version.
+  - `verifyTestFixturesPublication`: the publication does with the module's test fixtures what
+    `testFixtures.publication` says. With `KEPT_OUT` the module metadata has no variant of test fixtures, whoever added
+    it, and with `PUBLISHED` it has at least one that a consumer's tests can use.
   - `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar`, for a module that folds others into one artifact: its
     sources jar holds every Kotlin file of the modules of `umbrellaJars.modules`, and its javadoc jar the pages of
     each. A name in `umbrellaJars.modules` that is no folder under the settings directory fails both. The module's own
     script folds them in.

-  `check` runs the Java-floor, Kotlin-floor and release-metadata checks always, the logging-backend check while
-  `enabled` is true, and the two umbrella checks while `modules` holds a module. The Kotlin-floor check has no switch of
-  its own: it is part of `check` in every module that publishes a jar and is skipped while `kotlinFloor` is unset. So
-  `check` also builds the jar, the sources jar and the module metadata, and the javadoc jar while the umbrella checks
-  run. Every publication, to Maven Central, to Maven Local or to a repository of the script, runs the release-metadata
-  check first, and its failure stops the upload. Any other check that is off is not part of `check`. A check that is
-  off is skipped when it is run, and builds nothing it would read.
+  `check` runs the Java-floor, Kotlin-floor, release-metadata and test-fixtures checks always, the logging-backend check
+  while `enabled` is true, and the two umbrella checks while `modules` holds a module. The Kotlin-floor and the
+  test-fixtures check have no switch of their own: each is part of `check` in every module that publishes a jar, and is
+  skipped while its setting, `kotlinFloor` or `testFixtures.publication`, is unset. So `check` also builds the jar, the
+  sources jar and the module metadata, and the javadoc jar while the umbrella checks run. Every publication, to Maven
+  Central, to Maven Local or to a repository of the script, runs the release-metadata check and, in a module that
+  publishes a jar, the test-fixtures check first, and a failure of either stops the upload. Any other check that is off
+  is not part of `check`. A check that is off is skipped when it is run, and builds nothing it would read.
+
+  Where a module publishes its test fixtures on purpose, the Java-floor and Kotlin-floor checks read them and their
+  libraries too, and the logging-backend check reads their runtime classpath. A finding says when it is on a class path
+  of the test fixtures. A file of no module there, such as Gradle's own API, is passed over, since no consumer gets it.
+  `checks.loggingBackend.enabled` and `additionalBarredModules` hold for the module and its fixtures alike.

   A Gradle plugin module has the same checks as a library, on the module metadata of `pluginMaven`. In a version catalog
   `check` runs the release-metadata check alone.
@@ -565,8 +648,9 @@
   JDK that runs Gradle, not from the toolchain, and reports a type that JDK does not have as unresolved: a module that
   uses the API of Java 21 needs Gradle on a JDK 21 or newer. Each declaration links to its source on GitHub, except in a
   module whose sources are outside the settings directory, which has no links. A link to a branch shows the branch as it
-  is when the reader follows it, where the line may have moved since the release. In a version catalog the task is
-  skipped, unless the script sets `enabled = true` on Dokka's publication.
+  is when the reader follows it, where the line may have moved since the release. The test fixtures of a module are in
+  its reference only where the module publishes them on purpose. In a version catalog the task is skipped, unless the
+  script sets `enabled = true` on Dokka's publication.
 - **What a script can still set.** A value that a script sets in Dokka's `dokka { }`, or on a POM in Gradle's
   `publishing { }` or in `mavenPublishing { pom { } }`, wins over the setting. What a script adds there,
   a licence, a developer, a style sheet, an asset or a source link, comes beside that of the settings, not in its place.
@@ -596,7 +680,7 @@
   while the plugins are applied, with the same message; its `POM_*` properties set the POM over the settings.
 - **A convention of the library's own,** in its build logic, can state what its modules share, such as the address and
   the footer. With this plugin's marker, `<id>:<id>.gradle.plugin:<version>`, as a dependency it compiles
-  `spartanBuild { }` and the four blocks. One that also uses `dokka { }` or `mavenPublishing { }` needs the marker of
+  `spartanBuild { }` and the five blocks. One that also uses `dokka { }` or `mavenPublishing { }` needs the marker of
   `org.jetbrains.dokka` or of `com.vanniktech.maven.publish` as well, at the version this plugin brings.
 - **A library of several modules.** When the root script names this plugin, or Dokka for one API reference over the
   modules, it names both plugins above, with `apply false`. Without those lines the build of the modules fails, because
@@ -717,12 +801,13 @@
 published catalog; its gating tests read the module's own build files. The two sets check the plugin modules' jars, POMs
 and plugin markers and the catalog; a library that gets every convention, publishes a signed release and is resolved by
 a consumer; a library with a Kotlin floor that a consumer on an older Kotlin compiles against, and its publication on
-the next Kotlin plugin; a Gradle plugin and a version catalog that are published, signed and taken by a consumer; a
-module with `kotlin-dsl`; the root scripts a library can and cannot have; two framework versions in one build; a
-library's own convention plugin; the configuration cache and isolated projects; and the library this README describes,
-with every Kotlin snippet it shows. A file repository proves the coordinates under the namespace, the markers' `pom`
-packaging, the catalog's files and every file's POM metadata and checksums. The signatures of the framework's own files
-and Maven Central's acceptance of them show only in a release.
+the next Kotlin plugin; a library whose test fixtures the tests of a consumer use, and one that keeps them out; a Gradle
+plugin and a version catalog that are published, signed and taken by a consumer; a module with `kotlin-dsl`; the root
+scripts a library can and cannot have; two framework versions in one build; a library's own convention plugin; the
+configuration cache and isolated projects; and the library this README describes, with every Kotlin snippet it shows. A
+file repository proves the coordinates under the namespace, the markers' `pom` packaging, the catalog's files and every
+file's POM metadata and checksums. The signatures of the framework's own files and Maven Central's acceptance of them
+show only in a release.

 ## Continuous integration

````

**`CHANGELOG.md`,** two entries under "Added", in the section `1.2.0` ([8.3](#83-the-version)), and none under
"Changed":

```markdown
- `spartanBuild.testFixtures.publication` says what a module's publication does with its test fixtures, which Gradle's
  plugin `java-test-fixtures` adds. `KEPT_OUT` leaves them out. `PUBLISHED`, which is experimental and takes an opt-in,
  publishes them on purpose: they are in the API reference, compile in the explicit API mode of the module's own code
  and are found by the coordinates the module is published under. `verifyJavaFloor` and `verifyKotlinFloor` then read
  them and the libraries they bring a consumer, and `verifyNoLoggingBackend` reads those libraries. Unset, they are
  published as before. (#69)
- `verifyTestFixturesPublication`, a published-output check of the publishing plugin: it holds a module's publication to
  that setting. It is part of `check` in a module that publishes a jar, runs before every publication, and is skipped
  while the setting is unset. (#69)
```

**`CONTRIBUTING.md`:**

```diff
@@ -217,7 +217,8 @@
 - **A plugin that signs or publishes** keeps the machine's key out of its tests: `build-publishing` removes every
   `ORG_GRADLE_PROJECT_…` variable from its test JVMs. A test that needs a key makes one with the harness's
   `ThrowawayPgpKey`.
-- **What only the framework's other plugins call** carries `@ExperimentalSpartanBuildApi`.
+- **What only the framework's other plugins call** carries `@ExperimentalSpartanBuildApi`, and so does what a library's
+  script may use before its shape is proven, such as `TestFixturesPublication.PUBLISHED`.
 - **It logs** through Gradle's logger, at info level, and carries no logging library.
 - **A change to its public API** comes with a new dump, which `./gradlew apiDump` writes to the module's `api/`
   directory. The dump of `build-jvm-library` is empty, because its classes are internal, and it is committed all the
@@ -356,7 +357,8 @@
   always moves it, since the published artifacts change, and is no major release for what the tool newly reports. Its
   CHANGELOG entry stands under "Changed" and names the tool, both versions and what a library may see.
 - A breaking change to what carries `@ExperimentalSpartanBuildApi` is no major release, except to
-  `SpartanBuildFramework.version`, whose name and type stay until `2.0.0`.
+  `SpartanBuildFramework.version`, whose name and type stay until `2.0.0`. The same holds for what follows from
+  `TestFixturesPublication.PUBLISHED` alone, such as what the checks read of published test fixtures.
 - Raising either of the markers' floors, the Java 11 classes or their reading by a Kotlin 2.2.0 compiler, is a major
   release of the markers line.
 - A `build:` or `ci:` change moves no version.
```

The measured time at `CONTRIBUTING.md:29`, and in the README's "Testing" (`README.md:702-703`), is corrected where it no
longer holds ([9.6](#96-runs-and-time)).

**The project site,** `website/`, names no check and no block, and does not change.

### 8.2 The landed documents

**The roadmap,** [`../65-roadmap-after-1-0-0/architecture.md`](../65-roadmap-after-1-0-0/architecture.md), is not
amended: none of its passages on test fixtures becomes untrue. Lines 156, 170, 236, 237, 252, 458 and 682 give the state
at its baseline; 349 and 1017 name the unit; 738 and 951 say what later work waits for; 883 already says "a seventh
published-output check", with the tiers of [5.9](#59-seams-and-tiers); and 929-931 weighs an option.

**The framework's design,** [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md),
takes three dated notes in its own form, written when the change is built, with `<date>` filled in then.

In section 6.5, in the bullet "Four settings blocks attached to `spartanBuild`" (`:557`), after the note it has, which
ends at `:564`:

```markdown
    > **Corrected <date> (#69 as built):** from `1.2.0` there is a fifth block, `testFixtures`. Its one setting,
    > `publication`, keeps a module's test fixtures out of its publication or publishes them on purpose. It has no
    > default: unset, they are published as Gradle publishes them. Published on purpose, they are in the API reference,
    > compile in the explicit API mode of the module's own code and are found by the coordinates the module is published
    > under. See
    > [`69-test-fixtures/final-implementation.md`](../69-test-fixtures/final-implementation.md).
```

In section 6.6, after the note of #68 (`:592-596`):

```markdown
  > **Corrected <date> (#69 as built):** from `1.2.0` there is a sixth check, `verifyTestFixturesPublication`, and
  > its name joins the task names of section 9. It holds the module metadata a consumer receives to
  > `spartanBuild.testFixtures.publication`: no variant of test fixtures where the setting keeps them out, and one a
  > consumer's tests can use where it publishes them. It is part of `check`, runs before every publication as the
  > release-metadata check does, and is skipped while the setting is unset. Where a module publishes its test fixtures
  > on purpose, the Java-floor and Kotlin-floor checks read them and their libraries too, and the logging-backend check
  > reads their runtime classpath. See
  > [`69-test-fixtures/final-implementation.md`](../69-test-fixtures/final-implementation.md).
```

In section 9, after the bullet "The framework's own opt-in marker" (`:1005`):

```markdown
  > **Corrected <date> (#69 as built):** from `1.2.0` the marker is also on one value of a setting,
  > `TestFixturesPublication.PUBLISHED`. So "the settings are Stable Core" above holds for every setting except this
  > value and what follows from it alone. Those are Experimental, since one library's hand-built variant was all the
  > evidence for them, and graduate once a consumer has built against them. The rest of the block `testFixtures` and the
  > name of its check's task are Stable Core. See
  > [`69-test-fixtures/final-implementation.md`](../69-test-fixtures/final-implementation.md).
```

Every other landed record stays. What the records of #65, #68, #78 and #8 left open about test fixtures is answered in
this issue's `consequences.md`, not by editing them.

### 8.3 The version

A feature release (R-150 (Versioning)): a setting and a check are added, and nothing a library publishes today changes.
It is `1.2.0`: `1.1.0` was released on 2026-12-29 from `main` at `52c27b7`, without this work. The places that name it:

- `gradle.properties:6`: `version=1.2.0`.
- `README.md:29`: `io.github.spartanlaboratories:build-catalog:1.2.0`.
- `CHANGELOG.md`: a section `## [1.2.0] - <date>` between `## [Unreleased]` and `## [1.1.0]`, with "Added" and the two
  entries of [8.1](#81-the-documents-that-move). `## [1.1.0]` holds neither.
- The three notes of [8.2](#82-the-landed-documents) in the framework's design,
  `docs/plans/1-jvm-build-framework/architecture.md`.
- `final-implementation.md`, where it says which version the change goes out with and at which one its commands ran.

`ReleaseDocumentsGatingTest` holds the README's coordinate and the newest dated section of the CHANGELOG to
`gradle.properties`. No test reads the three notes or the record.

A pull request that changes `gradle.properties` also starts the release workflow
(`.github/workflows/release.yml:24-27`), which rehearses the release and publishes nothing. Where `main` has moved past
`52c27b7`, the branch takes that in before the version moves. `markersVersion` does not move, and this work publishes
nothing.

### 8.4 The boards

The boards under `docs/dashboards/` and `docs/plans/` have an owner of their own and are not edited here.

## 9. Test plan

Three kinds of proof, each needed:

- **In-memory modules and pure functions** show the rules and the wiring.
- **Nested builds** show real files, real variants and the configuration cache.
- **An end-to-end proof** shows what neither can: another build, from a repository, compiles and runs its tests against
  the published fixtures.

No in-memory test resolves a file: Windows does not delete an open one.

**Not:** in-memory tests alone, which resolve nothing and so show neither a class path of the fixtures nor what a
consumer gets. **Not:** nested builds alone, where each case costs a Gradle build: the orders of the plugins, the texts
and the files that cannot be read are too many cases for that.

A test's set is chosen by its package, `com.spartanlabs.testing.<set>.build…`. The tests are JUnit 5 with `kotlin.test`
assertions, as the classes beside them.

### 9.1 `build-base`

| Set | Class (under `TB/`) | Locks down |
|---|---|---|
| integration | `integration/build/BuildScriptIntegrationTest` (`:91`, assertion `:99`) | the marker's new message, "This is experimental: it may change in a minor release of the build framework" |

### 9.2 `build-publishing`, in memory

| Set | Class (under `TM/`) | Locks down |
|---|---|---|
| gating | `gating/build/publishing/TestFixturesGatingTest`, new; patterns `KotlinFloorGatingTest`, `UmbrellaModuleFolderGatingTest` | the smoke test of the new behaviour: the scan finds a variant by its capability, and the task of an evaluated in-memory library fails on metadata with fixtures while they are kept out, with the whole message |
| deterministic | `deterministic/build/publishing/TestFixturesScanDeterministicTest`, new; pattern `ReleasableMetadataScanDeterministicTest` | the capability's suffix under any variant name; the name's prefix without a capability; several capabilities; the sources variant is no library; another feature's capability is no fixtures, and neither is one that names the published module, whatever that is called; upper and lower case count; the count of variants; no `capabilities` and no `attributes` |
| component | `component/build/publishing/TestFixturesScanComponentTest`, new; pattern `ReleasableMetadataScanComponentTest` | a missing file, text that is no JSON, JSON that is no object, no `variants` list: each a failed result |
| component | `component/build/publishing/VerifyTestFixturesPublicationComponentTest`, new; pattern `VerifyReleasableMetadataComponentTest` | pass and the report's line for each value; each failure with its whole text; no variant at all; an unreadable file; the old report gone on a finding and on an unreadable file |
| component | `component/build/publishing/TestFixturesPublicationComponentTest`, new | unset, kept out and published, in a library and a Gradle plugin module and in every order of the plugins: the variants of the publication; `java-test-fixtures` applied in an `afterEvaluate` of the script, before the plugin's own and after it, in both kinds: kept out, and published on purpose with the reference, the explicit API mode and the capability of other coordinates; `PUBLISHED` without test fixtures changes nothing in the publication, and the setting is final there too; a value set in the script's own `afterEvaluate`, also where a later one reads the artifacts; a value set after that reading, or after every action, is refused in Gradle's words; artifacts read before the plugin's turn: unset and published go on, and kept out fails with Gradle's refusal, also where a later action says it; the reference's source set, with the script's opt-out; the explicit API mode: the module's own in every order, also on a task made before the setting is given; one chosen before the plugin came stands while unset and while kept out, also on a task made early, and is replaced when published; none where a later value takes `PUBLISHED` back; the script's own wins, also from an `afterEvaluate` on a task made early; the coordinates: other ones in both kinds, stated in the script and in its `afterEvaluate`, also where the group alone differs; refused by Gradle where the artifacts were read before; the capability added once, and not at all where they are the project's or while the fixtures are not published on purpose |
| component | `component/build/publishing/TestFixturesChecksComponentTest`, new | what the three checks take of published fixtures: the tasks that build their inputs with a constant and with a value source, and none while unset, while kept out, and while the check's own switch is off; the new configuration's parents and attributes |
| gating | `gating/build/publishing/ChecksNamesGatingTest` (`:27`) | "the six tasks keep their names" becomes seven, with the seventh name |
| gating | `gating/build/publishing/PluginAppliesGatingTest` (`:49`, `:72`, `:86`) | five blocks, and the check among the tasks of `check`; "has the six checks" becomes seven; the plugin module. The catalog's test (`:102`) stays true as it is, since a catalog without Kotlin has no such task |
| component | `component/build/publishing/ChecksRegistrationComponentTest` (`:83`) | the seventh in its lists, "the other five with Kotlin" becomes six; its type, cacheable, on `check`, before every publication, no input while unset and with a constant and a value source, its skip reasons in their order, no setting read while registering |
| component | `component/build/publishing/AppliedPluginsComponentTest` (`:64`, `:77`) | "the four blocks" becomes five; nothing reads the new setting before the script has run |
| component | `component/build/publishing/VersionCatalogModuleComponentTest` (`:195`) | with the new setting on, at each of its values: out of `check`, skipped "the module publishes a jar", also while the setting is unset, no input, not before the publication; a catalog with Kotlin and test fixtures at `PUBLISHED` publishes its TOML file alone |
| component | `component/build/publishing/GradlePluginModuleComponentTest` (`:267`, `:285`) | the seventh on `check` and before the module's own publication and a marker's |
| component | `VerifyJavaFloorComponentTest`, `VerifyKotlinFloorComponentTest`, `VerifyNoLoggingBackendComponentTest`, in `component/build/publishing/` | the findings of the fixtures with their whole texts, the report's added part, a file on both class paths reported once as the module's, an unreadable fixtures file; in the logging test two jars of one name from two modules, in both orders, and that the new lists may be empty, which the existing helper leaves them |
| component | `component/build/publishing/JavaFloorScanComponentTest` | the `origin` at the end of a violation, and none without it |

The root's edge to itself in `M/ConsumerGraph.kt` needs a resolved graph, so the nested build shows it.
`ChecksSettingsComponentTest`, `KotlinFloorFindingsDeterministicTest`, `PublishedOutputsComponentTest` and
`SettingsBlocksGatingTest` do not change.

**Support.** `TM/support/publishing/InMemoryLibraries.kt` gains an accessor for the block in the form of `pomSettings`,
and a function that gives the names of the published variants through `SoftwareComponentInternal.usages`, beside the
internal Gradle API that file already uses (`:19-21`); tried, it works. `CheckSamples.kt` and `LibrarySamples.kt` take
what the new nested builds share.

### 9.3 `build-publishing`, nested builds

| Set | Class (under `TM/integration/build/publishing/`) | Locks down |
|---|---|---|
| integration | `TestFixturesPublicationIntegrationTest`, new; pattern `KotlinFloorCheckIntegrationTest` | one build of several modules with `--continue`, read through the harness's `ModuleMetadata` and `PomFile`: kept out and published, in both kinds; unset; a value set late; `KEPT_OUT` without `java-test-fixtures` passes; `PUBLISHED` without it fails with its text; a variant the script adds to a module that keeps fixtures out is named; other coordinates; the fixtures' libraries in the POM as optional dependencies and out of it; the pages of the reference; a fixture without KDoc and one without a modifier fail; and, each in a build of its own: another module of the build compiles its tests against fixtures that are kept out, and against those published under another artifact id, asked for by their project; the info line stands for a module that publishes its fixtures on purpose, and not for one without `java-test-fixtures`; a script that names `PUBLISHED` without the opt-in does not compile |
| integration | `TestFixturesChecksIntegrationTest`, new; the same pattern | fixtures above the Java floor, above the Kotlin floor, and with a backend, each in their own classes or in a library they bring; a finding names the script's dependency and not the module itself; the two logging settings hold for the fixtures; the same fixtures unset pass; fixtures within the floors pass, and the fixtures' part of each report, pinned whole, counts neither the module's own jar nor a file of no module: Gradle's test kit and a plain jar whose class is above the floor |
| integration | `ChecksWiringIntegrationTest` (`:91`, `:106`, `:125`) | `check` runs the check while the setting is set; every publication comes after it too; unset, it is skipped, in the form of the test at `:125` |
| integration | `SettingsBlocksIntegrationTest` (`:29`, `:76`) | a script opens the fifth block and reads its value back; the block opens inside no other, and no other opens inside it |
| integration | `ConfigurationCacheReuseIntegrationTest` (`:78`, `:86`), `BuildFeaturesIntegrationTest` (`:102`, `:137`, `:156`) | with the setting on: stored, reused and up to date, and isolated projects |
| integration | `GradlePluginPublicationIntegrationTest` (`:161`) | the check of a Gradle plugin module, before its first publication |
| integration | `VersionCatalogPublicationIntegrationTest` (`:154`) | a catalog that sets the setting has no such check in its build |

### 9.4 `acceptance-tests`, end to end

| Set | Class (under `A/`) | Locks down |
|---|---|---|
| e2e | `e2e/build/acceptance/TestFixturesEndToEndTest`, new, in the form of `KotlinFloorEndToEndTest` | a workspace of libraries published to a file repository (one that publishes its fixtures, one that does so under another artifact id, one that keeps them out), and a workspace of consumers of that repository: the tests of the first two compile and run against `testFixtures("group:name:version")`; the third does not resolve, and Gradle's refusal names that library's coordinates and the feature `test-fixtures`. No more of Gradle's text is pinned |
| e2e | `e2e/build/acceptance/LibraryConventionsEndToEndTest` (`:195`) | without the setting the check is skipped in `check`, as the test at `:195` shows for the Kotlin floor |
| e2e | `e2e/build/acceptance/ReadmeSnippetsEndToEndTest` | unchanged: it builds the three new blocks of the README |
| nonfunctional | `nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` | a module with published fixtures under the configuration cache and isolated projects |

The nonfunctional test's two modules share one script, and `:111` asserts that the Kotlin-floor report of `b` ends
" in 3 dependency jars". So the setting goes on `a` alone: `a` applies `java-test-fixtures`, sets `PUBLISHED` with the
opt-in and has one fixture file, and that assertion stands.

### 9.5 What is not proved

An IDE import, Gradle releases after 9.7.1, consumers that build with Maven (which cannot ask for a variant), and a
multiplatform module. A consumer of two modules whose projects share a group and a name
([5.4](#54-the-coordinates-a-consumer-asks-for)) was tried and has no test, since the refusal is Gradle's own rule. An aggregated reference and a build that includes the library's own were tried
([2.2](#22-the-facts-this-work-rests-on)) and have no test: the first is Dokka's work and the second Gradle's.

### 9.6 Runs and time

- While the work goes on, the `check` of the module changed.
- At the end:
  - `./gradlew assemble`, which compiles and packages every module;
  - `./gradlew :build-base:check :build-publishing:check :acceptance-tests:check`;
  - `./gradlew :build-logic:test --tests '*ReleaseDocumentsGatingTest'`, which reads the README and the CHANGELOG;
  - `./gradlew :build-base:integrationTest :build-publishing:integrationTest`;
  - `./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest`;
  - `./gradlew dokkaGeneratePublicationHtml`.
- `build-jvm-library`, `build-catalog`, `markers-core`, `markers-core-commoncheck` and `test-harness` do not change, so
  none of their test sets is run; `assemble` shows that they still build. `build-base` changes by the marker alone,
  whose message its nested set pins and no test of another module reads.
- A nested-build task may take 30 minutes (`NESTED_BUILD_TIMEOUT`,
  `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:100`), and its CI job 60
  (`.github/workflows/ci.yml:81`).
- The last figures are in [#68's record](../68-kotlin-consumer-floor/final-implementation.md). The sets are timed before
  and after, and `CONTRIBUTING.md:29` and the README's "Testing" follow where a time no longer holds.

## 10. Risks and edge cases

**What the check does not see**

- Published fixtures that use the kept-out fixtures of another module. Their metadata asks for a capability nobody
  publishes, while the module's own check passes.
- `java-test-fixtures` applied with no source, which publishes an empty jar and passes.
- A fixtures jar a script adds to the publication as a bare artifact, which is no variant.
- A logging backend inside the fixtures' own jar.
- A publication a script adds beside the framework's own.

**What the check takes for test fixtures and is none**

- The main variant of a module whose project is called `…-test-fixtures`, that is published under another name, and
  whose script declares the project's name as a capability itself ([5.5](#55-the-check)). Such a module fails while it
  keeps its fixtures out, and passes at `PUBLISHED` without any.

**What a library's build meets**

- A value set once the setting is final fails the build.
- A library that keeps its fixtures out fails where an action before the plugin's chooses its jars and reads its
  artifacts ([5.2](#52-kept-out)).
- Under `PUBLISHED`, an explicit API mode of the script's own can be replaced by the module's
  ([5.3](#53-published-on-purpose)).
- A script that reads the explicit API mode of the fixtures' compile task and says `PUBLISHED` after that fails
  ([5.3](#53-published-on-purpose)).
- Where the published coordinates are not the project's, Gradle refuses a consumer of two modules whose projects share a
  group and a name, and a module that resolves a class path of its fixtures while it is being configured
  ([5.4](#54-the-coordinates-a-consumer-asks-for)).
- The opt-in holds in Kotlin scripts alone.
- Coordinates a script changes after its `afterEvaluate` actions are not seen by the capability.
- Strict dependency locking needs lock state for `kotlinFloorTestFixturesClasspath`, which exists in every module with
  `java-test-fixtures`, also while the setting is unset, and which the `dependencies` report resolves.
- Kept out, the fixtures' libraries leave the POM.
- Kept-out fixtures stay usable by the other modules of the build, and by a build that includes it.
- Under `PUBLISHED` a library's `check` builds and reads more: the fixtures' jar and their class paths.

**What the framework carries**

- A second use of the incubating `AttributeContainer.addAllLater`, which [#70][i70] meets when the tested Gradle moves.
- The names of Gradle's and the Maven publish plugin's variants and configurations.
- The Kotlin plugin's `explicitApiMode` on the compile task, which stands in a file of its own.

**The tests**

- The nested and end-to-end builds need the network, and Maven Central answers some bursts with HTTP 429.

No published API of a library changes, and nothing is persisted. No other repository changes with this work.

## 11. Version control

- **Branch:** `feat/issue-69-test-fixtures`.
- **`feat`, landing together:** the code of `build-publishing` and the marker of `build-base` with their tests, the API
  dump, the README, the CHANGELOG and `CONTRIBUTING.md`. Scopes are those of `CONTRIBUTING.md:340-344`.
- **`build`, a commit of its own after that:** the version ([8.3](#83-the-version)), in `gradle.properties`, the README
  and the CHANGELOG.
- **`docs`:** this plan with the version it replaces in `superseded/`, `consequences.md`, `final-implementation.md` and
  the design's notes.
- **Kept out:** the boards and any `hs_err_pid*.log`.
- Commit messages end with the attribution trailers the repository's commits carry.

## 12. Interfaces with sibling units

### Expects from

| Unit or issue | What this work rests on |
|---|---|
| base plugin ([#6][i6]) | `@ExperimentalSpartanBuildApi`, `SpartanBuildDsl` (`B/SpartanBuildDsl.kt:21`) |
| publishing plugin and checks ([#8][i8], [#9][i9]) | the blocks (`M/BuildPublishingPlugin.kt:62-68`), `addPublication` (`M/Publication.kt:85-104`), `M/CheckResults.kt`, the registration (`M/Checks.kt:48-108`) |
| `plugin-and-catalog-modules` ([#78][i78]) | `ModuleKind.publishesJar` (`M/ModuleKind.kt:28`), `PublishedMetadata` (`M/PublishedOutputs.kt:21-27`) |
| `kotlin-consumer-floor` ([#68][i68]) | `ConsumerClassPath` (`M/ConsumerClassPath.kt:49`), `consumerGraph` (`M/ConsumerGraph.kt:82`), `elementsWhen` (`M/KotlinFloorCheck.kt:55`), the `origin` of `KotlinFloorScan.classes` (`M/KotlinFloorScan.kt:68`) |
| acceptance tests and harness ([#12][i12], [#4][i4]) | `NestedBuild`, `ProjectWorkspace`, `ModuleMetadata`, `PomFile` |
| `move-kotlinbottools` ([KotlinBottools#89][kb89]) | that a skip of the three variants works on top of the plugin's own publication |

### Provides to

| Unit or issue | What it gets |
|---|---|
| `multiplatform-library-plugin` ([#15][i15]) | the setting and the check, whose names say nothing of the JVM. For `webtools-http` it must add the variants of a multiplatform module, their explicit API mode and their class paths |
| `move-webtools-multiplatform` ([WebTools#129][wt129]) | the published half, with the check, in a released `build-publishing` |
| [KotlinBottools#17][kb17] | it publishes its fixtures through the setting and removes its own skip and check |
| `self-publication` ([#79][i79]) | nothing it must do: no module of this repository has fixtures |
| `gradle-version` ([#70][i70]) | the second incubating call, and the names of [assumption 3](#3-assumptions) |
| [#71][i71] | nothing changes in what the Java-floor check does for a module that is not published |

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `setting` | The setting | A script can say what a module's publication does with its test fixtures | work | |
| `keep-out` | Kept out | The publication of a module that says so holds no test fixtures | work | |
| `publish` | Published on purpose | Fixtures published on purpose are documented, held to the explicit API mode and found by a consumer | work | `reference`: the API reference; `explicit-api`: the explicit API mode; `pom-warnings`: the POM warnings; `coordinates`: the published coordinates |
| `publication-check` | The check | The publishing plugin holds the publication to the setting | work | `scan`: the scan; `task`: the task; `registration`: the registration; `tests`: the tests |
| `checks-on-fixtures` | The other checks | The two floors and the logging rule hold for published fixtures | work | `outputs`: what is read; `java-floor`: the Java floor; `kotlin-floor`: the Kotlin floor; `logging-backend`: the logging backend; `tests`: the tests |
| `nested-builds` | Nested builds | The setting and the checks work on real builds | work | |
| `acceptance` | Acceptance | The tests of another build use published fixtures | work | |
| `prose` | Documents | The README, the change log and the design records describe the setting and the check | work | |
| `verification` | Verification | The changed modules pass and every module builds, with outcomes and times recorded | check | `verify-build`: the build; `verify-integration`: the integration sets; `verify-acceptance`: the acceptance sets; `verify-docs`: the API reference; `verify-record`: the record |

### Order

Each work stage leaves its module's `check` green with no failing or skipped test, so an assertion is written in the
stage that makes it true. A module's integration set is timed before its first change.

| Stage | Takes of section 6 | Takes of section 9 |
|---|---|---|
| `setting` | 6.1, 6.2, the block in 6.3, the dump of 6.19 | 9.1, and the tests of the blocks |
| `keep-out` | `keepOutTestFixtures` and the names of 6.4 it uses, with its call | its part of `TestFixturesPublicationComponentTest` |
| `publish` | the rest of 6.4, 6.5, their calls in 6.3, the comment of 6.19 | the rest of that class |
| `publication-check` | 6.6 to 6.8; of 6.12 the constant, the parameter, `whenOn` and the registration; 6.13 | the scan's, the task's and the registration's tests, and the names |
| `checks-on-fixtures` | 6.9 to 6.11, the rest of 6.12, 6.14 to 6.18 | the three tasks' tests and `TestFixturesChecksComponentTest` |
| `nested-builds` | – | 9.3 |
| `acceptance` | – | 9.4 |
| `prose` | 6.20, with section 8 | `ReadmeSnippetsEndToEndTest`, `ReleaseDocumentsGatingTest` |
| `verification` | – | the runs of 9.6 |

`verify-docs` runs `dokkaGeneratePublicationHtml` and searches `build/dokka/html` for `TestFixturesPublication`.
`verify-record` records the outcomes and the measured times in `final-implementation.md`.

### From the code at `78cd8bb`

The branch has the design of this plan at `78cd8bb`, except for what follows. The steps are in the order in which they
are made, and each leaves the `check` of its module green. Where a step names a block of section 6, the file becomes
that block, whole. The numbers in the diffs are lines of `78cd8bb`.

**1. The setting, the skip and the explicit API mode** ([5.1](#51-the-setting) to [5.3](#53-published-on-purpose)):

- `M/TestFixturesSettings.kt`: the KDoc of `publication`, from [6.2](#62-mtestfixturessettingskt-new).
- `M/TestFixtures.kt`: [6.4](#64-mtestfixtureskt-new), with two imports more, `org.gradle.api.GradleException` and
  `org.gradle.api.provider.Property`.
- `M/TestFixturesExplicitApi.kt`: [6.5](#65-mtestfixturesexplicitapikt-new), with the imports it has.
- `M/BuildPublishingPlugin.kt`:

  ```diff
  @@ -71,8 +71,6 @@
           repository.sourceRef.convention(DEFAULT_SOURCE_REF)
           checks.loggingBackend.enabled.convention(true)
           checks.releaseMetadata.failOnCatalogSnapshots.convention(true)
  -        // A value set after the plugin has read it would reach some of what follows from it and not the rest.
  -        testFixtures.publication.finalizeValueOnRead()

           target.configurePublication(pom, repository, features.isolatedProjects.active)
           target.configureApiDocs(apiDocs)
  @@ -91,6 +89,8 @@
                   it.linkSources(repository)
                   it.nameOrganization(pom.organization)
                   it.describeMarkers(pom)
  +                // A value set after this would reach some of what follows from it and not the rest.
  +                testFixtures.publication.finalizeValue()
                   it.publishTestFixtures(kind, testFixtures.publication)
               }
           }
  ```

- `TM/component/build/publishing/TestFixturesPublicationComponentTest.kt`:

  ```diff
  @@ -6,6 +6,7 @@
   import com.spartanlabs.build.publishing.JAVA_GRADLE_PLUGIN
   import com.spartanlabs.build.publishing.TEST_FIXTURES_PLUGIN
   import com.spartanlabs.build.publishing.TestFixturesPublication
  +import com.spartanlabs.build.publishing.mavenPublications
   import com.spartanlabs.testing.support.build.inMemoryProject
   import com.spartanlabs.testing.support.publishing.PluginIds
   import com.spartanlabs.testing.support.publishing.declarePlugin
  @@ -17,8 +18,12 @@
   //endregion

   //region 2. Intended Function
  +import com.vanniktech.maven.publish.JavadocJar
  +import com.vanniktech.maven.publish.KotlinJvm
   import com.vanniktech.maven.publish.MavenPublishBaseExtension
  +import com.vanniktech.maven.publish.SourcesJar
   import org.gradle.api.Project
  +import org.gradle.api.ProjectConfigurationException
   import org.jetbrains.dokka.gradle.DokkaExtension
   import org.jetbrains.dokka.gradle.engine.parameters.DokkaSourceSetSpec
   import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
  @@ -44,9 +49,11 @@
    * Component tests - what an evaluated in-memory module publishes of its test fixtures, a library and a Gradle plugin
    * module in every order of their plugins: every variant while the setting is unset or publishes them, and none where it
    * keeps them out, also where the script applies `java-test-fixtures` or sets the value in an `afterEvaluate` of its
  - * own. The setting is final once it is read. Published on purpose, the fixtures are in the API reference, compile in
  - * the explicit API mode of the module's own code, each unless the script says otherwise, and carry the capability of
  - * the coordinates the module is published under where those are not the project's.
  + * own. The setting is final once the module's artifacts are read or its `afterEvaluate` actions have run. Published on
  + * purpose, the fixtures are in the API reference, compile in the explicit API mode of the module's own code, each
  + * unless the script says otherwise, and carry the capability of the coordinates the module is published under where
  + * those are not the project's. Any other module goes on as it does without the setting: a mode its script chose for the
  + * fixtures stands, and so does an early reading of its artifacts.
    */
   @OptIn(ExperimentalSpartanBuildApi::class)
   class TestFixturesPublicationComponentTest {
  @@ -105,6 +112,20 @@
           }
       }

  +    // Gradle takes no change of what a module publishes once something has read the artifacts of its publications.
  +    private fun Project.readTheArtifacts() = mavenPublications.forEach { it.artifacts.size }
  +
  +    /** A library with test fixtures whose `afterEvaluate`, before the plugin's, chooses its jars and reads them. */
  +    private fun readBeforeThePlugin(): Project =
  +        module(libraryPlugins - PluginIds.PUBLISHING + PluginIds.MAVEN_PUBLISH_BASE).also { project ->
  +            project.afterEvaluate {
  +                it.extensions.getByType(MavenPublishBaseExtension::class.java)
  +                    .configure(KotlinJvm(JavadocJar.Empty(), SourcesJar.Sources()))
  +                it.readTheArtifacts()
  +            }
  +            project.pluginManager.apply(PluginIds.PUBLISHING)
  +        }
  +
       /** Checks a module of each kind whose script applies the fixtures late, set up by [configure]. */
       private fun forEachAppliedLate(configure: Project.() -> Unit, assertion: (Project, Set<String>, String) -> Unit) {
           listOf(libraryPlugins to everyVariant, pluginModulePlugins to libraryVariants).forEach { (plugins, variants) ->
  @@ -158,10 +179,19 @@
       }

       @JUnitTest
  -    fun `fixtures the script applies in an afterEvaluate are published in full, and are in the reference`() {
  -        forEachAppliedLate({ publish() }) { project, variants, case ->
  +    fun `fixtures the script applies in an afterEvaluate are published on purpose as any others are`() {
  +        val configure: Project.() -> Unit = {
  +            publish()
  +            explicitApi(ExplicitApiMode.Strict)
  +            coordinates("org.other", "own")
  +        }
  +        forEachAppliedLate(configure) { project, variants, case ->
               assertEquals(variants, project.publishedFixtures(), case)
               assertEquals(false, project.fixturesReference.suppress.get(), case)
  +            assertEquals(ExplicitApiMode.Strict, project.fixturesCompilation.explicitApiMode.get(), case)
  +            variants.forEach {
  +                assertTrue("org.other:own-test-fixtures:1.0.3" in project.capabilities(it), "$case: $it")
  +            }
           }
       }

  @@ -175,16 +205,37 @@
       }

       @JUnitTest
  -    fun `a value the script sets in an afterEvaluate counts`() {
  +    fun `a value the script sets in an afterEvaluate counts, also where a later one reads the artifacts`() {
           listOf(libraryPlugins, pluginModulePlugins).forEach { plugins ->
               val project = module(plugins)
               project.afterEvaluate { it.keepOut() }
  +            project.afterEvaluate { it.readTheArtifacts() }

               assertEquals(emptySet(), project.publishedFixtures(), "$plugins")
           }
       }

       @JUnitTest
  +    fun `a value the script sets after something has read the artifacts is refused`() {
  +        val project = module(libraryPlugins)
  +        project.afterEvaluate { it.readTheArtifacts() }
  +        project.afterEvaluate { it.keepOut() }
  +
  +        assertFailsWith<ProjectConfigurationException> { project.evaluated() }
  +    }
  +
  +    @JUnitTest
  +    fun `a module whose artifacts are read before the plugin's turn publishes its fixtures, or is told`() {
  +        val unset = readBeforeThePlugin()
  +        val published = readBeforeThePlugin().also { it.publish() }
  +        val keptOut = readBeforeThePlugin().also { it.keepOut() }
  +
  +        assertEquals(everyVariant, unset.publishedFixtures())
  +        assertEquals(everyVariant, published.publishedFixtures())
  +        assertFailsWith<ProjectConfigurationException> { keptOut.evaluated() }
  +    }
  +
  +    @JUnitTest
       fun `a value set after the plugin has read the setting is refused, with test fixtures and without`() {
           listOf(libraryPlugins, libraryPlugins - TEST_FIXTURES_PLUGIN).forEach { plugins ->
               listOf<Project.() -> Unit>({}, { keepOut() }, { publish() }).forEach { configure ->
  @@ -234,6 +285,16 @@
           extensions.getByType(KotlinJvmProjectExtension::class.java).explicitApi = mode
       }

  +    // The mode a script sets on the compile task of the fixtures, whether Gradle has made the task or not.
  +    private fun Project.fixturesMode(mode: ExplicitApiMode) {
  +        tasks.named("compileTestFixturesKotlin", KotlinCompile::class.java) { it.explicitApiMode.set(mode) }
  +    }
  +
  +    /** Has Gradle make the compile task of the fixtures now, as a script's `tasks.all { }` does. */
  +    private fun Project.makeTheCompilation() {
  +        fixturesCompilation
  +    }
  +
       @JUnitTest
       fun `published fixtures compile in the explicit API mode of the module's own code`() {
           (inEveryOrder(libraryPlugins) + inEveryOrder(pluginModulePlugins)).forEach { (project, plugins) ->
  @@ -262,14 +323,51 @@
       }

       @JUnitTest
  -    fun `a mode the script sets on the compile task of published fixtures wins`() {
  -        val project = module(libraryPlugins).also { it.publish() }
  -        project.explicitApi(ExplicitApiMode.Strict)
  -        project.tasks.named("compileTestFixturesKotlin", KotlinCompile::class.java) {
  -            it.explicitApiMode.set(ExplicitApiMode.Disabled)
  +    fun `a mode chosen before the plugin was applied stands where fixtures are kept out or not spoken of`() {
  +        listOf(libraryPlugins, pluginModulePlugins).forEach { plugins ->
  +            listOf<Project.() -> Unit>({}, { keepOut() }, { makeTheCompilation() }).forEach { configure ->
  +                val project = module(plugins - PluginIds.PUBLISHING)
  +                project.fixturesMode(ExplicitApiMode.Strict)
  +                project.pluginManager.apply(PluginIds.PUBLISHING)
  +                project.configure()
  +
  +                val mode = project.evaluated().fixturesCompilation.explicitApiMode.get()
  +                assertEquals(ExplicitApiMode.Strict, mode, "$plugins")
  +            }
  +        }
  +    }
  +
  +    @JUnitTest
  +    fun `published fixtures whose compile task is made before the setting is given follow the module's mode too`() {
  +        listOf<Project.() -> Unit>({ publish() }, { afterEvaluate { it.publish() } }).forEach { configure ->
  +            val project = module(libraryPlugins)
  +            project.explicitApi(ExplicitApiMode.Strict)
  +            project.makeTheCompilation()
  +            project.configure()
  +
  +            assertEquals(ExplicitApiMode.Strict, project.evaluated().fixturesCompilation.explicitApiMode.get())
           }
  +    }

  -        assertEquals(ExplicitApiMode.Disabled, project.evaluated().fixturesCompilation.explicitApiMode.get())
  +    @JUnitTest
  +    fun `a mode the script sets on the compile task of published fixtures wins`() {
  +        listOf<Project.() -> Unit>(
  +            {
  +                publish()
  +                fixturesMode(ExplicitApiMode.Disabled)
  +            },
  +            {
  +                makeTheCompilation()
  +                publish()
  +                afterEvaluate { it.fixturesMode(ExplicitApiMode.Disabled) }
  +            },
  +        ).forEach { configure ->
  +            val project = module(libraryPlugins)
  +            project.explicitApi(ExplicitApiMode.Strict)
  +            project.configure()
  +
  +            assertEquals(ExplicitApiMode.Disabled, project.evaluated().fixturesCompilation.explicitApiMode.get())
  +        }
       }
       //endregion

  ```

**2. The scan** ([5.5](#55-the-check)):

- `M/TestFixturesScan.kt`: [6.6](#66-mtestfixturesscankt-new), with the imports it has.
- `TM/deterministic/build/publishing/TestFixturesScanDeterministicTest.kt`:

  ```diff
  @@ -22,19 +22,21 @@
   /**
    * Deterministic tests - the scan of the test-fixtures check on metadata texts the test writes: a variant found by a
    * capability of test fixtures, whatever its name, or by its own name; the variant of the fixtures' sources, which is no
  - * library; the variants of a module's own code and of another feature, which are no test fixtures; and the count of all
  - * of them.
  + * library; the variants of a module's own code, also where the module is named like test fixtures, and of another
  + * feature, which are no test fixtures; and the count of all of them.
    */
   class TestFixturesScanDeterministicTest {

       //region fixtures
       @TempDir lateinit var directory: File

  -    private fun scan(vararg variants: String): FixturesScan {
  +    private fun scan(vararg variants: String, module: String = "core"): FixturesScan {
           val file = File(directory, "module.json")
  +        //language=JSON
  +        val component = """{"group": "com.example", "module": "$module", "version": "1.0.0"}"""
           file.writeText(
               //language=JSON
  -            """{"formatVersion": "1.1", "variants": [${variants.joinToString(", ")}]}""",
  +            """{"formatVersion": "1.1", "component": $component, "variants": [${variants.joinToString(", ")}]}""",
           )
           return TestFixturesScan.scan(file).getOrThrow()
       }
  @@ -90,6 +92,18 @@
       }

       @JUnitTest
  +    fun `a capability that names the published module is none of test fixtures, whatever the module is called`() {
  +        val own = variant("apiElements", "http-test-fixtures", "legacy")
  +        val ofFixtures = variant("testFixturesApiElements", "http-test-fixtures-test-fixtures")
  +
  +        assertEquals(
  +            listOf("com.example:http-test-fixtures-test-fixtures"),
  +            scan(own, ofFixtures, module = "http-test-fixtures").fixtures.single().capabilities,
  +        )
  +        assertEquals(1, scan(own, module = "http").fixtures.size)
  +    }
  +
  +    @JUnitTest
       fun `upper and lower case count, in the name and in the capability`() {
           val names = listOf("TestFixturesApiElements", "testfixturesApiElements").map { variant(it) }

  ```

**3. What the checks read of the fixtures** ([5.6](#56-what-the-other-checks-read)):

- `M/TestFixturesOutputs.kt`: [6.11](#611-mtestfixturesoutputskt-new), with the imports it has.
- `M/ConsumerClassPath.kt`, KDoc alone:

  ```diff
  @@ -67,8 +67,9 @@
   }

   /**
  - * What a consumer compiles against, resolved only when a value of it is asked for, while the thread that asks waits. A
  - * dependency that cannot be resolved fails the build in Gradle's own words.
  + * What a consumer gets on a class path through the module, to compile against or to run with, resolved only when a
  + * value of it is asked for, while the thread that asks waits. A dependency that cannot be resolved fails the build in
  + * Gradle's own words.
    *
    * @param configuration the configuration to resolve.
    */
  ```

- `TM/support/publishing/CheckSamples.kt`, a library above the Java floor in the file repository, since a plain jar is
  read no more:

  ```diff
  @@ -50,6 +50,9 @@
       /** The class in [TOO_NEW_JAR]. */
       const val TOO_NEW_CLASS: String = "sample/TooNew.class"

  +    /** A module the file repository serves, whose jar holds [TOO_NEW_CLASS] alone: [writeTooNewModule] writes it. */
  +    const val TOO_NEW: String = "com.example:too-new:1.0"
  +
       /** [TOO_NEW_JAR] on the runtime classpath alone, off the compile classpath, whose readers reject the class. */
       //language=kotlin
       val TOO_NEW_AT_RUNTIME: String = """
  @@ -80,7 +83,7 @@
       //language=kotlin
       const val FILE_REPOSITORY: String = """maven { name = "files"; url = uri("repository") }"""

  -    /** The module the file repository serves, a logging backend by content: [writeBackendModule] writes it. */
  +    /** A module the file repository serves, a logging backend by content: [writeBackendModule] writes it. */
       const val BACKEND: String = "com.example:backend:1.0"

       /** A jar with no module coordinates that holds an slf4j 2 provider file. */
  @@ -228,19 +231,36 @@
        * @param workspace the workspace of the build.
        */
       fun writeBackendModule(workspace: ProjectWorkspace) {
  -        val directory = "repository/com/example/backend/1.0"
  -        writeProviderJar(workspace, "$directory/backend-1.0.jar")
  +        writeProviderJar(workspace, "${moduleFile("backend")}.jar")
  +        writePom(workspace, "backend")
  +    }
  +
  +    /**
  +     * Writes [TOO_NEW] into the file repository: a jar whose one class is of major 66 (Java 22), and a POM with no
  +     * dependency.
  +     *
  +     * @param workspace the workspace of the build.
  +     */
  +    fun writeTooNewModule(workspace: ProjectWorkspace) {
  +        writeJarOfMajor(workspace, "${moduleFile("too-new")}.jar", major = 66)
  +        writePom(workspace, "too-new")
  +    }
  +
  +    // The files of the module `com.example:<name>:1.0` in the file repository, without their extension.
  +    private fun moduleFile(name: String): String = "repository/com/example/$name/1.0/$name-1.0"
  +
  +    private fun writePom(workspace: ProjectWorkspace, name: String) {
           //language=XML
           val pom = """
               |<?xml version="1.0" encoding="UTF-8"?>
               |<project xmlns="http://maven.apache.org/POM/4.0.0">
               |  <modelVersion>4.0.0</modelVersion>
               |  <groupId>com.example</groupId>
  -            |  <artifactId>backend</artifactId>
  +            |  <artifactId>$name</artifactId>
               |  <version>1.0</version>
               |</project>
               |""".trimMargin()
  -        Files.writeString(workspace.resolve("$directory/backend-1.0.pom"), pom)
  +        Files.writeString(workspace.resolve("${moduleFile(name)}.pom"), pom)
       }

       private fun writeJar(workspace: ProjectWorkspace, path: String, entries: Map<String, ByteArray>) {
  ```

- `TM/integration/build/publishing/TestFixturesChecksIntegrationTest.kt`:

  ```diff
  @@ -39,7 +39,8 @@
    * build of libraries at the floors 11 and 2.4.0. Published fixtures that are above both floors in their own classes and
    * in the libraries they bring, and bring a logging backend, fail all three checks, each finding with the dependency of
    * the script it comes from; the same fixtures pass while the setting is unset. A module barred by the script fails the
  - * logging check, a library that switched the check off skips it, and fixtures within the floors pass all three.
  + * logging check, a library that switched the check off skips it, and fixtures within the floors pass all three, which
  + * read neither the module's own jar with them nor a file that belongs to no module.
    */
   @TestInstance(TestInstance.Lifecycle.PER_CLASS)
   class TestFixturesChecksIntegrationTest {
  @@ -52,13 +53,13 @@
       fun runTheChecks() {
           val backend = CheckSamples.dependency("testFixturesRuntimeOnly", "\"${CheckSamples.BACKEND}\"")
           val above = ABOVE_THE_FLOORS + backend +
  -            CheckSamples.dependency("testFixturesRuntimeOnly", "files(\"${CheckSamples.TOO_NEW_JAR}\")") +
  +            CheckSamples.dependency("testFixturesRuntimeOnly", "\"${CheckSamples.TOO_NEW}\"") +
               CheckSamples.dependency("testFixturesApi", "project(\":$NEWER\")")
           val modules = mapOf(
               NEWER to LibrarySamples.script(),
               ABOVE to library(LibrarySamples.FIXTURES_PUBLISHED + above),
               UNSET to library(above),
  -            WITHIN to library(LibrarySamples.FIXTURES_PUBLISHED),
  +            WITHIN to library(LibrarySamples.FIXTURES_PUBLISHED + FILES_OF_NO_MODULE),
               BARRED to library(LibrarySamples.FIXTURES_PUBLISHED + BACKEND_BARRED + backend),
               OFF to library(LibrarySamples.FIXTURES_PUBLISHED + CheckSamples.LOGGING_OFF + backend),
           )
  @@ -67,9 +68,8 @@
           workspace = ProjectWorkspace.create("tc").getOrThrow()
           workspace.write((modules.keys - NEWER).fold(sample) { libraries, module -> libraries.withFixture(module) })
               .getOrThrow()
  -        listOf(ABOVE, UNSET).forEach {
  -            CheckSamples.writeJarOfMajor(workspace, "$it/${CheckSamples.TOO_NEW_JAR}", major = 66)
  -        }
  +        CheckSamples.writeJarOfMajor(workspace, "$WITHIN/${CheckSamples.TOO_NEW_JAR}", major = 66)
  +        CheckSamples.writeTooNewModule(workspace)
           CheckSamples.writeBackendModule(workspace)

           // --continue runs every module's checks whatever another's do.
  @@ -111,8 +111,8 @@
           assertEquals(
               listOf(
                   "$ABOVE-test-fixtures.jar!sample/Fixture.class: class-file major 65 (Java 21), above 55 (Java 11)",
  -                "too-new.jar!${CheckSamples.TOO_NEW_CLASS}: class-file major 66 (Java 22), above 55 (Java 11), on " +
  -                    "the test fixtures' runtime classpath",
  +                "too-new-1.0.jar!${CheckSamples.TOO_NEW_CLASS}: class-file major 66 (Java 22), above 55 (Java 11), " +
  +                    "on the test fixtures' runtime classpath",
               ),
               findings(ABOVE, JAVA),
               result.output,
  @@ -177,14 +177,19 @@
       }

       @JUnitTest
  -    fun `published fixtures within the floors pass, and each report counts them`() {
  +    fun `published fixtures within the floors pass, read without the module's own jar and the files of no module`() {
           listOf(JAVA, KOTLIN, LOGGING).forEach {
               assertEquals(TaskOutcome.SUCCESS, outcome(WITHIN, it), result.output)
           }
  -        assertTrue("; test fixtures: 1 class in 1 jar, " in report(WITHIN, "java-floor/$JAVA"))
  -        assertTrue("; test fixtures: 1 Kotlin class in 1 jar, " in report(WITHIN, "kotlin-floor/$KOTLIN"))
  -        val logging = report(WITHIN, "logging-backend/$LOGGING")
  -        assertTrue(logging.endsWith(" more on the test fixtures' runtime classpath"), logging)
  +        assertEquals(
  +            listOf(
  +                "test fixtures: 1 class in 1 jar, 0 classes more on their runtime classpath",
  +                "test fixtures: 1 Kotlin class in 1 jar, 0 Kotlin classes in 0 dependency jars more",
  +                "0 artifacts more on the test fixtures' runtime classpath",
  +            ),
  +            listOf("java-floor/$JAVA", "kotlin-floor/$KOTLIN", "logging-backend/$LOGGING")
  +                .map { report(WITHIN, it).substringAfter("; ") },
  +        )
       }
       //endregion

  @@ -218,6 +223,13 @@
               |}
               |""".trimMargin()

  +        /**
  +         * Two dependencies that no consumer gets, since no published metadata can name them: Gradle's test kit, whose
  +         * jars hold an slf4j 2 provider file, and a plain jar whose class is above the Java floor.
  +         */
  +        val FILES_OF_NO_MODULE = CheckSamples.dependency("testFixturesApi", "gradleTestKit()") +
  +            CheckSamples.dependency("testFixturesRuntimeOnly", "files(\"${CheckSamples.TOO_NEW_JAR}\")")
  +
           /** [CheckSamples.BACKEND] barred by its coordinates. */
           //language=kotlin
           val BACKEND_BARRED = """
  ```

**4. The end-to-end test** ([9.4](#94-acceptance-tests-end-to-end)). Gradle's refusal names the library and the feature,
not the capability, and `compileTestKotlin` has no outcome there, since the build fails before a task runs. So the test
looks for the two names in the output of `A/e2e/build/acceptance/TestFixturesEndToEndTest.kt`'s failed build:

```diff
@@ -15,7 +15,7 @@
 //region 4. Programming Infrastructure and Support
 // 4.3 Testing
 import kotlin.test.assertEquals
-import kotlin.test.assertNotEquals
+import kotlin.test.assertTrue
 import org.gradle.testkit.runner.BuildResult
 import org.gradle.testkit.runner.TaskOutcome
 import org.junit.jupiter.api.AfterAll
@@ -121,10 +121,12 @@
     @JUnitTest
     fun `it compiles against a library that keeps its fixtures out, and does not find them`() {
         val library = consumed.task(":${consumer(KEPT_OUT)}:compileKotlin")?.outcome
-        val fixtures = refused.task(":${consumer(KEPT_OUT)}:compileTestKotlin")?.outcome

         assertEquals(TaskOutcome.SUCCESS, library, consumed.output)
-        assertNotEquals(TaskOutcome.SUCCESS, fixtures, refused.output)
+        // Gradle names the library it looked in and the feature it did not find there.
+        listOf("${LibrarySample.GROUP}:$KEPT_OUT:${LibrarySample.VERSION}", "test-fixtures").forEach {
+            assertTrue(it in refused.output, refused.output)
+        }
     }
     //endregion

```

**5. `README.md`** ([8.1](#81-the-documents-that-move)):

````diff
@@ -553,8 +553,20 @@
   tasks.named<KotlinCompile>("compileTestFixturesKotlin") { explicitApiMode = ExplicitApiMode.Disabled }
   ```

+  A mode set there wins, unless something has made that compile task before the script says `PUBLISHED`, such as a
+  `tasks.withType<KotlinCompile> { … }` above it or in a convention plugin. The script then says `PUBLISHED` in its
+  body and sets the mode in an `afterEvaluate`.
+
+  Where a module's coordinates differ from the group and the name of its project, its fixtures carry both: the
+  coordinates for a consumer, and the project's for the other modules of the build. Gradle then refuses a consumer that
+  uses the fixtures of two modules whose projects share a group and a name, such as `:x:core` and `:y:core`. It also
+  refuses to add the coordinates where something resolves a class path that holds the fixtures, such as
+  `testRuntimeClasspath`, or reads the artifacts of the module's publication, while the module is still being
+  configured. A project with the group and the name of its artifact meets neither; `settings.gradle.kts` sets the name.
+
   Unset, Gradle publishes the fixtures as it always does, and the framework adds nothing to them. The setting is final
-  once the plugin has read it, after the script and its `afterEvaluate` actions have run.
+  once the script and its `afterEvaluate` actions have run, or once one of those actions has read what the module
+  publishes.
 - **The published-output checks** look at what the module publishes. Each fails with a message that names what it
   found, and writes a line under `build/reports/` when it passes. A check whose inputs have not changed does not run
   again, and its result can come from Gradle's build cache:
@@ -593,8 +605,8 @@

   Where a module publishes its test fixtures on purpose, the Java-floor and Kotlin-floor checks read them and their
   libraries too, and the logging-backend check reads their runtime classpath. A finding says when it is on a class path
-  of the test fixtures. `checks.loggingBackend.enabled` and `additionalBarredModules` hold for the module and its
-  fixtures alike.
+  of the test fixtures. A file of no module there, such as Gradle's own API, is passed over, since no consumer gets it.
+  `checks.loggingBackend.enabled` and `additionalBarredModules` hold for the module and its fixtures alike.

   A Gradle plugin module has the same checks as a library, on the module metadata of `pluginMaven`. In a version catalog
   `check` runs the release-metadata check alone.
````

**6. The version,** from `1.1.0` to `1.2.0` ([8.3](#83-the-version)). Every text of `78cd8bb` that moves:

- `gradle.properties:6`: `version=1.1.0` becomes `version=1.2.0`.
- `README.md:29`: `build-catalog:1.1.0` becomes `build-catalog:1.2.0`.
- `CHANGELOG.md:27-35`: the two entries leave `## [1.1.0]`, where they are the last of "Added", for a new section
  `## [1.2.0] - <date>` above it, under "Added".
- `docs/plans/1-jvm-build-framework/architecture.md:566`, `:605` and `:1022`: "from `1.1.0`" becomes "from `1.2.0`".
- `docs/plans/69-test-fixtures/final-implementation.md:30-31`: "The version stays `1.1.0`, which is not released yet, and
  the entries stand in its section." becomes a sentence that says `1.2.0` and the new section.
- `docs/plans/69-test-fixtures/final-implementation.md:62`: the version of the runs, once they have been made again.

**7. The runs:**

- `./gradlew :build-publishing:check :build-publishing:integrationTest`, with 484 tests in memory and 124 with nested
  builds. The API dump does not change;
- `./gradlew :build-logic:test --tests '*ReleaseDocumentsGatingTest'`;
- `./gradlew :acceptance-tests:e2eTest --tests '*TestFixturesEndToEndTest' --tests '*ReadmeSnippetsEndToEndTest'`, with
  4 and 9 tests.

### Follow-ups

- `PUBLISHED` and what follows from it graduates once a consumer has built against it, with the promotion named in the
  CHANGELOG.
- The binary-compatibility dump of published fixtures, if a consumer ever needs one.
- The files of no module on a module's own class path ([section 4](#4-non-goals)), which is [#98][i98].
  `ConsumerClassPath` leaves such files out already.

## 14. Considerations

None.

[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i71]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[i92]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/92
[i95]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/95
[i98]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/98
[kb17]: https://github.com/SpartanLaboratories/KotlinBottools/issues/17
[kb89]: https://github.com/SpartanLaboratories/KotlinBottools/issues/89
[wt129]: https://github.com/SpartanLaboratories/WebTools/issues/129
