# Plan: the acceptance tests

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#12][i12], "The acceptance tests", unit 10 of the twelve in
  the design of [#1][i1] ("JVM build framework: convention plugins, version catalog and the organization's markers").
  The same change builds every test case that the landed units' notes assign to this unit
  ([2.2](#22-what-the-landed-units-hand-this-one)).
- **Architecture:** [`../architecture.md`](../architecture.md), unit 10, slug `acceptance` (section 11, row 10; the design
  in sections 3 (assumptions A9 and A11), 5 (the layout), 6.9 (the acceptance tests), 7.3 (where each part is tested) and
  8.7 (the README and the changelog) of the same file). What the landed units hand this one is in section 4 of each of
  their `consequences.md`, from [`../3-repository-build/`](../3-repository-build/consequences.md#4-sibling-units) to
  [`../11-markers/`](../11-markers/consequences.md); what the later units take from this one is in
  [`../consequences.md`](../consequences.md#6-sibling-units) section 6.
- **Branch:** `feat/issue-12-acceptance-tests`, cut from `main` at `aa4fb16`, the merge of pull request #50. This plan
  document is committed with the work it describes.
- **What this plans:** the unpublished module `acceptance-tests`, which holds the end-to-end, nonfunctional and gating
  sets over the file-repository publication of the four framework-line modules (`build-base`, `build-jvm-library`,
  `build-publishing`, `build-catalog`): assertions on those modules' own published files; a library that applies the
  JVM library and publishing plugins by catalog alias and gets the conventions with its own settings; its publication,
  signed and unsigned; the root scripts a multi-module library can and cannot have; the configuration cache and isolated
  projects over a published library; and the measurement of the plugin-test job's time. It moves four helpers of the
  harness and `build-catalog`'s catalog reader into `test-harness`, adds one reader and one parameter there, and keeps
  both version lines at `1.0.0-SNAPSHOT`.
- **Status:** planning only.
- **Target version:** none moves. `version` (`gradle.properties:6`) and `markersVersion` (`gradle.properties:9`) stay
  `1.0.0-SNAPSHOT`.

## 1. Requirements

1. The unpublished module `acceptance-tests` holds the end-to-end and nonfunctional sets
   ([architecture 6.9](../architecture.md#69-the-acceptance-tests-acceptance-tests)). Its tests resolve the framework's
   plugins and catalog from the file-repository publication of the four framework-line modules, never from an injected
   class path, and reach no signing key. The markers' module is not part of it.
2. One test proves the second acceptance criterion of [#1][i1]: a JVM library that applies the JVM library and
   publishing plugins by alias from the catalog gets the conventions, with the library's own settings.
3. Assertions on the framework's own files pass: each plugin module's jar, sources jar, Dokka javadoc jar, POM and module
   metadata; the plugin classes' Java version and Kotlin metadata version; the three marker artifacts; the catalog's
   plugins.
4. Assumption A11 is proved as far as a file repository can prove it; assumption A9 is measured, and if it is false the
   plugin-test job is split by test set before the change merges.
5. The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`.
6. The README has this unit's part, and the root `CHANGELOG.md` has its entry under `## [Unreleased]`.
7. Every test case that a landed unit's notes assign to this unit is built, checked against the code as built
   ([2.2](#22-what-the-landed-units-hand-this-one)).

A test that finds the framework behaving otherwise than its documents say gets no fix in this change: the implementation
stops at that stage, and the finding is reported with its evidence before work goes on. No plugin, convention or harness
code changes to make a test pass; the only edits outside `acceptance-tests` are the ones section 6 lists.

### How the acceptance criteria of the issue are met

| # | Criterion | Built in | Proved by |
|---|---|---|---|
| 1 | The module `acceptance-tests` holds the end-to-end and nonfunctional sets over the file-repository publication of every framework-line module. | [6.1](#61-acceptance-testsbuildgradlekts), [6.2](#62-settingsgradlekts) | `TestSetsGatingTest`, `AcceptanceModuleGatingTest`; every end-to-end test runs from the four `build/test-repo` folders ([5.1](#51-the-module-and-what-reaches-its-tests)) |
| 2 | A test proves the second acceptance criterion of #1. | [5.4](#54-the-library-that-applies-the-framework-by-alias) | `LibraryConventionsEndToEndTest` |
| 3 | Assertions on the framework's own files pass. | [5.3](#53-the-frameworks-own-files) | `PluginModuleFilesEndToEndTest`, `MarkerArtifactsEndToEndTest`, `PublishedCatalogEndToEndTest` |
| 4 | A11 is proved as far as a file repository can; A9 is measured; if A9 is false the job is split by set. | [5.5](#55-assumption-a11-as-far-as-a-file-repository-proves-it), [5.9](#59-assumption-a9-and-the-split) | `MarkerArtifactsEndToEndTest`, `LibraryReleaseEndToEndTest`; the measurement in stage `verification`, and the plugin-test job's time on the first hosted run of the branch, read before the merge ([5.9](#59-assumption-a9-and-the-split)) |
| 5 | The repository builds with its tests green; both version lines stay `1.0.0-SNAPSHOT`. | [13](#13-sequencing-and-follow-ups) | stage `verification` |
| 6 | The README has this unit's part, and the CHANGELOG its entry. | [8](#8-documentation-impact) | stage `prose` |

## 2. Current state

**Baseline.** `main` at `aa4fb16`. The build has the projects `build-base`, `build-catalog`, `build-jvm-library`,
`build-publishing`, `markers-core`, `markers-core-commoncheck` and `test-harness` (`settings.gradle.kts:24-30`) beside the
included `build-logic`. Both version lines are `1.0.0-SNAPSHOT`. No module named `acceptance-tests` exists, and neither
does `acceptance-tests/`.

### 2.1 The code today

| Place | Today | What this unit does there |
|---|---|---|
| `settings.gradle.kts:24-30` | Seven `include(...)` lines in alphabetical order; `:13` is `repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS`. | `include("acceptance-tests")` before `build-base` ([6.2](#62-settingsgradlekts)). |
| `build.gradle.kts` (root) | The Dokka aggregate lists `build-base`, `build-jvm-library`, `build-publishing`, `markers-core`; `:42-52` registers a placeholder task for each of `integrationTest`, `e2eTest` and `nonfunctionalTest`, so that a command naming a set is valid while no module declares it; Gradle runs a task named without a path in every project that has it. | Nothing: the new module is no member of the aggregate, and its set tasks run under the same names. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:106-118` | The list of the modules the root settings include; the Dokka aggregate's list is at `:201-209`. | The first list gains `acceptance-tests` ([6.9](#69-build-logic)); the second stays. |
| `markers-core/build.gradle.kts:64-74` | The only `e2eTest` wiring today: `dependsOn("publishAllPublicationsToTestRepository")`, the repository folder as a relative-path input, and the two system properties `buildframework.published.dir` and `buildframework.published.version`. | The model of the new module's wiring, across projects ([5.1](#51-the-module-and-what-reaches-its-tests)). Nothing changes there. |
| `test-harness/build.gradle.kts` | Applies `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`; compiles at API version 2.4, `jvmTarget` 17 with `-Xjdk-release=17` and Java 17; `repositoryDir = isolated.rootProject.projectDirectory…` set as `buildframework.repository.dir` on `integrationTest`, `nonfunctionalTest`, `gatingTest` and `test`. | The model of the new module's script. Nothing changes there. |
| `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/` | Fourteen files; no explicit-API mode, every declaration written `public`. `PluginSource.Published` (`PluginSource.kt:61`), `SampleProject.settings` (`SampleProject.kt:171-197`), `JarClasses.majors` and `entries` (`JarClasses.kt:32`, `:58`), `PomFile` (`PomFile.kt:25`), `ModuleMetadata` (`ModuleMetadata.kt:37`), `ResolutionReport.read` (`ResolutionReport.kt:99`), `ThrowawayPgpKey.generate` (`ThrowawayPgpKey.kt:63`), `repositoryDirectory` and `catalogVersion` (`RepositoryFiles.kt:19`, `:39`). | A reader, a parameter, and the moved helpers ([6.4](#64-test-harness-main)). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/PublishedFiles.kt`, `BuildOutput.kt` | `internal` helpers: `Path.moduleDirectory`, `Path.fileNames`, `List<String>.withoutChecksums` and `String.configurationCacheProblems()`. Used by `PublishedFilesComponentTest`, `PublishedFilesDeterministicTest`, `BuildOutputDeterministicTest`, and by seven tests that start nested builds: `NestedBuildSmokeIntegrationTest`, `MultiModulePublicationSigningIntegrationTest`, `MultiplatformLibraryConventionsIntegrationTest`, `PluginModuleConventionsIntegrationTest`, `ConfigurationCacheNonFunctionalTest`, `IsolatedProjectsNonFunctionalTest` and `ResolutionReportNonFunctionalTest`. | Move to the harness's main sources ([6.4](#64-test-harness-main)); the tests' imports follow. |
| `build-catalog/src/test/kotlin/com/spartanlabs/testing/support/catalog/CatalogToml.kt` | `internal class CatalogToml`, with `PublishedCatalog.kt` and `CatalogPluginsGatingTest` using it and `CatalogTomlDeterministicTest` testing it, the module's only deterministic test. `FrameworkPlugins.IDS` and `PublishedCatalog` are beside it. The script declares the gating and deterministic sets (`build-catalog/build.gradle.kts:49`), and `TestSetsGatingTest` holds the set folders to that declaration (`TestSetsGatingTest.kt:37-38`). | `CatalogToml` moves to the harness with its test, and the module declares the gating set alone; the other two files stay ([6.8](#68-build-catalog)). |
| `.github/workflows/ci.yml:67-91` | One job, `Plugin tests (TestKit)`, `timeout-minutes: 60`, whose command (`:84`) is `./gradlew integrationTest e2eTest nonfunctionalTest --continue --stacktrace`. | Nothing, unless A9 is false ([5.9](#59-assumption-a9-and-the-split)). |
| `README.md:388-399`, `CONTRIBUTING.md:27` | The Testing paragraph ("about 1.5 GB", "about eleven minutes") and the table row for the nested-build sets carry the figures of #11's measurement. | Figures re-measured and corrected where they move ([8](#8-documentation-impact)). |

Each plugin module publishes its implementation (`pluginMaven`) and one marker publication per plugin; `build-catalog`
publishes the publication `maven`, whose packaging is `toml`. `buildframework.publication` adds a file repository named
`test` at `<module>/build/test-repo`, and `deleteTestRepository` runs before every publish-to-test task. A build that
publishes only to that repository signs nothing at any version (`PublicationDefaults.kt`, `signsFor`). A snapshot's
files are timestamped (`<artifact>-1.0.0-<yyyyMMdd>.<HHmmss>-<n>[-classifier].<ext>` under `1.0.0-SNAPSHOT/`, with a
`maven-metadata.xml`), each with `.md5`, `.sha1`, `.sha256` and `.sha512` files beside it.

The three plugin modules' dependencies, as their build scripts and their `PublishedPluginGatingTest` fix them:

| Module | In the POM |
|---|---|
| `build-base` (`build-base/build.gradle.kts:38-40`) | `dev.detekt:dev.detekt.gradle.plugin:<detekt>` in runtime scope; the Kotlin plugin's marker is `compileOnly` and not published |
| `build-jvm-library` (`build-jvm-library/build.gradle.kts:36-39`) | `io.github.spartanlaboratories:build-base:<version>`, the Kotlin plugin's marker and the validator's marker, all runtime scope; [#34][i34] moves `build-base` to compile scope |
| `build-publishing` (`build-publishing/build.gradle.kts:37-43`) | `io.github.spartanlaboratories:build-base:<version>` in compile scope; Dokka's marker and the Maven publish plugin's marker in runtime scope; the Kotlin plugin's marker is `compileOnly` |

### 2.2 What the landed units hand this one

Each item names the unit's note and where this plan meets it.

- **`repository-build`** ([#3][i3]): the conventions, the three root lifecycle tasks, the repositories mode of
  `settings.gradle.kts:13`, and the rule that a module that declares a set is declared after its kind's plugin
  (`buildframework.test-sets` refuses a declaration before it). Met in [6.1](#61-acceptance-testsbuildgradlekts).
- **`test-harness`** ([#4][i4], [`consequences.md`](../4-test-harness/consequences.md#4-sibling-units)): `PluginSource.Published`
  over each module's `build/test-repo` with the group `io.github.spartanlaboratories`; `ThrowawayPgpKey.generate` and
  `withGradleProperty` for the signed release; the harness is compiled for Java 17, so a module's tests can depend on it.
  Met in [5.1](#51-the-module-and-what-reaches-its-tests) and [5.6](#56-the-library-published-signed-and-resolved).
- **`ci`** ([#5][i5]): the job runs the three sets by name, which the new module joins with no edit; this unit measures
  A9 again, and the split of `5-ci/plan.md` section 6.4 is written there against the files as built. Met in
  [5.9](#59-assumption-a9-and-the-split), where the patch is adapted to the files as they are now.
- **`base-plugin`** ([#6][i6]): the base plugin from a file repository (its B1), and a library of two modules that
  applies it, with its root lines and without them; and the known gap that a root script's older Kotlin plugin or base
  plugin fails the modules with a message that does not say why. Met in
  [5.7](#57-root-scripts-and-the-builds-around-them).
- **`jvm-library-plugin`** ([#7][i7]): the plugin from a file repository (its J1) in a library of one module and one of
  two, with its line in the root script and without it; two framework versions in one build; a library whose root
  script names its own Kotlin plugin, which passes beside this plugin's line; and a javadoc jar with no page, so an
  assertion on every module's cannot ask for one. Met in [5.3](#53-the-frameworks-own-files),
  [5.4](#54-the-library-that-applies-the-framework-by-alias) and [5.7](#57-root-scripts-and-the-builds-around-them).
- **`publishing-plugin`** ([#8][i8]): the plugin from a file repository (its P1) in a library with both plugins and its
  three values; a library of two modules with every root script of its trial table, the ones that pass and the ones
  that fail, the refusal of a Dokka that does not see the Kotlin plugin among them; a library whose own convention, a
  precompiled script plugin with this plugin's marker as its one dependency, sets the blocks; a module refused in a
  build that has no Kotlin Gradle plugin; an unsigned snapshot beside a release signed with the throwaway key; and a
  javadoc jar that holds pages. Met in [5.3](#53-the-frameworks-own-files),
  [5.6](#56-the-library-published-signed-and-resolved) and [5.7](#57-root-scripts-and-the-builds-around-them).
- **`publication-checks`** ([#9][i9]): the five task names, the release tag in three forms, the Groovy `JsonSlurper`
  reading module metadata from a repository (its assumption A1), and a library held to the same facts the checks hold
  it to. Met in [5.4](#54-the-library-that-applies-the-framework-by-alias) and
  [5.6](#56-the-library-published-signed-and-resolved).
- **`version-catalog`** ([#10][i10]): the catalog's coordinates, aliases and accessors, its five carried tools, and
  the import by coordinates, which no test yet runs. Met in [5.3](#53-the-frameworks-own-files) and
  [5.4](#54-the-library-that-applies-the-framework-by-alias).
- **`markers`** ([#11][i11]): `markers-core` declares `e2e` itself; the test publication of the framework's own modules
  is unsigned at every version; the markers' system properties `buildframework.published.dir` and
  `buildframework.published.version` are the markers' own and are not reused here. Met in
  [5.1](#51-the-module-and-what-reaches-its-tests).

### 2.3 Outside-world facts this unit rests on

Each was established by reading the named file or run record; none by running a build.

| Fact | Where established |
|---|---|
| The catalog is `io.github.spartanlaboratories:build-catalog:<version>`, a `.toml` file with `toml` packaging and no jar of any kind, though the design's section 6.9 says every module has a jar. | `README.md:293-296`; `build-catalog/build.gradle.kts`; the architecture's section 6.9 |
| The catalog's plugin aliases are `build-base`, `build-jvm-library`, `build-publishing` (the framework's at the build's version) and `kotlin-jvm`, `dokka`, `detekt`, `binary-compatibility-validator`, `vanniktech-maven-publish`; for a catalog named `spartan` the accessors are `spartan.plugins.build.base`, `.build.jvm.library`, `.build.publishing`. | `README.md:318-331` |
| The five task names `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` exist; the two umbrella checks are skipped by name while `umbrellaJars.modules` is empty; every publication runs the release-metadata check first. | `build-publishing/.../Checks.kt:17-32`; `README.md:207-236` |
| The release tag is the Gradle property `spartanBuild.releaseTag`, accepted as the version, `v` and the version, or the library's name, `-` and the version. | `Checks.kt:17`, `:128`; `README.md:228-234` |
| The two checks that read module metadata do so with Groovy's `JsonSlurper`. | `JavaFloorScan.kt:109`, `ReleasableMetadataScan.kt:68` |
| Without a key a `-SNAPSHOT` version is published unsigned and any other version fails at `:signMavenPublication` ("because it has no configured signatory"); with a throwaway key at a release version every file has its `.asc`. | `README.md:244-247`; `8-publishing-plugin/plan.md:289-291` |
| Dokka alone in a root script fails with the publishing plugin's refusal ("Dokka cannot see the module's Kotlin plugin, so the library's API reference would be empty. In the root build script, name the plugins of the build framework with `apply false` beside Dokka."); the publishing plugin alone fails with detekt's "Failed to apply plugin class 'dev.detekt.gradle.plugin.DetektBasePlugin'."; the other root-script results are in the table of [5.7](#57-root-scripts-and-the-builds-around-them). | `SupportedModule.kt:36-40`; `8-publishing-plugin/plan.md:306-322` |
| A module that applies the publishing plugin in a build with no Kotlin Gradle plugin fails with "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, and this module is not one: it does not apply org.jetbrains.kotlin.jvm." | `SupportedModule.kt:23-35`; `8-publishing-plugin/plan.md:323-326` |
| Two framework versions in one build fail the JVM library plugin when it is applied: "build-jvm-library <version> cannot run with build-base <other>: the plugins of the build framework work together at one version only. Apply every one of them at the same version." | `BuildJvmLibraryPlugin.kt:49` (`checkFrameworkVersion` first); `7-jvm-library-plugin/plan.md` |
| A library at floor 17 and language version 2.4 compiles to class files of major version 61 with Kotlin metadata 2.4.0, and publishes `org.gradle.jvm.version` 17 on `apiElements` and `runtimeElements`. | `7-jvm-library-plugin/plan.md:157-160` |
| The base plugin alone adds no test set and hands no Java floor and no Kotlin version to the compilers: the plugin that brings the library's Kotlin target does. With the Kotlin plugin it brings detekt, which `check` runs, with the library's own `config/detekt/detekt.yml` layered on top. | `README.md:42-51` |
| The publishing plugin refuses a module of another kind, or one with no Kotlin JVM plugin, in an `afterEvaluate` action, once the module's script has run; a precompiled convention plugin that names it therefore compiles. | `BuildPublishingPlugin.kt:59-62`; `SupportedModule.kt:23-42`; `README.md:279-282` |
| A sample's default `gradle.properties` turns the configuration cache on. A build with another release tag reuses the cache entry and the check sees the new tag; a build that names other tasks stores an entry of its own. | `SampleProject.kt:121-131`; `README.md:233-234`; `ConfigurationCacheReuseIntegrationTest.kt:92-98` |
| A dependency at a `-SNAPSHOT` version on `runtimeOnly`, which no build resolves, fails the release-metadata check at a release version with a message that holds "a snapshot, for the release 1.0.0". | `CheckSamples.SNAPSHOT_AT_RUNTIME`; `ReleasableMetadataIntegrationTest.kt:102-105` |
| The umbrella checks read the Kotlin files under `<folder>/src/main/kotlin` of each folder `umbrellaJars.modules` names. For a folder whose file is not in the sources jar the first reports "`<folder>: <file> is not in the sources jar`"; for a folder with sources whose pages are not in the javadoc jar the second reports "`<folder>: <folder>/index.html is not in the javadoc jar`". | `UmbrellaJarScan.kt` (`moduleSources`, `sources`, `javadoc`) |
| On `main` after pull request #50 the plugin-test job took 10 min 26 s (run 51142779183, 18:58:52Z to 19:09:18Z) and on the pull request 10 min 59 s (run 51119651591, 17:12:44Z to 17:23:43Z), from an empty TestKit home. The same three sets measured 11 min 2 s and a home of 1,459 MiB on the work machine. | `gh run view` of both runs; `11-markers/final-implementation.md` (Verification) |
| The `.github/workflows/ci.yml` job's limit is 60 minutes and a nested-build task ends itself after 30. | `ci.yml:72`; `RepositoryBuild.kt` (`NESTED_BUILD_TIMEOUT`) |

## 3. Assumptions

Each is confirmed by the first build of the stage that meets it.

| # | Assumption | If false |
|---|---|---|
| 1 | A task dependency on another project's task by its path (`dependsOn(":build-base:publishAllPublicationsToTestRepository")`) and the other project's folder read through `isolated.rootProject.projectDirectory` configure and run under isolated projects. | `acceptance-tests` cannot read the four test repositories by task dependency. The wiring moves to the root build script, which names no project's model, and the module reads the folders; the implementation confirms it in stage `module` with a first run under `-Dorg.gradle.unsafe.isolated-projects=true`. |
| 2 | The classes of the plugin modules that carry `@kotlin.Metadata` carry `mv = [2, 4, 0]`: the plugin modules compile at language version 2.4 (`buildframework.plugin-module`), and the metadata version follows the language version. | The expected value is the one the first published jar shows, and the cause is reported before the test is kept: a plugin module compiled at another language version is a defect of the convention. |
| 3 | A published plugin jar holds `META-INF/gradle-plugins/<id>.properties` for its plugin and the implementation class's `.class` entry. | The jar assertion names what the first jar holds; a plugin whose descriptor is missing is a defect. |
| 4 | The javadoc jars of `build-base` and `build-publishing` hold at least one `.html` page, and `build-jvm-library`'s holds no page (README: no public API). | The page assertions drop to the jar's existence and readability, which every module keeps. |
| 5 | A marker publication writes a POM and no module metadata: a POM of `pom` packaging with one dependency, the implementation at the same version, and the POM entries the publication convention gives every publication of the module (name, description, address, licence, developer, SCM). | The marker assertions follow the files where they differ in form; a marker without an entry Central requires is the failure of A11 that the test is there to find, and it is reported before the test is kept. |
| 6 | A file repository serves the files it holds now at the build's version, the newest snapshot of `1.0.0-SNAPSHOT` today, to a nested build whose TestKit home is shared across the whole run, so a republication is not hidden by a cached copy. | Every `e2eTest` run would read the first run's bits. The tests would run with a distinct TestKit home for the version the repository holds, or the build would publish a release-shaped version; the implementation confirms it in stage `own-files` with the first rerun. |
| 7 | `-Pversion=1.0.0` on the command line moves a library whose `gradle.properties` says `1.0.0-SNAPSHOT` to a release version, and a signed release with a throwaway key publishes to the library's own file repository. | The library reads its version from another property its own script defines; no test changes otherwise. |
| 8 | `kotlin-dsl` is served by the Gradle Plugin Portal alone, and the library's included `build-logic` can take it from there while its dependencies come from the file repositories and Maven Central. | The convention case ([5.7](#57-root-scripts-and-the-builds-around-them)) reads the build logic's repositories from the harness's convention samples, which do the same. |
| 9 | The root-script results of the trial builds of the JVM library and publishing plugins ([`7-jvm-library-plugin/plan.md`](../7-jvm-library-plugin/plan.md#2-current-state):226-242, [`8-publishing-plugin/plan.md`](../8-publishing-plugin/plan.md#2-current-state):306-322) hold with the plugins taken from the four test repositories, by catalog alias, and the task list of [5.7](#57-root-scripts-and-the-builds-around-them), which is the two trials' tasks together. | The row's expected outcome is the one the first run shows, reported before the test is kept: the root-script rules in the README are the contract, and a row the README states that fails otherwise is a defect. |
| 10 | The Kotlin plugin at 2.2.0 is fetched once into the TestKit home that every nested-build task of the build shares (the root project's `build/testkit/home`, `TestKitHomeLock.kt:42`), and the markers' end-to-end test fetches it already, so the older-Kotlin cases add no download. | A new download in the cold TestKit home, counted in the measurement of stage `verification`. |
| 11 | `strictPins` accepts a module that the library declares `strictly`, such as `org.jetbrains.kotlin:kotlin-stdlib` at the Kotlin plugin's own version, without the Kotlin plugin's alignment failing the library. | The pin names a module the library's script declares itself, with a version of its own. |
| 12 | The root `build/dokka/html/index.html` exists after the aggregate renders. | The assertion reads the task's outcome alone. |
| 13 | The work machine's time for the three sets from an empty TestKit home stands for the hosted job's: with the sets of #11 it was 11 min 2 s on the work machine ([`11-markers/final-implementation.md`](../11-markers/final-implementation.md):270-275) and 10 min 26 s for the job on `main` after #50 ([2.3](#23-outside-world-facts-this-unit-rests-on)). | The first hosted run of the branch decides, before the merge ([5.9](#59-assumption-a9-and-the-split)). |
| 14 | One JVM, Gradle 9.7.1 and the JDK 21 toolchain on the work machine; no other JDK is installed, so the library's `javaToolchain` stays at its default. | A library's `javaToolchain` could differ from the default; the case is added then. |
| 15 | A file repository that holds the made `build-base` of [5.7](#57-root-scripts-and-the-builds-around-them) as a jar and a POM, the POM's comment that points Gradle to module metadata taken out, serves it to the nested build as the POM describes it. | The made version also gets module metadata: the published file, with the version changed. |
| 16 | The Dokka page `build/dokka/html/index.html` carries the footer text the library sets. | The footer is read from the Dokka configuration the build writes, or the row names the page that does. |

## 4. Non-goals

- A fix for any open issue the tests come near: #20, #26, #27, #33 to #39, #46. No plugin, convention or harness change
  makes a test pass. Where a test comes near one, the section that builds it says how it avoids asserting the defect as
  correct, or names the issue as the reason a case is left out ([10](#10-risks-and-edge-cases)).
- The README's account of how a library applies the framework, and the test that compiles its snippets: both are
  [#14][i14]'s ([12](#12-interfaces-with-sibling-units)).
- A signature on any published file of the framework's own modules at the test publication, and Central's acceptance of
  the three marker artifacts and the catalog: the second waits for the first release
  ([5.5](#55-assumption-a11-as-far-as-a-file-repository-proves-it)).
- The case of a library whose convention takes only the JVM library plugin's marker and compiles `spartanBuild`: #34
  makes it fail today, and a test of it would pin the defect or wait for its fix.
- Library projects below one another (`:core:extra`): the validator refuses them (#7's known gap, retired by #19), and
  `SampleProject.multiProject` makes no nested paths. No test pins the refusal.
- The pass case of the umbrella checks (`umbrellaJars.modules` folding real sources and pages): `UmbrellaJarsIntegrationTest`
  already passes both checks over a library of two folded modules, and the construction of an umbrella module that
  folds others in is [#17][i17]'s. Here the two checks are shown off (skipped by name) and, with the setting on, failing
  on a folder the library does not fold in ([5.4](#54-the-library-that-applies-the-framework-by-alias)).
- The module built by the framework's latest release instead of `build-logic`'s conventions: no release exists before
  the first one, and the move of `test-harness` and `acceptance-tests` onto it is [#23][i23]'s
  ([12](#12-interfaces-with-sibling-units)).
- A `javaToolchain` other than the default; a Gradle other than 9.7.1; any platform but the work machine's.
- Uploading to Maven Central, or any build that reads an account or a signing key of the machine.

## 5. Design

### 5.1 The module and what reaches its tests

`acceptance-tests` is a Kotlin/JVM module that is never published and is not a member of the Dokka aggregate, so it
applies no publication convention. Its test sources are the organization's three sets, `gating`, `e2e` and
`nonfunctional`; it declares exactly those, because a declared set without a test fails its task
(`isFailOnNoMatchingTests = true`), and each set has at least one test.

```mermaid
flowchart LR
    subgraph modules["the four framework-line modules"]
        B["build-base<br/>build/test-repo"]
        J["build-jvm-library<br/>build/test-repo"]
        P["build-publishing<br/>build/test-repo"]
        C["build-catalog<br/>build/test-repo"]
    end
    E["acceptance-tests<br/>e2eTest, nonfunctionalTest"]
    B -- "publishAllPublicationsToTestRepository" --> E
    J -- "publishAllPublicationsToTestRepository" --> E
    P -- "publishAllPublicationsToTestRepository" --> E
    C -- "publishAllPublicationsToTestRepository" --> E
    E -- "reads the files" --> F["PluginModuleFilesEndToEndTest<br/>MarkerArtifactsEndToEndTest<br/>PublishedCatalogEndToEndTest"]
    E -- "PluginSource.Published over four FileRepository" --> N["nested builds in workspaces<br/>(TestKit home: build/testkit/home)"]
    N --> L["the library, its consumer,<br/>root scripts, nonfunctional builds"]
```

What reaches a test, and how:

| What | How | Where set |
|---|---|---|
| The four test repositories | `e2eTest` and `nonfunctionalTest` each `dependsOn` the four modules' `:<module>:publishAllPublicationsToTestRepository` by task path and declare the four `<module>/build/test-repo` folders as inputs with a relative path sensitivity, a property name each, named from the root project's directory (`isolated.rootProject.projectDirectory`), so a change to a publication reruns the set. | `acceptance-tests/build.gradle.kts` |
| The repository's root | The system property `buildframework.repository.dir` (`REPOSITORY_PROPERTY`), on `gatingTest`, `test`, `e2eTest` and `nonfunctionalTest`, so a test reads `<root>/<module>/build/test-repo` and `gradle/libs.versions.toml` (through `repositoryDirectory` and `catalogVersion`). | `acceptance-tests/build.gradle.kts` |
| The build's version | The system property `buildframework.acceptance.version`, the module's own name, set to `project.version` on the two nested-build sets. No test hard-codes a version. | `acceptance-tests/build.gradle.kts` |
| The plugin source of a nested build | `PluginSource.Published` over four `FileRepository` values, one per module (`FileRepository(<module>, <module>/build/test-repo, setOf("io.github.spartanlaboratories"))`), at the build's version. It writes one `exclusiveContent` and `mavenCentral()` in both `pluginManagement` and `dependencyResolutionManagement`, never the Gradle Plugin Portal, so the group is served by the four folders alone. | `support/acceptance/AcceptanceRepositories.kt` |
| A signing key | None anywhere. The test publication is unsigned at every version. The signed release of [5.6](#56-the-library-published-signed-and-resolved) uses a key generated for the test and passed as a Gradle property of the nested build. | — |

The CI command (`ci.yml:84`) already runs both sets by name, and the three root lifecycle tasks depend on every module's
task of that name, so the module joins both with no edit to either.

### 5.2 Support code, and what moves into the harness

The acceptance tests need five things the harness's main sources lack or hold `internal` in its test sources. All five
become public API of the unpublished harness, tested there, and the modules that use them import them:

| Moves or added | From | To |
|---|---|---|
| `CatalogToml` | `build-catalog/src/test/.../support/catalog/CatalogToml.kt`, `internal` | `test-harness/src/main/.../support/build/CatalogToml.kt`, `public` |
| `Path.moduleDirectory`, `Path.fileNames`, `List<String>.withoutChecksums` | `test-harness/src/test/.../support/harness/PublishedFiles.kt`, `internal` | `test-harness/src/main/.../support/build/PublishedFiles.kt`, `public` |
| `String.configurationCacheProblems()` | `test-harness/src/test/.../support/harness/BuildOutput.kt`, `internal` | `test-harness/src/main/.../support/build/BuildOutput.kt`, `public` |
| `JarClasses.kotlinMetadataVersions` | new | `JarClasses.kt` |
| a `dependencyResolutionStatements` parameter | new | `SampleProject.settings`, `singleProject`, `multiProject` |

`FrameworkPlugins.IDS` and `PublishedCatalog` stay `build-catalog`'s: they name the catalog's three ids and read its
published files, and no other module uses them. The acceptance tests write the three ids out, as every test in this
repository writes its expected values out.

`CatalogTomlDeterministicTest` moves with the reader. It is `build-catalog`'s only deterministic test, and the module
has no main source for another one to test, so `build-catalog` declares the gating set alone
([6.8](#68-build-catalog)): a declared set with no test fails its task.

The parameter is added because the library case, the two-framework-versions case, the convention case and the consumer
all need a settings text with `versionCatalogs { create("spartan") { from(…) } }` or another statement inside
`dependencyResolutionManagement`, and the repository statement generator is `settings`'s alone. A test that wrote the
settings text itself would repeat that generator, which differs per source; the additive, defaulted parameter changes no
caller.

### 5.3 The framework's own files

`FrameworkFilesFixture` (`support/acceptance`) resolves a module's version directory in
`<root>/<module>/build/test-repo` at the build's version, names its files as the tests write them (at a snapshot version
with the timestamp replaced by `SNAPSHOT`, at a release version as they are published), and exposes the file by
classifier. The expected values are written out in the tests. No test of this module assumes a snapshot: each reads the
build's version, so the module runs unchanged on the commit of a release, where the version is `1.0.0`.

`PluginModuleFilesEndToEndTest` takes each of the three plugin modules in turn, with the failing module named in every
assertion's message:

- **The files.** The version directory holds exactly the jar, the sources jar, the javadoc jar, the POM and the module
  metadata (`.module`), each with its four checksum files, and, at a snapshot version, a `maven-metadata.xml` with its
  own (a release's version directory holds none); and no `.asc` file. The module's own `maven-metadata.xml` stands under
  `io/github/spartanlaboratories/<module>/` and lists the build's version.
- **The jar.** It holds the plugin's implementation class (`com/spartanlabs/build/BuildBasePlugin.class`,
  `com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.class`, `com/spartanlabs/build/publishing/BuildPublishingPlugin.class`)
  and `META-INF/gradle-plugins/<id>.properties`. Every class entry has the major version 61 (`JarClasses.majors`). Every
  class that carries `@kotlin.Metadata` has the version `[2, 4, 0]` (`JarClasses.kotlinMetadataVersions`), and at least one
  does.
- **The module metadata.** `apiElements` and `runtimeElements` declare `org.gradle.jvm.version` 17
  (`ModuleMetadata.jvmVersion`).
- **The sources jar** holds the module's own Kotlin file of the plugin class. **The javadoc jar** exists, is a readable
  zip, and for `build-base` and `build-publishing` holds an `.html` page; `build-jvm-library`'s has no page and is only
  asserted to exist.
- **The POM** carries the module's group, artifact and version and the dependency set of [2.1](#21-the-code-today), by
  group, artifact, version and scope, save the scope of `build-base` in `build-jvm-library`'s: [#34][i34] moves it from
  runtime to compile, so that dependency is asserted by group, artifact and version alone. The same assertions hold the
  framework's modules to the facts the published-output
  checks hold a library to: the jar's floor (the major above and `org.gradle.jvm.version`), no logging library among the
  dependencies (none of `slf4j`, `logback`, `log4j`, `kotlin-logging`, `commons-logging`), and releasable metadata (the
  framework's own dependency is at the build's version, and no other dependency is at a `-SNAPSHOT` version).
- **The POM's entries** `name`, `description`, `url`, a licence (name and address), a developer (id and name) and the
  SCM's `url`, `connection` and `developerConnection` are present and not blank. The exact SCM scheme and licence text
  are [#33][i33]'s and are never asserted.

`MarkerArtifactsEndToEndTest` takes each of the three markers, `<id>:<id>.gradle.plugin:<version>` with the id as the
group (a subgroup of the namespace): the version directory holds a POM and its checksums and no jar, the packaging is
`pom`, the POM names one dependency, the implementation module at the same version, and the entries of the previous
list are non-blank. Under assumption 5 it also has no `.module` file. The three groups are written out; the test also
asserts that every group the four repositories hold is `io.github.spartanlaboratories` or one of its subgroups.

`PublishedCatalogEndToEndTest` takes `build-catalog`'s version directory: a `.toml`, a POM (`toml` packaging, entries
non-blank) and a module metadata with its one variant, each with checksums; no jar, sources jar or javadoc jar of any
kind; no `.asc`. The `.toml`, read with `CatalogToml`, has exactly three framework plugins, with the ids
`io.github.spartanlaboratories.build.base`, `.build.jvm-library` and `.build.publishing`, at the build's version, and
exactly five carried tools (`kotlin-jvm`, `dokka`, `detekt`, `binary-compatibility-validator`,
`vanniktech-maven-publish`) at the versions `gradle/libs.versions.toml` holds (`catalogVersion`). The expected ids and
aliases are written out.

### 5.4 The library that applies the framework by alias

`LibrarySample` (`support/acceptance`) is one single-module library named `library`, group `sample.acceptance`, at
`1.0.0-SNAPSHOT`. Its settings text comes from `SampleProject.settings` with the `dependencyResolutionStatements`
parameter:

```kotlin
dependencyResolutionManagement {
    versionCatalogs { create("spartan") { from("io.github.spartanlaboratories:build-catalog:<version>") } }
}
```

with the file repositories and Maven Central of `PluginSource.Published`. Its build script applies

```kotlin
plugins {
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
}
```

with `spartanBuild` differing from every default: `javaFloor = 17` (default 11), `kotlinLanguageVersion = "2.4"` (default
`2.5`), `kotlinApiVersion = "2.4"`, `experimentalMarker`, `testSets { packageSuffix = "library" }`, the three required
publishing values (`repository.url`, `pom.description`, `apiDocs.footer`), the four blocks with a setting each (`pom`'s
name and inception year, a developer other than the default, `apiDocs`'s `styleSheets`, the checks), and a
`config/detekt/detekt.yml` of the library's own that switches `SuspendFunSwallowedCancellation` off beside a source file
that holds the violation (a `suspend` function that calls `runCatching` around a call of another `suspend` function, built
from `kotlin.coroutines.suspendCoroutine` so no dependency is added). Every public declaration of the library carries
KDoc, because the API reference fails on an undocumented one (the publishing plugin's `reportUndocumented` and
`failOnWarning` default to true). A small probe task of the library's script, `reportConventions`, writes the effective
Kotlin language version, API version, JVM target and explicit-API mode to `build/conventions.properties` from providers
read at execution: a file, not a printed line, because a script's printed lines can be lost on a first build.

Beside its own sources the library holds a folder `core/src/main/kotlin/sample/core/Core.kt` that no project of the build
owns: the settings include no `core`, and no source set reads the folder. The script adds `"core"` to
`spartanBuild.checks.umbrellaJars.modules` when the Gradle property `umbrellaOn` is set, and only then.

`LibraryConventionsEndToEndTest` (workspace `lc`) runs three builds, the second of which carries most of the
assertions, so the library's class path is resolved and compiled once. The configuration cache is on in each, through
the sample's default `gradle.properties`.

1. `apiDump` (the validator's dump, which `check` needs).
2. `check gatingTest reportConventions generatePomFileForMavenPublication dokkaGeneratePublicationHtml
   verifyUmbrellaSourcesJar verifyUmbrellaJavadocJar`.
3. `verifyUmbrellaSourcesJar verifyUmbrellaJavadocJar --continue -PumbrellaOn=true`, expected to fail with both checks
   failed: the sources check reports "core: sample/core/Core.kt is not in the sources jar" and the javadoc check "core:
   core/index.html is not in the javadoc jar". The test asserts those two lines. The sources check also reports each of
   the library's own files as belonging to no module, which the test does not pin.

What each convention is shown to have taken from the library:

| Convention | Evidence of the library's own value |
|---|---|
| Java floor 17 | the jar's classes are major 61; `apiElements` and `runtimeElements` declare `org.gradle.jvm.version` 17; `verifyJavaFloor` SUCCESS |
| Kotlin language and API version 2.4 | the jar's classes carry metadata `[2, 4, 0]`; `conventions.properties` shows 2.4 for both |
| Explicit API mode | `conventions.properties` shows `Strict`; the library has no declaration without a visibility modifier |
| The opt-in marker and the API check | the dump written by step 1 omits the declaration that carries the marker and lists a declaration that does not; `apiCheck` SUCCESS in `check` |
| detekt, layered | `:detektMain` SUCCESS with the violation in `main`, which the framework's own configuration refuses (`build-base`'s `DetektLayeringIntegrationTest` shows the refusal) and only the library's file lifts |
| The named test sets | `:gatingTest` SUCCESS and its result file names the class under `com.spartanlabs.testing.gating.library` (`TestReports.resultClasses`) |
| The publication's POM | the POM `generatePomFileForMavenPublication` writes carries the library's own group `sample.acceptance` and version `1.0.0-SNAPSHOT`, and its own name, description, inception year, developer, URL and an SCM derived from `repository.url` |
| The API reference | `:dokkaGeneratePublicationHtml` SUCCESS, and the rendered `build/dokka/html/index.html` holds the library's own footer text |
| The five checks | `verifyJavaFloor`, `verifyNoLoggingBackend` and `verifyReleasableMetadata` SUCCESS in `check`; `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` SKIPPED in the same build, off; with the setting on, both fail in build 3 on the folder `core`, each with its own line |
| A setting of each of the three check blocks | `checks.loggingBackend.additionalBarredModules` and `checks.releaseMetadata.strictPins` set; the library declares the pinned module `strictly`, and `verifyReleasableMetadata` passes with it; `checks.umbrellaJars.modules` is set by build 3 |

Every row reads its evidence from the jar, the module metadata, the dump, the probe's file, a task outcome or the
rendered page; no row reads a printed line.

### 5.5 Assumption A11, as far as a file repository proves it

A11 says Central accepts the three marker artifacts (`pom` packaging, signed, with POM metadata) and the catalog under
the namespace. A file repository proves part of it:

| Part of A11 | Proved here | Where |
|---|---|---|
| Coordinates under the namespace `io.github.spartanlaboratories` (the markers' groups are its subgroups) | yes | `MarkerArtifactsEndToEndTest`, `PublishedCatalogEndToEndTest` |
| The markers' `pom` packaging, their one dependency, the POM metadata of every artifact | yes | the same |
| The catalog's files, its packaging and its POM metadata | yes | `PublishedCatalogEndToEndTest` |
| Checksum files beside every file | yes | the files tests |
| A signature on every file | not here: the test publication is unsigned at every version and no test reads a key | — |
| The signed release of a library's files | yes, for a library that uses the framework | [5.6](#56-the-library-published-signed-and-resolved) |
| Signing of the framework's own modules at a release version | where it already is: `PluginModuleConventionsIntegrationTest` (a throwaway key, a release to Maven local signs every file) and `PublicationConventionComponentTest` (the catalog kind requires signing at a release) | `test-harness`, `build-logic` |
| Central's acceptance of the framework's own artifacts | no: the first release, [#14][i14] | — |

### 5.6 The library published, signed and resolved

`LibraryReleaseEndToEndTest` (workspace `lr`) uses `LibrarySample` with an added file repository of the library's own
(`own`, `build/own-repo`, declared in its script as a publishing repository, which `FAIL_ON_PROJECT_REPOS` does not
touch). Its builds, in order:

1. `publishAllPublicationsToOwnRepository` at `1.0.0-SNAPSHOT`, with no key in the sample: succeeds, and no published
   file has an `.asc`. `:verifyReleasableMetadata` ran before the publish task, which the build's task order shows.
2. A release. Before it the test writes the sample again with a key made by `ThrowawayPgpKey.generate` added to its
   `gradle.properties` (`withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))` and
   `signingInMemoryKeyPassword`; `ProjectWorkspace.write` replaces the file's text). The build is
   `publishAllPublicationsToOwnRepository -Pversion=1.0.0 -PspartanBuild.releaseTag=v1.0.0`. Every published file has
   its `.asc`, except `maven-metadata.xml` and the checksum files; the tag `v1.0.0` passes the release-metadata check on
   the way to the publication.
3. `verifyReleasableMetadata -Pversion=1.0.0 -PspartanBuild.releaseTag=1.0.0` passes. Its task list is new, so the build
   stores a configuration cache entry ("Configuration cache entry stored.").
4. The same with `-PspartanBuild.releaseTag=library-1.0.0` passes and reuses that entry ("Configuration cache entry
   reused.").
5. The same with `-PspartanBuild.releaseTag=v2.0.0` fails, reuses the entry, and the output names the tag: the check
   reads the tag at execution.
6. `verifyReleasableMetadata -Pversion=1.0.0 -PsnapshotDependency=true` fails: when the property is set the library's
   script adds `runtimeOnly("sample.acceptance:other:2.0-SNAPSHOT")`, which no build resolves, the generated module
   metadata names it, and the check's message holds "a snapshot, for the release 1.0.0". The check reads the metadata
   with Groovy's `JsonSlurper`: with the plugin taken from a repository it passes in builds 2 to 4 and fails with its
   own message here, which proves the first assumption of [#9][i9] (that the plugin's classes read JSON from the Gradle
   class path when taken from a repository).
7. A consumer in a second workspace (`ls`): a single project with Java and the library's group in an `exclusiveContent`
   file repository at `lr`'s `build/own-repo`, a dependency on the release, and `withResolutionReport(listOf("runtimeClasspath"))`.
   `ResolutionReport.read` shows the library's variant and its transitive Kotlin standard library, and the variant's
   `org.gradle.jvm.version` attribute is 17.

The signing is the throwaway key's. No machine key reaches the nested build (`NestedBuild` scrubs the environment, and no
Gradle home property of the machine is read; the key is a Gradle property of the sample's own `gradle.properties`).

### 5.7 Root scripts and the builds around them

One class, `RootScriptsEndToEndTest` (workspace `rs`), holds thirteen builds over one sample of two modules, `a` and
`b`, side by side, each applying both plugins by alias and each with the three required publishing values and one
public declaration with its KDoc, as the library's of [5.4](#54-the-library-that-applies-the-framework-by-alias) has; the
modules of the builds below are written the same way. A case rewrites the root script
(`workspace.write(SampleProject.EMPTY.withFile("build.gradle.kts", …))`) and builds with `compileKotlin
generatePomFileForMavenPublication dokkaGeneratePublicationHtml`: the task of the JVM library plugin's trial table,
which is where an older Kotlin plugin at the root fails, and the two of the publishing plugin's (assumption 9). Case m,
whose build has no Kotlin compilation, builds `help`. The root script only ever names a framework plugin with
`apply false`, so no sample meets [#37][i37]. The framework plugins, Dokka and the Kotlin plugin at the catalog's
version are named by alias; the Kotlin plugin at 2.2.0 (cases g and l) is named by id and version, written by hand,
since the catalog and `PluginSource.Published` each have one version, and resolves from Maven Central. A module's own
script never names the Kotlin plugin with a version: where the root script has put it on the class path with no version
of its own, Gradle refuses such a request.

| # | The root script names | Expected |
|---|---|---|
| a | no plugin | passes |
| b | the JVM library plugin alone, `apply false` | passes |
| c | both framework plugins, `apply false` | passes |
| d | both framework plugins, `apply false`, and Dokka with `dokka(project(":a"))` and `dokka(project(":b"))`, for one API reference over the modules | passes; the aggregate renders (`:dokkaGeneratePublicationHtml` SUCCESS, and the root's `build/dokka/html/index.html`) |
| e | the JVM library plugin, `apply false`, and Dokka with the aggregate of d | passes |
| f | the JVM library plugin and the base plugin, `apply false` | passes |
| g | the JVM library plugin and the Kotlin plugin 2.2.0, `apply false` | passes: the library asks for its own Kotlin plugin, and the build runs the newest one asked for |
| h | the Kotlin plugin at the catalog's version alone, `apply false` | passes |
| i | Dokka alone | fails with the publishing plugin's own refusal text |
| j | the publishing plugin alone, `apply false` | fails; detekt's own message, which says nothing of why: only the failure is asserted |
| k | the base plugin alone, `apply false` | fails as j |
| l | the Kotlin plugin 2.2.0 alone, `apply false` | fails as j |
| m | no plugin at the root; the settings include one module, `c`, which applies `java-library` and the publishing plugin, so no project of the build has a Kotlin plugin | fails with the refusal of a module that is not a Kotlin/JVM library, and with no error of a missing class |

Case m rewrites the settings so that only `c` is included, and so is the last. Cases j, k and l assert that the build
fails and that the output holds neither of the framework's two refusal texts of cases i and m, so a later message that
names the cause is a change to this table, not a silent pass. They never pin detekt's or Kotlin's own wording. Cases e
and h pass where the README asks for more (both framework plugins beside Dokka; the JVM library plugin beside the
Kotlin plugin): they pin what a build does today, so a later failure there changes this table, not the README's rules.

Three more classes around it:

- **`BasePluginEndToEndTest`** (workspace `bp`, two builds; B1 of [#6][i6]). A library of two modules, `a` and `b`,
  side by side, each applying the Kotlin plugin (`alias(spartan.plugins.kotlin.jvm)`) and the base plugin
  (`alias(spartan.plugins.build.base)`) by catalog alias, and nothing else of the framework. Module `a`'s source holds
  the violation of `SuspendFunSwallowedCancellation` of [5.4](#54-the-library-that-applies-the-framework-by-alias), and
  the library's `config/detekt/detekt.yml`, in the settings directory, switches the rule off for both. `check` runs
  twice: with an empty root script, and with a root script that names both plugins by alias with `apply false`. Each
  passes, with `:a:detektMain` and `:b:detektMain` SUCCESS: detekt came with the base plugin, from a repository, and
  read the library's own file. The base plugin alone adds no test set and hands no Java floor to the compilers
  ([2.3](#23-outside-world-facts-this-unit-rests-on)), so neither is asserted here; with the JVM library plugin they are, in
  [5.4](#54-the-library-that-applies-the-framework-by-alias).
- **`FrameworkVersionsEndToEndTest`** (workspace `fv`, one build; J1 of [#7][i7]). A newer `build-base` is made in the
  workspace from the published files, at the made version: the build's version with its patch number raised by one and
  no `-SNAPSHOT` (`1.0.1` while the build's is `1.0.0-SNAPSHOT` or `1.0.0`), so it is newer than the build's at any
  version and Gradle's conflict resolution gives both plugins the made `build-base`. The made files: the `build-base`
  jar with `com/spartanlabs/build/SpartanBuildFramework.class` replaced by one compiled with `javax.tools` that reports
  the made version (the shape of `FrameworkVersionIntegrationTest`: a Java `public final class SpartanBuildFramework`
  with `INSTANCE` and `getVersion()`); its POM at the made version, the published POM with the version changed, its
  dependencies kept and the comment that points Gradle to module metadata taken out, so no `.module` file is needed
  (assumption 15); and the base plugin's marker POM at the made version, the published one with its own version and its
  dependency's changed. The three files are in a folder of the workspace, served as a fifth `FileRepository` beside the
  four of the build in the one `PluginSource.Published` list, under the same group, so Gradle reads the namespace from
  the five folders alone. A module requests the base plugin at the made version and the JVM library plugin at the
  build's with hand-written plugin lines (`PluginSource.Published` has one version); the build fails with the message
  "build-jvm-library <version> cannot run with build-base <made version>: the plugins of the build framework work
  together at one version only. Apply every one of them at the same version.", the first version being the build's.
- **`LibraryConventionEndToEndTest`** (workspace `cv`, one build; P1 of [#8][i8]). The library's own convention, in an
  included `build-logic` whose settings take `kotlin-dsl` from the Gradle Plugin Portal and whose dependencies come from
  the file repositories and Maven Central, with the publishing plugin's marker as its one dependency
  (`<id>:<id>.gradle.plugin:<version>`, the shape of the README's publishing section), which brings `build-base` in
  compile scope. A precompiled script plugin names the publishing plugin by id in its `plugins {}` block and sets
  `spartanBuild { repository { … }; pom { … }; apiDocs { … } }`; the module applies
  `alias(spartan.plugins.build.jvm.library)` and the convention. The publishing plugin refuses a module of another kind
  only in an `afterEvaluate` action ([2.3](#23-outside-world-facts-this-unit-rests-on)), so the accessors `kotlin-dsl`
  generates for the convention compile. `generatePomFileForMavenPublication` passes and the POM carries the convention's
  values. A convention with the JVM library plugin's marker alone as its dependency is [#34][i34]'s case and is left out
  ([4](#4-non-goals)).

### 5.8 The nonfunctional set

`ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` (workspace `ci`) takes a multi-module library of `a` and `b`
with the root `apply false` lines and a Dokka aggregate (case d above) and builds three times. Each module's script
declares a publishing repository `own` at its own `build/own-repo`. The configuration cache is on in every build,
through the sample's default `gradle.properties`:

1. `generatePomFileForMavenPublication dokkaGeneratePublicationHtml` stores the configuration cache ("Configuration
   cache entry stored."), and `configurationCacheProblems()` is empty.
2. The same build reuses it ("Configuration cache entry reused."), with no problem.
3. `publishAllPublicationsToOwnRepository -Dorg.gradle.unsafe.isolated-projects=true`: succeeds ("Isolated Projects is
   an incubating feature." is in the output), with no problem, and each module's own repository folder holds the files.
   The Central upload is not part of it: an upload without its release fails in a multi-project build under isolated
   projects ([#8][i8]'s known gap, `README.md:200-205`).

### 5.9 Assumption A9 and the split

A9 says one CI job runs every nested-build set in acceptable time on a hosted runner; it is false if the job takes 15
minutes or more. Before this change the job took 10 min 26 s on `main` and 10 min 59 s on the pull request of #50.

- The implementation measures, from an empty TestKit home on the work machine (a copy of the repository with no `build`
  folder), `./gradlew integrationTest e2eTest nonfunctionalTest --continue` and the size of `build/testkit/home`. It
  corrects `README.md:396-397` and `CONTRIBUTING.md:27` if the figures move ([8](#8-documentation-impact)).
- A9 itself is the hosted job's time on the first hosted run with this change, read before the merge: a run of the
  pushed branch by `workflow_dispatch` (`ci.yml:12`), or the pull request's first run. It is not a stage of the work
  below, which ends with the branch verified on the work machine; the run is read once the branch is pushed.
- If the job takes 15 minutes or more, the job is split by test set on the same branch before the merge, with the patch
  below (the one of [`5-ci/plan.md`](../5-ci/plan.md) section 6.4, adapted to the files as they are now and checked
  against them): a matrix job `Nested builds (${{ matrix.set }})` over `integrationTest, e2eTest, nonfunctionalTest`, and
  an aggregating job that keeps the required name `Plugin tests (TestKit)`, `if: always()`, `needs` the matrix. The split
  triples cold TestKit homes (each job downloads what its set needs), which is where [#46][i46] bites hardest; it adds no
  retry. The time and outcome go to the implementation record and the issue's resolution comment.

The patch (`git apply --check` passes against the three files at `aa4fb16`):

```diff
--- a/.github/workflows/ci.yml
+++ b/.github/workflows/ci.yml
@@ -1,9 +1,9 @@
 name: CI
 
-# The names of the three jobs are the checks that the ruleset on main requires. The ruleset is a repository setting
-# outside the tree, so rename a job only together with it. The triggers have no path filter and no job has an `if:`,
-# because a workflow that a filter skips leaves its required checks pending, and a job that an `if:` skips reports
-# success.
+# The names of the jobs build, docs and plugin-tests are the checks that the ruleset on main requires. The ruleset is a
+# repository setting outside the tree, so rename one only together with it. The triggers have no path filter and no
+# `if:` can skip one of the three, because a workflow that a filter skips leaves its required checks pending, and a job
+# that an `if:` skips reports success.
 on:
   push:
     branches: [main]
@@ -64,12 +64,18 @@
       - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
       - run: ./gradlew dokkaGeneratePublicationHtml --stacktrace
 
-  plugin-tests:
-    name: Plugin tests (TestKit)
+  # Every test set that starts nested builds, each in a job of its own, by its task's name and never by a module's path,
+  # so a module joins by declaring the set.
+  nested-build-set:
+    name: Nested builds (${{ matrix.set }})
     runs-on: ubuntu-latest
     # A task that starts nested builds ends itself after 30 minutes. Twice that holds one such task and the rest of the
     # job, so a nested build that hangs fails its own task, and the reports below are still uploaded.
     timeout-minutes: 60
+    strategy:
+      fail-fast: false
+      matrix:
+        set: [integrationTest, e2eTest, nonfunctionalTest]
     steps:
       - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
         with:
@@ -79,13 +85,22 @@
           distribution: temurin
           java-version: "21"
       - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
-      # Every test set that starts nested builds, by its task's name and never by a module's path, so a module joins by
-      # declaring the set. With --continue each set reports, whatever the outcome of another.
-      - run: ./gradlew integrationTest e2eTest nonfunctionalTest --continue --stacktrace
+      - run: ./gradlew ${{ matrix.set }} --continue --stacktrace
       - if: failure()
         uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
         with:
-          name: plugin-test-reports
+          name: plugin-test-reports-${{ matrix.set }}
           path: |
             */build/reports/tests/
             */build/test-results/
+
+  # One check for the three sets, under the name the ruleset requires. Without always() a failed set would skip this
+  # job, and a skipped job reports success.
+  plugin-tests:
+    name: Plugin tests (TestKit)
+    needs: nested-build-set
+    if: always()
+    runs-on: ubuntu-latest
+    timeout-minutes: 5
+    steps:
+      - run: test "${{ needs.nested-build-set.result }}" = success
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt
@@ -22,12 +22,12 @@
 //endregion
 
 /**
- * Gating tests - the workflows. The three jobs of `ci.yml` have the names that the ruleset on `main` requires, and no
- * filter or condition can skip one. Their commands are the root `build`, the API reference and every test set that
- * starts nested builds, by the tasks' names and never by a module's path. Each job installs the toolchain's JDK, the
- * plugin-test job may last twice as long as one nested-build task, and `contents: read` is the only permission. In
- * every workflow file each action is pinned to a commit, with its release beside it, and `setup-gradle` is at a v5
- * release.
+ * Gating tests - the workflows. Three jobs of `ci.yml` have the names that the ruleset on `main` requires, and no
+ * filter or condition can skip one. The commands are the root `build`, the API reference and every test set that starts
+ * nested builds, by the tasks' names and never by a module's path; each such set has a job of its own, and the job
+ * `Plugin tests (TestKit)` passes only when all of them did. Each job that runs Gradle installs the toolchain's JDK, the
+ * job of a set may last twice as long as one nested-build task, and `contents: read` is the only permission. In every
+ * workflow file each action is pinned to a commit, with its release beside it, and `setup-gradle` is at a v5 release.
  *
  * The Gradle commands of `ci.yml` are three, and `--stacktrace` and `--continue` are their only options. Only a newer
  * push to a pull request cancels a run, never a push to `main`.
@@ -39,9 +39,9 @@
     private val ci: String = readRepositoryFile(".github/workflows/ci.yml").replace("\r", "")
 
     // The values of a pattern's one group in ci.yml, one for each match, in the file's order. That is one value for
-    // each job only when the pattern matches once in each. The plugin-test job is the file's last, so the
-    // test of its limit takes the last match. The patterns tell the levels apart by their indentation: a job's own keys
-    // have four spaces, its steps six, an action's inputs ten.
+    // each job only when the pattern matches once in each. The job of the sets is the file's third, so the test of its
+    // limit takes the third match. The patterns tell the levels apart by their indentation: a job's own keys have four
+    // spaces, its steps six, an action's inputs ten.
     private fun inEachJob(pattern: Regex): List<String> = pattern.findAll(ci).map { it.groupValues[1] }.toList()
 
     // The `uses:` entries of every workflow file, each with the comment that follows it.
@@ -51,7 +51,10 @@
     @JUnitTest
     fun `the CI jobs have the names the ruleset on main requires`() {
         assertEquals(
-            listOf("Build (gradlew build)", "API docs (Dokka)", "Plugin tests (TestKit)"),
+            listOf(
+                "Build (gradlew build)", "API docs (Dokka)",
+                "Nested builds (\${{ matrix.set }})", "Plugin tests (TestKit)",
+            ),
             //language=RegExp
             inEachJob(Regex("""(?m)^ {4}name: (.+)$""")),
         )
@@ -69,13 +72,15 @@
 
     @JUnitTest
     fun `no CI job or command has a condition or continues on an error`() {
-        // Either would let a required check report success for a command that did not run or did not pass. The one
-        // condition in the file is that of the steps that upload reports.
+        // Either would let a required check report success for a command that did not run or did not pass. The two
+        // conditions in the file are that of the steps that upload reports and that of the job that reads the result of
+        // the sets.
         assertEquals(
-            setOf("      - if: failure()"),
+            setOf("      - if: failure()", "    if: always()"),
             ci.lines().filter { it.trimStart(' ', '-').startsWith("if:") }.toSet(),
         )
         assertFalse("continue-on-error:" in ci)
+        assertTrue("      - run: test \"\${{ needs.nested-build-set.result }}\" = success" in ci.lines())
     }
 
     @JUnitTest
@@ -84,14 +89,15 @@
         val commands = inEachJob(Regex("""(?m)^ {6}- run: \./gradlew (.+)$"""))
 
         assertEquals(
-            listOf(setOf("build"), setOf(RepositoryBuild.DOKKA_PUBLICATION_TASK), TestSet.nestedBuildTaskNames),
-            // The task names of each command: its words without the options.
-            commands.map { command -> command.split(" ").filterNot { it.startsWith("--") }.toSet() },
+            listOf("build", RepositoryBuild.DOKKA_PUBLICATION_TASK, "\${{ matrix.set }}"),
+            // The task of each command: what stands before its options.
+            commands.map { it.substringBefore(" --") },
         )
+        assertTrue("        set: [${TestSet.nestedBuildTaskNames.joinToString()}]" in ci.lines())
     }
 
     @JUnitTest
-    fun `every CI job installs the toolchain's JDK`() {
+    fun `every CI job that runs Gradle installs the toolchain's JDK`() {
         assertEquals(
             List(3) { RepositoryBuild.JDK_TOOLCHAIN.toString() },
             //language=RegExp
@@ -100,9 +106,9 @@
     }
 
     @JUnitTest
-    fun `the plugin-test job may last twice as long as one nested-build task`() {
+    fun `the job of a nested-build set may last twice as long as one nested-build task`() {
         //language=RegExp
-        val limit = Duration.ofMinutes(inEachJob(Regex("""(?m)^ {4}timeout-minutes: (\d+)$""")).last().toLong())
+        val limit = Duration.ofMinutes(inEachJob(Regex("""(?m)^ {4}timeout-minutes: (\d+)$"""))[2].toLong())
 
         assertTrue(limit >= RepositoryBuild.NESTED_BUILD_TIMEOUT.multipliedBy(2), "the job's limit is $limit")
     }
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -42,24 +42,26 @@
 
 ## Continuous integration
 
-`.github/workflows/ci.yml` runs three jobs on every push and pull request to `main`, each on a fresh Linux runner with
-a JDK 21:
+`.github/workflows/ci.yml` runs these jobs on every push and pull request to `main`, each on a fresh Linux runner, with
+a JDK 21 where it runs Gradle:
 
 | Job | Runs |
 |---|---|
 | `Build (gradlew build)` | `./gradlew build` |
 | `API docs (Dokka)` | `./gradlew dokkaGeneratePublicationHtml` |
-| `Plugin tests (TestKit)` | `./gradlew integrationTest e2eTest nonfunctionalTest` |
+| `Nested builds (<set>Test)` | `./gradlew <set>Test`, one job for each set that starts nested builds |
+| `Plugin tests (TestKit)` | no Gradle task: it passes when the job of every set did |
 
-- **The jobs' names are a contract.** They are the checks that a ruleset on `main` requires. The ruleset is a repository
-  setting, set by hand outside this tree, so a job is renamed only together with it. `build-logic`'s
-  `WorkflowsGatingTest` checks the names, the commands and that every action is pinned.
+- **Three names are a contract.** `Build (gradlew build)`, `API docs (Dokka)` and `Plugin tests (TestKit)` are the
+  checks that a ruleset on `main` requires. The ruleset is a repository setting, set by hand outside this tree, so one
+  of them is renamed only together with it. `build-logic`'s `WorkflowsGatingTest` checks the names, the commands and
+  that every action is pinned.
 - **A module joins the jobs without a change to the workflow**: the commands name no module, and Gradle runs a named
   task in every module that has it.
 - **Every action is pinned** to the commit of a release, with the release in a comment on the same line. To move a pin,
   read the release's commit with `gh api repos/<owner>/<repository>/commits/<tag> --jq .sha` and change both.
   `setup-gradle` stays on its v5 line: from v6 on, its default caching is a separately licensed component.
-- **A failed build or plugin-test job uploads its reports** as an artifact of the run.
+- **A failed build or nested-build job uploads its reports** as an artifact of the run.
 - **`Plugin [id: ...] was not found` on a hosted run is not always a missing plugin.** Gradle reports any failed
   request for a plugin's marker that way and hides the cause, a 403 or a dropped connection among them.
   `gradle.properties` makes Gradle retry the answers worth a retry for up to 30 seconds. If the message still comes,
```

The split is a contingent change on the same branch, not a stage of [13](#13-sequencing-and-follow-ups): it is applied
only when the first hosted run finds the job at 15 minutes or more, and it is then verified by the next hosted run of
the branch, whose jobs all pass. `README.md` and `CHANGELOG.md` read true either way, since they name the tests and
not the shape of the job.

## 6. File-by-file changes

Signatures carry their failure path. In general: an expected failure (a missing file, a malformed file, a build that
does not behave) is a `Result` or a failing assertion; a call that is wrong in itself (a blank name) throws. A `Result`
is unwrapped with `getOrThrow()` in a test or fixture, so a failing setup fails its test with its cause.

### 6.1 `acceptance-tests/build.gradle.kts`

New. Applies, in this order, `buildframework.kotlin-jvm`, `buildframework.test-sets` and
`buildframework.nested-build-tests`; compiles its tests at Kotlin API version 2.4, `jvmTarget` 17 with
`-Xjdk-release=17`, and Java 17, as `test-harness/build.gradle.kts` does (Gradle's own Kotlin standard library 2.4.0 is
on a TestKit test's class path beside the module's). Declares `testSets { declare(TestSet.GATING, TestSet.E2E,
TestSet.NONFUNCTIONAL) }` after the kind's plugin, since `buildframework.test-sets` refuses a declaration before it. It
depends on `testImplementation(project(":test-harness"))`, and adds no logging backend, as the other consumers of the
harness. It applies no `buildframework.publication`.

```kotlin
val frameworkModules = listOf("build-base", "build-catalog", "build-jvm-library", "build-publishing")
val repositoryDir = isolated.rootProject.projectDirectory

listOf("e2eTest", "nonfunctionalTest").forEach { name ->
    tasks.named<Test>(name) {
        frameworkModules.forEach { module ->
            dependsOn(":$module:publishAllPublicationsToTestRepository")
            inputs.dir(repositoryDir.dir("$module/build/test-repo"))
                .withPropertyName("published${module}").withPathSensitivity(PathSensitivity.RELATIVE)
        }
        systemProperty("buildframework.repository.dir", repositoryDir.asFile.absolutePath)
        systemProperty("buildframework.acceptance.version", version.toString())
    }
}
listOf("gatingTest", "test").forEach { name -> tasks.named<Test>(name) { /* repository dir, the script and the set folders as inputs */ } }
```

The last block is `test-harness`'s, with the module's own script as the file input and the set folders with
`ignoreEmptyDirectories(false)`. The module's property names are `buildframework.repository.dir` (the harness's) and
`buildframework.acceptance.version`; the markers' two properties are theirs. Lifecycle events logged: none (a build
script).

### 6.2 `settings.gradle.kts`

`include("acceptance-tests")` as the first include line, before `build-base`, in alphabetical order, with the comment
above the list unchanged.

### 6.3 `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/`

New files; every file opens with the organization's region comments for imports and a class KDoc "End-to-end tests - …",
"Nonfunctional tests - …" or "Gating tests - …" that says what its tests show.

| File | What it is |
|---|---|
| `gating/build/acceptance/TestSetsGatingTest.kt` | The house pattern: the folders of the module's test sources equal the sets its script declares (`e2e`, `gating`, `nonfunctional`), read through `repositoryDirectory`. |
| `gating/build/acceptance/AcceptanceModuleGatingTest.kt` | The script applies the three conventions in order and no publication convention; `e2eTest` and `nonfunctionalTest` each depend on all four `publishAllPublicationsToTestRepository` tasks; the settings include the module. A text check of the script, as `MarkersPublicationGatingTest` does for its module. |
| `e2e/build/acceptance/PluginModuleFilesEndToEndTest.kt` | [5.3](#53-the-frameworks-own-files). No nested build. |
| `e2e/build/acceptance/MarkerArtifactsEndToEndTest.kt` | [5.3](#53-the-frameworks-own-files) and [5.5](#55-assumption-a11-as-far-as-a-file-repository-proves-it). No nested build. |
| `e2e/build/acceptance/PublishedCatalogEndToEndTest.kt` | [5.3](#53-the-frameworks-own-files). No nested build. |
| `e2e/build/acceptance/LibraryConventionsEndToEndTest.kt` | [5.4](#54-the-library-that-applies-the-framework-by-alias). Three nested builds. |
| `e2e/build/acceptance/LibraryReleaseEndToEndTest.kt` | [5.6](#56-the-library-published-signed-and-resolved). Seven nested builds in two workspaces. |
| `e2e/build/acceptance/RootScriptsEndToEndTest.kt` | [5.7](#57-root-scripts-and-the-builds-around-them). Thirteen nested builds in one workspace. |
| `e2e/build/acceptance/BasePluginEndToEndTest.kt` | [5.7](#57-root-scripts-and-the-builds-around-them). Two. |
| `e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt` | [5.7](#57-root-scripts-and-the-builds-around-them). One. |
| `e2e/build/acceptance/LibraryConventionEndToEndTest.kt` | [5.7](#57-root-scripts-and-the-builds-around-them). One. |
| `nonfunctional/build/acceptance/ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.kt` | [5.8](#58-the-nonfunctional-set). Three. |
| `support/acceptance/AcceptanceRepositories.kt` | Builds the four `FileRepository` values and the `PluginSource.Published`. |
| `support/acceptance/FrameworkFilesFixture.kt` | A version directory and its files, normalised. |
| `support/acceptance/LibrarySample.kt` | The library's sources, script, settings, the probe, the violation, the detekt file, the folder `core` that no project owns, and the two additions the properties `umbrellaOn` and `snapshotDependency` switch on. |

Every nested-build class is `@TestInstance(PER_CLASS)`, creates its workspace with a short label (`lc`, `lr`, `ls`, `rs`,
`bp`, `fv`, `cv`, `ci`) because paths on Windows are deep, builds in `@BeforeAll` through
`NestedBuild(workspace, injectPluginClasspath = false)` and closes the workspace in `@AfterAll`. Failures a test expects
are `buildAndFail` results; a setup that fails (`write`, `create`) fails the class with its `Result`'s cause.

Concurrency: the nested builds of one class run in sequence on the calling thread; the TestKit home is shared and its
use is serialised by the single-permit lock `buildframework.nested-build-tests` installs, as for every other module.
Mutability: the fixtures hold `val`s and read-only collections; the only mutable state is each class's `lateinit var`
set of `BuildResult`s, written once in `@BeforeAll`.

### 6.4 `test-harness` (main)

All new members are `public`, carry KDoc with `@param`, `@return` and `@throws`, and log with `kotlin-logging` at
`debug` on success and `warn` with the cause on a failure, as `JarClasses.majors` does.

- **`support/build/CatalogToml.kt`** (moved from `build-catalog`, `internal` made `public`; behaviour unchanged):
  `public class CatalogToml` with `tableNames`, `versions()`, `libraries()`, `plugins()`, `aliases()` and a companion with
  `parse(text: String): Result<CatalogToml>` (a failure holds an `IllegalArgumentException` whose message starts with
  `line <n>:`) and `normalized(alias: String): String`. Immutable once parsed. The KDoc keeps its known limits (a quoted
  key's quotes stay in the alias; one entry per line; the tables it reads).
- **`support/build/PublishedFiles.kt`**: `public fun Path.moduleDirectory(group: String, artifact: String, version:
  String): Path` (pure), `public fun Path.fileNames(): List<String>` (a read-only sorted list; empty when not a
  directory; throws `java.io.IOException` if the listing fails, documented), `public fun List<String>.withoutChecksums():
  List<String>`.
- **`support/build/BuildOutput.kt`**: `public fun String.configurationCacheProblems(): List<String>` (every match of
  `\d+ problems? (was|were) found`; empty when none).
- **`support/build/JarClasses.kt`**: `public fun kotlinMetadataVersions(jar: Path): Result<Map<String, List<Int>>>`. For
  each class entry that carries `@kotlin.Metadata`, the elements of its `mv`; a class without the annotation is absent
  from the map. It reads the constant pool and the class's `RuntimeVisibleAnnotations` attribute with
  `java.io.DataInputStream` and uses no new dependency. The failure is a `Result.failure` holding an
  `IllegalStateException` that names the entry when it is not a class file (wrong magic number, a constant-pool tag it
  does not know, a truncated entry), or the `IOException` when the file is missing or is not a zip. Logs the number of
  classes read at `debug`, a failure at `warn`.
- **`support/build/SampleProject.kt`**: `settings(source, rootProjectName, includes, pluginManagementStatements,
  dependencyResolutionStatements: List<String> = emptyList())`, written last inside `dependencyResolutionManagement`
  after `repositories`; `singleProject` and `multiProject` gain the same trailing parameter and pass it through. An
  empty list writes the same text as today, so no existing sample changes. KDoc updated.

### 6.5 `test-harness` (tests)

| File | Change |
|---|---|
| `test/.../support/harness/PublishedFiles.kt`, `BuildOutput.kt` | Deleted: the helpers are in main. |
| `component/harness/PublishedFilesComponentTest.kt` → `component/build/PublishedFilesComponentTest.kt` | Moved with the subject's package; imports `com.spartanlabs.testing.support.build.fileNames`. |
| `deterministic/harness/PublishedFilesDeterministicTest.kt`, `BuildOutputDeterministicTest.kt` → `deterministic/build/` | Moved; imports follow. |
| `deterministic/build/CatalogTomlDeterministicTest.kt` | Moved from `build-catalog`; the package is `com.spartanlabs.testing.deterministic.build`; its cases are unchanged. |
| `component/build/JarClassesComponentTest.kt` | Gains the cases of `kotlinMetadataVersions`: a class compiled in the test with `javax.tools` that declares `package kotlin; public @interface Metadata { int[] mv() default {}; }` (`RUNTIME` retention) and a class annotated `@kotlin.Metadata(mv = {2, 4, 0})` gives `[2, 4, 0]` for the annotated class and nothing for an unannotated one; a jar of a text that is not a class fails naming the entry; a missing file fails. |
| `gating/build/BuildSupportGatingTest.kt` | One check each for the catalog reader (a two-line `[plugins]` file) and the problem line reader; the KDoc says what the harness's parts are, with the two added. |
| `deterministic/build/SampleProjectDeterministicTest.kt` | Cases: the new parameter's statements appear last inside `dependencyResolutionManagement`, once each; an empty list gives the text as before; the factories pass it through. |
| the seven integration and nonfunctional tests that import the helpers ([2.1](#21-the-code-today)) | Imports change from `support.harness` to `support.build`; nothing else. |

### 6.6 `test-harness/build.gradle.kts`

No change. (The component test of the reader compiles Java in the test with `javax.tools`, which the JDK provides, and
adds no dependency.)

### 6.7 `acceptance-tests` records

The module has no `api/` folder and no CHANGELOG of its own; it is unpublished.

### 6.8 `build-catalog`

- `src/test/kotlin/com/spartanlabs/testing/support/catalog/CatalogToml.kt` is deleted; `PublishedCatalog.kt` and
  `CatalogPluginsGatingTest.kt` import `com.spartanlabs.testing.support.build.CatalogToml`.
- `src/test/kotlin/com/spartanlabs/testing/deterministic/build/catalog/CatalogTomlDeterministicTest.kt` is deleted (it
  moves to the harness, [6.5](#65-test-harness-tests)), and with it the folder `deterministic/`: the module has no
  deterministic test left.
- `build.gradle.kts:49`: `testSets { declare(TestSet.GATING, TestSet.DETERMINISTIC) }` becomes
  `testSets { declare(TestSet.GATING) }`. A declared set with no test fails its task (`isFailOnNoMatchingTests`,
  `TestSetsExtension.kt:88`), and the module's set folders must equal its declaration. Nothing else in the script
  changes: its tests already depend on the harness, and its comments name no set.
- `src/test/kotlin/com/spartanlabs/testing/gating/build/catalog/TestSetsGatingTest.kt:37`: the expected folders are
  `listOf("gating")`. The second assertion, that the folders equal the declared sets, and the KDoc are unchanged.

### 6.9 `build-logic`

`RootBuildFilesGatingTest.kt:106-118`: the expected list of the root settings' includes gains `acceptance-tests` first.
The test that the Dokka aggregate's members are the published modules (`:201-209`) stays.
`ConventionsApplyGatingTest` and the other tests are untouched: the case of a version catalog module
(`ConventionsApplyGatingTest.kt:113-125`) declares the gating and deterministic sets on an in-memory project of that
kind to show that the conventions register the sets' tasks, which holds whatever a module declares; it is not
`build-catalog`'s script. If the split patch applies, `WorkflowsGatingTest.kt` changes as in
[5.9](#59-assumption-a9-and-the-split).

### 6.10 Documentation files

`README.md`, `CONTRIBUTING.md` and `CHANGELOG.md`: [8](#8-documentation-impact).

## 7. Logging events

R-30: the harness's new members log as the existing ones do. The test code in `acceptance-tests` logs nothing of its
own: an assertion carries its cause in its message.

| Event | Level | Where |
|---|---|---|
| The classes with Kotlin metadata read from a jar | `debug` | `JarClasses.kotlinMetadataVersions` |
| A jar or class entry that cannot be read as a class file | `warn`, with the cause | `JarClasses.kotlinMetadataVersions` |
| A catalog file that does not parse | none: the `Result` carries the failure to the caller, as before the move | `CatalogToml.parse` |
| A nested build's start, its task names and its duration | `info`, by the harness as before | `NestedBuild` |

## 8. Documentation impact

- **Level 1** (inline documentation): the KDoc of every new public member of the harness ([6.4](#64-test-harness-main)),
  each with `@param`, `@return` and `@throws`; the class KDoc of every new test class; the comment above the module's
  e2e wiring, which says why the set depends on the four modules by path and what the system properties are; the KDoc of
  `SampleProject.settings`, `singleProject` and `multiProject` for the new parameter; the class KDoc of
  `BuildSupportGatingTest` for the harness's parts.
- **Level 2** (the API reference): none. The harness and the module are not members of the Dokka aggregate. A
  `./gradlew dokkaGeneratePublicationHtml` run is not affected.
- **Level 3**:
  - **`README.md`.** Testing (`:388-399`): a paragraph for this unit, which says that `acceptance-tests` runs the
    framework's published files and a library that applies the plugins by alias, that its sets are `e2e`, `nonfunctional`
    and `gating`, that a nested-build run publishes the four modules first, and what A11's file-repository proof covers
    and what waits for the first release. Building (`:370-386`): the list of what `./gradlew build` runs gains the new
    module's gating tests, and names `build-catalog`'s gating tests alone (`:377`). The figures at `:396-397` ("about
    1.5 GB", "about eleven minutes") are corrected from the measurement of stage `verification` where they move. Status
    (`:6-10`): unchanged unless the measurement moves what it says.
  - **`CONTRIBUTING.md`.** The commands table (`:20-31`): the row of the nested-build sets (`:27`) with the measured
    figures; a row `./gradlew :acceptance-tests:gatingTest` (what the module's `check` runs); the row of
    `./gradlew :build-catalog:check` (`:29`) names the module's gating tests alone. The test-harness section
    (`:161-190`): the moved helpers and the new reader, the parameter, and that `buildframework.repository.dir` is also set
    on `acceptance-tests`'s two nested-build sets. A short section for the module: what it holds, how the sets reach the
    four modules (the wiring of [5.1](#51-the-module-and-what-reaches-its-tests)), that it never publishes and reads no key,
    and that a new framework-line module is added to its list of four. The commit scopes (`:205-208`): `acceptance-tests`
    joins the list, as each module's scope does when the module arrives. The CI table only if the split patch applies
    (the patch changes it).
  - **Root `CHANGELOG.md`.** One `### Added` entry under `## [Unreleased]`, in the form of the other units': the module
    `acceptance-tests` with its sets and what they prove, and the harness's moved reader, helpers and parameter in the
    same entry (the harness's own changes are part of this unit). No entry for `markers-core/CHANGELOG.md`: nothing of the
    markers moves.
  - **The design documents**: when the build is recorded, the architecture's section 6.9 gets a dated note that the
    catalog has no jar of any kind, and what A11's file-repository proof covers and what it does not. Neither is part of
    the implementation's change.
- **Level 4**: `docs/dashboards/` draws `acceptance-tests` as planned (`systems.json`); it is brought to the build when
  the work is recorded as built (R-136). No stage of this unit writes it.

## 9. Test plan

The sets are R-12's. Each new test is placed by set and path. The counts are the plan's targets; the implementation record
holds the counts as built.

### 9.1 `acceptance-tests`

| Set | Package | Path (under `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/`) | Class | Behaviours locked down |
|---|---|---|---|---|
| gating | `gating.build.acceptance` | `gating/build/acceptance/` | `TestSetsGatingTest` | The set folders equal the declared sets. |
| gating | `gating.build.acceptance` | `gating/build/acceptance/` | `AcceptanceModuleGatingTest` | Conventions in order; no publication convention; `e2eTest` and `nonfunctionalTest` depend on the four publish tasks; the settings include the module. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `PluginModuleFilesEndToEndTest` | Per plugin module: the file set and no signature, the classes' major 61, the metadata `[2, 4, 0]`, `org.gradle.jvm.version` 17, the plugin class and descriptor, the sources and javadoc jars, the POM's dependencies and entries. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `MarkerArtifactsEndToEndTest` | The three markers: coordinates, `pom` packaging, one dependency, entries non-blank, no signature; every group under the namespace. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `PublishedCatalogEndToEndTest` | The files and no jar; `toml` packaging; the three ids at the build's version; the five tools at the repository's versions. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `LibraryConventionsEndToEndTest` | The library gets each convention with its own setting ([5.4](#54-the-library-that-applies-the-framework-by-alias)); the five check names, three SUCCESS and two SKIPPED; both umbrella checks fail with the setting on, each on the folder no project owns. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `LibraryReleaseEndToEndTest` | Unsigned snapshot; signed release; the tag in three forms and a wrong tag; the Groovy-JSON reading; the consumer resolves the release. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `RootScriptsEndToEndTest` | Cases a to m of [5.7](#57-root-scripts-and-the-builds-around-them). |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `BasePluginEndToEndTest` | The base plugin from a repository by alias, in a library of two modules with its root lines and without them: `check` passes, and detekt reads the library's own file. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `FrameworkVersionsEndToEndTest` | Two framework versions fail with the message naming both. |
| e2e | `e2e.build.acceptance` | `e2e/build/acceptance/` | `LibraryConventionEndToEndTest` | A library's own convention plugin, taking the publishing plugin's marker from a repository, sets the blocks the module gets. |
| nonfunctional | `nonfunctional.build.acceptance` | `nonfunctional/build/acceptance/` | `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` | The cache stores and reuses with no problem; one publication under isolated projects. |

Nested builds added: `LibraryConventionsEndToEndTest` 3, `LibraryReleaseEndToEndTest` 7, `RootScriptsEndToEndTest` 13,
`BasePluginEndToEndTest` 2, `FrameworkVersionsEndToEndTest` 1, `LibraryConventionEndToEndTest` 1,
`ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` 3: **30** nested builds in eight library, root and consumer
workspaces; the builds after the first of a workspace reuse the TestKit home's plugins and, where the configuration is
unchanged, its cache. The cost of [#46][i46] is kept down by: one build per case and many assertions on it; PER_CLASS;
one workspace for the thirteen root cases and for the library's builds; only versions that other sets fetch
(the Kotlin plugin 2.5.0 and 2.2.0, Dokka 2.3.1, detekt, the validator, the Maven publish plugin, JUnit, logback and
`kotlin-dsl`'s dependencies); and no retry property in any sample.

### 9.2 `test-harness`

| Set | Path (under `test-harness/src/test/kotlin/com/spartanlabs/testing/`) | Class | Behaviours |
|---|---|---|---|
| deterministic | `deterministic/build/CatalogTomlDeterministicTest.kt` | `CatalogTomlDeterministicTest` | Moved; the cases of the source form, the generated form, refusals and normalisation as before. |
| deterministic | `deterministic/build/PublishedFilesDeterministicTest.kt`, `BuildOutputDeterministicTest.kt` | same names | Moved; unchanged. |
| deterministic | `deterministic/build/SampleProjectDeterministicTest.kt` | same | The new parameter. |
| component | `component/build/PublishedFilesComponentTest.kt` | same | Moved; unchanged. |
| component | `component/build/JarClassesComponentTest.kt` | same | `kotlinMetadataVersions`. |
| gating | `gating/build/BuildSupportGatingTest.kt` | same | The two added checks. |

### 9.3 `build-catalog`, `build-logic`

`build-catalog`: no new test. `CatalogPluginsGatingTest` and its siblings pass with the import changed, and
`TestSetsGatingTest` expects the one folder `gating`, the set the script now declares alone.
`build-logic`: `RootBuildFilesGatingTest` (the includes' list); `WorkflowsGatingTest` only if the split applies.

### 9.4 What cannot be automated

- **A9's hosted time**, which only a hosted run of the pushed branch shows, read before the merge
  ([5.9](#59-assumption-a9-and-the-split)).
- **Central's acceptance of the framework's artifacts and the signature of the framework's own files** (the first
  release, [#14][i14]).
- **A defect that a test exposes**, which the implementation reports rather than fixes ([1](#1-requirements)).
- **A reading of the work machine**: the measurement figures vary with the connection and with other builds on the
  machine; the README's words say "about".

### 9.5 Runs (R-1025)

Only tests that exercise the change are planned:

| When | Command | Why it exercises the change |
|---|---|---|
| stage `harness` | `./gradlew :test-harness:test :build-catalog:test` | The moved helpers and the reader (gating, component, deterministic) and `build-catalog`'s tests, which now import the moved class and hold the module's set folders to its declaration of the gating set alone. |
| stage `harness` | `./gradlew :test-harness:compileTestKotlin` | The seven nested-build test classes that import the helpers compile; their nested-build sets are not run, since only an import changed. |
| stage `module` | `./gradlew :acceptance-tests:gatingTest :build-logic:test --tests '*RootBuildFilesGatingTest'` | The module's gating tests and the settings' list. |
| stages `own-files` to `nonfunctional` | `./gradlew :acceptance-tests:e2eTest --tests '<class>'` and `:acceptance-tests:nonfunctionalTest`, class by class, with `-Dorg.gradle.unsafe.isolated-projects=true` once | The new tests. |
| stage `verification` | `./gradlew build`, `./gradlew :build-logic:check`, then `./gradlew integrationTest e2eTest nonfunctionalTest --continue` from an empty TestKit home, and `./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest -Dorg.gradle.unsafe.isolated-projects=true` | The whole change; the nested-build run is the A9 measurement, and the only run of other modules' nested-build sets, because the root lifecycle tasks run them; the last run configures the module's wiring with isolated projects on (assumption 1). |

The nested-build sets of `build-base`, `build-jvm-library`, `build-publishing`, `markers-core` and the harness are not
run in the earlier stages: no code of theirs changes beyond an import, which a compile proves. The first full run is the
measurement.

## 10. Risks and edge cases

- **A test finds a defect.** The working rule of [1](#1-requirements) applies. Defects a planned test may expose, with
  the cause where known, none planned to be fixed here:
  - [#33][i33]: the POMs state `scm:git:git://…` and the licence as "The Apache License, Version 2.0" over `http`. The
    POM-entry assertions are present-and-not-blank only; no test pins the scheme or the licence text.
  - [#34][i34]: `build-jvm-library` publishes `build-base` in runtime scope (`build-jvm-library/build.gradle.kts:36`), so a
    convention that takes the JVM library plugin's marker alone cannot compile `spartanBuild`. The POM assertion names
    `build-base` in that POM by group, artifact and version and leaves its scope unasserted, so it holds before #34's fix
    and after it; the module's own `PublishedPluginGatingTest` pins `runtime` (`PublishedPluginGatingTest.kt:62`) and
    changes with the fix. The convention case uses the publishing plugin's marker, whose `build-base` is in compile
    scope.
  - [#36][i36]: the framework's own publication calls `publishToMavenCentral()` with no arguments
    (`buildframework.publication.gradle.kts:34`), so a Gradle property can make an upload release; the publishing
    plugin's own call passes `automaticRelease = false` (`Publication.kt:55`) and is not affected. No test sets the
    property, and none uploads.
  - [#37][i37]: the JVM library plugin applied in a root project with a project below fails under isolated projects. No
    sample applies a framework plugin in its root project; roots hold only `apply false` lines.
  - [#39][i39]: the publication convention's Kotlin/JVM branch does not name its javadoc jar. The three published plugin
    modules take the plugin-module branch, which names Dokka's, so the javadoc assertions read what is published now and
    never reach the branch.
  - [#46][i46]: Maven Central's rate limit on nested builds; this unit adds 30 and keeps them few and reusing (above). A
    failure of one on an HTTP 429 is that issue's, not a defect of a test.
  - **Under isolated projects**, a library's root that applies Dokka for the aggregate is a case no test of the repository
    has run yet ([5.8](#58-the-nonfunctional-set), build 3). A failure there that is the plugins' is a defect to report,
    not a case to drop.
  - The module's `build.gradle.kts` reads the four modules' `build/test-repo`; if a module's publication changes its folder,
    the tests fail naming the folder.
- **Snapshot file names.** A snapshot's files carry a timestamp that changes on every publish; the fixture replaces it,
  and the tests never name one. A release's files carry none, and its version directory no `maven-metadata.xml`; the
  same tests hold there ([5.3](#53-the-frameworks-own-files)).
- **A stale cache of a snapshot.** Assumption 6.
- **Windows paths.** Short workspace labels, and the library's own repository folder inside the workspace, keep the
  deepest path under the limit; a class that fails on a path length is reported.
- **Crash logs.** `hs_err_pid*.log` and `replay_pid*.log` ride in no commit.
- **Platform.** The tests that read a key or sign take no property of the machine; the environment is scrubbed by the
  harness. A test of the signed release is the only one that signs.
- **Isolated projects.** Assumption 1; the module's script reads no other project's model.
- **Compatibility for consumers.** The harness is unpublished, so the moved and added public members break no consumer;
  beside the harness's own tests and the new module, `build-catalog`'s tests are the only code that uses them. The
  additive parameter keeps every existing call as it was.
- **Performance.** A9 ([5.9](#59-assumption-a9-and-the-split)).
- **Cross-repo impact.** None; no other repository reads this one's tests.

## 11. Version control

- **Branch:** `feat/issue-12-acceptance-tests`, which exists and is checked out; this plan proposes no other.
- **Units that land together, as one coherent change, in this order:**
  1. `feat(test-harness): move the catalog reader and the published-file helpers in and read Kotlin metadata versions`:
     `CatalogToml`, the helpers, `JarClasses.kotlinMetadataVersions`, the `SampleProject` parameter, the harness's tests
     and the seven tests whose imports change, and `build-catalog`'s import, deletion and declaration of the gating set
     alone. It stands alone, and the module of the second unit depends on it, so it lands first.
  2. `feat(acceptance-tests): add the module and its end-to-end and nonfunctional tests`: the module, its script, the
     include in `settings.gradle.kts`, the includes' list of `RootBuildFilesGatingTest`, and every file under
     `acceptance-tests/`. The include and the gating list land with the module, because the root `build` runs the list's
     test.
  3. `docs: describe the acceptance tests and record their plan`: this plan, its records, the README, `CONTRIBUTING.md`
     and the root `CHANGELOG.md`. The plan and its records are committed with the work.
  4. `ci: split the plugin tests by set` (scope `ci`), only if the first hosted run of the branch finds the job at 15
     minutes or more: the patch of [5.9](#59-assumption-a9-and-the-split) with its `CONTRIBUTING.md` hunk.
- **Kept out of every commit of this work:** the working-tree changes to the boards under `docs/plans/` (`board.js`,
  `board.json`, `index.html`, and each issue folder's `plan.js`, `plan.json` and `dashboard.html`) are the boards' own; no
  step edits them. `hs_err_pid*.log` and `replay_pid*.log` files.
- **Commit scopes** for this work: `test-harness`, `acceptance-tests` (one of "the scopes the other modules add as they
  arrive", `CONTRIBUTING.md:207-208`, which the module adds to that list), `docs`, and `ci` if the split applies. Each commit carries the trailer the
  organization's commit guidelines ask for.
- **Versions:** neither `version` nor `markersVersion` moves; both stay `1.0.0-SNAPSHOT`.

## 12. Interfaces with sibling units

### Expects from

| Unit (slug, issue) | What this unit relies on | Pinned to |
|---|---|---|
| `repository-build` ([#3][i3]) | The conventions `buildframework.kotlin-jvm`, `buildframework.test-sets` (declaration after the kind's plugin) and `buildframework.nested-build-tests`; `TestSet.GATING`, `E2E`, `NONFUNCTIONAL`; the root lifecycle tasks; `buildframework.publication`'s `test` repository at `<module>/build/test-repo` and its unsigned test publication; the repositories mode. | `settings.gradle.kts:13`, `:24-30`; `build-logic/src/main/kotlin/buildframework.publication.gradle.kts`; `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt` (`addTestRepository`, `signsFor`) and `RepositoryBuild.kt` (`TEST_REPOSITORY_NAME`, `NESTED_BUILD_TIMEOUT`) |
| `test-harness` ([#4][i4]) | `PluginSource.Published(repositories: List<FileRepository>, version: String)`; `FileRepository(name, url: URI, groups: Set<String>)`; `SampleProject.settings/singleProject/multiProject/withFile/withGradleProperty/withResolutionReport/under`; `ProjectWorkspace.create/write/resolve/close`; `NestedBuild.build/buildAndFail`; `JarClasses.majors/entries`; `PomFile.parse`; `ModuleMetadata.parse/jvmVersion/variant`; `ResolutionReport.read`; `ThrowawayPgpKey.generate/asPropertyValue`; `repositoryDirectory`, `catalogVersion`, `REPOSITORY_PROPERTY`. | `PluginSource.kt:61`; `FileRepository.kt:24`; `SampleProject.kt:26`, `:75`, `:98`, `:171`, `:210`, `:244`; `ProjectWorkspace.kt:45`, `:148`; `NestedBuild.kt:53`, `:113`, `:126`; `JarClasses.kt:32`, `:58`; `PomFile.kt:95`; `ModuleMetadata.kt:60`, `:115`; `ResolutionReport.kt:99`; `ThrowawayPgpKey.kt:63`, `:101`; `RepositoryFiles.kt:12`, `:19`, `:39` |
| `ci` ([#5][i5]) | The command that runs the three sets by name; the split patch's base files. | `.github/workflows/ci.yml:84`; `5-ci/plan.md` section 6.4; `WorkflowsGatingTest.kt` |
| `base-plugin` ([#6][i6]) | `io.github.spartanlaboratories.build.base`, the settings `spartanBuild { javaFloor, kotlinLanguageVersion, kotlinApiVersion, experimentalMarker, testSets { packageRoot, packageSuffix }, staticAnalysis { configFile } }`, the layered detekt configuration, the named test sets. | `README.md:11-50`; `build-base/build.gradle.kts:21-22` |
| `jvm-library-plugin` ([#7][i7]) | `io.github.spartanlaboratories.build.jvm-library`, the version check before anything else, explicit API mode, the validator tasks `apiDump` and `apiCheck`, the published `org.gradle.jvm.version`. | `BuildJvmLibraryPlugin.kt:49`; `README.md:52-135` |
| `publishing-plugin` ([#8][i8]) | `io.github.spartanlaboratories.build.publishing`, the four blocks, the refusals, the signing rule, the publication named `maven`. | `BuildPublishingPlugin.kt:41-85`; `SupportedModule.kt:23-42`; `README.md:138-286` |
| `publication-checks` ([#9][i9]) | The five task names and their wiring, the release-tag property, the Groovy JSON reading. | `Checks.kt:17-32`, `:128`; `JavaFloorScan.kt:109`; `ReleasableMetadataScan.kt:68` |
| `version-catalog` ([#10][i10]) | The catalog's coordinates, aliases (three framework plugins at the build's version and five tools), accessors for a catalog named `spartan`, and `.toml` packaging with no jar. | `build-catalog/build.gradle.kts:41-`; `README.md:293-331` |
| `markers` ([#11][i11]) | `markers-core` declares `e2e` itself and wires it by `dependsOn("publishAllPublicationsToTestRepository")` and two system properties of its own naming, which this unit does not reuse; the test publication is unsigned at every version. | `markers-core/build.gradle.kts:64-74` |

### Provides to

| Unit | What it gets |
|---|---|
| `first-release` ([#14][i14]) | The module `acceptance-tests` and its `e2e` set, where #14 adds the test that compiles each snippet of the README's account; the statement of what a file repository proved of A11 and what Central's acceptance is left ([5.5](#55-assumption-a11-as-far-as-a-file-repository-proves-it)); the sample library, whose script is a model for the README's snippets; the measurement of A9 on the work machine and the hosted job's time. Every test reads the build's version, so the module runs unchanged on the release's commit at `1.0.0`, where the test publication is unsigned as at a snapshot ([5.3](#53-the-frameworks-own-files)). |
| `test-harness` and `acceptance-tests` built by the latest release ([#23][i23], an open issue outside the design's units) | The module as the second of the two unpublished Kotlin/JVM modules that issue builds by the latest release; its script applies the Kotlin/JVM conventions `build-logic` supplies today. |
| `project-site` ([#13][i13]) | Nothing: the module has no public API and is no member of the Dokka aggregate. |
| The open issues the tests come near | The assertions' limits ([10](#10-risks-and-edge-cases)) so each issue's fix changes a named assertion and no more. |

## 13. Sequencing and follow-ups

The stages land in order on the one branch. `harness` first, because the module imports from it; `module` before any test
of the module; `prose` after the tests, since its figures come from them.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `harness` | The harness's moves and additions | The harness holds the catalog reader, the published-file helpers, a Kotlin metadata reader and a settings parameter, tested there. | work | `harness-toml: Move the catalog reader`; `harness-files: Move the published-file helpers and the problem reader`; `harness-metadata: Read Kotlin metadata versions`; `harness-settings: Add the settings parameter` |
| `module` | The module and its wiring | The module `acceptance-tests` is included, declares its three sets, reaches the four modules' test repositories and is listed in the root settings test. | work | `module-script: Write the build script`; `module-include: Include the module`; `module-gating: Write its gating tests and the includes' list` |
| `own-files` | The framework's own files | The tests read the four modules' published files and check them. | work | `own-files-fixture: Write the fixture`; `own-files-plugins: Check the plugin modules and the markers`; `own-files-catalog: Check the catalog` |
| `library` | The library's acceptance | A library that applies the plugins by alias gets the conventions with its own settings, publishes signed and unsigned, and is resolved. | work | `library-sample: Write the sample`; `library-conventions: Show each convention`; `library-release: Publish, sign and resolve`; `library-checks: Show the checks and the release tag` |
| `roots` | Root scripts and the builds around them | The root scripts a library can and cannot have, the base plugin, two versions and a library's own convention are tested from the repositories. | work | `roots-scripts: The thirteen root cases`; `roots-base: The base plugin in two modules`; `roots-versions: Two framework versions`; `roots-convention: A library's own convention` |
| `nonfunctional` | The cache and isolated projects | A published library builds with the configuration cache stored, reused and under isolated projects. | work | `nonfunctional-cache: The cache`; `nonfunctional-isolated: Isolated projects` |
| `prose` | The prose | The README, `CONTRIBUTING.md` and the changelog describe the module and its sets. | work | `prose-readme: Write the README's Testing paragraph and its Building list`; `prose-contributing: Write CONTRIBUTING's rows and the module's section`; `prose-changelog: Write the changelog entry` |
| `verification` | The verification | The repository builds with its tests green, the new sets pass from an empty TestKit home, the time and the home's size are measured, and both version lines are unchanged. | check | `verify-build: ./gradlew build`; `verify-logic: ./gradlew :build-logic:check`; `verify-sets: The three nested-build sets from an empty TestKit home`; `verify-isolated: The module's two sets with isolated projects on`; `verify-versions: Both version lines` |

Work in the order of the table. In `own-files`, `library` and `roots` the implementation confirms the assumptions of
[3](#3-assumptions) one at a time with the first test that meets each; where one fails, the working rule of
[1](#1-requirements) applies.

**Follow-ups left for later:**

- The README's account of how a library applies the framework, with the test that compiles its snippets: [#14][i14].
- The pass case of the umbrella checks, with the construction of an umbrella module: [#17][i17].
- The case of the JVM library marker alone as a convention's dependency: with the fix of [#34][i34].
- The pin of the validator's refusal of nested library projects: none planned; [#19][i19] retires it.
- Signing and Central's acceptance of the framework's own artifacts: the first release.

## 14. Considerations

None.

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i34]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
