# Plan: the framework's own modules built and published by its latest release

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#79][i79], "The framework's own modules built and published
  by its latest release", and [#56][i56], "The publication convention gives a Gradle plugin module without Kotlin a
  javadoc jar of a Dokka task it never registers".
- **Architecture:** unit 5b, slug `self-publication`, of the roadmap after 1.0.0: [section
  7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build) of its architecture, with the unit's row
  in [section 10.1](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order) and assumptions A10 and A11. It
  builds on [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md) and on the two kinds of module of
  [`../78-plugin-and-catalog-modules/plan.md`](../78-plugin-and-catalog-modules/plan.md#12-interfaces-with-sibling-units).
- **Branch:** `feat/issue-79-self-publication`, cut from `main` at `48a134c`. The plan is committed with the work. The
  branch holds most of the work at `df00001`; [section 13](#from-the-code-at-df00001) lists what this plan asks beyond
  that.
- **What this plans:** the move of this repository's build to release 1.2.0, one function for a module's test sets, a
  convention for the `test` repository, the four modules of the framework line on the release's plugins, a test of the
  two version lines, nested builds of the test-set convention that `markers-core` keeps, and the documents.
- **Status:** planning only. No version moves.

## 1. Requirements

1. The framework's latest release builds, checks and publishes `build-base`, `build-jvm-library`, `build-publishing`
   and `build-catalog`, and any plugin module landed by then (none has).
2. `buildframework.plugin-module` shrinks to the two settings no release gives a Gradle plugin module: Gradle's own
   Kotlin standard library as `compileOnly`, and `-Xsam-conversions=class`.
3. `buildframework.publication` loses its branches for a plugin module and a catalog, and stays for `markers-core`.
4. The published files and the API reference are compared with today's, and each difference is named.
5. A test shows that a release of either version line beside a mere upload of the other is refused.
6. No version moves. The next release of the framework is the first its own plugin publishes.
7. [#56][i56] ends with the plugin-module branch. The released plugin refuses a Gradle plugin module without the Kotlin
   JVM plugin, with a reason
   (`build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/UnsupportedModuleComponentTest.kt:141`).
8. The two test-set statements repeated at `test-harness/build.gradle.kts:80-81` and
   `acceptance-tests/build.gradle.kts:47-48` stand in one place ([#23][i23]).
9. The release in use, `settings.gradle.kts:23`, moves from 1.0.0 to 1.2.0 ([#23][i23], [#78][i78], [#69][i69]).
10. The three plugin modules state `kotlinFloor = "2.4.0"` ([#68][i68]).

### How the points of the issue are met

| # | Point | Built in | Proved by |
|---|---|---|---|
| 1 | The release builds, checks and publishes the four modules. | [5.3](#53-the-three-plugin-modules), [5.4](#54-the-catalog-module) | `PublishedModuleScriptsGatingTest`, the end-to-end set of `acceptance-tests` |
| 2 | The plugin-module convention shrinks. | [5.5](#55-the-plugin-module-convention) | `PluginModuleConventionComponentTest` |
| 3 | The publication convention keeps the markers' kind alone. | [5.6](#56-the-publication-convention-and-the-test-repository) | `PublicationConventionComponentTest` |
| 4 | Published files and API reference compared. | [9.3](#93-the-published-files-and-the-api-reference-compared) | The comparison |
| 5 | A release of one line beside an upload of the other is refused. | [5.8](#58-two-version-lines-in-one-build) | `RepositoryReleaseIntegrationTest` |
| 6 | No version moves. | `gradle.properties:6` and `:10` stay | The comparison |
| 7 | [#56][i56] ends. | [5.6](#56-the-publication-convention-and-the-test-repository) | `PublicationConventionComponentTest`, `UnsupportedModuleComponentTest` |
| 8 | The test-set statements in one place. | [5.7](#57-the-test-sets) | `DeclaredTestSetsComponentTest`, the two test modules' `TestSetsGatingTest` |
| 9 | The release in use is 1.2.0. | [5.1](#51-what-names-the-release) | `./gradlew build` |
| 10 | The Kotlin floor on the plugin modules. | [5.3](#53-the-three-plugin-modules) | `PublishedModuleScriptsGatingTest`, `PluginModuleFilesEndToEndTest` |

## 2. Current state

**Baseline.** `main` at `48a134c`. It differs from the tag
[`1.2.0`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases/tag/1.2.0) in the work boards under
`docs/plans/` alone, so the plugin sources of the checkout are those of release 1.2.0. The version lines are `1.2.0` and
`1.0.0` (`gradle.properties:6`, `:10`).

**Outside facts.**

- Release
  [1.1.0](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases/tag/1.1.0) brought the
  Gradle-plugin and version-catalog kinds ([#78][i78]) and `kotlinFloor` ([#68][i68]).
  [1.2.0](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases/tag/1.2.0) added published test
  fixtures ([#69][i69]). Both are on [Maven
  Central](https://repo1.maven.org/maven2/io/github/spartanlaboratories/build-catalog/).
- The build runs on Gradle 9.7.1, whose embedded Kotlin is 2.4.0
  ([compatibility](https://docs.gradle.org/9.7.1/userguide/compatibility.html)), with Kotlin 2.5.0, Dokka 2.3.1, detekt
  2.0.0-alpha.7, binary-compatibility-validator 0.18.2, the Maven publish plugin 0.37.0, JUnit 5.14.5, JDK 21 and the
  configuration cache on.

### 2.1 The build today

The release builds `test-harness` and `acceptance-tests`. The included build `build-logic` builds the four modules,
`markers-core` and `markers-core-commoncheck`.

| Place | Today |
|---|---|
| `settings.gradle.kts:1-5`, `:23` | The header says `build-logic` supplies every other module's conventions; the catalog `spartan` is release 1.0.0. |
| `build.gradle.kts:6-18` | The root requests the released JVM library plugin, detekt and the validator with `apply false`. |
| `build-base/build.gradle.kts:11-16`, `build-jvm-library/build.gradle.kts:10-15`, `build-publishing/build.gradle.kts:11-16` | `buildframework.plugin-module`, `.test-sets`, `.nested-build-tests` and `.publication`; each sets its POM's name and description in `mavenPublishing`. |
| `build-catalog/build.gradle.kts:16-21`, `:53` | `version-catalog`, `buildframework.kotlin-jvm`, `.test-sets`, `.publication`; API version 2.4 for its tests. |
| `build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts` | The whole configuration of a plugin module: toolchain, Kotlin 2.4, Java 17, explicit API mode, validator, detekt, `compileOnly` standard library. |
| `build-logic/src/main/kotlin/buildframework.publication.gradle.kts:54-94` | Three kinds of publication, Dokka for a plugin module, the `test` repository and its signing rule. |
| `build-logic/src/main/kotlin/buildframework.kotlin-jvm.gradle.kts` | Used by `build-catalog` alone. |
| `test-harness/build.gradle.kts:78-81`, `acceptance-tests/build.gradle.kts:45-48` | A set of the module's test sets and two statements over it. |

[#56][i56]'s fault is in `buildframework.publication.gradle.kts:56-59`: the plugin-module branch names a Dokka task
that `:80-86` registers only beside the Kotlin JVM plugin.

**The release process** (`SpartanLaboratories/.github`, `library-publish.yml` and `library-rehearse.yml`) publishes
nothing through Gradle's Maven Central tasks. It builds the files, checks them, signs and uploads them with its own
script. The upload guards therefore act on a release from a computer. `.github/workflows/release.yml:24-27` rehearses on
a pull request only when `release.yml` or `gradle.properties` changes.

### 2.2 What the release gives a module

From the sources of release 1.2.0; paths are under
`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/` unless said otherwise.

- The publishing plugin requires `repository.url` as `https://github.com/<owner>/<repository>`
  (`Publication.kt:67-68`), `pom.description` and, for a kind with a jar, `apiDocs.footer`. `inceptionYear` has no
  default, and `sourceRef` defaults to `HEAD` (`BuildPublishingPlugin.kt:71`, `:109`). The POM's name defaults to the
  project's.
- It makes the publication in `afterEvaluate` (`BuildPublishingPlugin.kt:81-96`), so
  `tasks.named("generatePomFileForPluginMavenPublication")` works only lazily, inside `tasks.named<Test>(…) { }`, as
  today's scripts have it.
- On `check`: `verifyJavaFloor`, `verifyKotlinFloor` (skipped where no floor is set, `KotlinFloorCheck.kt:48`),
  `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyTestFixturesPublication`, every POM's generation
  (`Publication.kt:71`) and, for a kind with a jar, Dokka (`ApiDocs.kt:68-69`). A kind without a jar gets the
  release-metadata check alone.
- It adds no `test` repository and no rule that leaves a publication unsigned.
- The base plugin defaults the Java floor to 11 and the Kotlin language version to the Kotlin floor's
  (`build-base/src/main/kotlin/com/spartanlabs/build/BuildBasePlugin.kt:75`, `:36`). The JVM library plugin hands both
  to the compilers and gives explicit API mode, `-Xjdk-release`, the validator, all seven set tasks with
  `isFailOnNoMatchingTests = false`, and logback at the tests' run time.
- The publishing plugin's upload guard (`Publication.kt:117-205`) covers the modules that apply it; `build-logic`'s
  (`PublicationDefaults.kt:235-330`) covers the modules on the convention. Their failure texts are identical. Their
  conditions differ for an upload at a `-SNAPSHOT` version: `build-logic`'s lets every one pass (`:313`), the released
  one only where the repository is no folder on this machine (`Publication.kt:186`). `markers-core`, the one module left
  on the convention, has its version before its repository is chosen, so for it the two agree. A guard belongs to the
  module that is merely uploaded and acts when the task graph is ready, so a dry run suffices:

  ```
  Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and task
  ':a:enableAutomaticMavenCentralPublishing' releases all of it. Release this module as well, with its
  publishAndReleaseToMavenCentral, or upload it in a build that releases nothing.
  ```

  (one line in the build's output). One refused module stands directly under "What went wrong". Several are all named
  under "Failed to notify task execution graph listener.", one `>` line each.

### 2.3 What the tests hold today

- `build-logic`'s tests hold the conventions. With the build files of this change and the tests unadapted,
  `:build-logic:check` runs 245 tests and fails 42, all in the classes of [9.1](#91-the-tests).
- The four modules' `TestSetsGatingTest` classes read `testSets {` from their scripts, those of the two test modules
  `val testSets = setOf(`, and `MarkersPublicationGatingTest` holds the plugin list of `markers-core`.
- The published files of the framework line are read from the `test` repositories by the end-to-end set of
  `acceptance-tests`, and the four modules' own gating tests read their generated POMs.

**Builds already run**, in copies of the repository, on Linux, on 2026-12-29:

| What | Result |
|---|---|
| The version move alone, `./gradlew build` | passes, 106 tasks, 1 min 59 s |
| The five modules' published files against today's, before the style sheet's comment changed | 41 files, no difference |
| The API reference against today's, likewise | 78 pages, no difference |
| Both with the style sheet's new comment | exactly four files differ: the javadoc jars of `build-base`, `build-publishing`, `markers-core` and `markers-core-jvm`, in each only `styles/dokka-styles.css`; `build-jvm-library`'s holds no style sheet; no module metadata changes; in the API reference only that style sheet differs |
| `acceptance-tests`' `e2eTest` | 99 tests, 0 failed, 0 skipped |
| `markers-core`'s `jvmTest` and `e2eTest` | 19 and 9 tests, 0 failed |
| `build-base`'s `BuildScriptIntegrationTest` (4), `build-jvm-library`'s integration set (27), `build-publishing`'s `ReleaseIntegrationTest` (11) | 42 tests, 0 failed, 1 min 25 s |
| The rehearsal's Gradle commands, five modules | pass, 132 tasks, 1 min 22 s, 41 files; its file check: no error, warnings only that the versions are already on Maven Central (for `build-publishing:1.2.0`, that Maven Central did not say) |
| `build-base`'s and `build-catalog`'s publications to their `test` repositories with isolated projects, dry run | passes |
| The three dry runs of [5.8](#58-two-version-lines-in-one-build), as `RepositoryReleaseIntegrationTest` | 3 tests, 0 failed, 32 s |
| `:build-catalog:check`, `:test-harness:check`, `:acceptance-tests:check` and the three plugin modules' `gatingTest`, each with its test edits of [section 6](#6-file-by-file-changes) | pass |
| `MultiplatformLibraryConventionsIntegrationTest` with `buildframework.test-sets` in its sample ([`declared-sets`](#declared-sets)) | 11 tests, 0 failed, about 1 min; its run of `test` and `componentTest` takes 3 s |
| `ConfigurationCacheNonFunctionalTest` and `IsolatedProjectsNonFunctionalTest` with that sample | 11 tests, 0 failed, 2 to 3.5 min |

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| 1 | Hosted runners resolve release 1.2.0 through CI's mirror or, until the mirror has it, from Maven Central. | The required checks fail before the merge; the job is run again. |
| 2 | A later release runs on this build's Gradle and beside its own tools (the roadmap's A11). | The change that takes it up fails its checks and is not made. |

## 4. Non-goals

- `markers-core` and `markers-core-commoncheck` on a release. No release builds a Kotlin Multiplatform library: the
  plugin for one is [#15][i15]'s, and the two modules move onto it with [#80][i80].
- Anything in `build-logic` from a release.
- Sharing the assignments the three plugin modules' scripts repeat ([#21][i21] and the roadmap's unit 20).
- The two test modules' sources meeting detekt and the other conventions switched off there ([#82][i82]).
- Any change to a source of the published plugins.
- A mirror for the Pages workflow ([#74][i74]).
- A release or a version move. The published files change in a comment alone, and a release is a step of its own
  ([Releases](../../../CONTRIBUTING.md#releases)).
- More in-memory tests of the plugins, and a home of its own for the harness's in-memory helper ([#35][i35],
  [#38][i38]), and the conventions of a JVM application ([#67][i67]).
- The open faults of the published plugins: [#84][i84], [#86][i86], [#87][i87], [#90][i90], [#91][i91], [#92][i92],
  [#95][i95] and [#98][i98]. None blocks a module here.

## 5. Design

```mermaid
flowchart LR
    central[("Maven Central: release 1.2.0")]
    settings["settings.gradle.kts: the catalog spartan"]
    root["build.gradle.kts: apply false lines"]
    subgraph onRelease["Built by the release"]
        plugins["build-base, build-jvm-library, build-publishing"]
        catalog["build-catalog"]
        tests["test-harness, acceptance-tests"]
    end
    subgraph logic["build-logic, on nothing of a release"]
        additions["plugin-module, nested-build-tests, test-repository, declareTestSets"]
        markersConventions["publication and the markers' conventions"]
    end
    markers["markers-core, markers-core-commoncheck"]
    central --> settings --> root --> onRelease
    additions --> onRelease
    markersConventions --> markers
    additions -->|"nested-build-tests, test-repository"| markers
```

### 5.1 What names the release

`settings.gradle.kts:23` is the only place, now `1.2.0`. The scripts take the plugins by the catalog's aliases.
`test-harness/build.gradle.kts` hands the version to its samples as the system property
`buildframework.release.version`.

The move to 1.2.0 is a commit of its own ahead of the rest. A later move is a change of its own, by Dependabot or by
hand, or, where a change needs what the release holds, a commit of its own ahead of the rest of that change.
`build-logic` takes nothing from a release, and a gating test holds that (`RootBuildFilesGatingTest`,
`build-logic takes nothing from a release of the framework`). Each release is built, checked and published by the one
before it.

### 5.2 One copy of each carried tool

What the root's `plugins {}` block resolves serves every module and hides the copies `build-logic` brings; the newer
version in that block wins. So the root names each released plugin a module applies and each tool those plugins bring:

```kotlin
base
alias(libs.plugins.kotlin.jvm) apply false
alias(libs.plugins.dokka)
alias(spartan.plugins.build.jvm.library) apply false
alias(spartan.plugins.build.publishing) apply false
alias(libs.plugins.detekt) apply false
alias(libs.plugins.binary.compatibility.validator) apply false
alias(libs.plugins.vanniktech.maven.publish) apply false
```

### 5.3 The three plugin modules

Each script applies, in this order:

```kotlin
plugins {
    `java-gradle-plugin`
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
    id("buildframework.plugin-module")
    id("buildframework.nested-build-tests")
    id("buildframework.test-repository")
}

spartanBuild {
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    kotlinFloor = RepositoryBuild.PLUGIN_MODULE_KOTLIN_FLOOR
    experimentalMarker = RepositoryBuild.EXPERIMENTAL_MARKER
    repository {
        url = RepositoryBuild.REPOSITORY_URL
        sourceRef = RepositoryBuild.SOURCE_BRANCH
    }
    pom {
        description = …   // today's text, word for word
        inceptionYear = RepositoryBuild.INCEPTION_YEAR
    }
    apiDocs { footer = RepositoryBuild.DOKKA_FOOTER }
}
```

- `mavenPublishing { pom { … } }` goes: the name is the project's.
- `testSets { declare(…) }` becomes `declareTestSets(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC,
  TestSet.INTEGRATION)`.
- One statement is new, with its comment, as in `acceptance-tests`:
  `configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }`. Beside logback slf4j finds two
  providers, and the order of the class path must not decide which one binds.
- Everything else in the scripts stays. No blank line is left where a block went.
- `RepositoryBuild` gains `PLUGIN_MODULE_KOTLIN_FLOOR = "2.4.0"`, the Kotlin Gradle 9.7.1 embeds and compiles a
  library's scripts with, and `INCEPTION_YEAR = "2026"`, which `organizationDefaults()` uses too. The floor is a
  constant and not `embeddedKotlinVersion`, since a floor is a promise that must not move with the wrapper.
- The assignments stay repeated in each script: `build-logic` takes nothing from a release, so it cannot compile
  `spartanBuild`.
- [#98][i98] (files of no module on a run-time class path fail two checks) meets none of the modules:
  `gradleKotlinDsl()` is `testRuntimeOnly` in `build-publishing` (`build.gradle.kts:83`).

### 5.4 The catalog module

`build-catalog` applies `version-catalog`, the two released aliases and `buildframework.test-repository`.

```kotlin
spartanBuild {
    // The harness's variants are Java 17.
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    // The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, …
    kotlinApiVersion = "2.4"
    repository { url = RepositoryBuild.REPOSITORY_URL }
    pom {
        description = …   // today's text
        inceptionYear = RepositoryBuild.INCEPTION_YEAR
    }
}
```

- It has no `sourceRef`, footer, Kotlin floor or marker, since it publishes no jar.
- `declareTestSets(TestSet.GATING)`; `implementation(kotlin("stdlib"))` beside the harness; logback left out as in the
  plugin modules; the `KotlinVersion` import goes.
- It meets every convention: an empty `api/build-catalog.api` (0 bytes, written by `:build-catalog:apiDump`) is
  committed, and two test lines over detekt's 120 characters are wrapped (`CatalogAliasesGatingTest.kt:36`,
  `CatalogPublicationGatingTest.kt:28`).

### 5.5 The plugin-module convention

The whole of `buildframework.plugin-module.gradle.kts`:

```kotlin
//region 2. Intended Function
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

// What no release of the framework gives a Gradle plugin module, in two statements. It applies no plugin: the module
// applies `java-gradle-plugin` and the release's JVM library plugin before it.

// Gradle supplies and pins the standard library at its embedded version, so a plugin module compiles against that
// version and publishes no standard-library dependency.
dependencies { "compileOnly"("org.jetbrains.kotlin:kotlin-stdlib:$embeddedKotlinVersion") }

// Every SAM conversion becomes an anonymous class instead of an invokedynamic instruction, as kotlin-dsl does, for
// Gradle's configuration cache and incremental build.
tasks.withType<KotlinJvmCompile>().configureEach { compilerOptions.freeCompilerArgs.add("-Xsam-conversions=class") }
```

Applied before the Java plugin it fails loudly: there is no configuration `compileOnly`.
`buildframework.kotlin-jvm` loses its last user and is deleted with its test.

### 5.6 The publication convention and the test repository

- `buildframework.publication` keeps the multiplatform kind, Maven Central, signing, the POM and the guard. The two
  kind branches, the API documentation region and the test repository region go, with the four imports they leave
  unused.
- `buildframework.test-repository` is new. It calls `addTestRepository()` and `leaveTestPublicationsUnsigned()`. All
  five published modules apply it, after the plugin or convention that publishes them. Two conventions never add the
  same thing (`CONTRIBUTING.md:154`), so `buildframework.publication` stops doing it.
- The last sentence of `leaveTestPublicationsUnsigned()`'s KDoc ("Applied after the module's signing is configured …")
  does not hold for the released plugin, which makes its `Sign` tasks in `afterEvaluate`. The rule configures every
  `Sign` task lazily, so signing may come later. The sentence is corrected.
- The rule was run on a plugin module on the release and on two multiplatform modules: publishing only to `test` signs
  nothing; publishing to Maven local, or to both in one build, signs everything. It holds with isolated projects too.

### 5.7 The test sets

New `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/DeclaredTestSets.kt`:

```kotlin
package com.spartanlabs.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.tasks.testing.Test
//endregion

/**
 * Names the test sets this module has, on top of the framework's JVM library plugin. That plugin registers a task for
 * each of the organization's sets, lets one without tests pass, and leaves `test` to run them all. A set named here
 * fails when it selects no test, and `test` runs the named sets that start no nested build ([selectedByTest]), or is
 * skipped where none is named. A set not named keeps its task, which passes without a test.
 *
 * Called once in a module, after the plugin. A set named twice counts once. Logs the sets at info.
 *
 * @param first the first set, so a call names at least one.
 * @param others the module's other sets.
 * @throws org.gradle.api.UnknownTaskException if the task of a named set is not registered: the plugin is not applied
 *   yet, or names the task otherwise.
 */
fun Project.declareTestSets(first: TestSet, vararg others: TestSet) {
    val declared = setOf(first, *others)
    declared.forEach { set -> tasks.named(set.taskName, Test::class.java) { filter.isFailOnNoMatchingTests = true } }
    tasks.named("test", Test::class.java) {
        filter { selectedByTest(declared).forEach(::includeTestsMatching) }
        onlyIf("a gating, component or deterministic test set is declared") { (it as Test).filter.includePatterns.isNotEmpty() }
    }
    logger.info("buildframework: test sets {} declared in {}", declared.map { it.id }, path)
}
```

A missing task is programmer error and throws; the function returns nothing to unwrap. It runs on the configuration
thread and keeps no state.

All six modules on the release use it. In the two test modules it replaces the value, the two statements and the comment
above them, whose content is now the KDoc. The alternatives, and why each is worse:

- A third branch in `buildframework.test-sets`: that convention registers its own tasks and goes whole with [#80][i80].
- A convention with an extension: one more id and an evaluation order, for a single call.
- Leaving the nested-build sets out of `test` in `buildframework.nested-build-tests`: a module without that convention
  would still run them.

`buildframework.test-sets` stays whole for `markers-core`. Its `java` branch has no user then and goes with [#80][i80].
Nested builds run the convention until then: the harness's multiplatform library sample applies it as `markers-core`
does ([`declared-sets`](#declared-sets)).

### 5.8 Two version lines in one build

The released guard covers the four modules, and `build-logic`'s covers `markers-core`
([2.2](#22-what-the-release-gives-a-module)). `RepositoryReleaseIntegrationTest` shows both on a copy of this
repository's build files, in three dry runs with `-Pversion=2.0.0 -PmarkersVersion=3.0.0`. Nothing is uploaded and no
key is needed.

| Run | Outcome |
|---|---|
| The four modules' `publishAndReleaseToMavenCentral`, `build-base`'s first, with `:markers-core:publishToMavenCentral` | Refused; names `:markers-core` alone and task `:build-base:enableAutomaticMavenCentralPublishing` |
| `:markers-core:publishAndReleaseToMavenCentral` with the four modules' `publishToMavenCentral` | Refused; names `:build-base`, `:build-catalog`, `:build-jvm-library` and `:build-publishing`, one line each |
| `publishAndReleaseToMavenCentral` without a path | Accepted; exactly five `enableAutomaticMavenCentralPublishing` tasks |

- The two guards' texts are the same, so the names of the refused modules show which guard spoke.
- The third run lists every published module, so one that joins later fails the test until it is added.
- The runs took 31 s, 2 s and 3 s, and give the same results on the build files of `48a134c`. The test therefore
  survives the way back of [5.10](#510-when-a-release-is-at-fault).
- The copy needs `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, both `gradle/*.versions.toml`,
  `build-logic`'s settings, script and `src/main`, and the `build.gradle.kts` of the eight modules; no source of a
  module and no wrapper.

### 5.9 Seams, openness and stability

The system is this repository's own build. Its seams are the `spartan` import with the root's `apply false` lines; what
`build-logic` gives a module on the release (three conventions, one function, constants and build code); the `test`
repository's contract with the tests (`publishAllPublicationsToTestRepository`, `build/test-repo`); and the two guards.
`build-logic` is unpublished and no published surface changes, so no stability tier is placed.

### 5.10 When a release is at fault

- **A later release is faulty:** the version line alone goes back, to `1.1.0` at the lowest, since the scripts need the
  two kinds of module and `kotlinFloor`.
- **The release publishes a plugin module or a catalog wrongly:** the `four-modules` unit is reverted
  ([roadmap 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build)). Each file in which the
  revert conflicts goes back whole to what it was before the unit. What this change adds to those files after the unit
  is comments, the title of a region, and further checks in two gating tests of `build-logic`, which go with the revert:
  - `PublishedModuleScriptsGatingTest` is deleted. It reads the scripts that go, and does not compile without what goes
    with them: the shared helper `pluginLines`, and `PLUGIN_MODULE_KOTLIN_FLOOR` and `INCEPTION_YEAR` of
    `RepositoryBuild`.
  - `ConventionsApplyGatingTest` takes back the whole text it had before the unit, without the import of
    `declareTestSets`.

  One place is set right by hand, since neither a conflict nor a test shows it: the KDoc of `organizationDefaults()`
  names `INCEPTION_YEAR`, and says `2026` again. The rest of the code uses nothing the unit brought, so it stays and
  works on the old scripts: the other units with the guard's test, the footer check in
  `MultiplatformPublicationComponentTest` and the nested builds of `buildframework.test-sets`. The contributors' guide
  and the changelog are set right in the same change. The fix is published as 1.0.0 was, and the unit is made again on
  the fixed release, with both tests.

## 6. File-by-file changes

The units are listed in order, and each passes `./gradlew build` by itself. The diffs of a file that two units change
apply one on top of the other. Where a test class is named without a path, [9.1](#91-the-tests) gives it.

### `version`

```diff
--- a/settings.gradle.kts
+++ b/settings.gradle.kts
@@ -22,3 +22,3 @@
         create("buildLibs") { from(files("gradle/build.versions.toml")) }
-        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }
+        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.2.0") }
     }
```

Nothing else.

### `declared-sets`

**New** `DeclaredTestSets.kt` ([5.7](#57-the-test-sets)) and `DeclaredTestSetsComponentTest.kt`.

**The two test modules' scripts:**

```diff
--- a/test-harness/build.gradle.kts
+++ b/test-harness/build.gradle.kts
@@ -4,3 +4,3 @@
 import com.spartanlabs.buildlogic.TestSet
-import com.spartanlabs.buildlogic.selectedByTest
+import com.spartanlabs.buildlogic.declareTestSets
 //endregion
@@ -74,9 +74,3 @@
 //region test sets
-// The sets this module has. The framework's plugin registers a task for each of the organization's sets, lets one
-// without tests pass, and leaves `test` to run them all. Here a named set fails when it selects no test, and `test` is
-// narrowed to the named sets that start no nested build.
-val testSets = setOf(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION, TestSet.NONFUNCTIONAL)
-
-testSets.forEach { set -> tasks.named<Test>(set.taskName) { filter.isFailOnNoMatchingTests = true } }
-tasks.test { filter { selectedByTest(testSets).forEach(::includeTestsMatching) } }
+declareTestSets(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION, TestSet.NONFUNCTIONAL)
 //endregion
@@ -86,3 +80,4 @@
 // directory reaches them as a system property and the copied files are inputs of the tasks that read them. A directory is
-// declared as a fileTree (inputs.dir fails the task when the directory is missing).
+// declared as a fileTree (inputs.dir fails the task when the directory is missing). A sample that takes the framework
+// from a release is given the release this build runs on.
 val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath
@@ -91,2 +86,3 @@
     systemProperty("buildframework.repository.dir", repositoryDir)
+    systemProperty("buildframework.release.version", spartan.plugins.build.jvm.library.get().version.toString())
     inputs.files(
```

`acceptance-tests/build.gradle.kts` takes the same two edits: the import, and the comment, value and two statements
replaced by `declareTestSets(TestSet.GATING, TestSet.E2E, TestSet.NONFUNCTIONAL)`.

**The description of `build-logic`'s component set:**

```diff
--- a/build-logic/build.gradle.kts
+++ b/build-logic/build.gradle.kts
@@ -204,4 +204,4 @@
     "component",
-    "Component - each convention applied by id to an in-memory project, the task that generates a plugin module's " +
-        "versions, and the test JVM's environment.",
+    "Component - each convention applied by id to an in-memory project, the function that names a module's test " +
+        "sets, the task that generates a plugin module's versions, and the test JVM's environment.",
 )
```

**The two `TestSetsGatingTest` classes** of `test-harness` and `acceptance-tests` read the names with
`script.substringAfter("declareTestSets(").substringBefore(")")`. Their second method, `a named set fails without a
test, and test runs the named sets that start no nested build`, goes with the unused `assertTrue` import: that claim is
`DeclaredTestSetsComponentTest`'s. Their class KDoc ends after "so no test sits in a set the script does not know".

**`ConventionSamples`** (`test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/`), with the model for
reading the property in `AcceptanceRepositories.kt:31-43`:

```kotlin
/** The system property that names the release this build runs on; `integrationTest` and `nonfunctionalTest` set it. */
internal const val RELEASE_VERSION_PROPERTY: String = "buildframework.release.version"

/** @throws IllegalStateException if [RELEASE_VERSION_PROPERTY] is not set. */
internal val releaseVersion: String

fun settings(rootProjectName: String, releaseVersion: String? = null): String
fun kotlinModule(releaseVersion: String): SampleProject
```

`settings` with a version adds, after `buildLibs`,
`create("spartan") { from("io.github.spartanlaboratories:build-catalog:$releaseVersion") }`. A sample takes the version
as a parameter, so the deterministic test needs no property: it passes a literal. `kotlinModule` holds:

```kotlin
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets

plugins {
    alias(spartan.plugins.build.jvm.library)
    id("buildframework.nested-build-tests")
}

dependencies { implementation(kotlin("stdlib")) }

declareTestSets(TestSet.INTEGRATION, TestSet.NONFUNCTIONAL, TestSet.E2E)
```

Its source declares `public` and has KDoc, its three test classes stay (integration, nonfunctional and component), it
has no `e2e` class and no resolution report. `KotlinModuleConventionsIntegrationTest`,
`ConfigurationCacheNonFunctionalTest`, `IsolatedProjectsNonFunctionalTest` (as far as they use this sample) and
`ConventionSamplesDeterministicTest` follow. Their KDoc, and `ConventionSamples`', say that the Kotlin sample takes the
framework from the release.

**`ConventionSamples.multiplatformLibrary()`** applies `buildframework.test-sets`, which the Kotlin sample leaves and
`markers-core` keeps. It has test classes for two sets and declares one of them. Beside the entries of its POM the
script holds the following, to which the next unit adds the line of the `test` repository:

```kotlin
import com.spartanlabs.buildlogic.TestSet

plugins {
    id("buildframework.markers-line")
    id("buildframework.multiplatform-library")
    id("buildframework.test-sets")
    id("buildframework.publication")
}

testSets { declare(TestSet.COMPONENT) }
```

`GreeterComponentTest` and `GreeterGatingTest` stand under `src/jvmTest/kotlin`, each in its set's package. The one
method of each implements the sample's shared interface and uses `kotlin.test`, so it compiles and runs only where the
convention gives the JVM target's tests their dependencies. No line of the script adds one.

| Test | What it gains |
|---|---|
| `ConventionSamplesDeterministicTest` | The two test classes among the sample's files |
| `MultiplatformLibraryConventionsIntegrationTest` | A run of `test` and `componentTest` after the two publications, and two methods on it. `test runs the declared component set alone, through jvmTest`: `jvmTest` succeeds and its reports name `GreeterComponentTest` alone. `componentTest runs its own package alone`: the same of `componentTest` |
| `ConfigurationCacheNonFunctionalTest` | Both runs of the multiplatform library take `test` and `componentTest` beside the publication, so the entry that is stored and reused holds the convention's tasks. The method is renamed `the multiplatform library's first run stores the configuration cache and the second reuses it` |
| `IsolatedProjectsNonFunctionalTest` | No line. Its multiplatform library now configures the convention with isolated projects; it runs no set task |

These lines go with the convention, with [#80][i80]. So they stand in a sample and in classes that exist: the run they
add takes about 3 s, where one in a workspace of its own takes 13 s or more. The diff, on top of those of the units, is
in [section 13](#from-the-code-at-df00001).

### `test-repository`

**New** `build-logic/src/main/kotlin/buildframework.test-repository.gradle.kts`:

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.addTestRepository
import com.spartanlabs.buildlogic.leaveTestPublicationsUnsigned
//endregion

// The `test` repository of a published module: the file repository in the module's build/test-repo that the tests which
// read published files resolve from. It is emptied before each publication to it. A build that publishes the module
// nowhere else leaves its publications unsigned, at any version and whatever key the machine holds. It applies no
// plugin and needs the `publishing` extension, so a module applies it after the plugin that publishes it: the
// framework's publishing plugin or `buildframework.publication`.
// Security-sensitive: it decides whether a publication is signed.

addTestRepository()
leaveTestPublicationsUnsigned()
```

Both functions log at info already. Without the `publishing` extension the convention throws
`UnknownDomainObjectException`.

**Changed** (the convention, the KDoc, and each of the five published modules' scripts, which apply it last):

```diff
--- a/build-logic/src/main/kotlin/buildframework.publication.gradle.kts
+++ b/build-logic/src/main/kotlin/buildframework.publication.gradle.kts
@@ -3,5 +3,3 @@
 import com.spartanlabs.buildlogic.RepositoryBuild
-import com.spartanlabs.buildlogic.addTestRepository
 import com.spartanlabs.buildlogic.dependOnJvmPublication
-import com.spartanlabs.buildlogic.leaveTestPublicationsUnsigned
 import com.spartanlabs.buildlogic.organizationDefaults
@@ -24,5 +22,4 @@
 // organization's theme for a Gradle plugin module written in Kotlin and for a Kotlin Multiplatform library, whose root
-// POM depends on its JVM artifact; and the `test` file repository the tests resolve from, whose publications are left
-// unsigned in a build that publishes nowhere else. Each module sets its own POM name and description. A module on
-// another version line sets `version` before applying this convention, as `buildframework.markers-line` does.
+// POM depends on its JVM artifact. Each module sets its own POM name and description. A module on another version line
+// sets `version` before applying this convention, as `buildframework.markers-line` does.
 // An upload to Maven Central releases nothing; `publishAndReleaseToMavenCentral` releases.
@@ -87,8 +84 @@
 //endregion
-
-//region test repository
-addTestRepository()
-// After the signing above and the test repository: the rule skips the Sign tasks signAllPublications() made in a build
-// whose publish tasks all end in the test repository's name.
-leaveTestPublicationsUnsigned()
-//endregion
```

```diff
--- a/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt
+++ b/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt
@@ -198,3 +198,4 @@
  *
- * Applied after the module's signing is configured and its test repository added ([addTestRepository]).
+ * Applied after the module's test repository is added ([addTestRepository]). The module's signing may be configured
+ * before or after this call: the condition is set on every `Sign` task, also one registered later.
  */
```

```diff
--- a/build-logic/build.gradle.kts
+++ b/build-logic/build.gradle.kts
@@ -215,4 +215,5 @@
     "deterministic",
-    "Deterministic - pure checks of the test sets, their selection, the catalog helpers, the publication " +
-        "convention's signing and upload decisions and the readers and link rules of the project site's tests.",
+    "Deterministic - pure checks of the test sets, their selection, the catalog helpers, the test repository's " +
+        "signing decision, the publication convention's upload decision and the readers and link rules of the " +
+        "project site's tests.",
 )
```

`build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core` each get the one line
`id("buildframework.test-repository")` after `id("buildframework.publication")`.

**Tests:**

- New `TestRepositoryConventionComponentTest`.
- `MarkersPublicationGatingTest.kt:127` lists `buildframework.test-repository` after `buildframework.publication`.
- `ConventionIdsGatingTest`: nine ids for as long as `kotlin-jvm` stands. The method is renamed
  `the script plugins are exactly these conventions`; the class KDoc (`:23`) no longer says how many.
- `ConventionsApplyGatingTest`: each published shape also applies `buildframework.test-repository`, last.
- `MultiplatformPublicationComponentTest`: both `orders` (`:56-60`) and `module()` apply it after the publication
  convention, so the signing condition (`:260-284`) is still held.
- `PublicationConventionComponentTest`: the test-repository claims (`:134-155`) and the signing wiring (`:404-432`)
  move to the new class.
- KDoc of `SigningDecisionDeterministicTest.kt:16`: the rule is `buildframework.test-repository`'s.
- The barred ids at `HarnessModuleGatingTest.kt:40` and `AcceptanceModuleGatingTest.kt:46` gain
  `buildframework.test-repository`.
- Samples: `pluginModule()` and `multiplatformLibrary()` apply the convention after `buildframework.publication`.
  `publishingModules()` becomes two multiplatform modules, `a` and `b`, without `buildframework.markers-line`, so that
  `-Pversion` acts. Module `a`'s script, and `b`'s with `b` for `a`:

  ```kotlin
  plugins {
      id("buildframework.multiplatform-library")
      id("buildframework.publication")
      id("buildframework.test-repository")
  }

  mavenPublishing {
      pom {
          name.set("Sample module a")
          description.set("A module of the publishing-modules sample.")
      }
  }
  ```

  Each holds one documented interface, `src/commonMain/kotlin/sample/conventions/<module>/Greeter.kt`, and the root
  keeps the two theme placeholders. The sign tasks are `:a:signKotlinMultiplatformPublication` and
  `:a:signJvmPublication`, and the artifacts `a` and `a-jvm`. `MultiModulePublicationSigningIntegrationTest` (tasks and
  directories), `IsolatedProjectsNonFunctionalTest` (tasks) and `ConventionSamplesDeterministicTest` (files) follow;
  `MultiModulePublicationReleaseIntegrationTest` names no file or signing task of the old sample and runs on the new one
  as it is.

### `four-modules`

Its revert, with the two tests that [5.10](#510-when-a-release-is-at-fault) names, is the way back.

**The root and the comments:**

```diff
--- a/build.gradle.kts
+++ b/build.gradle.kts
@@ -11,8 +11,11 @@
     alias(libs.plugins.dokka)
-    // The framework's latest release, which builds test-harness and acceptance-tests, brings detekt and the validator
-    // into that classloader, and every module gets the copy loaded there, whatever version build-logic asks for. Both
-    // are named here from this build's own catalog too, and Gradle loads the newer of the two versions.
+    // The framework's latest release, which builds every module but markers-core and markers-core-commoncheck, brings
+    // detekt, the validator, Dokka and the Maven publish plugin into that classloader, and every module gets the copy
+    // loaded there, whatever version build-logic asks for. Each is named here from this build's own catalog too, and
+    // Gradle loads the newer of the two versions.
     alias(spartan.plugins.build.jvm.library) apply false
+    alias(spartan.plugins.build.publishing) apply false
     alias(libs.plugins.detekt) apply false
     alias(libs.plugins.binary.compatibility.validator) apply false
+    alias(libs.plugins.vanniktech.maven.publish) apply false
 }
```

```diff
--- a/settings.gradle.kts
+++ b/settings.gradle.kts
@@ -1,6 +1,6 @@
-// The root build: every published and test module of the framework is a project of this build. test-harness and
-// acceptance-tests take their JVM library conventions from the framework's latest release and their nested-build
-// convention from the included build-logic; every other module's conventions come from build-logic. This build's own
-// plugins and dependencies resolve from Maven Central alone; build-logic's settings declare the repositories of its own
-// build.
+// The root build: every published and test module of the framework is a project of this build. The framework's latest
+// release builds six of them, the four modules of the framework line and the two test modules, and the included
+// build-logic gives them what no release does; markers-core and markers-core-commoncheck take their conventions from
+// build-logic. This build's own plugins and dependencies resolve from Maven Central alone; build-logic's settings
+// declare the repositories of its own build.
 
```

```diff
--- a/gradle.properties
+++ b/gradle.properties
@@ -14,4 +14,5 @@
 
-# No standard-library dependency is added by the Kotlin plugin: each convention declares the one it wants, and the
-# Gradle plugin modules must not publish one (Gradle supplies and pins its own).
+# No standard-library dependency is added by the Kotlin plugin: each convention of build-logic, or the script of a
+# module the framework's latest release builds, declares the one it wants, and the Gradle plugin modules must not
+# publish one (Gradle supplies and pins its own).
 kotlin.stdlib.default.dependency=false
```

```diff
--- a/.github/dependabot.yml
+++ b/.github/dependabot.yml
@@ -1,5 +1,5 @@
 # Dependabot moves one version: that of the framework's latest release, which the settings name in the catalog they
-# import and which builds test-harness and acceptance-tests. Every other version of this build moves by hand. A step
-# that adds, changes or drops a letter at the end of the release's version is made by hand too: Dependabot offers none
-# from 1.0.0 to 1.0.0a, or from 1.0.0a to 1.0.0b or 1.0.1.
+# import and which builds every module but the markers'. Every other version of this build moves by hand. A step that
+# adds, changes or drops a letter at the end of the release's version is made by hand too: Dependabot offers none from
+# 1.0.0 to 1.0.0a, or from 1.0.0a to 1.0.0b or 1.0.1.
 version: 2
```

```diff
--- a/docs/dokka/styles/dokka-styles.css
+++ b/docs/dokka/styles/dokka-styles.css
@@ -3,3 +3,4 @@
  *
- * Loaded by the root build.gradle.kts and by buildframework.publication via
+ * Loaded by the root build.gradle.kts, by the framework's publishing plugin in the modules the latest
+ * release builds, and by buildframework.publication in markers-core, each via
  * `pluginsConfiguration.html.customStyleSheets`, which Dokka links AFTER its own style.css /
```

```diff
--- a/test-harness/build.gradle.kts
+++ b/test-harness/build.gradle.kts
@@ -31,3 +31,3 @@
     // harness reaches, in no guaranteed order. At API version 2.4 every standard-library call compiled here exists in
-    // both, whichever comes first, as in buildframework.plugin-module for its own reason.
+    // both, whichever comes first.
     kotlinApiVersion = "2.4"
```

**The conventions.** `buildframework.plugin-module.gradle.kts` becomes the text of
[5.5](#55-the-plugin-module-convention), and `buildframework.kotlin-jvm.gradle.kts` is deleted.

```diff
--- a/build-logic/src/main/kotlin/buildframework.publication.gradle.kts
+++ b/build-logic/src/main/kotlin/buildframework.publication.gradle.kts
@@ -11,3 +11,2 @@
 import com.vanniktech.maven.publish.DeploymentValidation
-import com.vanniktech.maven.publish.GradlePlugin
 import com.vanniktech.maven.publish.JavadocJar
@@ -15,11 +14,10 @@
 import com.vanniktech.maven.publish.SourcesJar
-import com.vanniktech.maven.publish.VersionCatalog
 //endregion
 
-// The convention of a published module: the publishing plugin's base plugin with every choice explicit, so the result
-// does not depend on the order in which the module's kind plugin and this convention are applied; Maven Central with
-// signing; the organization's POM; the coordinates at the module's group, name and version; Dokka with the
-// organization's theme for a Gradle plugin module written in Kotlin and for a Kotlin Multiplatform library, whose root
-// POM depends on its JVM artifact. Each module sets its own POM name and description. A module on another version line
-// sets `version` before applying this convention, as `buildframework.markers-line` does.
+// The convention of a published module that no release of the framework builds, `markers-core` today: the publishing
+// plugin's base plugin with every choice explicit, so the result does not depend on the order in which the module's
+// kind plugin and this convention are applied; Maven Central with signing; the organization's POM; the coordinates at
+// the module's group, name and version; and, for a Kotlin Multiplatform library, Dokka with the organization's theme
+// and a root POM that depends on its JVM artifact. Each module sets its own POM name and description. A module on
+// another version line sets `version` before applying this convention, as `buildframework.markers-line` does.
 // An upload to Maven Central releases nothing; `publishAndReleaseToMavenCentral` releases.
@@ -50,12 +48,3 @@
 
-// The platform follows the module's kind plugin, whenever it is applied. A module with none of these plugins has
-// no publication.
-plugins.withId("java-gradle-plugin") {
-    mavenPublishing.configure(GradlePlugin(JavadocJar.Dokka(RepositoryBuild.DOKKA_PUBLICATION_TASK), SourcesJar.Sources()))
-    logger.info("buildframework: publication platform GradlePlugin in {}", path)
-}
-plugins.withId("version-catalog") {
-    mavenPublishing.configure(VersionCatalog())
-    logger.info("buildframework: publication platform VersionCatalog in {}", path)
-}
+// The platform follows the module's kind plugin, whenever it is applied. This convention configures no other kind.
 // A multiplatform library renders its own API reference, which is its javadoc jar, so Dokka is applied with the kind.
@@ -69,16 +58,2 @@
 }
-//endregion
-
-//region API documentation
-// A Gradle plugin module renders its own API reference, which is also its javadoc jar. Among the modules with the Kotlin
-// JVM plugin, Dokka goes only to one that applies java-gradle-plugin too, whichever is applied first: a module that
-// publishes no javadoc jar, such as a catalog module that applies the Kotlin plugin for its tests, renders nothing. A
-// multiplatform library gets Dokka with its kind, above.
-plugins.withId("java-gradle-plugin") {
-    plugins.withId("org.jetbrains.kotlin.jvm") {
-        pluginManager.apply("org.jetbrains.dokka")
-        themeDokka()
-        logger.info("buildframework: Dokka applied and themed in {}", path)
-    }
-}
 //endregion
```

```diff
--- a/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt
+++ b/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt
@@ -8,4 +8,5 @@
 /**
- * The constants this repository's conventions share: the toolchain and bytecode levels, the paths they read under the
- * root project directory, the task, repository and system-property names they set, and the values of the API reference.
+ * The constants this repository's conventions and its modules' scripts share: the toolchain and bytecode levels, the
+ * paths the conventions read under the root project directory, the task, repository and system-property names they set,
+ * and the values of the published modules' POMs and API reference.
  */
@@ -23,2 +24,10 @@
     /**
+     * The oldest Kotlin whose compiler reads a plugin module's classes: the one Gradle 9.7.1 embeds and compiles a
+     * library's scripts with. The modules state it as `spartanBuild.kotlinFloor`, which sets their language and API
+     * version. It is written here and not read from `embeddedKotlinVersion`: a floor is a promise, which a change of
+     * the wrapper must not move.
+     */
+    const val PLUGIN_MODULE_KOTLIN_FLOOR: String = "2.4.0"
+
+    /**
      * The Java release a multiplatform library's bytecode targets and its published JVM variants declare: a Java 11
@@ -36,5 +45,5 @@
     /**
-     * The detekt configuration file every plugin module and multiplatform library builds upon, relative to the root
-     * project directory: the framework's baseline, shipped in `build-base`'s resources. detekt fails a run on a listed
-     * file that does not exist.
+     * The detekt configuration file a multiplatform library builds upon, relative to the root project directory: the
+     * framework's baseline, shipped in `build-base`'s resources. detekt fails a run on a listed file that does not
+     * exist.
      */
@@ -63,4 +72,5 @@
     /**
-     * The repository's address on GitHub: the POM's URL and its SCM URL, and the base of Dokka's source links. The POM's
-     * two SCM connection strings are written out in [organizationDefaults] and do not follow this constant.
+     * The repository's address on GitHub: the POM's URL and its SCM URL, and the base of Dokka's source links. In
+     * `markers-core`'s POM the two SCM connection strings are written out in [organizationDefaults] and do not follow
+     * this constant.
      */
@@ -68,2 +78,5 @@
 
+    /** The year of the first release, which every module's POM names. */
+    const val INCEPTION_YEAR: String = "2026"
+
     /** The branch Dokka's source links point at. */
```

```diff
--- a/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt
+++ b/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt
@@ -38,3 +38,3 @@
     url.set(RepositoryBuild.REPOSITORY_URL)
-    inceptionYear.set("2026")
+    inceptionYear.set(RepositoryBuild.INCEPTION_YEAR)
     licenses {
```

```diff
--- a/build-logic/build.gradle.kts
+++ b/build-logic/build.gradle.kts
@@ -158,2 +158,4 @@
         "../markers-core-commoncheck/build.gradle.kts",
+        "../build-base/build.gradle.kts", "../build-catalog/build.gradle.kts",
+        "../build-jvm-library/build.gradle.kts", "../build-publishing/build.gradle.kts",
         "../gradle/wrapper/gradle-wrapper.properties", "../.gitignore", "../.gitattributes",
@@ -200,3 +202,4 @@
         "changelogs name, the workflows, the project site's links, the convention ids, the branding, the test JVMs' " +
-        "environment, the conventions applied together and the publication convention's upload decision.",
+        "environment, the conventions applied together, the published modules' scripts and the publication " +
+        "convention's upload decision.",
 ).configure { readsRepositoryFiles() }
```

**The three plugin modules' scripts** take the same edit:

- Imports: `RepositoryBuild` and `declareTestSets` of `com.spartanlabs.buildlogic`, in the group that holds `TestSet`.
- The `plugins` block and, directly after it, the `spartanBuild` block of [5.3](#53-the-three-plugin-modules).
- The `mavenPublishing` block and the blank line before it go.
- The `testSets { declare(…) }` line becomes the `declareTestSets(…)` call with the same sets.
- The last statement of the `tests` region, after a blank line, with its comment:

  ```kotlin
  // The release adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests log
  // through, and beside logback slf4j would find two.
  configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
  ```

Each `description` is the script's own, word for word:

- `build-base`: "The base plugin of the Spartan Laboratories build framework: a library's settings, its toolchain,
  detekt with the organization's configuration, and the named test sets."
- `build-jvm-library`: "The JVM library plugin of the Spartan Laboratories build framework: Kotlin/JVM on the base
  plugin, with explicit API mode and the binary-compatibility check."
- `build-publishing`: "The publishing plugin of the Spartan Laboratories build framework: the signed publication of a
  Kotlin/JVM library, a Gradle plugin or a version catalog to Maven Central, with its POM, its sources and its API
  reference."

`build-catalog`:

```diff
--- a/build-catalog/build.gradle.kts
+++ b/build-catalog/build.gradle.kts
@@ -2,8 +2,5 @@
 // 1.1 Spartan Laboratories
+import com.spartanlabs.buildlogic.RepositoryBuild
 import com.spartanlabs.buildlogic.TestSet
-//endregion
-
-//region 3. Utility / Catch-all
-// 3.3 Third party
-import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
+import com.spartanlabs.buildlogic.declareTestSets
 //endregion
@@ -12,4 +9,5 @@
 // version catalog with the framework's three plugins added at the build's version. The module has no main source. The
-// Kotlin plugin is applied for the module's tests alone, which read the catalog, the POM and the module metadata this
-// build generates: the plugin adds no jar to the publication, and no API reference is rendered for the module.
+// framework's latest release checks and publishes it: the JVM library plugin is there for the module's tests alone,
+// which read the catalog, the POM and the module metadata this build generates, and the publishing plugin publishes the
+// catalog's file, with no jar and no API reference.
 
@@ -17,5 +15,4 @@
     `version-catalog`
-    id("buildframework.kotlin-jvm")
-    id("buildframework.test-sets")
-    id("buildframework.publication")
+    alias(spartan.plugins.build.jvm.library)
+    alias(spartan.plugins.build.publishing)
     id("buildframework.test-repository")
@@ -23,2 +20,16 @@
 
+spartanBuild {
+    // The harness's variants are Java 17.
+    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
+    // The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, so the
+    // tests compile at API version 2.4, where every standard-library call exists in both.
+    kotlinApiVersion = "2.4"
+    repository { url = RepositoryBuild.REPOSITORY_URL }
+    pom {
+        description = "The version catalog of the Spartan Laboratories build framework: the versions its conventions " +
+            "use and its three plugins, under aliases a library names."
+        inceptionYear = RepositoryBuild.INCEPTION_YEAR
+    }
+}
+
 //region the catalog and its publication
@@ -38,10 +49,2 @@
 }
-
-mavenPublishing {
-    pom {
-        name = "build-catalog"
-        description = "The version catalog of the Spartan Laboratories build framework: the versions its conventions " +
-            "use and its three plugins, under aliases a library names."
-    }
-}
 //endregion
@@ -49,9 +52,13 @@
 //region tests
-testSets { declare(TestSet.GATING) }
+declareTestSets(TestSet.GATING)
 
-// The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, so the
-// tests compile at API version 2.4, where every standard-library call exists in both.
-kotlin { compilerOptions { apiVersion.set(KotlinVersion.KOTLIN_2_4) } }
+dependencies {
+    // gradle.properties turns the Kotlin plugin's own standard-library dependency off, so the module declares it.
+    implementation(kotlin("stdlib"))
+    testImplementation(project(":test-harness"))
+}
 
-dependencies { testImplementation(project(":test-harness")) }
+// The release adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests log
+// through, and beside logback slf4j would find two.
+configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
 //endregion
```

**Also:** the new `build-catalog/api/build-catalog.api`, empty, and the two wrapped lines of
[5.4](#54-the-catalog-module). In `CatalogAliasesGatingTest` the seven aliases stand on two lines of their own between
`listOf(` and `),`: on one they are still 126 characters long. In `CatalogPublicationGatingTest` the string is split
before `its` instead of after it, and its value does not change.

**Tests:**

- The four modules' `TestSetsGatingTest` read `substringAfter("declareTestSets(").substringBefore(")")`; the comment
  above speaks of the first closing parenthesis and of a list that must not nest another.
- `build-logic`'s tests, as [9.1](#91-the-tests) lists them, and the new `PublishedModuleScriptsGatingTest`.
- `ConventionSamples.pluginModule` becomes `fun pluginModule(releaseVersion: String): SampleProject`. Its settings are
  `settings("sample-plugin", releaseVersion)`, its `gradle.properties` is unchanged, it holds `GreeterPlugin.kt` and no
  theme placeholder, and its script is:

  ```kotlin
  plugins {
      `java-gradle-plugin`
      alias(spartan.plugins.build.jvm.library)
      alias(spartan.plugins.build.publishing)
      id("buildframework.plugin-module")
      id("buildframework.test-repository")
  }

  spartanBuild {
      javaFloor = 17
      kotlinFloor = "2.4.0"
      repository { url = "https://github.com/example/sample" }
      pom { description = "The Gradle plugin module of the conventions' integration test." }
      apiDocs { footer = "Sample" }
  }

  gradlePlugin {
      plugins {
          register("greeter") {
              id = "sample.conventions.greeter"
              implementationClass = "sample.conventions.GreeterPlugin"
          }
      }
  }
  ```

  `PluginModuleConventionsIntegrationTest` expects the POM name `sample-plugin`, loses
  `configuring detekt with a missing baseline does not fail a build that never runs check` (the detekt lines it was
  about go with the convention) and rewrites its KDoc. `IsolatedProjectsNonFunctionalTest` and
  `ConventionSamplesDeterministicTest` follow.
- KDoc of `acceptance-tests`' `PluginModuleFilesEndToEndTest.kt:36-38`; its last sentence becomes: "What shows Dokka
  there is the framework's publishing plugin, which is the same for the three plugin modules and whose output the other
  two jars are."

### `two-lines`

**New** `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/RepositoryBuildFiles.kt`:

```kotlin
package com.spartanlabs.testing.support.buildlogic

// imports: ProjectWorkspace, REPOSITORY_PROPERTY, SampleProject; java.nio.file.Files, Path, StandardCopyOption;
// kotlin.streams.asSequence; io.github.oshai.kotlinlogging.KotlinLogging

private val log = KotlinLogging.logger {}

/**
 * This repository's own build files, copied into a workspace so that a nested build there is this repository's build
 * without any module's sources: what [BuildLogicSource] copies, the root's `settings.gradle.kts`, `build.gradle.kts`
 * and `gradle.properties`, and the `build.gradle.kts` of each direct sub-folder that has one, `build-logic` apart. The
 * copy's `gradle.properties` is the repository's followed by the harness's defaults, so the defaults win.
 *
 * Logs the number of files at info and a failure at warn, beside what [BuildLogicSource] logs of its own part.
 */
internal object RepositoryBuildFiles {
    private val ROOT_SCRIPTS = listOf("settings.gradle.kts", "build.gradle.kts")
    private const val PROPERTIES = "gradle.properties"

    /**
     * Copies the files into [workspace] on the calling thread, each at its path relative to the repository, replacing a
     * file already there.
     *
     * @return success, or a failure: an [IllegalStateException] when [repositoryDirectory] is `null`, or the
     *   [java.io.IOException] of the copy, a [java.nio.file.NoSuchFileException] for a missing file.
     * @throws java.nio.file.InvalidPathException if [repositoryDirectory] is a path the file system refuses.
     */
    fun copyInto(
        workspace: ProjectWorkspace,
        repositoryDirectory: String? = System.getProperty(REPOSITORY_PROPERTY),
    ): Result<Unit> =
        BuildLogicSource.copyInto(workspace, repositoryDirectory)
            .mapCatching { copy(Path.of(checkNotNull(repositoryDirectory)), workspace.dir) }
            .onSuccess { count -> log.info { "copied $count files of the repository's build into ${workspace.dir}" } }
            .onFailure { log.warn(it) { "could not copy the repository's build files into ${workspace.dir}" } }
            .map { }

    // Returns how many files were written.
    private fun copy(repository: Path, target: Path): Int {
        val moduleScripts = Files.list(repository).use { entries ->
            entries.asSequence()
                .filter { it.fileName.toString() != "build-logic" }
                .map { it.resolve("build.gradle.kts") }
                .filter { Files.isRegularFile(it) }
                .toList()
        }
        val scripts = ROOT_SCRIPTS.map { repository.resolve(it) } + moduleScripts
        scripts.forEach { file ->
            val destination = target.resolve(repository.relativize(file))
            Files.createDirectories(destination.parent)
            Files.copy(file, destination, StandardCopyOption.REPLACE_EXISTING)
        }
        val properties = Files.readString(repository.resolve(PROPERTIES))
        Files.writeString(target.resolve(PROPERTIES), properties + "\n" + SampleProject.GRADLE_PROPERTIES)
        return scripts.size + 1
    }
}
```

**New** `RepositoryBuildFilesComponentTest` and `RepositoryReleaseIntegrationTest` ([9.1](#91-the-tests)). The
integration test takes the workspace label `rr`, which no class uses, and follows
`MultiModulePublicationReleaseIntegrationTest`: `PER_CLASS`, `NestedBuild(workspace, injectPluginClasspath = false)`,
the two refused builds through `run` and the third through `build`, all before the methods, and `listedTasks()`.

```diff
--- a/test-harness/build.gradle.kts
+++ b/test-harness/build.gradle.kts
@@ -95,2 +95,11 @@
 listOf("integrationTest", "nonfunctionalTest").forEach { name -> tasks.named<Test>(name) { readsRepositoryFiles() } }
+
+// RepositoryReleaseIntegrationTest builds a copy of this repository's own build files, so a change to one, or a new
+// module's script, reruns the set.
+tasks.named<Test>("integrationTest") {
+    inputs.files(
+        "../settings.gradle.kts", "../build.gradle.kts", "../gradle.properties",
+        fileTree("..") { include("*/build.gradle.kts") },
+    ).withPropertyName("repositoryBuildFiles").withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories()
+}
 //endregion
```

A new module's script reruns the set, and a folder without one does not.

### `prose`

`CONTRIBUTING.md` ([8.2](#82-the-contributors-guide)), the marks on the older documents
([8.3](#83-marks-on-the-older-documents)) and the changelog:

```diff
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -10,2 +10,9 @@
 
+### Changed
+
+- The framework's latest release now builds, checks and publishes the framework's own modules `build-base`,
+  `build-jvm-library`, `build-publishing` and `build-catalog`, as it already builds `test-harness` and
+  `acceptance-tests`. `build-logic` keeps `markers-core` and what no release gives a Gradle plugin module. The published
+  files stay the same but for a comment in the style sheet of their API references (#79, #56).
+
 ## [1.2.0] - 2026-12-29
```

### What does not change

The sources of the published plugins, both catalog files, the workflows, `README.md`, `markers-core`'s changelog, the
versions (`gradle.properties:6`, `:10`), and the conventions for `markers-core` and `markers-core-commoncheck` other
than those named.

## 7. Settings carried over

For the four modules.

| Setting | Today | With this change |
|---|---|---|
| JDK 21 toolchain | `plugin-module`, `kotlin-jvm` | The release's base plugin |
| Java 17: class files, `-Xjdk-release`, `org.gradle.jvm.version` (plugin modules) | `plugin-module` | `javaFloor` |
| Java level of the catalog module's tests | The toolchain's 21 | `javaFloor`, 17: the harness's variants are Java 17 |
| Kotlin language and API version 2.4 (plugin modules) | `plugin-module` | `kotlinFloor = "2.4.0"`, which `verifyKotlinFloor` also holds |
| API version 2.4 of the catalog module's tests | `kotlin { compilerOptions { } }` | `kotlinApiVersion` |
| Explicit API mode | `plugin-module` | The release; the catalog module gets it too and has no main source |
| `-Xsam-conversions=class` | `plugin-module` | `plugin-module` |
| Standard library of a plugin module | `compileOnly`, embedded version | Unchanged |
| Standard library of the catalog module | `kotlin-jvm` | `implementation(kotlin("stdlib"))` in the script. `kotlin-test-junit5` brings it too, so the module builds without the line, and `PublishedModuleScriptsGatingTest` holds it |
| API check and the opt-in marker | `plugin-module` | The release, with `experimentalMarker`; the catalog module gets an empty dump |
| detekt's configuration | The file `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml` of the tree | The one the release ships. A change to the file reaches these modules with the release that holds it |
| detekt per compilation on `check` | `plugin-module` | The release; the catalog module's tests are analysed now |
| Set tasks, named sets fail without a test, `test` narrowed or skipped | `test-sets` | The release's seven tasks and `declareTestSets` |
| JUnit, `kotlin-test`, the launcher | The tree's catalogs | The release's versions |
| logback at the tests' run time | None | Added by the release, left out in each script |
| POM name | `mavenPublishing` | The project's name, the same text |
| POM description and inception year | Script and `organizationDefaults()` | `spartanBuild.pom` |
| POM address, licence, developer, SCM; coordinates | `publication` | The publishing plugin's defaults and `repository.url` |
| Upload releases nothing, release waits for validation, signing | `publication` | The publishing plugin |
| Guard against a releasing upload | `build-logic`'s | The publishing plugin's |
| Sources jar, Dokka javadoc jar | `publication` | The publishing plugin |
| Dokka theme, logo, footer | `themeDokka()` | The plugin's defaults, `docs/dokka/styles` and `docs/brand`, and `apiDocs.footer` |
| Dokka source links to `main` | `themeDokka()` | `repository.url` and `sourceRef` |
| `test` repository; unsigned when published there alone | `publication` | `test-repository` |
| Published-output checks; Dokka and every POM on `check` | None | The release's, on `check` |
| Nested-build lock, TestKit properties and timeout | `nested-build-tests` | Unchanged |
| `SONATYPE_CLOSE_TIMEOUT_SECONDS` | `gradle.properties` | Unchanged |

## 8. Documentation impact

### 8.1 What moves

- **Level 1:** the KDoc and line comments of [section 6](#6-file-by-file-changes): the new function, convention, copier
  and constants; the headers and comments of the scripts and conventions; the class KDoc of each changed test.
- **Level 2:** no declaration of the published API changes. The reference differs in a comment of its style sheet.
- **Level 3:** `CONTRIBUTING.md`, the root `CHANGELOG.md` and the older plan documents. `README.md` needs no change:
  nothing a library writes or receives changes.
- **Level 4:** the boards ([8.4](#84-the-boards)).

### 8.2 The contributors' guide

One section says what every module on the release has, and each kind's section names only its own. Repeating it in each
kind's section is the other arrangement, which states the same rule in three places.

````diff
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -26,4 +26,4 @@
 | `./gradlew dokkaGeneratePublicationHtml` | the API reference, aggregated at the root; not part of `check` |
-| `./gradlew apiDump` | writes the public API of each plugin module and of `markers-core` into its `api/` directory; a change to the API comes with its new dump. It also writes the empty dump of `acceptance-tests`, which has no main source |
-| `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it. `test-harness` and `acceptance-tests` have a task for every set, and one they do not name passes without a test |
+| `./gradlew apiDump` | writes the public API of each plugin module and of `markers-core` into its `api/` directory; a change to the API comes with its new dump. It also writes the empty dumps of `acceptance-tests` and `build-catalog`, which have no main source |
+| `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it. A module the latest release builds has a task for every set, and one it does not declare passes without a test |
 | `./gradlew integrationTest e2eTest nonfunctionalTest` | the sets that start nested builds, in each module that declares one; the root `integrationTest` and `nonfunctionalTest` also run `build-logic`'s sets of those names; not on `check`; the first run downloads about 1.5 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes about half an hour on a fast connection |
@@ -31,3 +31,3 @@
 | `./gradlew :acceptance-tests:gatingTest` | the acceptance module's gating tests, which its `check` and `build` run |
-| `./gradlew :build-catalog:check` | the catalog module's gating tests, with the generation of the catalog, its POM and its module metadata they read |
+| `./gradlew :build-catalog:check` | the catalog module's gating tests, with the generation of the catalog, its POM and its module metadata they read, and what the release checks, including detekt over the tests, the empty API dump and the versions the catalog names |
 | `./gradlew :markers-core:check` | the markers' API check, detekt and their gating and component tests, with the generation of the POMs and module metadata they read |
@@ -137,4 +137,4 @@
 accessibility and the check that it loads no code or style from another origin, are off `check` and run under the root's
-`integrationTest` and `nonfunctionalTest`. Its conventions build every module but `test-harness` and `acceptance-tests`,
-which take the nested-build convention alone from it
+`integrationTest` and `nonfunctionalTest`. Its conventions build `markers-core` and `markers-core-commoncheck`. Every
+other module is built by the framework's latest release, and takes from `build-logic` only what no release gives
 ([The modules the latest release builds](#the-modules-the-latest-release-builds)). Each convention is a separate
@@ -144,4 +144,3 @@
 |---|---|---|
-| `buildframework.kotlin-jvm` | the catalog module, for its tests alone | the Kotlin JVM plugin, the JDK 21 toolchain, the standard library on `implementation` |
-| `buildframework.plugin-module` | a Gradle plugin module | `java-gradle-plugin` and the Kotlin JVM plugin, language and API version 2.4, Java 17 bytecode, explicit API mode, the binary-compatibility validator, which leaves out what the framework's opt-in marker marks, detekt, the standard library as `compileOnly` |
+| `buildframework.plugin-module` | a Gradle plugin module, after the plugins of the release | the standard library as `compileOnly`, at the version Gradle embeds, and the compiler option `-Xsam-conversions=class` |
 | `buildframework.multiplatform-library` | a Kotlin Multiplatform library | the Kotlin Multiplatform plugin with the JVM target, the JDK 21 toolchain, explicit API mode, language and API version 2.3, Java 11 bytecode and `org.gradle.jvm.version` 11 on the published variants, the markers' standard library 2.3.0 as `api`, the binary-compatibility validator, detekt |
@@ -149,5 +148,6 @@
 | `buildframework.common-check` | a `<library>-commoncheck` module | the Kotlin Multiplatform plugin with a JavaScript target that compiles `<library>/src/commonMain/kotlin` and runs nothing, the guard `verifySharedSources` before the compilation, the compilation on `check` |
-| `buildframework.test-sets` | any module with tests but `test-harness` and `acceptance-tests`, after the convention or plugin of its kind | the `testSets` extension, one `Test` task per declared set over the kind's test source set (`test` with `java`, `jvmTest` on a multiplatform module, which also gets a `test` task that runs `jvmTest`), the selection on that source set's test task, the JUnit dependencies; it applies neither `java` nor a Kotlin plugin |
+| `buildframework.test-sets` | `markers-core`, after the convention of its kind | the `testSets` extension, one `Test` task per declared set over the kind's test source set (`test` with `java`, `jvmTest` on a multiplatform module, which also gets a `test` task that runs `jvmTest`), the selection on that source set's test task, the JUnit dependencies; it applies neither `java` nor a Kotlin plugin |
 | `buildframework.nested-build-tests` | a module with a set that starts nested builds | the single-permit lock, the two TestKit system properties and the timeout on `integrationTest`, `e2eTest` and `nonfunctionalTest` |
-| `buildframework.publication` | a published module | the publishing plugin with every choice explicit, signing, the POM, Dokka with the organization's theme on a Gradle plugin module and on a multiplatform library, whose root POM depends on its JVM artifact, the `test` repository; a build that publishes only to the `test` repository signs nothing, at any version, whatever key the machine holds (#32); an upload to Maven Central releases nothing, whatever Gradle property is set (#36); a build that releases another module and only uploads this one fails before any task runs (#57) |
+| `buildframework.publication` | a published module that no release builds, `markers-core` | the publishing plugin with every choice explicit, signing, the POM, Dokka with the organization's theme on a multiplatform library, whose root POM depends on its JVM artifact; an upload to Maven Central releases nothing, whatever Gradle property is set (#36); a build that releases another module and only uploads this one fails before any task runs (#57) |
+| `buildframework.test-repository` | every published module, after the plugin or convention that publishes it | the `test` repository at the module's `build/test-repo`, emptied before each publication to it; a build that publishes the module only there signs nothing, at any version, whatever key the machine holds (#32) |
 
@@ -155,3 +155,3 @@
 
-A module that applies `buildframework.test-sets` declares its test sets in its script:
+`markers-core` applies `buildframework.test-sets` and declares its test sets in its script:
 
@@ -163,30 +163,55 @@
 
+A module the latest release builds has the release's set tasks, and names its sets with `declareTestSets`, which is on a
+script's class path once the script applies a convention of `build-logic`:
+
+```kotlin
+import com.spartanlabs.buildlogic.TestSet
+import com.spartanlabs.buildlogic.declareTestSets
+
+declareTestSets(TestSet.COMPONENT, TestSet.INTEGRATION)
+```
+
+A set named there fails when it selects no test, and `test` runs the named sets that start no nested build.
+
 ## The modules the latest release builds
 
-`test-harness` and `acceptance-tests`, which are never published, are built by the framework's latest release as Maven
-Central serves it, and not by the plugins beside them in this repository. They apply the framework as the README tells a
-library to: the root settings import the released catalog as `spartan`, the root script requests the JVM library plugin
-with `apply false`, and each of the two applies `alias(spartan.plugins.build.jvm.library)`. After it each applies
-`buildframework.nested-build-tests`, the one convention it takes from `build-logic`.
+`build-base`, `build-jvm-library`, `build-publishing`, `build-catalog`, `test-harness` and `acceptance-tests` are built
+by the framework's latest release as Maven Central serves it, and not by the plugins beside them in this repository.
+They apply the framework as the README tells a library to: the root settings import the released catalog as `spartan`,
+the root script requests the JVM library and publishing plugins with `apply false`, and each module applies what it needs
+by alias. From `build-logic` each takes only what no release gives:
+
+| Module | From the release | From `build-logic` |
+|---|---|---|
+| `build-base`, `build-jvm-library`, `build-publishing` | the JVM library and publishing plugins | `buildframework.plugin-module`, `buildframework.nested-build-tests`, `buildframework.test-repository` |
+| `build-catalog` | the JVM library and publishing plugins | `buildframework.test-repository` |
+| `test-harness`, `acceptance-tests` | the JVM library plugin | `buildframework.nested-build-tests` |
 
 - **The release is named in one place**, the version of the catalog that `settings.gradle.kts` imports. Once Maven
-  Central serves the next release, that version moves in a change of its own, opened by Dependabot or by hand:
+  Central serves the next release, that version moves in a change of its own, opened by Dependabot or by hand, or, where
+  a change needs what the release holds, in a commit of its own ahead of the rest of that change.
   `.github/dependabot.yml` lets Dependabot move this version and no other. What the release newly reports or needs, such
-  as a finding, a dump to write again or a setting, is added to that change by hand. A release that breaks this build
-  fails the change's checks and is not taken up. One found faulty later is undone by setting the version back.
+  as a finding, a dump to write again or a setting, is added with the move by hand. A release that breaks this build
+  fails the change's checks and is not taken up. One found faulty later is undone by setting the version back, to
+  `1.1.0` at the lowest: the scripts need the two kinds of module and `kotlinFloor`, which that release brought.
 - **A step that adds, changes or drops the letter** at the end of the version is made by hand: Dependabot offers none
   from `1.0.0` to `1.0.0a`, or from `1.0.0a` to `1.0.0b` or `1.0.1`.
-- **A change to a plugin module reaches the two modules with the release that holds it**, and not before.
-- **Each tool that plugin brings loads once for the whole build.** Gradle loads the copy the root script's `plugins { }`
+- **A change to a plugin module reaches this build with the release that holds it**, and not before. So each release is
+  built, checked and published by the one before it.
+- **Each tool those plugins bring loads once for the whole build.** Gradle loads the copy the root script's `plugins { }`
   block asks for, gives it to every module and hides the one `build-logic` brings. So the root script also names each of
-  them, the Kotlin plugin, detekt and the validator, from `gradle/libs.versions.toml`, and Gradle takes the newer of the
-  two versions: a tool moved in that file moves for every module at once. A version below the release's has no effect
-  there, and a tool that a later release adds gets its line in the block.
-- **What their sources do not meet is switched off in their scripts**: detekt in both, and in `test-harness` explicit
-  API mode and the API dump as well. `acceptance-tests` keeps those two on. It has no main source, so its dump is empty,
-  and it is committed because `apiCheck` fails without it.
-- **Their test sets** are named in the script's `testSets`. The plugin registers a task for every set, lets one without
-  tests pass, and runs all of them under `test`. The two statements below that value make a named set fail when it
-  selects no test, and keep the sets that start nested builds out of `test`. A module that gains or loses a set changes
-  that value and the list in its `TestSetsGatingTest`, which fails until both match the set folders.
+  them, the Kotlin plugin, detekt, the validator, Dokka and the Maven publish plugin, from `gradle/libs.versions.toml`,
+  and Gradle takes the newer of the two versions: a tool moved in that file moves for every module at once. A version
+  below the release's has no effect there, and a tool that a later release adds gets its line in the block.
+- **The values the four published modules share** are constants of `RepositoryBuild`, such as the two floors and the
+  repository's address. Each script states them in `spartanBuild`, since `build-logic` takes nothing from a release and
+  cannot compile that block, and a gating test of `build-logic` holds the four scripts to them.
+- **The four published modules meet every convention** of the release. `build-jvm-library` has no public API and
+  `build-catalog` no main source, so their dumps are empty, and they are committed because `apiCheck` fails without them.
+- **What a test module's sources do not meet is switched off in its script**: detekt in both, and in `test-harness`
+  explicit API mode and the API dump as well. `acceptance-tests` keeps those two on. It has no main source, so its dump
+  is empty, and it is committed for the same reason.
+- **Each module's test sets** are named by one call of `declareTestSets`. The release's plugin registers a task for every
+  set and lets one without tests pass. A module that gains or loses a set changes that call and the list in its
+  `TestSetsGatingTest`, which fails until both match the set folders.
 
@@ -194,6 +219,7 @@
 
-A module that holds a plugin of the framework applies `buildframework.plugin-module`, `buildframework.test-sets`,
-`buildframework.nested-build-tests` and `buildframework.publication`, declares its plugin in `gradlePlugin`, and sets
-the name and the description of its POM. `build-base/build.gradle.kts`, `build-jvm-library/build.gradle.kts` and
-`build-publishing/build.gradle.kts` are the examples.
+A module that holds a plugin of the framework applies `java-gradle-plugin`, the release's JVM library and publishing
+plugins and, after them, `buildframework.plugin-module`, `buildframework.nested-build-tests` and
+`buildframework.test-repository`. It states its settings in `spartanBuild`, names its test sets with `declareTestSets`,
+declares its plugin in `gradlePlugin` and leaves logback out of its tests' run time. `build-base/build.gradle.kts`,
+`build-jvm-library/build.gradle.kts` and `build-publishing/build.gradle.kts` are the examples.
 
@@ -226,2 +252,4 @@
 - **detekt analyses its tests too**, at the default rule set's 120 characters a line.
+- **Its two floors** are promises. The classes are Java 17, since Gradle 9 runs on it, and Kotlin 2.4.0, the one Gradle
+  9.7.1 embeds, reads them. `check` holds both.
 
@@ -229,5 +257,5 @@
 
-`build-catalog` publishes the framework's version catalog. It applies `version-catalog`, `buildframework.kotlin-jvm`,
-`buildframework.test-sets` and `buildframework.publication`, and no nested-build convention. The Kotlin plugin is there
-for its tests alone: the module has no main source and no API reference.
+`build-catalog` publishes the framework's version catalog. It applies `version-catalog`, the release's JVM library and
+publishing plugins and `buildframework.test-repository`, and no nested-build convention. The JVM library plugin is there
+for its tests alone: the module has no main source, publishes no jar and has no API reference.
 
@@ -244,3 +272,4 @@
 `buildframework.markers-line`, `buildframework.multiplatform-library`, `buildframework.test-sets`,
-`buildframework.nested-build-tests` and `buildframework.publication`, and sets the name and the description of its POM.
+`buildframework.nested-build-tests`, `buildframework.publication` and `buildframework.test-repository`, and sets the name
+and the description of its POM.
 
@@ -292,5 +321,5 @@
   slf4j binds, before any test runs. Set on a `Test` task, the property also reaches the copies of slf4j in Gradle's
-  test worker and in the Tooling API, which cannot load logback and print an error, and every nested build. A module on
-  the framework's JVM library plugin has logback at run time already: it names it in the same way, or leaves it out of
-  `testRuntimeClasspath`, as `acceptance-tests` does.
+  test worker and in the Tooling API, which cannot load logback and print an error, and every nested build. A module the
+  latest release builds has logback at run time already: it names it in the same way, as `test-harness` does, or leaves
+  it out of `testRuntimeClasspath`, as every other one here does.
 - The harness is compiled for Java 17, the level of a plugin module, so that a plugin module's tests can depend on it: a
@@ -322,4 +351,5 @@
   `ReadmeLibrary`.
-- **A new module of the framework line** is added to the script's list of four, `frameworkModules`, and to
-  `AcceptanceRepositories.MODULES`.
+- **A new module of the framework line** is added to the script's list, `frameworkModules`, to
+  `AcceptanceRepositories.MODULES`, to the modules that `test-harness`'s `RepositoryReleaseIntegrationTest` names, and,
+  with its script, to `build-logic`'s `PublishedModuleScriptsGatingTest`.
 - **Its gating tests** run on `check` and start no nested build.
@@ -389,3 +419,4 @@
   `gradle.properties`.
-- **After a framework release**, this repository's own build moves to it in a change of its own
+- **After a framework release**, this repository's own build moves to it, in a change of its own or, where a change needs
+  what the release holds, in a commit of its own ahead of the rest
   ([The modules the latest release builds](#the-modules-the-latest-release-builds)).
````

### 8.3 Marks on the older documents

Each place gets its mark and no other edit, once the change is built. `<date>` is the day the mark is written. A
**callout** stands under the text it corrects, with that text's indentation; a **row** takes its text at the end of its
last cell, after a full stop, unless its line below names another cell. Where a mark links `[i56]` or `[i79]` and the
file has no such link reference, its list gets it, as at the end of this plan. Landed unit plans get no mark. Paths are
under `docs/plans/`.

**`65-roadmap-after-1-0-0/architecture.md`**

- A callout under the table of the conventions (`:542-550`):

  ```markdown
  > **Corrected <date> (#79 as built):** `buildframework.kotlin-jvm` is gone, `buildframework.plugin-module` holds the two
  > statements of its row, and `buildframework.publication` holds the multiplatform kind, Maven Central, signing, the POM
  > and the guard. The `test` repository and its signing rule are a convention of their own,
  > `buildframework.test-repository`, and a module on the release names its test sets with `declareTestSets`. The
  > published files differ from the convention's in one way, a comment in the style sheet that the API references carry.
  > See [`../79-self-publication/plan.md`](../79-self-publication/plan.md#93-the-published-files-and-the-api-reference-compared),
  > section 9.3.
  ```

- A callout under the paragraph "**What names the release.**" (`:596`), after [#23][i23]'s:

  ```markdown
  > **Corrected <date> (#79 as built):** a later move of the version is a change of its own, or, where a change needs what
  > the release holds, a commit of its own ahead of the rest of that change
  > ([`../79-self-publication/plan.md`](../79-self-publication/plan.md#51-what-names-the-release), section 5.1).
  ```

- A callout under "**One upload, two guards.**" (`:637`):

  ```markdown
  > **Corrected <date> (#79 as built):** the test is `RepositoryReleaseIntegrationTest`, in the integration set of
  > `test-harness`: three dry runs on a copy of this repository's build files.
  ```

- A callout under the table of "**When the release that builds this repository is at fault.**" (`:645-653`):

  ```markdown
  > **Corrected <date> (#79 as built):** 5b's change has several parts, and the one to revert is `four-modules`, which
  > holds the scripts and the convention's two kinds. What goes back with it, and what stays, is in
  > [`../79-self-publication/plan.md`](../79-self-publication/plan.md#510-when-a-release-is-at-fault), section 5.10.
  ```

- The rows of [#56][i56] (`:151`, `:1093`): `**Closed** by [#79][i79]`.
- The unit's row in section 10.1 (`:1012`): the cell `New` becomes `[#79][i79], landed`, as in the rows of units 1 and 2.

A10 and A11 stay open.

**`65-roadmap-after-1-0-0/consequences.md`**

- `:105` (row, at the end of its third cell, "Its place"): `[#56][i56] is **closed** by [#79][i79]`.
- `:155` (callout under "**To close:**"): `> **Closed <date> (#79 as built):** [#56][i56] is closed by [#79][i79].`
- `:167` (row): `**Closed** by [#79][i79]`.
- `:216`, the row of A10, stays.

**`1-jvm-build-framework/architecture.md`**

- Under [#23][i23]'s callout at `:81-84`:

  ```markdown
  > **Corrected <date> (#79 as built):** the latest release also builds `build-base`, `build-jvm-library`,
  > `build-publishing` and `build-catalog`. `build-logic` still builds `markers-core` and `markers-core-commoncheck`.
  ```

- Under [#23][i23]'s callout at `:401-404`:

  ```markdown
  > **Corrected <date> (#79 as built):** the release's plugins configure and publish the four modules of the framework line
  > too. This part configures the markers' modules, and gives the modules on the release the plugin-module, nested-build
  > and test-repository conventions.
  ```

**The units under `1-jvm-build-framework/`**

| File and line | Mark |
|---|---|
| `3-repository-build/consequences.md:130` (row) | `**Closed** by [#79][i79]: the publishing plugin refuses such a module` |
| `3-repository-build/consequences.md:170` (callout under the bullet) | `` > **Closed <date> (#79 as built):** the publishing plugin publishes the plugin modules, and `GradlePluginModuleComponentTest` compares a marker's POM entries. `` |
| `10-published-version-catalog/consequences.md:196-204` (callout) | `> **Closed <date> (#79 as built):** the convention's branch is gone, and the publishing plugin refuses such a module with a reason ([#56][i56]).` |
| `9-published-output-checks/consequences.md:128` and `:224` (callouts) | `> **Corrected <date> (#79 as built):** the latest release checks and publishes the framework line's four modules, so the framework's own releases of that line run the checks.` |
| `14-first-release/consequences.md:155-156` (callout) | `> **Closed <date> (#79 as built):** [#56][i56] ends with the convention's plugin-module branch.` |
| `14-first-release/consequences.md:185` (row) | `Since [#79][i79] the framework's releases of its own line run the checks` |
| `12-acceptance-tests/consequences.md:209-215` (callout) | `> **Corrected <date> (#79 as built):** the framework's publishing plugin configures the javadoc jar now. The gap stays: it is a file of the publication, and no variant.` |
| `11-markers/consequences.md:36-41` (callout) | `` > **Corrected <date> (#79 as built):** the rule is `buildframework.test-repository`'s, which all five modules apply. `` |
| `11-markers/consequences.md:265-268` (callout) | `` > **Corrected <date> (#79 as built):** the multiplatform library sample applies `buildframework.test-sets` and declares a set, so `IsolatedProjectsNonFunctionalTest` configures the convention with isolated projects; it runs no set task. The Kotlin module sample applies `buildframework.nested-build-tests` and names its sets with `declareTestSets`; neither has an automated isolated-projects case. `` |
| `8-publishing-plugin/consequences.md:115` (callout) | `` > **Corrected <date> (#79 as built):** the latest release publishes the four modules of the framework line. The convention publishes `markers-core` alone. `` |
| `7-jvm-library-plugin/consequences.md:91` (callout) | `` > **Corrected <date> (#79 as built):** the latest release's JVM library plugin compiles the plugin modules. `buildframework.plugin-module` adds the `compileOnly` standard library and `-Xsam-conversions=class` alone. `` |
| `6-base-plugin/consequences.md:74` (callout) | `` > **Corrected <date> (#79 as built):** the plugin modules and the catalog take their set tasks from the release and name them with `declareTestSets`. `buildframework.test-sets` serves `markers-core` alone. `` |

**`23-self-hosting/consequences.md`**

| Line | Mark |
|---|---|
| `:61`, `:62` (rows) | `**Met** by [#79][i79]` |
| `:76-78` (callout) | `> **Met <date> (#79 as built):** the release builds the four modules.` |
| `:137` (row) | `` **Closed** by [#79][i79], which moves the version to `1.2.0` by hand. What Dependabot opens is still to be seen `` |
| `:139` (row) | `` **Closed** by [#79][i79]: `declareTestSets` `` |
| `:150` (callout) | `> **Corrected <date> (#79 as built):** this now holds for the six modules on the release.` |
| `:162-164` (callout) | `` > **Closed in part <date> (#79 as built):** `KotlinModuleConventionsIntegrationTest` shows that a named set without a test fails. The gating tests still read the scripts as text. `` |
| `:179`, assumption 3 (row) | `` **Since [#79][i79] (<date>):** settled for `1.2.0`; open again with each later release `` |

`:134`, `:138`, `:156` and [#74][i74] stay open.

**The other landed units**

| File and line | Mark |
|---|---|
| `78-plugin-and-catalog-modules/consequences.md:74` (row) | `**Met** by [#79][i79]` |
| `78-…:87-88` (callout) | `` > **Met <date> (#79 as built):** release `1.2.0` builds, checks and publishes the four modules. `` |
| `78-…:105-106` (callout) | `> **Met <date> (#79 as built):** the publishing plugin publishes this repository's three plugin modules and its catalog, and the release process's file check accepts their files.` |
| `78-…:114-115` (callout) | `> **Closed <date> (#79 as built):** [#56][i56] ends with the convention's plugin-module branch.` |
| `78-…:134` (row) | `**Closed** by [#79][i79]` |
| `78-…:145` (row) | `` **Closed** by [#79][i79], which moves the settings to `1.2.0` `` |
| `68-kotlin-consumer-floor/consequences.md:81` (row) | `**Met** by [#79][i79]` |
| `68-…:150` (row) | `` **Closed** by [#79][i79], which moves the settings to `1.2.0` `` |
| `69-test-fixtures/consequences.md:159`, `:177` (rows) | `` **Closed** by [#79][i79], which moves the settings to `1.2.0` `` |

The mark at `78-…:105-106` rests on the rehearsal of
[9.3](#93-the-published-files-and-the-api-reference-compared), run before it is written.

### 8.4 The boards

The state boards under `docs/dashboards/` that name the conventions (the overview and `repository-build`, among them)
and the work boards under `docs/plans/` change with commits of their own once the change is built, never by an edit of
this change.

## 9. Test plan

### 9.1 The tests

Paths: `BL` is `build-logic/src/test/kotlin/com/spartanlabs/testing/`, `TH` is
`test-harness/src/test/kotlin/com/spartanlabs/testing/`.

**New or rewritten**

| Set | Class and path | What it locks down |
|---|---|---|
| component | `DeclaredTestSetsComponentTest`, `BL/component/buildlogic/` | On `Test` tasks the test registers as stand-ins, in a project with `java`: a named set's task fails without a test; an unnamed one is untouched; `test` selects the named sets that start no nested build and is skipped where there is none; a set named twice counts once; a missing task is an `UnknownTaskException` |
| component | `TestRepositoryConventionComponentTest`, `BL/component/buildlogic/` | The repository in `build/test-repo`; `deleteTestRepository` before every publish task to it and before no other; the condition on every `Sign` task, also one registered later; satisfied without a task graph; the convention fails without the `publishing` extension |
| gating | `PublishedModuleScriptsGatingTest`, `BL/gating/buildlogic/` | The `plugins` block of each of the four scripts, line by line ([5.3](#53-the-three-plugin-modules), [5.4](#54-the-catalog-module)); the whole lines of their `spartanBuild` values; the catalog script's line `implementation(kotlin("stdlib"))`; the logback line in each; the constants' literal values (Java 17, `2.4.0`, `main`, `2026`, the marker, the address, the footer) |
| component | `PluginModuleConventionComponentTest`, `BL/component/buildlogic/`, rewritten | With `java-gradle-plugin` and the Kotlin JVM plugin applied: the standard library is `compileOnly` at the embedded version and nowhere else; the option is on every Kotlin compilation; the convention applies no plugin |
| component | `RepositoryBuildFilesComponentTest`, `TH/component/buildlogic/` | Modelled on `BuildLogicSourceComponentTest`: exactly these files, with the properties in that order; a second call replaces them; no repository directory, a missing root file and a missing `build-logic` each give their exception; the log events, of which a failure in `BuildLogicSource`'s part gives two, one of each object |
| integration | `RepositoryReleaseIntegrationTest`, `TH/integration/buildlogic/` | The three runs of [5.8](#58-two-version-lines-in-one-build), and that a refused build runs no task |

The scripts have a standing test because `sourceRef`, `inceptionYear`, the `buildframework.plugin-module` line, the
catalog module's standard library and the logback line can be lost without a failure in any other class. A plugin
module's own `check` also passes without its `kotlinFloor`, and with a higher `javaFloor`: the end-to-end set of
`acceptance-tests`, off `check`, then fails. The test's helper `pluginLines` moves from
`RootBuildFilesGatingTest.kt:56` to `BL/support/buildlogic/RepositoryFiles.kt` as
`internal fun pluginLines(path: String): List<String>`.

**The 42 tests of `build-logic` that meet this change**

| Class | Tests | What becomes of it |
|---|---|---|
| `gating/…/ConventionIdsGatingTest` | 1 | Eight ids: `kotlin-jvm` out, `test-repository` in |
| `gating/…/ConventionsApplyGatingTest` | 3 | The plugin-module shape is rebuilt on plugins `build-logic` carries: `java-gradle-plugin`, the Kotlin JVM plugin and the Maven publish base plugin, then `plugin-module`, `nested-build-tests` and `test-repository`, with one mark of each (the `compileOnly` standard library, a TestKit property on an `integrationTest` the test registers, `publishAllPublicationsToTestRepository`). That `integrationTest` lets a run without a test pass until `declareTestSets(TestSet.INTEGRATION)` names it, and then fails without one. The shapes of an unpublished Kotlin module and of a catalog go; KDoc `:38-44` |
| `component/…/KotlinJvmConventionComponentTest` | 4 | Goes with the convention |
| `component/…/MultiplatformPublicationComponentTest` | 2 | Gets the new convention. Its test of Dokka's theme in a subproject also reads the footer, `&copy; 2026 Spartan Laboratories` |
| `component/…/PluginModuleConventionComponentTest` | 11 | Rewritten as above |
| `component/…/PublicationConventionComponentTest` | 20 | The regions on the catalog (`:110-184`), the plugin kind (`:220-255`) and Dokka (`:257-402`) go. Those on the release (`:186-218`) and on signing at a snapshot and at a release version (`:121-132`) move to a multiplatform module: `buildframework.multiplatform-library`, then `buildframework.publication`, evaluated where a `Sign` task is read, with the publish task `publishKotlinMultiplatformPublicationToMavenCentralRepository`. `a Kotlin module with neither kind plugin …` (`:395`) stays. New: `a Gradle plugin module gets no Dokka and no javadoc jar, with Kotlin or without`, which is [#56][i56]'s end. Gradle itself still makes the publications `pluginMaven` and the marker's in such a module, so the test does not claim that it has none. The class KDoc is rewritten |
| `gating/…/RootBuildFilesGatingTest` | 1 | `:226` pins the new block; renamed `the root script loads the release's two plugins with the tools they carry and applies none of them`; class KDoc |

**Other changed tests**

| Set | Class | Change |
|---|---|---|
| gating | The `TestSetsGatingTest` of the six modules | Read `declareTestSets(`; the two test modules' lose their second method |
| gating | `HarnessModuleGatingTest`, `AcceptanceModuleGatingTest` | Bar `buildframework.test-repository` |
| gating | `markers-core`'s `MarkersPublicationGatingTest` (`src/jvmTest/`) | Lists the new convention |
| gating | `CatalogAliasesGatingTest`, `CatalogPublicationGatingTest` | Lines wrapped |
| deterministic | `TH/…/ConventionSamplesDeterministicTest` | The samples' files: the Kotlin sample without the resolution report, the plugin sample without placeholders, the two multiplatform modules, the multiplatform library with its two test classes; `settings` imports `spartan` only when given a version |
| deterministic | `BL/…/SigningDecisionDeterministicTest` | KDoc |
| integration | `TH/…/KotlinModuleConventionsIntegrationTest` | On the release. The two classpath-report methods go. New: a second build runs `e2eTest` through `run` and it fails with "No tests found for given includes: [com.spartanlabs.testing.e2e.*]". KDoc |
| integration | `TH/…/PluginModuleConventionsIntegrationTest`, `MultiModulePublicationSigningIntegrationTest` | As [section 6](#6-file-by-file-changes) says |
| integration | `TH/…/MultiplatformLibraryConventionsIntegrationTest` | Its sample gets `buildframework.test-repository` and `buildframework.test-sets`. New, on a run of `test` and `componentTest`: `test runs the declared component set alone, through jvmTest` and `componentTest runs its own package alone` ([`declared-sets`](#declared-sets)). KDoc |
| nonfunctional | `TH/…/ConfigurationCacheNonFunctionalTest`, `IsolatedProjectsNonFunctionalTest` | The new samples, task names and KDoc. In the first, both runs of the multiplatform library also run `test` and `componentTest` |
| e2e | `PluginModuleFilesEndToEndTest` | KDoc |

**Where each claim of the tests that go is held.** What the release does for the four modules is held by the tests of
its plugins, whose sources are in this repository, and by those that read the four modules' files:

| Claim | Where it is held |
|---|---|
| A plugin module's files, markers and POM | `GradlePluginPublicationIntegrationTest` (`:108`, `:115`, `:131`, `:162`), `GradlePluginModuleComponentTest` (`:94-317`; the markers' POM entries `:164`, `:244`), `ModuleKindComponentTest` (`:61`, `:102`), each module's `PublishedPluginGatingTest` |
| The four modules' own published files, read from their `test` repositories | `acceptance-tests`: `PluginModuleFilesEndToEndTest`, `MarkerArtifactsEndToEndTest`, `PublishedCatalogEndToEndTest`; also `GradlePluginReleaseEndToEndTest`, `VersionCatalogReleaseEndToEndTest` |
| The catalog | `ModuleKindComponentTest` (`:67`), `VersionCatalogModuleComponentTest` (`:105-286`), `VersionCatalogPublicationIntegrationTest` (`:95-154`), `CatalogPublicationGatingTest`; the standard library its script declares: `PublishedModuleScriptsGatingTest` |
| Dokka with its theme and footer, POM, signing and guard, as the publishing plugin makes them | `ApiDocsComponentTest`, `ApiDocsIntegrationTest`; `PomComponentTest`; `PublicationComponentTest`, `SigningIntegrationTest`; `ReleaseIntegrationTest` and both classes on uploads without a release |
| Compiler, explicit API, validation, standard library, test dependencies | `CompilerSettingsComponentTest`, `ApiValidationComponentTest`, `KotlinStandardLibraryComponentTest`, `TestSourceSetComponentTest` of `build-jvm-library` |
| Toolchain, detekt, set tasks | `TargetSeamComponentTest`, `DetektConventionComponentTest` of `build-base` |

What stays in `build-logic` is code of its own, which no test of the plugins runs. Its tests, and nested builds of the
harness's samples, hold it:

| Claim | In memory | In a nested build |
|---|---|---|
| The API reference of `markers-core`: style sheet, logo and footer, a warning fails a publication, an undocumented declaration is reported, the source links, language and API version | `MultiplatformPublicationComponentTest`; the footer's text also `PublishedModuleScriptsGatingTest` | `MultiplatformLibraryConventionsIntegrationTest`: both javadoc jars hold Dokka's pages |
| The POMs of `markers-core`; a signature is required at a release version and not at a snapshot; an upload releases nothing | `MultiplatformPublicationComponentTest`, `PublicationConventionComponentTest` | `MultiplatformLibraryConventionsIntegrationTest`: the dependencies in both POMs |
| The upload guard | The decision: `UploadWithoutReleaseGatingTest`, `UploadWithoutReleaseDeterministicTest`. The tasks it looks up: `PublicationConventionComponentTest` | That the convention calls it: `RepositoryReleaseIntegrationTest`, `MultiModulePublicationReleaseIntegrationTest` |
| The `test` repository: emptied before each publication, unsigned when published to alone, signed elsewhere and in both | `TestRepositoryConventionComponentTest`, `SigningDecisionDeterministicTest` | `PluginModuleConventionsIntegrationTest`, `MultiModulePublicationSigningIntegrationTest`, `MultiplatformLibraryConventionsIntegrationTest`, `IsolatedProjectsNonFunctionalTest` |
| `declareTestSets`: each set runs its own package alone, a named set fails without a test (new as a test), `test` is skipped where every named set starts nested builds, the configuration cache | `DeclaredTestSetsComponentTest`, `ConventionsApplyGatingTest` | `KotlinModuleConventionsIntegrationTest`, `ConfigurationCacheNonFunctionalTest` |
| `buildframework.test-sets`: a set's task runs its own package alone, `test` runs the declared sets that start no nested build, JUnit and `kotlin.test` reach the tests, the configuration cache | `TestSetsConventionComponentTest`, `TestSetsMultiplatformConventionComponentTest` | `MultiplatformLibraryConventionsIntegrationTest`, `ConfigurationCacheNonFunctionalTest` |
| The TestKit properties of `buildframework.nested-build-tests` | `NestedBuildTestsConventionComponentTest`, `ConventionsApplyGatingTest` | `KotlinModuleConventionsIntegrationTest`, in the sample's own tests |
| A build that never runs `check` needs no detekt baseline file | | `MultiplatformLibraryConventionsIntegrationTest`, whose sample has none |

Two claims about `buildframework.test-sets` are held in memory alone:

- **`jvmTest` is skipped where every declared set starts nested builds.** `markers-core` declares two sets that start
  none, so it never meets the case. `KotlinModuleConventionsIntegrationTest` shows the same condition in
  `declareTestSets`.
- **Each of the four JUnit dependencies is added, at its version.** The nested build runs JUnit tests, and would run
  them without the platform's, Jupiter's or the launcher's line too: `kotlin-test-junit5` brings JUnit 5.10.1 by
  itself.

One claim goes: that Dokka takes the language version and the API version each from its own compiler option. The one
module on `themeDokka()` gets both options from one constant, so a mix-up cannot show there.

### 9.2 Runs

The tests that exercise the change (R-1025):

```bash
./gradlew build
./gradlew dokkaGeneratePublicationHtml
./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest --continue
./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest :markers-core:e2eTest --continue
./gradlew :build-logic:integrationTest --tests "*.PagesAssemblyIntegrationTest"
./gradlew :build-base:integrationTest --tests "*BuildScriptIntegrationTest" \
  :build-jvm-library:integrationTest \
  :build-publishing:integrationTest --tests "*.ReleaseIntegrationTest" --continue
```

The last command exercises the scripts' test wiring. The other nested-build tests of the plugin modules exercise
unchanged sources. Of `build-logic`'s own two sets off `check`, `PagesAssemblyIntegrationTest` reads the root script;
the other three classes read the mirror's init script and `website/`, which do not change. CI runs them all.

### 9.3 The published files and the API reference, compared

Once, at the end. The script is that of [#23][i23]'s plan, [section
9.3](../23-self-hosting/plan.md#93-the-published-files-compared), with the tree before from
`mkdir <tree before> && git archive 48a134c | tar -x -C <tree before>`. Then, for the API reference:

```bash
(cd <tree before> && ./gradlew dokkaGeneratePublicationHtml)
./gradlew dokkaGeneratePublicationHtml
diff -r <tree before>/build/dokka/html build/dokka/html
```

**Expected:** 41 files, of which exactly four differ, the javadoc jars of `build-base`, `build-publishing`,
`markers-core` and `markers-core-jvm`; unpacked, each pair differs in `styles/dokka-styles.css` alone. The API reference
has 78 pages, and only its style sheet differs. The script ends with status 1 because of the four files.

**The rehearsal**, on the same tree: `<m>:build <m>:publishToMavenLocal` for the five modules, with the `Sign` tasks
disabled by an init script and `-Dmaven.repo.local=<folder>`, then the file check of
`SpartanLaboratories/.github`'s `library-rehearse.yml:115-216` on that folder.

### 9.4 Faults put in on purpose

One at a time, and undone.

| Fault | What fails |
|---|---|
| `kotlinFloor` left out of `build-base` | The scripts' gating test; on the end-to-end set, `every class of each jar that carries Kotlin metadata carries version 2_4_0` |
| `javaFloor = 21` | The gating test; on the end-to-end set, `every class of each jar is Java 17` and the module-metadata test (seen with `build-publishing`); in `build-base` also every build of the other two plugin modules |
| `javaFloor` left out | The build, before any task: `test-harness` has no variant for Java 11 |
| `experimentalMarker` left out | `:build-base:apiCheck` |
| `buildframework.plugin-module`, `sourceRef`, `inceptionYear` or the logback line left out | The gating test alone; for the first three also the comparison of 9.3 |
| `buildframework.test-repository` left out | The gating test; `:acceptance-tests:e2eTest` does not find `publishAllPublicationsToTestRepository` in that module |
| `build-catalog` without its dump | `:build-catalog:apiCheck` |
| `refuseReleasingUpload()` taken out of `buildframework.publication` | `RepositoryReleaseIntegrationTest` and `MultiModulePublicationReleaseIntegrationTest`, both in the integration set of `test-harness`; `./gradlew build` passes |
| `implementation(kotlin("stdlib"))` left out of `build-catalog` | `PublishedModuleScriptsGatingTest` alone |
| Another text in `RepositoryBuild.DOKKA_FOOTER` | `PublishedModuleScriptsGatingTest`, `MultiplatformPublicationComponentTest` |
| The footer left out of `themeDokka()` | `MultiplatformPublicationComponentTest` alone |
| `declareTestSets` setting `isFailOnNoMatchingTests` to `false` | `DeclaredTestSetsComponentTest`, `ConventionsApplyGatingTest`; in a nested build `KotlinModuleConventionsIntegrationTest`, `a named set without a test fails` |
| A new `apply false` line taken out of the root | `RootBuildFilesGatingTest` |
| A logging backend in a module's run-time dependencies | `verifyNoLoggingBackend` |

**In `buildframework.test-sets`**, for the nested builds of [`declared-sets`](#declared-sets). `M` is
`MultiplatformLibraryConventionsIntegrationTest`, and a line without a file is one of the convention's script:

| Fault | In a nested build | In memory |
|---|---|---|
| A set's task without its package filter (`TestSetsExtension.kt:87`) | `M`, `componentTest runs its own package alone` | Both `TestSets…` component classes |
| The declared sets not selected on `jvmTest` (`TestSetsExtension.kt:98`) | `M`, `test runs the declared component set alone, through jvmTest` | Both |
| `test` without its dependency on `jvmTest` (`:55`) | The same method of `M` | `TestSetsMultiplatformConventionComponentTest` |
| `kotlin-test-junit5` not added (`:42`) | `M` and `ConfigurationCacheNonFunctionalTest`, each as a whole: the sample's test classes do not compile | Both |
| The condition on `jvmTest` reading a value of the script, such as `testSources` (`:35`) | `M` and `ConfigurationCacheNonFunctionalTest` as a whole: a build that runs `test` cannot store the configuration cache | None |
| The JUnit platform, Jupiter or the launcher not added (`:40`, `:41`, `:43`) | None | Both |

### 9.5 What only a run on GitHub shows

- CI resolving release 1.2.0 through its mirror.
- The `Release` workflow's rehearsal, which this pull request starts because a comment of `gradle.properties` changes.
- Dependabot's first proposal for the next release.

## 10. Risks and edge cases

| Risk or edge case | What answers it |
|---|---|
| The mirror lacks a fresh release, Maven Central answers 429, and Gradle says "Plugin [id: …] was not found". | The job is run once more (`CONTRIBUTING.md:86-89`). The harness's nested builds lack the repository's five tries (`gradle.properties`); that stays so, except in the copy of `RepositoryReleaseIntegrationTest`, which carries the repository's properties. |
| A setting of a script is lost without a failure. | `PublishedModuleScriptsGatingTest`. |
| `buildframework.test-sets`, left to `markers-core` alone, breaks in a real build while its in-memory tests pass. | The harness's multiplatform library sample runs its tasks, with the configuration cache on ([`declared-sets`](#declared-sets)). |
| A release in use turns out faulty. | [5.10](#510-when-a-release-is-at-fault). |
| The signing rule is security-sensitive. | Only a build whose publish tasks of a module all end in the test repository leaves signing off; its decision code does not change. |
| Two slf4j providers on a test class path. | logback is left out of `testRuntimeClasspath` in the four scripts, and the gating test holds the line. |
| `check` gains Dokka and the `verify*` tasks. | Well inside CI's 30 minutes. |
| The configuration cache and isolated projects. | Both run with the new build. |
| A change to a plugin module's sources does not reach this build. | Intended: it reaches it with the release that holds it. The modules' own tests run on the source. |

No published surface, wire format or version changes, and no other repository is touched.

## 11. Version control

The branch is `feat/issue-79-self-publication`. The units and their conventional types:

| Unit | Type |
|---|---|
| `version` | `build`, a commit of its own ahead of the rest, on which the contributors' guide rests |
| `declared-sets`, `test-repository`, `four-modules` | `build` |
| `two-lines` | `test` |
| The nested builds of `buildframework.test-sets` ([section 13](#from-the-code-at-df00001)) | `test` |
| `prose`, and this plan with the version it replaces in `superseded/` | `docs` |

`four-modules` lands whole, since its revert, with the two tests that [5.10](#510-when-a-release-is-at-fault) names, is
the way back. One pull request of type `build` closes [#79][i79] and [#56][i56]. No version moves
(`CONTRIBUTING.md:364`). Kept out: the boards' changes of [8.4](#84-the-boards), `hs_err_pid*.log` and unrelated
working-tree changes.

## 12. Interfaces with sibling units

### Expects from

| Unit | What this unit relies on |
|---|---|
| [#23][i23], `self-hosting` | The import of the released catalog as `spartan` |
| [#78][i78], `plugin-and-catalog-modules` | Both kinds of module in the publishing plugin |
| [#68][i68], `kotlin-consumer-floor` | `spartanBuild.kotlinFloor` and its check |
| [#57][i57], `own-release-guard` | `build-logic`'s guard, which still covers `markers-core` |
| The organization's release process | It recognises a plugin module with its markers and a version catalog |

### Provides to

- **[#80][i80], `markers-on-a-release`:** `buildframework.test-repository`, which works beside the released plugin; and
  `declareTestSets`, which narrows the task `test`, while a multiplatform module's selection is on `jvmTest`.
- **[#21][i21], `shared-values`, and the roadmap's unit 20:** the repeated assignments of the scripts, the root's
  `apply false` lines and `PublishedModuleScriptsGatingTest`, which changes with them.
- **[#67][i67] and [#15][i15]:** the script shape of a plugin module.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| version | The release in use | This build takes release 1.2.0 of the framework, the newest on Maven Central, in a commit of its own ahead of the rest. | work | |
| declared-sets | The test sets in one place | One function of build-logic names a module's test sets, and both test modules use it. | work | function; modules; sample |
| test-repository | The test repository | A convention of its own gives each of the five published modules the repository the tests read. | work | convention; modules; samples |
| four-modules | The four modules | The release builds, checks and publishes the four modules, and build-logic keeps what no release gives them. | work | root; conventions; scripts; tests; sample |
| two-lines | The two version lines | A test of this repository's own build shows that a release of either line beside a mere upload of the other is refused. | work | copier; test |
| prose | The guide and the records | The contributors' guide, the changelog and the older records say which modules the release builds. | work | guide; changelog; marks |
| verification | Verification | The build, the nested-build sets, the published files against today's, the release's rehearsal and faults put in on purpose show that the change does what it promises. | check | sets; files; rehearsal; faults |

What of [section 6](#6-file-by-file-changes) each stage covers, step by step:

| Stage | Steps |
|---|---|
| `version` | `settings.gradle.kts:23` |
| `declared-sets` | `function`: the function, its component test and the component set's description. `modules`: the two scripts and their `TestSetsGatingTest`. `sample`: `ConventionSamples.settings`, `kotlinModule` and the test sets of `multiplatformLibrary`, and the tests that use them |
| `test-repository` | `convention`: the convention, the publication convention's region, the KDoc, the component tests and the deterministic set's description. `modules`: the five scripts, `MarkersPublicationGatingTest` and the other gating and deterministic tests named there. `samples`: the three samples and their tests |
| `four-modules` | `root`: the root script and the comments. `conventions`: `plugin-module`, `kotlin-jvm`, `publication`, `RepositoryBuild`, `PublicationDefaults`, `build-logic`'s script. `scripts`: the four scripts, the dump, the wrapped lines. `tests`: the `TestSetsGatingTest` classes, `build-logic`'s tests, the KDoc in `acceptance-tests`. `sample`: `pluginModule` and its tests |
| `two-lines` | `copier`: `RepositoryBuildFiles` and its component test. `test`: `RepositoryReleaseIntegrationTest` and the integration task's inputs |
| `prose` | `guide`, `changelog`, `marks` |
| `verification` | `sets`: [9.2](#92-runs). `files` and `rehearsal`: [9.3](#93-the-published-files-and-the-api-reference-compared). `faults`: [9.4](#94-faults-put-in-on-purpose) |

### From the code at `df00001`

The branch has the design of this plan at `df00001`, except for what follows: the nested builds of
`buildframework.test-sets` ([`declared-sets`](#declared-sets)) and one mark. The four Kotlin files change together,
since the deterministic test names the sample's files. Their paths are under
`test-harness/src/test/kotlin/com/spartanlabs/testing/`, and the numbers in the diffs are lines of `df00001`.

- `support/buildlogic/ConventionSamples.kt`: the sample.

  ```diff
  @@ -119,6 +119,7 @@
        * at the wrong one shows: it applies `buildframework.markers-line`, `buildframework.multiplatform-library`,
  -     * `buildframework.publication` and `buildframework.test-repository`, in that order, and sets its POM's name and
  -     * description. It holds one documented interface in its shared sources, `sample.conventions.Greeter`, and the two
  -     * files the publication's Dokka theme copies from the root project directory, as placeholders. It has no JavaScript
  -     * target, so its Gradle properties need no switch for one.
  +     * `buildframework.test-sets`, `buildframework.publication` and `buildframework.test-repository`, in that order,
  +     * sets its POM's name and description, and declares the component set. It holds one documented interface in its
  +     * shared sources, `sample.conventions.Greeter`; a test class in the package of the component set and one in that of
  +     * the gating set, which it does not declare; and the two files the publication's Dokka theme copies from the root
  +     * project directory, as placeholders. It has no JavaScript target, so its Gradle properties need no switch for one.
        *
  @@ -137,2 +138,10 @@
               .withFile("src/commonMain/kotlin/sample/conventions/Greeter.kt", GREETER_API)
  +            .withFile(
  +                "src/jvmTest/kotlin/com/spartanlabs/testing/component/sample/GreeterComponentTest.kt",
  +                greeterApiTest("component", "GreeterComponentTest"),
  +            )
  +            .withFile(
  +                "src/jvmTest/kotlin/com/spartanlabs/testing/gating/sample/GreeterGatingTest.kt",
  +                greeterApiTest("gating", "GreeterGatingTest"),
  +            )
               // Dokka copies both theme files without reading them, so a text placeholder is enough.
  @@ -328,2 +337,4 @@
       private val MULTIPLATFORM_LIBRARY_SCRIPT: String = """
  +        import com.spartanlabs.buildlogic.TestSet
  +
           plugins {
  @@ -331,2 +342,3 @@
               id("buildframework.multiplatform-library")
  +            id("buildframework.test-sets")
               id("buildframework.publication")
  @@ -341,2 +353,4 @@
           }
  +
  +        testSets { declare(TestSet.COMPONENT) }
           """.trimIndent() + "\n"
  @@ -399,2 +413,24 @@
           }
  +        """.trimIndent() + "\n"
  +
  +    // A test class with the one method `greets`, which implements the shared API, in the package of the set given.
  +    private fun greeterApiTest(set: String, className: String): String =
  +        //language=kotlin
  +        """
  +        package com.spartanlabs.testing.$set.sample
  +
  +        import kotlin.test.Test
  +        import kotlin.test.assertEquals
  +        import sample.conventions.Greeter
  +
  +        class $className {
  +            private val greeter = object : Greeter {
  +                override fun greet(name: String): String = "Hello, " + name
  +            }
  +
  +            @Test
  +            fun greets() {
  +                assertEquals("Hello, $set", greeter.greet("$set"))
  +            }
  +        }
           """.trimIndent() + "\n"
  ```

- `deterministic/buildlogic/ConventionSamplesDeterministicTest.kt`: its files.

  ```diff
  @@ -60,2 +60,4 @@
                   "src/commonMain/kotlin/sample/conventions/Greeter.kt",
  +                "src/jvmTest/kotlin/com/spartanlabs/testing/component/sample/GreeterComponentTest.kt",
  +                "src/jvmTest/kotlin/com/spartanlabs/testing/gating/sample/GreeterGatingTest.kt",
                   "docs/dokka/styles/dokka-styles.css",
  ```

- `integration/buildlogic/MultiplatformLibraryConventionsIntegrationTest.kt`: the run and its two methods.

  ```diff
  @@ -9,2 +9,3 @@
   import com.spartanlabs.testing.support.build.ProjectWorkspace
  +import com.spartanlabs.testing.support.build.TestReports
   import com.spartanlabs.testing.support.build.ThrowawayPgpKey
  @@ -37,12 +38,15 @@
    * Integration tests - `buildframework.markers-line`, `buildframework.multiplatform-library`,
  - * `buildframework.publication` and `buildframework.test-repository` in a nested build of a Kotlin Multiplatform library
  - * that holds a signing key, published twice to its `test` repository: the root module and the JVM module at the markers
  - * line's version with their files, Dokka's pages in both javadoc jars and the shared sources in the JVM module's
  - * sources jar; the root POM's one dependency, on the JVM artifact, and the JVM POM's on the standard library 2.3.0;
  - * Java 11 on the JVM module's variants and its classes; and no signature, although the key is there. Then the same
  - * library with no signing key, published at the release version `2.0.0` to its `test` repository: the build succeeds
  - * and signs nothing, where the publishing plugin alone requires a signature.
  + * `buildframework.test-sets`, `buildframework.publication` and `buildframework.test-repository` in a nested build of a
  + * Kotlin Multiplatform library that holds a signing key, published twice to its `test` repository: the root module and
  + * the JVM module at the markers line's version with their files, Dokka's pages in both javadoc jars and the shared
  + * sources in the JVM module's sources jar; the root POM's one dependency, on the JVM artifact, and the JVM POM's on the
  + * standard library 2.3.0; Java 11 on the JVM module's variants and its classes; and no signature, although the key is
  + * there. Then `test` and `componentTest` of the same library: each runs the class of the component set, which the
  + * library declares, and not the class of the gating set, which it does not. Then the library with no signing key,
  + * published at the release version `2.0.0` to its `test` repository: the build succeeds and signs nothing, where the
  + * publishing plugin alone requires a signature.
    *
  - * The sample reaches the conventions through an included copy of `build-logic`. All three publications run before the
  - * methods, the release in a workspace of its own, so every method that reads the snapshot reads the files of the second.
  + * The sample reaches the conventions through an included copy of `build-logic`. All four builds run before the methods,
  + * the release in a workspace of its own, so every method that reads the snapshot reads the files of the second
  + * publication.
    */
  @@ -55,2 +59,3 @@
       private lateinit var second: BuildResult
  +    private lateinit var tests: BuildResult
       private lateinit var keylessWorkspace: ProjectWorkspace
  @@ -74,2 +79,3 @@
           second = build.build("publishAllPublicationsToTestRepository")
  +        tests = build.build("test", "componentTest")
   
  @@ -177,2 +183,16 @@
   
  +    //region the test sets
  +    @JUnitTest
  +    fun `test runs the declared component set alone, through jvmTest`() {
  +        assertEquals(TaskOutcome.SUCCESS, tests.task(":jvmTest")?.outcome)
  +        assertEquals(setOf(COMPONENT_TEST), TestReports.resultClasses(workspace, "jvmTest").getOrThrow())
  +    }
  +
  +    @JUnitTest
  +    fun `componentTest runs its own package alone`() {
  +        assertEquals(TaskOutcome.SUCCESS, tests.task(":componentTest")?.outcome)
  +        assertEquals(setOf(COMPONENT_TEST), TestReports.resultClasses(workspace, "componentTest").getOrThrow())
  +    }
  +    //endregion
  +
       //region signing
  @@ -217,2 +237,5 @@
   
  +        // The test class of the one set the sample declares; its class of the gating set must not run.
  +        const val COMPONENT_TEST = "com.spartanlabs.testing.component.sample.GreeterComponentTest"
  +
           // A release version: the publishing plugin requires a signature here, so only the signing rule leaves one out.
  ```

- `nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt`: the two runs and the method's name.

  ```diff
  @@ -26,6 +26,7 @@
    * Kotlin module, whose first run of `integrationTest` stores an entry and whose second reuses it and finds the work up
  - * to date, neither reporting a problem; and of the multiplatform library, whose first publication to its `test`
  - * repository stores an entry with the root POM's rewrite in place and whose second reuses it, neither reporting a
  - * problem; and of the multiplatform library with its check module, whose first `check` of the check module stores an
  - * entry with the shared-sources guard in place and whose second reuses it, neither reporting a problem.
  + * to date, neither reporting a problem; and of the multiplatform library, whose first run, which publishes to its
  + * `test` repository and runs `test` and `componentTest`, stores an entry with the root POM's rewrite and the test sets
  + * in place and whose second reuses it, neither reporting a problem; and of the multiplatform library with its check
  + * module, whose first `check` of the check module stores an entry with the shared-sources guard in place and whose
  + * second reuses it, neither reporting a problem.
    *
  @@ -64,4 +65,4 @@
   
  -        multiplatformFirst = multiplatformBuild.build("publishAllPublicationsToTestRepository")
  -        multiplatformSecond = multiplatformBuild.build("publishAllPublicationsToTestRepository")
  +        multiplatformFirst = multiplatformBuild.build("publishAllPublicationsToTestRepository", "test", "componentTest")
  +        multiplatformSecond = multiplatformBuild.build("publishAllPublicationsToTestRepository", "test", "componentTest")
   
  @@ -105,3 +106,3 @@
       @JUnitTest
  -    fun `the multiplatform library's first publication stores the configuration cache and the second reuses it`() {
  +    fun `the multiplatform library's first run stores the configuration cache and the second reuses it`() {
           assertTrue("Configuration cache entry stored." in multiplatformFirst.output, multiplatformFirst.output)
  ```

- `docs/plans/1-jvm-build-framework/11-markers/consequences.md:271-273`: the callout takes the text of
  [8.3](#83-marks-on-the-older-documents), row `11-markers/consequences.md:265-268`.

What shows it, with the faults in `buildframework.test-sets` of [9.4](#94-faults-put-in-on-purpose):

```bash
./gradlew :test-harness:test
./gradlew :test-harness:integrationTest --tests "*.MultiplatformLibraryConventionsIntegrationTest" \
  :test-harness:nonfunctionalTest --tests "*.ConfigurationCacheNonFunctionalTest" \
  --tests "*.IsolatedProjectsNonFunctionalTest" --continue
```

### Follow-ups

- The first upload to Maven Central through the publishing plugin, with the next release of the framework (the roadmap's
  A10).
- `markers-core` on a release ([#80][i80]).
- The values the scripts repeat ([#21][i21] and the roadmap's unit 20).
- The test modules' sources and detekt ([#82][i82]).
- Nothing reports that the release in use has fallen behind.

## 14. Considerations

None.

[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i67]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[i74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i80]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/80
[i82]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/82
[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i90]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/90
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[i92]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/92
[i95]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/95
[i98]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/98
