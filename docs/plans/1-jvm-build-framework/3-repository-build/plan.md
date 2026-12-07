# Plan: the repository's own build

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#3](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3),
  "The repository's own build", a sub-issue of
  [#1](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1) ("JVM build framework").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 1, slug `repository-build` (section 11, row 1; the
  design in sections 5 and 6.1). What the later units take from this one is in
  [`../consequences.md`](../consequences.md), section 6. This unit's research is
  [`research/README.md`](research/README.md) and
  [`research/projectbuilder-convention-tests.md`](research/projectbuilder-convention-tests.md).
- **Branch:** `feat/issue-3-repository-build`, cut from `main`. This plan document is committed in the same commit as the first
  stage of the implementation it describes.
- **What this plans:** the Gradle 9.7.1 wrapper, the settings and root scripts, the two version catalogs, the included
  `build-logic` with its five conventions and its own tests, the two version declarations, the root Dokka aggregate with
  the branding files, the licence, `CONTRIBUTING.md`, the root `CHANGELOG.md` and the README's first form. No published
  module yet.
- **Status:** planning only. **Target version:** none moves; every build stays `1.0.0-SNAPSHOT` (a `build:` change moves no
  version, R-25).

## 1. Requirements

1. **Wrapper.** The repository builds on the Gradle 9.7.1 wrapper, copied from KotlinBottools, with the distribution
   checksum.
2. **Settings and root scripts.** `settings.gradle.kts` and `build.gradle.kts` at the root; plugins and dependencies resolve
   from Maven Central alone; no module is included yet; the build never includes itself and no included build carries the
   framework's coordinates.
3. **Catalogs.** `gradle/libs.versions.toml` holds exactly the entries of architecture section 6.2 under the aliases of
   section 5.3 below. `gradle/build.versions.toml`, imported as `buildLibs`, holds the versions only this build needs: the
   versionless `junit-jupiter` and `junit-platform-launcher`. MockK is not added.
4. **`build-logic`.** An included, unpublished build of precompiled script plugins with five conventions, each a separate
   concern: `buildframework.kotlin-jvm`, `buildframework.plugin-module`, `buildframework.test-sets`,
   `buildframework.nested-build-tests`, `buildframework.publication`. The markers' conventions are not part of it.
5. **`build-logic`'s own tests.** Gating tests of its files, of its test tasks' environment and of the conventions applied
   together; deterministic tests of its plain helpers; one component test class per convention that applies the convention
   by id to an in-memory `ProjectBuilder` project and asserts what it registers and configures. No nested build and no
   TestKit.
6. **Version lines.** The root `gradle.properties` declares each line by one entry: `version=1.0.0-SNAPSHOT` (the framework
   line; Gradle's own key, so every project's `project.version`) and `markersVersion=1.0.0-SNAPSHOT` (the markers line, read
   by the markers' convention in unit 9). `group=io.github.spartanlaboratories` sits beside them.
7. **Tests in the modules.** Six sets, no uat. A module declares the sets it has; a task exists only per declared set,
   selecting `com.spartanlabs.testing.<set>.*` and failing on an empty run. `test` (on `check`) covers the declared gating,
   component and deterministic sets. The sets that start nested builds (integration, e2e, nonfunctional) have their own
   tasks, off `check`, sharing one TestKit home and one single-permit lock.
8. **Gradle behaviour.** Configuration cache on; the JDK 21 toolchain found locally with no download and no toolchain resolver
   plugin; the root `check` also runs build-logic's `check`.
9. **Root Dokka aggregate.** `moduleName` `SpartanLabsBuildFramework`, no module version, footer
   `&copy; 2026 Spartan Laboratories`, the organization's theme, `failOnWarning`, not on `check`, no member module yet.
10. **Prose and files.** `LICENSE` (Apache 2.0, "Copyright 2026 Spartan Laboratories"); `CONTRIBUTING.md`; the root
    `CHANGELOG.md` for the framework line with `## [Unreleased]` and an `### Added` entry; the README's first form; the
    branding files; `.gitignore` and `.gitattributes`.
11. **Version control.** Commits of type `build:` (and `docs:` for the prose files); no version moves.

## 2. Current state

**Baseline.** `main` at `94b4402` (the merge of PR #2), with this unit's research committed above it on the branch. The
repository holds `README.md` (a title and a `## Documentation` section with two board bullets), `docs/dashboards/` and
`docs/plans/`. There is no build file, no wrapper and no `gradle/` folder. No sibling unit has landed; every contract below
is the parent architecture's.

**The precedent.** KotlinBottools' `main` at commit
[`84ed6ea`](https://github.com/SpartanLaboratories/KotlinBottools/tree/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac) is the
source of the files this unit copies or adapts:

- the wrapper: [`gradle-wrapper.properties`][kb-wrapper] (Gradle 9.7.1, `distributionSha256Sum`
  `acd53f1edaf02f1a8ff99879f8a34b302661a057d9b063ae9e35b552f804d20a`), `gradle-wrapper.jar` (SHA-256
  `7a9ce74cff467ca1bf60a4fcd9f05185acceda4d0f382434d393e17864262c5d`), [`gradlew`][kb-gradlew] (a git mode of 100755) and
  `gradlew.bat`;
- [`.gitignore`][kb-gitignore], [`.gitattributes`][kb-gitattributes] and [`gradle.properties`][kb-properties];
- the included build: its [settings][kb-bl-settings], its [build script][kb-bl-build] (marker dependencies at `:12-20`, the
  nested-build support at `:43-76`, the test-set registration at `:96-108`, the `test` filter at `:160-169`), and the two
  conventions [`bottools.kotlin-library`][kb-library] (toolchain and language version `:20-38`, detekt `:46-57`, test
  dependencies `:61-68`) and [`bottools.published-library`][kb-published] (publication `:26-60`, Dokka `:62-88`);
- [`BotToolsBuild.kt`][kb-build-kt] (`TestSet` `:22-33`, `registerTestSetTasks` `:152-168`);
- the root script's Dokka aggregate ([`build.gradle.kts`][kb-root-build] `:27-36`);
- [`LICENSE`][kb-license], [`CONTRIBUTING.md`][kb-contributing], [`docs/brand/spartan-laboratories-logo.png`][kb-logo] and
  [`docs/dokka/styles/dokka-styles.css`][kb-css] (only lines 2 and 4 of the header comment name BotTools).

KotlinBottools' conventions differ from this unit's in the ways the design needs: its test sets are seven, registered all at
once, selected by `com.spartanlabs.testing.<set>.bottools.*` and not failing on an empty run; its versions are hand-written
constants; its conventions apply each other; it declares `mavenCentral()` on every project.

**Outside facts this unit rests on.**

- Maven Central serves the plugin markers of the five carried plugins at the catalog versions (Kotlin JVM 2.5.0, Dokka 2.3.0,
  detekt `dev.detekt` 2.0.0-alpha.7, the binary-compatibility validator 0.18.2, `com.vanniktech.maven.publish` 0.37.0).
  `com.vanniktech.maven.publish`'s one plugin module declares both ids, `com.vanniktech.maven.publish` and
  `com.vanniktech.maven.publish.base`
  ([`plugin/build.gradle.kts:16-31` at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/build.gradle.kts#L16-L31)),
  so one marker dependency puts both on the classpath, each appliable by id.
  `org.gradle.kotlin.kotlin-dsl` is served only by the Gradle Plugin Portal
  ([marker metadata](https://plugins.gradle.org/m2/org/gradle/kotlin/kotlin-dsl/org.gradle.kotlin.kotlin-dsl.gradle.plugin/maven-metadata.xml)),
  so `build-logic`'s settings name the Portal for plugin resolution ([research summary](research/README.md#summary)).
- Maven Central: the newest JUnit 5 BOM is 5.14.5 (the 6.x line is not used, R-12 requires JUnit 5), the newest
  `logback-classic` is 1.6.8, and `kotlin-test-junit5` 2.5.0 exists
  ([junit-bom](https://repo.maven.apache.org/maven2/org/junit/junit-bom/maven-metadata.xml),
  [logback-classic](https://repo.maven.apache.org/maven2/ch/qos/logback/logback-classic/maven-metadata.xml),
  [kotlin-test-junit5](https://repo.maven.apache.org/maven2/org/jetbrains/kotlin/kotlin-test-junit5/maven-metadata.xml)).
- On Gradle 9.7.1 a `ProjectBuilder` project has no settings phase, so it has no version catalog and no `libs` accessor; a
  `java-gradle-plugin` module gets its `pluginMaven` publication and plugin markers in `afterEvaluate`; `ProjectBuilder` runs
  no task. Sources and pages: [findings F1 to F4, F6 and F8](research/projectbuilder-convention-tests.md#3-findings),
  [claims 11, 12 and 15](research/projectbuilder-convention-tests.md#7-load-bearing-claims).
- `com.vanniktech.maven.publish` 0.37.0 has no `ProjectBuilder` evidence; the validator 0.18.2 has none; Dokka applied with
  no plugin-mode property is derived, not shown ([claim 22 and F11](research/README.md#verification-results)).
- detekt reads its configuration files from `detekt.config`; the framework's baseline is such a configuration file (one
  override, `SuspendFunSwallowedCancellation` active), not detekt's findings `baseline` property
  ([`detekt-version-and-baseline.md`](../research/detekt-version-and-baseline.md), section 6), and detekt fails the run on a
  listed file that does not exist.
- On Gradle 9.7.1 a build included through `pluginManagement { includeBuild(...) }` is one of the build's included builds:
  `pluginManagement` adds it to the settings' included builds
  ([`DefaultSettings.java:359-361`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/initialization/DefaultSettings.java#L359-L361)),
  and every one of those is loaded into `Gradle.getIncludedBuilds()`
  ([`DefaultSettingsPreparer.java:176` and `:193-204`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/initialization/DefaultSettingsPreparer.java#L176-L204)).
  The root script's `gradle.includedBuild("build-logic").task(":check")` therefore resolves, and the root `check` can depend
  on it.
- Dokka 2.3.0 registers a source set for each Kotlin source set (`main`, `test`) and, beside them, one named `java<Name>` for
  each Gradle source set (`javaMain`, `javaTest`), whose sources are that source set's Java directories. In a module with a
  Kotlin plugin it suppresses all of them but `main` by convention
  ([`JavaAdapter.kt:88-127`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/JavaAdapter.kt#L88-L127),
  [`KotlinAdapter.kt:121-130`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt#L121-L130)),
  and a suppressed set is left out of the generation
  ([`DokkaSourceSetBuilder.kt:27-48`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/engine/parameters/builders/DokkaSourceSetBuilder.kt#L27-L48)).
  A source link covers every file under its local directory and appends the file's path below that directory to its remote
  URL
  ([`SourceLinksTransformer.kt:63-83`](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-subprojects/plugin-base/src/main/kotlin/org/jetbrains/dokka/base/transformers/pages/sourcelinks/SourceLinksTransformer.kt#L63-L83)).
- On Gradle 9.7.1 a forked process's environment is a copy of the whole process environment, taken the first time anything
  reads or adds to it
  ([`DefaultProcessForkOptions.java:133-142`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/process-services/src/main/java/org/gradle/process/internal/DefaultProcessForkOptions.java#L133-L142)).
  A `Test` task given an environment variable at configuration therefore takes that copy at configuration, into the state the
  configuration cache stores for it, instead of when the task runs.

## 3. Assumptions

Each is first proved or disproved by the stage named; the outcomes are in
[`consequences.md`](consequences.md#7-the-plans-assumptions) section 7.

| # | Assumption | If false |
|---|---|---|
| U1 | `com.vanniktech.maven.publish` 0.37.0 (base plugin, `publishToMavenCentral()`, `signAllPublications()`, `configure(...)`) and the validator 0.18.2 apply under `ProjectBuilder`, and the project evaluates with the Kotlin plugin and Dokka together. Proved by stage `spike`. | That convention's component test keeps the assertions that pass; what fails moves to the nested-build tests of the first unit that publishes, recorded as a follow-up. If only `publishToMavenCentral()` breaks evaluation, the plugin-kind publication test asserts the apply-time wiring and leaves the repository to `acceptance`. |
| U2 | Dokka 2.3.0 applies with no plugin-mode property (its default is a V2 mode). Stage `spike`. | The component tests write `org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled` and `...noWarn=true` into the test project's `gradle.properties` before `build()`, in one support function. |
| U3 | Architecture A10: the root Dokka aggregate runs with no member module. Stage `verification`. | The `ci` unit lands after `base-plugin`; the outcome is recorded in this unit's `consequences.md`. |
| U4 | A JDK 21 is discoverable by Gradle's toolchain detection where the build runs. | There is no download to fall back on: the developer or runner installs a JDK 21 (CONTRIBUTING says so). |
| U5 | A precompiled script plugin applies by its file-name id from `pluginManager.apply(...)` on build-logic's test classpath ([F6](research/projectbuilder-convention-tests.md#32-how-a-precompiled-script-plugin-becomes-applicable-by-id-on-the-test-classpath), derived). Stage `spike`. | The support function `applying(...)` applies the generated adapter class by name instead; the tests' assertions do not change. |
| U6 | Every dependency of the five carried plugins resolves from Maven Central for `build-logic`'s dependencies. Stage `build-skeleton`. | `build-logic`'s settings add `gradlePluginPortal()` to its dependency repositories, as KotlinBottools' do. |
| U7 | Dokka's `moduleVersion` can be left without a value with `unsetConvention()` (its default is the project version, which on the root is the framework line's). Stage `verification` (the rendered index shows no version). | The aggregate shows the framework line's version; the follow-up for `project-site` is to decide how the aggregate names two lines. |
| U8 | The execution-time environment filter of section 5.5 keeps the configuration-cache entry independent of the environment. Stage `verification`. | The environment is scoped by another mechanism that reads no environment variable at configuration time; failing that the filter is dropped, and the tests stay valid because none of their assertions depends on whether a signing key is present (the `signing` required flag follows the version alone, [P11](research/projectbuilder-convention-tests.md#5-pitfalls-and-regrets)). |
| U9 | The four internal-API reads (`ProjectInternal.evaluate()`, `TaskInternal.requiredServices`, `TaskInternal.onlyIf`, `MavenPomInternal`) exist on 9.7.1 as the research reads them. Stage `spike`. | Each sits in one support function; a missing read drops that assertion (for `onlyIf`, the empty `filter.includePatterns` stands in) and the behaviour moves to the first nested-build test. |
| U10 | `kotlin-test-junit5` from `libs` (2.5.0) compiles and runs in build-logic's tests under `kotlin-dsl`'s embedded Kotlin 2.4.0 (a 2.4 compiler reads metadata up to 2.5.0). | `build-logic`'s own tests take `kotlin("test-junit5")` at the embedded version, as KotlinBottools' do. The conventions' constant is unaffected. |
| A7 | Architecture A7 (Kotlin Gradle plugin 2.5.0 under TestKit) is not this unit's: no nested build runs here. | Not applicable. |

## 4. Non-goals

- The markers' conventions (multiplatform, the JavaScript compile check): unit `markers`.
- Building `test-harness` and `acceptance-tests` with a release of the framework (architecture F10). The conventions are
  separate plugins so that a module can later take one concern from a release and the nested-build convention from here.
- Any published module, its publication contents, or its tests. No module is included in this unit.
- detekt and explicit API mode on unpublished modules (`buildframework.kotlin-jvm` applies neither).
- The Kotlin DSL's extension functions for plugin modules (`gradleKotlinDsl()`): left to the plugin unit that wants them.
- A Java-floor check on the framework's own modules: the acceptance tests assert the published files (architecture 6.9).
- MockK: the first unit whose tests mock adds it.
- A multiplatform kind in the publication convention (unit `markers`).
- CI workflows and the project site (units `ci` and `project-site`).
- A logging backend for module tests: no module of this repository needs one.
- Lifecycle tasks at the root for `test` and the nested-build set names: set-level selection by name finds a task only
  where a module declares the set (see section 12, `ci`).

## 5. Design

### 5.1 The pieces and how versions reach them

```mermaid
flowchart TD
  LIBS[("gradle/libs.versions.toml")]
  BLIBS[("gradle/build.versions.toml")]
  PROPS[("gradle.properties: group, version, markersVersion")]
  RS["root settings.gradle.kts"]
  RB["root build.gradle.kts"]
  BLS["build-logic/settings.gradle.kts"]
  BLB["build-logic/build.gradle.kts"]
  GEN["generateBuildVersions (cacheable task)"]
  CONST["BuildVersions.kt (generated const vals)"]
  CONV["five script plugins: buildframework.*"]
  HELP["helpers: com.spartanlabs.buildlogic"]
  TESTS["build-logic's tests"]
  MOD["a module's script (later units)"]

  LIBS -->|"libs"| RS
  BLIBS -->|"buildLibs"| RS
  LIBS -->|"libs"| BLS
  BLIBS -->|"buildLibs"| BLS
  BLS --> BLB
  BLB -->|"marker dependencies of the five carried plugins"| CONV
  BLB --> GEN
  GEN --> CONST
  CONST --> CONV
  HELP --> CONV
  CONV --> TESTS
  HELP --> TESTS
  CONST --> TESTS
  RS -->|"includeBuild(build-logic)"| MOD
  CONV -->|"applied by id"| MOD
  PROPS -->|"project.version, project.group"| MOD
  RB -->|"check depends on build-logic:check"| TESTS
```

- **Versions never come from a catalog on the project.** A `ProjectBuilder` project has no catalog, so no convention reads
  `libs` or `buildLibs`. `build-logic`'s own build reads both files and hands the conventions what they need in two ways:
  the carried plugins are `implementation` dependencies on their marker coordinates, each built from `libs.plugins.*`
  (`<id>:<id>.gradle.plugin:<version>`), so the scripts apply them by id with no version and every carried version is the
  catalog's; and the versions the conventions add to a module at run time (the JUnit BOM, JUnit Jupiter, `kotlin-test-junit5`,
  the launcher) are `const val`s of a generated object `BuildVersions`.
- **The generated object.** A small `@CacheableTask` declared in `build-logic/build.gradle.kts` (a build cannot use its own
  main classes in its build script, so the task class and its twenty lines of rendering live in the script) writes
  `BuildVersions.kt` into a generated source directory that `main` adds through a provider. Each constant holds the full
  notation read from the catalog entry, so no coordinate is written twice:
  `JUNIT_BOM = "org.junit:junit-bom:5.14.5"`, `JUNIT_JUPITER = "org.junit.jupiter:junit-jupiter"`,
  `KOTLIN_TEST_JUNIT5 = "org.jetbrains.kotlin:kotlin-test-junit5:2.5.0"`,
  `JUNIT_PLATFORM_LAUNCHER = "org.junit.platform:junit-platform-launcher"`. This mirrors the generated constants of
  `build-base` in architecture section 6.2, and a gating test guards that the constants equal the catalog entries.
- **Separate plugins by concern.** The conventions apply no one another and no module takes two that add the same thing, so
  a module can take `buildframework.test-sets` from here while taking the Kotlin/JVM concern from a release (architecture
  section 5). The prefix `buildframework.` keeps the ids apart from the framework's own
  (`io.github.spartanlaboratories.build.*`); the plugin ids are the script file names, with no package, and `build-logic`
  sets no `group`, so no included build carries the framework's coordinates.
- **The standard library.** The root `gradle.properties` sets `kotlin.stdlib.default.dependency=false`: the Gradle plugin
  modules must not publish a standard-library dependency (Gradle supplies and pins its own), so every convention declares the
  standard library it wants. A module on a different line (the markers) declares its own.

### 5.2 The five conventions

| Id | Applied by | Adds |
|---|---|---|
| `buildframework.kotlin-jvm` | an unpublished Kotlin/JVM module | the Kotlin JVM plugin, the JDK 21 toolchain, `implementation(kotlin("stdlib"))` (the Kotlin plugin sets its version) |
| `buildframework.plugin-module` | a Gradle plugin module | `java-gradle-plugin` + the Kotlin JVM plugin 2.5.0, language and API version 2.4, Java 17 bytecode, explicit API mode, the validator, detekt, `compileOnly` standard library |
| `buildframework.test-sets` | any module with tests | the `testSets` extension, the per-set `Test` tasks, `test`'s selection, the JUnit dependencies |
| `buildframework.nested-build-tests` | a module with a nested-build set | the single-permit lock, the two TestKit system properties and the timeout on the three nested-build tasks |
| `buildframework.publication` | a published module | the publishing plugin's base plugin with every choice explicit, signing, the POM, the Dokka theme, the test repository |

**`buildframework.kotlin-jvm`.** `plugins { id("org.jetbrains.kotlin.jvm") }`; `kotlin { jvmToolchain(21) }`;
`dependencies { implementation(kotlin("stdlib")) }`. No detekt, no explicit API mode, no validator: an unpublished module
gains detekt when the JVM library plugin builds it (follow-up F10).

**`buildframework.plugin-module`.** Applies, in the `plugins {}` block, `java-gradle-plugin`, `org.jetbrains.kotlin.jvm`,
`org.jetbrains.kotlinx.binary-compatibility-validator` and `dev.detekt`; it does not apply `buildframework.kotlin-jvm`, whose
standard-library declaration differs. It sets, with no read of an unset value:

- `kotlin { jvmToolchain(21); explicitApi() }` (strict) and `kotlin.compilerOptions { languageVersion = KOTLIN_2_4;
  apiVersion = KOTLIN_2_4; jvmTarget = JVM_17; freeCompilerArgs.addAll("-Xjdk-release=17", "-Xsam-conversions=class") }`, which
  apply to every compilation;
- `java { sourceCompatibility = VERSION_17; targetCompatibility = VERSION_17 }`, which writes `org.gradle.jvm.version` 17 on
  the published variants;
- `dependencies { compileOnly("org.jetbrains.kotlin:kotlin-stdlib:$embeddedKotlinVersion") }` and no standard library on
  `api` or `implementation` (the reason: language and API version 2.4 and Gradle's pinned standard library, architecture
  section 6.1);
- `detekt { buildUponDefaultConfig = true; config.setFrom(isolated.rootProject.projectDirectory.file(DETEKT_BASELINE_PATH)) }`
  where `DETEKT_BASELINE_PATH` is the one constant `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml`.
  The file arrives with `build-base` (unit 4); nothing applies this convention before then, because detekt fails a run on a
  listed file that does not exist;
- the per-compilation tasks on `check`: `kotlin.target.compilations.configureEach { tasks.named("check") { dependsOn("detekt" +
  name.replaceFirstChar(Char::uppercaseChar)) } }`, because detekt joins only its plain `detekt` task (which has no classpath
  and cannot run type-resolving rules) to `check`.

It adds no `gradleKotlinDsl()` and no non-public markers for the validator: the opt-in marker arrives with `build-base`
(unit 4), which edits this script to add it to `apiValidation { nonPublicMarkers }`.

**`buildframework.test-sets`.** Applies `java` (for the `test` source set) and nothing Kotlin, creates the `testSets`
extension and:

```kotlin
// a module's script
testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION) }
```

- `TestSet` is an enum of the six sets: id, description, package pattern `com.spartanlabs.testing.<id>.*`, task name
  `<id>Test`, and whether it starts nested builds (integration, e2e, nonfunctional do).
- `declare` registers each set's `Test` task at once, never in `afterEvaluate`: group `verification`, JUnit Platform, the
  `test` source set's classes and runtime classpath, a filter on the set's package pattern, `isFailOnNoMatchingTests = true`.
- `test` is configured by the same call. For every declared set that starts no nested build, its package pattern is added to
  `test`'s filter and `test` fails on an empty run. A module that declares none of the three runs no test under `test`
  (`onlyIf` on a non-empty filter), because an unfiltered `test` would run every class, the nested-build sets' included.
  `test` never selects a nested-build set. Only `test` is on `check`, as the Java plugin wires it; the set tasks are not.
- A set declared twice (across calls or inside one call) fails with an `InvalidUserDataException` that names the set; the
  whole call is validated before any task is registered, so a failed call registers nothing.
- The convention adds `testImplementation(platform(BuildVersions.JUNIT_BOM))`, `testImplementation(BuildVersions.JUNIT_JUPITER)`,
  `testImplementation(BuildVersions.KOTLIN_TEST_JUNIT5)` and `testRuntimeOnly(BuildVersions.JUNIT_PLATFORM_LAUNCHER)`, and
  `useJUnitPlatform()` on every `Test` task.

**`buildframework.nested-build-tests`.** Configures, by task name and with `tasks.withType<Test>().configureEach` (so no task
is realised early), the tasks `integrationTest`, `e2eTest` and `nonfunctionalTest`, whichever plugin registers them (so the
convention also works once a release of the framework provides the test sets, architecture section 5). For each:

- `usesService(testKitHomeLock)`: one `BuildService` registered once per build with
  `gradle.sharedServices.registerIfAbsent("testKitHomeLock", TestKitHomeLock::class.java)` and `maxParallelUsages = 1`
  ([KotlinBottools' `TestKitHomeLock`][kb-bl-build]);
- system property `buildframework.testkit.home` = the root project's `build/testkit/home` (one TestKit home for the whole
  build, also the nested builds' Gradle user home), from `isolated.rootProject.projectDirectory`;
- system property `buildframework.testkit.projects` = the module's `build/testkit/projects`;
- a 30-minute timeout.

These two property names are a contract with `test-harness` (unit 2). A task with another name gets none of the four.

**`buildframework.publication`.** Applies `com.vanniktech.maven.publish.base` (the base plugin of
`com.vanniktech.maven.publish`) and makes every choice explicit, as the framework's own publishing plugin does
(architecture 6.5): the full plugin's `afterEvaluate` detection (`configureBasedOnAppliedPlugins`, incubating) would make the
platform depend on every plugin being applied by then and would call `publishToMavenCentral()` and `signAllPublications()`
only on Gradle properties; the base plugin leaves the platform to the convention and makes the result independent of the
order in which the module's kind plugin and this convention are applied.

- **Platform, from `plugins.withId(...)` hooks:** `java-gradle-plugin` →
  `configure(GradlePlugin(JavadocJar.Dokka("dokkaGeneratePublicationHtml"), SourcesJar.Sources()))`; `version-catalog` →
  `configure(VersionCatalog())`. The multiplatform kind arrives with unit 9. A module with neither plugin has no publication;
  the acceptance tests assert every framework module's published files.
- **Dokka:** for a Kotlin module (`withId("org.jetbrains.kotlin.jvm")`) the convention applies `org.jetbrains.dokka` and
  configures its extension: the theme from the root project directory's `docs/dokka/styles/dokka-styles.css` and
  `docs/brand/spartan-laboratories-logo.png`, the footer `&copy; 2026 Spartan Laboratories`,
  `dokkaPublications.configureEach { failOnWarning }`, `reportUndocumented` on every source set, one source link on every
  source set from the module's `src` directory to
  `https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/<module>/src`, and the source sets'
  `languageVersion` and `apiVersion` following the Kotlin compiler options lazily. The link is the same for every source set,
  so a declaration links to its own file's path whatever the set is named: Dokka also registers `javaMain` and `javaTest`,
  whose sources sit under `src/main/java` and `src/test/java`, not under a directory named after the set (section 2), and a
  generated file outside `src` gets no link. The theme is applied in each module as well as at the root (R-104): each module
  renders its own pages.
- **Publication:** `publishToMavenCentral()` and `signAllPublications()` (the plugin requires a signature only off
  `-SNAPSHOT`); the organization's POM in [KotlinBottools' form][kb-published] (URL, licence Apache 2.0, developer
  `SpaSinghOut`, SCM, inception year 2026), each module setting its own `name` and `description`; and
  `coordinates(group.toString(), name, version.toString())`, read from the project **when the convention is applied**. A
  module on another version line (the markers, unit 9) sets `version` before applying this convention.
- **The test repository:** `publishing.repositories { maven { name = "test"; url = layout.buildDirectory.dir("test-repo") } }`,
  which makes Gradle register `publishAllPublicationsToTestRepository`, and a `Delete` task `deleteTestRepository` that every
  publish task to that repository depends on. A snapshot in a file repository is timestamped, so without the deletion every
  publication would accumulate beside the last. At a release version the test publication must be signed with a throwaway key
  supplied by the harness (architecture 7.3); that wiring belongs to the units that publish at a release version.

### 5.3 The settings, the root build and the properties

- **`settings.gradle.kts`.** `pluginManagement { includeBuild("build-logic"); repositories { mavenCentral() } }`;
  `dependencyResolutionManagement { repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS; repositories { mavenCentral() };
  versionCatalogs { create("buildLibs") { from(files("gradle/build.versions.toml")) } } }` (`libs` is the default file);
  `rootProject.name = "SpartanLabsBuildFramework"`; no `include`. **Why `FAIL_ON_PROJECT_REPOS`:** Maven Central is the only
  repository this build may resolve from, and the mode turns any project-level repository, which a convention or module might
  add by habit (KotlinBottools' conventions declare `mavenCentral()` on every project), into a failure instead of a second
  source of artifacts. The cost is known: the Kotlin plugin's JavaScript target (unit `markers`) adds a project-level
  repository for Node and Yarn, so that unit relaxes the mode or adds the repository in settings with a content filter, in
  its own plan.
- **`build.gradle.kts`.** `plugins { base; alias(libs.plugins.kotlin.jvm) apply false; alias(libs.plugins.dokka) }` (the Kotlin
  plugin on the root classpath so that Dokka and the Kotlin plugin share a class loader, R-104; no repository block);
  the aggregate, `dokka { moduleName.set("SpartanLabsBuildFramework"); moduleVersion.unsetConvention();
  dokkaPublications.configureEach { failOnWarning.set(true) }; pluginsConfiguration.html { customStyleSheets.from(file(...));
  customAssets.from(file(...)); footerMessage.set("&copy; 2026 Spartan Laboratories") } }`, with no module version because
  the aggregate spans two version lines, and no `dokka(project(...))` yet; and
  `tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":check")) }`. The architecture's section 5 says
  the root holds the aggregate and the plugin classpath; the `base` plugin and that one dependency are what make the root
  `check` run build-logic's tests. `dokkaGeneratePublicationHtml` is not on `check` (the `ci` unit gives it a job of its own).
- **`build-logic/settings.gradle.kts`.** `pluginManagement { repositories { gradlePluginPortal() } }` (for `kotlin-dsl`);
  `dependencyResolutionManagement { repositories { mavenCentral() }; versionCatalogs { create("libs") {
  from(files("../gradle/libs.versions.toml")) }; create("buildLibs") { from(files("../gradle/build.versions.toml")) } } }`;
  `rootProject.name = "build-logic"`.
- **`build-logic/build.gradle.kts`.** `kotlin-dsl`; `kotlin { jvmToolchain(21) }`; the five marker dependencies from
  `libs.plugins.*` through a local function `Provider<PluginDependency>.marker(): Provider<String>`; the generation task and
  its wiring (section 5.1); the test dependencies (`platform(libs.junit.bom)`, `buildLibs.junit.jupiter`,
  `libs.kotlin.test.junit5`, `buildLibs.junit.platform.launcher`); and the test tasks of section 5.5.
- **`gradle.properties`.** Each entry commented, as KotlinBottools' is: `group=io.github.spartanlaboratories`;
  `version=1.0.0-SNAPSHOT` (framework line); `markersVersion=1.0.0-SNAPSHOT` (markers line); `kotlin.code.style=official`;
  `kotlin.stdlib.default.dependency=false`; `org.gradle.configuration-cache=true`;
  `org.gradle.java.installations.auto-download=false`; `org.gradle.jvmargs=-Xmx2g -Dfile.encoding=UTF-8`;
  `org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled` and `...pluginMode.noWarn=true`.
- **The catalogs** (aliases as pinned; every alias name of `libs` is a Stable Core name from `1.0.0`):

  | File | Table | Entries |
  |---|---|---|
  | `libs.versions.toml` | `[versions]` | `kotlin = "2.5.0"`, `dokka = "2.3.0"`, `detekt = "2.0.0-alpha.7"`, `binary-compatibility-validator = "0.18.2"`, `vanniktech-maven-publish = "0.37.0"`, `junit = "5.14.5"`, `logback = "1.6.8"` |
  | | `[plugins]` | `kotlin-jvm` (`org.jetbrains.kotlin.jvm`), `dokka` (`org.jetbrains.dokka`), `detekt` (`dev.detekt`), `binary-compatibility-validator` (`org.jetbrains.kotlinx.binary-compatibility-validator`), `vanniktech-maven-publish` (`com.vanniktech.maven.publish`), each `version.ref` its version |
  | | `[libraries]` | `junit-bom` (`org.junit:junit-bom`, ref `junit`), `kotlin-test-junit5` (`org.jetbrains.kotlin:kotlin-test-junit5`, ref `kotlin`), `logback-classic` (`ch.qos.logback:logback-classic`, ref `logback`) |
  | `build.versions.toml` | `[libraries]` | `junit-jupiter` (`org.junit.jupiter:junit-jupiter`) and `junit-platform-launcher` (`org.junit.platform:junit-platform-launcher`), both versionless: the BOM manages them. No `[plugins]` table yet: the pinned release of F10 will add one |

  `libs` holds nothing only this repository needs (publishing from the file publishes every entry); the second file is not
  published.

### 5.4 Error handling, mutability and concurrency of the helpers

Every failure here is a programmer error in a build script (a set declared twice, a task name already taken), which throws as
R-29 has it; Gradle reports the exception as the build's failure, and no caller unwraps a `Result`. The pure helpers cannot
fail. No `Result` is introduced.

| Signature | On failure | Expected or programmer error | Unwrapped |
|---|---|---|---|
| `enum class TestSet(val id: String, val description: String, val startsNestedBuilds: Boolean)` with `val taskName`, `val packagePattern`, `val taskDescription`, `companion { val nestedBuildTaskNames: Set<String> }` | total | none | n/a |
| `fun selectedByTest(declared: Set<TestSet>): List<String>` (the package patterns `test` selects, in enum order) | total | none | n/a |
| `abstract class TestSetsExtension @Inject constructor(tasks: TaskContainer, sourceSets: SourceSetContainer, logger: Logger, projectPath: String)` with `fun declare(vararg sets: TestSet)` and `val declared: Set<TestSet>` (a read-only copy). `projectPath` is the path of the project the extension belongs to (`Project.getPath()`: `:build-base`, or `:` for the root project), held as a `private val`; it names the project in the declaration's log line and is used for nothing else, and its KDoc reads "@param projectPath the path of the project this extension belongs to, such as `:build-base`; the declarations' log lines name it." | throws `InvalidUserDataException` naming the set when a set is declared twice or in one call twice, before registering anything; Gradle's own `InvalidUserDataException` when another plugin already registered the task name | programmer error in the script | Gradle fails the build |
| `abstract class TestKitHomeLock : BuildService<BuildServiceParameters.None>` and `fun Project.registerTestKitHomeLock(): Provider<TestKitHomeLock>` | total (`registerIfAbsent` is idempotent) | none | n/a |
| `fun Project.configureNestedBuildTests()` | total | none | n/a |
| `fun MavenPom.organizationDefaults()`, `fun Project.themeDokka()`, `fun Project.addTestRepository()` | Gradle's exceptions propagate | programmer error | Gradle fails the build |
| `object RepositoryBuild` (constants: `JDK_TOOLCHAIN`, `PLUGIN_MODULE_JAVA_FLOOR`, `DETEKT_BASELINE_PATH`, `DOKKA_PUBLICATION_TASK`, `TEST_REPOSITORY_NAME`, `TEST_PACKAGE_ROOT`, `TESTKIT_HOME_PROPERTY`, `TESTKIT_PROJECTS_PROPERTY`, `NESTED_BUILD_TIMEOUT`, the repository URL, branch, footer and brand paths) | n/a | n/a | n/a |

All helpers are public with KDoc (the build is unpublished and has no tier; precompiled scripts and the tests both reach
them). Mutability: constants are `const val`; collections are read-only; the only mutable state is `TestSetsExtension`'s
private set of declared sets, written during configuration (one instance per project; Gradle configures a project on one
thread) and exposed as a copy. Concurrency: `TestKitHomeLock` serializes the nested-build tasks of one build; nothing else
is shared. Everything is configuration-cache safe: no `Project` is read at execution, `onlyIf` and `doFirst` capture nothing but
the task, and the build service is a Gradle-managed class.

### 5.5 `build-logic`'s own test tasks

A build cannot apply its own conventions, so `build-logic/build.gradle.kts` registers its own tasks as KotlinBottools'
does ([`build-logic/build.gradle.kts:96-108` and `:160-169`][kb-bl-tests]), with the architecture's naming:

- `gatingTest`, `componentTest`, `deterministicTest`: `Test` tasks over `sourceSets.test`, JUnit Platform, a filter on
  `com.spartanlabs.testing.<set>.buildlogic.*` and `isFailOnNoMatchingTests = true` (each set has tests, so an empty run is a
  broken filter or a lost class). No `integrationTest`, `e2eTest` or `nonfunctionalTest`: build-logic starts no nested build.
- `test` filters to those three packages and fails on an empty run; it is on `check`.
- The gating tasks and `test` declare the files they read as inputs (both catalogs, the root `gradle.properties`, both settings
  and build scripts, the wrapper properties, the script plugins, `docs/brand` and `docs/dokka/styles`) and receive the system
  property `buildframework.repository.dir`.
- **No `ORG_GRADLE_PROJECT_*` in the test JVMs.** Gradle properties set through those environment variables reach every
  `ProjectBuilder` project ([P6](research/projectbuilder-convention-tests.md#5-pitfalls-and-regrets)); a release job that
  exports a signing key or the Central credentials would make `signAllPublications()` read them. Every `Test` task of
  build-logic gets a `doFirst` that replaces its environment with a copy without keys that start with
  `ORG_GRADLE_PROJECT_`. This runs at execution time, so the build script never calls `System.getenv()` and the whole
  environment is not made a configuration-cache input; assumption U8 is checked in stage `verification`.
- **The filter's evidence.** The same `doFirst` adds `ORG_GRADLE_PROJECT_buildframeworkCanary=planted` before it makes the
  copy, so the copy must drop it, and adds `BUILDFRAMEWORK_TEST_ENVIRONMENT=filtered` after it. `TestEnvironmentGatingTest`
  (section 9) reads both in the test JVM, so a filter that is removed, narrowed to fewer keys, or left off `gatingTest` or
  `test`, the two tasks that run it, fails it.
  Both are added at execution, in that one action: added at configuration, they would take the copy of the environment
  then (section 2).

### 5.6 The tests of the conventions

The fixture is `ProjectBuilder.builder().withName(..).withProjectDir(@TempDir).withGradleUserHomeDir(@TempDir).build()`, a fresh
pair of directories per test method. The expected values are written out in each test, never imported from the production
constants (so a renamed id or task name fails a test). The first test written is the spike (stage `spike`): all six plugins
applied to one in-memory project and evaluated, whose outcome decides the fallbacks of assumptions U1, U2, U5 and U9.

- Applying a convention is `project.pluginManager.apply("<id>")`; every convention is applied by id.
- Assert only on values the convention set explicitly (`jvmTarget`, `languageVersion`, `java.toolchain.languageVersion`,
  `sourceCompatibility`, `freeCompilerArgs`, `explicitApi`, `detekt.buildUponDefaultConfig`, `detekt.config.files`, declared
  dependencies, `Test.filter`), never on a value left to the Kotlin plugin's convention; never resolve a configuration, read
  `Detekt.arguments` or `Test.classpath.files`, or `get()` a toolchain provider.
- Evaluation (`ProjectInternal.evaluate()`) in three places only: the publication convention on a `java-gradle-plugin` module
  (Gradle creates `pluginMaven` and the markers in `afterEvaluate`), one "evaluates without failure" test of the
  plugin-module convention, and the gating test that applies the conventions together in the shapes of the later modules.
  Each internal-API read sits in one support function.

The behaviours per test class are in section 9.

## 6. File-by-file changes

Paths are relative to the repository root.

### Build files (stage `repository-files` and `build-skeleton`)

| File | Change |
|---|---|
| `gradle/wrapper/gradle-wrapper.properties`, `gradle/wrapper/gradle-wrapper.jar`, `gradlew`, `gradlew.bat` | Copied byte for byte from [KotlinBottools' main][kb-wrapper] (Gradle 9.7.1, checksum above). `gradlew` is committed with mode 100755. |
| `.gitignore` | [KotlinBottools' build-output block and IDE-and-editor block][kb-gitignore], without its credentials and bot-runtime blocks. Its negations (`!gradle/wrapper/gradle-wrapper.jar`, `!**/src/main/**/build/`, `!**/src/test/**/build/`) stay: the framework's plugin code lives in `com.spartanlabs.build`, whose directory `build/` would otherwise be ignored. |
| `.gitattributes` | `* text=auto`, `gradlew text eol=lf`, `*.bat text eol=crlf`, `*.jar binary`, `*.png binary`. |
| `gradle.properties` | Section 5.3. |
| `gradle/libs.versions.toml`, `gradle/build.versions.toml` | Section 5.3. |
| `settings.gradle.kts`, `build.gradle.kts` | Section 5.3. |
| `docs/brand/spartan-laboratories-logo.png`, `docs/dokka/styles/dokka-styles.css` | Copied from [KotlinBottools][kb-logo]. The stylesheet's header comment (lines 2 to 4) is rewritten to say it is the theme of the SpartanLabsBuildFramework API reference, loaded by the root `build.gradle.kts` and by `buildframework.publication` through `pluginsConfiguration.html.customStyleSheets`. |
| `build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts` | Section 5.3, 5.1 and 5.5. The generation task logs at `info` ("wrote N constants to <dir>"). Each set task's description says what its set checks; `gatingTest`'s names the catalogs, the root files, the convention ids, the branding, the test JVMs' environment and the conventions applied together. |

### Helpers (stage `helpers`), package `com.spartanlabs.buildlogic`, under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`

| File | Content |
|---|---|
| `RepositoryBuild.kt` | The constants of section 5.4. KDoc on each. |
| `TestSet.kt` | `TestSet` and `selectedByTest`. KDoc states the package convention and that `uat` is absent. |
| `TestSetsExtension.kt` | `TestSetsExtension`, with the constructor of section 5.4: the project's `tasks`, `sourceSets`, `logger` and path. `buildframework.test-sets` creates it with `extensions.create<TestSetsExtension>("testSets", tasks, sourceSets, logger, path)`, `path` being the project's own. `declare` registers each task with `tasks.register<Test>(set.taskName) { ... }` (lazy), configures `test` for sets that start no nested build, and logs, at `info`, `logger.info("buildframework: declared test set {} in {}", set.id, projectPath)` once per declared set. |
| `TestKitHomeLock.kt` | `TestKitHomeLock`, `registerTestKitHomeLock`, `configureNestedBuildTests` (logs `info` "buildframework: nested-build task {} configured in {}"; the registration logs at `debug`). |
| `PublicationDefaults.kt` | `organizationDefaults`, `themeDokka`, `addTestRepository` (logs `info` for the repository path). |
| `build-logic/build/generated/.../BuildVersions.kt` | Generated, never committed; a public `object BuildVersions` of `const val`s; its KDoc names the two catalog files and says it is generated. |

### The five conventions (stage `conventions`), under `build-logic/src/main/kotlin/`

`buildframework.kotlin-jvm.gradle.kts`, `buildframework.plugin-module.gradle.kts`, `buildframework.test-sets.gradle.kts`,
`buildframework.nested-build-tests.gradle.kts`, `buildframework.publication.gradle.kts`: section 5.2. A comment block opens
each script saying what it adds and what it leaves to others, and `//region` groups its parts; imports are grouped by
R-137 as the KotlinBottools scripts do. No script reads `libs`, `buildLibs` or `versionCatalogs`. Each logs the lifecycle
events of section 7 through `logger`, never through a logging library: `build-logic` is on Gradle's class path and architecture
section 6.3 keeps Gradle code on Gradle's logger (R-30's sentence for build logic is still to be added to the rule, parent
architecture section 8.7).

### Tests (stages `helpers` and `conventions`), under `build-logic/src/test/kotlin/com/spartanlabs/testing/`

See section 9.

### Prose (stage `prose`)

| File | Change |
|---|---|
| `LICENSE` | [KotlinBottools' Apache 2.0 text][kb-license], copyright line "Copyright 2026 Spartan Laboratories". |
| `README.md` | First form (below). The `## Documentation` section, with its two board bullets, is kept exactly as it is: the board tooling maintains it. |
| `CONTRIBUTING.md` | Below. |
| `CHANGELOG.md` | Keep a Changelog header as [KotlinBottools' file][kb-changelog] states it (the format and the organization's versioning standard); `## [Unreleased]`; `### Added` with one entry for this unit: the Gradle 9.7.1 wrapper; the two catalog files; the included `build-logic` with `buildframework.kotlin-jvm`, `buildframework.plugin-module`, `buildframework.test-sets`, `buildframework.nested-build-tests` and `buildframework.publication` and its tests; the two version lines at `1.0.0-SNAPSHOT`; the root Dokka aggregate and the branding files; the licence, `CONTRIBUTING.md` and the README. |

**README, first form.** In this order: the title; one paragraph on what the repository is for (the organization's build logic
for JVM libraries: convention plugins, a version catalog and the organization's markers, built here and published to Maven
Central under `io.github.spartanlaboratories`); **Status**: nothing is published yet and no library can apply it, since
Maven Central takes no `-SNAPSHOT`; **Building**: JDK 21 on the machine (no toolchain download), `./gradlew build` (which also
runs build-logic's tests), `./gradlew dokkaGeneratePublicationHtml` for the API reference, a pointer to `CONTRIBUTING.md`; the
existing `## Documentation` section, unchanged; **Licence**: Apache 2.0, a link to `LICENSE`. No table of planned artifacts.

**CONTRIBUTING.md.** Opens as [KotlinBottools' file][kb-contributing] does (the organization's guide, then what is specific
here). Sections: *Coding rules* (code follows the organization's policy and design manifesto; tests sit in
`com.spartanlabs.testing.<set>.*`; every public declaration has KDoc); *Build and test commands* (a table: `./gradlew build`,
`./gradlew :build-logic:check`, `./gradlew dokkaGeneratePublicationHtml`, `./gradlew <set>Test` for a module that declares a
set; Gradle runs on a JDK 21 or newer, there is no toolchain download); *`build-logic`* (the five conventions by concern, as
the table in section 5.2, and the rule that a module applies each concern once); *The catalogs* (`libs` is published, the
second file is not); *Commit scopes* (`build`, `docs`, and those later units add); and *Versioning*:

- the framework line is set by `version` in the root `gradle.properties` and is shared by `build-base`, `build-jvm-library`,
  `build-publishing` and `build-catalog`; its changes are recorded in the root `CHANGELOG.md`;
- the markers line is set by `markersVersion` in the same file and is shared by `markers-core` alone; its changes are
  recorded in `markers-core/CHANGELOG.md`, which arrives with the markers module, and the root file names each markers
  release in one line;
- every build is `1.0.0-SNAPSHOT` until the last unit lands, and the first release moves both entries to `1.0.0`;
- a `build:` change moves no version (R-25).

## 7. Logging events

R-30 requires logging at lifecycle events, data flows and failure states; `build-logic` logs through Gradle's logger.

| Event | Level | Where |
|---|---|---|
| A test set is declared: "buildframework: declared test set {} in {}", with the set's id and the project path (`component`, `:build-base`) | `info` | `TestSetsExtension.declare`, once per set |
| A set is declared twice | no log: the exception carries the message | `declare` |
| A nested-build task is configured (name, project path) | `info` | `configureNestedBuildTests` |
| The lock service is registered by this call | `debug` | `registerTestKitHomeLock` |
| A publication platform is chosen (`GradlePlugin` or `VersionCatalog`, project path) | `info` | `buildframework.publication` |
| The test repository is added (path) | `info` | `addTestRepository` |
| Dokka is applied and themed (project path) | `info` | `buildframework.publication` |
| `BuildVersions.kt` is written (constant count, directory) | `info` | `generateBuildVersions` |

## 8. Documentation impact

- **Level 1.** KDoc on every public helper, `TestSet`, `TestSetsExtension` and the generated object (what it does and
  guarantees, `@param`, `@return`, `@throws`: R-11); the comment block of each script and the "why" comments the scripts need
  (a magic value such as `-Xsam-conversions=class` or the version 2.4 carries its reason on the line above). Comments say
  what and why, not how the plan arrived at them.
- **Level 2.** None: `build-logic` is unpublished and in no Dokka publication. The root aggregate is configured here and is
  rendered once a module joins (unit `base-plugin`). The theme is applied at the root and in each module (R-104).
- **Level 3.** The README gets its first form (R-135 requires the update: this change adds a build and a build step to what
  lands on `main`), `CHANGELOG.md` is created with its `Unreleased` entry (R-135), `CONTRIBUTING.md` is created, and `LICENSE`.
  This plan and the unit's `consequences.md` (see section 13) sit with the work (R-138).
- **Level 4.** The state boards show the repository's systems at a named commit; they are not edited by hand in this change.
  The board tooling picks the new build up.
- **Moves with the change:** the stylesheet's header comment (rewritten), the two catalog files' comments, the comment on
  each `gradle.properties` entry, the KDoc of `themeDokka` (one source link from the module's `src` directory on every
  source set), and the comment on `build-logic`'s environment filter (the canary it drops and the marker it adds, section
  5.5).

## 9. Test plan

Tests follow R-12 and run on JUnit 5 (R-1162); as in KotlinBottools' tests, assertions come from `kotlin.test` and the JUnit
annotation is imported as `JUnitTest`. Packages are `com.spartanlabs.testing.<set>.buildlogic`; support code is in
`com.spartanlabs.testing.support.buildlogic`. Paths are under `build-logic/src/test/kotlin/com/spartanlabs/testing/`.

**The fixture of the convention tests.** The component tests, and the gating test that applies the conventions together, run
real `ProjectBuilder` projects on temporary directories (section 5.6), with the carried plugins each convention applies
loaded for real, and mock nothing. This departs from R-12's rule that component tests mock all external calls: what a convention does is
configure those plugins, so a stand-in for a plugin would assert only what the test told it to answer, while the real ones
run in memory, resolve nothing from the network and write only to the test's own temporary directories. MockK is therefore
not added (R-1162), and R-1163 does not apply to a JVM-only build. The five carried plugins' own behaviour is not asserted;
each test asserts what the convention sets.

**Support** (`support/buildlogic/`): `ConventionProjects.kt` (`conventionProject(projectDir, gradleUserHome, name)`,
`Project.applying(vararg ids)`, `Project.evaluated()` [internal: `ProjectInternal.evaluate`],
`Task.requiresService(provider)` [internal: `TaskInternal.requiredServices`], `Task.satisfiesOnlyIf()` [internal:
`TaskInternal.onlyIf`], `Project.pomOf(publication)` [internal: `MavenPomInternal`], `undecorated(type)`);
`RepositoryFiles.kt` (the repository root from `buildframework.repository.dir`, `readRepositoryFile(path)`);
`CatalogFile.kt` (a small reader of the two TOML files' tables).

**Deterministic set** (`deterministic/buildlogic/`)

| Class | Behaviours |
|---|---|
| `TestSetDeterministicTest` | `TestSet` holds exactly six values, in order gating, component, integration, deterministic, e2e, nonfunctional; there is no `uat`; each id, task name (`gatingTest` ... `nonfunctionalTest`), package pattern (`com.spartanlabs.testing.e2e.*`) and description is the written-out expectation; exactly integration, e2e and nonfunctional start nested builds; `nestedBuildTaskNames` equals `{integrationTest, e2eTest, nonfunctionalTest}`. |
| `TestSetSelectionDeterministicTest` | `selectedByTest` of the empty set is empty; of `{COMPONENT, INTEGRATION}` is the component pattern alone; of all six is the gating, component and deterministic patterns in that order; the result does not depend on the order the sets were declared. |

**Gating set** (`gating/buildlogic/`; the set a change runs before it is committed: four classes read the repository's
files, one reads the test JVM's environment and one applies the conventions together)

| Class | Behaviours |
|---|---|
| `CatalogsGatingTest` | `libs.versions.toml` holds exactly the five plugin aliases and the three library aliases of section 5.3, each at its pinned id or module, with `kotlin-test-junit5` on the `kotlin` version and no `mockk` entry; `build.versions.toml` holds exactly the two versionless libraries; the generated `BuildVersions` constants equal the catalog entries (the BOM and `kotlin-test-junit5` with their versions, the other two without). |
| `RootBuildFilesGatingTest` | The root `gradle.properties` holds `group`, a `version` and a `markersVersion` that match `\d+\.\d+\.\d+(-SNAPSHOT)?` (so the first release's move to `1.0.0` keeps the test valid), `kotlin.stdlib.default.dependency=false`, `org.gradle.configuration-cache=true`, `org.gradle.java.installations.auto-download=false` and Dokka's two plugin-mode lines; the wrapper properties name Gradle 9.7.1 and a `distributionSha256Sum`; the root settings include exactly one build, `build-logic`, set `rootProject.name` to `SpartanLabsBuildFramework`, and name no `gradlePluginPortal()`; `build-logic/settings.gradle.kts` imports `libs` and `buildLibs`. |
| `ConventionIdsGatingTest` (lands with the conventions) | The `*.gradle.kts` files of `build-logic/src/main/kotlin` are exactly the five ids, each starting `buildframework.` and none starting `io.github.spartanlaboratories`; `build-logic/build.gradle.kts` sets no `group`; no script mentions `libs.`, `buildLibs.` or `versionCatalogs` (the requirement of `ProjectBuilder` tests). |
| `BrandingGatingTest` | Both brand files exist at the R-104 paths; the logo starts with the PNG signature; the stylesheet's header names `SpartanLabsBuildFramework` and `buildframework.publication` and does not name `BotTools` or `bottools`. |
| `TestEnvironmentGatingTest` | Checks the configuration of `build-logic`'s own test tasks, as the classes above check its files (section 5.5). `BUILDFRAMEWORK_TEST_ENVIRONMENT` is `filtered` in the test JVM, so the filter ran on the task running the test; no variable whose name starts with `ORG_GRADLE_PROJECT_` is in the test JVM's environment, the canary `ORG_GRADLE_PROJECT_buildframeworkCanary` that the same action adds before its copy included. |
| `ConventionsApplyGatingTest` (lands with the conventions) | Each module shape the later units write applies, and evaluates through `evaluated()`, without failure, with one mark of each of its conventions present. **An unpublished Kotlin module** (`test-harness`, `acceptance-tests`): `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`, with `COMPONENT` and `INTEGRATION` declared; the `kotlin` extension, `componentTest` and `integrationTest` exist, and `integrationTest`'s system properties hold `buildframework.testkit.home`. **A Gradle plugin module** (`build-base`, `build-jvm-library`, `build-publishing`): with `group` `io.github.spartanlaboratories` and `version` `1.0.0-SNAPSHOT` set first, `buildframework.plugin-module`, `buildframework.test-sets`, `buildframework.nested-build-tests` and `buildframework.publication`, one plugin declared in `gradlePlugin`, and `COMPONENT` and `INTEGRATION` declared; `apiCheck`, `componentTest`, `integrationTest` and `dokkaGeneratePublicationHtml` exist, `integrationTest`'s system properties hold `buildframework.testkit.home`, and `pluginMaven` has the group, the project's name and the version. **A version catalog module** (`build-catalog`): with the group and the version set first, `version-catalog` and `buildframework.publication`; the `maven` publication has the group, the project's name and the version. `buildframework.kotlin-jvm` and `buildframework.plugin-module` never meet in one project: no module takes two conventions that add the same thing (section 5.1). |

**Component set** (`component/buildlogic/`; one class per convention)

| Class | Behaviours |
|---|---|
| `KotlinJvmConventionComponentTest` | After applying the id: the Kotlin JVM plugin and the `kotlin` extension are present; `java.toolchain.languageVersion` is 21; `implementation` declares `org.jetbrains.kotlin:kotlin-stdlib` (and `compileOnly` does not); the detekt plugin, the validator and explicit API mode are not applied or set. |
| `PluginModuleConventionComponentTest` | The ids `java-gradle-plugin`, `org.jetbrains.kotlin.jvm`, `org.jetbrains.kotlinx.binary-compatibility-validator` and `dev.detekt` are applied; `languageVersion` and `apiVersion` are 2.4, `jvmTarget` 17, `freeCompilerArgs` hold `-Xjdk-release=17` and `-Xsam-conversions=class`; `sourceCompatibility` and `targetCompatibility` are 17; the toolchain is 21; `explicitApi` is strict; `apiValidation` is present and `apiBuild`, `apiCheck` and `apiDump` exist with `check` depending on `apiCheck`; `detekt.buildUponDefaultConfig` is true and `detekt.config.files` is the one baseline path under the project directory; `detektMain` and `detektTest` exist and `check`'s dependencies name both; `compileOnly` declares the standard library at the embedded Kotlin version and `api` and `implementation` declare none; **one test: the project evaluates without failure**. |
| `TestSetsConventionComponentTest` | No set task exists before a declaration, and `test` exists with an empty filter and does not run (`onlyIf`); declaring `COMPONENT` registers `componentTest` (undecorated type `Test`, group `verification`, JUnit Platform options, `filter.includePatterns == {com.spartanlabs.testing.component.*}`, `isFailOnNoMatchingTests`), and no other set task; `test`'s filter selects `component` and fails on an empty run; declaring `INTEGRATION` registers `integrationTest` and leaves `test`'s filter unchanged; a module that declares only nested-build sets keeps `test` without a run; declaring a set twice (in two calls, and twice in one call) throws `InvalidUserDataException` naming the set and registers nothing; `testImplementation` holds the BOM platform, Jupiter and `kotlin-test-junit5`, `testRuntimeOnly` the launcher (names and versions as written out); the set tasks are not dependencies of `check`. |
| `NestedBuildTestsConventionComponentTest` | The shared-service registration `testKitHomeLock` exists with `maxParallelUsages` 1; for `integrationTest`, `e2eTest` and `nonfunctionalTest` (registered by plain `tasks.register<Test>`, and again through `declare`): the task uses the service, has the 30-minute timeout, and its system properties hold `buildframework.testkit.home` = the root project's `build/testkit/home` and `buildframework.testkit.projects` = the module's `build/testkit/projects`; `componentTest` and `test` have none of the four; a second project of the same build applying the convention leaves one registration and the same home path; the convention works when applied before and after the tasks are registered. |
| `PublicationConventionComponentTest` | **Version-catalog kind**: with `version-catalog` applied and `version` set before the convention, the `maven` publication has `io.github.spartanlaboratories`, the project name and the version; the POM carries the URL, inception year 2026, the Apache 2.0 licence, the developer `SpaSinghOut` and the SCM entries; a `Sign` task exists for the publication, and `signing` is required at `1.0.0` and not at `1.0.0-SNAPSHOT`; the repository `test` is a file repository at `build/test-repo` and `publishAllPublicationsToTestRepository` and `deleteTestRepository` exist, the former depending on the latter; no Dokka and no javadoc or sources jar. **Plugin kind**: with `java-gradle-plugin`, the Kotlin plugin, one declared plugin and the convention, applied before and after the kind plugin (two tests, the same publication names), then `evaluated()`: `pluginMaven` has the coordinates and POM, the plugin's marker publication keeps the plugin id as group, `dokkaJavadocJar` and the sources-jar task exist (names taken from the spike's `tasks.names`). **Dokka**: `dokkaGeneratePublicationHtml` exists for a Kotlin module and not for the catalog; `failOnWarning` is on; the stylesheet and the logo paths are the root project directory's `docs/dokka/styles/dokka-styles.css` and `docs/brand/spartan-laboratories-logo.png`; the footer is `&copy; 2026 Spartan Laboratories`; `reportUndocumented` is on for the main source set; every Dokka source set, `main`, `test`, `javaMain` and `javaTest` among them, has one source link, from the module's `src` directory to `https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/<module>/src`; `publishToMavenCentral` exists as a task (its repository is left to the nested-build tests). |

**What cannot be automated here** (and where it goes): configuration-cache store and reuse (checked by hand in stage
`verification`; the acceptance tests cover it for the framework's plugins); task execution (that a `Test` set selects its
classes, that `test` is skipped for an empty selection, that signing, detekt, the API check or Dokka run); real dependency
resolution, class loading across modules and the published marker artifacts. All of these belong to the nested-build tests
from `test-harness` on. The deletion of `build/test-repo` before a publication is likewise first observable there.

**The declaration's log line.** No test asserts it, as none asserts any event of section 7: observing what a Gradle
`Logger` receives takes a mock, on the JVM a MockK mock (R-1162), and this build adds no mocking library. The project path
reaches the extension through its constructor, which every test of `TestSetsConventionComponentTest` exercises, since each
applies the convention: when the convention creates the extension with arguments that do not match the constructor,
`extensions.create` fails as the convention is applied.

**Acceptance by hand (uat).** CONTRIBUTING's `./gradlew <set>Test` command and the `testSets { declare(...) }` snippet a
module writes cannot be walked through in this unit: no module declares a set before `build-base` arrives with unit
`base-plugin`. They are first walked through with that module, by following CONTRIBUTING to declare `build-base`'s sets and
run one set's task ([`consequences.md`](consequences.md#6-follow-ups-this-unit-leaves) section 6).

**Runs.** Only the tests that exercise this change run: `build-logic`'s three sets (through `./gradlew build` and
`./gradlew :build-logic:check`). No other module exists (R-1025).

## 10. Risks and edge cases

- **Internal Gradle API.** Four reads (U9) have no compatibility promise; each is in one support function, so a wrapper bump
  breaks one file at compile time.
- **`ProjectBuilder` on Windows.** Native services are off and the Gradle user home is a `@TempDir`; a `@TempDir` is never a
  place where a build script is loaded. Cleanup behaviour on Windows has no organizational precedent; if a handle leak shows,
  the support function that creates the project owns the fix.
- **A module that declares a set but has no test sources.** Gradle skips a `Test` task with no test classes as `NO-SOURCE`
  before `isFailOnNoMatchingTests` can fire. The "fails on an empty run" guard covers a declared set whose classes exist but
  match no filter; a module declares only the sets it has.
- **`test` skipped, not failed, when a module declares no gated set.** This is the rule (a module with no gating, component
  or deterministic set runs nothing under `test`), and its first execution test is a nested-build test.
- **A module that applies the publication convention and neither kind plugin has no publication and no error.** The acceptance
  unit asserts every framework module's published files; the multiplatform kind is added with unit 9.
- **`coordinates(...)` reads `version` once, at application.** A module whose version is set later publishes the earlier value.
  The markers' script sets `version` first (section 12).
- **`FAIL_ON_PROJECT_REPOS`** fails any module that declares a repository, and the Kotlin plugin's JavaScript target (unit
  `markers`) is the known case (section 5.3).
- **`gradlew` mode.** A copy on Windows loses the execute bit; it is set in the index when committed.
- **Breaking changes and wire compatibility:** none. Nothing here is published and nothing has a stability tier; the ids and
  the property names of section 12 are internal contracts between this repository's units, frozen only by being used.
- **Performance.** No nested build runs in this unit. The component tests and `ConventionsApplyGatingTest` build a few dozen
  in-memory projects; Dokka and the Kotlin plugin load once per test JVM, so `gatingTest` takes seconds where its file checks
  alone would take less than one.
- **Cross-repository impact.** None. KotlinBottools' files are copied from its `main` at the commit above and are not changed.
  R-30 has no sentence yet for Gradle's logger in build logic (parent architecture 8.7), and R-25's and R-135's sentences for
  a second version line are cross-repository follow-ups in `SpartanLaboratories/.github`, due before the first release.
- **Working tree.** The generated board files under `docs/plans/` (`dashboard.html`, `plan.js`, `plan.json`, `board.js`,
  `board.json`, `index.html`) change apart from this unit's work; they are committed separately, never in the commits of
  section 11.

## 11. Version control

- **Branch:** `feat/issue-3-repository-build`, cut from `main`.
- **Commits** (Conventional Commits, each a coherent unit, and from the second on each builds and passes the tests it carries;
  no version moves; none names a commit hash or a pull request):

  | # | Type and subject | Holds |
  |---|---|---|
  | 1 | `build: add the Gradle 9.7.1 wrapper, the catalogs and the root properties` | stage `repository-files`; **this plan and the unit's `consequences.md`** (the first implementation commit) |
  | 2 | `build: add build-logic's build and the root scripts with the Dokka aggregate` | stage `build-skeleton`, with the branding files |
  | 3 | `build: add build-logic's helpers with their gating and deterministic tests` | stage `helpers` |
  | 4 | `build: add the five conventions with their component tests` | stage `conventions` (the spike is not committed) |
  | 5 | `docs: add the Apache 2.0 licence` | `LICENSE` |
  | 6 | `docs: add the README, CONTRIBUTING and CHANGELOG` | stage `prose` apart from `LICENSE` |

- The commits are made through the repository's version-control process; each message ends with the attribution trailers that
  process supplies.
- The generated board files (section 10) stay out of every commit above.

## 12. Interfaces with sibling units

Each unit is named by its slug. "From here" is what this unit provides and fixes; "to here" is what it expects. Every unit
that adds a module `include`s it in the root `settings.gradle.kts`, and a published Kotlin module also joins the root
aggregate with `dokka(project(...))` in the root `build.gradle.kts`.

- **`test-harness` (unit 2).**
  - *From here:* the two system-property names `buildframework.testkit.home` (the root project's `build/testkit/home`, one
    absolute directory for the whole build, also the nested builds' Gradle user home) and `buildframework.testkit.projects`
    (the module's `build/testkit/projects`), set on `integrationTest`, `e2eTest` and `nonfunctionalTest` only, by
    `buildframework.nested-build-tests`; the single lock, the build service `testKitHomeLock` with one permit, used by
    those three tasks; the 30-minute timeout; the sets' declaration, `testSets { declare(TestSet.<SET>) }` from
    `buildframework.test-sets`; the per-module `test` repository (`<module>/build/test-repo`, tasks
    `publishAllPublicationsToTestRepository` and `deleteTestRepository`) from `buildframework.publication`, which is where
    the harness's published plugin source reads from; a test publication is unsigned at a snapshot version, and at a release
    version it needs a signature for which this unit sets no key: the harness supplies the throwaway key (architecture 7.3),
    and the units that publish at a release version wire it. `test-harness` applies `buildframework.kotlin-jvm`,
    `buildframework.test-sets` and `buildframework.nested-build-tests`, and not the publication convention.
  - *To here:* nothing.
- **`ci` (unit 3).**
  - *From here:* the task names: root `build` and `check` (the `base` plugin), whose `check` runs build-logic's `check`; a
    set's task (`gatingTest` to `nonfunctionalTest`) exists only in a module that declares the set, and `test` exists in every
    module that applies `buildframework.test-sets` but runs only where a gating, component or deterministic set is declared,
    so selecting a set's task by name from the command line finds one only once some module declares that set (this unit
    registers no lifecycle task at the root; the `ci` unit adds them if its job must run before every set exists); the root
    `dokkaGeneratePublicationHtml`, not on `check`. Gradle runs on a JDK 21 with no toolchain download, so the runner installs
    one.
  - *To here:* nothing. Architecture A10 decides whether `ci` lands before `base-plugin`: the outcome of this unit's
    `./gradlew dokkaGeneratePublicationHtml` run is recorded in its `consequences.md`.
- **`base-plugin` (unit 4).**
  - *From here:* the convention `buildframework.plugin-module` reads the detekt baseline from
    `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml` under the root project directory (one constant,
    `RepositoryBuild.DETEKT_BASELINE_PATH`); the conventions it applies: `buildframework.plugin-module`,
    `buildframework.test-sets`, `buildframework.nested-build-tests` and `buildframework.publication`; the catalog file
    `gradle/libs.versions.toml` with the aliases of section 5.3, from which it generates its own constants.
  - *To here:* it **creates** the baseline file at that path before any module applies the plugin-module convention; it
    **edits** `buildframework.plugin-module` to add its opt-in marker to `apiValidation { nonPublicMarkers }`; it generates its
    own constants from `libs.versions.toml`; it adds `build-base` to the root aggregate (`dokka(project(":build-base"))` in the
    root script) and `include`s it in the root settings; it sets the module's POM `name` and `description`, declares its
    plugin in `gradlePlugin`, and declares its test sets.
- **`jvm-library-plugin` (unit 5) and `publishing-plugin` (unit 6).** *From here:* the same four conventions as `base-plugin`.
  *To here:* each adds its module to the root aggregate and to the settings, and sets its POM `name` and `description`.
- **`publication-checks` (unit 7).** *From here:* nothing: the checks are the framework's, built in `build-publishing`, and no
  convention here applies them to the framework's modules. *To here:* nothing.
- **`version-catalog` (unit 8).** *From here:* `buildframework.publication` takes the `VersionCatalog()` platform for a module
  that applies `version-catalog` and no Kotlin plugin (no Dokka, no javadoc or sources jar); `gradle/libs.versions.toml` with
  the pinned aliases of section 5.3, the file `build-catalog` builds its catalog from; the second file is not published.
  *To here:* `build-catalog` applies `version-catalog` and `buildframework.publication`, adds the three framework plugin
  aliases in code at the module's version, and tests its published alias set.
- **`markers` (unit 9).** *From here:* the convention ids are `buildframework.*`, the version line `markersVersion` in the root
  `gradle.properties`, the repositories mode `FAIL_ON_PROJECT_REPOS` (section 5.3), and `kotlin.stdlib.default.dependency=false`.
  *To here:* the markers' conventions are written in `build-logic` by that unit; it adds the multiplatform kind to
  `buildframework.publication`; the markers' script sets `version` from `markersVersion` **before** the publication
  convention is applied; it pins the standard library at 2.3.0 itself; it relaxes the repositories mode if the JavaScript
  target needs a project repository; it adds `markers-core/CHANGELOG.md`.
- **`acceptance` (unit 10).** *From here:* the framework modules publish to `<module>/build/test-repo` through
  `publishAllPublicationsToTestRepository`, emptied by `deleteTestRepository` before each publication; a test publication is
  unsigned at a snapshot version. *To here:* at a release version it signs with the harness's throwaway key.
- **`project-site` (unit 11).** *From here:* the aggregated Dokka output under the root's `build/dokka/html`; the branding at
  `docs/brand/spartan-laboratories-logo.png` and `docs/dokka/styles/dokka-styles.css`; the aggregate shows no module version
  (assumption U7). *To here:* nothing.
- **`first-release` (unit 12).** *From here:* the two version entries in the root `gradle.properties`, which it moves to
  `1.0.0`; the gating test accepts any `Major.Feature.MinorChange` with an optional `-SNAPSHOT`. *To here:* the `## [1.0.0]`
  section in the root `CHANGELOG.md`.
- **Follow-up F10 (the two unpublished modules built by a release).** The conventions are separate plugins, so a module can
  take `buildframework.nested-build-tests` and `buildframework.test-sets` from here and the Kotlin/JVM concern from a release;
  the pinned release's catalog entry goes into `gradle/build.versions.toml`'s `[plugins]` table.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `repository-files` | Repository files | The wrapper, the ignore and attribute rules, the root properties and the two catalogs are in place. | work | `wrapper: Copy the wrapper`; `ignore-rules: Write .gitignore and .gitattributes`; `properties: Write gradle.properties`; `catalogs: Write the two catalog files` |
| `build-skeleton` | Build skeleton | The settings, the root script with the Dokka aggregate, and build-logic's build script with its generated constants exist. | work | `branding: Copy the branding files`; `settings: Write the two settings scripts`; `build-logic-build: Write build-logic's build script`; `root-build: Write the root build script` |
| `spike` | Spike | One in-memory project applies the carried plugins and evaluates, and the outcome fixes which assertions the convention tests keep. | check | `first-run: Run the skeleton build`; `spike-test: Apply the six plugins to one project and evaluate it`; `record: Note the task names and the outcomes` |
| `helpers` | Helpers | The test-set, lock and publication helpers exist with their gating and deterministic tests. | work | `repository-build-constants: Write RepositoryBuild`; `test-set: Write TestSet and its tests`; `extension: Write TestSetsExtension`; `lock: Write the lock and the nested-build configuration`; `publication-defaults: Write the POM, Dokka and repository helpers`; `gating-tests: Write the catalog, root-file, branding and test-environment gating tests` |
| `conventions` | Conventions | The five conventions exist, each with a component test class, and a gating test applies them together. | work | `kotlin-jvm: Write the Kotlin/JVM convention and its test`; `test-sets: Write the test-set convention and its test`; `nested-build-tests: Write the nested-build convention and its test`; `plugin-module: Write the plugin-module convention and its test`; `publication: Write the publication convention and its test`; `ids-gating: Write the convention-id gating test`; `apply-gating: Write the gating test of the conventions applied together` |
| `prose` | Prose | The licence, the README, CONTRIBUTING and the changelog are written. | work | `licence: Add LICENSE`; `readme: Write the README's first form`; `contributing: Write CONTRIBUTING.md`; `changelog: Write CHANGELOG.md` |
| `verification` | Verification | The build, its cache reuse, build-logic's check and the Dokka aggregate have been run and their outcomes recorded. | check | `build: Run ./gradlew build`; `reuse: Run it again and see the configuration cache reused`; `build-logic-check: Run ./gradlew :build-logic:check`; `environment: Run it with an ORG_GRADLE_PROJECT_ variable changed and see the cache reused`; `dokka: Run ./gradlew dokkaGeneratePublicationHtml once` |

### Order

1. `repository-files`, `build-skeleton`: the build starts (`./gradlew help`).
2. `spike`: written first among the tests. Its outcome selects the fallback of each of U1, U2, U5 and U9; the throwaway
   test is deleted once the five convention tests carry its assertions, and it is not committed. Task names the
   conventions' tests need (the sources-jar and `Sign` tasks) come from its `tasks.names`.
3. `helpers`, then `conventions` in the order of the table (`kotlin-jvm`, `test-sets`, `nested-build-tests`, `plugin-module`,
   `publication`): each convention's script and its component test land together, and the gating test that applies them
   together comes last, once all five exist.
4. `prose`.
5. `verification`: `./gradlew build` (which runs build-logic's tests through the root `check`); the same command again, which
   reports the configuration cache reused; `./gradlew :build-logic:check`; the same `build` with `ORG_GRADLE_PROJECT_probe`
   set to two different values, which reuses the entry (assumption U8); and `./gradlew dokkaGeneratePublicationHtml` once
   (architecture A10). A failure of the last is recorded in this unit's `consequences.md`, not fixed here: the `ci` unit then
   lands after `base-plugin`.

### Follow-ups

- The unit's `consequences.md` records: the outcome of A10 and of each of U1 to U10; the way the aggregate shows its version
  (U7); and the follow-ups below. It is written with this plan and reconciled with the build when the work ends.
- Unit `markers`: the markers' conventions; the repositories mode if the JavaScript target needs a project repository.
- Unit `ci`: root lifecycle tasks for the nested-build set names if its job must run before every set exists; the Dokka job's
  command.
- F10: the pinned release in `gradle/build.versions.toml`, and the two unpublished modules on the JVM library plugin.
- `build-base`'s opt-in marker in `buildframework.plugin-module`'s `apiValidation { nonPublicMarkers }` (unit `base-plugin`).
- Unit `base-plugin`: the first walkthrough of CONTRIBUTING's test-set instructions, with `build-base` (section 9).
- Cross-repository: R-30's sentence for Gradle's logger in build logic (before `base-plugin` lands); R-25's and R-135's
  sentences (before the first release), in `SpartanLaboratories/.github`.

## 14. Considerations

None.

[kb-wrapper]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/gradle/wrapper/gradle-wrapper.properties
[kb-gradlew]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/gradlew
[kb-gitignore]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/.gitignore#L22-L52
[kb-gitattributes]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/.gitattributes
[kb-properties]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/gradle.properties
[kb-bl-settings]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/settings.gradle.kts
[kb-bl-build]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/build.gradle.kts#L43-L76
[kb-bl-tests]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/build.gradle.kts#L96-L169
[kb-library]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/src/main/kotlin/bottools.kotlin-library.gradle.kts#L20-L68
[kb-published]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/src/main/kotlin/bottools.published-library.gradle.kts#L26-L88
[kb-build-kt]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/src/main/kotlin/BotToolsBuild.kt#L22-L168
[kb-root-build]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build.gradle.kts#L27-L36
[kb-license]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/LICENSE
[kb-contributing]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/CONTRIBUTING.md
[kb-changelog]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/CHANGELOG.md#L1-L7
[kb-logo]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/docs/brand/spartan-laboratories-logo.png
[kb-css]: https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/docs/dokka/styles/dokka-styles.css#L1-L13
