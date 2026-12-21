# Issue #9 — The published-output checks (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-9-published-output-checks`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

A section number below is one of the plan's, unless the text names another file.

## As built

The code of `build-publishing` and the root documents are the plan's, with the ten deviations below.

- **The settings** ([section 5.1](plan.md#51-the-settings-on-checks)). `ChecksSettings` holds three nested blocks, each
  with its `Action` method: `loggingBackend` (`enabled`, `true` by the plugin's convention, and
  `additionalBarredModules`), `releaseMetadata` (`strictPins`) and `umbrellaJars` (`modules`). The API dump holds the
  three types and the three members.
- **Four scans and five tasks** (sections [5.2](plan.md#52-the-java-floor-check) to
  [5.5](plan.md#55-the-umbrella-jar-checks)). `JavaFloorScan`, `LoggingBackendScan`, `ReleasableMetadataScan` and
  `UmbrellaJarScan` touch no Gradle type and return their findings as data. The tasks `verifyJavaFloor`,
  `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` run
  them, fail with the findings, and write one line to `build/reports/<check>/<task>.txt` when they pass; the two
  umbrella tasks share the base class `VerifyUmbrellaJar`. All of them are `internal`. The module metadata is read with
  the Groovy `JsonSlurper` of Gradle's API, so the plugin's POM keeps its three dependencies.
- **The inputs by module kind and the wiring**
  ([section 5.6](plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication)).
  `PublishedOutputs` gives the checks their inputs, and `KotlinJvmOutputs` is its one kind. `Checks.kt` registers the
  five tasks once the Kotlin JVM plugin is applied, with or without the JVM library plugin. `check` depends on
  `verifyJavaFloor` and `verifyReleasableMetadata` always, on `verifyNoLoggingBackend` while `enabled` is true, and on
  the two umbrella checks while `modules` holds a module. Every task that publishes the library, to Maven Local, to
  Maven Central or to a repository of the script, depends on `verifyReleasableMetadata`.
- **The version** ([section 5.7](plan.md#57-the-lazy-version-read)) is the publication `maven`'s, read when the task
  graph is built.
- **A check that is off** ([section 5.8](plan.md#58-what-off-means)) is no part of `check`; run by its name, it is
  skipped by an `onlyIf` that names the setting it waits on, and its inputs are empty, so it builds nothing.
- **The release tag** ([section 5.4](plan.md#54-the-release-metadata-check-and-the-release-tag)) is the Gradle property
  `spartanBuild.releaseTag`, read by `providers.gradleProperty` into an input of `verifyReleasableMetadata`. The check
  accepts the version, `v` and the version, or the module metadata's `component.module`, `-` and the version.
- **The plugin and the build script** (sections [6.2](plan.md#62-mbuildpublishingpluginkt-changed) and
  [6.11](plan.md#611-buildgradlekts-changed)). `BuildPublishingPlugin` keeps the block `checks`, sets the convention of
  `loggingBackend.enabled` and registers the checks after the API reference; `PUBLICATION` in `Publication.kt` is
  `internal`. The integration set gets the repository's folder as a system property and the version catalog as an
  input.
- **The tests** ([section 9](plan.md#9-test-plan)) are in the four sets of the module; [Verification](#verification)
  has their numbers.
- **The documents.** The README's section on the publishing plugin has the checks, their settings, the release tag
  and the Kotlin plugin alone, and its sections on the base plugin and the JVM library plugin say what the Java-floor
  check holds the floor to. `CHANGELOG.md` has the entry under `## [Unreleased]`, and `CONTRIBUTING.md` says that a
  plugin reads JSON with Gradle's own `JsonSlurper`.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). The checks are built as its
[section 6.6](../architecture.md#66-the-published-output-checks-build-publishing) words them: the four checks with
their defaults and settings, their joins to `check` and to every publication, the release tag in one generic property
with its three forms, KotlinBottools' form of the Java-floor check, and the inputs taken from one place that knows the
module's kind. Nothing in that section differs from the build.

## Acceptance

The acceptance criteria of [#9][i9], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | All four checks are present with the section-6.6 defaults. | Met. `ChecksRegistrationComponentTest`, `the five checks come with the Kotlin plugin, in the group verification`; `ChecksSettingsComponentTest` for the defaults; each check passing and failing in nested builds in `JavaFloorCheckIntegrationTest`, `LoggingBackendCheckIntegrationTest`, `ReleasableMetadataIntegrationTest` and `UmbrellaJarsIntegrationTest`. |
| 2 | The wiring to `check` and before every publication is in place. | Met. `ChecksRegistrationComponentTest`, `by default check runs the floor, release-metadata and logging checks, and no umbrella check` and `every publication, to Maven Local, Maven Central or a repository the script adds, runs the metadata check`; `PluginAppliesGatingTest`, `ChecksWiringIntegrationTest` and `PublicationIntegrationTest`; `ReleasableMetadataIntegrationTest`, `a failing check stops the publication to Maven Local before anything is uploaded`. |
| 3 | The version is read lazily. | Met. `ChecksRegistrationComponentTest`, `the version checked is the one set after the plugins, in an afterEvaluate or through coordinates` and `registering the checks reads no setting and no version`; `ConfigurationCacheReuseIntegrationTest`. |
| 4 | The tests are in their sets. | Met. `TestSetsGatingTest` passes, with every new class in one of the module's four sets. |
| 5 | The repository builds green, and both version lines stay at `1.0.0-SNAPSHOT`. | Met. `./gradlew build` passes ([Verification](#verification)); `gradle.properties` is unchanged, with `version` and `markersVersion` at `1.0.0-SNAPSHOT`. |
| 6 | The README has this unit's part, and the CHANGELOG of its version line has an entry under `## [Unreleased]`. | Met. The README's section "The publishing plugin", and the entry under `## [Unreleased]`, `### Added`. |

## Deviations

1. **The module metadata does not wait on the API reference.** [Section 2](plan.md#2-current-state) has
   `generateMetadataFileForMavenPublication` depend on every artifact of the publication, the javadoc jar and its Dokka
   task among them, and the graph of
   [section 5.6](plan.md#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication) and the row of
   `MissingSettingIntegrationTest` in
   [section 9.4](plan.md#94-integration-set-integrationbuildpublishing-nested-builds) rest on it. Gradle's task that
   writes the module metadata takes as its inputs the files of the variants of the component `java`, which hold the jar
   and the sources jar. The Maven publish plugin adds the javadoc jar to the publication `maven` beside the component,
   so the module metadata lists no javadoc jar, and its task waits on neither that jar nor Dokka. Two things follow. In
   a build whose API reference fails, `--continue` runs `verifyJavaFloor` and `verifyReleasableMetadata`, and they pass:
   `MissingSettingIntegrationTest`, `without the required settings only the POM and the API reference fail, and each
   names its setting`, asserts that the POM and the API reference are the tasks that fail, and that the logging, floor
   and release-metadata checks succeed. And `check` builds the javadoc jar only in a module whose umbrella checks run
   ([`consequences.md`](consequences.md#1-published-artifacts), section 1). The design joins the checks and the API
   reference to `check` side by side, with no order between them
   ([`../architecture.md`](../architecture.md#66-the-published-output-checks-build-publishing), section 6.6,
   "Wiring").
2. **The task classes are `@CacheableTask`.** Sections [5.2](plan.md#52-the-java-floor-check) to
   [5.5](plan.md#55-the-umbrella-jar-checks) declare the tasks as plain `DefaultTask`s and say nothing of the build
   cache. A check's result is a report computed from its declared inputs alone, so a report that the build cache holds
   for the same inputs is the one the check would write. `VerifyJavaFloor`, `VerifyNoLoggingBackend`,
   `VerifyReleasableMetadata`, `VerifyUmbrellaSourcesJar` and `VerifyUmbrellaJavadocJar`, and the umbrella tasks' base
   `VerifyUmbrellaJar`, carry `@CacheableTask`, and a check whose inputs have not changed is up to date or taken from
   the cache. Gradle's plugin validation, which runs on `check`, asks every file input of a cacheable task for its
   normalization, so the umbrella checks' `archive` is `@PathSensitive(PathSensitivity.NAME_ONLY)`. The KDoc of each
   task says that its result is cacheable, `ChecksRegistrationComponentTest`, `each check's result may be cached`,
   asserts the annotation on the five, and the README says that a check's result can come from Gradle's build cache.
   The plan's [A5](plan.md#3-assumptions), that the plugin validation takes the `internal` task classes, holds with the
   annotation. The design says nothing of caching
   ([`../architecture.md`](../architecture.md#66-the-published-output-checks-build-publishing), section 6.6).
3. **The umbrella checks' source files are one tree under the settings directory.**
   [Section 5.5](plan.md#55-the-umbrella-jar-checks) makes `sourceFiles` the tree of each module's `src/main/kotlin`.
   Under `PathSensitivity.RELATIVE` the files of such a tree have their paths below `src/main/kotlin` alone, so a file
   moved from one module to another, with its name and content, would leave the input as it was, and the check would be
   up to date, or taken from the cache, with the result of before. `sourceFiles` is one tree rooted at the settings
   directory that includes `<module>/src/main/kotlin/**/*.kt` for each module of `umbrellaJars.modules`, and holds
   nothing while `modules` is empty, so each file's path names its module. Gradle enters only the folders an include
   can reach: from the settings directory, each named module's folder, its `src` and `src/main`, and all of
   `src/main/kotlin`; no other module's folders and no build folder. `ChecksRegistrationComponentTest`, `the umbrella
   checks take each module's sources by a path that names the module`, asserts the paths. The design has the umbrella
   checks derive their expectation from the modules' real sources
   ([`../architecture.md`](../architecture.md#66-the-published-output-checks-build-publishing), section 6.6, "Generic
   forms").
4. **The comments of the sources and the tests go further than section 8 lists**
   ([section 8](plan.md#8-documentation-impact), level 1, and
   [section 6.2](plan.md#62-mbuildpublishingpluginkt-changed), which changes the plugin's `apply` and not its KDoc).
   The code they stand beside is the plan's.
   - The KDoc of `BuildPublishingPlugin`, which lists what the plugin does, says that it registers the published-output
     checks, which join `check` by the settings of `checks`, and runs the release-metadata check before every
     publication.
   - In `Publication.kt`, whose one planned change is `PUBLICATION` made `internal`, the KDoc of `configurePublication`
     names the Gradle properties of the signing key that the Maven publish plugin reads, `signingInMemoryKey` and
     `signingInMemoryKeyPassword`, and says why a build that would release the library without its own release task
     fails: another module's release releases the one deployment of the whole build. The `@return` of
     `checkUploadWithoutRelease` names its success, and a line comment says why the default developer's name goes with
     the default id alone.
   - The KDoc of each scan says that it runs on the thread of the task that calls it and keeps no state between calls;
     that of each task, that it deletes its report when it starts, so a failing run leaves none.
   - The new files and test classes have regions, and each JSON text of the deterministic tests is an argument on lines
     of its own, under the editor's `//language=JSON` hint.

   The design says nothing of comments
   ([`../architecture.md`](../architecture.md#66-the-published-output-checks-build-publishing), section 6.6).
5. **The passing check's info line is asserted in a nested build.**
   [Section 9.2](plan.md#92-component-set-componentbuildpublishing) has `VerifyJavaFloorComponentTest` show that a pass
   "writes the report and logs". An in-memory project gives the test no reading of Gradle's logger, so the component
   test asserts the report, and `JavaFloorCheckIntegrationTest`, `a library with the JVM library plugin at its floor
   passes and writes a report of one line`, asserts the line `spartanBuild: … passed: …` in the output of a build run
   with `--info`. The design gives what only a nested build shows to the integration set
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
6. **`PublishedOutputsComponentTest` tells the two runtimes apart by the tasks that build their files.**
   [Section 9.2](plan.md#92-component-set-componentbuildpublishing) has the test show that a `testRuntimeOnly`
   dependency is absent from `runtimeArtifacts`. Each file dependency of the test is built by a task of its own, and the
   test asserts that the build dependencies of `runtimeArtifacts` hold the runtime file's task and not the test
   runtime's. It resolves no file: a resolution keeps a file of the test's Gradle user home open, and Windows does not
   delete an open file. The design has the checks take their classpath from the one place that knows the module's kind
   ([`../architecture.md`](../architecture.md#66-the-published-output-checks-build-publishing), section 6.6, "Inputs
   by module kind").
7. **`PluginAppliesGatingTest` also asserts the five tasks by name.**
   [Section 9.3](plan.md#93-gating-set-gatingbuildpublishing) has it assert that `check` depends on the floor,
   release-metadata and logging tasks. On its in-memory Kotlin/JVM library it also asserts that the five tasks exist,
   so the gating set fails first where the checks are not registered at all. The design gives the checks that start no
   nested build to the gating, component and deterministic sets
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
8. **The nested-build classes share one build of several libraries.**
   [Section 9.4](plan.md#94-integration-set-integrationbuildpublishing-nested-builds) has each class build its samples
   once and share them between its tests. `JavaFloorCheckIntegrationTest`, `LoggingBackendCheckIntegrationTest` and
   `ReleasableMetadataIntegrationTest` each build one sample of several modules, one module for each case, and run the
   check with `--continue`, so a module that fails stops none of the others. `UmbrellaJarsIntegrationTest` runs its one
   umbrella sample with a Gradle property that leaves a library's sources or pages out of the umbrella's jars, or
   names no module. This is the way the plan's [A7](plan.md#3-assumptions) gives to keep the set within its time,
   against the estimate of [section 10](plan.md#10-risks-and-edge-cases). The design bounds the time of the sets that
   start nested builds ([`../architecture.md`](../architecture.md#3-assumptions), A9).
9. **The release-metadata samples pin and ask for a snapshot through `runtimeOnly` dependencies on modules that no
   repository holds.** [Section 9.4](plan.md#94-integration-set-integrationbuildpublishing-nested-builds) has the
   samples use the repositories the harness declares and the catalog's versions. In `CheckSamples` the pinned module,
   `com.example:pinned`, and the snapshot, `com.example:other:2.0-SNAPSHOT`, are `runtimeOnly` dependencies. The check
   asks for a library variant that depends on each pinned module, which a dependency constraint alone does not give
   ([section 5.4](plan.md#54-the-release-metadata-check-and-the-release-tag)); a `runtimeOnly` dependency is in the
   runtime variant of the module metadata; and no build of these samples resolves the runtime classpath, so the
   modules need not exist. The design leaves the strict pins to a library's setting
   ([`../architecture.md`](../architecture.md#66-the-published-output-checks-build-publishing), section 6.6).
10. **`ChecksWiringIntegrationTest` asserts three checks in `check` by default.**
    [Section 9.4](plan.md#94-integration-set-integrationbuildpublishing-nested-builds) has the dry run of `check` list
    "the five by default". The umbrella checks are off until `umbrellaJars.modules` holds a module
    ([section 5.8](plan.md#58-what-off-means)), so the test asserts the floor, release-metadata and logging checks in
    the library with the defaults, and the two umbrella checks, without the logging check it switches off, in the
    library whose setting names a module. The design has the umbrella checks off by default
    ([`../architecture.md`](../architecture.md#66-the-published-output-checks-build-publishing), section 6.6).

## Verification

Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain, with the Gradle caches and the TestKit home filled.

- **`./gradlew build`** passes, with `validatePlugins`, `apiCheck` and detekt. The `test` task of `build-publishing`
  runs 231 tests in 36 classes, none of them failing: 20 gating tests in 9 classes, 112 component tests in 16 and 99
  deterministic tests in 11.
- **`./gradlew :build-publishing:integrationTest`** passes: 63 tests in 16 classes, 30 of them in the seven new
  classes, in 5 minutes 13 seconds, measured around the command. [Section 10](plan.md#10-risks-and-edge-cases)
  estimated about 50 new tests in seven classes, adding four to six minutes. The set had 30 tests and ran in 1 minute
  15 seconds as [#8 built it](../8-publishing-plugin/final-implementation.md#verification).
- **`./gradlew dokkaGeneratePublicationHtml`** passes. The pages of `build-publishing` hold `LoggingBackendSettings`
  (`enabled`, `additionalBarredModules`), `ReleaseMetadataSettings` (`strictPins`) and `UmbrellaJarsSettings`
  (`modules`), each member on a page of its own, and `ChecksSettings` with `loggingBackend`, `releaseMetadata` and
  `umbrellaJars`.

The first run of the sets that start nested builds, from an empty TestKit home, was not measured again
([`consequences.md`](consequences.md#8-known-gaps), section 8). None of these runs was on Linux or on a hosted runner;
the pull request's first run of the plugin-test job is later than this file
([`consequences.md`](consequences.md#9-the-plans-assumptions), section 9).

[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
