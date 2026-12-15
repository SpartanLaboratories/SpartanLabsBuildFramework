# Plan: the publishing plugin

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#8][i8], "The publishing plugin: publication and API
  documentation", unit 6 of the twelve in the design of [#1][i1] ("JVM build framework").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 6, slug `publishing-plugin` (section 11, row 6;
  the design in [section 6.5](../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing),
  with sections [3](../architecture.md#3-assumptions) (assumptions A3, A4 and A8),
  [6.3](../architecture.md#63-the-base-plugin-build-base),
  [6.6](../architecture.md#66-the-published-output-checks-build-publishing) (the wiring into `check`),
  [7.1](../architecture.md#71-in-this-repository), [7.2](../architecture.md#72-in-a-librarys-build) and
  [7.3](../architecture.md#73-where-each-plugin-gets-tested), [9](../architecture.md#9-extension-and-stability) and
  [11](../architecture.md#11-decomposition) of the same file). What the later units take from this one is in
  [`../consequences.md`](../consequences.md#6-sibling-units), section 6.
- **Branch:** `feat/issue-8-publishing-plugin`, cut from `main` at `7e64a26`. This plan document is committed with the
  work it describes.
- **What this plans:** the module `build-publishing`, package `com.spartanlabs.build.publishing`, with the plugin
  `io.github.spartanlaboratories.build.publishing`, which publishes a Kotlin/JVM library to Maven Central with its
  POM, its sources and its API reference; the catalog's move to Dokka 2.3.1; and one home in `test-harness` for two
  test helpers that three plugin modules need.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT` (`feat:`,
  `fix:` and `docs:` changes before the first release move no version, R-150).

## 1. Requirements

1. **The module.** `build-publishing` is a project of the root build, directly under the root directory, and the third
   published Kotlin module. Its package is `com.spartanlabs.build.publishing`, its plugin id is
   `io.github.spartanlaboratories.build.publishing`, and it is published on the framework's version line
   ([5.1](#51-the-module-and-its-build-script)).
2. **One framework version.** Before it calls anything else of `build-base`, the plugin compares that module's
   framework version with its own, and fails with a message that names both ([5.2](#52-the-version-check)).
3. **What it applies.** The base plugin, Dokka and `com.vanniktech.maven.publish.base`, and no Kotlin plugin
   ([5.3](#53-the-plugins-it-applies)).
4. **No setting is read while the plugin is applied,** and one that the script sets in an `afterEvaluate` of its own
   counts as one in its body does ([5.4](#54-when-the-settings-are-read)).
5. **Four blocks on `spartanBuild`:** `repository`, `pom`, `apiDocs` and `checks`, present only where the plugin is
   applied. `checks` has no setting yet, and inside `customize`, Gradle's own model of the POM, none of the settings is
   in reach ([5.5](#55-the-four-blocks)).
6. **Three required settings:** `repository.url`, `pom.description` and `apiDocs.footer`. They have no default. A
   missing one fails only the builds that need it, with a message that names the setting
   ([5.6](#56-the-required-settings)).
7. **The publication** to Maven Central: the jar, the sources jar, the API reference as the javadoc jar, the POM and
   Gradle's module metadata, every publication signed, at Gradle's own `group`, project name and `version`. An upload
   does not release the library, whatever Gradle property is set, and a build that could release it with another
   module's release fails before any task runs ([5.7](#57-the-publication)).
8. **One result in either order** of the publishing plugin and the plugin that makes the module a Kotlin/JVM library
   ([5.7](#57-the-publication)).
9. **The POM** comes from the settings, with the organization's defaults ([5.8](#58-the-pom)).
10. **Dokka fails on a warning and reports undocumented declarations** ([5.9](#59-what-dokka-is-told)).
11. **Dokka reads the sources at the Kotlin versions the library compiles at,** which the JVM library plugin takes from
    the settings ([5.10](#510-the-kotlin-versions-dokka-reads-at)).
12. **The theme and the footer** of the API reference come from the settings
    ([5.11](#511-the-theme-and-the-footer)).
13. **Every declaration links to its source on GitHub** ([5.12](#512-the-links-to-the-source)).
14. **`check` generates the POM and the API reference,** so a library finds what is missing before it publishes
    ([5.13](#513-what-check-makes)).
15. **A module of another kind is refused** with one clear error ([5.14](#514-the-modules-it-refuses)).
16. **Dokka 2.3.1** is in the catalog ([5.15](#515-dokka-231)).
17. **A value that a library's script sets itself wins,** on Dokka and on a publication's POM
    ([5.16](#516-what-a-librarys-script-can-still-set)).
18. **The library's publication is the plugin's.** A script chooses its jars with `mavenPublishing { configure(…) }`.
    One that makes a publication of the same name in another way is refused, with a message that says what to call
    ([5.7](#57-the-publication)).
19. **A convention plugin of a library's own can state the settings:** it compiles them with this plugin's marker as its
    dependency ([5.1](#51-the-module-and-its-build-script)).
20. **One home for the two test helpers** every plugin module needs ([5.17](#517-the-shared-test-helpers)).
21. **Tests in their sets,** none of which signs with a key of the machine or publishes to a remote repository
    ([9](#9-test-plan)).
22. **The README, CONTRIBUTING, the CHANGELOG and the earlier documents** say what is now true
    ([8](#8-documentation-impact), [6](#with-the-as-built-record)).

Out of scope: [4](#4-non-goals) lists what other units and issues own.

### How the acceptance criteria of the issue are met

| # | Criterion | Met by |
|---|---|---|
| 1 | The module `build-publishing`, under the plugin id `io.github.spartanlaboratories.build.publishing`, sets up the Maven Central publication, signing of every publication, the sources jar, the Dokka javadoc jar and the POM from the settings. | [5.1](#51-the-module-and-its-build-script), [5.7](#57-the-publication), [5.8](#58-the-pom); `PublicationComponentTest`, `PomComponentTest`, `PublicationIntegrationTest`, `SigningIntegrationTest`; stages `plugin` and `nested-builds` |
| 2 | The platform detection gives one result whether the publishing plugin is applied before or after the library plugin. | [5.7](#57-the-publication); `PublicationComponentTest` (in every order of the plugins) and `PublicationIntegrationTest` (the published files are the same) |
| 3 | The Dokka conventions are applied: `failOnWarning`, `reportUndocumented`, the language version from the settings, the theme and the source links. | [5.9](#59-what-dokka-is-told) to [5.12](#512-the-links-to-the-source); `ApiDocsComponentTest`, `ApiDocsIntegrationTest`. The language version of the settings is met as follows: the JVM library plugin gives the settings to the options of Kotlin's target, and Dokka takes its versions from those options, so in a library with the JVM library plugin Dokka reads at `kotlinLanguageVersion` and `kotlinApiVersion`. The test is `the versions of the settings reach Dokka through the JVM library plugin`. |
| 4 | The four settings blocks are attached to `spartanBuild`: the repository, the POM, the API documentation and the checks, the last one as a shell. | [5.5](#55-the-four-blocks); `AppliedPluginsComponentTest`, `SettingsBlocksIntegrationTest` |
| 5 | A module the plugin does not support is rejected with one clear error, and a build with a `build-base` of another framework version fails with a clear message instead of running. | [5.14](#514-the-modules-it-refuses) and [5.2](#52-the-version-check); `UnsupportedModuleComponentTest`, `KotlinPluginDeterministicTest`, `FrameworkVersionDeterministicTest`, `FrameworkVersionIntegrationTest` |
| 6 | The module's tests are in their sets. | [9](#9-test-plan); `TestSetsGatingTest` compares the folders of the test sources with the declared sets |
| 7 | The unit's tests settle assumptions A3, A4 and A8 of the design; where one is false, what section 3 names for that case is done. | [3](#3-assumptions): A3 and A4 hold. A8 is false on Dokka 2.3.0 in one case, and what the design names for that is done: the framework moves to the first Dokka release with the fix, 2.3.1, the case is documented ([2](#2-current-state), [5.15](#515-dokka-231)), and `failOnWarning` stays on. |
| 8 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`. | Stages `verification`, `library-scripts`, `source-address`, `outside-sources`, `upload-and-address`, `shared-deployment`, `upload-version`, `upload-version-tests`, `upload-repository`, `lazy-refusal`, `customize-receiver` and `exact-tests` in [13](#13-sequencing-and-follow-ups); [11](#11-version-control) |
| 9 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]`. | [8](#8-documentation-impact); stage `prose` |

## 2. Current state

**Baseline.** `main` at `7e64a26`: four modules (`build-base`, `build-jvm-library`, `test-harness` and the included
build `build-logic`). `./gradlew build` passes. The tests of the `test` tasks: `build-base` 52 (gating 8, component
33, deterministic 11), `build-jvm-library` 68 (6, 28, 34), `test-harness` 234 (16, 127, 91) and `build-logic` 119 (47,
59, 13). The nested-build tests: `build-base` 21, `build-jvm-library` 22, and `test-harness` 31 integration tests and
27 nonfunctional tests. The root API reference has two members, `build-base` and `build-jvm-library`. Both version
lines are `1.0.0-SNAPSHOT`.

**Where the unit plugs in.**

| Place | At `7e64a26` | What this unit does there |
|---|---|---|
| `settings.gradle.kts:23-26` | A comment and the includes of `build-base`, `build-jvm-library` and `test-harness`, in alphabetical order. | `include("build-publishing")` between the last two ([6.3](#63-settingsgradlekts)). |
| `build.gradle.kts:13-18` | The "API reference" region: its comment and the lines `dokka(project(":build-base"))` and `dokka(project(":build-jvm-library"))`. | A third line, `dokka(project(":build-publishing"))` ([6.5](#65-buildgradlekts)). |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:88-98` and `:178-186` | The test that the root settings include each module, and the test of the Dokka aggregate, each with its list of modules. | Both lists name the module ([9](#the-helpers-tests-and-the-changed-tests-of-the-landed-modules)). |
| `gradle/libs.versions.toml:7` | `dokka = "2.3.0"`. | `dokka = "2.3.1"` ([5.15](#515-dokka-231), [6.4](#64-gradlelibsversionstoml)). |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:9-28` | The KDoc of the settings' root. Its sentence at `:21` says that every setting has a default or is optional. | It says that a block of another plugin can hold a required setting ([6.20](#620-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt)). |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildFramework.kt:14-15` | The `version` getter, which returns the generated constant at run time. | Read by `apply`, in the version check. No change. |
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt:59-73` | `configureCompilers`: the settings reach Kotlin's `compilerOptions` as conventions of `languageVersion`, `apiVersion` and `jvmTarget`. The options of Kotlin's target follow them. | Dokka takes its versions from the options of Kotlin's target ([5.10](#510-the-kotlin-versions-dokka-reads-at)). No change. |
| `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/FrameworkVersion.kt` | `checkFrameworkVersion`, the version check of the module before this one. | The example of [5.2](#52-the-version-check). No change. |
| `build-logic/src/main/kotlin/buildframework.publication.gradle.kts` and `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt:22-44`, `:58-80` | This repository's own publication convention: the POM's defaults (the long licence name, the `http` address, the `git://` connection) and the Dokka theme of its modules. | Nothing. They configure the framework's own modules, which do not use the plugin. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/RepositoryFiles.kt` and `InMemoryProjects.kt`; `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/RepositoryFiles.kt` and `InMemoryProjects.kt` | The two copies of the test helpers `RepositoryFiles.kt` (the repository's directory and a catalog's version) and `inMemoryProject`. | The two `RepositoryFiles.kt` go. The two `InMemoryProjects.kt` keep their own accessors and lose the function that moves ([5.17](#517-the-shared-test-helpers)). |
| `README.md:11`, `:53`, `:137`, `:148`; `CONTRIBUTING.md:84-108`, `:110-128`, `:136-139`; `CHANGELOG.md:9`, `:19-26`, `:36-41` | The section on the base plugin, the section on the JVM library plugin, the **Building** section and its sentence on the API reference; the section on a plugin module, the section on the harness, the commit scopes; the `Unreleased` section, the entry of `test-harness`, the entry of `build-jvm-library`. | [8](#8-documentation-impact). |

**What the landed units built, as this unit meets it.**

- **The build** ([#3][i3], [`consequences.md`](../3-repository-build/consequences.md#4-sibling-units)): the four
  conventions of a plugin module (`buildframework.plugin-module`, `buildframework.test-sets`,
  `buildframework.nested-build-tests` and `buildframework.publication`), `marker()` for a plugin's marker from a catalog
  entry, and `GenerateBuildVersions`.
- **The harness** ([#4][i4], [`consequences.md`](../4-test-harness/consequences.md#4-sibling-units)):
  `ProjectWorkspace`, `SampleProject`, `PluginSource.Injected`, `NestedBuild`, the readers `PomFile`, `JarClasses` and
  `ModuleMetadata`, and `ThrowawayPgpKey`. A nested build gets a Gradle user home of its own under `build/testkit/home`
  and none of the machine's `ORG_GRADLE_PROJECT_*` variables.
- **The continuous integration** ([#5][i5], [`consequences.md`](../5-ci/consequences.md#4-sibling-units)): three jobs
  that name set-level tasks. A module joins them by declaring its sets, and nothing in the workflow changes.
- **The base plugin** ([#6][i6], [`consequences.md`](../6-base-plugin/consequences.md#4-sibling-units)): the settings'
  root `spartanBuild`, `@SpartanBuildDsl`, `SpartanBuildFramework.version` behind `@ExperimentalSpartanBuildApi`, and
  seven rules for every plugin module. In a module with no Kotlin plugin it applies, brings no detekt and does not
  fail.
- **The JVM library plugin** ([#7][i7], [`consequences.md`](../7-jvm-library-plugin/consequences.md#4-sibling-units)):
  applies Kotlin/JVM and `java-library`, and gives `kotlinLanguageVersion` and `kotlinApiVersion` to Kotlin's options as
  conventions. Those options hold what the library compiles at, whoever set it.

**Measured in trial builds on 2026-12-14 and 2026-12-15**, on Gradle 9.7.1 and a JDK 21, with the plugins from a file
repository unless a line says otherwise. The design below rests on them.

- **The same publication in every order.** With the Kotlin JVM plugin first, with the publishing plugin first, and with
  the JVM library plugin before or after the publishing plugin, the POM, the module metadata and the entries of the jars
  are the same. With the Kotlin JVM plugin alone, without the JVM library plugin, a library publishes too.
- **A block has its accessor in a script** (`spartanBuild { pom { … } }`), and does not open inside another one:
  `spartanBuild { pom { repository { } } }` does not compile, "cannot be called in this context with an implicit
  receiver". A block whose receiver is a type of Gradle's has no marker of its own. In nested builds with the plugins
  injected, `license { … }` inside `customize { }`, whose receiver is Gradle's `MavenPom`, compiled against the setting,
  and the POM had that licence alone, in place of the default. `developer { … }`, `license.name`, `developer.id` and
  `organization.name` there compiled too, and `customize { }` there failed the build when the publication was made:
  "DefaultNamedDomainObjectSet#configureEach(Action) on MavenPublication set cannot be executed in the current context."
  With the marker on the type argument, `Action<in @SpartanBuildDsl MavenPom>`, none of the six compiles, and a POM made
  with Gradle's own `licenses`, `developers`, `organization`, `issueManagement`, `contributors`, `properties` and
  `withXml` there is the same as without the marker, byte for byte.
- **A Groovy script is bound by no marker.** In a nested build whose script is a `build.gradle`,
  `spartanBuild { pom { repository { defaultBranch.set(…) } } }` set the repository's branch, and
  `repository { url.set(…) }` inside `customize` set the repository's address once the publication was made: Groovy
  looks a name up in the blocks around the one whose object lacks it. `license { … }` inside `customize` added a licence
  to the POM beside the one of the settings, which stayed as it was: Gradle's POM object has `license` and `developer`
  itself, beside `licenses` and `developers`.
- **A type's annotation is in the class file only in Kotlin's metadata.** `javap -v` shows no type annotation on
  `customize`, whose type argument carries `@SpartanBuildDsl`: the marker's name is among the strings of the class's
  `@Metadata`, and the marker of `PomSettings` itself is an annotation that Java's reflection does not see, its
  retention being `BINARY`. Kotlin's reflection reads it:
  `PomSettings::customize.parameters.last().type.arguments.single().type?.annotations` is
  `[@com.spartanlabs.build.SpartanBuildDsl()]`, and `[]` without the marker. `gradleApi()` puts Gradle's own
  `kotlin-reflect` and `kotlin-stdlib` 2.4.0, from the `lib` folder of Gradle's distribution, on the module's compile
  and test class paths, ahead of the `kotlin-reflect` 1.8.21 that `moshi-kotlin` brings under the Maven publish plugin,
  and a test runs Kotlin's reflection from Gradle's jar. A declared `kotlin("reflect")` resolves to 2.5.0 and comes
  after Gradle's on the test's compile and run-time class paths, and the test does not load it.
- **Dokka 2.3.0 fails a library that inherits a private member whose type it does not see.** A class of one module
  extends a class of another, which has a private property of a type from its `implementation` dependency. Dokka
  reports two warnings ("… is unresolved in …"), and with `failOnWarning` the task fails. With 2.3.1 the same library
  passes ([the research's third question](research/README.md#3-which-dokka-release-the-plugin-carries)). It is
  [Dokka issue 4620](https://github.com/Kotlin/dokka/issues/4620).
- **The Kotlin versions Dokka reads at** are in the table of [5.10](#510-the-kotlin-versions-dokka-reads-at).
- **A language version that Dokka's compiler does not know is read at 2.5.** Dokka 2.3.1 embeds the compiler 2.5.0-RC,
  which knows the language versions up to 2.7, and whose newest stable one is 2.5. A source set whose `languageVersion`
  is 2.9 passes without a message: Dokka takes the newest stable version for one it cannot parse
  ([`KotlinAnalysis.kt:56-57`](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/analysis-kotlin-symbols/src/main/kotlin/org/jetbrains/dokka/analysis/kotlin/symbols/plugin/KotlinAnalysis.kt#L56-L57)
  at `v2.3.1`). A library on Kotlin 2.5.0 at `KOTLIN_2_6` passes too.
- **Dokka reads Java's own classes from the JDK that runs Gradle,** whatever the toolchain is. A type that this JDK does
  not have, in the signature of a documented declaration or in a KDoc link, fails the API reference of a library that
  compiles: "`java.util.SequencedCollection` is unresolved in …". In a function's body or in an internal declaration it
  does no harm.

  | The library | Gradle on JDK | It compiles | The API reference |
  |---|---|---|---|
  | both plugins of the framework, `javaFloor = 21`, `java.util.SequencedCollection` of Java 21 | 17 | yes | fails |
  | the same | 21 | yes | passes |
  | both, floor and toolchain 23, `java.text.ListFormat` of Java 22 | 21 | yes | fails |
  | the same | 23 | yes | passes |
  | both, floor 21 and toolchain 23, `java.text.ListFormat` | 21 | no: the floor keeps out a newer type | fails |
  | the publishing plugin and the Kotlin JVM plugin alone, toolchain 21, `java.util.SequencedCollection` | 17 | yes | fails |
  | both, floor 11, `java.util.jar.Pack200.Packer`, which Java has dropped since | 21 | yes | fails |

  Started on a JDK 17, the first library passes once its `gradle/gradle-daemon-jvm.properties` has
  `toolchainVersion=21`, Gradle's own setting for the JDK it runs on. Dokka's `ProcessIsolation` with the `java.home` of
  a JDK 21 is no way round: its worker process does not start.
- **A second call fails.** `publishToMavenCentral()` or `signAllPublications()` in the `mavenPublishing { }` of a
  library's script fails at its line: "The value for this property is final and cannot be changed any further." The
  plugin calls both.
- **An upload that a Gradle property makes a release.** Where a script leaves out the two arguments of
  `publishToMavenCentral`, the Maven publish plugin takes them from Gradle properties: `automaticRelease` from
  `mavenCentralAutomaticPublishing`, else `SONATYPE_AUTOMATIC_RELEASE`, else `false`, and `validateDeployment` from
  `mavenCentralDeploymentValidation`, else `SONATYPE_DEPLOYMENT_VALIDATION`, else `VALIDATED`
  ([`MavenPublishBaseExtension.kt:105-109`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L105-L109)
  and [`Properties.kt:29-49`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Properties.kt#L29-L49)
  at `0.37.0`). The function's KDoc names `PUBLISH` as the default of `validateDeployment`; the code and the plugin's
  [guide](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/central.md#L393-L408) have `VALIDATED`.
  With `mavenCentralAutomaticPublishing=true` in the Gradle home of a library whose plugin calls
  `publishToMavenCentral()` without them, the upload task `publishMavenPublicationToMavenCentralRepository` depends on
  `enableAutomaticMavenCentralPublishing`, so `publishToMavenCentral` releases the library
  ([`MavenPublishBaseExtension.kt:145-166`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L145-L166)),
  and a release cannot be undone. The property is read from the Gradle home, the build's `gradle.properties`, `-P`
  and an `ORG_GRADLE_PROJECT_` variable alike, and a script cannot turn it off: a second call fails, as above. With
  both arguments given, the property changes nothing, and `publishAndReleaseToMavenCentral` still releases.
- **One upload for the whole build.** The Maven publish plugin uploads to Maven Central through one build service of
  the build, `maven-central-build-service`, which the first module that publishes there registers
  ([`MavenCentralBuildService.kt:200-221`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt#L200-L221)
  at `0.37.0`). A module's `prepareMavenCentralPublishing` adds the module to it, unless the version the task is given
  ends in `-SNAPSHOT`, and the `enableAutomaticMavenCentralPublishing` of any module makes the whole upload a release
  ([`:72-108`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt#L72-L108)).
  That version is the task's input `version`: the one `coordinates(…)` sets, or else the project's
  ([`MavenPublishBaseExtension.kt:38-40`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L38-L40),
  [`:136-144`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L136-L144)).
  `coordinates(…)` also sets it on every Maven publication
  ([`:317-323`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L317-L323)),
  but a version that a script sets on a publication itself does not reach the task. In a trial build of a library whose
  publication was at `1.0-SNAPSHOT` and whose project was at `1.0`, the input was `1.0` and the repository
  `mavenCentral` was the deployment's directory; the other way round, the input was `1.0-SNAPSHOT` and the repository
  was Central's repository of snapshots. The Maven publish plugin makes that repository when `publishToMavenCentral` is
  called, and chooses its address in an `afterEvaluate` action that it adds then, by the version the project has when
  the action runs
  ([`MavenPublishBaseExtension.kt:116-127`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L116-L127)).
  The plugin makes that call while it is applied, so the action comes before any `afterEvaluate` action of the library's
  script. In a trial dry run of a library at `1.0` whose script set its version to `1.0-SNAPSHOT` in an `afterEvaluate`
  action and to `1.0` in a `whenReady` action of the task graph, the repository was already the deployment's directory
  when the script's `afterEvaluate` action ran, and the upload's input was `1.0-SNAPSHOT` before that `whenReady` action
  and `1.0` after it.
  When the build ends with no task failed, the service puts every module it holds in one deployment and uploads it,
  released where one module asked for that ([`:120-198`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt#L120-L198)).
  In a trial build of two libraries with this plugin and a platform with `com.vanniktech.maven.publish`, and
  `mavenCentralPublishing=true` and `mavenCentralAutomaticPublishing=true` in the build's `gradle.properties`,
  `publishToMavenCentral --dry-run` listed the platform's `enableAutomaticMavenCentralPublishing` beside the
  libraries' uploads, and `:a:publishAndReleaseToMavenCentral :b:publishToMavenCentral --dry-run` listed the one of
  `:a` beside the upload of `:b`. Each build would have released a library that asked for an upload alone. In a
  composite build each build has a service of its own: in a trial dry run at Gradle 9.7.1 of a library with another
  library as an included build, the two builds had registries of build services of their own, each with its own
  `maven-central-build-service`, and the included build's task graph did not hold the root build's release.
- **With isolated projects a module may not read another's tasks.** A module that reads the task graph's other tasks
  fails the build there: "Project ':a' cannot access the tasks in the task graph that were created by other
  projects" ([`CrossProjectConfigurationReportingTaskExecutionGraph.kt:81-122`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/configuration-cache/src/main/kotlin/org/gradle/internal/cc/impl/CrossProjectConfigurationReportingTaskExecutionGraph.kt#L81-L122)
  at Gradle 9.7.1). Its own tasks it may read, and the names of its child projects
  ([`ProblemReportingCrossProjectModelAccess.kt:116-120`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/configuration-cache/src/main/kotlin/org/gradle/internal/cc/impl/ProblemReportingCrossProjectModelAccess.kt#L116-L120)).
  Gradle hands a plugin [`BuildFeatures`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/configuration/BuildFeatures.java) by injection, and
  `isolatedProjects.active` says whether they are on. The task graph's `hasTask` also takes a task's path. For the path
  of one of the asking project's own tasks it reports no problem, whether or not the graph holds the task, and for the
  path of another project's task it reports one
  ([`CrossProjectConfigurationReportingTaskExecutionGraph.kt:81-102`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/configuration-cache/src/main/kotlin/org/gradle/internal/cc/impl/CrossProjectConfigurationReportingTaskExecutionGraph.kt#L81-L102)).
  `absoluteProjectPath(name)` gives a task's path: `:<name>` in the root project, and `:<project>:<name>` below it. In
  the trial builds libraries asked so for their own two tasks of the upload, in the root project and below it, with each
  task in the graph and out of it, and Gradle reported no problem.
- **The upload's tasks are created only where something asks for them.** The Maven publish plugin registers
  `prepareMavenCentralPublishing` and `enableAutomaticMavenCentralPublishing`
  ([`MavenPublishBaseExtension.kt:136-145`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L136-L145)),
  and Gradle creates a registered task where something asks for the task itself. In the trial builds a library's
  `whenReady` action that looked the upload's task up with `getByName` created it in `help`, `build --dry-run` and
  `test --dry-run`, and with isolated projects in `help` and in a publication to a directory; in an upload without its
  release it created the release's task as well. An action that looked both up with `named` and asked the task graph for
  them by path created neither in those builds, and the upload's task alone in the upload.
- **The Maven publish plugin's own beside this one.** A library that keeps `com.vanniktech.maven.publish` beside this
  plugin, before it or after it, fails while the plugins are applied where `mavenCentralPublishing=true` or
  `signAllPublications=true` is set. That plugin then calls `publishToMavenCentral()` or `signAllPublications()`
  itself ([`MavenPublishPlugin.kt:11-22`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishPlugin.kt#L11-L22)),
  and the second call of the two fails: "The value for this property is final and cannot be changed any further."
  Without those properties the build passes, and `POM_NAME` and `POM_DESCRIPTION` give the POM its name and its
  description over the settings, because that plugin sets the POM from its `POM_*` properties.
- **The detection gives way to the script's own choice of the jars, and to nothing else.** After
  `mavenPublishing { configure(…) }`, which makes the publication `maven`, `configureBasedOnAppliedPlugins` does
  nothing. Beside a publication of that name made in another way it fails: "Cannot add a Publication with name 'maven'
  as a Publication with that name already exists."
- **Gradle runs `afterEvaluate` actions in rounds.** An action that another one adds runs after all that were there
  before. When one fails, the others of its round still run, and no further round does.
- **A convention plugin of a library's own compiles against what a marker hands on in compile scope.** The convention
  was a precompiled script plugin of a `kotlin-dsl` build, with this plugin's marker as its dependency. With
  `build-base` in runtime scope `spartanBuild { repository { … } }` does not compile there: "Unresolved reference
  'repository'." In compile scope it does, and the library is published with the convention's values. A convention that
  also uses `dokka { }` or `mavenPublishing { }` compiles once it has that plugin's marker too.
- **The configuration cache evaluates what Dokka's parameters hold.** A provider that fails when no footer is set, given
  to Dokka's `footerMessage` or to a source link's address, fails the whole build while the cache is stored, before any
  task runs, with `--continue` too. A check in the task's own action fails that task alone.
- **A missing value fails only the task that needs it.** Without any of the three values, `check --continue` fails
  exactly `generatePomFileForMavenPublication` and `dokkaGeneratePublicationHtml`. `help`, the compilation, the tests
  and detekt pass.
- **Signing.** At version `1.0` with a throwaway key every published file has its `.asc`. Without a key the build fails
  at `:signMavenPublication`, "because it has no configured signatory", and nothing is published. At a `-SNAPSHOT`
  version without a key the files are published unsigned.
- **The machine's key does not reach the tests.** With a throwaway decoy key in the Gradle user home of the outer build
  and in `ORG_GRADLE_PROJECT_signingInMemoryKey`, an ordinary build signed with it, and no test of this module did.
- **`blob/HEAD`** answers 200 without a redirect for repositories whose default branch is `main`, `master` or another
  name ([the research's second question](research/README.md#2-where-the-source-links-point)).
- **A module outside the settings directory.** With `project(":lib").projectDir = file("../lib")`, beside the settings
  directory, a library builds, and its links read `blob/HEAD/../lib/src/main/kotlin`. With the module on another root
  than the settings directory, its folder named through the share `\\localhost\C$` and the settings on `C:`, Kotlin's
  `File.relativeTo` fails the configuration of `:lib` with "this and base files have different roots", and so every
  build of it, `help` included.
  Where the plugin gives such a module no link ([5.12](#512-the-links-to-the-source)), the first passes `check`, and
  the second configures. Three tools then fail on the two roots by themselves: Kotlin's incremental compilation in
  `compileKotlin`, which passes with `kotlin.incremental=false`; detekt, whose entry in the configuration cache fails
  with "'other' is different type of Path"; and Dokka's task `logLinkDokkaGeneratePublicationHtml`, with and without
  the configuration cache, and also with `org.jetbrains.dokka.gradle.enableLogHtmlPublicationLink=false`.
- **Root scripts of a library of two modules.** Two modules, `a` and `b`, each with both plugins of the framework, ran
  `generatePomFileForMavenPublication dokkaGeneratePublicationHtml`:

  | The root script names | Result |
  |---|---|
  | none of the plugins | passes |
  | both plugins of the framework, `apply false` | passes |
  | the publishing plugin alone, `apply false` | fails: "Failed to apply plugin class 'dev.detekt.gradle.plugin.DetektBasePlugin'." |
  | the Kotlin JVM plugin alone, at the framework's version, `apply false` | passes |
  | the JVM library plugin alone, `apply false` | passes |
  | both, `apply false`, and Dokka for one API reference over the modules | passes |
  | the JVM library plugin, `apply false`, and Dokka | passes |
  | Dokka alone | fails: "Dokka cannot see the module's Kotlin plugin, so the library's API reference would be empty. In the root build script, name the plugins of the build framework with `apply false` beside Dokka." |

  A plugin that the root script names lives on the root's class loader, and sees no plugin that only a module brings.
  One rule covers every failing row, and the README states it: a root script that names the publishing plugin or Dokka
  names both plugins of the framework, with `apply false`.
- **A build that names the publishing plugin alone has no Kotlin Gradle plugin on its class path.** `buildEnvironment`
  lists none: the plugin does not carry it. A `java-library` module with the publishing plugin fails there with
  "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, and this module is not one: it does
  not apply org.jetbrains.kotlin.jvm.", and with no error of a missing class.
- **The catalog's move alone.** With Dokka 2.3.1 the API reference of this repository builds without a warning, and
  every landed test passes ([the research](research/README.md#measured-in-trial-builds)).

**The port from KotlinBottools and WebTools.** The convention is read at
`KotlinBottools/build-logic/src/main/kotlin/bottools.published-library.gradle.kts` at `d08368e`, and its twin in
WebTools at `3cbbd37`. Where each part goes:

| KotlinBottools' `bottools.published-library.gradle.kts` (and WebTools' twin) | Here |
|---|---|
| Applies the library convention, Dokka and the main plugin of `com.vanniktech.maven.publish` | Applies the base plugin of the framework, Dokka and the Maven publish plugin's base; the library's kind comes from another plugin ([5.3](#53-the-plugins-it-applies)) |
| Group, version and `coordinates(…)` from constants of the build | Gradle's own `group`, project name and `version`, read lazily ([5.7](#57-the-publication)) |
| `publishToMavenCentral()` and `signAllPublications()` | The same two calls, in the plugin |
| `configure(KotlinJvm(…))`, named by hand | One detection after the script, in either order ([5.7](#57-the-publication)) |
| The POM as literals: the year 2026, "The Apache License, Version 2.0" with the `http` address, `git://` | Settings with the organization's defaults, in the forms of [5.8](#58-the-pom); the year and the organization only where a library states them |
| One style sheet and one logo, named by path; a missing one fails Dokka | Whatever is in the two folders, also nothing; settings for more or others ([5.11](#511-the-theme-and-the-footer)) |
| The footer, a literal | A required setting ([5.6](#56-the-required-settings)) |
| `failOnWarning` and `reportUndocumented`, set | The same two, as conventions ([5.9](#59-what-dokka-is-told)) |
| Dokka's versions fixed at 2.5 | The versions the library compiles at ([5.10](#510-the-kotlin-versions-dokka-reads-at)) |
| One link per source set, `src/<set>/kotlin`, to `blob/main` (WebTools: `blob/master`) | One link per source set, `src`, to `blob/HEAD` or the branch a library names ([5.12](#512-the-links-to-the-source)) |
| `check` depends on the Dokka task | The same, and on the POM ([5.13](#513-what-check-makes)) |
| Three checks of the published output, one before every publication | [#9][i9] |

The tests of the same two repositories:

| Case there | Here |
|---|---|
| KotlinBottools `DokkaConventionIntegrationTest`: a documented module passes under `failOnWarning`; the publication carries the theme, the footer and a source link | `ApiDocsIntegrationTest`, `a documented library's pages have the theme, the footer and the links to its source` |
| the same: an undocumented public class fails the task and `check`; a broken KDoc link fails the task | `ApiDocsIntegrationTest`, `an undocumented class and a broken link fail their libraries`; that `check` needs the task is `PublicationComponentTest`, `check generates the POM and the API reference` |
| the same: the javadoc jar holds the publication | `PublicationIntegrationTest`, `a library is published with its jar, sources, API reference, POM and module metadata` |
| the same: every source set analyses at language and API version 2.5 | `ApiDocsComponentTest`, the three tests of the Kotlin versions |
| the same: a missing style sheet or logo fails the task | Not carried over: the default is whatever the folders hold (`ApiDocsComponentTest`, `without the folders there is no theme`). A file a script names itself still fails Dokka's task ([10](#10-risks-and-edge-cases)) |
| KotlinBottools `PublishToMavenLocalEndToEndTest`: every module published with its five files; the POM's metadata; nothing signed at a snapshot | `PublicationIntegrationTest` (the exact set of files, so an `.asc` would fail it) and `PomComponentTest` |
| the same: no module has Maven Local among its repositories | Not carried over: the plugin declares no repository for dependencies |
| WebTools `PublishingConventionIntegrationTest`: Central and the signing task are registered; the shared POM; the sources and javadoc jars | `PublicationComponentTest`, `PomComponentTest`, `PublicationIntegrationTest`; the multiplatform cases are [#15][i15]'s |
| Both `DokkaAggregationEndToEndTest`: the root aggregate | [#12][i12] and [#17][i17] |
| Both `ConfigurationCacheReuseNonFunctionalTest` | `BuildFeaturesIntegrationTest` |

## 3. Assumptions

The labels below are this plan's own. Each says how the assumption is settled and what is done if it is false.

| # | Assumption | How it is settled | If it is false |
|---|---|---|---|
| P1 | Taken from a repository, the plugin behaves as it does from the class path of its own tests. The tests here inject it. | It held in the trial builds ([2](#2-current-state)). `acceptance` ([#12][i12]) puts it under test. | The case is fixed in this module before the first release. |
| P2 | The module's tests pass on Linux, where CI runs them. They were run on Windows. | The pull request's first run settles it. | The failing test or path handling is fixed before the merge. |
| P3 | The plugin-test job stays under 15 minutes with this module's set. It took 5 min 32 s in the pull request of [#7][i7]; about 7 minutes are expected. | The pull request's first run settles it. | The job is split by test set, as [`../5-ci/plan.md`](../5-ci/plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4 has it. |
| P4 | Maven Central accepts a library's publication as this plugin makes it. | Nothing in this repository can show it. The first library that moves settles it, after the first release ([#14][i14]), in the exploratory step of [13](#follow-ups). | The POM's defaults or the publication are corrected in a release of the framework before the library's release is retried. |
| P5 | GitHub keeps answering `blob/HEAD/<path>` with the default branch's file. GitHub does not document it. | The research found it so ([2](#2-current-state)); no test reaches GitHub. | A library sets `repository.defaultBranch` to its branch's name, and the default changes in a major release. |

**The assumptions of the design that this unit settles.**

| Assumption | Outcome | Kept by |
|---|---|---|
| A3 of the design: `configureBasedOnAppliedPlugins` gives one result whichever of the library plugin and the publishing plugin is applied first | Holds. With the JVM library plugin or with the Kotlin plugin alone, applied before the publishing plugin or after it, the publication has the same jar, sources jar, API reference, POM and module metadata. | `PublicationComponentTest` and `PublicationIntegrationTest` |
| A4 of the design: a block attached to `spartanBuild` gets an accessor, `@DslMarker` works with `Action` receivers, and Gradle creates the abstract settings type | Holds for this plugin's blocks. The first two parts hold; the constructor is `internal`, as [#6](../6-base-plugin/consequences.md#4-sibling-units) found. The marker reaches the receiver of `customize`, Gradle's own `MavenPom`, through the type argument of its `Action` ([5.5](#55-the-four-blocks)). | `SettingsBlocksIntegrationTest`; a settings type Gradle cannot create fails every component test |
| A8 of the design: Dokka 2.3.0 passes with `failOnWarning` and `reportUndocumented`, and the fix of Dokka issue 4620 is not needed | False in one case: a class that inherits a private property of a type its own library does not see fails with a warning about the unresolved type ([2](#2-current-state)). The catalog moves to 2.3.1, which carries the fix, and `failOnWarning` stays on. | `ApiDocsIntegrationTest`, `a private property inherited from another library does not fail the reference`, which fails on 2.3.0 |
| A1 of the harness: a module's tests compile against the harness | Holds for a third plugin module. | The module's test classes that name TestKit compile |

## 4. Non-goals

- **The checks of the published output** ([#9][i9]). `checks` is a block without a setting.
- **Multiplatform modules** ([#15][i15]), and Gradle plugin, version catalog and platform modules. They are refused
  ([5.14](#514-the-modules-it-refuses)). Support for each is an addition.
- **The root of a multi-module library** ([#17][i17]): the aggregate API reference and its theme. The README has the one
  rule a root script needs.
- **A theme shipped with the framework** ([#22][i22]), and **values shared by a library's modules** ([#21][i21]). Each
  module states the three required values, or a convention of the library's own does
  ([5.1](#51-the-module-and-its-build-script)).
- **A library's test-fixtures variants.** `com.vanniktech.maven.publish` publishes them where `java-test-fixtures` is
  applied, and this plugin leaves that as it is. A library that wants them skipped does so itself, as KotlinBottools
  plans.
- **A repository elsewhere than on GitHub.** `repository.url` takes a GitHub address only. A library elsewhere sets the
  POM's address and SCM entries, and Dokka's source link, in Gradle's and Dokka's own blocks
  ([5.16](#516-what-a-librarys-script-can-still-set)).
- **This repository's own test publication and the machine's signing key** ([#32][i32]). Its fix is in `build-logic`.
  This module's tests are kept apart from the machine's key ([9](#9-test-plan)).
- **Moving a library onto the plugin,** and any release of the framework ([#14][i14]).
- **The organization's rule on Dokka in a module** (R-104). Its module-level lines change when the first library moves.

## 5. Design

The plugin is the hand-over of a library's settings to two carried plugins, Dokka and the Maven publish plugin.
Everything it sets is a convention of the target tool, everything it reads is a provider, and only what needs the
finished script waits for it. The first diagram shows what is applied and who fills what.

```mermaid
flowchart LR
  SCRIPT["the script's blocks in spartanBuild: repository, pom, apiDocs, checks"]
  PUB["the publishing plugin"]
  BASE["base plugin"]
  DOK["Dokka"]
  VMP["com.vanniktech.maven.publish.base"]
  JVM["JVM library plugin"]
  KOPT["options of Kotlin's target"]
  POM["POM of every Maven publication"]
  LINKS["source links of each source set"]
  THEME["theme and footer of the pages"]
  VERS["languageVersion and apiVersion of each source set"]
  JDOC["javadoc jar: Dokka's output"]
  CHECK(["check"])
  PUBLISH(["publish tasks"])

  PUB -->|"applies"| BASE
  PUB -->|"applies"| DOK
  PUB -->|"applies"| VMP
  SCRIPT -->|"repository, pom"| POM
  SCRIPT -->|"repository"| LINKS
  SCRIPT -->|"apiDocs"| THEME
  SCRIPT -.->|"kotlinLanguageVersion, kotlinApiVersion"| JVM
  JVM -->|"conventions"| KOPT
  SCRIPT -.->|"Kotlin's own compilerOptions"| KOPT
  KOPT -->|"conventions"| VERS
  LINKS --> DOK
  THEME --> DOK
  VERS --> DOK
  DOK --> JDOC
  POM --> CHECK
  DOK --> CHECK
  POM --> PUBLISH
  JDOC --> PUBLISH
  VMP -->|"the jar, the sources jar, the signatures"| PUBLISH
```

The second diagram shows when each step runs. Applying the plugin reads nothing. Four steps need the finished script: an
action after it takes two of them, an action added inside that one takes the other two, and the tasks read the values.

```mermaid
flowchart TD
  A["apply(target)"] --> B{"checkFrameworkVersion(SpartanBuildFramework.version)"}
  B -->|"the versions differ"| X["InvalidUserDataException, thrown by getOrThrow: nothing else of build-base is called"]
  B -->|"equal"| C["apply by id: the base plugin, Dokka, the Maven publish plugin's base"]
  C --> D["create the blocks repository, pom, apiDocs and checks"]
  D --> E["configurePublication and configureApiDocs: conventions and providers, nothing read"]
  E --> F["register the one afterEvaluate action, log at info"]
  F --> G["the library's script runs"]
  G --> H["requireSupportedModule()"]
  H -->|"another kind of module, or no Kotlin/JVM, or Dokka without the Kotlin plugin"| Y["InvalidUserDataException: the one error, and no later step"]
  H -->|"supported"| I["addPublication(): configureBasedOnAppliedPlugins"]
  I -->|"the script has made a publication maven itself"| Z["InvalidUserDataException: what to call instead, and no later step"]
  I -->|"made here, or by the script's mavenPublishing.configure"| J["the script's own afterEvaluate actions run"]
  J --> K["the action added in the first one: linkSources(repository), then nameOrganization(pom.organization)"]
  K --> L["tasks run: the providers read the settings, and a missing required value fails its own task"]
```

### 5.1 The module and its build script

[`build-publishing/build.gradle.kts`](#66-build-publishingbuildgradlekts) is the whole script, built like the
scripts of `build-base` and `build-jvm-library`. It applies the four conventions of a plugin module and registers
one plugin, `gradlePlugin { plugins.register("buildPublishing") { … } }`, which names the id and the class. The POM's
name is `build-publishing`, and its description says what the plugin is. The dependencies:

| Dependency | Configuration | Why |
|---|---|---|
| `:build-base` | `api` | The base plugin, its settings' root and its version. A library compiles against it together with this module, because the four blocks open inside `spartanBuild`, a type of `build-base`. |
| Dokka's marker `org.jetbrains.dokka` (2.3.1) | `implementation` | Carried, so a library gets Dokka at this version. |
| The marker of `com.vanniktech.maven.publish` (0.37.0) | `implementation` | Carried. The module behind it also declares the base id `com.vanniktech.maven.publish.base`, which is the one applied. The base id has no catalog entry of its own. |
| The marker of the Kotlin JVM plugin (2.5.0) | `compileOnly` | The plugin that brings the Kotlin target brings it. One class, `KotlinVersions`, names its types, so Gradle loads that class only where the Kotlin plugin is. |

The published POM names `build-base` in compile scope, Dokka and the Maven publish plugin in runtime scope, and nothing
else.

The scope decides what a convention plugin of a library's own can compile. Such a convention has this plugin's marker as
its dependency, and compiles against what the marker hands on in compile scope. With `build-base` there,
`spartanBuild { repository { … } }` compiles ([2](#2-current-state)). Dokka and the Maven publish plugin stay in runtime
scope: no type of theirs is in this module's API, and their own blocks carry no promise ([5.19](#519-stability-tiers)).
A convention that uses `dokka { }` or `mavenPublishing { }` names that plugin's marker itself, at the version the
framework carries.

- **The generated constants.** A task `generateBuildVersions` of the shared type writes one constant, `FRAMEWORK`, into
  the module's own package `com.spartanlabs.build.publishing`. Two objects of one name in one package on a library's
  class path would hide each other, so it is not in `com.spartanlabs.build`, where the one of `build-base` is.
- **The test sets.**
  `testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION) }` and
  `testImplementation(project(":test-harness"))`. A declared set whose task finds no test fails, so the stage that
  declares the four writes a test for each. `TestSetsGatingTest` keeps the declared sets and the folders of the test
  sources equal.
- **The tests' plugins.** Two configurations, `samplePlugins` and `samplePluginsClasspath`, hold the Kotlin JVM plugin
  and the JVM library plugin. They join the test class path and the plugins injected into a nested build, as in
  `build-jvm-library`. The module does not bring either plugin: a library applies one of them itself.
- **Gradle's Kotlin DSL for the in-memory projects.** `testRuntimeOnly(gradleKotlinDsl())`, because Dokka's plugin calls
  Gradle's Kotlin DSL and the JVM of a component test does not have it.
- **Kotlin's reflection for the tests.** None is declared. `gradleApi()` brings Gradle's own `kotlin-reflect` 2.4.0
  ahead of any other, and the gating test of the marker on `customize` reads the type with it
  ([9](#settingsblocksgatingtestkt), [2](#2-current-state)).
- **The test JVM's environment.** Every `Test` task removes each `ORG_GRADLE_PROJECT_*` variable from its environment
  at execution ([9](#9-test-plan)). A variable of that name is a Gradle property of every in-memory project, and this
  plugin would take a release job's signing key from it.
- **The inputs of the gating tasks.** As in the other modules: `gatingTest` and `test` read `gradle.properties`,
  `gradle/libs.versions.toml`, the module's own script and the generated POM, and count the set folders of the test
  sources, empty ones too. Each is a declared input, and the repository's directory reaches the tests as the system
  property `buildframework.repository.dir`.

### 5.2 The version check

`internal fun checkFrameworkVersion(buildBase: String, own: String = BuildVersions.FRAMEWORK): Result<Unit>` is the
first statement of `apply`, unwrapped there with `getOrThrow()`. The failure is an `InvalidUserDataException`:
"build-publishing <own> cannot run with build-base <other>: the plugins of the build framework work together at one
version only. Apply every one of them at the same version."

The module has its own copy, as `build-jvm-library` has: a shared one in `build-base` would be of the version it is
there to check. The order matters, since a `build-base` of another version may lack what the rest of the class calls.
The function compares the two strings, snapshots included, so `1.0.0-SNAPSHOT` passes against itself and fails against
`1.0.1-SNAPSHOT` or `1.0.0`.

The deterministic test calls the function with both versions. The integration test puts a one-class directory first on
the injected class path: its `SpartanBuildFramework` says another version, so the build runs against what stands for a
`build-base` of that version. It runs at info level and asserts that the line the base plugin logs when it is applied is
missing, which a check made after the base plugin would not pass. A real mixed-version resolution needs two published
versions and is for `acceptance` ([#12][i12], P1).

### 5.3 The plugins it applies

In this order, by id: `io.github.spartanlaboratories.build.base`, `org.jetbrains.dokka`,
`com.vanniktech.maven.publish.base`. Applying a plugin that is already there does nothing, so a library may apply them
itself.

- **The base id, and not `com.vanniktech.maven.publish`.** The main plugin reads Gradle properties of its own when it is
  applied (whether to publish to Central, whether to sign, the `POM_*` values), a second way to the same settings
  beside `spartanBuild` ([architecture 6.3](../architecture.md#63-the-base-plugin-build-base): Gradle properties are not
  the settings API), and it configures the publication itself at the end of the script. With the base plugin both calls
  are this plugin's.
- **Both arguments of `publishToMavenCentral`.** Without them the Maven publish plugin takes them from Gradle
  properties under either id, and one of those makes every upload a release ([2](#2-current-state)). The plugin passes
  `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`
  ([5.7](#57-the-publication)). The Gradle properties that the Maven publish plugin reads at 0.37.0, and what each
  does here:

  | Gradle properties | What they choose | Here |
  |---|---|---|
  | `mavenCentralAutomaticPublishing`, `SONATYPE_AUTOMATIC_RELEASE` | Whether an upload also releases | No effect: the plugin gives `automaticRelease`. A module of the build with the main plugin still releases by them, and the plugin refuses a build where that release would release the library ([5.7](#57-the-publication)) |
  | `mavenCentralDeploymentValidation`, `SONATYPE_DEPLOYMENT_VALIDATION` | What a release waits for | No effect: the plugin gives `validateDeployment` |
  | `mavenCentralPublishing`, `SONATYPE_HOST`, `signAllPublications`, `RELEASE_SIGNING_ENABLED`, `GROUP`, `POM_ARTIFACT_ID`, `VERSION_NAME` and the other `POM_*` values | Whether to publish to Central and to sign, the coordinates and the POM | Not read: the main plugin reads them, and it is not applied. Applied beside this plugin, it fails the build with `mavenCentralPublishing` or `signAllPublications` at `true`, and its `POM_*` values set the POM over the settings ([5.16](#516-what-a-librarys-script-can-still-set)) |
  | `mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey`, `signingInMemoryKeyId`, `signingInMemoryKeyPassword` | The account and the key | Read: the library's environment holds them, and no setting does ([5.7](#57-the-publication)) |
  | `SONATYPE_CONNECT_TIMEOUT_SECONDS`, `SONATYPE_CLOSE_TIMEOUT_SECONDS`, `SONATYPE_POLL_INTERVAL_SECONDS` | How long the connection to Central and the wait for it may take | Read: they tune the connection, for which neither plugin has a setting |
  | `mavenCentralExcludeSignatureChecksums`, `mavenCentralChecksums` | Which checksum files the upload holds | Read: the plugin keeps the Maven publish plugin's defaults, which a script can also set in `mavenPublishing { }` |
  | `ANDROID_VARIANT_TO_PUBLISH` | The variant of an Android library | Not read: an Android library is refused first ([5.14](#514-the-modules-it-refuses)) |
- **No Kotlin plugin.** A library gets it from the JVM library plugin, or applies it itself. The two plugins of the
  framework do not call each other ([architecture 7.2](../architecture.md#72-in-a-librarys-build)).

### 5.4 When the settings are read

Nothing is read while the plugin is applied. Each value goes to the POM and to Dokka as a provider, with `convention`,
and is read when a task needs it or when the configuration cache is stored. Four steps need the finished script. One
`afterEvaluate` action takes the first two, and adds an action for the other two:

1. `requireSupportedModule()`: which plugins the module applies is known only now.
2. `addPublication()`: the platform is detected once, after every plugin ([5.7](#57-the-publication)).
3. `linkSources(repository)`: whether there are links depends on `repository.url` ([5.12](#512-the-links-to-the-source)).
4. `nameOrganization(pom.organization)`: the POM's organization element exists only with a value ([5.8](#58-the-pom)).

It is one action and not four, because Gradle runs every action of a round even after one has failed
([2](#2-current-state)), so a refused module would show the errors of the later steps beside the refusal. An action that
fails adds none.

The last two steps ask whether a setting has a value. The action that takes them runs after every `afterEvaluate` action
of the script, so a value set in one of those counts as one set in the script's body does. An `afterEvaluate` inside
another one of the script's comes later still: an address set there gives no links, and an organization set there is not
in the POM. The publication is made in the first action and not in the added one, so that a script finds it by its name
in an `afterEvaluate` of its own.

The KDoc of `SpartanBuildExtension` says what holds for every late value: "Setting another one late raises no error, and
only what reads it afterwards sees the new value." No setting of this module is final once read, so that KDoc and the
README (`README.md:36-38`) keep naming the same three settings.

`convention` leaves a value that was set before. So a script that applies the plugin last, after it has configured
Dokka or the POM, keeps its values.

The tasks are left as lazy as the values. The plugin configures them with `named` and `configureEach`, which create
none, and the refusal of [5.7](#57-the-publication) finds the Maven publish plugin's two tasks of the upload in the task
graph by path, so that a build that does not upload to Maven Central creates neither ([2](#2-current-state)).

### 5.5 The four blocks

Each block is an extension of `spartanBuild`, created with `(settings as ExtensionAware).extensions.create(…)`. Gradle
generates an accessor for it in a library's script, and the block is there only where the plugin is applied. The
settings:

| Setting | Type | Default | Read by |
|---|---|---|---|
| `repository.url` | `Property<String>` | none; required | the POM's `url` and `scm`; the source links |
| `repository.defaultBranch` | `Property<String>` | `HEAD` | the source links |
| `pom.name` | `Property<String>` | the project's name | the POM |
| `pom.description` | `Property<String>` | none; required | the POM |
| `pom.inceptionYear` | `Property<String>` | none; the POM states none | the POM |
| `pom.license.name` | `Property<String>` | `Apache-2.0` | the POM |
| `pom.license.url` | `Property<String>` | `https://www.apache.org/licenses/LICENSE-2.0.txt` with the default name; required with another | the POM |
| `pom.developer.id` | `Property<String>` | `SpaSinghOut` | the POM |
| `pom.developer.name` | `Property<String>` | `Spartak Singh` with the default id; required with another | the POM |
| `pom.developer.url` | `Property<String>` | `https://github.com/<id>` | the POM |
| `pom.organization.name`, `.url` | `Property<String>` | none; the POM names no organization | the POM |
| `pom.customize { }` | `Action<in @SpartanBuildDsl MavenPom>` | – | every Maven publication's POM |
| `apiDocs.styleSheets` | `ConfigurableFileCollection` | the `.css` files in `docs/dokka/styles` at the settings directory | Dokka |
| `apiDocs.assets` | `ConfigurableFileCollection` | the files in `docs/brand` at the settings directory | Dokka |
| `apiDocs.footer` | `Property<String>` | none; required | Dokka |

- **The types** are abstract classes with an `internal` constructor and `@SpartanBuildDsl`, nested blocks with an
  `Action` method, and members of Gradle's own types only ([architecture 6.3](../architecture.md#63-the-base-plugin-build-base)).
  No third party's type is in a signature. `PomSettings` gets the module's Maven publications through its constructor,
  for `customize`. The licence, the developer and the organization are nested blocks of `pom`.
- **`customize` hands a script Gradle's own `MavenPom`,** which has no marker. The marker goes on its type argument
  instead, `Action<in @SpartanBuildDsl MavenPom>`, which `@SpartanBuildDsl` of `build-base` allows since it also targets
  types ([6.21](#621-build-basesrcmainkotlincomspartanlabsbuildspartanbuilddslkt)). Inside the block a script then
  reaches Gradle's model and none of the settings: `license { }`, `developer { }` and `customize { }` there do not
  compile, nor do `license.name`, `developer.id` and `organization.name`, "cannot be called in this context with an
  implicit receiver", and Gradle's own blocks open as before, `licenses { license { } }` and `organization { }` among
  them. Without the marker each of these compiled against the settings of `pom`: `license { }` set the setting's
  licence, which the POM then had in place of the default and not beside it, and `customize { }` failed the build when
  the publication was made ([2](#2-current-state)). On the type argument the marker leaves `customize` an `Action`
  method with the descriptor it has in the dump. A Kotlin function type with a marked receiver,
  `@SpartanBuildDsl MavenPom.() -> Unit`, is no `Action` method, which the settings rules ask for
  ([architecture 6.3](../architecture.md#63-the-base-plugin-build-base)), and changes the dump: `apiCheck` fails on
  `customize (Lkotlin/jvm/functions/Function1;)V` in place of `(Lorg/gradle/api/Action;)V`. A gating test reads the
  marker there ([9](#settingsblocksgatingtestkt)). A Groovy script is bound by no marker, and reaches the outer blocks
  there ([2](#2-current-state)).
- **No other block hands a script a type without the marker.** `repository` and `apiDocs` hold properties and file
  collections and open no block, `checks` holds nothing yet, and the licence, the developer and the organization are
  settings types, as are the receivers of `testSets` and `staticAnalysis` in `build-base`.
- **`HEAD` and no branch name.** The organization's repositories have `main` and `master`, and a wrong branch breaks
  every link without a message. `defaultBranch` takes a tag or a commit as well
  ([the research's second question](research/README.md#2-where-the-source-links-point)).
- **No default for the footer, the inception year and the organization.** None has one value for every library, and a
  constant year becomes false ([architecture 6.3](../architecture.md#63-the-base-plugin-build-base)). The year and the
  organization are optional, since a POM is complete without them. The footer is required, like the address and the
  description: the text at the foot of every page names whom the library belongs to, and only the library can say it.
- **The defaults of the licence and the developer** are the organization's, the same in every library today. Their
  second values (`license.url`, `developer.name`) hold only with the first: the Apache address beside another licence's
  name would be a false statement.
- **`checks` is created with the others,** so a script can open it and [#9][i9] adds its settings without a new block.

### 5.6 The required settings

| Setting | Needed by | The message |
|---|---|---|
| `repository.url` | `generatePomFileForMavenPublication` | "spartanBuild.repository.url has no value. It takes 'https://github.com/<owner>/<repository>'." |
| `pom.description` | the same task | "spartanBuild.pom.description has no value. It takes what the library does, in a sentence." |
| `apiDocs.footer` | `dokkaGeneratePublicationHtml` and Dokka's other generating tasks | "spartanBuild.apiDocs.footer has no value. It takes the text at the foot of every page." |
| with another licence, `pom.license.url` | the POM's task | "spartanBuild.pom.license.url has no value. It takes the address of the licence's text." |
| with another developer, `pom.developer.name` | the POM's task | "spartanBuild.pom.developer.name has no value. It takes the developer's name." |

An address of another form fails with "spartanBuild.repository.url is not the address of a GitHub repository: '<value>'.
It takes 'https://github.com/<owner>/<repository>', with nothing after the repository's name." `GitHubRepository.of`
gives it as a failed `Result`, and the POM's provider unwraps it.

The form follows GitHub's names, as [the GitHub limits list](https://github.com/dead-claudia/github-limits/blob/819503596cdce41c61fcfac03315a60d507ca762/README.md#L13-L33)
gives them from GitHub's own forms. An owner's name holds letters, digits and hyphens, and does not start with a
hyphen. A repository's name also holds dots and underscores, and is neither `.` nor `..`, which GitHub reserves
([the list's repository names](https://github.com/dead-claudia/github-limits/blob/819503596cdce41c61fcfac03315a60d507ca762/README.md#L85-L97)):
in an address they are steps of the path, so the POM's address and the source links would lead to other pages. An
owner's name that ends in a hyphen, or holds two in a row, is taken: GitHub's API answers for accounts and
organizations named so, such as `x-`, whose repository `Aloha-Editor` is public, and `foo--bar`, though the list says
that a new name cannot hold two in a row. The length of a name is not checked.

What needs a required value: the publish tasks, `check` ([5.13](#513-what-check-makes)) and the two generating tasks
themselves. What does not: `help`, the compilation, the tests and detekt.

How: `internal fun <T : Any> Project.required(value: Provider<T>, setting: String, takes: String): Provider<T>` is the
setting's value, or a provider that throws `missingSetting(…)`. The POM takes that provider: Gradle keeps what the
reading of a POM's value throws for the POM's own task, also when it stores the configuration cache. Where a script
gives the POM every value that a setting would give, in `customize` or in Gradle's own blocks, that provider is never
read, and the setting is not needed ([5.8](#58-the-pom)). The footer is different, because Dokka's parameters are stored in the configuration cache by value: a failing provider there would end
every build whose task graph has a Dokka task, before any task runs. So `footerMessage` takes the setting as it is, and
an action before Dokka's own checks that it has a value. It looks at Dokka's property, so a text given to Dokka itself
is enough. For the same reason the source links are left out without a valid address, and the POM names the setting
([5.12](#512-the-links-to-the-source)).

Gradle reports one missing value for each task: a POM without address and description names the description first, and
the address on the next run.

### 5.7 The publication

- **While applied:** `publishToMavenCentral(…)` with both of its arguments, `automaticRelease = false` and
  `validateDeployment = DeploymentValidation.VALIDATED`, and `signAllPublications()`, on the extension
  `mavenPublishing`. They read no setting of `spartanBuild`, and no Gradle property chooses what the first does
  ([5.3](#53-the-plugins-it-applies)). The credentials and the key are Gradle properties of the library's environment
  (`mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey`, `signingInMemoryKeyId`,
  `signingInMemoryKeyPassword`), never settings. A signature is required unless the version ends in `-SNAPSHOT`, and a
  snapshot is signed when a key is there.
- **After the script:** `configureBasedOnAppliedPlugins(JavadocJar.Dokka(API_REFERENCE_TASK), SourcesJar.Sources())`,
  where `API_REFERENCE_TASK` is `dokkaGeneratePublicationHtml`. It finds the module's kind from the plugins applied by
  then, and creates the publication `maven` from the component `java`, with the sources jar and Dokka's output as the
  javadoc jar. It is one detection, so the order of the plugins does not matter (A3).
- **The name `maven` is the plugin's.** A script chooses the jars with `mavenPublishing { configure(…) }`, which makes a
  publication of that name too: the detection then does nothing, and the script's form stays. Beside a publication
  `maven` that the script has made in another way the detection fails with Gradle's message, which names neither the
  plugin nor a way out ([2](#2-current-state)). The plugin says both: "io.github.spartanlaboratories.build.publishing
  creates the library's publication 'maven', and the module already has one of that name. Remove that one. To choose the
  jars the library publishes, call `mavenPublishing { configure(KotlinJvm(javadocJar, sourcesJar)) }`." The Maven
  publish plugin does not tell whether a script has called `configure(…)`. So the detection runs in every case, and its
  failure gets this message only where a publication `maven` was there before. Any other failure, such as one of the
  script's own actions on its publications, stays as it is.
- **The coordinates** are `project.group`, `project.name` and `project.version`, which the Maven publish plugin reads
  lazily. No `coordinates(…)` is called, so a script that sets `group` and `version` after its `plugins` block
  publishes at them.
- **Uploading.** A library uploads with `publishToMavenCentral` and also releases with
  `publishAndReleaseToMavenCentral`, the Maven publish plugin's own tasks. An upload does not release, whatever Gradle
  property is set, since a release cannot be undone. A release waits until Central has validated the upload, and fails
  the build where Central refuses it: `VALIDATED` is the Maven publish plugin's own default, `NONE` would let the build
  pass before Central has checked anything, and `PUBLISHED` would also wait for Central's publishing, which follows by
  itself once the upload is valid.
- **One upload for the build.** The Maven publish plugin uploads every module of a build in one deployment, which a
  release of any module releases ([2](#2-current-state)). So once the task graph is ready, before any task runs, the
  plugin fails the build where the graph holds the module's `prepareMavenCentralPublishing`, does not hold its
  `enableAutomaticMavenCentralPublishing`, and holds another module's, unless the upload is at a version that ends in
  `-SNAPSHOT` and its repository `mavenCentral` is not a directory on this machine:
  "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and task
  ':a:enableAutomaticMavenCentralPublishing' releases all of it. Release this module as well, with its
  publishAndReleaseToMavenCentral, or upload it in a build that releases nothing." The version is the one the upload is
  given, its input `version`, which is the one `coordinates(…)` sets or else the project's: the Maven publish plugin
  leaves a module out of the deployment by it, and not by a version that a script sets on the publication `maven` itself
  ([2](#2-current-state)). An upload with no value for that input counts as one at a release version. The repository
  counts too: the Maven publish plugin chooses it by the project's version before the `afterEvaluate` actions of the
  library's script run, and a version set after that changes the upload's version and not its repository, so that a
  library at `1.0` whose script sets `1.0-SNAPSHOT` in an `afterEvaluate` action, and `1.0` again once the task graph is
  ready, would join the deployment ([2](#2-current-state)). A module without that repository counts as one whose
  repository is a directory on this machine. `checkUploadWithoutRelease` decides from these values, another module's
  release and whether the tasks of other projects are hidden, and returns a `Result`. A release of every
  module passes, and so does an upload that nothing releases. A module with the Maven publish plugin's own refuses
  nothing, so a release of the library also releases such a module where the build uploads it without its release. With
  isolated projects a module reads its
  own tasks alone ([2](#2-current-state)), so there an upload without the module's release fails in any build of more
  than one project: "Project ':a' is uploaded to Maven Central without its release, and with Gradle's isolated
  projects the plugin cannot see whether another module releases the build's upload. Release this module with its
  publishAndReleaseToMavenCentral, or upload it with isolated projects off." A library that is its build's one
  project uploads there as anywhere else. The check names two tasks of the Maven publish plugin, an input of the first
  and its repository, at the version the catalog pins ([10](#10-risks-and-edge-cases)). It looks the module's two tasks
  up with `named`, which creates neither, finds them in the task graph by path, and reads the upload's input only where
  the graph holds the upload: a build that does not upload to Maven Central creates neither task, and an upload without
  its release does not create the release's task ([5.4](#54-when-the-settings-are-read)).

### 5.8 The POM

| Element | From | Note |
|---|---|---|
| `name`, `description`, `inceptionYear` | `pom.name`, `pom.description`, `pom.inceptionYear` | |
| `url` | `repository.url` | |
| `licenses/license` | `name` and `url` from `pom.license` | `distribution` is `repo`, Maven's word for a library that may be downloaded from a Maven repository. It is true of every library on Central and no setting. |
| `developers/developer` | `id`, `name` and `url` from `pom.developer` | No e-mail address. |
| `scm` | `url` is the address; `connection` is `scm:git:https://github.com/<owner>/<repository>.git`; `developerConnection` is `scm:git:ssh://git@github.com/<owner>/<repository>.git` | No `tag`, since none follows from the address. GitHub has not served `git://` since 2022-03-15. |
| `organization` | only when the script gives a name or an address | Gradle writes the element as soon as it is configured, with or without a value, which is why this waits for the end of the script and of its `afterEvaluate` actions. |
| everything else (the issue tracker, a second developer) | `pom { customize { … } }`, Gradle's own `MavenPom`, on every Maven publication, the later ones included | |

Every value is a convention of Gradle's own property, so one a script sets in `customize`, in `publishing { }` or in
`mavenPublishing { pom { } }` wins ([5.16](#516-what-a-librarys-script-can-still-set)). Each does so for itself alone:
an organization that gets its name in `customize` keeps the address of `pom.organization`.
[The research's first question](research/README.md#the-poms-defaults) has the reasons for the forms. For a library that
moves, four things change: the licence's name is `Apache-2.0` and no longer "The Apache License, Version 2.0"; the
addresses use `https`; the SCM entries are over `https` and `ssh`; and the address has no slash at its end.

### 5.9 What Dokka is told

`failOnWarning` is true for every publication and `reportUndocumented` is true for every source set, both as
conventions. A public declaration without KDoc, or a KDoc link that leads nowhere, then fails
`dokkaGeneratePublicationHtml`, and `check` with it. R-104 asks for the first. Dokka's Gradle plugin runs in its V2 mode
by default, so a library needs no Dokka property. Without the Kotlin Gradle plugin on its class loader Dokka documents
nothing and only warns, which [5.14](#514-the-modules-it-refuses) turns into an error.

**Dokka cannot be told which JDK to read.** It takes Java's own classes from the one that runs Gradle. A library whose
public API or KDoc names a type which that JDK does not have compiles, and still fails the task ([2](#2-current-state)).
With the JVM library plugin the floor limits the types that compile, so a newer type needs a floor above that JDK. At
the default floor, 11, only a type that Java has dropped since fails this way. Dokka 2.3.1 has no setting for another
JDK: its analysis reads the one its own process runs on, a source set's `jdkVersion` only chooses the edition of Java's
documentation that types link to, and `ProcessIsolation` takes JVM arguments and system properties, and no JDK. So the
plugin sets nothing here, and the README says which JDK Gradle has to run on ([8](#8-documentation-impact)).

### 5.10 The Kotlin versions Dokka reads at

Dokka has `languageVersion` and `apiVersion` for each source set and no convention for them: unset, it reads the
sources at the newest version its embedded compiler knows. The plugin gives both a convention from the options of
Kotlin's target:

```kotlin
val language: Provider<String> = options.languageVersion.orElse(KotlinVersion.DEFAULT).map { it.version }
val api: Provider<String> = options.apiVersion.map { it.version }
```

The JVM library plugin fills those options from `spartanBuild.kotlinLanguageVersion` and `kotlinApiVersion`, so in a
library that applies it Dokka follows the settings. A version that a script sets in `kotlin { compilerOptions { } }`
reaches Dokka as well, and with the Kotlin plugin alone Dokka reads at Kotlin's own default. The setting itself is not
the source: it says what the library compiles at only where the JVM library plugin hands it on and no script overrides
it. Read at another version than the compiler's, the API reference could reject a construct the library compiles, or the
reverse. Java's own classes are the exception: no version chooses them, and Dokka takes them from the JDK that runs
Gradle ([5.9](#59-what-dokka-is-told)).

| The library | Compiles at | Dokka reads at |
|---|---|---|
| both plugins of the framework, no version set | 2.5 | 2.5 |
| both, `spartanBuild { kotlinLanguageVersion = "2.4"; kotlinApiVersion = "2.3" }` | 2.4, API 2.3 | 2.4, API 2.3 |
| both, `kotlin { compilerOptions { languageVersion = KotlinVersion.KOTLIN_2_4 } }` | 2.4 | 2.4 |
| the publishing plugin and the Kotlin JVM plugin alone, no version set | Kotlin's own default, 2.5 | 2.5 |
| the same two, 2.3 and API 2.2 set in `kotlin { compilerOptions { } }` | 2.3, API 2.2 | 2.3, API 2.2 |
| the same two, `spartanBuild { kotlinLanguageVersion = "2.4" }`, which nothing hands to Kotlin | Kotlin's own default, 2.5 | 2.5 |
| the same two, 2.3 set on the source set `main` alone, or on the task `compileKotlin` alone | 2.3 | 2.5 |

Where the options name no API version, Dokka's stays unset, and Dokka deduces it from the language version, as Kotlin
does.

A value of the setting that is no version fails the API reference with the JVM library plugin's own message,
"spartanBuild.kotlinLanguageVersion is not a version the Kotlin plugin knows: '9.9'. It takes "major.minor", such as
'2.5'.", as it fails the compilation.

A version set on one source set or on one compile task alone does not reach Dokka ([10](#10-risks-and-edge-cases)).

Dokka 2.3.1's compiler, the release candidate of Kotlin 2.5.0, knows the language versions up to 2.7. A newer one, which
the options of a newer Kotlin plugin give, fails nothing: Dokka reads the sources at 2.5, its newest stable version,
without a message ([2](#2-current-state), [10](#10-risks-and-edge-cases)).

`KotlinVersions` is a class of its own and is created only in the reaction to the Kotlin JVM plugin: the module compiles
against the Kotlin Gradle plugin and runs without it in a build that has none. Such a build is any that names the
publishing plugin alone, which does not carry the Kotlin Gradle plugin. There a module without the Kotlin JVM plugin
fails with the message of [5.14](#514-the-modules-it-refuses), and with no error of a missing class
([2](#2-current-state)).

### 5.11 The theme and the footer

- **The default theme** is what the organization's repositories have at R-104's places: the `.css` files in
  `docs/dokka/styles` and the files in `docs/brand`, at the settings directory, by name. Neither folder has to exist:
  without them the pages have Dokka's own look. The settings directory is used and not the root project's, so that
  isolated projects hold.
- **The two are file collections** with the default as their convention. On such a collection Gradle's `from(…)` adds to
  the convention, and `setFrom(…)` and `=` replace it. This departs from [architecture 6.3](../architecture.md#63-the-base-plugin-build-base),
  whose rule has a collection with a default replaced whole by any value. The architecture gets a note
  ([6](#with-the-as-built-record)).
- **Dokka gets them** with `customStyleSheets.from(…)` and `customAssets.from(…)`, so files a script gives Dokka itself
  stay.
- **The footer** goes to `footerMessage`. It may hold HTML. It is required ([5.6](#56-the-required-settings)).
- **The action on Dokka's parameters** holds the settings and not the project: Dokka's tasks keep that container in the
  configuration cache together with its actions.

### 5.12 The links to the source

One link for each source set: the local directory is the module's `src`, and the address is
`https://github.com/<owner>/<repository>/blob/<defaultBranch>/<path of src from the settings directory>`. Dokka adds the
line (`#L12`).

The address is in ASCII, with what a URL does not take escaped, and it has the path's own characters:
`modules/with space/a/src` becomes `modules/with%20space/a/src`, and `modules/café/src` becomes `modules/caf%C3%A9/src`.
Unicode writes such a name in two ways, with the `é` as one character or as an `e` and an accent after it. They are two
paths in a repository, and GitHub answers 404 for the one it does not have. The constructor of `java.net.URI` escapes
the space and leaves the letters outside ASCII as they are, and its `toASCIIString()` composes the accent with its
letter before it escapes. So `GitHubRepository.source` escapes those letters itself, with `java.net.URLEncoder`: the
name with an accent of its own becomes `modules/cafe%CC%81/src`.

A library's own source link wins, since Dokka takes the first whose directory holds the file and the script's comes
first, also one added in an `afterEvaluate` of the script. Without a valid address there are no links, and the POM says
what is wrong with the address ([5.6](#56-the-required-settings)).

A module whose sources are not in the settings directory has no links either: the settings directory is taken for the
root of the repository, and the place of such a module in it is not known. The path is taken only where the settings
directory holds the sources, with `pathIn` ([6.17](#617-build-publishingsrcmainkotlincomspartanlabsbuildpublishingapidocskt)):
Kotlin's `relativeTo` gives a path that starts with `..` for a module beside the settings directory, and throws for
one on another drive. Such a module's script adds its own `sourceLink`. No line is logged for a link left out: the
module logs its one lifecycle event, and a failure is an exception ([5.18](#518-logging)).

### 5.13 What check makes

`check` depends on the task that generates each Maven publication's POM and on `dokkaGeneratePublicationHtml`
([architecture 6.6](../architecture.md#66-the-published-output-checks-build-publishing)). So a library that lacks a
required value, documents a public class not at all, or links to nothing finds it in its ordinary build and not at its
release. A second run finds the API reference up to date; Gradle generates a POM every time, which takes no time worth
measuring. Both are joined when the Kotlin JVM plugin is applied, which brings `check`.

### 5.14 The modules it refuses

| Module | The message |
|---|---|
| With `org.jetbrains.kotlin.multiplatform`, `java-gradle-plugin`, `version-catalog` or `java-platform`, whichever plugin comes first | "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, and this module is not one: it applies <id>." This is looked for first, so a Gradle plugin written in Kotlin is refused as a Gradle plugin. |
| Without Kotlin/JVM | The same, with "it does not apply org.jetbrains.kotlin.jvm." |
| With Dokka on a class loader that does not see the Kotlin plugin | "Dokka cannot see the module's Kotlin plugin, so the library's API reference would be empty. In the root build script, name the plugins of the build framework with `apply false` beside Dokka." |

Each is an `InvalidUserDataException` once the script has run. The base plugin does not fail on such a module, so this
is the one error a library sees.

### 5.15 Dokka 2.3.1

The framework carries Dokka 2.3.1, released on 2026-12-08. It is the first release with the fix of Dokka issue 4620 and
the only one since 2.3.0. No default, setting or task name of its Gradle plugin changed. It has one new warning: an
unresolved type in the context parameters of a documented property
([the research's third question](research/README.md#the-dokka-release)).

`gradle/libs.versions.toml:7` is the only line of the repository's build that names the version, and this repository's
own API reference is built with it. No source, test, script, README, CONTRIBUTING, CHANGELOG entry or workflow names
2.3.0. The state board `docs/dashboards/index.html` does, and the board tooling brings it up to date. The plan
documents that name it are records of their time, and two of them get a note ([6](#with-the-as-built-record)).

### 5.16 What a library's script can still set

Each row was tried in a trial build.

| In the script | What happens |
|---|---|
| `publishing { publications.withType<MavenPublication>().configureEach { pom { … } } }`, `mavenPublishing { pom { … } }` or `spartanBuild { pom { customize { … } } }`: name, description, address, year, organization, SCM | The script's value is published, and the settings give the ones it leaves out |
| a licence or a developer added there | It comes beside the setting's |
| `license { }`, `developer { }` or another setting of `pom` inside `customize { }` | Does not compile: "cannot be called in this context with an implicit receiver". Gradle's own `licenses { license { … } }` and `developers { developer { … } }` there add a licence and a developer beside the settings' |
| description, address and the three SCM entries set there | Neither `pom.description` nor `repository.url` is needed for the POM |
| `mavenPublishing { coordinates(…) }` | The script's coordinates are published |
| `mavenPublishing { configure(KotlinJvm(…)) }` | The script's jars are published; the plugin's detection does nothing. In an `afterEvaluate` of the script the call fails: the jars are chosen by then |
| `publishing { publications.create<MavenPublication>("maven") { … } }` | Refused once the script has run, with the message of [5.7](#57-the-publication) |
| `publishing { publications.create<MavenPublication>("library") { from(components["java"]) } }`, the library's component under another name | Published beside `maven` at the same coordinates. Gradle warns, "The publications 'library' in root project 'sample' and 'maven' in root project 'sample' will overwrite each other!", and does not fail |
| the same with an `artifactId` of its own | Published beside `maven` with the jar, the sources jar, the module metadata and a POM from the settings, and without the API reference |
| `publishing { publications.named<MavenPublication>("maven") { … } }` | Fails at that line, "Publication with name 'maven' not found.": the plugin makes it after the script. In an `afterEvaluate` of the script it works, and `withType<MavenPublication>().configureEach { … }` works anywhere |
| `java { withJavadocJar() }` | `check` passes. Publishing fails at `:dokkaJavadocJar`, "Property has implicit dependency", because Java's task writes the same `-javadoc.jar`. With `mavenPublishing { configure(KotlinJvm(JavadocJar.None(), …)) }` it is the library's javadoc jar |
| `java { withSourcesJar() }` | Nothing changes: the same five files are published |
| `mavenPublishing { publishToMavenCentral() }` or `signAllPublications()` | Fails at that line: the plugin has made the call |
| `id("com.vanniktech.maven.publish")` in the `plugins` block, before the plugin or after it | With `mavenCentralPublishing=true` or `signAllPublications=true` the build fails while the plugins are applied: "The value for this property is final and cannot be changed any further." Without either it passes; applied first, its `POM_NAME` and `POM_DESCRIPTION` give the POM its name and its description over the settings |
| `signing { isRequired = false }` | A release without a key is published unsigned, to any repository that takes it |
| `dokka { }`: `failOnWarning`, `reportUndocumented`, the versions of a source set, the footer | The script's value holds. A footer set there satisfies the required setting |
| `dokka { }`: `customStyleSheets` or `customAssets` with `from(…)` | The script's files come beside the theme's |
| the same with `setFrom(…)` or `=` | The script's files take the place of the theme's, unless the plugin is applied after that line |
| `dokka { dokkaSourceSets.configureEach { sourceLink { … } } }` | The script's link is used for the files in its directory |
| `kotlin { compilerOptions { } }` | Dokka reads at the versions set there ([5.10](#510-the-kotlin-versions-dokka-reads-at)) |
| `group` and `version`, after the `plugins` block | Published at both |
| a setting of this plugin's blocks in an `afterEvaluate` of the script | Counts as in the script's body ([5.4](#54-when-the-settings-are-read)) |

Three of these forms clash with the library's publication, and the plugin refuses one of them, the publication `maven`
made by hand. The other two are right in a script that says more: a second publication with an `artifactId` of its own,
and `withJavadocJar()` beside `mavenPublishing { configure(…) }`. Gradle answers the one with a warning and the other
with an error, and the README names both.

### 5.17 The shared test helpers

`build-base` and `build-jvm-library` each have a copy of two helpers, and this module would be the third. They move to
`test-harness`, package `com.spartanlabs.testing.support.build`:

- `public fun inMemoryProject(directory: File, vararg plugins: String): Project` is an in-memory project, the root of
  its own build, whose Gradle user home is the test's. The copy of `build-jvm-library` applied the JVM library plugin
  by default; its tests now name it.
- `public const val REPOSITORY_PROPERTY`, `public val repositoryDirectory: File` and
  `public fun catalogVersion(key: String, repository: File = repositoryDirectory): String` are this repository's own
  files for a gating test. `test-harness`'s own constant in `BuildLogicSource` gives way to the first. `catalogVersion`
  takes its key as it is written: a dot in it matches a dot alone.

The tests of `inMemoryProject` are in `build-base`: the harness's own test JVMs bind slf4j to logback, where an
in-memory project does not run. They move to the harness once it runs them in a test JVM without logback
([13](#follow-ups)). Each module keeps its typed accessors (`spartanBuild` and the like), which name that module's
types.

### 5.18 Logging

One event through Gradle's logger at info level ([7](#7-logging-events)). Nothing else is worth a line: each failure is
an exception with its message. The module has no logging library ([architecture 6.3](../architecture.md#63-the-base-plugin-build-base)).

### 5.19 Stability tiers

| Surface | Tier |
|---|---|
| The plugin id; the four block names; the settings types, their members and defaults; the task name `dokkaGeneratePublicationHtml` | Stable Core from `1.0.0` ([architecture 9](../architecture.md#9-extension-and-stability)). The first release freezes them ([#14][i14]); until then a name can change. |
| That the plugin's marker hands on `spartanBuild` and the four blocks at compile time | Stable Core from `1.0.0`, with the settings types: a convention plugin of a library's own compiles against them, so taking `build-base` out of the compile scope is a breaking change. |
| What `from`, `setFrom` and `=` do to a default | Gradle's behaviour, part of the settings. |
| That `check` generates the POM and the API reference | Part of what the plugin does. Taking it out, or adding a step that fails, is a change of the framework's surface. |
| The failure texts; the classes of the module (internal); the third-party blocks with what they name (`dokka`, `mavenPublishing`, `publishing`, the publication `maven`, every task but the one above) | No promise. |

There is no Experimental and no Supported Extension surface: the module offers the framework's other plugins nothing.

### 5.20 Error handling, mutability and concurrency

- **`Result` inside, an exception at Gradle's boundary.** `checkFrameworkVersion` and `GitHubRepository.of` return a
  `Result`: each is a pure function with an expected failure. `apply` unwraps the first, the POM's provider unwraps the
  second, and `linkSources` takes a failure as "no links".
- **What Gradle calls throws `InvalidUserDataException`,** Gradle's type for a build that is configured wrongly, which
  it shows without a stack trace: `requireSupportedModule()`, `addPublication()`, `required(…)`, the footer's check
  and the refusal of an upload that could be released ([5.7](#57-the-publication)).
- **Programmer errors** are Gradle's own exceptions and are not caught: `getByType` for an extension that is missing
  throws `UnknownDomainObjectException`. `apply` makes none happen, since the plugins that bring the extensions are
  applied before.
- **No class holds mutable state,** and nothing is shared between projects: the plugin reads its own project's
  extensions, the settings directory and class names, and, once the task graph is ready, the names of the build's
  tasks. Every `val` is final, and collections are read-only, save Gradle's live ones.
- **Isolated projects and the configuration cache.** The plugin runs with both: task actions hold no `Project`. The
  refusal of [5.7](#57-the-publication) runs when the task graph is ready, before the configuration cache is stored.
  With isolated projects it reads the module's own tasks, which it asks the task graph for by path, and the names of its
  child projects alone, and the plugin takes Gradle's `BuildFeatures` by injection to know that they are on. A build
  that the refusal stops leaves no entry that a later build reuses: in the trial builds the same command was refused
  again on its second run.

## 6. File-by-file changes

Paths are relative to the repository root. The tables name each change by stage; the whole files and the diffs are in
6.1 to 6.21, the log event in [7](#7-logging-events), the tests in [9](#9-test-plan) and the prose in
[8](#8-documentation-impact). Every class and top-level function of the module's sources is `internal` or `private`,
except the seven settings types and their members, which are `public` ([5.19](#519-stability-tiers)).

Stages `library-scripts`, `source-address`, `outside-sources`, `upload-and-address`, `shared-deployment`,
`upload-version`, `upload-version-tests`, `upload-repository`, `lazy-refusal`, `customize-receiver` and `exact-tests`
change files that the stages before them write. 6.1, 6.6, 6.7, 6.10, 6.14, 6.15 and 6.17, the test classes of section 9
and the diffs of section 8 show those files in their final form, and the eleven stages' tables say what differs.

### Stage `helpers`

| File | Change |
|---|---|
| `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/RepositoryFiles.kt` (new) | [6.1](#61-test-harnesssrcmainkotlincomspartanlabstestingsupportbuildrepositoryfileskt). `REPOSITORY_PROPERTY`, `repositoryDirectory` and `catalogVersion`. Throws on a missing property or catalog line: a test that cannot read its input fails. |
| `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/InMemoryProjects.kt` (new) | [6.2](#62-test-harnesssrcmainkotlincomspartanlabstestingsupportbuildinmemoryprojectskt). `inMemoryProject(directory, vararg plugins): Project`. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/RepositoryFilesComponentTest.kt` (new) | [9](#the-helpers-tests-and-the-changed-tests-of-the-landed-modules). Five tests. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt`, `component/buildlogic/BuildLogicSourceComponentTest.kt`, `gating/build/BuildSupportGatingTest.kt`, `gating/harness/TestSetsGatingTest.kt` | The constant of `BuildLogicSource` goes, and its test with it (the value is now `RepositoryFilesComponentTest`'s); `BuildSupportGatingTest` gains the test of `catalogVersion`; `TestSetsGatingTest` reads the repository through `repositoryDirectory`. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/InMemoryProjectsComponentTest.kt` (new) | [9](#the-helpers-tests-and-the-changed-tests-of-the-landed-modules). Three tests, of the harness's helper. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/InMemoryProjects.kt` | `inMemoryProject` goes; the accessors stay. |
| `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/RepositoryFiles.kt` | Removed. |
| Seven test classes of `build-base` | The imports of the two helpers name the harness's. |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/InMemoryProjects.kt` | `inMemoryProject` goes; the accessors stay. |
| `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/RepositoryFiles.kt` | Removed. |
| Seven test classes of `build-jvm-library` | The imports and the calls of `inMemoryProject` name the harness's, and each call names the JVM library plugin. |

### Stage `plugin`

| File | Change |
|---|---|
| `settings.gradle.kts` | [6.3](#63-settingsgradlekts). `include("build-publishing")` between the two last includes. |
| `gradle/libs.versions.toml` | [6.4](#64-gradlelibsversionstoml). `dokka = "2.3.1"`. |
| `build.gradle.kts` | [6.5](#65-buildgradlekts). A third line, `dokka(project(":build-publishing"))`. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt` | [9](#the-helpers-tests-and-the-changed-tests-of-the-landed-modules). The two expected lists name the module. The include makes the test fail without them, so they go with the module. |
| `build-publishing/build.gradle.kts` (new) | [6.6](#66-build-publishingbuildgradlekts). The whole script, with the four sets declared: each gets a test in this stage. `:build-base` is an `implementation` dependency until stage `library-scripts`. |
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/FrameworkVersion.kt` (new) | [6.8](#68-build-publishingsrcmainkotlincomspartanlabsbuildpublishingframeworkversionkt). `internal fun checkFrameworkVersion(buildBase: String, own: String = BuildVersions.FRAMEWORK): Result<Unit>`. It fails with an `InvalidUserDataException` that names both versions, and never throws. |
| `…/RepositorySettings.kt`, `PomSettings.kt`, `ApiDocsSettings.kt`, `ChecksSettings.kt` (new) | [6.9](#69-build-publishingsrcmainkotlincomspartanlabsbuildpublishingrepositorysettingskt) to [6.12](#612-build-publishingsrcmainkotlincomspartanlabsbuildpublishingcheckssettingskt). The seven public settings types, each an abstract class with an `internal` constructor and `@SpartanBuildDsl`. They hold no logic and fail nowhere. |
| `…/RequiredSetting.kt`, `GitHubRepository.kt`, `Publication.kt` (new) | [6.13](#613-build-publishingsrcmainkotlincomspartanlabsbuildpublishingrequiredsettingkt) to [6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt). `missingSetting(…): InvalidUserDataException` and `Project.required(…): Provider<T>`, which throws when read; `GitHubRepository.of(value): Result<GitHubRepository>`; `Project.configurePublication(…)` and `Project.addPublication(…)`, which stage `library-scripts` splits into `addPublication()` and `nameOrganization(…)`. |
| `…/KotlinVersions.kt`, `ApiDocs.kt` (new) | [6.16](#616-build-publishingsrcmainkotlincomspartanlabsbuildpublishingkotlinversionskt) and [6.17](#617-build-publishingsrcmainkotlincomspartanlabsbuildpublishingapidocskt). `KotlinVersions(project)` with the providers `language` and `api`; `Project.configureApiDocs(…)` and `Project.linkSources(…)`. |
| `…/SupportedModule.kt` (new) | [6.18](#618-build-publishingsrcmainkotlincomspartanlabsbuildpublishingsupportedmodulekt). `Project.requireSupportedModule()`, which throws `InvalidUserDataException`, and `findsKotlinPlugin(loader): Boolean`, which never throws. |
| `…/BuildPublishingPlugin.kt` (new) | [6.7](#67-build-publishingsrcmainkotlincomspartanlabsbuildpublishingbuildpublishingpluginkt). `apply` returns nothing; its one expected failure is unwrapped from `checkFrameworkVersion` by `getOrThrow()`. In this stage the one `afterEvaluate` action takes every step itself; stage `library-scripts` moves two of them to an action that it adds. |
| `build-publishing/api/build-publishing.api` (new) | [6.19](#619-build-publishingapibuild-publishingapi). Written by `./gradlew :build-publishing:apiDump`. |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/PluginIds.kt`, `InMemoryLibraries.kt`, `LibrarySamples.kt` (new) | [9](#test-support). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/` (four classes, new) | [9](#gating-set). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/` (five classes, new) | [9](#component-set). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/` (three classes, new) | [9](#deterministic-set). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/FrameworkVersionIntegrationTest.kt` (new) | [9](#integration-set). Written in this stage so that the folder of the integration set exists, which `TestSetsGatingTest` compares with the declared sets. |

### Stage `nested-builds`

| File | Change |
|---|---|
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/PublicationIntegrationTest.kt`, `SigningIntegrationTest.kt` (new) | [9](#integration-set). The published files, and their signatures. |
| `…/ApiDocsIntegrationTest.kt` (new) | [9](#integration-set). The API references of six libraries. |
| `…/MissingSettingIntegrationTest.kt`, `SettingsBlocksIntegrationTest.kt` (new) | [9](#integration-set). The missing values, and the blocks in a script. |
| `…/BuildFeaturesIntegrationTest.kt` (new) | [9](#integration-set). Isolated projects and the configuration cache. |

### Stage `prose`

| File | Change |
|---|---|
| `README.md` | The section **The publishing plugin**, and the two sentences of **Building** ([8](#8-documentation-impact)). |
| `CONTRIBUTING.md` | The section **A plugin module** (the examples, the copy of the version check, the test environment of a plugin that signs), the section **The test harness** (the two helpers) and the commit scopes. |
| `CHANGELOG.md` | The entries under `## [Unreleased]`, `### Added`: one new, and the entry of `test-harness` extended. |
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt` | [6.20](#620-build-basesrcmainkotlincomspartanlabsbuildspartanbuildextensionkt). The KDoc of the class alone. No declaration changes, so `build-base.api` stays as it is. |

### Stage `verification`

| File | Change |
|---|---|
| none | The commands of [13](#13-sequencing-and-follow-ups) run. The outcomes and the run times go into the unit's as-built record. If the nested-build run measures other numbers than the ones the README and `CONTRIBUTING.md` name, those numbers are corrected in the same stage. |

The two files that go in stage `helpers` are
`build-base/src/test/kotlin/com/spartanlabs/testing/support/base/RepositoryFiles.kt` and
`build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/RepositoryFiles.kt`.

### Stage `library-scripts`

| File | Change |
|---|---|
| `build-publishing/build.gradle.kts` | The dependency on `:build-base` is `api` and not `implementation`, with a comment that says why ([6.6](#66-build-publishingbuildgradlekts)). |
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt` | `source(…)` returns the address in ASCII, through `toASCIIString()`, which stage `source-address` replaces ([6.14](#614-build-publishingsrcmainkotlincomspartanlabsbuildpublishinggithubrepositorykt)). |
| `…/Publication.kt` | `Project.addPublication(settings: PomSettings)` becomes two functions, which both return nothing: `Project.nameOrganization(settings: OrganizationSettings)`, which has no failure, and `Project.addPublication()`, which throws an `InvalidUserDataException` for a publication `maven` of the script's own. The constant `PUBLICATION` and the import of the exception ([6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt)). |
| `…/BuildPublishingPlugin.kt` | The `afterEvaluate` action makes the publication as its second step, and adds an action for the links and the organization. The second and third paragraphs of the class KDoc ([6.7](#67-build-publishingsrcmainkotlincomspartanlabsbuildpublishingbuildpublishingpluginkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PublishedPluginGatingTest.kt` | `build-base` is expected in the scope `compile`, and the class KDoc says why ([9](#publishedplugingatingtestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/GitHubRepositoryDeterministicTest.kt` | A fifth case of a file's address, a folder whose name has a letter outside ASCII ([9](#githubrepositorydeterministictestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt` | Five tests of what a script sets itself, two accessors, a helper and the class KDoc ([9](#publicationcomponenttestkt)). |
| `…/PomComponentTest.kt` | Two tests, a helper and the class KDoc ([9](#pomcomponenttestkt)). |
| `…/ApiDocsComponentTest.kt` | One test ([9](#apidocscomponenttestkt)). |
| `README.md` | In **The publishing plugin**: the first sentences of the bullet **What a script can still set**, and two bullets after it, **The library's publication** and **A convention of the library's own** ([8](#8-documentation-impact)). |
| `CONTRIBUTING.md` | In **A plugin module**: the last sentence of the bullet **A plugin that builds on the base plugin** ([8](#8-documentation-impact)). |

Nothing public changes, so `build-publishing.api` stays as it is.

### Stage `source-address`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt` | `source(branch: String, file: String): URI` escapes the letters outside ASCII with `URLEncoder`, which composes nothing, in place of `toASCIIString()`. The constant `OUTSIDE_ASCII` and one import. It still returns the address and has no expected failure ([6.14](#614-build-publishingsrcmainkotlincomspartanlabsbuildpublishinggithubrepositorykt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/GitHubRepositoryDeterministicTest.kt` | A sixth and a seventh case of a file's address: an accent that is a character of its own, and a character that takes two in UTF-16 ([9](#githubrepositorydeterministictestkt)). |
| `README.md` | In **The publishing plugin**, the bullet **The API reference**: which JDK Gradle has to run on ([8](#8-documentation-impact)). |

Nothing public changes here either.

### Stage `outside-sources`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt` | `linkSources` gives no link to a module whose sources are not in the settings directory, and its KDoc says so. The new `internal fun File.pathIn(directory: File): String?` returns the path with `/` between its names, or null where the directory does not hold the file, and has no failure. One import ([6.17](#617-build-publishingsrcmainkotlincomspartanlabsbuildpublishingapidocskt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt` | One test, of a library in the settings directory and one beside it, a helper and an import ([9](#apidocscomponenttestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/FilePathDeterministicTest.kt` (new) | Six cases of `pathIn` ([9](#filepathdeterministictestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/PluginAppliesGatingTest.kt` (new) | One test that evaluates a library with the plugin ([9](#pluginappliesgatingtestkt)). |

Nothing public changes.

### Stage `upload-and-address`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt` | `configurePublication` calls `publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)` in place of the call without arguments, with a comment that says why, a sentence of its KDoc and one import ([6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt)). |
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt` | `of` refuses an owner whose name starts with a hyphen and a repository named `.` or `..`: the pattern `ADDRESS` with its comment, and the constant `DOT_SEGMENTS`. It still returns a `Result` ([6.14](#614-build-publishingsrcmainkotlincomspartanlabsbuildpublishinggithubrepositorykt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt` | One test, of the two Gradle properties set in the Gradle home, two imports and the class KDoc ([9](#publicationcomponenttestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/GitHubRepositoryDeterministicTest.kt` | Three addresses taken and three refused ([9](#githubrepositorydeterministictestkt)). |
| `README.md` | In **The publishing plugin**, the bullet **What is published**: an upload does not release, and a release waits for Central's validation ([8](#8-documentation-impact)). |

Nothing public changes.

### Stage `shared-deployment`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt` | `configurePublication` takes a third parameter, `isolatedProjects: Provider<Boolean>`, and adds to the task graph's `whenReady` an action that calls the new `private fun Project.refuseReleasingUpload(graph: TaskExecutionGraph, isolatedProjects: Boolean)`. That function returns nothing and throws an `InvalidUserDataException` before any task runs ([5.7](#57-the-publication)). The constants `UPLOAD_TASK` and `RELEASE_TASK`, a sentence and a `@param` of the KDoc of `configurePublication`, and one import ([6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt)). |
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt` | The class takes Gradle's `BuildFeatures` in an `@Inject` constructor and hands `features.isolatedProjects.active` to `configurePublication`. Two sentences and a `@param` of its KDoc, and two imports ([6.7](#67-build-publishingsrcmainkotlincomspartanlabsbuildpublishingbuildpublishingpluginkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt` (new) | Six tests with eight nested builds, all dry runs ([9](#releaseintegrationtestkt)). |
| `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/InMemoryProjectsGatingTest.kt` (new) | The gating check of the harness's `inMemoryProject` ([9](#build-basesrctestkotlincomspartanlabstestinggatingbuildinmemoryprojectsgatingtestkt)). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt` | A sentence of the class KDoc says where the in-memory project's gating check is ([9](#test-harnesssrctestkotlincomspartanlabstestinggatingbuildbuildsupportgatingtestkt)). |
| `README.md` | In **The publishing plugin**: in the bullet **What is published**, the one upload of a build and when a build fails; in the bullet **The library's publication**, a paragraph on the Maven publish plugin's own id ([8](#8-documentation-impact)). |
| `CHANGELOG.md` | The entry of `build-publishing`: a release only with `publishAndReleaseToMavenCentral`, and a build that could release the library otherwise fails ([8](#8-documentation-impact)). |

Nothing public changes: the plugin class is `internal`, and `build-publishing.api` stays as it is.

### Stage `upload-version`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt` | `refuseReleasingUpload` reads the version the upload is given, the input `version` of `prepareMavenCentralPublishing`, which the new constant `UPLOAD_VERSION` names, in place of the version of the publication `maven`, with a comment that says why. An upload without that input counts as one at a release version. A sentence of its KDoc ([6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt` | A third workspace, a library in the root project with the Kotlin plugin alone and a library `c` below it whose publication is at `1.0-SNAPSHOT`, with two dry runs and two tests: the upload of `c` beside the root's release fails, and with isolated projects the root's upload fails. The class KDoc ([9](#releaseintegrationtestkt)). |

Nothing public changes.

### Stage `upload-version-tests`

| File | Change |
|---|---|
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt` | The two libraries below the root of the third workspace print, once the task graph is ready, the versions of their project, of their publication `maven` and of their upload. The test of `c` asserts its line, with the publication at `1.0-SNAPSHOT` and the upload at `1.0`, before the refusal. The new library `d` is at `1.0-SNAPSHOT` and takes away the value of its upload's input `version`; a third dry run, with a stand-in account, uploads it beside the root's release, and its test asserts the line of `d` and the refusal that names `:d`. The class KDoc ([9](#releaseintegrationtestkt)). |

Nothing public changes.

### Stage `upload-repository`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt` | `refuseReleasingUpload` also reads the address of the module's repository `mavenCentral`, which the new constant `REPOSITORY` names, and leaves the decision to the new `internal fun checkUploadWithoutRelease(module: String, version: String?, repository: URI?, release: String?, othersHidden: Boolean): Result<Unit>`. It returns a failure with an `InvalidUserDataException` and the two messages of before, and passes an upload as a snapshot's only where its version ends in `-SNAPSHOT` and its repository's address is not a `file:` address. Two imports, and the KDoc of both functions ([6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/UploadWithoutReleaseDeterministicTest.kt` (new) | Three parameterized tests over 13 cases ([9](#uploadwithoutreleasedeterministictestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/UploadWithoutReleaseGatingTest.kt` (new) | One test ([9](#uploadwithoutreleasegatingtestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt` | The libraries below the root also print the scheme of their repository's address, and their scripts are in the companion object. The new library `e` is at `1.0` when the Maven publish plugin chooses its repository, at `1.0-SNAPSHOT` from its script's `afterEvaluate` action, and at `1.0` again in a `whenReady` action after the check; a fourth dry run uploads it beside the root's release, and its test asserts its two lines and the refusal that names `:e`. The tests of `c`, `d` and `e` assert that the refusal names no other library below the root. The comment on `d`, and the class KDoc ([9](#releaseintegrationtestkt)). |

Nothing public changes: `checkUploadWithoutRelease` is `internal`, and `build-publishing.api` stays as it is.

### Stage `lazy-refusal`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt` | `refuseReleasingUpload` looks the two tasks up with `tasks.named(…)`, which creates neither and fails where the Maven publish plugin has no task of the name, and asks the task graph for them with `hasTask(absoluteProjectPath(…))`. It reads the upload's input through `upload.get()`, once the graph is found to hold the upload. The function's KDoc ([6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt` | The new `CREATED`: lines of a library's script that print `<path> created` when Gradle creates the library's `publishMavenPublicationToLocalRepository`, `prepareMavenCentralPublishing` or `enableAutomaticMavenCentralPublishing` ([9](#librarysampleskt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt` | The new test `the check of an upload finds the Maven publish plugin's two tasks by their names` asserts that an evaluated library has `prepareMavenCentralPublishing` and `enableAutomaticMavenCentralPublishing`, the names `refuseReleasingUpload` looks up ([9](#component-set)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt` | The libraries' scripts add `CREATED`, and the new test `a build that does not upload to Maven Central creates neither task of the upload` asserts that the first build creates each library's task of its publication to the directory and neither task of the upload. The class KDoc ([9](#buildfeaturesintegrationtestkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt` | The build of one library takes `ONE_LIBRARY`, a script with `CREATED`, from the companion object, and the new test `an upload without its release does not create the task of the release` asserts that its upload creates `:prepareMavenCentralPublishing` and not `:enableAutomaticMavenCentralPublishing`. The class KDoc ([9](#releaseintegrationtestkt)). |

Nothing public changes.

### Stage `customize-receiver`

| File | Change |
|---|---|
| `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildDsl.kt` | `@Target` takes `AnnotationTarget.TYPE` beside `AnnotationTarget.CLASS`, and the KDoc says that a block marks another type that it hands a script, as in `Action<in @SpartanBuildDsl MavenPom>` ([6.21](#621-build-basesrcmainkotlincomspartanlabsbuildspartanbuilddslkt)). |
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt` | `customize` takes `Action<in @SpartanBuildDsl MavenPom>`, and its KDoc says that none of the settings is in reach inside the block, where Gradle's `licenses { license { } }` adds a licence ([6.10](#610-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpomsettingskt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt` | The first test's `customize` also opens Gradle's `licenses { license { } }` and `developers { developer { } }`, and the second test's blocks add `license` and `developer` inside `customize`. The class KDoc ([9](#settingsblocksintegrationtestkt)). |

The dumps `build-publishing.api` and `build-base.api` stay as they are: the descriptor of `customize` is the same, and a
dump records no annotation's targets.

### Stage `exact-tests`

| File | Change |
|---|---|
| `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt` | `UPLOAD_TASK` and `RELEASE_TASK`, the names of the Maven publish plugin's two tasks that the check of an upload looks up, are `internal` ([6.15](#615-build-publishingsrcmainkotlincomspartanlabsbuildpublishingpublicationkt)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt` | The test of the two tasks is `the Maven publish plugin has the two tasks the check of an upload looks up`, and asserts that an evaluated library has the tasks that `UPLOAD_TASK` and `RELEASE_TASK` name ([9](#component-set)). |
| `build-publishing/src/test/kotlin/com/spartanlabs/testing/gating/build/publishing/SettingsBlocksGatingTest.kt` (new) | One test: the type argument of `customize` carries the marker ([9](#settingsblocksgatingtestkt)). |
| `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/RepositoryFiles.kt` | `catalogVersion` escapes its key in the expression that reads the catalog, so that a dot in the key matches a dot alone ([6.1](#61-test-harnesssrcmainkotlincomspartanlabstestingsupportbuildrepositoryfileskt)). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/RepositoryFilesComponentTest.kt` | The test `a key is read as it is written, also where it holds a dot`: a catalog with `kotlinXlogging` before `kotlin.logging` gives the version of the second ([9](#test-harnesssrctestkotlincomspartanlabstestingcomponentbuildrepositoryfilescomponenttestkt)). |

The dump `build-publishing.api` stays as it is, since it records no internal declaration, and no build script or catalog
changes.

### With the as-built record

When the build is done, its record is written under `docs/plans/1-jvm-build-framework/8-publishing-plugin/` as for the
earlier units, and the earlier documents get dated notes.

| Place | What it says |
|---|---|
| `8-publishing-plugin/final-implementation.md` | What was built, the deviations from this plan, and the verification runs with their times. It also records where the build differs from the wording of the design: a file collection with a default is extended by `from` and replaced by `setFrom` and `=` ([5.11](#511-the-theme-and-the-footer)); Dokka reads at the versions of Kotlin's options ([5.10](#510-the-kotlin-versions-dokka-reads-at)); three settings are required ([5.6](#56-the-required-settings)); and the catalog carries Dokka 2.3.1 ([5.15](#515-dokka-231)). |
| `8-publishing-plugin/consequences.md` | It is brought up to date with the build. It says what this unit does to the repository and what it leaves: the published artifact, the blast radius, the sibling units (its section 4), the follow-ups, the known gaps (its section 8) and the outcome of the plan's assumptions. |
| `architecture.md` of the parent, sections 3, 6.3, 6.5, 7.1, 8.3 and 11 | Seven dated notes, (a) to (f) below. |
| `consequences.md` of the parent, sections 1, 6 and 9 | A dated note under the table of section 1, (g); the line of the unit in section 6, (h); and in the list of known gaps of section 9, a link to `8-publishing-plugin/consequences.md#8-known-gaps`. |
| `research/settings-dsl-shape.md` of the parent, finding F3 | A dated note, (i). |

Each text below goes directly under the passage it corrects, inside its list item where there is one, and the passage
stays. The texts are written when the build is recorded, with that day's date in place of `<date>`.

(a) In `architecture.md`, section 3, after the note under the table of assumptions:

```markdown
> **Corrected <date> (#8 as built):** A3 holds. With the JVM library plugin or the Kotlin plugin alone, applied before
> the publishing plugin or after it, the publication has the same jar, sources jar, API reference, POM and module
> metadata. A4 holds for the publishing plugin's blocks as well, which have an `internal` constructor. A8 is false on
> Dokka 2.3.0 in one case: the API reference of a class that inherits a private property of a type its own library does
> not see fails with a warning about the unresolved type. Dokka 2.3.1 carries the fix of issue 4620 and passes, so the
> framework carries 2.3.1, and `failOnWarning` stays on. See
> [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#3-assumptions), section 3.
```

(b) In `architecture.md`, section 6.3, under the bullet of the settings rules that starts "No collection setting holds a
default", indented four spaces:

```markdown
    > **Corrected <date> (#8 as built):** a collection setting that carries a default follows Gradle. On a file
    > collection, which the theme's style sheets and assets are, `from(…)` adds to the default, and `setFrom(…)` and `=`
    > replace it whole. See [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#511-the-theme-and-the-footer),
    > section 5.11.
```

(c) In `architecture.md`, section 6.5, under the bullet "The API documentation", indented four spaces:

```markdown
    > **Corrected <date> (#8 as built):** Dokka reads the sources at the Kotlin versions the library compiles at, from
    > the options of Kotlin's target, and at Kotlin's own default language version where they name none. The JVM library
    > plugin fills those options from the settings, so in a library that applies it Dokka follows `kotlinLanguageVersion`
    > and `kotlinApiVersion`. See
    > [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#510-the-kotlin-versions-dokka-reads-at), section 5.10.
```

and under the bullet "Four settings blocks attached to `spartanBuild`", indented four spaces:

```markdown
    > **Corrected <date> (#8 as built):** three settings are required and have no default: the repository's address, the
    > POM's description and the footer of the API reference. A missing one fails only the tasks that need it, with a
    > message that names the setting. See
    > [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#56-the-required-settings), section 5.6.
```

(d) In `architecture.md`, section 7.1, under the bullet "`build-publishing` to `build-base`: a call", indented four
spaces:

```markdown
    > **Corrected <date> (#8 as built):** the publishing plugin reads the framework version of `build-base` first, then
    > attaches its blocks. The Kotlin versions come from the options of Kotlin's target and not from `build-base`, for the
    > reason in section 6.5's note. The floor is read by the checks, which arrive with #9.
```

(e) In `architecture.md`, section 8.3, under the paragraph that names Dokka 2.3.0:

```markdown
> **Corrected <date> (#8 as built):** the framework carries Dokka 2.3.1, for the reason in section 3's note on A8.
```

(f) In `architecture.md`, section 11, after the table of open points:

```markdown
> **Settled <date> (#8 as built):** the default branch is `HEAD`, GitHub's own name for whichever branch is the default.
> The footer is required: it has no default. The POM's inception year has no default either, and the POM leaves it out
> while it is unset. Dokka issue 4620 is settled by Dokka 2.3.1 (section 3's note on A8). See
> [`8-publishing-plugin/plan.md`](8-publishing-plugin/plan.md#55-the-four-blocks), section 5.5.
```

(g) In the parent's `consequences.md`, after the table of section 1:

```markdown
> **Corrected <date> (#8 as built):** `build-publishing` brings Dokka 2.3.1 and not 2.3.0, and so does the move of
> MyGameTools in section 3. See [`architecture.md`](architecture.md#3-assumptions), section 3.
```

(h) In the parent's `consequences.md`, section 6, after the lines of unit 5, in the form of the lines of the units
before it:

```markdown
Unit 6 `publishing-plugin`, as built:
[`8-publishing-plugin/consequences.md`](8-publishing-plugin/consequences.md#4-sibling-units), section 4.
```

(i) In `research/settings-dsl-shape.md` of the parent, finding F3, under its second bullet, indented two spaces:

```markdown
  > **Did not hold in the build, <date> (#8 as built):** `from(…)` on a file collection that holds only its convention
  > adds to the convention: Gradle first makes the convention's files the collection's own. `setFrom(…)` and `=` replace
  > them. This also corrects the heading of this finding, the pitfall **Property-semantics differences** and claim 10 of
  > the load-bearing claims. See
  > [`8-publishing-plugin/plan.md`](../8-publishing-plugin/plan.md#511-the-theme-and-the-footer), section 5.11.
```

### 6.1 `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/RepositoryFiles.kt`

The repository's own files for a gating test: the system property that names the repository, its directory, and one
version read from the catalog. The property is set by a module's script on the tasks whose tests read the repository's
files. `repositoryDirectory` throws `IllegalStateException` when the property is missing, and `catalogVersion` throws
`NoSuchElementException` for a missing line, `IllegalArgumentException` for more than one and `IOException` for an
unreadable file. A test that cannot read its input fails, so these are exceptions and not a `Result`. `catalogVersion`
escapes its key, so that a dot in it matches a dot alone.

```kotlin
package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The system property that names the root directory of the repository whose tests run. The build script of a module
 * sets it on the tasks whose tests read the repository's files; no other task has it.
 */
public const val REPOSITORY_PROPERTY: String = "buildframework.repository.dir"

/**
 * The root directory of the repository whose tests run, from [REPOSITORY_PROPERTY].
 *
 * @throws IllegalStateException if the property is not set, because the test runs in a task that does not get it.
 */
public val repositoryDirectory: File
    get() = File(
        checkNotNull(System.getProperty(REPOSITORY_PROPERTY)) {
            "System property $REPOSITORY_PROPERTY is not set; run the test through the gatingTest or test task of " +
                "its module"
        },
    )

/**
 * A version of the published catalog, `gradle/libs.versions.toml`, read from its line `<key> = "<version>"`.
 *
 * @param key the version's key, as the file writes it.
 * @param repository the root directory of the repository; [repositoryDirectory] by default.
 * @return the version the file holds under the key.
 * @throws NoSuchElementException if the file has no such line.
 * @throws IllegalArgumentException if it has more than one.
 * @throws java.io.IOException if the file cannot be read.
 */
public fun catalogVersion(key: String, repository: File = repositoryDirectory): String =
    // (?m) lets ^ match at the start of each line.
    //language=RegExp
    Regex("""(?m)^${Regex.escape(key)} = "([^"]+)"""")
        .findAll(repository.resolve("gradle/libs.versions.toml").readText())
        .single().groupValues[1]
```

### 6.2 `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/InMemoryProjects.kt`

An in-memory project with plugins applied by id, in the order given, for a component test. A plugin that the class path
does not hold fails with Gradle's `UnknownPluginException`: it is a mistake in the test.

```kotlin
package com.spartanlabs.testing.support.build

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
 * An in-memory project, the root of a build of its own, with plugins applied by id in the order given. The plugins come
 * from the test's class path.
 *
 * The test JVM must not bind slf4j to logback: Gradle's own logger is what an in-memory project needs there.
 *
 * @param directory a directory of the test's own. The project's directory is `project` in it, with any files the test
 *   put there first, and the Gradle user home is `home`, so the machine's own is never read.
 * @param plugins the plugins' ids.
 * @return the project, not evaluated.
 * @throws org.gradle.api.plugins.UnknownPluginException if the class path holds no plugin of an id.
 */
public fun inMemoryProject(directory: File, vararg plugins: String): Project =
    ProjectBuilder.builder()
        .withProjectDir(directory.resolve("project").apply(File::mkdirs))
        .withGradleUserHomeDir(directory.resolve("home"))
        .build()
        .also { project -> plugins.forEach(project.pluginManager::apply) }
```

### 6.3 `settings.gradle.kts`

```diff
--- a/settings.gradle.kts
+++ b/settings.gradle.kts
@@ -23,5 +23,6 @@
 // Each module is a project of this build; the unit that adds a module adds its include here.
 include("build-base")
 include("build-jvm-library")
+include("build-publishing")
 include("test-harness")
 
```

### 6.4 `gradle/libs.versions.toml`

The only line of the build that names Dokka's version ([5.15](#515-dokka-231)).

```diff
--- a/gradle/libs.versions.toml
+++ b/gradle/libs.versions.toml
@@ -4,7 +4,7 @@
 
 [versions]
 kotlin = "2.5.0"
-dokka = "2.3.0"
+dokka = "2.3.1"
 detekt = "2.0.0-alpha.7"
 binary-compatibility-validator = "0.18.2"
 vanniktech-maven-publish = "0.37.0"
```

### 6.5 `build.gradle.kts`

```diff
--- a/build.gradle.kts
+++ b/build.gradle.kts
@@ -15,6 +15,7 @@
 dependencies {
     dokka(project(":build-base"))
     dokka(project(":build-jvm-library"))
+    dokka(project(":build-publishing"))
 }
 
 dokka {
```

### 6.6 `build-publishing/build.gradle.kts`

The whole script, in regions: the plugin and its publication, the base plugin and the carried plugins, the generated
`BuildVersions` in the module's own package, the declared sets with the plugins of the samples, the test JVM's
environment, and the files the gating tests read. `build-base` is an `api` dependency, for the reason in
[5.1](#51-the-module-and-its-build-script).

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.GenerateBuildVersions
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.marker
//endregion

// The publishing plugin: a Kotlin/JVM library's publication to Maven Central and its API reference, on the base plugin.

plugins {
    id("buildframework.plugin-module")
    id("buildframework.test-sets")
    id("buildframework.nested-build-tests")
    id("buildframework.publication")
}

//region the plugin and its publication
gradlePlugin {
    plugins.register("buildPublishing") {
        id = "io.github.spartanlaboratories.build.publishing"
        implementationClass = "com.spartanlabs.build.publishing.BuildPublishingPlugin"
    }
}

mavenPublishing {
    pom {
        name = "build-publishing"
        description = "The publishing plugin of the Spartan Laboratories build framework: a Kotlin/JVM library's signed " +
            "publication to Maven Central, with its POM, its sources and its API reference."
    }
}
//endregion

//region the base plugin and the carried plugins
dependencies {
    // In compile scope: a convention plugin of a library's own build compiles `spartanBuild { }` against its types.
    api(project(":build-base"))
    // Carried: a library that applies this plugin gets both at these versions. The second marker's module declares the
    // plugin's base id as well, com.vanniktech.maven.publish.base, which is the one this plugin applies.
    implementation(libs.plugins.dokka.marker())
    implementation(libs.plugins.vanniktech.maven.publish.marker())
    // Not carried: the plugin that brings the Kotlin target brings this one. KotlinVersions alone names its types.
    compileOnly(libs.plugins.kotlin.jvm.marker())
}
//endregion

//region the generated BuildVersions
// The version the plugin compares with the one of the build-base it runs with.
val generateBuildVersions = tasks.register<GenerateBuildVersions>("generateBuildVersions") {
    description = "Writes BuildVersions.kt, the framework's version."
    packageName = "com.spartanlabs.build.publishing"
    constants.put("FRAMEWORK", version.toString())
    outputDirectory = layout.buildDirectory.dir("generated/buildVersions/kotlin")
}

kotlin {
    sourceSets.named("main") { kotlin.srcDir(generateBuildVersions.flatMap { it.outputDirectory }) }
}
//endregion

//region tests
testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION) }

// The two plugins that make a module a Kotlin/JVM library, for the tests. The module does not bring them: a library
// applies one of them itself. The component tests apply them in memory. The sample builds of the integration tests take
// every plugin from this module's class path, so the two join the plugin under test there.
val samplePlugins = configurations.dependencyScope("samplePlugins")
val samplePluginsClasspath = configurations.resolvable("samplePluginsClasspath") {
    extendsFrom(samplePlugins.get())
    attributes { attribute(Usage.USAGE_ATTRIBUTE, objects.named(Usage.JAVA_RUNTIME)) }
}
configurations.testImplementation { extendsFrom(samplePlugins.get()) }
tasks.pluginUnderTestMetadata { pluginClasspath.from(samplePluginsClasspath) }

dependencies {
    "samplePlugins"(libs.plugins.kotlin.jvm.marker())
    "samplePlugins"(project(":build-jvm-library"))
    testImplementation(project(":test-harness"))
    // Dokka's plugin calls Gradle's Kotlin DSL. Every build has it on its class path; a component test's JVM does not.
    testRuntimeOnly(gradleKotlinDsl())
}
//endregion

//region the test JVM's environment
// No ORG_GRADLE_PROJECT_* variable reaches a test JVM: a Gradle property set that way reaches every in-memory project,
// where this plugin would take a release job's signing key from it. The variables are removed at execution, so the
// environment is no configuration-cache input. The canary, planted just before, must not survive, and the marker, set
// just after, shows that this ran; TestEnvironmentGatingTest reads both.
tasks.withType<Test>().configureEach {
    doFirst {
        val test = this as Test
        test.environment("ORG_GRADLE_PROJECT_publishingCanary", "planted")
        test.setEnvironment(test.environment.filterKeys { !it.startsWith("ORG_GRADLE_PROJECT_") })
        test.environment("BUILDFRAMEWORK_TEST_ENVIRONMENT", "filtered")
    }
}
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

### 6.7 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt`

The plugin. `apply` returns nothing. Its one expected failure, a `build-base` of another version, is unwrapped from
`checkFrameworkVersion(…)` by `getOrThrow()` at its first statement. The functions it calls return nothing and have no
failure of their own: the failures of the values are raised later, where the providers read them. The action after the
script fails with the `InvalidUserDataException` of `requireSupportedModule()` or of `addPublication()`. A programmer
error, such as a project without the extension `spartanBuild`, throws Gradle's `UnknownDomainObjectException`; `apply`
makes none happen, since it applies the base plugin just before. The class carries
`@OptIn(ExperimentalSpartanBuildApi::class)` for the version of `build-base`, and offers nothing to other plugins. It
logs one event at info level ([7](#7-logging-events)). Gradle gives it `BuildFeatures` through its `@Inject`
constructor, for whether isolated projects are on.

```kotlin
package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.SpartanBuildExtension
import com.spartanlabs.build.SpartanBuildFramework
//endregion

//region 2. Intended Function
import org.gradle.api.Plugin
import org.gradle.api.Project
import org.gradle.api.configuration.BuildFeatures
import org.gradle.api.plugins.ExtensionAware
//endregion

//region 3. Utility / Catch-all
// 3.2 javax
import javax.inject.Inject
//endregion

/**
 * The publishing plugin, `io.github.spartanlaboratories.build.publishing`: publishes a Kotlin/JVM library to Maven
 * Central, with its sources and its API reference. It applies the base plugin, Dokka and
 * `com.vanniktech.maven.publish.base`, adds the blocks `repository`, `pom`, `apiDocs` and `checks` to `spartanBuild`,
 * fills the POM and the API reference from them, signs every publication, and makes `check` generate the POM and the
 * API reference.
 *
 * It reads no setting while it is applied, and the Kotlin plugin may come before it or after it. A value that a script
 * sets on Dokka or on a publication's POM itself wins. The publication `maven` is the plugin's, and a script chooses
 * its jars with `mavenPublishing { configure(…) }`.
 *
 * A module that is not a Kotlin/JVM library, and one whose script makes a publication `maven` in another way, fails
 * with an `InvalidUserDataException` once its script has run. Beside a `build-base` of another framework version the
 * plugin fails when it is applied, with an `InvalidUserDataException` that names both versions. A build whose upload to
 * Maven Central could release the library without its own `publishAndReleaseToMavenCentral` fails with one before any
 * task runs.
 *
 * @param features Gradle's build features; the plugin reads whether isolated projects are on.
 */
// For the version of build-base.
@OptIn(ExperimentalSpartanBuildApi::class)
internal class BuildPublishingPlugin @Inject constructor(private val features: BuildFeatures) : Plugin<Project> {
    override fun apply(target: Project) {
        // Comes first: a build-base of another version may lack what the rest of this class calls.
        checkFrameworkVersion(SpartanBuildFramework.version).getOrThrow()

        APPLIED_PLUGINS.forEach(target.pluginManager::apply)
        val settings = target.extensions.getByType(SpartanBuildExtension::class.java)
        val blocks = (settings as ExtensionAware).extensions
        val repository = blocks.create("repository", RepositorySettings::class.java)
        val pom = blocks.create("pom", PomSettings::class.java, target.mavenPublications)
        val apiDocs = blocks.create("apiDocs", ApiDocsSettings::class.java)
        blocks.create("checks", ChecksSettings::class.java)
        repository.defaultBranch.convention(DEFAULT_BRANCH)

        target.configurePublication(pom, repository, features.isolatedProjects.active)
        target.configureApiDocs(apiDocs)
        // One action, whose first step stops the others: Gradle runs each action even when an earlier one has failed,
        // and a module of another kind is to fail with one error.
        target.afterEvaluate { project ->
            project.requireSupportedModule()
            project.addPublication()
            // These two ask whether a setting has a value. Gradle runs an action added here after every one the script
            // has added, so a value set there counts too.
            project.afterEvaluate {
                it.linkSources(repository)
                it.nameOrganization(pom.organization)
            }
        }
        target.logger.info("spartanBuild: publishing plugin {} applied in {}", BuildVersions.FRAMEWORK, target.path)
    }

    private companion object {
        /** The ids of the plugins a library gets from this one. */
        val APPLIED_PLUGINS = listOf(
            "io.github.spartanlaboratories.build.base",
            "org.jetbrains.dokka",
            "com.vanniktech.maven.publish.base",
        )

        /** GitHub shows the default branch of a repository under this name, whatever the branch's own. */
        const val DEFAULT_BRANCH = "HEAD"
    }
}
```

### 6.8 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/FrameworkVersion.kt`

The version check as a pure function of two strings. It returns `Result.success(Unit)` for equal versions and
`Result.failure(InvalidUserDataException)` with the message of [5.2](#52-the-version-check) otherwise. It never throws,
and `apply` unwraps it.

```kotlin
package com.spartanlabs.build.publishing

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
                "build-publishing $own cannot run with build-base $buildBase: the plugins of the build framework " +
                    "work together at one version only. Apply every one of them at the same version.",
            ),
        )
    }
```

### 6.9 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt`

The block `repository`: the address and the branch the source links lead to.

```kotlin
package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import org.gradle.api.provider.Property
//endregion

/**
 * The settings of the repository a library's source is in. The POM's address, its SCM entries and the source links of
 * the API reference follow from them.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class RepositorySettings internal constructor() {
    /**
     * The repository's address on GitHub, `https://github.com/<owner>/<repository>`. Required: without it, or with an
     * address of another form, the POM is not generated, and the failure names this setting. The API reference then has
     * no links to the source.
     */
    public abstract val url: Property<String>

    /**
     * What the source links of the API reference lead to: a branch, a tag or a commit. Default: `HEAD`, which GitHub
     * answers with the repository's default branch, whatever its name; GitHub does not document it.
     *
     * A branch moves on. The links of a released version then lead to the branch's present state, where a line may have
     * moved and a file may be gone.
     */
    public abstract val defaultBranch: Property<String>
}
```

### 6.10 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/PomSettings.kt`

The block `pom` and its three nested blocks. `customize` is the one member with logic: it configures the POM of each
Maven publication of the module, the ones added later included. The type argument of its `Action` carries the marker
([5.5](#55-the-four-blocks)).

```kotlin
package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import org.gradle.api.Action
import org.gradle.api.NamedDomainObjectCollection
import org.gradle.api.provider.Property
import org.gradle.api.publish.maven.MavenPom
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.tasks.Nested
//endregion

//region 3. Utility / Catch-all
// 3.2 javax
import javax.inject.Inject
//endregion

/**
 * The settings of the POM a library is published with. They apply to every Maven publication of the module.
 *
 * Not for subclassing: Gradle creates the instance.
 */
@SpartanBuildDsl
public abstract class PomSettings @Inject internal constructor(
    private val publications: NamedDomainObjectCollection<MavenPublication>,
) {
    /** The library's name. Default: the name of the Gradle project. */
    public abstract val name: Property<String>

    /**
     * What the library does, in a sentence. Required: without it the POM is not generated, and the failure names this
     * setting.
     */
    public abstract val description: Property<String>

    /** The year the library was begun, for example `"2026"`. No default: unset, the POM states none. */
    public abstract val inceptionYear: Property<String>

    /** The licence the library is published under. */
    @get:Nested
    public abstract val license: LicenseSettings

    /**
     * Configures [license].
     *
     * @param action configures the licence's settings; it runs at once.
     */
    public fun license(action: Action<in LicenseSettings>) {
        action.execute(license)
    }

    /** The library's developer. */
    @get:Nested
    public abstract val developer: DeveloperSettings

    /**
     * Configures [developer].
     *
     * @param action configures the developer's settings; it runs at once.
     */
    public fun developer(action: Action<in DeveloperSettings>) {
        action.execute(developer)
    }

    /** The organization behind the library. */
    @get:Nested
    public abstract val organization: OrganizationSettings

    /**
     * Configures [organization].
     *
     * @param action configures the organization's settings; it runs at once.
     */
    public fun organization(action: Action<in OrganizationSettings>) {
        action.execute(organization)
    }

    /**
     * Configures what the other settings do not cover, such as the issue tracker or a second developer, on Gradle's own
     * model of the POM.
     *
     * A value set here wins over the setting's. A licence or a developer added here comes beside the one of [license]
     * or [developer], not in its place. In a script none of these settings is in reach inside the block: `license { }`
     * there does not compile, and Gradle's `licenses { license { } }` adds a licence.
     *
     * @param action configures the POM of each Maven publication of the module, the ones added later included.
     */
    public fun customize(action: Action<in @SpartanBuildDsl MavenPom>) {
        publications.configureEach { publication -> publication.pom(action) }
    }
}

/**
 * The licence a library is published under. A library with another licence sets both values.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class LicenseSettings internal constructor() {
    /** The licence's name, best its SPDX identifier. Default: `Apache-2.0`. */
    public abstract val name: Property<String>

    /**
     * The address of the licence's text. Default: the Apache License's while [name] is the default. With another name
     * it is required, and the POM is not generated without it.
     */
    public abstract val url: Property<String>
}

/**
 * The developer a library names.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class DeveloperSettings internal constructor() {
    /** The developer's account on GitHub. Default: `SpaSinghOut`. */
    public abstract val id: Property<String>

    /**
     * The developer's name. Default: `Spartak Singh` while [id] is the default. With another id it is required, and the
     * POM is not generated without it.
     */
    public abstract val name: Property<String>

    /** The developer's address. Default: the GitHub page of [id]. */
    public abstract val url: Property<String>
}

/**
 * The organization behind a library. It has no default: while neither value is set, the POM names no organization.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class OrganizationSettings internal constructor() {
    /** The organization's name. No default. */
    public abstract val name: Property<String>

    /** The organization's address. No default. */
    public abstract val url: Property<String>
}
```

### 6.11 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocsSettings.kt`

The block `apiDocs`: the theme's two file collections and the footer.

```kotlin
package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

//region 2. Intended Function
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.provider.Property
//endregion

/**
 * The settings of the look of a library's API reference, which is also its javadoc jar.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class ApiDocsSettings internal constructor() {
    /**
     * The style sheets added to every page, in their order. Default: the `.css` files in `docs/dokka/styles` of the
     * settings directory, by name, and none when the folder is missing.
     *
     * `from` adds to the default; `setFrom` and an assignment replace it.
     */
    public abstract val styleSheets: ConfigurableFileCollection

    /**
     * The files the style sheets refer to, such as the logo, copied to the pages' `images` folder. Default: the files
     * in `docs/brand` of the settings directory, and none when the folder is missing.
     *
     * `from` adds to the default; `setFrom` and an assignment replace it.
     */
    public abstract val assets: ConfigurableFileCollection

    /**
     * The text at the foot of every page. It may hold HTML, for example `&copy; 2026 Spartan Laboratories`. Required:
     * without it the API reference is not generated, and the failure names this setting.
     */
    public abstract val footer: Property<String>
}
```

### 6.12 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ChecksSettings.kt`

The block `checks`, a shell that [#9][i9] fills.

```kotlin
package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

/**
 * The settings of the checks of a library's published output. There are none yet.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class ChecksSettings internal constructor()
```

### 6.13 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RequiredSetting.kt`

The failure of a build that needs a setting no script has set. `missingSetting` returns the exception and does not throw
it. `required` returns a provider that throws it when it is read, which is Gradle's boundary: the exception reaches the
task that reads the value.

```kotlin
package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.provider.Provider
//endregion

/**
 * The failure of a build that needs a setting no script has set.
 *
 * @param setting the setting's path in `spartanBuild`, such as `pom.description`.
 * @param takes what the setting takes.
 * @return the exception, whose message holds both.
 */
internal fun missingSetting(setting: String, takes: String): InvalidUserDataException =
    InvalidUserDataException("spartanBuild.$setting has no value. It takes $takes.")

/**
 * A setting's value, which fails with an [InvalidUserDataException] when it is read and no script has set it.
 *
 * @param value the setting.
 * @param setting the setting's path in `spartanBuild`, such as `pom.description`.
 * @param takes what the setting takes, for the failure's message.
 * @return the value.
 */
internal fun <T : Any> Project.required(value: Provider<T>, setting: String, takes: String): Provider<T> =
    value.orElse(provider { throw missingSetting(setting, takes) })
```

### 6.14 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt`

A repository's address and the addresses that follow from it. `of` returns a `Result`, since an address of another form
is an expected failure; the POM's provider unwraps it with `getOrThrow()`, and `linkSources` with `getOrNull()`. The
form is the one of [5.6](#56-the-required-settings).

```kotlin
package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.net.URLEncoder
//endregion

/** A repository on GitHub, with the addresses a library's publication states. */
internal class GitHubRepository private constructor(
    /** The address of the repository's page, without a slash at its end. */
    val url: String,
) {
    private val path = url.removePrefix(GITHUB)

    /** The POM's `scm.connection`: reads the repository without an account. */
    val connection = "scm:git:$url.git"

    /** The POM's `scm.developerConnection`: writes to the repository. */
    val developerConnection = "scm:git:ssh://git@github.com/$path.git"

    /**
     * The address of a file or folder on GitHub.
     *
     * @param branch a branch, a tag or a commit, or `HEAD` for the default branch.
     * @param file the path from the repository's root, with `/` between its parts.
     * @return the address, with what a URL does not take escaped.
     */
    fun source(branch: String, file: String): URI {
        val address = URI("https", "github.com", "/$path/blob/$branch/$file", null).toString()
        // The constructor leaves a letter outside ASCII as it is. toASCIIString() would first compose an accent with
        // its letter, and to git that is another path.
        return URI(address.replace(OUTSIDE_ASCII) { URLEncoder.encode(it.value, Charsets.UTF_8) })
    }

    internal companion object {
        private const val GITHUB = "https://github.com/"

        // An owner's name holds letters, digits and hyphens, and starts with a letter or a digit; a repository's name
        // also holds dots and underscores.
        private val ADDRESS = Regex("""https://github\.com/[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9._-]+""")

        // GitHub gives no repository these names. A URL reads them as steps of its path, so an address that ends in
        // one is that of another page.
        private val DOT_SEGMENTS = setOf(".", "..")

        private val OUTSIDE_ASCII = Regex("""[^\p{ASCII}]+""")

        /**
         * Reads the value of `spartanBuild.repository.url`.
         *
         * @param value the setting's value.
         * @return the repository, or a failure holding an [InvalidUserDataException] when [value] is not the address of
         *   a repository's page.
         */
        fun of(value: String): Result<GitHubRepository> =
            if (ADDRESS.matches(value) && !value.endsWith(".git") && value.substringAfterLast('/') !in DOT_SEGMENTS) {
                Result.success(GitHubRepository(value))
            } else {
                Result.failure(
                    InvalidUserDataException(
                        "spartanBuild.repository.url is not the address of a GitHub repository: '$value'. It takes " +
                            "'https://github.com/<owner>/<repository>', with nothing after the repository's name.",
                    ),
                )
            }
    }
}
```

### 6.15 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt`

The publication and the POM, in three functions that return nothing, and the check of an upload without its release,
which returns a `Result`. `configurePublication` is for the time the plugin is applied, `addPublication` and
`nameOrganization` are for a module whose script has run. What a missing or malformed value fails is raised by the
providers when a task reads the POM. `addPublication` throws an `InvalidUserDataException` beside a publication `maven`
that the script has made itself; `apply` does not catch it, so Gradle shows its message. `configurePublication` gives
`publishToMavenCentral` both of its arguments, so that no Gradle property chooses them
([5.3](#53-the-plugins-it-applies)), and adds to the task graph's `whenReady` the refusal of an upload that could be
released, which throws an `InvalidUserDataException` before any task runs ([5.7](#57-the-publication)). The refusal
reads the upload's version, the address of the repository `mavenCentral` and the task graph, and
`checkUploadWithoutRelease` decides from those values alone, so that its deterministic tests hold the whole rule. It
looks the Maven publish plugin's two tasks up with `named` and asks the task graph for them by their paths, which
`absoluteProjectPath` gives also in the root project: `:prepareMavenCentralPublishing` there, where the project's path
joined to the name by a colon would give `::prepareMavenCentralPublishing`, which no task has. So a build creates
neither task where it does not run it. The two names are the file's `internal` constants `UPLOAD_TASK` and
`RELEASE_TASK`, which the component test reads.

```kotlin
package com.spartanlabs.build.publishing

//region 2. Intended Function
import com.vanniktech.maven.publish.DeploymentValidation
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.InvalidUserDataException
import org.gradle.api.NamedDomainObjectCollection
import org.gradle.api.Project
import org.gradle.api.artifacts.repositories.MavenArtifactRepository
import org.gradle.api.execution.TaskExecutionGraph
import org.gradle.api.provider.Provider
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPom
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.tasks.GenerateMavenPom
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

private const val LICENSE = "Apache-2.0"
private const val LICENSE_URL = "https://www.apache.org/licenses/LICENSE-2.0.txt"
private const val DEVELOPER = "SpaSinghOut"
private const val DEVELOPER_NAME = "Spartak Singh"

/** The name the Maven publish plugin gives the library's publication. */
private const val PUBLICATION = "maven"

/** The Maven publish plugin's task that adds a module to the build's upload to Maven Central. */
internal const val UPLOAD_TASK = "prepareMavenCentralPublishing"

/** The input of [UPLOAD_TASK] that holds the version the module is uploaded at. */
private const val UPLOAD_VERSION = "version"

/** The Maven publish plugin's task that makes the build's upload to Maven Central a release. */
internal const val RELEASE_TASK = "enableAutomaticMavenCentralPublishing"

/** The repository the Maven publish plugin uploads to Maven Central through. */
private const val REPOSITORY = "mavenCentral"

/** The module's Maven publications, the ones added later included. */
internal val Project.mavenPublications: NamedDomainObjectCollection<MavenPublication>
    get() = extensions.getByType(PublishingExtension::class.java).publications.withType(MavenPublication::class.java)

/**
 * Makes Maven Central a repository the module publishes to, signs every publication, fills each one's POM from the
 * settings, and makes `check` generate the POMs. What a script sets on a POM itself wins. An upload to Maven Central
 * does not release the library; `publishAndReleaseToMavenCentral` does, and waits until Central has validated it. A
 * build that would release the library without that task fails before any of its tasks runs.
 *
 * @param settings the block `pom`; it gets its defaults here.
 * @param repository the block `repository`.
 * @param isolatedProjects whether Gradle's isolated projects are on.
 */
internal fun Project.configurePublication(
    settings: PomSettings,
    repository: RepositorySettings,
    isolatedProjects: Provider<Boolean>,
) {
    setDefaults(settings)
    with(extensions.getByType(MavenPublishBaseExtension::class.java)) {
        // Both arguments are given, so that no Gradle property of the Maven publish plugin chooses them.
        publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)
        signAllPublications()
    }
    gradle.taskGraph.whenReady { refuseReleasingUpload(it, isolatedProjects.get()) }
    val source = required(repository.url, "repository.url", "'https://github.com/<owner>/<repository>'")
        .map { GitHubRepository.of(it).getOrThrow() }
    mavenPublications.configureEach { publication -> publication.pom { describe(it, settings, source) } }
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        tasks.named("check") { check -> check.dependsOn(tasks.withType(GenerateMavenPom::class.java)) }
    }
}

/**
 * Fails the build where its upload to Maven Central could release the library without the library's own release. The
 * Maven publish plugin uploads the modules of a build as one deployment, which a release of any of them releases. The
 * module's two tasks for that upload are looked up by name, which fails where the Maven publish plugin has no task of
 * that name, and are found in the task graph by path: a task that the build does not run is not created.
 *
 * @param graph the build's tasks, before any of them runs.
 * @param isolatedProjects whether Gradle's isolated projects are on.
 * @throws InvalidUserDataException where [checkUploadWithoutRelease] fails.
 */
private fun Project.refuseReleasingUpload(graph: TaskExecutionGraph, isolatedProjects: Boolean) {
    val upload = tasks.named(UPLOAD_TASK)
    val ownRelease = tasks.named(RELEASE_TASK)
    if (!graph.hasTask(absoluteProjectPath(upload.name)) || graph.hasTask(absoluteProjectPath(ownRelease.name))) return
    val repository = extensions.getByType(PublishingExtension::class.java).repositories.findByName(REPOSITORY)
    checkUploadWithoutRelease(
        module = displayName.replaceFirstChar(Char::uppercaseChar),
        // The version the Maven publish plugin goes by, which can differ from the publication's own.
        version = upload.get().inputs.properties[UPLOAD_VERSION]?.toString(),
        repository = (repository as? MavenArtifactRepository)?.url,
        // With isolated projects a module may look at its own tasks alone.
        release = if (isolatedProjects) null else graph.allTasks.firstOrNull { it.name == RELEASE_TASK }?.toString(),
        // The names of the child projects are not their state, so isolated projects allow them.
        othersHidden = isolatedProjects && (depth > 0 || childProjects.isNotEmpty()),
    ).getOrThrow()
}

/**
 * Checks an upload of a module to Maven Central in a build that does not release the module. The upload stays out of
 * the build's deployment only where its version is a snapshot and its repository is not a directory on this machine:
 * the Maven publish plugin chooses that repository by the project's version before the `afterEvaluate` actions of the
 * module's script run, and a version set after that changes the upload's version and not its repository. Any other
 * upload fails beside another module's release, which releases the whole deployment, and where the tasks of the build's
 * other projects are hidden from the module.
 *
 * @param module the module, as the failure names it.
 * @param version the version the upload is given; `null`, where it has none, counts as a release version.
 * @param repository the address of the module's repository `mavenCentral`; `null`, where it has none, counts as a
 *   directory on this machine.
 * @param release the task of another module that releases the build's upload, or `null` where none is seen.
 * @param othersHidden whether the build has other projects whose tasks the module cannot see.
 * @return a failure with an [InvalidUserDataException] where the upload could release the module.
 */
internal fun checkUploadWithoutRelease(
    module: String,
    version: String?,
    repository: URI?,
    release: String?,
    othersHidden: Boolean,
): Result<Unit> {
    val outside = version?.endsWith("-SNAPSHOT") == true && repository != null && repository.scheme != "file"
    return when {
        outside -> Result.success(Unit)
        release != null -> Result.failure(
            InvalidUserDataException(
                "$module would be released to Maven Central: the build uploads its modules as one deployment, and " +
                    "$release releases all of it. Release this module as well, with its " +
                    "publishAndReleaseToMavenCentral, or upload it in a build that releases nothing.",
            ),
        )
        othersHidden -> Result.failure(
            InvalidUserDataException(
                "$module is uploaded to Maven Central without its release, and with Gradle's isolated projects the " +
                    "plugin cannot see whether another module releases the build's upload. Release this module with " +
                    "its publishAndReleaseToMavenCentral, or upload it with isolated projects off.",
            ),
        )
        else -> Result.success(Unit)
    }
}

private fun Project.setDefaults(settings: PomSettings) {
    settings.name.convention(name)
    with(settings.license) {
        name.convention(LICENSE)
        // The default address is that of the default licence alone: with another licence it would be a false statement.
        url.convention(name.map { if (it == LICENSE) LICENSE_URL else null })
    }
    with(settings.developer) {
        id.convention(DEVELOPER)
        name.convention(id.map { if (it == DEVELOPER) DEVELOPER_NAME else null })
        url.convention(id.map { "https://github.com/$it" })
    }
}

private fun Project.describe(pom: MavenPom, settings: PomSettings, source: Provider<GitHubRepository>) {
    pom.name.convention(settings.name)
    pom.description
        .convention(required(settings.description, "pom.description", "what the library does, in a sentence"))
    pom.url.convention(source.map { it.url })
    pom.inceptionYear.convention(settings.inceptionYear)
    pom.licenses { licenses ->
        licenses.license {
            it.name.convention(settings.license.name)
            it.url.convention(required(settings.license.url, "pom.license.url", "the address of the licence's text"))
            // Maven's word for a library that may be downloaded from a Maven repository.
            it.distribution.convention("repo")
        }
    }
    pom.developers { developers ->
        developers.developer {
            it.id.convention(settings.developer.id)
            it.name.convention(required(settings.developer.name, "pom.developer.name", "the developer's name"))
            it.url.convention(settings.developer.url)
        }
    }
    pom.scm { scm ->
        scm.url.convention(source.map { it.url })
        scm.connection.convention(source.map { it.connection })
        scm.developerConnection.convention(source.map { it.developerConnection })
    }
}

/**
 * Names the organization in every POM when it has a name or an address. It is for a module whose script has run:
 * Gradle writes the element once it is configured, also without a value.
 *
 * @param settings the block `pom.organization`.
 */
internal fun Project.nameOrganization(settings: OrganizationSettings) {
    if (!settings.name.isPresent && !settings.url.isPresent) return
    mavenPublications.configureEach { publication ->
        publication.pom.organization {
            it.name.convention(settings.name)
            it.url.convention(settings.url)
        }
    }
}

/**
 * Creates the library's publication, `maven`: the jar, the sources jar, and the API reference as the javadoc jar. It is
 * for a module whose script has run. Where the script has chosen the jars itself, with
 * `mavenPublishing { configure(…) }`, the publication stays as that call has made it.
 *
 * @throws InvalidUserDataException when the module has a publication named `maven` that no such call has made.
 */
internal fun Project.addPublication() {
    // Also true after the script's call of `configure`. The detection below then does nothing; a publication of this
    // name that was made in another way makes it fail.
    val taken = PUBLICATION in extensions.getByType(PublishingExtension::class.java).publications.names
    try {
        extensions.getByType(MavenPublishBaseExtension::class.java)
            .configureBasedOnAppliedPlugins(JavadocJar.Dokka(API_REFERENCE_TASK), SourcesJar.Sources())
    } catch (failure: InvalidUserDataException) {
        if (!taken) throw failure
        throw InvalidUserDataException(
            "io.github.spartanlaboratories.build.publishing creates the library's publication '$PUBLICATION', and " +
                "the module already has one of that name. Remove that one. To choose the jars the library publishes, " +
                "call `mavenPublishing { configure(KotlinJvm(javadocJar, sourcesJar)) }`.",
            failure,
        )
    }
}
```

### 6.16 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/KotlinVersions.kt`

The versions Dokka reads at, as two providers over the options of Kotlin's target. The class is created only once the
Kotlin JVM plugin is applied, so `getByType` finds the extension.

```kotlin
package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

/**
 * The Kotlin versions a module compiles at, each as `"major.minor"`, read from the options of its Kotlin target, where
 * the JVM library plugin puts the settings `kotlinLanguageVersion` and `kotlinApiVersion` and a script may put its own.
 *
 * @param project a project with the Kotlin JVM plugin.
 */
// A class of its own: the module compiles against the Kotlin Gradle plugin, and runs without it in a build that has
// none.
internal class KotlinVersions(project: Project) {
    private val options = project.extensions.getByType(KotlinJvmProjectExtension::class.java).target.compilerOptions

    /** The language version: the one the options name, or the Kotlin plugin's own default. */
    val language: Provider<String> = options.languageVersion.orElse(KotlinVersion.DEFAULT).map { it.version }

    /** The API version the options name; absent when they name none. */
    val api: Provider<String> = options.apiVersion.map { it.version }
}
```

### 6.17 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt`

Dokka's conventions, the check of the footer and the source links. `linkSources` is for a module whose script has run.

```kotlin
package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.file.Directory
import org.gradle.api.file.FileSystemLocation
import org.gradle.api.provider.Provider
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.jetbrains.dokka.gradle.tasks.DokkaGenerateTask
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/** The task that generates the API reference, which is also the content of the javadoc jar. */
internal const val API_REFERENCE_TASK = "dokkaGeneratePublicationHtml"

/**
 * Hands the look of the API reference to Dokka, makes Dokka fail on a warning and report undocumented declarations, has
 * it read the sources at the Kotlin versions the library compiles at, and makes `check` generate the reference. What a
 * script sets on Dokka itself wins.
 *
 * @param settings the block `apiDocs`; it gets its defaults here.
 */
internal fun Project.configureApiDocs(settings: ApiDocsSettings) {
    val root = layout.settingsDirectory
    settings.styleSheets.convention(filesIn(root.dir("docs/dokka/styles"), "*.css"))
    settings.assets.convention(filesIn(root.dir("docs/brand"), "*"))

    val dokka = extensions.getByType(DokkaExtension::class.java)
    dokka.dokkaPublications.configureEach { it.failOnWarning.convention(true) }
    // Dokka's tasks keep this container in the configuration cache together with this action, so the action may hold
    // the settings but not the project.
    dokka.pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).configureEach {
        it.customStyleSheets.from(settings.styleSheets)
        it.customAssets.from(settings.assets)
        it.footerMessage.convention(settings.footer)
    }
    // Checked when the pages are generated, so a build that generates none does not need a footer.
    tasks.withType(DokkaGenerateTask::class.java).configureEach { task ->
        task.doFirst { requireFooter(it as DokkaGenerateTask) }
    }
    dokka.dokkaSourceSets.configureEach { it.reportUndocumented.convention(true) }
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        val versions = KotlinVersions(this)
        dokka.dokkaSourceSets.configureEach { set ->
            set.languageVersion.convention(versions.language)
            set.apiVersion.convention(versions.api)
        }
        tasks.named("check") { check -> check.dependsOn(API_REFERENCE_TASK) }
    }
}

private fun Project.filesIn(folder: Directory, pattern: String): Provider<List<FileSystemLocation>> =
    fileTree(folder) { it.include(pattern) }.elements.map { files -> files.sortedBy { it.asFile.name } }

private fun requireFooter(task: DokkaGenerateTask) {
    val pages = task.generator.pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java)
    if (pages.any { !it.footerMessage.isPresent }) {
        throw missingSetting("apiDocs.footer", "the text at the foot of every page")
    }
}

/**
 * Links every declaration of the API reference to its source on GitHub. It is for a module whose script has run: it
 * reads the repository's address.
 *
 * Without a valid address there are no links, and the POM says what is wrong with the address: a link whose address
 * fails would fail every build that stores the configuration cache. A module whose sources are not in the settings
 * directory, which is taken for the root of the repository, has no links either: their place in the repository is not
 * known.
 *
 * @param repository the block `repository`.
 */
internal fun Project.linkSources(repository: RepositorySettings) {
    val github = repository.url.orNull?.let { GitHubRepository.of(it).getOrNull() } ?: return
    val sources = layout.projectDirectory.dir("src")
    val path = sources.asFile.pathIn(layout.settingsDirectory.asFile) ?: return
    extensions.getByType(DokkaExtension::class.java).dokkaSourceSets.configureEach { set ->
        set.sourceLink { link ->
            link.localDirectory.set(sources)
            link.remoteUrl.set(repository.defaultBranch.map { github.source(it, path) })
        }
    }
}

/**
 * The path of this file from a directory that holds it, with `/` between its names.
 *
 * @param directory the directory the path starts from.
 * @return the path, or null when the directory does not hold the file: the file is beside it, above it, or on another
 *   root, such as another drive.
 */
internal fun File.pathIn(directory: File): String? =
    relativeToOrNull(directory)?.invariantSeparatorsPath?.takeUnless { it == ".." || it.startsWith("../") }
```

### 6.18 `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt`

The check of the module's kind. `requireSupportedModule` throws an `InvalidUserDataException`; `findsKotlinPlugin`
returns a `Boolean` and never throws.

```kotlin
package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

/** The id of the Kotlin plugin of a library this plugin publishes. */
internal const val KOTLIN_JVM_PLUGIN = "org.jetbrains.kotlin.jvm"

/** Kinds of module that also publish, each through a publication of its own form. */
private val OTHER_KINDS =
    listOf("org.jetbrains.kotlin.multiplatform", "java-gradle-plugin", "version-catalog", "java-platform")

/**
 * Checks that the module is a Kotlin/JVM library Dokka can document. It is for a module whose script has run, when the
 * plugins it applies are known.
 *
 * @throws InvalidUserDataException when the module is of another kind or applies no Kotlin/JVM plugin, or when Dokka
 *   cannot see the module's Kotlin plugin.
 */
internal fun Project.requireSupportedModule() {
    val otherKind = OTHER_KINDS.firstOrNull(pluginManager::hasPlugin)
    val reason = when {
        otherKind != null -> "it applies $otherKind"
        !pluginManager.hasPlugin(KOTLIN_JVM_PLUGIN) -> "it does not apply $KOTLIN_JVM_PLUGIN"
        else -> null
    }
    if (reason != null) {
        throw InvalidUserDataException(
            "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, and this module is not " +
                "one: $reason.",
        )
    }
    if (!findsKotlinPlugin(DokkaExtension::class.java.classLoader)) {
        throw InvalidUserDataException(
            "Dokka cannot see the module's Kotlin plugin, so the library's API reference would be empty. In the root " +
                "build script, name the plugins of the build framework with `apply false` beside Dokka.",
        )
    }
}

/**
 * Whether a class loader finds the Kotlin Gradle plugin, whose types Dokka reads a module's source sets through.
 *
 * @param loader the class loader.
 * @return whether it finds the plugin.
 */
internal fun findsKotlinPlugin(loader: ClassLoader): Boolean =
    runCatching { Class.forName("org.jetbrains.kotlin.gradle.plugin.KotlinBasePlugin", false, loader) }.isSuccess
```

### 6.19 `build-publishing/api/build-publishing.api`

The dump of the seven public settings types, written by `./gradlew :build-publishing:apiDump`. No constructor is in it,
since each is `internal`.

```text
public abstract class com/spartanlabs/build/publishing/ApiDocsSettings {
	public abstract fun getAssets ()Lorg/gradle/api/file/ConfigurableFileCollection;
	public abstract fun getFooter ()Lorg/gradle/api/provider/Property;
	public abstract fun getStyleSheets ()Lorg/gradle/api/file/ConfigurableFileCollection;
}

public abstract class com/spartanlabs/build/publishing/ChecksSettings {
}

public abstract class com/spartanlabs/build/publishing/DeveloperSettings {
	public abstract fun getId ()Lorg/gradle/api/provider/Property;
	public abstract fun getName ()Lorg/gradle/api/provider/Property;
	public abstract fun getUrl ()Lorg/gradle/api/provider/Property;
}

public abstract class com/spartanlabs/build/publishing/LicenseSettings {
	public abstract fun getName ()Lorg/gradle/api/provider/Property;
	public abstract fun getUrl ()Lorg/gradle/api/provider/Property;
}

public abstract class com/spartanlabs/build/publishing/OrganizationSettings {
	public abstract fun getName ()Lorg/gradle/api/provider/Property;
	public abstract fun getUrl ()Lorg/gradle/api/provider/Property;
}

public abstract class com/spartanlabs/build/publishing/PomSettings {
	public final fun customize (Lorg/gradle/api/Action;)V
	public final fun developer (Lorg/gradle/api/Action;)V
	public abstract fun getDescription ()Lorg/gradle/api/provider/Property;
	public abstract fun getDeveloper ()Lcom/spartanlabs/build/publishing/DeveloperSettings;
	public abstract fun getInceptionYear ()Lorg/gradle/api/provider/Property;
	public abstract fun getLicense ()Lcom/spartanlabs/build/publishing/LicenseSettings;
	public abstract fun getName ()Lorg/gradle/api/provider/Property;
	public abstract fun getOrganization ()Lcom/spartanlabs/build/publishing/OrganizationSettings;
	public final fun license (Lorg/gradle/api/Action;)V
	public final fun organization (Lorg/gradle/api/Action;)V
}

public abstract class com/spartanlabs/build/publishing/RepositorySettings {
	public abstract fun getDefaultBranch ()Lorg/gradle/api/provider/Property;
	public abstract fun getUrl ()Lorg/gradle/api/provider/Property;
}
```

### 6.20 `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt`

The KDoc of the settings' root says that a block of another plugin of the framework can hold a required setting. It
changes no declaration, so the dump of `build-base` stays as it is, and the class KDoc's list of the settings that are
final once read stays as it is.

````diff
--- a/build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt
+++ b/build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt
@@ -18,11 +18,14 @@
  * }
  * ```
  *
- * Every setting has a default or is optional. The plugins read a setting when a task needs it, so neither the order of
- * the settings in a script nor the order of the plugins matters, with one exception: [javaToolchain],
- * [TestSetsSettings.packageRoot] and [TestSetsSettings.packageSuffix] are final once read. A script that sets one of
- * them after it was read, for example by creating a test set's task, fails. Setting another one late raises no error,
- * and only what reads it afterwards sees the new value.
+ * Every setting here has a default or is optional. Another plugin of the framework can add blocks of its own, which
+ * open beside the ones here, and a setting there can be required: its own documentation says so.
+ *
+ * The plugins read a setting when a task needs it, so neither the order of the settings in a script nor the order of
+ * the plugins matters, with one exception: [javaToolchain], [TestSetsSettings.packageRoot] and
+ * [TestSetsSettings.packageSuffix] are final once read. A script that sets one of them after it was read, for example
+ * by creating a test set's task, fails. Setting another one late raises no error, and only what reads it afterwards
+ * sees the new value.
  *
  * Not for subclassing: Gradle creates the instance, one for each project.
  */
````

### 6.21 `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildDsl.kt`

The marker also targets types, so that a block can put it on a type of Gradle's that it hands a script, as `customize`
does ([5.5](#55-the-four-blocks)). The KDoc says so. A target added takes nothing away from a script or a plugin that
uses the marker, and the dump of `build-base` stays as it is: it records no annotation's targets.

````diff
--- a/build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildDsl.kt
+++ b/build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildDsl.kt
@@ -9,10 +9,14 @@
  *     testSets { javaFloor = 17 } // does not compile: javaFloor is a setting of the outer block
  * }
  * ```
+ *
+ * It marks each settings type. A block that hands a script another type, such as Gradle's `MavenPom`, marks it where it
+ * names it, as in `Action<in @SpartanBuildDsl MavenPom>`, so that the settings of the outer blocks are out of reach
+ * there too.
  */
 @DslMarker
 @MustBeDocumented
 @Retention(AnnotationRetention.BINARY)
-@Target(AnnotationTarget.CLASS)
+@Target(AnnotationTarget.CLASS, AnnotationTarget.TYPE)
 public annotation class SpartanBuildDsl
 
````

## 7. Logging events

The one event of this unit is a lifecycle event at `info`, through Gradle's logger (`Project.logger`), with no
logging library. The expected failures are raised as exceptions whose messages name the versions or the setting, and
are not logged.

| Event text | Level | When | Where |
|---|---|---|---|
| `spartanBuild: publishing plugin {} applied in {}` (the framework version, the project path) | `info` | The plugin is applied in a module | `BuildPublishingPlugin.apply` |

`MissingSettingIntegrationTest` runs a nested build with `--info` and asserts the line. The tests log nothing: an
assertion's message carries what failed. The base plugin's own events are its own.

## 8. Documentation impact

- **Level 1, inline documentation.**
  - API contracts: every public and internal declaration carries KDoc, in the files above. The seven settings types
    say what each setting is for, what its default is and which settings are required, and that Gradle creates the
    instance. The internal functions carry `@param`, `@return` and `@throws` where they take, return or throw.
  - System integration: the KDoc of the plugin class says what it applies, that it reads no setting while it is applied,
    which values of a script win, and whose the publication `maven` is. The header of the module's script says what the
    module is, and its comments say what it carries, why `build-base` is in compile scope, and what it leaves out. The
    KDoc of `SpartanBuildExtension` says that a block of another plugin of the framework can hold a required setting.
  - Topology and lifecycle: the functions that need the finished script say so in their KDoc ("for a module whose script
    has run"). The two comments in `apply` say why the steps after the script are one action, and why the two that ask
    for a value are in an action that it adds.
  - Navigation: imports are grouped in the organization's regions, in the tests as in the sources.
- **Level 2, the API reference.** The root aggregate gains this module's pages: the seven settings types in
  `com.spartanlabs.build.publishing`. `failOnWarning` is on, and stage `verification` runs the aggregate and searches
  its pages.
- **Level 3.** The README, CONTRIBUTING, the CHANGELOG and the unit's folder, below.

**README.** R-135 requires the update: this change adds the third published module and changes what the build runs. The
diff below has the new section **The publishing plugin**, between **The JVM library plugin** and **Building**. It names
the three required settings, with the footer among them, and gives the table of the settings and their defaults. It says
what `from`, `setFrom` and `=` do to the theme's two collections, what is published and how, that an upload does not
release and when a build that could release it fails, that the signing key and the account are Gradle properties and
no settings, which JDK Gradle has to run on for the API reference, which values of a script win, what a script does
and does not do with the library's publication, that a module leaves out the Maven publish plugin's own id, what a
convention of the library's own needs, and the one rule a root script needs.
**Building** names the new module's tests and the pages of the API reference. The README says nothing about how a
library gets the plugins' versions: that account comes with the first release ([#14][i14]). Its first example sets the
three required values, as the sample libraries of the integration tests do, and its `customize` example with
`issueManagement` has the form that `SettingsBlocksIntegrationTest` compiles.

````diff
--- a/README.md
+++ b/README.md
@@ -134,19 +134,118 @@
   plugin with a `build-base` of another version fails when the plugin is applied, with a message that names both
   versions.
 
+## The publishing plugin
+
+`build-publishing` publishes a Kotlin/JVM library to Maven Central, signed, with its sources and its API reference:
+`io.github.spartanlaboratories.build.publishing`. It applies the base plugin, Dokka and
+`com.vanniktech.maven.publish.base`, in that order, and adds four blocks to `spartanBuild`. It brings no Kotlin plugin,
+so a library applies it beside the JVM library plugin, in either order:
+
+```kotlin
+plugins {
+    id("io.github.spartanlaboratories.build.jvm-library")
+    id("io.github.spartanlaboratories.build.publishing")
+}
+
+spartanBuild {
+    repository { url = "https://github.com/SpartanLaboratories/Sample" }
+    pom { description = "What the library does, in a sentence." }
+    apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
+}
+```
+
+These three values are required. Every other setting has a default or is optional:
+
+| Setting | Default | What it says |
+|---|---|---|
+| `repository.url` | required | the library's repository on GitHub, `https://github.com/<owner>/<repository>` with nothing after it |
+| `repository.defaultBranch` | `HEAD`, GitHub's name for the default branch | the branch, tag or commit the API reference's source links lead to |
+| `pom.name` | the project's name | the library's name |
+| `pom.description` | required | what the library does, in a sentence |
+| `pom.inceptionYear` | none | the year the library was begun |
+| `pom.license.name`, `pom.license.url` | `Apache-2.0` and the address of its text | the licence; a library under another one sets both |
+| `pom.developer.id`, `pom.developer.name`, `pom.developer.url` | `SpaSinghOut`, `Spartak Singh` and the GitHub page of the `id` | the developer; another `id` needs a `name` |
+| `pom.organization.name`, `pom.organization.url` | none | the organization behind the library |
+| `apiDocs.styleSheets` | the `.css` files in `docs/dokka/styles` at the root, if there are any | the style sheets of the API reference |
+| `apiDocs.assets` | the files in `docs/brand` at the root, if there are any | the files the style sheets refer to, such as the logo |
+| `apiDocs.footer` | required | the text at the foot of every page, which may hold HTML |
+
+The fourth block, `checks`, has no setting yet. On `apiDocs.styleSheets` and `apiDocs.assets`, `from(…)` adds to the
+default, and `setFrom(…)` and `=` replace it.
+
+A required value that is missing, or an address of another form, fails only the builds that need it, with a message that
+names the setting: the POM needs the address and the description, and the API reference needs the footer. `check` makes
+both; a build that compiles or runs the tests makes neither.
+
+- **What is published** is the library's jar, its sources jar, its API reference as the javadoc jar, its POM and
+  Gradle's module metadata, under the project's name and Gradle's own `group` and `version`.
+  `./gradlew publishToMavenCentral` uploads them and does not release them, whatever Gradle property is set.
+  `./gradlew publishAndReleaseToMavenCentral` also releases them, and waits until Central has validated them. One
+  build uploads all its modules as one deployment, which a release of any module releases whole, so a build that
+  releases another module and uploads the library without its release fails before any task runs. With Gradle's
+  isolated projects the plugin cannot see another module's tasks, so there an upload without the release fails in any
+  build of more than one project. A `-SNAPSHOT` version is not part of the deployment.
+- **The signing key and the account** are no settings. They are the Gradle properties `signingInMemoryKey` and
+  `signingInMemoryKeyPassword`, and `mavenCentralUsername` and `mavenCentralPassword`, in the user's Gradle home or as
+  `ORG_GRADLE_PROJECT_…` variables. Without a key a `-SNAPSHOT` version is published unsigned, and publishing any other
+  version fails.
+- **The API reference** is Dokka's, from `./gradlew dokkaGeneratePublicationHtml`. A warning fails it, such as one for a
+  public declaration without KDoc or for a link that leads nowhere. Dokka reads the sources at the Kotlin versions the
+  library compiles at, which the JVM library plugin takes from `spartanBuild`. Dokka reads Java's own classes from the
+  JDK that runs Gradle, not from the toolchain, and reports a type that JDK does not have as unresolved: a library that
+  uses the API of Java 21 needs Gradle on a JDK 21 or newer. Each declaration links to its source on GitHub. A link to
+  a branch shows the branch as it is when the reader follows it, where the line may have moved since the release.
+- **What a script can still set.** A value that a script sets in Dokka's `dokka { }`, or on a POM in Gradle's
+  `publishing { }` or in `mavenPublishing { pom { } }`, wins over the setting. Only a licence or a developer added there
+  comes beside the one of the settings, not in its place. What the POM's settings do not cover goes in `customize`:
+
+  ```kotlin
+  spartanBuild {
+      pom { customize { issueManagement { url = "https://github.com/SpartanLaboratories/Sample/issues" } } }
+  }
+  ```
+
+- **The library's publication** is the plugin's, and its name is `maven`. A script that itself makes a publication of
+  that name fails, with a message that says what to call instead. A script states other coordinates with
+  `mavenPublishing { coordinates(…) }`, and chooses the jars with `mavenPublishing { configure(KotlinJvm(…)) }`, whose
+  types are in `com.vanniktech.maven.publish`. It leaves out `java { withJavadocJar() }`, because the API reference is
+  the javadoc jar: with both, `check` passes and publishing fails. A second publication needs an `artifactId` of its
+  own: with the library's coordinates the two overwrite each other, and Gradle only warns.
+
+  A script does not call `publishToMavenCentral()` or `signAllPublications()` in `mavenPublishing { }`: the plugin calls
+  both, and a second call fails with "The value for this property is final and cannot be changed any further."
+
+  A module does not apply `com.vanniktech.maven.publish` as well: this plugin applies its base,
+  `com.vanniktech.maven.publish.base`, and the full plugin reads Gradle properties of its own. With
+  `mavenCentralPublishing=true` or `signAllPublications=true` it makes one of the two calls again, and the build fails
+  while the plugins are applied, with the same message; its `POM_*` properties set the POM over the settings.
+- **A convention of the library's own,** in its build logic, can state what its modules share, such as the address and
+  the footer. With this plugin's marker, `<id>:<id>.gradle.plugin:<version>`, as a dependency it compiles
+  `spartanBuild { }` and the four blocks. One that also uses `dokka { }` or `mavenPublishing { }` needs the marker of
+  `org.jetbrains.dokka` or of `com.vanniktech.maven.publish` as well, at the version this plugin brings.
+- **A library of several modules.** When the root script names this plugin, or Dokka for one API reference over the
+  modules, it names both plugins above, with `apply false`. Without those lines the build of the modules fails, because
+  a plugin the root script names does not see the Kotlin plugin a module brings. The root's own API reference is for the
+  library to configure, in Dokka's own block.
+- **What the plugin does not publish** is any module that is not a Kotlin/JVM library: a Kotlin Multiplatform module, a
+  Gradle plugin, a version catalog, a platform, and a module without the Kotlin JVM plugin. Each fails once its script
+  has run, with a message that says what the module is.
+- **One framework version.** As with the JVM library plugin, a `build-base` of another version fails the build when the
+  plugin is applied.
+
 ## Building
 
 Gradle needs a JDK 21 on the machine: the build finds it with Gradle's toolchain detection and never downloads one.
 
     ./gradlew build
 
-builds the repository, runs the gating, component and deterministic tests of `build-base`, `build-jvm-library` and
-`test-harness`, and also runs `build-logic`'s tests.
+builds the repository, runs the gating, component and deterministic tests of `build-base`, `build-jvm-library`,
+`build-publishing` and `test-harness`, and also runs `build-logic`'s tests.
 
     ./gradlew dokkaGeneratePublicationHtml
 
-renders the API reference of the published modules into `build/dokka/html`. It has pages for `build-base` alone:
-`build-jvm-library` has no public API.
+renders the API reference of the published modules into `build/dokka/html`. It has pages for `build-base` and
+`build-publishing`: `build-jvm-library` has no public API.
 [`CONTRIBUTING.md`](CONTRIBUTING.md) lists the other commands and how the build is laid out.
 
 ## Testing
````

**CONTRIBUTING.** The section **A plugin module** names the third module as an example, says that each plugin module has
its own copy of the version check and takes `build-base` as `api`, and gains the bullet on a plugin that signs or
publishes. The section **The test harness** gains the two helpers. The commit scopes gain `build-publishing`.

```diff
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -85,8 +85,8 @@
 
 A module that holds a plugin of the framework applies `buildframework.plugin-module`, `buildframework.test-sets`,
 `buildframework.nested-build-tests` and `buildframework.publication`, declares its plugin in `gradlePlugin`, and sets
-the name and the description of its POM. `build-base/build.gradle.kts` and `build-jvm-library/build.gradle.kts` are the
-examples.
+the name and the description of its POM. `build-base/build.gradle.kts`, `build-jvm-library/build.gradle.kts` and
+`build-publishing/build.gradle.kts` are the examples.
 
 - **The plugins it carries** come from their catalog entries: `implementation(libs.plugins.detekt.marker())`. A plugin
   it only reacts to is `compileOnly`, and one class of the module alone names that plugin's types: Gradle then loads the
@@ -94,12 +94,19 @@
   validator the same way: `build-jvm-library` does.
 - **A plugin that builds on the base plugin** applies it by its id, since its class is internal, and compares
   `SpartanBuildFramework.version` with its own `BuildVersions.FRAMEWORK` before it calls anything else of `build-base`,
-  failing with a message that names both versions. `checkFrameworkVersion` in `build-jvm-library` is the example.
+  failing with a message that names both versions. `checkFrameworkVersion` in `build-jvm-library` is the example. Each
+  plugin module has its own copy: a shared one in `build-base` would be of the version it is there to check. It has
+  `build-base` as `api`, as `build-publishing` does: a convention plugin in a library's own build logic then compiles
+  `spartanBuild { }` with that plugin's marker as its one dependency.
 - **The versions it needs at run time** are constants of a generated object, because a library's build has neither this
   repository's catalogs nor its `gradle.properties`. The module registers `GenerateBuildVersions` with its own package:
   two modules' objects in one package would hide each other.
 - **Its tests** reach a plugin it does not carry through the configuration `samplePlugins`, which joins the test class
-  path and the plugins injected into a nested build.
+  path and the plugins injected into a nested build. A component test applies the plugin with the harness's
+  `inMemoryProject`.
+- **A plugin that signs or publishes** keeps the machine's key out of its tests: `build-publishing` removes every
+  `ORG_GRADLE_PROJECT_…` variable from its test JVMs. A test that needs a key makes one with the harness's
+  `ThrowawayPgpKey`.
 - **What only the framework's other plugins call** carries `@ExperimentalSpartanBuildApi`.
 - **It logs** through Gradle's logger, at info level, and carries no logging library.
 - **A change to its public API** comes with a new dump, which `./gradlew apiDump` writes to the module's `api/`
@@ -116,7 +123,11 @@
   applies `buildframework.nested-build-tests`.
 - A sample's plugins come from `PluginSource.Injected` (the module's own classpath) or `PluginSource.Published` (file
   repositories at a version).
-- The harness holds no expected value, so a test writes the ids, task names and versions out.
+- The harness holds no expected value, so a test writes the ids, task names and versions out. A gating test that
+  compares a value with this repository's files reads them through `repositoryDirectory` and `catalogVersion`. Both
+  need the system property `buildframework.repository.dir`, which the module's script sets on `gatingTest` and `test`.
+- `inMemoryProject` gives a component test a project with a Gradle user home of the test's own. It does not run in a
+  module whose tests bind slf4j to logback, so the harness's test of it is in `build-base`.
 - A module whose tests depend on the harness compiles those tests at Kotlin API version 2.4 or lower: Gradle's own
   Kotlin standard library 2.4.0 is on their classpath beside the module's.
 - The harness ships no logging backend. A module whose tests want logback adds it with `testRuntimeOnly` and names it
@@ -135,8 +146,8 @@
 
 ## Commit scopes
 
-`build`, `ci` and `docs`, `build-base`, `build-jvm-library`, `test-harness` and `build-logic`, and the scopes the other
-modules add as they arrive.
+`build`, `ci` and `docs`, `build-base`, `build-jvm-library`, `build-publishing`, `test-harness` and `build-logic`, and
+the scopes the other modules add as they arrive.
 
 ## Versioning
 
```

**CHANGELOG.** One entry under `## [Unreleased]`, `### Added`, after the last, and the entry of `test-harness`
extended by the helpers it gains. The new entry names Dokka 2.3.1, and says that the plugin releases a library only
with `publishAndReleaseToMavenCentral` and fails a build that could release it otherwise.

```diff
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -18,8 +18,9 @@
   its Status, Building and Licence sections.
 - `test-harness`, the unpublished TestKit harness (package `com.spartanlabs.testing.support.build`): project
   workspaces, nested builds, sample projects with a plugin source that injects the framework's plugins or resolves
-  them from a file repository, readers for test reports, module metadata, POMs, resolution reports and class files,
-  and a throwaway signing key; its gating, component and deterministic tests, nonfunctional tests of its security
+  them from a file repository, readers for test reports, module metadata, POMs, resolution reports, class files and
+  this repository's own files, in-memory projects for component tests, and a throwaway signing key; its gating,
+  component and deterministic tests, nonfunctional tests of its security
   controls (the environment scrub, the key kept out of the log, the refusal of external entities, the containment of a
   sample in its workspace and of a workspace's deletion, the file repositories as the only source of the groups they
   list, and the refusal of a repository declared in a project), a smoke test of a nested build on Gradle 9.7.1 with the
@@ -39,4 +40,12 @@
   language and API version, in explicit API mode; has `apiDump` and `apiCheck`, with dumps in `api/` that leave out what
   carries the library's own opt-in marker; gives the `test` source set the named test sets and the test dependencies;
   and fails, when it is applied, on a `build-base` of another framework version.
+- `build-publishing`, the publishing plugin `io.github.spartanlaboratories.build.publishing` (package
+  `com.spartanlabs.build.publishing`): it applies the base plugin, Dokka 2.3.1 and the Maven publish plugin's base; adds
+  the blocks `repository`, `pom`, `apiDocs` and `checks` to `spartanBuild`; publishes a Kotlin/JVM library to Maven
+  Central with its POM, its sources jar and its API reference as the javadoc jar, every publication signed, and
+  releases it only with `publishAndReleaseToMavenCentral`; has Dokka fail on a warning, report undocumented
+  declarations, read the sources at the library's Kotlin versions and link them to GitHub; has `check` generate the POM
+  and the API reference; and fails on a module that is not a Kotlin/JVM library, on a `build-base` of another framework
+  version, and on a build that could release the library otherwise.
 
```

**The unit's folder and the parent.** This plan, the unit's `consequences.md` and `final-implementation.md` (R-138),
the line of the parent's `consequences.md`, and the notes in the parent's documents
([6](#with-the-as-built-record)).

**Level 4.** The state and work boards, which the board tooling keeps; none is edited by hand.

## 9. Test plan

**The rules.**

- **Packages and paths.** A test of the module `build-publishing` is in the package
  `com.spartanlabs.testing.<set>.build.publishing`, in the file
  `build-publishing/src/test/kotlin/com/spartanlabs/testing/<set>/build/publishing/<Class>.kt`. The headings below
  name each file by its name alone. The support is in `com.spartanlabs.testing.support.publishing`, in
  `build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/`, which does not clash with the
  `support.base` of `build-base`, the `support.jvm` of `build-jvm-library` or the harness's `support.build`. A set
  folder's name is the set's id, and `TestSetsGatingTest` keeps the folders and the declared sets equal.
- **Names.** A class is named for what it tests and its set: `<Subject>GatingTest`, `<Subject>ComponentTest`,
  `<Subject>DeterministicTest`, `<Subject>IntegrationTest`.
- **Counts.** As Gradle reports them: gating 10, component 58, deterministic 61 and integration 30. A parameterized test
  counts once for each value, so the component set has 55 methods, one of them with four cases.
- **The texts and the tables.** The tables name every test. A row marked † names a test, or an assertion, that the class
  as built has and its text below leaves out; `RequiredSettingDeterministicTest` has no text below. For three of them a
  helper as built does more than its text below: `generatedPom` also takes a publication `sample` that the test has
  added, `assertRejected` an action on the module, and the `nestedBuild` of `MissingSettingIntegrationTest` a script
  body.
- **No test signs with the machine's key or reaches a remote repository.** A nested build has a Gradle user home of its
  own and none of the machine's `ORG_GRADLE_PROJECT_*` variables. The module's script takes those variables from every
  test JVM as well, for the in-memory projects, and `TestEnvironmentGatingTest` shows it. A test that signs makes a
  throwaway key with the harness. Every publication of a test goes to a directory of its own workspace.
- **detekt analyses the tests** as it does the sources.
- **A component test works in a directory of its own.** Gradle's `ProjectBuilder` needs a project directory and a
  Gradle user home on disk, so an in-memory project is made in the test's `@TempDir` with its Gradle home, and so is
  every file a test writes. None of these tests reads or writes outside that directory or reaches the network.
  `RepositoryFilesComponentTest`, which sets a system property, restores it after each test, and the tests of a JVM
  run one at a time. These classes are in the component set on the reading the landed modules take.
  Whether R-12's component set, whose tests mock every external call, counts a temporary directory of the test's own
  as such a call is a question for the organization's rules, open since [#4][i4] and filed as
  [SpartanLaboratories/.github#31](https://github.com/SpartanLaboratories/.github/issues/31)
  ([`consequences.md`](consequences.md#6-the-landed-units-follow-ups-and-known-gaps) section 6).
- **No sample names a plugin's version.** Each plugin comes from the module's own class path and is asked for by id
  alone.
- **The sets that have no test here.** The end-to-end and nonfunctional sets belong to the acceptance tests
  ([#12][i12], [architecture section 7.3](../architecture.md#73-where-each-plugin-gets-tested)), and there is no
  user-acceptance set. The module declares four sets. Its tests of security and robustness are in the set of what
  each one checks: the machine's variables kept out of the test JVMs in the gating set (`TestEnvironmentGatingTest`),
  an upload that does not release in the component set (`PublicationComponentTest`), the refused addresses and the check
  of an upload without its release in the deterministic set (`GitHubRepositoryDeterministicTest`,
  `UploadWithoutReleaseDeterministicTest`), and the throwaway key, a missing setting and a refused
  release in the integration set (`SigningIntegrationTest`, `MissingSettingIntegrationTest` and
  `ReleaseIntegrationTest`).
- **The integration tests start 27 nested builds.**

### Test support

Three files in `com.spartanlabs.testing.support.publishing`, which stage `plugin` writes. Stage `lazy-refusal` adds
`CREATED` to `LibrarySamples.kt`.

#### `PluginIds.kt`

The ids of the plugins the tests apply or look for, written out. The harness holds no expected value, and neither does
this.

```kotlin
package com.spartanlabs.testing.support.publishing

/** The ids of the plugins the tests apply or look for. */
internal object PluginIds {
    const val PUBLISHING: String = "io.github.spartanlaboratories.build.publishing"
    const val BASE: String = "io.github.spartanlaboratories.build.base"
    const val JVM_LIBRARY: String = "io.github.spartanlaboratories.build.jvm-library"
    const val DOKKA: String = "org.jetbrains.dokka"
    const val MAVEN_PUBLISH_BASE: String = "com.vanniktech.maven.publish.base"
    const val KOTLIN_JVM: String = "org.jetbrains.kotlin.jvm"
}
```

#### `InMemoryLibraries.kt`

A Kotlin/JVM library in memory with the publishing plugin and a value for each required setting, the typed accessors of
the settings and their blocks, and what the component tests need of an evaluated project: its evaluation, a generated
POM and the direct dependencies of a task. `evaluated()` is the one place that reaches Gradle's evaluation, an internal
API.

```kotlin
package com.spartanlabs.testing.support.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildExtension
import com.spartanlabs.build.publishing.ApiDocsSettings
import com.spartanlabs.build.publishing.PomSettings
import com.spartanlabs.build.publishing.RepositorySettings
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.internal.project.ProjectInternal
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.api.publish.maven.tasks.GenerateMavenPom
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * A Kotlin/JVM library in memory, with the publishing plugin applied after the Kotlin plugin and a value for each
 * required setting.
 *
 * @param directory a directory of the test's own, as [inMemoryProject] takes it.
 * @return the library, not evaluated.
 */
internal fun inMemoryLibrary(directory: File): Project =
    inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING).also { project ->
        project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
        project.pomSettings.description.set("A sample.")
        project.apiDocsSettings.footer.set("&copy; 2026 Sample")
    }

/** The settings the base plugin registered. */
internal val Project.spartanBuild: SpartanBuildExtension
    get() = extensions.getByType(SpartanBuildExtension::class.java)

/** The block `repository`. */
internal val Project.repositorySettings: RepositorySettings
    get() = (spartanBuild as ExtensionAware).extensions.getByType(RepositorySettings::class.java)

/** The block `pom`. */
internal val Project.pomSettings: PomSettings
    get() = (spartanBuild as ExtensionAware).extensions.getByType(PomSettings::class.java)

/** The block `apiDocs`. */
internal val Project.apiDocsSettings: ApiDocsSettings
    get() = (spartanBuild as ExtensionAware).extensions.getByType(ApiDocsSettings::class.java)

/**
 * Evaluates the project, as Gradle does once the script has run. The one place that reaches Gradle's evaluation, an
 * internal API.
 *
 * @return this project.
 */
internal fun Project.evaluated(): Project = also { (it as ProjectInternal).evaluate() }

/**
 * Adds a Maven publication without dependencies and generates its POM, as the task that publishes it would. The plugin
 * fills it as it fills the library's own.
 *
 * The library's own is not generated: Gradle would resolve its dependencies and keep a file of the test's Gradle user
 * home open, and Windows does not delete an open file.
 *
 * @return the generated POM.
 */
internal fun Project.generatedPom(): PomFile {
    extensions.getByType(PublishingExtension::class.java).publications.create("sample", MavenPublication::class.java)
    val task = tasks.named("generatePomFileForSamplePublication", GenerateMavenPom::class.java).get()
    task.destination.parentFile.mkdirs()
    task.doGenerate()
    return PomFile.parse(task.destination.toPath()).getOrThrow()
}

/**
 * What a task depends on directly.
 *
 * @param task the task's name.
 * @return the tasks' names.
 */
internal fun Project.dependenciesOf(task: String): Set<String> {
    val dependent = tasks.getByName(task)
    return dependent.taskDependencies.getDependencies(dependent).map { it.name }.toSet()
}
```

#### `LibrarySamples.kt`

What the sample libraries of the integration tests are made of: a build script that applies the plugins it is given, the
three required settings, a publication to a directory of the build, lines that print when Gradle creates a library's
task of that publication or one of the Maven publish plugin's two tasks for Maven Central, and the one public class
`sample.Greeter`, in the module the caller names.

```kotlin
package com.spartanlabs.testing.support.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/** What the sample libraries of the integration tests are made of. No sample names a plugin's version. */
internal object LibrarySamples {
    /** A value for each required setting. */
    //language=kotlin
    val SETTINGS: String = """
        |spartanBuild {
        |    repository { url = "https://github.com/SpartanLaboratories/Sample" }
        |    pom { description = "A sample." }
        |    apiDocs { footer = "&copy; 2026 Sample" }
        |}
        |""".trimMargin()

    /**
     * The body of a library's build script that publishes to a repository named `local`, the directory
     * `build/repository` of the whole build: its group, `com.example`, its version, [SETTINGS] and the repository.
     *
     * @param version the library's version.
     * @return the script's text after its `plugins` block.
     */
    //language=kotlin
    fun published(version: String): String = """
        |group = "com.example"
        |version = "$version"
        |
        |$SETTINGS
        |publishing {
        |    repositories { maven { name = "local"; url = uri(layout.settingsDirectory.dir("build/repository")) } }
        |}
        |""".trimMargin()

    /**
     * Lines of a library's build script that print `<path> created` when Gradle creates the library's task that
     * publishes to the repository `local`, or one of the Maven publish plugin's two tasks for Maven Central: the one
     * that adds the library to the build's upload and the one that makes the upload a release.
     */
    //language=kotlin
    val CREATED: String = """
        |val created = setOf(
        |    "publishMavenPublicationToLocalRepository",
        |    "prepareMavenCentralPublishing",
        |    "enableAutomaticMavenCentralPublishing",
        |)
        |tasks.configureEach { if (name in created) println(path + " created") }
        |""".trimMargin()

    /**
     * A library's build script.
     *
     * @param body what follows the `plugins` block.
     * @param plugins the ids of the `plugins` block, in order; the JVM library plugin and the publishing plugin by
     *   default.
     * @return the script's text.
     */
    fun script(
        body: String = SETTINGS,
        plugins: List<String> = listOf(PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING),
    ): String {
        //language=kotlin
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
     * Adds `sample.Greeter`, a documented public class with one function on its line 7.
     *
     * @param module the directory of the module the class is in; the root project's by default.
     * @return the sample with the file.
     */
    fun SampleProject.withGreeter(module: String = "."): SampleProject =
        withFile(
            "$module/src/main/kotlin/sample/Greeter.kt".removePrefix("./"),
            //language=kotlin
            """
            |package sample
            |
            |/** Greets. */
            |public class Greeter {
            |    /** Greets [name]. */
            |    // The next line is the one the links to the source lead to.
            |    public fun greet(name: String): String = "Hello, " + name
            |}
            |""".trimMargin(),
        )
}
```

### Gating set

Seven classes, ten tests, no nested build. Four read files and the module's own resources, and
`SettingsBlocksGatingTest` reads the type of `customize` with Kotlin's reflection. `PluginAppliesGatingTest` evaluates
one in-memory library with the plugin, so that a change that breaks the plugin fails in the set that runs before a
commit, and `UploadWithoutReleaseGatingTest` puts there the check that stands between a build and a release, which
cannot be undone. The four are stage `plugin`, `PluginAppliesGatingTest` is stage `outside-sources`,
`UploadWithoutReleaseGatingTest` is stage `upload-repository`, `SettingsBlocksGatingTest` is stage `exact-tests`, and
stage `library-scripts` changes the scope that `PublishedPluginGatingTest` expects of `build-base`.

| Class | Test | What it locks down |
|---|---|---|
| `BuildVersionsGatingTest` | `the framework version is the version line of gradle properties` | `BuildVersions.FRAMEWORK` equals `version` in `gradle.properties`. |
| `PluginAppliesGatingTest` | `a Kotlin JVM library with the plugin evaluates, with each part of the plugin there` | An in-memory library with the Kotlin JVM plugin and the plugin evaluates. It has the four blocks, the publication `maven` with the description of the settings, the link of `main` to `blob/HEAD/src`, and `dokkaGeneratePublicationHtml` among the tasks of `check`. |
| `PublishedPluginGatingTest` | `the published POM has the module's name and description` | The generated POM names the module `build-publishing` and holds its description, which the test writes out. |
| `PublishedPluginGatingTest` | `the published POM names build-base, Dokka and the Maven publish plugin and nothing else` | The POM's three dependencies are `build-base` at the framework's version, in compile scope, and the markers of Dokka and of `com.vanniktech.maven.publish` at the catalog's versions, in runtime scope: no Kotlin plugin. |
| `PublishedPluginGatingTest` | `the plugin's class path holds the carried plugins at the catalog's versions` | The injected class path has one `dokka-gradle-plugin` jar and one `gradle-maven-publish-plugin` jar, each of the catalog's version. |
| `PublishedPluginGatingTest` | `the plugin's id names its class` | `META-INF/gradle-plugins/io.github.spartanlaboratories.build.publishing.properties` names `com.spartanlabs.build.publishing.BuildPublishingPlugin`. |
| `SettingsBlocksGatingTest` | `the type argument of customize carries the marker` | The type argument of the `Action` of `customize`, Gradle's `MavenPom`, has the annotation `SpartanBuildDsl`, read with Kotlin's reflection. |
| `TestEnvironmentGatingTest` | `no variable that sets a Gradle property reaches the test JVM` | The marker the module's script sets is in the environment, and no variable that starts with `ORG_GRADLE_PROJECT_` is. |
| `TestSetsGatingTest` | `the set folders under testing are exactly the sets the build script declares` | The folders are `component`, `deterministic`, `gating` and `integration`, and equal the declared sets. |
| `UploadWithoutReleaseGatingTest` | `beside a release an upload at a snapshot version passes to a remote repository and fails to a directory` | Beside another module's release, `checkUploadWithoutRelease` passes an upload at `1.0-SNAPSHOT` to Central's repository of snapshots and fails one to a `file:` address. |

#### `BuildVersionsGatingTest.kt`

The generated constant against the file it comes from.

```kotlin
package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.BuildVersions
import com.spartanlabs.testing.support.build.repositoryDirectory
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

#### `PluginAppliesGatingTest.kt`

The plugin's code on one library, in the set that runs before a commit: the support's library, evaluated, with one
mark of each part. The component set tests each part in full.

```kotlin
package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - one in-memory Kotlin/JVM library with the plugin, and no nested build: it evaluates, and it has one
 * mark of each part of the plugin, its four blocks, the publication with the POM's description, Dokka's link to the
 * source and the API reference among the tasks of `check`.
 */
class PluginAppliesGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `a Kotlin JVM library with the plugin evaluates, with each part of the plugin there`() {
        val project = inMemoryLibrary(directory).evaluated()

        val blocks = (project.spartanBuild as ExtensionAware).extensions
        listOf("repository", "pom", "apiDocs", "checks").forEach { assertNotNull(blocks.findByName(it), it) }
        val publications = project.extensions.getByType(PublishingExtension::class.java).publications
        assertEquals("A sample.", (publications.getByName("maven") as MavenPublication).pom.description.get())
        val main = project.extensions.getByType(DokkaExtension::class.java).dokkaSourceSets.getByName("main")
        assertEquals(
            listOf("https://github.com/SpartanLaboratories/Sample/blob/HEAD/src"),
            main.sourceLinks.map { it.remoteUrl.get().toString() },
        )
        assertTrue("dokkaGeneratePublicationHtml" in project.dependenciesOf("check"))
    }
}
```

#### `PublishedPluginGatingTest.kt`

What the module hands to a library's build. It reads the generated POM, which `build.gradle.kts` declares as an input,
so Gradle runs the POM's task first.

```kotlin
package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.BuildVersions
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.repositoryDirectory
import com.spartanlabs.testing.support.publishing.PluginIds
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
 * `build-base` at the framework's version, in the scope that lets a convention plugin of the library's own compile
 * against the settings, Dokka and the Maven publish plugin at the catalog's versions and nothing else, so no Kotlin
 * plugin; its class path holds those two; and the plugin's id names its class.
 */
class PublishedPluginGatingTest {

    private fun properties(resource: String): Properties {
        val stream = checkNotNull(PublishedPluginGatingTest::class.java.getResourceAsStream(resource)) { resource }
        return Properties().apply { stream.use(::load) }
    }

    private fun publishedPom(): PomFile {
        val file = repositoryDirectory.resolve("build-publishing/build/publications/pluginMaven/pom-default.xml")
        return PomFile.parse(file.toPath()).getOrThrow()
    }

    @JUnitTest
    fun `the published POM has the module's name and description`() {
        val pom = publishedPom()

        assertEquals("build-publishing", pom.text("name"))
        assertEquals(
            "The publishing plugin of the Spartan Laboratories build framework: a Kotlin/JVM library's signed " +
                "publication to Maven Central, with its POM, its sources and its API reference.",
            pom.text("description"),
        )
    }

    @JUnitTest
    fun `the published POM names build-base, Dokka and the Maven publish plugin and nothing else`() {
        val dependencies = publishedPom().dependencies()

        assertEquals(
            setOf(
                listOf("io.github.spartanlaboratories", "build-base", BuildVersions.FRAMEWORK, "compile"),
                pluginMarker(PluginIds.DOKKA, catalogVersion("dokka")),
                pluginMarker("com.vanniktech.maven.publish", catalogVersion("vanniktech-maven-publish")),
            ),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope) }.toSet(),
        )
        assertEquals(3, dependencies.size)
    }

    private fun pluginMarker(id: String, version: String) = listOf(id, "$id.gradle.plugin", version, "runtime")

    @JUnitTest
    fun `the plugin's class path holds the carried plugins at the catalog's versions`() {
        val files = properties("/plugin-under-test-metadata.properties").getProperty("implementation-classpath")
            .split(File.pathSeparator).map { File(it).name }

        listOf(
            "dokka-gradle-plugin-${catalogVersion("dokka")}.jar",
            "gradle-maven-publish-plugin-${catalogVersion("vanniktech-maven-publish")}.jar",
        ).forEach { jar -> assertEquals(1, files.count { it == jar }, "$jar in $files") }
    }

    @JUnitTest
    fun `the plugin's id names its class`() {
        val descriptor = properties("/META-INF/gradle-plugins/${PluginIds.PUBLISHING}.properties")

        assertEquals(
            "com.spartanlabs.build.publishing.BuildPublishingPlugin",
            descriptor.getProperty("implementation-class"),
        )
    }
}
```

#### `SettingsBlocksGatingTest.kt`

The marker on the type argument of `customize`, which keeps the settings' blocks out of a script's reach inside the
block ([5.5](#55-the-four-blocks)). The class file holds a type's annotation only in Kotlin's metadata, and the test
reads it with Kotlin's reflection, the one that Gradle's API brings ([2](#2-current-state)). The module declares no
`kotlin-reflect`: a declared one comes after Gradle's on the class paths, and the test would not load it. The test does
not read the strings of the class's `@Metadata`, which name the marker wherever any type of the class carries it, and so
do not tie it to `customize`. With the marker taken off, the test fails with
`org.gradle.api.publish.maven.MavenPom: []`.

```kotlin
package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
import com.spartanlabs.build.publishing.PomSettings
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the type of `customize`: the type argument of its `Action`, Gradle's `MavenPom`, carries the marker
 * [SpartanBuildDsl], which keeps the settings of the outer blocks out of a script's reach inside the block. The
 * compiler keeps a type's annotation in the class's Kotlin metadata alone, which Kotlin's reflection reads: the one
 * that Gradle's API brings to the test's class path.
 */
class SettingsBlocksGatingTest {

    @JUnitTest
    fun `the type argument of customize carries the marker`() {
        val pom = PomSettings::customize.parameters.last().type.arguments.single().type

        assertTrue(pom?.annotations.orEmpty().any { it is SpartanBuildDsl }, "$pom: ${pom?.annotations}")
    }
}
```

#### `TestEnvironmentGatingTest.kt`

The environment of the module's test JVM. Its canary is planted by the module's script just before the variables are
removed, so the test fails if the removal does not run.

```kotlin
package com.spartanlabs.testing.gating.build.publishing

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the environment of the module's test JVM: the marker its build script sets is there, and no variable
 * that sets a Gradle property is, so a signing key or a Maven Central account of the machine reaches no in-memory
 * project.
 */
class TestEnvironmentGatingTest {

    @JUnitTest
    fun `no variable that sets a Gradle property reaches the test JVM`() {
        assertEquals("filtered", System.getenv("BUILDFRAMEWORK_TEST_ENVIRONMENT"))
        assertEquals(emptyList(), System.getenv().keys.filter { it.startsWith("ORG_GRADLE_PROJECT_") })
    }
}
```

#### `TestSetsGatingTest.kt`

The folders of the test sources and the declared sets agree, so no test sits in a set that no task runs.

```kotlin
package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.repositoryDirectory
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
        val module = repositoryDirectory.resolve("build-publishing")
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

#### `UploadWithoutReleaseGatingTest.kt`

The decision of the refusal of [5.7](#57-the-publication) in both directions, with no build: a change that makes the
check pass every upload at a snapshot version, or fail every one, fails before a commit. The whole table is in
`UploadWithoutReleaseDeterministicTest`.

```kotlin
package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.checkUploadWithoutRelease
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the check of an upload to Maven Central in a build that does not release the module, and no build:
 * beside another module's release an upload at a snapshot version passes to Central's repository of snapshots and fails
 * to a directory on this machine.
 */
class UploadWithoutReleaseGatingTest {

    @JUnitTest
    fun `beside a release an upload at a snapshot version passes to a remote repository and fails to a directory`() {
        val release = "task ':a:enableAutomaticMavenCentralPublishing'"
        val snapshots = URI("https://central.sonatype.com/repository/maven-snapshots/")
        val deployment = URI("file:/w/b/build/publishing/mavenCentral/")

        assertTrue(checkUploadWithoutRelease("Project ':b'", "1.0-SNAPSHOT", snapshots, release, false).isSuccess)
        assertTrue(checkUploadWithoutRelease("Project ':b'", "1.0-SNAPSHOT", deployment, release, false).isFailure)
    }
}
```

### Component set

Five classes, 58 tests (55 methods), no nested build. Every test builds an in-memory project with the harness's
`inMemoryProject`, and one adds two projects of the same build to it with Gradle's `ProjectBuilder`. All five classes
are stage `plugin`. Stage `library-scripts` adds eight tests to three of them, stage `outside-sources` one to
`ApiDocsComponentTest`, and stage `upload-and-address` one to `PublicationComponentTest`, each shown after the class's
text as a change to the class as it is built. Stage `lazy-refusal` adds one more to `PublicationComponentTest`, whose
row is marked † and shows the test as stage `exact-tests` leaves it.

| Class | Test | What it locks down |
|---|---|---|
| `AppliedPluginsComponentTest` | `the plugin brings the base plugin, Dokka and the base of the Maven publish plugin, and no Kotlin plugin` | The three plugins are applied, and neither the Kotlin JVM plugin, nor the JVM library plugin, nor `com.vanniktech.maven.publish` is. |
| `AppliedPluginsComponentTest` | `the settings get the four blocks` | `repository`, `pom`, `apiDocs` and `checks` are extensions of `spartanBuild`, each of its type. |
| `AppliedPluginsComponentTest` | `nothing reads a setting before the script has run` | With every setting a provider that fails when read, applying the Kotlin plugin afterwards passes, and Dokka's source set `main`, its `html` plugin configuration and `check` exist. |
| `PublicationComponentTest` | `in every order of the plugins the publication has the jar, the sources and the API reference` | With the Kotlin JVM plugin and with the JVM library plugin, each before the publishing plugin and after it: one publication, `maven`, with the jar, the sources jar and the javadoc jar, and the javadoc jar depends on `dokkaGeneratePublicationHtml`. `check` depends on the POM and on the API reference in each order †. |
| `PublicationComponentTest` | `the coordinates are the project's, also when the script sets them after the plugins` | Group, name and version of the publication are the project's, with a `group` and `version` set after the plugins. |
| `PublicationComponentTest` | `the publication goes to Maven Central, and a release version alone needs a signature` | The tasks that publish to Maven Central and sign exist, and signing is required at `1.2.3` and not at `1.2.3-SNAPSHOT`. |
| `PublicationComponentTest` | `check generates the POM and the API reference` | `check` depends on `generatePomFileForMavenPublication` and `dokkaGeneratePublicationHtml`. |
| `PublicationComponentTest` | `check generates the POM of a second publication too` † | `check` depends on the POM's task of a publication that the script adds, beside the two tasks above. |
| `PublicationComponentTest` | `no Gradle property makes an upload release, and a release waits for Central's validation` | With `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` in the Gradle home, the upload task `publishMavenPublicationToMavenCentralRepository` does not depend on `enableAutomaticMavenCentralPublishing`, `publishAndReleaseToMavenCentral` does, and `validateDeployment` of `enableAutomaticMavenCentralPublishing` is `VALIDATED`. |
| `PublicationComponentTest` | `the Maven publish plugin has the two tasks the check of an upload looks up` † | An evaluated library has the tasks that `UPLOAD_TASK` and `RELEASE_TASK` name, `prepareMavenCentralPublishing` and `enableAutomaticMavenCentralPublishing`: the constants that the refusal of [5.7](#57-the-publication) looks the tasks up by. |
| `PublicationComponentTest` | `coordinates the script states take the place of the project's` | After `mavenPublishing { coordinates(…) }` the publication has the group, the name and the version stated there. |
| `PublicationComponentTest` | `a script finds the library's publication in an afterEvaluate of its own` † | `publications.named("maven")` finds it there, and the `artifactId` the script gives it is the one publication's. |
| `PublicationComponentTest` | `a release needs no signature when the script says so` | With `signing { isRequired = false }` a release version does not need a signature. |
| `PublicationComponentTest` | `a second call for Maven Central or for the signatures fails where the script makes it` | `publishToMavenCentral()` and `signAllPublications()` each throw at the call, with "The value for this property is final and cannot be changed any further." |
| `PublicationComponentTest` | `a publication the script configures itself stays` | After `mavenPublishing { configure(KotlinJvm(JavadocJar.None(), SourcesJar.None())) }` the publication has the jar alone. |
| `PublicationComponentTest` | `a publication named maven that the script makes is refused, and the failure names what to use` | The evaluation fails with one `InvalidUserDataException` that has the whole message of [5.7](#57-the-publication). |
| `PublicationComponentTest` | `a failure of the script's own while the publication is made stays as it is` | An action on the publications that throws gives the evaluation its own message, and not the one above. |
| `PublicationComponentTest` | `a sources jar the script asks Java for changes nothing in the publication` † | With `java { withSourcesJar() }` the publication has the jar, the sources jar and the javadoc jar, and one artifact of the classifier `sources`. |
| `PomComponentTest` | `with the required settings alone the POM has the organization's defaults` | Name, description, address, licence (`Apache-2.0`, its address, `repo`), developer (no e-mail address) and the three SCM entries (no `tag`); no inception year and no organization. |
| `PomComponentTest` | `every setting reaches the POM` | Name, inception year, licence, developer and organization, as the script sets them. |
| `PomComponentTest` | `an organization with one value has that value alone` † | With a name alone and with an address alone, the element has that one and not the other. |
| `PomComponentTest` | `settings the script sets in an afterEvaluate of its own reach the POM` | A name and an organization set there are in the POM. The name is also on the publication `maven` †, which is there before that action runs. |
| `PomComponentTest` | `an organization with only an address, set in an afterEvaluate of the script, reaches the POM` † | The publication `maven` has the address, and the POM has it and no name. |
| `PomComponentTest` | `without a required setting there is no POM, and the failure names the setting` | Without the description, and without the address, generating the POM fails with the whole message of [5.6](#56-the-required-settings). |
| `PomComponentTest` | `an address that is not a GitHub repository's gives no POM` | An address with no repository in it fails with the whole message of the form. |
| `PomComponentTest` | `another licence needs its address, and another developer needs a name` | The two messages of [5.6](#56-the-required-settings), and the default developer address of another id. |
| `PomComponentTest` | `customize adds what no setting covers, and wins over the settings` | An address and an issue tracker set in `customize`; the description stays the setting's. |
| `PomComponentTest` | `an organization given in customize wins over the setting's` † | Beside an organization with a name and an address in the settings, the POM has the name that `customize` gives, and the setting's address, since `customize` gives none. |
| `PomComponentTest` | `a licence or a developer the script adds comes beside the setting's` | A licence added in `customize` and a developer added on the publications stand after the settings' own, which stay. |
| `PomComponentTest` | `a POM whose entries the script sets in publishing needs no setting` † | With the description, the address and the three SCM entries set on the publications, the POM is generated without `pom.description` and `repository.url`. |
| `PomComponentTest` | `a publication configured before the plugin is applied keeps its values` † | The entries that a script has set before it applies the plugin stay, the inception year among them, and the settings fill the others. |
| `PomComponentTest` | `the library's own publication has the same entries as one added later` | The publication `maven` and one added after it have the same name, description and address, with a `customize`. |
| `ApiDocsComponentTest` | `Dokka fails on a warning and reports undocumented declarations` | `failOnWarning` of the `html` publication and `reportUndocumented` of `main` are true. |
| `ApiDocsComponentTest` | `what the script sets on Dokka itself wins, also when it is set first` | `failOnWarning`, `reportUndocumented`, a language version, an API version † and a footer set on Dokka before the plugin is applied stay. |
| `ApiDocsComponentTest` | `an API version the script sets on Dokka after the plugin is applied wins` † | Dokka's source set keeps the script's 2.3 beside a `kotlinApiVersion` of 2.4. |
| `ApiDocsComponentTest` | `with the Kotlin plugin alone Dokka reads the sources at Kotlin's own default` | The language version is `KotlinVersion.DEFAULT` and no API version is set. |
| `ApiDocsComponentTest` | `the versions of the settings reach Dokka through the JVM library plugin` | Language version 2.4 and API version 2.3 of `spartanBuild` are Dokka's. |
| `ApiDocsComponentTest` | `a version the script gives Kotlin itself reaches Dokka` | A language version of 2.3 set in the options of Kotlin's target is Dokka's. |
| `ApiDocsComponentTest` | `the theme is the settings directory's style sheets, by name, and its brand files` | The `.css` files of `docs/dokka/styles`, by name and no other file, and the files of `docs/brand`. There are eight style sheets †, named in upper and lower case: their order by name is not the order in which Windows lists them. |
| `ApiDocsComponentTest` | `a file in a subfolder of the theme's folders is not taken` † | Neither collection has a file from a folder below `docs/dokka/styles` or `docs/brand`. |
| `ApiDocsComponentTest` | `files the script adds on Dokka come beside the theme's, and files it sets take their place` † | On Dokka's own two collections `from` adds after the theme's files, and `setFrom` replaces them. |
| `ApiDocsComponentTest` | `files the script sets on Dokka before the plugin is applied come beside the theme's` † | With `customStyleSheets.setFrom(…)` and `customAssets.setFrom(…)` on Dokka before the plugin is applied, each collection has the script's file and the theme's, in either order. |
| `ApiDocsComponentTest` | `without the folders there is no theme` | With neither folder, both collections are empty. |
| `ApiDocsComponentTest` | `a file added to the theme comes after its files, and one set takes their place` | `from` adds after the default's files, and `setFrom` replaces them. |
| `ApiDocsComponentTest` | `the footer is the setting's, and there is none without it` | The footer is the setting's; without it Dokka's property is absent and nothing fails. |
| `ApiDocsComponentTest` | `without a footer the API reference is refused, and a footer given to Dokka itself is enough` † | The check of the footer fails with the whole message of [5.6](#56-the-required-settings), and passes with a text on Dokka's own `footerMessage`. |
| `ApiDocsComponentTest` | `each source set links to its source on GitHub, at the default branch or the one set` | Each source set has one link: the module's `src`, `https://github.com/SpartanLaboratories/Sample/blob/HEAD/src` or the branch set, and the suffix `#L`. |
| `ApiDocsComponentTest` | `an address the script sets in an afterEvaluate of its own gives the links too` | With `repository.url` set there, the source set has its link. |
| `ApiDocsComponentTest` | `a link the script gives its sources comes before the plugin's` † | The source set has two links, the script's first. |
| `ApiDocsComponentTest` | `without a valid address there are no links` | With no address, and with an address that is not GitHub's, the source set has no link. |
| `ApiDocsComponentTest` | `a module links to its path in the settings directory, and one outside that directory has no links` | Of two libraries in one build, the one at `modules/inside` of the settings directory links to `blob/HEAD/modules/inside/src`, and the one beside that directory has no link. Both evaluate. |
| `UnsupportedModuleComponentTest` | `a module of another kind is rejected, whichever plugin comes first` | A parameterized test over the four kinds, each applied before and after the publishing plugin: one `InvalidUserDataException` with the whole message. |
| `UnsupportedModuleComponentTest` | `a Gradle plugin written in Kotlin is rejected as a Gradle plugin` | With the Kotlin JVM plugin and `java-gradle-plugin`, the message names `java-gradle-plugin`. |
| `UnsupportedModuleComponentTest` | `a rejected module whose publication is refused too has the one error` † | With `version-catalog`, and a publication `maven` that the script makes itself, the evaluation fails with the message on the module's kind and no other. |
| `UnsupportedModuleComponentTest` | `a module without the Kotlin JVM plugin is rejected` | With the plugin alone, and with `java-library`, the message says it does not apply `org.jetbrains.kotlin.jvm`. |

#### `AppliedPluginsComponentTest.kt`

The plugins the plugin brings and the one it leaves out, its four blocks, and the settings it leaves unread.

```kotlin
package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.ApiDocsSettings
import com.spartanlabs.build.publishing.ChecksSettings
import com.spartanlabs.build.publishing.PomSettings
import com.spartanlabs.build.publishing.RepositorySettings
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.apiDocsSettings
import com.spartanlabs.testing.support.publishing.pomSettings
import com.spartanlabs.testing.support.publishing.repositorySettings
import com.spartanlabs.testing.support.publishing.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.plugins.ExtensionAware
import org.gradle.api.provider.Provider
import org.jetbrains.dokka.gradle.DokkaExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertIs
import kotlin.test.assertNotNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what applying the plugin does to an in-memory project: the plugins it brings and the Kotlin plugin
 * it leaves out, its four blocks of settings, and the settings nothing reads before the script has run.
 */
class AppliedPluginsComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the plugin brings the base plugin, Dokka and the base of the Maven publish plugin, and no Kotlin plugin`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)

        val brought = listOf(PluginIds.BASE, PluginIds.DOKKA, PluginIds.MAVEN_PUBLISH_BASE)
        assertEquals(brought, brought.filter(project.pluginManager::hasPlugin))
        listOf(PluginIds.KOTLIN_JVM, PluginIds.JVM_LIBRARY, "com.vanniktech.maven.publish").forEach {
            assertFalse(project.pluginManager.hasPlugin(it), it)
        }
    }

    @JUnitTest
    fun `the settings get the four blocks`() {
        val blocks = (inMemoryProject(directory, PluginIds.PUBLISHING).spartanBuild as ExtensionAware).extensions

        assertIs<RepositorySettings>(blocks.getByName("repository"))
        assertIs<PomSettings>(blocks.getByName("pom"))
        assertIs<ApiDocsSettings>(blocks.getByName("apiDocs"))
        assertIs<ChecksSettings>(blocks.getByName("checks"))
    }

    @JUnitTest
    fun `nothing reads a setting before the script has run`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING)
        with(project.repositorySettings) {
            url.set(project.unread())
            defaultBranch.set(project.unread())
        }
        with(project.pomSettings) {
            listOf(
                name, description, inceptionYear, license.name, license.url,
                developer.id, developer.name, developer.url, organization.name, organization.url,
            ).forEach { it.set(project.unread()) }
        }
        with(project.apiDocsSettings) {
            footer.set(project.unread())
            styleSheets.setFrom(project.unread())
            assets.setFrom(project.unread())
        }

        project.pluginManager.apply(PluginIds.KOTLIN_JVM)

        val dokka = project.extensions.getByType(DokkaExtension::class.java)
        assertNotNull(dokka.dokkaSourceSets.findByName("main"))
        assertNotNull(dokka.pluginsConfiguration.findByName("html"))
        assertNotNull(project.tasks.findByName("check"))
    }

    private fun Project.unread(): Provider<String> = provider { error("a setting was read") }
}
```

#### `PublicationComponentTest.kt`

The publication of an evaluated library in every order of the plugins, its coordinates, its repository and signature,
what `check` generates, and a publication the script configures itself.

```kotlin
package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.dependenciesOf
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.MavenPublishBaseExtension
import com.vanniktech.maven.publish.SourcesJar
import org.gradle.api.Project
import org.gradle.plugins.signing.SigningExtension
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
 * Component tests - the publication of an evaluated in-memory library: the same one in every order of the plugins, its
 * coordinates, its repository and its signature, what `check` generates, and a publication the script configures
 * itself.
 */
class PublicationComponentTest {

    @TempDir lateinit var directory: File

    /** The classifier and extension of each file of the one publication. */
    private fun Project.publishedFiles(): List<Pair<String?, String>> =
        mavenPublications.single().artifacts.map { it.classifier to it.extension }

    @JUnitTest
    fun `in every order of the plugins the publication has the jar, the sources and the API reference`() {
        val orders = listOf(PluginIds.KOTLIN_JVM, PluginIds.JVM_LIBRARY).flatMap { library ->
            listOf(listOf(library, PluginIds.PUBLISHING), listOf(PluginIds.PUBLISHING, library))
        }

        orders.forEachIndexed { index, plugins ->
            val project = inMemoryProject(directory.resolve("$index"), *plugins.toTypedArray()).evaluated()

            assertEquals(setOf("maven"), project.mavenPublications.names.toSet(), "$plugins")
            val files = setOf(null to "jar", "sources" to "jar", "javadoc" to "jar")
            assertEquals(files, project.publishedFiles().toSet(), "$plugins")
            assertTrue("dokkaGeneratePublicationHtml" in project.dependenciesOf("dokkaJavadocJar"), "$plugins")
        }
    }

    @JUnitTest
    fun `the coordinates are the project's, also when the script sets them after the plugins`() {
        val project = inMemoryLibrary(directory)
        project.group = "com.example"
        project.version = "1.2.3"

        val publication = project.evaluated().mavenPublications.single()

        assertEquals("com.example", publication.groupId)
        assertEquals(project.name, publication.artifactId)
        assertEquals("1.2.3", publication.version)
    }

    @JUnitTest
    fun `the publication goes to Maven Central, and a release version alone needs a signature`() {
        mapOf("1.2.3" to true, "1.2.3-SNAPSHOT" to false).forEach { (version, signed) ->
            val project = inMemoryLibrary(directory.resolve(version))
            project.version = version
            project.evaluated()

            val publishing = setOf("publishMavenPublicationToMavenCentralRepository", "signMavenPublication")
            assertEquals(publishing, publishing intersect project.tasks.names, version)
            assertEquals(signed, project.extensions.getByType(SigningExtension::class.java).isRequired, version)
        }
    }

    @JUnitTest
    fun `check generates the POM and the API reference`() {
        val generated = setOf("generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml")

        assertEquals(generated, generated intersect inMemoryLibrary(directory).evaluated().dependenciesOf("check"))
    }

    @JUnitTest
    fun `a publication the script configures itself stays`() {
        val project = inMemoryLibrary(directory)
        project.extensions.getByType(MavenPublishBaseExtension::class.java)
            .configure(KotlinJvm(JavadocJar.None(), SourcesJar.None()))

        assertEquals(listOf(null to "jar"), project.evaluated().publishedFiles())
    }
}
```

Stage `library-scripts` adds the tests of what a script sets in `mavenPublishing` and `signing`, and of a publication it
makes itself. The change is to the class as it is built:

```diff
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt
@@ -15,7 +15,9 @@
 import com.vanniktech.maven.publish.KotlinJvm
 import com.vanniktech.maven.publish.MavenPublishBaseExtension
 import com.vanniktech.maven.publish.SourcesJar
+import org.gradle.api.InvalidUserDataException
 import org.gradle.api.Project
+import org.gradle.api.ProjectConfigurationException
 import org.gradle.api.publish.PublishingExtension
 import org.gradle.api.publish.maven.MavenPublication
 import org.gradle.plugins.signing.SigningExtension
@@ -29,6 +31,9 @@
 //region 4. Programming Infrastructure and Support
 // 4.3 Testing
 import kotlin.test.assertEquals
+import kotlin.test.assertFailsWith
+import kotlin.test.assertFalse
+import kotlin.test.assertIs
 import kotlin.test.assertTrue
 import org.junit.jupiter.api.io.TempDir
 import org.junit.jupiter.api.Test as JUnitTest
@@ -36,14 +41,24 @@
 
 /**
  * Component tests - the publication of an evaluated in-memory library: the same one in every order of the plugins, its
- * coordinates, its repository and its signature, what `check` generates, also for a publication added to it, and a
- * publication the script configures itself.
+ * coordinates, its repository and its signature, what `check` generates, also for a publication added to it, what the
+ * script sets in `mavenPublishing` and `signing`, and a publication it makes itself.
  */
 class PublicationComponentTest {
 
     @TempDir lateinit var directory: File
 
     private val generatedByCheck = setOf("generatePomFileForMavenPublication", "dokkaGeneratePublicationHtml")
+
+    private val Project.mavenPublishing: MavenPublishBaseExtension
+        get() = extensions.getByType(MavenPublishBaseExtension::class.java)
+
+    private val Project.signing: SigningExtension
+        get() = extensions.getByType(SigningExtension::class.java)
+
+    /** The one failure of the project's evaluation. */
+    private fun evaluationFailure(project: Project): Throwable =
+        assertFailsWith<ProjectConfigurationException> { project.evaluated() }.causes.single()
 
     /** The classifier and extension of each file of the one publication. */
     private fun Project.publishedFiles(): List<Pair<String?, String>> =
@@ -88,7 +103,7 @@
 
             val publishing = setOf("publishMavenPublicationToMavenCentralRepository", "signMavenPublication")
             assertEquals(publishing, publishing intersect project.tasks.names, version)
-            assertEquals(signed, project.extensions.getByType(SigningExtension::class.java).isRequired, version)
+            assertEquals(signed, project.signing.isRequired, version)
         }
     }
 
@@ -109,13 +124,73 @@
         assertEquals(generated, generated intersect project.evaluated().dependenciesOf("check"))
     }
 
+    //region what the script sets itself
+    @JUnitTest
+    fun `coordinates the script states take the place of the project's`() {
+        val project = inMemoryLibrary(directory)
+        project.group = "com.example"
+        project.version = "1.2.3"
+        project.mavenPublishing.coordinates("org.example", "other", "2.0")
+
+        val publication = project.evaluated().mavenPublications.single()
+
+        assertEquals(
+            listOf("org.example", "other", "2.0"),
+            listOf(publication.groupId, publication.artifactId, publication.version),
+        )
+    }
+
+    @JUnitTest
+    fun `a release needs no signature when the script says so`() {
+        val project = inMemoryLibrary(directory)
+        project.version = "1.2.3"
+        project.signing.isRequired = false
+
+        assertFalse(project.evaluated().signing.isRequired)
+    }
+
+    @JUnitTest
+    fun `a second call for Maven Central or for the signatures fails where the script makes it`() {
+        val publishing = inMemoryLibrary(directory).mavenPublishing
+
+        listOf({ publishing.publishToMavenCentral() }, { publishing.signAllPublications() }).forEach { call ->
+            val failure = assertFailsWith<IllegalStateException> { call() }
+            assertEquals("The value for this property is final and cannot be changed any further.", failure.message)
+        }
+    }
+
     @JUnitTest
     fun `a publication the script configures itself stays`() {
         val project = inMemoryLibrary(directory)
-        project.extensions.getByType(MavenPublishBaseExtension::class.java)
-            .configure(KotlinJvm(JavadocJar.None(), SourcesJar.None()))
+        project.mavenPublishing.configure(KotlinJvm(JavadocJar.None(), SourcesJar.None()))
 
         assertEquals(listOf(null to "jar"), project.evaluated().publishedFiles())
     }
+
+    @JUnitTest
+    fun `a publication named maven that the script makes is refused, and the failure names what to use`() {
+        val project = inMemoryLibrary(directory)
+        project.extensions.getByType(PublishingExtension::class.java).publications
+            .create("maven", MavenPublication::class.java)
+
+        val failure = evaluationFailure(project)
+
+        assertIs<InvalidUserDataException>(failure)
+        assertEquals(
+            "io.github.spartanlaboratories.build.publishing creates the library's publication 'maven', and the " +
+                "module already has one of that name. Remove that one. To choose the jars the library publishes, " +
+                "call `mavenPublishing { configure(KotlinJvm(javadocJar, sourcesJar)) }`.",
+            failure.message,
+        )
+    }
+
+    @JUnitTest
+    fun `a failure of the script's own while the publication is made stays as it is`() {
+        val project = inMemoryLibrary(directory)
+        project.mavenPublications.configureEach { throw InvalidUserDataException("The script's own failure.") }
+
+        assertEquals("The script's own failure.", evaluationFailure(project).message)
+    }
+    //endregion
 }
 
```

Stage `upload-and-address` adds the test of the two Gradle properties that would choose the release, set in the Gradle
home of the in-memory library. The change is to the class as it is built:

```diff
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PublicationComponentTest.kt
@@ -11,6 +11,7 @@
 //endregion
 
 //region 2. Intended Function
+import com.vanniktech.maven.publish.DeploymentValidation
 import com.vanniktech.maven.publish.JavadocJar
 import com.vanniktech.maven.publish.KotlinJvm
 import com.vanniktech.maven.publish.MavenPublishBaseExtension
@@ -19,6 +20,7 @@
 import org.gradle.api.Project
 import org.gradle.api.ProjectConfigurationException
 import org.gradle.api.plugins.JavaPluginExtension
+import org.gradle.api.provider.Provider
 import org.gradle.api.publish.PublishingExtension
 import org.gradle.api.publish.maven.MavenPublication
 import org.gradle.plugins.signing.SigningExtension
@@ -42,8 +44,9 @@
 
 /**
  * Component tests - the publication of an evaluated in-memory library: the same one in every order of the plugins, its
- * coordinates, its repository and its signature, what `check` generates, also for a publication added to it, what the
- * script sets in `mavenPublishing` and `signing`, and a publication it makes itself.
+ * coordinates, its repository and its signature, what `check` generates, also for a publication added to it, an upload
+ * that no Gradle property makes a release, what the script sets in `mavenPublishing` and `signing`, and a publication
+ * it makes itself.
  */
 class PublicationComponentTest {
 
@@ -123,6 +126,19 @@
 
         val generated = generatedByCheck + "generatePomFileForSecondPublication"
         assertEquals(generated, generated intersect project.evaluated().dependenciesOf("check"))
+    }
+
+    @JUnitTest
+    fun `no Gradle property makes an upload release, and a release waits for Central's validation`() {
+        directory.resolve("home").apply(File::mkdirs).resolve("gradle.properties")
+            .writeText("mavenCentralAutomaticPublishing=true\nmavenCentralDeploymentValidation=NONE\n")
+        val project = inMemoryLibrary(directory).evaluated()
+
+        val release = "enableAutomaticMavenCentralPublishing"
+        assertFalse(release in project.dependenciesOf("publishMavenPublicationToMavenCentralRepository"))
+        assertTrue(release in project.dependenciesOf("publishAndReleaseToMavenCentral"))
+        val validation = project.tasks.getByName(release).property("validateDeployment") as Provider<*>
+        assertEquals(DeploymentValidation.VALIDATED, validation.get())
     }
 
     //region what the script sets itself
```

#### `PomComponentTest.kt`

The POM generated for an evaluated library. The library's own publication is not generated: Gradle would resolve its
dependencies, and Windows does not delete a file of the test's Gradle user home that is still open. A publication added
by the test stands for it, and the last test shows that the two are filled alike.

```kotlin
package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.generatedPom
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.pomSettings
import com.spartanlabs.testing.support.publishing.repositorySettings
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
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the POM generated for an evaluated in-memory library: the organization's defaults, every setting,
 * the settings it cannot do without, and what the script adds on Gradle's own model.
 */
class PomComponentTest {

    @TempDir lateinit var directory: File

    private fun library(name: String = "library", configure: Project.() -> Unit = {}): Project =
        inMemoryLibrary(directory.resolve(name)).apply(configure).evaluated()

    private fun PomFile.texts(vararg paths: String): List<String?> = paths.map(::text)

    /** The message of the root cause of the failure to generate the project's POM. */
    private fun failure(project: Project): String? {
        val failure = assertFailsWith<Exception> { project.generatedPom() }
        return generateSequence<Throwable>(failure) { it.cause }.last().message
    }

    @JUnitTest
    fun `with the required settings alone the POM has the organization's defaults`() {
        val library = library()
        val pom = library.generatedPom()

        assertEquals(
            listOf(library.name, "A sample.", "https://github.com/SpartanLaboratories/Sample"),
            pom.texts("name", "description", "url"),
        )
        assertEquals(
            listOf("Apache-2.0", "https://www.apache.org/licenses/LICENSE-2.0.txt", "repo"),
            pom.texts("licenses/license/name", "licenses/license/url", "licenses/license/distribution"),
        )
        assertEquals(
            listOf("SpaSinghOut", "Spartak Singh", "https://github.com/SpaSinghOut", null),
            pom.texts(
                "developers/developer/id", "developers/developer/name", "developers/developer/url",
                "developers/developer/email",
            ),
        )
        assertEquals(
            listOf(
                "https://github.com/SpartanLaboratories/Sample",
                "scm:git:https://github.com/SpartanLaboratories/Sample.git",
                "scm:git:ssh://git@github.com/SpartanLaboratories/Sample.git",
                null,
            ),
            pom.texts("scm/url", "scm/connection", "scm/developerConnection", "scm/tag"),
        )
        assertEquals(listOf(null, null), pom.texts("inceptionYear", "organization"))
    }

    @JUnitTest
    fun `every setting reaches the POM`() {
        val pom = library {
            with(pomSettings) {
                name.set("Sample")
                inceptionYear.set("2026")
                license { it.name.set("MIT"); it.url.set("https://example.com/license") }
                developer { it.id.set("jane"); it.name.set("Jane Doe"); it.url.set("https://example.com/jane") }
                organization { it.name.set("Example"); it.url.set("https://example.com") }
            }
        }.generatedPom()

        assertEquals(listOf("Sample", "2026"), pom.texts("name", "inceptionYear"))
        assertEquals(
            listOf("MIT", "https://example.com/license"),
            pom.texts("licenses/license/name", "licenses/license/url"),
        )
        assertEquals(
            listOf("jane", "Jane Doe", "https://example.com/jane"),
            pom.texts("developers/developer/id", "developers/developer/name", "developers/developer/url"),
        )
        assertEquals(listOf("Example", "https://example.com"), pom.texts("organization/name", "organization/url"))
    }

    @JUnitTest
    fun `without a required setting there is no POM, and the failure names the setting`() {
        val plugins = arrayOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val noDescription = inMemoryProject(directory.resolve("description"), *plugins)
        noDescription.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
        val noAddress = inMemoryProject(directory.resolve("address"), *plugins)
        noAddress.pomSettings.description.set("A sample.")

        assertEquals(
            "spartanBuild.pom.description has no value. It takes what the library does, in a sentence.",
            failure(noDescription.evaluated()),
        )
        assertEquals(
            "spartanBuild.repository.url has no value. It takes 'https://github.com/<owner>/<repository>'.",
            failure(noAddress.evaluated()),
        )
    }

    @JUnitTest
    fun `an address that is not a GitHub repository's gives no POM`() {
        val project = library { repositorySettings.url.set("https://github.com/SpartanLaboratories") }

        assertEquals(
            "spartanBuild.repository.url is not the address of a GitHub repository: " +
                "'https://github.com/SpartanLaboratories'. It takes 'https://github.com/<owner>/<repository>', with " +
                "nothing after the repository's name.",
            failure(project),
        )
    }

    @JUnitTest
    fun `another licence needs its address, and another developer needs a name`() {
        assertEquals(
            "spartanBuild.pom.license.url has no value. It takes the address of the licence's text.",
            failure(library("licence") { pomSettings.license.name.set("MIT") }),
        )
        assertEquals(
            "spartanBuild.pom.developer.name has no value. It takes the developer's name.",
            failure(library("developer") { pomSettings.developer.id.set("jane") }),
        )
        val named = library("named") { pomSettings.developer { it.id.set("jane"); it.name.set("Jane Doe") } }
        assertEquals("https://github.com/jane", named.generatedPom().text("developers/developer/url"))
    }

    @JUnitTest
    fun `customize adds what no setting covers, and wins over the settings`() {
        val pom = library {
            pomSettings.customize { pom ->
                pom.url.set("https://example.com/sample")
                pom.issueManagement { it.url.set("https://example.com/issues") }
            }
        }.generatedPom()

        assertEquals(
            listOf("https://example.com/sample", "https://example.com/issues", "A sample."),
            pom.texts("url", "issueManagement/url", "description"),
        )
    }

    @JUnitTest
    fun `the library's own publication has the same entries as one added later`() {
        val project = library { pomSettings.customize { it.url.set("https://example.com/sample") } }

        val own = project.mavenPublications.getByName("maven").pom
        val added = project.generatedPom()

        val entries = listOf(project.name, "A sample.", "https://example.com/sample")
        assertEquals(entries, added.texts("name", "description", "url"))
        assertEquals(entries, listOf(own.name, own.description, own.url).map { it.get() })
    }
}
```

Stage `library-scripts` adds the settings of an `afterEvaluate`, and a licence and a developer that a script adds. The
change is to the class as it is built:

```diff
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PomComponentTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/PomComponentTest.kt
@@ -35,8 +35,8 @@
 
 /**
  * Component tests - the POM generated for an evaluated in-memory library: the organization's defaults, every setting,
- * the settings it cannot do without, and what the script adds or sets on Gradle's own model, also before the plugin is
- * applied.
+ * also one set once the script has run, the settings it cannot do without, and what the script adds or sets on Gradle's
+ * own model, also before the plugin is applied.
  */
 class PomComponentTest {
 
@@ -49,6 +49,10 @@
         get() = extensions.getByType(PublishingExtension::class.java).publications
 
     private fun PomFile.texts(vararg paths: String): List<String?> = paths.map(::text)
+
+    /** The texts of all elements below [path], in their order. */
+    private fun PomFile.textsBelow(path: String): List<String> =
+        text(path).orEmpty().lines().map(String::trim).filter(String::isNotEmpty)
 
     /** The message of the root cause of the failure to generate the project's POM. */
     private fun failure(project: Project): String? {
@@ -122,6 +126,18 @@
     }
 
     @JUnitTest
+    fun `settings the script sets in an afterEvaluate of its own reach the POM`() {
+        val pom = library {
+            afterEvaluate {
+                it.pomSettings.name.set("Sample")
+                it.pomSettings.organization.name.set("Example")
+            }
+        }.generatedPom()
+
+        assertEquals(listOf("Sample", "Example"), pom.texts("name", "organization/name"))
+    }
+
+    @JUnitTest
     fun `without a required setting there is no POM, and the failure names the setting`() {
         val plugins = arrayOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
         val noDescription = inMemoryProject(directory.resolve("description"), *plugins)
@@ -177,6 +193,25 @@
         assertEquals(
             listOf("https://example.com/sample", "https://example.com/issues", "A sample."),
             pom.texts("url", "issueManagement/url", "description"),
+        )
+    }
+
+    @JUnitTest
+    fun `a licence or a developer the script adds comes beside the setting's`() {
+        val pom = library {
+            pomSettings.customize { pom -> pom.licenses { all -> all.license { it.name.set("MIT") } } }
+            publications.withType(MavenPublication::class.java).configureEach { publication ->
+                publication.pom { pom -> pom.developers { all -> all.developer { it.id.set("jane") } } }
+            }
+        }.generatedPom()
+
+        assertEquals(
+            listOf("Apache-2.0", "https://www.apache.org/licenses/LICENSE-2.0.txt", "repo", "MIT"),
+            pom.textsBelow("licenses"),
+        )
+        assertEquals(
+            listOf("SpaSinghOut", "Spartak Singh", "https://github.com/SpaSinghOut", "jane"),
+            pom.textsBelow("developers"),
         )
     }
 
```

#### `ApiDocsComponentTest.kt`

What Dokka is told about an in-memory library: the failure on warnings and the report of undocumented declarations, the
Kotlin versions, the theme, the footer and the links to the source.

```kotlin
package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.apiDocsSettings
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.repositorySettings
import com.spartanlabs.testing.support.publishing.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.file.FileCollection
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.parameters.DokkaSourceSetSpec
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what Dokka is told about an in-memory library: the failure on warnings and the report of
 * undocumented declarations, the Kotlin versions, the theme, the footer and the links to the source, each a default the
 * script can change on Dokka itself.
 */
class ApiDocsComponentTest {

    @TempDir lateinit var directory: File

    private val Project.dokka: DokkaExtension
        get() = extensions.getByType(DokkaExtension::class.java)

    private val Project.main: DokkaSourceSetSpec
        get() = dokka.dokkaSourceSets.getByName("main")

    private val Project.pages: DokkaHtmlPluginParameters
        get() = dokka.pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).getByName("html")

    private fun FileCollection.names(): List<String> = files.map { it.name }

    /** Writes a file of the settings directory, which is the in-memory project's own. */
    private fun write(path: String) {
        directory.resolve("project/$path").apply { parentFile.mkdirs() }.writeText("")
    }

    //region the failure on warnings and the Kotlin versions
    @JUnitTest
    fun `Dokka fails on a warning and reports undocumented declarations`() {
        val project = inMemoryLibrary(directory)

        assertTrue(project.dokka.dokkaPublications.getByName("html").failOnWarning.get())
        assertTrue(project.main.reportUndocumented.get())
    }

    @JUnitTest
    fun `what the script sets on Dokka itself wins, also when it is set first`() {
        val project = inMemoryProject(directory, PluginIds.DOKKA, PluginIds.KOTLIN_JVM)
        project.dokka.dokkaPublications.getByName("html").failOnWarning.set(false)
        project.main.reportUndocumented.set(false)
        project.main.languageVersion.set("2.3")
        project.pages.footerMessage.set("Own footer")

        project.pluginManager.apply(PluginIds.PUBLISHING)
        project.apiDocsSettings.footer.set("&copy; 2026 Sample")

        assertEquals(false, project.dokka.dokkaPublications.getByName("html").failOnWarning.get())
        assertEquals(false, project.main.reportUndocumented.get())
        assertEquals("2.3", project.main.languageVersion.get())
        assertEquals("Own footer", project.pages.footerMessage.get())
    }

    @JUnitTest
    fun `with the Kotlin plugin alone Dokka reads the sources at Kotlin's own default`() {
        val main = inMemoryLibrary(directory).main

        assertEquals(KotlinVersion.DEFAULT.version, main.languageVersion.get())
        assertNull(main.apiVersion.orNull)
    }

    @JUnitTest
    fun `the versions of the settings reach Dokka through the JVM library plugin`() {
        val project = inMemoryProject(directory, PluginIds.PUBLISHING, PluginIds.JVM_LIBRARY)
        project.spartanBuild.kotlinLanguageVersion.set("2.4")
        project.spartanBuild.kotlinApiVersion.set("2.3")

        assertEquals("2.4", project.main.languageVersion.get())
        assertEquals("2.3", project.main.apiVersion.get())
    }

    @JUnitTest
    fun `a version the script gives Kotlin itself reaches Dokka`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING)
        project.extensions.getByType(KotlinJvmProjectExtension::class.java).target.compilerOptions {
            languageVersion.set(KotlinVersion.KOTLIN_2_3)
        }

        assertEquals("2.3", project.main.languageVersion.get())
    }
    //endregion

    //region the theme and the footer
    @JUnitTest
    fun `the theme is the settings directory's style sheets, by name, and its brand files`() {
        listOf("b.css", "a.css", "notes.txt").forEach { write("docs/dokka/styles/$it") }
        write("docs/brand/logo.svg")

        val pages = inMemoryLibrary(directory).pages

        assertEquals(listOf("a.css", "b.css"), pages.customStyleSheets.names())
        assertEquals(listOf("logo.svg"), pages.customAssets.names())
    }

    @JUnitTest
    fun `without the folders there is no theme`() {
        val pages = inMemoryLibrary(directory).pages

        assertEquals(emptyList(), pages.customStyleSheets.names())
        assertEquals(emptyList(), pages.customAssets.names())
    }

    @JUnitTest
    fun `a file added to the theme comes after its files, and one set takes their place`() {
        write("docs/dokka/styles/theme.css")
        write("docs/brand/logo.svg")
        val project = inMemoryLibrary(directory)

        with(project.apiDocsSettings) {
            styleSheets.from("own.css")
            assets.setFrom("own.svg")
        }

        assertEquals(listOf("theme.css", "own.css"), project.pages.customStyleSheets.names())
        assertEquals(listOf("own.svg"), project.pages.customAssets.names())
    }

    @JUnitTest
    fun `the footer is the setting's, and there is none without it`() {
        assertEquals("&copy; 2026 Sample", inMemoryLibrary(directory.resolve("a")).pages.footerMessage.get())

        val withoutFooter = inMemoryProject(directory.resolve("b"), PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        assertNull(withoutFooter.pages.footerMessage.orNull)
    }
    //endregion

    //region the links to the source
    @JUnitTest
    fun `each source set links to its source on GitHub, at the default branch or the one set`() {
        mapOf(null to "HEAD", "v1.2.3" to "v1.2.3").forEach { (set, shown) ->
            val project = inMemoryLibrary(directory.resolve(shown))
            set?.let(project.repositorySettings.defaultBranch::set)

            val links = project.evaluated().dokka.dokkaSourceSets.map { it.sourceLinks.single() }

            assertTrue(links.isNotEmpty())
            links.forEach { link ->
                val address = "https://github.com/SpartanLaboratories/Sample/blob/$shown/src"
                assertEquals(address, link.remoteUrl.get().toString())
                assertEquals(project.file("src"), link.localDirectory.get().asFile)
                assertEquals("#L", link.remoteLineSuffix.get())
            }
        }
    }

    @JUnitTest
    fun `without a valid address there are no links`() {
        val noAddress = inMemoryProject(directory.resolve("a"), PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val otherHost = inMemoryLibrary(directory.resolve("b"))
        otherHost.repositorySettings.url.set("https://example.com/SpartanLaboratories/Sample")

        listOf(noAddress, otherHost).forEach { project ->
            assertEquals(emptyList(), project.evaluated().main.sourceLinks.toList())
        }
    }
    //endregion
}
```

Stage `library-scripts` adds the links of an address set in an `afterEvaluate`. The change is to the class as it is
built:

```diff
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt
@@ -250,6 +250,17 @@
     }
 
     @JUnitTest
+    fun `an address the script sets in an afterEvaluate of its own gives the links too`() {
+        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
+        project.afterEvaluate { it.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample") }
+
+        assertEquals(
+            listOf("https://github.com/SpartanLaboratories/Sample/blob/HEAD/src"),
+            project.evaluated().main.sourceLinks.map { it.remoteUrl.get().toString() },
+        )
+    }
+
+    @JUnitTest
     fun `a link the script gives its sources comes before the plugin's`() {
         val project = inMemoryLibrary(directory)
         project.main.sourceLink {
```

Stage `outside-sources` adds the test of a module outside the settings directory, with a helper that adds a library to
the build of a root project. The change is to the class as it is built:

```diff
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt
@@ -14,6 +14,7 @@
 //region 2. Intended Function
 import org.gradle.api.Project
 import org.gradle.api.file.FileCollection
+import org.gradle.testfixtures.ProjectBuilder
 import org.jetbrains.dokka.gradle.DokkaExtension
 import org.jetbrains.dokka.gradle.engine.parameters.DokkaSourceSetSpec
 import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
@@ -65,6 +66,15 @@
 
     private fun FileCollection.names(): List<String> = files.map { it.name }
 
+    /** A library in memory in [folder], a project of the build of [root], with the address of its repository. */
+    private fun library(root: Project, folder: File): Project =
+        ProjectBuilder.builder().withParent(root).withName(folder.name).withProjectDir(folder.apply(File::mkdirs))
+            .build()
+            .also { project ->
+                listOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING).forEach(project.pluginManager::apply)
+                project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
+            }
+
     /**
      * Writes a file of the settings directory, which is the in-memory project's own.
      *
@@ -292,5 +302,18 @@
             assertEquals(emptyList(), project.evaluated().main.sourceLinks.toList())
         }
     }
+
+    @JUnitTest
+    fun `a module links to its path in the settings directory, and one outside that directory has no links`() {
+        val root = inMemoryProject(directory)
+        val inside = library(root, root.file("modules/inside"))
+        val outside = library(root, directory.resolve("outside"))
+
+        assertEquals(
+            listOf("https://github.com/SpartanLaboratories/Sample/blob/HEAD/modules/inside/src"),
+            inside.evaluated().main.sourceLinks.map { it.remoteUrl.get().toString() },
+        )
+        assertEquals(emptyList(), outside.evaluated().main.sourceLinks.toList())
+    }
     //endregion
 }
```

#### `UnsupportedModuleComponentTest.kt`

The modules the plugin does not publish: each fails once its script has run, with one error that says what the module
is.

```kotlin
package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.evaluated
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.ProjectConfigurationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the modules the plugin does not publish: each fails once its script has run, with one error that
 * says what the module is.
 */
class UnsupportedModuleComponentTest {

    @TempDir lateinit var directory: File

    private fun assertRejected(reason: String, vararg plugins: String) {
        val project = inMemoryProject(directory, *plugins)

        val failure = assertFailsWith<ProjectConfigurationException> { project.evaluated() }

        val cause = failure.causes.single()
        assertIs<InvalidUserDataException>(cause)
        assertEquals(
            "io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, and this module is not " +
                "one: $reason.",
            cause.message,
        )
    }

    @ParameterizedTest
    @ValueSource(
        strings = ["org.jetbrains.kotlin.multiplatform", "java-gradle-plugin", "version-catalog", "java-platform"],
    )
    fun `a module of another kind is rejected, whichever plugin comes first`(kind: String) {
        assertRejected("it applies $kind", kind, PluginIds.PUBLISHING)
        assertRejected("it applies $kind", PluginIds.PUBLISHING, kind)
    }

    @JUnitTest
    fun `a Gradle plugin written in Kotlin is rejected as a Gradle plugin`() {
        val plugins = arrayOf(PluginIds.KOTLIN_JVM, "java-gradle-plugin", PluginIds.PUBLISHING)

        assertRejected("it applies java-gradle-plugin", *plugins)
    }

    @JUnitTest
    fun `a module without the Kotlin JVM plugin is rejected`() {
        assertRejected("it does not apply org.jetbrains.kotlin.jvm", PluginIds.PUBLISHING)
        assertRejected("it does not apply org.jetbrains.kotlin.jvm", "java-library", PluginIds.PUBLISHING)
    }
}
```

### Deterministic set

Six classes, 61 tests as Gradle counts, no nested build. Three classes are stage `plugin`, `FilePathDeterministicTest`
is stage `outside-sources`, and `UploadWithoutReleaseDeterministicTest` is stage `upload-repository`. Stage
`library-scripts` adds the fifth case of a file's address, stage `source-address` the sixth and the seventh, and stage
`upload-and-address` three addresses taken and three refused. `RequiredSettingDeterministicTest` has no text below.

| Class | Test | What it locks down |
|---|---|---|
| `FilePathDeterministicTest` | `a file has a path in a directory only when it is in the directory` | A parameterized test over six cases. A file in the directory, and one two folders below it, have their paths, with `/`. A file beside the directory, the directory's parent, a path with a root in a directory without one, and a file on another drive have none, on every system. |
| `FrameworkVersionDeterministicTest` | `the same version passes` | Equal versions give a success. |
| `FrameworkVersionDeterministicTest` | `an older, a newer or a snapshot version fails, and the failure names both` | A parameterized test over `1.1.0`, `1.2.1`, `2.0.0`, `1.2.0-SNAPSHOT` and the empty string, against `1.2.0`: an `InvalidUserDataException` with the whole message. |
| `GitHubRepositoryDeterministicTest` | `the address of a repository's page is taken as it is` | Six addresses of the form: one with dots, underscores and digits, a repository whose name starts with a dot, and owners whose names end in a hyphen or hold two in a row. |
| `GitHubRepositoryDeterministicTest` | `any other address fails, and the failure names the setting and the form it takes` | A parameterized test over 17 addresses (empty, no scheme, `http`, another host, no repository, a slash or `.git` or more path at the end, a repository named `.` or `..`, an owner whose name starts with a hyphen, a query, an SSH form, a leading space): the whole message. |
| `GitHubRepositoryDeterministicTest` | `the SCM entries read over https and write over ssh` | The `connection` and the `developerConnection`. |
| `GitHubRepositoryDeterministicTest` | `a file's address has the branch and the path, with what a URL does not take escaped` | A parameterized test over seven cases: `HEAD`, a branch, a branch with a slash, a path with a space, `#`, `?` and `%`, a path with a letter outside ASCII, the same path with the letter's accent as a character of its own, which the address keeps, and a path with a character that takes two in UTF-16. |
| `KotlinPluginDeterministicTest` | `a class loader with the Kotlin plugin finds it` | The test's own class loader finds `KotlinBasePlugin`. |
| `KotlinPluginDeterministicTest` | `a class loader without the Kotlin plugin does not` | The platform class loader does not. |
| `RequiredSettingDeterministicTest` | `the message names the setting and what it takes` † | A parameterized test over `repository.url`, `pom.description` and `apiDocs.footer`: the whole message of `missingSetting` for each. |
| `UploadWithoutReleaseDeterministicTest` | `an upload at a snapshot version to a remote repository passes, and so does one nothing could release` | A parameterized test over four cases: `1.0-SNAPSHOT` to Central's repository of snapshots beside another module's release, and with the other projects' tasks hidden; and, where nothing could release it, `1.0` to a `file:` address and an upload with neither a version nor a repository. Each passes. |
| `UploadWithoutReleaseDeterministicTest` | `beside another module's release any other upload fails, and the failure names the module and the release` | A parameterized test over six cases: `1.0` to either address, `1.0-SNAPSHOT` to a `file:` address or with no repository, and no version to either address: an `InvalidUserDataException` with the whole message, which names the module and the task of the release. |
| `UploadWithoutReleaseDeterministicTest` | `with the other projects' tasks hidden any other upload fails, and the failure says what to do` | A parameterized test over three cases: `1.0` to Central's repository of snapshots, `1.0-SNAPSHOT` to a `file:` address, and neither a version nor a repository: the whole message for isolated projects. |

#### `FilePathDeterministicTest.kt`

The path that a source link takes from the settings directory ([5.12](#512-the-links-to-the-source)). Two drives are
two roots on Windows alone, so the cases that leave the directory hold on every system: a path with a root against one
without, and a drive's letter, which elsewhere is the name of a folder.

```kotlin
package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.pathIn
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.CsvSource
//endregion

/**
 * Deterministic tests - a file's path in a directory: a file in the directory has its path, with `/` between the names,
 * and a file beside it, above it or on another root has none. A path with a root and one without have different roots
 * on every system; two drives have them on Windows.
 */
class FilePathDeterministicTest {

    @ParameterizedTest
    @CsvSource(
        "repository, repository/src, src",
        "repository, repository/modules/a/src, modules/a/src",
        "repository, modules/a/src, ",
        "repository/modules, repository, ",
        "repository, /repository/src, ",
        "D:/repository, E:/repository/src, ",
    )
    fun `a file has a path in a directory only when it is in the directory`(
        directory: String,
        file: String,
        path: String?,
    ) {
        assertEquals(path, File(file).pathIn(File(directory)))
    }
}
```

#### `FrameworkVersionDeterministicTest.kt`

The comparison of the framework versions as a pure function.

```kotlin
package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.checkFrameworkVersion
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
            "build-publishing 1.2.0 cannot run with build-base $buildBase: the plugins of the build framework work " +
                "together at one version only. Apply every one of them at the same version.",
            failure.message,
        )
    }
}
```

#### `GitHubRepositoryDeterministicTest.kt`

A repository's address as a pure function: the one form it takes, the addresses that follow from it, and a file's
address with what a URL does not take escaped.

```kotlin
package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.GitHubRepository
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.CsvSource
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - a repository's address on GitHub: the one form it takes, the addresses that follow from it, and
 * a file's address with what a URL does not take escaped.
 */
class GitHubRepositoryDeterministicTest {

    private val sample = GitHubRepository.of("https://github.com/SpartanLaboratories/Sample").getOrThrow()

    @ParameterizedTest
    @ValueSource(
        strings = [
            "https://github.com/SpartanLaboratories/Sample",
            "https://github.com/a-b/c.d_e-1",
            "https://github.com/1/github",
            "https://github.com/SpartanLaboratories/.github",
            "https://github.com/owner-/Sample",
            "https://github.com/owner--name/Sample",
        ],
    )
    fun `the address of a repository's page is taken as it is`(address: String) {
        assertEquals(address, GitHubRepository.of(address).getOrThrow().url)
    }

    @ParameterizedTest
    @ValueSource(
        strings = [
            "",
            "SpartanLaboratories/Sample",
            "github.com/SpartanLaboratories/Sample",
            "http://github.com/SpartanLaboratories/Sample",
            "https://www.github.com/SpartanLaboratories/Sample",
            "https://example.com/SpartanLaboratories/Sample",
            "https://github.com/SpartanLaboratories",
            "https://github.com/SpartanLaboratories/",
            "https://github.com/SpartanLaboratories/Sample/",
            "https://github.com/SpartanLaboratories/Sample.git",
            "https://github.com/SpartanLaboratories/.",
            "https://github.com/SpartanLaboratories/..",
            "https://github.com/-SpartanLaboratories/Sample",
            "https://github.com/SpartanLaboratories/Sample/tree/main",
            "https://github.com/SpartanLaboratories/Sample?tab=readme",
            "git@github.com:SpartanLaboratories/Sample.git",
            " https://github.com/SpartanLaboratories/Sample",
        ],
    )
    fun `any other address fails, and the failure names the setting and the form it takes`(address: String) {
        val failure = GitHubRepository.of(address).exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "spartanBuild.repository.url is not the address of a GitHub repository: '$address'. It takes " +
                "'https://github.com/<owner>/<repository>', with nothing after the repository's name.",
            failure.message,
        )
    }

    @JUnitTest
    fun `the SCM entries read over https and write over ssh`() {
        assertEquals("scm:git:https://github.com/SpartanLaboratories/Sample.git", sample.connection)
        assertEquals("scm:git:ssh://git@github.com/SpartanLaboratories/Sample.git", sample.developerConnection)
    }

    @ParameterizedTest
    @CsvSource(
        "HEAD, src, /blob/HEAD/src",
        "main, modules/a/src, /blob/main/modules/a/src",
        "release/1.0, src, /blob/release/1.0/src",
        "v1.2.3, with space/a#b/c?d/e%f/src, /blob/v1.2.3/with%20space/a%23b/c%3Fd/e%25f/src",
        "HEAD, modules/café/src, /blob/HEAD/modules/caf%C3%A9/src",
        "HEAD, modules/cafe\u0301/src, /blob/HEAD/modules/cafe%CC%81/src",
        "HEAD, modules/\uD83D\uDE00/src, /blob/HEAD/modules/%F0%9F%98%80/src",
    )
    fun `a file's address has the branch and the path, with what a URL does not take escaped`(
        branch: String,
        file: String,
        address: String,
    ) {
        assertEquals("https://github.com/SpartanLaboratories/Sample$address", sample.source(branch, file).toString())
    }
}
```

#### `KotlinPluginDeterministicTest.kt`

Whether a class loader finds the Kotlin plugin, which decides the third refusal of [5.14](#514-the-modules-it-refuses).
The refusal itself needs a root script and is not tested ([Not automated, and why](#not-automated-and-why)).

```kotlin
package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.findsKotlinPlugin
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Deterministic tests - whether a class loader finds the Kotlin plugin: one that holds it does, and another not. */
class KotlinPluginDeterministicTest {

    @JUnitTest
    fun `a class loader with the Kotlin plugin finds it`() {
        assertTrue(findsKotlinPlugin(checkNotNull(javaClass.classLoader)))
    }

    @JUnitTest
    fun `a class loader without the Kotlin plugin does not`() {
        assertFalse(findsKotlinPlugin(ClassLoader.getPlatformClassLoader()))
    }
}
```

#### `UploadWithoutReleaseDeterministicTest.kt`

The decision of the refusal of [5.7](#57-the-publication), `checkUploadWithoutRelease`, over the values that the plugin
reads from the build: the upload's version, the address of its repository, another module's release, and whether the
tasks of the other projects are hidden. The case of `1.0-SNAPSHOT` to a `file:` address beside a release is that of a
library whose version became a snapshot after its repository was chosen, which `ReleaseIntegrationTest` runs in a build.

```kotlin
package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.checkUploadWithoutRelease
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.CsvSource
//endregion

/**
 * Deterministic tests - the check of an upload to Maven Central in a build that does not release the module. An upload
 * at a snapshot version to a remote repository, one that is not a directory on this machine, passes, and so does any
 * upload that nothing could release; any other fails beside another module's release, and where the tasks of the
 * build's other projects are hidden. A missing version counts as a release version, and a missing repository as a
 * directory on this machine.
 */
class UploadWithoutReleaseDeterministicTest {

    @ParameterizedTest
    @CsvSource(
        "1.0-SNAPSHOT, $SNAPSHOTS, true, false",
        "1.0-SNAPSHOT, $SNAPSHOTS, false, true",
        "1.0, $DEPLOYMENT, false, false",
        ", , false, false",
    )
    fun `an upload at a snapshot version to a remote repository passes, and so does one nothing could release`(
        version: String?,
        repository: String?,
        released: Boolean,
        othersHidden: Boolean,
    ) {
        val release = if (released) RELEASE else null

        assertTrue(checkUploadWithoutRelease(MODULE, version, repository?.let(::URI), release, othersHidden).isSuccess)
    }

    @ParameterizedTest
    @CsvSource(
        "1.0, $SNAPSHOTS",
        "1.0, $DEPLOYMENT",
        "1.0-SNAPSHOT, $DEPLOYMENT",
        "1.0-SNAPSHOT, ",
        ", $SNAPSHOTS",
        ", $DEPLOYMENT",
    )
    fun `beside another module's release any other upload fails, and the failure names the module and the release`(
        version: String?,
        repository: String?,
    ) {
        val failure = checkUploadWithoutRelease(MODULE, version, repository?.let(::URI), RELEASE, othersHidden = false)
            .exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':a:enableAutomaticMavenCentralPublishing' releases all of it. Release this module as well, " +
                "with its publishAndReleaseToMavenCentral, or upload it in a build that releases nothing.",
            failure.message,
        )
    }

    @ParameterizedTest
    @CsvSource(
        "1.0, $SNAPSHOTS",
        "1.0-SNAPSHOT, $DEPLOYMENT",
        ", ",
    )
    fun `with the other projects' tasks hidden any other upload fails, and the failure says what to do`(
        version: String?,
        repository: String?,
    ) {
        val failure = checkUploadWithoutRelease(MODULE, version, repository?.let(::URI), null, othersHidden = true)
            .exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "Project ':b' is uploaded to Maven Central without its release, and with Gradle's isolated projects the " +
                "plugin cannot see whether another module releases the build's upload. Release this module with its " +
                "publishAndReleaseToMavenCentral, or upload it with isolated projects off.",
            failure.message,
        )
    }

    private companion object {
        const val MODULE = "Project ':b'"
        const val RELEASE = "task ':a:enableAutomaticMavenCentralPublishing'"
        const val SNAPSHOTS = "https://central.sonatype.com/repository/maven-snapshots/"
        const val DEPLOYMENT = "file:/w/b/build/publishing/mavenCentral/"
    }
}
```

### Integration set

Eight classes, 30 tests, 27 nested builds, all with `PluginSource.Injected`. They run through
`./gradlew :build-publishing:integrationTest`, not on `check`, and took 1 minute 26 seconds in the trial builds. A class
whose tests read the same build runs it once, in `@BeforeAll` with `@TestInstance(PER_CLASS)`.
`FrameworkVersionIntegrationTest` is stage `plugin`, `ReleaseIntegrationTest` is stages `shared-deployment`,
`upload-version`, `upload-version-tests`, `upload-repository` and `lazy-refusal`, `BuildFeaturesIntegrationTest` is
stages `nested-builds` and `lazy-refusal`, `SettingsBlocksIntegrationTest` is stages `nested-builds` and
`customize-receiver`, and the other four classes are stage `nested-builds`.

| Class | Test | Nested builds | What it locks down |
|---|---|---|---|
| `FrameworkVersionIntegrationTest` | `the plugin does not apply on a build-base of another framework version` | 1 | With a directory first on the class path whose `SpartanBuildFramework` says `0.9.0`, `help --info` fails with "> build-publishing <version> cannot run with build-base 0.9.0: the plugins of the build …". The output has no "spartanBuild: base plugin", which the base plugin logs when it is applied: the check comes first. |
| `PublicationIntegrationTest` | `a library is published with its jar, sources, API reference, POM and module metadata` | 1 for the class: two libraries, `a` with the JVM library plugin before the publishing plugin and `b` after it, published to a directory | The files of `a` are exactly `.jar`, `-sources.jar`, `-javadoc.jar`, `.pom` and `.module`, so an `.asc` would fail the test. The jar has `sample/Greeter.class`, the sources jar `Greeter.kt`, and the javadoc jar `index.html`. |
| `PublicationIntegrationTest` | `the published POM has the settings' entries and the library's dependencies` | | Group, artifact, description, address, licence, developer and SCM connection of the POM, and `kotlin-stdlib` as its one dependency. |
| `PublicationIntegrationTest` | `whichever plugin comes first, the published files are the same` | | The file names, the POM (but for the library's name), the entries of the jar, of the sources jar and of the javadoc jar † (but for the library's name) and the attributes of the module metadata's variants are the same for `a` and `b`. |
| `SigningIntegrationTest` | `with a key every file of a release has its signature` | 1 | At version `1.0`, with a throwaway key given as a Gradle property, each of the five files has its `.asc`, which starts with "-----BEGIN PGP SIGNATURE-----". |
| `SigningIntegrationTest` | `without a key a release is not published` | 1 | `:signMavenPublication` fails with "because it has no configured signatory", and the publish task does not run. A key of the machine would let it pass. |
| `ApiDocsIntegrationTest` | `a documented library's pages have the theme, the footer and the links to its source` | 1 for the class: six libraries, `dokkaGeneratePublicationHtml --continue`, which fails as a whole | `:documented` succeeds. Its pages hold the style sheet and the asset of the two folders, the footer, and the address of `Greeter.kt` on `blob/HEAD` with `#L7`. |
| `ApiDocsIntegrationTest` | `an undocumented class and a broken link fail their libraries` | | `:undocumented` fails with "Undocumented: sample/Undocumented", and `:broken` with "Couldn't resolve link: [Missing]". |
| `ApiDocsIntegrationTest` | `a private property inherited from another library does not fail the reference` | | `:parent` and `:child` succeed. A class of `child` inherits a private property of a type that only `parent` sees. The test fails on Dokka 2.3.0 and settles A8. |
| `BuildFeaturesIntegrationTest` | `the plugin works with isolated projects, and the configuration cache is reused` | 3 for the class: a library of two modules with a theme, published to a directory and documented, with isolated projects on | The first run stores the entry and has no "problem"; the second reuses it and publishes each library to the directory again. |
| `BuildFeaturesIntegrationTest` | `a build that does not upload to Maven Central creates neither task of the upload` | | The libraries' scripts print when Gradle creates their tasks. The first run creates each library's `publishMavenPublicationToLocalRepository`, and neither its `prepareMavenCentralPublishing` nor its `enableAutomaticMavenCentralPublishing`. |
| `BuildFeaturesIntegrationTest` | `a second build finds the API reference up to date` | | `dokkaGeneratePublicationHtml` of each module is `SUCCESS` in the first run and `UP_TO_DATE` in the second. |
| `BuildFeaturesIntegrationTest` | `a style sheet added between two builds reaches the pages` | | The third run, with one more style sheet, generates both references again, and their pages name the two sheets. |
| `MissingSettingIntegrationTest` | `a build that needs none of them passes, and says at info level where the plugin is applied` | 1 | `help --info` passes with no value stated, and has "spartanBuild: publishing plugin <version> applied in :". |
| `MissingSettingIntegrationTest` | `without the required settings only the POM and the API reference fail, and each names its setting` | 1 | `check -x apiCheck --continue` fails exactly `:generatePomFileForMavenPublication` and `:dokkaGeneratePublicationHtml`, `:detektMain` succeeds, and the output names the footer and the description. |
| `MissingSettingIntegrationTest` | `without the repository's address only the POM fails, and names the setting` † | 1 | With the description and the footer set, `check -x apiCheck --continue` fails `:generatePomFileForMavenPublication` alone, with "> spartanBuild.repository.url has no value. It takes 'https://github.com/<owner>/<repository>'." |
| `MissingSettingIntegrationTest` | `an address that is not a GitHub repository's fails the POM alone, and the configuration is cached` † | 2, in one workspace | With `repository.url` at `https://github.com/SpartanLaboratories`, `dokkaGeneratePublicationHtml` succeeds and stores the configuration cache's entry; `generatePomFileForMavenPublication` then fails alone, with the whole message of the form. |
| `SettingsBlocksIntegrationTest` | `a script opens every block by its name and reads a setting back` | 1 | A script that opens `repository`, `pom` (with `license`, `developer`, `organization` and `customize`, and in `customize` Gradle's own `issueManagement`, `licenses { license { } }` and `developers { developer { } }`), `apiDocs` and `checks`, compiles, and reads the licence back. |
| `SettingsBlocksIntegrationTest` | `a block does not open inside another` | 1 | `spartanBuild { pom { repository { … } } }` fails with "Script compilation error" and "cannot be called in this context with an implicit receiver". `pom` in `apiDocs` and in `repository`, `repository` in `checks`, `developer` in `license` and in `organization`, `license` in `developer`, and `license` and `developer` in `customize` fail the same way, each with its own error. |
| `ReleaseIntegrationTest` | `an upload of the libraries beside the platform's release fails before any task runs, and names both` | 12 for the class, all with `--dry-run`: seven in a build of two libraries and a platform with `com.vanniktech.maven.publish`, `mavenCentralPublishing=true` and `mavenCentralAutomaticPublishing=true`, one in a build of one library, and four in a build of a library in the root project with the Kotlin plugin alone and three libraries below it: `c`, whose publication is at `1.0-SNAPSHOT` and its project at `1.0`; `d`, at `1.0-SNAPSHOT`, whose upload has no version; and `e`, at `1.0` but for a snapshot version from its script's `afterEvaluate` action until a later `whenReady` action | `publishToMavenCentral` lists no task, and the output has the message of [5.7](#57-the-publication) for `:a` and for `:b`, with the platform's `enableAutomaticMavenCentralPublishing`. |
| `ReleaseIntegrationTest` | `a release of every module passes, and so does an upload of the libraries alone` | | `publishAndReleaseToMavenCentral` lists the `enableAutomaticMavenCentralPublishing` of the three modules and has no "problem"; `:a:publishToMavenCentral :b:publishToMavenCentral` lists both uploads and no release. |
| `ReleaseIntegrationTest` | `a release of one library and an upload of the other fails, and names the other` | | `:a:publishAndReleaseToMavenCentral :b:publishToMavenCentral` lists no task, and the message names `:b` and the task of `:a`. |
| `ReleaseIntegrationTest` | `at a snapshot version an upload beside the platform's release passes` | | With `-Pversion=1.0-SNAPSHOT` and a stand-in account, `publishToMavenCentral` lists the platform's release and the `prepareMavenCentralPublishing` of both libraries. |
| `ReleaseIntegrationTest` | `an upload at a release version fails beside a release, though its publication is at a snapshot version` | | `c` prints that its project is at `1.0`, its publication at `1.0-SNAPSHOT`, its upload at `1.0` and its repository at a `file:` address; `:publishAndReleaseToMavenCentral :c:publishToMavenCentral` lists no task, the message of [5.7](#57-the-publication) names `:c` and the root's `enableAutomaticMavenCentralPublishing`, and no message names `:d` or `:e`. A check of the publication's version that does not read the repository lets that build pass, and without the publication at `1.0-SNAPSHOT` the line differs. |
| `ReleaseIntegrationTest` | `an upload with no version fails beside a release, though its project is at a snapshot version` | | With a stand-in account, `d` prints that its project and its publication are at `1.0-SNAPSHOT`, its upload has no version and its repository is at an `https:` address; `:publishAndReleaseToMavenCentral :d:publishToMavenCentral` lists no task, the message of [5.7](#57-the-publication) names `:d` and the root's `enableAutomaticMavenCentralPublishing`, and no message names `:c` or `:e`. A check that takes an upload with no version for a snapshot, reads the project's or the publication's version in its place, or reads the repository alone lets that build pass. |
| `ReleaseIntegrationTest` | `an upload at a snapshot version fails beside a release if its repository was chosen at a release version` | | `e` prints, in this order, that its project, its publication and its upload are at `1.0-SNAPSHOT` and its repository at a `file:` address, and that the three are at `1.0`; `:publishAndReleaseToMavenCentral :e:publishToMavenCentral` lists no task, the message of [5.7](#57-the-publication) names `:e` and the root's `enableAutomaticMavenCentralPublishing`, and no message names `:c` or `:d`. A check that reads the upload's version alone lets that build pass. |
| `ReleaseIntegrationTest` | `with isolated projects an upload without its release fails beside another project, and a release passes` | | With isolated projects the upload of the two libraries lists no task and names each with the second message of [5.7](#57-the-publication); `publishAndReleaseToMavenCentral` lists the three releases and has no "problem". |
| `ReleaseIntegrationTest` | `with isolated projects an upload of a library that is the build's one project passes` | | `publishToMavenCentral` lists `:prepareMavenCentralPublishing` and has no "problem". |
| `ReleaseIntegrationTest` | `an upload without its release does not create the task of the release` | | The library's script prints when Gradle creates its tasks: `publishToMavenCentral` creates `:prepareMavenCentralPublishing` and not `:enableAutomaticMavenCentralPublishing`. |
| `ReleaseIntegrationTest` | `with isolated projects an upload without its release fails in a library with a child project` | | With isolated projects `:publishToMavenCentral` lists no task, and names the root project, `sample`, with the second message of [5.7](#57-the-publication). The build holds the paths of the root project's tasks too: built as `::prepareMavenCentralPublishing`, which no task has, they would keep the check from running there, and the build would pass. |

#### `FrameworkVersionIntegrationTest.kt`

A build with another framework version of `build-base`, as a library gets it that asks for the plugins at two versions.
The directory with the one class stands for it: the real mixed-version resolution is for `acceptance` ([#12][i12], P1).

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.PluginIds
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
 * Integration tests - a build whose `build-base` is of another framework version, as a library gets it when it requests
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
        val script = LibrarySamples.script("", listOf(PluginIds.PUBLISHING))
        val sample = SampleProject.singleProject(PluginSource.Injected, "sample", script)
        val classpath = listOf(buildBase("0.9.0")) + injectedClasspath

        val output = ProjectWorkspace.create("fv").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).runner("help", "--info").withPluginClasspath(classpath)
                .buildAndFail().output
        }

        // Gradle writes "> " before the cause of a failure. \S+ stands for this module's own version.
        //language=RegExp
        val message = Regex("""> build-publishing \S+ cannot run with build-base 0\.9\.0: the plugins of the build """)
        assertTrue(message.containsMatchIn(output), output)
        // The base plugin logs this at info level when it is applied.
        assertFalse("spartanBuild: base plugin" in output, output)
    }
}
```

#### `PublicationIntegrationTest.kt`

Two libraries published to a directory by one build, one with the JVM library plugin before the publishing plugin and
one after it: the files of each, what is in them, and that the two differ in their name alone.

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.listDirectoryEntries
import kotlin.io.path.name
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - two libraries published to a directory by one build, `a` with the JVM library plugin before the
 * publishing plugin and `b` after it: the files of each, what is in them, and that the two differ in their name alone.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PublicationIntegrationTest {

    private lateinit var workspace: ProjectWorkspace

    @BeforeAll
    fun publishTheLibraries() {
        val body = LibrarySamples.published("1.0-SNAPSHOT")
        val modules = mapOf(
            "a" to LibrarySamples.script(body, listOf(PluginIds.JVM_LIBRARY, PluginIds.PUBLISHING)),
            "b" to LibrarySamples.script(body, listOf(PluginIds.PUBLISHING, PluginIds.JVM_LIBRARY)),
        )
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)

        workspace = ProjectWorkspace.create("pu").getOrThrow()
        workspace.write(sample.withGreeter("a").withGreeter("b")).getOrThrow()
        NestedBuild(workspace, PluginSource.Injected).build("publishAllPublicationsToLocalRepository")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    /**
     * The files a library was published with, its checksums and repository metadata aside, by what follows the version:
     * `.jar`, `-sources.jar`.
     */
    private fun published(library: String): Map<String, Path> {
        val directory = workspace.resolve("build/repository/com/example/$library/1.0-SNAPSHOT")
        // A snapshot's files carry the time and the number of the publication: a-1.0-20260101.120000-1-sources.jar.
        //language=RegExp
        val version = Regex("""^$library-1\.0-\d{8}\.\d{6}-\d+""")
        return directory.listDirectoryEntries()
            .filter { file -> version.containsMatchIn(file.name) && CHECKSUMS.none { file.name.endsWith(it) } }
            .associateBy { file -> file.name.replace(version, "") }
    }

    private fun entries(library: String, suffix: String): List<String> =
        JarClasses.entries(published(library).getValue(suffix)).getOrThrow()

    private fun pom(library: String): PomFile = PomFile.parse(published(library).getValue(".pom")).getOrThrow()

    @JUnitTest
    fun `a library is published with its jar, sources, API reference, POM and module metadata`() {
        assertEquals(setOf(".jar", "-sources.jar", "-javadoc.jar", ".pom", ".module"), published("a").keys)
        assertTrue("sample/Greeter.class" in entries("a", ".jar"))
        assertTrue(entries("a", "-sources.jar").any { it.endsWith("sample/Greeter.kt") })
        assertTrue("index.html" in entries("a", "-javadoc.jar"))
    }

    @JUnitTest
    fun `the published POM has the settings' entries and the library's dependencies`() {
        val pom = pom("a")

        assertEquals(
            listOf(
                "com.example",
                "a",
                "A sample.",
                "https://github.com/SpartanLaboratories/Sample",
                "Apache-2.0",
                "SpaSinghOut",
                "scm:git:https://github.com/SpartanLaboratories/Sample.git",
            ),
            listOf(
                "groupId", "artifactId", "description", "url", "licenses/license/name", "developers/developer/id",
                "scm/connection",
            ).map(pom::text),
        )
        assertEquals(listOf("kotlin-stdlib"), pom.dependencies().map { it.artifactId })
    }

    @JUnitTest
    fun `whichever plugin comes first, the published files are the same`() {
        assertEquals(published("a").keys, published("b").keys)
        // Each library's own name in its POM and in its .kotlin_module file is all that may differ.
        val poms = listOf("a", "b").map { library ->
            Files.readString(published(library).getValue(".pom"))
                .replace("<artifactId>$library</artifactId>", "").replace("<name>$library</name>", "")
        }
        assertEquals(poms[0], poms[1])
        listOf(".jar", "-sources.jar").forEach { suffix ->
            val names = listOf("a", "b").map { library ->
                entries(library, suffix).map { it.replace("com.example_$library.", "") }.sorted()
            }
            assertEquals(names[0], names[1], suffix)
        }
        val variants = listOf("a", "b").map { library ->
            ModuleMetadata.parse(published(library).getValue(".module")).getOrThrow().variantAttributes
        }
        assertEquals(variants[0], variants[1])
    }

    private companion object {
        val CHECKSUMS = listOf(".md5", ".sha1", ".sha256", ".sha512")
    }
}
```

#### `SigningIntegrationTest.kt`

A library at a release version: with a signing key every published file has its signature, and without one nothing is
published. The key is made for the test.

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.listDirectoryEntries
import kotlin.io.path.name
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a library at a release version: with a signing key every published file has its signature, and
 * without one nothing is published. The key is made for the test. A signing key of the machine would let the build
 * without one pass, so its failure also shows that none reaches a nested build.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class SigningIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var library: SampleProject

    @BeforeAll
    fun createTheLibrary() {
        val script = LibrarySamples.script(LibrarySamples.published("1.0"))
        library = SampleProject.singleProject(PluginSource.Injected, "sample", script).withGreeter()
        workspace = ProjectWorkspace.create("si").getOrThrow()
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `with a key every file of a release has its signature`() {
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        val signed = library.withGradleProperty("signingInMemoryKey", ThrowawayPgpKey.asPropertyValue(key))
            .withGradleProperty("signingInMemoryKeyPassword", PASSPHRASE)
        workspace.write(signed).getOrThrow()

        NestedBuild(workspace, PluginSource.Injected).build("publishAllPublicationsToLocalRepository")

        val published = workspace.resolve("build/repository/com/example/sample/1.0").listDirectoryEntries()
        val signatures = published.filter { it.name.endsWith(".asc") }
        val files = listOf(".jar", "-javadoc.jar", "-sources.jar", ".module", ".pom").map { "sample-1.0$it" }
        assertEquals(files.map { "$it.asc" }.toSet(), signatures.map { it.name }.toSet())
        assertTrue(published.map { it.name }.containsAll(files))
        signatures.forEach { assertTrue(Files.readString(it).startsWith("-----BEGIN PGP SIGNATURE-----"), it.name) }
    }

    @JUnitTest
    fun `without a key a release is not published`() {
        workspace.write(library).getOrThrow()

        val result = NestedBuild(workspace, PluginSource.Injected)
            .buildAndFail("publishAllPublicationsToLocalRepository")

        assertEquals(TaskOutcome.FAILED, result.task(":signMavenPublication")?.outcome)
        assertNull(result.task(":publishMavenPublicationToLocalRepository"))
        assertTrue("because it has no configured signatory" in result.output, result.output)
    }

    private companion object {
        const val PASSPHRASE = "sample"
    }
}
```

#### `ApiDocsIntegrationTest.kt`

The API references of one build's libraries, generated by Dokka: a documented one, an undocumented class and a broken
link, which fail, and a class that inherits a private property of a type its own library does not see. The last settles
A8.

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the API references of one build's libraries, generated by Dokka: the theme, the footer and the
 * link to the source on a page of a documented one; an undocumented class and a broken link, which fail; and a class
 * that inherits a private property of a type its own library does not see, which passes.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ApiDocsIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var result: BuildResult

    @BeforeAll
    fun generateTheReferences() {
        val modules = listOf("documented", "undocumented", "broken", "hidden").associateWith { LibrarySamples.script() }
            .plus("parent" to dependsOn("implementation", ":hidden"))
            .plus("child" to dependsOn("api", ":parent"))
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withFile("docs/dokka/styles/theme.css", ":root { --sample: 1; }\n")
            .withFile("docs/brand/mark.svg", """<svg xmlns="http://www.w3.org/2000/svg"/>""")
            .withGreeter("documented")
            .withClass("undocumented", "public class Undocumented")
            .withClass("broken", "/** See [Missing]. */ public class Broken")
            .withClass("hidden", "/** Not on the child's class path. */ public class Hidden")
            .withClass("parent", "/** A parent. */ public abstract class Parent { private val hidden = Hidden() }")
            .withClass("child", "/** A child. */ public abstract class Child : Parent()")

        workspace = ProjectWorkspace.create("ad").getOrThrow()
        workspace.write(sample).getOrThrow()
        result = NestedBuild(workspace, PluginSource.Injected)
            .buildAndFail("dokkaGeneratePublicationHtml", "--continue")
    }

    private fun dependsOn(configuration: String, module: String): String =
        LibrarySamples.script(LibrarySamples.SETTINGS + """dependencies { $configuration(project("$module")) }""")

    private fun SampleProject.withClass(module: String, code: String): SampleProject =
        withFile("$module/src/main/kotlin/sample/Sample.kt", "package sample; $code")

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun outcome(module: String): TaskOutcome? = result.task(":$module:dokkaGeneratePublicationHtml")?.outcome

    @JUnitTest
    fun `a documented library's pages have the theme, the footer and the links to its source`() {
        assertEquals(TaskOutcome.SUCCESS, outcome("documented"), result.output)

        val reference = workspace.resolve("documented/build/dokka/html")
        assertTrue(Files.isRegularFile(reference.resolve("styles/theme.css")))
        assertTrue(Files.isRegularFile(reference.resolve("images/mark.svg")))
        val page = Files.readString(reference.resolve("documented/sample/-greeter/greet.html"))
        listOf(
            "styles/theme.css",
            "&copy; 2026 Sample",
            "https://github.com/SpartanLaboratories/Sample/blob/HEAD/documented/src/main/kotlin/sample/Greeter.kt#L7",
        ).forEach { assertTrue(it in page, page) }
    }

    @JUnitTest
    fun `an undocumented class and a broken link fail their libraries`() {
        assertEquals(TaskOutcome.FAILED, outcome("undocumented"))
        assertTrue("Undocumented: sample/Undocumented" in result.output, result.output)
        assertEquals(TaskOutcome.FAILED, outcome("broken"))
        assertTrue("Couldn't resolve link: [Missing]" in result.output, result.output)
    }

    @JUnitTest
    fun `a private property inherited from another library does not fail the reference`() {
        assertEquals(TaskOutcome.SUCCESS, outcome("parent"), result.output)
        assertEquals(TaskOutcome.SUCCESS, outcome("child"), result.output)
    }
}
```

#### `MissingSettingIntegrationTest.kt`

A library that states none of the required settings: a build that needs none of them passes, and of `check` the two
tasks that need one fail and name it, while everything else runs. A library without the address of its repository
fails at its POM alone, and so does one whose address is not a GitHub repository's, whose API reference is still made
and whose configuration is still cached.

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.BuildVersions
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a library that states none of the required settings: a build that needs none of them passes, and
 * of `check` the two tasks that need one fail and name it, while everything else runs.
 */
class MissingSettingIntegrationTest {

    private fun nestedBuild(start: NestedBuild.() -> BuildResult): BuildResult {
        val library = SampleProject.singleProject(PluginSource.Injected, "sample", LibrarySamples.script(""))
        return ProjectWorkspace.create("ms").getOrThrow().use { workspace ->
            workspace.write(library.withGreeter()).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).start()
        }
    }

    @JUnitTest
    fun `a build that needs none of them passes, and says at info level where the plugin is applied`() {
        val output = nestedBuild { build("help", "--info") }.output

        assertTrue("spartanBuild: publishing plugin ${BuildVersions.FRAMEWORK} applied in :" in output, output)
    }

    @JUnitTest
    fun `without the required settings only the POM and the API reference fail, and each names its setting`() {
        // apiCheck needs the recorded API, which the sample does not have.
        val result = nestedBuild { buildAndFail("check", "-x", "apiCheck", "--continue") }

        assertEquals(
            setOf(":generatePomFileForMavenPublication", ":dokkaGeneratePublicationHtml"),
            result.taskPaths(TaskOutcome.FAILED).toSet(),
        )
        assertTrue(":detektMain" in result.taskPaths(TaskOutcome.SUCCESS), result.output)
        listOf(
            "> spartanBuild.apiDocs.footer has no value. It takes the text at the foot of every page.",
            "> spartanBuild.pom.description has no value. It takes what the library does, in a sentence.",
        ).forEach { assertTrue(it in result.output, result.output) }
    }
}
```

#### `SettingsBlocksIntegrationTest.kt`

The plugin's blocks in a library's build script: each opens inside `spartanBuild` by its name, with the blocks and
settings it holds, and none opens inside another. Inside `customize` Gradle's own blocks of the POM open, and none of
the plugin's. It settles the accessor and the marker of A4.

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the plugin's blocks in a library's build script: each opens inside `spartanBuild` by its name,
 * with the blocks and settings it holds, and none opens inside another. Inside `customize` Gradle's own blocks of the
 * POM open, and none of the plugin's.
 */
class SettingsBlocksIntegrationTest {

    private fun sample(script: String): SampleProject =
        SampleProject.singleProject(PluginSource.Injected, "sample", LibrarySamples.script(script))

    @JUnitTest
    fun `a script opens every block by its name and reads a setting back`() {
        //language=kotlin
        val script = """
            |spartanBuild {
            |    repository {
            |        url = "https://github.com/SpartanLaboratories/Sample"
            |        defaultBranch = "main"
            |    }
            |    pom {
            |        name = "Sample"
            |        description = "A sample."
            |        inceptionYear = "2026"
            |        license { name = "MIT"; url = "https://example.com/license" }
            |        developer { id = "jane"; name = "Jane Doe"; url = "https://example.com/jane" }
            |        organization { name = "Example"; url = "https://example.com" }
            |        customize {
            |            issueManagement { url = "https://example.com/issues" }
            |            licenses { license { name = "Other"; url = "https://example.com/other" } }
            |            developers { developer { id = "joe"; name = "Joe Doe" } }
            |        }
            |    }
            |    apiDocs {
            |        styleSheets.from("own.css")
            |        assets = files("own.svg")
            |        footer = "&copy; 2026 Sample"
            |    }
            |    checks { }
            |}
            |println("the licence is " + spartanBuild.pom.license.name.get())
            |""".trimMargin()

        val output = ProjectWorkspace.create("sb").getOrThrow().use { workspace ->
            workspace.write(sample(script)).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).build("help").output
        }

        assertTrue("the licence is MIT" in output, output)
    }

    @JUnitTest
    fun `a block does not open inside another`() {
        // Blocks inside another block, and the one of them that does not open there.
        val misplaced = mapOf(
            "pom { repository { } }" to "repository",
            "apiDocs { pom { } }" to "pom",
            "checks { repository { } }" to "repository",
            "pom { license { developer { } } }" to "developer",
            "repository { pom { } }" to "pom",
            "pom { developer { license { } } }" to "license",
            "pom { organization { developer { } } }" to "developer",
            "pom { customize { license { } } }" to "license",
            "pom { customize { developer { } } }" to "developer",
        )
        val script = misplaced.keys.joinToString("\n") { "spartanBuild { $it }" }

        val output = ProjectWorkspace.create("sc").getOrThrow().use { workspace ->
            workspace.write(sample(script)).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).buildAndFail("help").output
        }

        assertTrue("Script compilation error" in output, output)
        // Gradle shows each line of the script that does not compile, and its error on the next line.
        val errors = output.lines().zipWithNext()
        misplaced.forEach { (blocks, refused) ->
            val error = errors.firstOrNull { (line) -> line.endsWith("spartanBuild { $blocks }") }?.second.orEmpty()
            assertTrue("$refused(" in error, output)
            assertTrue("cannot be called in this context with an implicit receiver" in error, output)
        }
    }
}
```

#### `BuildFeaturesIntegrationTest.kt`

Gradle's configuration cache and isolated projects, and the tasks that a build creates, in three builds that publish two
libraries with a theme to a directory.

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.LibrarySamples.withGreeter
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - Gradle's configuration cache and isolated projects, in a build that publishes two libraries with
 * a theme to a directory. The first build stores the cache with no problem, and creates neither of the Maven publish
 * plugin's tasks for an upload to Maven Central. The second reuses it and does not generate the API references again.
 * The third has one more style sheet, which reaches the pages.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class BuildFeaturesIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult
    private lateinit var third: BuildResult

    @BeforeAll
    fun buildThreeTimes() {
        // At a snapshot version and without a key nothing is signed.
        val body = LibrarySamples.published("1.0-SNAPSHOT") + LibrarySamples.CREATED
        val modules = MODULES.associateWith { LibrarySamples.script(body) }
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withFile("docs/dokka/styles/theme.css", ":root { --sample: 1; }\n")
            .withFile("docs/brand/mark.svg", """<svg xmlns="http://www.w3.org/2000/svg"/>""")
        workspace = ProjectWorkspace.create("bf").getOrThrow()
        workspace.write(sample.withGreeter("a").withGreeter("b")).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        first = build.build(*ARGUMENTS)
        second = build.build(*ARGUMENTS)
        Files.writeString(workspace.resolve("docs/dokka/styles/added.css"), ":root { --added: 1; }\n")
        third = build.build(*ARGUMENTS)
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun BuildResult.references(): List<TaskOutcome?> =
        MODULES.map { task(":$it:dokkaGeneratePublicationHtml")?.outcome }

    @JUnitTest
    fun `the plugin works with isolated projects, and the configuration cache is reused`() {
        listOf("Isolated Projects is an incubating feature.", "Configuration cache entry stored.").forEach {
            assertTrue(it in first.output, first.output)
        }
        assertFalse("problem" in first.output, first.output)
        assertTrue("Configuration cache entry reused." in second.output, second.output)
        MODULES.forEach {
            assertEquals(TaskOutcome.SUCCESS, second.task(":$it:publishMavenPublicationToLocalRepository")?.outcome)
        }
    }

    @JUnitTest
    fun `a build that does not upload to Maven Central creates neither task of the upload`() {
        MODULES.forEach {
            assertTrue(":$it:publishMavenPublicationToLocalRepository created" in first.output, first.output)
            listOf("prepareMavenCentralPublishing", "enableAutomaticMavenCentralPublishing").forEach { task ->
                assertFalse(":$it:$task created" in first.output, first.output)
            }
        }
    }

    @JUnitTest
    fun `a second build finds the API reference up to date`() {
        assertEquals(MODULES.map { TaskOutcome.SUCCESS }, first.references(), first.output)
        assertEquals(MODULES.map { TaskOutcome.UP_TO_DATE }, second.references(), second.output)
    }

    @JUnitTest
    fun `a style sheet added between two builds reaches the pages`() {
        assertEquals(MODULES.map { TaskOutcome.SUCCESS }, third.references(), third.output)
        MODULES.forEach {
            val reference = workspace.resolve("$it/build/dokka/html")
            assertTrue(Files.isRegularFile(reference.resolve("styles/added.css")), it)
            val page = Files.readString(reference.resolve("index.html"))
            listOf("styles/theme.css", "styles/added.css").forEach { sheet -> assertTrue(sheet in page, page) }
        }
    }

    private companion object {
        val MODULES = listOf("a", "b")
        val ARGUMENTS = arrayOf(
            "publishAllPublicationsToLocalRepository", "dokkaGeneratePublicationHtml",
            "-Dorg.gradle.unsafe.isolated-projects=true",
        )
    }
}
```

#### `ReleaseIntegrationTest.kt`

The one upload of a build, with dry runs: no task runs, and nothing is signed or uploaded. The builds that upload a
module at a snapshot version give a stand-in account, which Gradle asks for before any task runs where the Maven publish
plugin's repository is Central's repository of snapshots, and which reaches nothing. The library in the root project of
the third build has the Kotlin plugin alone, since the JVM library plugin's binary-compatibility check fails in a
project with a library below it ([#7][i7], [`plan.md`](../7-jvm-library-plugin/plan.md#2-current-state) section 2). The
three libraries below it print their versions and the scheme of their repository's address once the task graph is ready,
which Gradle does also where the plugin's check has failed, and each test asserts the lines its premise rests on. `d`
takes away the value of its upload's input `version` through the task's property, by its name, since the task's class is
`internal` to the Maven publish plugin: the check then finds no version, as it would under a Maven publish plugin that
names the input otherwise. `e` sets its version in an `afterEvaluate` action, after the Maven publish plugin has chosen
its repository, and again in a `whenReady` action after the plugin's check, and prints its line before and after the
second. The scripts of the three are in the companion object, beside the print, which keeps the method that runs the
builds within detekt's length. The library of the build of one library takes `ONE_LIBRARY` from the companion object, a
script with `LibrarySamples.CREATED`, and prints when Gradle creates its upload's task or its release's.

```kotlin
package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 2. Intended Function
import org.gradle.testkit.runner.BuildResult
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a build of two libraries and a platform, a build of one library, and a build of a library in the
 * root project with three libraries below it, run with `--dry-run`, so that no task runs and nothing is uploaded. The
 * platform has the Maven publish plugin's own, whose Gradle properties make its upload a release. A build that would
 * release a library with the release of another module fails before any task runs, and names both and no other library:
 * also where the library's publication is at a snapshot version and its upload is not, where its upload has no
 * version, and where its version is a snapshot when the check runs but was not when the Maven publish plugin chose its
 * repository. A release of every module passes, as do an upload of the libraries alone and an upload at a snapshot
 * version. With Gradle's isolated projects an upload without its release fails where the build has another project,
 * also one below the library, and passes where the library is the build's one project, without creating the task of
 * the library's release.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReleaseIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var single: ProjectWorkspace
    private lateinit var parent: ProjectWorkspace
    private lateinit var beside: BuildResult
    private lateinit var everyRelease: BuildResult
    private lateinit var libraries: BuildResult
    private lateinit var mixed: BuildResult
    private lateinit var snapshot: BuildResult
    private lateinit var isolatedUpload: BuildResult
    private lateinit var isolatedRelease: BuildResult
    private lateinit var alone: BuildResult
    private lateinit var snapshotPublication: BuildResult
    private lateinit var noUploadVersion: BuildResult
    private lateinit var snapshotAtCheck: BuildResult
    private lateinit var isolatedRoot: BuildResult

    @BeforeAll
    fun buildTwelveTimes() {
        //language=kotlin
        val platform = """
            |plugins {
            |    id("java-platform")
            |    id("com.vanniktech.maven.publish")
            |}
            |""".trimMargin()
        val modules = mapOf("a" to LibrarySamples.script(), "b" to LibrarySamples.script(), "platform" to platform)
        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGradleProperty("group", "com.example")
            .withGradleProperty("version", "1.0")
            .withGradleProperty("mavenCentralPublishing", "true")
            .withGradleProperty("mavenCentralAutomaticPublishing", "true")
        workspace = ProjectWorkspace.create("re").getOrThrow()
        workspace.write(sample).getOrThrow()

        val build = NestedBuild(workspace, PluginSource.Injected)
        beside = build.buildAndFail("publishToMavenCentral", DRY_RUN)
        everyRelease = build.build("publishAndReleaseToMavenCentral", DRY_RUN)
        libraries = build.build(":a:publishToMavenCentral", ":b:publishToMavenCentral", DRY_RUN)
        mixed = build.buildAndFail(":a:publishAndReleaseToMavenCentral", ":b:publishToMavenCentral", DRY_RUN)
        // A snapshot goes to a repository of Maven Central that asks for the account before any task runs.
        snapshot = build.build(
            "publishToMavenCentral", DRY_RUN, "-Pversion=1.0-SNAPSHOT",
            "-PmavenCentralUsername=sample", "-PmavenCentralPassword=sample",
        )
        isolatedUpload = build.buildAndFail(":a:publishToMavenCentral", ":b:publishToMavenCentral", DRY_RUN, ISOLATED)
        isolatedRelease = build.build("publishAndReleaseToMavenCentral", DRY_RUN, ISOLATED)

        val library = SampleProject.singleProject(PluginSource.Injected, "sample", ONE_LIBRARY)
            .withGradleProperty("group", "com.example")
            .withGradleProperty("version", "1.0")
        single = ProjectWorkspace.create("rs").getOrThrow()
        single.write(library).getOrThrow()
        alone = NestedBuild(single, PluginSource.Injected).build("publishToMavenCentral", DRY_RUN, ISOLATED)

        // The root library has the Kotlin plugin alone: the JVM library plugin's binary-compatibility check takes in
        // every project below the one it is applied in, which fails beside a library there.
        val root = LibrarySamples.script(plugins = listOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING))
        val below = mapOf(
            "c" to LibrarySamples.script(PUBLICATION_AT_SNAPSHOT),
            "d" to LibrarySamples.script(NO_UPLOAD_VERSION),
            "e" to LibrarySamples.script(SNAPSHOT_AT_CHECK),
        )
        val parentAndChild = SampleProject.multiProject(PluginSource.Injected, "sample", root, below)
            .withGradleProperty("group", "com.example")
            .withGradleProperty("version", "1.0")
        parent = ProjectWorkspace.create("rp").getOrThrow()
        parent.write(parentAndChild).getOrThrow()
        val parentBuild = NestedBuild(parent, PluginSource.Injected)
        snapshotPublication =
            parentBuild.buildAndFail(":publishAndReleaseToMavenCentral", ":c:publishToMavenCentral", DRY_RUN)
        noUploadVersion = parentBuild.buildAndFail(
            ":publishAndReleaseToMavenCentral", ":d:publishToMavenCentral", DRY_RUN,
            "-PmavenCentralUsername=sample", "-PmavenCentralPassword=sample",
        )
        snapshotAtCheck =
            parentBuild.buildAndFail(":publishAndReleaseToMavenCentral", ":e:publishToMavenCentral", DRY_RUN)
        isolatedRoot = parentBuild.buildAndFail(":publishToMavenCentral", DRY_RUN, ISOLATED)
    }

    @AfterAll
    fun closeTheWorkspaces() {
        if (::workspace.isInitialized) workspace.close()
        if (::single.isInitialized) single.close()
        if (::parent.isInitialized) parent.close()
    }

    // A dry run names each task it would run on a line of its own, and reports none to the test.
    private fun BuildResult.listedTasks(): Set<String> =
        output.lines().filter { it.endsWith(" SKIPPED") }.map { it.removeSuffix(" SKIPPED") }.toSet()

    @JUnitTest
    fun `an upload of the libraries beside the platform's release fails before any task runs, and names both`() {
        assertEquals(emptySet(), beside.listedTasks(), beside.output)
        listOf(":a", ":b").forEach {
            assertTrue(
                "Project '$it' would be released to Maven Central: the build uploads its modules as one " +
                    "deployment, and task ':platform:enableAutomaticMavenCentralPublishing' releases all of it. " +
                    "Release this module as well, with its publishAndReleaseToMavenCentral, or upload it in a build " +
                    "that releases nothing." in beside.output,
                beside.output,
            )
        }
    }

    @JUnitTest
    fun `a release of every module passes, and so does an upload of the libraries alone`() {
        val releases = MODULES.map { ":$it:enableAutomaticMavenCentralPublishing" }
        assertTrue(everyRelease.listedTasks().containsAll(releases), everyRelease.output)
        assertFalse("problem" in everyRelease.output, everyRelease.output)
        val uploads = libraries.listedTasks()
        assertTrue(uploads.containsAll(UPLOADS), libraries.output)
        assertFalse(uploads.any { it.endsWith(":enableAutomaticMavenCentralPublishing") }, libraries.output)
    }

    @JUnitTest
    fun `a release of one library and an upload of the other fails, and names the other`() {
        assertEquals(emptySet(), mixed.listedTasks(), mixed.output)
        assertTrue(
            "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':a:enableAutomaticMavenCentralPublishing' releases all of it." in mixed.output,
            mixed.output,
        )
    }

    @JUnitTest
    fun `at a snapshot version an upload beside the platform's release passes`() {
        val tasks = snapshot.listedTasks()
        assertTrue(":platform:enableAutomaticMavenCentralPublishing" in tasks, snapshot.output)
        assertTrue(tasks.containsAll(listOf(":a:prepareMavenCentralPublishing", ":b:prepareMavenCentralPublishing")))
    }

    @JUnitTest
    fun `an upload at a release version fails beside a release, though its publication is at a snapshot version`() {
        val premise = ":c: project 1.0, publication 1.0-SNAPSHOT, upload 1.0, repository file."
        assertTrue(premise in snapshotPublication.output.lines(), snapshotPublication.output)
        assertEquals(emptySet(), snapshotPublication.listedTasks(), snapshotPublication.output)
        assertTrue(
            "Project ':c' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':enableAutomaticMavenCentralPublishing' releases all of it." in snapshotPublication.output,
            snapshotPublication.output,
        )
        listOf(":d", ":e").forEach {
            assertFalse("Project '$it' would be released" in snapshotPublication.output, snapshotPublication.output)
        }
    }

    @JUnitTest
    fun `an upload with no version fails beside a release, though its project is at a snapshot version`() {
        val premise = ":d: project 1.0-SNAPSHOT, publication 1.0-SNAPSHOT, upload null, repository https."
        assertTrue(premise in noUploadVersion.output.lines(), noUploadVersion.output)
        assertEquals(emptySet(), noUploadVersion.listedTasks(), noUploadVersion.output)
        assertTrue(
            "Project ':d' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':enableAutomaticMavenCentralPublishing' releases all of it." in noUploadVersion.output,
            noUploadVersion.output,
        )
        listOf(":c", ":e").forEach {
            assertFalse("Project '$it' would be released" in noUploadVersion.output, noUploadVersion.output)
        }
    }

    @JUnitTest
    fun `an upload at a snapshot version fails beside a release if its repository was chosen at a release version`() {
        val premises = listOf(
            ":e: project 1.0-SNAPSHOT, publication 1.0-SNAPSHOT, upload 1.0-SNAPSHOT, repository file.",
            ":e: project 1.0, publication 1.0, upload 1.0, repository file.",
        )
        assertEquals(premises, snapshotAtCheck.output.lines().filter { it.startsWith(":e: ") }, snapshotAtCheck.output)
        assertEquals(emptySet(), snapshotAtCheck.listedTasks(), snapshotAtCheck.output)
        assertTrue(
            "Project ':e' would be released to Maven Central: the build uploads its modules as one deployment, and " +
                "task ':enableAutomaticMavenCentralPublishing' releases all of it." in snapshotAtCheck.output,
            snapshotAtCheck.output,
        )
        listOf(":c", ":d").forEach {
            assertFalse("Project '$it' would be released" in snapshotAtCheck.output, snapshotAtCheck.output)
        }
    }

    @JUnitTest
    fun `with isolated projects an upload without its release fails beside another project, and a release passes`() {
        assertEquals(emptySet(), isolatedUpload.listedTasks(), isolatedUpload.output)
        listOf(":a", ":b").forEach {
            assertTrue(
                "Project '$it' is uploaded to Maven Central without its release, and with Gradle's isolated projects " +
                    "the plugin cannot see whether another module releases the build's upload." in
                    isolatedUpload.output,
                isolatedUpload.output,
            )
        }
        val releases = MODULES.map { ":$it:enableAutomaticMavenCentralPublishing" }
        assertTrue(isolatedRelease.listedTasks().containsAll(releases), isolatedRelease.output)
        assertFalse("problem" in isolatedRelease.output, isolatedRelease.output)
    }

    @JUnitTest
    fun `with isolated projects an upload of a library that is the build's one project passes`() {
        assertTrue(":prepareMavenCentralPublishing" in alone.listedTasks(), alone.output)
        assertFalse("problem" in alone.output, alone.output)
    }

    @JUnitTest
    fun `an upload without its release does not create the task of the release`() {
        assertTrue(":prepareMavenCentralPublishing created" in alone.output, alone.output)
        assertFalse(":enableAutomaticMavenCentralPublishing created" in alone.output, alone.output)
    }

    @JUnitTest
    fun `with isolated projects an upload without its release fails in a library with a child project`() {
        assertEquals(emptySet(), isolatedRoot.listedTasks(), isolatedRoot.output)
        assertTrue(
            "Root project 'sample' is uploaded to Maven Central without its release, and with Gradle's isolated " +
                "projects the plugin cannot see whether another module releases the build's upload." in
                isolatedRoot.output,
            isolatedRoot.output,
        )
    }

    private companion object {
        val MODULES = listOf("a", "b", "platform")
        val UPLOADS = listOf(":a:publishToMavenCentral", ":b:publishToMavenCentral")
        const val DRY_RUN = "--dry-run"
        const val ISOLATED = "-Dorg.gradle.unsafe.isolated-projects=true"

        // The library of the build of one library prints a line when Gradle creates its upload's task or its release's.
        val ONE_LIBRARY = LibrarySamples.script(LibrarySamples.SETTINGS + LibrarySamples.CREATED)

        // A library below the root prints, once the task graph is ready, the version of its project, of its publication
        // and of its upload, and the scheme of its repository's address: file for a directory on this machine.
        //language=kotlin
        val VERSIONS = """
            |gradle.taskGraph.whenReady {
            |    val publication = publishing.publications.getByName<MavenPublication>("maven").version
            |    val upload = tasks.getByName("prepareMavenCentralPublishing").inputs.properties["version"]
            |    val repository = publishing.repositories.getByName<MavenArtifactRepository>("mavenCentral").url
            |    println(
            |        path + ": project " + version + ", publication " + publication + ", upload " + upload +
            |            ", repository " + repository.scheme + ".",
            |    )
            |}
            |""".trimMargin()

        // The upload of c is at the project's version, 1.0, and its publication at a snapshot version.
        //language=kotlin
        val PUBLICATION_AT_SNAPSHOT = LibrarySamples.SETTINGS + """
            |publishing { publications.withType<MavenPublication>().configureEach { version = "1.0-SNAPSHOT" } }
            |""".trimMargin() + VERSIONS

        // The project d is at a snapshot version, and the input `version` of its upload is set to no value. The check
        // finds no version there, as it would under a Maven publish plugin that names the input otherwise.
        //language=kotlin
        val NO_UPLOAD_VERSION = LibrarySamples.SETTINGS + """
            |version = "1.0-SNAPSHOT"
            |tasks.named("prepareMavenCentralPublishing") { (property("version") as Property<*>).set(null) }
            |""".trimMargin() + VERSIONS

        // The library e is at 1.0 when the Maven publish plugin chooses its repository, which it does before the
        // script's own afterEvaluate actions run; at a snapshot version when the check runs; and at 1.0 again after it.
        //language=kotlin
        val SNAPSHOT_AT_CHECK = LibrarySamples.SETTINGS + """
            |afterEvaluate { version = "1.0-SNAPSHOT" }
            |""".trimMargin() + VERSIONS + """
            |gradle.taskGraph.whenReady { version = "1.0" }
            |""".trimMargin() + VERSIONS
    }
}
```

### The helpers' tests, and the changed tests of the landed modules

The new test classes, the changed ones and the one that gains a test are all in stage `helpers`, but for
`RootBuildFilesGatingTest`, which is stage `plugin`, and for `InMemoryProjectsGatingTest` and a sentence of the KDoc of
`BuildSupportGatingTest`, which are stage `shared-deployment`, and for the fifth test of `RepositoryFilesComponentTest`,
which is stage `exact-tests`. The helpers' tests:

#### `test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/RepositoryFilesComponentTest.kt`

Six tests, in the component set: `the property is buildframework_repository_dir`,
`the repository directory is the one the property names`, `without the property the failure names it`,
`a catalog's version is the one of the line that starts with its key`,
`a key is read as it is written, also where it holds a dot` and `a key with no line or with two fails`. Each test sets
the property it needs, and the class restores the original after each test. The fifth reads `kotlin.logging` from a
catalog whose line before starts with `kotlinXlogging`, which the key would match as well if its dot matched any
character.

```kotlin
package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.REPOSITORY_PROPERTY
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the repository's files over a repository written in the test: the directory the system property
 * names, the failure without the property, and a catalog's version read from its one line.
 */
class RepositoryFilesComponentTest {

    @TempDir lateinit var repository: File

    // The tasks that run this class differ in whether they set the property, so each test sets its own.
    private val property: String? = System.getProperty(REPOSITORY_PROPERTY)

    @AfterEach
    fun restoreTheProperty() {
        if (property == null) {
            System.clearProperty(REPOSITORY_PROPERTY)
        } else {
            System.setProperty(REPOSITORY_PROPERTY, property)
        }
    }

    private fun writeCatalog(text: String) {
        repository.resolve("gradle/libs.versions.toml").apply { parentFile.mkdirs() }.writeText(text)
    }

    @JUnitTest
    fun `the property is buildframework_repository_dir`() {
        assertEquals("buildframework.repository.dir", REPOSITORY_PROPERTY)
    }

    @JUnitTest
    fun `the repository directory is the one the property names`() {
        System.setProperty(REPOSITORY_PROPERTY, repository.path)

        assertEquals(repository, repositoryDirectory)
    }

    @JUnitTest
    fun `without the property the failure names it`() {
        System.clearProperty(REPOSITORY_PROPERTY)

        val failure = assertFailsWith<IllegalStateException> { repositoryDirectory }

        assertEquals(
            "System property buildframework.repository.dir is not set; run the test through the gatingTest or test " +
                "task of its module",
            failure.message,
        )
    }

    @JUnitTest
    fun `a catalog's version is the one of the line that starts with its key`() {
        //language=TOML
        writeCatalog("[versions]\nkotlin = \"2.5.0\"\nkotlin-logging = \"8.0\"\n# dokka = \"1.0\"\ndokka = \"2.3.1\"\n")
        System.setProperty(REPOSITORY_PROPERTY, repository.path)

        assertEquals("2.5.0", catalogVersion("kotlin"))
        assertEquals("2.3.1", catalogVersion("dokka", repository))
    }

    @JUnitTest
    fun `a key is read as it is written, also where it holds a dot`() {
        //language=TOML
        writeCatalog("[versions]\nkotlinXlogging = \"8.0\"\nkotlin.logging = \"9.0\"\n")

        assertEquals("9.0", catalogVersion("kotlin.logging", repository))
    }

    @JUnitTest
    fun `a key with no line or with two fails`() {
        //language=TOML
        writeCatalog("[versions]\ndokka = \"2.3.0\"\ndokka = \"2.3.1\"\n")

        assertFailsWith<NoSuchElementException> { catalogVersion("kotlin", repository) }
        assertFailsWith<IllegalArgumentException> { catalogVersion("dokka", repository) }
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/InMemoryProjectsComponentTest.kt`

Three tests, in the component set: `the project has the plugins asked for and no other`,
`the project's directory keeps the test's files, and the Gradle user home is the test's own` and
`a plugin the class path does not hold fails`. It is in `build-base` because the harness's own test JVMs bind slf4j to
logback, where an in-memory project does not run.

```kotlin
package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.plugins.UnknownPluginException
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
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - an in-memory project with Gradle's own plugins: it has the plugins asked for and no other, its
 * directory and its Gradle user home are the test's own, and an unknown plugin fails.
 */
// The helper is the test harness's. Its tests are here because the harness's own test JVMs bind slf4j to logback, where
// an in-memory project cannot run.
class InMemoryProjectsComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the project has the plugins asked for and no other`() {
        val project = inMemoryProject(directory, "java-library", "maven-publish")

        assertTrue(project.pluginManager.hasPlugin("java-library"))
        assertTrue(project.pluginManager.hasPlugin("maven-publish"))
        assertFalse(project.pluginManager.hasPlugin("signing"))
        assertEquals(project, project.rootProject)
    }

    @JUnitTest
    fun `the project's directory keeps the test's files, and the Gradle user home is the test's own`() {
        directory.resolve("project/docs").mkdirs()
        directory.resolve("project/docs/a.txt").writeText("text")

        val project = inMemoryProject(directory)

        assertEquals("text", project.file("docs/a.txt").readText())
        assertEquals(directory.resolve("project").canonicalFile, project.projectDir.canonicalFile)
        assertEquals(directory.resolve("home").canonicalFile, project.gradle.gradleUserHomeDir.canonicalFile)
    }

    @JUnitTest
    fun `a plugin the class path does not hold fails`() {
        assertFailsWith<UnknownPluginException> { inMemoryProject(directory, "sample.unknown") }
    }
}
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/InMemoryProjectsGatingTest.kt`

One test, in the gating set: `an in-memory project has the plugin asked for, in the test's own directory`. It is the
gating check of the harness's `inMemoryProject`, which `BuildSupportGatingTest` leaves out, and it is in `build-base`
for the reason the component test above is.

```kotlin
package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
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

/** Gating tests - the test harness's in-memory project: it has the plugin asked for, in the test's own directory. */
// The helper is the test harness's. Its check is here because the harness's own test JVMs bind slf4j to logback, where
// an in-memory project cannot run.
class InMemoryProjectsGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `an in-memory project has the plugin asked for, in the test's own directory`() {
        val project = inMemoryProject(directory, "java-library")

        assertTrue(project.pluginManager.hasPlugin("java-library"))
        assertEquals(directory.resolve("project").canonicalFile, project.projectDir.canonicalFile)
    }
}
```

The changed files, with their diffs:

#### `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt`

The two lists name the module.

```diff
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
@@ -90,7 +90,7 @@
         val settings = readRepositoryFile("settings.gradle.kts")
 
         assertEquals(
-            listOf("build-base", "build-jvm-library", "test-harness"),
+            listOf("build-base", "build-jvm-library", "build-publishing", "test-harness"),
             // The parenthesis follows `include` at once, so an includeBuild(...) is not a match.
             //language=RegExp
             Regex("""include\("([^"]+)"\)""").findAll(settings).map { it.groupValues[1] }.toList(),
@@ -178,7 +178,7 @@
     @JUnitTest
     fun `the root Dokka aggregate has each published Kotlin module`() {
         assertEquals(
-            listOf(":build-base", ":build-jvm-library"),
+            listOf(":build-base", ":build-jvm-library", ":build-publishing"),
             //language=RegExp
             Regex("""dokka\(project\("([^"]+)"\)\)""").findAll(readRepositoryFile("build.gradle.kts"))
                 .map { it.groupValues[1] }.toList(),
```

#### `test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt`

The test of the constant's value goes, because the constant is the harness's now and `RepositoryFilesComponentTest`
has it.

```diff
--- a/test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt
+++ b/test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt
@@ -122,11 +122,6 @@
     }
 
     @JUnitTest
-    fun `the property is buildframework_repository_dir`() {
-        assertEquals("buildframework.repository.dir", BuildLogicSource.REPOSITORY_PROPERTY)
-    }
-
-    @JUnitTest
     fun `a repository without src main is a failure`() {
         write("build-logic/settings.gradle.kts", "// settings\n")
         write("build-logic/build.gradle.kts", "// build script\n")
```

#### `test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt`

The gating test `a catalog's version is read by its key`; the KDoc counts six readers and says where the in-memory
project's gating check is.

```diff
--- a/test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt
+++ b/test-harness/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildSupportGatingTest.kt
@@ -13,6 +13,7 @@
 import com.spartanlabs.testing.support.build.SampleProject
 import com.spartanlabs.testing.support.build.TestReports
 import com.spartanlabs.testing.support.build.ThrowawayPgpKey
+import com.spartanlabs.testing.support.build.catalogVersion
 import com.spartanlabs.testing.support.build.kotlinString
 //endregion
 
@@ -44,7 +45,9 @@
  * Gating tests - one check of each part of the harness, over a temporary directory, starting no build and with every
  * input from outside the test given by the test: the Kotlin quoting, a file repository's statement, the plugin requests
  * of both plugin sources, a single-project sample's files, a workspace that writes a sample and closes, a nested
- * build's runner, a throwaway key and its property form, and the five readers, each on the smallest file it parses.
+ * build's runner, a throwaway key and its property form, and the six readers, each on the smallest file it parses. The
+ * in-memory project's check is in `build-base`: an in-memory project cannot run in this module's test JVMs, which bind
+ * slf4j to logback.
  */
 class BuildSupportGatingTest {
 
@@ -183,6 +186,15 @@
         }
     }
 
+    @JUnitTest
+    fun `a catalog's version is read by its key`() {
+        val catalog = Files.createDirectories(projects.resolve("gradle")).resolve("libs.versions.toml")
+        //language=TOML
+        Files.writeString(catalog, "[versions]\nkotlin = \"2.5.0\"\n")
+
+        assertEquals("2.5.0", catalogVersion("kotlin", projects.toFile()))
+    }
+
     private companion object {
         val CREATED: Instant = Instant.parse("2026-01-01T00:00:00Z")
     }
```

#### `test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt`

The repository's directory comes from `repositoryDirectory`.

```diff
--- a/test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt
+++ b/test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/TestSetsGatingTest.kt
@@ -2,12 +2,7 @@
 
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
-import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
-//endregion
-
-//region 3. Utility / Catch-all
-// 3.1 Java Standard library
-import java.io.File
+import com.spartanlabs.testing.support.build.repositoryDirectory
 //endregion
 
 //region 4. Programming Infrastructure and Support
@@ -25,17 +20,12 @@
 
     @JUnitTest
     fun `the set folders under testing are exactly the sets the build script declares`() {
-        val repository = File(
-            checkNotNull(System.getProperty(BuildLogicSource.REPOSITORY_PROPERTY)) {
-                "System property buildframework.repository.dir is not set; run through the gatingTest or test task of " +
-                    "test-harness"
-            },
-        )
-        val folders = repository.resolve("test-harness/src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
+        val module = repositoryDirectory.resolve("test-harness")
+        val folders = module.resolve("src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
             .filter { it.isDirectory && it.name != "support" }
             .map { it.name }
             .sorted()
-        val declarations = repository.resolve("test-harness/build.gradle.kts").readText()
+        val declarations = module.resolve("build.gradle.kts").readText()
             .substringAfter("testSets {")
             .substringBefore("}")
         //language=RegExp
```

#### `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt`

The constant goes, and the file imports the harness's.

```diff
--- a/test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt
+++ b/test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt
@@ -3,6 +3,7 @@
 //region 1. Organization Internal
 // 1.1 Spartan Laboratories
 import com.spartanlabs.testing.support.build.ProjectWorkspace
+import com.spartanlabs.testing.support.build.REPOSITORY_PROPERTY
 //endregion
 
 //region 3. Utility / Catch-all
@@ -33,13 +34,6 @@
  * `gradle/build.versions.toml` are copied beside it.
  */
 internal object BuildLogicSource {
-    /**
-     * The system property that names the repository's root directory. `test-harness`'s build script sets it on four
-     * tasks: `gatingTest` and `test`, which run the gating tests, and `integrationTest` and `nonfunctionalTest`, which
-     * copy `build-logic` into their samples.
-     */
-    const val REPOSITORY_PROPERTY: String = "buildframework.repository.dir"
-
     // The files copied one by one; the files under MAIN_SOURCES are copied with them.
     private val FILES = listOf(
         "build-logic/settings.gradle.kts",
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/support/base/InMemoryProjects.kt`

`inMemoryProject` goes.

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/support/base/InMemoryProjects.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/support/base/InMemoryProjects.kt
@@ -8,31 +8,6 @@
 //region 2. Intended Function
 import org.gradle.api.Project
 //endregion
-
-//region 3. Utility / Catch-all
-// 3.1 Java Standard library
-import java.io.File
-//endregion
-
-//region 4. Programming Infrastructure and Support
-// 4.3 Testing
-import org.gradle.testfixtures.ProjectBuilder
-//endregion
-
-/**
- * An in-memory project with plugins applied by id, in the order given.
- *
- * @param directory a directory of the test's own. The project's directory is `project` in it, with any files the test
- *   put there first, and the Gradle user home is `home`.
- * @param plugins the plugins' ids.
- * @return the project, not evaluated.
- */
-internal fun inMemoryProject(directory: File, vararg plugins: String): Project =
-    ProjectBuilder.builder()
-        .withProjectDir(directory.resolve("project").apply(File::mkdirs))
-        .withGradleUserHomeDir(directory.resolve("home"))
-        .build()
-        .also { project -> plugins.forEach(project.pluginManager::apply) }
 
 /** The settings the base plugin registered. */
 internal val Project.spartanBuild: SpartanBuildExtension
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/InMemoryProjects.kt`

`inMemoryProject` goes.

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/InMemoryProjects.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/support/jvm/InMemoryProjects.kt
@@ -9,31 +9,6 @@
 import org.gradle.api.Project
 //endregion
 
-//region 3. Utility / Catch-all
-// 3.1 Java Standard library
-import java.io.File
-//endregion
-
-//region 4. Programming Infrastructure and Support
-// 4.3 Testing
-import org.gradle.testfixtures.ProjectBuilder
-//endregion
-
-/**
- * An in-memory project with plugins applied by id, in the order given.
- *
- * @param directory a directory of the test's own. The project's directory is `project` in it, and the Gradle user home
- *   is `home`.
- * @param plugins the plugins' ids; the JVM library plugin alone by default.
- * @return the project, not evaluated.
- */
-internal fun inMemoryProject(directory: File, vararg plugins: String = arrayOf(PluginIds.JVM_LIBRARY)): Project =
-    ProjectBuilder.builder()
-        .withProjectDir(directory.resolve("project").apply(File::mkdirs))
-        .withGradleUserHomeDir(directory.resolve("home"))
-        .build()
-        .also { project -> plugins.forEach(project.pluginManager::apply) }
-
 /** The settings the base plugin registered. */
 internal val Project.spartanBuild: SpartanBuildExtension
     get() = extensions.getByType(SpartanBuildExtension::class.java)
```

The seven test classes of each of the two modules whose only change is the imports and the calls of the two moved
helpers, with one line of context. In `build-base`:

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt`

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/DetektConventionComponentTest.kt
@@ -6,4 +6,4 @@
 import com.spartanlabs.testing.support.base.checkDependencies
-import com.spartanlabs.testing.support.base.inMemoryProject
 import com.spartanlabs.testing.support.base.spartanBuild
+import com.spartanlabs.testing.support.build.inMemoryProject
 //endregion
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt`

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/SpartanBuildExtensionComponentTest.kt
@@ -5,4 +5,4 @@
 import com.spartanlabs.testing.support.base.PluginIds
-import com.spartanlabs.testing.support.base.inMemoryProject
 import com.spartanlabs.testing.support.base.spartanBuild
+import com.spartanlabs.testing.support.build.inMemoryProject
 //endregion
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt`

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/TargetSeamComponentTest.kt
@@ -13,4 +13,4 @@
 import com.spartanlabs.testing.support.base.checkDependencies
-import com.spartanlabs.testing.support.base.inMemoryProject
 import com.spartanlabs.testing.support.base.spartanBuild
+import com.spartanlabs.testing.support.build.inMemoryProject
 //endregion
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt`

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/component/build/WriteDetektBaselineConfigComponentTest.kt
@@ -6,3 +6,3 @@
 import com.spartanlabs.testing.support.base.PluginIds
-import com.spartanlabs.testing.support.base.inMemoryProject
+import com.spartanlabs.testing.support.build.inMemoryProject
 //endregion
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt`

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/BuildVersionsGatingTest.kt
@@ -5,4 +5,4 @@
 import com.spartanlabs.build.BuildVersions
-import com.spartanlabs.testing.support.base.catalogVersion
-import com.spartanlabs.testing.support.base.repositoryDirectory
+import com.spartanlabs.testing.support.build.catalogVersion
+import com.spartanlabs.testing.support.build.repositoryDirectory
 //endregion
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt`

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/PublishedPluginGatingTest.kt
@@ -5,5 +5,5 @@
 import com.spartanlabs.testing.support.base.PluginIds
-import com.spartanlabs.testing.support.base.catalogVersion
-import com.spartanlabs.testing.support.base.repositoryDirectory
 import com.spartanlabs.testing.support.build.PomFile
+import com.spartanlabs.testing.support.build.catalogVersion
+import com.spartanlabs.testing.support.build.repositoryDirectory
 //endregion
```

#### `build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt`

```diff
--- a/build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt
+++ b/build-base/src/test/kotlin/com/spartanlabs/testing/gating/build/TestSetsGatingTest.kt
@@ -4,3 +4,3 @@
 // 1.1 Spartan Laboratories
-import com.spartanlabs.testing.support.base.repositoryDirectory
+import com.spartanlabs.testing.support.build.repositoryDirectory
 //endregion
```

In `build-jvm-library`:

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt`

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/ApiValidationComponentTest.kt
@@ -4,3 +4,4 @@
 // 1.1 Spartan Laboratories
-import com.spartanlabs.testing.support.jvm.inMemoryProject
+import com.spartanlabs.testing.support.build.inMemoryProject
+import com.spartanlabs.testing.support.jvm.PluginIds
 import com.spartanlabs.testing.support.jvm.spartanBuild
@@ -47,3 +48,3 @@
     fun `check runs the binary-compatibility check`() {
-        val check = inMemoryProject(directory).tasks.getByName("check")
+        val check = inMemoryProject(directory, PluginIds.JVM_LIBRARY).tasks.getByName("check")
 
@@ -54,3 +55,3 @@
     fun `a library without a marker leaves nothing out`() {
-        assertEquals(emptySet(), inMemoryProject(directory).markersLeftOut())
+        assertEquals(emptySet(), inMemoryProject(directory, PluginIds.JVM_LIBRARY).markersLeftOut())
     }
@@ -59,3 +60,3 @@
     fun `the library's marker joins the ones a script adds to the validator's own extension`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -69,3 +70,3 @@
     fun `the library's marker stays when a script replaces the validator's own markers`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -79,3 +80,3 @@
     fun `markers set after the task exists are left out too`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
         val apiBuild = project.tasks.named("apiBuild", KotlinApiBuildTask::class.java).get()
@@ -90,3 +91,3 @@
     fun `a marker without its package fails, and the failure names the setting`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt`

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/AppliedPluginsComponentTest.kt
@@ -4,4 +4,4 @@
 // 1.1 Spartan Laboratories
+import com.spartanlabs.testing.support.build.inMemoryProject
 import com.spartanlabs.testing.support.jvm.PluginIds
-import com.spartanlabs.testing.support.jvm.inMemoryProject
 import com.spartanlabs.testing.support.jvm.spartanBuild
@@ -40,3 +40,3 @@
     fun `the plugin brings the base plugin, the Kotlin plugin, the validator and detekt`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt`

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/CompilerSettingsComponentTest.kt
@@ -4,4 +4,4 @@
 // 1.1 Spartan Laboratories
+import com.spartanlabs.testing.support.build.inMemoryProject
 import com.spartanlabs.testing.support.jvm.PluginIds
-import com.spartanlabs.testing.support.jvm.inMemoryProject
 import com.spartanlabs.testing.support.jvm.spartanBuild
@@ -82,3 +82,3 @@
     fun `a library that sets nothing compiles Kotlin 2_5 for Java 11 in explicit API mode`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -90,3 +90,3 @@
     fun `settings made after the plugin is applied reach both compilers`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -103,3 +103,3 @@
     fun `the newest release the Kotlin plugin knows reaches both compilers as the floor`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
         val newest = JvmTarget.entries.last()
@@ -124,3 +124,3 @@
     fun `what a script sets in Kotlin's own block wins, after the plugin is applied or before`() {
-        val after = inMemoryProject(directory.resolve("after"))
+        val after = inMemoryProject(directory.resolve("after"), PluginIds.JVM_LIBRARY)
         after.kotlin.setOwnValues()
@@ -138,3 +138,3 @@
     fun `jvmTarget set on Kotlin's target alone moves both compilers`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -157,3 +157,3 @@
     fun `jvmTarget of Java 8 in Kotlin's own block gives the Java releases 8`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -174,3 +174,3 @@
         settings.forEachIndexed { index, set ->
-            val project = inMemoryProject(directory.resolve("$index"))
+            val project = inMemoryProject(directory.resolve("$index"), PluginIds.JVM_LIBRARY)
 
@@ -184,3 +184,3 @@
     fun `an API version that is set stays, also beside a language version of Kotlin's own block`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -205,3 +205,3 @@
         changes.forEachIndexed { index, change ->
-            val project = inMemoryProject(directory.resolve("$index"))
+            val project = inMemoryProject(directory.resolve("$index"), PluginIds.JVM_LIBRARY)
 
@@ -219,3 +219,3 @@
     fun `Java's own compatibility settings leave the Java releases at the floor`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -231,3 +231,3 @@
     fun `a source set a script adds later compiles Kotlin and Java for the floor`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -259,3 +259,3 @@
     fun `a release set on both compile tasks of a source set holds for that source set alone`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -280,3 +280,3 @@
     fun `a floor that is not valid fails both compilers, and the failure names the setting`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -294,3 +294,3 @@
     fun `a language version that is not valid fails under its own name, and the API version stays unset`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
@@ -304,3 +304,3 @@
     fun `an API version that is not valid fails, and the failure names the setting`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt`

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/component/build/jvm/TestSourceSetComponentTest.kt
@@ -4,3 +4,4 @@
 // 1.1 Spartan Laboratories
-import com.spartanlabs.testing.support.jvm.inMemoryProject
+import com.spartanlabs.testing.support.build.inMemoryProject
+import com.spartanlabs.testing.support.jvm.PluginIds
 //endregion
@@ -47,3 +48,3 @@
     fun `each set runs the source set's classes on its class path, also one a script puts there later`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
         val classes = project.testSource.output.classesDirs.files
@@ -63,3 +64,3 @@
     fun `the test configurations have the organization's test dependencies`() {
-        val project = inMemoryProject(directory)
+        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
 
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt`

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/BuildVersionsGatingTest.kt
@@ -5,3 +5,3 @@
 import com.spartanlabs.build.jvm.BuildVersions
-import com.spartanlabs.testing.support.jvm.repositoryDirectory
+import com.spartanlabs.testing.support.build.repositoryDirectory
 //endregion
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt`

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/PublishedPluginGatingTest.kt
@@ -6,5 +6,5 @@
 import com.spartanlabs.testing.support.build.PomFile
+import com.spartanlabs.testing.support.build.catalogVersion
+import com.spartanlabs.testing.support.build.repositoryDirectory
 import com.spartanlabs.testing.support.jvm.PluginIds
-import com.spartanlabs.testing.support.jvm.catalogVersion
-import com.spartanlabs.testing.support.jvm.repositoryDirectory
 //endregion
```

#### `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt`

```diff
--- a/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt
+++ b/build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/TestSetsGatingTest.kt
@@ -4,3 +4,3 @@
 // 1.1 Spartan Laboratories
-import com.spartanlabs.testing.support.jvm.repositoryDirectory
+import com.spartanlabs.testing.support.build.repositoryDirectory
 //endregion
```

**What these changes keep.** Every landed assertion. One landed test moves: the value of the property's name is asserted
by `RepositoryFilesComponentTest` and no longer by `BuildLogicSourceComponentTest`. One test is new: the gating test of
`catalogVersion`. The counts after stage `helpers`: `test-harness` 239 (gating 17, component 131, deterministic 91),
`build-base` 55 (8, 36, 11), `build-jvm-library` 68 (6, 28, 34) and `build-logic` 119.

**Which existing tests run again, and why.** The move of the two helpers touches the tests of `test-harness`,
`build-base` and `build-jvm-library`. The root files and the module lists touch `build-logic`'s gating test. The
catalog's Dokka version is an input of every module's build, and of the samples that the harness's tests build with
`build-logic`'s conventions. So stage `verification` runs every module's sets: each is exercised by the change.

**Commands that verify the unit,** run one after the other:

| Command | Shows |
|---|---|
| `./gradlew :test-harness:check :build-base:check :build-jvm-library:check` | At the end of stage `helpers`: the helpers moved, with the counts above. |
| `./gradlew :build-publishing:apiDump`, once, then in an invocation of its own `./gradlew :build-publishing:check :build-logic:check` | At the end of stage `plugin`: the dump is written; the module's 78 tests (gating 7, component 41, deterministic 30), `apiCheck`, `validatePlugins` and detekt pass, and the 119 tests of `build-logic` pass with the module included. The dump task and the check are two commands: `apiCheck` is not ordered after `apiDump`. |
| `./gradlew :build-publishing:integrationTest` | At the end of stage `plugin`: the one test of `FrameworkVersionIntegrationTest`. At the end of stage `nested-builds`: 16 tests, 12 nested builds, 64 seconds in the trial builds. |
| `./gradlew :build-base:compileKotlin :build-base:apiCheck` | At the end of stage `prose`: `build-base` compiles with the new KDoc and its API is the committed one. |
| `./gradlew build` | The repository builds with every task run: 31 seconds and 68 tasks in the trial builds, with `build-logic` 119 tests, `build-base` 55, `build-jvm-library` 68, `build-publishing` 92 and `test-harness` 239. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, from an empty `build/testkit/home` | What the plugin-test job does. In the trial builds it passed in 5 min 29 s with 44 tasks and 117 tests and left a home of 1,272 MiB: `build-base` 21 tests in 59 s, `build-jvm-library` 22 in 37 s, `build-publishing` 16 in 71 s, `test-harness` 31 in 104 s and 27 nonfunctional tests in 40 s. At the end of stage `shared-deployment` it passed with 125 tests in 9 min 28 s on the same machine, where the other modules' sets, unchanged since that run, took 1.6 to 1.8 times as long, and left a home of 1,273 MiB: `build-base` 21 tests in 95 s, `build-jvm-library` 22 in 62 s, `build-publishing` 24 in 136 s, of which `ReleaseIntegrationTest` 8 s, `test-harness` 31 in 166 s and 27 nonfunctional tests in 71 s. |
| `./gradlew dokkaGeneratePublicationHtml` | The root API reference on Dokka 2.3.1 builds without a warning. Its pages hold `com.spartanlabs.build.publishing` and no `1.0.0-SNAPSHOT`. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `library-scripts`: the module's 87 tests (gating 7, component 49, deterministic 31) pass, and `apiCheck` shows that the public API is as it was; the 16 tests with nested builds pass; and so does the whole build. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest --tests "*ApiDocsIntegrationTest"`, then `./gradlew build` | At the end of stage `source-address`: the module's 92 tests (gating 7, component 52, deterministic 33) and `apiCheck` pass; so does `ApiDocsIntegrationTest`, which reads the links in real pages; and so does the whole build. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest --tests "*ApiDocsIntegrationTest"`, then `./gradlew build` | At the end of stage `outside-sources`: the module's 104 tests (gating 8, component 54, deterministic 42) and `apiCheck` pass; so does `ApiDocsIntegrationTest`; and so does the whole build, 585 tests in the trial builds. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `upload-and-address`: the module's 113 tests (gating 8, component 57, deterministic 48) and `apiCheck` pass; so do the module's 18 integration tests, in 2 min 23 s in the trial builds; and so does the whole build, 594 tests in the trial builds. |
| `./gradlew :build-publishing:check :build-base:check :test-harness:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `shared-deployment`: the module's 113 tests (gating 8, component 57, deterministic 48), `apiCheck` and detekt pass, and so do the 56 of `build-base` (gating 9, component 36, deterministic 11) and the 239 of `test-harness`; the module's 24 integration tests pass with 23 nested builds, in 1 min 34 s in the trial builds; and so does the whole build, 595 tests in the trial builds. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `upload-version`: the module's 113 tests (gating 8, component 57, deterministic 48), `apiCheck` and detekt pass; so do the module's 26 integration tests, with 25 nested builds, in 1 min 55 s in the trial builds; and so does the whole build, 595 tests in the trial builds. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `upload-version-tests`: the module's 113 tests (gating 8, component 57, deterministic 48), `apiCheck` and detekt pass; so do the module's 27 integration tests, with 26 nested builds, in 1 min 15 s in the trial builds; and so does the whole build, 595 tests in the trial builds. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `upload-repository`: the module's 127 tests (gating 9, component 57, deterministic 61), `apiCheck` and detekt pass; so do the module's 28 integration tests, with 27 nested builds, in 1 min 24 s in the trial builds; and so does the whole build, 609 tests in the trial builds. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `lazy-refusal`: the module's 128 tests (gating 9, component 58, deterministic 61), `apiCheck` and detekt pass; so do the module's 30 integration tests, with 27 nested builds, in 1 min 14 s in the trial builds; and so does the whole build, 610 tests in the trial builds. |
| `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `customize-receiver`: the module's 128 tests (gating 9, component 58, deterministic 61), `apiCheck` and detekt pass; so do the module's 30 integration tests, with 27 nested builds, in 1 min 26 s in the trial builds; and so does the whole build, 610 tests in the trial builds, with the `apiCheck` of `build-base`. With the `PomSettings.kt` and `SpartanBuildDsl.kt` of stage `lazy-refusal` the second test of `SettingsBlocksIntegrationTest` fails: the two blocks inside `customize` compile. |
| `./gradlew :build-publishing:check :test-harness:check`, then `./gradlew :build-publishing:integrationTest`, then `./gradlew build` | At the end of stage `exact-tests`: the module's 129 tests (gating 10, component 58, deterministic 61), `apiCheck` and detekt pass, and so do the 240 tests of `test-harness` (gating 17, component 132, deterministic 91); so do the module's 30 integration tests, with 27 nested builds, in 1 min 32 s in the trial builds; and so does the whole build, 612 tests in the trial builds. With `@SpartanBuildDsl` taken off the type argument of `customize`, `SettingsBlocksGatingTest` fails with `org.gradle.api.publish.maven.MavenPom: []`, and the rest of the gating set passes. |

### Not automated, and why

- **An upload to Maven Central.** It needs an account and a key, and a release is final. `PublicationComponentTest`
  holds what the plugin decides for it: the upload's task does not depend on the release, and the release validates
  at `VALIDATED`. `ReleaseIntegrationTest` holds the refusal of [5.7](#57-the-publication) with dry runs, and
  `UploadWithoutReleaseDeterministicTest` its decision case by case. The first
  real upload, its validation and its release are an exploratory step of the first library that moves
  ([13](#follow-ups)).
- **Credentials kept out of the output.** No code of this module reads the account or the key: the Maven publish plugin
  reads them from Gradle properties and hands the key to Gradle's signing ([5.7](#57-the-publication)), and the plugin's
  one log event names the framework's version and the project ([7](#7-logging-events)). A test here would test those
  plugins.
- **The plugin from a repository, and a root script with and without the `apply false` lines.** The tests read the
  injected class path, and the cases were run by hand ([2](#2-current-state)), the refusal of Dokka beside a Kotlin
  plugin it does not see among them. The acceptance tests ([#12][i12]) read a file repository and carry them.
- **A convention plugin of a library's own.** An injected class path has no scopes, so a test here would pass with
  `build-base` in runtime scope too. The gating test holds the scope in the published POM, the case was run by hand
  ([2](#2-current-state)), and the acceptance tests ([#12][i12]) carry it.
- **What Gradle and the Maven publish plugin do by themselves** with a second publication, `withJavadocJar()` and a
  publication `maven` asked for in the script's body. The rows of [5.16](#516-what-a-librarys-script-can-still-set) were
  run by hand, and no code of this module is behind them. In an `afterEvaluate` of the script that publication is there
  because the plugin has made it by then, which `PublicationComponentTest` covers.
- **The JDK whose classes Dokka reads** ([5.9](#59-what-dokka-is-told)). No code of this module is behind it either, and
  a library that uses a newer type needs a second JDK on the machine. The cases were run by hand
  ([2](#2-current-state)).
- **A build without the Kotlin Gradle plugin on its class path** ([5.10](#510-the-kotlin-versions-dokka-reads-at)).
  Every nested build of the module has it: the samples apply the Kotlin JVM plugin from the one injected class path.
  The case was run by hand ([2](#2-current-state)).
- **A module on another drive than the settings directory** ([5.12](#512-the-links-to-the-source)). A build would need
  a second root on the machine. `FilePathDeterministicTest` holds the path's function for one, and the case was run by
  hand ([2](#2-current-state)).
- **A library on a Kotlin newer than Dokka's compiler** ([10](#10-risks-and-edge-cases)). The catalog has no such
  Kotlin plugin. What Dokka does with a language version it does not know was run by hand ([2](#2-current-state)).
- **What GitHub answers for a `blob/HEAD` link.** It is a network call to a service outside the build (P5).
- **Linux.** P2 is settled by the pull request's run.

## 10. Risks and edge cases

- **A link to the source follows the branch.** After a release the default branch moves on: a line can have moved and a
  file can be gone. `repository.defaultBranch` takes the release's tag where a library wants fixed links.
- **`HEAD` in GitHub's addresses is undocumented** (P5).
- **An address or an organization set in an `afterEvaluate` inside another one** comes too late for the links and for
  the POM's organization ([5.4](#54-when-the-settings-are-read)).
- **A Kotlin version set on one source set or one compile task alone** does not reach Dokka. Such a library sets Dokka's
  `languageVersion` itself.
- **Gradle on a JDK older than the Java release whose API the library uses** fails the API reference, and `check` with
  it, where the library compiles ([5.9](#59-what-dokka-is-told)). Dokka's message names the type as unresolved and does
  not point to the JDK; the README does. A library can keep the choice of Gradle's JDK in its repository, in
  `gradle/gradle-daemon-jvm.properties`.
- **The settings directory is taken for the root of the repository** in the source links. A build in a subfolder of its
  repository adds its own `sourceLink`, and so does a module whose sources are outside the settings directory, which
  has no link from the plugin ([5.12](#512-the-links-to-the-source)). On another drive than the settings directory a
  module configures, and Kotlin's incremental compilation, detekt and Dokka fail on it by themselves
  ([2](#2-current-state)).
- **A later Maven publish plugin with a Gradle property behind another step the plugin takes.** At 0.37.0 the two
  arguments of `publishToMavenCentral` are the only ones ([5.3](#53-the-plugins-it-applies)). When the catalog moves
  to another version, its Gradle properties are read again against that table, and `PublicationComponentTest` holds
  the two arguments the plugin gives.
- **A later Maven publish plugin that uploads otherwise.** The refusal of [5.7](#57-the-publication) names two of its
  tasks, `prepareMavenCentralPublishing` and `enableAutomaticMavenCentralPublishing`, the input `version` of the first
  and the repository `mavenCentral`, and rests on one upload for the whole build and on the choice of that repository by
  the version, as at 0.37.0. A version that renames either task fails every build of a library with the plugin when its
  task graph is ready, since the refusal looks both up by name, and this module's nested-build tests with it; one that
  renames the input or the repository makes every upload count as one that joins the deployment, so that an upload at a
  snapshot version fails where one at a release version would, and `ReleaseIntegrationTest` with it; one that uploads
  each module on its own makes the refusal stricter than it needs to be. When the catalog moves to another version, its
  build service is read again.
- **A script that changes its version once the task graph is ready.** The check of [5.7](#57-the-publication) runs in
  the plugin's own `whenReady` action, which comes before any that the library's script adds after its `plugins` block.
  In a trial dry run the check let through a library at `1.0-SNAPSHOT` whose script set its version to `1.0` in such an
  action, uploaded beside the root project's release, and the upload's input `version` was `1.0` once that action had
  run. The Maven publish plugin had already chosen Central's repository of snapshots as the repository `mavenCentral`,
  and not the directory a deployment is made of, by the version the project had when the plugin's own `afterEvaluate`
  action ran, which comes before any of the script's
  ([`MavenPublishBaseExtension.kt:116-127`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L116-L127),
  [2](#2-current-state)), so the library's files would go there and not into the deployment that the release carries. No
  such upload was made. The other way round, a library whose version a script's `afterEvaluate` action makes a snapshot
  after that choice fails beside a release, though the check sees a snapshot: its files go to the deployment's
  directory, and the release carries them where the version is a release version again when the upload runs; where it is
  not, they reach no repository of Central's.
- **With isolated projects an upload without the release fails in a build of more than one project**
  ([5.7](#57-the-publication)), also where nothing would release it. A release of every module passes, and so does a
  library that is its build's one project.
- **A second call of `publishToMavenCentral()` or `signAllPublications()`** fails with the Maven publish plugin's
  message, which does not say who called first, and so does `com.vanniktech.maven.publish` applied beside the plugin
  with `mavenCentralPublishing` or `signAllPublications` at `true`. The README names the calls and the id. Every
  library the organization publishes has the two calls today and drops them when it moves, and the id where it
  applies it.
- **A publication `maven` that a script makes itself** is refused, also where the script means it to stand in for the
  plugin's. The message names `mavenPublishing { configure(…) }`. No library of the organization makes a publication of
  its own today: KotlinBottools, WebTools and MyGameTools call `configure(…)`, and the others leave the choice to the
  Maven publish plugin.
- **A second publication of the library** has the library's coordinates unless the script gives it an `artifactId`. The
  two then overwrite each other in the repository, and Gradle only warns.
- **`java { withJavadocJar() }`** fails the publishing and not `check`, so a library that adds it finds out at its next
  publication.
- **A licence or a developer added in Gradle's own block or in `customize`** comes beside the setting's, not in its
  place. In `customize` it is added with Gradle's `licenses { license { } }` or `developers { developer { } }`: the
  settings' `license { }` and `developer { }` do not compile there ([5.5](#55-the-four-blocks)).
- **Every file directly in `docs/brand`** is copied into the API reference.
- **A style sheet or an asset that a script names and that does not exist** fails the API reference with Dokka's own
  message, `kotlin.io.NoSuchFileException: …: The source file doesn't exist.`
- **A blank text is a value.** `footer = ""` passes, and the pages then have Dokka's own text at their foot, "© 2026
  Copyright". `description = ""` passes too, and the POM has an empty `<description/>`.
- **The plugin applied after the script has configured Dokka:** the script's values stay, and the theme's files come
  after the script's own, also after `setFrom`.
- **A root script that names one of the plugins without the Kotlin plugin.** The table of [2](#2-current-state) and the
  README's rule: name both plugins of the framework, with `apply false`.
- **A library on a newer Kotlin than Dokka's compiler.** Dokka 2.3.1 embeds the release candidate of Kotlin 2.5.0. A
  language feature that changed after it would show in the API reference first, and a language version after 2.7 is
  read at 2.5 without a message ([5.10](#510-the-kotlin-versions-dokka-reads-at)). No test holds it
  ([Not automated, and why](#not-automated-and-why)).
- **Incubating API.** `configureBasedOnAppliedPlugins` (Maven publish plugin) and `convention` on a file collection
  (Gradle, since 8.8) are marked `@Incubating`. The versions are pinned: a move that changes either fails this module's
  tests.
- **The marker on a type argument rests on Gradle's Kotlin compiler,** which keeps a type's annotation when it turns a
  lambda into an `Action`. A Gradle whose compiler stopped doing so would let a script reach the settings inside
  `customize` again, and `SettingsBlocksIntegrationTest` would fail on it.
- **The gating test of the marker runs on the Kotlin reflection that Gradle's API brings.** A Gradle whose API no longer
  brought `kotlin-reflect` would leave the test the Maven publish plugin's 1.8.21, or none, and the test would then read
  the marker or fail: it does not pass without the marker. The module would then declare `kotlin-reflect` for its tests.
- **A snapshot is signed when a key is there;** a release without one fails, unless a script sets
  `signing { isRequired = false }`, which publishes the release unsigned to any repository that takes it.
- **The published licence name changes** when a library moves ([5.8](#58-the-pom)): a consumer whose list of allowed
  licences knows the long name only, and compares names, needs one more entry.
- **The machine's signing key and this repository's own test publication** ([#32][i32]) are as before: this unit changes
  neither.
- **The plugin-test job grows** by about a minute and a half (P3).
- **Configuration cache and isolated projects:** tested in `BuildFeaturesIntegrationTest`, and the refusal of
  [5.7](#57-the-publication) with both in `ReleaseIntegrationTest`.
- **Line endings.** The new files are written with LF, and `.gitattributes` holds `* text=auto`, so git stores LF
  whatever a working tree has. The checkout on Windows has CRLF in its files, and the tests were run there.
- **Breaking changes.** None: nothing is released, no setting, task or default of a landed plugin changes, and the
  marker of `build-base` gains a target and loses none.
- **Cross-repository.** No other repository changes with this unit. Two things wait for the first library that moves,
  and neither is this unit's: the organization's release process has to recognise a module without `coordinates(…)` as
  a published one, and R-104's module-level lines change (the parent's [`consequences.md`](../consequences.md#5-the-organizations-rules-and-documents),
  section 5).

## 11. Version control

- **Branch:** `feat/issue-8-publishing-plugin`, cut from `main` at `7e64a26`. The topic branch exists; this plan never
  creates or switches one.
- **What lands together, and its type** (each unit builds and passes the tests it carries; the commits are made through
  the repository's version-control process, carry no attribution trailer and name no commit hash or pull request):

  | Unit | Type | Holds |
  |---|---|---|
  | The two helpers in the harness, the landed tests that use them, and the gating check of the in-memory project | `test:`, scope `test-harness` | stage `helpers`, the step `tests` of stage `shared-deployment` for `InMemoryProjectsGatingTest` and the KDoc of `BuildSupportGatingTest`, and the step `harness` of stage `exact-tests` |
  | The module with its tests, the two root-script lines, the catalog's Dokka version, the two lists of `RootBuildFilesGatingTest` and the type target of `build-base`'s marker | `feat:`, scope `build-publishing` | stages `plugin` and `nested-builds`, and the steps `module` and `tests` of stages `library-scripts`, `source-address`, `outside-sources`, `upload-and-address`, `shared-deployment`, `upload-version`, `upload-version-tests`, `upload-repository`, `lazy-refusal`, `customize-receiver` and `exact-tests`, but for the gating check of the in-memory project. The include makes the gating test fail without the two lists, the module's tests need Dokka 2.3.1, and `customize` needs the marker's target |
  | The prose and the KDoc of the settings' root | `docs:` | stage `prose`, and the step `prose` of stages `library-scripts`, `source-address`, `upload-and-address` and `shared-deployment` |
  | The unit's documents | `docs:` | this plan, the version it replaces in `superseded/`, `consequences.md`, `final-implementation.md` and the notes in the parent's documents |

  A fix that the first run needs is a commit of its own, typed for what it fixes.
- **No version moves.** Nothing precedes the first release, so the framework line stays at `1.0.0-SNAPSHOT`, the version
  it is built towards, until the first release ([#14][i14]) sets it, whatever the type of a change (R-150). `feat:` is
  not a minor release here.
- **Kept out of every commit above:** the board files under `docs/plans/` (`board.js`, `board.json`, `index.html`, and
  each issue folder's `dashboard.html`, `plan.js` and `plan.json`). The board tooling writes them, and they go in
  commits of their own. In the working tree now, `board.js`, `board.json`, `index.html`, and the `dashboard.html`,
  `plan.js` and `plan.json` of `1-jvm-build-framework/` and of `1-jvm-build-framework/7-jvm-library-plugin/` are
  modified, and the three of `1-jvm-build-framework/8-publishing-plugin/` are new. The research files of this unit are
  committed already.

## 12. Interfaces with sibling units

Each unit is named by its slug and issue. "From here" is what this unit provides and fixes; "to here" is what it
expects. The units are those of the design's [section 11](../architecture.md#11-decomposition).

- **`repository-build` ([#3][i3]), landed.**
  - *To here:* the four conventions of a plugin module by id, among them `buildframework.nested-build-tests`, which
    gives the nested-build tasks the TestKit lock, the two TestKit system properties and a 30-minute timeout;
    `fun Provider<PluginDependency>.marker(): Provider<String>` on a catalog entry;
    `abstract class GenerateBuildVersions : DefaultTask()` with `packageName`, `constants` and `outputDirectory`;
    `enum class TestSet`; the two lists of `RootBuildFilesGatingTest`; the root API reference's members.
  - *From here:* a third module that uses them unchanged, and the catalog's Dokka at 2.3.1, which themes and renders
    this repository's own API reference too.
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
    SampleProject.withGradleProperty(key: String, escapedValue: String): SampleProject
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
    PomFile.parse(file: Path): Result<PomFile>
    PomFile.text(path: String): String?
    PomFile.dependencies(): List<PomFile.Dependency>
    JarClasses.entries(jar: Path): Result<List<String>>
    ModuleMetadata.parse(file: Path): Result<ModuleMetadata>
    ModuleMetadata.variantAttributes: Map<String, Map<String, Any?>>
    ThrowawayPgpKey.generate(
        passphrase: String,
        creationTime: Instant = Instant.now(),
        random: SecureRandom = SecureRandom(),
    ): Result<String>
    ThrowawayPgpKey.asPropertyValue(armoured: String): String
    ```

  - *From here:* three public functions and one constant, in the two new files of `test-harness`
    (`com.spartanlabs.testing.support.build`), which any module's tests may use:

    ```kotlin
    public const val REPOSITORY_PROPERTY: String = "buildframework.repository.dir"
    public val repositoryDirectory: File
    public fun catalogVersion(key: String, repository: File = repositoryDirectory): String
    public fun inMemoryProject(directory: File, vararg plugins: String): Project
    ```

    `repositoryDirectory` and `catalogVersion` need the system property on the task. `inMemoryProject` needs a test JVM
    that does not bind slf4j to logback.
- **`ci` ([#5][i5]), landed.**
  - *To here:* three jobs that name set-level tasks.
  - *From here:* this module's sets, with no change to the workflow, and the plugin-test job's time (P3).
- **`base-plugin` ([#6][i6]), landed.**
  - *To here:* the plugin id `io.github.spartanlaboratories.build.base`; `SpartanBuildExtension` as an
    `ExtensionAware`; `SpartanBuildFramework.version: String`, behind `@ExperimentalSpartanBuildApi`;
    `@SpartanBuildDsl`; and no failure in a module without a Kotlin plugin.
  - *From here:* four extensions on `spartanBuild` under the names `repository`, `pom`, `apiDocs` and `checks`; a fifth
    plugin that adds a block takes another name. The KDoc of `SpartanBuildExtension` says that a block of another plugin
    can hold a required setting. `@SpartanBuildDsl` also targets types, and its KDoc says that a block marks another
    type that it hands a script.
- **`jvm-library-plugin` ([#7][i7]), landed.**
  - *To here:* Kotlin/JVM, `java-library`, the component `java` with `org.gradle.jvm.version` on its variants, and the
    settings' Kotlin versions in the options of Kotlin's target. No call in either direction: the module appears in this
    one's test configurations alone.
  - *From here:* nothing.
- **`publication-checks` ([#9][i9]).**
  - *To here:* nothing.
  - *From here:* `ChecksSettings`, `public abstract class ChecksSettings internal constructor()`, created as the
    extension `checks` in `BuildPublishingPlugin.apply`, whose result the plugin does not keep: [#9][i9] gives it
    members and hands it to the registration of its tasks. The tasks join `check` inside
    `pluginManager.withPlugin(KOTLIN_JVM_PLUGIN)`, as the POM and the API reference do, because `check` exists from then
    on. `requireSupportedModule()` runs before anything else after the script, so a check meets a Kotlin/JVM module
    only. A step of [#9][i9] that needs the finished script comes after `addPublication()` in the plugin's
    `afterEvaluate` action, and one that asks whether a setting has a value goes into the action added there
    ([5.4](#54-when-the-settings-are-read)). `Project.mavenPublications` is the live collection of the publications; the
    library's own, `maven`, is created after the script has run, with the tasks `generatePomFileForMavenPublication`,
    `generateMetadataFileForMavenPublication` and `signMavenPublication`, and the jars' tasks `jar`, `sourcesJar` and
    `dokkaJavadocJar`. `missingSetting` and `required` give a required setting the same message. The floor is
    `spartanBuild.javaFloor`, read from `build-base`.
- **`version-catalog` ([#10][i10]).**
  - *From here:* the plugin id for the alias `build-publishing`, and Dokka at 2.3.1 in `gradle/libs.versions.toml`.
- **`markers` ([#11][i11]).** Nothing in either direction: the markers are published by this repository's own
  convention. Their API reference is Dokka 2.3.1's.
- **`acceptance` ([#12][i12]).**
  - *From here:* the plugin to test from a file repository: a library with both plugins, its three required values among
    its settings; a library of two modules with the root scripts of [2](#2-current-state), failing cases included; a
    library whose own convention, a precompiled script plugin with this plugin's marker as its dependency, sets the
    blocks ([5.1](#51-the-module-and-its-build-script)); an unsigned snapshot and a release signed with the harness's
    throwaway key; the javadoc jar of each of the library's modules, which holds Dokka's pages. It keeps the machine's
    key out of the framework's own test publication ([#32][i32]) and measures the plugin-test job.
- **`project-site` ([#13][i13]).**
  - *From here:* the root API reference has pages for two modules, `build-base` and `build-publishing`.
- **`first-release` ([#14][i14]).**
  - *From here:* the names, defaults and required settings of [5.5](#55-the-four-blocks), which freeze there. Two to look
    at before that: `repository.defaultBranch` also takes a tag or a commit, which its name does not say; and the block
    `checks`, which [#9][i9] fills. Its account of how a library applies the framework holds three things from this
    unit: the three required values; the rule on the root script ([2](#2-current-state)); and that a library drops its
    own calls of `publishToMavenCentral()` and `signAllPublications()`, and `com.vanniktech.maven.publish` itself.
- **`multiplatform-library-plugin` ([#15][i15]).** The refusal of a multiplatform module becomes support there; the
  detection already knows the kind.
- **The root of a multi-module library ([#17][i17]).** The rule on the root script.
- **Values shared by a library's modules ([#21][i21]).** Three required values that every module repeats.
- **A theme shipped with the framework ([#22][i22]).** It would be the default of `apiDocs.styleSheets` and
  `apiDocs.assets`.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `helpers` | Shared test helpers | The in-memory project and the readers of the repository's files are in test-harness, and no plugin module keeps a copy. | work | `harness: Write the two files and their tests`; `landed-tests: Point the landed modules' tests at them and remove the copies` |
| `plugin` | The publishing plugin | A Kotlin/JVM library is published with its POM and its API reference from the settings, and any other module is refused. | work | `root-files: Add the module to the settings and the API reference, and move the catalog to Dokka 2.3.1`; `script: Write the module's build script`; `version: Write the version check`; `settings: Write the settings of the four blocks`; `publication: Write the publication and its POM`; `api-docs: Write Dokka's conventions, the Kotlin versions and the source links`; `refusals: Write the check of the module's kind`; `plugin: Write the plugin class`; `dump: Write the API dump`; `tests: Write the support, gating, component and deterministic tests and the test of two framework versions` |
| `nested-builds` | Builds of sample libraries | What a library publishes, signs and documents is checked in the files a real build writes. | work | `publication: Write the tests of the published files and their signatures`; `api-docs: Write the tests of the API reference`; `settings: Write the tests of the missing values and of the blocks in a script`; `features: Write the test with isolated projects and the configuration cache` |
| `prose` | Prose | The README, CONTRIBUTING, the CHANGELOG and the KDoc of the settings' root say what the unit adds. | work | `readme: Write the README's part`; `contributing: Write CONTRIBUTING's part`; `changelog: Write the CHANGELOG entry`; `kdoc: Say in the KDoc of the settings' root that a block of another plugin can hold a required setting` |
| `verification` | Verification | The whole build, the nested-build sets and the API reference have run and their outcomes are recorded. | check | `build: Run ./gradlew build`; `nested-builds: Run ./gradlew integrationTest e2eTest nonfunctionalTest --continue`; `api-reference: Run ./gradlew dokkaGeneratePublicationHtml and search its pages`; `record: Record the outcomes` |
| `library-scripts` | A library's own scripts | A library's own convention plugin compiles the settings, a script's own publication maven is refused with a message that says what to call, a setting given in an afterEvaluate counts, a source link is in ASCII, and what a script sets itself has its tests. | work | `module: Make build-base an api dependency, and change the publication, the steps after the script and the source links`; `tests: Extend the gating, deterministic and component tests`; `prose: Say in the README and in CONTRIBUTING what a script and a convention can do`; `record: Run the stage's commands and record the outcomes` |
| `source-address` | The address of a source link | A source link leads to its file also where a folder's name has an accent as a character of its own, and the README says which JDK Gradle has to run on for the API reference. | work | `module: Escape the letters outside ASCII without composing them`; `tests: Add the two cases of a file's address`; `prose: Say in the README which JDK Gradle has to run on`; `record: Run the stage's commands and record the outcomes` |
| `outside-sources` | A module outside the settings directory, and a gating check | A module whose sources are outside the settings directory has no source link, and the plugin fails nothing for it there; the gating set evaluates a library with the plugin. | work | `module: Give no source link to a module outside the settings directory`; `tests: Add the component, deterministic and gating tests`; `record: Run the stage's commands and record the outcomes` |
| `upload-and-address` | An upload that does not release, and the repository's address | No Gradle property makes an upload to Maven Central a release, a release waits until Central has validated the upload, and an address whose owner starts with a hyphen or whose repository is named . or .. is refused. | work | `module: Give publishToMavenCentral both of its arguments, and refuse an owner that starts with a hyphen and a repository named . or ..`; `tests: Add the component test of the two Gradle properties and the addresses of the deterministic test`; `prose: Say in the README that an upload does not release`; `record: Run the stage's commands and record the outcomes` |
| `shared-deployment` | One upload for the build, and the in-memory project's gating check | A build that could release a library with another module's release fails before any task runs, with isolated projects an upload without its release fails beside another project, the harness's in-memory project has a gating check, and the README says to leave out the Maven publish plugin's own id. | work | `module: Refuse an upload that another module's release would release, and with isolated projects one beside another project`; `tests: Add the integration test of the refusal and the gating check of the in-memory project`; `prose: Say in the README and the CHANGELOG when a build fails, and that a library leaves out the Maven publish plugin's own id`; `record: Run the stage's commands and record the outcomes` |
| `upload-version` | The upload's own version | A module whose upload is at a release version fails beside another module's release also where its publication is at a snapshot version, and the refusal of a library in the root project with isolated projects has its test. | work | `module: Read the version the upload task is given, in place of the publication's`; `tests: Add the dry runs of a library in the root project with a library below it`; `record: Run the stage's commands and record the outcomes` |
| `upload-version-tests` | The tests of the upload's version | The test of a publication at a snapshot version asserts its premise, and an upload with no version fails beside a release, under test. | work | `tests: Print the versions of the libraries below the root, and add the dry run of an upload with no version`; `record: Run the stage's commands and record the outcomes` |
| `upload-repository` | The upload's repository | A module whose repository was chosen at a release version fails beside another module's release also where its version is a snapshot when the check runs, the check's decision has deterministic and gating tests, and the refusals below the root are shown to name no other library. | work | `module: Read the address of the upload's repository, and decide in a function of the values read`; `tests: Add the deterministic and gating tests, and the dry run of a version changed after the repository is chosen`; `record: Run the stage's commands and record the outcomes` |
| `lazy-refusal` | The refusal creates no task | A build that does not upload to Maven Central creates neither task of the upload, and an upload without its release does not create the release's task. | work | `module: Look the two tasks up by name and find them in the task graph by path`; `tests: Print when the tasks are created, assert it in the build that publishes to a directory and in the upload of one library, and find both tasks by name in an evaluated library`; `record: Run the stage's commands and record the outcomes` |
| `customize-receiver` | The receiver of customize | Inside `customize` a script reaches Gradle's model of the POM and none of the settings: a block or a setting of `pom` there does not compile, and Gradle's own blocks open as before. | work | `module: Mark the type argument of customize, and let the marker of build-base mark a type`; `tests: Open Gradle's own blocks in customize, and add the settings' blocks in customize to the misplaced ones`; `record: Run the stage's commands and record the outcomes` |
| `exact-tests` | Exact tests | A gating test fails where the type argument of `customize` loses its marker, the component test asserts the two names that the check of an upload looks up, and a catalog's key is read as it is written. | work | `module: Make the names of the upload's two tasks internal`; `harness: Read a catalog's key as it is written, and test a key that holds a dot`; `tests: Read the marker of customize's type argument in a gating test, and assert the two names in the component test`; `record: Run the stage's commands and record the outcomes` |

### Order

Each stage builds and passes on its own.

1. **`helpers`.** In the harness, `RepositoryFiles.kt`, `InMemoryProjects.kt` and `RepositoryFilesComponentTest.kt`,
   then the four changed files of its tests. In `build-base` and then in `build-jvm-library`, the imports and calls of
   the seven classes, `InMemoryProjects.kt` without `inMemoryProject`, and the removed `RepositoryFiles.kt`; in
   `build-base` also `InMemoryProjectsComponentTest.kt`. It ends with
   `./gradlew :test-harness:check :build-base:check :build-jvm-library:check`.
2. **`plugin`.** Files in order: the `include` in `settings.gradle.kts`, the catalog's Dokka version, the `dokka(...)`
   line in `build.gradle.kts`, the changes to `RootBuildFilesGatingTest.kt`, `build-publishing/build.gradle.kts`,
   `FrameworkVersion.kt`, the four files of the settings, `RequiredSetting.kt`, `GitHubRepository.kt`,
   `Publication.kt`, `KotlinVersions.kt`, `ApiDocs.kt`, `SupportedModule.kt` and `BuildPublishingPlugin.kt`; the
   support files `PluginIds`, `InMemoryLibraries` and `LibrarySamples`; the four gating classes, the five component
   classes, the three deterministic classes and `FrameworkVersionIntegrationTest`. It ends with
   `./gradlew :build-publishing:apiDump`, which writes the dump, then, as its own command,
   `./gradlew :build-publishing:check :build-logic:check`, then `./gradlew :build-publishing:integrationTest` (one
   test). The dump task and the check do not run in one invocation: `apiCheck` is not ordered after `apiDump`, so it
   could read the file before it is written.
3. **`nested-builds`.** `PublicationIntegrationTest`, `SigningIntegrationTest`, `ApiDocsIntegrationTest`,
   `MissingSettingIntegrationTest`, `SettingsBlocksIntegrationTest` and `BuildFeaturesIntegrationTest`. It ends with
   `./gradlew :build-publishing:integrationTest` (16 tests).
4. **`prose`.** `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and the KDoc of `SpartanBuildExtension.kt`. It ends
   with `./gradlew :build-base:compileKotlin :build-base:apiCheck` (the KDoc change compiles and leaves the dump as it
   is), and the links of the prose resolve.
5. **`verification`.** `./gradlew build`; `./gradlew integrationTest e2eTest nonfunctionalTest --continue` from an
   empty `build/testkit/home`;
   `./gradlew dokkaGeneratePublicationHtml` and a search of `build/dokka/html`: the pages hold
   `com.spartanlabs.build.publishing` and no `1.0.0-SNAPSHOT`. The outcomes and the run times go into the unit's
   as-built record, and the numbers of the README and `CONTRIBUTING.md` are corrected if the run measures others.
6. **`library-scripts`.** It changes files that `plugin` and `prose` write, so it runs after them. Files in order:
   `build-publishing/build.gradle.kts`, `GitHubRepository.kt`, `Publication.kt` and `BuildPublishingPlugin.kt`;
   `PublishedPluginGatingTest`, `GitHubRepositoryDeterministicTest`, `PublicationComponentTest`, `PomComponentTest` and
   `ApiDocsComponentTest`; `README.md` and `CONTRIBUTING.md`. It ends with `./gradlew :build-publishing:check`, then
   `./gradlew :build-publishing:integrationTest` (16 tests), then `./gradlew build`. The public API does not change, so
   neither the dump nor the API reference is written again. The outcomes go into the unit's as-built record.
7. **`source-address`.** It changes files that `library-scripts` writes, so it runs after it. Files in order:
   `GitHubRepository.kt`; `GitHubRepositoryDeterministicTest`; `README.md`. It ends with
   `./gradlew :build-publishing:check`, then
   `./gradlew :build-publishing:integrationTest --tests "*ApiDocsIntegrationTest"` (three tests), then
   `./gradlew build`. The public API does not change. The outcomes go into the unit's as-built record.
8. **`outside-sources`.** It changes `ApiDocs.kt`, which `plugin` writes, and `ApiDocsComponentTest`, which
   `library-scripts` changes, so it runs last. Files in order: `ApiDocs.kt`; `ApiDocsComponentTest`,
   `FilePathDeterministicTest` and `PluginAppliesGatingTest`. It ends with `./gradlew :build-publishing:check`, then
   `./gradlew :build-publishing:integrationTest --tests "*ApiDocsIntegrationTest"` (three tests), then
   `./gradlew build`. The public API does not change. The outcomes go into the unit's as-built record.
9. **`upload-and-address`.** It changes files that `library-scripts` and `source-address` change, so it runs after
   them. Files in order: `Publication.kt` and `GitHubRepository.kt`; `PublicationComponentTest` and
   `GitHubRepositoryDeterministicTest`; `README.md`. It ends with `./gradlew :build-publishing:check`, then
   `./gradlew :build-publishing:integrationTest` (18 tests), then `./gradlew build`. The public API does not change.
   The outcomes go into the unit's as-built record.
10. **`shared-deployment`.** It changes `Publication.kt`, `README.md` and `CHANGELOG.md`, which `upload-and-address`
    and `prose` change, so it runs after them. Files in order: `Publication.kt` and
    `BuildPublishingPlugin.kt`; `ReleaseIntegrationTest`, `InMemoryProjectsGatingTest` and `BuildSupportGatingTest`;
    `README.md` and `CHANGELOG.md`. It ends with
    `./gradlew :build-publishing:check :build-base:check :test-harness:check`, then
    `./gradlew :build-publishing:integrationTest` (24 tests), then `./gradlew build`. The public API does not change.
    The outcomes go into the unit's as-built record.
11. **`upload-version`.** It changes `Publication.kt` and `ReleaseIntegrationTest`, which `shared-deployment`
    writes, so it runs after it. Files in order: `Publication.kt`; `ReleaseIntegrationTest`. It ends with
    `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest` (26 tests), then
    `./gradlew build`. The public API does not change. The outcomes go into the unit's as-built record.
12. **`upload-version-tests`.** It changes `ReleaseIntegrationTest`, which `upload-version` writes, so it runs after it.
    Files in order: `ReleaseIntegrationTest`. It ends with `./gradlew :build-publishing:check`, then
    `./gradlew :build-publishing:integrationTest` (27 tests), then `./gradlew build`. The public API does not change.
    The outcomes go into the unit's as-built record.
13. **`upload-repository`.** It changes `Publication.kt` and `ReleaseIntegrationTest`, which `upload-version` and
    `upload-version-tests` change, so it runs after them. Files in order: `Publication.kt`;
    `UploadWithoutReleaseDeterministicTest`, `UploadWithoutReleaseGatingTest` and `ReleaseIntegrationTest`. It ends with
    `./gradlew :build-publishing:check`, then `./gradlew :build-publishing:integrationTest` (28 tests), then
    `./gradlew build`. The public API does not change. The outcomes go into the unit's as-built record.
14. **`lazy-refusal`.** It changes `Publication.kt` and `ReleaseIntegrationTest`, which `upload-repository` changes, so
    it runs after it. Files in order: `Publication.kt`; `LibrarySamples.kt`, `PublicationComponentTest`,
    `BuildFeaturesIntegrationTest` and `ReleaseIntegrationTest`. It ends with `./gradlew :build-publishing:check`, then
    `./gradlew :build-publishing:integrationTest` (30 tests), then `./gradlew build`. The public API does not change.
    The outcomes go into the unit's as-built record.
15. **`customize-receiver`.** It changes `PomSettings.kt` and `SettingsBlocksIntegrationTest`, which `plugin` and
    `nested-builds` write, so it runs after them. Files in order: `SpartanBuildDsl.kt` in `build-base`, then
    `PomSettings.kt`; `SettingsBlocksIntegrationTest`. It ends with `./gradlew :build-publishing:check`, then
    `./gradlew :build-publishing:integrationTest` (30 tests), then `./gradlew build`, which runs the `apiCheck` of
    `build-base` too. Neither dump changes. The outcomes go into the unit's as-built record.
16. **`exact-tests`.** It changes `Publication.kt` and `PublicationComponentTest`, which `lazy-refusal` changes, and
    `RepositoryFiles.kt` and `RepositoryFilesComponentTest` of `test-harness`, which `helpers` writes, and its gating
    test reads the marker that `customize-receiver` adds, so it runs after them, and last. Files in order:
    `Publication.kt`; `RepositoryFiles.kt` in `test-harness`, then `RepositoryFilesComponentTest`;
    `PublicationComponentTest` and `SettingsBlocksGatingTest`. It ends with
    `./gradlew :build-publishing:check :test-harness:check`, then `./gradlew :build-publishing:integrationTest` (30
    tests), then `./gradlew build`. Neither dump changes. The outcomes go into the unit's as-built record.

After the stages, the pull request's first run settles P2 and P3. What fails there is fixed on the branch.

### Follow-ups

This unit leaves:

- **The outcome of P2 and P3 on a hosted runner:** the pull request's first run.
- **The plugin from a repository, a library's root script with and without its lines, and a convention plugin of a
  library's own:** [#12][i12].
- **`build-base` in compile scope in `build-jvm-library` too,** so that a convention with that plugin's marker alone
  compiles `spartanBuild { }`: [#34][i34].
- **The framework's own POMs in the forms this plugin writes:** [#33][i33].
- **The framework's own publication with both arguments of `publishToMavenCentral`,** so that no Gradle property makes
  its upload a release: [#36][i36].
- **A gating test that applies the plugin, in `build-base` and `build-jvm-library`,** whose gating sets check the
  build's metadata alone: [#35][i35].
- **The tests of `inMemoryProject` in `test-harness`,** beside the helper, once the harness runs them in a test JVM
  without logback: they are in `build-base` until then ([5.17](#517-the-shared-test-helpers)).
- **What the README's account of applying the framework says of this plugin:** [#14][i14] ([12](#12-interfaces-with-sibling-units)).
- **The names of the settings, looked at once more before they freeze:** [#14][i14].
- **The skip of a library's test-fixtures variants,** in that library's own move:
  [KotlinBottools#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65).
- **The first real upload to Maven Central, as an exploratory step:** with the first library that moves, after the
  first release ([#14][i14]). `publishToMavenCentral` uploads the library, and Central validates the deployment and
  holds it unpublished until it is dropped in the Central Portal; then `publishAndReleaseToMavenCentral` uploads it
  again and releases it once Central has validated it. It settles P4.
- **The organization's rule on Dokka in a module, and the release process for a module without `coordinates(…)`:** with
  the first library that moves (the parent's [`consequences.md`](../consequences.md#5-the-organizations-rules-and-documents) section 5).

**What this unit does with the landed units' follow-ups.**

| Follow-up | Here |
|---|---|
| #4 ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): the plugin modules' integration sets with `PluginSource.Injected` | Closed for this module: 27 nested builds |
| #4 ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): what the organization's definitions of the component and integration sets say of a temporary directory of the test's own | Still open, in the organization's rules: [SpartanLaboratories/.github#31](https://github.com/SpartanLaboratories/.github/issues/31). This module's component tests take the reading of the landed modules ([9](#9-test-plan)) |
| #5 ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): the plugin-test job's time with every module's sets | Carried on: this module's set joins the job, and [#12][i12] measures it |
| #6 ([section 4](../6-base-plugin/consequences.md#4-sibling-units)): the seven things that bind every plugin module | Met, one by one: by id ([5.3](#53-the-plugins-it-applies)); the version first ([5.2](#52-the-version-check)); `BuildVersions` in its own package ([5.1](#51-the-module-and-its-build-script)); the opt-in ([5.2](#52-the-version-check)); no setting is final once read ([5.4](#54-when-the-settings-are-read)); the settings types ([5.5](#55-the-four-blocks)); the root files and the two lists ([2](#2-current-state)) |
| #6 ([section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the base plugin from a repository, and the rule on the root script in the README | Carried on to [#12][i12] and [#14][i14], with this plugin's rows |
| #7 ([section 7](../7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves)): one home for `RepositoryFiles.kt` and `inMemoryProject` | Closed ([5.17](#517-the-shared-test-helpers)). The tests of `inMemoryProject` stay in `build-base` until the harness can run them ([Follow-ups](#follow-ups)) |
| #7: the machine's signing key kept out of the framework's own test publication | Stays [#12][i12]'s ([#32][i32]) |
| R-30's sentence for Gradle's logger, in the organization's rules | Still open. This module logs through Gradle's logger too |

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
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i22]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22
[i32]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i34]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
