# Plan: the published-output checks

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#9][i9], "The published-output checks", unit 7 of the twelve
  in the design of [#1][i1] ("JVM build framework: convention plugins, version catalog and the organization's markers").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 7, slug `publication-checks` (section 11, row 7;
  the design in [section 6.6](../architecture.md#66-the-published-output-checks-build-publishing), with sections
  [6.3](../architecture.md#63-the-base-plugin-build-base) (the settings rules and the logging rule),
  [7.3](../architecture.md#73-where-each-plugin-gets-tested), [8.1](../architecture.md#81-kotlinbottools-moves-first-and-fully)
  and [8.3](../architecture.md#83-mygametools-all-jvm-the-most-new-conventions) (the code being made generic and the
  libraries that adopt it), [9](../architecture.md#9-extension-and-stability), [10](../architecture.md#10-alternatives-considered)
  and [11](../architecture.md#11-decomposition) of the same file). What the earlier units hand this one is in
  [`../8-publishing-plugin/consequences.md`](../8-publishing-plugin/consequences.md#4-sibling-units) section 4 and
  [`../8-publishing-plugin/plan.md`](../8-publishing-plugin/plan.md#12-interfaces-with-sibling-units) section 12; what
  the later units take from this one is in [`../consequences.md`](../consequences.md#6-sibling-units) section 6.
- **Branch:** `feat/issue-9-published-output-checks`, cut from `main` at `a66ec8b`. This plan document is committed with
  the work it describes.
- **What this plans:** the four published-output checks of the publishing plugin `io.github.spartanlaboratories.build.publishing`
  in the module `build-publishing`: the Java-floor check, the logging-backend check, the release-metadata check and the
  two umbrella-jar checks, each a pure scan with no Gradle type and a task around it, made generic from KotlinBottools'
  build logic; their settings on the block `checks`; their wiring to `check` and before every publication; the release
  tag as the Gradle property `spartanBuild.releaseTag`; the version read lazily; and their tests by named set.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT` (the release is a later unit's, [#14][i14]).

## 1. Requirements

1. **Four checks, five tasks.** The module registers `verifyJavaFloor`, `verifyNoLoggingBackend`,
   `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` for every Kotlin/JVM module that
   applies the publishing plugin, whether or not the JVM library plugin is applied. Each task wraps a scan that touches no
   Gradle type ([5.2](#52-the-java-floor-check) to [5.5](#55-the-umbrella-jar-checks), [5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication)).
2. **The defaults of the design.** The Java-floor and release-metadata checks are on and have no off switch. The
   logging-backend check is on and a library can switch it off and add barred modules. The umbrella-jar checks are off
   and are on exactly when `umbrellaJars.modules` holds a module ([5.1](#51-the-settings-on-checks)).
3. **Settings on `checks`.** One nested block for each check that has settings, `loggingBackend`, `releaseMetadata` and
   `umbrellaJars`, each a public abstract class with an `internal` constructor, `@SpartanBuildDsl` and Gradle-managed
   members only, with an `Action` method on `ChecksSettings` that runs at once. The Java-floor check has no block: its
   one value is `spartanBuild.javaFloor`. The framework's barred list stays inside the check, and the setting holds only
   the library's additions ([5.1](#51-the-settings-on-checks), [5.3](#53-the-logging-backend-check)).
4. **Wiring.** Every enabled check is joined to `check`, beside the module's Dokka task, which is joined there already. The
   release-metadata check runs before every publication to any repository: Maven Local, the repository `mavenCentral` and
   any other ([5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication)).
5. **A check that is off** is not joined to `check`, still exists under its name, is skipped when run by name with a reason
   that names the setting it waits on, and makes Gradle build none of its inputs ([5.8](#58-what-off-means)).
6. **The version is read lazily.** The checks compare against the version of the library's publication `maven`, read
   through a provider when the task graph is ready and never when a plugin is applied or a task is registered
   ([5.7](#57-the-lazy-version-read)).
7. **The release tag.** The tag is the Gradle property `spartanBuild.releaseTag`, read through
   `providers.gradleProperty(…)` as an optional task input. It is accepted as exactly the version, as `v` and the
   version, or as `<artifactId>-<version>`; no tag is checked without one; an empty tag and any other tag fail that
   module's check ([5.4](#54-the-release-metadata-check-and-the-release-tag)).
8. **The floor.** The Java-floor check refuses a floor below 11, the organization floor (R-134), and a floor with no
   value, with messages in the settings' style, in the task's action ([5.2](#52-the-java-floor-check)).
9. **Failures are data until the task.** A scan returns its findings as data and a `Result` for an unreadable input. The
   task fails with a `VerificationException` for findings, a `GradleException` for an unreadable input and an
   `InvalidUserDataException` for an invalid setting ([5.10](#510-failures-mutability-and-concurrency)).
10. **Configuration cache and isolated projects.** Every check stores and reuses the configuration cache with no problem,
    reads no project model of another project, and a cache entry is reused with another release tag, which the check sees
    ([5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication), [9](#9-test-plan)).
11. **Stability.** The five task names, the settings, their defaults and the property name are Stable Core; report files
    and failure texts carry no promise; the plugin, task and scan classes are `internal` ([5.11](#511-stability-tiers)).
12. **Tests in their sets,** with the ports of KotlinBottools' tests re-expressed with the framework's defaults, and no
    run of a test suite of a module this unit leaves untouched ([9](#9-test-plan)).
13. **The README, the CHANGELOG and CONTRIBUTING** say what is now true ([8](#8-documentation-impact)).

Out of scope: [4](#4-non-goals) lists what other units and issues own.

### How the acceptance criteria of the issue are met

| # | Criterion | Met by |
|---|---|---|
| 1 | All four checks are present with the section-6.6 defaults. | [5.1](#51-the-settings-on-checks) to [5.5](#55-the-umbrella-jar-checks); `ChecksSettingsComponentTest` (the defaults), `ChecksRegistrationComponentTest` (five tasks, which are joined by default), the scan and task component tests, `JavaFloorCheckIntegrationTest`, `LoggingBackendCheckIntegrationTest`, `ReleasableMetadataIntegrationTest`, `UmbrellaJarsIntegrationTest`; stages `settings`, `scans`, `tasks`, `wiring` and `nested-builds` |
| 2 | The wiring to `check` and before every publication is in place. | [5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication), [5.8](#58-what-off-means); `ChecksRegistrationComponentTest`, `PluginAppliesGatingTest`, `ChecksWiringIntegrationTest` (dry runs of `check`, of both Maven Local publication tasks and of the Maven Central upload), `ReleasableMetadataIntegrationTest` (a failing check stops the publication to Maven Local); stage `wiring` and stage `nested-builds` |
| 3 | The version is read lazily. | [5.7](#57-the-lazy-version-read); `ChecksRegistrationComponentTest` (a version set after the plugins, after evaluation and through `coordinates(…)` is the one checked; nothing is read at registration), `AppliedPluginsComponentTest`, `ConfigurationCacheReuseIntegrationTest`; stages `wiring` and `nested-builds` |
| 4 | The tests are in their sets. | [9](#9-test-plan); `TestSetsGatingTest` compares the folders of the test sources with the four declared sets, and every new class sits in one of them |
| 5 | The repository builds green, and both version lines stay at `1.0.0-SNAPSHOT`. | Stage `verification` in [13](#13-sequencing-and-follow-ups); [11](#11-version-control): `gradle.properties` is not touched |
| 6 | The README has this unit's part, and the CHANGELOG of its version line has an entry under `## [Unreleased]`. | [8](#8-documentation-impact); stage `prose` |

## 2. Current state

**Baseline.** `main` at `a66ec8b`: the modules `build-base`, `build-jvm-library`, `build-publishing`, `test-harness` and
the included build `build-logic`. `./gradlew :build-publishing:check` passes today (12 seconds with a warm cache, and it
runs `apiCheck`, `validatePlugins`, `detektMain`, `detektTest` and the module's `test` task). The module's integration set
holds 31 tests.

**Where the checks plug in.**

- `BuildPublishingPlugin.apply` creates the four blocks with `blocks.create(…)` and keeps the first three:
  `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt`. The fourth,
  `blocks.create("checks", ChecksSettings::class.java)`, is not kept (`:51`). The convention of a setting is set in the
  plugin: `repository.defaultBranch.convention(DEFAULT_BRANCH)` (`:52`).
- The plugin has one `afterEvaluate` action, whose first step is `requireSupportedModule()` and whose second is
  `addPublication()`, and which adds an action for the steps that ask whether a setting has a value (`:58-66`). Gradle
  runs an action added there after every action the script has added, and not at all once one has failed.
- `ChecksSettings` is an empty abstract class: `ChecksSettings.kt`, its KDoc says "There are none yet." The API dump
  holds it with no member (`build-publishing/api/build-publishing.api`).
- The POM and the API reference join `check` inside `pluginManager.withPlugin(KOTLIN_JVM_PLUGIN)`: `Publication.kt:59-61`
  (`check.dependsOn(tasks.withType(GenerateMavenPom::class.java))`) and `ApiDocs.kt:53`
  (`check.dependsOn(API_REFERENCE_TASK)`). `KOTLIN_JVM_PLUGIN` is at `SupportedModule.kt:10` and `API_REFERENCE_TASK` at
  `ApiDocs.kt:19`.
- `Project.mavenPublications` is the live collection of the module's Maven publications (`Publication.kt:30`). The
  library's own, `maven` (`private const val PUBLICATION`, `Publication.kt:27`), is made by `addPublication()` after the
  script has run, through `configureBasedOnAppliedPlugins(JavadocJar.Dokka(API_REFERENCE_TASK), SourcesJar.Sources())`
  (`addPublication()`, `Publication.kt:73`). That gives the tasks `generatePomFileForMavenPublication`,
  `generateMetadataFileForMavenPublication`, `signMavenPublication`, `jar`, `sourcesJar` and `dokkaJavadocJar`. The
  sources jar is Gradle's own `sourcesJar` (`java { withSourcesJar() }`) of type `org.gradle.api.tasks.bundling.Jar`, and
  the javadoc jar is the Maven publish plugin's `JavadocJar`, a subtype of that class
  (`com/vanniktech/maven/publish/tasks/JavadocJar.kt` of 0.37.0: `abstract class JavadocJar : Jar()`, from
  `org.gradle.jvm.tasks.Jar`).
- `missingSetting(setting, takes)` and `Project.required(value, setting, takes)` give a required setting its message
  (`RequiredSetting.kt:16`, `:27`). `KotlinVersions.kt` is the only file of the module that names a type of the Kotlin
  Gradle plugin; the module compiles against that plugin (`compileOnly`) and runs without it.
- `build-publishing/build.gradle.kts` sets the system property `buildframework.repository.dir` and the files
  `libs.versions.toml`, `gradle.properties` and the script itself as inputs on `gatingTest` and `test` only (the loop over `listOf("gatingTest", "test")`).
  The integration set has neither.

**The code being made generic** is KotlinBottools' `build-logic/src/main/kotlin/`, at `d08368e`: `JavaFloorScan.kt` and `VerifyJavaFloor.kt`; `LoggingBackendScan.kt` and
`VerifyNoLoggingBackend.kt`; `ReleasableMetadataScan.kt` and `VerifyReleasableMetadata.kt`; `UmbrellaJarScan.kt`,
`VerifyUmbrellaSourcesJar.kt` and `VerifyUmbrellaJavadocJar.kt`. The registrations are in `BotToolsBuild.kt`
(`registerVerifyJavaFloor` `:186`, `registerVerifyNoLoggingBackend` `:221`, `registerVerifyReleasableMetadata` `:254`) and
in `bottools.published-library.gradle.kts:90-106`: three tasks registered, `check.dependsOn(…)` (`:104`) and
`tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(verifyReleasableMetadata) }` (`:103`). The umbrella
registers its pins (`bottools/build.gradle.kts:22`) and its two tasks (`:35`, `:43`) itself. `BotToolsBuild.kt:255` reads
`project.version` once, when the task is registered, which is the eager read this unit removes. The tag is the property
`bottools.releaseTag` (`:256`); its release workflow passes it as `-Pbottools.releaseTag=$TAG`
(`.github/workflows/release.yml:41`).

**Gradle and library facts this unit rests on.** Each was tried on Gradle 9.7.1 in a scratch build outside the repository,
or read in the release's own jars.

- **Groovy's `JsonSlurper` compiles and runs for a plugin module.** `java-gradle-plugin` puts `gradleApi()` on the compile
  classpath, and a Java class that calls `new groovy.json.JsonSlurper().parse(file)` compiles there. Gradle's own
  distribution ships the Groovy JSON jar. No dependency is added, so the plugin's published POM keeps the three
  dependencies `PublishedPluginGatingTest` holds it to.
- **`VerificationException`, `InvalidUserDataException`, `Task.onlyIf(String, Spec)` and
  `NamedDomainObjectCollection.named(Spec<String>)` exist** in the Gradle 9.7.1 API jar
  (`~/.gradle/caches/9.7.1/generated-gradle-jars/gradle-api-9.7.1.jar`); `MavenPublication.getVersion(): String` and
  `GenerateModuleMetadata.getOutputFile(): RegularFileProperty` are there too.
- **`sourceSets["main"].allSource` holds the Kotlin sources under the Kotlin Gradle plugin 2.5.0.** In a scratch project
  with `org.jetbrains.kotlin.jvm` 2.5.0 and `java-library`, `allSource.files` listed `A.kt` and `J.java`, and
  `allSource.matching { include("**/*.kt") }` listed `A.kt`. The module reads the Kotlin sources through Gradle's own
  model, and names no type of the Kotlin plugin.
- **A file collection built from a provider carries its build dependencies only while the provider holds the collection.**
  `files.from(flag.map { if (it) runtimeClasspath else files() })` ran `:b:jar` of a project dependency with the flag on,
  and none with the flag off; `files.from(runtimeClasspath)` ran it with the task skipped by `onlyIf` all the same, because
  Gradle builds a task's inputs before it asks `onlyIf`. A task that must build none of its inputs when it is off takes
  them through the setting.
- **`dependsOn(setting.map { if (it) listOf(task) else emptyList() })` is read when the task graph is built** and joins the
  task only with the setting on. `dependsOn(flag.flatMap { if (it) task else <unset property> })` fails when the property
  is unset, so the first form is the one used.
- **A task registered after the plugin is applied is found by a lazy provider.**
  `provider { tasks.named("gen", Gen::class.java) }.flatMap { it.flatMap { task -> task.outputFile } }`, set as a task's
  input while `gen` did not exist yet, made `gen` run first, and the build stored and reused the configuration cache.
- **A release tag passed to a task as `providers.gradleProperty(name)` is not a configuration-cache input.** Three runs
  with the cache on: `-Pname=A` stored the entry, `-Pname=B` reused it and the task saw `B`, and a run with no property
  reused it and saw none.
- **The Maven publish plugin 0.37.0's upload to Maven Central runs through tasks that are `PublishToMavenRepository`:** a
  publish task whose name ends in `ToMavenCentralRepository` depends on `prepareMavenCentralPublishing`, and
  `publishToMavenCentral` depends on `publishAllPublicationsToMavenCentralRepository`. The deployment is uploaded by an
  end-of-build action that does not run after a failure (`runAfterFailure = false`). A check that fails before a publish
  task therefore stops the upload.
- **`generateMetadataFileForMavenPublication` depends on every artifact of the publication,** among them `dokkaJavadocJar`
  and with it the Dokka task: its file lists the artifacts' sizes and checksums. A build in which Dokka fails therefore
  runs none of the checks that read the metadata.

**What #7 hands this unit** ([`../7-jvm-library-plugin/consequences.md`](../7-jvm-library-plugin/consequences.md#4-sibling-units)
section 4): `spartanBuild.javaFloor` holds whatever the script set and is checked only on the way to the compilers
(`SettingValues.kt:31`, `internal fun jvmTarget(floor: Int): Result<JvmTarget>`); the class files and `org.gradle.jvm.version`
follow Kotlin's `jvmTarget`, or a release set on the compile tasks of `main`. A library that applies the Kotlin plugin
alone compiles at the toolchain's release, 21, so at the default floor of 11 its `verifyJavaFloor` fails `check` until the
script sets Kotlin's `jvmTarget` and the Java release to the floor ([5.12](#512-the-kotlin-plugin-alone)).

**What #8 hands this unit** ([`../8-publishing-plugin/consequences.md`](../8-publishing-plugin/consequences.md#4-sibling-units)
section 4): the block `checks`, empty; `mavenPublications`; the publication `maven`; `required` and `missingSetting`; the
rule that a step that needs the finished script goes after `addPublication()` and one that asks whether a setting has a
value goes into the added action. Four facts bind this unit: **a provider that fails ends the whole build where a task's
parameters are stored in the configuration cache**, so a value that can be invalid is checked in the task's action;
**`afterEvaluate` actions run in rounds**; **on a file collection with a default, `from(…)` adds and `setFrom(…)`
replaces**; and **a block that hands a script a type that is not a settings type puts the marker on it**.

**Printed lines can be lost.** [`../../40-build-features-test-first-build-output/consequences.md`](../../40-build-features-test-first-build-output/consequences.md):
a `println` of a script in a multi-project build under isolated projects can lose its line while scripts compile. A test of
this unit that must observe something reads task outcomes, report files and records
(`LibrarySamples.CREATED`/`createdTasks`), never a script's printed line.

**Issue #37.** With isolated projects, the JVM library plugin fails in a root project with any project below it. No sample
of this unit has that shape: a multi-module sample has a root with no plugin.

## 3. Assumptions

| # | Assumption | What changes if it is false |
|---|---|---|
| A1 | `groovy.json` is visible to the plugin at run time in a build that gets the plugin from the injected classpath, as it is to KotlinBottools' precompiled plugins. The nested-build tests are the proof here; the acceptance tests ([#12][i12]) prove it from a file repository. | No JSON parser is then available to the plugin without a new dependency in its published POM, which `PublishedPluginGatingTest` holds to three. The scans are not built further until the parser is settled as a Consideration. |
| A2 | A provider that reads the publication `maven` or looks a task up by name, passed as a task input at registration, finds the task or publication that the script's end creates, and Gradle infers the task dependency from it (tried on a plain task; [2](#2-current-state)). | The three provider members of `PublishedOutputs` (`moduleMetadata`, `sourcesJar`, `javadocJar`) are made in the plugin's added `afterEvaluate` action by `tasks.named(…)` after `addPublication()`, and the tasks take them there; the interface is unchanged. |
| A3 | Gradle 9.7.1 does not make `providers.gradleProperty("spartanBuild.releaseTag")` a configuration-cache input when only a task input reads it (tried in a scratch build; the integration test asserts it for the checks). | The test asserts the tag's effect and the cache's behaviour, whichever it is: a build with another tag fails or passes as the tag says, whether Gradle reuses or stores the entry. The README sentence about reuse is then left out. |
| A4 | `Task.onlyIf(String, Spec)` with a spec that captures only a `Provider<Boolean>` serializes into the configuration cache. | The spec reads a `@get:Input` property of the task instead of the captured provider. |
| A5 | A Kotlin `internal abstract` task class is public in bytecode, so Gradle decorates and instantiates it, and `validatePlugins` accepts it (the plugin class `BuildPublishingPlugin` is internal and works today). `ChecksRegistrationComponentTest` instantiates each of the five; `validatePlugins` is on `check`. | The five classes would have to be `public`, which puts them in the API dump and changes the stability table ([5.11](#511-stability-tiers)). That change to the module's public surface is settled as a Consideration before it is made. |
| A6 | The integration samples resolve `ch.qos.logback:logback-classic` at the catalog's version from Maven Central through the repositories `PluginSource.Injected` declares. | The test writes a jar into the workspace and finds it by content only; the tests that need a module's coordinates (the barred list) use the Kotlin standard library's own coordinates instead, [9](#9-test-plan). |
| A7 | The cost of the new nested builds is within the 30 minutes a task that starts nested builds is allowed (`NESTED_BUILD_TIMEOUT`, `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:86`), and the job "Plugin tests (TestKit)" of `.github/workflows/ci.yml`, which runs every module's nested-build sets, stays within its 60 minutes; the estimate is in [10](#10-risks-and-edge-cases) and is not measured until stage `verification`. | `ReleasableMetadataIntegrationTest` and `JavaFloorCheckIntegrationTest` share more builds per class, and the README's and CONTRIBUTING's run time is corrected to what stage `verification` measures. |

## 4. Non-goals

- **Building an umbrella.** An umbrella module's construction (its `api` edges, its constraints, the folding of its modules'
  sources into its sources jar, the aggregation of their API references into its javadoc jar, the suppression of its own
  source sets) stays in the library's own script. The umbrella-jar checks only check what that script built. The root of a
  multi-module library is [#17][i17]'s.
- **`verifyDocsAggregate`**, which checks a root aggregate the plugins do not create.
- **A second publication's metadata.** The release-metadata and Java-floor checks read the module metadata of the
  publication `maven` alone.
- **An off switch for the Java-floor check and for the release-metadata check.**
- **Java sources in an umbrella's modules.** The umbrella checks read `src/main/kotlin/**/*.kt` of each module, as
  KotlinBottools' do.
- **Holding the framework's own modules to the checks.** The build that produces the plugins cannot apply them; the
  acceptance tests assert the same facts from the published files ([#12][i12]).
- **Moving a library onto the checks.** That is follow-up F7, in each library's own issue ([`../architecture.md`](../architecture.md#8-integration-with-existing-systems)).
- **Validating a setting's value beyond the floor's minimum.** A barred module or a module name that is not well formed is
  taken as written, and a strict pin that matches no dependency fails the check with its own finding.
- **The multiplatform kind.** The checks read a Kotlin/JVM module's outputs; [#15][i15] adds its kind
  ([5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication)).
- **The organization's release process passing the tag** ([13](#13-sequencing-and-follow-ups)).

## 5. Design

```mermaid
flowchart LR
    subgraph settings["spartanBuild"]
        floor["javaFloor (build-base)"]
        subgraph checks["checks"]
            lb["loggingBackend: enabled, additionalBarredModules"]
            rm["releaseMetadata: strictPins"]
            uj["umbrellaJars: modules"]
        end
    end
    tag["-PspartanBuild.releaseTag"]
    pub["publication maven: version, module metadata"]
    kind["PublishedOutputs (Kotlin/JVM): jar, runtime artifacts, sources, sources jar, javadoc jar"]

    floor --> vjf["verifyJavaFloor"]
    kind --> vjf
    pub --> vjf
    lb --> vlb["verifyNoLoggingBackend"]
    kind --> vlb
    rm --> vrm["verifyReleasableMetadata"]
    tag --> vrm
    pub --> vrm
    uj --> vus["verifyUmbrellaSourcesJar"]
    uj --> vuj["verifyUmbrellaJavadocJar"]
    kind --> vus
    kind --> vuj

    vjf --> check
    vrm --> check
    vlb -. "when enabled" .-> check
    vus -. "when modules is not empty" .-> check
    vuj -. "when modules is not empty" .-> check
    vrm --> publish["every AbstractPublishToMaven task"]
```

When each value is read:

```mermaid
sequenceDiagram
    participant P as Plugin (apply)
    participant S as The script
    participant A as afterEvaluate actions
    participant G as Task graph
    participant T as Tasks (execution)
    P->>P: block checks, conventions, withPlugin(Kotlin): five tasks registered, nothing read
    S->>S: checks { … } settings set
    A->>A: requireSupportedModule, addPublication (the publication maven exists)
    G->>G: enabled, modules, version, tag, pins, floor read through providers; dependsOn resolved
    T->>T: the floor is validated, the scans run, a report is written
```

### 5.1 The settings on `checks`

`ChecksSettings` gains three nested blocks, each exactly as `PomSettings` nests `license`, `developer` and `organization`: a
`@get:Nested` abstract member and a method that takes an `Action` and runs it at once.

```kotlin
@SpartanBuildDsl
public abstract class ChecksSettings internal constructor() {
    @get:Nested public abstract val loggingBackend: LoggingBackendSettings
    public fun loggingBackend(action: Action<in LoggingBackendSettings>) { action.execute(loggingBackend) }
    @get:Nested public abstract val releaseMetadata: ReleaseMetadataSettings
    public fun releaseMetadata(action: Action<in ReleaseMetadataSettings>) { action.execute(releaseMetadata) }
    @get:Nested public abstract val umbrellaJars: UmbrellaJarsSettings
    public fun umbrellaJars(action: Action<in UmbrellaJarsSettings>) { action.execute(umbrellaJars) }
}
```

| Type | Member | Type | Default | Meaning |
|---|---|---|---|---|
| `LoggingBackendSettings` | `enabled` | `Property<Boolean>` | convention `true`, set in the plugin | whether the check is joined to `check` |
| | `additionalBarredModules` | `SetProperty<String>` | empty | `group:module` entries barred beside the framework's own 16 |
| `ReleaseMetadataSettings` | `strictPins` | `MapProperty<String, String>` | empty | `group:module` to the version that module is pinned at with `strictly`; a value may be a provider (`strictPins.put(key, provider)`), so a pin follows the module's version lazily |
| `UmbrellaJarsSettings` | `modules` | `SetProperty<String>` | empty | the folder names, under the settings directory, of the modules whose sources and documentation the umbrella's jars must hold |

Every type is `public abstract class … internal constructor()`, carries `@SpartanBuildDsl` (so inside a block a script
reaches no setting of an outer block), has Gradle-managed members only, carries `@Suppress("AbstractClassCanBeInterface")`
with the comment the other settings types carry ("A library could implement an interface, and a setting added later would
break it."), and has the KDoc register of the existing types ("A script sets them on the thread that evaluates it, and the
plugin reads them on that thread or later, through Gradle's providers." and "Not for subclassing: Gradle creates the
instance."). The three live in `ChecksSettings.kt`, below `ChecksSettings`, in a region of their own as `PomSettings.kt` has
its blocks.

- **The conventions are set in the plugin,** beside `repository.defaultBranch.convention(DEFAULT_BRANCH)`:
  `checks.loggingBackend.enabled.convention(true)`. A collection setting needs none: Gradle's collection properties are
  empty until set.
- **No setting here is final on read,** and none is read before the script ends: the plugin reads each through a provider
  when the task graph is built ([5.7](#57-the-lazy-version-read)). `additionalBarredModules` holds only the library's
  additions. The framework's list is `LoggingBackendScan.DEFAULT_BARRED_MODULES`, KotlinBottools' 16 modules; it stays
  inside the check, is never a default of a setting, and the check combines the two ([5.3](#53-the-logging-backend-check)), so
  `add` never drops a default silently (the design's section 6.3).
- **The umbrella checks have no switch.** They are on exactly when `modules` holds a module: with none, both are off
  ([5.8](#58-what-off-means)).
- **`enabled` is not offered on the other two checks.** A library that must not run the release-metadata check has no
  release to publish through the framework, and the Java-floor check is the organization's rule (R-134).
- **Where a pin is set:** a library states a pin once, `releaseMetadata { strictPins.put("g:m", "1.0.0") }`, and a pin that
  follows a module's version passes a provider.
- **API evolution (R-132).** The three types and `ChecksSettings`' six members are new public API, each a Gradle-managed
  member of a class that Gradle creates, so a library cannot subclass or instantiate them and a later setting is an
  addition: a new member with a default that reproduces the earlier behaviour. The surface is Stable Core
  ([5.11](#511-stability-tiers)); `apiDump` writes the new dump.

```kotlin
spartanBuild {
    checks {
        loggingBackend {
            enabled = false
            additionalBarredModules.add("org.example:backend")
        }
        releaseMetadata {
            strictPins.put("io.github.spartanlaboratories:bottools-core", "1.0.0")
        }
        umbrellaJars {
            modules.addAll("bottools-core", "bottools-stats")
        }
    }
}
```

### 5.2 The Java-floor check

**Source:** `JavaFloorScan.kt` and `VerifyJavaFloor.kt` of KotlinBottools. The scan bodies (`classFiles`, `moduleMetadata`, the
header reading, the multi-release exclusion and the library-variant rule) are unchanged.

**What it checks.** The jars of the module, the module metadata of the publication `maven` and the resolved runtime
classpath: a class above the floor's class-file major version, a library variant (`org.gradle.usage` `java-api` or
`java-runtime`, category not `documentation`) whose `org.gradle.jvm.version` is not the floor, and nothing to check (no class
in the jars although the sources hold a Kotlin file, and no library variant in the metadata). A module with no source file
passes with a count of zero, which is KotlinBottools' form, not WebTools'.

| Difference from KotlinBottools | Why |
|---|---|
| Package `com.spartanlabs.build.publishing`; the scan object, its result `FloorScan` and the task are `internal`; the KDoc is in this repository's register (what, never how; `@param`, `@return`, `@throws`). | Plugin, task and scan classes are not API. |
| `BotToolsBuild.classFileMajor(floor)` becomes `JavaFloorScan.classFileMajor(floor: Int): Int` (`floor + 44`); it has no `require` on its argument, because the task validates the floor first. | The helper has no home in this module. |
| The floor is `spartanBuild.javaFloor`, an optional `Property<Int>` task input, not a constant. | No library's value is a constant of the framework. |
| **New:** `requireJavaFloor(value: Int?): Result<Int>`. | R-134 and the settings' style. |
| The module metadata is the one file of the publication `maven`, not every `GenerateModuleMetadata` task. | A second publication is a non-goal. |
| The inputs come from `PublishedOutputs` ([5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication)), not from arguments of a registration function. | The module-kind seam. |
| Violations fail with `VerificationException`; an unreadable input with `GradleException`; the shared helpers of `CheckResults.kt` build both messages. `verify()` has one `throw` for findings, where the source has three. | R-29; detekt's `ThrowsCount` allows two. |

**The floor.** `requireJavaFloor` returns `Result.failure(missingSetting("javaFloor", "the oldest Java release the library
runs on, such as 17"))` for no value, which reads *spartanBuild.javaFloor has no value. It takes the oldest Java release the
library runs on, such as 17.*, and `Result.failure(InvalidUserDataException("spartanBuild.javaFloor is not a Java release of
11 or newer: '9'. It takes the oldest release the library runs on, such as 17."))` for a value below 11, in the style of
`SettingValues.kt:31` of the JVM library plugin, whose message adds an upper bound the Kotlin plugin knows and this module
does not. The task unwraps it with `getOrThrow()` as the first step of its action, so the failure is the task's and no
provider that fails is stored in the configuration cache. The property is `@get:Input @get:Optional`, so an unset floor
reaches the action instead of failing Gradle's own validation of inputs with another text. Where a library applies the
Kotlin plugin alone, nothing else reads the floor, so this is where a floor below 11 is refused.

**The task** `internal abstract class VerifyJavaFloor : DefaultTask()`, group `verification`, name `verifyJavaFloor`:

| Member | Annotation | Wired from |
|---|---|---|
| `javaFloor: Property<Int>` | `@get:Input @get:Optional` | `spartanBuild.javaFloor` |
| `jars: ConfigurableFileCollection` | `@get:Classpath` | `outputs.jar` |
| `moduleMetadata: ConfigurableFileCollection` | `@get:InputFiles @get:PathSensitive(NAME_ONLY)` | `outputs.moduleMetadata` |
| `runtimeClasspath: ConfigurableFileCollection` | `@get:Classpath` | `outputs.runtimeArtifacts.artifactFiles` |
| `sources: ConfigurableFileCollection` | `@get:InputFiles @get:PathSensitive(RELATIVE)` | `outputs.sources` |
| `report: RegularFileProperty` | `@get:OutputFile` | `build/reports/java-floor/verifyJavaFloor.txt` |

### 5.3 The logging-backend check

**Source:** `LoggingBackendScan.kt` and `VerifyNoLoggingBackend.kt`. The detection (the slf4j 2 provider file and the slf4j 1
binder class, each also under `META-INF/versions/<n>/`; a barred module by `group:module`) and the finding lines are unchanged.

| Difference from KotlinBottools | Why |
|---|---|
| Package, `internal`, KDoc register. | As above. |
| The task's `barredModules` (a replaceable default) becomes `additionalBarredModules: SetProperty<String>`, wired from `checks.loggingBackend.additionalBarredModules`, with no convention. **New:** `LoggingBackendScan.barredModules(additions: Set<String>): Set<String>` returns `DEFAULT_BARRED_MODULES + additions`, a new read-only set. | The framework's list is never a setting's default (the design's section 6.3). |
| The files and the coordinates come from `outputs.runtimeArtifacts`, the incoming artifacts of the module's `runtimeClasspath`, as `registerVerifyNoLoggingBackend` takes them (`artifactFiles`, and a map of file name to `group:module:version` from `resolvedArtifacts` for the artifacts that are module components). | The module-kind seam. |
| Both inputs are empty while the check is off ([5.8](#58-what-off-means)). | A skipped check builds nothing. |
| **Never `testRuntimeClasspath`.** The base plugin puts logback on the tests' runtime only; reading that classpath would fail every library. | R-30: a library ships no logging backend. |

The task `internal abstract class VerifyNoLoggingBackend : DefaultTask()`, name `verifyNoLoggingBackend`: `files`
(`@get:Classpath`), `coordinates: MapProperty<String, String>` (`@get:Input`), `additionalBarredModules`
(`@get:Input`), `report` (`@get:OutputFile`, `build/reports/logging-backend/verifyNoLoggingBackend.txt`). A file with no
entry in `coordinates`, such as another module of the build, is checked by content alone. The failure text names each
finding (at most 20, then a count of the rest) and the fix, "A library ships no logging backend; the application chooses
one. Move it to testRuntimeOnly."

### 5.4 The release-metadata check and the release tag

**Source:** `ReleasableMetadataScan.kt` and `VerifyReleasableMetadata.kt`. The rules are KotlinBottools':

- the file's `component.version` equals the published version;
- at a release version (not ending in `-SNAPSHOT`), no dependency and no dependency constraint of a library variant (category
  `library`) asks for a version ending in `-SNAPSHOT`, as `requires`, `strictly` or `prefers`; one finding per entry and
  snapshot version;
- each strict pin appears as `version.strictly` at its version on a dependency or a constraint of a library variant that
  names the module, and a pinned module that no library variant depends on is a finding;
- nothing to check (no library variant) is a finding.

| Difference from KotlinBottools | Why |
|---|---|
| Package, `internal`, KDoc register; `MetadataScan` is an `internal data class`. | As above. |
| `strictEdges` is `strictPins: MapProperty<String, String>`, wired from `checks.releaseMetadata.strictPins`; a pin's value may be a provider. | The setting's name and laziness. |
| `publishedVersion` is the publication `maven`'s version, read lazily ([5.7](#57-the-lazy-version-read)); `moduleMetadata` is that publication's file alone. | Replaces `project.version` read at registration (`BotToolsBuild.kt:255`). |
| `releaseTag` comes from `providers.gradleProperty("spartanBuild.releaseTag")`; the constant is `RELEASE_TAG_PROPERTY`. | A generic name, the same in every library. |
| **The third form.** `tagViolation(releaseTag: String?, publishedVersion: String, artifactId: String?): String?`. | See below. |
| The tag is checked inside `scan(file, publishedVersion, strictPins, releaseTag)`, which has the file's `component.module`; the task no longer calls `tagViolation` itself. | The artifactId is in the metadata, so the scan is the one place that has it. |

**The tag.** The tag is accepted when it is exactly one of `<version>`, `v<version>` and `<artifactId>-<version>`, where the
artifactId is the metadata's `component.module`. With no tag the scan reports nothing about it. An **empty tag is a tag**:
`-PspartanBuild.releaseTag=` is present as the empty string, equals none of the three and fails. A tag in none of the three
forms fails that module's check, with a finding of the form *the release tag v9.9.9 is not the published version 1.0.0, nor
v1.0.0, nor sample-1.0.0* (no promise). Only one leading `v` is part of the second form: `vv1.0.0` fails. A module whose
metadata has no `component.module` accepts the first two forms alone. So a tag of the third form belongs to a build that
runs one module's check alone, as a per-module release invocation does: `./gradlew :lib:verifyReleasableMetadata
-PspartanBuild.releaseTag=lib-1.0.0`. A whole-build invocation takes the first two forms, which every module's version equals
when they share a version.

**The name is Stable Core and closed:** a library's release passes it, and a renamed property would drop the tag from the check
without a failure. The README documents it ([8](#8-documentation-impact)), and `ChecksNamesGatingTest` locks the constant to
that name.

**The task** `internal abstract class VerifyReleasableMetadata : DefaultTask()`, name `verifyReleasableMetadata`:
`moduleMetadata` (`@get:InputFiles @get:PathSensitive(NAME_ONLY)`), `publishedVersion: Property<String>` (`@get:Input`),
`strictPins: MapProperty<String, String>` (`@get:Input`), `releaseTag: Property<String>` (`@get:Input @get:Optional`),
`report` (`@get:OutputFile`, `build/reports/releasable-metadata/verifyReleasableMetadata.txt`). The tag is the provider
itself, never read at registration, so a configuration-cache entry is reused with another tag and the task sees the new one
(the test of [9](#9-test-plan) asserts both the reuse and the effect).

### 5.5 The umbrella-jar checks

**Source:** `UmbrellaJarScan.kt`, `VerifyUmbrellaSourcesJar.kt` and `VerifyUmbrellaJavadocJar.kt`. The scan is unchanged
(`entries`, `moduleSources`, `sources`, `javadoc`; a module with no Kotlin file asks for nothing; no Kotlin file anywhere is
"nothing to fold" and "nothing to document"). `JarScan` is an `internal data class`.

| Difference from KotlinBottools | Why |
|---|---|
| The two task classes share one abstract base, `VerifyUmbrellaJar`, with the inputs `archive`, `modules`, `rootDirectory`, `sourceFiles` and `report`; the two subclasses hold the action. All three are `internal`, in `VerifyUmbrellaJars.kt`. | The source repeats five members and a failure builder twice. |
| `modules` is a `SetProperty<String>` (sorted in the action), wired from `checks.umbrellaJars.modules`, not a `ListProperty` set by a script. | The setting. |
| `rootDirectory` is `layout.settingsDirectory`, the root that [#8][i8] uses for the theme, not `isolated.rootProject.projectDirectory` in the umbrella's script. It stays `@get:Internal`. | The plugin is not in the root script. |
| `sourceFiles` is `<settingsDirectory>/<module>/src/main/kotlin/**/*.kt` of each module, a lazy tree over `modules`. | Reading another module's files by path is allowed under isolated projects; reading its model is not. |
| `archive` is the module's own `sourcesJar` archive (task `sourcesJar`) or `dokkaJavadocJar` archive, optional, and an unset value when the checks are off ([5.8](#58-what-off-means)). | A skipped check builds no jar and runs no Dokka. |
| The registration is the plugin's, not the umbrella's script; the umbrella's construction is the library's ([4](#4-non-goals)). | The scope of this unit. |

An `archive` that is unset while the check is on means the module has no such task (a script chose
`configure(KotlinJvm(javadocJar = …, sourcesJar = SourcesJar.None()))`). The action fails with an `InvalidUserDataException`
whose message says that `spartanBuild.checks.umbrellaJars.modules` holds a module and the module has no sources jar (or
javadoc jar) to check; the lookup returns an empty provider rather than failing, so only this task fails, and not the
build ([5.10](#510-failures-mutability-and-concurrency)). Reports are
`build/reports/umbrella-jars/verifyUmbrellaSourcesJar.txt` and `…/verifyUmbrellaJavadocJar.txt`.

### 5.6 The inputs by module kind, and the wiring to `check` and before publication

**One place that knows the module's kind.** `PublishedOutputs.kt` holds an `internal interface PublishedOutputs`, the
published outputs a check reads, and its one implementation at `1.0.0`, for a Kotlin/JVM module, made by
`internal fun Project.kotlinJvmOutputs(): PublishedOutputs`. A later target plugin adds a kind beside it and calls the same
registration ([#15][i15]).

```kotlin
internal interface PublishedOutputs {
    val jar: Provider<RegularFile>                   // the module's jar task's archive
    val runtimeArtifacts: ArtifactCollection         // the incoming artifacts of runtimeClasspath, never testRuntimeClasspath
    val sources: FileCollection                      // the main source set's Kotlin files, read at execution
    val moduleMetadata: Provider<RegularFile>        // generateMetadataFileForMavenPublication's output
    val version: Provider<String>                    // the publication maven's version, read when asked
    val sourcesJar: Provider<RegularFile>            // empty when the module has no sourcesJar task
    val javadocJar: Provider<RegularFile>            // empty when the module has no dokkaJavadocJar task
}
```

The Kotlin/JVM kind names no type of the Kotlin Gradle plugin; `KotlinVersions.kt` stays the only file that does:

- `jar` is `tasks.named("jar", Jar::class.java)`'s `archiveFile`; the task exists whenever the Kotlin plugin is applied.
- `runtimeArtifacts` is `configurations.getByName("runtimeClasspath").incoming.artifacts`.
- `sources` is `files(provider { mainSourceSet.allSource.matching { include("**/*.kt") } })`, where the source set is
  `extensions.getByType(JavaPluginExtension::class.java).sourceSets.getByName("main")`. The component test of
  `PublishedOutputsComponentTest` asserts that `allSource` holds the Kotlin sources under the Kotlin plugin 2.5.0 (it did in
  the scratch project, [2](#2-current-state)); where a later Kotlin release stops doing so, that test fails, and the kind
  reads the source directories through `KotlinVersions.kt`'s class.
- `moduleMetadata`, `sourcesJar` and `javadocJar` are providers that look their task up by name when asked:
  `provider { tasks.named(name, type) }.flatMap { it.flatMap(…) }`. The tasks exist only after the script, so nothing is
  looked up at registration, and the task dependency is inferred from the provider ([A2](#3-assumptions)). `sourcesJar` and
  `dokkaJavadocJar` are typed `AbstractArchiveTask`, the common supertype of Gradle's `Jar` and the Maven publish plugin's
  `JavadocJar`, and are empty when `tasks.names` has no task of that name. `moduleMetadata` is the task
  `generateMetadataFileForMavenPublication` typed `GenerateModuleMetadata`.
- `version` is the publication's ([5.7](#57-the-lazy-version-read)).

**Registration.** `Checks.kt` holds `internal fun Project.configureChecks(settings: ChecksSettings, floor: Property<Int>)`,
which does its work inside `pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) { … }`, as `configureApiDocs` and
`configurePublication` do, so `check` exists from then on and the Kotlin plugin may come before or after the publishing
plugin. It calls `registerChecks(settings, floor, kotlinJvmOutputs())`, which holds the whole wiring, beside five private
functions that each register one task, so a later kind's plugin calls `registerChecks` alone.

- **Every task** is registered with `tasks.register(name, Type::class.java)` (never created eagerly), in the group
  `verification`, with a description, its inputs wired through providers, and a `report`. The registration never calls
  `get()` on a setting or on a `TaskProvider`, so a build that does not run a check does not create it, and
  `BuildFeaturesIntegrationTest`'s assertion that no Maven Central task is created still holds.
- **Joined to `check`:**
  `tasks.named("check") { it.dependsOn(javaFloor, releaseMetadata, whenOn(loggingEnabled, logging), whenOn(umbrellaOn, sources, javadoc)) }`
  where `whenOn(on: Provider<Boolean>, vararg tasks: TaskProvider<*>)` is
  `on.map { if (it) tasks.toList() else emptyList() }`, read when the task graph is built.
- **Before every publication:**
  `tasks.withType(AbstractPublishToMaven::class.java).configureEach { it.dependsOn(releaseMetadata) }`. It covers
  `publishToMavenLocal`, the repository named `mavenCentral` (the Maven publish plugin's upload tasks end in
  `ToMavenCentralRepository` and are `PublishToMavenRepository`s, [2](#2-current-state)) and any repository a script adds.
  The Central upload happens at the end of the build and not after a failure, so a failed check also stops it.
- **Isolated projects and the configuration cache.** The wiring reads this project's own tasks and configurations, the
  settings directory as a path and no other project's model. No lambda stored in a task captures a `Project`: the specs and
  providers capture the settings' properties, the `TaskProvider`s and the `Configuration`'s artifact collection, which Gradle
  serializes.
- **No `mustRunAfter`:** the order between the release-metadata check and a publication is a `dependsOn`.

```mermaid
flowchart TB
    check --> verifyJavaFloor
    check --> verifyReleasableMetadata
    check -.->|enabled| verifyNoLoggingBackend
    check -.->|modules not empty| verifyUmbrellaSourcesJar
    check -.->|modules not empty| verifyUmbrellaJavadocJar
    check --> dokkaGeneratePublicationHtml
    verifyJavaFloor --> jar
    verifyJavaFloor --> generateMetadataFileForMavenPublication
    verifyReleasableMetadata --> generateMetadataFileForMavenPublication
    generateMetadataFileForMavenPublication --> dokkaJavadocJar
    generateMetadataFileForMavenPublication --> sourcesJar
    verifyUmbrellaSourcesJar -.->|when on| sourcesJar
    verifyUmbrellaJavadocJar -.->|when on| dokkaJavadocJar
    publishMavenPublicationToAnyRepository["publish… to any repository"] --> verifyReleasableMetadata
```

### 5.7 The lazy version read

The version a check compares is the library's publication `maven`'s, which `mavenPublishing { coordinates(…) }` can set
(it assigns the publication's `version` as soon as the publication is configured) and which otherwise is Gradle's
`version`. The kind's `version` is
`provider { mavenPublications.getByName(PUBLICATION).version }`, where `Project.mavenPublications` is the existing live
collection and `PUBLICATION` is `Publication.kt:27`, made `internal`. It is passed to the task as
`publishedVersion.set(outputs.version)`; nothing calls `get()` while a plugin is applied, a task is registered or the script
runs, and the value is read when the task graph is ready (and stored in the configuration cache, so a changed version
reconfigures). A version the script sets after the plugins, one it sets in an `afterEvaluate`, and one it passes to
`coordinates(version = …)` are all the one checked. Reading the provider before the script ends is a misuse and fails with
Gradle's `UnknownDomainObjectException` for the publication, which names it. This removes KotlinBottools' eager read
(`BotToolsBuild.kt:255`), the order dependence the research found.

- **What the scan compares.** The metadata's `component.version` with that version; the snapshot rule at that version; the
  tag with that version. Because the publication and its metadata share the version, a real build cannot produce a
  `component.version` that differs from it, so that finding is covered by the scan's own tests and not by a nested build
  (KotlinBottools' test of it set the release version on the check alone, which the lazy read removes).
- **No `Project.version` is read by the checks** and none of the checks calls `toString()` on it.

### 5.8 What "off" means

A check that is off is not joined to `check`, and its task still exists under its Stable Core name, so a root-level
`./gradlew verifyNoLoggingBackend` does not fail a module that switched it off.

- **Skipped, with a reason.** The task has `onlyIf(reason) { on.get() }`, where `on` is the provider of the setting and
  `reason` states the condition under which the check runs, since Gradle reports a skip as *Skipping task ':x' as task
  onlyIf '<reason>' is false.*: `spartanBuild.checks.loggingBackend.enabled is true` for the logging check, and
  `spartanBuild.checks.umbrellaJars.modules holds a module` for the two umbrella tasks. The spec captures the provider
  only, never a `Project` or a settings object. Gradle then prints the task as `SKIPPED`, and `--info` shows the reason,
  as it does for its own `enabled = false`. The Java-floor and release-metadata tasks have no spec.
- **No inputs are built.** Gradle asks `onlyIf` after it has run the tasks its inputs need, so a skipped check must have no
  such input. The setting is therefore the way an input is wired, and the empty value of each input is made once at
  registration (`objects.fileCollection()`, an empty map provider, an unset `objects.fileProperty()`), so no mapping
  function calls a method of the `Project`:
  - `files.from(enabled.map { if (it) outputs.runtimeArtifacts.artifactFiles else noFiles })` and
    `coordinates.set(enabled.flatMap { if (it) coordinatesOf(outputs.runtimeArtifacts) else noCoordinates })` for the
    logging check;
  - `archive.set(umbrellaOn.flatMap { if (it) outputs.sourcesJar else noArchive })` for each umbrella check, with
    `archive` optional. A skipped umbrella check runs neither `sourcesJar` nor `dokkaJavadocJar`, and so not Dokka for
    it.
  - `sourceFiles` is a tree over `modules`, so it is empty with no module and needs no switch.
- `ChecksRegistrationComponentTest` asserts, with the setting off, that `dependenciesOf(task)` is empty; with it on, that it holds
  the logging check's resolved artifacts' producers or `sourcesJar` or `dokkaJavadocJar`; `ChecksWiringIntegrationTest`
  asserts the same in a nested build with a project dependency, where the skipped task's outcome is `SKIPPED` and neither
  the dependency's `jar` nor Dokka ran.

### 5.9 Reports and logging

- **Reports.** Each task writes its one-line summary when it passes, to `build/reports/<java-floor|logging-backend|releasable-metadata|umbrella-jars>/<task>.txt`,
  and deletes the last run's report first, so a failing run leaves none behind, as KotlinBottools' tasks do. The reports are
  the tasks' `@get:OutputFile`, so an unchanged module is not scanned again. No promise ([5.11](#511-stability-tiers)).
- **Logging (R-30, section 6.3 of the design).** The checks log through Gradle's own logger and carry no logging library, in
  the register of [#8][i8]: `logger.info("spartanBuild: …")`. The events are in [7](#7-logging-events).

### 5.10 Failures, mutability and concurrency

R-29: a failure the caller can expect is a `Result`; a failure of a programmer is thrown; a `Result` is unwrapped where the
expected failure becomes the task's.

| Signature | Returns on failure | Expected or programmer error | Unwrapped |
|---|---|---|---|
| `JavaFloorScan.classFiles(root: File, maxMajor: Int): Result<FloorScan>` | a failure holding `FileNotFoundException`, `ZipException` or `IOException` | expected: the file is an input of the task | `VerifyJavaFloor.verify()`, per file, as `GradleException("$path: cannot read $file: …", cause)` |
| `JavaFloorScan.moduleMetadata(file: File, javaFloor: Int): Result<FloorScan>` | a failure holding `IllegalArgumentException` for a file that is not a JSON object or has no `variants` list, or an `IOException` | expected | the same |
| `requireJavaFloor(value: Int?): Result<Int>` | a failure holding `InvalidUserDataException` | expected: a library's setting | `verify()`, first step, `getOrThrow()` |
| `LoggingBackendScan.providerEntries(root)`, `scan(file, coordinates, barred): Result<List<String>>` | as `classFiles` | expected | `VerifyNoLoggingBackend.verify()`, per file |
| `LoggingBackendScan.barredBy(coordinates, barred): String?`, `barredModules(additions): Set<String>` | none: pure | — | — |
| `ReleasableMetadataScan.scan(file, publishedVersion, strictPins, releaseTag): Result<MetadataScan>` | as `moduleMetadata` | expected | `VerifyReleasableMetadata.verify()`, per file |
| `ReleasableMetadataScan.tagViolation(releaseTag, publishedVersion, artifactId): String?` | none: `null` is no violation | — | — |
| `UmbrellaJarScan.entries(archive: File): Result<List<String>>` | `FileNotFoundException`, `ZipException` | expected | the umbrella tasks' action |
| `UmbrellaJarScan.moduleSources`, `.sources`, `.javadoc` | none: pure | — | — |
| the five tasks' `verify()` | `VerificationException` listing at most 20 findings and counting the rest; `GradleException` for an unreadable input; `InvalidUserDataException` for an invalid setting | the task's own failure | Gradle |
| `Project.configureChecks`, `registerChecks`, `kotlinJvmOutputs` | none: they do not fail | a programmer's error would throw | — |

- **One wrapping for every unreadable input.** A scan's `Result` carries the exception of the read that failed, whatever
  its type, and every caller wraps it alike in a `GradleException` that names the task and the file, because the reader of
  the failure is a build log and no caller acts differently on one type.
- **Mutability.** Every scan result is an immutable `data class` of read-only `List`s; `plus` returns a new value; every
  setting is a Gradle-managed property; the tasks hold only Gradle's properties and file collections, which Gradle fixes
  before the task runs. The framework's list is a read-only `Set<String>` constant.
- **Concurrency.** A script sets the settings on the thread that evaluates it, and the plugin reads them on that thread or
  later through providers. Each task runs its action on one thread and reads its files alone; the scans share no state, so
  Gradle may run two checks of two modules in parallel. The tasks write only their own report.
- **Style (R-27, R-10035).** Top-level functions and `internal object`s as namespaces of pure functions, extension functions
  on `Project` for the wiring, immutable `data class` results, `Result` for the expected failure, `when` over chains of
  `if`, no `!!`, no platform types leaking out, explicit visibility on every declaration of a public type and none to add on
  an internal one. A task's action calls private functions so that no function is over detekt's default limits (`ThrowsCount`
  2, `ReturnCount` 2, `LongMethod` 60 lines, 120 characters a line).

### 5.11 Stability tiers

| Surface | Tier |
|---|---|
| `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar`, `verifyUmbrellaJavadocJar` | Stable Core, closed |
| `ChecksSettings`' members `loggingBackend`, `releaseMetadata`, `umbrellaJars` and their `Action` methods; `LoggingBackendSettings.enabled`, `.additionalBarredModules`; `ReleaseMetadataSettings.strictPins`; `UmbrellaJarsSettings.modules`; their defaults | Stable Core, open by parameter, closed to subclassing |
| The property `spartanBuild.releaseTag` and the three forms of the tag it accepts | Stable Core, closed |
| The reports' paths and the checks' failure texts | No promise |
| The plugin, task and scan classes, `PublishedOutputs` and its Kotlin/JVM kind | Not API: `internal` |

The checks add no Experimental seam. The block `checks` is Stable Core with its first members here, and [#14][i14] looks at it
once more before the names freeze ([13](#13-sequencing-and-follow-ups)).

### 5.12 The Kotlin plugin alone

The checks are registered for a Kotlin/JVM module whether or not the JVM library plugin is applied: they react to
`org.jetbrains.kotlin.jvm`, as the POM and the API reference do. With the Kotlin plugin alone at the default floor of 11,
Kotlin compiles at the toolchain's release (21), so the class files are of major 65 and the metadata's
`org.gradle.jvm.version` is 21, and `verifyJavaFloor` fails `check` with findings that name the jar's entries and the
variants. That is the check doing its job ([#7's consequences](../7-jvm-library-plugin/consequences.md#4-sibling-units)): the
script sets Kotlin's `jvmTarget` and the Java release to the floor, as the JVM library plugin does for a library that applies
it. The README says so. A module that applies neither Kotlin plugin registers no check, and the plugin refuses it once its
script has run, as before.

## 6. File-by-file changes

Paths are under `build-publishing/` unless a section says otherwise. `M` is `src/main/kotlin/com/spartanlabs/build/publishing/`
(the module's one package; every new class below is `internal` and in it unless it is marked public). Every new main file
carries the module's `//region` import layout and the KDoc of the existing files. Nothing is added to `build-base`,
`build-jvm-library` or `test-harness`.

### 6.1 `M/ChecksSettings.kt` (changed)

Adds the three public settings types and the three members and `Action` methods of `ChecksSettings`
([5.1](#51-the-settings-on-checks)), each with KDoc at level 1 (what the setting is, its default, what a script may put in it,
the standard sentences). `ChecksSettings`' KDoc loses "There are none yet." and says what the block holds: the settings of
the checks, which run by default and how a library changes them, and that the Java floor is `spartanBuild.javaFloor`.

| Signature | Error handling |
|---|---|
| `public abstract class LoggingBackendSettings internal constructor()`: `public abstract val enabled: Property<Boolean>`, `public abstract val additionalBarredModules: SetProperty<String>` | None: Gradle-managed properties; an unset `enabled` has the convention `true` set in the plugin |
| `public abstract class ReleaseMetadataSettings internal constructor()`: `public abstract val strictPins: MapProperty<String, String>` | None |
| `public abstract class UmbrellaJarsSettings internal constructor()`: `public abstract val modules: SetProperty<String>` | None |
| `ChecksSettings.loggingBackend`, `.releaseMetadata`, `.umbrellaJars`, each `@get:Nested`, and `fun loggingBackend(action: Action<in LoggingBackendSettings>)` (and the other two) | None: runs the action at once; an exception of the script's block passes through |

All four classes: `@SpartanBuildDsl`, `@Suppress("AbstractClassCanBeInterface")` with the comment of the existing types.
Logging: none.

### 6.2 `M/BuildPublishingPlugin.kt` (changed)

- Keep the value of `blocks.create("checks", ChecksSettings::class.java)` (`:51`) as `checks`.
- After `repository.defaultBranch.convention(DEFAULT_BRANCH)` add `checks.loggingBackend.enabled.convention(true)`.
- After `target.configureApiDocs(apiDocs)` (`:55`) add `target.configureChecks(checks, settings.javaFloor)`, where
  `settings` is the `SpartanBuildExtension` that `apply` already holds (`:46`); the base plugin is applied before it, by
  `APPLIED_PLUGINS`.
- The `afterEvaluate` action is not changed: the checks need no step that asks whether a setting has a value (the
  floor's refusal is in the task, [5.2](#52-the-java-floor-check)).
- The existing info line `spartanBuild: publishing plugin {} applied in {}` stays; [7](#7-logging-events) lists the check
  lines, which `configureChecks` logs.

Failure: `configureChecks` does not fail. Concurrency: none beyond the plugin's.

### 6.3 `M/Checks.kt` (new)

```kotlin
internal const val RELEASE_TAG_PROPERTY: String = "spartanBuild.releaseTag"

internal fun Project.configureChecks(settings: ChecksSettings, floor: Property<Int>)   // withPlugin(KOTLIN_JVM_PLUGIN) { registerChecks(settings, floor, kotlinJvmOutputs()) }
internal fun Project.registerChecks(settings: ChecksSettings, floor: Property<Int>, outputs: PublishedOutputs)
```

`registerChecks` is the registration and the wiring of [5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication)
and [5.8](#58-what-off-means): five private functions (`registerJavaFloor`, `registerNoLoggingBackend`,
`registerReleasableMetadata`, `registerUmbrellaSourcesJar`, `registerUmbrellaJavadocJar`), then `joinCheck(...)` and
`beforePublication(...)`. Each task's group is Gradle's `LifecycleBasePlugin.VERIFICATION_GROUP`, as `build-base`'s
`TargetSeam.kt:37` sets it. The five task names are `internal const val`s (`VERIFY_JAVA_FLOOR` and its four siblings), so
`ChecksNamesGatingTest` and the tests share them. No function returns a `Result`: nothing in them is an expected failure.
Each private function stays under detekt's `LongMethod` by taking its wiring from one small function per input. Logging:
the three lines of [7](#7-logging-events). Mutability: nothing is kept; the `TaskProvider`s are locals.

### 6.4 `M/PublishedOutputs.kt` (new)

The interface and `internal fun Project.kotlinJvmOutputs(): PublishedOutputs` of
[5.6](#56-the-inputs-by-module-kind-and-the-wiring-to-check-and-before-publication), an `internal class` whose providers
hold the task, configuration and publication containers and not the `Project`, so nothing it hands out captures one.
`Publication.kt`'s `private const val PUBLICATION` becomes `internal`, and nothing else there changes. Failure: a provider
that finds no task is empty; the publication's version read too early fails with Gradle's `UnknownDomainObjectException`
(a programmer's error). No logging.

### 6.5 `M/CheckResults.kt` (new)

The helpers the five tasks share, all `internal` and top-level (R-10035):

| Signature | Behaviour |
|---|---|
| `const val MAX_LISTED = 20` | the most findings a failure lists |
| `fun verificationFailure(heading: String, findings: List<String>, hint: String? = null): VerificationException` | the failure text: the heading, at most `MAX_LISTED` findings one per line, `... and N more` for the rest, the hint |
| `fun <T> Result<T>.orUnreadable(path: String, file: File): T` | `getOrThrow` that rewraps a failure as `GradleException("$path: cannot read $file: ${cause.message}", cause)` |
| `fun writeReport(report: File, line: String)` | creates the folder, writes the line |
| `fun clearReport(report: File)` | deletes the last run's report |
| `fun counted(count: Int, noun: String): String` | "1 class", "3 classes" |

Pure except the two that write. Failure: `writeReport` lets an `IOException` pass: a report that cannot be written fails the
task with Gradle's own text.

### 6.6 `M/JavaFloorScan.kt`, `M/VerifyJavaFloor.kt` (new, from KotlinBottools `JavaFloorScan.kt`, `VerifyJavaFloor.kt`)

```kotlin
internal data class FloorScan(val classes: Int, val violations: List<String>) { operator fun plus(other: FloorScan): FloorScan }
internal object JavaFloorScan {
    fun classFileMajor(javaFloor: Int): Int                                  // javaFloor + 44
    fun classFiles(root: File, maxMajor: Int): Result<FloorScan>             // a jar or a folder; an unreadable file is a failed Result
    fun moduleMetadata(file: File, javaFloor: Int): Result<FloorScan>        // read with JsonSlurper
}
internal fun requireJavaFloor(value: Int?): Result<Int>
internal abstract class VerifyJavaFloor : DefaultTask() { @TaskAction fun verify() }
```

Differences from the source are the table in [5.2](#52-the-java-floor-check): package, `internal`, no `BotToolsBuild`, the
floor from the property, `requireJavaFloor`, one `throw` in `verify()` (the rest in private functions that return
findings: `checkJars`, `checkMetadata`, `checkRuntime`, `checkEmpty`), and the "no class in the jars although the sources
hold a Kotlin file" test taken from `sources`. The header is read through `DataInputStream` and a jar through `ZipFile`, as
in the source; `META-INF/versions/` entries and non-class entries are skipped. Logging: [7](#7-logging-events).

### 6.7 `M/LoggingBackendScan.kt`, `M/VerifyNoLoggingBackend.kt` (new, from `LoggingBackendScan.kt`, `VerifyNoLoggingBackend.kt`)

`internal object LoggingBackendScan` with `DEFAULT_BARRED_MODULES: Set<String>` (the 16 modules of the source, unchanged),
`barredModules(additions: Set<String>): Set<String>` (new), `providerEntries(root: File): Result<List<String>>`,
`barredBy(coordinates: String?, barred: Set<String>): String?` and
`scan(file: File, coordinates: String?, barred: Set<String>): Result<List<String>>`; `internal abstract class
VerifyNoLoggingBackend`. Differences: [5.3](#53-the-logging-backend-check). `verify()` combines
`barredModules(additionalBarredModules.get())` once and passes the set down.

### 6.8 `M/ReleasableMetadataScan.kt`, `M/VerifyReleasableMetadata.kt` (new, from `ReleasableMetadataScan.kt`, `VerifyReleasableMetadata.kt`)

```kotlin
internal data class MetadataScan(val findings: List<String>, val libraryVariants: Int)
internal object ReleasableMetadataScan {
    fun scan(file: File, publishedVersion: String, strictPins: Map<String, String>, releaseTag: String?): Result<MetadataScan>
    fun tagViolation(releaseTag: String?, publishedVersion: String, artifactId: String?): String?
}
internal abstract class VerifyReleasableMetadata : DefaultTask() { @TaskAction fun verify() }
```

Differences: [5.4](#54-the-release-metadata-check-and-the-release-tag). `tagViolation` removes no more than one leading `v`
(as the source does) and accepts `artifactId + "-" + publishedVersion` as a third form; with a `null` tag it returns `null`,
with `""` it returns a finding. The pin and snapshot checks are the source's, in private functions of the object.

### 6.9 `M/UmbrellaJarScan.kt`, `M/VerifyUmbrellaJars.kt` (new, from `UmbrellaJarScan.kt`, `VerifyUmbrellaSourcesJar.kt`, `VerifyUmbrellaJavadocJar.kt`)

`internal data class JarScan(val missing: List<String>, val expected: Int)`; `internal object UmbrellaJarScan` with
`entries(archive: File): Result<List<String>>`, `moduleSources(root: File, modules: List<String>): Map<String, List<String>>`
(relative names of the Kotlin files under each module's `src/main/kotlin`), `sources(entries, moduleSources): JarScan` and
`javadoc(entries, moduleSources): JarScan`; `internal abstract class VerifyUmbrellaJar : DefaultTask()` and its two
subclasses `VerifyUmbrellaSourcesJar` and `VerifyUmbrellaJavadocJar`. Differences: [5.5](#55-the-umbrella-jar-checks). The
two subclass actions differ by one call (`sources` or `javadoc`) and the failure's noun.

### 6.10 `api/build-publishing.api` (changed)

Regenerated with `./gradlew :build-publishing:apiDump`: `ChecksSettings` gains six members, and the three new classes
appear. The diff is reviewed by hand: a plugin, task, scan or `PublishedOutputs` class in the dump is a visibility mistake.

### 6.11 `build.gradle.kts` (changed)

- The integration set gets the system property `buildframework.repository.dir` (the same `repositoryDir` value the loop
  uses) and the input `../gradle/libs.versions.toml`, which `catalogVersion("logback")` reads: `test-harness`'
  `RepositoryFiles.kt` finds the repository through that property alone (`REPOSITORY_PROPERTY`, `repositoryDirectory`),
  and `integrationTest` has neither today. They are a few lines beside the `listOf("gatingTest", "test")` loop (`:105`),
  which keeps the published POM and the test-set folders for the two sets that read them, with a comment that says the
  integration set reads the catalog's versions.

### 6.12 Tests and test support

[9](#9-test-plan) names each test class with its path. The support files change in one place:
`support/publishing/InMemoryLibraries.kt` gains `fun Project.checksSettings(): ChecksSettings`. The sample scripts the new
integration classes need are written through `LibrarySamples.script(…)`, one constant per sample in a new
`support/publishing/CheckSamples.kt` (`LOGBACK_IN_IMPLEMENTATION`, `UMBRELLA_BUILD`, and so on).

### 6.13 Documentation files

`README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, KDoc and the as-built records: [8](#8-documentation-impact).

## 7. Logging events

R-30 is the standard: the checks log through Gradle's logger, at levels a person reading `--info` and `--debug` expects, and
never at `lifecycle` or above for a pass.

| Event | Level | Text (no promise) |
|---|---|---|
| `registerChecks` has registered the tasks | info | `spartanBuild: registered {} checks in {}` (the count and the project path) |
| `registerChecks` joined `check` | info | `spartanBuild: verifyJavaFloor and verifyReleasableMetadata join check in {}; the logging and umbrella checks join by their settings` |
| `registerChecks` wired `verifyReleasableMetadata` before every publication | info | `spartanBuild: verifyReleasableMetadata runs before every publication in {}` |
| A task passes | info | `spartanBuild: {} passed: {}` with the report's line |
| A task is skipped by `onlyIf` | info | Gradle's own `Skipping task … as task onlyIf '…' is false.` |
| The scan counted its inputs | debug | `spartanBuild: {} scanned {}` (jars, classes, variants, entries) |
| A report was written | debug | `spartanBuild: {} wrote {}` |
| A task failed | none | the exception carries the text, and Gradle prints it once |

No event at warn: a check that finds something fails, and a degraded pass does not exist. A message never holds the release
tag's value beyond the finding that names it, and never an absolute path of the machine beyond the file named in the failure
of an unreadable input. The settings are read when the graph is built, not at registration, so the line at registration
cannot say which optional checks are on.

## 8. Documentation impact

**Levels (R-11).** Level 1 (KDoc and inline comments) and level 3 (the repository's documents) are touched; level 2 (the
Dokka API reference) is regenerated from the KDoc and holds the three new settings types; level 4, the boards, follows
from the documents and is written by none of this unit's stages.

- **Level 1, the parts.** The KDoc of `ChecksSettings` and of the three new public types (every member, the defaults, the
  standard sentences). The KDoc of each new `internal` class: what it does, never how, with `@param`, `@return`, `@throws`
  where the signature has them. Inline comments say why only, and never the history of the design or of KotlinBottools'
  form.
- **Level 2.** `./gradlew dokkaGeneratePublicationHtml` is a stage of the check ([13](#13-sequencing-and-follow-ups)); the pages
  of the three types are searched for the member names.
- **Level 3, `README.md` (R-135: it needs this update).**
  - **The publishing plugin's section** (the sentence "The fourth block, `checks`, has no setting yet." is replaced): the
    four checks and what each does in one sentence; that `check` and every publication run them; the three blocks with
    their settings in the table of settings; `spartanBuild.releaseTag` with its three forms, the no-tag, wrong-tag and
    empty-tag behaviour and the per-module form; the umbrella checks and the settings they need; what "off" means; and a
    sample of the three blocks.
  - **The base plugin's section**: the floor setting's row says that the publishing plugin's check refuses a floor below 11
    and compares the library's class files and metadata with the floor.
  - **The JVM library plugin's section**: the sentence on a script's `jvmTarget` adds that the Java-floor check then fails
    for a library whose class files are above the floor.
  - **The Kotlin plugin alone**: a paragraph and a sample that sets `jvmTarget` and `release` to the floor ([5.12](#512-the-kotlin-plugin-alone)).
  - **Testing**: the time of the integration set if stage `verification` measures another
    ([10](#10-risks-and-edge-cases)).
- **Level 3, `CHANGELOG.md`.** One bullet under `## [Unreleased]` / `### Added`, beside the other modules' bullets: the four
  published-output checks, their settings, the tag property and where they run.
- **Level 3, `CONTRIBUTING.md`.** The plugin-module bullet about dependencies says that JSON is read with the Groovy
  `JsonSlurper` of Gradle's own API and a plugin adds no JSON library to its POM; the test-time sentence if stage
  `verification` measures another.
- **Level 3, the plans.** [`consequences.md`](consequences.md) is written beside this plan. Once the build is done,
  `final-implementation.md` records what was built, `consequences.md` is brought to the build, and the parent's
  [`consequences.md`](../consequences.md) gets one line for this unit; the parent design gets a dated note where the build
  changes what its section 6.6 describes.

## 9. Test plan

Every test is in a named set (R-12) and its path is under
`build-publishing/src/test/kotlin/com/spartanlabs/testing/<set>/build/publishing/`; the module's four sets are
`component`, `deterministic`, `gating` and `integration`, as `TestSetsGatingTest` compares them with the declared sets.
Frameworks: JUnit 5 (R-1162), with `kotlin.test`'s assertions as the module's tests use them, and no mock of Gradle: an
in-memory project from `inMemoryLibrary(…)` or a nested build from `LibrarySamples`. A scan's tests make their jars and metadata files in a
`@TempDir` with `java.util.zip` and a literal JSON text. A task's component test calls its actions directly on a task
created in an in-memory project.

**Runs.** Only this module's sets run: `./gradlew :build-publishing:test :build-publishing:gatingTest
:build-publishing:integrationTest`, and the repository's `./gradlew build`, which the issue's acceptance asks for. No module
depends on `build-publishing` but the root API reference, so `build-base`'s, `build-jvm-library`'s and `test-harness`' test
tasks keep their inputs and stay up to date in that build, which is never run with `--rerun-tasks`; none of their sets is
run on its own (R-1025). Their being unaffected is shown by `./gradlew build` and by the published POM of
`build-publishing` keeping its three dependencies.

### 9.1 Deterministic set (`deterministic/build/publishing/`)

| Class (new) | Locks down |
|---|---|
| `JavaFloorScanDeterministicTest` | `classFileMajor` is `floor + 44`; class headers at the floor, above it, and `META-INF/versions/` ignored, in a folder and in a jar; a metadata file with variants at the floor, above, below, a documentation variant ignored, no variants, a file that is not an object (a failed `Result`); `requireJavaFloor`: `null`, 8, 9 and 10 fail with the two messages, 11, 17 and 21 pass |
| `LoggingBackendScanDeterministicTest` | the framework's 16 modules are always barred; `barredModules(additions)` is the union and never drops one; the slf4j 2 provider file and the slf4j 1 binder class, with and without `META-INF/versions/<n>/`; a barred module's coordinates; a file with no coordinates |
| `ReleasableMetadataScanDeterministicTest` | the version equal and different; a snapshot in `requires`, `strictly` and `prefers`, in a dependency and in a constraint, at a release and at a snapshot version; the pin on a dependency, on a constraint, absent, at another version; a documentation variant is not a library variant; no variant; `tagViolation`: `null`, the version, `v` and the version, `<artifactId>-<version>`, the artifactId of another module, `vv1.0.0`, `V1.0.0`, `""`, a `null` artifactId with the third form |
| `UmbrellaJarScanDeterministicTest` | `moduleSources` of the Kotlin files only and of a module with none; `sources` and `javadoc` with every entry present, one missing, a module with no source asking for nothing, no source anywhere |
| `CheckResultsDeterministicTest` | `verificationFailure` with 0, 1, 20, 21 and 40 findings and a hint; `counted` |

### 9.2 Component set (`component/build/publishing/`)

| Class | Locks down |
|---|---|
| `JavaFloorScanComponentTest` (new) | `classFiles` and `moduleMetadata` on files on disk: a real jar written by `JarOutputStream`, a truncated jar and a missing file as failed results, a folder tree |
| `LoggingBackendScanComponentTest` (new) | `providerEntries` and `scan` on jars with and without a provider file; the failure for an unreadable file |
| `ReleasableMetadataScanComponentTest` (new) | `scan` on metadata files on disk, including the third tag form read from `component.module`, and a file with no `component.module` |
| `UmbrellaJarScanComponentTest` (new) | `entries` of a real jar; a missing file |
| `VerifyJavaFloorComponentTest` (new) | the task's action with the files of a temp dir: pass writes the report and logs; one `VerificationException` for a jar, a variant and a runtime-classpath class; the unreadable file as `GradleException` with its path; floor unset and 9 as `InvalidUserDataException` with the exact texts of [5.2](#52-the-java-floor-check); no sources passes with zero; sources and no class fails; the stale report is gone after a failure |
| `VerifyNoLoggingBackendComponentTest` (new) | pass; a provider file, a barred module and an addition each fail; the additions are combined with the 16; the unreadable file |
| `VerifyReleasableMetadataComponentTest` (new) | pass; each rule fails; the tag in each of its forms passes, a wrong tag and an empty tag fail; no tag passes |
| `VerifyUmbrellaJarsComponentTest` (new) | each task passes and fails as the scan says; an unset `archive` fails with the `InvalidUserDataException` of [5.5](#55-the-umbrella-jar-checks); the failure lists at most 20 and counts the rest |
| `ChecksSettingsComponentTest` (new) | the members and defaults: `enabled` is `true` by convention, the collections are empty; each `Action` method runs at once; a setting set after the plugins is the one read; no setting is read when the plugin is applied (the `unread()` providers of `AppliedPluginsComponentTest`) |
| `ChecksRegistrationComponentTest` (new) | the five tasks exist after the Kotlin plugin, in the group `verification`, and none before it; a module with no Kotlin plugin has none; each task can be realized (`tasks.getByName`) and instantiated, which is the proof that Gradle decorates an `internal abstract` class ([A5](#3-assumptions)); `check` depends on the floor and release-metadata tasks always, on the logging task with `enabled` true and not false, on the two umbrella tasks with `modules` set and not without; `dependenciesOf` a publish task holds `verifyReleasableMetadata` for the Maven Local task, a Central task and a task for a repository the script adds; with the logging check off `dependenciesOf(verifyNoLoggingBackend)` is empty and with it on it is not; the skipped task's `onlyIf` reason text; a version set after the plugins, in `afterEvaluate` and in `coordinates(…)` is the one the task's `publishedVersion` holds; nothing is read at registration |
| `PublishedOutputsComponentTest` (new) | `sources` holds the Kotlin files under the Kotlin plugin; `runtimeArtifacts` is `runtimeClasspath`, not `testRuntimeClasspath` (a `testRuntimeOnly` dependency is absent); `sourcesJar` and `javadocJar` are empty where the module has no such task |
| `AppliedPluginsComponentTest` (changed) | "the settings get the four blocks" asserts `checks` holds the three nested blocks; "nothing reads a setting before the script has run" adds the new settings |

### 9.3 Gating set (`gating/build/publishing/`)

| Class | Locks down |
|---|---|
| `ChecksNamesGatingTest` (new) | the five task-name constants and `RELEASE_TAG_PROPERTY` have their Stable Core values, so a renamed task or property fails the set that runs first |
| `PluginAppliesGatingTest` (changed) | with the plugins applied, `check` depends on the floor and release-metadata tasks and on the logging task, beside the Dokka task it asserted |
| `SettingsBlocksGatingTest` (changed) | the new members' `Action` methods take the marked types; the class annotation cannot be read (the marker's retention is binary), so the misplaced-block case is `SettingsBlocksIntegrationTest`'s |
| `PublishedPluginGatingTest`, `RefusalsGatingTest`, `TestSetsGatingTest` (unchanged, run) | the POM keeps three dependencies; the plugin's refusals hold; every new class sits in a declared set |

### 9.4 Integration set (`integration/build/publishing/`), nested builds

Each class builds its samples once in a `@BeforeAll` and shares them between its tests, because a nested build is the
expensive part; the samples use `PluginSource.Injected`, the repositories the harness declares and the catalog's versions.

| Class | Tests |
|---|---|
| `JavaFloorCheckIntegrationTest` (new) | a library with the JVM library plugin at floor 17 passes `verifyJavaFloor`, and the report has one line; a dependency whose jar holds class files of major 66 (written into the workspace) fails with its entry named; the Kotlin plugin alone at the default floor fails with the findings of [5.12](#512-the-kotlin-plugin-alone); the Kotlin plugin alone with `jvmTarget` 11 and the Java compile `release` 11 passes; on a module with the Kotlin plugin alone, where nothing else reads the floor, `javaFloor = 9` is refused with the text of [5.2](#52-the-java-floor-check), and a floor with no value with the no-value text |
| `LoggingBackendCheckIntegrationTest` (new) | `logback-classic` at `catalogVersion("logback")` in `implementation` fails and names it; in `testRuntimeOnly` passes; `additionalBarredModules.add("org.jetbrains.kotlin:kotlin-stdlib")` fails; `enabled = false` leaves `check` without the task, and `./gradlew verifyNoLoggingBackend` by name is `SKIPPED` |
| `LoggingBackendRegistrationIntegrationTest` (new) | a project dependency and a file dependency resolved from a file repository: the files and the coordinates reach the task, a file with no module coordinates is checked by content |
| `ReleasableMetadataIntegrationTest` (new) | a library with a pin `strictly` passes; a pin as `require` fails; a snapshot dependency at a release version fails and stops `publishToMavenLocal` before it uploads anything (`-Dmaven.repo.local=<workspace>/m2`, never the machine's `~/.m2`); the tag as `1.0.0`, `v1.0.0` and `lib-1.0.0` (single-module run) passes; `2.0.0`, `lib-2.0.0`, `vv1.0.0` and the empty tag fail; no tag passes |
| `UmbrellaJarsIntegrationTest` (new) | an umbrella sample whose script folds its modules' sources and aggregates their pages passes both checks; leaving a module's sources out fails the first, leaving a page out fails the second; with `modules` empty both are `SKIPPED` and neither `sourcesJar` nor Dokka ran |
| `ChecksWiringIntegrationTest` (new) | `--dry-run` of `check` lists the five by default and not the off ones; `--dry-run` of `publishToMavenLocal`, `publishAllPublicationsToLocalRepository` and `publishAllPublicationsToMavenCentralRepository` lists `verifyReleasableMetadata` before each publish task; with isolated projects on, a two-module build runs both modules' checks; a root-level `./gradlew verifyNoLoggingBackend` with one module off skips that one and checks the other; a skipped check's project dependency `jar` did not run |
| `ConfigurationCacheReuseIntegrationTest` (new, from KotlinBottools' `ConfigurationCacheReuseNonFunctionalTest`) | `check` twice (stored, then reused), `publishToMavenLocal` twice with `-Dmaven.repo.local=<workspace>/m2`, and a run reused from the cache with another `-PspartanBuild.releaseTag` that the check sees (a passing tag, then a failing one; [A3](#3-assumptions)) |
| `MissingSettingIntegrationTest` (changed) | the failed set stays the POM and the API reference; `:verifyNoLoggingBackend` succeeds; the metadata checks do not run because Dokka failed |
| `SigningIntegrationTest` (unchanged, runs) | with the release `1.0` and no key, `:signMavenPublication` is still the task that fails and no publication runs. The release-metadata check and the signing both come before the publication and have no order between them, so the test asserts nothing of the check, which `ReleasableMetadataIntegrationTest` covers at a release version |
| `PublicationIntegrationTest` (changed) | `publishAllPublicationsToLocalRepository` runs the release-metadata check of each of its two modules before that module's publication |
| `BuildFeaturesIntegrationTest` (changed) | with isolated projects and the configuration cache, `:a:verifyReleasableMetadata` succeeds, then is `UP_TO_DATE`; neither Maven Central task is created |
| `SettingsBlocksIntegrationTest` (changed) | the sample script with `checks { loggingBackend { … } releaseMetadata { … } umbrellaJars { … } }` compiles; the misplaced cases `checks { loggingBackend { releaseMetadata { } } }` and a `checks` setting inside `loggingBackend { }` fail to compile |
| `ReleaseIntegrationTest` (unchanged, runs) | the `--dry-run`s still hold |

**Not ported.** KotlinBottools' `ModuleMetadataComponentTest` (the harness owns `ModuleMetadata`, with its own tests); its
`IncludedBuild`, `StrictPinConsumer` and root-scripts gating tests (they test KotlinBottools' own builds); its POM and
stdlib-`requires` tests (they test Gradle's behaviour and KotlinBottools' own pins); and its nested-build test of a
`component.version` that differs from the published version (a lazy version cannot differ, [5.7](#57-the-lazy-version-read);
the scan tests have it).

**What cannot be automated.** The upload to Maven Central: the tests show the check runs and fails before the upload task,
and the end-of-build upload is [#14][i14]'s first release. Whether Maven Central resolves `logback-classic` for the sample
is the network's, and [A6](#3-assumptions) has the fallback.

## 10. Risks and edge cases

- **`check` is heavier.** It now builds `sourcesJar`, `dokkaJavadocJar` (Dokka) and the module metadata for every library.
  Libraries already ran Dokka through the API reference, so the added work is the two jars and a metadata file. The README
  says so.
- **First-run time of the integration set.** Estimate: about 50 new tests in 7 classes, about 40 nested builds of which
  about 9 run Dokka, adding roughly four to six minutes on a warm TestKit home. Unmeasured; stage `verification` measures
  it and corrects the README and CONTRIBUTING if different. If it nears the 30 minutes a task that starts nested builds
  gets, the classes share more builds; no test is dropped.
- **Kotlin plugin alone.** A module without the JVM library plugin fails `check` at the default floor until its script
  sets `jvmTarget` and `release` ([5.12](#512-the-kotlin-plugin-alone)). This is the intended outcome and is documented.
- **The release tag.** `1.0.0` and `v1.0.0` work in a whole-build run, `lib-1.0.0` only in a run of one module's check
  ([5.4](#54-the-release-metadata-check-and-the-release-tag)). A renamed property would silently drop the tag, hence the
  gating test. KotlinBottools' release workflow passes `bottools.releaseTag`; it changes to `spartanBuild.releaseTag` in
  the move, which is a follow-up.
- **A tag is not a cache input** ([A3](#3-assumptions)): a cache entry is reused with another tag and the task sees the new
  tag, because the property's provider is the task's input; the test locks the observed behaviour down.
- **Lazy version.** A version read before the script ends fails with Gradle's own message. A script that sets the version
  in a later `afterEvaluate` round than the publication's is the one checked, because the read is at the graph.
- **Isolated projects.** The umbrella checks read the files of other modules by path under the settings directory and no
  model of another project. The Dokka aggregation an umbrella script builds is the script's own concern.
- **Printed lines.** No test relies on a script's printed line.
- **Detekt.** `ThrowsCount`, `ReturnCount`, `LongMethod`, `TooManyFunctions`, `MagicNumber` and `LongParameterList` apply to
  the ported code; each task has one throw site in `verify()` and the class-file offsets are named constants. No baseline
  entry is added; the implementer splits the function.
- **API surface.** Six public members and three public types are added; the dump is reviewed ([6.10](#610-apibuild-publishingapi-changed)).
- **Machine state.** Nothing writes to the machine's `~/.m2`: every publication to Maven Local in a test uses
  `-Dmaven.repo.local` in the test's workspace or `--dry-run`.
- **Cross-repo.** Nothing changes in another repository now. KotlinBottools, MyGameTools and WebTools adopt the checks in
  their own issues (F7); the organization's release process passing `spartanBuild.releaseTag` is a follow-up of the
  organization's rules ([13](#13-sequencing-and-follow-ups)).

## 11. Version control

- **Branch:** `feat/issue-9-published-output-checks`, which exists. This unit proposes no branch name and no commit
  sequence.
- **Must land together as one coherent unit, `feat:`:** the settings, the scans, the tasks, the registration and the
  plugin's call, the API dump, the build-script change and the tests of [9](#9-test-plan) (a split would leave a `check` that
  fails or tests that name a type that is not there).
- **`docs:` with the work:** the README, the CHANGELOG and CONTRIBUTING changes, and this plan and its records.
- **Neither version line moves:** `gradle.properties` and the framework's version stay at `1.0.0-SNAPSHOT`.
- **Not in this work's commits:** the working tree's changes to the boards under `docs/plans/` (`board.js`, `board.json`,
  `index.html`, and the `plan.js`, `plan.json` and `dashboard.html` of `1-jvm-build-framework/` and of
  `40-build-features-test-first-build-output/`) are the boards' own updates, committed apart from this work's code and
  documents; the ones in `40-build-features-test-first-build-output/` were there before this unit.

## 12. Interfaces with sibling units

**Expects from (landed):**

- **`base-plugin` ([#6][i6]).** `SpartanBuildExtension.javaFloor: Property<Int>` (`build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:46`),
  its convention `DEFAULT_JAVA_FLOOR = 11` (`BuildBasePlugin.kt:29`, `:67`) and the `@SpartanBuildDsl` marker
  (`SpartanBuildDsl.kt`). Used as: `configureChecks(settings, floor)` takes the property and never reads it before the task
  graph; `verifyJavaFloor.javaFloor` is wired from it. No change to `build-base`.
- **`jvm-library-plugin` ([#7][i7]).** The class files' and `org.gradle.jvm.version`'s dependence on Kotlin's `jvmTarget` and
  the Java release, and `jvmTarget(floor): Result<JvmTarget>` (`SettingValues.kt:31`), whose message style the floor's
  refusal follows. It is not called from this module (the floor's refusal is the check's own). The README's sentence on a
  script's `jvmTarget` gains a note. No change to `build-jvm-library`.
- **`publishing-plugin` ([#8][i8]).** `BuildPublishingPlugin.apply`'s `blocks.create("checks", ChecksSettings::class.java)`
  (`BuildPublishingPlugin.kt:51`), which this unit keeps and fills; `Project.mavenPublications` (`Publication.kt:30`);
  the publication `maven` (`Publication.kt:27`, its name constant made `internal`); the generated
  `generateMetadataFileForMavenPublication`, `sourcesJar` and `dokkaJavadocJar` tasks; `missingSetting(setting, takes)` and
  `Project.required(…)` (`RequiredSetting.kt:16`, `:27`); `KOTLIN_JVM_PLUGIN` (`SupportedModule.kt:10`) and
  `requireSupportedModule()`; `API_REFERENCE_TASK` (`ApiDocs.kt:19`); and the rules that a step that needs the finished
  script goes after `addPublication()` and that a failing provider ends a build whose task parameters are stored. This unit
  registers inside `pluginManager.withPlugin(KOTLIN_JVM_PLUGIN)`, and a refused module fails in `requireSupportedModule()`
  before any check can run.
- **`test-harness` ([#4][i4]).** `inMemoryProject`, `PluginSource.Injected`, `ModuleMetadata.parse`, `catalogVersion(key)`
  and `repositoryDirectory`, and the workspace helpers the integration tests use; the harness is not changed. The integration
  set gets the repository property in this module's build script ([6.11](#611-buildgradlekts-changed)).
- **`repository-build` ([#3][i3]).** The root `gradle.properties` version line and the settings' `FAIL_ON_PROJECT_REPOS`
  mode that the samples satisfy; no change.
- **`ci` ([#5][i5]).** The `Plugin tests (TestKit)` job runs the module's integration set with no change to the workflow;
  the 30-minute limit on a task that starts nested builds (`RepositoryBuild.kt:86` of `build-logic`) and the job's own 60
  minutes bound the added builds ([10](#10-risks-and-edge-cases)).

**Provides to (not yet landed):**

- **`version-catalog` ([#10][i10]).** Nothing is required of it. The logging check's sample reads the `logback` version
  through `catalogVersion("logback")` from the repository's own catalog file.
- **`markers` ([#11][i11]).** Nothing: the checks are not a marker's concern.
- **`acceptance` ([#12][i12]).** The five task names, the three blocks, `spartanBuild.releaseTag` and the three forms of the
  tag are Stable Core: the acceptance tests apply the published plugin to a sample library, run `check` and a publication to a
  file repository in the workspace, and assert that Groovy's JSON is visible to the plugin at run time ([A1](#3-assumptions))
  and that the checks run from the published artifact.
- **`project-site` ([#13][i13]).** The three new settings types appear in the API reference; the README's settings table
  is the site's source for the page on the checks.
- **`first-release` ([#14][i14]).** The five task names, the block `checks` with its three blocks and their settings, and
  the property `spartanBuild.releaseTag` with its three tag forms freeze there; the block `checks` and its names are looked
  at once more before they do. The framework's own release runs none of these checks, since the build that makes the
  plugins does not apply them ([4](#4-non-goals)).
- **`multiplatform-library-plugin` ([#15][i15]).** A second implementation of `PublishedOutputs` for a multiplatform module,
  and a call to `registerChecks(settings, floor, outputs)` from its own `withPlugin(…)`. `PublishedOutputs` is `internal`
  to `build-publishing`, so the second kind lives in this module and is applied by the one publishing plugin. Nothing in
  `registerChecks` names a Kotlin/JVM type.
- **The root of a multi-module library ([#17][i17]).** The umbrella checks' `modules` are folder names under
  `layout.settingsDirectory`; a root that aggregates its modules uses the same setting. A library's root gets no check of
  its own.

## 13. Sequencing and follow-ups

Order: `settings`, `scans`, `tasks`, `wiring` land in that order inside one branch; `nested-builds` needs `wiring`;
`prose` can start after `settings` and is finished last; `verification` closes the unit. Each work stage leaves the module
compiling, with `apiCheck` passing after the dump is regenerated, and with its own tests passing.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `settings` | The settings on checks | The block `checks` holds the three settings blocks, with their defaults set in the plugin and the API dump regenerated | work | `settings-types`: the types and members of `ChecksSettings`; `settings-conventions`: the conventions in the plugin; `settings-dump`: the regenerated API dump; `settings-tests`: the settings and the gating tests |
| `scans` | The four scans | The Java-floor, logging-backend, release-metadata and umbrella-jar scans read their inputs and report findings as data, with their tests | work | `scan-floor`: the Java-floor scan and the floor's validation; `scan-logging`: the logging-backend scan; `scan-metadata`: the release-metadata scan and the release tag; `scan-umbrella`: the umbrella scan; `scan-tests`: the deterministic and component tests of the scans |
| `tasks` | The five tasks | Each check is a task that fails with a clear message, writes a report and logs through Gradle's logger | work | `tasks-helpers`: the shared failure and report helpers; `tasks-classes`: the five task classes; `tasks-tests`: the component tests of the tasks |
| `wiring` | Registration and wiring | The checks are registered for a Kotlin/JVM module, joined to check and run before every publication, with the version read lazily | work | `wiring-outputs`: the published outputs and the Kotlin/JVM kind; `wiring-register`: the registration and the joins; `wiring-plugin`: the call in the plugin; `wiring-tests`: the registration and gating tests |
| `nested-builds` | The nested-build tests | Real builds show each check passing and failing, the wiring, and a build reused from the configuration cache | work | `nested-build-script`: the build-script inputs of the integration set; `nested-checks`: the four check classes; `nested-wiring`: the wiring and the configuration-cache classes; `nested-changed`: the changed integration classes |
| `prose` | The documents | The README, the changelog and the contributor guide say what the checks do and how a library sets them | work | `prose-readme`: the README; `prose-changelog`: the CHANGELOG; `prose-contributing`: CONTRIBUTING; `prose-kdoc`: the KDoc of the public types |
| `verification` | The repository check | The whole build, the integration set and the API reference pass, and the run's numbers are recorded | check | `verify-build`: `./gradlew build`; `verify-integration`: `./gradlew :build-publishing:integrationTest`; `verify-docs`: `./gradlew dokkaGeneratePublicationHtml` and a search of the pages for the three types; `verify-record`: the outcomes and the measured time recorded |

**Follow-ups, deliberately left.**

- **The organization's release process** passes no `spartanBuild.releaseTag` today, so a library's release compares its tag
  only where the library's own release workflow passes it. Passing it is a change to the organization's rules, before the
  first library moves; a repository whose modules carry their own versions passes each module's tag to an invocation of
  that module alone ([5.4](#54-the-release-metadata-check-and-the-release-tag)).
- **KotlinBottools' release workflow** (`.github/workflows/release.yml:41`) passes `-Pbottools.releaseTag` and changes to
  `-PspartanBuild.releaseTag` when that library moves onto the framework (F7).
- **Open issues #32 to #39** that touch this unit: [#32][i32] (the machine's signing key in the framework's own publication
  test) stays [#12][i12]'s; this unit leaves `SigningIntegrationTest` and the key as they are. [#37][i37] binds the samples
  ([2](#2-current-state)). The others are not touched, and none belongs to this unit.
- **A measured time** of the integration set, in the README and CONTRIBUTING, if stage `verification` finds another.
- **A multiplatform kind** of `PublishedOutputs` ([#15][i15]).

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
[i32]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
