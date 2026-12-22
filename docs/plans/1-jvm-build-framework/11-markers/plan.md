# Plan: the markers module

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#11][i11], "The markers module", unit 9 of the twelve in the
  design of [#1][i1] ("JVM build framework: convention plugins, version catalog and the organization's markers"). The same
  change fixes [#32][i32], "A test publication is signed with the machine's own signing key": the markers' end-to-end
  test is the first test that publishes to a module's `test` repository in this repository's own build, where a machine's
  signing key would sign the publication. The landing closes both.
- **Architecture:** [`../architecture.md`](../architecture.md), unit 9, slug `markers` (section 11, row 9; the design in
  sections 3 (assumptions A5 and A6), 5 (the layout), 6.1 (the repository build and its conventions), 6.2 (the catalogs),
  6.7 (the markers), 7.3 (where each part is tested), 8.7 (the markers' version line and changelog) and 9 (extension and
  stability) of the same file). What the landed units hand this one is in section 4 of each of their `consequences.md`,
  from [`../3-repository-build/`](../3-repository-build/consequences.md#4-sibling-units) to
  [`../10-published-version-catalog/`](../10-published-version-catalog/consequences.md#4-sibling-units); what the later
  units take from this one is in [`../consequences.md`](../consequences.md#6-sibling-units) section 6. The research this
  plan rests on is [`../research/markers-multiplatform-publication.md`](../research/markers-multiplatform-publication.md).
- **Branch:** `feat/issue-11-markers`, cut from `main` at `3571fa9`. This plan document is committed with the work it
  describes.
- **What this plans:** the module `markers-core`, a Kotlin Multiplatform library with one JVM target that publishes
  `@SupportedExtension` in the package `com.spartanlabs.annotation` on the markers' own version line; the unpublished
  module `markers-core-commoncheck`, which compiles the same sources for JavaScript; the three conventions in
  `build-logic` they take (`buildframework.markers-line`, `buildframework.multiplatform-library`,
  `buildframework.common-check`), the multiplatform kind of `buildframework.publication` and the rework of
  `buildframework.test-sets` that lets a multiplatform module declare test sets; the signing rule of #32, which the
  publication convention holds for every published module; the tests that prove the publication, the two floors the
  markers promise and the consumers that read them; and the documents that move with them.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT`
  (`gradle.properties:6`, `:9`); the release is a later unit's, [#14][i14].

## 1. Requirements

1. **The module.** `markers-core` is a project of the root build, directly under the repository root in a directory of the
   same name, with the coordinates `io.github.spartanlaboratories:markers-core:<markers version>`. It is a Kotlin
   Multiplatform library with the single target `jvm()`. It publishes two publications: `kotlinMultiplatform`, artifact
   `markers-core`, and `jvm`, artifact `markers-core-jvm`. Its version is `markersVersion` of the root `gradle.properties`
   (`1.0.0-SNAPSHOT`), set by a convention, not by the module.
2. **The annotation.** `com.spartanlabs.annotation.SupportedExtension`, in
   `markers-core/src/commonMain/kotlin/com/spartanlabs/annotation/SupportedExtension.kt`: `@MustBeDocumented`,
   `@Retention(AnnotationRetention.BINARY)`, `@Target(CLASS, FUNCTION, PROPERTY, CONSTRUCTOR, TYPEALIAS)`,
   `public annotation class SupportedExtension` with no members, no opt-in, and the KDoc of KotlinBottools' copy word for
   word (`bottools-core/src/main/kotlin/com/spartanlabs/bottools/annotation/SupportedExtension.kt`, whose package differs).
3. **A POM-only consumer resolves the classes.** The root POM of `markers-core` holds exactly one dependency,
   `markers-core-jvm` at the same group and version, scope `compile`. The `markers-core-jvm` POM holds one dependency,
   `org.jetbrains.kotlin:kotlin-stdlib:2.3.0`, scope `compile`. A Gradle consumer reads the module metadata and is sent to
   the JVM variants; a Maven or POM-only Gradle consumer reads the POM and gets the same classes.
4. **Two floors, promised.**
   - *Java 11 classes:* every class of the JVM jar is class-file major 55 and the three JVM variants of
     `markers-core-jvm` carry `org.gradle.jvm.version` 11.
   - *A Kotlin 2.2.0 compiler reads them:* language and API version 2.3, `kotlin-stdlib` 2.3.0, resolved by a consumer
     through the markers (class metadata 2.3.0).

   Raising either floor is a major release of the markers line: the README and `markers-core/CHANGELOG.md` say so, and the
   tests below pin both floors.
5. **Explicit API, the API dump, detekt, Dokka.** `markers-core` compiles with explicit API mode, has the committed dump
   `markers-core/api/markers-core.api` checked by `check`, runs detekt on its main and test sources under `check`, and
   joins the root Dokka aggregate. `markers-core-commoncheck` is unpublished and joins nothing.
6. **A JavaScript compile check.** `markers-core-commoncheck`, named `<library>-commoncheck`, compiles
   `markers-core/src/commonMain/kotlin` for `js()` with no JavaScript environment chosen and runs nothing. A guard task
   fails the build when that directory holds no Kotlin file, so a wrong path cannot pass as `NO-SOURCE`. The one warning
   the Kotlin plugin raises for a target with no environment is switched off in the root `gradle.properties`, with a
   comment that says why.
7. **Conventions in `build-logic`.** `buildframework.markers-line`, `buildframework.multiplatform-library` and
   `buildframework.common-check` are new; `buildframework.publication` gains the multiplatform kind; and
   `buildframework.test-sets` serves the kind's test source set, so `markers-core` declares test sets the way every module
   does. A new constant pair in `RepositoryBuild` holds the two floors. The markers' standard-library pin lives in the
   second catalog file, `gradle/build.versions.toml`, which is never published.
8. **A test publication is not signed (#32).** A build that publishes only to the `test` repository signs nothing, at any
   version, whatever key the machine holds. A build that publishes anywhere else (Maven local, Maven Central) signs every
   publication as before, the `test` repository's copies included when both are in one build. The rule is in the shared
   publication convention, so it holds for every published module.
9. **Tests, in the named sets.** Component, gating and e2e sets for `markers-core` (the first module to declare `e2e`);
   component and gating changes in `build-logic`; one new sample, its deterministic case and its nested-build test class
   in the harness's tests; the signing checks in `PluginModuleConventionsIntegrationTest`. The consumer proof builds two
   Kotlin 2.2.0 consumers on Java 11 against the published files.
10. **Documents.** `markers-core/CHANGELOG.md` (new), the root `README.md`, `CHANGELOG.md` (one `Fixed` entry) and
    `CONTRIBUTING.md`, and the KDoc of everything new or changed.

### How the acceptance criteria of the issue are met

| Acceptance criterion | Where it is built | Where it is proved |
|---|---|---|
| `markers-core` holds `@SupportedExtension` in the package `com.spartanlabs.annotation`, as a multiplatform library with its JVM target, on the markers' version line | requirements 1 and 2; [6.1](#61-settingsgradlekts-and-buildgradlekts-changed), [6.5](#65-the-three-new-conventions-new), [6.6](#66-markers-corebuildgradlekts-new), [6.7](#67-markers-core-sources-and-the-api-dump-new) | component `SupportedExtensionComponentTest` ([9.1](#91-component-set-markers-core)); gating `MarkersPublicationGatingTest`, the published version ([9.2](#92-gating-set-markers-core)); component `MarkersLineConventionComponentTest` ([9.4](#94-changed-and-new-tests-in-build-logic-and-the-harness)) |
| Its root POM depends on `markers-core-jvm`, its JVM variants are Java 11, and it is at language and API version 2.3 with the standard library at 2.3.0 | requirements 3 and 4; [5.2](#52-the-two-floors), [5.3](#53-the-root-pom-and-the-jvm-pom), [6.4](#64-publicationdefaultskt-changed), [6.5](#65-the-three-new-conventions-new) | gating `MarkersPublicationGatingTest` (9.2); the floors in `SupportedExtensionComponentTest` (9.1); integration `MultiplatformLibraryConventionsIntegrationTest` (9.4) |
| `markers-core-commoncheck` compiles the shared sources for JavaScript, with the guard that the shared directory holds sources | requirement 6; [5.5](#55-the-javascript-compile-check), [6.5](#65-the-three-new-conventions-new), [6.8](#68-markers-core-commoncheck-new) | component `CommonCheckConventionComponentTest` and `VerifySharedSourcesComponentTest` (9.4); `./gradlew :markers-core-commoncheck:check` ([9.5](#95-runs-r-1025)) |
| The consumer proofs pass against a file repository: a Kotlin 2.2.0 JVM build on Java 11, and a consumer that reads only the POM | requirement 3; [5.7](#57-the-consumer-proof), [6.6](#66-markers-corebuildgradlekts-new) | e2e `MarkersConsumersEndToEndTest` ([9.3](#93-end-to-end-set-markers-core)) |
| `markers-core/CHANGELOG.md` exists with its `Unreleased` section | requirement 10; [6.7](#67-markers-core-sources-and-the-api-dump-new), [8](#8-documentation-impact) | read against section 8 in the `prose` stage (9.4, by hand) |
| The unit's tests settle assumptions A5 and A6 of the design | [2.3](#23-outside-world-facts-this-unit-rests-on) | A5: the configuration cache stored, then reused, with the rewrite in place, in `MultiplatformLibraryConventionsIntegrationTest` (9.4). A6: `MarkersConsumersEndToEndTest` (9.3). Both hold, so neither case that section 3 of the design names for a false one arises |
| The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT` | [13](#13-sequencing-and-follow-ups) | the `verification` stage (9.5); `RootBuildFilesGatingTest`'s version lines (9.4) |
| The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]` | requirement 10; [8](#8-documentation-impact) | read against section 8 in the `prose` stage (9.4, by hand) |
| #32: a publication to the test repository holds no signature although a key is configured, and a publication elsewhere is still signed | requirement 8; [5.4](#54-the-signing-rule), [6.4](#64-publicationdefaultskt-changed) | integration `PluginModuleConventionsIntegrationTest` (9.4), whose checks of the test repository fail at `3571fa9` |

## 2. Current state

**Baseline:** `main` at `3571fa9`, with #10 landed (PR #49).

### 2.1 What the code is today

- **The settings.** `settings.gradle.kts:13` sets `repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS`, `:14` gives
  Maven Central, `:15-18` import the second catalog as `buildLibs`, and `:24-28` include `build-base`, `build-catalog`,
  `build-jvm-library`, `build-publishing` and `test-harness`. No markers module exists.
- **The properties.** `gradle.properties:1-2` set the group; `:4-6` the framework line, `1.0.0-SNAPSHOT`; `:8-9` the markers
  line, `markersVersion=1.0.0-SNAPSHOT`, whose comment says the markers' script sets it as the module's version; `:16`
  `kotlin.stdlib.default.dependency=false`; `:19` `org.gradle.configuration-cache=true`; `:37-38` the repository retries
  that apply to this build's JVM only.
- **The catalogs.** `gradle/libs.versions.toml` (seven versions, five plugins, three libraries) is published by
  `build-catalog` and must not change. `gradle/build.versions.toml` (four versions, six libraries) is never published and
  feeds `build-logic` as the catalog `buildLibs`. `build-logic/build.gradle.kts:89-92` writes four constants into the
  generated `BuildVersions`: `JUNIT_BOM` and `KOTLIN_TEST_JUNIT5` from `libs`, `JUNIT_JUPITER` and
  `JUNIT_PLATFORM_LAUNCHER` from `buildLibs`.
- **The publication convention.** `build-logic/src/main/kotlin/buildframework.publication.gradle.kts` applies
  `com.vanniktech.maven.publish.base` (`:24-26`), calls `publishToMavenCentral()` and `signAllPublications()` (`:29-32`),
  reads `project.version` once at apply time (`:34`), sets the organization's POM (`:35`), picks a kind from the plugins
  present (`:40-47`: `java-gradle-plugin` gives the Gradle plugin kind, `version-catalog` the catalog kind), applies and
  themes Dokka only for a `java-gradle-plugin` module with the Kotlin JVM plugin (`:50-61`) and adds the test repository
  (`:64`). **The root cause of #32 is `:32`:** `signAllPublications()` signs every publication, whatever repository it
  goes to, and requires a signature only off `-SNAPSHOT` (in the publishing plugin 0.37.0,
  `MavenPublishBaseExtension.signAllPublications()` calls `setRequired(version.map { !it.endsWith("-SNAPSHOT") })` and
  then `sign(publication)` for each publication). A signature that is not required is still made wherever a key is
  present, so `publishAllPublicationsToTestRepository` signs with whatever key the machine holds at a snapshot version
  too, and at a release version fails without one. The rule is by version, never by repository.
- **The helpers.** `PublicationDefaults.kt:22-44` (`organizationDefaults()`), `:58-80` (`themeDokka()`, which reads
  `extensions.getByType(KotlinJvmProjectExtension::class.java).compilerOptions` at `:60`, so it cannot theme a
  multiplatform module), `:92-109` (`addTestRepository()`; the `Delete` task and `tasks.configureEach` hook at
  `:105-107` match the task name suffix `ToTestRepository`). `RepositoryBuild.kt:15` (`JDK_TOOLCHAIN` 21), `:21`
  (`PLUGIN_MODULE_JAVA_FLOOR` 17), `:28` (`DETEKT_BASELINE_PATH`), `:34` (`EXPERIMENTAL_MARKER`), `:42`
  (`DOKKA_PUBLICATION_TASK`), `:48` (`TEST_REPOSITORY_NAME`, `"test"`).
- **The test-set convention.** `buildframework.test-sets.gradle.kts:17-19` applies `java`, `:22` creates the extension from
  `tasks` and `sourceSets`, `:26-28` makes `test` run only when a set is declared that it selects, `:32-41` adds JUnit.
  `TestSetsExtension.kt:36-41` takes a `SourceSetContainer`, and `declare` reads `sourceSets.getByName("test")` at `:70`
  and `tasks.named<Test>("test")` at `:88`. A multiplatform module cannot apply `java`, and its JVM tests live in the
  `jvmTest` source set, run by the `jvmTest` task: today the convention cannot serve one.
- **The Dokka aggregate.** `build.gradle.kts:13-20` lists `:build-base`, `:build-jvm-library` and `:build-publishing`.
- **Five modules consume `buildframework.test-sets`:** `build-base`, `build-jvm-library` and `build-publishing` (through
  `plugin-module`), `build-catalog` and `test-harness` (through `kotlin-jvm`). Each applies its kind's plugin, which brings
  `java`, before it (`build-jvm-library/build.gradle.kts:10-15`, `build-catalog/build.gradle.kts:16-21`), so none
  needs `java` from the convention.
- **The tests that pin today's shape.** `ConventionIdsGatingTest` lists the five conventions;
  `CatalogsGatingTest` asserts the exact maps of `build.versions.toml`; `RootBuildFilesGatingTest` asserts the include list
  (`:96-106`), the Dokka aggregate (`:189-197`) and `gradle.properties` (`:54-63`); `TestSetsConventionComponentTest`
  applies `buildframework.test-sets` alone and reads `test` (14 cases); `NestedBuildTestsConventionComponentTest` applies
  `test-sets` then `nested-build-tests`; `PluginModuleConventionsIntegrationTest` asserts that the sample, which has no
  key, publishes no signature (`:87-100`).
- **The throwaway key signs a nested build.** `build-publishing`'s
  `SigningIntegrationTest.kt:63-65` signs a nested build's publication with `ThrowawayPgpKey.generate(PASSPHRASE)`,
  written through `withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))` and
  `withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE)`; `generate` returns `Result<String>`
  (`ThrowawayPgpKey.kt:63-67`).

### 2.2 What the landed units hand this one

- **#3 repository-build:** `markersVersion` is read as the module's `version` before the publication convention reads it;
  `FAIL_ON_PROJECT_REPOS` is on, which a Node.js or Yarn repository of a JavaScript target would run into (`js()` with
  no environment declares none, [2.3](#23-outside-world-facts-this-unit-rests-on), so the mode stays); `kotlin.stdlib.default.dependency=false`, so the markers pin
  their standard library themselves; every Kotlin module that applies the publication convention sits directly under the
  root in a directory named as its project, because `themeDokka()` builds the source link
  `<repository>/blob/main/<module name>/src` from the project's name. Its follow-ups also expect a test publication at a
  release version to be signed with the harness's throwaway key; the rule of [5.4](#54-the-signing-rule) leaves every
  test publication unsigned instead, so no test needs that key.
- **#4 test-harness:** `NestedBuild`, `ProjectWorkspace`, `SampleProject`, `ResolutionReport`, `JarClasses`, `PomFile`,
  `ModuleMetadata` and `ThrowawayPgpKey` (all under `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`)
  are the proof's tools. `NestedBuild.build(vararg args)` passes its arguments to `GradleRunner.withArguments`
  (`NestedBuild.kt:113`). Its hand-over also names `PluginSource.Published` over a `FileRepository` for the consumer
  proof, which the proof does not use ([5.7](#57-the-consumer-proof)).
- **#5 ci:** `.github/workflows/ci.yml:84` runs `integrationTest e2eTest nonfunctionalTest`; the Java 11 proof compiles
  for Java 11 on the toolchain's JDK 21, so no second JDK is needed and the workflow does not change.
- **#8 publishing-plugin, #10 version-catalog:** Dokka 2.3.1 is in use; the publication convention's Dokka region gives
  Dokka only to a `java-gradle-plugin` module with the Kotlin JVM plugin, so the convention's multiplatform kind applies
  Dokka and themes it itself ([6.5](#65-the-three-new-conventions-new)); the published catalog holds no entry for the
  markers.
- **#6 base-plugin, #7 jvm-library-plugin, #9 publication-checks:** nothing; no plugin module depends on the markers and
  the markers apply none of the framework's plugins.

### 2.3 Outside-world facts this unit rests on

Each was established by a trial build of this design on `3571fa9` (a nested build in a throwaway workspace, JDK 21) unless
a source is named.

- **Kotlin 2.5.0 compiles at language and API version 2.3.** 2.3 is the lowest version that is not deprecated; a compile
  at 2.2 warns. A class compiled at 2.3 carries `kotlin.Metadata` `metadataVersion` `[2,3,0]`, which a Kotlin 2.2.0
  compiler reads (a compiler reads metadata up to one minor version past its own).
- **`org.gradle.jvm.version` is not set by the Kotlin plugin on a multiplatform JVM target.** It is set by hand on the
  target's attributes. With it at 11, the three `jvm*-published` variants of `markers-core-jvm` carry 11.
- **The multiplatform plugin is on `build-logic`'s classpath already.** `build-logic/build.gradle.kts:20` adds the Kotlin
  JVM plugin's marker, and the plugin artifact behind it declares `org.jetbrains.kotlin.multiplatform` too, so a
  convention applies that id with no dependency and no catalog entry of its own, as the base plugin of
  `com.vanniktech.maven.publish` comes with that plugin's marker (`:24-26`).
- **The root `.module` redirects Gradle consumers to the `-jvm` module.** The root POM does not: Kotlin writes an
  empty-dependency POM for the root, so the POM is rewritten to depend on `markers-core-jvm` (Okio and AndroidX publish the
  same way; [`../research/markers-multiplatform-publication.md`](../research/markers-multiplatform-publication.md), findings
  F1 to F4).
- **The rewrite's `afterEvaluate` runs after the `jvm` publication has its coordinates and before the POM is generated:**
  the generated root POM held the dependency on `markers-core-jvm` at the module's version.
- **Assumption A5 of the design holds.** The rewrite captures strings only, inside `afterEvaluate`; the configuration cache
  was stored and then reused with no problem, also with `-Dorg.gradle.unsafe.isolated-projects=true`.
- **Assumption A6 of the design holds.** One nested build of two Kotlin 2.2.0 JVM modules on JDK 21 with Java 11 and
  `allWarningsAsErrors`: the metadata consumer selected `jvmApiElements-published` and resolved
  `markers-core-jvm-1.0.0-SNAPSHOT.jar`, `kotlin-stdlib-2.3.0.jar` and `annotations-13.0.jar`; the POM-only consumer,
  reading with `metadataSources { mavenPom(); artifact(); ignoreGradleMetadataRedirection() }`, resolved `markers-core` at
  `compile` and `markers-core-jvm` through it, under the files' timestamped snapshot names
  (`markers-core-1.0.0-20261221.175900-1.jar`, the root module's own jar, and `markers-core-jvm-1.0.0-20261221.175900-1.jar`);
  every class is major 55. The nested build took 31 s on a warm TestKit home; a cold home fetches about 49 files (88.7 MB)
  of Kotlin 2.2.0 from Maven Central.
- **Published files:** the root has `.jar`, `.module`, `.pom`, `-sources.jar`, `-javadoc.jar` and
  `-kotlin-tooling-metadata.json`; the JVM module has `.jar`, `.module`, `.pom`, `-sources.jar` and `-javadoc.jar`. The
  root POM holds exactly one dependency and is clean XML; the JVM POM holds only the standard library at `compile`.
- **With the multiplatform convention, in either order, `componentTest` runs the JVM target's test classes**
  (`build/classes/kotlin/jvm/test`), `jvmTest` carries the selection, and `jvmTestImplementation` holds the JUnit BOM,
  Jupiter and `kotlin-test-junit5`: the JVM target's `jvmTest` is a Gradle `SourceSet` of the project's
  `SourceSetContainer`, with `jvmTestImplementation` and `jvmTestRuntimeOnly` as its configurations. `check` depends on
  `apiCheck`, `detektMainJvm`, `detektTestJvm`, `jvmTest` and `allTests`. A multiplatform module has no `test` task of
  its own.
- **The JVM test compilation at 2.3 reads the harness.** A module whose tests depend on `test-harness` has Gradle's own
  Kotlin standard library, 2.4.0, beside its own on the test classpath, so its tests compile at an API version every
  standard-library call exists in (`build-catalog/build.gradle.kts:51-53` sets 2.4 for that). The markers' convention
  sets language and API version 2.3 on the whole extension, which meets the same need, and the JVM test compilation at
  2.3 compiled against the harness.
- **`js()` with no environment compiles and runs nothing.** Its one warning is `JsEnvironmentNotChosenExplicitly`;
  `kotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly` in `gradle.properties` switches it off; no
  Node.js or Yarn download and no task for them exists (`tasks --all` shows none in any project), and the build ran
  with `FAIL_ON_PROJECT_REPOS` on, so the target declares no repository. An in-memory project that applies
  `js()` keeps its temporary directory (the Kotlin plugin's problems report holds it) unless the same property is in the
  test's Gradle user home.
- **Every publication to the test repository empties it first** (`deleteTestRepository`, `PublicationDefaults.kt:105-107`),
  so a publication at a release version removes the snapshot files an earlier one left; a test that reads both versions
  leaves that task out of the later build (`-x deleteTestRepository`).
- **`publishToMavenLocal` at a release version signs every file with a key and fails without one** ("No configured
  signatory").
- **`-P` and `-D` arguments reach a nested build.** A nested build run through `NestedBuild.build("publishToMavenLocal",
  "-PmarkersVersion=2.0.0", "-Dmaven.repo.local=<workspace>/m2")` published version 2.0.0 into the workspace's `m2`
  directory: the command line's project property won over the sample's `gradle.properties`, and Maven local was the
  workspace's, not the machine's.
- **Isolated projects hide other projects' tasks from the task graph.** A signing rule that reads the whole graph broke
  isolated projects; the rule reads the module's own tasks only.
- **The repository retries** (`gradle.properties:37-38`) are system properties of this build's JVM only; the nested
  TestKit builds do not get them. [#46][i46] is the open issue for the cause (HTTP 429 from Maven Central in nested
  builds).

## 3. Assumptions

| # | Assumption | What changes if it is false |
|---|---|---|
| 1 | Maven Central serves the Kotlin 2.2.0 plugin and compiler to the nested build for as long as the proof runs. | The proof cannot run: its build step fails to resolve. [#46][i46]'s remedy (a shared dependency cache or a mirror for nested builds) applies to it as to the other nested builds. |
| 2 | A newer Gradle keeps running the Kotlin 2.2.0 Gradle plugin. | The consumer proof fails on a Gradle that refuses the old plugin. The proof then runs on an older Gradle through `GradleRunner.withGradleVersion`, or on the oldest Kotlin plugin the current Gradle runs, and the README's promise is re-checked against that compiler. |
| 3 | Kotlin keeps language version 2.3 usable (2.5.0 marks 2.2 deprecated and 2.3 the first version that is not). | A Kotlin that drops 2.3 forces the markers off the floor: a major release of the markers line, by the promise itself. |

## 4. Non-goals

- **More targets for the markers.** JavaScript and Wasm targets, and with them the copy of the annotation in GeneralTools,
  are [#20][i20]. The check module compiles for JavaScript so the shared sources stay target-neutral until then; when
  `markers-core` has a target of its own, the check module can go.
- **Each library's move to the markers.** KotlinBottools, MyGameTools and GeneralTools keep their copies of
  `SupportedExtension`; replacing them is each library's work, after the markers have a release to depend on.
- **The markers' first release.** [#14][i14] moves both version lines to `1.0.0`, publishes `markers-core` and
  `markers-core-jvm` signed and names the markers' release in the root changelog.
- **The shared publication's other defects.** [#33][i33] (the POMs' `git://` address) and [#36][i36] (release on upload
  through a property) reach the markers' POMs and publication through the same convention and are fixed there, not
  here. [#39][i39] (the Kotlin/JVM branch's javadoc jar) does not reach them: the multiplatform kind names both its jars.
- **The CI workflow.** `.github/workflows/ci.yml` does not change; the proof needs no second JDK.
- **The harness's types.** No class of `test-harness/src/main` changes; the multiplatform sample and the tests live in its
  `src/test`.
- **The state and work boards,** and the dated corrections to `architecture.md`: the corrections are written with the
  as-built record after the build ([8](#8-documentation-impact)).

## 5. Design

```mermaid
flowchart LR
    subgraph build-logic
        ML[markers-line<br/>version = markersVersion]
        MPL[multiplatform-library<br/>explicit API, jvm 11, 2.3, stdlib pin]
        CC[common-check<br/>js, guard]
        TS[test-sets<br/>testSources: java or jvmTest]
        PUB[publication<br/>multiplatform kind, signing rule]
    end
    subgraph markers-core
        SRC[commonMain<br/>SupportedExtension]
        K[kotlinMultiplatform<br/>markers-core]
        J[jvm<br/>markers-core-jvm]
    end
    CHK[markers-core-commoncheck<br/>compileKotlinJs]
    ML --> markers-core
    MPL --> markers-core
    TS --> markers-core
    PUB --> markers-core
    SRC --> K
    SRC --> J
    K -- root POM depends on --> J
    CC --> CHK
    SRC -. compiled by .-> CHK
    K & J --> REPO[(build/test-repo)]
    REPO --> M[metadata consumer<br/>Kotlin 2.2.0, Java 11]
    REPO --> P[POM-only consumer<br/>Kotlin 2.2.0, Java 11]
```

The module is a plain multiplatform library. Everything that is not the annotation or the module's own tests is a
convention of `build-logic`, so the module's script holds only its plugins, its POM text, its test sets and the wiring of
the files its tests read.

### 5.1 The conventions and their order

`markers-core/build.gradle.kts` applies, in this order:
`buildframework.markers-line`, `buildframework.multiplatform-library`, `buildframework.test-sets`,
`buildframework.nested-build-tests`, `buildframework.publication`.

- `markers-line` first: `buildframework.publication` reads `project.version` once when it is applied
  (`buildframework.publication.gradle.kts:34`), so the version must already be the markers' line. Applied after the
  publication convention, `markers-line` fails the build at once, with `buildframework.markers-line comes before
  buildframework.publication in <path>, which reads the version once`.
- `multiplatform-library` before `test-sets`: `test-sets` reacts to the kind's plugin when it is applied and to the
  `jvmTest` source set when it appears, so a trial held in either order; the documented order is the one above, which is
  also the one every other module follows (the kind's plugin, then `test-sets`).
- `publication` last, as in every module.

### 5.2 The two floors

| Floor | What holds it | Constant |
|---|---|---|
| Java 11 classes | `jvmTarget` 11 and `-Xjdk-release=11` on the main compilation; `org.gradle.jvm.version` 11 on the target; Java source and target compatibility 11 in the consumer proof | `RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR = 11` |
| A Kotlin 2.2.0 compiler reads the classes | language and API version 2.3 on the whole extension; `kotlin-stdlib` 2.3.0 as `api` of `commonMain` | `RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN = "2.3"`, `markers-kotlin = "2.3.0"` in `gradle/build.versions.toml` |

- The stdlib is declared, because Kotlin's default stdlib dependency is replaced by a declared one and the repository
  turns the default off (`gradle.properties:16`). A consumer on Kotlin 2.2.0 whose own stdlib is lower resolves the
  markers' 2.3.0 through the metadata.
- The test compilation asks for the toolchain's level (21), not 11: the harness's variants are Java 17, and a test class
  path that asks for 11 would not resolve them. The floor is a promise of the main compilation.
- **Why not language 2.2.** On Kotlin 2.5.0 a compile at 2.2 warns as deprecated; 2.3 is the lowest level a clean build can
  state, and its metadata is readable by 2.2.0.

### 5.3 The root POM and the JVM POM

Kotlin writes the root `markers-core` POM with no dependency; a consumer that reads only the POM would resolve an empty
artifact. `Project.dependOnJvmPublication()` rewrites it: in `afterEvaluate` it reads `groupId`, `artifactId` and `version`
of the `jvm` publication into strings, and `pom.withXml` on `kotlinMultiplatform` removes every `dependencies` child of
the root node and appends one `dependency` (`groupId`, `artifactId` `markers-core-jvm`, `version`, scope `compile`).
Capturing strings only keeps the lambda configuration-cache safe. The `.module` file is not touched: it already sends a
Gradle consumer to `markers-core-jvm`.

### 5.4 The signing rule

`Project.leaveTestPublicationsUnsigned()` runs once, after `addTestRepository()` and `signAllPublications()` have run, and
decides at task-graph time, per module:

```mermaid
flowchart TD
    A[task graph ready] --> B{does it schedule any<br/>publish task of this module?}
    B -- no --> S[sign: the task is not on its way anyway]
    B -- yes --> C{does every scheduled publish task<br/>end in ToTestRepository?}
    C -- yes --> N[Sign tasks are skipped: nothing is signed]
    C -- no --> S2[Sign tasks run: every publication is signed]
```

- A build that schedules no publish task of the module signs as the base plugin always did (`signs` defaults to `true`):
  `./gradlew check` and `build` schedule `Sign` tasks of no publication, and the rule leaves them alone.
- A build whose scheduled publish tasks all go to the test repository signs nothing.
- Any other build signs every publication. The `test` repository's copies are signed when another repository is in the
  same build.
- The rule reads `gradle.taskGraph.whenReady { hasTask(absoluteProjectPath(name)) }` for the module's own publish tasks.
  The graph's other projects are not read (isolated projects forbid it), so a module's rule never depends on another
  module's tasks.
- The condition is `onlyIf` on every `Sign` task of the module, so a skipped task is `SKIPPED`, not absent, and the
  key-not-found failure of the signatory never fires.
- The task-name suffix is derived from `TEST_REPOSITORY_NAME` (`"To" + "Test" + "Repository"`), never written out, and
  `addTestRepository()` reads the same constant to make each publication to the test repository empty it first.

### 5.5 The JavaScript compile check

`markers-core-commoncheck` applies only `buildframework.common-check`. The convention reads the library's name from the
project's own (`<library>-commoncheck`), points the `commonMain` source directory of a `js()` target at
`<library>/src/commonMain/kotlin`, compiles at language and API version 2.3, depends on the standard library, adds a
`verifySharedSources` task that `compileKotlinJs` depends on and puts `compileKotlinJs` on `check`. A project not named
`<library>-commoncheck` fails with `buildframework.common-check: '<name>' is not named <library>-commoncheck`. The module
publishes nothing, applies no publication convention and is not in the Dokka aggregate.

### 5.6 The test sets on a multiplatform module

`buildframework.test-sets` stops applying `java` and serves the kind's test source set through a `testSources`
`Property<SourceSet>`:

- With `java` present (the module's kind's plugin brings it), `testsAre(sourceSets["test"])`.
- With `org.jetbrains.kotlin.multiplatform` present, `testsAre(sourceSet named "jvmTest")`, and a `test` task that depends
  on `jvmTest` is registered, so `./gradlew test` covers the module as everywhere else.
- `testsAre(set)` makes the set's `Test` task run only when a set it selects is declared, and adds the JUnit BOM,
  Jupiter, kotlin-test and the launcher to the set's `implementation` and `runtimeOnly` configurations.
- `TestSetsExtension.declare` reads `testSources`; when no kind plugin has set it, it throws `InvalidUserDataException`
  naming the project: the declaration is a programming error and no recovery exists.

The five existing consumers already apply their kind's plugin first (2.1), so their behaviour is unchanged.

### 5.7 The consumer proof

One nested build, in a throwaway workspace of the harness, over the files `markers-core` publishes to its `test`
repository. The sample's `settings.gradle.kts` is its own, without a repositories mode: the two consumers need different
repository definitions for the same group (one reads Gradle metadata, one only the POM), and `FAIL_ON_PROJECT_REPOS`
(`SampleProject.kt:188`) forbids a project's own. That mode is there so that a plugin under test which adds a repository
fails its test (`SampleProject.kt:161`); the sample applies no plugin under test, so nothing is lost. The harness's
`PluginSource.Published` over a `FileRepository` is not used either: it requests plugins, and the consumers request none
of the framework's, and the repository statement it writes declares no metadata sources, which the POM-only consumer
needs.

- `metadata`: `exclusiveContent` from the file repository for the group, then Maven Central; `compileClasspath` resolved.
- `pom-only`: the same, with `metadataSources { mavenPom(); artifact(); ignoreGradleMetadataRedirection() }`.
- Both: Kotlin 2.2.0 JVM, `jvmTarget` 11, `-Xjdk-release=11`, Java 11 compatibility, `allWarningsAsErrors`, one source
  file `Echo.kt` with an interface marked `@SupportedExtension`; the build succeeds only when the compiler reads the
  markers' metadata and class files.

### 5.8 Failures, mutability and concurrency

| Declaration | Expected failure (returned) | Programmer error (thrown) | Mutability, concurrency |
|---|---|---|---|
| `RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR`, `MULTIPLATFORM_LIBRARY_KOTLIN` | none | none | `const val`; immutable |
| `Project.dependOnJvmPublication()` | none | throws `UnknownDomainObjectException` from Gradle if the `jvm` or `kotlinMultiplatform` publication is missing at `afterEvaluate` | strings captured; run on the configuration thread |
| `Project.leaveTestPublicationsUnsigned()` | none | none: a module with no publish task and no `Sign` task gets a condition nothing reads | one `Property<Boolean>` per project, written once by `whenReady`; read by `onlyIf` at execution; no shared state between projects |
| `Project.themeDokka()` (changed) | none | throws `UnknownDomainObjectException` if no Kotlin extension or Dokka extension; `ClassCastException` cannot arise: both Kotlin project extensions are `HasConfigurableKotlinCompilerOptions` | configuration thread |
| `TestSetsExtension.declare` (changed) | none | throws `InvalidUserDataException` for a duplicate set (as before), a set task name already registered (Gradle's, as before), and **no test sources** (new) | one instance per project; declared sets in a `linkedSetOf` mutated on the configuration thread |
| `VerifySharedSources.verify()` | none | throws `GradleException` when the directory holds no Kotlin source | no state; not cached (`@DisableCachingByDefault`) because it lists one directory |
| the three convention scripts | none | `IllegalStateException` through `check(...)` (order) and `checkNotNull(...)` (no `markersVersion`), `IllegalArgumentException` through `require(...)` (name); Gradle wraps each | configuration thread |

No new function returns a `Result`: build conventions run on Gradle's configuration thread, where an expected failure has
no caller to hand a `Result` to; a failure fails the build with a message that names the project and the repair. The
harness's helpers, which the tests call, keep their `Result` returns, and each is unwrapped by `getOrThrow()` in the test
that calls it.

### 5.9 Stability tiers

| Surface | Tier | Why |
|---|---|---|
| `SupportedExtension` (name, package, targets, retention, binary shape) | Stable Core | The design's section 9 table lists it; a change is a major release of the markers line. The dump `markers-core/api/markers-core.api` holds its binary shape, and `check` fails on any change to it. |
| The coordinates `markers-core` and `markers-core-jvm`, and the root POM's dependency on the JVM artifact | Stable Core | Consumers resolve them. |
| The two floors | Stable Core | Promised in the README and the changelog; raising either is a major release. |
| `buildframework.*` convention ids, `RepositoryBuild` constants, `VerifySharedSources`, `dependOnJvmPublication`, `leaveTestPublicationsUnsigned` | Internal | `build-logic` is an included build and never published. |
| `markers-kotlin` in `gradle/build.versions.toml` | Internal | The second catalog is never published; the stdlib pin reaches a consumer only as the POM's dependency, a floor above. |

## 6. File-by-file changes

Abbreviations: `BL` is `build-logic/src/main/kotlin`; `BT` is
`build-logic/src/test/kotlin/com/spartanlabs/testing`; `HT` is
`test-harness/src/test/kotlin/com/spartanlabs/testing`; `M` is
`markers-core/src/jvmTest/kotlin/com/spartanlabs/testing`.

### 6.1 `settings.gradle.kts` and `build.gradle.kts` (changed)

- `settings.gradle.kts`: after `include("build-publishing")` (`:24-28`, before `include("test-harness")`) add
  `include("markers-core")` and `include("markers-core-commoncheck")`. The repositories mode is not touched.
- `build.gradle.kts`: add `dokka(project(":markers-core"))` after `dokka(project(":build-publishing"))` (`:13-20`); the
  comment above the list (`:14-15`) stays true. The header comment (`:1-3`) says "published modules that render an API
  reference" and needs no change. The `markers-core-commoncheck` module is not added.

### 6.2 `gradle.properties` and `gradle/build.versions.toml` (changed)

- `gradle.properties`: the comment at `:8` becomes "The markers line, which `buildframework.markers-line` sets as the
  module's version before the publication convention reads it." and a new line

  ```properties
  # markers-core-commoncheck compiles for JavaScript and runs nothing, so it needs no JavaScript environment, no Node.js
  # and no Yarn download; the Kotlin plugin's warning for a target with none is switched off.
  kotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly
  ```

  after `:16` (the Kotlin switches). `:6` and `:9` keep `1.0.0-SNAPSHOT`.
- `gradle/build.versions.toml`: in `[versions]` add `markers-kotlin = "2.3.0"` and in `[libraries]`
  `markers-kotlin-stdlib = { module = "org.jetbrains.kotlin:kotlin-stdlib", version.ref = "markers-kotlin" }`, with a
  comment that the version is the standard library the markers promise to a consumer and moves only in a major release of
  the markers line. `gradle/libs.versions.toml` does not change.

### 6.3 The test-sets convention (changed)

- `BL/buildframework.test-sets.gradle.kts` is rewritten as in 5.6:

  ```kotlin
  val testSources = objects.property<SourceSet>()
  extensions.create<TestSetsExtension>("testSets", tasks, testSources, logger, path)

  fun Project.testsAre(sourceSet: SourceSet) {
      testSources.set(sourceSet)
      tasks.withType<Test>().named { it == sourceSet.name }.configureEach {
          onlyIf("a gating, component or deterministic test set is declared") { (it as Test).filter.includePatterns.isNotEmpty() }
      }
      dependencies {
          add(sourceSet.implementationConfigurationName, platform(BuildVersions.JUNIT_BOM))
          add(sourceSet.implementationConfigurationName, BuildVersions.JUNIT_JUPITER)
          add(sourceSet.implementationConfigurationName, BuildVersions.KOTLIN_TEST_JUNIT5)
          add(sourceSet.runtimeOnlyConfigurationName, BuildVersions.JUNIT_PLATFORM_LAUNCHER)
      }
  }

  plugins.withId("java") { testsAre(the<SourceSetContainer>()["test"]) }
  plugins.withId("org.jetbrains.kotlin.multiplatform") {
      the<SourceSetContainer>().matching { it.name == "jvmTest" }.all { testsAre(this) }
      tasks.register("test") {
          group = "verification"
          description = "Runs the JVM target's tests, so ./gradlew test covers this module."
          dependsOn("jvmTest")
      }
  }
  tasks.withType<Test>().configureEach { useJUnitPlatform() }
  ```

  The `plugins { java }` block (`:17-19`) goes; the header comment (`:7-11`) now says the convention serves the test source
  set of the module's kind, `java` or the multiplatform JVM target, and applies neither.
- `BL/com/spartanlabs/buildlogic/TestSetsExtension.kt`: the constructor becomes
  `TestSetsExtension(tasks: TaskContainer, testSources: Provider<SourceSet>, logger: Logger, projectPath: String)`;
  `declare(vararg sets: TestSet)` reads `val testSourceSet = testSources.orNull ?: throw
  InvalidUserDataException("$projectPath has no test sources: apply the convention of its kind before it declares its test
  sets.")` after the duplicate check (so a duplicate is still found first and registers nothing), uses `testSourceSet`
  for the classes and the runtime classpath and `tasks.named<Test>(testSourceSet.name)` for the selection. The KDoc
  (`:30-34`, `:47-62`) names the kind's test source set, not `test`, and lists the new `@throws`. The `@param sourceSets`
  becomes `@param testSources`.
- Events logged: the existing `buildframework: declared test set {} in {}` stays at info.

### 6.4 `PublicationDefaults.kt` (changed)

- `themeDokka()` (`:58-80`): `compilerOptions` is read as
  `(extensions.getByType(KotlinProjectExtension::class.java) as HasConfigurableKotlinCompilerOptions<*>).compilerOptions`
  so the function themes a Kotlin JVM and a multiplatform module alike; the KDoc "Requires the Kotlin JVM plugin" becomes
  "the Kotlin JVM or multiplatform plugin" and `@throws` follows. Imports: `KotlinJvmProjectExtension` (`:15`) goes;
  `KotlinProjectExtension` and `HasConfigurableKotlinCompilerOptions` come.
- `fun Project.dependOnJvmPublication()` (new, 5.3). KDoc: what it rewrites, why a POM-only consumer needs it, the
  requirement that the `jvm` and `kotlinMultiplatform` publications exist, the `@throws`. Logs at info
  `buildframework: root POM of {} depends on {}` with `path` and the JVM artifact id.
- `fun Project.leaveTestPublicationsUnsigned()` (new, 5.4):

  ```kotlin
  fun Project.leaveTestPublicationsUnsigned() {
      val signs = objects.property<Boolean>().convention(true)
      val publishTasks = tasks.withType(AbstractPublishToMaven::class.java)
      gradle.taskGraph.whenReady {
          val scheduled = publishTasks.names.filter { hasTask(absoluteProjectPath(it)) }
          val other = scheduled.any { !it.endsWith(TEST_REPOSITORY_TASK_SUFFIX) }
          signs.set(scheduled.isEmpty() || other)
          if (!signs.get()) logger.info("buildframework: signing left off in {}: only the test repository is published to", path)
      }
      tasks.withType(Sign::class.java).configureEach {
          onlyIf("a publication goes to another repository than the test repository") { signs.get() }
      }
  }

  private val TEST_REPOSITORY_TASK_SUFFIX: String =
      "To" + RepositoryBuild.TEST_REPOSITORY_NAME.replaceFirstChar(Char::uppercaseChar) + "Repository"
  ```

  Lifecycle: the rule is read once per build at graph time, written once, read at execution. The `scheduled.isEmpty()`
  branch keeps the base plugin's behaviour for a build with no publish task. A `publishToMavenLocal` task of this module is
  named `publishToMavenLocal` and `publishXPublicationToMavenLocal` for the publications; neither ends in the suffix, so it
  signs.
  Log at info as above; no warning, no failure.
- `addTestRepository()` (`:92-109`): its literal `"ToTestRepository"` at `:106` becomes `TEST_REPOSITORY_TASK_SUFFIX`, so
  the two functions that match the test repository's task names read one constant, and the comment above it (`:103-105`)
  names the constant; nothing else in the function changes.

### 6.5 The three new conventions (new)

- `BL/buildframework.markers-line.gradle.kts`:

  ```kotlin
  // The markers line: this module's version is `markersVersion` of the root gradle.properties, not `version`, which is the
  // framework's. It comes before buildframework.publication because that convention reads the version once.
  check(!pluginManager.hasPlugin("com.vanniktech.maven.publish.base")) {
      "buildframework.markers-line comes before buildframework.publication in $path, which reads the version once"
  }
  val markersVersion: String? = providers.gradleProperty("markersVersion").orNull
  checkNotNull(markersVersion) { "buildframework.markers-line: $path has no markersVersion, which the root gradle.properties sets" }
  version = markersVersion
  ```

  A missing `markersVersion` fails the build with that message.
- `BL/buildframework.multiplatform-library.gradle.kts`: plugins `org.jetbrains.kotlin.multiplatform`,
  `org.jetbrains.kotlinx.binary-compatibility-validator`, `dev.detekt`. Block `kotlin { ... }`:

  ```kotlin
  kotlin {
      jvmToolchain(RepositoryBuild.JDK_TOOLCHAIN)
      explicitApi()
      compilerOptions {
          languageVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
          apiVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
      }
      jvm {
          attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR) }
          compilations.named("main") {
              compileTaskProvider.configure {
                  compilerOptions {
                      jvmTarget.set(JvmTarget.fromTarget(RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR.toString()))
                      freeCompilerArgs.add("-Xjdk-release=${RepositoryBuild.MULTIPLATFORM_LIBRARY_JAVA_FLOOR}")
                  }
              }
          }
          compilations.named("test") { attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, RepositoryBuild.JDK_TOOLCHAIN) } }
      }
      sourceSets.commonMain.dependencies { api(BuildVersions.MARKERS_KOTLIN_STDLIB) }
  }
  detekt {
      buildUponDefaultConfig = true
      config.setFrom(isolated.rootProject.projectDirectory.file(RepositoryBuild.DETEKT_BASELINE_PATH))
  }
  kotlin.jvm().compilations.configureEach {
      val detektTask = "detekt" + name.replaceFirstChar(Char::uppercaseChar) + "Jvm"
      tasks.named("check") { dependsOn(detektTask) }
  }
  ```

  Every block carries the why-comment of 5.2 (floors, test level 21, the stdlib declared because the default is off).
  detekt is configured as in `buildframework.plugin-module.gradle.kts:58-71`; the validator is applied with no
  configuration: the `nonPublicMarkers` that the plugin modules set (`:53-56` there) is left out, since the markers carry
  no opt-in. The script contains none of the strings `libs.`,
  `buildLibs.` or `versionCatalogs`.
- `BL/buildframework.common-check.gradle.kts`:

  ```kotlin
  plugins { id("org.jetbrains.kotlin.multiplatform") }
  val library = name.removeSuffix("-commoncheck")
  require(library != name) { "buildframework.common-check: '$name' is not named <library>-commoncheck" }
  val sharedSources = isolated.rootProject.projectDirectory.dir("$library/src/commonMain/kotlin")
  kotlin {
      js()
      compilerOptions {
          languageVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
          apiVersion.set(KotlinVersion.fromVersion(RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN))
      }
      sourceSets.commonMain {
          kotlin.setSrcDirs(listOf(sharedSources))
          dependencies { implementation(kotlin("stdlib")) }
      }
  }
  val verifySharedSources = tasks.register<VerifySharedSources>("verifySharedSources") {
      group = "verification"
      description = "Fails when the shared sources this module compiles are not there."
      directory = sharedSources
  }
  tasks.named("compileKotlinJs") { dependsOn(verifySharedSources) }
  tasks.named("check") { dependsOn("compileKotlinJs") }
  ```

  The header comment says the module compiles the library's shared sources for JavaScript, chooses no environment because
  it runs nothing, and names `gradle.properties` for the warning switch.
- `BL/com/spartanlabs/buildlogic/VerifySharedSources.kt` (new):

  ```kotlin
  @DisableCachingByDefault(because = "It lists one directory")
  abstract class VerifySharedSources : DefaultTask() {
      @get:Internal abstract val directory: DirectoryProperty
      @get:InputFiles @get:PathSensitive(PathSensitivity.RELATIVE)
      val sources: ConfigurableFileCollection = project.objects.fileCollection()
      init { sources.from(directory.asFileTree.matching { include("**/*.kt") }) }
      @TaskAction fun verify() { ... }
  }
  ```

  `verify()` counts the files of `sources`; zero throws `GradleException("<directory> holds no Kotlin source, so nothing
  would be compiled for JavaScript")`; otherwise it logs at info `buildframework: {} shared source files in {}` with the
  count and the directory. Full KDoc: purpose, `@property directory`, `@throws GradleException`.
- `BL/com/spartanlabs/buildlogic/RepositoryBuild.kt`: in the `compilation` region after `PLUGIN_MODULE_JAVA_FLOOR` (`:21`)
  add `const val MULTIPLATFORM_LIBRARY_JAVA_FLOOR: Int = 11` ("the Java release a multiplatform library's bytecode targets
  and its published JVM variants declare: a Java 11 consumer reads them") and `const val MULTIPLATFORM_LIBRARY_KOTLIN:
  String = "2.3"` ("the language and API version a multiplatform library compiles at: its class metadata, 2.3.0, is read
  by a Kotlin 2.2.0 compiler, the oldest the markers promise to; the standard library they publish is `markers-kotlin` of
  `gradle/build.versions.toml`").
- `build-logic/build.gradle.kts:87-94` (the `generateBuildVersions` registration): add
  `constants.put("MARKERS_KOTLIN_STDLIB", buildLibs.markers.kotlin.stdlib.notation())` after `:92`.
  The generated object carries `const val MARKERS_KOTLIN_STDLIB = "org.jetbrains.kotlin:kotlin-stdlib:2.3.0"`. Above
  `implementation(libs.plugins.kotlin.jvm.marker())` (`:20`) a comment in the form of the one at `:24-25`: the Kotlin
  plugin's artifact declares both ids, so this marker also puts `org.jetbrains.kotlin.multiplatform` on the classpath
  (2.3). The dependencies do not change.
- `BL/buildframework.publication.gradle.kts`: the header comment (`:16-22`) names the multiplatform kind and the unsigned
  test publications; imports of `KotlinMultiplatform`, `dependOnJvmPublication` and `leaveTestPublicationsUnsigned`; the
  kind, after `:47`:

  ```kotlin
  plugins.withId("org.jetbrains.kotlin.multiplatform") {
      pluginManager.apply("org.jetbrains.dokka")
      themeDokka()
      mavenPublishing.configure(KotlinMultiplatform(JavadocJar.Dokka(RepositoryBuild.DOKKA_PUBLICATION_TASK), SourcesJar.Sources()))
      dependOnJvmPublication()
      logger.info("buildframework: publication platform KotlinMultiplatform in {}", path)
  }
  ```

  and `leaveTestPublicationsUnsigned()` right after `addTestRepository()` (`:64`), with a comment saying why it follows it.
  The Dokka region (`:50-61`) stays for the Gradle plugin kind.

### 6.6 `markers-core/build.gradle.kts` (new)

```kotlin
plugins {
    id("buildframework.markers-line")
    id("buildframework.multiplatform-library")
    id("buildframework.test-sets")
    id("buildframework.nested-build-tests")
    id("buildframework.publication")
}
```

- `mavenPublishing { pom { name = "markers-core"; description = "The markers of the Spartan Laboratories build framework: the annotations a library puts on its seams to state their stability tier." } }`, the description split over two string literals as `build-catalog/build.gradle.kts:42-43` splits its own.
- `testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.E2E) }`, a block that nests no other (the
  `TestSetsGatingTest` reads up to the first `}`), and `kotlin { sourceSets { jvmTest.dependencies {
  implementation(project(":test-harness")) } } }`.
- `//region the files the gating tests read`, in the form of `build-catalog/build.gradle.kts:58-83`: for
  `listOf("gatingTest", "jvmTest")`, the system property `buildframework.repository.dir`
  (`isolated.rootProject.projectDirectory.asFile.absolutePath`), inputs `build.gradle.kts`, `../gradle.properties`,
  `../gradle/build.versions.toml` (`repositoryFiles`), the four generators
  `generatePomFileForKotlinMultiplatformPublication`, `generatePomFileForJvmPublication`,
  `generateMetadataFileForKotlinMultiplatformPublication` and `generateMetadataFileForJvmPublication`, and the directory
  `src/jvmTest/kotlin/com/spartanlabs/testing` (`testSetFolders`, `ignoreEmptyDirectories(false)`), each with
  `PathSensitivity.RELATIVE` and a property name.
- `//region the files the end-to-end test reads`: for `e2eTest`, `dependsOn("publishAllPublicationsToTestRepository")`,
  `inputs.dir(layout.buildDirectory.dir("test-repo"))` with a property name and `RELATIVE`, the system properties
  `buildframework.published.dir` (the absolute path of `build/test-repo`) and `buildframework.published.version`
  (`version.toString()`). Both names are this module's own.
- Every block carries its region and a comment that says why; the module declares no repository.

### 6.7 `markers-core` sources and the API dump (new)

- `markers-core/src/commonMain/kotlin/com/spartanlabs/annotation/SupportedExtension.kt`:

  ```kotlin
  package com.spartanlabs.annotation

  /**
   * Marks a seam of the Supported Extension tier: an extension point for a likely but non-core need,
   * which consumers may implement or call.
   *
   * A declaration that carries it has the same semantic-versioning guarantee as Stable Core: it changes
   * incompatibly only in a major release. Its shipped implementations double as worked examples of the seam.
   * It needs no opt-in.
   */
  @MustBeDocumented
  @Retention(AnnotationRetention.BINARY)
  @Target(
      AnnotationTarget.CLASS,
      AnnotationTarget.FUNCTION,
      AnnotationTarget.PROPERTY,
      AnnotationTarget.CONSTRUCTOR,
      AnnotationTarget.TYPEALIAS,
  )
  public annotation class SupportedExtension
  ```

  The KDoc and the annotations are KotlinBottools' word for word; only the package differs.
- `markers-core/api/markers-core.api` (written by `./gradlew :markers-core:apiDump`, then read, never hand-edited):
  `public abstract interface annotation class com/spartanlabs/annotation/SupportedExtension : java/lang/annotation/Annotation {` and `}`.
- `markers-core/CHANGELOG.md` (new): Keep a Changelog, the same preamble form as the root file, `## [Unreleased]` with
  `### Added`: the module and its coordinates; `SupportedExtension` with its tier; the JVM-only publication and the root
  POM that depends on the JVM artifact; the two floors, and that raising either is a major release of the markers line.

### 6.8 `markers-core-commoncheck` (new)

- `markers-core-commoncheck/build.gradle.kts`: `plugins { id("buildframework.common-check") }`, a one-paragraph comment that
  says what the module compiles and why it exists. No source directory of its own, no publication, no Dokka.

### 6.9 The harness's tests and samples (changed, new)

- `HT/support/buildlogic/ConventionSamples.kt`: new `fun multiplatformLibrary(): SampleProject` (settings
  `sample-library`; `gradle.properties` = the samples' defaults + `group=sample.conventions`, `version=1.0.0-SNAPSHOT`,
  `markersVersion=2.0.0-SNAPSHOT`; script applying `markers-line`, `multiplatform-library` and `publication`, in that
  order, with a POM name and description; `src/commonMain/kotlin/sample/conventions/Greeter.kt`, a documented `public interface Greeter { public fun
  greet(name: String): String }`; the Dokka style and logo placeholders as in `pluginModule()` (`:81-90`)). The private
  `GRADLE_PROPERTIES` (`:94-99`) stays as it is: the sample has no JavaScript target, so it needs no warning switch.
- `HT/deterministic/buildlogic/ConventionSamplesDeterministicTest.kt`: the case "the multiplatform library sample holds
  exactly its files" is new, and "no sample's Gradle properties name a JDK" loops over the new sample too.
- `HT/integration/buildlogic/MultiplatformLibraryConventionsIntegrationTest.kt` (new, 9.4): the `mp` workspace.
- `HT/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt`: the signing checks of 9.4; class KDoc
  (`:36-47`) and method names updated.
- `HT/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt` is untouched; the multiplatform class asserts the
  cache itself.

### 6.10 Documents (new and changed)

Listed in section 8.

### 6.11 What does not change

- `gradle/libs.versions.toml`, `.github/workflows/ci.yml`, every file of `test-harness/src/main`, the plugins of the
  framework (`build-base`, `build-jvm-library`, `build-publishing`, `build-catalog`) apart from the effect of the shared
  rule on their publications' signing.
- The three copies of `SupportedExtension` in KotlinBottools, MyGameTools and GeneralTools.
- The root `CHANGELOG.md` gets no line for the markers (the first release names them) and none for the new conventions.
- Both version lines, and the repositories' retries.

## 7. Logging events

All through the Gradle logger at info (R-30); nothing is logged above info, and nothing logs a secret.

| Event | Level | Where | Message |
|---|---|---|---|
| The multiplatform publication kind chosen | info | `buildframework.publication.gradle.kts` | `buildframework: publication platform KotlinMultiplatform in {path}` |
| The root POM rewritten | info | `dependOnJvmPublication()` | `buildframework: root POM of {path} depends on {artifact}` |
| Signing left off | info | `leaveTestPublicationsUnsigned()` | `buildframework: signing left off in {path}: only the test repository is published to` |
| Shared sources found | info | `VerifySharedSources.verify()` | `buildframework: {count} shared source files in {directory}` |
| Test set declared (existing) | info | `TestSetsExtension.declare` | `buildframework: declared test set {id} in {path}` |

The harness's own logging in `ProjectWorkspace`, `NestedBuild` and `ThrowawayPgpKey` is unchanged.

## 8. Documentation impact

**Level 1 (KDoc and comments).** The annotation's KDoc (6.7); every new or changed declaration of `build-logic`
(`RepositoryBuild` constants, `VerifySharedSources`, `themeDokka`, `dependOnJvmPublication`,
`leaveTestPublicationsUnsigned`, `TestSetsExtension`) with its `@param`, `@throws` and failure behaviour; the header
comments of the four changed convention scripts and the three new ones; `markers-core/build.gradle.kts` and the check
module's script, each block with a why-comment; each new test class's KDoc ("Component tests - …", "Gating tests - …",
"End-to-end tests - …") naming what it covers and what it reads. Comments say why, never how the plan was reached.

**Level 2 (API reference).** `markers-core` joins the root aggregate (`build.gradle.kts`); Dokka fails a publication on a
warning and reports undocumented declarations, so the annotation's KDoc must render clean. `dokkaGeneratePublicationHtml`
is run once in the verification stage.

**Level 3 (README, CHANGELOG, CONTRIBUTING).**

- **`README.md`** needs an update (R-135): a new section "The markers" after "The version catalog" (`:293-335`) that says
  what `@SupportedExtension` marks; the coordinates and which artifact a Gradle consumer and a POM reader each get; that it
  is not published yet (the `Status` section, `:6`); a snippet
  `dependencies { api("io.github.spartanlaboratories:markers-core:1.0.0") }` with "`1.0.0` is the version of the first
  release" and why `api` (the annotation appears on a library's own API); JVM only, more targets in [#20][i20]; the own
  version line and changelog; and the promise (name, package, targets, retention and coordinates are Stable Core; the
  classes run on Java 11; a Kotlin 2.2.0 compiler reads them; raising either floor is a major release of the markers
  line). "Building" names the markers' tests, the JavaScript compile and the markers' API reference pages; "Testing"
  (`:353`) keeps its numbers true: the verification stage measures `build/testkit/home` and the nested-build time and the
  figures ("about 1.3 GB", "five and a half to eleven minutes") move only if the measure moves them.
- **`markers-core/CHANGELOG.md`** (new, 6.7). **Root `CHANGELOG.md`:** one `### Fixed` entry under `## [Unreleased]`
  (`:69-77`, beside the fixes of #40 and #42): a publication to the test repository alone is no longer signed, at any
  version, whatever key the machine holds (#32); no `Added` line.
- **`CONTRIBUTING.md`:** the commands table (`:20-29`) names that `apiDump` covers `markers-core`, a row for
  `./gradlew :markers-core:check` and the check module, and the nested-sets row's figures if they moved; the conventions
  table (`:71-77`) gains three rows and its `test-sets` and `publication` rows change (the kind's test source set; the
  multiplatform kind, Dokka on a multiplatform library, test publications unsigned, #32); a section "A multiplatform
  library" beside "A plugin module" (`:89`) and "A catalog module" (`:123`): the conventions and their order,
  `markersVersion` as the module's version, the JVM target's tests and
  `jvmTest.dependencies { implementation(project(":test-harness")) }`, the check module, the dump, and the two floors,
  with a link to "Versioning" for what raising one means; "The catalogs" (`:166`) names the markers' stdlib pin; "Commit
  scopes" (`:178`) adds `markers-core` and `markers-core-commoncheck`; "Versioning" (`:183`) drops "arrives with the
  markers module" (`:188`) and gains the rule that raising either floor, the Java 11 classes or the reading by a Kotlin
  2.2.0 compiler, is a major release of the markers line.

**Documents that move after the build, with the as-built record** (`final-implementation.md`), not in this change's
stages: `architecture.md` section 3 (A5 and A6 hold, with the tests that settle them), section 6.2 (the multiplatform
plugin needs no entry in the second catalog file: the Kotlin JVM plugin's marker in `build-logic` carries it, 2.3),
section 7.3 (a test publication is left unsigned at every version, with no throwaway
key; the sentence about a release-version publication signed with the harness's key is corrected) and section 9 (the two
floors are promised, and raising either is a major release of the markers line), each as a dated correction beside the
sentence it replaces.

## 9. Test plan

Sets as R-12 names them; one class per behaviour group; `M`, `BT`, `HT` as in section 6.

### 9.1 Component set, `markers-core`

`M/component/annotation/SupportedExtensionComponentTest.kt`, package `com.spartanlabs.testing.component.annotation`.
Carried over from KotlinBottools' `SupportedExtensionTest` (same cases, new package) plus the two floors:

1. applies to a class, a function, a property, a constructor and a type alias (a `MarkedName` typealias, a `MarkedProbe`
   with `@SupportedExtension constructor()`, a property and a function);
2. carries `MustBeDocumented`: `java.lang.annotation.Documented` is present;
3. has binary retention: `RetentionPolicy.CLASS`, and no run-time annotation on `MarkedProbe`;
4. declares no members;
5. has no opt-in gate: `"kotlin/RequiresOptIn"` is not in the class-file text;
6. its JVM targets include `TYPE`, `METHOD` and `CONSTRUCTOR`;
7. **floor 1:** `SupportedExtension.class` is class-file major 55 (bytes 6-7);
8. **floor 2:** `kotlin.Metadata` of the class has `metadataVersion` `[2, 3, 0]`.

A helper `classFileText(type)` reads `${type.simpleName}.class` as ISO-8859-1.

### 9.2 Gating set, `markers-core`

`M/gating/annotation/`:

- `TestSetsGatingTest.kt`: the set folders under `testing`, `support` aside, are `component`, `e2e`, `gating`, exactly the
  sets the script declares.
- `MarkersPublicationGatingTest.kt`, reading the generated POMs and module metadata through
  `M/support/annotation/PublishedMarkers.kt` (`internal object`, functions that read
  `build/publications/<name>/pom-default.xml` and `module.json` through the harness's `PomFile` and `ModuleMetadata`):
  the root POM holds exactly one dependency, `io.github.spartanlaboratories:markers-core-jvm` at the module's version,
  scope `compile`; the JVM POM's only dependency is `org.jetbrains.kotlin:kotlin-stdlib:2.3.0` at `compile` and equals the
  `markers-kotlin` entry of `gradle/build.versions.toml`; the POM names and descriptions; the JVM module metadata has
  `org.gradle.jvm.version` 11 on its API, runtime and sources variants; its only dependency is the standard library 2.3.0;
  the root module metadata sends the JVM variants to `markers-core-jvm`; the published version is `markersVersion`.

### 9.3 End-to-end set, `markers-core`

`M/e2e/annotation/MarkersConsumersEndToEndTest.kt`, `@TestInstance(PER_CLASS)`, one `ProjectWorkspace.create("mk")`, one
`NestedBuild(workspace, injectPluginClasspath = false).build("jar", "resolutionReport")` in `@BeforeAll`, `close()` in
`@AfterAll`; the sample is `M/support/annotation/MarkersConsumers.kt` (`internal object`, 5.7). The build succeeding under
`allWarningsAsErrors` is part of the proof. Per consumer:

1. the resolved files include one jar of `markers-core-jvm` and `kotlin-stdlib-2.3.0.jar`, and no other standard
   library. The metadata consumer names the jar as the module metadata does, `markers-core-jvm-<version>.jar`; the
   POM-only consumer keeps the file's name in the repository, which at a snapshot version is Maven's timestamped one,
   `markers-core-jvm-<base version>-<yyyyMMdd>.<HHmmss>-<build number>.jar`, so the check accepts both forms;
2. the metadata consumer's graph selects the variant `jvmApiElements-published`, which the root module sends to
   `markers-core-jvm`; the POM-only consumer resolves `markers-core` at `compile` and `markers-core-jvm` through it, and
   also the root module's own jar, which holds the shared metadata and which a JVM compilation does not read;
3. every class of the resolved `markers-core-jvm` jar and of the consumer's own jar is major 55;
4. `sample/Echo.class` of each consumer names `com/spartanlabs/annotation/SupportedExtension` (read through a
   `java.util.zip.ZipFile` helper of the support package, searching the ISO-8859-1 text).

Expected values are written out in the test, not read from the files they check.

### 9.4 Changed and new tests in `build-logic` and the harness

**Component set** (`BT/component/buildlogic/`):

| Class | Behaviours |
|---|---|
| `MarkersLineConventionComponentTest` (new) | sets `version` to `markersVersion`; leaves `group` as the properties give it; applied after `buildframework.publication` fails naming the path; fails naming `markersVersion` when it is absent |
| `MultiplatformLibraryConventionComponentTest` (new) | explicit API strict; language and API version 2.3; one target, `jvm`; main `jvmTarget` 11 and `-Xjdk-release=11`; `org.gradle.jvm.version` 11 on the target and 21 on the test compilation; `commonMain` has `api` on `BuildVersions.MARKERS_KOTLIN_STDLIB`; toolchain 21; `apiCheck` and both detekt tasks on `check`; detekt config at the root baseline |
| `MultiplatformPublicationComponentTest` (new) | the kind in either order with `publication`; publications `kotlinMultiplatform` (artifact `<module>`) and `jvm` (`<module>-jvm`); each has a Dokka javadoc jar and a sources jar; the generated root POM holds the one dependency; Dokka source sets at 2.3 and one source link each |
| `CommonCheckConventionComponentTest` (new) | `js()` target present; shared source directory is `<library>/src/commonMain/kotlin`; `compileKotlinJs` depends on `verifySharedSources`; `check` depends on `compileKotlinJs`; a project not named `<library>-commoncheck` fails with the named message |
| `VerifySharedSourcesComponentTest` (new) | an empty directory throws `GradleException` naming it; a directory with one `.kt` passes; `.java` alone does not count |
| `TestSetsMultiplatformConventionComponentTest` (new) | with the multiplatform plugin first and last, `declare` registers the set task over `jvmTest`'s classes; a `test` task depends on `jvmTest`; `declare` with no kind plugin throws `InvalidUserDataException` naming the project; a duplicate is found before the missing test sources |
| `PublicationConventionComponentTest` (changed) | a region "signing rule wiring": every `Sign` task of a published module carries the condition; with no task graph it is satisfied |
| `TestSetsConventionComponentTest` (changed) | `project()` (`:57`) applies `java` first; no case changes meaning |
| `NestedBuildTestsConventionComponentTest` (changed) | the case "the tasks of declared sets are configured and componentTest and test are not" applies `java` before `test-sets` |

In-memory projects that apply `js()` or read `markersVersion` write `kotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly` and
`markersVersion=2.0.0-SNAPSHOT` into the `gradle.properties` of the test's `gradleUserHome` `TempDir`.

**Gating set** (`BT/gating/buildlogic/`):

| Class | Change |
|---|---|
| `ConventionIdsGatingTest` | the script plugins are the eight: `common-check`, `kotlin-jvm`, `markers-line`, `multiplatform-library`, `nested-build-tests`, `plugin-module`, `publication`, `test-sets`; "no script reads a version catalog" stays |
| `CatalogsGatingTest` | the `build.versions.toml` maps hold the markers' version and library (`markers-kotlin` = `2.3.0`, `markers-kotlin-stdlib` = `org.jetbrains.kotlin:kotlin-stdlib`, `version.ref = "markers-kotlin"`); `BuildVersions.MARKERS_KOTLIN_STDLIB` = `org.jetbrains.kotlin:kotlin-stdlib:2.3.0`; `markers-kotlin` is `RepositoryBuild.MULTIPLATFORM_LIBRARY_KOTLIN` plus a patch number |
| `RootBuildFilesGatingTest` | the include list gains `markers-core` and `markers-core-commoncheck`; the Dokka aggregate has four members, `:markers-core` among them; `gradle.properties` has `kotlin.suppressGradlePluginWarnings` = `JsEnvironmentNotChosenExplicitly`; the version lines are `1.0.0-SNAPSHOT` |
| `ConventionsApplyGatingTest` | a multiplatform library module (`markers-line`, `multiplatform-library`, `test-sets`, `nested-build-tests`, `publication`) applies together and carries coordinates; a check module applies |

**Deterministic set:** none changes; `TestSetDeterministicTest` and `TestSetSelectionDeterministicTest` already cover
the sets, and the harness's `ConventionSamplesDeterministicTest` gains the new sample (6.9).

**Integration set, harness** (`HT/integration/buildlogic/`):

- `PluginModuleConventionsIntegrationTest` (changed; workspace `pm`; two nested builds added, four in all): the sample gets
  a throwaway key (`withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))` and
  `"signingInMemoryKeyPassword"`, key from `ThrowawayPgpKey.generate("throwaway").getOrThrow()`); the two snapshot
  publications stay and neither holds an `.asc`; a third build
  `publishAllPublicationsToTestRepository -Pversion=2.0.0 -x deleteTestRepository` leaves the snapshot files and adds the
  `2.0.0` files with no `.asc`, the `sign…` tasks `SKIPPED`; a fourth,
  `publishToMavenLocal -Pversion=2.0.0 -Dmaven.repo.local=<workspace>/m2`, signs every published file of both publications
  in `m2` (`.asc` present), the `sign…` tasks `SUCCESS`. The existing assertions keep reading the second publication's
  snapshot files, and none of the four builds reports a configuration-cache problem. At `3571fa9` the key signs the
  snapshot publications and the third build, so those checks fail there and pass with the rule; the fourth build's check
  holds before and after, as the proof that a publication elsewhere is still signed.
- `MultiplatformLibraryConventionsIntegrationTest` (new; workspace `mp`; two nested builds):
  `publishAllPublicationsToTestRepository` twice, `"Configuration cache entry stored."` in the first output and `"Configuration
  cache entry reused."` in the second; then the root and JVM POMs (the root's one dependency), module metadata (`org.gradle.jvm.version` 11),
  the JVM jar's classes major 55, no `.asc`, the files listed in 2.3.

**By hand, and what cannot be automated.** A run on a clean machine (a cold TestKit home) and the first
`publishToMavenCentral` are not automated; the latter is the first release's. A newer Gradle's refusal of the Kotlin 2.2.0
plugin (Assumption 2) shows only when the proof runs on that Gradle. The README snippet is checked by reading it against
the coordinates the gating test pins.

### 9.5 Runs (R-1025)

Only tests that exercise the change run; a module the change leaves untouched has no run, and is shown unaffected by a
compile or by identical output.

| When | Command |
|---|---|
| after `signing` | `./gradlew :build-logic:componentTest :build-logic:gatingTest` and `./gradlew :test-harness:integrationTest --tests "*PluginModuleConventionsIntegrationTest"` |
| after `test-sets` | `./gradlew :build-logic:componentTest :build-logic:gatingTest :build-logic:deterministicTest`; `./gradlew :build-base:test :build-jvm-library:test :build-publishing:test :build-catalog:check :test-harness:test` as the proof the five consumers still build |
| after `conventions` | the above, then `./gradlew :test-harness:deterministicTest` and `./gradlew :test-harness:integrationTest --tests "*MultiplatformLibraryConventionsIntegrationTest"` |
| after `module` | `./gradlew :markers-core:apiDump`, `./gradlew :markers-core:check`, `./gradlew :markers-core-commoncheck:check`, `./gradlew :build-logic:gatingTest` |
| after `consumers` | `./gradlew :markers-core:e2eTest` |
| `verification` | `./gradlew build`, `./gradlew :build-logic:check`, `./gradlew dokkaGeneratePublicationHtml`, `./gradlew integrationTest e2eTest nonfunctionalTest --continue` and `./gradlew :markers-core:publishAllPublicationsToTestRepository -Dorg.gradle.unsafe.isolated-projects=true` |

A declared set with no test fails its run, so each set is declared in the stage that adds its first test.

## 10. Risks and edge cases

- **Network and time.** The consumer proof is the repository's fifth nested build and fetches about 49 files (88.7 MB) of
  Kotlin 2.2.0 on a cold home; the repository's retries do not reach nested builds, so the HTTP 429 of [#46][i46] can fail
  it. The README's "Testing" figures move only if the verification measure moves them.
- **A newer Gradle** that no longer runs the Kotlin 2.2.0 plugin breaks the proof (Assumption 2).
- **Kotlin dropping language version 2.3** is a major release of the markers line (Assumption 3), by the promise.
- **`afterEvaluate` order** in `dependOnJvmPublication()`: the gating test reads the generated POM, so a wrong order fails
  visibly.
- **The signing rule and task names.** The rule depends on the suffix of the publish task names; a Gradle rename stops
  the match, every build signs, and the `pm` test fails. A build that publishes to the test repository and Maven Central
  signs every copy: the test repository's too, as the rule states.
- **A consumer's cache of a snapshot.** A Gradle consumer can cache an old `1.0.0-SNAPSHOT` of the markers; named, not
  tested. Each run of the consumer proof publishes the markers to the file repository first (`e2eTest` depends on
  `publishAllPublicationsToTestRepository`, 6.6) and resolves them in a new workspace.
- **Windows paths.** The workspace labels are short (`mk`, `mp`, `pm`): the Kotlin plugin's intermediate paths are deep.
- **Detekt and the dump.** A detekt finding in the annotation file or the tests fails `check`; the baseline is
  `build-base`'s, shared with the plugin modules.
- **Cross-repo.** None in this change; KotlinBottools, MyGameTools and GeneralTools keep their copies. The seam to the first
  release is in [12](#12-interfaces-with-sibling-units).

## 11. Version control

- **Branch:** `feat/issue-11-markers`, which exists. This plan proposes no branch name and no commit sequence.
- **The signing rule, `fix:` (scope `build-logic`):** `leaveTestPublicationsUnsigned()`, the derived suffix and
  `addTestRepository()`'s use of it, the rule's hook in `buildframework.publication`, the component and integration
  changes of 9.4 that prove it, and the root `CHANGELOG.md`'s `### Fixed` entry. It can land alone, ahead of the rest.
- **The test-set convention, `build:` (scope `build-logic`):** the `test-sets` rework, `TestSetsExtension` and their
  tests. It lands before the markers' conventions, which rely on it.
- **The markers' conventions, `build:` (scope `build-logic`):** the three new conventions, `VerifySharedSources`, the
  `RepositoryBuild` constants, `MARKERS_KOTLIN_STDLIB` with its catalog entry, the warning switch in `gradle.properties`,
  the multiplatform kind of `buildframework.publication` with `themeDokka()` and `dependOnJvmPublication()`, their tests,
  and the harness's multiplatform sample with its deterministic case and integration test.
- **Must land together as one coherent unit, `feat:` (scope `markers-core`):** the two includes, the aggregate member,
  both modules' scripts, the annotation, the dump, the module's tests and test support, and the changed lists of
  `RootBuildFilesGatingTest` (an include with no module, or a module with no include in the list, fails the build; a
  declared set with no test fails its run).
- **`docs:` with the work:** `README.md`, `markers-core/CHANGELOG.md`, `CONTRIBUTING.md`, and this plan and its records.
- **Neither version line moves:** `version` and `markersVersion` in `gradle.properties` stay at `1.0.0-SNAPSHOT`. The
  landing closes #11 and #32.
- **Not in this work's commits:** the working tree's changes to the boards under `docs/plans/` (`board.js`, `board.json`,
  `index.html`, and the `plan.js`, `plan.json` and `dashboard.html` of `1-jvm-build-framework/`,
  `10-published-version-catalog/` and this folder) are the boards' own updates: no commit of this work's code carries
  them, and no step of this plan edits them.
- **Commit scopes** for this work: `build-logic`, `markers-core`, `test-harness` and `docs`. Each commit carries the
  trailer the organization's commit guidelines ask for.

## 12. Interfaces with sibling units

**Expects from** (each landed):

- `repository-build` ([#3][i3]): `markersVersion` at `gradle.properties:9`; `FAIL_ON_PROJECT_REPOS` at
  `settings.gradle.kts:13`; `kotlin.stdlib.default.dependency=false` at `gradle.properties:16`; the conventions
  `buildframework.publication` (`:24-64`), `buildframework.test-sets` and `buildframework.nested-build-tests`; the second
  catalog `gradle/build.versions.toml` and the generated `BuildVersions`.
- `test-harness` ([#4][i4]): `NestedBuild(workspace, injectPluginClasspath = false)` and its `build(vararg args)` /
  `buildAndFail(vararg args)`; `ProjectWorkspace.create(label)`, `write(sample)`, `resolve(path)`, `close()`;
  `SampleProject.EMPTY`, `withFile`, `withGradleProperty`, `withResolutionReport`; `ResolutionReport.read`;
  `JarClasses.majors`, `entries`; `PomFile.parse`; `ModuleMetadata.parse`; `ThrowawayPgpKey.generate`, `asPropertyValue`;
  `repositoryDirectory` and `REPOSITORY_PROPERTY`. None changes.
- `ci` ([#5][i5]): the `integrationTest e2eTest nonfunctionalTest` step (`ci.yml:84`) runs the new e2e task with no
  change.
- `publishing-plugin` ([#8][i8]): Dokka 2.3.1 in `gradle/libs.versions.toml`.
- `version-catalog` ([#10][i10]): the catalog kind of `buildframework.publication` (`:44-47`) is unchanged, and the
  published catalog holds no entry for the markers.
- `base-plugin` ([#6][i6]), `jvm-library-plugin` ([#7][i7]) and `publication-checks` ([#9][i9]): no dependency either
  way; the markers apply none of the framework's plugins.

**Provides to:**

- `acceptance` ([#12][i12]): `markers-core` is the first module that declares `e2e`, so the root's `e2eTest` now has a
  module task; a test publication is never signed in a build that publishes only to the test repository; `buildframework.test-sets`
  now requires the kind's plugin before a declaration; the system properties `buildframework.published.dir` and
  `buildframework.published.version` are `markers-core`'s own, not a harness contract.
- `project-site` ([#13][i13]): the root Dokka aggregate has four members, `:build-base`, `:build-jvm-library`,
  `:build-publishing` and `:markers-core`; `markers-core` is a module of its own on the site.
- `first-release` ([#14][i14]): both lines move to `1.0.0`; `markers-core` and `markers-core-jvm` publish signed; a test
  publication at `1.0.0` needs no key; `markers-core/CHANGELOG.md` gets `## [1.0.0]`; the root changelog names the markers'
  release in one line with a link; the floors' tests hold the promise.

## 13. Sequencing and follow-ups

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `signing` | The signing rule | A build that publishes only to the test repository signs nothing at any version, and the checks prove it. | work | `signing-rule: Write leaveTestPublicationsUnsigned and the derived suffix, and read the suffix in addTestRepository`; `signing-hook: Call the rule from buildframework.publication after the test repository`; `signing-component: Add the signing-rule region to PublicationConventionComponentTest`; `signing-integration: Give the plugin-module sample a throwaway key and add the two release-version builds to PluginModuleConventionsIntegrationTest`; `signing-changelog: Write the root CHANGELOG's Fixed entry` |
| `test-sets` | The test-set convention | Test sets work on a multiplatform module, and the five existing modules build as before. | work | `sets-convention: Rewrite buildframework.test-sets over the test source set of the module's kind`; `sets-extension: Read the test source set through a provider in TestSetsExtension and refuse a declaration without one`; `sets-existing-tests: Apply java first in TestSetsConventionComponentTest and NestedBuildTestsConventionComponentTest`; `sets-multiplatform-test: Write TestSetsMultiplatformConventionComponentTest` |
| `conventions` | The markers' conventions | The three conventions, the multiplatform publication kind and the stdlib pin exist and are pinned by tests. | work | `conventions-pin: Add the markers' standard library to gradle/build.versions.toml and to the generated constants`; `conventions-constants: Add the multiplatform library's Java and Kotlin levels to RepositoryBuild`; `conventions-markers-line: Write buildframework.markers-line`; `conventions-multiplatform: Write buildframework.multiplatform-library`; `conventions-common-check: Write buildframework.common-check and VerifySharedSources, and switch off the warning for a JavaScript target with no environment`; `conventions-publication: Add the multiplatform kind to buildframework.publication, with themeDokka for both Kotlin plugins and dependOnJvmPublication`; `conventions-component: Write the five new component test classes`; `conventions-gating: Change ConventionIdsGatingTest, CatalogsGatingTest, ConventionsApplyGatingTest and the switches of RootBuildFilesGatingTest`; `conventions-sample: Add the multiplatform library sample and its deterministic case`; `conventions-integration: Write MultiplatformLibraryConventionsIntegrationTest` |
| `module` | The markers module | `markers-core` holds the annotation, builds, dumps its API and has the JavaScript check beside it. | work | `module-include: Include both modules in the settings and add markers-core to the API reference aggregate`; `module-script: Write markers-core/build.gradle.kts with the gating and component sets`; `module-annotation: Write SupportedExtension`; `module-dump: Write the API dump with apiDump`; `module-component: Write SupportedExtensionComponentTest`; `module-gating: Write PublishedMarkers, TestSetsGatingTest and MarkersPublicationGatingTest`; `module-check: Write markers-core-commoncheck/build.gradle.kts`; `module-root-test: Add both modules and the aggregate member to RootBuildFilesGatingTest` |
| `consumers` | The consumer proof | Two Kotlin 2.2.0 consumers on Java 11 read the published files. | work | `consumers-sample: Write MarkersConsumers, the two consumers`; `consumers-wiring: Declare the e2e set and give e2eTest the published files and their version`; `consumers-test: Write MarkersConsumersEndToEndTest` |
| `prose` | The documents | README, changelogs and contributing say what the module is and promises. | work | `prose-readme: Write the README's markers section and its Building and Testing sentences`; `prose-changelog: Write markers-core/CHANGELOG.md`; `prose-contributing: Write CONTRIBUTING's part` |
| `verification` | The whole build | The full build, the nested-build sets, the aggregate and an isolated-projects publication pass. | check | `verify-build: Run ./gradlew build`; `verify-logic: Run ./gradlew :build-logic:check`; `verify-docs: Run ./gradlew dokkaGeneratePublicationHtml`; `verify-nested: Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue`; `verify-isolated: Publish markers-core to its test repository with isolated projects on`; `verify-measure: Measure build/testkit/home and the nested-build time, and correct the README and CONTRIBUTING figures if they moved`; `verify-versions: Confirm both version lines are 1.0.0-SNAPSHOT` |

Each stage leaves the repository building with its tests green; each is independently landable in this order.

**Follow-ups, deliberately left:**

- **F1.** With [#20][i20], the check module may go once `markers-core` has a JavaScript target of its own.
- **F2.** R-135 asks for one `CHANGELOG.md` per repository, with a section per module version where modules carry their
  own versions; the markers line keeps its own `markers-core/CHANGELOG.md`, so R-135 gains the sentence of the design's
  section 8.7 for a second version line, in the organization repository, before the first release ([#14][i14]).
- **F3.** Each library's move to the markers (KotlinBottools, MyGameTools, GeneralTools), after the first release.
- **F4.** Nested builds that do not depend on Maven Central answering each of them ([#46][i46]).
- **F5.** The shared publication's own defects, which reach the markers' publication as they reach the others'
  ([#33][i33], [#36][i36]).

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
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i32]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
