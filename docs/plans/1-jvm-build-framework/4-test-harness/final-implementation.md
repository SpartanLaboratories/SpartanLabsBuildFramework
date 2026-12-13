# Issue #4 — The TestKit harness (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-4-test-harness`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

## As built

### The module

- `settings.gradle.kts` includes `test-harness`, the build's first project, and `RootBuildFilesGatingTest` pins the list
  of projects the root settings include, `test-harness` alone. `gradle/build.versions.toml` holds a `[versions]` table
  and, beside the two versionless JUnit libraries, the harness's four: kotlin-logging 8.0.7, slf4j-api 2.0.20,
  kotlinx-serialization-json 1.13.0 and BouncyCastle's `bcpg-jdk18on` 1.87. `CatalogsGatingTest` pins its exact
  contents.
- `test-harness/build.gradle.kts` is the script of [`plan.md`](plan.md#61-the-module-and-its-build-script) section 6.1,
  with the repository-files region of section 6.9:
  - `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`, no publication
    convention, and Kotlin API version 2.4;
  - `api(gradleTestKit())`, the four libraries as `implementation`, and `junit-platform-launcher` and logback as
    `testImplementation`;
  - the declared sets gating, component, deterministic, integration and nonfunctional;
  - on `integrationTest` and `nonfunctionalTest`, the repository's directory as the system property
    `buildframework.repository.dir`, with the files the convention samples copy as inputs: `build-logic`'s settings,
    build script and `src/main`, and the two catalogs;
  - on `gatingTest` and `test`, the same property, with the build script and the directory
    `src/test/kotlin/com/spartanlabs/testing`, its empty folders counted, as inputs;
  - in the environment of `nonfunctionalTest`'s test JVM, two variables added when the task executes:
    `ORG_GRADLE_PROJECT_harnessCanary`, with the value `planted`, which the harness keeps from every nested build, and
    `HARNESS_KEPT`, which it passes on.
- No `Test` task sets a logging system property. `LogbackProviderSessionListener`, in the test sources' package
  `com.spartanlabs.testing.support.harness`, is the listener of [`plan.md`](plan.md#614-the-tests-logging-provider)
  section 6.14: when the JUnit Platform launcher session opens it sets `slf4j.provider` to logback's provider and
  `slf4j.internal.verbosity` to `WARN`, makes slf4j bind, checks that it bound logback's `LoggerContext` and puts both
  properties back. The test resource `META-INF/services/org.junit.platform.launcher.LauncherSessionListener` registers
  it. It has two constructors: the public one without parameters, which `ServiceLoader` uses, works on the JVM's system
  properties and slf4j's own logger factory; the internal one takes the properties and the bind, and its component test
  runs `bindLogback` on properties and a logger factory of its own.

### The harness, `com.spartanlabs.testing.support.build`

The types have the signatures of [`plan.md`](plan.md#62-the-workspace-and-nested-builds) sections 6.2 to 6.6. An
expected failure comes back as a failed `Result` and a wrong argument throws, as the plan's
[section 5](plan.md#5-design-overview) has it, with one exception, which is a [known gap](consequences.md#8-known-gaps).

- **`ProjectWorkspace`.** `create` names a workspace `p-<label>-` and eight characters that its parameter `random` draws
  from `0-9` and `a-z`. It creates the projects directory when that is missing and then the workspace's own, so a name
  in use is a failure, a `FileAlreadyExistsException`. `write` writes each file as UTF-8 and returns the first failure,
  an `IOException` or the `InvalidPathException` of a path the file system refuses. `close` follows no link and never
  throws; it takes the read-only mark off an entry Windows refuses to delete and tries that entry once more, and it logs
  one warning when something is left. A test gives the deletion of an entry through the internal `close(delete)`.
- **`NestedBuild`.** Both constructors take the environment a nested build starts from as their last parameter, the
  process environment by default, and give the runner that environment without the `ORG_GRADLE_PROJECT_*` variables, in
  any letter case. A runner is never in debug mode and never sets a Gradle version. `build` and `buildAndFail` let
  TestKit's exceptions through, and `run` returns the result of a build that ended either way. The log names the project
  directory, the command and the time a build took, and of the environment only how many variables were removed.
- **`SampleProject`.** `withFile` and `under` refuse a blank path, a backslash, an absolute path (a leading slash or a
  Windows drive prefix), a `..` segment and a segment that is a name Windows keeps for a device; `under` also refuses a
  directory that ends with a slash. `multiProject` takes as a module's name a letter or digit followed by letters,
  digits, `.`, `_` or `-`, not ending with `.`, and refuses a device's name and `buildSrc`, whatever its letter case.
  Every settings text fails the build on a repository declared in a project. Every text the harness generates ends with
  a line break: the settings, `ResolutionReport.applyStatement` and the line `withGradleProperty` appends.
- **`PluginSource` and `FileRepository`.** `repositoryStatements()` returns a `repositories` block line by line, each
  inner line indented relative to the first, and `SampleProject.settings` indents those lines in both of its
  `repositories` blocks: `mavenCentral()` for `Injected`; for `Published`, one `exclusiveContent` block over all of its
  file repositories, filtered on the union of their groups, and then `mavenCentral()`. A `FileRepository` holds its URL;
  the constructor that takes a directory reads the directory's `file:` URI once, when the value is made. The internal
  `kotlinString` writes the names, ids, versions, groups and URLs of every generated text as Kotlin string literals,
  escaped.
- **The readers**, `TestReports`, `ModuleMetadata`, `JarClasses`, `PomFile` and `ResolutionReport`.
  `ModuleMetadata.parse` fails with an `IllegalArgumentException` for a value the module metadata specification makes
  mandatory that is absent or JSON `null`: a variant's `name`, a capability's `group`, `name` and `version`, a
  dependency's and a dependency constraint's `group` and `module`, and a file's `name`. The message names the entry, the
  file and the key. `TestReports` and `PomFile` refuse a file that declares a DOCTYPE. `TestReports.resultClasses` and
  `ResolutionReport.read` take an empty project directory for a project at the workspace's root.
  `ResolutionReport.applyStatement` refuses an empty list of configurations, and the report script is the resource
  `resolution-report.gradle.kts`.
- **`ThrowawayPgpKey`.** `generate` takes the time the key and its self-certification are dated and the source of every
  random value, the clock and a new `SecureRandom` by default, so the same time and a source seeded alike give the same
  text. Neither the key nor its passphrase is logged.

### The tests

292 tests in thirty-nine classes, each in the set whose definition it meets
([`plan.md`](plan.md#67-the-modules-test-sets) section 6.7). The number after a class is its tests.

- Gating set, three classes and 16 tests: `BuildSupportGatingTest` (12) in `com.spartanlabs.testing.gating.build`, with
  one check of each part of the harness, and in `com.spartanlabs.testing.gating.harness`
  `LogbackProviderSessionListenerGatingTest` (3), on the state the listener left in the running test JVM, and
  `TestSetsGatingTest` (1), on the set folders of the module's test sources against the sets its build script declares.
- Component set, thirteen classes and 127 tests: in `com.spartanlabs.testing.component.build` the component tests of
  `FileRepository` (3), `JarClasses` (7), `ModuleMetadata` (23), `NestedBuild` (9), `PomFile` (12), `ProjectWorkspace`
  (22), `ResolutionReport` (10), `TestReports` (11) and `ThrowawayPgpKey` (9); `BuildLogicSourceComponentTest` (7) in
  `com.spartanlabs.testing.component.buildlogic`; and `HarnessLogsComponentTest` (6),
  `LogbackProviderSessionListenerComponentTest` (6) and `PublishedFilesComponentTest` (2) in
  `com.spartanlabs.testing.component.harness`. Every file they write is in a temporary directory of the test's own.
  `NestedBuildComponentTest` gives each `NestedBuild` an environment of its own and reads the runner's TestKit directory
  through TestKit's own `DefaultGradleRunner`, in one function: the public `GradleRunner` has no reader for it.
- Deterministic set, eleven classes and 91 tests: in `com.spartanlabs.testing.deterministic.build` the deterministic
  tests of `kotlinString` (`KotlinTextDeterministicTest`, 8), `FileRepository` (5), `PluginSource` (14), `SampleProject`
  (42), `NestedBuild` (3, the environment scrub on a given map), `ThrowawayPgpKey` (2), `ResolutionReport` (5),
  `ModuleMetadata` (4) and `PomFile` (1); `ConventionSamplesDeterministicTest` (5) in
  `com.spartanlabs.testing.deterministic.buildlogic`; and `PublishedFilesDeterministicTest` (2) in
  `com.spartanlabs.testing.deterministic.harness`. `SampleProject` and `PluginSource` are pure and have no class in the
  component set.
- Integration set, three classes and 31 tests: `NestedBuildSmokeIntegrationTest` (19) in
  `com.spartanlabs.testing.integration.build`, and `KotlinModuleConventionsIntegrationTest` (5) and
  `PluginModuleConventionsIntegrationTest` (7) in `com.spartanlabs.testing.integration.buildlogic`. The smoke test's
  workspace holds eight builds, which it runs twelve times in all:
  - `producer` publishes the stand-in plugin to a file repository;
  - five consumers, which share the root project name `consumer`, ask for that plugin: `consumer` applies it,
    `consumer-empty` and `consumer-outside` fail to resolve it, `consumer-two` requests it over two file repositories
    without applying it, and `consumer-managed` takes its version from a `pluginManagement` statement of the settings;
  - `property` reads a multi-line value and a generated key from its `gradle.properties`;
  - `modules` holds ten modules whose names take the shapes the harness accepts, and the modules `api` and `app` for a
    resolution report applied from a module's build script.
- Nonfunctional set, nine classes and 27 tests: `ConfigurationCacheNonFunctionalTest` (4) in
  `com.spartanlabs.testing.nonfunctional.buildlogic`, and in `com.spartanlabs.testing.nonfunctional.build` the tests of
  the harness's security controls and of its report script: `NestedBuildNonFunctionalTest` (6), the environment scrub
  seen from a nested build; `ThrowawayPgpKeyNonFunctionalTest` (3), the key kept out of the log;
  `PomFileNonFunctionalTest` (1) and `TestReportsNonFunctionalTest` (2), external entities refused;
  `SampleProjectNonFunctionalTest` (4), the containment of a sample in its workspace and the refusal of a repository
  declared in a project; `ProjectWorkspaceNonFunctionalTest` (1), the containment of a workspace's deletion;
  `PluginSourceNonFunctionalTest` (2), the file repositories as the only source of their groups; and
  `ResolutionReportNonFunctionalTest` (4), the report script under the configuration cache.
- Test support: `PublishedFiles.kt`, `HarnessLogs.kt`, which records what the harness logs, and
  `LogbackProviderSessionListener` in `com.spartanlabs.testing.support.harness`; `BuildLogicSource` and
  `ConventionSamples` in `com.spartanlabs.testing.support.buildlogic`. The two convention samples and the
  configuration-cache sample each build a copy of `build-logic` of their own.

### `build-logic`

- `componentTest`'s description reads "Component - each convention applied by id to an in-memory project, and the test
  JVM's environment."
- The test of `PublicationConventionComponentTest` is named
  `dokka - the theme comes from the root project directory and the footer is the build's constant`; its assertions are
  unchanged.

### Prose

`README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` hold the texts of [`plan.md`](plan.md#612-the-readme-and-changelog)
sections 6.12 and 7; what each gained is in [`consequences.md`](consequences.md#2-blast-radius-in-this-repository)
section 2. `CONTRIBUTING.md`'s test-set instructions hold as written
([the walkthrough](#the-walkthrough-of-contributingmds-test-set-instructions)), so their paragraph is unchanged.

## Assumptions

What the runs show of each assumption of [`plan.md`](plan.md#3-assumptions) section 3. Their outcome is in
[`consequences.md`](consequences.md#9-the-plans-assumptions) section 9.

- **A1** (`api(gradleTestKit())` reaches a consumer): this module alone does not show it.
  `./gradlew :test-harness:outgoingVariants --variant apiElements` lists the variant `apiElements` with the artifact
  `build/libs/test-harness-1.0.0-SNAPSHOT.jar`, the capability
  `io.github.spartanlaboratories:test-harness:1.0.0-SNAPSHOT` and the attributes `org.gradle.category=library`,
  `org.gradle.dependency.bundling=external`, `org.gradle.jvm.environment=standard-jvm`, `org.gradle.jvm.version=21`,
  `org.gradle.libraryelements=jar`, `org.gradle.usage=java-api` and `org.jetbrains.kotlin.platform.type=jvm`. It lists
  no dependency of a variant, and `./gradlew :test-harness:dependencies --configuration apiElements` prints "No
  dependencies": `gradleTestKit()` is a file dependency, which neither report names. The configuration `api` exists: the
  script's `api(gradleTestKit())` compiles and the module builds.
  > **Corrected 2026-12-13 (#6 as built):** the harness is compiled for Java 17, the level of a plugin module, so its
  > variants carry `org.gradle.jvm.version=17` and a plugin module's test class path resolves them. At 21,
  > `testImplementation(project(":test-harness"))` of a Java 17 module fails to resolve. See
  > [`../6-base-plugin/final-implementation.md`](../6-base-plugin/final-implementation.md#as-built).
- **A2** (Kotlin 2.5.0 compiles the module at API version 2.4 beside both standard libraries):
  `:test-harness:compileKotlin` and `:test-harness:compileTestKotlin` succeed and print no warning.
- **A3** (`kotlinx-serialization-json` 1.13.0 and `bcpg-jdk18on` 1.87 compile and run under Kotlin 2.5.0 at API version
  2.4): `ModuleMetadata` and `ThrowawayPgpKey` compile with no warning and their component tests pass: the module
  metadata is read as a JSON tree, and a generated key is read back with BouncyCastle 1.87.
- **A4** (the sample task `printToolchain` is configuration-cache compatible): in the smoke test the stand-in producer
  runs with `org.gradle.configuration-cache=true` and `:printToolchain` ends `SUCCESS`. A build whose entry is discarded
  succeeds too, so that run alone does not show it. Run twice by hand on Gradle 9.7.1, the producer's settings,
  `gradle.properties` and build script, without the script's `gradle.user.home` line, print "Configuration cache entry
  stored." and then "Configuration cache entry reused.", with `printToolchain` printing its lines in both and no
  configuration-cache problem in either; the daemon of those two runs was not on a JDK 21, so they show the cache and
  nothing about A9.
- **A5** (a `-SNAPSHOT` plugin resolves by its marker from a file repository through `pluginManagement` with
  `exclusiveContent`, and the failure names the artifact and the repository): `consumer` resolves and applies the
  stand-in plugin, whose per-run value is in its output; `consumer-empty` fails with "could not resolve plugin artifact
  'invalid.harness.standin.greeter:invalid.harness.standin.greeter.gradle.plugin:1.0.0-SNAPSHOT'" and names
  `standin-repo`; and no failing consumer's output names the Gradle Plugin Portal.
- **A6** (Dokka 2.3.0 with `failOnWarning` and `reportUndocumented` documents the plugin module sample with text
  placeholders for the stylesheet and the logo): the sample publishes its `-javadoc.jar` in both of its runs.
- **A7** (configuring detekt with a missing baseline file does not fail a build that never runs `check`): both
  publications of the plugin module sample succeed with no baseline file in the workspace, and no detekt task runs in
  either.
- **A8** (the copy of `build-logic` compiles inside a sample on the JDK 21 nested daemon with the catalogs one directory
  up, and the conventions apply there): it does in each of the three workspaces that hold a copy.
- **A9** (`isCurrentJvm` prints `true` for the launcher of the JDK the nested daemon runs on): on Gradle 9.7.1 the
  producer prints `toolchain.language=21` and `toolchain.current=true`, and its `toolchain.path` is the test JVM's
  `java.home`.
- **A10** (`import com.spartanlabs.buildlogic.TestSet` and `testSets { declare(...) }` work in a module build script as
  `CONTRIBUTING.md` says): `test-harness/build.gradle.kts` declares its sets that way;
  [the walkthrough](#the-walkthrough-of-contributingmds-test-set-instructions) has the rest.
- **A11** (the nested paths stay under the 260-character limit on Windows with the short labels): with a repository root
  path of 50 characters, every nested build runs, Dokka's included, and every workspace is deleted when its test class
  ends. The three samples that build a copy of `build-logic`, where the Kotlin plugin's and Dokka's paths run deepest,
  have the labels `km`, `pm` and `cc`.
- **A12** (with the provider named by the launcher session listener and no system property on the `Test` tasks, no copy
  of slf4j in the module's test JVMs prints a line):
  [the first-run check](#the-first-run-check-of-the-tests-logging-provider) finds no line containing `SLF4J(` on a
  console or in a file under `test-harness/build/test-results/`, with slf4j bound to logback's `LoggerContext`.
- **A13** (a variable `ORG_GRADLE_PROJECT_harnessCanary` in a nested build's environment is the Gradle property
  `harnessCanary` that `providers.gradleProperty("harnessCanary")` reads in that build): in `nonfunctionalTest`, whose
  test JVM holds the variable with the value `planted`, the sample prints `canary=null` when `NestedBuild` runs it,
  through `build`, through `run` and through the constructor that takes a published source, and `canary=planted` when
  the variable is passed back to the runner. With `harnessCanary=from-file` in its own `gradle.properties` it prints
  `canary=from-file` when the variable is scrubbed and `canary=planted` when it is passed back.
- **A14** (a repository that a project's build script, or a plugin the project applies, adds under
  `FAIL_ON_PROJECT_REPOS` fails the build while the project is configured, so `buildAndFail("help")` shows it): the
  output of `help` holds "Build was configured to prefer settings repositories over project repositories but repository
  'MavenRepo' was added by", for a build script that declares `mavenCentral()` under the injected source's settings and
  for a plugin that adds it under the published source's.
- **A15** (the variant the smoke test's `consumer` selects from the stand-in, and the report of the multi-project
  sample's `app`): in `consumer`'s `compileClasspath` report the one variant of
  `invalid.harness.standin:standin:1.0.0-SNAPSHOT` has the source `module`, the name `apiElements`, the one capability
  `invalid.harness.standin:standin:1.0.0-SNAPSHOT` and `org.gradle.usage=java-api`. In the multi-project sample, the
  command `describe :app:resolutionReport` runs `:api:jar`, which it does not name, before `:app:resolutionReport`, and
  the report of `app`'s `runtimeClasspath` holds a variant of the project `api` with the source `project` and the file
  `api.jar`. The report script declares each configuration's lines as an input and needs no other.
- **A16** (Maven Central serves the Kotlin plugin's marker and `kotlin-stdlib` 2.5.0, and neither resolves through a
  published source whose file repository lists the group `org.jetbrains.kotlin`): both builds of
  `PluginSourceNonFunctionalTest` fail, the first with "could not resolve plugin artifact
  'org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin:2.5.0'" and the second with "Could not find
  org.jetbrains.kotlin:kotlin-stdlib:2.5.0".
- **A17** (Gradle's failure for an unresolved plugin names each repository it searched with its URL, and a content
  filter takes a group holding `$`, `"` and `\` as written): `consumer-empty`, whose settings hold the directory
  `empty repo$x` and the group `a$b"c\d`, reaches its unresolved marker, and its output holds `repo$x`.
- **A18** (`integrationTest` and `nonfunctionalTest` take under 1 minute 57 seconds together with the TestKit home
  filled, at the pace of the runs that measured the first run's cost, so a first run takes under three minutes on a fast
  connection): the two tasks take 2 minutes 30 seconds, 1 minute 32 seconds at that pace, which puts a first run at
  about 2 minutes 35 seconds. The figures and the arithmetic are under
  [Nested-build run times](#nested-build-run-times).

## Deviations

1. **A part of `SampleProject.kt` arrives with the workspace** ([`plan.md`](plan.md#7-file-by-file-changes) section 7,
   whose stage `samples` creates the file). The stage before it, `module`, holds
   `ProjectWorkspace.write(sample: SampleProject)` and its component test, which do not compile without the type. So the
   class with `files`, `withFile` and `EMPTY` comes with the workspace, and the rest of section 6.3 after it. The
   finished file is the plan's ([`../architecture.md`](../architecture.md#68-the-test-harness-test-harness), section
   6.8).
2. **The change is four commits, not twenty-six** ([`plan.md`](plan.md#11-version-control) section 11). The plan's
   commits follow its stages, and its later stages change files that earlier ones add: `ProjectWorkspace.kt` is in its
   first, eleventh and seventeenth commits. The branch holds the finished files, in one commit for each part of the
   change. The code is whole in the four; after them only comments, layout and documents change (deviation 3). The unit
   lands on its own all the same, with the repository building and its tests green
   ([`../architecture.md`](../architecture.md#11-decomposition), section 11).

   | Commit | Subject | Holds |
   |---|---|---|
   | `f0ecff8` | `build(test-harness): add the harness module` | The harness, the module's build script, the root settings and the catalog with the two gating tests of `build-logic` that pin them, and this folder's plan, replaced plans and `consequences.md` |
   | `7a8f536` | `test(test-harness): test the harness and build-logic's conventions` | The module's tests in their five sets, the test support, `logback-test.xml` and the listener's service file |
   | `22b3251` | `build(build-logic): word a task description and a test name for their cover` | The two wordings of plan section 6.11 |
   | `cda54cc` | `docs: add the harness to the README, CHANGELOG and CONTRIBUTING` | The three files and this record |

3. **The sources' comments are not the plan's, word for word** ([`plan.md`](plan.md#6-design) sections 6 and 9, whose
   code blocks give the harness's declarations and the tests with their comments). The module's documentation, its KDoc,
   line comments, editor hints and regions, is worded in the sources, to the organization's documentation levels (R-11),
   and the blocks keep their own wording. One test class also orders its imports, and another breaks one line,
   differently. Two comments outside the module change, which the plan does not name: the root `settings.gradle.kts`
   says that `build-logic`'s settings declare the repositories of its own build, and `build-logic/build.gradle.kts` why
   the set folders of its tests are no declared input of its gating tasks. No signature, behaviour or test differs from
   what the plan's last stage leaves, so the plan stands for the code and the sources for its documentation
   ([`../architecture.md`](../architecture.md#68-the-test-harness-test-harness), section 6.8).

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home. Each
run is of the code as it stands, some under other comments; the four runs of `gatingTest` by hand are of the same build
script and set folders.

| Run | Outcome |
|---|---|
| `./gradlew build` | Passes. `:test-harness:test` runs 234 tests in twenty-seven classes: gating 16 in three, component 127 in thirteen, deterministic 91 in eleven. `:build-logic:test` runs 101 in fourteen: gating 34 in six, component 57 in six, deterministic 10 in two. Neither nested-build set runs, and the configuration cache entry is stored. |
| `./gradlew build`, again | Passes with every task up to date; "Configuration cache entry reused." |
| `./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest`, with the TestKit home filled | Passes in 2 minutes 30 seconds: `integrationTest` runs 31 tests in three classes and `nonfunctionalTest` 27 in nine. |
| `gatingTest`, `componentTest` and `deterministicTest` of `test-harness`, each on its own task | Pass with the tests each set runs in `test`: 16, 127 and 91. |
| `./gradlew :test-harness:gatingTest`, four times by hand | Up to date as the tree stands. With an empty folder `e2e` added beside the set folders it runs, and `TestSetsGatingTest` fails, as it must, finding a set folder no declared set has. With the folder removed it runs and passes, and once more it is up to date. |
| `./gradlew dokkaGeneratePublicationHtml --rerun` | Passes with no member module; it writes no page. |

No test failed or was skipped, the one made to fail apart. No run warned that the Kotlin Gradle plugin was loaded more
than once, and no workspace is left under `test-harness/build/testkit/projects`. Every run names one deprecation,
Gradle's own: the JDK 21 toolchain was installed by auto-provisioning, and the build declares no toolchain repository.
It is a known gap of the repository's build
([`../3-repository-build/consequences.md`](../3-repository-build/consequences.md#8-known-gaps), section 8).

### Nested-build run times

On one machine with a fast connection. Each class's time is from the task's test reports.

| Run | Time | Of which |
|---|---|---|
| The smoke test alone, with an empty TestKit home | 25 seconds | the producer 20 seconds, three consumers under 3 seconds each; the home then held 220 MB |
| `integrationTest` and `nonfunctionalTest`, the convention samples for the first time | 2 minutes 10 seconds | the smoke test 10 seconds; the Kotlin module sample 71 seconds, with the first compilation of the copied `build-logic` and the downloads; the plugin module sample 21 seconds for two publications; the configuration-cache sample 25 seconds for two runs; the home then held 1.1 GB |
| `integrationTest`, with the home filled | 51 seconds | the smoke test 10 seconds, the Kotlin module sample 23 seconds, the plugin module sample 15 seconds |
| `nonfunctionalTest`, with the home filled | 31 seconds | the configuration-cache sample 29 seconds |
| `integrationTest` and `nonfunctionalTest` with every test, with the home filled | 2 minutes 30 seconds | the smoke test 18.8 seconds, the Kotlin module sample 36.7 seconds, the plugin module sample 29.4 seconds; the configuration-cache sample 43.1 seconds, `NestedBuildNonFunctionalTest` 7.2 seconds, `PluginSourceNonFunctionalTest` 7.0 seconds, `ResolutionReportNonFunctionalTest` 1.0 second, `ThrowawayPgpKeyNonFunctionalTest` 0.7 seconds, `SampleProjectNonFunctionalTest` 0.5 seconds, and `ProjectWorkspaceNonFunctionalTest`, `PomFileNonFunctionalTest` and `TestReportsNonFunctionalTest` under 0.1 seconds each |

The first four rows are of eight of the smoke test's nineteen cases and, in the nonfunctional set, of the
configuration-cache sample alone. No task came near its 30-minute timeout.

A first run with every test, which fills the home, is derived from the last row, the way
[`plan.md`](plan.md#610-running-the-tests-and-what-they-cost) section 6.10 derives it:

- The first run that was measured took about 2 minutes 25 seconds: 25 seconds from an empty home (the first row) and the
  2 minutes 10 seconds of the second, less the 10 seconds of the smoke test's second run. With the home filled, the two
  tasks then took 51 + 31 = 82 seconds (the third and fourth rows), of which the Kotlin module, plugin module and
  configuration-cache samples took 23 + 15 + 29 = 67.
- In the last row the two tasks took 150 seconds and those three samples 109.2: the machine ran slower by 109.2 to 67,
  and at the earlier pace the two tasks take 150 × 67 / 109.2 = 92 seconds, under the 1 minute 57 seconds of A18.
- The two tasks have grown by 92 - 82 = 10 seconds, so a first run takes about 2 minutes 35 seconds. Three other runs of
  the same tests give 2 minutes 39 seconds to 2 minutes 42 seconds.
- Each is within the two to three minutes that `README.md` and `CONTRIBUTING.md` give for the first run.

### The first-run check of the tests' logging provider

The five steps of [`plan.md`](plan.md#614-the-tests-logging-provider) section 6.14, in their order, with the listener in
place and no logging system property on a `Test` task.

1. **`./gradlew :test-harness:clean`.** Passes; it removes `test-harness/build`, the test reports with it, and leaves
   the TestKit home, `build/testkit/home` of the root project.
2. **`./gradlew build`, then `./gradlew integrationTest nonfunctionalTest`.** Both pass, and neither console output
   holds a line containing `SLF4J(`. `PluginModuleConventionsIntegrationTest` parses the module metadata Gradle writes
   for the plugin module sample, so the reader that fails on a missing mandatory value reads real files.
3. **`grep -rl "SLF4J(" test-harness/build/test-results/`.** Finds no file, the binary output files included.
4. **The listener's tests in `test`.** `LogbackProviderSessionListenerGatingTest` passes: the listener is registered for
   the JUnit Platform launcher, slf4j's logger factory is `ch.qos.logback.classic.LoggerContext`, and neither
   `slf4j.provider` nor `slf4j.internal.verbosity` is left set. `LogbackProviderSessionListenerComponentTest` passes
   beside it, on properties of its own.
5. **The smoke test's `<system-out>`.** The report of `NestedBuildSmokeIntegrationTest` under
   `test-harness/build/test-results/integrationTest/` holds the harness's lines in `logback-test.xml`'s pattern: nine
   `info` lines from `ProjectWorkspace`, for the workspace and its eight samples, and twenty-one from `NestedBuild`,
   with one `warn` line for the passing build that `buildAndFail` is called on. The first is
   `INFO  c.s.t.s.build.ProjectWorkspace - created TestKit project` followed by the workspace's path.

The one line in a report that mentions slf4j is kotlin-logging's own,
`kotlin-logging: initializing... active logger factory: Slf4jLoggerFactory`, printed once per test JVM at the first use
of a logger. The standard error of the reports holds the XML parser's `[Fatal Error]` lines of the tests that parse a
malformed file or one with a DOCTYPE, and nothing else.

### The walkthrough of `CONTRIBUTING.md`'s test-set instructions

Its `build-logic` section and its commands table, followed by hand on `test-harness`, the first module that declares
sets.

- **Declaring the sets.** The module's script imports `com.spartanlabs.buildlogic.TestSet` and calls
  `testSets { declare(...) }` with its sets, as the section shows; the script compiles, and each declared set has its
  task, `<set>Test`, in the group `verification`.
- **`./gradlew componentTest`.** Runs the component set of `test-harness`, the one module that declares it. It does not
  run `build-logic`'s component set: `build-logic` is an included build, not a module, and its sets run under
  `./gradlew :build-logic:check`, which the commands table lists in its own row.
- **`./gradlew integrationTest`.** Runs the integration set of `test-harness`.
- **A set no module declares.** It has no task, which agrees with the table's "in each module that declares it": with
  the gating set left out of the module's declaration, `./gradlew gatingTest` fails with "Task 'gatingTest' not found in
  root project 'SpartanLabsBuildFramework' and its subprojects."
- **The sets and `check`.** `./gradlew build` runs the gating, component and deterministic sets through `test` and
  neither nested-build set.
- **Result.** No divergence: the instructions hold as written, and the test-set paragraph of the `build-logic` section
  is unchanged.
