# Issue #4 — The TestKit harness (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-4-test-harness`.
- **Consequences:** [`consequences.md`](consequences.md).

## As built

### The module

- `settings.gradle.kts` includes `test-harness`, the build's first project. `gradle/build.versions.toml` holds a
  `[versions]` table and the harness's four libraries, and `CatalogsGatingTest` pins its exact contents.
  `RootBuildFilesGatingTest` pins the root settings' list of included projects, `test-harness` alone.
- `test-harness/build.gradle.kts` is the script of plan section 6.1, in its final form, with the repository-files
  region of section 6.9: `buildframework.kotlin-jvm`, `buildframework.test-sets` and
  `buildframework.nested-build-tests`; Kotlin API version 2.4; `api(gradleTestKit())`, the four `implementation`
  libraries, `junit-platform-launcher` and logback as `testImplementation`; the gating, component, deterministic,
  integration and nonfunctional sets; `buildframework.repository.dir` and the copied files as inputs of
  `integrationTest` and `nonfunctionalTest`; the same property on `gatingTest` and `test`, with the script itself as
  their input; and the variable `ORG_GRADLE_PROJECT_harnessCanary`, with the value `planted`, added to the environment
  of `nonfunctionalTest`'s test JVM when the task executes. No `Test` task sets a logging system property.
- `LogbackProviderSessionListener`, in the test sources' package `com.spartanlabs.testing.support.harness`, is the
  listener of plan section 6.14: when the JUnit Platform launcher session opens it sets `slf4j.provider` to logback's
  provider and `slf4j.internal.verbosity` to `WARN`, makes slf4j bind, checks that it bound logback's `LoggerContext`
  and puts both properties back. The test resource
  `META-INF/services/org.junit.platform.launcher.LauncherSessionListener` registers it. It has two constructors: the
  public one without parameters, which `ServiceLoader` uses, works on the JVM's system properties and slf4j's own logger
  factory; the internal one takes the properties and the bind, and its component test runs `bindLogback` on properties
  and a logger factory of its own.

### The harness, `com.spartanlabs.testing.support.build`

- `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `PluginSource` (`Injected` and `Published`), `FileRepository`,
  `kotlinString`, `TestReports`, `ModuleMetadata`, `JarClasses`, `PomFile`, `ResolutionReport` with its script as the
  resource `resolution-report.gradle.kts`, and `ThrowawayPgpKey`, with the signatures of plan sections 6.2 to 6.6.
- `PluginSource.repositoryStatements()` returns its block line by line: for `Published`, the ten or more lines of the
  `exclusiveContent` block and `mavenCentral()`, each inner line indented relative to the first. `SampleProject.settings`
  indents those lines in both `repositories` blocks.
- Every generated text ends with a line break: the settings, `ResolutionReport.applyStatement` and the line
  `withGradleProperty` appends.
- `ModuleMetadata.parse` fails with an `IllegalArgumentException` for a value the module metadata specification makes
  mandatory that is absent or JSON `null`: a variant's `name`, a capability's `group`, `name` and `version`, a
  dependency's and a dependency constraint's `group` and `module`, and a file's `name`. The message names the entry, the
  file and the key, as plan section 6.5 gives it.
- `ResolutionReport.read` and `TestReports.resultClasses` take an empty project directory for a project at the
  workspace's root.
- `NestedBuild` takes the environment a nested build starts from as the last parameter of both constructors, the
  process environment by default, and gives its runner that environment without the `ORG_GRADLE_PROJECT_*` variables.
- `ProjectWorkspace.create` names a workspace `p-<label>-` and eight characters drawn at random from `0-9` and `a-z`.
  It creates the projects directory when it is missing and then the workspace's own directory, so a name in use is a
  failure, a `FileAlreadyExistsException`.
- `SampleProject` holds no path that leaves the build. `withFile` and `under` refuse a blank path, a backslash, an
  absolute path (a leading slash or a Windows drive prefix) and a `..` segment; `under` also refuses a directory that
  ends with a slash; and `multiProject` takes as a module's name a letter or digit followed by letters, digits, `.`,
  `_` or `-`.

### The tests

- Gating set, three classes and 16 tests: `BuildSupportGatingTest` in `com.spartanlabs.testing.gating.build`, with one
  check of each part of the harness (12 tests), and in `com.spartanlabs.testing.gating.harness`
  `LogbackProviderSessionListenerGatingTest` (3), on the state the listener left in the running test JVM, and
  `TestSetsGatingTest` (1), on the set folders of the module's test sources against the sets its build script declares.
- Component set, thirteen classes and 127 tests: in `com.spartanlabs.testing.component.build` the component tests of
  `FileRepository` (3), `JarClasses` (7), `ModuleMetadata` (23), `NestedBuild` (9), `PomFile` (12), `ProjectWorkspace`
  (22), `ResolutionReport` (10), `TestReports` (11) and `ThrowawayPgpKey` (9); `BuildLogicSourceComponentTest` (7) in
  `com.spartanlabs.testing.component.buildlogic`; and `HarnessLogsComponentTest` (6),
  `LogbackProviderSessionListenerComponentTest` (6) and `PublishedFilesComponentTest` (2) in
  `com.spartanlabs.testing.component.harness`. `NestedBuildComponentTest` gives each `NestedBuild` an environment of its
  own and reads the runner's TestKit directory through TestKit's own `DefaultGradleRunner`, in one function: the public
  `GradleRunner` has no reader for it.
- Deterministic set, eleven classes and 91 tests: in `com.spartanlabs.testing.deterministic.build` the deterministic
  tests of `kotlinString` (`KotlinTextDeterministicTest`, 8), `FileRepository` (5), `PluginSource` (14), `SampleProject`
  (42), `NestedBuild` (3, the environment scrub on a given map), `ThrowawayPgpKey` (2), `ResolutionReport` (5),
  `ModuleMetadata` (4) and `PomFile` (1); `ConventionSamplesDeterministicTest` (5) in
  `com.spartanlabs.testing.deterministic.buildlogic`; and `PublishedFilesDeterministicTest` (2) in
  `com.spartanlabs.testing.deterministic.harness`. `SampleProject` and `PluginSource` have no class in the component
  set.
- Integration set, three classes and 31 tests: `NestedBuildSmokeIntegrationTest` with 19,
  `KotlinModuleConventionsIntegrationTest` with 5 and `PluginModuleConventionsIntegrationTest` with 7. Beside the cases
  of plan section 6.8, the smoke test has five: the producer's Gradle user home is the directory the system property
  `buildframework.testkit.home` names; `NestedBuild.run` returns the result of a failing build and of a passing one;
  `NestedBuild.build` throws TestKit's `UnexpectedBuildFailure` on a failing build; a multi-line value written with
  `withGradleProperty` and `ThrowawayPgpKey.asPropertyValue` is the Gradle property a nested build reads; and a
  two-module sample from `SampleProject.multiProject` builds with a task of each module in the result. Its workspace
  holds six builds: the producer, the three consumers, the property sample and the two-module sample. The fourteenth
  case runs the first consumer once more: `NestedBuild.buildAndFail` throws TestKit's `UnexpectedBuildSuccess` on a
  passing build.
- Nonfunctional set, nine classes and 27 tests: `ConfigurationCacheNonFunctionalTest` (4) in
  `com.spartanlabs.testing.nonfunctional.buildlogic`, and in `com.spartanlabs.testing.nonfunctional.build` the tests of
  the harness's security controls: `NestedBuildNonFunctionalTest` (6), the environment scrub seen from a nested build;
  `ThrowawayPgpKeyNonFunctionalTest` (3), the key kept out of the log; `PomFileNonFunctionalTest` (1) and
  `TestReportsNonFunctionalTest` (2), external entities refused; `SampleProjectNonFunctionalTest` (4), the containment
  of a sample in its workspace and the refusal of a repository declared in a project;
  `ProjectWorkspaceNonFunctionalTest` (1), the containment of a workspace's deletion; `PluginSourceNonFunctionalTest`
  (2), the file repositories as the only source of their groups; and `ResolutionReportNonFunctionalTest` (4), the report
  script under the configuration cache.
- Test support: `PublishedFiles.kt`, `HarnessLogs.kt` and `LogbackProviderSessionListener` in
  `com.spartanlabs.testing.support.harness`; `BuildLogicSource` and `ConventionSamples` in
  `com.spartanlabs.testing.support.buildlogic`. The three consumers of the smoke test share the root project name
  `consumer`.

### Test sets and security controls (stage `sets`)

What each step of the stage built, in the plan's order.

- **`nested-build`.** `NestedBuild.kt`: the parameter `environment`, last on both constructors, and the runner's
  `withEnvironment(scrubbedEnvironment(environment))`, with the KDoc of both. `NestedBuildComponentTest`: every
  `NestedBuild` it makes gets the test's own environment, the runner case asserts that environment scrubbed, and three
  runner cases are new.
- **`workspace`.** `ProjectWorkspace.kt`: `create` with the random name and the two directory calls, `randomSuffix`,
  `SUFFIX_ALPHABET` and `SUFFIX_LENGTH`. `ProjectWorkspaceComponentTest`: the name pattern `p-sample-[0-9a-z]{8}` and
  the case `create fails with an IOException when the projects directory runs through a regular file`.
- **`containment`.** `SampleProject.kt`: `requireInsideTheBuild`, which `withFile` and `under` call first, `under`'s
  check of a trailing slash, `MODULE_NAME` and `multiProject`'s check of each module's name, with their KDoc.
  `SampleProjectComponentTest`: the stricter forms of the two refusal cases, each followed by its case of the accepted
  names.
- **`sets`.** `test-harness/build.gradle.kts`: the header comment's sentence on the sets, `declare` of the five sets,
  logback as `testImplementation`, and the region "the repository files the gating tests read".
- **`deterministic`.** The nine classes of the deterministic set, new. `PluginSourceComponentTest` and
  `SampleProjectComponentTest` are deleted, their tests now in `PluginSourceDeterministicTest`,
  `FileRepositoryDeterministicTest` and `SampleProjectDeterministicTest`. The tests that moved leave
  `NestedBuildComponentTest` (two), `ResolutionReportComponentTest` (three) and `ThrowawayPgpKeyComponentTest` (one).
  New beside the 56 moved ones, 14: the eight cases of `KotlinTextDeterministicTest`, `the maven statement names the
  repository and its directory as a file URI` in `FileRepositoryDeterministicTest`, `a plugin management statement of
  several lines is indented line by line and an empty line stays empty` in `SampleProjectDeterministicTest`, the three
  cases of `ModuleMetadataDeterministicTest` and the one of `PomFileDeterministicTest`.
- **`component`.** `ModuleMetadataComponentTest`: the case `a field that is not an array and an element that is not an
  object give no entry`, last, and the class KDoc.
- **`listener`.** `LogbackProviderSessionListener.kt`: the internal constructor, the public one, `bindLogback` and
  `withProperties`. `LogbackProviderSessionListenerComponentTest` is rewritten on properties of the test's own, and its
  three checks of the running test JVM are `LogbackProviderSessionListenerGatingTest`.
- **`gating`.** `BuildSupportGatingTest` and `TestSetsGatingTest`, new.
- **`nonfunctional`.** The five nonfunctional classes of `com.spartanlabs.testing.nonfunctional.build`, new, and in the
  build script the last sentence of logback's comment and the region "the planted project-property variable".
- **`smoke`.** `NestedBuildSmokeIntegrationTest`: the case `buildAndFail on a passing build throws TestKit's
  UnexpectedBuildSuccess`, after the case of `build` on a failing build, with its import and the class KDoc's sentence.
- **`docs`.** `README.md`: the sentence after `./gradlew build` names the gating, component and deterministic tests.
  `CONTRIBUTING.md`: the commands table's last row is `./gradlew :test-harness:test`. `CHANGELOG.md`: the
  `test-harness` entry names the module's sets and the nonfunctional tests of its security controls.
- **`record`.** The stage's commands, under [Verification](#the-commands-of-stage-sets) below.

### Seams and coverage (stage `coverage`)

What each step of the stage built, in the plan's order. The number after a test class is its tests as the class now
stands.

- **`workspace`.** `ProjectWorkspace.kt`: `create` takes `random`, the source of the suffix's characters, last, Kotlin's
  default source by default; `close()` deletes through the internal `close(delete)` and the private `deleteTree`, which
  enters no link, each entry with `deleteEntry`: when `Files.delete` fails with an `AccessDeniedException`, as it does
  on Windows for an entry marked read-only, the mark is taken off the entry itself, never off what a link points at, and
  the deletion is tried once more; and `write`'s `@return` names the `InvalidPathException`. `HarnessLogs.kt`, new test
  support in `com.spartanlabs.testing.support.harness`: `recordingHarnessLogs`, `text()` and `levelsAndMessages()`, the
  recorder `ThrowawayPgpKeyNonFunctionalTest` held until now, with a component test of its own,
  `HarnessLogsComponentTest` (6), new. `ProjectWorkspaceComponentTest` (22): every `create` takes a seeded source, the
  label case is renamed with four more labels, and nine cases are new, one of them closing a workspace that holds a
  read-only file in a sub-directory, which leaves nothing and logs nothing. The other classes that create a workspace
  over a temporary directory pass a seeded source as well: the component tests of `NestedBuild`, `ResolutionReport`,
  `TestReports` and `BuildLogicSource`, and `BuildSupportGatingTest`. `ProjectWorkspaceNonFunctionalTest` (1), new. In
  the build script, logback's comment says "the tests record the harness's log events".
- **`file-repository`.** `FileRepository.kt`: the primary constructor takes `url: URI`, a secondary one takes the
  directory, and `mavenStatement()` writes the URL. `FileRepositoryComponentTest` (3), new.
  `FileRepositoryDeterministicTest` (5) is rewritten over literal URIs; `PluginSourceDeterministicTest` (14) and
  `SampleProjectDeterministicTest` take literal URIs and write their expected texts out, the first without its case on
  a directory's file URI and with a case on escaping, the second with a case on an included module's name; and
  `BuildSupportGatingTest`'s repository is a literal URI.
- **`key`.** `ThrowawayPgpKey.generate` takes `creationTime` and `random`, dates the key and its self-certification
  with the first and draws every random value from the second. `ThrowawayPgpKeyComponentTest` (9) is rewritten on a
  fixed time and a seeded source; `ThrowawayPgpKeyDeterministicTest` (2) has one case more;
  `ThrowawayPgpKeyNonFunctionalTest` (3) has two; and `BuildSupportGatingTest` generates its key from a fixed time and
  a seeded source.
- **`sample-project`.** `SampleProject.kt`: `DEVICE_NAME`; `requireInsideTheBuild` refuses a name Windows keeps for a
  device; `MODULE_NAME` refuses a trailing dot; `multiProject` refuses the module name `buildSrc` in any case
  (`BUILD_LOGIC_DIRECTORY`), the directory Gradle keeps for a build's own build logic, and checks each module's name as
  a path too; and the KDoc of `withFile`, `under` and `multiProject`. `SampleProjectDeterministicTest`: the module-name
  case is renamed, with six more names, `buildSrc` and `BuildSrc` among them, and the three messages, four more names
  are accepted, `buildSrc2` among them, and two device cases are new.
- **`runner-report`.** `NestedBuild`'s runner calls `withDebug(false)`; `ResolutionReport.applyStatement` refuses an
  empty list, which the KDoc of `SampleProject.withResolutionReport` names too; and the KDoc of `ModuleMetadata` and of
  `TestReports` each names one more edge value, an unquoted literal and a test case without a `classname`.
  `NestedBuildComponentTest` (9): the published-source case also asserts the environment and the debug flag, and a case
  on what the scrub logs is new. `NestedBuildDeterministicTest` (3), `ResolutionReportDeterministicTest` and
  `SampleProjectDeterministicTest` have one case more each.
- **`scrub-kdoc`.** `NestedBuildDeterministicTest`: the class KDoc names what the scrub removes and what it keeps, a
  name that only holds the prefix further in, or lacks its last underscore, among the kept ones.
- **`readers`.** New cases in the readers' component classes: `ResolutionReportComponentTest` (10) four,
  `TestReportsComponentTest` (11) three, with the parser's exception asserted in two more and its import of
  `kotlin.test.assertTrue` gone with the last call, `ModuleMetadataComponentTest` (23) six, with two more missing values
  asserted, `PomFileComponentTest` (12) four and `JarClassesComponentTest` (7) one, with the entry order and the short
  entry's message. `ResolutionReportDeterministicTest` (5) and `ModuleMetadataDeterministicTest` (4) have one case more
  each and `SampleProjectDeterministicTest` (42) three; `TestReportsNonFunctionalTest` (2) refuses the report through
  the workspace's overload too; and `BuildSupportGatingTest` dates its zip entry.
  `PluginModuleConventionsIntegrationTest` (7) has one case more, after its third: the implementation's POM holds the
  sample's name and description, the implementation's and the marker's version-level `maven-metadata.xml` give the build
  number 1, and the module metadata gives `apiElements` the usage `java-api` and a jar and `runtimeElements` the usage
  `java-runtime`. Its class KDoc says that every method reads the files of the second publication.
- **`support`.** `ConventionSamples.kt`: `nestedBuildTest(set, className)` takes the place of
  `GREETER_INTEGRATION_TEST`, so sample one's classes of both declared sets assert the endings of the two TestKit
  properties, and `KotlinModuleConventionsIntegrationTest`'s first case says so in a comment.
  `PublishedFilesDeterministicTest` (2), `PublishedFilesComponentTest` (2) and `ConventionSamplesDeterministicTest` (5),
  new. `LogbackProviderSessionListenerComponentTest` (6) has three cases more, and `BuildLogicSourceComponentTest` (7)
  two, with the exception asserted for a repository without `src/main`. The KDoc of
  `BuildLogicSource.REPOSITORY_PROPERTY` names the four tasks the build script sets the property on. In the build
  script, the directory `src/test/kotlin/com/spartanlabs/testing` is an input of `gatingTest` and `test`, with
  `ignoreEmptyDirectories(false)`, so a set folder that holds no file is part of it.
- **`nonfunctional`.** In the build script, the region "the planted environment variables", with the second variable
  `HARNESS_KEPT`. `NestedBuildNonFunctionalTest` (6) is rewritten over seven nested builds;
  `SampleProjectNonFunctionalTest` (4) has the two cases of a repository declared in a project; and
  `PluginSourceNonFunctionalTest` (2) and `ResolutionReportNonFunctionalTest` (4) are new, with two nested builds each.
- **`smoke`.** `NestedBuildSmokeIntegrationTest` (19), over eight builds. Every consumer runs through the constructor
  of `NestedBuild` that takes a plugin source, each consumer's source kept under its directory. The empty repository's
  directory is `empty repo$x`, and `consumer-empty`'s repository also lists the group `a$b"c\d`. `consumer-two` is a
  published source over two file repositories that requests the plugin without applying it, and `consumer-managed`
  takes its plugin's version from a `pluginManagement` statement of the settings. The property sample's
  `gradle.properties` holds an earlier line for the multi-line property and a generated key, whose SHA-256 digest its
  script prints. The multi-project sample holds the ten modules of `MODULE_NAMES`, each with one task, and the modules
  `api` and `app`, with the resolution report applied from `app`'s build script; it runs once, for the two cases that
  read it. The case of the empty repository also asserts `repo$x` in the output; the case of `build` on a failing
  build records the harness's log and asserts the exception's message and the one warning with its throwable; the case
  of `buildAndFail` on a passing build asserts `BUILD SUCCESSFUL` in the exception's message; the property case is
  renamed and compares the key's digest; and the multi-project case is renamed and asserts the task of each of the ten
  modules. Five cases are new: the stand-in's API variant in the consumer's report, the plugin resolved over two
  repositories, the version taken from `pluginManagement`, the workspace under the directory the projects property
  names, and the report applied from a module's build script, which runs after the jar it resolves.
- **`docs`.** `CHANGELOG.md`: the `test-harness` entry's list of security controls names the containment of a
  workspace's deletion, the file repositories as the only source of the groups they list, and the refusal of a
  repository declared in a project.
- **`record`.** The stage's commands, under [Verification](#the-commands-of-stage-coverage) below, and the run times
  and the first run's cost under [Nested-build run times](#nested-build-run-times).

### `build-logic`

- `componentTest`'s description reads "Component - each convention applied by id to an in-memory project, and the test
  JVM's environment."
- The test of `PublicationConventionComponentTest` is named `dokka - the theme comes from the root project directory and
  the footer is the build's constant`; its assertions are unchanged.

## Assumptions

The outcome of each assumption of [`plan.md`](plan.md#3-assumptions) section 3, as the first run of its stage showed it.

- **A1** (`api(gradleTestKit())` reaches a consumer): not settled here; the first consumer settles it.
  `./gradlew :test-harness:outgoingVariants --variant apiElements` shows the variant `apiElements` with the artifact
  `build/libs/test-harness-1.0.0-SNAPSHOT.jar`, the capability `io.github.spartanlaboratories:test-harness:1.0.0-SNAPSHOT`
  and the attributes `org.gradle.category=library`, `org.gradle.dependency.bundling=external`,
  `org.gradle.jvm.environment=standard-jvm`, `org.gradle.jvm.version=21`, `org.gradle.libraryelements=jar`,
  `org.gradle.usage=java-api` and `org.jetbrains.kotlin.platform.type=jvm`. The report lists no dependency of a variant,
  and `./gradlew :test-harness:dependencies --configuration apiElements` prints "No dependencies" (`gradleTestKit()` is a
  file dependency, which that report does not list), so neither shows whether TestKit travels with the variant. The
  configuration `api` exists: the script's `api(gradleTestKit())` compiles and the module builds.
- **A2** (Kotlin 2.5.0 compiles the module at API version 2.4 beside both standard libraries): holds.
  `:test-harness:compileKotlin` and `:test-harness:compileTestKotlin` succeed and print no warning.
- **A3** (`kotlinx-serialization-json` 1.13.0 and `bcpg-jdk18on` 1.87 compile and run under Kotlin 2.5.0 at API version
  2.4): holds. `./gradlew :test-harness:componentTest` compiles `ModuleMetadata` and `ThrowawayPgpKey` with no warning and
  their component tests pass: the module metadata is read as a JSON tree, and a generated key is read back with
  BouncyCastle 1.87.
- **A4** (the sample task `printToolchain` is configuration-cache compatible): holds. In the smoke test the stand-in
  producer runs with `org.gradle.configuration-cache=true` and `publishAllPublicationsToTestRepository printToolchain`
  succeeds with `:printToolchain` `SUCCESS`; the test asserts nothing about the cache, and a build whose entry is
  discarded succeeds too, so that run alone does not show it. The producer's build script, settings and
  `gradle.properties` were therefore run twice by hand outside the tests, on Gradle 9.7.1: the first run prints
  "Configuration cache entry stored." and the second "Configuration cache entry reused.", with `printToolchain` printing
  its lines in both and no configuration-cache problem in either. That hand run's daemon was not a JDK 21, so it shows
  the cache and nothing about A9.
- **A5** (a `-SNAPSHOT` plugin resolves by its marker from a file repository through `pluginManagement` with
  `exclusiveContent`, and the failure names the artifact and the repository): holds. The consumer resolves and applies
  the stand-in plugin, whose per-run value is in its output; the consumer over an empty repository fails with `could not
  resolve plugin artifact 'invalid.harness.standin.greeter:invalid.harness.standin.greeter.gradle.plugin:1.0.0-SNAPSHOT'`
  and names `standin-repo`; neither failing consumer's output names the Gradle Plugin Portal. The assertions are the
  plan's, unchanged.
- **A9** (`isCurrentJvm` prints `true` for the launcher of the JDK the nested daemon runs on): holds on Gradle 9.7.1. The
  producer prints `toolchain.language=21` and `toolchain.current=true`, and its `toolchain.path` is the test JVM's
  `java.home`.
- **A6** (Dokka 2.3.0 with `failOnWarning` and `reportUndocumented` documents the plugin module sample with text
  placeholders for the stylesheet and the logo): holds. Sample two publishes its `-javadoc.jar` in both runs.
- **A7** (configuring detekt with a missing baseline file does not fail a build that never runs `check`): holds. Both
  publications of sample two succeed with no baseline file in the workspace, and no detekt task runs in either.
- **A8** (the copy of `build-logic` compiles inside a sample on the JDK 21 nested daemon with the catalogs one directory
  up, and the conventions apply there): holds, in each of the three workspaces.
- **A10** (`import com.spartanlabs.buildlogic.TestSet` and `testSets { declare(...) }` work in a module build script as
  `CONTRIBUTING.md` says): holds. `test-harness/build.gradle.kts` declares its sets that way, and the walkthrough below
  found no divergence.
- **A11** (the nested paths stay under the 260-character limit on Windows with the short labels): holds on this machine,
  with a repository root path of 50 characters and the labels `smoke`, `km`, `pm` and `cc`: every nested build, Dokka's
  included, ran, and every workspace was deleted when its test class ended.
- **A12** (with the provider named by the launcher session listener and no system property on the `Test` tasks, no copy
  of slf4j in the module's test JVMs prints a line): holds. The first-run check below finds no line containing `SLF4J(`
  on the console of `./gradlew build` or of `./gradlew integrationTest nonfunctionalTest`, and none in any file under
  `test-harness/build/test-results/`; slf4j is bound to logback's `LoggerContext` in the component set and logback is
  the backend of the tests that start nested builds.
- **A13** (a variable `ORG_GRADLE_PROJECT_harnessCanary` in a nested build's environment is the Gradle property
  `harnessCanary` that `providers.gradleProperty("harnessCanary")` reads in that build): holds on Gradle 9.7.1. Both
  cases of `NestedBuildNonFunctionalTest` pass in `nonfunctionalTest`, whose test JVM holds the variable with the value
  `planted`: the sample run through `NestedBuild` prints `canary=null`, and the same sample, run with the variable
  passed back to the runner beside the scrubbed environment, prints `canary=planted`.
- **A14** (a repository that a project's build script, or a plugin the project applies, adds under
  `FAIL_ON_PROJECT_REPOS` fails the build while the project is configured, so `buildAndFail("help")` shows it): holds on
  Gradle 9.7.1. Both cases of `SampleProjectNonFunctionalTest` pass with the plan's wording and task: the output of
  `help` holds "Build was configured to prefer settings repositories over project repositories but repository
  'MavenRepo' was added by", for a build script that declares `mavenCentral()` under the injected source's settings and
  for a plugin that adds it under the published source's.
- **A15** (the variant the smoke test's positive consumer selects from the stand-in, and the report of the
  multi-project sample's `app`): holds, both halves, with the plan's names. In the consumer's `compileClasspath` report
  the one variant of `invalid.harness.standin:standin:1.0.0-SNAPSHOT` has the source `module`, the name `apiElements`,
  the one capability `invalid.harness.standin:standin:1.0.0-SNAPSHOT` and `org.gradle.usage=java-api`. In the
  multi-project sample, the command `describe :app:resolutionReport` runs `:api:jar`, which it does not name, before
  `:app:resolutionReport`, and the report of `app`'s `runtimeClasspath` holds a variant of the project `api` with the
  source `project` and the file `api.jar`. The report script declares no input beyond the ones it had.
- **A16** (Maven Central serves the Kotlin plugin's marker and `kotlin-stdlib` 2.5.0, and neither resolves through a
  published source whose file repository lists the group `org.jetbrains.kotlin`): holds. Both builds of
  `PluginSourceNonFunctionalTest` fail, the first with "could not resolve plugin artifact
  'org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin:2.5.0'" and the second with "Could not find
  org.jetbrains.kotlin:kotlin-stdlib:2.5.0", the plan's wording.
- **A17** (Gradle's failure for an unresolved plugin names each repository it searched with its URL, and a content
  filter takes a group holding `$`, `"` and `\` as written): holds. `consumer-empty`, whose settings hold the directory
  `empty repo$x` and the group `a$b"c\d`, reaches its unresolved marker, and its output holds `repo$x`.
- **A18** (with the whole of stage `coverage` in, `integrationTest` and `nonfunctionalTest` take under 1 minute 57
  seconds together with the TestKit home filled, at the pace of the runs that measured the first run's cost, so a
  first run takes under three minutes on a fast connection): holds. The two tasks took 1 minute 35 seconds and 58
  seconds, about 99 seconds at that pace, which puts a first run at about 2 minutes 42 seconds: the figures and the
  arithmetic are under [Nested-build run times](#nested-build-run-times). The two to three minutes of `README.md` and
  `CONTRIBUTING.md` stand.

## Deviations

1. **`SampleProject.kt` arrives with the module stage, in part.** [`plan.md`](plan.md#7-file-by-file-changes) section 7
   creates `SampleProject.kt` in the stage `samples`, and the stage `module` holds `ProjectWorkspace.write(sample:
   SampleProject)` and the component test of `write`, which cannot compile without the type. The stage `module` therefore
   creates `SampleProject.kt` with what `write` and its test use, the class with `files`, `withFile` and `EMPTY`, and the
   stage `samples` adds the rest of section 6.3 to it. The finished file is the plan's; only the stage a part of it
   arrives in differs.
2. **The smoke test has five cases more than the plan lists.** [`plan.md`](plan.md#68-the-smoke-test) section 6.8 and
   section 9 give `NestedBuildSmokeIntegrationTest` eight methods. It has thirteen: the five named under "The tests"
   above run parts of the harness that no other test hands to a real nested build, `NestedBuild.run`, the exception
   `NestedBuild.build` rethrows, the TestKit directory taken from the system property, the `.properties` exchange of
   `withGradleProperty` and `asPropertyValue`, and `SampleProject.multiProject` with the `include` lines of the
   settings. For the first of them the producer's script departs from section 6.8's text by one input of its
   `PrintToolchain` task and one printed line, `gradle.user.home`. The property sample prints its value in Base64 on one
   line, so the test compares the value's line breaks as the build read them.
3. **`RootBuildFilesGatingTest` has one test more.** [`plan.md`](plan.md#7-file-by-file-changes) section 7 changes
   `CatalogsGatingTest` alone among `build-logic`'s gating tests. `RootBuildFilesGatingTest` also has the test `the root
   settings include the project test-harness alone`, beside the one that pins the included builds: without it the
   `include("test-harness")` of the root settings could be dropped, and the module with its tests leave `./gradlew
   build`, with every gating test passing.

## Findings

1. **A `slf4j.provider` system property on a `Test` task reaches Gradle's own test worker.** With
   `systemProperty("slf4j.provider", "ch.qos.logback.classic.spi.LogbackServiceProvider")` on the module's `Test` tasks,
   every test task of `test-harness` prints, as its worker JVM starts, `SLF4J(E): Failed to instantiate the specified
   SLF4JServiceProvider (ch.qos.logback.classic.spi.LogbackServiceProvider)` and the stack trace of a
   `ClassNotFoundException`, from `org.gradle.process.internal.worker.messaging.WorkerConfigSerializer`: Gradle's worker
   has its own copy of slf4j in a class loader that does not hold logback, reads the same system property, fails to load
   the named provider and falls back to its own. The task does not fail.

   **Outcome: closed.** The module sets no such property. `LogbackProviderSessionListener` names logback only while
   slf4j binds ([`plan.md`](plan.md#614-the-tests-logging-provider) section 6.14), and the first-run check below finds
   no slf4j line on the console or in a test report, with logback the tests' backend. `CONTRIBUTING.md` tells a module
   whose tests want logback to name it the same way.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain from the Gradle user home.

| Command | Outcome |
|---|---|
| `./gradlew build` | passed; runs `:test-harness:test` (the gating, component and deterministic sets, 234 tests in twenty-seven classes) and `:build-logic:test` (101 tests in fourteen classes: six gating, six component, two deterministic); runs neither nested-build set; stores the configuration cache entry |
| `./gradlew build`, again | passed; "Configuration cache entry reused.", every task up to date |
| `./gradlew componentTest` | passed; ran `:test-harness:componentTest`, the 129 tests the component set held before stage `sets`; the set's 127 tests have since run in `:test-harness:test` |
| `./gradlew :test-harness:gatingTest :test-harness:deterministicTest` | passed; `gatingTest` ran 16 tests in three classes and `deterministicTest` 90 tests in eleven classes |
| `./gradlew :test-harness:integrationTest` | passed; 31 tests in three classes, in 1 minute 35 seconds |
| `./gradlew nonfunctionalTest` | passed; ran `:test-harness:nonfunctionalTest`, the 4 tests of the one class the set held before stage `sets`, in 31 seconds |
| `./gradlew :test-harness:nonfunctionalTest` | passed; 27 tests in nine classes, in 58 seconds |
| `./gradlew integrationTest nonfunctionalTest` | passed; ran both tasks in 1 minute 35 seconds, before stage `sets`, with eight of the smoke test's cases and the nonfunctional set's one class |
| `./gradlew dokkaGeneratePublicationHtml` | passed with no member module; it wrote no page |

No warning that the Kotlin Gradle plugin was loaded more than once appeared in any run. Every run names one deprecation,
Gradle's own: the JDK 21 toolchain it uses was installed by auto-provisioning, and the build declares no toolchain
repository.

### Nested-build run times

| Run | Time | Of which |
|---|---|---|
| `./gradlew :test-harness:integrationTest`, the smoke test alone, with an empty TestKit home | 25 seconds | the producer 20 seconds, the three consumers under 3 seconds each; the home held 220 MB afterwards |
| `./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest`, the first run of the convention samples | 2 minutes 10 seconds | the smoke test 10 seconds; the Kotlin module sample 71 seconds, with the first compilation of the copied `build-logic` and the downloads; the plugin module sample 21 seconds for two publications; the configuration-cache sample 25 seconds for two runs; the home held 1.1 GB afterwards |
| `./gradlew integrationTest`, with the home filled | 51 seconds | the smoke test 10 seconds, the Kotlin module sample 23 seconds, the plugin module sample 15 seconds |
| `./gradlew nonfunctionalTest`, with the home filled | 31 seconds | the configuration-cache sample 29 seconds |
| `./gradlew integrationTest nonfunctionalTest`, with the home filled, after `./gradlew :test-harness:clean` | 1 minute 35 seconds | the smoke test 12 seconds, the Kotlin module sample 26 seconds, the plugin module sample 18 seconds, the configuration-cache sample 35 seconds |
| `./gradlew :test-harness:integrationTest`, with the home filled and the smoke test's thirteen cases | 1 minute 15 seconds | the smoke test 18 seconds, the Kotlin module sample 29 seconds, the plugin module sample 23 seconds |
| `./gradlew :test-harness:integrationTest`, with the home filled and the smoke test's fourteen cases | 50 seconds | the smoke test 12 seconds, the Kotlin module sample 21 seconds, the plugin module sample 14 seconds |
| `./gradlew :test-harness:nonfunctionalTest`, with the home filled and the set's six classes | 38 seconds | the configuration-cache sample 27 seconds; the two nested builds of the environment-scrub sample 7 seconds; the four other classes under half a second together |
| `./gradlew :test-harness:integrationTest`, with the home filled and the smoke test's eighteen cases | 1 minute 38 seconds | the smoke test 25 seconds, the Kotlin module sample 41 seconds, the plugin module sample 26 seconds |
| `./gradlew :test-harness:nonfunctionalTest`, with the home filled and the set's nine classes | 1 minute 11 seconds | the configuration-cache sample 41 seconds; the seven nested builds of the environment-scrub sample 12 seconds; the two of the exclusive file repository 5 seconds; the two of a repository declared in a project and the two of the report under the configuration cache 3 seconds each; the four other classes just over a second together |
| `./gradlew :test-harness:integrationTest`, with the home filled and the smoke test's nineteen cases | 1 minute 35 seconds | the smoke test 26.1 seconds, the Kotlin module sample 39.8 seconds, the plugin module sample 25.4 seconds |
| `./gradlew :test-harness:nonfunctionalTest`, with the home filled, after it | 58 seconds | the configuration-cache sample 38.3 seconds; `PluginSourceNonFunctionalTest` 7.6 seconds; `NestedBuildNonFunctionalTest` 6.8 seconds; `ResolutionReportNonFunctionalTest` 1.0 second; `ThrowawayPgpKeyNonFunctionalTest` 0.8 seconds; `SampleProjectNonFunctionalTest` 0.6 seconds; `ProjectWorkspaceNonFunctionalTest` 0.2 seconds; `PomFileNonFunctionalTest` and `TestReportsNonFunctionalTest` about 0.05 seconds each |

The times are of one machine with a fast connection; none came near the 30-minute timeout of a task. The first five rows
were measured with eight of the smoke test's cases; the five that came next start five short nested builds, about a
second each, and the fourteenth one more. The seventh and eighth rows are the measurement of stage `sets`. The last
four are of stage `coverage`: the ninth and tenth with the smoke test's eighteen cases, when the two convention samples
and the configuration-cache sample took 41, 26 and 41 seconds, and the last two with the whole stage in, one run after
the other, each task's time as Gradle gives it for the build and each class's time read from the task's test reports.

The first run's cost is derived from the last two rows, which leave the TestKit home as it is, the way
[`plan.md`](plan.md#610-running-the-tests-and-what-they-cost) section 6.10 derives it:

- A first run was measured at about 2 minutes 25 seconds: 25 seconds for the smoke test alone from an empty home (the
  first row) and 2 minutes 10 seconds for the first run of the convention samples (the second), of which the smoke
  test's second run took 10. With the home filled, the two tasks then took 51 + 31 = 82 seconds (the third and fourth
  rows), and the three samples stage `coverage` does not change, the Kotlin module sample, the plugin module sample and
  the configuration-cache sample, took 23, 15 and 29 seconds of them, 67 together.
- In the last two rows the two tasks took 95 + 58 = 153 seconds, and those three samples 39.8, 25.4 and 38.3 seconds,
  103.5 together: the machine ran slower by 103.5 to 67.
- At the earlier pace the two tasks take 153 × 67 / 103.5 = 99 seconds, under the 1 minute 57 seconds of A18.
- The two tasks have grown by 99 - 82 = 17 seconds, so a first run takes about 2 minutes 25 seconds and 17 seconds,
  2 minutes 42 seconds. That is under three minutes: A18 holds, and the two to three minutes that `README.md` and
  `CONTRIBUTING.md` give for the first run stand.

### The first-run check of the tests' logging provider

The five steps of [`plan.md`](plan.md#614-the-tests-logging-provider) section 6.14, in their order, with the listener
in place and no logging system property on the `Test` tasks. The check was run before stage `sets`, and its counts and
class names are of that run: the three checks of step 4 are `LogbackProviderSessionListenerGatingTest` since, and what
the commands of stage `sets` showed of slf4j is under [The commands of stage `sets`](#the-commands-of-stage-sets).

1. **`./gradlew :test-harness:clean`.** Passed; `test-harness/build` was gone afterwards, so every test task of the
   module ran and wrote its reports afresh. The TestKit home, `build/testkit/home` of the root project, stayed.
2. **`./gradlew build`, then `./gradlew integrationTest nonfunctionalTest`.** Both passed: `:test-harness:test` ran the
   component set, 129 tests in twelve classes, and the second command ran the integration set's three classes and the
   nonfunctional set's one. Neither console output holds a line containing `SLF4J(`.
   `PluginModuleConventionsIntegrationTest` parses the module metadata Gradle writes for the plugin module sample, and
   its six tests pass with the reader that fails on a missing mandatory value.
3. **`grep -rl "SLF4J(" test-harness/build/test-results/`.** Finds no file, the binary output files included.
4. **The listener's component test in `test`.** `LogbackProviderSessionListenerComponentTest` passed with its three
   tests: the listener is registered for the JUnit Platform launcher, slf4j's logger factory is
   `ch.qos.logback.classic.LoggerContext`, and neither `slf4j.provider` nor `slf4j.internal.verbosity` is left set.
5. **The smoke test's `<system-out>`.** The report of `NestedBuildSmokeIntegrationTest` under
   `test-harness/build/test-results/integrationTest/` holds the harness's lines in `logback-test.xml`'s pattern: with
   the smoke test's thirteen cases, seven `info` lines from `ProjectWorkspace` and seventeen from `NestedBuild`, the
   first of them `INFO  c.s.t.s.build.ProjectWorkspace - created TestKit project` followed by the workspace's path,
   and one `warn` line from `NestedBuild` for the build that fails where `build` was called.

The one line in a report that mentions slf4j is kotlin-logging's own, `kotlin-logging: initializing... active logger
factory: Slf4jLoggerFactory`, printed once per test JVM at the first use of a logger. The standard error of the reports
holds the XML parser's `[Fatal Error]` lines of the tests that parse a malformed file or one with a DOCTYPE, and nothing
else. With the smoke test's thirteen cases, `./gradlew :test-harness:integrationTest` and `./gradlew build` print no
line containing `SLF4J(` either, and no file under `test-harness/build/test-results/` holds one.

### The walkthrough of `CONTRIBUTING.md`'s test-set instructions

Followed by hand on `test-harness`, against `CONTRIBUTING.md` as it stood before this change, when the module declared
the component, integration and nonfunctional sets. Since stage `sets` it declares the gating and deterministic sets as
well, so the tasks `:test-harness:gatingTest` and `:test-harness:deterministicTest` exist, and `test` runs the gating,
component and deterministic sets.

- **Declaring the sets.** The module's script imports `com.spartanlabs.buildlogic.TestSet` and calls
  `testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION, TestSet.NONFUNCTIONAL) }`, as the `build-logic` section
  shows; the script compiles and the tasks `componentTest`, `integrationTest` and `nonfunctionalTest` exist in the group
  `verification`.
- **`./gradlew componentTest`.** Runs the component set of `test-harness`, the one module that declares it. It does not
  run `build-logic`'s component set: `build-logic` is an included build, not a module, and its sets run under
  `./gradlew :build-logic:check`, which the commands table lists in its own row.
- **`./gradlew integrationTest`.** Runs the integration set of `test-harness`.
- **A set no module declares.** `./gradlew gatingTest` fails with "Task 'gatingTest' not found in root project
  'SpartanLabsBuildFramework' and its subprojects.", which agrees with the table's "in each module that declares it".
- **The sets and `check`.** `./gradlew build` ran the component set through `test` and neither nested-build set.
- **Result.** No divergence: the instructions hold as written, and the test-set paragraph of the `build-logic` section is
  unchanged.

### The commands of stage `sets`

The commands of the stage, in their order, on the same machine. Each ran alone, and no test failed or was skipped in
any of them.

| Command | When | Outcome |
|---|---|---|
| `./gradlew :test-harness:test` | after the steps `nested-build` and `workspace` | passed; `:test-harness:test` ran 132 tests in twelve classes, the component set as it then stood |
| `./gradlew :test-harness:test` | after the step `containment` | passed; `:test-harness:test` ran 134 tests in twelve classes |
| `./gradlew :test-harness:test` | after the steps `sets` to `gating` | passed; `:test-harness:test` ran 165 tests in twenty-two classes: the gating set's 16 in three, the component set's 79 in ten and the deterministic set's 70 in nine |
| `./gradlew :test-harness:gatingTest :test-harness:deterministicTest` | after the same steps | passed; `:test-harness:gatingTest` ran 16 tests in three classes and `:test-harness:deterministicTest` 70 tests in nine classes, so each set finds its tests on its own task |
| `./gradlew :test-harness:nonfunctionalTest` | after the step `nonfunctional` | passed in 38 seconds; `:test-harness:nonfunctionalTest` ran 11 tests in six classes: `NestedBuildNonFunctionalTest` 2, `ThrowawayPgpKeyNonFunctionalTest` 1, `PomFileNonFunctionalTest` 1, `TestReportsNonFunctionalTest` 1, `SampleProjectNonFunctionalTest` 2 and `ConfigurationCacheNonFunctionalTest` 4 |
| `./gradlew :test-harness:integrationTest` | after the step `smoke` | passed in 50 seconds; `:test-harness:integrationTest` ran 25 tests in three classes: `NestedBuildSmokeIntegrationTest` 14, `KotlinModuleConventionsIntegrationTest` 5 and `PluginModuleConventionsIntegrationTest` 6 |
| `./gradlew build` | after the step `docs` | passed and stored the configuration cache entry; `:test-harness:test` ran 165 tests in twenty-two classes; `:build-logic:test` was up to date, its last run 101 tests in fourteen classes; neither nested-build set ran |

- **The run times, with the TestKit home filled.** `integrationTest` 50 seconds and `nonfunctionalTest` 38 seconds, the
  last two rows of [Nested-build run times](#nested-build-run-times). The five classes the stage adds to the
  nonfunctional set take 7.5 seconds of the 38, of which the two nested builds of `NestedBuildNonFunctionalTest` take
  7.1.
- **A13.** Holds: see [Assumptions](#assumptions).
- **Where `./c.txt` and `d//e.txt` land.** `SampleProjectNonFunctionalTest`'s case `a sample of the accepted unusual
  paths writes every file inside its workspace and nothing beside it` passes: the sample's seven files are seven regular
  files under `x/y` of the workspace, and the projects directory holds the workspace alone. The case asserts the number
  of files and where they are, not their names. The two names were read by hand outside the tests, with the calls
  `ProjectWorkspace.write` makes (`resolve`, `Files.createDirectories` of the parent, `Files.writeString`) on a
  temporary directory: `x/y/./c.txt` is the file `x/y/c.txt` and `x/y/d//e.txt` the file `x/y/d/e.txt`.
- **slf4j.** No console output of the seven commands holds a line containing `SLF4J(`, and no file under
  `test-harness/build/test-results/` holds one. `LogbackProviderSessionListenerGatingTest` passes in `test` and in
  `gatingTest`: the listener is registered, slf4j is bound to logback, and neither property is left set.
- **Workspaces.** `test-harness/build/testkit/projects` is empty after the runs: every workspace was deleted when its
  test ended, the two of `NestedBuildNonFunctionalTest`, labelled `canary`, included.

### The commands of stage `coverage`

The commands of the stage, on the same machine, each row the command's last run as the stage was built and the tree it
ran on; the runs of every set on the finished tree follow the table. Each ran alone, with no `clean` and no flag. Every
test task named below executed unless the row says it was up to date; every test that ran passed and none was skipped,
but in the one run the table marks as failing. The steps `nonfunctional` and `docs` and the greater part of `readers`,
`support` and `smoke` were in the tree before the step `scrub-kdoc`, so the runs from `scrub-kdoc` on ran on a tree that
held them.

| Command | The tree | Outcome |
|---|---|---|
| `./gradlew :test-harness:test` | after the step `workspace` | passed; `:test-harness:test` ran 173 tests in twenty-two classes |
| `./gradlew :test-harness:nonfunctionalTest` | the same | passed in 55 seconds; `:test-harness:nonfunctionalTest` ran 12 tests in seven classes |
| `./gradlew :test-harness:test` | after the step `file-repository` | passed; `:test-harness:test` ran 179 tests in twenty-three classes |
| `./gradlew :test-harness:test` | after the step `key` | passed; `:test-harness:test` ran 184 tests in twenty-three classes |
| `./gradlew :test-harness:nonfunctionalTest` | the same | passed in 49 seconds; `:test-harness:nonfunctionalTest` ran 14 tests in seven classes |
| `./gradlew :test-harness:test` | after the step `sample-project` | passed; `:test-harness:test` ran 186 tests in twenty-three classes |
| `./gradlew :test-harness:test` | after the steps `runner-report` and `scrub-kdoc` | passed; `:test-harness:test` ran 226 tests in twenty-six classes: the gating set's 16 in three, the component set's 120 in twelve and the deterministic set's 90 in eleven |
| `./gradlew :test-harness:test` | after the step `readers` | passed; `:test-harness:test` ran the same 226 tests in twenty-six classes |
| `./gradlew :test-harness:nonfunctionalTest` | after the step `readers` without the plugin module sample's case, before the steps after it | passed in 49 seconds; `:test-harness:nonfunctionalTest` ran 15 tests in seven classes |
| `./gradlew :test-harness:integrationTest` | after the step `readers` | passed in 1 minute 42 seconds; `:test-harness:integrationTest` ran 30 tests in three classes: `NestedBuildSmokeIntegrationTest` 18, `KotlinModuleConventionsIntegrationTest` 5 and `PluginModuleConventionsIntegrationTest` 7 |
| `./gradlew :test-harness:test` | after the step `support` | passed; `:test-harness:test` ran 226 tests in twenty-six classes |
| `./gradlew :test-harness:integrationTest` | the same | passed in 1 minute 30 seconds; `:test-harness:integrationTest` ran the same 30 tests in three classes, the Kotlin module sample's two declared sets asserting the TestKit properties inside its nested build |
| `./gradlew :test-harness:gatingTest :test-harness:deterministicTest` | the same | passed; `:test-harness:gatingTest` ran 16 tests in three classes and `:test-harness:deterministicTest` 90 tests in eleven classes |
| `./gradlew :test-harness:gatingTest` | the same, at once after it | passed; `:test-harness:gatingTest` was up to date |
| `./gradlew :test-harness:gatingTest` | with the empty folder `test-harness/src/test/kotlin/com/spartanlabs/testing/e2e` added | failed, as it must: `:test-harness:gatingTest` ran its 16 tests and one failed, `TestSetsGatingTest`'s `the set folders under testing are exactly the sets the build script declares` |
| `./gradlew :test-harness:gatingTest` | with the folder removed | passed; `:test-harness:gatingTest` ran its 16 tests |
| `./gradlew :test-harness:gatingTest` | the same, once more | passed; `:test-harness:gatingTest` was up to date |
| `./gradlew :test-harness:nonfunctionalTest` | after the step `nonfunctional` | passed in 1 minute 11 seconds; `:test-harness:nonfunctionalTest` ran 27 tests in nine classes |
| `./gradlew :test-harness:integrationTest` | after the step `smoke`, the whole stage but the record | passed in 1 minute 35 seconds; `:test-harness:integrationTest` ran 31 tests in three classes: `NestedBuildSmokeIntegrationTest` 19, `KotlinModuleConventionsIntegrationTest` 5 and `PluginModuleConventionsIntegrationTest` 7 |
| `./gradlew :test-harness:nonfunctionalTest` | the same | passed in 58 seconds; `:test-harness:nonfunctionalTest` ran 27 tests in nine classes: `NestedBuildNonFunctionalTest` 6, `ThrowawayPgpKeyNonFunctionalTest` 3, `PomFileNonFunctionalTest` 1, `TestReportsNonFunctionalTest` 2, `SampleProjectNonFunctionalTest` 4, `ProjectWorkspaceNonFunctionalTest` 1, `PluginSourceNonFunctionalTest` 2, `ResolutionReportNonFunctionalTest` 4 and `ConfigurationCacheNonFunctionalTest` 4 |
| `./gradlew build` | the same | passed and stored the configuration cache entry; `:test-harness:test` ran 226 tests in twenty-six classes; `:build-logic:test` was up to date, its last run 101 tests in fourteen classes; neither nested-build set ran |

Every set ran once more on the tree as it stands, with the deletion of read-only entries, the refusal of `buildSrc` and
`HarnessLogsComponentTest` in. Every test passed and none was skipped.

| Command | Outcome |
|---|---|
| `./gradlew :test-harness:test` | passed; `:test-harness:test` ran 234 tests in twenty-seven classes: the gating set's 16 in three, the component set's 127 in thirteen and the deterministic set's 91 in eleven |
| `./gradlew :test-harness:integrationTest` | passed in 1 minute 25 seconds; `:test-harness:integrationTest` ran 31 tests in three classes: `NestedBuildSmokeIntegrationTest` 19, `KotlinModuleConventionsIntegrationTest` 5 and `PluginModuleConventionsIntegrationTest` 7 |
| `./gradlew :test-harness:nonfunctionalTest` | passed in 58 seconds; `:test-harness:nonfunctionalTest` ran 27 tests in nine classes |
| `./gradlew build` | passed; `:test-harness:test` and `:build-logic:test` were up to date, their last runs 234 tests in twenty-seven classes and 101 tests in fourteen; neither nested-build set ran |

- **The four runs of `gatingTest` by hand.** As the tree stood, the task was up to date. With the empty folder `e2e`
  beside the set folders it ran, and `TestSetsGatingTest` failed on the folder, expecting `[component, deterministic,
  gating, integration, nonfunctional]` and finding `[component, deterministic, e2e, gating, integration,
  nonfunctional]`. With the folder removed it ran again and passed, and run once more it was up to date. So a set
  folder added or removed, an empty one included, makes the gating tests run.
- **The run times and the first run's cost.** `integrationTest` 1 minute 35 seconds and `nonfunctionalTest` 58 seconds
  with the TestKit home filled, each class's time, and the first run's cost derived from them: under
  [Nested-build run times](#nested-build-run-times).
- **A13.** Holds as before. In `NestedBuildNonFunctionalTest` the sample run through `NestedBuild` prints
  `canary=null`, through `build`, through `run` and through the constructor that takes a published source; run with
  the variable passed back to the runner it prints `canary=planted`; and with `harnessCanary=from-file` in its own
  `gradle.properties` it prints `canary=from-file` when the variable is scrubbed and `canary=planted` when it is passed
  back.
- **A14 to A18.** Each holds, with the plan's wording, names and order: see [Assumptions](#assumptions). No asserted
  text was corrected from a run's output, and the report script was not changed.
- **slf4j.** No console output of the stage's commands holds a line containing `SLF4J(`, and no file under
  `test-harness/build/test-results/` holds one.
- **Workspaces.** `test-harness/build/testkit/projects` is empty after the runs.
