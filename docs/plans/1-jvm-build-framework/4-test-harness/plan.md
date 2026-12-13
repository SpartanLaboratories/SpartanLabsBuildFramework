# Plan: the TestKit harness

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#4](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4),
  "The TestKit harness", a sub-issue of
  [#1](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1) ("JVM build framework").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 2, slug `test-harness` (section 11, row 2; the design
  in sections 6.8 and 7.3). What the landed sibling provides is in
  [`../3-repository-build/consequences.md`](../3-repository-build/consequences.md), and this unit's research is
  [`research/README.md`](research/README.md) with its four findings files
  ([`nested-build-jdk.md`](research/nested-build-jdk.md), [`harness-classpath.md`](research/harness-classpath.md),
  [`published-plugin-settings.md`](research/published-plugin-settings.md),
  [`test-logging-backend.md`](research/test-logging-backend.md)).
- **Branch:** `feat/issue-4-test-harness`, cut from `main`. This plan document is committed in the same commit as the first
  stage of the implementation it describes.
- **What this plans:** the unpublished module `test-harness` (package `com.spartanlabs.testing.support.build`): the
  workspace, nested builds, sample projects, report readers and throwaway signing key of KotlinBottools' and WebTools'
  harnesses made generic, and the plugin source, a closed choice between the framework's plugins injected from a module's
  classpath and resolved from a file repository at a version; its gating, component and deterministic tests, and
  nonfunctional tests of its security controls; a smoke test of a nested build on Gradle 9.7.1 with the JDK 21 toolchain;
  nested-build tests of `build-logic`'s conventions on two small samples; and the JUnit Platform launcher session listener
  that binds the module's tests to logback.
- **Status:** planning only. **Target version:** none moves; both version lines stay `1.0.0-SNAPSHOT` and nothing is
  published (a `build:` change moves no version, R-25).

## 1. Requirements

1. **The module.** `test-harness` is a project of the root build, unpublished, outside the Dokka aggregate, in package
   `com.spartanlabs.testing.support.build`. It applies `buildframework.kotlin-jvm`, `buildframework.test-sets` and
   `buildframework.nested-build-tests`, and no publication convention. It declares the sets gating, component,
   deterministic, integration and nonfunctional, and each of its tests is in the set whose definition it meets
   (section 6.7). Every behaviour the harness documents, every text it generates for Gradle to read and every security
   control it keeps is shown by a test of its set, or is named, with the reason, under "Not automated, and why"
   (section 9).
2. **What the harness lets a test do:** describe a sample build as an immutable value; choose how that sample gets the
   plugins (the plugin source); write it into a workspace; run it as a nested build with Gradle TestKit; and read what it
   produced: JUnit reports, Gradle module metadata, POMs, resolution reports and class-file versions. It also generates a
   throwaway OpenPGP signing key.
3. **The harness owns no expected value.** Plugin ids, versions, groups, task names and repositories come from its callers.
   Its two system-property names (`buildframework.testkit.projects`, `buildframework.testkit.home`) are the contract with
   `buildframework.nested-build-tests` and are pinned by tests on both sides.
4. **The plugin source** is a closed choice of two: `Injected` (the framework's plugins come from the module under test's
   classpath through `withPluginClasspath()`) and `Published(repositories, version)` (they are resolved from file
   repositories at a version). The plugin source decides the sample's generated settings. Every generated settings file
   fails on a project repository, as the root build does. Every path a sample holds stays inside the workspace it is
   written into and names no device on Windows, and a module's name is one Gradle accepts as a project's name and is
   not, in any case, `buildSrc`, the directory Gradle keeps for a build's own build logic.
5. **The nested build's JDK.** The harness writes nothing about the JDK into a sample, reads no JDK system property, and
   the outer build passes none: the nested daemon runs on the test JVM, which is the JDK 21 toolchain launcher.
6. **The smoke test** shows, on Gradle 9.7.1 with the JDK 21 toolchain and no `withGradleVersion` (so nothing is
   downloaded), that a nested build starts with the TestKit directory as its Gradle user home, publishes a stand-in plugin
   to a file repository, and resolves it by its marker through the published plugin source, with the exclusive-content
   filter covering the marker group. It also shows that `run` returns a failing and a passing build alike, that `build`
   and `buildAndFail` throw TestKit's exceptions when a build ends the other way, each with the build's output in its
   message, that a multi-line value the harness writes into `gradle.properties`, a generated key among them, is the
   Gradle property a build reads, a later line of a key winning over an earlier one, that a published source over two
   file repositories resolves a plugin it requests without applying it, that a plugin request can take its version from
   a statement of the settings' `pluginManagement`, and that a multi-project sample builds with every shape of module
   name it accepts, a resolution report applied from a module's build script running after the jar it resolves.
7. **`build-logic`'s conventions under nested-build test, each behaviour once, on the two smallest samples.** Sample one is
   an unpublished Kotlin module applying `buildframework.kotlin-jvm`, `buildframework.test-sets` and
   `buildframework.nested-build-tests`, with the declared sets integration and nonfunctional; it covers task execution and
   set selection, `test` skipped for an empty selection, dependency resolution, and configuration-cache store and reuse.
   Sample two is a Gradle plugin module applying `buildframework.plugin-module` and `buildframework.publication`, published
   twice to its `build/test-repo`; it covers the plugin marker artifacts and the emptying of the repository before a
   publication. With them, the follow-up row of
   [`../3-repository-build/consequences.md`](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves) section 6
   "What the in-memory tests cannot show: configuration-cache store and reuse, task execution, dependency resolution, the
   published plugin markers, and the deletion of the test repository before a publication" is closed in full.
8. **The test-set walkthrough.** `CONTRIBUTING.md`'s test-set instructions are followed by hand on `test-harness`: its sets
   are declared as `CONTRIBUTING.md` says, and `./gradlew componentTest` and `./gradlew integrationTest` are run. The result
   is recorded in the as-built record, and `CONTRIBUTING.md` is corrected where it diverges.
9. **Two `build-logic` wording fixes land with this change** (known gaps of the landed sibling): `componentTest`'s
   description names the test JVM's environment check, and a test of `PublicationConventionComponentTest` is renamed so its
   name says what it asserts.
10. **Documentation.** The README gets this unit's part and its Building sentence about the API reference stays true with
    `test-harness` in the build; the root `CHANGELOG.md` gets an entry under `## [Unreleased]` / `### Added`;
    `CONTRIBUTING.md` describes the nested-build sets and the JDK 21 requirement of their test JVM.
11. **The repository builds with its tests green** after every stage that lands, and after the last: `./gradlew build` runs
    `test-harness`'s gating, component and deterministic sets (through `test`) and `build-logic`'s tests; the nested-build
    sets run as `./gradlew integrationTest` and `./gradlew nonfunctionalTest`.
12. **The tests' logging.** `test-harness`'s own tests log through logback, named as their slf4j provider without a system
    property on any `Test` task, so that no copy of slf4j in their JVMs prints an error and the name reaches no nested
    build; a module whose tests depend on the harness can name logback the same way, as `CONTRIBUTING.md` says.
13. **The harness's security controls are tested as such**, in the nonfunctional set: a project property planted in the
    test JVM's environment as an `ORG_GRADLE_PROJECT_*` variable reaches no nested build, while a variable the scrub
    keeps does and a sample's own `gradle.properties` value is the one the build reads; the throwaway key and its
    passphrase are logged neither while the key is generated, nor when its generation fails, nor while a sample holding
    it is written; a POM and a test report that declare an external entity are refused without the entity's file being
    read; no file path, directory or module name a sample can hold leaves its workspace, and closing a workspace deletes
    nothing outside it, through a link inside it least of all; the file repositories of a published source alone serve
    the groups they list, so Maven Central supplies no plugin and no library under them; and a repository declared in a
    project fails the build.
14. **Tests fix what they would otherwise take from outside them.** A gating, component or deterministic test gives the
    harness each input that would otherwise come from the test JVM or the machine: the projects directory, the TestKit
    directory and the environment, the random source of a workspace's name, the creation time and random source of a
    throwaway key, and the URI of a file repository; and every zip entry it writes carries a time of its own (section
    6.7).

## 2. Current state

**Baseline:** `main` at `bebeca7`, the merge of the pull request of
[#3](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3) (`repository-build`). The working tree also
holds generated board files that are not part of this change (section 11).

### 2.1 The code this unit plugs into

- **Root settings** (`settings.gradle.kts`): `pluginManagement { includeBuild("build-logic"); repositories { mavenCentral() } }`;
  `dependencyResolutionManagement` with `repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS`, `mavenCentral()` and the
  catalog `buildLibs` from `gradle/build.versions.toml` (`libs` is Gradle's default, `gradle/libs.versions.toml`); `rootProject.name`;
  no `include(...)` yet. `build-logic`'s own settings take `kotlin-dsl` from the Gradle Plugin Portal and import both
  catalog files from `../gradle/`.
- **`buildframework.kotlin-jvm`:** the Kotlin JVM plugin, `jvmToolchain(21)` (`RepositoryBuild.JDK_TOOLCHAIN`),
  `implementation(kotlin("stdlib"))`, no compiler options. The root `gradle.properties` sets
  `kotlin.stdlib.default.dependency=false`, `org.gradle.configuration-cache=true` and
  `org.gradle.java.installations.auto-download=false`.
- **`buildframework.test-sets`** (`TestSetsExtension.declare`): registers `<id>Test` per declared set in group `verification`,
  filtered on `com.spartanlabs.testing.<id>.*` with `isFailOnNoMatchingTests = true`, over the `test` source set; the set tasks
  are not on `check`; `test` is narrowed to the declared sets that start no nested build (`selectedByTest`), fails on an empty
  run, and is skipped (`onlyIf`) when the selection is empty; JUnit 5 and `kotlin-test-junit5` come from the generated
  `BuildVersions`.
- **`buildframework.nested-build-tests`** (`configureNestedBuildTests()`, `TestKitHomeLock.kt`): on the `Test` tasks named
  `integrationTest`, `e2eTest` and `nonfunctionalTest` only (`TestSet.nestedBuildTaskNames`): `usesService` of the single-permit
  build service `testKitHomeLock`; the system properties `buildframework.testkit.home` (the root project's `build/testkit/home`,
  one directory for the whole build, also the nested builds' Gradle user home) and `buildframework.testkit.projects` (the
  module's `build/testkit/projects`); the timeout `RepositoryBuild.NESTED_BUILD_TIMEOUT`, 30 minutes. `build-logic`'s classes
  are not on `test-harness`'s classpath, so the harness carries the two property names itself.
- **`buildframework.publication`:** the `test` file repository at `<module>/build/test-repo`, the task `deleteTestRepository`
  that every `publish*ToTestRepository` task depends on (`addTestRepository()`), Dokka with the organization's theme for a
  Kotlin module (`themeDokka()` reads `docs/dokka/styles/dokka-styles.css` and `docs/brand/spartan-laboratories-logo.png` from
  the root project directory), `signAllPublications()` (not required at a `-SNAPSHOT`), the platform chosen by the kind plugin.
- **`buildframework.plugin-module`:** `java-gradle-plugin`, Kotlin language and API version 2.4, Java 17 bytecode and
  `org.gradle.jvm.version`, explicit API mode, the binary-compatibility validator, and detekt with
  `config.setFrom(isolated.rootProject.projectDirectory.file(RepositoryBuild.DETEKT_BASELINE_PATH))`. The baseline file
  `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml` does not exist yet; detekt fails a run on a listed
  file that is missing, and `check` depends on the per-compilation detekt tasks.
- **Catalogs.** `gradle/libs.versions.toml` holds the conventions' versions, among them `logback = "1.6.8"` and the library
  `logback-classic`. `gradle/build.versions.toml` holds only the two versionless JUnit libraries `junit-jupiter` and
  `junit-platform-launcher` (no `[versions]` table), and `CatalogsGatingTest`
  (`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt`) pins exactly that, test
  `build versions holds exactly the two versionless JUnit libraries` and its class KDoc. `BuildVersions` is generated from four
  named entries only; none of the harness's libraries is one of them.
- **The two wording gaps.** `build-logic/build.gradle.kts:145` describes `componentTest` as "Component - each convention applied
  by id to an in-memory project.", while the task also runs `TestEnvironmentComponentTest`. In
  `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt:225` the test
  `dokka - the theme and the footer come from the root project directory` asserts the stylesheet and logo are read from the
  root project directory and the footer is the constant `RepositoryBuild.DOKKA_FOOTER`, read from no file. No test or script
  pins either string: a search of the repository finds the description only in `build-logic/build.gradle.kts` and the test name
  only at its declaration.
- **Root scripts that are not touched:** `build.gradle.kts` (the Dokka aggregate has no member; `test-harness` is unpublished and
  does not join it) and `gradle.properties`. `RootBuildFilesGatingTest` reads the root settings: its include-build pattern
  `includeBuild\("([^"]+)"\)` and its two-`repositories`-block pattern do not match an `include("test-harness")` line.
- **Prose:** the README's Building sentence "No module is in the build yet, so it writes no page for now."; `CONTRIBUTING.md`'s
  commands table, `build-logic` section, catalogs section and commit scopes; `CHANGELOG.md`'s `## [Unreleased]` / `### Added`
  holds the entry of the repository's own build.

### 2.2 The port sources, read at named commits

- **KotlinBottools** `84ed6ea`, `build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/`:
  `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `TestReports`, `ModuleMetadata`, `JarClasses`, `BuildLogicSource`
  (`ModuleSource` is not ported). Its `IncludedBuildEndToEndTest` is the precedent for a sample that reaches copied
  conventions through `pluginManagement { includeBuild("build-logic") }` and runs with no injected classpath.
- **WebTools** `3cbbd37`, `.../support/webtools/buildlogic/`: `PomFile`, `ResolutionReport` (its report script is the
  `RESOLUTION_REPORT` string of `SampleProject.kt`), `ThrowawayPgpKey` (with `asPropertyValue`). Where both repositories have a
  class, KotlinBottools' is taken (a superset: `ModuleMetadata` there also reads `dependencyConstraints` and `strictly`;
  `TestReports` there refuses a DOCTYPE).
- The ports are written for Kotlin 2.2 to 2.5 on Gradle's `gradleApi()` (Groovy's `JsonSlurper`, an `org.slf4j` logger
  declared by `kotlin-dsl`, BouncyCastle 1.86). What changes, and why, is in section 6.

### 2.3 Verified outside-world facts the design rests on

Each is from this unit's research, whose load-bearing claims were re-checked against their sources, except the last two:
the TestKit facts are read from TestKit's source at the tag they name, and the facts of the last item were read from the
classes of Gradle 9.7.1 and kotlinx-serialization-json 1.13.0 and from the sources linked there, or seen in runs on this
machine (Windows 11, JDK 21.0.9 and 23.0.2, BouncyCastle 1.87), runs the module's own tests repeat in part on JDK 21.

- **The nested daemon's JVM.** TestKit sets no Java home for the build it starts, so the Tooling API starts the daemon on
  the JVM that runs the test; Gradle gives every `Test` task the launcher of the project's toolchain, so the nested-build test
  tasks run on the JDK 21 the Kotlin convention requests; inside the nested build that JVM is the "current JVM", a toolchain
  source every build has and Gradle ranks first. A `gradle.properties` in a sample's root is read for that build only and does
  not reach an included build such as the copy of `build-logic`
  ([`nested-build-jdk.md`](research/nested-build-jdk.md), F1 to F4).
- **What `gradleTestKit()` resolves to on 9.7.1:** the TestKit jar, a relocated Gradle API jar (slf4j 2.0.17's API and Gradle's
  own slf4j 2 provider inside it, not relocated; BouncyCastle, Jackson and kotlinx-serialization classes inside it
  relocated), ten Groovy jars (`groovy-json` among them), `javaparser-core`, Gradle's own Kotlin standard library and
  reflection jars at 2.4.0, and the installation beacon. slf4j 2 uses the first provider it finds and warns when there are
  several, unless the `slf4j.provider` system property names one. kotlin-logging 8.0.7 brings no slf4j API. The ported key
  generator calls only classes and methods that exist unchanged in BouncyCastle 1.87. The JDK's XML parser with DOCTYPE
  disallowed rejects a DOCTYPE on JDK 21 ([`harness-classpath.md`](research/harness-classpath.md), F1 to F8).
- **Plugin resolution.** `id("x") version "v"` becomes a request for the marker `x:x.gradle.plugin:v`, resolved against
  `pluginManagement.repositories` with their content filters; the marker, the implementation and its dependencies resolve
  through the plugin repositories; a catalog imported by coordinates and the projects' dependencies resolve through
  `dependencyResolutionManagement.repositories`. Declaring any plugin repository removes the Plugin Portal default.
  `exclusiveContent` includes its filter on the repositories it lists and excludes the same filter on every other repository,
  so two blocks over one group exclude each other. `includeGroupAndSubgroups(g)` matches `g` and every group under it. A
  `-SNAPSHOT` resolves from a file repository through the version's `maven-metadata.xml` with no setting. Gradle rejects
  `buildscript { repositories }` beside `exclusiveContent` in `pluginManagement`
  ([`published-plugin-settings.md`](research/published-plugin-settings.md), F1 to F6).
- **Gradle's tested Kotlin range** stops at 2.4.20-Beta1 and the Kotlin Gradle plugin here is 2.5.0
  ([`plugin-testing-harness.md`](../research/plugin-testing-harness.md), F9), so the nested runs are the first evidence that the conventions work under Gradle 9.7.1.
- **Where a test JVM's slf4j binds.** A Gradle test worker loads its own classes, with its own copy of slf4j, in a class
  loader that does not hold the test runtime classpath, and that copy binds before any test runs. slf4j binds once, on its
  first use, and reads the system property `slf4j.provider` then, through the class loader of its `LoggerFactory`; a named
  provider that loader cannot load costs an `SLF4J(E)` error with a stack trace that no setting silences, and slf4j falls
  back to the providers it finds itself. Its own announcements are printed at the level the system property
  `slf4j.internal.verbosity` sets (`INFO` by default), read once. JUnit Platform opens its launcher session once per test
  JVM, after the worker's slf4j has bound and before any test class is loaded, and calls then every
  `LauncherSessionListener` registered in `META-INF/services`, which it looks for by default. `ServiceLoader` creates a
  listener through a public constructor with no parameters, which a Kotlin `object` does not have
  ([`test-logging-backend.md`](research/test-logging-backend.md), F1 to F4 and F8).
- **A test JVM's system properties reach its nested builds.** TestKit limits none, and by default the Tooling API passes
  every system property of the test JVM to the build it starts, whose daemon sets them for that build
  ([`test-logging-backend.md`](research/test-logging-backend.md), F5). `NestedBuild`'s scrub covers environment variables
  only.
- **TestKit without plugin-under-test metadata.** `GradleRunner.withPluginClasspath()` reads
  `plugin-under-test-metadata.properties` from the test runtime classpath when it is called, and throws
  `InvalidPluginMetadataException`, whose message names that file, when the classpath holds none. A runner given no
  TestKit directory takes a default one, computed when the runner is created from the test JVM's temporary directory, so
  every runner of one test JVM has the same default
  ([`PluginUnderTestMetadataReading`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/test-kit/src/main/java/org/gradle/testkit/runner/internal/PluginUnderTestMetadataReading.java)
  and [`DefaultGradleRunner`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/test-kit/src/main/java/org/gradle/testkit/runner/internal/DefaultGradleRunner.java),
  v9.7.1). A runner reads the system property `org.gradle.testkit.debug` when it is created, as its debug default, which
  `withDebug` replaces, and refuses to run with debug on and an environment set.
- **What the seams and refusals of stage `coverage` rest on.**
  - *Gradle.* Under `RepositoriesMode.FAIL_ON_PROJECT_REPOS`, a repository added to a project's repositories throws
    `InvalidUserCodeException` with the message "Build was configured to prefer settings repositories over project
    repositories but repository '<name>' was added by <where>" (`DefaultDependencyResolutionManagement`, in
    `gradle-dependency-management-9.7.1.jar`); `mavenCentral()` names its repository `MavenRepo`. A project's name must
    not start or end with a `.` (`NameValidator`, in `gradle-base-services-9.7.1.jar`). A build whose settings include a
    project `buildSrc` fails with "'buildSrc' cannot be used as a project name as it is a reserved name"
    ([`DefaultSettingsPreparer`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/initialization/DefaultSettingsPreparer.java),
    v9.7.1); only that spelling is refused, and `BuildSrc`, `buildsrc` and `BUILDSRC` are accepted. But Gradle looks for
    a build's own build logic at the path `buildSrc` under its root directory
    ([`DefaultIncludedBuildRegistry`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/composite-builds/src/main/java/org/gradle/composite/internal/DefaultIncludedBuildRegistry.java),
    v9.7.1), and on a file system that ignores case that path is such a project's directory. Gradle builds it first, as
    a build of its own that does not read the settings that include the project, and then as the project: its script
    runs twice, and a plugin whose version those settings supply is not found the first time. `buildSrc2` and
    `buildSrc-x` are projects like any other. A directory a task declares as an input with `TaskInputs.dir` leaves out
    every folder under it that holds no file: `DefaultTaskInputs`, in `gradle-core-9.7.1.jar`, registers it with
    `ignoreEmptyDirectories()`, so adding or removing an empty folder leaves the task up to date, and the input's
    `ignoreEmptyDirectories(false)` (`TaskInputFilePropertyBuilder`, in `gradle-core-api-9.7.1.jar`) makes such a folder
    part of it. A task whose last run failed is never up to date.
  - *BouncyCastle.* `PGPKeyRingGenerator` given no hashed subpackets stamps the self-certification with the clock's
    time; given a creation-time subpacket, an RSA key pair drawn from a `SHA1PRNG` seeded before its first use, and an
    encryptor given that same source, it writes the same armoured text on every run with the same seed and time. A
    passphrase that holds an unpaired surrogate makes the generation fail with a `PGPException` whose cause is the
    `IllegalStateException` of encoding the passphrase as UTF-8.
  - *The JDK on Windows.* `Path.toUri()` ends the URI of an existing directory with a slash, and only then, and leaves a
    `$` as it is. A path that holds `<`, `>`, `:`, `"`, `|`, `?`, `*` or a control character after its drive, or a
    segment that ends with a space, throws `InvalidPathException`. A path's last segment is written without the dots it
    ends with (`a.` and `a..` as `a`), and one of dots alone names the directory that holds it, so writing it fails with
    an `AccessDeniedException`; a segment before the last loses one trailing dot (`c./f.txt` is written as `c/f.txt`),
    and writing through one that ends with two dots or more fails with a `NoSuchFileException`. Read without following
    links, a directory junction is a directory whose `isOther()` is `true`, and `Files.delete` removes the junction and
    nothing it points at; `mklink /J` makes one without a privilege. Writing to `nul`, in any case, opens the device and
    creates no file. On this Windows 11 build `NUL.txt`, `con.txt`, `aux` and `COM1` are created as files; Windows' own
    rules for naming files keep `CON`, `PRN`, `AUX`, `NUL`, `COM0` to `COM9` and `LPT0` to `LPT9`, with `COM` and `LPT`
    also followed by `¹`, `²` or `³`, for devices, alone or followed by an extension, and earlier Windows versions open
    the device for each of them.
  - *A read-only entry on Windows.* `Files.delete` refuses a file, a directory or a junction marked read-only, with an
    `AccessDeniedException`. Setting the attribute `dos:readonly` to `false` with `NOFOLLOW_LINKS` takes the mark off
    that entry alone, the directory a junction points at and its files keeping theirs, and `Files.delete` then deletes
    the entry. `java.io.File.delete` deletes a read-only file on JDK 21 and 23; from JDK 25 it refuses one too, unless
    the JVM's system property `jdk.io.File.allowDeleteReadOnlyFiles` is `true`
    ([`WinNTFileSystem`](https://github.com/openjdk/jdk/blob/jdk-25%2B36/src/java.base/windows/classes/java/io/WinNTFileSystem.java),
    `jdk-25+36`). Windows keeps the mark once for a file, so taking it off one hard link takes it off every name of the
    file, whose content stays; `java.io.File.delete` on JDK 21 does the same.
  - *The JDK.* `Files.readAllLines` throws `MalformedInputException`, an `IOException`, on bytes that are not UTF-8;
    the XML parser reports such bytes in a test report as a `SAXParseException`. `ZipOutputStream.putNextEntry` stamps
    an entry that has no time with the clock's; a time given through `ZipEntry.setTime` is written in the JVM's default
    time zone, so the entry's bytes differ between time zones, and the local time 2000-01-01T00:00 given through
    `ZipEntry.setTimeLocal` gives the same bytes in every time zone and on every run.
  - *kotlinx-serialization-json.* `Json.parseToJsonElement` reads an unquoted value that is no number, boolean or
    `null`, such as `abc`, as a literal whose `isString` is `false` and whose content is the text, under the default
    configuration as under the lenient one (`JsonTreeReader`).

## 3. Assumptions

Each is relied on and was not established by a run. Every one is tested by the first run of the stage named, and a failure is
reported, never worked around by weakening the test that shows it.

| # | Assumption | Shown by | If it is false |
|---|---|---|---|
| A1 | `api(gradleTestKit())` in a Kotlin/JVM module that applies `java` but not `java-library` reaches a consumer's `testImplementation(project(":test-harness"))` classpath (the Kotlin plugin creates `api` and wires it into `apiElements`). | The first consumer, [#6](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6); `./gradlew :test-harness:outgoingVariants --variant apiElements` in `module` is recorded. | The module applies `java-library` too (one line in its build script) or each consumer adds `testImplementation(gradleTestKit())`; the signatures stay. |
| A2 | Kotlin 2.5.0 compiles the module at API version 2.4 with both standard libraries (2.5.0 and Gradle's 2.4.0 file) on the classpath, at most with a warning. | `module` (`./gradlew :test-harness:compileKotlin`). | The compile error is reported with its text; the build script's compiler options are the one place to change. |
| A3 | `kotlinx-serialization-json` 1.13.0 and `bcpg-jdk18on` 1.87 compile and run under Kotlin 2.5.0 at API 2.4. | `readers` (`./gradlew :test-harness:componentTest`). | The reader or the key generator falls back to `JsonSlurper` (inside `gradleTestKit()`) or to BouncyCastle 1.86, with the catalog entries moved to match. |
| A4 | The sample task `printToolchain`, a build-script task class with `@Nested Property<JavaLauncher>`, is configuration-cache compatible. | `smoke`. | The three facts are computed into `@Input` `Property<String>` fields at configuration, as the research names. |
| A5 | A `-SNAPSHOT` plugin published to a file repository resolves by its marker through `pluginManagement` with `exclusiveContent`, and the text of the failure names the artifact and the file repository. | `smoke`. | The settings rendering or the asserted wording is corrected from the observed output; the plugin source's design stands only if resolution itself works. |
| A6 | Dokka 2.3.0 with `failOnWarning` and `reportUndocumented` documents the plugin module sample with text placeholders for the stylesheet and the logo. | `conventions`. | The sample's KDoc is completed; a failure that is the convention's own is reported as a finding of this unit. |
| A7 | Configuring detekt with a missing baseline file does not fail a build that never runs `check`. | `conventions`. | Reported: the convention would then fail every module before its baseline lands, which belongs to its owner. |
| A8 | The copy of `build-logic` compiles inside a sample on the JDK 21 nested daemon with the catalogs one directory up, and the conventions apply there. | `conventions`. | Reported as a finding. |
| A9 | `isCurrentJvm` (incubating) is stable on 9.7.1 and prints `true` for the launcher of the JDK the daemon runs on. | `smoke`. | The test asserts the language version and the canonical path only. |
| A10 | `import com.spartanlabs.buildlogic.TestSet` and `testSets { declare(...) }` work in a module build script as `CONTRIBUTING.md` says. | `verification` (the walkthrough). | `CONTRIBUTING.md` is corrected to what works. |
| A11 | Gradle on Windows keeps the nested paths under the 260-character limit with the short labels the tests use. | `conventions` on this machine. | The labels shorten further; the deep paths are the Kotlin plugin's and Dokka's. |
| A12 | With the provider named by the launcher session listener and no system property on the `Test` tasks, no copy of slf4j in the module's test JVMs prints a line: Gradle's worker and the Tooling API's implementation each find Gradle's own provider alone, and the tests' copy binds to logback, at `WARN`, before any test class loads. | `corrections` (the first run of section 6.14). | The printed line is reported with its text and the task that printed it; the `Test` tasks do not get the system property back. |
| A13 | A variable `ORG_GRADLE_PROJECT_harnessCanary` in a nested build's environment is the Gradle property `harnessCanary` that `providers.gradleProperty("harnessCanary")` reads in that build. | `sets` (the second case of `NestedBuildNonFunctionalTest`, section 6.7). | That case fails and is reported with its output; the first case shows nothing until the sample reads the property in a way that sees the variable, and neither assertion is weakened. |
| A14 | A repository that a project's build script, or a plugin the project applies, adds under `FAIL_ON_PROJECT_REPOS` fails the build while the project is configured, with the message of section 2.3, so `buildAndFail("help")` shows it. | `coverage` (`SampleProjectNonFunctionalTest`). | The asserted wording or the task is corrected from the observed output; a build that does not fail is reported as a finding of the settings text. |
| A15 | In the smoke test, the variant the positive consumer's `compileClasspath` selects from the stand-in is `apiElements`, with the attribute `org.gradle.usage=java-api` and the one capability `invalid.harness.standin:standin:1.0.0-SNAPSHOT`; and in the multi-project sample, the report of `app`'s `runtimeClasspath` lists the project `api` with the source `project` and the file `api.jar`, and `:api:jar` runs before `:app:resolutionReport` because the report's input carries the jar's build dependency. | `coverage` (the smoke test, section 6.8). | A name, attribute or file name that differs is corrected from the observed report. If `:api:jar` does not run first, the report script declares the resolved files as an input of its task (`inputs.files(incoming.artifacts.artifactFiles)`), and the KDoc's sentence stands. |
| A16 | Maven Central serves the plugin marker `org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin:2.5.0` (research, [`published-plugin-settings.md`](research/published-plugin-settings.md), its load-bearing claim 21) and `org.jetbrains.kotlin:kotlin-stdlib:2.5.0` (which the Kotlin module sample resolves from it, section 6.9), so a build whose file repository lists the group `org.jetbrains.kotlin` would get both from Central if the file repository did not serve that group alone; and Gradle's failure for the library reads "Could not find org.jetbrains.kotlin:kotlin-stdlib:2.5.0". | `coverage` (`PluginSourceNonFunctionalTest`). | The library's asserted wording is corrected from the observed output. A build that passes is reported as a finding of `PluginSource.Published`'s settings. |
| A17 | Gradle's failure for an unresolved plugin names each repository it searched with its URL, `<name>(<url>)`, the URL as `URI.toString()` writes it, so `consumer-empty`'s output holds `repo$x`; and a content filter takes a group holding `$`, `"` and `\` as written. | `coverage` (the smoke test's method 7, section 6.8). | The assertion on `repo$x` is corrected from the observed output, and the escaped group stays (the settings compile whatever Gradle does with the group); a build that fails before resolving the marker is reported with its output. |
| A18 | Once the whole of stage `coverage` is in, `integrationTest` and `nonfunctionalTest` take under 1 minute 57 seconds together with the TestKit home filled, at the pace of the runs that measured the first run's cost, so a first run, which fills the home, takes under three minutes on a fast connection: within the two to three minutes `README.md` and `CONTRIBUTING.md` give (section 6.10). | `coverage` (its `record` step). | The record gives the first run's cost the measured times put it at, and a `docs` commit after commit 26 gives `README.md` and `CONTRIBUTING.md` the range of whole minutes that holds it. |

## 4. Non-goals

- No published module and no `Published` run over a framework module's `build/test-repo`: the consumer tests, the
  publication's wiring into a `PluginSource.Published` and the acceptance assertions stay with the acceptance unit
  ([#12](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12)) and the units that own the plugins
  (#6 to #10).
- No first run of `PluginSource.Injected` in a nested build: it needs a module with `java-gradle-plugin`'s plugin-under-test
  metadata, and the first is `build-base` ([#6](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6)).
  This unit tests its rendering, its `injectsClasspath` flag, and that a runner built for it asks TestKit for the plugin
  classpath.
- No `ModuleSource` port, no `e2eTest` of any module, no `uat` set, and no lifecycle task at the root for a set's task name.
- No JDK other than the test JVM's for a nested build; no `org.gradle.java.home` or `org.gradle.java.installations.paths` in a
  generated `gradle.properties`, no toolchain resolver, no `gradle.properties` in the TestKit home.
- No release-versioned publication and no signing in a nested build; the key generator is provided and tested, its first
  use is the acceptance unit.
- No Isolated Projects run and no run on a Gradle other than 9.7.1 (`withGradleVersion` is never used).
- No convention sample for the version-catalog kind or a multi-module library: the conventions are put under nested-build
  test once each on the two smallest samples.
- No logging backend shipped with the harness (R-30): logback is a `testImplementation` dependency of this module's own
  tests, and the launcher session listener that names it is in the module's test sources, not in the harness a consumer
  depends on.
- No CI workflow ([#5](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5)), no Dokka aggregate member,
  no detekt baseline file, no change to `RepositoryBuild`, `TestSet` or the conventions beyond the two wording fixes.
- No change to `build.gradle.kts` at the root or to the root `gradle.properties`.
- No refusal by `SampleProject` of a file path's segment that Windows writes under another name or refuses (section
  2.3): the last segment loses the dots it ends with and a segment before it loses one, and `ProjectWorkspace.write`
  fails on a path whose last segment is dots alone (`AccessDeniedException`), whose earlier segment ends with two dots
  or more (`NoSuchFileException`), or with a segment that ends with a space or holds `<`, `>`, `:`, `"`, `|`, `?`, `*`
  or a control character (`InvalidPathException`). Each stays inside the workspace. The names Windows keeps for devices,
  which would reach a device, a module name that ends with a dot, which Gradle refuses as a project's name, and a module
  named `buildSrc`, in any case, which Gradle refuses or builds as the build logic, are refused (section 6.3).
- The harness is not built by a release of the framework: that is
  [#23](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23).

## 5. Design (overview)

```mermaid
flowchart LR
    subgraph Harness["test-harness (main): com.spartanlabs.testing.support.build"]
        PS["PluginSource\n(Injected | Published)"]
        FR[FileRepository]
        SP[SampleProject]
        WS[ProjectWorkspace]
        NB[NestedBuild]
        RD["TestReports / ModuleMetadata /\nPomFile / ResolutionReport / JarClasses"]
        PK[ThrowawayPgpKey]
    end
    FR --> PS --> SP
    SP -->|write| WS --> NB
    NB -->|BuildResult| T[a test]
    WS -->|files| RD --> T
    PK -->|key as a property value| SP
    subgraph Tests["test-harness (test)"]
        BS["BuildLogicSource\n(copies build-logic and the catalogs)"]
        CS[convention samples]
    end
    BS --> WS
    CS --> SP
```

The module has one main source set (the harness) and one test source set that holds the harness's own tests in five named
sets (gating, component, deterministic, integration, nonfunctional) and the support that only these tests use. The rules
that shape every part below:

- A `SampleProject` is an immutable value; rendering is pure; I/O happens in `ProjectWorkspace.write`. Expected failures
  (a missing property, an I/O error, a malformed report) come back as `Result` (R-29); a programmer error (a blank name, a
  path that escapes the workspace) throws `IllegalArgumentException`/`NoSuchElementException`.
- Every path a `SampleProject` can hold stays inside the workspace it is written into: a file path, a directory a sample
  is moved under and a module name that would leave it are refused when the sample is built (section 6.3), so
  `ProjectWorkspace.write` writes inside `dir` alone and checks no path itself.
- `NestedBuild.build`, `buildAndFail` and `run` throw TestKit's own exceptions, which are the test failure itself. This
  departs from "expected failure returns a `Result`" with a reason: a wrapped `Result` would make every test unwrap it and
  would lose TestKit's message, which holds the full nested output. Their KDoc states what each one throws, and when.
- An input that comes from outside a test is a parameter whose default is that input: a system property or the process
  environment (`ProjectWorkspace.create`'s projects directory, `NestedBuild`'s TestKit directory and environment,
  `BuildLogicSource.copyInto`'s repository directory), a random source (`ProjectWorkspace.create`'s, for a workspace's
  name, and `ThrowawayPgpKey.generate`'s, for the key's material) or the clock (`ThrowawayPgpKey.generate`'s creation
  time). A file system's look at a path is taken when a value is made, not when it is rendered: a `FileRepository` holds
  its URI. So a gating, component or deterministic test passes each input explicitly: no test changes a global property,
  no such test reads the real environment, and no unit under such a test reads the clock or draws from a random source
  the test did not seed (logback's time stamp on a logged event aside, which no assertion reads, section 6.7). The
  launcher session listener takes the properties it sets and the bind it runs the same way (section 6.14), and a
  workspace takes the function that deletes a file (section 6.2). The only system properties set inside a test JVM are
  slf4j's two, the provider's name and the reporter's verbosity, which the listener sets and restores before any test
  runs; the only environment variables added to one are the two of `nonfunctionalTest`, the planted variable and the
  kept one (section 6.1).

## 6. Design

### 6.1 The module and its build script

`settings.gradle.kts` gains one line after `rootProject.name`, with a comment:

```kotlin
// Each module is a project of this build; the unit that adds a module adds its include here.
include("test-harness")
```

`gradle/build.versions.toml` gains a `[versions]` table before `[libraries]` and four libraries; the two JUnit entries stay
exactly as they are:

```toml
# The versions only this repository's build needs. This file is never published; the framework's conventions take
# their versions from libs.versions.toml.

[versions]
kotlin-logging = "8.0.7"
slf4j = "2.0.20"
kotlinx-serialization = "1.13.0"
bouncycastle = "1.87"

[libraries]
# Versionless: the JUnit BOM of libs.versions.toml manages both.
junit-jupiter = { module = "org.junit.jupiter:junit-jupiter" }
junit-platform-launcher = { module = "org.junit.platform:junit-platform-launcher" }
# The test harness's libraries. kotlin-logging is the organization's one version (R-30).
kotlin-logging = { module = "io.github.oshai:kotlin-logging-jvm", version.ref = "kotlin-logging" }
slf4j-api = { module = "org.slf4j:slf4j-api", version.ref = "slf4j" }
kotlinx-serialization-json = { module = "org.jetbrains.kotlinx:kotlinx-serialization-json", version.ref = "kotlinx-serialization" }
bouncycastle-bcpg = { module = "org.bouncycastle:bcpg-jdk18on", version.ref = "bouncycastle" }
```

`libs.logback.classic` (1.6.8) already exists and does not move. The four library aliases are read in `test-harness` as
`buildLibs.kotlin.logging`, `buildLibs.slf4j.api`, `buildLibs.kotlinx.serialization.json` and `buildLibs.bouncycastle.bcpg`.

`test-harness/build.gradle.kts`, in full:

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// The TestKit harness: lets a test describe a sample build, run it as a nested build and read what it produced. It is never
// published and is not a member of the Dokka aggregate, so it applies no publication convention. Its tests are the
// organization's sets: gating, component and deterministic run under `test` and `check`; integration and nonfunctional
// start nested builds, run on their own tasks and are not on `check`.

plugins {
    id("buildframework.kotlin-jvm")
    id("buildframework.test-sets")
    id("buildframework.nested-build-tests")
}

//region compilation
kotlin {
    compilerOptions {
        // gradleTestKit() puts Gradle's own Kotlin standard library, 2.4.0, beside this module's 2.5.0 on every classpath the
        // harness reaches, in no guaranteed order. At API version 2.4 every standard-library call compiled here exists in
        // both, whichever comes first, as in buildframework.plugin-module for its own reason.
        apiVersion.set(KotlinVersion.KOTLIN_2_4)
    }
}
//endregion

//region dependencies
dependencies {
    // GradleRunner and BuildResult are in the harness's signatures. This is also everything of Gradle the harness uses:
    // TestKit, the Gradle API, Groovy and Gradle's slf4j 2 API and provider.
    api(gradleTestKit())

    // R-30: kotlin-logging on slf4j, internal to the harness. kotlin-logging's POM does not bring slf4j-api, so it is declared.
    implementation(buildLibs.kotlin.logging)
    implementation(buildLibs.slf4j.api)
    // Gradle module metadata (.module files) as a JSON tree: no compiler plugin, no reflection.
    implementation(buildLibs.kotlinx.serialization.json)
    // The throwaway signing key. Gradle's own copy of BouncyCastle is relocated and not on the classpath under these names.
    implementation(buildLibs.bouncycastle.bcpg)

    // LogbackProviderSessionListener implements a JUnit Platform interface; the test-set convention adds the launcher at
    // run time only. Versionless: the JUnit BOM manages it.
    testImplementation(buildLibs.junit.platform.launcher)
    // The logging backend of this module's own tests only: a library ships none, and a consumer's tests get Gradle's provider.
    // LogbackProviderSessionListener names it only while slf4j binds: as a system property of the Test tasks, the name
    // would also reach the copies of slf4j in Gradle's test worker and in the Tooling API, which cannot load logback, and
    // every nested build. On the compile classpath as well: the tests record the harness's log events with logback's own
    // appender, and the listener's component test binds to a logback context of its own.
    testImplementation(libs.logback.classic)
}
//endregion

//region test sets
testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION, TestSet.NONFUNCTIONAL) }
//endregion
```

After the region of section 6.9, the script ends with two more regions:

```kotlin
//region the repository files the gating tests read
// The gating tests read this build script and the set folders of the module's test sources, so the repository directory
// reaches gatingTest and test, the two tasks that run them, and the script and the folders are inputs of both. A
// directory input ignores empty folders unless told otherwise, and the gating tests count an empty set folder too.
listOf("gatingTest", "test").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir)
        inputs.file("build.gradle.kts").withPropertyName("harnessBuildScript").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/test/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion

//region the planted environment variables
// NestedBuildNonFunctionalTest shows that a Gradle project property set through an ORG_GRADLE_PROJECT_* variable of the
// test JVM reaches no nested build while another variable does, so nonfunctionalTest gets one of each. They are added
// here, at execution: added at configuration, they would make the task copy the environment then.
tasks.named<Test>("nonfunctionalTest") {
    doFirst {
        with(this as Test) {
            environment("ORG_GRADLE_PROJECT_harnessCanary", "planted")
            environment("HARNESS_KEPT", "harness-kept-value-3T")
        }
    }
}
//endregion
```

These are the script's final form, reached in five stages:

- Stage `module` writes it with the header comment's sentence on the sets reading "component runs under `test` and
  `check`; integration and nonfunctional start nested builds, run on their own tasks and are not on `check`.", without
  the launcher line and its two comment lines, with the logback comment's first line alone above
  `testRuntimeOnly(libs.logback.classic)`, with `declare(TestSet.COMPONENT, TestSet.INTEGRATION, TestSet.NONFUNCTIONAL)`,
  and with a block in the test-sets region that sets the system property `slf4j.provider` on every `Test` task.
- Stage `conventions` adds the region of section 6.9.
- Stage `corrections` adds the launcher line with its two comment lines, continues the logback comment to "... which
  cannot load logback, and every nested build.", and deletes the block in the test-sets region (section 6.14).
- Stage `sets` gives the header comment its sentence on the five sets, ends the logback comment with its sentence on the
  compile classpath, makes the dependency `testImplementation(libs.logback.classic)`, declares the five sets and adds the
  last two regions.
- Stage `coverage` makes the set folders an input of the gating tests' tasks, as the build script already is: a set
  folder added or removed with no change to a compiled class would otherwise leave `gatingTest` up to date. It plants
  the second variable and names the region for both, and the logback comment's sentence on the compile classpath
  says "the tests", since the recorder of the harness's log is shared test support (section 6.7). The gating tests
  read the folders' names only, so an empty set folder counts as one, and the input counts it too: a directory input
  leaves out the folders that hold no file unless its `ignoreEmptyDirectories(false)` keeps them (section 2.3).

The file's imports are grouped as R-137 groups them; the comment above `plugins` is the script's level-1 documentation.

`test-harness/src/test/resources/logback-test.xml` (a console appender, root INFO, so the Tooling API's own logging does not
print at DEBUG):

```xml
<configuration>
    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{HH:mm:ss.SSS} %-5level %logger{30} - %msg%n</pattern>
        </encoder>
    </appender>
    <root level="INFO">
        <appender-ref ref="CONSOLE"/>
    </root>
</configuration>
```

**`CatalogsGatingTest`** is updated to pin the new exact contents of `build.versions.toml` (section 7).

### 6.2 The workspace and nested builds

Package `com.spartanlabs.testing.support.build`, directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`.
Public declarations carry an explicit `public` modifier, as the snippets show (the module does not turn explicit API mode on).
Every file starts with the R-137 import regions and a file-private logger `private val log = KotlinLogging.logger {}`
(`io.github.oshai.kotlinlogging.KotlinLogging`); messages are lambdas; no `org.slf4j` import appears in the harness's
sources (the module's only ones are in its test sources: the launcher session listener with its component and gating
tests, section 6.14, and the recorder of the harness's log, `HarnessLogs.kt`, which stage `coverage` moves out of the
nonfunctional test of the throwaway key, with its component test, section 6.7).

**`ProjectWorkspace.kt`** (KotlinBottools' class, the property prefix changed):

```kotlin
public class ProjectWorkspace private constructor(public val dir: Path) : AutoCloseable {
    public fun write(sample: SampleProject): Result<Unit>
    public fun resolve(relativePath: String): Path
    override fun close()
    internal fun close(delete: (Path) -> Unit)
    public companion object {
        public const val PROJECTS_PROPERTY: String = "buildframework.testkit.projects"
        public fun create(
            label: String,
            projectsDirectory: String? = System.getProperty(PROJECTS_PROPERTY),
            random: Random = Random.Default,
        ): Result<ProjectWorkspace>
    }
}
```

The `random` parameter and the internal `close` are stage `coverage`'s (below).

- `create` makes `p-<label>-<suffix>` under `projectsDirectory`, the suffix eight characters drawn at random from
  `0123456789abcdefghijklmnopqrstuvwxyz` (short names: the Kotlin and Dokka plugins' intermediate paths are deep, and
  `Files.createTempDirectory`'s suffix runs to twenty digits). It creates `projectsDirectory` and the directories above it
  when they are missing (`Files.createDirectories`), then the workspace directory itself with `Files.createDirectory`,
  which fails when a file of that name exists: a name already in use is a failure, never a directory two workspaces
  share. No clock is read. **Failure:** `Result.failure(IllegalStateException(...))` when `projectsDirectory` is `null`,
  the message naming `PROJECTS_PROPERTY` and "run through the integrationTest, e2eTest or nonfunctionalTest task of a
  module that applies buildframework.nested-build-tests"; or the `IOException` of creating either directory
  (`FileAlreadyExistsException` for a name in use). **Programmer error:** a `label` that is blank or holds a character
  outside `[A-Za-z0-9-]` throws `IllegalArgumentException` before anything is created (a path separator in a label would
  leave the projects directory). Unwrapped by the test (`getOrThrow()` in `@BeforeAll`).

  As stage `sets` writes it, over the function as built (its signature, label check and logging are unchanged):

  ```kotlin
          /**
           * Creates a new, empty workspace directory `p-<label>-<suffix>` under [projectsDirectory] on the calling
           * thread, with the directories above it when they are missing. The suffix is eight characters drawn at random
           * from the digits and the lowercase letters, and the directory is created only when no file of its name exists,
           * so a name already in use is a failure and never a directory two workspaces share. No clock is read.
           *
           * @param label a short name for the workspace, for example the subject of the test class; one or more of the
           *   characters `A-Z`, `a-z`, `0-9` and `-`.
           * @param projectsDirectory the directory the workspace is created under; the value of [PROJECTS_PROPERTY] by
           *   default, `null` when that property is not set.
           * @return the workspace, or a failure: an [IllegalStateException] naming [PROJECTS_PROPERTY] when
           *   [projectsDirectory] is `null` (the test was not run through a nested-build test task), or the
           *   [java.io.IOException] of creating a directory, a [java.nio.file.FileAlreadyExistsException] when the
           *   workspace's name is in use.
           * @throws IllegalArgumentException if [label] is blank or holds a character outside `A-Z`, `a-z`, `0-9` and `-`;
           *   nothing is created.
           */
          public fun create(
              label: String,
              projectsDirectory: String? = System.getProperty(PROJECTS_PROPERTY),
          ): Result<ProjectWorkspace> {
              require(LABEL.matches(label)) { "A workspace label holds only the characters A-Z, a-z, 0-9 and '-': '$label'" }
              return (
                  projectsDirectory?.let { Result.success(Path.of(it)) }
                      ?: Result.failure(
                          IllegalStateException(
                              "System property $PROJECTS_PROPERTY is not set; run through the integrationTest, e2eTest or " +
                                  "nonfunctionalTest task of a module that applies buildframework.nested-build-tests",
                          ),
                      )
                  )
                  .mapCatching { root ->
                      Files.createDirectories(root)
                      Files.createDirectory(root.resolve("p-$label-${randomSuffix()}"))
                  }
                  .map { ProjectWorkspace(it) }
                  .onSuccess { log.info { "created TestKit project ${it.dir}" } }
                  .onFailure { log.warn(it) { "could not create a TestKit project labelled $label" } }
          }

          // Eight base-36 characters give 36^8, about 2.8 * 10^12, names per label, so two workspaces meet only by a chance
          // that create then reports as a failure.
          private fun randomSuffix(): String =
              String(CharArray(SUFFIX_LENGTH) { SUFFIX_ALPHABET[Random.nextInt(SUFFIX_ALPHABET.length)] })

          private const val SUFFIX_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyz"

          private const val SUFFIX_LENGTH = 8
  ```

  `randomSuffix` and the two constants follow `create` in the companion. The file's region `3. Utility / Catch-all`
  gains, after its `3.1` group, the lines `// 3.2 Kotlin`, `// 3.2.1 Standard library` and `import kotlin.random.Random`,
  as `TestReports.kt` groups its standard-library import. The class KDoc keeps `p-<label>-<base36>`.

  Stage `coverage` gives `create` the random source as its last parameter, so a test that makes workspaces under a
  directory of its own names them the same way on every run, and a test can make two workspaces meet. `create`, with
  its KDoc, and `randomSuffix`, which draws the suffix from that source, as stage `coverage` leaves them:

  ```kotlin
          /**
           * Creates a new, empty workspace directory `p-<label>-<suffix>` under [projectsDirectory] on the calling
           * thread, with the directories above it when they are missing. The suffix is eight characters that [random]
           * draws from the digits and the lowercase letters, and the directory is created only when no file of its name
           * exists, so a name already in use is a failure and never a directory two workspaces share. No clock is read.
           *
           * @param label a short name for the workspace, for example the subject of the test class; one or more of the
           *   characters `A-Z`, `a-z`, `0-9` and `-`.
           * @param projectsDirectory the directory the workspace is created under; the value of [PROJECTS_PROPERTY] by
           *   default, `null` when that property is not set.
           * @param random the source of the suffix's characters; Kotlin's default random source by default. A test gives
           *   a seeded one, so the names it makes are the same on every run.
           * @return the workspace, or a failure: an [IllegalStateException] naming [PROJECTS_PROPERTY] when
           *   [projectsDirectory] is `null` (the test was not run through a nested-build test task), or the
           *   [java.io.IOException] of creating a directory, a [java.nio.file.FileAlreadyExistsException] when the
           *   workspace's name is in use.
           * @throws IllegalArgumentException if [label] is blank or holds a character outside `A-Z`, `a-z`, `0-9` and `-`;
           *   nothing is created.
           */
          public fun create(
              label: String,
              projectsDirectory: String? = System.getProperty(PROJECTS_PROPERTY),
              random: Random = Random.Default,
          ): Result<ProjectWorkspace> {
              require(LABEL.matches(label)) { "A workspace label holds only the characters A-Z, a-z, 0-9 and '-': '$label'" }
              return (
                  projectsDirectory?.let { Result.success(Path.of(it)) }
                      ?: Result.failure(
                          IllegalStateException(
                              "System property $PROJECTS_PROPERTY is not set; run through the integrationTest, e2eTest or " +
                                  "nonfunctionalTest task of a module that applies buildframework.nested-build-tests",
                          ),
                      )
                  )
                  .mapCatching { root ->
                      Files.createDirectories(root)
                      Files.createDirectory(root.resolve("p-$label-${randomSuffix(random)}"))
                  }
                  .map { ProjectWorkspace(it) }
                  .onSuccess { log.info { "created TestKit project ${it.dir}" } }
                  .onFailure { log.warn(it) { "could not create a TestKit project labelled $label" } }
          }

          // Eight base-36 characters give 36^8, about 2.8 * 10^12, names per label, so two workspaces meet only by a chance
          // that create then reports as a failure.
          private fun randomSuffix(random: Random): String =
              String(CharArray(SUFFIX_LENGTH) { SUFFIX_ALPHABET[random.nextInt(SUFFIX_ALPHABET.length)] })
  ```
- `write` writes every file of the sample (`Files.createDirectories(parent)`, `Files.writeString`), replacing a file that
  exists and leaving files the sample does not hold. It resolves each path against `dir` as it is: every path a sample can
  hold stays inside the workspace (section 6.3), so `write` checks none itself. **Failure:** a `Result.failure` with the
  `IOException` of the first file that could not be written, or the `InvalidPathException` of a path the file system
  refuses (a name that holds a NUL character, or on Windows one that section 10 lists); the files written before it
  stay. Stage `coverage` gives the KDoc's `@return` the second failure. The function, with its KDoc, as stage
  `coverage` leaves it:

  ```kotlin
      /**
       * Writes every file of [sample] into [dir] on the calling thread, creating parent directories and replacing the text
       * of a file that already exists. A file in [dir] that [sample] does not hold is left in place. Files are written as
       * UTF-8.
       *
       * @param sample the project description to write.
       * @return success, or a failure carrying the [java.io.IOException] of the first file that could not be written, or
       *   the [java.nio.file.InvalidPathException] of a path the file system refuses; the files written before it stay.
       */
      public fun write(sample: SampleProject): Result<Unit> =
          runCatching {
              sample.files.forEach { (relativePath, content) ->
                  val file = dir.resolve(relativePath)
                  Files.createDirectories(file.parent)
                  Files.writeString(file, content)
              }
          }
              .onSuccess { log.info { "wrote ${sample.files.size} files into $dir" } }
              .onFailure { log.warn(it) { "could not write the sample into $dir" } }
  ```
- `resolve` is pure (`dir.resolve`); the file need not exist.
- `close` deletes `dir` recursively, read-only files included, and never throws: an incomplete deletion (a file a
  TestKit daemon still holds, on Windows) is logged at `warn` and left for `clean`. A second `close`, or one after the
  directory vanished, is harmless. Why a harness-owned directory and not a JUnit `@TempDir`: on Windows `@TempDir` fails
  the test when a lingering daemon holds a file.

  Stage `coverage` makes the deletion follow no link. Kotlin's `File.deleteRecursively()`, which `close` used, enters a
  Windows junction inside the workspace and deletes the files of the directory it points at, wherever that is; a nested
  build can make one. `close` now reads every entry without following links and deletes a link, a junction among them,
  as an entry of its own (section 2.3).

  `deleteEntry` deletes an entry with `Files.delete` and, when that fails with an `AccessDeniedException`, takes the
  read-only mark off the entry and tries once more. On Windows `Files.delete` refuses an entry so marked, as git marks a
  repository's object files, while the `java.io.File.delete` under `deleteRecursively` deletes such a file on JDK 21.
  The mark is taken off without following links, so a junction loses its own and the directory it points at keeps its
  mark. An entry that goes at the first try has nothing written to it, and one that stays after the second, or is on a
  file system that knows no such mark, is left as any other that cannot be deleted. Deleting through `java.io.File`
  instead would tie what `close` deletes to the JDK of the toolchain: from JDK 25 its `delete` refuses a read-only file
  too (section 2.3).

  `close()` deletes through an internal overload that takes the function deleting one entry, so a component test can
  make a deletion fail:

  ```kotlin
      /**
       * Deletes [dir] and everything in it, read-only files included, on the calling thread, on a best-effort basis,
       * without following a link: a symbolic link or a Windows junction in [dir] is deleted itself, and nothing it points
       * at. It never throws: an incomplete deletion (a file a TestKit daemon still holds, on Windows) is logged as a
       * warning and the leftovers are removed by `clean`. A second call, or a call after the directory has vanished, does
       * nothing.
       */
      override fun close(): Unit = close(::deleteEntry)

      /**
       * Deletes [dir] as [close] does, with [delete] for each file, empty directory and link, so a test can give a
       * deletion that fails.
       *
       * @param delete deletes one file, empty directory or link, and throws when it cannot.
       */
      internal fun close(delete: (Path) -> Unit) {
          runCatching {
              check(Files.notExists(dir, LinkOption.NOFOLLOW_LINKS) || deleteTree(dir, delete)) {
                  "some files could not be deleted"
              }
          }
              .onFailure { log.warn { "could not fully delete the TestKit project $dir: ${it.message}" } }
      }

      // Deletes path and everything under it, bottom up, and returns whether path is gone. Entries are read without
      // following links, so a link is deleted itself; a junction reads as a directory that is also "other" and is not
      // entered.
      private fun deleteTree(path: Path, delete: (Path) -> Unit): Boolean =
          runCatching {
              val attributes = Files.readAttributes(path, BasicFileAttributes::class.java, LinkOption.NOFOLLOW_LINKS)
              if (attributes.isDirectory && !attributes.isOther) {
                  Files.newDirectoryStream(path).use { entries -> entries.forEach { deleteTree(it, delete) } }
              }
              delete(path)
          }.isSuccess

      // Deletes one file, empty directory or link, and throws when it cannot. Windows refuses to delete an entry marked
      // read-only, so a refused deletion is tried once more with the mark taken off path itself, never off what a link
      // points at.
      private fun deleteEntry(path: Path) {
          runCatching { Files.delete(path) }
              .recoverCatching { failure ->
                  if (failure !is AccessDeniedException) throw failure
                  Files.setAttribute(path, "dos:readonly", false, LinkOption.NOFOLLOW_LINKS)
                  Files.delete(path)
              }
              .getOrThrow()
      }
  ```

  An entry that cannot be read or deleted is left, the directories above it then fail to go too, and the rest of the
  tree is still deleted; the warning is the one `close` logged before. The file's import region `3. Utility / Catch-all`
  becomes as below; `java.nio.file.AccessDeniedException` is imported by name, since `kotlin.io` declares a class of the
  same name that the default imports would otherwise bring:

  ```kotlin
  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.AccessDeniedException
  import java.nio.file.Files
  import java.nio.file.LinkOption
  import java.nio.file.Path
  import java.nio.file.attribute.BasicFileAttributes
  // 3.2 Kotlin
  // 3.2.1 Standard library
  import kotlin.random.Random
  //endregion
  ```
- **Concurrency/mutability:** immutable (`dir` is a `val`); safe to share across a test class's methods; a workspace belongs to
  one test class (`@BeforeAll`/`@AfterAll`).

**`NestedBuild.kt`**:

```kotlin
public class NestedBuild(
    workspace: ProjectWorkspace,
    private val injectPluginClasspath: Boolean,
    private val projectDir: Path = workspace.dir,
    private val testKitDirectory: File? = System.getProperty(TESTKIT_HOME_PROPERTY)?.let(::File),
    private val environment: Map<String, String> = System.getenv(),
) {
    public constructor(
        workspace: ProjectWorkspace,
        pluginSource: PluginSource,
        projectDir: Path = workspace.dir,
        testKitDirectory: File? = System.getProperty(TESTKIT_HOME_PROPERTY)?.let(::File),
        environment: Map<String, String> = System.getenv(),
    ) : this(workspace, pluginSource.injectsClasspath, projectDir, testKitDirectory, environment)

    public fun runner(vararg args: String): GradleRunner
    public fun build(vararg args: String): BuildResult
    public fun buildAndFail(vararg args: String): BuildResult
    public fun run(vararg args: String): BuildResult

    public companion object {
        public const val TESTKIT_HOME_PROPERTY: String = "buildframework.testkit.home"
        public const val SCRUBBED_ENVIRONMENT_PREFIX: String = "ORG_GRADLE_PROJECT_"
        public fun scrubbedEnvironment(source: Map<String, String> = System.getenv()): Map<String, String>
    }
}
```

- `runner` returns
  `GradleRunner.create().withProjectDir(projectDir.toFile()).withEnvironment(scrubbedEnvironment(environment))`, with
  `withTestKitDir(testKitDirectory)` when it is non-null, `withPluginClasspath()` when `injectPluginClasspath`, and
  `withArguments(*args)`. It never calls `withGradleVersion` (the Gradle of the running build is used, so nothing is
  downloaded) and never turns debug on (debug forbids `withEnvironment`). Stage `coverage` makes that hold whatever the
  test JVM's system properties say: a runner takes its debug default from `org.gradle.testkit.debug` when it is created
  (section 2.3), so `runner` now calls `withDebug(false)` right after `GradleRunner.create()`. As stage `coverage`
  leaves it, with its KDoc:

  ```kotlin
      /**
       * A runner for [args] in the project directory, with the scrubbed environment, the TestKit directory when one is
       * set and the plugin classpath when it is injected, for a build the caller configures further before starting it.
       * It starts no build. It never sets a Gradle version and turns debug off, even when the test JVM sets
       * `org.gradle.testkit.debug` (debug forbids an environment).
       *
       * @param args the Gradle command-line arguments, for example task names.
       * @return the configured runner, not yet started.
       * @throws org.gradle.testkit.runner.InvalidPluginMetadataException if the plugin classpath is injected and the test
       *   classpath holds no plugin-under-test metadata.
       */
      public fun runner(vararg args: String): GradleRunner =
          GradleRunner.create()
              .withDebug(false)
              .withProjectDir(projectDir.toFile())
              .withEnvironment(scrubbedEnvironment(environment))
              .let { runner -> testKitDirectory?.let { runner.withTestKitDir(it) } ?: runner }
              .let { runner -> if (injectPluginClasspath) runner.withPluginClasspath() else runner }
              .withArguments(*args)
  ```

  The environment scrub exists because a variable `ORG_GRADLE_PROJECT_x` sets a Gradle project property that beats a
  workspace's `gradle.properties`: a release job's signing key would otherwise reach a nested build. JVM options that
  set `org.gradle.project.*` (`JAVA_TOOL_OPTIONS`, `GRADLE_OPTS`) are not filtered. The constructor taking a
  `PluginSource` is for modules whose test classpath carries `java-gradle-plugin`'s plugin-under-test metadata; a
  sample whose plugins come from an included `build-logic` or that needs none passes `injectPluginClasspath = false`.
- `environment` is the environment a nested build starts from: the process environment by default, or the one a test
  gives, so a component test never reads the real one. Every variable of it but the `ORG_GRADLE_PROJECT_*` ones reaches the
  build; it is read, never changed. Stage `sets` adds it as the last parameter of both constructors, the secondary one
  passing it on, and changes the runner's `withEnvironment(scrubbedEnvironment())` to
  `withEnvironment(scrubbedEnvironment(environment))`. Its KDoc, after `@param testKitDirectory` on both constructors:

  ```kotlin
   * @param environment the environment the nested build starts from: every variable of it but the
   *   `ORG_GRADLE_PROJECT_*` ones reaches the build. The process environment by default; it is read, never changed.
  ```

  and the class KDoc's paragraph on the environment becomes:

  ```kotlin
   * Every nested build gets an environment without the `ORG_GRADLE_PROJECT_*` variables ([scrubbedEnvironment]): the
   * environment of the test JVM, or the one the constructor is given. Such a variable sets a Gradle project property that
   * beats a workspace's `gradle.properties`, so a release job's signing key would otherwise reach a nested build. Only
   * that prefix is removed: JVM options that set `org.gradle.project.*` system properties (`JAVA_TOOL_OPTIONS`,
   * `GRADLE_OPTS`) reach the nested build unchanged.
  ```
- `build`, `buildAndFail` and `run` log the directory and the command (never the environment) at `info`, run the nested build,
  log its duration at `info`, and on a thrown TestKit exception log `warn` and rethrow (`runCatching(...).onSuccess{}.onFailure{}.getOrThrow()`).
  They block until the nested build ends and have no timeout of their own; the calling task's 30-minute timeout bounds them.
  `build` throws `UnexpectedBuildFailure` and `buildAndFail` throws `UnexpectedBuildSuccess` (the test failure itself, as
  section 5 sets out); `run` returns whatever the outcome.
- `scrubbedEnvironment` returns a new read-only map without every key that starts with the prefix, ASCII case-insensitively,
  and logs at `debug` how many variables it removed (never their names).
- **Concurrency:** not thread-safe and not meant to be shared; the TestKit home is shared by every nested build of the whole
  build, serialized by `buildframework.nested-build-tests`'s single-permit lock.

### 6.3 Sample projects and the plugin source

**`KotlinText.kt`**: `internal fun kotlinString(value: String): String` returns the Kotlin string literal for `value`,
with `\`, `"` and `$` escaped (`\\`, `\"`, `\$`) and line breaks and tabs written as `\n`, `\r`, `\t`. Pure; total.

**`FileRepository.kt`**:

```kotlin
public data class FileRepository(val name: String, val directory: Path, val groups: Set<String>) {
    init { /* require: name matches [A-Za-z][A-Za-z0-9_.-]*; groups non-empty; each group non-blank and without whitespace */ }
    internal fun mavenStatement(): String
}
```

A file repository is a value: its Gradle name, its directory and the group prefixes it serves (each matches itself and
every subgroup). The harness checks only well-formedness; it holds no expected group. `groups` is read-only by contract.
`mavenStatement()` returns `maven { name = "<name>"; url = uri("<directory.toUri()>") }` with both strings through
`kotlinString`; `toUri()` renders a Windows path as a URI, so no backslash reaches the Kotlin text. **Programmer error:** a
malformed value throws `IllegalArgumentException` from `init`.

Stage `coverage` makes the value hold its URL. `Path.toUri()` reads the file system: it resolves a relative path against
the working directory and ends the URI with a slash only when the directory exists (section 2.3), so the statement
rendered from a directory depended on the moment it was written. The primary constructor takes the URL, and a secondary
one takes the directory and renders it once, when the value is made:

```kotlin
/**
 * A Maven repository a sample build resolves from: its Gradle name, its URL and the group prefixes it serves. A group
 * prefix matches itself and every group under it, so `a.b` also serves `a.b.c`.
 *
 * It is an immutable value. Made from a directory, it holds the directory's `file:` URI as the file system gave it
 * then; made from a URL, it touches no file system. Only well-formedness is checked; which groups a repository serves
 * is its caller's knowledge.
 *
 * @property name the repository's name in the generated settings; a letter followed by letters, digits, `_`, `.` or `-`.
 * @property url the repository's root, as the generated settings declare it; for a directory, its `file:` URI.
 * @property groups the group prefixes the repository serves; at least one, each non-blank and without whitespace. A
 *   read-only set by contract: the caller does not change it afterwards.
 * @throws IllegalArgumentException if [name] is not such a name, [groups] is empty, or a group is blank or holds
 *   whitespace.
 */
public data class FileRepository(val name: String, val url: URI, val groups: Set<String>) {

    /**
     * A repository in [directory], which need not exist. Its [url] is the directory's `file:` URI: absolute, the
     * working directory resolving a relative [directory], and ending with a slash when the directory exists at this
     * call.
     *
     * @param name the repository's name in the generated settings.
     * @param directory the repository's root directory.
     * @param groups the group prefixes the repository serves.
     * @throws IllegalArgumentException as the primary constructor does.
     */
    public constructor(name: String, directory: Path, groups: Set<String>) : this(name, directory.toUri(), groups)
```

`init` and its checks are unchanged. `mavenStatement()` writes `url.toString()` in place of
`directory.toUri().toString()`; with its KDoc, it reads:

```kotlin
    /**
     * The settings statement that declares this repository: `maven { name = "<name>"; url = uri("<url>") }`, the URL
     * written as the value holds it, so a repository made from a Windows directory puts no backslash in the Kotlin text.
     *
     * @return the statement, on one line.
     */
    internal fun mavenStatement(): String =
        "maven { name = ${kotlinString(name)}; url = uri(${kotlinString(url.toString())}) }"
```

The file's import region becomes:

```kotlin
//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.nio.file.Path
//endregion
```

The URL's scheme is not checked: Gradle reads any URL `uri(...)` takes, and the deterministic tests give `file:` URIs
of paths that need not exist.

**`PluginSource.kt`**:

```kotlin
public sealed interface PluginSource {
    /** Whether a nested build run with this source gets the plugin-under-test classpath injected. */
    public val injectsClasspath: Boolean
    /**
     * The statements of a settings `repositories { }` block, one line per element, unindented: a statement that spans
     * several lines is given line by line, its inner lines indented relative to its first.
     */
    public fun repositoryStatements(): List<String>
    /** The `plugins { }` entry that requests [id], optionally `apply false`. */
    public fun pluginRequest(id: String, apply: Boolean = true): String

    public data object Injected : PluginSource
    public data class Published(val repositories: List<FileRepository>, val version: String) : PluginSource {
        /** The union of the groups of every repository, in first-seen order. */
        public val groups: Set<String>
    }
}
```

- `Injected`: `injectsClasspath = true`; `repositoryStatements()` is `["mavenCentral()"]` (no `exclusiveContent` block: its samples
  resolve from Maven Central alone and the runner gets `withPluginClasspath()`); `pluginRequest("a.b")` is `id("a.b")`, and with
  `apply = false` `id("a.b") apply false`.
- `Published`: `injectsClasspath = false`. `repositoryStatements()` is one `exclusiveContent` block over **every** file
  repository, then `mavenCentral()`, and never `gradlePluginPortal()`. The block is given line by line, one list element
  per line below, from `exclusiveContent {` to its closing `}`, each inner line indented by four spaces per level relative
  to `exclusiveContent {`; `mavenCentral()` is the last element:

  ```
  exclusiveContent {
      forRepositories(
          maven { name = "r1"; url = uri("file:///.../a") },
          maven { name = "r2"; url = uri("file:///.../b") },
      )
      filter {
          includeGroupAndSubgroups("g1")
          includeGroupAndSubgroups("g2")
      }
  }
  mavenCentral()
  ```

  The filter is the union of the repositories' groups, each once, in first-seen order. One block, not one per repository: two
  blocks over one group exclude each other and the group resolves nowhere. `includeGroupAndSubgroups` covers the
  implementation group and every marker group under it with no pattern to escape; a regex filter would have to match the
  whole group. A plugin whose marker group (its id) is outside the listed groups falls through to Maven Central and fails,
  which the smoke test pins. `pluginRequest("a.b")` is `id("a.b") version "<version>"`, with ` apply false` appended for
  `apply = false`.
- **Programmer errors** (`IllegalArgumentException`): `Published` with no repository, two repositories with one name, or a
  blank version or a version with whitespace; `pluginRequest` with a blank id or an id with whitespace.
- A `Published` sample's build scripts must declare no `buildscript { repositories }` (Gradle rejects it beside
  `exclusiveContent` in `pluginManagement`); the factories declare none and the KDoc of `Published` says so.

**`SampleProject.kt`**:

```kotlin
public class SampleProject private constructor(public val files: Map<String, String>) {
    public fun withFile(relativePath: String, content: String = ""): SampleProject
    public fun withoutFile(relativePath: String): SampleProject
    public fun under(directory: String): SampleProject
    public fun withGradleProperty(key: String, escapedValue: String): SampleProject
    public fun withResolutionReport(configurations: List<String>, buildScript: String = BUILD_SCRIPT_FILE): SampleProject   // added in stage `readers`

    public companion object {
        public val EMPTY: SampleProject
        public const val SETTINGS_FILE: String = "settings.gradle.kts"
        public const val BUILD_SCRIPT_FILE: String = "build.gradle.kts"
        public const val GRADLE_PROPERTIES_FILE: String = "gradle.properties"
        public const val GRADLE_PROPERTIES: String          // the default text below
        public fun settings(source: PluginSource, rootProjectName: String, includes: List<String> = emptyList(),
                            pluginManagementStatements: List<String> = emptyList()): String
        public fun singleProject(source: PluginSource, rootProjectName: String, buildScript: String,
                                 gradleProperties: String = GRADLE_PROPERTIES): SampleProject
        public fun multiProject(source: PluginSource, rootProjectName: String, rootScript: String,
                                modules: Map<String, String>, gradleProperties: String = GRADLE_PROPERTIES): SampleProject
    }
}
```

`files` is a read-only map of path (forward slashes) to full text; every function returns a new value and touches no file
system.

- `withFile` replaces a file at that path. **Programmer errors** (`IllegalArgumentException`): a blank path, an absolute path, or a
  path with a `..` segment or a backslash (it would leave the workspace). `withoutFile` throws `NoSuchElementException`
  naming the path and the held paths when the file is absent, so a mistyped path cannot pass for a removal. `under` moves
  every file under `directory` (one workspace can hold several builds); it refuses, with `IllegalArgumentException`, what
  `withFile` refuses, through the same check, and a directory that ends with `/`. A path of `.` or empty segments
  (`./a.txt`, `d//e.txt`) and a name that only holds two dots (`a..b`) stay inside and are accepted.
- **The containment check**, a private function of the companion that `withFile` and `under` call first, as stage `sets`
  writes it, with `DRIVE_PREFIX` as built:

  ```kotlin
          // A path that would leave the directory it is resolved against: blank, written with a backslash, absolute here or
          // on Windows, or holding a '..' segment. subject names the path in the message.
          private fun requireInsideTheBuild(path: String, subject: String) {
              require(path.isNotBlank()) { "$subject is blank: '$path'" }
              require('\\' !in path) { "$subject holds a backslash: '$path'" }
              require(!path.startsWith("/") && !DRIVE_PREFIX.containsMatchIn(path)) { "$subject is absolute: '$path'" }
              require(".." !in path.split('/')) { "$subject holds a '..' segment: '$path'" }
          }
  ```

  `withFile` calls `requireInsideTheBuild(relativePath, "A sample file's path")` in place of its four `require` calls.
  `under` calls `requireInsideTheBuild(directory, "A sample directory")`, then
  `require(!directory.endsWith("/")) { "A sample directory ends with a slash: '$directory'" }`, in place of its one
  `require`; its KDoc's `@throws` becomes "if [directory] is blank, is absolute, holds a `..` segment or a backslash,
  which would leave the workspace, or ends with a slash." The function sits in the companion after `appendIndented`.

  Stage `coverage` adds a fifth refusal, a segment Windows keeps for a device: writing to `nul` there opens the device
  and writes no file, and Windows versions before 11 open a device for `con.txt` or `com1` as well (section 2.3), so no
  sample may name one, on any system. A segment is such a name when the part before its first dot, its trailing spaces
  removed, is one of them in any case: `NUL`, `nul.txt`, `Aux.tar.gz` and `NUL .txt` are, and `nullable.txt`,
  `com10.txt`, `lpt.txt` and `a.nul` are not. The function's comment and body become:

  ```kotlin
          // A path that would leave the directory it is resolved against, or reach a device: blank, written with a
          // backslash, absolute here or on Windows, holding a '..' segment, or holding a segment Windows keeps for a
          // device. subject names the path in the message.
          private fun requireInsideTheBuild(path: String, subject: String) {
              require(path.isNotBlank()) { "$subject is blank: '$path'" }
              require('\\' !in path) { "$subject holds a backslash: '$path'" }
              require(!path.startsWith("/") && !DRIVE_PREFIX.containsMatchIn(path)) { "$subject is absolute: '$path'" }
              val segments = path.split('/')
              require(".." !in segments) { "$subject holds a '..' segment: '$path'" }
              require(segments.none { DEVICE_NAME.matches(it.substringBefore('.').trimEnd()) }) {
                  "$subject holds a name Windows keeps for a device: '$path'"
              }
          }
  ```

  with, after `DRIVE_PREFIX` and before the comment of `MODULE_NAME`:

  ```kotlin
          // The names Windows keeps for devices, in any case, alone or before an extension: CON, PRN, AUX, NUL, COM0 to
          // COM9 and LPT0 to LPT9, and COM and LPT followed by a superscript 1, 2 or 3.
          private val DEVICE_NAME = Regex("(?i)(CON|PRN|AUX|NUL|COM[0-9¹²³]|LPT[0-9¹²³])")
  ```

  `withFile`, `withoutFile` and `under`, with their KDocs, as stage `coverage` leaves them, `withoutFile` unchanged;
  the file is UTF-8, as every source of the module is, so the superscripts are written as they are:

  ```kotlin
      /**
       * Returns a copy of this sample with [relativePath] set to [content], replacing a file already at that path. This
       * sample is unchanged.
       *
       * @param relativePath the file's path relative to the build's directory, with forward slashes.
       * @param content the file's full text; empty by default, which gives a file of zero bytes.
       * @return the new sample.
       * @throws IllegalArgumentException if [relativePath] is blank, is absolute, or holds a `..` segment or a backslash,
       *   which would leave the workspace, or a name Windows keeps for a device, such as `nul` or `con.txt`.
       */
      public fun withFile(relativePath: String, content: String = ""): SampleProject {
          requireInsideTheBuild(relativePath, "A sample file's path")
          return SampleProject(files + (relativePath to content))
      }

      /**
       * Returns a copy of this sample without the file at [relativePath]. This sample is unchanged.
       *
       * @param relativePath the file's path relative to the build's directory, with forward slashes.
       * @return the new sample.
       * @throws NoSuchElementException if this sample holds no file at [relativePath], naming the path and the paths
       *   held, so a mistyped path cannot pass for a removal.
       */
      public fun withoutFile(relativePath: String): SampleProject {
          if (relativePath !in files) throw NoSuchElementException("The sample holds no file '$relativePath': ${files.keys}")
          return SampleProject(files - relativePath)
      }

      /**
       * Returns a copy of this sample with every file moved under [directory], so that one workspace can hold several
       * builds side by side. This sample is unchanged.
       *
       * @param directory the directory relative to the workspace, with forward slashes and no trailing slash, for example
       *   `producer`.
       * @return the new sample.
       * @throws IllegalArgumentException if [directory] is blank, is absolute, holds a `..` segment or a backslash, which
       *   would leave the workspace, holds a name Windows keeps for a device, or ends with a slash.
       */
      public fun under(directory: String): SampleProject {
          requireInsideTheBuild(directory, "A sample directory")
          require(!directory.endsWith("/")) { "A sample directory ends with a slash: '$directory'" }
          return SampleProject(files.mapKeys { (relativePath, _) -> "$directory/$relativePath" })
      }
  ```
- `withGradleProperty(key, escapedValue)` appends the line `key=escapedValue`, ending with a line break, to
  `gradle.properties` (creating the file when absent, after a line break when the existing text lacks one). A later line
  wins when Gradle loads the file. The value is
  written as given: it must already be escaped as a `.properties` value and hold no CR or LF; `ThrowawayPgpKey.asPropertyValue`
  escapes a key ring. **Programmer errors:** a blank key or a key with whitespace, `=` or `:`; a value with a line break.
- `settings(...)` renders the generated settings. For `Injected` and a root named `sample` with no extras it is exactly:

  ```
  pluginManagement {
      repositories {
          mavenCentral()
      }
  }

  dependencyResolutionManagement {
      repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
      repositories {
          mavenCentral()
      }
  }

  rootProject.name = "sample"
  ```

  followed by a line break. `pluginManagementStatements` are written first inside `pluginManagement { }`, before
  `repositories`, each line of each statement indented by four spaces and an empty line left empty; each `includes` entry
  adds `include("<name>")` after `rootProject.name`. Both
  `repositories { }` blocks hold the lines of `source.repositoryStatements()`, each indented by eight spaces, as `mavenCentral()`
  is above; an empty line stays empty. The mode `FAIL_ON_PROJECT_REPOS` is in **every** generated settings file, as in the
  root build: the framework's plugins declare no repository (architecture 6.3), so a convention that adds one fails a test.
  Names go through `kotlinString`.
- **Every text the harness generates ends with a line break:** the settings, the line `withGradleProperty` appends, the
  default `gradle.properties` and `ResolutionReport.applyStatement` (section 6.5).
- `singleProject` holds `settings.gradle.kts` (from `settings`), `build.gradle.kts` (the given text) and `gradle.properties`.
  `multiProject` holds the settings with every module included, the root script, `gradle.properties` and
  `<module>/build.gradle.kts` for each entry of `modules`. A module's name is both a directory of the workspace and a
  project name, so it is one path segment of a letter or digit followed by letters, digits, `.`, `_` or `-`: no
  separator, no `:`, no leading dot, so neither `.`, `..` nor `.gradle`. **Programmer errors:** a blank root name, an
  empty `modules` map, or a module name that does not match. Stage `sets` replaces the check of the module names,
  `require(modules.keys.all { it.isNotBlank() }) { ... }`, with

  ```kotlin
              modules.keys.forEach { module ->
                  require(MODULE_NAME.matches(module)) {
                      "A module's name is a letter or digit followed by letters, digits, '.', '_' or '-': '$module'"
                  }
              }
  ```

  and adds, after `DRIVE_PREFIX`:

  ```kotlin
          // One path segment that is also a Gradle project name: no separator, no ':', no leading dot (so neither '.',
          // '..' nor '.gradle').
          private val MODULE_NAME = Regex("[A-Za-z0-9][A-Za-z0-9._-]*")
  ```

  `multiProject`'s KDoc: `@param modules` ends "at least one, each name a letter or digit followed by letters, digits,
  `.`, `_` or `-`.", and `@throws` becomes "if [rootProjectName] is blank, [modules] is empty, or a module's name is not
  a letter or digit followed by letters, digits, `.`, `_` or `-`: such a name could leave the workspace, name a nested
  project or name a directory Gradle keeps for itself, such as `.gradle`."

  Stage `coverage` refuses three more kinds of module name:

  - *A name that ends with a dot.* Gradle refuses it as a project's name (section 2.3), and on Windows its build script
    would be written into a directory without that dot or, for a name that ends with two dots or more, not written at
    all.
  - *A name Windows keeps for a device*, refused as a file's path is.
  - *`buildSrc`, in any case.* It is the directory of a build's own build logic, and Gradle refuses it as a project's
    name, in that spelling alone. It accepts `BuildSrc`; but where the file system ignores case, as on Windows, that
    module's directory is also the one Gradle finds as the build logic and builds first, without the sample's settings,
    so the module's script runs twice and a plugin whose version the settings supply is not found (section 2.3). The
    name is refused alike on every system, as a device's is. A longer name that begins with it, such as `buildSrc2`, is
    a module's like any other; and a sample that needs build logic of its own writes its files with `withFile`, which
    takes a path under `buildSrc/` as it takes any other.

  `MODULE_NAME` and its comment become as below, with the constant `BUILD_LOGIC_DIRECTORY` after them,

  ```kotlin
          // One path segment that is also a Gradle project name: no separator, no ':', no leading or trailing dot (so
          // neither '.', '..' nor '.gradle', and no name Windows would write without its last dot).
          private val MODULE_NAME = Regex("[A-Za-z0-9]([A-Za-z0-9._-]*[A-Za-z0-9_-])?")

          // The directory of a build's own build logic. Gradle refuses a project of this name; of a name that differs in
          // case it makes a project, and where the file system ignores case it builds that project's directory as the
          // build logic as well.
          private const val BUILD_LOGIC_DIRECTORY = "buildSrc"
  ```

  and `multiProject`, with its KDoc, becomes

  ```kotlin
          /**
           * A multi-project build: `settings.gradle.kts` from [settings] with every module included, the root
           * `build.gradle.kts` with [rootScript], `gradle.properties`, and `<module>/build.gradle.kts` for each entry of
           * [modules]. The modules hold no source; a test adds each module's files with [withFile].
           *
           * @param source the plugin source the settings are rendered for.
           * @param rootProjectName the root project's name; non-blank.
           * @param rootScript the full text of the root build script.
           * @param modules each module's directory name, which is also its project name, mapped to the full text of its
           *   build script, in the order the modules are included; at least one, each name a letter or digit, followed
           *   by letters, digits, `.`, `_` or `-` and not ending with `.`, and none `buildSrc`, in any case, or a name
           *   Windows keeps for a device.
           * @param gradleProperties the full text of `gradle.properties`; [GRADLE_PROPERTIES] by default.
           * @return the sample.
           * @throws IllegalArgumentException if [rootProjectName] is blank, [modules] is empty, or a module's name is
           *   not a letter or digit, followed by letters, digits, `.`, `_` or `-` and not ending with `.`, or is
           *   `buildSrc`, in any case, or a name Windows keeps for a device: such a name could leave the workspace, name a
           *   nested project, name a directory Gradle keeps for itself, such as `.gradle` or `buildSrc`, or be written
           *   under another name or as a device.
           */
          public fun multiProject(
              source: PluginSource,
              rootProjectName: String,
              rootScript: String,
              modules: Map<String, String>,
              gradleProperties: String = GRADLE_PROPERTIES,
          ): SampleProject {
              require(modules.isNotEmpty()) { "A multi-project sample needs at least one module" }
              modules.keys.forEach { module ->
                  require(MODULE_NAME.matches(module)) {
                      "A module's name is a letter or digit, followed by letters, digits, '.', '_' or '-' and not " +
                          "ending with '.': '$module'"
                  }
                  require(!module.equals(BUILD_LOGIC_DIRECTORY, ignoreCase = true)) {
                      "A module's name is the one Gradle keeps for the build logic, '$BUILD_LOGIC_DIRECTORY' in any case: '$module'"
                  }
                  requireInsideTheBuild(module, "A module's name")
              }
              return SampleProject(
                  mapOf(
                      SETTINGS_FILE to settings(source, rootProjectName, includes = modules.keys.toList()),
                      BUILD_SCRIPT_FILE to rootScript,
                      GRADLE_PROPERTIES_FILE to gradleProperties,
                  ) + modules.mapKeys { (module, _) -> "$module/$BUILD_SCRIPT_FILE" },
              )
          }
  ```
- The default `gradle.properties` is KotlinBottools': the configuration cache on; file-system watching off, so the daemon keeps no
  watch on a workspace between builds; the Kotlin compiler in the daemon's process, with no Kotlin daemon of its own; the
  daemon's heap capped at 2 GB and Metaspace at 1 GB:

  ```
  org.gradle.configuration-cache=true
  org.gradle.vfs.watch=false
  kotlin.compiler.execution.strategy=in-process
  org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g
  ```

  It holds nothing about the JDK (section 6.4).
- KotlinBottools' kotlin-library, published-library and Dokka-placeholder factories, its foojay-resolver settings and its detekt
  file are bottools-specific and are not ported; the generic factories above replace them.

### 6.4 The nested build's JDK

The harness writes nothing about the JDK into any generated file, reads no JDK system property, and the outer build passes
none (`configureNestedBuildTests` adds none). The nested daemon runs on the test JVM, which is the toolchain launcher of
`test-harness`'s `jvmToolchain(21)`; inside the nested build that JVM is the current JVM, which Gradle ranks above every other
installation, for the sample and for an included copy of `build-logic` alike. Why not the alternatives: a path in the
sample's `gradle.properties` would be redundant for the root build and would not reach the included copy; `org.gradle.java.home`
only restates the daemon's own JVM; a toolchain resolver needs the Plugin Portal and a download this build turns off.

Consequences stated where they bite: a nested-build test started outside Gradle on a JDK other than 21 (from an IDE) fails with
Gradle's "no matching toolchains" message, which `CONTRIBUTING.md` says (section 7); a CI runner installs a JDK 21 with
`actions/setup-java` before the Gradle step, since GitHub-hosted images set `JAVA_HOME` to a JDK 17 (section 12, `ci`); a later
test that needs a nested daemon on another JVM writes `org.gradle.java.home` into its own sample and names the JDK 21 where
included builds read it. The smoke test proves the reliance from the nested build's own output (section 6.8).

### 6.5 The report readers

Same package and directory as 6.2. Each public declaration has KDoc with `@param`, `@return` and `@throws`.

**`TestReports.kt`** (KotlinBottools'):

```kotlin
public object TestReports {
    public fun resultClasses(workspace: ProjectWorkspace, taskName: String, projectDir: String = ""): Result<Set<String>>
    public fun resultClasses(reportDir: Path): Result<Set<String>>
}
```

The package-qualified class names of the `<testcase classname="...">` elements of every `TEST-*.xml` directly in
`<projectDir>/build/test-results/<taskName>` (the workspace root when `projectDir` is empty). The XML files, not task
outcomes, are the evidence of test selection: a set task whose package matches nothing may still end `SUCCESS`; neither the
report's file name (Gradle shortens long ones) nor `<testsuite name>` is relied on. A directory that is absent or holds no
report is `Result.success(emptySet())`. **Departure from the port, with its reason (R-29):** the port throws `IOException` and
`SAXException`; an unreadable or malformed report is an operational failure, so it is `Result.failure` here and the test
unwraps with `getOrThrow()`. The parser is the JDK's `DocumentBuilderFactory` with
`http://apache.org/xml/features/disallow-doctype-decl` set, so a DOCTYPE is a failure.

Stage `coverage` states what a `<testcase>` without a `classname` gives, as the reader has always read it
(`getAttribute` returns the empty string for an absent attribute). A report whose bytes are not UTF-8 is malformed to
the parser, a `SAXException`, as section 2.3 says, and the KDoc's failures already name it. The KDoc of
`resultClasses(reportDir)`, as stage `coverage` leaves it:

```kotlin
    /**
     * The package-qualified names of the test classes with a report in [reportDir]: the `classname` attribute of every
     * `<testcase>` element of each `TEST-*.xml` directly in it, the empty string for one without the attribute. Other
     * files and sub-directories are ignored.
     *
     * @param reportDir a test task's report directory, `build/test-results/<taskName>` of its project.
     * @return the class names, as a read-only set, empty when [reportDir] is not a directory or holds no report; or a
     *   failure carrying the [java.io.IOException] of a report that could not be read or the
     *   [org.xml.sax.SAXException] of one that is malformed or declares a DOCTYPE.
     */
    public fun resultClasses(reportDir: Path): Result<Set<String>> =
```

**`ModuleMetadata.kt`**: KotlinBottools' public shape, unchanged:

```kotlin
public class ModuleMetadata private constructor(public val variants: List<Variant>) {
    public val variantAttributes: Map<String, Map<String, Any?>>
    public fun variant(name: String): Result<Variant>
    public fun jvmVersion(variantName: String): Result<Int>
    public class Variant(val name: String, val attributes: Map<String, Any?>, val capabilities: List<String>,
        val dependencies: List<Dependency>, val dependencyConstraints: List<Dependency>, val files: List<String>)
    public class Dependency(val group: String, val module: String, val requires: String?, val strictly: String?)
    public companion object {
        public const val JVM_VERSION_ATTRIBUTE: String = "org.gradle.jvm.version"
        public fun parse(file: Path): Result<ModuleMetadata>
    }
}
```

The change: `parse` reads with `Json.parseToJsonElement(Files.readString(file)).jsonObject` (kotlinx-serialization-json's tree
API, no compiler plugin) instead of Groovy's `JsonSlurper`, which stays inside `gradleTestKit()` but would make the harness
depend on Gradle keeping Groovy there. `variants` is read as a `jsonArray` and each field with `jsonObject["x"]`. Attribute
values keep their public type, `Any?`: a JSON string is a `String`, a boolean a `Boolean`, a whole number an `Int` when it
fits and a `Long` otherwise, any other number a `Double`, `JsonNull` is `null`, and an object or array is its JSON text, so
`jvmVersion`'s `as? Number` is unchanged. A `Dependency`'s `requires` and `strictly` are read from `version.requires` and
`version.strictly`, each `null` when absent. Capabilities are `"group:name:version"`.

**Mandatory values.** Every value the reader returns that the
[module metadata specification](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/design/gradle-module-metadata-latest-specification.md)
makes mandatory is read as it is or fails the parse, never stands in as a text such as `null`: a variant's `name`; a
capability's `group`, `name` and `version`; a dependency's and a dependency constraint's `group` and `module`; a file's
`name`. One that is absent or JSON `null` fails `parse` with an `IllegalArgumentException` whose message names the entry,
the file and the key, for example `A capability of variant 'apiElements' in /.../sample.module has no 'version'`. An array
field that is absent or not an array, and an element of one that is not an object, give no entry. `parse` returns
`Result.failure` for a missing file, malformed JSON, a root that is not an object, a missing `variants` array, a variant
that is not an object, or a missing mandatory value, through `runCatching`. `variant` and `jvmVersion` return
`Result.failure(NoSuchElementException)` for an absent variant or a non-numeric or absent attribute.

`parse`, with its KDoc, and the two helpers that read the mandatory values, as stage `corrections` writes them over the
module as built (the other members of the companion are unchanged):

```kotlin
        /**
         * Parses a module metadata file on the calling thread.
         *
         * @param file the `.module` or `module.json` file.
         * @return the parsed metadata, or a failure when the file is missing, is not JSON, its root is not an object, it
         *   has no `variants` array, a variant is not an object, or a variant, capability, dependency, dependency
         *   constraint or file lacks a value the module metadata specification makes mandatory, which is an
         *   [IllegalArgumentException] naming the entry, the file and the value.
         */
        public fun parse(file: Path): Result<ModuleMetadata> =
            runCatching {
                val root = Json.parseToJsonElement(Files.readString(file)) as? JsonObject
                    ?: throw IllegalArgumentException("$file is not a JSON object")
                val variants = root["variants"] as? JsonArray ?: throw IllegalArgumentException("No 'variants' array in $file")
                variants.map { element ->
                    val variant = element.jsonObject
                    val name = variant.mandatory("name", "A variant", file)
                    Variant(
                        name = name,
                        attributes = (variant["attributes"] as? JsonObject).orEmpty().mapValues { (_, value) -> attributeValue(value) },
                        capabilities = entries(variant["capabilities"]).map { capability ->
                            listOf("group", "name", "version")
                                .joinToString(":") { key -> capability.mandatory(key, "A capability of variant '$name'", file) }
                        },
                        dependencies = dependencies(variant["dependencies"], "A dependency of variant '$name'", file),
                        dependencyConstraints =
                            dependencies(variant["dependencyConstraints"], "A dependency constraint of variant '$name'", file),
                        files = entries(variant["files"]).map { it.mandatory("name", "A file of variant '$name'", file) },
                    )
                }
            }
                .map { ModuleMetadata(it) }
                .onSuccess { log.debug { "parsed ${it.variants.size} variants from $file" } }
                .onFailure { log.warn(it) { "could not parse $file" } }

        // The text of a value the module metadata specification makes mandatory; owner names the entry that holds it.
        private fun JsonObject.mandatory(key: String, owner: String, file: Path): String =
            text(key) ?: throw IllegalArgumentException("$owner in $file has no '$key'")

        // dependencies[] and dependencyConstraints[] share one entry shape: group, module and an optional version object.
        private fun dependencies(field: JsonElement?, owner: String, file: Path): List<Dependency> =
            entries(field).map { entry ->
                val version = entry["version"] as? JsonObject
                Dependency(
                    group = entry.mandatory("group", owner, file),
                    module = entry.mandatory("module", owner, file),
                    requires = version?.text("requires"),
                    strictly = version?.text("strictly"),
                )
            }
```

`attributeValue`, `text` and `entries` stay as they are; `mandatory` goes after `text`, and the new `dependencies` replaces
the one-parameter function of the same name. The tests that pin the change are in section 9.

Stage `coverage` completes the KDoc of `Variant` with the one value form its `attributes` left out, an unquoted
literal that is none of the types above, which the JSON reader passes through. No code changes. The KDoc, as stage
`coverage` leaves it:

```kotlin
    /**
     * One variant. Every list is read-only, in file order, and empty when the variant declares none.
     *
     * @property name the variant name.
     * @property attributes the attributes, key to value: a JSON string is a [String], a boolean a [Boolean], a whole
     *   number an [Int] when it fits and a [Long] otherwise, any other number a [Double], JSON `null` is `null`, an
     *   object or an array is its JSON text, and an unquoted literal that is none of these is its text.
     * @property capabilities the capabilities as `group:name:version`.
     * @property dependencies the entries of `dependencies[]`: the edges to other modules.
     * @property dependencyConstraints the entries of `dependencyConstraints[]`: versions set for modules without an
     *   edge of their own, which is where a strict pin beside a project dependency is published.
     * @property files the `name` of each file entry.
     */
    public class Variant(
```

**`JarClasses.kt`** (KotlinBottools', unchanged): `public object JarClasses { fun majors(jar: Path): Result<Map<String, Int>>;
fun entries(jar: Path): Result<List<String>> }`: the class-file major version of every class entry (`META-INF/versions/`
included; 65 is Java 21, 61 is Java 17), read from bytes 6 and 7 of the header, an independent oracle that shares no code with
any production scan; and the non-directory entry names. A missing file, a non-zip or a class entry shorter than eight bytes is
`Result.failure`.

**`PomFile.kt`** (WebTools'):

```kotlin
public class PomFile private constructor(private val project: Element) {
    public fun text(path: String): String?
    public fun dependencies(): List<Dependency>
    public class Dependency(val groupId: String, val artifactId: String, val version: String?, val scope: String?, val optional: Boolean)
    public companion object { public fun parse(file: Path): Result<PomFile> }
}
```

`text(path)` follows the first child of each name below the document element (`licenses/license/name`) and returns the trimmed
text or `null`. The one change: `Dependency` gains `version: String?`, because a marker POM's dependency on the implementation
is at the same `-SNAPSHOT` version and the smoke test and the plugin-module sample assert it. `parse` is `Result.failure` for a
missing file, malformed XML or a DOCTYPE (same parser setting as `TestReports`).

**`ResolutionReport.kt`** (WebTools'):

```kotlin
public class ResolutionReport private constructor(public val variants: List<ResolvedVariant>, public val files: List<String>) {
    public class ResolvedVariant(val source: String, val module: String, val name: String,
        val capabilities: List<String>, val attributes: Map<String, String>)
    public companion object {
        public const val SCRIPT_FILE: String = "resolution-report.gradle.kts"
        public val script: String            // the text of the report script, read once from the resource below
        public fun applyStatement(configurations: List<String>): String
        public fun read(workspace: ProjectWorkspace, projectDir: String, configuration: String): Result<ResolutionReport>
    }
}
```

The report script is a harness resource, `test-harness/src/main/resources/com/spartanlabs/testing/support/build/resolution-report.gradle.kts`,
not a Kotlin string (the port needs a `${DOLLAR}` constant to write `$` in a raw string): WebTools' `RESOLUTION_REPORT`
with every `${DOLLAR}` replaced by `$`. Its text (the plan's text prevails over the source if they differ):

```kotlin
val reportedConfigurations: List<String> = (extra["resolutionReport.configurations"] as List<*>).map { it.toString() }

tasks.register("resolutionReport") {
    val outputDirectory = layout.buildDirectory.dir("reports/resolution")
    val reports: Map<String, Provider<List<String>>> = reportedConfigurations.associateWith { name ->
        val incoming = configurations.getByName(name).incoming
        val variants = incoming.resolutionResult.rootComponent.map { root ->
            val seen = LinkedHashSet<ResolvedComponentResult>()
            val queue = ArrayDeque(listOf(root))
            while (queue.isNotEmpty()) {
                val next = queue.removeFirst()
                if (seen.add(next)) queue.addAll(next.dependencies.filterIsInstance<ResolvedDependencyResult>().map { it.selected })
            }
            seen.flatMap { component ->
                val source = if (component.id is ProjectComponentIdentifier) "project" else "module"
                val module = component.moduleVersion?.let { "${it.group}:${it.name}:${it.version}" }.orEmpty()
                component.variants.map { variant ->
                    val attributes = variant.attributes.keySet().sortedBy { it.name }
                        .joinToString(";") { key -> "${key.name}=${variant.attributes.getAttribute(key)}" }
                    val capabilities = variant.capabilities.joinToString(";") { "${it.group}:${it.name}:${it.version}" }
                    listOf("variant", source, module, variant.displayName, capabilities, attributes).joinToString("\t")
                }
            }
        }
        val files = incoming.artifacts.resolvedArtifacts.map { artifacts -> artifacts.map { "file\t${it.file.name}" }.sorted() }
        variants.zip(files) { v, f -> v + f }
    }
    reports.forEach { (name, lines) -> inputs.property("lines-$name", lines) }
    outputs.dir(outputDirectory)
    doLast {
        val directory = outputDirectory.get().asFile.apply { mkdirs() }
        reports.forEach { (name, lines) -> directory.resolve("$name.tsv").writeText(lines.get().joinToString("\n") + "\n") }
    }
}
```

It is Provider-based and configuration-cache compatible: registering each provider with `inputs.property` makes the
resolution a task input and orders the report after the producing tasks. `script` reads the resource once (a `lazy`); a
missing resource is a programmer error (`error(...)`, `IllegalStateException`). `applyStatement(configurations)` returns the two
statements a build script appends, with names through `kotlinString`, every line ending with a line break, the last
included:

```
extra["resolutionReport.configurations"] =
    listOf("compileClasspath", "runtimeClasspath")
apply(from = rootProject.file("resolution-report.gradle.kts"))
```

`read` reads `<projectDir>/build/reports/resolution/<configuration>.tsv`, or `build/reports/resolution/<configuration>.tsv` when
`projectDir` is empty, for a project at the workspace's root, as `TestReports` takes it; one `variant<TAB>source<TAB>group:name:version<TAB>variant
name<TAB>capabilities(;)<TAB>attributes(k=v;...)` line per selected variant and one `file<TAB>name` line per resolved file
(`split("\t", limit = 6)`, so an empty capabilities field survives and the attributes keep their own text). **Failures**
(`Result.failure(IllegalStateException)`): no such file, an unknown line kind, a short `variant` or `file` line; or the
`IOException`.

Stage `coverage` refuses an empty list in `applyStatement`. It would write `listOf()`, which a build script cannot
compile, since nothing gives the list's element type, so the mistake would surface as a nested build's compilation
error rather than at the call. The function becomes

```kotlin
        /**
         * The two statements a build script appends to get the report of [configurations]: the configuration names as
         * an extra property, then the application of [SCRIPT_FILE] from the root project's directory.
         *
         * @param configurations the names of the configurations to report, for example `runtimeClasspath`; at least one.
         * @return the statements, ending with a line break.
         * @throws IllegalArgumentException if [configurations] is empty: the statements would not compile.
         */
        public fun applyStatement(configurations: List<String>): String {
            require(configurations.isNotEmpty()) { "A resolution report needs at least one configuration" }
            return "extra[\"resolutionReport.configurations\"] =\n" +
                "    listOf(${configurations.joinToString(", ") { kotlinString(it) }})\n" +
                "apply(from = rootProject.file(${kotlinString(SCRIPT_FILE)}))\n"
        }
```

and `SampleProject.withResolutionReport`'s KDoc names that refusal, which the function passes on. With its KDoc, as
stage `coverage` leaves it:

```kotlin
    /**
     * Returns a copy of this sample that reports what [configurations] resolve to: the report script is added as
     * [ResolutionReport.SCRIPT_FILE] at the sample's root, and the statements of [ResolutionReport.applyStatement] are
     * appended to the build script at [buildScript], after a line break. The build then has the task `resolutionReport`,
     * and [ResolutionReport.read] reads what it wrote. This sample is unchanged.
     *
     * @param configurations the names of the configurations to report, for example `runtimeClasspath`; at least one.
     * @param buildScript the path of the build script that applies the report; the root build script by default.
     * @return the new sample.
     * @throws NoSuchElementException if this sample holds no file at [buildScript], naming the script and the paths
     *   held.
     * @throws IllegalArgumentException if [configurations] is empty.
     */
    public fun withResolutionReport(configurations: List<String>, buildScript: String = BUILD_SCRIPT_FILE): SampleProject {
        val script = files[buildScript]
            ?: throw NoSuchElementException("The sample holds no build script '$buildScript': ${files.keys}")
        return withFile(ResolutionReport.SCRIPT_FILE, ResolutionReport.script)
            .withFile(buildScript, script + "\n" + ResolutionReport.applyStatement(configurations))
    }
```

### 6.6 The throwaway key

**`ThrowawayPgpKey.kt`** (WebTools'):

```kotlin
public object ThrowawayPgpKey {
    public fun generate(passphrase: String): Result<String>
    public fun asPropertyValue(armoured: String): String
}
```

`generate` returns an ASCII-armoured RSA-2048 OpenPGP secret key ring protected by `passphrase` (AES-256, self-certified with
SHA-256, user id `throwaway <throwaway@example.invalid>`, a reserved TLD so the key can never name a real address), valid for
the run that made it, or `Result.failure` holding the generation error. The one change from the port: the key pair is built with
`JcaPGPKeyPair(PublicKeyPacket.VERSION_4, PGPPublicKey.RSA_GENERAL, generator.generateKeyPair(), Date())` (import
`org.bouncycastle.bcpg.PublicKeyPacket`), the non-deprecated constructor of BouncyCastle 1.87; the stale comment about the
deprecation goes with it. `asPropertyValue` returns the key as a one-line `.properties` value: CR removed, each LF written `\n`.
The KDoc states the handling rule: the key is written only into a generated project's `gradle.properties` inside the workspace,
never logged, never passed as a command-line argument, never committed; `ProjectWorkspace.close()` deletes it best-effort (a
file a Windows daemon holds can remain under `build/testkit/projects/` until `clean`). The only log line is a `debug` line
that a key was generated (no material). How the key and passphrase reach a nested build is section 12 (`acceptance`).

Stage `coverage` gives `generate` its two other inputs as parameters, so a test can fix the key it gets. As built, the
key pair and its self-certification are dated by the clock (`Date()`, and BouncyCastle stamps a certification that has
no creation-time subpacket with the clock's time), and the key's primes and the encryption's salt and initialisation
vector come from sources the call cannot reach. The function and its KDoc become:

```kotlin
    /**
     * Generates an ASCII-armoured RSA-2048 OpenPGP secret key ring protected by [passphrase] on the calling thread:
     * encrypted with AES-256, self-certified with SHA-256, with the user id `throwaway <throwaway@example.invalid>`. It
     * is meant for the run that made it and is stored nowhere. The key and its self-certification are dated
     * [creationTime] and every random value is drawn from [random], so the same time and a source seeded the same way
     * give the same text.
     *
     * @param passphrase the passphrase that protects the secret key.
     * @param creationTime the time the key and its self-certification are dated; now by default.
     * @param random the source of the key's primes and of the encryption's salt and initialisation vector; a new
     *   [SecureRandom] by default.
     * @return the armoured secret key ring, or a failure holding the generation error, such as the one of a [passphrase]
     *   that holds an unpaired surrogate and so cannot be encoded.
     */
    public fun generate(
        passphrase: String,
        creationTime: Instant = Instant.now(),
        random: SecureRandom = SecureRandom(),
    ): Result<String> =
        runCatching {
            val created = Date.from(creationTime)
            val generator = KeyPairGenerator.getInstance("RSA").apply { initialize(KEY_BITS, random) }
            val keyPair = JcaPGPKeyPair(PublicKeyPacket.VERSION_4, PGPPublicKey.RSA_GENERAL, generator.generateKeyPair(), created)
            // SHA-1 is the secret-key checksum digest the OpenPGP format fixes, not the signature hash: the
            // self-certification signs with SHA-256 and the ring is encrypted with AES-256 under the passphrase. The
            // hashed subpackets carry the self-certification's creation time, which would otherwise be the clock's; there
            // are no unhashed ones. The user id's TLD is reserved (RFC 2606), so the key can never name a real address.
            val hashed = PGPSignatureSubpacketGenerator().apply { setSignatureCreationTime(true, created) }.generate()
            val ring = PGPKeyRingGenerator(
                PGPSignature.POSITIVE_CERTIFICATION, keyPair, USER_ID,
                JcaPGPDigestCalculatorProviderBuilder().build().get(HashAlgorithmTags.SHA1), hashed, null,
                JcaPGPContentSignerBuilder(keyPair.publicKey.algorithm, HashAlgorithmTags.SHA256).setProvider(BouncyCastleProvider()),
                JcePBESecretKeyEncryptorBuilder(SymmetricKeyAlgorithmTags.AES_256).setProvider(BouncyCastleProvider())
                    .setSecureRandom(random)
                    .build(passphrase.toCharArray()),
            )
            val out = ByteArrayOutputStream()
            ArmoredOutputStream(out).use { ring.generateSecretKeyRing().encode(it) }
            out.toString(Charsets.US_ASCII)
        }
            .onSuccess { log.debug { "generated a throwaway OpenPGP key (RSA $KEY_BITS)" } }
            .onFailure { log.warn(it) { "could not generate a throwaway OpenPGP key" } }
```

The file's import regions `2. Intended Function` and `3. Utility / Catch-all` become:

```kotlin
//region 2. Intended Function
import org.bouncycastle.bcpg.ArmoredOutputStream
import org.bouncycastle.bcpg.HashAlgorithmTags
import org.bouncycastle.bcpg.PublicKeyPacket
import org.bouncycastle.bcpg.SymmetricKeyAlgorithmTags
import org.bouncycastle.jce.provider.BouncyCastleProvider
import org.bouncycastle.openpgp.PGPKeyRingGenerator
import org.bouncycastle.openpgp.PGPPublicKey
import org.bouncycastle.openpgp.PGPSignature
import org.bouncycastle.openpgp.PGPSignatureSubpacketGenerator
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPContentSignerBuilder
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPDigestCalculatorProviderBuilder
import org.bouncycastle.openpgp.operator.jcajce.JcaPGPKeyPair
import org.bouncycastle.openpgp.operator.jcajce.JcePBESecretKeyEncryptorBuilder
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.ByteArrayOutputStream
import java.security.KeyPairGenerator
import java.security.SecureRandom
import java.time.Instant
import java.util.Date
//endregion
```

The tests whose key's time and material do not matter, the nonfunctional tests of the key and the smoke test's
property sample, keep the defaults.

### 6.7 The module's test sets

Each test is in the set whose definition in R-12 it meets, and its package mirrors what it tests (R-12): the tests of
the harness, `com.spartanlabs.testing.support.build`, sit in `com.spartanlabs.testing.<set>.build`; those of the
module's test support `com.spartanlabs.testing.support.harness` (the launcher session listener, the recorder of the
harness's log and the helpers that read a published repository) and of its own declared sets in
`com.spartanlabs.testing.<set>.harness`; those of `build-logic`'s conventions, of `BuildLogicSource` and of the
convention samples in `com.spartanlabs.testing.<set>.buildlogic`, as `build-logic`'s own tests mirror
`com.spartanlabs.buildlogic`. Paths are under `test-harness/src/test/kotlin/com/spartanlabs/testing/`. One test class
per file, each with a class KDoc that begins with its set ("Gating tests -", "Component tests -", "Deterministic tests
-", "Integration tests -", "Non-functional tests -") and names what it asserts, as `build-logic`'s do. Test code is
JUnit 5 with `kotlin.test` assertions, the JUnit annotation imported as `JUnitTest`, and expected values written out in
the test. What each class asserts is in section 9.

| Set | Run by | What its tests are |
|---|---|---|
| gating | `gatingTest`, and `test` | One check of each part of the harness; the module's set folders against the sets its build script declares; and the state the launcher session listener left in the running test JVM, which no isolated test can see. What a change must not break before it is committed. |
| component | `componentTest`, and `test` | Each part of the harness and of the test support in isolation, on the test's own temporary directory, with every collaborator real and every input from outside the test given by the test (below). They start no build and run no Gradle. |
| deterministic | `deterministicTest`, and `test` | The pure functions: a value in, a value out, with no file of the test's own, no process, no clock and no randomness (the report script some of them read is a resource of the module itself). The text the harness renders (the Kotlin quoting, a repository's statement, the settings, a sample's files, the report script's statements), the values it refuses, the environment scrub on a given map, the property form of a key's text, the text forms of three readers' values, and the pure parts of the test support: the files of the convention samples and the paths of a published module's files. |
| integration | `integrationTest` | Nested builds: the smoke test (section 6.8) and the tests of the two convention samples (section 6.9). |
| nonfunctional | `nonfunctionalTest` | The security controls of the harness, each tested as such (below), and the configuration cache (section 6.9). |

`test` runs the three sets that start no nested build, so `./gradlew build` runs them; the other two are on their own
tasks and are not on `check` (section 6.10).

**The fixture of the component tests.** The component tests work on the test's own temporary directories, which JUnit
creates for the one test and deletes after it (`@TempDir`), and mock nothing. A test's own temporary directory is part
of the isolated unit, not an external system: what the parts under test do is write, read and delete files (the
workspace writes a sample and deletes itself, the readers parse report files, module metadata, POMs and jars, the runner
of a nested build takes a project directory and a TestKit directory), so the file is the unit's input and output, and a
stand-in file system would assert only what the test told it to answer. No test of the set touches anything outside its
own directories: no network, no process, no Gradle, no directory another test can see. This is the fixture
`build-logic`'s component tests use for the same reason
([#3's plan](../3-repository-build/plan.md#9-test-plan), section 9). MockK is therefore not added (R-1162).

**The deterministic tests' repositories.** A deterministic test that renders a file repository gives it a literal URI
through the primary constructor, such as `URI("file:///file-repositories/a/")`, and writes the statement it expects out
in full (section 9): a repository is a value and its statement a text, and nothing under the test looks at a file system
or at the working directory. Stage `coverage` replaces the path stage `sets` gave them,
`Path.of("").toAbsolutePath().resolve("file-repositories")`, with its line comment: `toAbsolutePath` read the working
directory and `toUri` asked the file system whether the directory existed. The one test of the directory constructor is
a component test, on a directory of its own (section 9).

**What a test fixes.** A gating, component or deterministic test gives the unit under it every input section 5 makes a
parameter, so a run reads no clock and draws from no random source the test did not seed. The component and gating tests
that create workspaces give `ProjectWorkspace.create` a `Random(0)` (a field of the class, so each test method gets a
fresh one and the same names), and the two cases of `ProjectWorkspaceComponentTest` that need two sources seeded alike
make each as `Random(SEED)`; the tests of the key give `ThrowawayPgpKey.generate` the time `2026-01-01T00:00:00Z` and a
`SHA1PRNG` seeded before its first use; and every zip entry a test writes carries the local time 2000-01-01T00:00
(`timeLocal = LocalDateTime.of(2000, 1, 1, 0, 0)`), which `ZipOutputStream` would otherwise take from the clock, and
which, unlike a time in milliseconds, is written without the JVM's time zone (section 2.3). Logback stamps each event it
records with the clock's time, and no assertion reads the stamp. Two gating tests read state outside a directory of
their own by design, which is what they check: `TestSetsGatingTest` reads the module's build script and its set folders,
which `gatingTest` and `test` declare as inputs (section 6.1), and `LogbackProviderSessionListenerGatingTest` reads the
running test JVM's system properties and slf4j's binding.

**The harness's log under test.** `support/harness/HarnessLogs.kt` holds the one recorder of the harness's log, which
stage `coverage` moves out of `ThrowawayPgpKeyNonFunctionalTest` and widens to the whole support package:

```kotlin
package com.spartanlabs.testing.support.harness

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.Logger
import ch.qos.logback.classic.spi.ILoggingEvent
import ch.qos.logback.classic.spi.ThrowableProxyUtil
import ch.qos.logback.core.read.ListAppender
import org.slf4j.LoggerFactory
//endregion

/**
 * Runs [block] while every event the harness and the test support log, at every level, is recorded, and returns what
 * [block] returned with the events in the order they were logged. The logger of `com.spartanlabs.testing.support` gets a
 * `ListAppender`, the level `TRACE` and no additivity for the block, so the events reach no console, and gets its
 * level, additivity and appenders back afterwards, whether [block] throws or not. The module's tests run one at a time,
 * so no other test logs into the recording.
 *
 * @param block the code whose logging is recorded.
 * @return what [block] returned and the recorded events, a read-only list.
 */
internal fun <T> recordingHarnessLogs(block: () -> T): Pair<T, List<ILoggingEvent>> {
    val logger = LoggerFactory.getLogger(HARNESS_LOGGER) as Logger
    val appender = ListAppender<ILoggingEvent>().apply {
        context = logger.loggerContext
        start()
    }
    val level = logger.level
    val additive = logger.isAdditive
    logger.addAppender(appender)
    logger.level = Level.TRACE
    logger.isAdditive = false
    try {
        return block() to appender.list.toList()
    } finally {
        logger.detachAppender(appender)
        logger.level = level
        logger.isAdditive = additive
        appender.stop()
    }
}

/** The event's formatted message followed by its stack trace, if it carries one: all the text the event can print. */
internal fun ILoggingEvent.text(): String = formattedMessage + throwableProxy?.let(ThrowableProxyUtil::asString).orEmpty()

/** Each event's level and formatted message, in order: what a log case asserts of the events it names. */
internal fun List<ILoggingEvent>.levelsAndMessages(): List<Pair<Level, String>> = map { it.level to it.formattedMessage }

private const val HARNESS_LOGGER = "com.spartanlabs.testing.support"
```

`ThrowawayPgpKeyNonFunctionalTest` drops its private recorder and the imports only it used, and imports
`recordingHarnessLogs` and `text` in region `1. Organization Internal`. A log case asserts the level and the message of
each event it names through `levelsAndMessages`, and whether the event carries a throwable; where a secret is near, it
asserts that no event's `text()` holds it. Section 9 lists them.

The recorder has a component test of its own, `HarnessLogsComponentTest` (section 9, in full), since every log case and
every check on a secret rests on it: a recording returns its block's value and every event, at every level and in order;
an event's `text()` is its message and, when it carries a throwable, the whole stack trace after it, the cause's
included; and the logger has its level, additivity and appenders back after a block that returns and after one that
throws. In the test JVM that logger has no level and no appender of its own and is additive, so a recorder that reset it
to those defaults would look like one that put it back: the test gives the logger a level, an appender and each
additivity in turn before it records, and puts back what it found.

**The security controls under nonfunctional test.** Each control is tested where it acts, from the outside:

- *The environment scrub.* `nonfunctionalTest` plants the variable `ORG_GRADLE_PROJECT_harnessCanary=planted` in its
  test JVM's environment (section 6.1), as a release job's signing key would be. A sample whose task prints the Gradle
  property `harnessCanary` runs through `NestedBuild` and prints `canary=null`; the same sample, run with the variable
  passed back to the runner beside the scrubbed environment, prints `canary=planted`, so the first reading is the
  scrub's doing and not a sample that cannot see the property (A13). Neither run passes the rest of the test JVM's
  `ORG_GRADLE_PROJECT_*` variables to a nested build. Stage `coverage` shows the scrub's other side and its other
  routes: `nonfunctionalTest` also plants `HARNESS_KEPT=harness-kept-value-3T`, a variable the scrub keeps, and the
  sample prints it too, through `run`, as the build reads it; a sample whose own `gradle.properties` sets
  `harnessCanary` prints that value, and the variable passed back beats it, as it would beat a workspace's value in a
  release job; the constructor that takes a published plugin source scrubs as the other does; and the lines
  `NestedBuild` logs name the directory and the command, never a variable.
- *The key kept out of the log.* Every logger of the harness records every event, at every level, into logback's
  `ListAppender` while a key is generated; no recorded message or stack trace holds the passphrase, the armour's header
  or any line of the armour's body. Stage `coverage` records two more moments: a generation that fails, whose warning
  carries its exception and still names neither, and the writing of a sample that holds the key and its passphrase in
  its `gradle.properties`, which logs the number of files and the directory and nothing of their text.
- *External entities refused.* A POM and a JUnit report whose DOCTYPE declares an entity naming a planted file are
  refused, and no message along the failure's cause chain holds the file's text. Stage `coverage` refuses the report
  through the workspace's overload of `TestReports.resultClasses` too, the one a test calls.
- *The containment of a sample.* Every file path, directory and module name that would leave the workspace is refused,
  and a sample of the unusual paths that are accepted is written by `ProjectWorkspace` entirely inside its workspace, with
  nothing beside it.
- *The containment of a workspace's deletion* (stage `coverage`). A workspace that holds a link to a directory outside
  it, a junction on Windows (which any user can make, section 2.3) and a symbolic link elsewhere, is closed: the
  workspace is gone and the directory outside it keeps its file.
- *The file repositories as the only source of their groups* (stage `coverage`). A published plugin source whose one
  file repository lists the group `org.jetbrains.kotlin` and holds nothing makes a request for the plugin
  `org.jetbrains.kotlin.jvm` at 2.5.0 fail with its marker unresolved, and a dependency on
  `org.jetbrains.kotlin:kotlin-stdlib:2.5.0` fail as not found, although Maven Central, the source's other repository,
  serves both (A16).
- *A repository declared in a project refused* (stage `coverage`). Under the settings of either plugin source, a build
  script that declares `mavenCentral()` and a plugin that adds it when a project applies it both fail the build with
  Gradle's message for `FAIL_ON_PROJECT_REPOS` (A14), as the root build fails on one.

The configuration cache is shown for the report script as well (stage `coverage`): a two-project sample whose `app`
applies the report runs `:app:resolutionReport` twice; the first run stores the cache with no problem, the second reuses
it and finds the task up to date.

**TestKit's internal class.** `NestedBuildComponentTest` reads the TestKit directory a runner was given through TestKit's
internal class, in one private function with a line comment, `(this as DefaultGradleRunner).testKitDirProvider.dir`: the
public `GradleRunner` has no reader for it, and the directory is what the test asserts. It is the module's one use of a
TestKit internal class, in a test, never in the harness (section 10).

### 6.8 The smoke test

Set: integration; class `NestedBuildSmokeIntegrationTest`, package `com.spartanlabs.testing.integration.build`, path
`test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt`. It is
`@TestInstance(PER_CLASS)`; `@BeforeAll` creates one workspace (label `smoke`) holding six builds side by side, under
`producer`, `consumer`, `consumer-empty`, `consumer-outside`, `property` and `modules`, and the empty directory
`empty-repo`, and runs the producer once and the positive consumer once. The methods assert on those two runs and run the
other four builds themselves, each through the private function `nestedBuild(directory)`,
`NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(directory))`, and read a printed value
with the private `BuildResult.printed(key)`, the text after `=` of the one output line that starts with `key=`.
`@AfterAll` closes the workspace. All literals are in the class's `companion object`: the implementation group
`invalid.harness.standin` (a reserved-TLD name reversed, so it can never exist on Maven Central), the unrelated group
`invalid.harness.unrelated`, the plugin id `invalid.harness.standin.greeter`, the version `1.0.0-SNAPSHOT`, the root names
`standin` (the producer), `consumer` (the three consumers), `property` and `modules`, the repository name
`standin-repo`, the TestKit-home property `buildframework.testkit.home`, the Gradle property `harness.multiline` and its
value `"-----BEGIN SAMPLE-----\n\nfirst+line/of=text\n=last\n-----END SAMPLE-----\n"` (LF line breaks, an empty line and a
closing line break, as an armoured key has), Gradle's failure text for the unresolved marker and its name for the Plugin
Portal (method 7), the three sample scripts, the stand-in's Java source, and a per-run nonce
`UUID.randomUUID().toString()`.

**The producer** (`SampleProject.singleProject(PluginSource.Injected, "standin", <script>)`, then `.withFile(...)` for the Java
source, then `.under("producer")`; run with
`NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve("producer"))`; the module under test has
no plugin-under-test metadata, and the stand-in needs none) is a Java plugin built with `java-gradle-plugin` and
`maven-publish`. Its `build.gradle.kts`:

```kotlin
import org.gradle.jvm.toolchain.JavaLauncher

plugins {
    `java-gradle-plugin`
    `maven-publish`
}

group = "invalid.harness.standin"
version = "1.0.0-SNAPSHOT"

// Loadable on any JVM that can run Gradle 9.
tasks.withType<JavaCompile>().configureEach { options.release = 17 }

gradlePlugin {
    plugins {
        register("greeter") {
            id = "invalid.harness.standin.greeter"
            implementationClass = "invalid.harness.standin.StandInPlugin"
        }
    }
}

publishing {
    repositories {
        maven {
            name = "test"
            url = uri("repo")
        }
    }
}

// Prints the Gradle version, the Gradle user home and three facts of the JDK 21 launcher, from the build's own
// task: independent of Gradle's toolchain report layout.
abstract class PrintToolchain : DefaultTask() {
    @get:Input
    abstract val gradleVersion: Property<String>

    @get:Input
    abstract val gradleUserHome: Property<String>

    @get:Nested
    abstract val launcher: Property<JavaLauncher>

    @TaskAction
    fun print() {
        val metadata = launcher.get().metadata
        println("gradle.version=${gradleVersion.get()}")
        println("gradle.user.home=${gradleUserHome.get()}")
        println("toolchain.language=${metadata.languageVersion.asInt()}")
        println("toolchain.current=${metadata.isCurrentJvm}")
        println("toolchain.path=${metadata.installationPath.asFile.canonicalPath}")
    }
}

tasks.register<PrintToolchain>("printToolchain") {
    gradleVersion = gradle.gradleVersion
    gradleUserHome = gradle.gradleUserHomeDir.canonicalPath
    launcher = javaToolchains.launcherFor { languageVersion = JavaLanguageVersion.of(21) }
}
```

and `src/main/java/invalid/harness/standin/StandInPlugin.java`, whose `apply` logs the per-run nonce:

```java
package invalid.harness.standin;

import org.gradle.api.Plugin;
import org.gradle.api.Project;

public class StandInPlugin implements Plugin<Project> {
    @Override
    public void apply(Project project) {
        project.getLogger().lifecycle("standin-nonce=<NONCE>");
    }
}
```

(`<NONCE>` is the test's per-run value, written into the source text.) The producer run is
`build("publishAllPublicationsToTestRepository", "printToolchain")`: one nested build, no downloads (`java-gradle-plugin`
supplies the Gradle API from the distribution, the class compiles on the running JVM, the build declares no repository).
The published files are under `producer/repo`.

**The consumers** (`SampleProject.singleProject(PluginSource.Published(listOf(FileRepository("standin-repo",
workspace.resolve("producer/repo"), setOf("invalid.harness.standin"))), "1.0.0-SNAPSHOT"), "consumer", <script>)`, run with
`NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve("consumer"))`): the positive consumer's
script is

```kotlin
plugins {
    java
    <source.pluginRequest("invalid.harness.standin.greeter")>
}

dependencies {
    implementation("invalid.harness.standin:standin:1.0.0-SNAPSHOT")
}
```

with `.withResolutionReport(listOf("compileClasspath"))` applied before `.under("consumer")`, and runs `build("resolutionReport")`. Two more consumers
are written in `@BeforeAll` with the others and run by their methods, each with the same build script and without the report,
and each with its own `PluginSource.Published(listOf(<repository>), "1.0.0-SNAPSHOT")`. All three are `singleProject`
samples with the root project name `consumer`, the `companion object`'s `CONSUMER_ROOT_NAME`: each is a build of its own
in its own directory, so they need no names apart:

- `consumer-empty`, over an empty directory created first:
  `FileRepository("standin-repo", workspace.resolve("empty-repo"), setOf("invalid.harness.standin"))`;
- `consumer-outside`, over the stand-in's repository with another group, so the plugin id lies outside the listed groups:
  `FileRepository("standin-repo", workspace.resolve("producer/repo"), setOf("invalid.harness.unrelated"))`.

Each runs `buildAndFail("help")` with `projectDir = workspace.resolve("<its directory>")`.

**The property sample** is `SampleProject.singleProject(PluginSource.Injected, "property", <script>)
.withGradleProperty("harness.multiline", ThrowawayPgpKey.asPropertyValue(<the multi-line value>))`, under `property`, whose
script prints the property in Base64 on one line, so its line breaks reach the test as the build read them:

```kotlin
import java.util.Base64

val multiline = providers.gradleProperty("harness.multiline")

tasks.register("printProperty") {
    val value = multiline
    doLast { println("property.base64=" + Base64.getEncoder().encodeToString(value.get().toByteArray())) }
}
```

**The two-module sample** is `SampleProject.multiProject(PluginSource.Injected, "modules", "// The root project holds no
task of its own.\n", mapOf("first" to <script>, "second" to <script>))`, under `modules`, each module's script one task
with an action, whose outcome is then `SUCCESS`:

```kotlin
tasks.register("describe") {
    val path = project.path
    doLast { println("described " + path) }
}
```

**What each method asserts** (`output` is `BuildResult.output`; assertions on task outcomes and the nonce, `contains` for
failure text):

1. `the nested build runs on Gradle 9_7_1`: the producer's output holds the line `gradle.version=9.7.1`.
2. `the JDK 21 toolchain is the JVM the nested build runs on`: the output's `toolchain.language=` line is `21`, its
   `toolchain.current=` line is `true`, and `File(<toolchain.path line>).canonicalFile` equals
   `File(System.getProperty("java.home")).canonicalFile`; `:printToolchain` is `SUCCESS`. (No assertion on the toolchain
   report's "Detected by" line, which names any one of the sources that find the same JDK.)
3. `the producer publishes the implementation and a marker`: `:publishAllPublicationsToTestRepository` is `SUCCESS`; the marker
   POM exists in `producer/repo/invalid/harness/standin/greeter/invalid.harness.standin.greeter.gradle.plugin/1.0.0-SNAPSHOT/`
   (the id with dots as slashes, then the artifact `<id>.gradle.plugin`); the version-level `maven-metadata.xml` of that
   directory contains `<snapshotVersions>`.
4. `the marker's POM depends on the implementation at the snapshot version`: `PomFile.parse(<marker pom>)` has one dependency
   `invalid.harness.standin:standin` with version `1.0.0-SNAPSHOT`.
5. `the plugin resolves by its marker from the file repository and runs`: the positive consumer's `:resolutionReport` is
   `SUCCESS` and its output contains `standin-nonce=<nonce>` (Gradle has no public way to ask which
   repository served a component, so the nonce, which only the jar in the file repository holds, is the proof; it also rules out
   a stale copy in the shared TestKit home).
6. `a library dependency resolves from the file repository through dependencyResolutionManagement`: `ResolutionReport.read(
   workspace, "consumer", "compileClasspath")` holds a variant of module `invalid.harness.standin:standin:1.0.0-SNAPSHOT` and a
   file whose name starts with `standin-1.0.0-` and ends with `.jar` (never an assertion on a path under the repository: a
   timestamped snapshot is copied into Gradle's cache under another name).
7. `an empty repository resolves nothing, and the Plugin Portal is not searched`: `consumer-empty` fails with output
   containing `could not resolve plugin artifact 'invalid.harness.standin.greeter:invalid.harness.standin.greeter.gradle.plugin:1.0.0-SNAPSHOT'`
   and `standin-repo`, and not containing `Gradle Central Plugin Repository`.
8. `a plugin id outside the listed groups is not served by the file repository`: `consumer-outside` fails with the same
   `could not resolve plugin artifact '...'` text and without `Gradle Central Plugin Repository`.
9. `the nested build's Gradle user home is the TestKit directory the system property names`:
   `File(System.getProperty("buildframework.testkit.home")).canonicalFile` equals
   `File(producer.printed("gradle.user.home")).canonicalFile`.
10. `run returns the result of a failing build and of a passing build`: `nestedBuild("consumer-empty").run("help")`'s
    output holds the unresolved-marker text, and `nestedBuild("consumer").run("help")`'s `:help` is `SUCCESS`.
11. `build on a failing build throws TestKit's UnexpectedBuildFailure`:
    `assertFailsWith<UnexpectedBuildFailure> { nestedBuild("consumer-empty").build("help") }`.
12. `buildAndFail on a passing build throws TestKit's UnexpectedBuildSuccess`:
    `assertFailsWith<UnexpectedBuildSuccess> { nestedBuild("consumer").buildAndFail("help") }`, with the import
    `org.gradle.testkit.runner.UnexpectedBuildSuccess` after `org.gradle.testkit.runner.UnexpectedBuildFailure` (stage
    `sets`).
13. `a multi-line value written with withGradleProperty and asPropertyValue is the property the build reads`:
    `nestedBuild("property").build("printProperty").printed("property.base64")`, decoded from Base64 as UTF-8, equals the
    multi-line value.
14. `a two-module sample builds and both projects are in the result`: `nestedBuild("modules").build("describe")` has
    `:first:describe` and `:second:describe` at `SUCCESS`.

The methods stand in the file in this order. The class KDoc says, besides the two builds of the stand-in and the two
failing consumers, that the nested build's Gradle user home is the TestKit directory the outer build names, that `run`
returns the result of a failing build and of a passing one and `build` and `buildAndFail` throw TestKit's exceptions when
a build ends the other way, that a multi-line value written into `gradle.properties` is the Gradle property a nested build
reads, and that a two-module sample builds with both of its projects; and that one workspace holds the six builds, the
producer and the resolving consumer running once, before the methods, the two failing consumers, the property sample and
the two-module sample by their own methods. Stage `sets` changes its sentence "and `build` throws TestKit's exception on a
failing build" to "and `build` and `buildAndFail` throw TestKit's exceptions when a build ends the other way".

**What stage `coverage` adds.** The smoke test is where a generated text meets the Gradle that reads it, so the stage
gives it every generated form no nested build read before, and the runner's documented behaviours the methods did not
reach:

- *The consumers run through the constructor that takes a plugin source.* `consumerSample` builds each consumer's
  published source and keeps it in `sources` under the consumer's directory, and `consumerBuild` runs a consumer
  through `NestedBuild`'s constructor that takes that source; `nestedBuild` stays for the producer, the property sample
  and the multi-project sample, which apply no plugin of a source.
- *Escaping in a build that reads it.* The empty repository's directory is `empty repo$x`, and `consumer-empty`'s
  repository lists, beside `GROUP`, the group `a$b"c\d`: its settings hold a URL with `%20` and `$` and a group with
  `$`, `"` and `\`, each through `kotlinString`. Method 7 also asserts that the output holds `repo$x`, the directory's
  name as the failure names the repository it searched (A17); the build reaching its unresolved marker shows the
  settings compiled.
- *Two file repositories in one published source* (`consumer-two`), the empty one first, with the plugin requested and
  not applied, and its resolution report.
- *A plugin request that takes its version from the settings' `pluginManagement`* (`consumer-managed`), a sample
  `managedSample` builds from `SampleProject.EMPTY`.
- *A generated key, and a later line of a property, read by a build.* `@BeforeAll` first generates the key. The property
  sample's `gradle.properties` holds `harness.multiline=overridden` before the line `withGradleProperty` adds, and the
  key under `harness.key`. Its script prints the key's SHA-256 digest, never its text, so no build output and no
  failure message holds the key, and the test computes the same digest of the key with its carriage returns dropped,
  the form `asPropertyValue` writes.
- *Every module name the harness accepts, and a report applied from a module's build script.* The multi-project
  sample's modules are the ten names of `MODULE_NAMES`, each with `MODULE_SCRIPT`, then `api`, a Java library, and
  `app`, which depends on it and applies the resolution report of its `runtimeClasspath` from its own build script.
  The sample runs once, for the two methods that read it.
- *The runner's failures carry the output, and its warning is logged.* Methods 11 and 12 keep their exceptions and
  assert their messages, and method 11 records the harness's log (`recordingHarnessLogs`, section 6.7): exactly one
  event is at `WARN`, the runner's, with its message and a throwable. The method asserts no other event: the scrub's,
  among them, counts the variables of the test JVM's own environment.

The builds are now eight: `producer`, `consumer`, `consumer-empty`, `consumer-outside`, `consumer-two`,
`consumer-managed`, `property` and `modules`, with the directory `empty repo$x` beside them. Methods 1 to 6, 9 and 10
assert as before, through `consumerBuild` where they run a consumer; method 7 also asserts `repo$x`; methods 11 and 12
assert their exceptions' messages, and method 11 the runner's warning; method 13 is renamed
`a multi-line value and a generated key written with withGradleProperty and asPropertyValue are the properties the build reads`
and method 14 `a multi-project sample builds with every shape of module name it accepts`; and five methods follow 14,
in this order:

15. `the report holds the stand-in's API variant once, with its capability and sorted attributes, and its files sorted`
    (the first half of A15; a variant's text, which no two variants share, is its `toString()`);
16. `a published source over two file repositories resolves a plugin it requests without applying it`;
17. `a plugin request takes its version from a pluginManagement statement of the settings`;
18. `the workspace is created under the directory the projects property names`;
19. `a report applied from a module's build script runs after the jar it resolves` (the second half of A15).

The class, in full, as stage `coverage` leaves it:

```kotlin
package com.spartanlabs.testing.integration.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.harness.fileNames
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.moduleDirectory
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
import com.spartanlabs.testing.support.harness.withoutChecksums
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.file.Files
import java.nio.file.Path
import java.security.MessageDigest
import java.util.Base64
import java.util.UUID
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.gradle.testkit.runner.UnexpectedBuildFailure
import org.gradle.testkit.runner.UnexpectedBuildSuccess
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - a nested build through the harness, on the Gradle and the JVM of the build that runs the test: a
 * stand-in Gradle plugin is built and published to a file repository by one nested build, and others resolve it by its
 * plugin marker through the published plugin source: applied, over two repositories without being applied, and at the
 * version a `pluginManagement` statement of the settings gives. A consumer over an empty repository and one whose
 * repository does not list the plugin's group both fail to resolve the plugin, and neither searches the Gradle Plugin
 * Portal; the settings that say so hold a directory and a group that need escaping. The resolution report of a consumer
 * holds the stand-in's API variant, and one applied from a module's build script runs after the jar it resolves. The
 * workspace is under the directory the outer build names and the nested build's Gradle user home is its TestKit
 * directory; `run` returns the result of a failing build and of a passing one, and `build` and `buildAndFail` throw
 * TestKit's exceptions, with the output, when a build ends the other way; a multi-line value and a generated key
 * written into `gradle.properties` are the Gradle properties a nested build reads, a later line winning; and a
 * multi-project sample builds with every shape of module name the harness accepts.
 *
 * One workspace holds the eight builds side by side. The producer and the resolving consumer run once, before the
 * methods; the other consumers and the property sample are run by their own methods, and the multi-project sample
 * once, for the two methods that read it.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class NestedBuildSmokeIntegrationTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var producer: BuildResult
    private lateinit var consumer: BuildResult
    private lateinit var key: String
    private val sources = mutableMapOf<String, PluginSource>()

    // The multi-project sample runs once, for the two methods that read it.
    private val modulesResult: BuildResult by lazy { nestedBuild("modules").build("describe", ":app:resolutionReport") }

    @BeforeAll
    fun runTheProducerAndTheConsumer() {
        key = ThrowawayPgpKey.generate(KEY_PASSPHRASE).getOrThrow()
        workspace = ProjectWorkspace.create("smoke").getOrThrow()
        Files.createDirectories(workspace.resolve(EMPTY_REPOSITORY_DIRECTORY))
        val standInRepository = FileRepository(REPOSITORY_NAME, workspace.resolve("producer/repo"), setOf(GROUP))
        val emptyRepository =
            FileRepository(REPOSITORY_NAME, workspace.resolve(EMPTY_REPOSITORY_DIRECTORY), setOf(GROUP, ESCAPED_GROUP))
        val unrelatedRepository = FileRepository(REPOSITORY_NAME, workspace.resolve("producer/repo"), setOf(UNRELATED_GROUP))
        listOf(
            producerSample().under("producer"),
            consumerSample("consumer", listOf(standInRepository)).withResolutionReport(listOf("compileClasspath")).under("consumer"),
            consumerSample("consumer-empty", listOf(emptyRepository)).under("consumer-empty"),
            consumerSample("consumer-outside", listOf(unrelatedRepository)).under("consumer-outside"),
            consumerSample(
                "consumer-two",
                listOf(FileRepository("empty-repo", workspace.resolve(EMPTY_REPOSITORY_DIRECTORY), setOf(GROUP)), standInRepository),
                apply = false,
            ).withResolutionReport(listOf("compileClasspath")).under("consumer-two"),
            managedSample("consumer-managed", standInRepository).under("consumer-managed"),
            propertySample().under("property"),
            modulesSample().under("modules"),
        ).forEach { workspace.write(it).getOrThrow() }

        producer = nestedBuild("producer").build("publishAllPublicationsToTestRepository", "printToolchain")
        consumer = consumerBuild("consumer").build("resolutionReport")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    // The module under test has no plugin-under-test metadata, and the stand-in needs none.
    private fun nestedBuild(directory: String): NestedBuild =
        NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(directory))

    private fun consumerBuild(directory: String): NestedBuild =
        NestedBuild(workspace, sources.getValue(directory), projectDir = workspace.resolve(directory))

    private fun producerSample(): SampleProject =
        SampleProject.singleProject(PluginSource.Injected, ROOT_NAME, PRODUCER_SCRIPT)
            .withFile("src/main/java/invalid/harness/standin/StandInPlugin.java", standInPluginSource(nonce))

    private fun consumerSample(directory: String, repositories: List<FileRepository>, apply: Boolean = true): SampleProject {
        val source = PluginSource.Published(repositories, VERSION)
        sources[directory] = source
        return SampleProject.singleProject(
            source,
            CONSUMER_ROOT_NAME,
            //language=kotlin
            """
            plugins {
                java
                ${source.pluginRequest(PLUGIN_ID, apply)}
            }

            dependencies {
                implementation("$GROUP:$ROOT_NAME:$VERSION")
            }
            """.trimIndent() + "\n",
        )
    }

    // A consumer whose plugin request names no version: a pluginManagement statement of the settings gives it.
    private fun managedSample(directory: String, repository: FileRepository): SampleProject {
        val source = PluginSource.Published(listOf(repository), VERSION)
        sources[directory] = source
        return SampleProject.EMPTY
            .withFile(
                SampleProject.SETTINGS_FILE,
                SampleProject.settings(source, CONSUMER_ROOT_NAME, pluginManagementStatements = listOf(MANAGED_PLUGINS)),
            )
            .withFile(SampleProject.BUILD_SCRIPT_FILE, "plugins {\n    ${PluginSource.Injected.pluginRequest(PLUGIN_ID)}\n}\n")
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, SampleProject.GRADLE_PROPERTIES)
    }

    private fun propertySample(): SampleProject =
        SampleProject.singleProject(
            PluginSource.Injected,
            PROPERTY_ROOT_NAME,
            PROPERTY_SCRIPT,
            gradleProperties = SampleProject.GRADLE_PROPERTIES + "$PROPERTY_KEY=overridden\n",
        )
            .withGradleProperty(PROPERTY_KEY, ThrowawayPgpKey.asPropertyValue(MULTI_LINE_VALUE))
            .withGradleProperty(KEY_PROPERTY, ThrowawayPgpKey.asPropertyValue(key))

    private fun modulesSample(): SampleProject =
        SampleProject.multiProject(
            PluginSource.Injected,
            MODULES_ROOT_NAME,
            "// The root project holds no task of its own.\n",
            MODULE_NAMES.associateWith { MODULE_SCRIPT } + mapOf("api" to API_SCRIPT, "app" to APP_SCRIPT),
        ).withResolutionReport(listOf("runtimeClasspath"), buildScript = "app/build.gradle.kts")

    // The value of the one line of the output that starts with the key and an equals sign.
    private fun BuildResult.printed(key: String): String = output.lines().single { it.startsWith("$key=") }.substringAfter('=')

    private fun sha256(text: String): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(text.toByteArray())
        return digest.joinToString("") { "%02x".format(it) }
    }

    private fun markerDirectory(): Path =
        workspace.resolve("producer/repo").moduleDirectory(PLUGIN_ID, "$PLUGIN_ID.gradle.plugin", VERSION)

    private fun markerPom(): Path =
        markerDirectory().let { directory -> directory.resolve(directory.fileNames().withoutChecksums().single { it.endsWith(".pom") }) }

    @JUnitTest
    fun `the nested build runs on Gradle 9_7_1`() {
        assertEquals("9.7.1", producer.printed("gradle.version"))
    }

    @JUnitTest
    fun `the JDK 21 toolchain is the JVM the nested build runs on`() {
        assertEquals(TaskOutcome.SUCCESS, producer.task(":printToolchain")?.outcome)
        assertEquals("21", producer.printed("toolchain.language"))
        assertEquals("true", producer.printed("toolchain.current"))
        assertEquals(
            File(System.getProperty("java.home")).canonicalFile,
            File(producer.printed("toolchain.path")).canonicalFile,
        )
    }

    @JUnitTest
    fun `the producer publishes the implementation and a marker`() {
        assertEquals(TaskOutcome.SUCCESS, producer.task(":publishAllPublicationsToTestRepository")?.outcome)
        assertTrue(Files.isRegularFile(markerPom()), markerDirectory().fileNames().toString())
        assertTrue("<snapshotVersions>" in Files.readString(markerDirectory().resolve("maven-metadata.xml")))
    }

    @JUnitTest
    fun `the marker's POM depends on the implementation at the snapshot version`() {
        val dependencies = PomFile.parse(markerPom()).getOrThrow().dependencies()

        assertEquals(
            listOf(listOf(GROUP, ROOT_NAME, VERSION)),
            dependencies.map { listOf(it.groupId, it.artifactId, it.version) },
        )
    }

    @JUnitTest
    fun `the plugin resolves by its marker from the file repository and runs`() {
        assertEquals(TaskOutcome.SUCCESS, consumer.task(":resolutionReport")?.outcome)
        assertTrue("standin-nonce=$nonce" in consumer.output, consumer.output)
    }

    @JUnitTest
    fun `a library dependency resolves from the file repository through dependencyResolutionManagement`() {
        val report = ResolutionReport.read(workspace, "consumer", "compileClasspath").getOrThrow()

        assertTrue(report.variants.any { it.module == "$GROUP:$ROOT_NAME:$VERSION" }, report.variants.toString())
        assertTrue(report.files.any { it.startsWith("$ROOT_NAME-1.0.0-") && it.endsWith(".jar") }, report.files.toString())
    }

    @JUnitTest
    fun `an empty repository resolves nothing, and the Plugin Portal is not searched`() {
        val output = consumerBuild("consumer-empty").buildAndFail("help").output

        assertTrue(UNRESOLVED_MARKER in output, output)
        assertTrue(REPOSITORY_NAME in output, output)
        assertFalse(PLUGIN_PORTAL_NAME in output, output)
        assertTrue("repo\$x" in output, output)
    }

    @JUnitTest
    fun `a plugin id outside the listed groups is not served by the file repository`() {
        val output = consumerBuild("consumer-outside").buildAndFail("help").output

        assertTrue(UNRESOLVED_MARKER in output, output)
        assertFalse(PLUGIN_PORTAL_NAME in output, output)
    }

    @JUnitTest
    fun `the nested build's Gradle user home is the TestKit directory the system property names`() {
        assertEquals(
            File(System.getProperty(TESTKIT_HOME_PROPERTY)).canonicalFile,
            File(producer.printed("gradle.user.home")).canonicalFile,
        )
    }

    @JUnitTest
    fun `run returns the result of a failing build and of a passing build`() {
        val failing = consumerBuild("consumer-empty").run("help")
        val passing = consumerBuild("consumer").run("help")

        assertTrue(UNRESOLVED_MARKER in failing.output, failing.output)
        assertEquals(TaskOutcome.SUCCESS, passing.task(":help")?.outcome)
    }

    @JUnitTest
    fun `build on a failing build throws TestKit's UnexpectedBuildFailure`() {
        val directory = workspace.resolve("consumer-empty")

        val (failure, events) = recordingHarnessLogs {
            assertFailsWith<UnexpectedBuildFailure> { consumerBuild("consumer-empty").build("help") }
        }

        assertTrue(UNRESOLVED_MARKER in failure.message.orEmpty(), failure.message)
        assertEquals(
            listOf(Level.WARN to "nested build in $directory threw: help"),
            events.levelsAndMessages().filter { (level, _) -> level == Level.WARN },
        )
        assertNotNull(events.single { it.level == Level.WARN }.throwableProxy)
    }

    @JUnitTest
    fun `buildAndFail on a passing build throws TestKit's UnexpectedBuildSuccess`() {
        val failure = assertFailsWith<UnexpectedBuildSuccess> { consumerBuild("consumer").buildAndFail("help") }

        assertTrue("BUILD SUCCESSFUL" in failure.message.orEmpty(), failure.message)
    }

    @JUnitTest
    fun `a multi-line value and a generated key written with withGradleProperty and asPropertyValue are the properties the build reads`() {
        val result = nestedBuild("property").build("printProperty")

        assertEquals(MULTI_LINE_VALUE, String(Base64.getDecoder().decode(result.printed("property.base64")), Charsets.UTF_8))
        // asPropertyValue drops each carriage return, so the build reads the key with LF line breaks.
        assertEquals(sha256(key.replace("\r", "")), result.printed("key.sha256"))
    }

    @JUnitTest
    fun `a multi-project sample builds with every shape of module name it accepts`() {
        MODULE_NAMES.forEach { name -> assertEquals(TaskOutcome.SUCCESS, modulesResult.task(":$name:describe")?.outcome, name) }
    }

    @JUnitTest
    fun `the report holds the stand-in's API variant once, with its capability and sorted attributes, and its files sorted`() {
        val report = ResolutionReport.read(workspace, "consumer", "compileClasspath").getOrThrow()
        val standIn = report.variants.single { it.module == "$GROUP:$ROOT_NAME:$VERSION" }

        assertEquals("module", standIn.source)
        assertEquals("apiElements", standIn.name)
        assertEquals(listOf("$GROUP:$ROOT_NAME:$VERSION"), standIn.capabilities)
        assertEquals("java-api", standIn.attributes["org.gradle.usage"])
        report.variants.forEach { variant -> assertEquals(variant.attributes.keys.sorted(), variant.attributes.keys.toList()) }
        assertEquals(report.variants.size, report.variants.map { it.toString() }.distinct().size, report.variants.toString())
        assertEquals(report.files.sorted(), report.files)
    }

    @JUnitTest
    fun `a published source over two file repositories resolves a plugin it requests without applying it`() {
        val result = consumerBuild("consumer-two").build("resolutionReport")
        val report = ResolutionReport.read(workspace, "consumer-two", "compileClasspath").getOrThrow()

        assertEquals(TaskOutcome.SUCCESS, result.task(":resolutionReport")?.outcome)
        assertFalse("standin-nonce=$nonce" in result.output, result.output)
        assertTrue(report.variants.any { it.module == "$GROUP:$ROOT_NAME:$VERSION" }, report.variants.toString())
    }

    @JUnitTest
    fun `a plugin request takes its version from a pluginManagement statement of the settings`() {
        val output = consumerBuild("consumer-managed").build("help").output

        assertTrue("standin-nonce=$nonce" in output, output)
    }

    @JUnitTest
    fun `the workspace is created under the directory the projects property names`() {
        assertEquals(Path.of(System.getProperty(ProjectWorkspace.PROJECTS_PROPERTY)), workspace.dir.parent)
    }

    @JUnitTest
    fun `a report applied from a module's build script runs after the jar it resolves`() {
        val paths = modulesResult.tasks.map { it.path }
        val report = ResolutionReport.read(workspace, "modules/app", "runtimeClasspath").getOrThrow()

        assertEquals(TaskOutcome.SUCCESS, modulesResult.task(":api:jar")?.outcome)
        assertTrue(paths.indexOf(":api:jar") < paths.indexOf(":app:resolutionReport"), paths.toString())
        assertTrue(
            report.variants.any { it.source == "project" && it.module.split(':').getOrNull(1) == "api" },
            report.variants.toString(),
        )
        assertTrue("api.jar" in report.files, report.files.toString())
    }

    private companion object {
        // A reserved top-level domain, reversed: the group can never exist on Maven Central.
        const val GROUP = "invalid.harness.standin"
        const val UNRELATED_GROUP = "invalid.harness.unrelated"
        const val ESCAPED_GROUP = "a\$b\"c\\d"
        const val PLUGIN_ID = "invalid.harness.standin.greeter"
        const val VERSION = "1.0.0-SNAPSHOT"
        const val ROOT_NAME = "standin"
        const val CONSUMER_ROOT_NAME = "consumer"
        const val REPOSITORY_NAME = "standin-repo"
        const val EMPTY_REPOSITORY_DIRECTORY = "empty repo\$x"
        const val MANAGED_PLUGINS = "plugins {\n    id(\"$PLUGIN_ID\") version \"$VERSION\"\n}"
        const val PROPERTY_ROOT_NAME = "property"
        const val MODULES_ROOT_NAME = "modules"

        // The multi-project sample's modules that run describe. Their names start with a lowercase letter, an uppercase
        // one and a digit, hold a dot, an underscore and a hyphen, end with a digit, a hyphen and an underscore, and
        // one is a single letter.
        val MODULE_NAMES: List<String> = listOf("first", "second", "m.1", "x_y", "y-z", "2nd", "Upper", "a", "z-", "q_")

        // The system property that names the TestKit directory, which is the nested builds' Gradle user home.
        const val TESTKIT_HOME_PROPERTY = "buildframework.testkit.home"

        // A Gradle property and a value with LF line breaks, an empty line and a closing line break, as an armoured
        // key has.
        const val PROPERTY_KEY = "harness.multiline"
        const val MULTI_LINE_VALUE = "-----BEGIN SAMPLE-----\n\nfirst+line/of=text\n=last\n-----END SAMPLE-----\n"
        const val KEY_PROPERTY = "harness.key"
        const val KEY_PASSPHRASE = "smoke-passphrase"

        // Gradle's message for a plugin whose marker no repository serves, and its name for the Plugin Portal.
        const val UNRESOLVED_MARKER =
            "could not resolve plugin artifact " +
                "'invalid.harness.standin.greeter:invalid.harness.standin.greeter.gradle.plugin:1.0.0-SNAPSHOT'"
        const val PLUGIN_PORTAL_NAME = "Gradle Central Plugin Repository"

        // Only the jar this run published holds this value, so the applied plugin can only have come from the file
        // repository, and not from a copy an earlier run left in the shared TestKit home.
        val nonce: String = UUID.randomUUID().toString()

        //language=kotlin
        val PRODUCER_SCRIPT: String = """
            import org.gradle.jvm.toolchain.JavaLauncher

            plugins {
                `java-gradle-plugin`
                `maven-publish`
            }

            group = "invalid.harness.standin"
            version = "1.0.0-SNAPSHOT"

            // Loadable on any JVM that can run Gradle 9.
            tasks.withType<JavaCompile>().configureEach { options.release = 17 }

            gradlePlugin {
                plugins {
                    register("greeter") {
                        id = "invalid.harness.standin.greeter"
                        implementationClass = "invalid.harness.standin.StandInPlugin"
                    }
                }
            }

            publishing {
                repositories {
                    maven {
                        name = "test"
                        url = uri("repo")
                    }
                }
            }

            // Prints the Gradle version, the Gradle user home and three facts of the JDK 21 launcher, from the build's own
            // task: independent of Gradle's toolchain report layout.
            abstract class PrintToolchain : DefaultTask() {
                @get:Input
                abstract val gradleVersion: Property<String>

                @get:Input
                abstract val gradleUserHome: Property<String>

                @get:Nested
                abstract val launcher: Property<JavaLauncher>

                @TaskAction
                fun print() {
                    val metadata = launcher.get().metadata
                    println("gradle.version=${'$'}{gradleVersion.get()}")
                    println("gradle.user.home=${'$'}{gradleUserHome.get()}")
                    println("toolchain.language=${'$'}{metadata.languageVersion.asInt()}")
                    println("toolchain.current=${'$'}{metadata.isCurrentJvm}")
                    println("toolchain.path=${'$'}{metadata.installationPath.asFile.canonicalPath}")
                }
            }

            tasks.register<PrintToolchain>("printToolchain") {
                gradleVersion = gradle.gradleVersion
                gradleUserHome = gradle.gradleUserHomeDir.canonicalPath
                launcher = javaToolchains.launcherFor { languageVersion = JavaLanguageVersion.of(21) }
            }
            """.trimIndent() + "\n"

        // Prints the multi-line property in Base64 on one line, so its line breaks reach the test as the build read
        // them, and the key's SHA-256 digest, never the key: no build output and no failure message holds the key.
        //language=kotlin
        val PROPERTY_SCRIPT: String = """
            import java.security.MessageDigest
            import java.util.Base64

            val multiline = providers.gradleProperty("harness.multiline")
            val key = providers.gradleProperty("harness.key")

            tasks.register("printProperty") {
                val value = multiline
                val keyValue = key
                doLast {
                    println("property.base64=" + Base64.getEncoder().encodeToString(value.get().toByteArray()))
                    val digest = MessageDigest.getInstance("SHA-256").digest(keyValue.get().toByteArray())
                    println("key.sha256=" + digest.joinToString("") { "%02x".format(it) })
                }
            }
            """.trimIndent() + "\n"

        // The script of each module of MODULE_NAMES: one task with an action, whose outcome is then SUCCESS.
        //language=kotlin
        val MODULE_SCRIPT: String = """
            tasks.register("describe") {
                val path = project.path
                doLast { println("described " + path) }
            }
            """.trimIndent() + "\n"

        // The multi-project sample's module api: a Java library with no source, whose jar app resolves.
        //language=kotlin
        val API_SCRIPT: String = """
            plugins {
                `java-library`
            }
            """.trimIndent() + "\n"

        // The multi-project sample's module app, which depends on api.
        //language=kotlin
        val APP_SCRIPT: String = """
            plugins {
                java
            }

            dependencies {
                implementation(project(":api"))
            }
            """.trimIndent() + "\n"

        // The stand-in plugin: applying it logs the run's nonce.
        fun standInPluginSource(nonce: String): String =
            //language=java
            """
            package invalid.harness.standin;

            import org.gradle.api.Plugin;
            import org.gradle.api.Project;

            public class StandInPlugin implements Plugin<Project> {
                @Override
                public void apply(Project project) {
                    project.getLogger().lifecycle("standin-nonce=$nonce");
                }
            }
            """.trimIndent() + "\n"
    }
}
```

### 6.9 The convention samples

**Why two samples and what each covers.** Each behaviour is shown once, on the smallest sample that has it.

| Behaviour | Sample | Where asserted |
|---|---|---|
| Task execution and set selection | one | `KotlinModuleConventionsIntegrationTest` |
| `test` skipped for an empty selection | one | same |
| Dependency resolution | one | same |
| Configuration-cache store and reuse | one | `ConfigurationCacheNonFunctionalTest` |
| The plugin marker artifacts | two | `PluginModuleConventionsIntegrationTest` |
| The test repository emptied before a publication | two | same |

**How a sample reaches the conventions.** Each sample is a workspace that holds a copy of `build-logic`'s sources and the two
catalog files, and its own `settings.gradle.kts` (written by the test, mirroring the root settings) includes the copy:

```kotlin
pluginManagement {
    includeBuild("build-logic")
    repositories { mavenCentral() }
}

dependencyResolutionManagement {
    repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
    repositories { mavenCentral() }
    versionCatalogs {
        create("buildLibs") { from(files("gradle/build.versions.toml")) }
    }
}

rootProject.name = "<name>"
```

The runner gets no `withPluginClasspath()` (`injectPluginClasspath = false`). The copy's own settings take `kotlin-dsl` from the
Gradle Plugin Portal and import `../gradle/libs.versions.toml` and `../gradle/build.versions.toml`, so the catalogs are copied
to `gradle/` beside `build-logic/`. The sample's settings are the test's own text, not a `PluginSource` rendering: the conventions
come from an included build, which is neither of the two plugin sources, and a settings text that mirrors the root's is the
point of the sample.

**`BuildLogicSource` sits in `test-harness`'s test sources, not in the harness's main source set.** It knows the name
`build-logic`, the file layout of this repository and its two catalog files; no other module's tests copy this repository's
`build-logic`, and a main-source class would put a repository-specific class on every consumer's test classpath, against the
harness's rule that it holds nothing specific to a plugin, a repository or a project. It lives in
`com.spartanlabs.testing.support.buildlogic` (the package `build-logic`'s own tests use for repository-specific support),
`test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt`:

```kotlin
internal object BuildLogicSource {
    const val REPOSITORY_PROPERTY: String = "buildframework.repository.dir"
    fun copyInto(workspace: ProjectWorkspace, repositoryDirectory: String? = System.getProperty(REPOSITORY_PROPERTY)): Result<Unit>
}
```

It copies `build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts` and every regular file under `build-logic/src/main`
(never `build/`, `.gradle/` or `src/test`, so no nested build works in the directory the outer build is executing in) to
`<workspace>/build-logic/...`, and `gradle/libs.versions.toml` and `gradle/build.versions.toml` to `<workspace>/gradle/`,
replacing files already there; it logs at `info` the file count and at `warn` a failure. **Failure:** `Result.failure(IllegalStateException)`
naming the property when `repositoryDirectory` is `null` ("run through the integrationTest or nonfunctionalTest task of
test-harness"), or the `IOException`; unwrapped with `getOrThrow()` in `@BeforeAll`.

**How the repository directory reaches the tests.** `test-harness/build.gradle.kts` gains, after the `testSets` block:

```kotlin
//region the repository files the convention samples copy
// The nested-build tests copy build-logic's sources and the two catalog files into their samples, so the repository
// directory reaches them as a system property and the copied files are inputs of the tasks that read them. A directory is
// declared as a fileTree (inputs.dir fails the task when the directory is missing).
val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath

fun Test.readsRepositoryFiles() {
    systemProperty("buildframework.repository.dir", repositoryDir)
    inputs.files(
        "../build-logic/settings.gradle.kts", "../build-logic/build.gradle.kts",
        "../gradle/libs.versions.toml", "../gradle/build.versions.toml",
        fileTree("../build-logic/src/main"),
    ).withPropertyName("buildLogicSources").withPathSensitivity(PathSensitivity.RELATIVE)
}

listOf("integrationTest", "nonfunctionalTest").forEach { name -> tasks.named<Test>(name) { readsRepositoryFiles() } }
//endregion
```

(the pattern of `build-logic`'s `readsRepositoryFiles()`). The smoke test and the harness's component tests do not read these
files, but the two tasks that run the samples are the only ones that need them.

**The sample support**, `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt`:
`internal object ConventionSamples { fun settings(rootProjectName: String): String; fun kotlinModule(): SampleProject;
fun pluginModule(): SampleProject }`. `settings` is the text above. Both samples start from `SampleProject.EMPTY`, so the
test writes every file; the shared root `gradle.properties` is `SampleProject.GRADLE_PROPERTIES` plus the entries of the
repository's root `gradle.properties` that the conventions read, written out:
`kotlin.stdlib.default.dependency=false`, `org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled` and
`org.jetbrains.dokka.experimental.gradle.pluginMode.noWarn=true`, and for sample two `group=sample.conventions` and
`version=1.0.0-SNAPSHOT` (the publication convention reads the group and version once, when it is applied). Both samples are
copied into workspaces whose labels are short (`km`, `pm`, `cc`), because the Kotlin plugin's and Dokka's intermediate paths
are deep and the workspace sits under the repository's `test-harness/build/testkit/projects`.

**Sample one, `kotlinModule()`** (root name `kotlin-module`), files:

- `build.gradle.kts`:

  ```kotlin
  import com.spartanlabs.buildlogic.TestSet

  plugins {
      id("buildframework.kotlin-jvm")
      id("buildframework.test-sets")
      id("buildframework.nested-build-tests")
  }

  testSets { declare(TestSet.INTEGRATION, TestSet.NONFUNCTIONAL) }
  ```

  followed by `withResolutionReport(listOf("runtimeClasspath", "testRuntimeClasspath"))`'s two statements.
- `src/main/kotlin/sample/Greeter.kt`: `package sample` / `class Greeter { fun greet(name: String): String = "Hello, " + name }`.
- `src/test/kotlin/com/spartanlabs/testing/integration/sample/GreeterIntegrationTest.kt` (declared set integration), two
  methods: `greets` (`assertEquals("Hello, integration", Greeter().greet("integration"))`) and `theNestedBuildPropertiesAreSet`,
  which asserts `System.getProperty("buildframework.testkit.home")` is not null and
  `System.getProperty("buildframework.testkit.projects")` ends with `build/testkit/projects` after backslashes are normalized
  (the literals of the contract, written in the test).
- `src/test/kotlin/com/spartanlabs/testing/nonfunctional/sample/GreeterNonFunctionalTest.kt` (declared set nonfunctional), one
  method `greets` of the same shape.
- `src/test/kotlin/com/spartanlabs/testing/component/sample/GreeterComponentTest.kt` (an **undeclared** set), one method that
  would pass: it runs under no task of the sample, and the set selection shows it.

**Sample two, `pluginModule()`** (root name `sample-plugin`), files:

- `build.gradle.kts`:

  ```kotlin
  plugins {
      id("buildframework.plugin-module")
      id("buildframework.publication")
  }

  gradlePlugin {
      plugins {
          register("greeter") {
              id = "sample.conventions.greeter"
              implementationClass = "sample.conventions.GreeterPlugin"
          }
      }
  }

  mavenPublishing {
      pom {
          name.set("Sample plugin")
          description.set("The Gradle plugin module of the conventions' integration test.")
      }
  }
  ```

- `src/main/kotlin/sample/conventions/GreeterPlugin.kt` (explicit API mode is on, and Dokka reports every undocumented
  declaration and fails on a warning):

  ```kotlin
  package sample.conventions

  import org.gradle.api.Plugin
  import org.gradle.api.Project

  /** The plugin of the conventions' integration test; applying it does nothing. */
  public class GreeterPlugin : Plugin<Project> {
      /** Does nothing. */
      override fun apply(target: Project) {
      }
  }
  ```

- the two Dokka theme placeholders `docs/dokka/styles/dokka-styles.css` (`/* placeholder */`) and
  `docs/brand/spartan-laboratories-logo.png` (`placeholder`): `themeDokka()` reads them from the root project directory, and
  Dokka copies both without reading them.
- No `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml`: the baseline does not exist yet, the sample never
  runs `check`, and a test shows that configuring detekt with the missing file does not fail the build.

**The three test classes** (all `@TestInstance(PER_CLASS)`, one workspace and one or two nested runs in `@BeforeAll`, assertions
in the methods, `@AfterAll` closes the workspace; the nested builds run with the shared TestKit home and the environment scrub
of `NestedBuild`). Their packages mirror what they test (R-12): `build-logic`'s conventions, whose production package is
`com.spartanlabs.buildlogic` and whose own tests are in `com.spartanlabs.testing.<set>.buildlogic`. They sit in
`com.spartanlabs.testing.integration.buildlogic` and `com.spartanlabs.testing.nonfunctional.buildlogic`, beside, not inside,
the harness's own `...integration.build` smoke test.

1. `KotlinModuleConventionsIntegrationTest`, `.../integration/buildlogic/`: workspace `km`; run
   `build("resolutionReport", "test", "integrationTest", "nonfunctionalTest")`. Methods:
   - `integrationTest and nonfunctionalTest ran and succeeded`: both tasks `SUCCESS` (the sample's own tests assert that
     `buildframework.nested-build-tests` gave them the two TestKit system properties, so a missing property fails the task);
   - `each set ran its own package alone`: `TestReports.resultClasses(workspace, "integrationTest")` is exactly
     `{com.spartanlabs.testing.integration.sample.GreeterIntegrationTest}` and `"nonfunctionalTest"` exactly
     `{...nonfunctional.sample.GreeterNonFunctionalTest}`; the undeclared set's class is in neither report;
   - `test is skipped when the declared sets all start nested builds`: `:test` outcome `SKIPPED`, and
     `TestReports.resultClasses(workspace, "test")` is empty (no report directory);
   - `the runtime classpath resolves the Kotlin standard library at the Kotlin plugin's version`: `ResolutionReport.read(workspace,
     "", "runtimeClasspath")` holds a variant of module `org.jetbrains.kotlin:kotlin-stdlib:2.5.0` and a file `kotlin-stdlib-2.5.0.jar`;
   - `the test runtime classpath resolves JUnit through the BOM and kotlin-test`: `testRuntimeClasspath` holds variants of
     `org.junit.jupiter:junit-jupiter:5.14.5`, `org.jetbrains.kotlin:kotlin-test-junit5:2.5.0` and a module that starts with
     `org.junit.platform:junit-platform-launcher:` with a `.jar` file of that name's artifact.
2. `PluginModuleConventionsIntegrationTest`, `.../integration/buildlogic/`: workspace `pm`; the first run
   `build("publishAllPublicationsToTestRepository")`; the test then plants `build/test-repo/stray/stale.txt`; the second run is
   the same command. Methods:
   - `the implementation is published with its jars, POM and module metadata and no signature`: in
     `build/test-repo/sample/conventions/sample-plugin/1.0.0-SNAPSHOT/` (checksum files ignored) there is exactly one each of
     `sample-plugin-1.0.0-<timestamp>-1.jar`, `-sources.jar`, `-javadoc.jar`, `.pom` and `.module`, beside the version's
     `maven-metadata.xml`, and no file ends with `.asc`;
   - `the plugin marker is published with the plugin id as its group and a dependency on the implementation`: the marker POM in
     `build/test-repo/sample/conventions/greeter/sample.conventions.greeter.gradle.plugin/1.0.0-SNAPSHOT/` has one dependency
     `sample.conventions:sample-plugin` at `1.0.0-SNAPSHOT`;
   - `the implementation's classes are Java 17 and its published variants declare 17`: every entry of
     `JarClasses.majors(<jar>).getOrThrow()` is 61, and `ModuleMetadata.parse(<module file>).getOrThrow().jvmVersion("apiElements")`
     and `("runtimeElements")` are 17;
   - `the second publication emptied the repository first`: the second run's `:deleteTestRepository` is `SUCCESS`, the planted
     file is gone, and the implementation's version-level `maven-metadata.xml` and the marker's both contain
     `<buildNumber>1</buildNumber>` (a repository that was not emptied would hold build number 2 and two timestamped sets);
   - `configuring detekt with a missing baseline does not fail a build that never runs check`: the baseline path is absent
     from the workspace, both runs succeeded, and no task whose path contains `detekt` ran in either;
   - `neither publication reported a configuration-cache problem`: neither run's output contains `problems were found`.
3. `ConfigurationCacheNonFunctionalTest`, `.../nonfunctional/buildlogic/`: workspace `cc`, sample one; run
   `build("integrationTest")` twice. Methods: `the first run stores the configuration cache entry` (output contains
   `Configuration cache entry stored.`), `the second run reuses it` (contains `Configuration cache entry reused.`),
   `neither run reports a configuration-cache problem` (no `problems were found`), and `the second run found the work up to
   date` (`:compileKotlin` and `:integrationTest` outcome `UP_TO_DATE`). The messages are the only output text asserted, with
   `contains`.

If a nested run fails on something outside the sample's own text (a convention defect, a Gradle or Dokka failure), the
implementation stops, does not weaken or delete the assertion, and reports the output: the sample exists to find exactly that.

**What stage `coverage` adds.** `buildframework.nested-build-tests` gives every task that starts nested builds the two
TestKit properties, and the samples showed it for `integrationTest` alone, with the home only required to be set:

- Sample one's classes of both declared sets assert the two properties: `nestedBuildTest(set, className)` writes each
  of them with the method `greets` and the method `theNestedBuildPropertiesAreSet`, which asserts the endings of the
  home and of the projects directory and so fails the set's task when `buildframework.nested-build-tests` did not give
  it the two properties. `greeterTest` stays for the component class, which no task of the sample runs (`test` is
  skipped). `ConventionSamples.kt`, in full, as stage `coverage` leaves it:

  ```kotlin
  package com.spartanlabs.testing.support.buildlogic

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.SampleProject
  //endregion

  /**
   * The two sample builds that put `build-logic`'s conventions under nested-build test, each the smallest module that has
   * the behaviour it shows. A sample is written beside a copy of `build-logic` ([BuildLogicSource]) and includes it, as
   * the repository's own settings do; it holds every file it needs and nothing of the JDK.
   */
  internal object ConventionSamples {

      /**
       * The settings of a sample: the repository's root settings in small, with the copy of `build-logic` included, Maven
       * Central alone for plugins and dependencies, a build that fails on a project repository, and the catalog
       * `buildLibs`. It is written out here, not rendered from a plugin source: the conventions come from an included
       * build, and a settings text that mirrors the root's is the point of the sample.
       *
       * @param rootProjectName the root project's name, written into the text as it is given.
       * @return the settings text.
       */
      fun settings(rootProjectName: String): String =
          //language=kotlin
          """
          pluginManagement {
              includeBuild("build-logic")
              repositories { mavenCentral() }
          }

          dependencyResolutionManagement {
              repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
              repositories { mavenCentral() }
              versionCatalogs {
                  create("buildLibs") { from(files("gradle/build.versions.toml")) }
              }
          }

          rootProject.name = "$rootProjectName"
          """.trimIndent() + "\n"

      /**
       * Sample one, an unpublished Kotlin module named `kotlin-module`: it applies `buildframework.kotlin-jvm`,
       * `buildframework.test-sets` and `buildframework.nested-build-tests` and declares the integration and nonfunctional
       * sets. It holds one class, a test class in each declared set's package and one in the package of the component
       * set, which it does not declare, and it reports what `runtimeClasspath` and `testRuntimeClasspath` resolve to.
       *
       * @return the sample.
       */
      fun kotlinModule(): SampleProject =
          SampleProject.EMPTY
              .withFile(SampleProject.SETTINGS_FILE, settings("kotlin-module"))
              .withFile(SampleProject.GRADLE_PROPERTIES_FILE, GRADLE_PROPERTIES)
              .withFile(SampleProject.BUILD_SCRIPT_FILE, KOTLIN_MODULE_SCRIPT)
              .withResolutionReport(listOf("runtimeClasspath", "testRuntimeClasspath"))
              .withFile("src/main/kotlin/sample/Greeter.kt", GREETER)
              .withFile(
                  "src/test/kotlin/com/spartanlabs/testing/integration/sample/GreeterIntegrationTest.kt",
                  nestedBuildTest("integration", "GreeterIntegrationTest"),
              )
              .withFile(
                  "src/test/kotlin/com/spartanlabs/testing/nonfunctional/sample/GreeterNonFunctionalTest.kt",
                  nestedBuildTest("nonfunctional", "GreeterNonFunctionalTest"),
              )
              .withFile(
                  "src/test/kotlin/com/spartanlabs/testing/component/sample/GreeterComponentTest.kt",
                  greeterTest("component", "GreeterComponentTest"),
              )

      /**
       * Sample two, a Gradle plugin module named `sample-plugin` in the group `sample.conventions` at `1.0.0-SNAPSHOT`: it
       * applies `buildframework.plugin-module` and `buildframework.publication` and registers one plugin,
       * `sample.conventions.greeter`. It holds the plugin's documented class and the two files the publication's Dokka
       * theme reads from the root project directory, as placeholders. It holds no detekt baseline: the file does not exist
       * in the repository yet either.
       *
       * @return the sample.
       */
      fun pluginModule(): SampleProject =
          SampleProject.EMPTY
              .withFile(SampleProject.SETTINGS_FILE, settings("sample-plugin"))
              // The publication convention reads the group and the version once, when it is applied.
              .withFile(SampleProject.GRADLE_PROPERTIES_FILE, GRADLE_PROPERTIES + "group=sample.conventions\nversion=1.0.0-SNAPSHOT\n")
              .withFile(SampleProject.BUILD_SCRIPT_FILE, PLUGIN_MODULE_SCRIPT)
              .withFile("src/main/kotlin/sample/conventions/GreeterPlugin.kt", GREETER_PLUGIN)
              // Dokka copies both theme files without reading them, so a text placeholder is enough.
              .withFile("docs/dokka/styles/dokka-styles.css", "/* placeholder */\n")
              .withFile("docs/brand/spartan-laboratories-logo.png", "placeholder\n")

      // The default properties of a sample and the entries of the repository's root gradle.properties that the
      // conventions read.
      //language=Properties
      private const val GRADLE_PROPERTIES: String =
          SampleProject.GRADLE_PROPERTIES +
              "kotlin.stdlib.default.dependency=false\n" +
              "org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled\n" +
              "org.jetbrains.dokka.experimental.gradle.pluginMode.noWarn=true\n"

      //language=kotlin
      private val KOTLIN_MODULE_SCRIPT: String = """
          import com.spartanlabs.buildlogic.TestSet

          plugins {
              id("buildframework.kotlin-jvm")
              id("buildframework.test-sets")
              id("buildframework.nested-build-tests")
          }

          testSets { declare(TestSet.INTEGRATION, TestSet.NONFUNCTIONAL) }
          """.trimIndent() + "\n"

      //language=kotlin
      private val GREETER: String = """
          package sample

          class Greeter { fun greet(name: String): String = "Hello, " + name }
          """.trimIndent() + "\n"

      // A test class of a set whose task starts nested builds: the method `greets`, and the method
      // `theNestedBuildPropertiesAreSet`, which fails the set's task when buildframework.nested-build-tests did not give
      // the task the two TestKit system properties.
      private fun nestedBuildTest(set: String, className: String): String =
          //language=kotlin
          """
          package com.spartanlabs.testing.$set.sample

          import kotlin.test.Test
          import kotlin.test.assertEquals
          import kotlin.test.assertTrue
          import sample.Greeter

          class $className {
              @Test
              fun greets() {
                  assertEquals("Hello, $set", Greeter().greet("$set"))
              }

              @Test
              fun theNestedBuildPropertiesAreSet() {
                  val home = System.getProperty("buildframework.testkit.home").orEmpty().replace('\\', '/')
                  val projects = System.getProperty("buildframework.testkit.projects").orEmpty().replace('\\', '/')
                  assertTrue(home.endsWith("build/testkit/home"), home)
                  assertTrue(projects.endsWith("build/testkit/projects"), projects)
              }
          }
          """.trimIndent() + "\n"

      // A test class with the one method `greets`, in the package of the set given.
      private fun greeterTest(set: String, className: String): String =
          //language=kotlin
          """
          package com.spartanlabs.testing.$set.sample

          import kotlin.test.Test
          import kotlin.test.assertEquals
          import sample.Greeter

          class $className {
              @Test
              fun greets() {
                  assertEquals("Hello, $set", Greeter().greet("$set"))
              }
          }
          """.trimIndent() + "\n"

      //language=kotlin
      private val PLUGIN_MODULE_SCRIPT: String = """
          plugins {
              id("buildframework.plugin-module")
              id("buildframework.publication")
          }

          gradlePlugin {
              plugins {
                  register("greeter") {
                      id = "sample.conventions.greeter"
                      implementationClass = "sample.conventions.GreeterPlugin"
                  }
              }
          }

          mavenPublishing {
              pom {
                  name.set("Sample plugin")
                  description.set("The Gradle plugin module of the conventions' integration test.")
              }
          }
          """.trimIndent() + "\n"

      // Explicit API mode is on, and Dokka reports every undocumented declaration and fails on a warning.
      //language=kotlin
      private val GREETER_PLUGIN: String = """
          package sample.conventions

          import org.gradle.api.Plugin
          import org.gradle.api.Project

          /** The plugin of the conventions' integration test; applying it does nothing. */
          public class GreeterPlugin : Plugin<Project> {
              /** Does nothing. */
              override fun apply(target: Project) {
              }
          }
          """.trimIndent() + "\n"
  }
  ```

  and `KotlinModuleConventionsIntegrationTest.kt`, whose first method opens with a comment on the sets' own tests, in
  full:

  ```kotlin
  package com.spartanlabs.testing.integration.buildlogic

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.NestedBuild
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  import com.spartanlabs.testing.support.build.ResolutionReport
  import com.spartanlabs.testing.support.build.TestReports
  import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
  import com.spartanlabs.testing.support.buildlogic.ConventionSamples
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.gradle.testkit.runner.BuildResult
  import org.gradle.testkit.runner.TaskOutcome
  import org.junit.jupiter.api.AfterAll
  import org.junit.jupiter.api.BeforeAll
  import org.junit.jupiter.api.TestInstance
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Integration tests - `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`
   * in a nested build of an unpublished Kotlin module that declares the integration and nonfunctional sets: each set's
   * task runs and selects its own package alone, `test` is skipped for an empty selection, and the runtime and test
   * runtime classpaths resolve the standard library, JUnit and kotlin-test at the versions the conventions add.
   *
   * The sample reaches the conventions through an included copy of `build-logic`. One nested build runs before the
   * methods, which assert on its result and on the files it left.
   */
  @TestInstance(TestInstance.Lifecycle.PER_CLASS)
  class KotlinModuleConventionsIntegrationTest {

      private lateinit var workspace: ProjectWorkspace
      private lateinit var result: BuildResult

      @BeforeAll
      fun runTheSample() {
          // A short label: the Kotlin plugin's intermediate paths under the workspace are deep.
          workspace = ProjectWorkspace.create("km").getOrThrow()
          BuildLogicSource.copyInto(workspace).getOrThrow()
          workspace.write(ConventionSamples.kotlinModule()).getOrThrow()
          result = NestedBuild(workspace, injectPluginClasspath = false)
              .build("resolutionReport", "test", "integrationTest", "nonfunctionalTest")
      }

      @AfterAll
      fun closeTheWorkspace() {
          if (::workspace.isInitialized) workspace.close()
      }

      @JUnitTest
      fun `integrationTest and nonfunctionalTest ran and succeeded`() {
          // Each declared set's own tests also assert that buildframework.nested-build-tests gave its task the two TestKit
          // system properties.
          assertEquals(TaskOutcome.SUCCESS, result.task(":integrationTest")?.outcome)
          assertEquals(TaskOutcome.SUCCESS, result.task(":nonfunctionalTest")?.outcome)
      }

      @JUnitTest
      fun `each set ran its own package alone`() {
          val integration = TestReports.resultClasses(workspace, "integrationTest").getOrThrow()
          val nonfunctional = TestReports.resultClasses(workspace, "nonfunctionalTest").getOrThrow()

          assertEquals(setOf("com.spartanlabs.testing.integration.sample.GreeterIntegrationTest"), integration)
          assertEquals(setOf("com.spartanlabs.testing.nonfunctional.sample.GreeterNonFunctionalTest"), nonfunctional)
          assertFalse("com.spartanlabs.testing.component.sample.GreeterComponentTest" in integration + nonfunctional)
      }

      @JUnitTest
      fun `test is skipped when the declared sets all start nested builds`() {
          assertEquals(TaskOutcome.SKIPPED, result.task(":test")?.outcome)
          assertEquals(emptySet(), TestReports.resultClasses(workspace, "test").getOrThrow())
      }

      @JUnitTest
      fun `the runtime classpath resolves the Kotlin standard library at the Kotlin plugin's version`() {
          val report = ResolutionReport.read(workspace, "", "runtimeClasspath").getOrThrow()

          assertTrue(report.variants.any { it.module == "org.jetbrains.kotlin:kotlin-stdlib:2.5.0" }, report.variants.toString())
          assertTrue("kotlin-stdlib-2.5.0.jar" in report.files, report.files.toString())
      }

      @JUnitTest
      fun `the test runtime classpath resolves JUnit through the BOM and kotlin-test`() {
          val report = ResolutionReport.read(workspace, "", "testRuntimeClasspath").getOrThrow()
          val modules = report.variants.map { it.module }

          assertTrue("org.junit.jupiter:junit-jupiter:5.14.5" in modules, modules.toString())
          assertTrue("org.jetbrains.kotlin:kotlin-test-junit5:2.5.0" in modules, modules.toString())
          assertTrue(modules.any { it.startsWith("org.junit.platform:junit-platform-launcher:") }, modules.toString())
          assertTrue(
              report.files.any { it.startsWith("junit-platform-launcher-") && it.endsWith(".jar") },
              report.files.toString(),
          )
      }
  }
  ```

- `PluginModuleConventionsIntegrationTest` gains, after its third method,
  `the published POM, metadata and module metadata read back as the sample declares them`: the implementation's POM
  holds the name and the description `pluginModule()` gives it; the implementation's and the marker's version-level
  `maven-metadata.xml`, each read by path as `PomFile`'s KDoc says a metadata file can be, give the build number `1`;
  and the module metadata gives `apiElements` the usage `java-api` and a file whose name ends with `.jar`, and
  `runtimeElements` the usage `java-runtime`. It reads the files of the second publication, as the methods before it
  do: both publications run before the methods, and the repository was emptied before the second, so its files are
  the sample's own and its build number is 1. The class KDoc names what the method shows and which publication every
  method reads. The class, in full, as stage `coverage` leaves it:

  ```kotlin
  package com.spartanlabs.testing.integration.buildlogic

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.JarClasses
  import com.spartanlabs.testing.support.build.ModuleMetadata
  import com.spartanlabs.testing.support.build.NestedBuild
  import com.spartanlabs.testing.support.build.PomFile
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
  import com.spartanlabs.testing.support.buildlogic.ConventionSamples
  import com.spartanlabs.testing.support.harness.fileNames
  import com.spartanlabs.testing.support.harness.moduleDirectory
  import com.spartanlabs.testing.support.harness.withoutChecksums
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Files
  import java.nio.file.Path
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.gradle.testkit.runner.BuildResult
  import org.gradle.testkit.runner.TaskOutcome
  import org.junit.jupiter.api.AfterAll
  import org.junit.jupiter.api.BeforeAll
  import org.junit.jupiter.api.TestInstance
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Integration tests - `buildframework.plugin-module` and `buildframework.publication` in a nested build of a Gradle
   * plugin module, published twice to its `test` repository: the implementation with its jars, POM and module metadata
   * and no signature at a snapshot version, the plugin marker with its dependency on the implementation, Java 17 classes
   * and variants, the POM's name and description and the variants' usage and files as the sample declares them, the
   * repository emptied before the second publication, detekt configured with a baseline file that does not exist yet,
   * and no configuration-cache problem.
   *
   * The sample reaches the conventions through an included copy of `build-logic`. Both publications run before the
   * methods, with a stray file planted in the repository between them, so every method reads the files of the second
   * publication.
   */
  @TestInstance(TestInstance.Lifecycle.PER_CLASS)
  class PluginModuleConventionsIntegrationTest {

      private lateinit var workspace: ProjectWorkspace
      private lateinit var first: BuildResult
      private lateinit var second: BuildResult

      @BeforeAll
      fun publishTheSampleTwice() {
          // A short label: the intermediate paths of the Kotlin and Dokka plugins under the workspace are deep.
          workspace = ProjectWorkspace.create("pm").getOrThrow()
          BuildLogicSource.copyInto(workspace).getOrThrow()
          workspace.write(ConventionSamples.pluginModule()).getOrThrow()
          val build = NestedBuild(workspace, injectPluginClasspath = false)

          first = build.build("publishAllPublicationsToTestRepository")
          Files.createDirectories(strayFile().parent)
          Files.writeString(strayFile(), "left by an earlier publication")
          second = build.build("publishAllPublicationsToTestRepository")
      }

      @AfterAll
      fun closeTheWorkspace() {
          if (::workspace.isInitialized) workspace.close()
      }

      private fun repository(): Path = workspace.resolve("build/test-repo")

      private fun strayFile(): Path = repository().resolve("stray/stale.txt")

      private fun implementationDirectory(): Path = repository().moduleDirectory("sample.conventions", "sample-plugin", "1.0.0-SNAPSHOT")

      private fun markerDirectory(): Path =
          repository().moduleDirectory("sample.conventions.greeter", "sample.conventions.greeter.gradle.plugin", "1.0.0-SNAPSHOT")

      // The one published file of the directory whose name ends with the suffix, checksum files apart.
      private fun Path.published(suffix: String): Path = resolve(fileNames().withoutChecksums().single { it.endsWith(suffix) })

      @JUnitTest
      fun `the implementation is published with its jars, POM and module metadata and no signature`() {
          val names = implementationDirectory().fileNames().withoutChecksums()
          val timestamped = Regex("""sample-plugin-1\.0\.0-\d{8}\.\d{6}-1(.+)""")

          assertEquals(
              listOf("-javadoc.jar", "-sources.jar", ".jar", ".module", ".pom"),
              (names - "maven-metadata.xml").map { name -> timestamped.matchEntire(name)?.groupValues?.get(1) ?: name }.sorted(),
              names.toString(),
          )
          assertTrue("maven-metadata.xml" in names, names.toString())
          assertFalse(implementationDirectory().fileNames().any { it.endsWith(".asc") }, names.toString())
      }

      @JUnitTest
      fun `the plugin marker is published with the plugin id as its group and a dependency on the implementation`() {
          val dependencies = PomFile.parse(markerDirectory().published(".pom")).getOrThrow().dependencies()

          assertEquals(
              listOf(listOf("sample.conventions", "sample-plugin", "1.0.0-SNAPSHOT")),
              dependencies.map { listOf(it.groupId, it.artifactId, it.version) },
          )
      }

      @JUnitTest
      fun `the implementation's classes are Java 17 and its published variants declare 17`() {
          val jar = implementationDirectory().published("-1.jar")
          val majors = JarClasses.majors(jar).getOrThrow()
          val metadata = ModuleMetadata.parse(implementationDirectory().published(".module")).getOrThrow()

          assertTrue(majors.isNotEmpty(), jar.toString())
          majors.forEach { (entry, major) -> assertEquals(61, major, entry) }
          assertEquals(17, metadata.jvmVersion("apiElements").getOrThrow())
          assertEquals(17, metadata.jvmVersion("runtimeElements").getOrThrow())
      }

      @JUnitTest
      fun `the published POM, metadata and module metadata read back as the sample declares them`() {
          val pom = PomFile.parse(implementationDirectory().published(".pom")).getOrThrow()
          val metadata = ModuleMetadata.parse(implementationDirectory().published(".module")).getOrThrow()
          val files = metadata.variant("apiElements").getOrThrow().files

          assertEquals("Sample plugin", pom.text("name"))
          assertEquals("The Gradle plugin module of the conventions' integration test.", pom.text("description"))
          listOf(implementationDirectory(), markerDirectory()).forEach { directory ->
              val versionMetadata = PomFile.parse(directory.resolve("maven-metadata.xml")).getOrThrow()
              assertEquals("1", versionMetadata.text("versioning/snapshot/buildNumber"), directory.toString())
          }
          assertEquals("java-api", metadata.variantAttributes.getValue("apiElements")["org.gradle.usage"])
          assertEquals("java-runtime", metadata.variantAttributes.getValue("runtimeElements")["org.gradle.usage"])
          assertTrue(files.any { it.endsWith(".jar") }, files.toString())
      }

      @JUnitTest
      fun `the second publication emptied the repository first`() {
          assertEquals(TaskOutcome.SUCCESS, second.task(":deleteTestRepository")?.outcome)
          assertFalse(Files.exists(strayFile()), strayFile().toString())
          listOf(implementationDirectory(), markerDirectory()).forEach { directory ->
              val metadata = Files.readString(directory.resolve("maven-metadata.xml"))
              assertTrue("<buildNumber>1</buildNumber>" in metadata, metadata)
          }
      }

      @JUnitTest
      fun `configuring detekt with a missing baseline does not fail a build that never runs check`() {
          assertFalse(Files.exists(workspace.resolve("build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml")))
          listOf(first, second).forEach { result ->
              assertEquals(TaskOutcome.SUCCESS, result.task(":publishAllPublicationsToTestRepository")?.outcome)
              assertTrue(result.tasks.none { "detekt" in it.path }, result.tasks.map { it.path }.toString())
          }
      }

      @JUnitTest
      fun `neither publication reported a configuration-cache problem`() {
          listOf(first, second).forEach { result -> assertFalse("problems were found" in result.output, result.output) }
      }
  }
  ```

- `BuildLogicSource.REPOSITORY_PROPERTY` names the four tasks that set it:

  ```kotlin
      /**
       * The system property that names the repository's root directory. `test-harness`'s build script sets it on four
       * tasks: `gatingTest` and `test`, which run the gating tests, and `integrationTest` and `nonfunctionalTest`, which
       * copy `build-logic` into their samples.
       */
      const val REPOSITORY_PROPERTY: String = "buildframework.repository.dir"
  ```

- `ConventionSamplesDeterministicTest` pins the samples' files and their `gradle.properties` (section 9).

### 6.10 Running the tests, and what they cost

`./gradlew build` runs `test-harness`'s gating, component and deterministic sets through `test` (the declared sets that start
no nested build) and `build-logic`'s tests through the root `check`. `integrationTest` and `nonfunctionalTest` are not on
`check`: run as
`./gradlew integrationTest nonfunctionalTest` (or `:test-harness:`-qualified), serialized by the build's single-permit lock, each
with the 30-minute timeout. What it costs, measured on one machine with a fast connection
([`final-implementation.md`](final-implementation.md#nested-build-run-times)): from an empty TestKit home the smoke test
alone took 25 seconds and left 220 MB in the home, and the first run of the convention samples after it 2 minutes 10
seconds, leaving 1.1 GB; with the home filled, `integrationTest` takes 51 seconds and `nonfunctionalTest` 31 seconds. So
the first run takes two to three minutes on a fast connection and downloads about 1 GB, which is what the README and
`CONTRIBUTING.md` say. Where the cost comes from:

- every nested build starts a daemon with a capped heap; a cold TestKit home (`build/testkit/home`, empty on a fresh clone or
  runner) downloads the Kotlin compiler, the carried plugins, JUnit, Dokka's generator and the generated Gradle API jar
  (about 195 MB, once per Gradle version) and needs the network, Maven Central **and** the Gradle Plugin Portal (`kotlin-dsl`
  for the copy of `build-logic`);
- each sample compiles its own copy of `build-logic`: three compilations in total (`km`, `pm`, `cc`), the dominant per-run cost
  after the cold home;
- sample two runs Dokka twice (the second finds it up to date).

How the test classes bound this: one workspace and at most two nested runs per class in `@BeforeAll`, with many assertions on
them; the smoke test's two shared runs, and its methods' own runs of samples that apply no plugin and resolve nothing;
`NestedBuildNonFunctionalTest`'s two runs of a sample that applies no plugin; no `withGradleVersion`; the single TestKit
home reused by every task. Stage `sets` adds nested builds to both tasks, so it measures `integrationTest` and
`nonfunctionalTest` again with the home filled and records both times in the as-built record.

Stage `coverage` adds nested builds again, all of samples that compile no copy of `build-logic`: to `integrationTest`,
the smoke test's two consumers and a multi-project sample of twelve modules where it had two, one run of each; to
`nonfunctionalTest`, the runs of `NestedBuildNonFunctionalTest`, `PluginSourceNonFunctionalTest` and
`ResolutionReportNonFunctionalTest` and `SampleProjectNonFunctionalTest`'s two failing builds;
`ProjectWorkspaceNonFunctionalTest` starts none. None downloads anything a filled home lacks: the stand-in's builds
resolve from their file repositories, the builds that fail on a group a file repository lists fail before reaching
Maven Central, and the other samples resolve nothing outside their own projects. So a first run costs what it cost
when it was measured, plus what a run with the home filled has grown by since, and its cost is derived from runs with
the home filled, which leave `build/testkit/home` as it is
([`final-implementation.md`](final-implementation.md#nested-build-run-times)):

- A first run took about 2 minutes 25 seconds: the smoke test alone from an empty home took 25 seconds, and the first
  run of the convention samples after it 2 minutes 10 seconds, of which the smoke test's second run took 10. With the
  home filled, the two tasks then took 82 seconds, and the three samples the stage does not change, the two convention
  samples and the configuration-cache sample, 23, 15 and 29 seconds of them.
- With the smoke test's eighteen cases, the two tasks took 1 minute 38 seconds and 1 minute 11 seconds, and those
  three samples 41, 26 and 41 seconds: the machine ran slower by their ratio, 108 to 67, and at the earlier pace the
  two tasks took about 105 seconds. A first run then takes about 2 minutes 25 seconds and the 23 seconds the two tasks
  have grown by, about 2 minutes 48 seconds, so the two to three minutes of `README.md` and `CONTRIBUTING.md` stand
  while the two tasks take under 1 minute 57 seconds at that pace (A18).

Its `record` step runs `./gradlew :test-harness:integrationTest` and then `./gradlew :test-harness:nonfunctionalTest`
once the whole stage is in, with the home filled, and records each task's time and, from the test reports, the time
of each class. The three unchanged samples' times against 23, 15 and 29 seconds give the pace; the two tasks' time at
that pace, less 82 seconds, added to 2 minutes 25 seconds gives the first run's cost, which the record states with
A18's outcome.

### 6.11 build-logic's wording fixes

- `build-logic/build.gradle.kts:145`, the description of `componentTest`, changes from
  `"Component - each convention applied by id to an in-memory project."` to
  `"Component - each convention applied by id to an in-memory project, and the test JVM's environment."`
- In `PublicationConventionComponentTest.kt:225` the test name changes from
  `` `dokka - the theme and the footer come from the root project directory` `` to
  `` `dokka - the theme comes from the root project directory and the footer is the build's constant` ``. The assertions do not
  change. The class KDoc already says "Dokka with the organization's theme, read from the root project directory in a subproject
  too" and needs no edit.

No test pins either old string.

### 6.12 The README and CHANGELOG

- **README.md.** In **Building**, the sentence `./gradlew build` ... becomes "builds the repository, runs the gating, component
  and deterministic tests of `test-harness` and also runs `build-logic`'s tests." (stage `prose` wrote "runs the component
  tests of `test-harness`"; stage `sets` names the three sets) and the API-reference sentence becomes "renders the API reference into
  `build/dokka/html`. No published module is in the build yet, so it writes no page for now." (the aggregate's first member is
  `build-base`, [#6](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6)). A new section **Testing** follows
  **Building**, with this unit's part:

  > `test-harness` is the repository's TestKit harness: it lets a test describe a sample build, run it as a nested Gradle build
  > and read what it produced. It is never published. The tests that start nested builds are not part of `./gradlew build`:
  >
  >     ./gradlew integrationTest nonfunctionalTest
  >
  > runs them. The first run downloads what the nested builds need, about 1 GB, into `build/testkit/home`, so it needs the
  > network; on a fast connection it takes two to three minutes. A nested build runs on the JVM that runs the test, which
  > Gradle starts on the JDK 21 toolchain; started from an IDE on another JDK, the test fails with Gradle's "no matching
  > toolchains" message.

  Stage `prose` writes the section with the sentence "The first run downloads what the nested builds need into
  `build/testkit/home`, so it needs the network and takes several minutes." where the sentence on the first run stands
  above; stage `corrections` replaces it with that sentence, which gives the measured cost (section 6.10), and rewraps
  the paragraph to the README's width.
- **CHANGELOG.md**, `## [Unreleased]` / `### Added`, one more bullet after the repository-build entry:
  "`test-harness`, the unpublished TestKit harness (package `com.spartanlabs.testing.support.build`): project workspaces, nested
  builds, sample projects with a plugin source that injects the framework's plugins or resolves them from a file repository,
  readers for test reports, module metadata, POMs, resolution reports and class files, and a throwaway signing key; its
  gating, component and deterministic tests, nonfunctional tests of its security controls (the environment scrub, the key
  kept out of the log, the refusal of external entities and the containment of a sample in its workspace), a smoke test
  of a nested build on Gradle 9.7.1 with the JDK 21 toolchain, and nested-build tests of `build-logic`'s conventions."
  Stage `prose` wrote "its component tests, a smoke test ..."; stage `sets` gives the bullet the text above, wrapped as
  the entry's other lines are. Stage `coverage` changes its list of controls; as stage `coverage` leaves it, the bullet
  reads, line for line, within the 120 columns of the file's other lines:

  ```markdown
  - `test-harness`, the unpublished TestKit harness (package `com.spartanlabs.testing.support.build`): project
    workspaces, nested builds, sample projects with a plugin source that injects the framework's plugins or resolves
    them from a file repository, readers for test reports, module metadata, POMs, resolution reports and class files,
    and a throwaway signing key; its gating, component and deterministic tests, nonfunctional tests of its security
    controls (the environment scrub, the key kept out of the log, the refusal of external entities, the containment of a
    sample in its workspace and of a workspace's deletion, the file repositories as the only source of the groups they
    list, and the refusal of a repository declared in a project), a smoke test of a nested build on Gradle 9.7.1 with the
    JDK 21 toolchain, and nested-build tests of `build-logic`'s conventions.
  ```

  The README and `CONTRIBUTING.md` do not change: neither lists the controls, the commands they give still hold, and
  so does the first run's cost (section 6.10).

### 6.13 The version lines

Neither version line moves: `version=1.0.0-SNAPSHOT` and `markersVersion=1.0.0-SNAPSHOT` in the root `gradle.properties` are not
edited, no module is published, and every commit is `build`, `docs` or `test`, which move no version. `RootBuildFilesGatingTest`
(`gradle properties declares the group and the two version lines`) keeps passing unchanged.

### 6.14 The tests' logging provider

The test runtime classpath of `test-harness` holds two slf4j providers, logback's and the one inside the Gradle API jar
that `gradleTestKit()` brings, so the tests name theirs: logback, whose `logback-test.xml` (section 6.1) prints the
harness's `info` lines in the tests' output. A JUnit Platform launcher session listener in the module's test sources names
it. When the launcher session opens, once per test JVM, the listener sets the system properties `slf4j.provider` to
logback's provider and `slf4j.internal.verbosity` to `WARN`, makes slf4j bind, checks that it bound logback, and puts both
properties back as they were, all before any test class is loaded (section 2.3).

**Why not a system property of the `Test` tasks.** A system property of a `Test` task is one of the whole test JVM, so
two other copies of slf4j read it: Gradle's worker, which binds as the JVM starts, and the Tooling API's implementation,
which TestKit loads into the test JVM in a class loader of its own at the first nested build. Neither can load logback;
each prints an `SLF4J(E)` error and a `ClassNotFoundException` stack trace, the worker's on the build's console for every
test task and the Tooling API's in the report of the first test class that starts a nested build, and falls back to
Gradle's own provider, the only one it finds. The tests' own copy announces the name with an `SLF4J(I)` line. And the
Tooling API passes every system property of the test JVM to each nested build. At the session's opening the tests' copy
can be bound with the name while no other copy reads it: the worker's has bound already, no test class has loaded, and
the Tooling API's copy binds only at the first nested build, after the listener has put the properties back. With
`slf4j.internal.verbosity` at `WARN` for the bind, slf4j prints nothing when it binds as named, and an error still when it
cannot. Not chosen: a JUnit Jupiter extension, which needs automatic extension detection switched on
and runs after the test classes are loaded; a setup step in each test class, which a class can leave out; no name at
all, which leaves the choice to classpath order and prints slf4j's warning about several providers; and kotlin-logging's
logback switch, a system property too, which still takes whichever provider slf4j bound
([`test-logging-backend.md`](research/test-logging-backend.md), sections 5 and 6).

**`test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/LogbackProviderSessionListener.kt`**, in full, as
stage `sets` writes it. The listener `ServiceLoader` creates sets the JVM's system properties and binds slf4j's own logger
factory; an internal constructor takes the properties and the bind instead, so its component test runs the bind on a
`Properties` and a logger factory of the test's own and reads no state of the running JVM:

```kotlin
package com.spartanlabs.testing.support.harness

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.ILoggerFactory
import org.slf4j.LoggerFactory
// 4.3 Testing
import org.junit.platform.launcher.LauncherSession
import org.junit.platform.launcher.LauncherSessionListener
//endregion

/**
 * Binds the slf4j of this module's test JVM to logback when the JUnit Platform launcher session opens, and leaves no
 * system property set.
 *
 * The test runtime classpath holds two slf4j providers, logback's and the one inside the Gradle API jar, so the tests
 * name theirs with the system property `slf4j.provider`. It is set only while slf4j binds, which slf4j does once. As a
 * system property of a `Test` task it would also reach the copies of slf4j in Gradle's test worker and in the Tooling
 * API's implementation, which cannot load logback and print an error, and the Tooling API passes every system property
 * of the test JVM to each nested build. The session opens after the worker's slf4j has bound and before any test class
 * is loaded. `slf4j.internal.verbosity` is `WARN` for the bind, so slf4j does not announce the provider it was given.
 *
 * Registered in `META-INF/services/org.junit.platform.launcher.LauncherSessionListener`, which `ServiceLoader` reads; a
 * class, since `ServiceLoader` needs a public constructor with no parameters. The internal constructor takes the
 * properties to set and the bind to run, so a test can run [bindLogback] on properties and a logger factory of its own.
 *
 * @param properties the properties the provider's name and the verbosity are set on while slf4j binds.
 * @param bind binds slf4j and returns the logger factory it bound.
 */
class LogbackProviderSessionListener internal constructor(
    private val properties: Properties,
    private val bind: () -> ILoggerFactory,
) : LauncherSessionListener {

    /** The listener `ServiceLoader` creates: it sets the JVM's system properties and binds slf4j's own logger factory. */
    constructor() : this(System.getProperties(), LoggerFactory::getILoggerFactory)

    /**
     * Binds slf4j to logback ([bindLogback]).
     *
     * @param session the session that opened.
     * @throws IllegalStateException if slf4j binds another provider, as it does when logback is not on the test runtime
     *   classpath.
     */
    override fun launcherSessionOpened(session: LauncherSession) {
        bindLogback()
    }

    /**
     * Sets `slf4j.provider` to logback's provider and `slf4j.internal.verbosity` to `WARN` on [properties], runs [bind],
     * checks that it bound logback, and puts both properties back as they were, or removes them, whether the check holds
     * or not.
     *
     * @throws IllegalStateException if [bind] returns another logger factory than logback's, naming its class.
     */
    internal fun bindLogback() {
        withProperties(properties, PROVIDER_PROPERTY to LOGBACK_PROVIDER, VERBOSITY_PROPERTY to "WARN") {
            val bound = bind().javaClass.name
            check(bound == LOGBACK_CONTEXT) { "slf4j bound $bound, not logback's $LOGBACK_CONTEXT" }
        }
    }

    private companion object {
        const val PROVIDER_PROPERTY = "slf4j.provider"
        const val VERBOSITY_PROPERTY = "slf4j.internal.verbosity"
        const val LOGBACK_PROVIDER = "ch.qos.logback.classic.spi.LogbackServiceProvider"
        const val LOGBACK_CONTEXT = "ch.qos.logback.classic.LoggerContext"
    }
}

// Runs block with each of values set in properties, then puts each back as it was, or removes it.
private fun withProperties(properties: Properties, vararg values: Pair<String, String>, block: () -> Unit) {
    val previous = values.map { (key, _) -> key to properties.getProperty(key) }
    values.forEach { (key, value) -> properties.setProperty(key, value) }
    try {
        block()
    } finally {
        previous.forEach { (key, value) -> if (value == null) properties.remove(key) else properties.setProperty(key, value) }
    }
}
```

`System.getProperties()` is the live set of the JVM's system properties, so the listener `ServiceLoader` creates sets and
restores them exactly as `System.setProperty` and `System.clearProperty` would. Stage `corrections` writes the class with
no constructor parameter: its `launcherSessionOpened` runs the same bind on the system properties through a private
`withSystemProperties(vararg properties, block)`, and the class KDoc ends at "...a public constructor with no
parameters.". Stage `sets` brings it to the form above.

The provider and the context are named as text: logback is on the test runtime classpath only. The bind goes through
`org.slf4j.LoggerFactory`, not kotlin-logging, whose first use prints a line of its own. A failed check fails the
session's opening, and with it the test task, with the message naming the provider slf4j bound.

**`test-harness/src/test/resources/META-INF/services/org.junit.platform.launcher.LauncherSessionListener`**, one line
ending with a line break:

```
com.spartanlabs.testing.support.harness.LogbackProviderSessionListener
```

**The build script.** In `test-harness/build.gradle.kts` as stage `module` writes it, the logback comment and
`testRuntimeOnly(libs.logback.classic)` become the eight lines of section 6.1 from the comment above
`testImplementation(buildLibs.junit.platform.launcher)` to `testRuntimeOnly(libs.logback.classic)`, and the block
`tasks.withType<Test>().configureEach { ... }` in the test-sets region, with its two comment lines and the blank line
before it, is deleted, so that region holds `testSets { declare(...) }` alone.

**`test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/LogbackProviderSessionListenerComponentTest.kt`**,
in full, as stage `sets` writes it:

```kotlin
package com.spartanlabs.testing.component.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.LogbackProviderSessionListener
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.LoggerContext
import org.slf4j.helpers.NOPLoggerFactory
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [LogbackProviderSessionListener]'s bind, on properties and a logger factory of the test's own: it sets
 * slf4j's provider and verbosity while slf4j binds and puts back what the properties held, and it fails naming the logger
 * factory when the bind gives another than logback's, restoring the properties all the same.
 */
class LogbackProviderSessionListenerComponentTest {

    @JUnitTest
    fun `the bind sets the provider and the verbosity and leaves neither set`() {
        val properties = Properties()
        var seen: Pair<String?, String?>? = null

        LogbackProviderSessionListener(properties) {
            seen = properties.getProperty("slf4j.provider") to properties.getProperty("slf4j.internal.verbosity")
            LoggerContext()
        }.bindLogback()

        assertEquals("ch.qos.logback.classic.spi.LogbackServiceProvider" to "WARN", seen)
        assertTrue(properties.isEmpty, properties.toString())
    }

    @JUnitTest
    fun `a property that held a value holds it again after the bind`() {
        val properties = Properties().apply {
            setProperty("slf4j.provider", "earlier.Provider")
            setProperty("slf4j.internal.verbosity", "DEBUG")
        }

        LogbackProviderSessionListener(properties) { LoggerContext() }.bindLogback()

        assertEquals("earlier.Provider", properties.getProperty("slf4j.provider"))
        assertEquals("DEBUG", properties.getProperty("slf4j.internal.verbosity"))
    }

    @JUnitTest
    fun `a bind to another provider fails naming it and still restores the properties`() {
        val properties = Properties()

        val failure = assertFailsWith<IllegalStateException> {
            LogbackProviderSessionListener(properties) { NOPLoggerFactory() }.bindLogback()
        }

        assertEquals(
            "slf4j bound org.slf4j.helpers.NOPLoggerFactory, not logback's ch.qos.logback.classic.LoggerContext",
            failure.message,
        )
        assertTrue(properties.isEmpty, properties.toString())
    }
}
```

`LoggerContext` is on the test compile classpath through `testImplementation(libs.logback.classic)` (section 6.1).

Stage `coverage` adds three cases after the third, for the two paths the class did not reach (the properties put back
after a failed bind that held values, and after a bind that throws) and for the entry point `ServiceLoader`'s listener
runs, with the helper `unusedSession` after them, their two imports and the class KDoc. The class, in full, as stage
`coverage` leaves it:

```kotlin
package com.spartanlabs.testing.component.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.LogbackProviderSessionListener
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.lang.reflect.Proxy
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.LoggerContext
import org.slf4j.helpers.NOPLoggerFactory
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
import org.junit.platform.launcher.LauncherSession
//endregion

/**
 * Component tests - [LogbackProviderSessionListener]'s bind, on properties and a logger factory of the test's own: it
 * sets slf4j's provider and verbosity while slf4j binds and puts back what the properties held, whether the bind gives
 * logback's logger factory, gives another, which fails naming it, or throws; and the launcher session's opening runs
 * that bind.
 */
class LogbackProviderSessionListenerComponentTest {

    @JUnitTest
    fun `the bind sets the provider and the verbosity and leaves neither set`() {
        val properties = Properties()
        var seen: Pair<String?, String?>? = null

        LogbackProviderSessionListener(properties) {
            seen = properties.getProperty("slf4j.provider") to properties.getProperty("slf4j.internal.verbosity")
            LoggerContext()
        }.bindLogback()

        assertEquals("ch.qos.logback.classic.spi.LogbackServiceProvider" to "WARN", seen)
        assertTrue(properties.isEmpty, properties.toString())
    }

    @JUnitTest
    fun `a property that held a value holds it again after the bind`() {
        val properties = Properties().apply {
            setProperty("slf4j.provider", "earlier.Provider")
            setProperty("slf4j.internal.verbosity", "DEBUG")
        }

        LogbackProviderSessionListener(properties) { LoggerContext() }.bindLogback()

        assertEquals("earlier.Provider", properties.getProperty("slf4j.provider"))
        assertEquals("DEBUG", properties.getProperty("slf4j.internal.verbosity"))
    }

    @JUnitTest
    fun `a bind to another provider fails naming it and still restores the properties`() {
        val properties = Properties()

        val failure = assertFailsWith<IllegalStateException> {
            LogbackProviderSessionListener(properties) { NOPLoggerFactory() }.bindLogback()
        }

        assertEquals(
            "slf4j bound org.slf4j.helpers.NOPLoggerFactory, not logback's ch.qos.logback.classic.LoggerContext",
            failure.message,
        )
        assertTrue(properties.isEmpty, properties.toString())
    }

    @JUnitTest
    fun `a failed bind puts back what the properties held`() {
        val properties = Properties().apply {
            setProperty("slf4j.provider", "earlier.Provider")
            setProperty("slf4j.internal.verbosity", "DEBUG")
        }

        assertFailsWith<IllegalStateException> { LogbackProviderSessionListener(properties) { NOPLoggerFactory() }.bindLogback() }

        assertEquals("earlier.Provider", properties.getProperty("slf4j.provider"))
        assertEquals("DEBUG", properties.getProperty("slf4j.internal.verbosity"))
    }

    @JUnitTest
    fun `a bind that throws leaves neither property set`() {
        val properties = Properties()

        val failure = assertFailsWith<UnsupportedOperationException> {
            LogbackProviderSessionListener(properties) { throw UnsupportedOperationException("bind failed") }.bindLogback()
        }

        assertEquals("bind failed", failure.message)
        assertTrue(properties.isEmpty, properties.toString())
    }

    @JUnitTest
    fun `the session's opening runs the bind`() {
        LogbackProviderSessionListener(Properties()) { LoggerContext() }.launcherSessionOpened(unusedSession())

        val failure = assertFailsWith<IllegalStateException> {
            LogbackProviderSessionListener(Properties()) { NOPLoggerFactory() }.launcherSessionOpened(unusedSession())
        }

        assertEquals(
            "slf4j bound org.slf4j.helpers.NOPLoggerFactory, not logback's ch.qos.logback.classic.LoggerContext",
            failure.message,
        )
    }

    // A session the listener never calls: a call to any of its methods fails the test.
    private fun unusedSession(): LauncherSession =
        Proxy.newProxyInstance(LauncherSession::class.java.classLoader, arrayOf(LauncherSession::class.java)) { _, method, _ ->
            error("the listener does not use the session: ${method.name}")
        } as LauncherSession
}
```

**`test-harness/src/test/kotlin/com/spartanlabs/testing/gating/harness/LogbackProviderSessionListenerGatingTest.kt`**, in
full, as stage `sets` writes it: the three checks of the state the listener left in the running test JVM, which stage
`corrections` wrote as the listener's component test, under the gating package and KDoc:

```kotlin
package com.spartanlabs.testing.gating.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.LogbackProviderSessionListener
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.util.ServiceLoader
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.LoggerFactory
// 4.3 Testing
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertNull
import org.junit.platform.launcher.LauncherSessionListener
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - [LogbackProviderSessionListener] in the test JVM it ran in when the launcher session opened: it is
 * registered for the JUnit Platform launcher, slf4j is bound to logback, and neither system property it sets is left
 * set.
 */
class LogbackProviderSessionListenerGatingTest {

    @JUnitTest
    fun `the listener is registered for the JUnit Platform launcher`() {
        val registered = ServiceLoader.load(LauncherSessionListener::class.java).map { it.javaClass.name }

        assertContains(registered, LogbackProviderSessionListener::class.java.name)
    }

    @JUnitTest
    fun `slf4j is bound to logback`() {
        assertEquals("ch.qos.logback.classic.LoggerContext", LoggerFactory.getILoggerFactory().javaClass.name)
    }

    @JUnitTest
    fun `neither property the listener sets is left set`() {
        assertNull(System.getProperty("slf4j.provider"))
        assertNull(System.getProperty("slf4j.internal.verbosity"))
    }
}
```

**A consumer's tests.** The harness ships no backend, and a module whose tests depend on it and want logback names it the
same way: a copy of the listener in its own test sources, the service file naming that copy,
`testImplementation(buildLibs.junit.platform.launcher)`, `testRuntimeOnly(libs.logback.classic)` and a
`logback-test.xml`, as `CONTRIBUTING.md` says (section 7). Without them the harness's lines go to Gradle's provider, which
drops `info`.

**How the first run shows it.** Run in this order, after the change:

1. `./gradlew :test-harness:clean`, so every test task of the module runs and writes its reports afresh (the TestKit home
   is the root project's and stays).
2. `./gradlew build`, then `./gradlew integrationTest nonfunctionalTest`: each passes, and its console output holds no line
   containing `SLF4J(`, so Gradle's worker no longer prints its error and the bind announces nothing.
3. `grep -rl "SLF4J(" test-harness/build/test-results/` finds no file, so neither the Tooling API's copy nor the tests' own
   printed a line in any test's output.
4. In `test`, which `build` runs, the listener's gating test passes: slf4j is bound to logback's `LoggerContext`, the
   listener is registered, and neither property is left set. Its component test passes beside it, running the bind on
   properties of its own. Before stage `sets` the three checks of the running JVM are the listener's component test.
5. The `<system-out>` of `test-harness/build/test-results/integrationTest/TEST-com.spartanlabs.testing.integration.build.NestedBuildSmokeIntegrationTest.xml`
   holds the harness's `info` lines in `logback-test.xml`'s pattern, for example a line containing
   `INFO  c.s.t.s.build.ProjectWorkspace - created TestKit project`, so logback is the backend of the tests that start
   nested builds as well.

The outcome of each step is recorded in the as-built record. A line containing `SLF4J(` in step 2 or 3 is reported with
its text and its task (assumption A12).

## 7. File-by-file changes

Paths are from the repository root. "Logs" names the R-30 events (all through kotlin-logging unless the file is a build file).

### Root and catalogs (stage `module`)

| File | Change |
|---|---|
| `settings.gradle.kts` | + `include("test-harness")` after `rootProject.name`, with its comment. |
| `gradle/build.versions.toml` | + `[versions]` (4 entries) and 4 libraries (section 6.1). The two JUnit entries are unchanged. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/CatalogsGatingTest.kt` | Replace the test `build versions holds exactly the two versionless JUnit libraries` with `build versions holds the two versionless JUnit libraries and the harness's four libraries at their pinned versions`, and update the class KDoc. It asserts: `buildLibs.tables.keys == setOf("versions", "libraries")`; `buildLibs.strings("versions")` equals `{kotlin-logging=8.0.7, slf4j=2.0.20, kotlinx-serialization=1.13.0, bouncycastle=1.87}`; the libraries map alias to module equals `{junit-jupiter=org.junit.jupiter:junit-jupiter, junit-platform-launcher=org.junit.platform:junit-platform-launcher, kotlin-logging=io.github.oshai:kotlin-logging-jvm, slf4j-api=org.slf4j:slf4j-api, kotlinx-serialization-json=org.jetbrains.kotlinx:kotlinx-serialization-json, bouncycastle-bcpg=org.bouncycastle:bcpg-jdk18on}`; the two JUnit libraries have neither `version` nor `version.ref`; each of the four others has a `version.ref` naming its entry in `versions` (`kotlin-logging` to `kotlin-logging`, `slf4j-api` to `slf4j`, `kotlinx-serialization-json` to `kotlinx-serialization`, `bouncycastle-bcpg` to `bouncycastle`). The other five tests are untouched (`the generated constants equal the catalog entries` stays valid: `BuildVersions` holds the four JUnit/kotlin-test entries only). |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt` | + the test `the root settings include the project test-harness alone`, after `the root settings include build-logic alone and name the root project`: without it the `include("test-harness")` of the root settings could be dropped, and the module with its tests leave `./gradlew build`, with every other gating test passing. It reads `settings.gradle.kts` with the class's `readRepositoryFile` and asserts `assertEquals(listOf("test-harness"), Regex("""include\("([^"]+)"\)""").findAll(settings).map { it.groupValues[1] }.toList())`, the regex argument preceded by the line comment "The parenthesis follows `include` at once, so an includeBuild(...) is not a match." and `//language=RegExp`. The class KDoc's "the root settings include build-logic alone, name the root project" becomes "the root settings include build-logic alone as a build and test-harness alone as a project, name the root project", the paragraph rewrapped. |

### The module (stage `module`)

| File | Change |
|---|---|
| `test-harness/build.gradle.kts` | New, as in 6.1, in the form its note gives for this stage: with the `Test` tasks' system property `slf4j.provider` and without the launcher line (the `readsRepositoryFiles` region arrives in `conventions`, the logging lines in `corrections`, the final form in `sets`). |
| `test-harness/src/test/resources/logback-test.xml` | New, as in 6.1. |
| `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ProjectWorkspace.kt` | New (6.2). Logs: `info` "created TestKit project {dir}"; `info` "wrote {n} files into {dir}"; `warn` with the exception when `create` or `write` fails; `warn` "could not fully delete the TestKit project {dir}: {message}". |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ProjectWorkspaceComponentTest.kt` | New. |

### Samples and nested builds (stage `samples`), main directory `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`

| File | Change |
|---|---|
| `KotlinText.kt` | New: `kotlinString` (6.3). No logging (pure). |
| `FileRepository.kt` | New (6.3). No logging. |
| `PluginSource.kt` | New (6.3). No logging. |
| `SampleProject.kt` | New (6.3), without `withResolutionReport`. No logging. |
| `NestedBuild.kt` | New (6.2). Logs: `info` "nested build in {dir}: {command}" and "... finished in {n} ms: {command}"; `warn` with the exception when the build throws; `debug` "removed {n} ORG_GRADLE_PROJECT_ variables from the environment". |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/{PluginSource,SampleProject,NestedBuild}ComponentTest.kt` | New. |

### Readers and the key (stage `readers`), same main directory

| File | Change |
|---|---|
| `TestReports.kt`, `ModuleMetadata.kt`, `JarClasses.kt`, `PomFile.kt` | New (6.5). Logs: `debug` "read {n} test class names from {dir}" / "parsed {n} variants from {file}" / "read {n} class entries from {jar}" / "parsed {file}"; `warn` with the exception for a failed read or parse. |
| `ResolutionReport.kt` | New (6.5); `debug`/`warn` as above. |
| `test-harness/src/main/resources/com/spartanlabs/testing/support/build/resolution-report.gradle.kts` | New, the script of 6.5. |
| `ThrowawayPgpKey.kt` | New (6.6). Logs: `debug` "generated a throwaway OpenPGP key (RSA 2048)", never the key or the passphrase; `warn` with the exception when generation fails. |
| `SampleProject.kt` | + `withResolutionReport` (6.3, 6.5): `withFile(ResolutionReport.SCRIPT_FILE, ResolutionReport.script)` and the build script's text plus a line break plus `ResolutionReport.applyStatement(configurations)`; `NoSuchElementException` naming the script when `buildScript` is not a file of the sample. |
| `SampleProjectComponentTest.kt` | + the `withResolutionReport` tests (section 9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/{TestReports,ModuleMetadata,JarClasses,PomFile,ResolutionReport,ThrowawayPgpKey}ComponentTest.kt` | New. |

### The smoke test (stage `smoke`)

| File | Change |
|---|---|
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/PublishedFiles.kt` | New, test support in `com.spartanlabs.testing.support.harness`: `internal fun Path.moduleDirectory(group: String, artifact: String, version: String): Path` (`resolve(group.replace('.', '/'))`, then the artifact, then the version), `internal fun Path.fileNames(): List<String>` (names of the regular files directly in a directory, sorted; an absent directory is an empty list) and `internal fun List<String>.withoutChecksums(): List<String>` (drops names ending `.md5`, `.sha1`, `.sha256`, `.sha512`). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/build/NestedBuildSmokeIntegrationTest.kt` | New (6.8): the six builds and thirteen of the fourteen methods, all but method 12, which stage `sets` adds. |

### The convention samples (stage `conventions`)

| File | Change |
|---|---|
| `test-harness/build.gradle.kts` | + the `readsRepositoryFiles` region (6.9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt` | New (6.9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt` | New (6.9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/BuildLogicSourceComponentTest.kt` | New. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt` | New (6.9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PluginModuleConventionsIntegrationTest.kt` | New (6.9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest.kt` | New (6.9). |

### The wording fixes (stage `wording`)

`build-logic/build.gradle.kts:145` and `PublicationConventionComponentTest.kt:225` (6.11).

### Prose (stage `prose`)

`README.md`, `CHANGELOG.md` (6.12), and `CONTRIBUTING.md`:

- **Commands table:** + the rows `./gradlew integrationTest nonfunctionalTest` ("the sets that start nested builds, in
  `test-harness`; not on `check`; the first run downloads into `build/testkit/home`, needs the network, Maven Central and the
  Gradle Plugin Portal, and takes several minutes", which stage `corrections` gives its measured cost, below) and
  `./gradlew :test-harness:componentTest` ("the harness's own component tests, which `build` also runs").
- **A paragraph under the table:** "A test that starts a nested build runs it on the JVM that runs the test. Gradle starts that
  JVM on the JDK 21 toolchain, so under Gradle it is always a JDK 21. Started from an IDE on another JDK, the nested build fails
  with Gradle's "no matching toolchains" message: run these tests through Gradle, or select a JDK 21 for the IDE's test run."
- **A section `## The test harness`**, after the `build-logic` section and before `## The catalogs`, the harness being
  the next thing a contributor meets after the conventions its tests exercise: `test-harness` is unpublished; its package
  is `com.spartanlabs.testing.support.build`; a module whose tests start nested builds depends on it with
  `testImplementation(project(":test-harness"))` and applies
  `buildframework.nested-build-tests`; a sample's plugins come from `PluginSource.Injected` (the module's own classpath) or
  `PluginSource.Published` (file repositories at a version); the harness holds no expected value, so a test writes the ids,
  task names and versions out; a module whose tests depend on the harness compiles those tests at Kotlin API version 2.4 or
  lower (Gradle's own Kotlin standard library 2.4.0 is on their classpath beside the module's); the harness ships no logging
  backend, so a consumer that wants one adds logback to its own tests and names it with the system property `slf4j.provider`
  (the point stage `corrections` replaces, below).
- **The catalogs section:** `build.versions.toml` "holds what only this repository's build needs and is never published: the
  test harness's libraries and the versionless JUnit entries".
- **The `build-logic` section's test-set paragraph:** corrected where the walkthrough finds a divergence (A10); where it holds,
  unchanged.
- **Commit scopes:** `build` and `docs`, `test-harness` and `build-logic`, and the scopes the other modules add as they arrive.

### Logging and corrections (stage `corrections`)

| File | Change |
|---|---|
| `test-harness/build.gradle.kts` | To its final form (section 6.1): + `testImplementation(buildLibs.junit.platform.launcher)` with its two comment lines, and the logback comment's last three lines; − the block `tasks.withType<Test>().configureEach { ... }` with its comment and the blank line before it (section 6.14). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/LogbackProviderSessionListener.kt` | New (6.14), in the form with no constructor parameter. No logging: it binds slf4j and logs nothing itself. |
| `test-harness/src/test/resources/META-INF/services/org.junit.platform.launcher.LauncherSessionListener` | New (6.14), one line. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/harness/LogbackProviderSessionListenerComponentTest.kt` | New: the three checks of the running test JVM that 6.14 gives as `LogbackProviderSessionListenerGatingTest`, in the package `com.spartanlabs.testing.component.harness`, the class named `LogbackProviderSessionListenerComponentTest` and its KDoc beginning "Component tests -". |
| `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/ModuleMetadata.kt` | `parse`, its KDoc and the helpers as in 6.5: a missing mandatory value fails the parse. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/component/build/ModuleMetadataComponentTest.kt` | + the mandatory-value test and its two helpers, and the class KDoc's last clause (section 9). |
| `README.md` | **Testing:** the sentence on the first run becomes the one section 6.12 gives, the paragraph rewrapped. |
| `CONTRIBUTING.md` | The commands table's cell for `./gradlew integrationTest nonfunctionalTest` and the harness section's logging point, as below. |

`CONTRIBUTING.md`'s cell for `./gradlew integrationTest nonfunctionalTest` becomes:

> the sets that start nested builds, in `test-harness`; not on `check`; the first run downloads about 1 GB into
> `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes two to three minutes on a
> fast connection

and the last point of its section `## The test harness`, "The harness ships no logging backend, so a consumer that wants
one adds logback to its own tests and names it with the system property `slf4j.provider`.", becomes, wrapped as the
section's other points are:

> - The harness ships no logging backend. A module whose tests want logback adds it with `testRuntimeOnly` and names it
>   as `test-harness`'s tests do, with a copy of `LogbackProviderSessionListener`, its `META-INF/services` file and a
>   `testImplementation` of `junit-platform-launcher`: the listener sets the system property `slf4j.provider` only while
>   slf4j binds, before any test runs. Set on a `Test` task, the property also reaches the copies of slf4j in Gradle's
>   test worker and in the Tooling API, which cannot load logback and print an error, and every nested build.

`CHANGELOG.md` is unchanged: its entry names what the module holds, and the listener is test code of the module.

### Test sets and security controls (stage `sets`)

The main directory is `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/`, and test paths are under
`test-harness/src/test/kotlin/com/spartanlabs/testing/`. The rows are in build order, each with the commit of section 11
that holds it; the code of every new and changed test is in section 9.

| File | Change |
|---|---|
| `NestedBuild.kt` | Commit 11. + the parameter `environment: Map<String, String> = System.getenv()`, last on both constructors (a `private val` of the primary one; the secondary one passes it on); the runner's `withEnvironment(scrubbedEnvironment())` becomes `withEnvironment(scrubbedEnvironment(environment))`; the `@param environment` KDoc on both constructors and the class KDoc's paragraph on the environment (6.2). Logs as before. |
| `ProjectWorkspace.kt` | Commit 11. `create` and its KDoc as 6.2 gives them: the projects directory through `Files.createDirectories`, the workspace directory through `Files.createDirectory`, named by `randomSuffix()`; + `randomSuffix`, `SUFFIX_ALPHABET` and `SUFFIX_LENGTH` after `create`; + `import kotlin.random.Random` under `// 3.2 Kotlin` / `// 3.2.1 Standard library`. |
| `component/build/NestedBuildComponentTest.kt` | Commit 11: every `NestedBuild(...)` passes `environment = ENVIRONMENT`, from a new `private companion object`; the runner test is renamed and asserts the given environment scrubbed; + the three runner cases; − `the scrub of the process environment holds no prefixed variable`. Its two other scrub tests stay at its head, and its class KDoc reads "Component tests - [NestedBuild] without starting a build: the environment scrub and its two constants, and the project directory, arguments, TestKit directory, environment and plugin classpath of the runner it configures, over a temporary directory and an environment given by the test.", until commit 13 moves the two tests and gives the class its final form (section 9). |
| `component/build/ProjectWorkspaceComponentTest.kt` | Commit 11: the name pattern `p-sample-[0-9a-z]{8}`; + `create fails with an IOException when the projects directory runs through a regular file`; the class KDoc (section 9). |
| `SampleProject.kt` | Commit 12. + `requireInsideTheBuild` in the companion after `appendIndented`, which `withFile` and `under` call first; `under`'s check of a trailing slash and its `@throws`; + `MODULE_NAME` after `DRIVE_PREFIX`; `multiProject`'s check of the module names, its `@param modules` and its `@throws` (6.3). `withFile`'s KDoc is unchanged. |
| `component/build/SampleProjectComponentTest.kt` | Commit 12: `under refuses a blank directory and a trailing slash` and `multiProject refuses a blank root name, an empty module map and a blank module name` give way to their stricter forms, each followed by its case of the accepted names, and the class KDoc's "the paths, directories and Gradle properties it refuses" becomes "the paths, directories, module names and Gradle properties it refuses" (section 9). |
| `test-harness/build.gradle.kts` | Commit 13: the header comment's sentence on the sets; `declare` of the five sets; `testRuntimeOnly(libs.logback.classic)` becomes `testImplementation(libs.logback.classic)`, its comment ending "every nested build. On the compile classpath as well: the listener's component test binds to a logback context of its own."; + the region "the repository files the gating tests read". Commit 14: the comment's last sentence becomes the one 6.1 gives; + the region "the planted project-property variable". |
| `deterministic/build/{KotlinText,FileRepository,PluginSource,SampleProject,NestedBuild,ThrowawayPgpKey,ResolutionReport,ModuleMetadata,PomFile}DeterministicTest.kt` | Commit 13. New: the moved tests and the new cases of section 9. |
| `component/build/PluginSourceComponentTest.kt`, `component/build/SampleProjectComponentTest.kt` | Commit 13. Deleted: their tests are in the deterministic set. |
| `component/build/{NestedBuild,ThrowawayPgpKey,ResolutionReport}ComponentTest.kt` | Commit 13. − the tests that move to the deterministic set; `NestedBuildComponentTest` in its final form, `ResolutionReportComponentTest`'s KDoc and imports (section 9). |
| `component/build/ModuleMetadataComponentTest.kt` | Commit 13. + `a field that is not an array and an element that is not an object give no entry`, last; the class KDoc (section 9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/LogbackProviderSessionListener.kt` | Commit 13. As 6.14 gives it: the internal constructor taking the properties and the bind, the public one `ServiceLoader` uses, `bindLogback`, and `withProperties` in place of `withSystemProperties`. No logging. |
| `component/harness/LogbackProviderSessionListenerComponentTest.kt` | Commit 13. Rewritten: the three cases of the bind on properties of the test's own (6.14). |
| `gating/harness/LogbackProviderSessionListenerGatingTest.kt` | Commit 13. New: the three checks of the running test JVM that were the listener's component test (6.14). |
| `gating/build/BuildSupportGatingTest.kt`, `gating/harness/TestSetsGatingTest.kt` | Commit 13. New (section 9). |
| `nonfunctional/build/{NestedBuild,ThrowawayPgpKey,PomFile,TestReports,SampleProject}NonFunctionalTest.kt` | Commit 14. New (section 9). |
| `integration/build/NestedBuildSmokeIntegrationTest.kt` | Commit 15. + method 12, `buildAndFail on a passing build throws TestKit's UnexpectedBuildSuccess`, after method 11, with its import; the class KDoc's sentence (6.8). |
| `README.md` | Commit 16. **Building:** the sentence after `./gradlew build` becomes the one 6.12 gives, the paragraph rewrapped. |
| `CONTRIBUTING.md` | Commit 16. The commands table's last row, `./gradlew :test-harness:componentTest`, becomes the command `./gradlew :test-harness:test` with the text "the harness's own gating, component and deterministic tests, which `build` also runs". |
| `CHANGELOG.md` | Commit 16. The `test-harness` bullet's text from "its component tests" to "a smoke test" becomes the one 6.12 gives, wrapped as the entry's other lines are. |

### Seams and coverage (stage `coverage`)

The main directory and the test paths are those of stage `sets`. The rows are in build order, each with the commit of
section 11 that holds it; the code of every new and changed test is in section 9.

| File | Change |
|---|---|
| `ProjectWorkspace.kt` | Commit 17. `create` takes `random: Random = Random.Default`, last, and `randomSuffix(random)` draws from it; `close()` deletes through the internal `close(delete)`, which reads entries without following links (`deleteTree`), each entry with `deleteEntry`, which takes the read-only mark off one Windows refuses to delete and tries again; `write`'s `@return` names the `InvalidPathException`; + the imports of `AccessDeniedException` and `LinkOption` (`java.nio.file`) and of `BasicFileAttributes` (`java.nio.file.attribute`) (6.2). Logs as before. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/harness/HarnessLogs.kt` | Commit 17. New: `recordingHarnessLogs`, `ILoggingEvent.text()` and `levelsAndMessages()` (6.7). |
| `component/harness/HarnessLogsComponentTest.kt` | Commit 17. New (section 9). |
| `nonfunctional/build/ThrowawayPgpKeyNonFunctionalTest.kt` | Commit 17: − the private recorder, its logback and slf4j imports and the inline text of an event, + the imports of `recordingHarnessLogs` and `text`. Commit 19: + the two cases of section 9 and the class KDoc. |
| `component/build/ProjectWorkspaceComponentTest.kt` | Commit 17. Every `create` takes the field `random`; + the cases of section 9 and the class KDoc. |
| `component/build/{NestedBuild,ResolutionReport,TestReports}ComponentTest.kt`, `component/buildlogic/BuildLogicSourceComponentTest.kt`, `gating/build/BuildSupportGatingTest.kt` | Commit 17. The field `private val random = Random(0)`, passed to every `ProjectWorkspace.create` as its last argument, with `import kotlin.random.Random` under `// 3.2 Kotlin` / `// 3.2.1 Standard library` (section 9). |
| `test-harness/build.gradle.kts` | Commit 17: the logback comment's last sentence (6.1). Commit 23: the gating region's comment and its `inputs.dir` of the set folders, empty folders counted (6.1). Commit 24: the planted region's name, comment and second variable. |
| `nonfunctional/build/ProjectWorkspaceNonFunctionalTest.kt` | Commit 17. New (section 9). |
| `FileRepository.kt` | Commit 18. The primary constructor takes `url: URI`, + the secondary constructor that takes the directory, `mavenStatement()` writes `url`, the KDoc and `import java.net.URI` (6.3). |
| `deterministic/build/{FileRepository,PluginSource,SampleProject}DeterministicTest.kt` | Commit 18: the repositories take literal URIs and the expected texts are written out; − the fixed path and its comment; + the escape and name cases of section 9. Commit 20 (`SampleProjectDeterministicTest`): + the module names refused, `buildSrc` in any case among them, and the device cases. Commit 21 (`SampleProjectDeterministicTest`): + the empty report list case. |
| `gating/build/BuildSupportGatingTest.kt` | Commit 18: the repository's literal URI. Commit 19: the key's time and random source. Commit 22: the zip entry's local time and the class KDoc (section 9). |
| `component/build/FileRepositoryComponentTest.kt` | Commit 18. New (section 9). |
| `ThrowawayPgpKey.kt` | Commit 19. `generate` takes `creationTime` and `random`, dates the key and its self-certification and draws every random value from them, with the KDoc, the comment and the three imports (6.6). |
| `component/build/ThrowawayPgpKeyComponentTest.kt`, `deterministic/build/ThrowawayPgpKeyDeterministicTest.kt` | Commit 19. Every key from a fixed time and a seeded source; + the cases of section 9; the class KDocs. |
| `SampleProject.kt` | Commit 20: + `DEVICE_NAME`; `requireInsideTheBuild` refuses a device name; `MODULE_NAME` refuses a trailing dot; + `BUILD_LOGIC_DIRECTORY`, a module name `multiProject` refuses in any case; `multiProject` checks each module's name as a path too; the KDoc of `withFile`, `under` and `multiProject` (6.3). Commit 21: `withResolutionReport`'s `@param configurations` and `@throws IllegalArgumentException` (6.5). |
| `NestedBuild.kt` | Commit 21. The runner calls `withDebug(false)`, and its KDoc says so (6.2 gives the function). |
| `ResolutionReport.kt` | Commit 21. `applyStatement` refuses an empty list, with its KDoc (6.5). |
| `ModuleMetadata.kt`, `TestReports.kt` | Commit 21. KDoc only: an unquoted literal's value, and a `<testcase>` without a `classname` (6.5). |
| `component/build/NestedBuildComponentTest.kt`, `deterministic/build/{NestedBuild,ResolutionReport}DeterministicTest.kt` | Commit 21. + the cases of section 9: the scrub's log and the published source's environment and debug flag, the scrub's prefix cases, and the empty list of the report's statements; the class KDocs. |
| `component/build/{ResolutionReport,ModuleMetadata,TestReports,PomFile,JarClasses}ComponentTest.kt`, `deterministic/build/{ModuleMetadata,ResolutionReport,SampleProject}DeterministicTest.kt`, `nonfunctional/build/TestReportsNonFunctionalTest.kt`, `integration/buildlogic/PluginModuleConventionsIntegrationTest.kt` | Commit 22. + the cases of section 9 (6.9 for the convention sample): the readers' branches, text forms and logs, a variant's text, the Gradle properties a multi-project sample is given, the order of a sample's files and the message for a named build script it lacks; the class KDocs; − the unused `import kotlin.test.assertTrue` of `TestReportsComponentTest.kt`. |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/BuildLogicSource.kt` | Commit 23. KDoc only: `REPOSITORY_PROPERTY` names the four tasks that set it (6.9). |
| `test-harness/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ConventionSamples.kt` | Commit 23. `GREETER_INTEGRATION_TEST` and its comment give way to `nestedBuildTest(set, className)`, which writes the integration and nonfunctional classes with `theNestedBuildPropertiesAreSet`, asserting the endings of the home and of the projects directory; `greeterTest` stays for the component class (6.9, in full). |
| `integration/buildlogic/KotlinModuleConventionsIntegrationTest.kt` | Commit 23. The first method's comment (6.9, which gives the class in full). |
| `deterministic/harness/PublishedFilesDeterministicTest.kt`, `component/harness/PublishedFilesComponentTest.kt`, `deterministic/buildlogic/ConventionSamplesDeterministicTest.kt` | Commit 23. New (section 9). |
| `component/harness/LogbackProviderSessionListenerComponentTest.kt`, `component/buildlogic/BuildLogicSourceComponentTest.kt` | Commit 23. + the cases of 6.14 and section 9; the class KDocs. |
| `nonfunctional/build/NestedBuildNonFunctionalTest.kt` | Commit 24. Rewritten as section 9 gives it. |
| `nonfunctional/build/SampleProjectNonFunctionalTest.kt` | Commit 24. + the two cases of a repository declared in a project; the class KDoc. |
| `nonfunctional/build/{PluginSource,ResolutionReport}NonFunctionalTest.kt` | Commit 24. New (section 9). |
| `integration/build/NestedBuildSmokeIntegrationTest.kt` | Commit 25. In full in 6.8's "What stage `coverage` adds". |
| `CHANGELOG.md` | Commit 26. The `test-harness` bullet's list of controls becomes the one 6.12 gives, rewrapped. |

## 8. Documentation impact

- **Level 1.** KDoc on every public declaration of the harness (R-11): what it does and guarantees, `@param`, `@return`,
  `@throws`, nullability and immutability; I/O declarations (`ProjectWorkspace`, `NestedBuild`, the readers,
  `ThrowawayPgpKey`) state their side effects, the thread they block, and the file formats the readers parse (the JUnit
  report XML, `.module` JSON, POM, the report's tab-separated lines). Every `internal` top-level declaration
  (`kotlinString`, `BuildLogicSource`, `ConventionSamples`, the `PublishedFiles` helpers, the recorder of the harness's
  log) carries KDoc too, and so does `LogbackProviderSessionListener`, whose class KDoc gives why the provider is named
  from the launcher session and not on the `Test` tasks. Line comments carry the reasons that are not obvious: the API
  version 2.4 (above the line), the launcher dependency and how logback is named (in the build script), the environment
  scrub, the short labels, `options.release = 17`, the placeholders, the one read through TestKit's internal class in
  `NestedBuildComponentTest`, the random suffix of a workspace's name, the containment check and the pattern of a
  module's name (6.2, 6.3), and the two regions of the build script for the gating tests and the planted variables
  (6.1); stage `coverage` adds the deletion that follows no link and its second try at a read-only entry (6.2), the
  names Windows keeps for devices, the stricter pattern of a module's name and the directory Gradle keeps for the build
  logic (6.3), the empty set folders the gating tests' input counts (6.1), the subpackets that date a key's
  self-certification (6.6), the smoke test's key digest, the line breaks its build reads the key with, the module names
  of its multi-project sample, that sample's two other modules and its single run (6.8), the nested-build properties the
  convention sample's classes check (6.9), and the state the recorder's component test gives the logger and checks
  (section 9), each with its text in the section named, and removes the line comment of the deterministic tests' fixed
  path with the path. Code embedded in strings carries `//language=kotlin`, `//language=Properties` and `//language=XML`
  hints. No comment narrates how the design was reached. Each test class carries a class KDoc that begins with its set,
  as `build-logic`'s do: "Gating tests -", "Component tests -", "Deterministic tests -", "Integration tests -" or
  "Non-functional tests -".
- **Level 2.** None: `test-harness` is unpublished, is not a member of the Dokka aggregate and is in no API reference. The KDoc is
  still complete, for the module that depends on it.
- **Level 3.** `README.md` (the Building sentences, which name the three sets `./gradlew build` runs, and the **Testing**
  section, with the first run's measured cost), `CHANGELOG.md` (the entry names the module's sets and its security
  tests), `CONTRIBUTING.md` (6.12 and section 7, with how a consumer's tests name logback and the command that runs the
  harness's own sets). R-135 requires the README and CHANGELOG update: this change adds a module and a build step to what
  lands on `main`. This plan and the unit's `consequences.md` (R-138) sit in the issue folder and are committed with the work; the
  as-built record is written when the work ends.
- **Level 4.** None edited by hand: the state boards pick the new module up from the board tooling.
- **Moves with the change:** the two `build-logic` wording fixes; the comment block of `build.versions.toml`; the class KDocs of
  `CatalogsGatingTest` and `RootBuildFilesGatingTest`.

## 9. Test plan

Tests follow R-12 and run on JUnit 5 (R-1162). Each test is in the set whose definition it meets, and the component
tests work on the test's own temporary directories and mock nothing (section 6.7). The two property-name constants are
pinned twice: by the component tests, with the literals written out, and by the sample's own tests, which read the same
literals from inside a nested build. Packages mirror what is tested (R-12); support code is in `support` packages;
assertions are `kotlin.test`, the JUnit annotation is imported as `JUnitTest`, and each file's imports are grouped in
R-137's regions, as the classes below show. Paths are under `test-harness/src/test/kotlin/com/spartanlabs/testing/`
unless they start with `build-logic/`. What stage `sets` writes is marked with it, and with its commit of section 11.
What stage `coverage` writes closes each set, in a paragraph that names the stage, with its commits.

The table of each set gives its classes as the last stage leaves them, with the number of their tests. The module's sets
hold, in all:

| Set | Classes | Tests | Task |
|---|---|---|---|
| gating | 3 | 16 | `gatingTest`, and `test` |
| component | 13 | 127 | `componentTest`, and `test` |
| deterministic | 11 | 91 | `deterministicTest`, and `test` |
| integration | 3 | 31 | `integrationTest` |
| nonfunctional | 9 | 27 | `nonfunctionalTest` |
| **all** | **39** | **292** |  |

`./gradlew :test-harness:test` runs the first three, 234 tests in 27 classes. `build-logic`'s tests stay 101 in 14
classes, all run by `./gradlew :build-logic:test`: 34 gating tests in 6, 57 component tests in 6 and 10 deterministic
tests in 2.

### Gating set

Run by `./gradlew :test-harness:gatingTest`, and by `test` and `build`. Stage `sets`, commit 13.

| Class | Tests | Asserts |
|---|---|---|
| `gating/build/BuildSupportGatingTest` | 12 | One check of each part of the harness, over the test's own temporary directory and starting no build: `kotlinString` quotes and escapes; a file repository renders its `maven` statement; both plugin sources request a plugin; a single-project sample holds its three files; a workspace writes a sample and deletes itself; a nested build's runner has the workspace directory and the arguments; a throwaway key is an armoured block with a one-line property form; and each of the five readers reads the smallest file it parses. |
| `gating/harness/TestSetsGatingTest` | 1 | The folders of the module's test sources under `com/spartanlabs/testing`, `support` aside, are the five sets, exactly the sets the build script declares. |
| `gating/harness/LogbackProviderSessionListenerGatingTest` | 3 | In full in section 6.14: the listener is registered for the JUnit Platform launcher, slf4j is bound to logback, and neither property the listener sets is left set. |

**`gating/build/BuildSupportGatingTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.build.kotlinString
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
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
 * Gating tests - one check of each part of the harness, over a temporary directory and starting no build: the Kotlin
 * quoting, a file repository's statement, the plugin requests of both plugin sources, a single-project sample's files, a
 * workspace that writes a sample and closes, a nested build's runner, a throwaway key and its property form, and the
 * five readers, each on the smallest file it parses.
 */
class BuildSupportGatingTest {

    @TempDir lateinit var projects: Path

    private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("gate", projects.toString()).getOrThrow()

    @JUnitTest
    fun `kotlinString quotes and escapes a text`() {
        assertEquals("\"a\\\"b\\\$c\"", kotlinString("a\"b\$c"))
    }

    @JUnitTest
    fun `a file repository renders its maven statement`() {
        assertEquals(
            "maven { name = \"local\"; url = uri(\"${projects.toUri()}\") }",
            FileRepository("local", projects, setOf("g")).mavenStatement(),
        )
    }

    @JUnitTest
    fun `the injected source requests a plugin by its id and the published one at its version`() {
        val published = PluginSource.Published(listOf(FileRepository("local", projects, setOf("g"))), "1.0")

        assertEquals("id(\"a.b\")", PluginSource.Injected.pluginRequest("a.b"))
        assertEquals("id(\"a.b\") version \"1.0\"", published.pluginRequest("a.b"))
    }

    @JUnitTest
    fun `a single-project sample holds its settings, build script and Gradle properties`() {
        assertEquals(
            setOf("settings.gradle.kts", "build.gradle.kts", "gradle.properties"),
            SampleProject.singleProject(PluginSource.Injected, "sample", "").files.keys,
        )
    }

    @JUnitTest
    fun `a workspace writes a sample and closes`() {
        val workspace = workspace()

        workspace.write(SampleProject.EMPTY.withFile("a.txt", "text")).getOrThrow()
        assertEquals("text", Files.readString(workspace.resolve("a.txt")))

        workspace.close()
        assertFalse(Files.exists(workspace.dir))
    }

    @JUnitTest
    fun `a nested build's runner has the workspace directory and the arguments`() {
        workspace().use { workspace ->
            val runner = NestedBuild(
                workspace,
                injectPluginClasspath = false,
                testKitDirectory = null,
                environment = mapOf("PATH" to "path"),
            ).runner("help")

            assertEquals(workspace.dir.toFile(), runner.projectDir)
            assertEquals(listOf("help"), runner.arguments)
        }
    }

    @JUnitTest
    fun `a throwaway key is an armoured block that becomes a one-line property value`() {
        val key = ThrowawayPgpKey.generate("gate").getOrThrow()

        assertTrue(key.startsWith("-----BEGIN PGP PRIVATE KEY BLOCK-----"), key.lineSequence().first())
        assertFalse('\n' in ThrowawayPgpKey.asPropertyValue(key))
    }

    @JUnitTest
    fun `module metadata parses a variant's JVM version`() {
        val file = Files.writeString(
            projects.resolve("sample.module"),
            //language=JSON
            """{ "variants": [{ "name": "apiElements", "attributes": { "org.gradle.jvm.version": 17 } }] }""",
        )

        assertEquals(17, ModuleMetadata.parse(file).getOrThrow().jvmVersion("apiElements").getOrThrow())
    }

    @JUnitTest
    fun `a POM's text and dependencies are read`() {
        val file = Files.writeString(
            projects.resolve("sample.pom"),
            //language=XML
            "<project><name>sample</name><dependencies><dependency><groupId>g</groupId><artifactId>a</artifactId>" +
                "<version>1.0</version></dependency></dependencies></project>",
        )
        val pom = PomFile.parse(file).getOrThrow()

        assertEquals("sample", pom.text("name"))
        assertEquals(listOf("g:a:1.0"), pom.dependencies().map { "${it.groupId}:${it.artifactId}:${it.version}" })
    }

    @JUnitTest
    fun `test reports give their class names`() {
        Files.writeString(
            projects.resolve("TEST-x.xml"),
            //language=XML
            """<testsuite><testcase classname="a.B" name="t"/></testsuite>""",
        )

        assertEquals(setOf("a.B"), TestReports.resultClasses(projects).getOrThrow())
    }

    @JUnitTest
    fun `a jar's class entry gives its major version`() {
        val jar = projects.resolve("sample.jar")
        ZipOutputStream(Files.newOutputStream(jar)).use { zip ->
            zip.putNextEntry(ZipEntry("a/B.class"))
            zip.write(byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, 0, 65))
            zip.closeEntry()
        }

        assertEquals(mapOf("a/B.class" to 65), JarClasses.majors(jar).getOrThrow())
    }

    @JUnitTest
    fun `a resolution report is read from the workspace`() {
        workspace().use { workspace ->
            workspace.write(
                SampleProject.EMPTY.withFile(
                    "build/reports/resolution/compileClasspath.tsv",
                    "variant\tmodule\tg:m:1.0\tapiElements\t\tk=v\nfile\tm-1.0.jar\n",
                ),
            ).getOrThrow()

            val report = ResolutionReport.read(workspace, "", "compileClasspath").getOrThrow()

            assertEquals(listOf("g:m:1.0"), report.variants.map { it.module })
            assertEquals(listOf("m-1.0.jar"), report.files)
        }
    }
}
```

`kotlinString` and `FileRepository.mavenStatement` are `internal`; the module's test sources see them.

**`gating/harness/TestSetsGatingTest.kt`**, in full; `gatingTest` and `test` give it the repository directory and have
the build script as an input (section 6.1):

```kotlin
package com.spartanlabs.testing.gating.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the module's test sets: the folders of its test sources under `com/spartanlabs/testing`, `support`
 * aside, are the five sets, exactly the sets its build script declares, so no test sits in a set that no task of the
 * module runs.
 */
class TestSetsGatingTest {

    @JUnitTest
    fun `the set folders under testing are exactly the sets the build script declares`() {
        val repository = File(
            checkNotNull(System.getProperty(BuildLogicSource.REPOSITORY_PROPERTY)) {
                "System property buildframework.repository.dir is not set; run through the gatingTest or test task of " +
                    "test-harness"
            },
        )
        val folders = repository.resolve("test-harness/src/test/kotlin/com/spartanlabs/testing").listFiles().orEmpty()
            .filter { it.isDirectory && it.name != "support" }
            .map { it.name }
            .sorted()
        val declarations = repository.resolve("test-harness/build.gradle.kts").readText()
            .substringAfter("testSets {")
            .substringBefore("}")
        val declared = Regex("""TestSet\.([A-Z0-9]+)""").findAll(declarations)
            .map { it.groupValues[1].lowercase() }
            .sorted()
            .toList()

        assertEquals(listOf("component", "deterministic", "gating", "integration", "nonfunctional"), folders)
        assertEquals(folders, declared)
    }
}
```

**Stage `coverage`** (commits 17, 18, 19 and 22) gives `BuildSupportGatingTest` every input from outside the test, so
it reads no clock and draws from no random source it did not seed: the field `random`, after the `@TempDir` field,
passed to the workspace it creates (commit 17); the repository's literal URL and the statement it expects (commit 18);
the key's creation time and seeded random source, with the companion's `CREATED` (commit 19); and the zip entry's local
time and the class KDoc (commit 22), each with its imports. The class, in full, as stage `coverage` leaves it:

```kotlin
package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.TestReports
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.build.kotlinString
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.nio.file.Files
import java.nio.file.Path
import java.security.SecureRandom
import java.time.Instant
import java.time.LocalDateTime
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.random.Random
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
 * Gating tests - one check of each part of the harness, over a temporary directory, starting no build and with every
 * input from outside the test given by the test: the Kotlin quoting, a file repository's statement, the plugin requests
 * of both plugin sources, a single-project sample's files, a workspace that writes a sample and closes, a nested
 * build's runner, a throwaway key and its property form, and the five readers, each on the smallest file it parses.
 */
class BuildSupportGatingTest {

    @TempDir lateinit var projects: Path

    private val random = Random(0)

    private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("gate", projects.toString(), random).getOrThrow()

    @JUnitTest
    fun `kotlinString quotes and escapes a text`() {
        assertEquals("\"a\\\"b\\\$c\"", kotlinString("a\"b\$c"))
    }

    @JUnitTest
    fun `a file repository renders its maven statement`() {
        assertEquals(
            "maven { name = \"local\"; url = uri(\"file:///gate/repository/\") }",
            FileRepository("local", URI("file:///gate/repository/"), setOf("g")).mavenStatement(),
        )
    }

    @JUnitTest
    fun `the injected source requests a plugin by its id and the published one at its version`() {
        val published = PluginSource.Published(listOf(FileRepository("local", URI("file:///gate/repository/"), setOf("g"))), "1.0")

        assertEquals("id(\"a.b\")", PluginSource.Injected.pluginRequest("a.b"))
        assertEquals("id(\"a.b\") version \"1.0\"", published.pluginRequest("a.b"))
    }

    @JUnitTest
    fun `a single-project sample holds its settings, build script and Gradle properties`() {
        assertEquals(
            setOf("settings.gradle.kts", "build.gradle.kts", "gradle.properties"),
            SampleProject.singleProject(PluginSource.Injected, "sample", "").files.keys,
        )
    }

    @JUnitTest
    fun `a workspace writes a sample and closes`() {
        val workspace = workspace()

        workspace.write(SampleProject.EMPTY.withFile("a.txt", "text")).getOrThrow()
        assertEquals("text", Files.readString(workspace.resolve("a.txt")))

        workspace.close()
        assertFalse(Files.exists(workspace.dir))
    }

    @JUnitTest
    fun `a nested build's runner has the workspace directory and the arguments`() {
        workspace().use { workspace ->
            val runner = NestedBuild(
                workspace,
                injectPluginClasspath = false,
                testKitDirectory = null,
                environment = mapOf("PATH" to "path"),
            ).runner("help")

            assertEquals(workspace.dir.toFile(), runner.projectDir)
            assertEquals(listOf("help"), runner.arguments)
        }
    }

    @JUnitTest
    fun `a throwaway key is an armoured block that becomes a one-line property value`() {
        val key = ThrowawayPgpKey.generate("gate", CREATED, SecureRandom.getInstance("SHA1PRNG").apply { setSeed(byteArrayOf(1)) })
            .getOrThrow()

        assertTrue(key.startsWith("-----BEGIN PGP PRIVATE KEY BLOCK-----"), key.lineSequence().first())
        assertFalse('\n' in ThrowawayPgpKey.asPropertyValue(key))
    }

    @JUnitTest
    fun `module metadata parses a variant's JVM version`() {
        val file = Files.writeString(
            projects.resolve("sample.module"),
            //language=JSON
            """{ "variants": [{ "name": "apiElements", "attributes": { "org.gradle.jvm.version": 17 } }] }""",
        )

        assertEquals(17, ModuleMetadata.parse(file).getOrThrow().jvmVersion("apiElements").getOrThrow())
    }

    @JUnitTest
    fun `a POM's text and dependencies are read`() {
        val file = Files.writeString(
            projects.resolve("sample.pom"),
            //language=XML
            "<project><name>sample</name><dependencies><dependency><groupId>g</groupId><artifactId>a</artifactId>" +
                "<version>1.0</version></dependency></dependencies></project>",
        )
        val pom = PomFile.parse(file).getOrThrow()

        assertEquals("sample", pom.text("name"))
        assertEquals(listOf("g:a:1.0"), pom.dependencies().map { "${it.groupId}:${it.artifactId}:${it.version}" })
    }

    @JUnitTest
    fun `test reports give their class names`() {
        Files.writeString(
            projects.resolve("TEST-x.xml"),
            //language=XML
            """<testsuite><testcase classname="a.B" name="t"/></testsuite>""",
        )

        assertEquals(setOf("a.B"), TestReports.resultClasses(projects).getOrThrow())
    }

    @JUnitTest
    fun `a jar's class entry gives its major version`() {
        val jar = projects.resolve("sample.jar")
        ZipOutputStream(Files.newOutputStream(jar)).use { zip ->
            zip.putNextEntry(ZipEntry("a/B.class").apply { timeLocal = LocalDateTime.of(2000, 1, 1, 0, 0) })
            zip.write(byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, 0, 65))
            zip.closeEntry()
        }

        assertEquals(mapOf("a/B.class" to 65), JarClasses.majors(jar).getOrThrow())
    }

    @JUnitTest
    fun `a resolution report is read from the workspace`() {
        workspace().use { workspace ->
            workspace.write(
                SampleProject.EMPTY.withFile(
                    "build/reports/resolution/compileClasspath.tsv",
                    "variant\tmodule\tg:m:1.0\tapiElements\t\tk=v\nfile\tm-1.0.jar\n",
                ),
            ).getOrThrow()

            val report = ResolutionReport.read(workspace, "", "compileClasspath").getOrThrow()

            assertEquals(listOf("g:m:1.0"), report.variants.map { it.module })
            assertEquals(listOf("m-1.0.jar"), report.files)
        }
    }

    private companion object {
        val CREATED: Instant = Instant.parse("2026-01-01T00:00:00Z")
    }
}
```

### Component set

Run by `./gradlew :test-harness:componentTest`, and by `test` and `build`. No test starts a build.

Every class but `ThrowawayPgpKeyComponentTest`, `HarnessLogsComponentTest` and
`LogbackProviderSessionListenerComponentTest`, which write no file, uses `@TempDir`.

| Class | Tests | Asserts |
|---|---|---|
| `component/build/ProjectWorkspaceComponentTest` | 22 | `create` makes a directory named `p-<label>-` and eight base-36 characters under the given projects directory, the same name on every run from the same label and seed; two creates give two directories; a name in use is a `FileAlreadyExistsException` and leaves the first workspace as it was; a missing projects directory is created; with a `null` projects directory `create` fails with an `IllegalStateException` whose message names `buildframework.testkit.projects`, and with one that runs through a regular file with an `IOException`; a label that is blank or holds any character but a letter of `A-Z` or `a-z`, a digit or a hyphen throws `IllegalArgumentException`, before the projects directory is read, and creates nothing; `PROJECTS_PROPERTY` is `buildframework.testkit.projects`. `write` writes every file with its parent directories, in UTF-8, replaces an existing file's text, a longer one whole, and leaves a file the sample does not hold; it fails when a file's parent path runs through a regular file and with an `InvalidPathException` on a name the file system refuses, and keeps the files written before. `resolve` returns a path under `dir` for a file that does not exist and creates nothing. `close` deletes the directory with its contents, a read-only file in a sub-directory among them, leaves the projects directory and the other workspaces, deletes the rest and logs a warning when a file cannot be deleted, and does no harm a second time. `create` and `write` log what they did, and a failure with its exception. |
| `component/build/NestedBuildComponentTest` | 9 | The two constants equal `buildframework.testkit.home` and `ORG_GRADLE_PROJECT_`. `runner("a", "b")` on a workspace, with an environment the test gives, has the workspace directory as project directory, the arguments `["a", "b"]`, the given TestKit directory (read through TestKit's internal `DefaultGradleRunner`, section 6.7), the given environment without its `ORG_GRADLE_PROJECT_*` variable, and debug off; given no TestKit directory, the runner has TestKit's default; without injection its plugin classpath is empty; injecting without plugin-under-test metadata throws TestKit's `InvalidPluginMetadataException` naming the metadata file, and so does the constructor taking `PluginSource.Injected`; a `projectDir` under the workspace is used; the constructor taking `PluginSource.Published` builds a runner without injecting, with the environment scrubbed and debug off. The scrub logs how many variables it removed and none of their names or values. No build is started, and no test reads the process environment. |
| `component/build/TestReportsComponentTest` | 11 | The class names of two `TEST-*.xml` files are the union, each once; a file not named `TEST-*.xml` and a subdirectory are ignored; the file name and `<testsuite name>` are not relied on; a `<testcase>` without a `classname` gives the empty name; an absent directory and an empty directory are `success(emptySet())`; the workspace overload reads `build/test-results/<task>` and, with a `projectDir`, `<projectDir>/build/test-results/<task>`; a report with a DOCTYPE and a malformed report fail with the parser's `SAXException`, a malformed one through the workspace overload too. Reading logs the count, and a failure with its exception. |
| `component/build/ModuleMetadataComponentTest` | 23 | A `.module` text written in the test parses: variants in file order; attributes keep their types (a string, a boolean, `17` as `Int`, `3000000000` as `Long`, `1.5` as `Double`, `null` as `null`), a quoted value is a string whatever it holds, and an object, an array or an unquoted literal of no other type is its text; attributes that are not an object read as none; capabilities are `group:name:version`; dependencies and dependency constraints read `requires` and `strictly` (absent is `null`), and a version that is not an object or a version text that is not a value reads as none; `files` are the `name`s; a variant that declares nothing has empty lists. `variant("apiElements")` succeeds and `variant("nope")` fails with a `NoSuchElementException`; `jvmVersion("apiElements")` is 17, a decimal or a wide number is converted with `toInt`, and it fails with a `NoSuchElementException` for an absent variant, for one without the attribute and for a quoted value; `JVM_VERSION_ATTRIBUTE` is `org.gradle.jvm.version`; `variantAttributes` maps names to attributes. A missing file, malformed JSON, an array root, a `variants` that is missing or no array, and a variant that is no object or has no `name` are `Result.failure`; an entry without a value the specification makes mandatory (absent, JSON `null` or an object) is `Result.failure(IllegalArgumentException)` whose message starts with the entry and ends with the key, for a variant's `name`, a capability's `group`, `name` and `version`, a dependency's `group` and `module`, a dependency constraint's `module` and a file's `name`; a field that is not an array and an element that is not an object give no entry. Parsing logs the variant count, and a failure with its exception. |
| `component/build/JarClassesComponentTest` | 7 | A jar built in the test, its entries dated 2000-01-01, with class entries whose header bytes 6 and 7 encode 65 and 61, a `META-INF/versions/21/...` class, a resource and a directory entry: `majors` maps each class entry (the versioned one included) to its major, in entry order, and skips the rest, and reads both bytes (321); `entries` lists every non-directory entry in order. A class entry shorter than eight bytes fails with an `IllegalStateException` that names it; a file that is not a zip and a missing file are `Result.failure` from both. Reading logs the counts, and a failure with its exception. |
| `component/build/PomFileComponentTest` | 12 | `text("licenses/license/name")` and `text("scm/url")` return the trimmed text of the first element at the path; an absent path is `null`; `dependencies()` lists groupId, artifactId, version, scope and optional in order, every field trimmed and optional true for a trimmed `true`, reads an absent groupId or artifactId as the empty text, is empty without a `dependencies` element, and reads the project's own list, not its dependency management's or a plugin's; a metadata-style root is read by path too; a DOCTYPE, malformed XML and a missing file are `Result.failure`. Parsing logs the file, and a failure with its exception. |
| `component/build/ResolutionReportComponentTest` | 10 | A report written in the test parses variants (source, module, name, capabilities split on `;`, an empty capabilities field, attributes split on `;` with `=` in a value kept) and files; an attribute without a value reads as the empty text, an empty attributes field as none, and a tab in the attributes field stays in the value; a report of a project at the workspace's root is read with an empty project directory; blank lines are skipped. A missing file, an unknown line kind and a short `variant` or `file` line fail with an `IllegalStateException`, and a report that is not UTF-8 with the read's `IOException`. Reading logs the counts, and a failure with its exception. |
| `component/build/ThrowawayPgpKeyComponentTest` | 9 | `generate("passphrase")`, at a fixed time and from a seeded `SHA1PRNG`, succeeds with one armoured block that starts `-----BEGIN PGP PRIVATE KEY BLOCK-----`. Read back with BouncyCastle (`PGPSecretKeyRing`, `JcePBESecretKeyDecryptorBuilder`), the secret key is encrypted with AES-256 and opens with the passphrase and with no other; it is RSA with 2048 bits and the user id `throwaway <throwaway@example.invalid>`, which carries a positive self-certification hashed with SHA-256 that verifies; the key and the certification are dated the time given. The same time and seed give the same key, and another seed another. A passphrase that cannot be encoded is a `PGPException` with an `IllegalStateException` as its cause. Generating logs one line, and a failure with its exception. `asPropertyValue` of a generated key holds no CR or LF and unescapes to the armour with LF line breaks. |
| `component/build/FileRepositoryComponentTest` | 3 | The constructor taking a directory, given an absolute one: an existing directory gives its `file:` URI with a trailing slash and one that does not exist without; the statement of a repository made from a directory holds no backslash. |
| `component/buildlogic/BuildLogicSourceComponentTest` | 7 | Over a fake repository directory, `copyInto` copies the two `build-logic` files, `src/main` and the two catalogs into the workspace and nothing else; a second call replaces the files; no repository directory is a failure that names `buildframework.repository.dir`, the constant's value; a repository without `src/main` fails, and one without a file copied one by one fails with a `NoSuchFileException`. Copying logs the count, and a failure with its exception. |
| `component/harness/LogbackProviderSessionListenerComponentTest` | 6 | The bind sets the provider and the verbosity and leaves neither set, after one that throws too; a property that held a value holds it again after the bind and after one that fails; a bind to another provider fails naming it; the session's opening runs the bind. |
| `component/harness/PublishedFilesComponentTest` | 2 | `fileNames` lists the regular files directly in a directory, sorted, and is empty for a path that is not a directory. |
| `component/harness/HarnessLogsComponentTest` | 6 | `recordingHarnessLogs` returns its block's value and the events of every level in the order they were logged, and the recorded logger takes every level and passes no event on while the block runs; `text()` is the message alone for an event without a throwable and, for one with a throwable, the message followed by the stack trace: the exception's class and message, a frame of the test, and the cause; the recorded logger has its level, additivity and appenders back after a block that returns and after one that throws. |

Stage `samples` wrote `PluginSourceComponentTest` and `SampleProjectComponentTest` into `component/build/`; stage `sets`
moves their tests into the deterministic set and deletes both files (commit 13).

What stage `corrections` adds to `ModuleMetadataComponentTest`: the two helpers after `metadata()`, the test after
`a variant without a name is a failure`, and the class KDoc's last clause, which becomes "and the failures for a file that
is not module metadata or holds an entry without a value the module metadata specification makes mandatory." The test and
its helpers, in full (no import changes):

```kotlin
    // A metadata file whose one variant, v, holds these JSON members besides its name.
    private fun variantWith(members: String): Path = file("{ \"variants\": [{ \"name\": \"v\", $members }] }")

    // parse fails for metadataFile with an IllegalArgumentException whose message names the entry and the missing key.
    private fun assertMissing(metadataFile: Path, entry: String, key: String) {
        val message = assertIs<IllegalArgumentException>(ModuleMetadata.parse(metadataFile).exceptionOrNull()).message.orEmpty()
        assertTrue(message.startsWith("$entry in ") && message.endsWith(" has no '$key'"), message)
    }

    @JUnitTest
    fun `an entry without a value the specification makes mandatory is a failure that names it`() {
        val capability = "A capability of variant 'v'"
        assertMissing(variantWith("\"capabilities\": [{ \"name\": \"c\", \"version\": \"1\" }]"), capability, "group")
        assertMissing(variantWith("\"capabilities\": [{ \"group\": \"g\", \"version\": \"1\" }]"), capability, "name")
        assertMissing(variantWith("\"capabilities\": [{ \"group\": \"g\", \"name\": \"c\", \"version\": null }]"), capability, "version")
        assertMissing(variantWith("\"dependencies\": [{ \"module\": \"m\" }]"), "A dependency of variant 'v'", "group")
        assertMissing(variantWith("\"dependencies\": [{ \"group\": \"g\", \"module\": null }]"), "A dependency of variant 'v'", "module")
        assertMissing(variantWith("\"dependencyConstraints\": [{ \"group\": \"g\" }]"), "A dependency constraint of variant 'v'", "module")
        assertMissing(variantWith("\"files\": [{ \"url\": \"a.jar\" }]"), "A file of variant 'v'", "name")
    }
```

What stage `sets` changes in `component/build/`:

- **`NestedBuildComponentTest`**, in full as commit 13 leaves it (commit 11's form is in section 7):

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.FileRepository
  import com.spartanlabs.testing.support.build.NestedBuild
  import com.spartanlabs.testing.support.build.PluginSource
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.io.File
  import java.nio.file.Files
  import java.nio.file.Path
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.gradle.testkit.runner.GradleRunner
  import org.gradle.testkit.runner.InvalidPluginMetadataException
  import org.gradle.testkit.runner.internal.DefaultGradleRunner
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [NestedBuild] without starting a build: the project directory, arguments, TestKit directory,
   * environment and plugin classpath of the runner it configures, over a temporary directory and an environment given by
   * the test, and the two constants of its contract.
   */
  class NestedBuildComponentTest {

      @TempDir lateinit var projects: Path

      @TempDir lateinit var testKitHome: File

      private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("nested", projects.toString()).getOrThrow()

      // The public GradleRunner has no reader for its TestKit directory, so this one read goes through TestKit's own class.
      private fun GradleRunner.testKitDirectory(): File = (this as DefaultGradleRunner).testKitDirProvider.dir

      //region the contract's names
      @JUnitTest
      fun `the two constants are the contract's names`() {
          assertEquals("buildframework.testkit.home", NestedBuild.TESTKIT_HOME_PROPERTY)
          assertEquals("ORG_GRADLE_PROJECT_", NestedBuild.SCRUBBED_ENVIRONMENT_PREFIX)
      }
      //endregion

      //region the runner
      @JUnitTest
      fun `the runner has the workspace directory, the arguments, the TestKit directory and the given environment scrubbed`() {
          val workspace = workspace()

          val runner = NestedBuild(
              workspace,
              injectPluginClasspath = false,
              testKitDirectory = testKitHome,
              environment = ENVIRONMENT,
          ).runner("a", "b")

          assertEquals(workspace.dir.toFile(), runner.projectDir)
          assertEquals(listOf("a", "b"), runner.arguments)
          assertEquals(testKitHome, runner.testKitDirectory())
          assertEquals(mapOf("PATH" to "path"), runner.environment)
          assertFalse(runner.isDebug)
      }

      @JUnitTest
      fun `a runner given no TestKit directory has TestKit's default`() {
          val runner = NestedBuild(workspace(), injectPluginClasspath = false, testKitDirectory = null, environment = ENVIRONMENT)
              .runner("help")

          assertEquals(GradleRunner.create().testKitDirectory(), runner.testKitDirectory())
      }

      @JUnitTest
      fun `the runner without injection has no plugin classpath`() {
          val runner = NestedBuild(
              workspace(),
              injectPluginClasspath = false,
              testKitDirectory = testKitHome,
              environment = ENVIRONMENT,
          ).runner("help")

          assertTrue(runner.pluginClasspath.isEmpty(), runner.pluginClasspath.toString())
      }

      @JUnitTest
      fun `injecting the plugin classpath without plugin-under-test metadata throws TestKit's InvalidPluginMetadataException`() {
          val build = NestedBuild(workspace(), injectPluginClasspath = true, testKitDirectory = testKitHome, environment = ENVIRONMENT)

          val failure = assertFailsWith<InvalidPluginMetadataException> { build.runner("help") }

          assertTrue("plugin-under-test-metadata.properties" in failure.message.orEmpty(), failure.message)
      }

      @JUnitTest
      fun `a project directory under the workspace is used`() {
          val workspace = workspace()
          val producer = Files.createDirectories(workspace.resolve("producer"))

          val runner = NestedBuild(
              workspace,
              injectPluginClasspath = false,
              projectDir = producer,
              testKitDirectory = testKitHome,
              environment = ENVIRONMENT,
          ).runner("help")

          assertEquals(producer.toFile(), runner.projectDir)
      }

      @JUnitTest
      fun `the constructor taking a published source builds a runner without injecting`() {
          val workspace = workspace()
          val source = PluginSource.Published(
              listOf(FileRepository("r1", workspace.resolve("repo"), setOf("g1"))),
              "1.0.0-SNAPSHOT",
          )

          val runner = NestedBuild(workspace, source, testKitDirectory = testKitHome, environment = ENVIRONMENT).runner("help")

          assertTrue(runner.pluginClasspath.isEmpty(), runner.pluginClasspath.toString())
          assertEquals(workspace.dir.toFile(), runner.projectDir)
          assertEquals(testKitHome, runner.testKitDirectory())
      }

      @JUnitTest
      fun `the constructor taking the injected source injects the plugin classpath`() {
          val build = NestedBuild(workspace(), PluginSource.Injected, testKitDirectory = testKitHome, environment = ENVIRONMENT)

          assertFailsWith<InvalidPluginMetadataException> { build.runner("help") }
      }
      //endregion

      private companion object {
          // An environment of the test's own: one variable the scrub removes and one it keeps.
          val ENVIRONMENT = mapOf("ORG_GRADLE_PROJECT_planted" to "planted", "PATH" to "path")
      }
  }
  ```

  The module's test runtime classpath holds no plugin-under-test metadata, so `withPluginClasspath()` throws as the
  runner is built (section 2.3). TestKit's default directory is one fixed directory per test JVM, so the runner given
  none and a runner `GradleRunner.create()` returns have the same one.
- **`ProjectWorkspaceComponentTest`** (commit 11): in `create makes a directory named for the label under the projects
  directory`, `Regex("p-sample-[0-9a-z]+")` becomes `Regex("p-sample-[0-9a-z]{8}")`; after `create fails without a
  projects directory and names the property` comes

  ```kotlin
      @JUnitTest
      fun `create fails with an IOException when the projects directory runs through a regular file`() {
          val blocker = Files.writeString(projects.resolve("blocker"), "")

          val failure = ProjectWorkspace.create("sample", blocker.resolve("projects").toString()).exceptionOrNull()

          assertIs<IOException>(failure)
      }
  ```

  with no import change; the class KDoc becomes "Component tests - [ProjectWorkspace] over a real temporary directory:
  where a workspace is created and how it is named, the failures for a missing projects directory and for one that runs
  through a regular file, the labels it refuses, what `write` writes, replaces and leaves, that `resolve` touches no
  file, and that `close` deletes the directory and never throws."
- **`ModuleMetadataComponentTest`** (commit 13): after the mandatory-value test comes

  ```kotlin
      @JUnitTest
      fun `a field that is not an array and an element that is not an object give no entry`() {
          val variant = ModuleMetadata.parse(variantWith("\"capabilities\": \"c\", \"files\": [\"a.jar\"]")).getOrThrow()
              .variant("v").getOrThrow()

          assertEquals(emptyList(), variant.capabilities)
          assertEquals(emptyList(), variant.files)
      }
  ```

  with no import change; the class KDoc's "the lookups by variant name, and the failures" becomes "the lookups by
  variant name, a field that is not an array or an element that is not an object read as no entry, and the failures".
- **`ResolutionReportComponentTest`** (commit 13): − `the script registers the report task and holds no placeholder`,
  `the script file is named for the report` and `the apply statement is the two statements`, which move to the
  deterministic set; − the imports `kotlin.test.assertFalse` and `kotlin.test.assertTrue`; the class KDoc becomes
  "Component tests - [ResolutionReport] over report files written in the test: the variant and file lines it parses and
  the lines it refuses."
- **`ThrowawayPgpKeyComponentTest`** (commit 13): − `the property value writes each line feed as two characters and drops
  carriage returns`, which moves to the deterministic set; its imports and KDoc are unchanged.
- **`SampleProjectComponentTest`** (commit 12, before it moves): `under refuses a blank directory and a trailing slash`
  gives way to `under refuses a directory that would leave the workspace or ends with a slash`, followed by `under
  accepts a nested directory and a name that only holds two dots`; `multiProject refuses a blank root name, an empty
  module map and a blank module name` gives way to `multiProject refuses a blank root name, an empty module map and a
  module name that is not one directory and project name`, followed by `multiProject accepts module names of letters,
  digits, dots, underscores and hyphens`; the four are in the deterministic set's code below. The class KDoc's "the
  paths, directories and Gradle properties it refuses" becomes "the paths, directories, module names and Gradle
  properties it refuses".

**`component/harness/`.** `LogbackProviderSessionListenerComponentTest`, in full in section 6.14, as stage `sets` writes
it (commit 13): the bind sets the provider and the verbosity and leaves neither set; a property that held a value holds
it again after the bind; a bind to another provider fails naming it and still restores the properties. Stage
`corrections` wrote the class with the three checks of the running test JVM that stage `sets` moves to the gating set.

**`component/buildlogic/`.** `BuildLogicSourceComponentTest`, as stage `conventions` writes it (commit 5), over a fake
repository directory (`@TempDir`) holding the two build-logic files, files under `src/main` (including a nested
directory), a file under `src/test`, a `build/` directory and the two catalog files: `copyInto` copies exactly the two
files, the `src/main` files with their relative paths and the two catalogs into `build-logic/` and `gradle/` of the
workspace and nothing else; a second call replaces files; a `null` repository directory is a `Result.failure` naming
`buildframework.repository.dir`; a missing `src/main` is a `Result.failure`.

**Stage `coverage`** (commits 17 to 23). Every class that creates a workspace (`ProjectWorkspaceComponentTest`,
`NestedBuildComponentTest`, `ResolutionReportComponentTest`, `TestReportsComponentTest` and
`BuildLogicSourceComponentTest`) gets the field `private val random = Random(0)`, after its last `@TempDir` field, and
passes it to every `ProjectWorkspace.create` as the last argument, with `import kotlin.random.Random` under
`// 3.2 Kotlin` / `// 3.2.1 Standard library` (commit 17): JUnit makes an instance of the class for each test, so each
test gets a fresh source and the same names. A log case records with `recordingHarnessLogs` and compares
`levelsAndMessages()` with the events it expects, the paths in them those of the test's own directories (section 6.7).
`java.nio.file.AccessDeniedException`, `FileAlreadyExistsException`, `FileSystemException` and `NoSuchFileException` are
imported by name wherever a case names them, since `kotlin.io` declares classes of the same names that the default
imports would otherwise bring. Each class is given in full as stage `coverage` leaves it, with the commit that holds
each of its changes:

- **`ProjectWorkspaceComponentTest`** (commit 17: the field `random`, the companion's `SEED`, the labels refused, the
  empty directory `resolve` leaves, the cases of a seeded name, of a name in use, of what `write` writes and where it
  stops, of what `close` deletes, leaves and logs and of what `create` and `write` log, the imports and the class KDoc).
  The case of a read-only file exercises the second try on Windows only: there `Files.delete` alone leaves the file, the
  directories above it and the warning, while other systems delete such a file at the first try:

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  import com.spartanlabs.testing.support.build.SampleProject
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.io.IOException
  import java.nio.file.AccessDeniedException
  import java.nio.file.FileAlreadyExistsException
  import java.nio.file.FileSystemException
  import java.nio.file.Files
  import java.nio.file.InvalidPathException
  import java.nio.file.Path
  // 3.2 Kotlin
  // 3.2.1 Standard library
  import kotlin.random.Random
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertContentEquals
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertIs
  import kotlin.test.assertNotEquals
  import kotlin.test.assertNotNull
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [ProjectWorkspace] over a real temporary directory: where a workspace is created and how a label and
   * a seeded random source name it, the failures for a missing projects directory, for one that runs through a regular
   * file and for a name in use, the labels it refuses, what `write` writes in UTF-8, replaces and leaves and where it
   * stops, that `resolve` touches no file, that `close` deletes the workspace alone, a read-only file in it too, deletes
   * what it can and never throws, and what each logs.
   */
  class ProjectWorkspaceComponentTest {

      @TempDir lateinit var projects: Path

      private val random = Random(0)

      private fun workspace(label: String = "sample"): ProjectWorkspace =
          ProjectWorkspace.create(label, projects.toString(), random).getOrThrow()

      @JUnitTest
      fun `create makes a directory named for the label under the projects directory`() {
          val workspace = workspace("sample")

          assertTrue(Files.isDirectory(workspace.dir))
          assertEquals(projects, workspace.dir.parent)
          assertTrue(Regex("p-sample-[0-9a-z]{8}").matches(workspace.dir.fileName.toString()), workspace.dir.toString())
      }

      @JUnitTest
      fun `create names a workspace alike on every run from the label and a source seeded alike`() {
          val first = ProjectWorkspace.create("Ab-9-x", projects.resolve("one").toString(), Random(SEED)).getOrThrow()
          val second = ProjectWorkspace.create("Ab-9-x", projects.resolve("two").toString(), Random(SEED)).getOrThrow()

          assertTrue(Regex("p-Ab-9-x-[0-9a-z]{8}").matches(first.dir.fileName.toString()), first.dir.toString())
          assertEquals(first.dir.fileName, second.dir.fileName)
      }

      @JUnitTest
      fun `two creates give two directories`() {
          val first = workspace("sample")
          val second = workspace("sample")

          assertNotEquals(first.dir, second.dir)
          assertTrue(Files.isDirectory(first.dir))
          assertTrue(Files.isDirectory(second.dir))
      }

      @JUnitTest
      fun `create fails with a FileAlreadyExistsException when the name is in use and leaves the first workspace as it was`() {
          val first = ProjectWorkspace.create("sample", projects.toString(), Random(SEED)).getOrThrow()
          first.write(SampleProject.EMPTY.withFile("a.txt", "first")).getOrThrow()

          val failure = ProjectWorkspace.create("sample", projects.toString(), Random(SEED)).exceptionOrNull()

          assertIs<FileAlreadyExistsException>(failure)
          assertEquals(first.dir.toString(), failure.file)
          assertEquals("first", Files.readString(first.dir.resolve("a.txt")))
          assertEquals(listOf(first.dir), Files.list(projects).use { entries -> entries.toList() })
      }

      @JUnitTest
      fun `create creates the projects directory when it is missing`() {
          val missing = projects.resolve("not/yet/there")

          val workspace = ProjectWorkspace.create("sample", missing.toString(), random).getOrThrow()

          assertEquals(missing, workspace.dir.parent)
          assertTrue(Files.isDirectory(workspace.dir))
      }

      @JUnitTest
      fun `create fails without a projects directory and names the property`() {
          val failure = ProjectWorkspace.create("sample", null, random).exceptionOrNull()

          assertIs<IllegalStateException>(failure)
          assertTrue("buildframework.testkit.projects" in failure.message.orEmpty(), failure.message)
      }

      @JUnitTest
      fun `create fails with an IOException when the projects directory runs through a regular file`() {
          val blocker = Files.writeString(projects.resolve("blocker"), "")

          val failure = ProjectWorkspace.create("sample", blocker.resolve("projects").toString(), random).exceptionOrNull()

          assertIs<IOException>(failure)
      }

      @JUnitTest
      fun `a blank label or one with a character outside A-Z, a-z, 0-9 and the hyphen is refused and nothing is created`() {
          listOf("", " ", "a/b", "a\\b", "a.b", "a b", "é", "a_b", "a:b", "a\n").forEach { label ->
              assertFailsWith<IllegalArgumentException>(label) { ProjectWorkspace.create(label, projects.toString(), random) }
          }

          Files.list(projects).use { entries -> assertEquals(0, entries.count()) }
      }

      @JUnitTest
      fun `a bad label is refused before the projects directory is read`() {
          assertFailsWith<IllegalArgumentException> { ProjectWorkspace.create("a/b", null, random) }
      }

      @JUnitTest
      fun `the projects property is buildframework_testkit_projects`() {
          assertEquals("buildframework.testkit.projects", ProjectWorkspace.PROJECTS_PROPERTY)
      }

      @JUnitTest
      fun `write writes every file with its parent directories`() {
          val workspace = workspace()
          val sample = SampleProject.EMPTY
              .withFile("settings.gradle.kts", "rootProject.name = \"sample\"\n")
              .withFile("src/main/kotlin/sample/Greeter.kt", "package sample\n")
              .withFile("empty.txt")

          workspace.write(sample).getOrThrow()

          assertEquals("rootProject.name = \"sample\"\n", Files.readString(workspace.dir.resolve("settings.gradle.kts")))
          assertEquals("package sample\n", Files.readString(workspace.dir.resolve("src/main/kotlin/sample/Greeter.kt")))
          assertEquals("", Files.readString(workspace.dir.resolve("empty.txt")))
      }

      @JUnitTest
      fun `write replaces an existing file and leaves a file the sample does not hold`() {
          val workspace = workspace()
          workspace.write(SampleProject.EMPTY.withFile("a.txt", "first").withFile("kept.txt", "kept")).getOrThrow()

          workspace.write(SampleProject.EMPTY.withFile("a.txt", "second")).getOrThrow()

          assertEquals("second", Files.readString(workspace.dir.resolve("a.txt")))
          assertEquals("kept", Files.readString(workspace.dir.resolve("kept.txt")))
      }

      @JUnitTest
      fun `write writes UTF-8 and replaces a longer file with a shorter text`() {
          val workspace = workspace()
          workspace.write(SampleProject.EMPTY.withFile("u.txt", "grüße ✓").withFile("s.txt", "abcdef")).getOrThrow()

          workspace.write(SampleProject.EMPTY.withFile("s.txt", "ab")).getOrThrow()

          assertContentEquals("grüße ✓".toByteArray(Charsets.UTF_8), Files.readAllBytes(workspace.dir.resolve("u.txt")))
          assertEquals("ab", Files.readString(workspace.dir.resolve("s.txt")))
      }

      @JUnitTest
      fun `write fails when a file's parent path runs through a regular file`() {
          val workspace = workspace()
          Files.writeString(workspace.dir.resolve("blocker"), "a regular file")

          val result = workspace.write(SampleProject.EMPTY.withFile("blocker/child.txt", "text"))

          assertTrue(result.isFailure)
          assertIs<IOException>(result.exceptionOrNull())
      }

      @JUnitTest
      fun `write stops at the first file it cannot write and keeps the files written before it`() {
          val workspace = workspace()
          Files.writeString(workspace.dir.resolve("blocker1"), "a regular file")
          Files.writeString(workspace.dir.resolve("blocker2"), "a regular file")
          val sample = SampleProject.EMPTY
              .withFile("a.txt", "a")
              .withFile("blocker1/x.txt", "x")
              .withFile("blocker2/y.txt", "y")
              .withFile("z.txt", "z")

          val failure = workspace.write(sample).exceptionOrNull()

          assertIs<FileSystemException>(failure)
          assertEquals(workspace.dir.resolve("blocker1").toString(), failure.file)
          assertEquals("a", Files.readString(workspace.dir.resolve("a.txt")))
          assertFalse(Files.exists(workspace.dir.resolve("z.txt")))
      }

      @JUnitTest
      fun `write fails with an InvalidPathException on a name the file system refuses and keeps the files written before it`() {
          val workspace = workspace()

          val failure = workspace.write(SampleProject.EMPTY.withFile("ok.txt", "ok").withFile("bad\u0000name.txt", "bad"))
              .exceptionOrNull()

          assertIs<InvalidPathException>(failure)
          assertEquals("ok", Files.readString(workspace.dir.resolve("ok.txt")))
      }

      @JUnitTest
      fun `resolve returns a path under the directory for a file that does not exist`() {
          val workspace = workspace()

          val resolved = workspace.resolve("build/reports/none.txt")

          assertEquals(workspace.dir.resolve("build").resolve("reports").resolve("none.txt"), resolved)
          assertTrue(resolved.startsWith(workspace.dir))
          assertFalse(Files.exists(resolved))
          assertEquals(emptyList(), Files.list(workspace.dir).use { entries -> entries.toList() })
      }

      @JUnitTest
      fun `close deletes the directory with its contents and a second close does not throw`() {
          val workspace = workspace()
          workspace.write(SampleProject.EMPTY.withFile("src/main/kotlin/A.kt", "class A\n")).getOrThrow()

          workspace.close()

          assertFalse(Files.exists(workspace.dir))
          workspace.close()
          assertFalse(Files.exists(workspace.dir))
      }

      @JUnitTest
      fun `close leaves the projects directory and the other workspaces`() {
          val closed = workspace()
          val kept = workspace()
          kept.write(SampleProject.EMPTY.withFile("a.txt", "kept")).getOrThrow()

          closed.close()

          assertFalse(Files.exists(closed.dir))
          assertTrue(Files.isDirectory(projects))
          assertEquals("kept", Files.readString(kept.dir.resolve("a.txt")))
      }

      @JUnitTest
      fun `close deletes a workspace that holds a read-only file in a sub-directory and logs nothing`() {
          val workspace = workspace()
          workspace.write(SampleProject.EMPTY.withFile("sub/read-only.txt", "read-only").withFile("free.txt", "free")).getOrThrow()
          assertTrue(workspace.dir.resolve("sub/read-only.txt").toFile().setReadOnly())

          val (_, events) = recordingHarnessLogs { workspace.close() }

          assertFalse(Files.exists(workspace.dir))
          assertEquals(emptyList(), events.levelsAndMessages())
      }

      @JUnitTest
      fun `close logs a warning and deletes the rest when a file cannot be deleted`() {
          val workspace = workspace()
          workspace.write(
              SampleProject.EMPTY.withFile("kept/held.txt", "held").withFile("kept/free.txt", "free").withFile("free.txt", "free"),
          ).getOrThrow()

          val (_, events) = recordingHarnessLogs {
              workspace.close { path ->
                  if (path.fileName.toString() == "held.txt") throw AccessDeniedException(path.toString()) else Files.delete(path)
              }
          }

          assertTrue(Files.exists(workspace.dir.resolve("kept/held.txt")))
          assertFalse(Files.exists(workspace.dir.resolve("kept/free.txt")))
          assertFalse(Files.exists(workspace.dir.resolve("free.txt")))
          assertEquals(
              listOf(Level.WARN to "could not fully delete the TestKit project ${workspace.dir}: some files could not be deleted"),
              events.levelsAndMessages(),
          )
      }

      @JUnitTest
      fun `create and write log what they did and their failures with the exception`() {
          val (workspace, created) = recordingHarnessLogs { workspace() }
          val (_, wrote) = recordingHarnessLogs { workspace.write(SampleProject.EMPTY.withFile("a.txt").withFile("b/c.txt")) }
          Files.writeString(workspace.dir.resolve("blocker"), "a regular file")
          val (_, writeFailed) = recordingHarnessLogs { workspace.write(SampleProject.EMPTY.withFile("blocker/d.txt")) }
          val (_, createFailed) = recordingHarnessLogs {
              ProjectWorkspace.create("sample", workspace.dir.resolve("blocker").resolve("projects").toString(), random)
          }

          assertEquals(listOf(Level.INFO to "created TestKit project ${workspace.dir}"), created.levelsAndMessages())
          assertEquals(listOf(Level.INFO to "wrote 2 files into ${workspace.dir}"), wrote.levelsAndMessages())
          assertEquals(listOf(Level.WARN to "could not write the sample into ${workspace.dir}"), writeFailed.levelsAndMessages())
          assertNotNull(writeFailed.single().throwableProxy)
          assertEquals(listOf(Level.WARN to "could not create a TestKit project labelled sample"), createFailed.levelsAndMessages())
          assertNotNull(createFailed.single().throwableProxy)
      }

      private companion object {
          const val SEED = 7
      }
  }
  ```

- **`NestedBuildComponentTest`** (commit 17: the field `random` and its import; commit 21: the published source's
  runner with the environment scrubbed and debug off, the scrub's log, their imports and the class KDoc):

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.FileRepository
  import com.spartanlabs.testing.support.build.NestedBuild
  import com.spartanlabs.testing.support.build.PluginSource
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  import com.spartanlabs.testing.support.harness.text
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.io.File
  import java.nio.file.Files
  import java.nio.file.Path
  // 3.2 Kotlin
  // 3.2.1 Standard library
  import kotlin.random.Random
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.gradle.testkit.runner.GradleRunner
  import org.gradle.testkit.runner.InvalidPluginMetadataException
  import org.gradle.testkit.runner.internal.DefaultGradleRunner
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [NestedBuild] without starting a build: the project directory, arguments, TestKit directory,
   * environment and plugin classpath of the runner it configures, over a temporary directory and an environment given by
   * the test, and the two constants of its contract, and what the scrub logs.
   */
  class NestedBuildComponentTest {

      @TempDir lateinit var projects: Path

      @TempDir lateinit var testKitHome: File

      private val random = Random(0)

      private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("nested", projects.toString(), random).getOrThrow()

      // The public GradleRunner has no reader for its TestKit directory, so this one read goes through TestKit's own class.
      private fun GradleRunner.testKitDirectory(): File = (this as DefaultGradleRunner).testKitDirProvider.dir

      //region the contract's names
      @JUnitTest
      fun `the two constants are the contract's names`() {
          assertEquals("buildframework.testkit.home", NestedBuild.TESTKIT_HOME_PROPERTY)
          assertEquals("ORG_GRADLE_PROJECT_", NestedBuild.SCRUBBED_ENVIRONMENT_PREFIX)
      }
      //endregion

      //region the runner
      @JUnitTest
      fun `the runner has the workspace directory, the arguments, the TestKit directory and the given environment scrubbed`() {
          val workspace = workspace()

          val runner = NestedBuild(
              workspace,
              injectPluginClasspath = false,
              testKitDirectory = testKitHome,
              environment = ENVIRONMENT,
          ).runner("a", "b")

          assertEquals(workspace.dir.toFile(), runner.projectDir)
          assertEquals(listOf("a", "b"), runner.arguments)
          assertEquals(testKitHome, runner.testKitDirectory())
          assertEquals(mapOf("PATH" to "path"), runner.environment)
          assertFalse(runner.isDebug)
      }

      @JUnitTest
      fun `a runner given no TestKit directory has TestKit's default`() {
          val runner = NestedBuild(workspace(), injectPluginClasspath = false, testKitDirectory = null, environment = ENVIRONMENT)
              .runner("help")

          assertEquals(GradleRunner.create().testKitDirectory(), runner.testKitDirectory())
      }

      @JUnitTest
      fun `the runner without injection has no plugin classpath`() {
          val runner = NestedBuild(
              workspace(),
              injectPluginClasspath = false,
              testKitDirectory = testKitHome,
              environment = ENVIRONMENT,
          ).runner("help")

          assertTrue(runner.pluginClasspath.isEmpty(), runner.pluginClasspath.toString())
      }

      @JUnitTest
      fun `injecting the plugin classpath without plugin-under-test metadata throws TestKit's InvalidPluginMetadataException`() {
          val build = NestedBuild(workspace(), injectPluginClasspath = true, testKitDirectory = testKitHome, environment = ENVIRONMENT)

          val failure = assertFailsWith<InvalidPluginMetadataException> { build.runner("help") }

          assertTrue("plugin-under-test-metadata.properties" in failure.message.orEmpty(), failure.message)
      }

      @JUnitTest
      fun `a project directory under the workspace is used`() {
          val workspace = workspace()
          val producer = Files.createDirectories(workspace.resolve("producer"))

          val runner = NestedBuild(
              workspace,
              injectPluginClasspath = false,
              projectDir = producer,
              testKitDirectory = testKitHome,
              environment = ENVIRONMENT,
          ).runner("help")

          assertEquals(producer.toFile(), runner.projectDir)
      }

      @JUnitTest
      fun `the constructor taking a published source builds a runner without injecting, with the environment scrubbed and debug off`() {
          val workspace = workspace()
          val source = PluginSource.Published(
              listOf(FileRepository("r1", workspace.resolve("repo"), setOf("g1"))),
              "1.0.0-SNAPSHOT",
          )

          val runner = NestedBuild(workspace, source, testKitDirectory = testKitHome, environment = ENVIRONMENT).runner("help")

          assertTrue(runner.pluginClasspath.isEmpty(), runner.pluginClasspath.toString())
          assertEquals(workspace.dir.toFile(), runner.projectDir)
          assertEquals(testKitHome, runner.testKitDirectory())
          assertEquals(mapOf("PATH" to "path"), runner.environment)
          assertFalse(runner.isDebug)
      }

      @JUnitTest
      fun `the scrub logs how many variables it removed and none of their names or values`() {
          val (scrubbed, events) = recordingHarnessLogs {
              NestedBuild.scrubbedEnvironment(mapOf("ORG_GRADLE_PROJECT_signingKeyCanary" to "scrub-value-9P", "PATH" to "path"))
          }

          assertEquals(mapOf("PATH" to "path"), scrubbed)
          assertEquals(
              listOf(Level.DEBUG to "removed 1 ORG_GRADLE_PROJECT_ variables from the environment"),
              events.levelsAndMessages(),
          )
          events.forEach { event ->
              assertFalse("signingKeyCanary" in event.text(), event.text())
              assertFalse("scrub-value-9P" in event.text(), event.text())
          }
      }

      @JUnitTest
      fun `the constructor taking the injected source injects the plugin classpath`() {
          val build = NestedBuild(workspace(), PluginSource.Injected, testKitDirectory = testKitHome, environment = ENVIRONMENT)

          assertFailsWith<InvalidPluginMetadataException> { build.runner("help") }
      }
      //endregion

      private companion object {
          // An environment of the test's own: one variable the scrub removes and one it keeps.
          val ENVIRONMENT = mapOf("ORG_GRADLE_PROJECT_planted" to "planted", "PATH" to "path")
      }
  }
  ```

- **`ResolutionReportComponentTest`** (commit 17: the field `random` and its import; commit 22: the companion's
  `REPORT_PATH`, the cases after `a short file line is a failure`, their imports and the class KDoc):

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  import com.spartanlabs.testing.support.build.ResolutionReport
  import com.spartanlabs.testing.support.build.SampleProject
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.io.IOException
  import java.nio.file.Files
  import java.nio.file.Path
  // 3.2 Kotlin
  // 3.2.1 Standard library
  import kotlin.random.Random
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertIs
  import kotlin.test.assertNotNull
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [ResolutionReport] over report files written in the test: the variant and file lines it parses and
   * the lines it refuses, a report that is not UTF-8, and what reading logs.
   */
  class ResolutionReportComponentTest {

      @TempDir lateinit var projects: Path

      private val random = Random(0)

      // A workspace whose project at projectDir holds the report text for the configuration `compileClasspath`.
      private fun read(report: String, projectDir: String = "consumer"): Result<ResolutionReport> =
          ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().let { workspace ->
              val directory = if (projectDir.isEmpty()) "" else "$projectDir/"
              workspace.write(SampleProject.EMPTY.withFile("${directory}build/reports/resolution/compileClasspath.tsv", report))
                  .getOrThrow()
              ResolutionReport.read(workspace, projectDir, "compileClasspath")
          }

      @JUnitTest
      fun `a report parses its variants and files`() {
          val report = read(
              "variant\tmodule\tsample.group:sample:1.0.0\tapiElements\tsample.group:sample:1.0.0;sample.group:extras:1.0.0\t" +
                  "org.gradle.usage=java-api;sample.expression=a=b;org.gradle.jvm.version=17\n" +
                  "variant\tproject\tsample.group:local:unspecified\truntimeElements\t\torg.gradle.usage=java-runtime\n" +
                  "\n" +
                  "file\tsample-1.0.0.jar\n" +
                  "file\tlocal.jar\n",
          ).getOrThrow()

          assertEquals(2, report.variants.size)
          val first = report.variants[0]
          assertEquals("module", first.source)
          assertEquals("sample.group:sample:1.0.0", first.module)
          assertEquals("apiElements", first.name)
          assertEquals(listOf("sample.group:sample:1.0.0", "sample.group:extras:1.0.0"), first.capabilities)
          assertEquals(
              mapOf("org.gradle.usage" to "java-api", "sample.expression" to "a=b", "org.gradle.jvm.version" to "17"),
              first.attributes,
          )
          val second = report.variants[1]
          assertEquals("project", second.source)
          assertEquals("sample.group:local:unspecified", second.module)
          assertEquals("runtimeElements", second.name)
          assertEquals(emptyList(), second.capabilities)
          assertEquals(mapOf("org.gradle.usage" to "java-runtime"), second.attributes)
          assertEquals(listOf("sample-1.0.0.jar", "local.jar"), report.files)
      }

      @JUnitTest
      fun `a report of a project at the workspace root is read with an empty project directory`() {
          val report = read("file\troot.jar\n", projectDir = "").getOrThrow()

          assertEquals(listOf("root.jar"), report.files)
          assertEquals(emptyList(), report.variants)
      }

      @JUnitTest
      fun `a missing report is a failure`() {
          ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().use { workspace ->
              assertIs<IllegalStateException>(ResolutionReport.read(workspace, "consumer", "compileClasspath").exceptionOrNull())
          }
      }

      @JUnitTest
      fun `an unknown line kind is a failure`() {
          assertIs<IllegalStateException>(read("component\tmodule\tsample.group:sample:1.0.0\n").exceptionOrNull())
      }

      @JUnitTest
      fun `a short variant line is a failure`() {
          assertIs<IllegalStateException>(read("variant\tmodule\tsample.group:sample:1.0.0\tapiElements\n").exceptionOrNull())
      }

      @JUnitTest
      fun `a short file line is a failure`() {
          assertIs<IllegalStateException>(read("file\n").exceptionOrNull())
      }

      @JUnitTest
      fun `a report that is not UTF-8 is a failure with the read's IOException`() {
          ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().use { workspace ->
              val file = workspace.resolve(REPORT_PATH)
              Files.createDirectories(file.parent)
              Files.write(file, byteArrayOf(0xC3.toByte(), 0x28))

              assertIs<IOException>(ResolutionReport.read(workspace, "consumer", "compileClasspath").exceptionOrNull())
          }
      }

      @JUnitTest
      fun `an attribute without a value reads as empty and an empty attributes field as none`() {
          val report = read("variant\tmodule\tg:m:1\tapiElements\t\tflag;k=\nvariant\tmodule\tg:n:1\tapiElements\t\t\n")
              .getOrThrow()

          assertEquals(listOf(mapOf("flag" to "", "k" to ""), emptyMap()), report.variants.map { it.attributes })
      }

      @JUnitTest
      fun `a tab in the attributes field stays in the value`() {
          val report = read("variant\tmodule\tg:m:1\tapiElements\t\tk=v\tw=x\n").getOrThrow()

          assertEquals(mapOf("k" to "v\tw=x"), report.variants.single().attributes)
      }

      @JUnitTest
      fun `reading logs the counts and a failure with its exception`() {
          ProjectWorkspace.create("report", projects.toString(), random).getOrThrow().use { workspace ->
              workspace.write(
                  SampleProject.EMPTY.withFile(
                      REPORT_PATH,
                      "variant\tmodule\tg:m:1\tapiElements\t\t\nvariant\tproject\tg:p:1\tapiElements\t\t\nfile\ta.jar\nfile\tb.jar\n",
                  ),
              ).getOrThrow()

              val (_, read) = recordingHarnessLogs { ResolutionReport.read(workspace, "consumer", "compileClasspath") }
              val (_, failed) = recordingHarnessLogs { ResolutionReport.read(workspace, "consumer", "runtimeClasspath") }

              assertEquals(
                  listOf(Level.DEBUG to "read 2 variants and 2 files from ${workspace.resolve(REPORT_PATH)}"),
                  read.levelsAndMessages(),
              )
              val missing = workspace.resolve("consumer/build/reports/resolution/runtimeClasspath.tsv")
              assertEquals(listOf(Level.WARN to "could not read the resolution report $missing"), failed.levelsAndMessages())
              assertNotNull(failed.single().throwableProxy)
          }
      }

      private companion object {
          const val REPORT_PATH = "consumer/build/reports/resolution/compileClasspath.tsv"
      }
  }
  ```

- **`TestReportsComponentTest`** (commit 17: the field `random` and its import; commit 22: the companion's
  `MALFORMED`, the parser's exception in the two failure cases, the cases after `a malformed report is a failure`,
  their imports, the class KDoc, and no import of `kotlin.test.assertTrue`, which no case calls):

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  import com.spartanlabs.testing.support.build.TestReports
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Files
  import java.nio.file.Path
  import org.xml.sax.SAXException
  // 3.2 Kotlin
  // 3.2.1 Standard library
  import kotlin.random.Random
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertIs
  import kotlin.test.assertNotNull
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [TestReports] over report files written in the test: the class names come from the `classname`
   * attribute of the `TEST-*.xml` files directly in the directory and from nothing else, an absent or empty directory
   * reads as no class, the workspace overload reads the task's directory, an unreadable report is a failure, with the
   * parser's exception for a malformed one through either overload, a test case without a `classname` gives the empty
   * name, and what reading logs.
   */
  class TestReportsComponentTest {

      @TempDir lateinit var directory: Path

      private val random = Random(0)

      // A JUnit XML report as Gradle writes one: a suite with one test case per class name given.
      private fun report(vararg classNames: String, suite: String = "any suite"): String =
          //language=XML
          "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" +
              "<testsuite name=\"$suite\" tests=\"${classNames.size}\">\n" +
              classNames.joinToString("") { "  <testcase name=\"runs\" classname=\"$it\" time=\"0.001\"/>\n" } +
              "</testsuite>\n"

      private fun write(relativePath: String, text: String): Path =
          directory.resolve(relativePath).also {
              Files.createDirectories(it.parent)
              Files.writeString(it, text)
          }

      @JUnitTest
      fun `the class names of two reports are the union, each once`() {
          write("TEST-first.xml", report("sample.FirstTest", "sample.SharedTest", "sample.FirstTest"))
          write("TEST-second.xml", report("sample.SecondTest", "sample.SharedTest"))

          assertEquals(
              setOf("sample.FirstTest", "sample.SharedTest", "sample.SecondTest"),
              TestReports.resultClasses(directory).getOrThrow(),
          )
      }

      @JUnitTest
      fun `a file not named as a report and a subdirectory are ignored`() {
          write("TEST-first.xml", report("sample.FirstTest"))
          write("other.xml", report("sample.OtherTest"))
          write("TEST-notes.txt", "not a report")
          write("binary/TEST-nested.xml", report("sample.NestedTest"))
          Files.createDirectories(directory.resolve("TEST-directory.xml"))

          assertEquals(setOf("sample.FirstTest"), TestReports.resultClasses(directory).getOrThrow())
      }

      @JUnitTest
      fun `the file name and the suite name are not relied on`() {
          write("TEST-shortened-name.xml", report("sample.deeply.nested.RealTest", suite = "sample.SuiteNameTest"))

          assertEquals(setOf("sample.deeply.nested.RealTest"), TestReports.resultClasses(directory).getOrThrow())
      }

      @JUnitTest
      fun `an absent directory reads as no class`() {
          assertEquals(Result.success(emptySet()), TestReports.resultClasses(directory.resolve("absent")))
      }

      @JUnitTest
      fun `an empty directory reads as no class`() {
          assertEquals(Result.success(emptySet()), TestReports.resultClasses(directory))
      }

      @JUnitTest
      fun `the workspace overload reads the task's directory at the root and in a project directory`() {
          ProjectWorkspace.create("reports", directory.toString(), random).getOrThrow().use { workspace ->
              val root = workspace.dir.fileName.toString()
              write("$root/build/test-results/integrationTest/TEST-root.xml", report("sample.RootTest"))
              write("$root/consumer/build/test-results/integrationTest/TEST-consumer.xml", report("sample.ConsumerTest"))

              assertEquals(setOf("sample.RootTest"), TestReports.resultClasses(workspace, "integrationTest").getOrThrow())
              assertEquals(
                  setOf("sample.ConsumerTest"),
                  TestReports.resultClasses(workspace, "integrationTest", "consumer").getOrThrow(),
              )
              assertEquals(emptySet(), TestReports.resultClasses(workspace, "test").getOrThrow())
          }
      }

      @JUnitTest
      fun `a report with a DOCTYPE is a failure`() {
          write(
              "TEST-doctype.xml",
              //language=XML
              """
              <?xml version="1.0" encoding="UTF-8"?>
              <!DOCTYPE testsuite [<!ENTITY name "sample.EntityTest">]>
              <testsuite name="suite"><testcase name="runs" classname="&name;"/></testsuite>
              """.trimIndent(),
          )

          assertIs<SAXException>(TestReports.resultClasses(directory).exceptionOrNull())
      }

      @JUnitTest
      fun `a malformed report is a failure`() {
          write("TEST-good.xml", report("sample.FirstTest"))
          write("TEST-malformed.xml", MALFORMED)

          assertIs<SAXException>(TestReports.resultClasses(directory).exceptionOrNull())
      }

      @JUnitTest
      fun `the workspace overload carries a malformed report's failure, at the root and in a project directory`() {
          ProjectWorkspace.create("reports", directory.toString(), random).getOrThrow().use { workspace ->
              val root = workspace.dir.fileName.toString()
              write("$root/build/test-results/integrationTest/TEST-bad.xml", MALFORMED)
              write("$root/consumer/build/test-results/integrationTest/TEST-bad.xml", MALFORMED)

              assertIs<SAXException>(TestReports.resultClasses(workspace, "integrationTest").exceptionOrNull())
              assertIs<SAXException>(TestReports.resultClasses(workspace, "integrationTest", "consumer").exceptionOrNull())
          }
      }

      @JUnitTest
      fun `a test case without a classname gives the empty name`() {
          write("TEST-nameless.xml", "<testsuite><testcase name=\"runs\"/></testsuite>")

          assertEquals(setOf(""), TestReports.resultClasses(directory).getOrThrow())
      }

      @JUnitTest
      fun `reading logs the count and a failure with its exception`() {
          write("TEST-first.xml", report("sample.FirstTest", "sample.SecondTest"))
          write("bad/TEST-malformed.xml", MALFORMED)
          val bad = directory.resolve("bad")

          val (_, read) = recordingHarnessLogs { TestReports.resultClasses(directory) }
          val (_, failed) = recordingHarnessLogs { TestReports.resultClasses(bad) }

          assertEquals(listOf(Level.DEBUG to "read 2 test class names from $directory"), read.levelsAndMessages())
          assertEquals(listOf(Level.WARN to "could not read the test reports in $bad"), failed.levelsAndMessages())
          assertNotNull(failed.single().throwableProxy)
      }

      private companion object {
          const val MALFORMED = "<testsuite><testcase classname=\"sample.BrokenTest\">"
      }
  }
  ```

- **`ModuleMetadataComponentTest`** (commit 22: the fixture's constraint `capped` and the constraints expected, the
  whole message `assertMissing` asserts and the two variants without a name, the cases after
  `a field that is not an array and an element that is not an object give no entry`, the import and the class KDoc):

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ModuleMetadata
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Files
  import java.nio.file.Path
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertIs
  import kotlin.test.assertNotNull
  import kotlin.test.assertNull
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [ModuleMetadata] over a `.module` text written in the test: the variants in file order, attribute
   * values with the types of their JSON forms (a quoted value a string, an unquoted literal its text, attributes that are
   * not an object none) and the conversion of `jvmVersion`, capabilities, dependencies and dependency constraints with
   * their version texts, none for a version or a text that is not one, file names, the lookups by variant name, a field
   * that is not an array or an element that is not an object read as no entry, and the failures for a file that is not
   * module metadata or holds an entry without a value the module metadata specification makes mandatory, a mandatory
   * value that is not a value read as missing, and what parsing logs.
   */
  class ModuleMetadataComponentTest {

      @TempDir lateinit var directory: Path

      private fun file(text: String): Path = directory.resolve("sample.module").also { Files.writeString(it, text) }

      private fun metadata(): ModuleMetadata =
          ModuleMetadata.parse(
              file(
                  //language=JSON
                  """
                  {
                    "formatVersion": "1.1",
                    "component": { "group": "sample.group", "module": "sample", "version": "1.0.0" },
                    "variants": [
                      {
                        "name": "apiElements",
                        "attributes": {
                          "org.gradle.usage": "java-api",
                          "org.gradle.jvm.version": 17,
                          "sample.flag": true,
                          "sample.large": 3000000000,
                          "sample.ratio": 1.5,
                          "sample.nothing": null,
                          "sample.nested": { "a": [1, 2] }
                        },
                        "capabilities": [
                          { "group": "sample.group", "name": "sample", "version": "1.0.0" },
                          { "group": "sample.group", "name": "sample-extras", "version": "1.0.0" }
                        ],
                        "dependencies": [
                          { "group": "other.group", "module": "first", "version": { "requires": "2.0" } },
                          { "group": "other.group", "module": "second", "version": { "strictly": "3.1", "requires": "3.1" } },
                          { "group": "other.group", "module": "third" }
                        ],
                        "dependencyConstraints": [
                          { "group": "other.group", "module": "pinned", "version": { "strictly": "4.0" } },
                          { "group": "other.group", "module": "capped", "version": { "requires": "5.0" } }
                        ],
                        "files": [
                          { "name": "sample-1.0.0.jar", "url": "sample-1.0.0.jar", "size": 10 },
                          { "name": "sample-1.0.0-extras.jar", "url": "sample-1.0.0-extras.jar", "size": 20 }
                        ]
                      },
                      {
                        "name": "runtimeElements",
                        "attributes": { "org.gradle.usage": "java-runtime", "org.gradle.jvm.version": "seventeen" }
                      },
                      { "name": "bare" }
                    ]
                  }
                  """.trimIndent(),
              ),
          ).getOrThrow()

      // A metadata file whose one variant, v, holds these JSON members besides its name.
      private fun variantWith(members: String): Path = file("{ \"variants\": [{ \"name\": \"v\", $members }] }")

      // parse fails for metadataFile with an IllegalArgumentException that names the entry, the file and the missing key.
      private fun assertMissing(metadataFile: Path, entry: String, key: String) {
          val failure = assertIs<IllegalArgumentException>(ModuleMetadata.parse(metadataFile).exceptionOrNull())
          assertEquals("$entry in $metadataFile has no '$key'", failure.message)
      }

      @JUnitTest
      fun `the variants are read in file order`() {
          assertEquals(listOf("apiElements", "runtimeElements", "bare"), metadata().variants.map { it.name })
      }

      @JUnitTest
      fun `attribute values keep the types of their JSON forms`() {
          val attributes = metadata().variant("apiElements").getOrThrow().attributes

          assertEquals("java-api", attributes["org.gradle.usage"])
          assertEquals(17, attributes["org.gradle.jvm.version"])
          assertIs<Int>(attributes["org.gradle.jvm.version"])
          assertEquals(true, attributes["sample.flag"])
          assertEquals(3_000_000_000L, attributes["sample.large"])
          assertIs<Long>(attributes["sample.large"])
          assertEquals(1.5, attributes["sample.ratio"])
          assertIs<Double>(attributes["sample.ratio"])
          assertTrue("sample.nothing" in attributes)
          assertNull(attributes["sample.nothing"])
          assertEquals("{\"a\":[1,2]}", attributes["sample.nested"])
      }

      @JUnitTest
      fun `capabilities are group, name and version`() {
          assertEquals(
              listOf("sample.group:sample:1.0.0", "sample.group:sample-extras:1.0.0"),
              metadata().variant("apiElements").getOrThrow().capabilities,
          )
      }

      @JUnitTest
      fun `dependencies and dependency constraints read requires and strictly`() {
          val variant = metadata().variant("apiElements").getOrThrow()

          assertEquals(
              listOf(
                  listOf("other.group", "first", "2.0", null),
                  listOf("other.group", "second", "3.1", "3.1"),
                  listOf("other.group", "third", null, null),
              ),
              variant.dependencies.map { listOf(it.group, it.module, it.requires, it.strictly) },
          )
          assertEquals(
              listOf(listOf("other.group", "pinned", null, "4.0"), listOf("other.group", "capped", "5.0", null)),
              variant.dependencyConstraints.map { listOf(it.group, it.module, it.requires, it.strictly) },
          )
      }

      @JUnitTest
      fun `files are the names of the file entries`() {
          assertEquals(
              listOf("sample-1.0.0.jar", "sample-1.0.0-extras.jar"),
              metadata().variant("apiElements").getOrThrow().files,
          )
      }

      @JUnitTest
      fun `a variant that declares nothing has empty lists`() {
          val bare = metadata().variant("bare").getOrThrow()

          assertEquals(emptyMap(), bare.attributes)
          assertEquals(emptyList(), bare.capabilities)
          assertEquals(emptyList(), bare.dependencies)
          assertEquals(emptyList(), bare.dependencyConstraints)
          assertEquals(emptyList(), bare.files)
      }

      @JUnitTest
      fun `variant finds a variant by name and fails for an absent one`() {
          assertEquals("apiElements", metadata().variant("apiElements").getOrThrow().name)
          assertIs<NoSuchElementException>(metadata().variant("nope").exceptionOrNull())
      }

      @JUnitTest
      fun `jvmVersion reads the numeric attribute and fails without one`() {
          assertEquals(17, metadata().jvmVersion("apiElements").getOrThrow())
          assertIs<NoSuchElementException>(metadata().jvmVersion("bare").exceptionOrNull())
          assertIs<NoSuchElementException>(metadata().jvmVersion("runtimeElements").exceptionOrNull())
          assertIs<NoSuchElementException>(metadata().jvmVersion("nope").exceptionOrNull())
      }

      @JUnitTest
      fun `variantAttributes maps each variant's name to its attributes`() {
          val attributes = metadata().variantAttributes

          assertEquals(setOf("apiElements", "runtimeElements", "bare"), attributes.keys)
          assertEquals(mapOf("org.gradle.usage" to "java-runtime", "org.gradle.jvm.version" to "seventeen"), attributes["runtimeElements"])
      }

      @JUnitTest
      fun `the attribute constant is Gradle's name`() {
          assertEquals("org.gradle.jvm.version", ModuleMetadata.JVM_VERSION_ATTRIBUTE)
      }

      @JUnitTest
      fun `a missing file is a failure`() {
          assertTrue(ModuleMetadata.parse(directory.resolve("missing.module")).isFailure)
      }

      @JUnitTest
      fun `malformed JSON is a failure`() {
          assertTrue(ModuleMetadata.parse(file("{ \"variants\": [")).isFailure)
      }

      @JUnitTest
      fun `an array root is a failure`() {
          assertTrue(ModuleMetadata.parse(file("[{ \"name\": \"apiElements\" }]")).isFailure)
      }

      @JUnitTest
      fun `a missing variants array is a failure`() {
          assertTrue(ModuleMetadata.parse(file("{ \"formatVersion\": \"1.1\" }")).isFailure)
          assertTrue(ModuleMetadata.parse(file("{ \"variants\": { \"name\": \"apiElements\" } }")).isFailure)
      }

      @JUnitTest
      fun `a variant without a name is a failure`() {
          assertTrue(ModuleMetadata.parse(file("{ \"variants\": [{ \"attributes\": {} }] }")).isFailure)
          assertTrue(ModuleMetadata.parse(file("{ \"variants\": [\"apiElements\"] }")).isFailure)
          assertMissing(file("{ \"variants\": [{ \"attributes\": {} }] }"), "A variant", "name")
          assertMissing(file("{ \"variants\": [{ \"name\": null }] }"), "A variant", "name")
      }

      @JUnitTest
      fun `an entry without a value the specification makes mandatory is a failure that names it`() {
          val capability = "A capability of variant 'v'"
          assertMissing(variantWith("\"capabilities\": [{ \"name\": \"c\", \"version\": \"1\" }]"), capability, "group")
          assertMissing(variantWith("\"capabilities\": [{ \"group\": \"g\", \"version\": \"1\" }]"), capability, "name")
          assertMissing(variantWith("\"capabilities\": [{ \"group\": \"g\", \"name\": \"c\", \"version\": null }]"), capability, "version")
          assertMissing(variantWith("\"dependencies\": [{ \"module\": \"m\" }]"), "A dependency of variant 'v'", "group")
          assertMissing(variantWith("\"dependencies\": [{ \"group\": \"g\", \"module\": null }]"), "A dependency of variant 'v'", "module")
          assertMissing(variantWith("\"dependencyConstraints\": [{ \"group\": \"g\" }]"), "A dependency constraint of variant 'v'", "module")
          assertMissing(variantWith("\"files\": [{ \"url\": \"a.jar\" }]"), "A file of variant 'v'", "name")
      }

      @JUnitTest
      fun `a field that is not an array and an element that is not an object give no entry`() {
          val variant = ModuleMetadata.parse(variantWith("\"capabilities\": \"c\", \"files\": [\"a.jar\"]")).getOrThrow()
              .variant("v").getOrThrow()

          assertEquals(emptyList(), variant.capabilities)
          assertEquals(emptyList(), variant.files)
      }

      @JUnitTest
      fun `a quoted value is a string and an unquoted literal of no other type is its text`() {
          val attributes = ModuleMetadata.parse(
              variantWith("\"attributes\": { \"flag\": \"true\", \"jvm\": \"17\", \"bare\": abc, \"list\": [1] }"),
          ).getOrThrow().variant("v").getOrThrow().attributes

          assertEquals(mapOf("flag" to "true", "jvm" to "17", "bare" to "abc", "list" to "[1]"), attributes)
      }

      @JUnitTest
      fun `attributes that are not an object read as none`() {
          val variant = ModuleMetadata.parse(variantWith("\"attributes\": [1]")).getOrThrow().variant("v").getOrThrow()

          assertEquals(emptyMap(), variant.attributes)
      }

      @JUnitTest
      fun `jvmVersion converts a number with toInt and fails for a quoted one`() {
          val metadata = ModuleMetadata.parse(
              file(
                  "{ \"variants\": [" +
                      "{ \"name\": \"decimal\", \"attributes\": { \"org.gradle.jvm.version\": 17.0 } }, " +
                      "{ \"name\": \"wide\", \"attributes\": { \"org.gradle.jvm.version\": 4294967313 } }, " +
                      "{ \"name\": \"quoted\", \"attributes\": { \"org.gradle.jvm.version\": \"17\" } }" +
                      "] }",
              ),
          ).getOrThrow()

          assertEquals(17, metadata.jvmVersion("decimal").getOrThrow())
          assertEquals(17, metadata.jvmVersion("wide").getOrThrow())
          assertIs<NoSuchElementException>(metadata.jvmVersion("quoted").exceptionOrNull())
      }

      @JUnitTest
      fun `a version that is not an object and version texts that are not values read as none`() {
          val variant = ModuleMetadata.parse(
              variantWith(
                  "\"dependencies\": [" +
                      "{ \"group\": \"g\", \"module\": \"a\", \"version\": \"1.0\" }, " +
                      "{ \"group\": \"g\", \"module\": \"b\", \"version\": { \"requires\": { \"x\": 1 }, \"strictly\": [\"2\"] } }" +
                      "]",
              ),
          ).getOrThrow().variant("v").getOrThrow()

          assertEquals(listOf("g:a:*", "g:b:*"), variant.dependencies.map { it.toString() })
      }

      @JUnitTest
      fun `a mandatory value that is an object reads as missing`() {
          assertMissing(
              variantWith("\"capabilities\": [{ \"group\": \"g\", \"name\": { \"x\": 1 }, \"version\": \"1\" }]"),
              "A capability of variant 'v'",
              "name",
          )
      }

      @JUnitTest
      fun `parsing logs the variant count and a failure with its exception`() {
          val (_, parsed) = recordingHarnessLogs { metadata() }
          val missing = directory.resolve("missing.module")
          val (_, failed) = recordingHarnessLogs { ModuleMetadata.parse(missing) }

          assertEquals(
              listOf(Level.DEBUG to "parsed 3 variants from ${directory.resolve("sample.module")}"),
              parsed.levelsAndMessages(),
          )
          assertEquals(listOf(Level.WARN to "could not parse $missing"), failed.levelsAndMessages())
          assertNotNull(failed.single().throwableProxy)
      }
  }
  ```

- **`PomFileComponentTest`** (commit 22: the cases after `dependencies is empty without a dependencies element`, the
  import and the class KDoc):

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.PomFile
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Files
  import java.nio.file.Path
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertNotNull
  import kotlin.test.assertNull
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [PomFile] over POM texts written in the test: the trimmed text of an element by path, `null` for an
   * absent path, the dependency list with its version, scope and optional flag, a metadata-style root read the same way,
   * and the failures for a DOCTYPE, malformed XML and a missing file, a dependency without a group or artifact read as
   * empty, only the project's own dependency list read, every field trimmed, and what parsing logs.
   */
  class PomFileComponentTest {

      @TempDir lateinit var directory: Path

      private fun file(name: String, text: String): Path = directory.resolve(name).also { Files.writeString(it, text) }

      private fun pom(): PomFile =
          PomFile.parse(
              file(
                  "sample.pom",
                  //language=XML
                  """
                  <?xml version="1.0" encoding="UTF-8"?>
                  <project xmlns="http://maven.apache.org/POM/4.0.0">
                    <modelVersion>4.0.0</modelVersion>
                    <groupId>sample.group</groupId>
                    <artifactId>sample</artifactId>
                    <version>1.0.0-SNAPSHOT</version>
                    <licenses>
                      <license>
                        <name>
                          The Apache License, Version 2.0
                        </name>
                      </license>
                      <license>
                        <name>A second licence</name>
                      </license>
                    </licenses>
                    <scm>
                      <url> https://example.invalid/sample </url>
                    </scm>
                    <dependencies>
                      <dependency>
                        <groupId>sample.group</groupId>
                        <artifactId>first</artifactId>
                        <version>1.0.0-SNAPSHOT</version>
                        <scope>compile</scope>
                      </dependency>
                      <dependency>
                        <groupId>other.group</groupId>
                        <artifactId>second</artifactId>
                        <scope>runtime</scope>
                        <optional>true</optional>
                      </dependency>
                      <dependency>
                        <groupId>other.group</groupId>
                        <artifactId>third</artifactId>
                        <version>2.0</version>
                        <optional>TRUE</optional>
                      </dependency>
                    </dependencies>
                  </project>
                  """.trimIndent(),
              ),
          ).getOrThrow()

      @JUnitTest
      fun `text returns the trimmed text of the first element at a path`() {
          assertEquals("The Apache License, Version 2.0", pom().text("licenses/license/name"))
          assertEquals("https://example.invalid/sample", pom().text("scm/url"))
          assertEquals("sample", pom().text("artifactId"))
      }

      @JUnitTest
      fun `text returns null for an absent path`() {
          assertNull(pom().text("developers/developer/name"))
          assertNull(pom().text("scm/connection"))
      }

      @JUnitTest
      fun `dependencies lists the group, artifact, version, scope and optional flag in order`() {
          val dependencies = pom().dependencies()

          assertEquals(
              listOf(
                  listOf("sample.group", "first", "1.0.0-SNAPSHOT", "compile", false),
                  listOf("other.group", "second", null, "runtime", true),
                  listOf("other.group", "third", "2.0", null, false),
              ),
              dependencies.map { listOf(it.groupId, it.artifactId, it.version, it.scope, it.optional) },
          )
      }

      @JUnitTest
      fun `dependencies is empty without a dependencies element`() {
          val pom = PomFile.parse(file("bare.pom", "<project><artifactId>bare</artifactId></project>")).getOrThrow()

          assertEquals(emptyList(), pom.dependencies())
      }

      @JUnitTest
      fun `a dependency without a groupId or an artifactId reads them as empty`() {
          val pom = PomFile.parse(
              file(
                  "partial.pom",
                  "<project><dependencies><dependency><artifactId>a</artifactId></dependency>" +
                      "<dependency><groupId>g</groupId></dependency></dependencies></project>",
              ),
          ).getOrThrow()

          assertEquals(
              listOf(listOf("", "a", null, null, false), listOf("g", "", null, null, false)),
              pom.dependencies().map { listOf(it.groupId, it.artifactId, it.version, it.scope, it.optional) },
          )
      }

      @JUnitTest
      fun `dependencies reads the project's own list and not dependency management or a plugin's`() {
          val pom = PomFile.parse(
              file(
                  "nested.pom",
                  "<project>" +
                      "<dependencyManagement><dependencies><dependency><groupId>g</groupId><artifactId>managed</artifactId>" +
                      "</dependency></dependencies></dependencyManagement>" +
                      "<build><plugins><plugin><dependencies><dependency><groupId>g</groupId><artifactId>tool</artifactId>" +
                      "</dependency></dependencies></plugin></plugins></build>" +
                      "<dependencies><dependency><groupId>g</groupId><artifactId>direct</artifactId></dependency></dependencies>" +
                      "</project>",
              ),
          ).getOrThrow()

          assertEquals(listOf("direct"), pom.dependencies().map { it.artifactId })
      }

      @JUnitTest
      fun `every field of a dependency is trimmed and optional is true for a trimmed true and false for false`() {
          val pom = PomFile.parse(
              file(
                  "spaced.pom",
                  "<project><dependencies>" +
                      "<dependency><groupId> g </groupId><artifactId> a </artifactId><version> 1.0 </version>" +
                      "<scope> test </scope><optional> true </optional></dependency>" +
                      "<dependency><groupId>g</groupId><artifactId>b</artifactId><optional>false</optional></dependency>" +
                      "</dependencies></project>",
              ),
          ).getOrThrow()

          assertEquals(
              listOf(listOf("g", "a", "1.0", "test", true), listOf("g", "b", null, null, false)),
              pom.dependencies().map { listOf(it.groupId, it.artifactId, it.version, it.scope, it.optional) },
          )
      }

      @JUnitTest
      fun `parsing logs the file and a failure with its exception`() {
          val good = file("good.pom", "<project/>")
          val bad = file("bad.pom", "<project>")

          val (_, parsed) = recordingHarnessLogs { PomFile.parse(good) }
          val (_, failed) = recordingHarnessLogs { PomFile.parse(bad) }

          assertEquals(listOf(Level.DEBUG to "parsed $good"), parsed.levelsAndMessages())
          assertEquals(listOf(Level.WARN to "could not parse $bad"), failed.levelsAndMessages())
          assertNotNull(failed.single().throwableProxy)
      }

      @JUnitTest
      fun `a metadata-style root is read by path too`() {
          val metadata = PomFile.parse(
              file(
                  "maven-metadata.xml",
                  //language=XML
                  """
                  <?xml version="1.0" encoding="UTF-8"?>
                  <metadata>
                    <groupId>sample.group</groupId>
                    <versioning>
                      <snapshot>
                        <timestamp>20260101.000000</timestamp>
                        <buildNumber>1</buildNumber>
                      </snapshot>
                    </versioning>
                  </metadata>
                  """.trimIndent(),
              ),
          ).getOrThrow()

          assertEquals("1", metadata.text("versioning/snapshot/buildNumber"))
          assertEquals("sample.group", metadata.text("groupId"))
      }

      @JUnitTest
      fun `a POM with a DOCTYPE is a failure`() {
          val file = file(
              "doctype.pom",
              //language=XML
              """
              <?xml version="1.0" encoding="UTF-8"?>
              <!DOCTYPE project [<!ENTITY name "sample">]>
              <project><artifactId>&name;</artifactId></project>
              """.trimIndent(),
          )

          assertTrue(PomFile.parse(file).isFailure)
      }

      @JUnitTest
      fun `malformed XML is a failure`() {
          assertTrue(PomFile.parse(file("malformed.pom", "<project><artifactId>sample</project>")).isFailure)
      }

      @JUnitTest
      fun `a missing file is a failure`() {
          assertTrue(PomFile.parse(directory.resolve("missing.pom")).isFailure)
      }
  }
  ```

- **`JarClassesComponentTest`** (commit 22: each entry dated through the companion's `ENTRY_TIME`, the entry order,
  the short entry's exception and message, the log case, the imports and the class KDoc):

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.JarClasses
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Files
  import java.nio.file.Path
  import java.time.LocalDateTime
  import java.util.zip.ZipEntry
  import java.util.zip.ZipOutputStream
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertIs
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [JarClasses] over jars built in the test, each entry dated 2000-01-01: the major version of each
   * class entry comes from bytes 6 and 7 of its header, a class under `META-INF/versions/` included, every class entry
   * and every non-directory entry in entry order, and a short class entry, a file that is not a zip and a missing file
   * are failures, and what reading logs.
   */
  class JarClassesComponentTest {

      @TempDir lateinit var directory: Path

      // The first eight bytes of a class file: the magic number, the minor version and the major version.
      private fun classHeader(major: Int): ByteArray =
          byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, (major shr 8).toByte(), major.toByte()) +
              byteArrayOf(0, 1, 2, 3)

      private fun jar(name: String, vararg entries: Pair<String, ByteArray?>): Path =
          directory.resolve(name).also { file ->
              ZipOutputStream(Files.newOutputStream(file)).use { zip ->
                  entries.forEach { (entryName, bytes) ->
                      zip.putNextEntry(ZipEntry(entryName).apply { timeLocal = ENTRY_TIME })
                      bytes?.let { zip.write(it) }
                      zip.closeEntry()
                  }
              }
          }

      private fun sampleJar(): Path =
          jar(
              "sample.jar",
              "META-INF/" to null,
              "META-INF/MANIFEST.MF" to "Manifest-Version: 1.0\n".toByteArray(),
              "sample/" to null,
              "sample/Modern.class" to classHeader(65),
              "sample/Floor.class" to classHeader(61),
              "META-INF/versions/21/sample/Modern.class" to classHeader(65),
              "sample/notes.txt" to "a resource".toByteArray(),
          )

      @JUnitTest
      fun `majors maps each class entry to its major version and skips the rest`() {
          assertEquals(
              mapOf(
                  "sample/Modern.class" to 65,
                  "sample/Floor.class" to 61,
                  "META-INF/versions/21/sample/Modern.class" to 65,
              ),
              JarClasses.majors(sampleJar()).getOrThrow(),
          )
          assertEquals(
              listOf("sample/Modern.class", "sample/Floor.class", "META-INF/versions/21/sample/Modern.class"),
              JarClasses.majors(sampleJar()).getOrThrow().keys.toList(),
          )
      }

      @JUnitTest
      fun `majors reads both bytes of the major version`() {
          val jar = jar("wide.jar", "sample/Wide.class" to classHeader(0x0141))

          assertEquals(mapOf("sample/Wide.class" to 321), JarClasses.majors(jar).getOrThrow())
      }

      @JUnitTest
      fun `entries lists every non-directory entry in order`() {
          assertEquals(
              listOf(
                  "META-INF/MANIFEST.MF",
                  "sample/Modern.class",
                  "sample/Floor.class",
                  "META-INF/versions/21/sample/Modern.class",
                  "sample/notes.txt",
              ),
              JarClasses.entries(sampleJar()).getOrThrow(),
          )
      }

      @JUnitTest
      fun `a class entry shorter than eight bytes is a failure`() {
          val jar = jar("short.jar", "sample/Short.class" to byteArrayOf(0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte()))

          val failure = assertIs<IllegalStateException>(JarClasses.majors(jar).exceptionOrNull())
          assertEquals("sample/Short.class is shorter than a class-file header", failure.message)
      }

      @JUnitTest
      fun `a file that is not a zip is a failure`() {
          val file = directory.resolve("text.jar").also { Files.writeString(it, "not a zip file") }

          assertTrue(JarClasses.majors(file).isFailure)
          assertTrue(JarClasses.entries(file).isFailure)
      }

      @JUnitTest
      fun `a missing file is a failure`() {
          assertTrue(JarClasses.majors(directory.resolve("missing.jar")).isFailure)
          assertTrue(JarClasses.entries(directory.resolve("missing.jar")).isFailure)
      }

      @JUnitTest
      fun `reading logs the counts and a failure with its exception`() {
          val jar = sampleJar()
          val missing = directory.resolve("missing.jar")

          val (_, events) = recordingHarnessLogs {
              JarClasses.majors(jar)
              JarClasses.entries(jar)
              JarClasses.majors(missing)
              JarClasses.entries(missing)
          }

          assertEquals(
              listOf(
                  Level.DEBUG to "read 3 class entries from $jar",
                  Level.DEBUG to "read 5 entries from $jar",
                  Level.WARN to "could not read the class entries of $missing",
                  Level.WARN to "could not read the entries of $missing",
              ),
              events.levelsAndMessages(),
          )
          assertTrue(events.drop(2).all { it.throwableProxy != null })
      }

      private companion object {
          val ENTRY_TIME: LocalDateTime = LocalDateTime.of(2000, 1, 1, 0, 0)
      }
  }
  ```

- **`ThrowawayPgpKeyComponentTest`** (commit 19), in full:

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ThrowawayPgpKey
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.security.SecureRandom
  import java.time.Instant
  import java.util.Date
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertIs
  import kotlin.test.assertNotEquals
  import kotlin.test.assertNotNull
  import kotlin.test.assertTrue
  import org.bouncycastle.bcpg.HashAlgorithmTags
  import org.bouncycastle.bcpg.SymmetricKeyAlgorithmTags
  import org.bouncycastle.jce.provider.BouncyCastleProvider
  import org.bouncycastle.openpgp.PGPException
  import org.bouncycastle.openpgp.PGPPublicKey
  import org.bouncycastle.openpgp.PGPSecretKeyRing
  import org.bouncycastle.openpgp.PGPSignature
  import org.bouncycastle.openpgp.PGPUtil
  import org.bouncycastle.openpgp.operator.PBESecretKeyDecryptor
  import org.bouncycastle.openpgp.operator.jcajce.JcaKeyFingerprintCalculator
  import org.bouncycastle.openpgp.operator.jcajce.JcaPGPContentVerifierBuilderProvider
  import org.bouncycastle.openpgp.operator.jcajce.JcaPGPDigestCalculatorProviderBuilder
  import org.bouncycastle.openpgp.operator.jcajce.JcePBESecretKeyDecryptorBuilder
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - [ThrowawayPgpKey.generate] from a fixed time and a seeded random source: the key is one armoured
   * secret key ring that BouncyCastle reads back, encrypted with AES-256, whose secret key opens with the passphrase and
   * with no other; it is RSA 2048 with the throwaway user id and a positive self-certification hashed with SHA-256 that
   * verifies; the key and the certification are dated the time given; the same time and seed give the same key and
   * another seed another; a passphrase that cannot be encoded is a failure; generating logs one line and a failure its
   * exception; and the `.properties` form holds no line break and unescapes to the armour.
   */
  class ThrowawayPgpKeyComponentTest {

      private fun ring(armoured: String): PGPSecretKeyRing =
          PGPSecretKeyRing(PGPUtil.getDecoderStream(armoured.byteInputStream(Charsets.US_ASCII)), JcaKeyFingerprintCalculator())

      private fun decryptor(passphrase: String): PBESecretKeyDecryptor =
          JcePBESecretKeyDecryptorBuilder(JcaPGPDigestCalculatorProviderBuilder().build())
              .setProvider(BouncyCastleProvider())
              .build(passphrase.toCharArray())

      // A key generated at CREATED from a SHA1PRNG seeded before its first use, so the same seed gives the same key.
      private fun generated(seed: Byte = 1, passphrase: String = PASSPHRASE): Result<String> =
          ThrowawayPgpKey.generate(passphrase, CREATED, SecureRandom.getInstance("SHA1PRNG").apply { setSeed(byteArrayOf(seed)) })

      @JUnitTest
      fun `a generated key is one armoured private key block`() {
          val armoured = generated().getOrThrow()

          assertTrue(armoured.startsWith("-----BEGIN PGP PRIVATE KEY BLOCK-----"), armoured.lineSequence().first())
          assertTrue(armoured.trimEnd().endsWith("-----END PGP PRIVATE KEY BLOCK-----"), armoured.trimEnd().lines().last())
      }

      @JUnitTest
      fun `the secret key is encrypted with AES-256 and opens with the passphrase and with no other`() {
          val secretKey = ring(generated().getOrThrow()).secretKey

          assertEquals(SymmetricKeyAlgorithmTags.AES_256, secretKey.keyEncryptionAlgorithm)
          assertNotNull(secretKey.extractPrivateKey(decryptor(PASSPHRASE)))
          assertFailsWith<PGPException> { secretKey.extractPrivateKey(decryptor("another passphrase")) }
      }

      @JUnitTest
      fun `the key is RSA with 2048 bits and the throwaway user id`() {
          val publicKey = ring(generated().getOrThrow()).publicKey

          assertEquals(PGPPublicKey.RSA_GENERAL, publicKey.algorithm)
          assertEquals(2048, publicKey.bitStrength)
          assertEquals(listOf(USER_ID), publicKey.userIDs.asSequence().toList())
      }

      @JUnitTest
      fun `the user id carries a positive self-certification hashed with SHA-256 that verifies`() {
          val publicKey = ring(generated().getOrThrow()).publicKey
          val certification = publicKey.getSignaturesForID(USER_ID).asSequence().single()

          assertEquals(PGPSignature.POSITIVE_CERTIFICATION, certification.signatureType)
          assertEquals(HashAlgorithmTags.SHA256, certification.hashAlgorithm)
          certification.init(JcaPGPContentVerifierBuilderProvider().setProvider(BouncyCastleProvider()), publicKey)
          assertTrue(certification.verifyCertification(USER_ID, publicKey))
      }

      @JUnitTest
      fun `the key and its self-certification are dated the time given`() {
          val publicKey = ring(generated().getOrThrow()).publicKey

          assertEquals(Date.from(CREATED), publicKey.creationTime)
          assertEquals(Date.from(CREATED), publicKey.getSignaturesForID(USER_ID).asSequence().single().creationTime)
      }

      @JUnitTest
      fun `the same time and seed give the same key and another seed another`() {
          val first = generated(seed = 1).getOrThrow()
          val other = generated(seed = 2).getOrThrow()

          assertEquals(first, generated(seed = 1).getOrThrow())
          assertNotEquals(first, other)
          assertNotEquals(ring(first).publicKey.keyID, ring(other).publicKey.keyID)
      }

      @JUnitTest
      fun `a passphrase that cannot be encoded is a failure`() {
          val failure = assertIs<PGPException>(generated(passphrase = "\uD800").exceptionOrNull())

          assertIs<IllegalStateException>(failure.cause)
      }

      @JUnitTest
      fun `generating logs one line and a failure with its exception`() {
          val (_, generatedEvents) = recordingHarnessLogs { generated().getOrThrow() }
          val (_, failedEvents) = recordingHarnessLogs { generated(passphrase = "\uD800") }

          assertEquals(
              listOf(Level.DEBUG to "generated a throwaway OpenPGP key (RSA 2048)"),
              generatedEvents.levelsAndMessages(),
          )
          assertEquals(listOf(Level.WARN to "could not generate a throwaway OpenPGP key"), failedEvents.levelsAndMessages())
          assertNotNull(failedEvents.single().throwableProxy)
      }

      @JUnitTest
      fun `the property value holds no line break and unescapes to the armour`() {
          val armoured = generated().getOrThrow()

          val value = ThrowawayPgpKey.asPropertyValue(armoured)

          assertFalse('\r' in value)
          assertFalse('\n' in value)
          assertEquals(armoured.replace("\r\n", "\n"), value.replace("\\n", "\n"))
      }

      private companion object {
          const val PASSPHRASE = "passphrase"
          const val USER_ID = "throwaway <throwaway@example.invalid>"
          val CREATED: Instant = Instant.parse("2026-01-01T00:00:00Z")
      }
  }
  ```

- **`BuildLogicSourceComponentTest`** (commit 17: the field `random` and its import; commit 23: the exception of a
  repository without `src/main`, the cases after it, their imports and the class KDoc):

  ```kotlin
  package com.spartanlabs.testing.component.buildlogic

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ProjectWorkspace
  import com.spartanlabs.testing.support.buildlogic.BuildLogicSource
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.io.IOException
  import java.nio.file.Files
  import java.nio.file.NoSuchFileException
  import java.nio.file.Path
  // 3.2 Kotlin
  // 3.2.1 Standard library
  import kotlin.random.Random
  import kotlin.streams.asSequence
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertIs
  import kotlin.test.assertNotNull
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - `BuildLogicSource` over a repository directory written in the test: it copies `build-logic`'s
   * settings file, build script and `src/main` and the two catalog files to the same paths in the workspace and nothing
   * else, replaces what an earlier copy left, and fails without a repository directory, without a file it copies one by
   * one and without `src/main`, each with its exception, and what it logs.
   */
  class BuildLogicSourceComponentTest {

      @TempDir lateinit var repository: Path

      @TempDir lateinit var projects: Path

      private val random = Random(0)

      private fun workspace(): ProjectWorkspace = ProjectWorkspace.create("copy", projects.toString(), random).getOrThrow()

      private fun write(relativePath: String, text: String) {
          val file = repository.resolve(relativePath)
          Files.createDirectories(file.parent)
          Files.writeString(file, text)
      }

      private fun writeRepository() {
          write("build-logic/settings.gradle.kts", "// settings\n")
          write("build-logic/build.gradle.kts", "// build script\n")
          write("build-logic/src/main/kotlin/buildframework.sample.gradle.kts", "// convention\n")
          write("build-logic/src/main/kotlin/com/spartanlabs/buildlogic/Helper.kt", "// helper\n")
          write("build-logic/src/main/resources/META-INF/notes.txt", "notes\n")
          write("build-logic/src/test/kotlin/com/spartanlabs/testing/SomeTest.kt", "// a test\n")
          write("build-logic/build/classes/Compiled.class", "compiled\n")
          write("build-logic/.gradle/state.bin", "state\n")
          write("gradle/libs.versions.toml", "# libs\n")
          write("gradle/build.versions.toml", "# build\n")
          write("gradle/wrapper/gradle-wrapper.properties", "# wrapper\n")
          write("settings.gradle.kts", "// root settings\n")
      }

      // Every regular file under the directory, as its path relative to it with forward slashes, mapped to its text.
      private fun files(directory: Path): Map<String, String> =
          Files.walk(directory).use { paths ->
              paths.asSequence().filter { Files.isRegularFile(it) }
                  .associate { directory.relativize(it).toString().replace('\\', '/') to Files.readString(it) }
          }

      @JUnitTest
      fun `copyInto copies the two build-logic files, src main and the two catalogs and nothing else`() {
          writeRepository()
          val workspace = workspace()

          BuildLogicSource.copyInto(workspace, repository.toString()).getOrThrow()

          assertEquals(
              mapOf(
                  "build-logic/settings.gradle.kts" to "// settings\n",
                  "build-logic/build.gradle.kts" to "// build script\n",
                  "build-logic/src/main/kotlin/buildframework.sample.gradle.kts" to "// convention\n",
                  "build-logic/src/main/kotlin/com/spartanlabs/buildlogic/Helper.kt" to "// helper\n",
                  "build-logic/src/main/resources/META-INF/notes.txt" to "notes\n",
                  "gradle/libs.versions.toml" to "# libs\n",
                  "gradle/build.versions.toml" to "# build\n",
              ),
              files(workspace.dir),
          )
      }

      @JUnitTest
      fun `a second call replaces the files`() {
          writeRepository()
          val workspace = workspace()
          BuildLogicSource.copyInto(workspace, repository.toString()).getOrThrow()
          write("build-logic/build.gradle.kts", "// a changed build script\n")
          write("gradle/libs.versions.toml", "# changed libs\n")

          BuildLogicSource.copyInto(workspace, repository.toString()).getOrThrow()

          val copied = files(workspace.dir)
          assertEquals("// a changed build script\n", copied["build-logic/build.gradle.kts"])
          assertEquals("# changed libs\n", copied["gradle/libs.versions.toml"])
          assertEquals(7, copied.size)
      }

      @JUnitTest
      fun `no repository directory is a failure that names the property`() {
          val failure = BuildLogicSource.copyInto(workspace(), null).exceptionOrNull()

          assertIs<IllegalStateException>(failure)
          assertTrue("buildframework.repository.dir" in failure.message.orEmpty(), failure.message)
      }

      @JUnitTest
      fun `the property is buildframework_repository_dir`() {
          assertEquals("buildframework.repository.dir", BuildLogicSource.REPOSITORY_PROPERTY)
      }

      @JUnitTest
      fun `a repository without src main is a failure`() {
          write("build-logic/settings.gradle.kts", "// settings\n")
          write("build-logic/build.gradle.kts", "// build script\n")
          write("gradle/libs.versions.toml", "# libs\n")
          write("gradle/build.versions.toml", "# build\n")

          assertIs<IOException>(BuildLogicSource.copyInto(workspace(), repository.toString()).exceptionOrNull())
      }

      @JUnitTest
      fun `a repository without a file copied one by one is a failure with NoSuchFileException`() {
          writeRepository()
          Files.delete(repository.resolve("gradle/build.versions.toml"))

          assertIs<NoSuchFileException>(BuildLogicSource.copyInto(workspace(), repository.toString()).exceptionOrNull())
      }

      @JUnitTest
      fun `copyInto logs the count and a failure with its exception`() {
          writeRepository()
          val workspace = workspace()

          val (_, copied) = recordingHarnessLogs { BuildLogicSource.copyInto(workspace, repository.toString()) }
          val (_, failed) = recordingHarnessLogs { BuildLogicSource.copyInto(workspace, null) }

          assertEquals(
              listOf(Level.INFO to "copied 7 files of build-logic and the catalogs into ${workspace.dir}"),
              copied.levelsAndMessages(),
          )
          assertEquals(listOf(Level.WARN to "could not copy build-logic into ${workspace.dir}"), failed.levelsAndMessages())
          assertNotNull(failed.single().throwableProxy)
      }
  }
  ```

- **`LogbackProviderSessionListenerComponentTest`** (commit 23): the three cases, the helper `unusedSession`, the two
  imports and the class KDoc, in full in section 6.14.
- **`component/harness/HarnessLogsComponentTest.kt`** (commit 17), new, in full:

  ```kotlin
  package com.spartanlabs.testing.component.harness

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.harness.levelsAndMessages
  import com.spartanlabs.testing.support.harness.recordingHarnessLogs
  import com.spartanlabs.testing.support.harness.text
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.io.IOException
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.1 Logging
  import ch.qos.logback.classic.Level
  import ch.qos.logback.classic.Logger
  import ch.qos.logback.classic.spi.ILoggingEvent
  import ch.qos.logback.core.Appender
  import ch.qos.logback.core.read.ListAppender
  import io.github.oshai.kotlinlogging.KotlinLogging
  import org.slf4j.LoggerFactory
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertSame
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - the recorder of the harness's log: a recording returns the value of its block and every event the
   * block logs, at every level and in order, and passes none on; the text of an event is its message, followed by the
   * stack trace of the throwable it carries, with its cause; and the recorded logger has its level, additivity and
   * appenders back after a block that returns and after one that throws.
   */
  class HarnessLogsComponentTest {

      // The logger a recording changes, and one under it, where the harness's and the test support's own loggers are.
      private val recordedLogger = LoggerFactory.getLogger("com.spartanlabs.testing.support") as Logger
      private val log = KotlinLogging.logger("com.spartanlabs.testing.support.sample")

      private fun state(): LoggerState =
          LoggerState(recordedLogger.level, recordedLogger.isAdditive, recordedLogger.iteratorForAppenders().asSequence().toList())

      // Gives the recorded logger a level and an appender of the test's own, once additive and once not, and checks that
      // each state is there again after record. Neither leaving what a recording sets nor putting defaults back passes.
      // The logger ends as the test found it.
      private fun assertPutsTheLoggerBack(record: () -> Unit) {
          val found = state()
          val appender = ListAppender<ILoggingEvent>().apply {
              context = recordedLogger.loggerContext
              start()
          }
          recordedLogger.addAppender(appender)
          recordedLogger.level = Level.ERROR
          try {
              listOf(true, false).forEach { additive ->
                  recordedLogger.isAdditive = additive

                  record()

                  assertEquals(LoggerState(Level.ERROR, additive, found.appenders + appender), state())
              }
          } finally {
              recordedLogger.detachAppender(appender)
              recordedLogger.level = found.level
              recordedLogger.isAdditive = found.additive
              appender.stop()
          }
      }

      @JUnitTest
      fun `a recording returns the block's value and the events of every level in the order they were logged`() {
          val (value, events) = recordingHarnessLogs {
              log.trace { "first" }
              log.debug { "second" }
              log.info { "third" }
              log.warn { "fourth" }
              log.error { "fifth" }
              "the block's value"
          }

          assertEquals("the block's value", value)
          assertEquals(
              listOf(
                  Level.TRACE to "first",
                  Level.DEBUG to "second",
                  Level.INFO to "third",
                  Level.WARN to "fourth",
                  Level.ERROR to "fifth",
              ),
              events.levelsAndMessages(),
          )
      }

      @JUnitTest
      fun `during a recording the recorded logger takes every level and passes no event on`() {
          val (during, _) = recordingHarnessLogs { state() }

          assertEquals(Level.TRACE, during.level)
          assertFalse(during.additive)
      }

      @JUnitTest
      fun `the text of an event without a throwable is its message`() {
          val (_, events) = recordingHarnessLogs { log.info { "wrote 2 files" } }

          assertEquals("wrote 2 files", events.single().text())
      }

      @JUnitTest
      fun `the text of an event with a throwable is its message followed by the stack trace, with the cause`() {
          val failure = IllegalStateException("the failure", IOException("its cause"))

          val (_, events) = recordingHarnessLogs { log.warn(failure) { "could not write" } }

          val text = events.single().text()
          assertTrue(text.startsWith("could not write" + "java.lang.IllegalStateException: the failure"), text)
          assertTrue("\tat ${HarnessLogsComponentTest::class.java.name}." in text, text)
          assertTrue("Caused by: java.io.IOException: its cause" in text, text)
      }

      @JUnitTest
      fun `the recorded logger has its level, additivity and appenders back after a block that returns`() {
          assertPutsTheLoggerBack { recordingHarnessLogs { log.info { "recorded" } } }
      }

      @JUnitTest
      fun `the recorded logger has its level, additivity and appenders back after a block that throws`() {
          val failure = IllegalStateException("the block's failure")

          assertPutsTheLoggerBack {
              assertSame(failure, assertFailsWith<IllegalStateException> { recordingHarnessLogs { throw failure } })
          }
      }

      // What a recording changes of the recorded logger while its block runs.
      private data class LoggerState(val level: Level?, val additive: Boolean, val appenders: List<Appender<ILoggingEvent>>)
  }
  ```

- **`component/build/FileRepositoryComponentTest.kt`** (commit 18), new, in full:

  ```kotlin
  package com.spartanlabs.testing.component.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.FileRepository
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Path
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
   * Component tests - the constructor of [FileRepository] that takes a directory, over a temporary directory: the URL is
   * the directory's absolute `file:` URI, ending with a slash for a directory that exists when the repository is made
   * and without one for a directory that does not, and the statement that declares the repository holds no backslash.
   */
  class FileRepositoryComponentTest {

      @TempDir lateinit var directory: Path

      @JUnitTest
      fun `an existing directory gives its file URI with a trailing slash`() {
          val repository = FileRepository("local", directory, setOf("g"))

          assertEquals("file", repository.url.scheme)
          assertTrue(repository.url.toString().endsWith("/"), repository.url.toString())
          assertEquals(directory, Path.of(repository.url))
      }

      @JUnitTest
      fun `a directory that does not exist gives its file URI without a trailing slash`() {
          val missing = directory.resolve("missing")

          val repository = FileRepository("local", missing, setOf("g"))

          assertFalse(repository.url.toString().endsWith("/"), repository.url.toString())
          assertEquals(missing, Path.of(repository.url))
      }

      @JUnitTest
      fun `the statement of a repository made from a directory holds no backslash`() {
          val statement = FileRepository("local", directory, setOf("g")).mavenStatement()

          assertTrue("url = uri(\"file:" in statement, statement)
          assertFalse('\\' in statement, statement)
      }
  }
  ```

- **`component/harness/PublishedFilesComponentTest.kt`** (commit 23), new, in full:

  ```kotlin
  package com.spartanlabs.testing.component.harness

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.harness.fileNames
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Files
  import java.nio.file.Path
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import org.junit.jupiter.api.io.TempDir
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Component tests - the file listing of the published-files helpers over a temporary directory: the regular files
   * directly in a directory, sorted by name, and none for a path that is not a directory.
   */
  class PublishedFilesComponentTest {

      @TempDir lateinit var directory: Path

      @JUnitTest
      fun `fileNames lists the regular files directly in a directory, sorted`() {
          Files.writeString(directory.resolve("b.jar"), "")
          Files.writeString(directory.resolve("a.pom"), "")
          Files.writeString(Files.createDirectories(directory.resolve("sub")).resolve("c.txt"), "")

          assertEquals(listOf("a.pom", "b.jar"), directory.fileNames())
      }

      @JUnitTest
      fun `a path that is not a directory has no file names`() {
          val file = Files.writeString(directory.resolve("a.txt"), "")

          assertEquals(emptyList(), directory.resolve("absent").fileNames())
          assertEquals(emptyList(), file.fileNames())
      }
  }
  ```

### Deterministic set

Run by `./gradlew :test-harness:deterministicTest`, and by `test` and `build`. No class uses `@TempDir`, writes a file,
starts a process, reads the clock or draws a random value.

| Class | Tests | Asserts |
|---|---|---|
| `deterministic/build/KotlinTextDeterministicTest` | 8 | A plain text is quoted unchanged; the empty string is two quotes; a backslash, a quote and a dollar sign are escaped; a line feed, a carriage return and a tab are written as `\n`, `\r` and `\t`. |
| `deterministic/build/FileRepositoryDeterministicTest` | 5 | The statement of a repository, with its name and its URL, and with a dollar sign in the URL escaped; a name of a letter followed by letters, digits, underscores, dots and hyphens is accepted, and a malformed one refused; no group, a blank group and a group with whitespace are refused. |
| `deterministic/build/PluginSourceDeterministicTest` | 14 | `Injected`: `injectsClasspath` is true, `repositoryStatements()` is exactly `["mavenCentral()"]`, `pluginRequest("a.b")` is `id("a.b")` and with `apply = false` `id("a.b") apply false`. `Published`: `injectsClasspath` is false; `pluginRequest("a.b")` is `id("a.b") version "1.0.0-SNAPSHOT"` and with `apply = false` ends ` apply false`; `repositoryStatements()` for one repository is exactly the `exclusiveContent` block of 6.3 followed by `mavenCentral()`; for two repositories with overlapping groups there is one `forRepositories` listing both and one filter holding each group once in first-seen order; `groups` is that union; a group containing `$` is rendered `includeGroupAndSubgroups("g\$h")`. No statement of either source mentions `gradlePluginPortal`; both escape a plugin id, and `Published` its version. Programmer errors: `Published` with no repository, two repositories named alike, a blank version or a version with whitespace; `pluginRequest` of either source with a blank id or an id with whitespace; each throws `IllegalArgumentException`. |
| `deterministic/build/SampleProjectDeterministicTest` | 42 | `EMPTY` holds no file; `withFile` adds and replaces, writes an empty file by default and leaves the original unchanged; a blank, absolute, `..`-bearing or backslash path throws `IllegalArgumentException`, and a name that only holds two dots is accepted; `withoutFile` removes and throws `NoSuchElementException` naming the path for an absent file; files keep the order they were added in, and a replaced file its place; `under` moves every file, refuses a directory that would leave the workspace or ends with a slash, and accepts a nested directory and a name that only holds two dots; `withFile` and `under` refuse a name Windows keeps for a device, in any segment and any case, with the message, and accept a name that only begins like one or has one as its extension. `withGradleProperty` creates `gradle.properties` when absent, appends `key=value` after a line break otherwise, writes the value as given, and rejects a blank key, a key with whitespace or `=` or `:`, and a value with a line break. `settings(Injected, "sample")` is exactly the text of 6.3, ending with a line break; `pluginManagementStatements` come first inside `pluginManagement`, line by line, and `includes` follow `rootProject.name`; `settings(Published(...), ...)` is exactly its text, with two `exclusiveContent {` (one per section) and no `gradlePluginPortal`; both hold `repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS` once; a root name and an included module's name are escaped, and a blank root name is refused. `singleProject` holds exactly the three files with the given script and `GRADLE_PROPERTIES`, whose text is the four lines of 6.3, or the Gradle properties given; `multiProject` includes every module, holds `<module>/build.gradle.kts` for each, the root script and `GRADLE_PROPERTIES` or the Gradle properties given, rejects a blank root name, an empty module map and a module name that is not one directory and project name, is `buildSrc` in any case or is a device, with the three messages, and accepts names of letters, digits, dots, underscores and hyphens, `buildSrc2` among them. `withResolutionReport` adds `resolution-report.gradle.kts` with the script text, appends the statements to the build script or to the one named, refuses an empty list of configurations, and throws `NoSuchElementException`, naming the script and the paths the sample holds, when that script is absent. |
| `deterministic/build/NestedBuildDeterministicTest` | 3 | `scrubbedEnvironment` on a map the test gives removes every variable whose name starts with `ORG_GRADLE_PROJECT_`, in any case, the bare prefix among them, keeps the others, a name that holds the prefix further in or lacks its last underscore among them, and leaves the map given unchanged. |
| `deterministic/build/ThrowawayPgpKeyDeterministicTest` | 2 | `asPropertyValue` writes each line feed as the two characters `\n`, an empty line's among them, and drops every carriage return, alone or before a line feed; a text with neither is unchanged. |
| `deterministic/build/ResolutionReportDeterministicTest` | 5 | The script registers `resolutionReport` and holds no placeholder; its file's name; the two statements that apply it; an empty list of configurations is refused with its message; a variant's text is its source, module, name and capabilities, without its attributes. |
| `deterministic/build/ModuleMetadataDeterministicTest` | 4 | The text of a dependency with a required version, with none, and with a strict version, with and without a required one. |
| `deterministic/build/PomFileDeterministicTest` | 1 | The text of a dependency: its coordinates with its scope and optional flag, an absent value as `null`. |
| `deterministic/harness/PublishedFilesDeterministicTest` | 2 | A module's directory is its group's segments, its artifact and its version under the repository; the checksum files go and the other names keep their order. |
| `deterministic/buildlogic/ConventionSamplesDeterministicTest` | 5 | Each of the two samples holds exactly its files; the settings name the root project given; the classes of sample one's two declared sets check the TestKit properties and its component class does not; no sample's Gradle properties name a JDK. |

**Stage `sets`** (commit 13) writes the nine classes of `deterministic/build/`, in the package
`com.spartanlabs.testing.deterministic.build`. Three are new: `KotlinTextDeterministicTest`,
`ModuleMetadataDeterministicTest` and `PomFileDeterministicTest`. The others take tests of the component classes:

- `FileRepositoryDeterministicTest`, beside the new case of a repository's statement:
  `a file repository with a malformed name is refused` and
  `a file repository with no group, a blank group or a group with whitespace is refused` of `PluginSourceComponentTest`;
- `PluginSourceDeterministicTest`: every other test of `PluginSourceComponentTest`;
- `SampleProjectDeterministicTest`, beside the new case of a plugin management statement of several lines: every test of
  `SampleProjectComponentTest` as commit 12 leaves it;
- `NestedBuildDeterministicTest`: `the scrub removes the prefixed variables in either case and keeps the others` and
  `the scrub leaves its input unchanged` of `NestedBuildComponentTest`;
- `ThrowawayPgpKeyDeterministicTest`:
  `the property value writes each line feed as two characters and drops carriage returns` of
  `ThrowawayPgpKeyComponentTest`;
- `ResolutionReportDeterministicTest`: `the script registers the report task and holds no placeholder`,
  `the script file is named for the report` and `the apply statement is the two statements` of
  `ResolutionReportComponentTest`.

A moved test leaves its component class with its annotation, name and body unchanged, in the order it had; the helpers
it uses come with it. `PluginSourceDeterministicTest` and `SampleProjectDeterministicTest` keep their component classes'
region comments; the other deterministic classes have none. The classes that render a file repository hold, where their
component classes had `@TempDir lateinit var directory: Path`, a fixed path, which stage `coverage` replaces with
literal URIs (below):

```kotlin
    // An absolute path that is never created: Path.toUri ends the URI of an existing directory with a slash, so the
    // statement of a repository here is the same on every run.
    private val directory: Path = Path.of("").toAbsolutePath().resolve("file-repositories")
```

**`deterministic/build/KotlinTextDeterministicTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.kotlinString
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [kotlinString]: the Kotlin string literal of a text, quotes included, with the backslash, the
 * quote and the dollar sign escaped and a line feed, a carriage return and a tab written as their escapes.
 */
class KotlinTextDeterministicTest {

    @JUnitTest
    fun `a plain text is quoted unchanged`() {
        assertEquals("\"plain\"", kotlinString("plain"))
    }

    @JUnitTest
    fun `the empty string is two quotes`() {
        assertEquals("\"\"", kotlinString(""))
    }

    @JUnitTest
    fun `a backslash is escaped`() {
        assertEquals("\"a\\\\b\"", kotlinString("a\\b"))
    }

    @JUnitTest
    fun `a quote is escaped`() {
        assertEquals("\"a\\\"b\"", kotlinString("a\"b"))
    }

    @JUnitTest
    fun `a dollar sign is escaped`() {
        assertEquals("\"a\\\$b\"", kotlinString("a\$b"))
    }

    @JUnitTest
    fun `a line feed is written as backslash n`() {
        assertEquals("\"a\\nb\"", kotlinString("a\nb"))
    }

    @JUnitTest
    fun `a carriage return is written as backslash r`() {
        assertEquals("\"a\\rb\"", kotlinString("a\rb"))
    }

    @JUnitTest
    fun `a tab is written as backslash t`() {
        assertEquals("\"a\\tb\"", kotlinString("a\tb"))
    }
}
```

**`deterministic/build/FileRepositoryDeterministicTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [FileRepository]: the statement that declares it, with its directory as a file URI, and the
 * malformed names and groups it refuses.
 */
class FileRepositoryDeterministicTest {

    // An absolute path that is never created: Path.toUri ends the URI of an existing directory with a slash, so the
    // statement of a repository here is the same on every run.
    private val directory: Path = Path.of("").toAbsolutePath().resolve("file-repositories")

    private val first: Path get() = directory.resolve("a")

    @JUnitTest
    fun `the maven statement names the repository and its directory as a file URI`() {
        assertEquals(
            "maven { name = \"local\"; url = uri(\"${first.toUri()}\") }",
            FileRepository("local", first, setOf("g")).mavenStatement(),
        )
    }

    @JUnitTest
    fun `a file repository with a malformed name is refused`() {
        listOf("", " ", "my repo", "1repo", "-repo").forEach { name ->
            assertFailsWith<IllegalArgumentException>(name) { FileRepository(name, first, setOf("g1")) }
        }
    }

    @JUnitTest
    fun `a file repository with no group, a blank group or a group with whitespace is refused`() {
        listOf(emptySet(), setOf(""), setOf(" "), setOf("g1", "g 2"), setOf("g\t1")).forEach { groups ->
            assertFailsWith<IllegalArgumentException>(groups.toString()) { FileRepository("r1", first, groups) }
        }
    }
}
```

**`deterministic/build/PluginSourceDeterministicTest.kt`** begins

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.PluginSource
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [PluginSource]: what each of the two sources renders for a settings `repositories` block and for
 * a plugin request, the one `exclusiveContent` block of the published source with the union of its repositories' groups,
 * and the published sources and plugin requests it refuses.
 */
class PluginSourceDeterministicTest {

    // An absolute path that is never created: Path.toUri ends the URI of an existing directory with a slash, so the
    // statement of a repository here is the same on every run.
    private val directory: Path = Path.of("").toAbsolutePath().resolve("file-repositories")

    private val first: Path get() = directory.resolve("a")
    private val second: Path get() = directory.resolve("b")

    private fun published(vararg repositories: FileRepository): PluginSource.Published =
        PluginSource.Published(repositories.toList(), "1.0.0-SNAPSHOT")
```

and goes on with the tests of `PluginSourceComponentTest` but the two `FileRepositoryDeterministicTest` holds, in their
order and regions.

**`deterministic/build/SampleProjectDeterministicTest.kt`** begins

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [SampleProject] as a value: files added, replaced, removed and moved without changing the
 * original, the paths, directories, module names and Gradle properties it refuses, the exact text of the generated
 * settings for each plugin source, the files of the single-project and multi-project factories, and the resolution
 * report added to a build script.
 */
class SampleProjectDeterministicTest {

    // An absolute path that is never created: Path.toUri ends the URI of an existing directory with a slash, so the
    // statement of a repository here is the same on every run.
    private val directory: Path = Path.of("").toAbsolutePath().resolve("file-repositories")

    private fun published(): PluginSource.Published =
        PluginSource.Published(listOf(FileRepository("r1", directory.resolve("repo"), setOf("g1"))), "1.0.0-SNAPSHOT")

    private fun occurrences(text: String, part: String): Int = text.windowed(part.length).count { it == part }
```

and goes on with every test of `SampleProjectComponentTest` as commit 12 leaves it, in its order and regions. The four
cases commit 12 writes there, in place of `under refuses a blank directory and a trailing slash` and of `multiProject
refuses a blank root name, an empty module map and a blank module name`:

```kotlin
    @JUnitTest
    fun `under refuses a directory that would leave the workspace or ends with a slash`() {
        listOf("", " ", "producer/", "..", "../escaped", "a/../..", "/abs", "C:/tmp/escaped", "dir\\sub").forEach { path ->
            assertFailsWith<IllegalArgumentException>(path) { SampleProject.EMPTY.withFile("a.txt").under(path) }
        }
    }

    @JUnitTest
    fun `under accepts a nested directory and a name that only holds two dots`() {
        assertEquals(setOf("a/b/f.txt"), SampleProject.EMPTY.withFile("f.txt").under("a/b").files.keys)
        assertEquals(setOf("a/..b/f.txt"), SampleProject.EMPTY.withFile("f.txt").under("a/..b").files.keys)
    }
```

```kotlin
    @JUnitTest
    fun `multiProject refuses a blank root name, an empty module map and a module name that is not one directory and project name`() {
        assertFailsWith<IllegalArgumentException> {
            SampleProject.multiProject(PluginSource.Injected, " ", "", mapOf("core" to ""))
        }
        assertFailsWith<IllegalArgumentException> { SampleProject.multiProject(PluginSource.Injected, "sample", "", emptyMap()) }
        listOf("", " ", "../outside", "a/b", "a\\b", "a:b", ".", "..", ".gradle", "-a").forEach { module ->
            assertFailsWith<IllegalArgumentException>(module) {
                SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("core" to "", module to ""))
            }
        }
    }

    @JUnitTest
    fun `multiProject accepts module names of letters, digits, dots, underscores and hyphens`() {
        val modules = listOf("core", "m.1", "first-module", "x_y", "2nd")

        val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules.associateWith { "" })

        assertEquals(modules.map { "$it/build.gradle.kts" }.toSet(), sample.files.keys.filter { '/' in it }.toSet())
    }
```

and the case commit 13 adds after `plugin management statements come first and includes follow the root name`:

```kotlin
    @JUnitTest
    fun `a plugin management statement of several lines is indented line by line and an empty line stays empty`() {
        val settings = SampleProject.settings(
            PluginSource.Injected,
            "sample",
            pluginManagementStatements = listOf("first()\n\nsecond()"),
        )

        assertTrue(settings.startsWith("pluginManagement {\n    first()\n\n    second()\n    repositories {\n"), settings)
    }
```

**`deterministic/build/NestedBuildDeterministicTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [NestedBuild.scrubbedEnvironment] on a map the test gives: the `ORG_GRADLE_PROJECT_*` variables
 * are removed in either case, the others are kept, and the map given is left unchanged.
 */
class NestedBuildDeterministicTest {

    @JUnitTest
    fun `the scrub removes the prefixed variables in either case and keeps the others`() {
        val source = mapOf(
            "ORG_GRADLE_PROJECT_a" to "1",
            "org_gradle_project_b" to "2",
            "ORG_GRADLE_OTHER" to "3",
            "PATH" to "4",
        )

        assertEquals(mapOf("ORG_GRADLE_OTHER" to "3", "PATH" to "4"), NestedBuild.scrubbedEnvironment(source))
    }

    @JUnitTest
    fun `the scrub leaves its input unchanged`() {
        val source = mapOf("ORG_GRADLE_PROJECT_a" to "1", "PATH" to "4")

        NestedBuild.scrubbedEnvironment(source)

        assertEquals(mapOf("ORG_GRADLE_PROJECT_a" to "1", "PATH" to "4"), source)
    }
}
```

**`deterministic/build/ThrowawayPgpKeyDeterministicTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [ThrowawayPgpKey.asPropertyValue]: each line feed of a text is written as the two characters
 * `\n`, and each carriage return is dropped.
 */
class ThrowawayPgpKeyDeterministicTest {

    @JUnitTest
    fun `the property value writes each line feed as two characters and drops carriage returns`() {
        assertEquals("a\\nb\\nc\\n", ThrowawayPgpKey.asPropertyValue("a\r\nb\nc\n"))
    }
}
```

**`deterministic/build/ResolutionReportDeterministicTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ResolutionReport
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [ResolutionReport]'s script and statements: the report script it carries as a resource registers
 * the report task and holds no placeholder, the script's file name, and the statements that apply the script.
 */
class ResolutionReportDeterministicTest {

    @JUnitTest
    fun `the script registers the report task and holds no placeholder`() {
        val script = ResolutionReport.script

        assertTrue(script.isNotEmpty())
        assertTrue("tasks.register(\"resolutionReport\")" in script, script)
        assertFalse("\${DOLLAR}" in script, script)
    }

    @JUnitTest
    fun `the script file is named for the report`() {
        assertEquals("resolution-report.gradle.kts", ResolutionReport.SCRIPT_FILE)
    }

    @JUnitTest
    fun `the apply statement is the two statements`() {
        assertEquals(
            "extra[\"resolutionReport.configurations\"] =\n" +
                "    listOf(\"a\", \"b\")\n" +
                "apply(from = rootProject.file(\"resolution-report.gradle.kts\"))\n",
            ResolutionReport.applyStatement(listOf("a", "b")),
        )
    }
}
```

**`deterministic/build/ModuleMetadataDeterministicTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the text of a [ModuleMetadata.Dependency]: its coordinates, then its required version or an
 * asterisk when none is required, then its strict version when it has one.
 */
class ModuleMetadataDeterministicTest {

    @JUnitTest
    fun `a dependency with a required version is its coordinates and the version`() {
        assertEquals("g:m:1.0", ModuleMetadata.Dependency("g", "m", "1.0", null).toString())
    }

    @JUnitTest
    fun `a dependency with no required version is its coordinates and an asterisk`() {
        assertEquals("g:m:*", ModuleMetadata.Dependency("g", "m", null, null).toString())
    }

    @JUnitTest
    fun `a strict dependency adds its strict version`() {
        assertEquals("g:m:[1,2) strictly 1.5", ModuleMetadata.Dependency("g", "m", "[1,2)", "1.5").toString())
    }
}
```

**`deterministic/build/PomFileDeterministicTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PomFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the text of a [PomFile.Dependency]: its coordinates with its scope and optional flag, a value the
 * POM does not write shown as `null`.
 */
class PomFileDeterministicTest {

    @JUnitTest
    fun `a dependency's text is its coordinates with its scope and optional flag`() {
        assertEquals("g:a:1.0 (scope=compile, optional=false)", PomFile.Dependency("g", "a", "1.0", "compile", false).toString())
        assertEquals("g:a:null (scope=null, optional=true)", PomFile.Dependency("g", "a", null, null, true).toString())
    }
}
```

**Stage `coverage`** (commits 18 to 23).

- **The repositories** (commit 18). `FileRepositoryDeterministicTest`, `PluginSourceDeterministicTest` and
  `SampleProjectDeterministicTest` lose the fixed path and its comment, and their `3.1` import `java.nio.file.Path`
  gives way to `java.net.URI`: each repository takes a literal URI through the primary constructor, and every statement
  a case expects is written out. `FileRepositoryDeterministicTest`, in full:

  ```kotlin
  package com.spartanlabs.testing.deterministic.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.FileRepository
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.net.URI
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - [FileRepository]: the statement that declares it, with its URL written as the value holds it
   * and quoted for Kotlin, and the names and groups it accepts and refuses.
   */
  class FileRepositoryDeterministicTest {

      @JUnitTest
      fun `the maven statement names the repository and its URL`() {
          assertEquals(
              "maven { name = \"local\"; url = uri(\"file:///file-repositories/a/\") }",
              FileRepository("local", FIRST, setOf("g")).mavenStatement(),
          )
      }

      @JUnitTest
      fun `a dollar sign in the URL is escaped`() {
          assertEquals(
              "maven { name = \"local\"; url = uri(\"file:///a/b\\\$c/\") }",
              FileRepository("local", URI("file:///a/b\$c/"), setOf("g")).mavenStatement(),
          )
      }

      @JUnitTest
      fun `a name of a letter followed by letters, digits, underscores, dots and hyphens is accepted`() {
          listOf("x", "r_1", "a.b", "Repo-2").forEach { name ->
              assertEquals(name, FileRepository(name, FIRST, setOf("g1")).name)
          }
      }

      @JUnitTest
      fun `a file repository with a malformed name is refused`() {
          listOf("", " ", "my repo", "1repo", "-repo", "_repo", ".repo").forEach { name ->
              assertFailsWith<IllegalArgumentException>(name) { FileRepository(name, FIRST, setOf("g1")) }
          }
      }

      @JUnitTest
      fun `a file repository with no group, a blank group or a group with whitespace is refused`() {
          listOf(emptySet(), setOf(""), setOf(" "), setOf("g1", "g 2"), setOf("g\t1")).forEach { groups ->
              assertFailsWith<IllegalArgumentException>(groups.toString()) { FileRepository("r1", FIRST, groups) }
          }
      }

      private companion object {
          val FIRST: URI = URI("file:///file-repositories/a/")
      }
  }
  ```

  `PluginSourceDeterministicTest`, in full as stage `coverage` leaves it, all of its changes commit 18's: the two
  repositories' literal URIs, the expected lines that write them, no case of a directory's URI, which
  `FileRepositoryComponentTest` shows, and the case of an escaped id and version:

  ```kotlin
  package com.spartanlabs.testing.deterministic.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.FileRepository
  import com.spartanlabs.testing.support.build.PluginSource
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.net.URI
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - [PluginSource]: what each of the two sources renders for a settings `repositories` block and for
   * a plugin request, the one `exclusiveContent` block of the published source with the union of its repositories' groups,
   * and the published sources and plugin requests it refuses.
   */
  class PluginSourceDeterministicTest {

      private val first: URI = URI("file:///file-repositories/a/")
      private val second: URI = URI("file:///file-repositories/b/")

      private fun published(vararg repositories: FileRepository): PluginSource.Published =
          PluginSource.Published(repositories.toList(), "1.0.0-SNAPSHOT")

      //region the injected source
      @JUnitTest
      fun `injected - the classpath is injected`() {
          assertTrue(PluginSource.Injected.injectsClasspath)
      }

      @JUnitTest
      fun `injected - the repositories are Maven Central alone`() {
          assertEquals(listOf("mavenCentral()"), PluginSource.Injected.repositoryStatements())
      }

      @JUnitTest
      fun `injected - a plugin is requested by its id alone`() {
          assertEquals("id(\"a.b\")", PluginSource.Injected.pluginRequest("a.b"))
          assertEquals("id(\"a.b\") apply false", PluginSource.Injected.pluginRequest("a.b", apply = false))
      }
      //endregion

      //region the published source
      @JUnitTest
      fun `published - the classpath is not injected`() {
          assertFalse(published(FileRepository("r1", first, setOf("g1"))).injectsClasspath)
      }

      @JUnitTest
      fun `published - a plugin is requested at the version`() {
          val source = published(FileRepository("r1", first, setOf("g1")))

          assertEquals("id(\"a.b\") version \"1.0.0-SNAPSHOT\"", source.pluginRequest("a.b"))
          assertEquals("id(\"a.b\") version \"1.0.0-SNAPSHOT\" apply false", source.pluginRequest("a.b", apply = false))
      }

      @JUnitTest
      fun `published - one repository renders one exclusive content block and then Maven Central`() {
          val source = published(FileRepository("r1", first, setOf("g1", "g2")))

          assertEquals(
              listOf(
                  "exclusiveContent {",
                  "    forRepositories(",
                  "        maven { name = \"r1\"; url = uri(\"file:///file-repositories/a/\") },",
                  "    )",
                  "    filter {",
                  "        includeGroupAndSubgroups(\"g1\")",
                  "        includeGroupAndSubgroups(\"g2\")",
                  "    }",
                  "}",
                  "mavenCentral()",
              ),
              source.repositoryStatements(),
          )
      }

      @JUnitTest
      fun `published - two repositories share one block and each group is listed once in first-seen order`() {
          val source = published(
              FileRepository("r1", first, setOf("g1", "g2")),
              FileRepository("r2", second, setOf("g2", "g3")),
          )

          assertEquals(
              listOf(
                  "exclusiveContent {",
                  "    forRepositories(",
                  "        maven { name = \"r1\"; url = uri(\"file:///file-repositories/a/\") },",
                  "        maven { name = \"r2\"; url = uri(\"file:///file-repositories/b/\") },",
                  "    )",
                  "    filter {",
                  "        includeGroupAndSubgroups(\"g1\")",
                  "        includeGroupAndSubgroups(\"g2\")",
                  "        includeGroupAndSubgroups(\"g3\")",
                  "    }",
                  "}",
                  "mavenCentral()",
              ),
              source.repositoryStatements(),
          )
          assertEquals(listOf("g1", "g2", "g3"), source.groups.toList())
      }

      @JUnitTest
      fun `no statement of either source mentions the plugin portal`() {
          val statements = PluginSource.Injected.repositoryStatements() +
              published(FileRepository("r1", first, setOf("g1")), FileRepository("r2", second, setOf("g2"))).repositoryStatements()

          statements.forEach { assertFalse("gradlePluginPortal" in it, it) }
      }

      @JUnitTest
      fun `published - a dollar sign in a group is escaped`() {
          val statements = published(FileRepository("r1", first, setOf("g\$h"))).repositoryStatements()

          assertTrue("        includeGroupAndSubgroups(\"g\\\$h\")" in statements, statements.toString())
      }

      @JUnitTest
      fun `both sources escape a plugin id and the published one its version`() {
          val source = PluginSource.Published(listOf(FileRepository("r1", first, setOf("g1"))), "1\$0\"\\")

          assertEquals("id(\"a\\\$b\\\"c\\\\d\")", PluginSource.Injected.pluginRequest("a\$b\"c\\d"))
          assertEquals("id(\"a\\\$b\\\"c\\\\d\") version \"1\\\$0\\\"\\\\\"", source.pluginRequest("a\$b\"c\\d"))
      }
      //endregion

      //region programmer errors
      @JUnitTest
      fun `a published source with no repository is refused`() {
          assertFailsWith<IllegalArgumentException> { PluginSource.Published(emptyList(), "1.0.0-SNAPSHOT") }
      }

      @JUnitTest
      fun `a published source with two repositories named alike is refused`() {
          assertFailsWith<IllegalArgumentException> {
              published(FileRepository("r1", first, setOf("g1")), FileRepository("r1", second, setOf("g2")))
          }
      }

      @JUnitTest
      fun `a published source with a blank version or a version with whitespace is refused`() {
          listOf("", " ", "1.0.0 SNAPSHOT").forEach { version ->
              assertFailsWith<IllegalArgumentException>(version) {
                  PluginSource.Published(listOf(FileRepository("r1", first, setOf("g1"))), version)
              }
          }
      }

      @JUnitTest
      fun `a plugin request with a blank id or an id with whitespace is refused by both sources`() {
          val sources = listOf(PluginSource.Injected, published(FileRepository("r1", first, setOf("g1"))))

          sources.forEach { source ->
              listOf("", " ", "a b").forEach { id ->
                  assertFailsWith<IllegalArgumentException>("$source '$id'") { source.pluginRequest(id) }
              }
          }
      }
      //endregion
  }
  ```

- **`SampleProjectDeterministicTest`** (commits 18, 20, 21 and 22), in full as stage `coverage` leaves it. Commit 18
  gives it the repository's literal URI, the settings it expects with that URI written out and the case
  `an included module's name is escaped`; commit 20 the refusals of a device's name, of a module name that ends with a
  dot and of `buildSrc` in any case, in
  `multiProject refuses a blank root name, an empty module map and a module name that is not one directory and project name or is a device`
  with its three messages, in the names
  `multiProject accepts module names of letters, digits, dots, underscores and hyphens` takes, `buildSrc2` among them,
  and in the cases `withFile and under refuse a name Windows keeps for a device, in any segment and any case` and
  `withFile accepts a name that only begins like a device or has one as its extension`; commit 21
  `withResolutionReport refuses an empty list of configurations`; and commit 22
  `multiProject takes other gradle properties`,
  `files keep the order they were added in and a replaced file its place, through under and withoutFile too` and
  `withResolutionReport names a named build script the sample does not hold and the paths it holds`. The class KDoc's
  words on devices and on `buildSrc` are commit 20's and those on the order of its files commit 22's:

  ```kotlin
  package com.spartanlabs.testing.deterministic.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.FileRepository
  import com.spartanlabs.testing.support.build.PluginSource
  import com.spartanlabs.testing.support.build.ResolutionReport
  import com.spartanlabs.testing.support.build.SampleProject
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.net.URI
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - [SampleProject] as a value: files added, replaced, removed and moved without changing the
   * original, the paths, directories, module names and Gradle properties it refuses, names Windows keeps for devices and
   * Gradle's `buildSrc` among them, the order of its files, the exact text of the generated settings for each plugin
   * source, the files of the single-project and multi-project factories, and the resolution report added to a build
   * script.
   */
  class SampleProjectDeterministicTest {

      private val repository: URI = URI("file:///file-repositories/repo/")

      private fun published(): PluginSource.Published =
          PluginSource.Published(listOf(FileRepository("r1", repository, setOf("g1"))), "1.0.0-SNAPSHOT")

      private fun occurrences(text: String, part: String): Int = text.windowed(part.length).count { it == part }

      //region files
      @JUnitTest
      fun `the empty sample holds no file`() {
          assertEquals(emptyMap(), SampleProject.EMPTY.files)
      }

      @JUnitTest
      fun `withFile adds and replaces and leaves the original unchanged`() {
          val original = SampleProject.EMPTY.withFile("a.txt", "first")

          val added = original.withFile("dir/b.txt", "second")
          val replaced = added.withFile("a.txt", "third")

          assertEquals(mapOf("a.txt" to "first"), original.files)
          assertEquals(mapOf("a.txt" to "first", "dir/b.txt" to "second"), added.files)
          assertEquals(mapOf("a.txt" to "third", "dir/b.txt" to "second"), replaced.files)
      }

      @JUnitTest
      fun `withFile writes an empty file by default`() {
          assertEquals(mapOf("empty.txt" to ""), SampleProject.EMPTY.withFile("empty.txt").files)
      }

      @JUnitTest
      fun `withFile refuses a blank, absolute, parent-bearing or backslash path`() {
          listOf("", " ", "/etc/passwd", "C:/dir/a.txt", "../a.txt", "dir/../../a.txt", "dir\\a.txt").forEach { path ->
              assertFailsWith<IllegalArgumentException>(path) { SampleProject.EMPTY.withFile(path, "text") }
          }
      }

      @JUnitTest
      fun `withFile accepts a name that only holds two dots`() {
          assertEquals(setOf("dir/a..b.txt"), SampleProject.EMPTY.withFile("dir/a..b.txt").files.keys)
      }

      @JUnitTest
      fun `withoutFile removes a file and leaves the original unchanged`() {
          val original = SampleProject.EMPTY.withFile("a.txt", "first").withFile("b.txt", "second")

          val removed = original.withoutFile("a.txt")

          assertEquals(mapOf("b.txt" to "second"), removed.files)
          assertEquals(setOf("a.txt", "b.txt"), original.files.keys)
      }

      @JUnitTest
      fun `withoutFile names the path of an absent file`() {
          val failure = assertFailsWith<NoSuchElementException> { SampleProject.EMPTY.withFile("a.txt").withoutFile("b.txt") }

          assertTrue("b.txt" in failure.message.orEmpty(), failure.message)
          assertTrue("a.txt" in failure.message.orEmpty(), failure.message)
      }

      @JUnitTest
      fun `files keep the order they were added in and a replaced file its place, through under and withoutFile too`() {
          val sample = SampleProject.EMPTY.withFile("b.txt").withFile("a.txt").withFile("c.txt").withFile("b.txt", "again")

          assertEquals(listOf("b.txt", "a.txt", "c.txt"), sample.files.keys.toList())
          assertEquals(listOf("x/b.txt", "x/a.txt", "x/c.txt"), sample.under("x").files.keys.toList())
          assertEquals(listOf("b.txt", "c.txt"), sample.withoutFile("a.txt").files.keys.toList())
      }

      @JUnitTest
      fun `under moves every file and leaves the original unchanged`() {
          val original = SampleProject.EMPTY.withFile("a.txt", "first").withFile("dir/b.txt", "second")

          val moved = original.under("producer")

          assertEquals(mapOf("producer/a.txt" to "first", "producer/dir/b.txt" to "second"), moved.files)
          assertEquals(setOf("a.txt", "dir/b.txt"), original.files.keys)
      }

      @JUnitTest
      fun `under refuses a directory that would leave the workspace or ends with a slash`() {
          listOf("", " ", "producer/", "..", "../escaped", "a/../..", "/abs", "C:/tmp/escaped", "dir\\sub").forEach { path ->
              assertFailsWith<IllegalArgumentException>(path) { SampleProject.EMPTY.withFile("a.txt").under(path) }
          }
      }

      @JUnitTest
      fun `under accepts a nested directory and a name that only holds two dots`() {
          assertEquals(setOf("a/b/f.txt"), SampleProject.EMPTY.withFile("f.txt").under("a/b").files.keys)
          assertEquals(setOf("a/..b/f.txt"), SampleProject.EMPTY.withFile("f.txt").under("a/..b").files.keys)
      }

      @JUnitTest
      fun `withFile and under refuse a name Windows keeps for a device, in any segment and any case`() {
          listOf("NUL", "nul.txt", "dir/con", "Aux.tar.gz", "com1", "LPT9.log", "NUL .txt", "com¹").forEach { path ->
              assertFailsWith<IllegalArgumentException>(path) { SampleProject.EMPTY.withFile(path) }
          }
          listOf("nul", "x/con").forEach { directory ->
              assertFailsWith<IllegalArgumentException>(directory) { SampleProject.EMPTY.withFile("a.txt").under(directory) }
          }
          assertEquals(
              "A sample file's path holds a name Windows keeps for a device: 'dir/con'",
              assertFailsWith<IllegalArgumentException> { SampleProject.EMPTY.withFile("dir/con") }.message,
          )
      }

      @JUnitTest
      fun `withFile accepts a name that only begins like a device or has one as its extension`() {
          val paths = listOf("nullable.txt", "console.txt", "com10.txt", "lpt.txt", "auxiliary/a.txt", "a.nul")

          val sample = paths.fold(SampleProject.EMPTY) { sample, path -> sample.withFile(path) }

          assertEquals(paths, sample.files.keys.toList())
      }
      //endregion

      //region Gradle properties
      @JUnitTest
      fun `withGradleProperty creates gradle properties when absent`() {
          assertEquals(mapOf("gradle.properties" to "key=value\n"), SampleProject.EMPTY.withGradleProperty("key", "value").files)
      }

      @JUnitTest
      fun `withGradleProperty appends a line to the existing text`() {
          val sample = SampleProject.EMPTY.withFile("gradle.properties", "first=1\n")

          assertEquals("first=1\nkey=value\n", sample.withGradleProperty("key", "value").files["gradle.properties"])
          assertEquals("first=1\n", sample.files["gradle.properties"])
      }

      @JUnitTest
      fun `withGradleProperty appends after a line break when the existing text lacks one`() {
          val sample = SampleProject.EMPTY.withFile("gradle.properties", "first=1")

          assertEquals("first=1\nkey=value\n", sample.withGradleProperty("key", "value").files["gradle.properties"])
      }

      @JUnitTest
      fun `withGradleProperty writes the value as given`() {
          val sample = SampleProject.EMPTY.withGradleProperty("key", "line one\\nline two = 3")

          assertEquals("key=line one\\nline two = 3\n", sample.files["gradle.properties"])
      }

      @JUnitTest
      fun `withGradleProperty refuses a blank key and a key with whitespace, an equals sign or a colon`() {
          listOf("", " ", "a b", "a\tb", "a=b", "a:b").forEach { key ->
              assertFailsWith<IllegalArgumentException>(key) { SampleProject.EMPTY.withGradleProperty(key, "value") }
          }
      }

      @JUnitTest
      fun `withGradleProperty refuses a value with a line break`() {
          listOf("a\nb", "a\rb", "a\r\nb").forEach { value ->
              assertFailsWith<IllegalArgumentException> { SampleProject.EMPTY.withGradleProperty("key", value) }
          }
      }
      //endregion

      //region settings
      @JUnitTest
      fun `the settings of the injected source are exactly the two sections and the root name`() {
          assertEquals(
              """
              pluginManagement {
                  repositories {
                      mavenCentral()
                  }
              }

              dependencyResolutionManagement {
                  repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
                  repositories {
                      mavenCentral()
                  }
              }

              rootProject.name = "sample"
              """.trimIndent() + "\n",
              SampleProject.settings(PluginSource.Injected, "sample"),
          )
      }

      @JUnitTest
      fun `plugin management statements come first and includes follow the root name`() {
          assertEquals(
              """
              pluginManagement {
                  includeBuild("build-logic")
                  repositories {
                      mavenCentral()
                  }
              }

              dependencyResolutionManagement {
                  repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
                  repositories {
                      mavenCentral()
                  }
              }

              rootProject.name = "sample"
              include("core")
              include("extras")
              """.trimIndent() + "\n",
              SampleProject.settings(
                  PluginSource.Injected,
                  "sample",
                  includes = listOf("core", "extras"),
                  pluginManagementStatements = listOf("includeBuild(\"build-logic\")"),
              ),
          )
      }

      @JUnitTest
      fun `a plugin management statement of several lines is indented line by line and an empty line stays empty`() {
          val settings = SampleProject.settings(
              PluginSource.Injected,
              "sample",
              pluginManagementStatements = listOf("first()\n\nsecond()"),
          )

          assertTrue(settings.startsWith("pluginManagement {\n    first()\n\n    second()\n    repositories {\n"), settings)
      }

      @JUnitTest
      fun `the settings of the published source hold its repositories in both sections`() {
          assertEquals(
              """
              pluginManagement {
                  repositories {
                      exclusiveContent {
                          forRepositories(
                              maven { name = "r1"; url = uri("file:///file-repositories/repo/") },
                          )
                          filter {
                              includeGroupAndSubgroups("g1")
                          }
                      }
                      mavenCentral()
                  }
              }

              dependencyResolutionManagement {
                  repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
                  repositories {
                      exclusiveContent {
                          forRepositories(
                              maven { name = "r1"; url = uri("file:///file-repositories/repo/") },
                          )
                          filter {
                              includeGroupAndSubgroups("g1")
                          }
                      }
                      mavenCentral()
                  }
              }

              rootProject.name = "consumer"
              """.trimIndent() + "\n",
              SampleProject.settings(published(), "consumer"),
          )
      }

      @JUnitTest
      fun `the settings of the published source hold two exclusive content blocks, one repositories mode and no plugin portal`() {
          val settings = SampleProject.settings(published(), "consumer")

          assertEquals(2, occurrences(settings, "exclusiveContent {"))
          assertEquals(1, occurrences(settings, "repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS"))
          assertFalse("gradlePluginPortal" in settings, settings)
      }

      @JUnitTest
      fun `the settings of the injected source fail on a project repository too`() {
          val settings = SampleProject.settings(PluginSource.Injected, "sample")

          assertEquals(1, occurrences(settings, "repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS"))
      }

      @JUnitTest
      fun `a root name with a quote and a dollar sign is escaped`() {
          val settings = SampleProject.settings(PluginSource.Injected, "a\"b\$c")

          assertTrue("rootProject.name = \"a\\\"b\\\$c\"\n" in settings, settings)
      }

      @JUnitTest
      fun `an included module's name is escaped`() {
          val settings = SampleProject.settings(PluginSource.Injected, "r", includes = listOf("a\$b"))

          assertTrue("include(\"a\\\$b\")\n" in settings, settings)
      }

      @JUnitTest
      fun `the settings refuse a blank root name`() {
          assertFailsWith<IllegalArgumentException> { SampleProject.settings(PluginSource.Injected, " ") }
      }
      //endregion

      //region factories
      @JUnitTest
      fun `the default gradle properties are the four lines`() {
          assertEquals(
              "org.gradle.configuration-cache=true\n" +
                  "org.gradle.vfs.watch=false\n" +
                  "kotlin.compiler.execution.strategy=in-process\n" +
                  "org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g\n",
              SampleProject.GRADLE_PROPERTIES,
          )
      }

      @JUnitTest
      fun `the file names are Gradle's`() {
          assertEquals("settings.gradle.kts", SampleProject.SETTINGS_FILE)
          assertEquals("build.gradle.kts", SampleProject.BUILD_SCRIPT_FILE)
          assertEquals("gradle.properties", SampleProject.GRADLE_PROPERTIES_FILE)
      }

      @JUnitTest
      fun `singleProject holds exactly the settings, the given script and the default gradle properties`() {
          val sample = SampleProject.singleProject(PluginSource.Injected, "sample", "plugins { java }\n")

          assertEquals(
              mapOf(
                  "settings.gradle.kts" to SampleProject.settings(PluginSource.Injected, "sample"),
                  "build.gradle.kts" to "plugins { java }\n",
                  "gradle.properties" to SampleProject.GRADLE_PROPERTIES,
              ),
              sample.files,
          )
      }

      @JUnitTest
      fun `singleProject takes other gradle properties`() {
          val sample = SampleProject.singleProject(PluginSource.Injected, "sample", "", gradleProperties = "a=b\n")

          assertEquals("a=b\n", sample.files["gradle.properties"])
      }

      @JUnitTest
      fun `multiProject takes other gradle properties`() {
          val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("core" to ""), gradleProperties = "a=b\n")

          assertEquals("a=b\n", sample.files["gradle.properties"])
      }

      @JUnitTest
      fun `singleProject refuses a blank root name`() {
          assertFailsWith<IllegalArgumentException> { SampleProject.singleProject(PluginSource.Injected, "", "") }
      }

      @JUnitTest
      fun `multiProject includes every module and holds each module's script and the root script`() {
          val sample = SampleProject.multiProject(
              PluginSource.Injected,
              "sample",
              "// root\n",
              mapOf("core" to "// core\n", "extras" to "// extras\n"),
          )

          assertEquals(
              mapOf(
                  "settings.gradle.kts" to SampleProject.settings(PluginSource.Injected, "sample", includes = listOf("core", "extras")),
                  "build.gradle.kts" to "// root\n",
                  "gradle.properties" to SampleProject.GRADLE_PROPERTIES,
                  "core/build.gradle.kts" to "// core\n",
                  "extras/build.gradle.kts" to "// extras\n",
              ),
              sample.files,
          )
          assertTrue("include(\"core\")\ninclude(\"extras\")\n" in sample.files.getValue("settings.gradle.kts"))
      }

      @JUnitTest
      fun `multiProject refuses a blank root name, an empty module map and a module name that is not one directory and project name or is a device`() {
          assertFailsWith<IllegalArgumentException> {
              SampleProject.multiProject(PluginSource.Injected, " ", "", mapOf("core" to ""))
          }
          assertFailsWith<IllegalArgumentException> { SampleProject.multiProject(PluginSource.Injected, "sample", "", emptyMap()) }
          listOf(
              "", " ", "../outside", "a/b", "a\\b", "a:b", ".", "..", ".gradle", "-a", "a.", "a..", "buildSrc", "BuildSrc", "nul", "Com1",
          ).forEach { module ->
              assertFailsWith<IllegalArgumentException>(module) {
                  SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("core" to "", module to ""))
              }
          }
          assertEquals(
              "A module's name is a letter or digit, followed by letters, digits, '.', '_' or '-' and not ending with '.': 'a.'",
              assertFailsWith<IllegalArgumentException> {
                  SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("a." to ""))
              }.message,
          )
          assertEquals(
              "A module's name is the one Gradle keeps for the build logic, 'buildSrc' in any case: 'BuildSrc'",
              assertFailsWith<IllegalArgumentException> {
                  SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("BuildSrc" to ""))
              }.message,
          )
          assertEquals(
              "A module's name holds a name Windows keeps for a device: 'nul'",
              assertFailsWith<IllegalArgumentException> {
                  SampleProject.multiProject(PluginSource.Injected, "sample", "", mapOf("nul" to ""))
              }.message,
          )
      }

      @JUnitTest
      fun `multiProject accepts module names of letters, digits, dots, underscores and hyphens`() {
          val modules = listOf("core", "m.1", "first-module", "x_y", "2nd", "a", "x-", "y_", "buildSrc2")

          val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "", modules.associateWith { "" })

          assertEquals(modules.map { "$it/build.gradle.kts" }.toSet(), sample.files.keys.filter { '/' in it }.toSet())
      }
      //endregion

      //region the resolution report
      @JUnitTest
      fun `withResolutionReport adds the report script and appends the statements to the build script`() {
          val original = SampleProject.singleProject(PluginSource.Injected, "sample", "plugins { java }\n")

          val sample = original.withResolutionReport(listOf("compileClasspath", "runtimeClasspath"))

          assertEquals(ResolutionReport.script, sample.files["resolution-report.gradle.kts"])
          assertEquals(
              "plugins { java }\n" +
                  "\n" +
                  "extra[\"resolutionReport.configurations\"] =\n" +
                  "    listOf(\"compileClasspath\", \"runtimeClasspath\")\n" +
                  "apply(from = rootProject.file(\"resolution-report.gradle.kts\"))\n",
              sample.files["build.gradle.kts"],
          )
          assertEquals("plugins { java }\n", original.files["build.gradle.kts"])
          assertFalse("resolution-report.gradle.kts" in original.files)
      }

      @JUnitTest
      fun `withResolutionReport appends to the build script named`() {
          val sample = SampleProject.multiProject(PluginSource.Injected, "sample", "// root\n", mapOf("core" to "// core\n"))
              .withResolutionReport(listOf("runtimeClasspath"), buildScript = "core/build.gradle.kts")

          assertEquals("// root\n", sample.files["build.gradle.kts"])
          assertEquals("// core\n\n" + ResolutionReport.applyStatement(listOf("runtimeClasspath")), sample.files["core/build.gradle.kts"])
          assertEquals(ResolutionReport.script, sample.files["resolution-report.gradle.kts"])
      }

      @JUnitTest
      fun `withResolutionReport names the build script the sample does not hold`() {
          val failure = assertFailsWith<NoSuchElementException> {
              SampleProject.EMPTY.withFile("settings.gradle.kts").withResolutionReport(listOf("runtimeClasspath"))
          }

          assertTrue("build.gradle.kts" in failure.message.orEmpty(), failure.message)
      }

      @JUnitTest
      fun `withResolutionReport names a named build script the sample does not hold and the paths it holds`() {
          val failure = assertFailsWith<NoSuchElementException> {
              SampleProject.EMPTY.withFile("settings.gradle.kts").withFile("core/build.gradle.kts")
                  .withResolutionReport(listOf("runtimeClasspath"), buildScript = "app/build.gradle.kts")
          }

          assertEquals(
              "The sample holds no build script 'app/build.gradle.kts': [settings.gradle.kts, core/build.gradle.kts]",
              failure.message,
          )
      }

      @JUnitTest
      fun `withResolutionReport refuses an empty list of configurations`() {
          assertFailsWith<IllegalArgumentException> {
              SampleProject.singleProject(PluginSource.Injected, "sample", "").withResolutionReport(emptyList())
          }
      }
      //endregion
  }
  ```

- **`NestedBuildDeterministicTest`** (commit 21: the case of the scrub's prefixes, and the class KDoc, which names
  what the scrub removes and keeps), in full:

  ```kotlin
  package com.spartanlabs.testing.deterministic.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.NestedBuild
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - [NestedBuild.scrubbedEnvironment] on a map the test gives: a variable whose name starts with
   * `ORG_GRADLE_PROJECT_`, in any case, is removed, the bare prefix among them; the others are kept, a name that only
   * holds the prefix further in, or lacks its last underscore, among them; and the map given is left unchanged.
   */
  class NestedBuildDeterministicTest {

      @JUnitTest
      fun `the scrub removes the prefixed variables in either case and keeps the others`() {
          val source = mapOf(
              "ORG_GRADLE_PROJECT_a" to "1",
              "org_gradle_project_b" to "2",
              "ORG_GRADLE_OTHER" to "3",
              "PATH" to "4",
          )

          assertEquals(mapOf("ORG_GRADLE_OTHER" to "3", "PATH" to "4"), NestedBuild.scrubbedEnvironment(source))
      }

      @JUnitTest
      fun `the scrub leaves its input unchanged`() {
          val source = mapOf("ORG_GRADLE_PROJECT_a" to "1", "PATH" to "4")

          NestedBuild.scrubbedEnvironment(source)

          assertEquals(mapOf("ORG_GRADLE_PROJECT_a" to "1", "PATH" to "4"), source)
      }

      @JUnitTest
      fun `the scrub removes a name that starts with the prefix in any case and the bare prefix, and keeps the others`() {
          val source = mapOf(
              "X_ORG_GRADLE_PROJECT_a" to "1",
              "ORG_GRADLE_PROJECT" to "2",
              "Org_Gradle_Project_c" to "3",
              "ORG_GRADLE_PROJECT_" to "4",
          )

          assertEquals(mapOf("X_ORG_GRADLE_PROJECT_a" to "1", "ORG_GRADLE_PROJECT" to "2"), NestedBuild.scrubbedEnvironment(source))
      }
  }
  ```

- **`ResolutionReportDeterministicTest`** (commit 21: `the apply statement refuses an empty list of configurations`,
  with `kotlin.test.assertFailsWith`; commit 22: the variant's text; the class KDoc's words on the statements are
  commit 21's and those on a variant's text commit 22's), in full:

  ```kotlin
  package com.spartanlabs.testing.deterministic.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ResolutionReport
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFailsWith
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - [ResolutionReport]'s script and statements: the report script it carries as a resource
   * registers the report task and holds no placeholder, the script's file name, and the statements that apply the script,
   * which refuse an empty list, and the text of a variant.
   */
  class ResolutionReportDeterministicTest {

      @JUnitTest
      fun `the script registers the report task and holds no placeholder`() {
          val script = ResolutionReport.script

          assertTrue(script.isNotEmpty())
          assertTrue("tasks.register(\"resolutionReport\")" in script, script)
          assertFalse("\${DOLLAR}" in script, script)
      }

      @JUnitTest
      fun `the script file is named for the report`() {
          assertEquals("resolution-report.gradle.kts", ResolutionReport.SCRIPT_FILE)
      }

      @JUnitTest
      fun `the apply statement is the two statements`() {
          assertEquals(
              "extra[\"resolutionReport.configurations\"] =\n" +
                  "    listOf(\"a\", \"b\")\n" +
                  "apply(from = rootProject.file(\"resolution-report.gradle.kts\"))\n",
              ResolutionReport.applyStatement(listOf("a", "b")),
          )
      }

      @JUnitTest
      fun `the apply statement refuses an empty list of configurations`() {
          val failure = assertFailsWith<IllegalArgumentException> { ResolutionReport.applyStatement(emptyList()) }

          assertEquals("A resolution report needs at least one configuration", failure.message)
      }

      @JUnitTest
      fun `a variant's text is its source, module, name and capabilities, without its attributes`() {
          val variant = ResolutionReport.ResolvedVariant(
              "module",
              "g:m:1",
              "apiElements",
              listOf("g:m:1", "g:extras:1"),
              mapOf("k" to "v"),
          )

          assertEquals("module g:m:1 apiElements [g:m:1, g:extras:1]", variant.toString())
      }
  }
  ```

- **`ThrowawayPgpKeyDeterministicTest`** (commit 19: the property form's case and the class KDoc), in full:

  ```kotlin
  package com.spartanlabs.testing.deterministic.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ThrowawayPgpKey
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - [ThrowawayPgpKey.asPropertyValue]: each line feed of a text is written as the two characters
   * `\n`, and each carriage return is dropped, alone or before a line feed; a text with neither is unchanged.
   */
  class ThrowawayPgpKeyDeterministicTest {

      @JUnitTest
      fun `the property value writes each line feed as two characters and drops carriage returns`() {
          assertEquals("a\\nb\\nc\\n", ThrowawayPgpKey.asPropertyValue("a\r\nb\nc\n"))
      }

      @JUnitTest
      fun `a lone carriage return is dropped, a text without a line break is unchanged and each empty line is kept`() {
          assertEquals("ab", ThrowawayPgpKey.asPropertyValue("a\rb\r"))
          assertEquals("abc", ThrowawayPgpKey.asPropertyValue("abc"))
          assertEquals("", ThrowawayPgpKey.asPropertyValue(""))
          assertEquals("\\n\\n", ThrowawayPgpKey.asPropertyValue("\n\n"))
      }
  }
  ```

- **`ModuleMetadataDeterministicTest`** (commit 22: the strict dependency's text and the class KDoc), in full:

  ```kotlin
  package com.spartanlabs.testing.deterministic.build

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.build.ModuleMetadata
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - the text of a [ModuleMetadata.Dependency]: its coordinates, then its required version or an
   * asterisk when none is required, and its strict version when it has one, after an asterisk when none is required.
   */
  class ModuleMetadataDeterministicTest {

      @JUnitTest
      fun `a dependency with a required version is its coordinates and the version`() {
          assertEquals("g:m:1.0", ModuleMetadata.Dependency("g", "m", "1.0", null).toString())
      }

      @JUnitTest
      fun `a dependency with no required version is its coordinates and an asterisk`() {
          assertEquals("g:m:*", ModuleMetadata.Dependency("g", "m", null, null).toString())
      }

      @JUnitTest
      fun `a strict dependency adds its strict version`() {
          assertEquals("g:m:[1,2) strictly 1.5", ModuleMetadata.Dependency("g", "m", "[1,2)", "1.5").toString())
      }

      @JUnitTest
      fun `a strict dependency with no required version has an asterisk before its strict version`() {
          assertEquals("g:m:* strictly 4.0", ModuleMetadata.Dependency("g", "m", null, "4.0").toString())
      }
  }
  ```
- **The test support** (commit 23), two new classes outside `deterministic/build/`.
  `deterministic/harness/PublishedFilesDeterministicTest.kt`, in full:

  ```kotlin
  package com.spartanlabs.testing.deterministic.harness

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.harness.moduleDirectory
  import com.spartanlabs.testing.support.harness.withoutChecksums
  //endregion

  //region 3. Utility / Catch-all
  // 3.1 Java Standard library
  import java.nio.file.Path
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - the pure helpers over a published module's files: the version directory of a module in a
   * Maven repository, and a list of file names without the checksum files beside them.
   */
  class PublishedFilesDeterministicTest {

      @JUnitTest
      fun `a module's directory is its group's segments, its artifact and its version under the repository`() {
          assertEquals(
              Path.of("repo", "sample", "group", "art", "1.0"),
              Path.of("repo").moduleDirectory("sample.group", "art", "1.0"),
          )
      }

      @JUnitTest
      fun `the checksum files go and the other names keep their order`() {
          assertEquals(
              listOf("b.jar", "a.pom", "c.module"),
              listOf("b.jar", "b.jar.md5", "a.pom", "a.pom.sha1", "c.module.sha256", "c.module.sha512", "c.module")
                  .withoutChecksums(),
          )
      }
  }
  ```

  `deterministic/buildlogic/ConventionSamplesDeterministicTest.kt`, in full:

  ```kotlin
  package com.spartanlabs.testing.deterministic.buildlogic

  //region 1. Organization Internal
  // 1.1 Spartan Laboratories
  import com.spartanlabs.testing.support.buildlogic.ConventionSamples
  //endregion

  //region 4. Programming Infrastructure and Support
  // 4.3 Testing
  import kotlin.test.assertEquals
  import kotlin.test.assertFalse
  import kotlin.test.assertTrue
  import org.junit.jupiter.api.Test as JUnitTest
  //endregion

  /**
   * Deterministic tests - the convention samples' files: each sample holds exactly its files, the settings name the root
   * project given, the classes of sample one's two declared sets check the TestKit properties and its component class
   * does not, and no sample's `gradle.properties` names a JDK.
   */
  class ConventionSamplesDeterministicTest {

      @JUnitTest
      fun `the Kotlin module sample holds exactly its files`() {
          assertEquals(
              setOf(
                  "settings.gradle.kts",
                  "gradle.properties",
                  "build.gradle.kts",
                  "resolution-report.gradle.kts",
                  "src/main/kotlin/sample/Greeter.kt",
                  "$TEST_SOURCES/integration/sample/GreeterIntegrationTest.kt",
                  "$TEST_SOURCES/nonfunctional/sample/GreeterNonFunctionalTest.kt",
                  "$TEST_SOURCES/component/sample/GreeterComponentTest.kt",
              ),
              ConventionSamples.kotlinModule().files.keys,
          )
      }

      @JUnitTest
      fun `the plugin module sample holds exactly its files`() {
          assertEquals(
              setOf(
                  "settings.gradle.kts",
                  "gradle.properties",
                  "build.gradle.kts",
                  "src/main/kotlin/sample/conventions/GreeterPlugin.kt",
                  "docs/dokka/styles/dokka-styles.css",
                  "docs/brand/spartan-laboratories-logo.png",
              ),
              ConventionSamples.pluginModule().files.keys,
          )
      }

      @JUnitTest
      fun `the settings name the root project given`() {
          val settings = ConventionSamples.settings("x")

          assertTrue("rootProject.name = \"x\"\n" in settings, settings)
      }

      @JUnitTest
      fun `the classes of the two declared sets check the TestKit properties and the component class does not`() {
          val files = ConventionSamples.kotlinModule().files

          listOf("integration/sample/GreeterIntegrationTest.kt", "nonfunctional/sample/GreeterNonFunctionalTest.kt").forEach { path ->
              val text = files.getValue("$TEST_SOURCES/$path")
              assertTrue("fun theNestedBuildPropertiesAreSet()" in text, text)
              assertTrue("\"buildframework.testkit.home\"" in text, text)
              assertTrue("\"buildframework.testkit.projects\"" in text, text)
          }
          assertFalse("theNestedBuildPropertiesAreSet" in files.getValue("$TEST_SOURCES/component/sample/GreeterComponentTest.kt"))
      }

      @JUnitTest
      fun `no sample's Gradle properties name a JDK`() {
          listOf(ConventionSamples.kotlinModule(), ConventionSamples.pluginModule()).forEach { sample ->
              val properties = sample.files.getValue("gradle.properties")
              listOf("java.home", "toolchain", "installations").forEach { word -> assertFalse(word in properties, properties) }
          }
      }

      private companion object {
          const val TEST_SOURCES = "src/test/kotlin/com/spartanlabs/testing"
      }
  }
  ```

  Both read only values the test support computes; `kotlinModule()` also reads the report script, a resource of the
  module.

### Integration set

Run by `./gradlew :test-harness:integrationTest`; nested builds. `integration/build/NestedBuildSmokeIntegrationTest` has
nineteen methods over eight builds (section 6.8, which gives the class in full: method 12 from stage `sets`, commit 15;
methods 15 to 19, the builds `consumer-two` and `consumer-managed` and the changes to methods 7 and 11 to 14 from stage
`coverage`, commit 25), `integration/buildlogic/KotlinModuleConventionsIntegrationTest` five and
`integration/buildlogic/PluginModuleConventionsIntegrationTest` seven (6.9, which gives both in full; stage `coverage`
gives the first the comment of its first method, commit 23, and the second its method on the published POM, metadata and
module metadata and its class KDoc, commit 22). Sample one's own tests run inside the nested build and show the TestKit
properties (`buildframework.testkit.home`, `buildframework.testkit.projects`) as set by
`buildframework.nested-build-tests`, in the classes of both its declared sets (stage `coverage`, commit 23).

### Nonfunctional set

Run by `./gradlew :test-harness:nonfunctionalTest`. `nonfunctional/buildlogic/ConfigurationCacheNonFunctionalTest`
(6.9), and the security controls and the report's cache of section 6.7, in `nonfunctional/build/` (stage `sets`, commit
14; stage `coverage`, commits 17, 19, 22 and 24), each of these in full below as stage `coverage` leaves it:

| Class | Tests | Asserts |
|---|---|---|
| `NestedBuildNonFunctionalTest` | 6 | A Gradle project property planted in the test JVM's environment through an `ORG_GRADLE_PROJECT_*` variable reaches no nested build that `build` or `run` starts, through either constructor, while a variable without the prefix does; the same build reads the property when its variable is passed back, over the value of the workspace's `gradle.properties`; and the lines a nested build logs name its directory and its command and no variable. Seven nested builds of a sample that applies no plugin. |
| `ThrowawayPgpKeyNonFunctionalTest` | 3 | Generating a key, a generation that fails, and the writing of a sample whose `gradle.properties` holds a key and its passphrase log neither the key nor the passphrase, at any level. |
| `PomFileNonFunctionalTest` | 1 | A POM that declares an external entity naming a file is refused, and no message of the failure holds the file's text. |
| `TestReportsNonFunctionalTest` | 2 | A JUnit report that declares an external entity naming a file is refused, read from its directory or through a workspace, and no message of the failure holds the file's text. |
| `SampleProjectNonFunctionalTest` | 4 | Every file path, directory and module name that would leave the workspace is refused, and a sample of the accepted unusual paths is written entirely inside its workspace, with nothing beside it; a repository that a project's build script declares, or that a plugin the project applies adds, fails the nested build. |
| `ProjectWorkspaceNonFunctionalTest` | 1 | Closing a workspace that holds a link to a directory outside it, a junction on Windows and a symbolic link elsewhere, deletes the workspace and leaves the directory and its file. |
| `PluginSourceNonFunctionalTest` | 2 | A published source's file repository is the only source of the groups it lists: a plugin and a library of such a group, which Maven Central serves, do not resolve. Two nested builds. |
| `ResolutionReportNonFunctionalTest` | 4 | The report script under the configuration cache: the first run of `:app:resolutionReport` stores an entry, the second reuses it and finds the report up to date, and neither reports a problem. Two nested builds. |
| `ConfigurationCacheNonFunctionalTest` | 4 | Sample one under the configuration cache: the first run of `integrationTest` stores an entry, the second reuses it and finds the work up to date, and neither reports a problem. Two nested builds. |

**`nonfunctional/build/NestedBuildNonFunctionalTest.kt`**, in full. Stage `sets` wrote its first two cases, over the
helper `printedCanary`, the task `printCanary` and the companion's `CANARY_SCRIPT` (commit 14); stage `coverage`
rewrites the class as below (commit 24). `nonfunctionalTest` plants the two variables (section 6.1):

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
import com.spartanlabs.testing.support.harness.text
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the environment scrub of [NestedBuild], from outside: a Gradle project property that the test
 * JVM's environment sets through an `ORG_GRADLE_PROJECT_*` variable, as a release job's signing key would be set, does
 * not reach a nested build that `build` or `run` starts, through either constructor, while a variable without the prefix
 * does; the same build reads the property when the variable is passed to it, over the value of the workspace's
 * `gradle.properties`, so the first reading is the scrub's doing; and the lines a nested build logs name its directory
 * and its command and no variable.
 *
 * `nonfunctionalTest` plants the variables `ORG_GRADLE_PROJECT_harnessCanary` and `HARNESS_KEPT` in the test JVM's
 * environment. Each nested build runs in a workspace of its own.
 */
class NestedBuildNonFunctionalTest {

    // What the sample prints in the nested build that run starts: the Gradle property harnessCanary under "canary" and
    // the variable HARNESS_KEPT under "kept", each "null" when the build does not see it.
    private fun printed(
        sample: SampleProject = SAMPLE,
        nestedBuild: (ProjectWorkspace) -> NestedBuild = { NestedBuild(it, injectPluginClasspath = false) },
        run: (NestedBuild) -> BuildResult = { it.build("printProperties") },
    ): Map<String, String> =
        ProjectWorkspace.create("canary").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            run(nestedBuild(workspace)).output.lines()
                .filter { it.startsWith("canary=") || it.startsWith("kept=") }
                .associate { it.substringBefore("=") to it.substringAfter("=") }
        }

    // The scrubbed environment and the planted variable alone: no other ORG_GRADLE_PROJECT_ variable reaches the build.
    private fun withThePlantedVariable(build: NestedBuild): BuildResult =
        build.runner("printProperties").withEnvironment(NestedBuild.scrubbedEnvironment() + (CANARY_VARIABLE to "planted")).build()

    @JUnitTest
    fun `a project property planted in the test JVM's environment does not reach a nested build`() {
        assertEquals("planted", System.getenv(CANARY_VARIABLE))

        assertEquals("null", printed().getValue("canary"))
    }

    @JUnitTest
    fun `the same build reads the planted property when its variable is passed to it`() {
        assertEquals("planted", printed(run = { withThePlantedVariable(it) }).getValue("canary"))
    }

    @JUnitTest
    fun `a variable without the prefix reaches a nested build that run starts`() {
        assertEquals(KEPT_VALUE, System.getenv(KEPT_VARIABLE))

        val printed = printed(run = { it.run("printProperties") })

        assertEquals(KEPT_VALUE, printed.getValue("kept"))
        assertEquals("null", printed.getValue("canary"))
    }

    @JUnitTest
    fun `the variable passed back beats the workspace's gradle properties, which the scrubbed build reads`() {
        val sample = SAMPLE.withGradleProperty("harnessCanary", "from-file")

        assertEquals("from-file", printed(sample).getValue("canary"))
        assertEquals("planted", printed(sample, run = { withThePlantedVariable(it) }).getValue("canary"))
    }

    @JUnitTest
    fun `the constructor taking a published plugin source scrubs the environment too`() {
        // A source whose one file repository is never read: the sample requests no plugin, and the source's classpath is
        // not injected.
        val source = PluginSource.Published(
            listOf(FileRepository("unused", URI("file:///unused-repository/"), setOf("invalid.unused"))),
            "1.0",
        )

        val printed = printed(nestedBuild = { NestedBuild(it, source) })

        assertEquals("null", printed.getValue("canary"))
        assertEquals(KEPT_VALUE, printed.getValue("kept"))
    }

    @JUnitTest
    fun `the lines a nested build logs name its directory and command and no variable`() {
        lateinit var directory: Path
        val (_, events) = recordingHarnessLogs {
            printed(
                nestedBuild = { workspace ->
                    directory = workspace.dir
                    NestedBuild(workspace, injectPluginClasspath = false)
                },
            )
        }
        val nested = events.filter { it.formattedMessage.startsWith("nested build in ") }

        assertEquals(2, nested.size, nested.levelsAndMessages().toString())
        assertEquals(Level.INFO to "nested build in $directory: printProperties", nested.levelsAndMessages().first())
        assertEquals(Level.INFO, nested.last().level)
        assertTrue(FINISHED.matches(nested.last().formattedMessage), nested.last().formattedMessage)
        events.map { it.text() }.forEach { text ->
            listOf(KEPT_VALUE, "planted", "harnessCanary").forEach { value -> assertFalse(value in text, text) }
        }
    }

    private companion object {
        const val CANARY_VARIABLE = "ORG_GRADLE_PROJECT_harnessCanary"
        const val KEPT_VARIABLE = "HARNESS_KEPT"
        const val KEPT_VALUE = "harness-kept-value-3T"

        // The second line a nested build logs; its duration varies.
        val FINISHED = Regex("nested build in .+ finished in \\d+ ms: printProperties")

        //language=kotlin
        val SCRIPT = """
            val canary = providers.gradleProperty("harnessCanary")
            val kept = providers.environmentVariable("HARNESS_KEPT")

            tasks.register("printProperties") {
                val canaryValue = canary
                val keptValue = kept
                doLast {
                    println("canary=" + canaryValue.orNull)
                    println("kept=" + keptValue.orNull)
                }
            }
        """.trimIndent() + "\n"

        // After SCRIPT, which it reads when the companion is initialised.
        val SAMPLE: SampleProject = SampleProject.singleProject(PluginSource.Injected, "canary", SCRIPT)
    }
}
```

The first case shows the scrub, the second and the fourth show that the build reads the property when it reaches it, so
the first reading is not a sample that cannot see it (A13); the fourth also shows that a value the variable sets beats
the workspace's own, as it would in a release job. The last case records the whole run, the workspace's lines and the
scrub's included, and finds none of the three values in any message or stack trace.

**`nonfunctional/build/ThrowawayPgpKeyNonFunctionalTest.kt`**, in full. Stage `sets` wrote its first case with a
recorder of its own (commit 14), which stage `coverage` moves to `HarnessLogs.kt` (commit 17) before adding the other
two cases and the class KDoc (commit 19):

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.ThrowawayPgpKey
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
import com.spartanlabs.testing.support.harness.text
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.spi.ILoggingEvent
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the throwaway key kept out of the log: while [ThrowawayPgpKey] generates a key, while a
 * generation fails, and while [ProjectWorkspace] writes a sample whose `gradle.properties` holds a key and its
 * passphrase, every logger of the harness records every event, at every level, and no recorded message or stack trace
 * holds the passphrase, the armour's header or a line of the armour's body.
 */
class ThrowawayPgpKeyNonFunctionalTest {

    @TempDir lateinit var projects: Path

    // No event's message or stack trace holds the passphrase, the armour's header or a line of the armour of key, if any.
    private fun assertNoSecret(events: List<ILoggingEvent>, key: String?) {
        val armourLines = key?.lines().orEmpty().filter { it.length >= ARMOUR_LINE_LENGTH }
        events.map { it.text() }.forEach { text ->
            assertFalse(PASSPHRASE in text, text)
            assertFalse("PGP PRIVATE KEY BLOCK" in text, text)
            armourLines.forEach { line -> assertFalse(line in text, text) }
        }
    }

    @JUnitTest
    fun `generating a key logs neither the key nor the passphrase`() {
        val (key, events) = recordingHarnessLogs { ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow() }

        assertTrue(events.isNotEmpty(), "no event was recorded")
        assertTrue(key.lines().any { it.length >= ARMOUR_LINE_LENGTH }, key)
        assertNoSecret(events, key)
    }

    @JUnitTest
    fun `a generation that fails logs its exception and neither the passphrase nor a key`() {
        // An unpaired surrogate cannot be encoded, so the generation fails once it encrypts the key.
        val (result, events) = recordingHarnessLogs { ThrowawayPgpKey.generate("\uD800$PASSPHRASE") }

        assertNotNull(result.exceptionOrNull())
        assertTrue(events.any { it.throwableProxy != null }, events.toString())
        assertNoSecret(events, null)
    }

    @JUnitTest
    fun `writing a sample that holds the key and its passphrase logs neither`() {
        val key = ThrowawayPgpKey.generate(PASSPHRASE).getOrThrow()
        val sample = SampleProject.singleProject(PluginSource.Injected, "signing", "")
            .withGradleProperty("signing.key", ThrowawayPgpKey.asPropertyValue(key))
            .withGradleProperty("signing.password", PASSPHRASE)

        val (_, events) = recordingHarnessLogs {
            ProjectWorkspace.create("signing", projects.toString()).getOrThrow().use { workspace -> workspace.write(sample).getOrThrow() }
        }

        assertTrue(events.isNotEmpty(), "no event was recorded")
        assertNoSecret(events, key)
    }

    private companion object {
        const val PASSPHRASE = "nonfunctional-passphrase-7Q"

        // Every line of the armour's body is longer; a short line, such as the checksum, could occur in a message by chance.
        const val ARMOUR_LINE_LENGTH = 40
    }
}
```

The key's lines are compared without their carriage returns, as `lines()` splits them; the property value holds no line
break at all, so a message that held it would hold each armour line too.

**`nonfunctional/build/PomFileNonFunctionalTest.kt`**, in full:

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PomFile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.util.UUID
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - external entities refused by [PomFile]: a POM whose DOCTYPE declares an external entity that
 * names a file is refused, and no message along the failure's cause chain holds the file's text.
 */
class PomFileNonFunctionalTest {

    @TempDir lateinit var directory: Path

    @JUnitTest
    fun `a POM that declares an external entity is refused without reading it`() {
        val marker = "planted-${UUID.randomUUID()}"
        val planted = Files.writeString(directory.resolve("planted.txt"), marker)
        val pom = Files.writeString(
            directory.resolve("leak.pom"),
            //language=XML
            """
            <?xml version="1.0" encoding="UTF-8"?>
            <!DOCTYPE project [<!ENTITY leak SYSTEM "${planted.toUri()}">]>
            <project><name>&leak;</name></project>
            """.trimIndent(),
        )

        val failure = assertNotNull(PomFile.parse(pom).exceptionOrNull())

        generateSequence(failure) { it.cause }.forEach { cause ->
            assertFalse(marker in cause.message.orEmpty(), cause.toString())
        }
    }
}
```

**`nonfunctional/build/TestReportsNonFunctionalTest.kt`**, in full. Stage `coverage` adds `leakingReport`,
`assertNotLeaked`, the second case and the class KDoc's "read from its directory or through a workspace" (commit 22):

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.TestReports
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.util.UUID
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - external entities refused by [TestReports]: a JUnit report whose DOCTYPE declares an external
 * entity that names a file is refused, read from its directory or through a workspace, and no message along the
 * failure's cause chain holds the file's text.
 */
class TestReportsNonFunctionalTest {

    @TempDir lateinit var directory: Path

    // A JUnit report whose DOCTYPE declares the entity leak, naming the file planted, and whose output holds it.
    private fun leakingReport(planted: Path): String =
        //language=XML
        """
        <?xml version="1.0" encoding="UTF-8"?>
        <!DOCTYPE testsuite [<!ENTITY leak SYSTEM "${planted.toUri()}">]>
        <testsuite name="leak"><testcase classname="a.B" name="t"><system-out>&leak;</system-out></testcase></testsuite>
        """.trimIndent()

    // No message along the cause chain of failure holds marker.
    private fun assertNotLeaked(failure: Throwable, marker: String) {
        generateSequence(failure) { it.cause }.forEach { cause ->
            assertFalse(marker in cause.message.orEmpty(), cause.toString())
        }
    }

    @JUnitTest
    fun `a test report that declares an external entity is refused without reading it`() {
        val marker = "planted-${UUID.randomUUID()}"
        val planted = Files.writeString(directory.resolve("planted.txt"), marker)
        Files.writeString(directory.resolve("TEST-leak.xml"), leakingReport(planted))

        val failure = assertNotNull(TestReports.resultClasses(directory).exceptionOrNull())

        assertNotLeaked(failure, marker)
    }

    @JUnitTest
    fun `the workspace's overload refuses a report that declares an external entity without reading it`() {
        val marker = "planted-${UUID.randomUUID()}"
        val planted = Files.writeString(directory.resolve("planted.txt"), marker)

        val failure = ProjectWorkspace.create("leak", directory.resolve("projects").toString()).getOrThrow().use { workspace ->
            val reports = Files.createDirectories(workspace.resolve("build/test-results/integrationTest"))
            Files.writeString(reports.resolve("TEST-leak.xml"), leakingReport(planted))
            assertNotNull(TestReports.resultClasses(workspace, "integrationTest").exceptionOrNull())
        }

        assertNotLeaked(failure, marker)
    }
}
```

`planted.txt` is not a `TEST-*.xml` file, and in the second case it lies outside the report directory, so
`resultClasses` reads the report alone.

**`nonfunctional/build/SampleProjectNonFunctionalTest.kt`**, in full. Stage `coverage` adds `failedOutput`, the last two
cases, their three constants, three imports and the class KDoc's last clause (commit 24):

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the containment of a sample in its workspace and in its repositories: every file path,
 * directory and module name of [SampleProject] that would leave the workspace is refused, a sample of the unusual paths
 * that are accepted is written by [ProjectWorkspace] entirely inside its workspace, with nothing beside it, and under
 * the settings of either plugin source a repository that a project's build script declares, or that a plugin the
 * project applies adds, fails the nested build.
 */
class SampleProjectNonFunctionalTest {

    @TempDir lateinit var projects: Path

    // The output of `help` in a nested build, expected to fail, of a single-project sample under the settings of source,
    // with script as its build script.
    private fun failedOutput(source: PluginSource, script: String): String =
        ProjectWorkspace.create("repos").getOrThrow().use { workspace ->
            workspace.write(SampleProject.singleProject(source, "repos", script)).getOrThrow()
            NestedBuild(workspace, injectPluginClasspath = false).buildAndFail("help").output
        }

    @JUnitTest
    fun `every path that would leave the workspace is refused`() {
        ESCAPING_PATHS.forEach { path ->
            assertFailsWith<IllegalArgumentException>("file $path") { SampleProject.EMPTY.withFile(path) }
            assertFailsWith<IllegalArgumentException>("directory $path") { SampleProject.EMPTY.withFile("a.txt").under(path) }
            assertFailsWith<IllegalArgumentException>("module $path") {
                SampleProject.multiProject(PluginSource.Injected, "contained", "", mapOf(path to ""))
            }
        }
    }

    @JUnitTest
    fun `a sample of the accepted unusual paths writes every file inside its workspace and nothing beside it`() {
        val sample = SampleProject.multiProject(PluginSource.Injected, "contained", "", mapOf("m.1" to ""))
            .withFile("a/..b.txt", "1")
            .withFile("./c.txt", "2")
            .withFile("d//e.txt", "3")
            .under("x/y")

        ProjectWorkspace.create("contain", projects.toString()).getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()

            val written = Files.walk(workspace.dir).use { paths -> paths.filter { Files.isRegularFile(it) }.toList() }
            assertEquals(7, written.size, written.toString())
            written.forEach { file -> assertTrue(file.startsWith(workspace.dir.resolve("x/y")), file.toString()) }
            assertEquals(listOf(workspace.dir), Files.list(projects).use { entries -> entries.toList() })
        }
    }

    @JUnitTest
    fun `a build script that declares a repository fails the build`() {
        val output = failedOutput(PluginSource.Injected, "repositories {\n    mavenCentral()\n}\n")

        assertTrue(PROJECT_REPOSITORY_REFUSED in output, output)
    }

    @JUnitTest
    fun `a plugin that adds a repository when a project applies it fails the build`() {
        val output = failedOutput(PUBLISHED, ADDS_REPOSITORY_SCRIPT)

        assertTrue(PROJECT_REPOSITORY_REFUSED in output, output)
    }

    private companion object {
        // A '..' segment, a path absolute here or on Windows, a path relative to a Windows drive, and backslashes.
        val ESCAPING_PATHS = listOf(
            "..",
            "../escaped",
            "a/../..",
            "a/../../escaped",
            "/escaped",
            "C:/escaped",
            "c:escaped",
            "a\\..\\..\\escaped",
        )

        // A published source whose one file repository is never read: the sample requests no plugin.
        val PUBLISHED = PluginSource.Published(
            listOf(FileRepository("unused", URI("file:///unused-repository/"), setOf("invalid.unused"))),
            "1.0",
        )

        //language=kotlin
        val ADDS_REPOSITORY_SCRIPT = """
            class AddsRepository : Plugin<Project> {
                override fun apply(target: Project) {
                    target.repositories.mavenCentral()
                }
            }

            apply<AddsRepository>()
        """.trimIndent() + "\n"

        // Gradle's message for a repository a project adds under FAIL_ON_PROJECT_REPOS, up to where it names what added it.
        const val PROJECT_REPOSITORY_REFUSED =
            "Build was configured to prefer settings repositories over project repositories but repository 'MavenRepo' was added by"
    }
}
```

The sample of the second case holds seven files: its settings, root script, `gradle.properties` and module script, and
the three files of unusual paths. Each of the last two cases runs one nested build, in a workspace under the projects
directory `nonfunctionalTest` names, since a JUnit temporary directory fails a test when a daemon still holds a file.

**`nonfunctional/build/ProjectWorkspaceNonFunctionalTest.kt`**, new in stage `coverage` (commit 17), in full:

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.LinkOption
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the containment of a workspace's deletion: [ProjectWorkspace.close] on a workspace that holds
 * a link to a directory outside it, a junction on Windows and a symbolic link elsewhere, deletes the workspace and the
 * link and leaves the directory the link points at, with its file. The workspace and the directory are both in the
 * test's temporary directory, so a failing deletion reaches nothing else.
 */
class ProjectWorkspaceNonFunctionalTest {

    @TempDir lateinit var directory: Path

    // A junction on Windows, which any user can make there; a symbolic link elsewhere.
    private fun link(link: Path, target: Path) {
        if (System.getProperty("os.name").startsWith("Windows")) {
            val process = ProcessBuilder("cmd.exe", "/c", "mklink", "/J", link.toString(), target.toString())
                .redirectErrorStream(true)
                .start()
            val output = process.inputStream.bufferedReader().readText()
            assertEquals(0, process.waitFor(), output)
        } else {
            Files.createSymbolicLink(link, target)
        }
    }

    @JUnitTest
    fun `closing a workspace that holds a link to a directory outside it leaves that directory and its file`() {
        val outside = Files.createDirectories(directory.resolve("outside"))
        val kept = Files.writeString(outside.resolve("kept.txt"), "kept")
        val workspace = ProjectWorkspace.create("link", directory.resolve("projects").toString()).getOrThrow()
        link(workspace.resolve("link"), outside)
        assertEquals("kept", Files.readString(workspace.resolve("link/kept.txt")))

        workspace.close()

        assertFalse(Files.exists(workspace.dir, LinkOption.NOFOLLOW_LINKS), workspace.dir.toString())
        assertEquals("kept", Files.readString(kept))
    }
}
```

**`nonfunctional/build/PluginSourceNonFunctionalTest.kt`**, new in stage `coverage` (commit 24), in full:

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - a file repository as the only source of the groups it lists: under the settings of a
 * [PluginSource.Published] whose one file repository lists the group `org.jetbrains.kotlin` and holds nothing, a request
 * for the plugin `org.jetbrains.kotlin.jvm` at 2.5.0 fails with its marker unresolved, and a dependency on
 * `org.jetbrains.kotlin:kotlin-stdlib:2.5.0` fails as not found, although Maven Central, the source's other repository,
 * serves both.
 *
 * One workspace holds the two builds side by side, each run by its method.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PluginSourceNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var source: PluginSource.Published

    @BeforeAll
    fun createTheWorkspace() {
        workspace = ProjectWorkspace.create("exclusive").getOrThrow()
        val repository = Files.createDirectory(workspace.resolve("empty-repo"))
        source = PluginSource.Published(listOf(FileRepository("empty-repo", repository, setOf("org.jetbrains.kotlin"))), "2.5.0")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    // The output of task in the nested build, expected to fail, of sample under the directory name.
    private fun failedOutput(name: String, sample: SampleProject, task: String): String {
        workspace.write(sample.under(name)).getOrThrow()
        return NestedBuild(workspace, source, projectDir = workspace.resolve(name)).buildAndFail(task).output
    }

    @JUnitTest
    fun `a plugin of a group the file repository lists does not resolve from Maven Central`() {
        val script = "plugins {\n    ${source.pluginRequest("org.jetbrains.kotlin.jvm", apply = false)}\n}\n"

        val output = failedOutput("plugin", SampleProject.singleProject(source, "plugin", script), "help")

        assertTrue(UNRESOLVED_PLUGIN in output, output)
    }

    @JUnitTest
    fun `a library of a group the file repository lists does not resolve from Maven Central`() {
        val sample = SampleProject.singleProject(source, "library", LIBRARY_SCRIPT).withResolutionReport(listOf("compileClasspath"))

        val output = failedOutput("library", sample, "resolutionReport")

        assertTrue("Could not find org.jetbrains.kotlin:kotlin-stdlib:2.5.0" in output, output)
    }

    private companion object {
        const val UNRESOLVED_PLUGIN =
            "could not resolve plugin artifact 'org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin:2.5.0'"

        //language=kotlin
        val LIBRARY_SCRIPT = """
            plugins {
                java
            }

            dependencies {
                implementation("org.jetbrains.kotlin:kotlin-stdlib:2.5.0")
            }
        """.trimIndent() + "\n"
    }
}
```

**`nonfunctional/build/ResolutionReportNonFunctionalTest.kt`**, new in stage `coverage` (commit 24), in full:

```kotlin
package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the configuration cache over the resolution report: in a nested build of a two-project sample
 * whose `app` depends on `api` and reports its `runtimeClasspath`, the first run of `:app:resolutionReport` stores an
 * entry, the second reuses it and finds the report up to date, and neither reports a problem.
 *
 * Both runs happen before the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ResolutionReportNonFunctionalTest {

    private lateinit var workspace: ProjectWorkspace
    private lateinit var first: BuildResult
    private lateinit var second: BuildResult

    @BeforeAll
    fun runTheReportTwice() {
        workspace = ProjectWorkspace.create("report").getOrThrow()
        workspace.write(SAMPLE).getOrThrow()
        val build = NestedBuild(workspace, injectPluginClasspath = false)

        first = build.build(":app:resolutionReport")
        second = build.build(":app:resolutionReport")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the first run stores the configuration cache entry`() {
        assertTrue("Configuration cache entry stored." in first.output, first.output)
    }

    @JUnitTest
    fun `the second run reuses it`() {
        assertTrue("Configuration cache entry reused." in second.output, second.output)
    }

    @JUnitTest
    fun `neither run reports a configuration-cache problem`() {
        listOf(first, second).forEach { result -> assertFalse("problems were found" in result.output, result.output) }
    }

    @JUnitTest
    fun `the second run found the report up to date`() {
        assertEquals(TaskOutcome.UP_TO_DATE, second.task(":app:resolutionReport")?.outcome)
    }

    private companion object {
        val SAMPLE: SampleProject = SampleProject.multiProject(
            PluginSource.Injected,
            "report",
            "",
            mapOf(
                "api" to "plugins {\n    `java-library`\n}\n",
                "app" to "plugins {\n    java\n}\n\ndependencies {\n    implementation(project(\":api\"))\n}\n",
            ),
        ).withResolutionReport(listOf("runtimeClasspath"), buildScript = "app/build.gradle.kts")
    }
}
```

### `build-logic`'s tests

**Gating** (`./gradlew :build-logic:gatingTest`): the updated `CatalogsGatingTest` and `RootBuildFilesGatingTest`
(section 7).

**Component** (`./gradlew :build-logic:componentTest`): the renamed test of `PublicationConventionComponentTest` still
passes.

### Not automated, and why

- `ProjectWorkspace.close()` on a directory a Windows daemon still holds: it depends on a lingering daemon; the logged `warn`
  and `clean` are the remedy. That `close` logs the warning and deletes the rest of the workspace when a file cannot be
  deleted is a component test, through the internal `close` given a deletion that fails.
- A nested build that runs with the plugin classpath injected: it needs a module with plugin-under-test metadata; the first
  is `build-base`'s integration test ([#6](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6)).
  That a runner built for injection asks TestKit for that classpath is a component test: without the metadata, TestKit
  refuses as the runner is built.
- That Gradle reads the ` apply false` of an injected plugin request: no nested build runs with the plugin classpath
  injected (above). The smoke test's `consumer-two` reads a published request's ` apply false`, and the deterministic
  set pins the text both sources write.
- `close` on a workspace that holds a symbolic link on Windows: making one there needs a privilege or Developer Mode,
  which a test JVM may not hold. The deletion reads a symbolic link as a link and a junction as a directory that is also
  "other", and enters neither; `ProjectWorkspaceNonFunctionalTest` closes a workspace that holds a junction on Windows
  and one that holds a symbolic link on other systems.
- `close` on a workspace that holds a directory or a link marked read-only: nothing the tests or their nested builds do
  marks one, and `mklink` makes a junction without the mark. `ProjectWorkspaceComponentTest` marks a file, and
  `deleteEntry` treats the three kinds alike. In runs outside the module's tests, on JDK 21.0.9, 23.0.2 and 25.0.4,
  `close` deleted a workspace that held a read-only directory and one that held a junction marked read-only, and the
  directory the junction pointed at kept its own mark and its file (section 2.3).
- A runner made while the test JVM's `org.gradle.testkit.debug` is `true`, the one case in which `withDebug(false)`
  changes anything: the test would set a system property of the whole test JVM, which no test does (section 5).
  `NestedBuildComponentTest` asserts that a runner's debug flag is off, which it is without the call too, since no test
  JVM sets that property; that the call replaces the default the property gives is read from TestKit's source (section
  2.3).
- A test report that cannot be read for a reason other than its content, the `IOException` that `TestReports`' KDoc
  names: no portable way makes a file unreadable to its owner, and a report whose bytes are not UTF-8 fails in the
  parser with a `SAXParseException`, as a malformed one does (section 2.3); `TestReportsComponentTest` shows a
  malformed report's failure carrying the parser's exception. `ResolutionReportComponentTest` shows a reader handing
  back the `IOException` of a read.
- The `IllegalStateException` of `ResolutionReport.script` when the report script is missing from the harness: the
  script is a resource of the harness's own module, on the class path of every JVM that runs the harness, so only a
  harness built without it, or a class loader that hides it, reaches the failure. `ResolutionReportDeterministicTest`
  reads the script, and the smoke test runs it.
- The `IOException` of `fileNames`, the test support's listing of a published directory, for a directory that cannot be
  listed: the failure is `Files.list`'s, and no portable way brings it about for the directory's owner.
  `PublishedFilesComponentTest` shows what it lists, and that a path that is not a directory has no file names.
- A `FileRepository` made from a relative directory, which the working directory resolves: the working directory is the
  test JVM's own, an input from outside that a gating, component or deterministic test does not take (requirement 14),
  and no nested build needs such a repository, since every directory the tests give is absolute. The resolving is
  `Path.toUri`'s, which gets the directory as the caller gives it; `FileRepositoryComponentTest` shows an absolute
  directory that exists and one that does not.
- The TestKit properties on `e2eTest`: no module declares the e2e set (section 4). `build-logic`'s
  `NestedBuildTestsConventionComponentTest` shows that `buildframework.nested-build-tests` gives them to `e2eTest` as to
  the two other tasks.
- That `gatingTest` and `test` run again when a set folder is added or removed, an empty one included: it is Gradle's
  own check of a task's inputs, which no test of the module can observe from inside the task. Stage `coverage` shows
  by hand that an empty set folder added makes `gatingTest` run and fail, and that the task passes once the folder is
  removed and is up to date after that (section 13).
- The signed publication with the throwaway key: the acceptance unit's.
- An offline cold-home run: it fails by design and is not simulated; a skipped test would signal nothing.
- The walkthrough of `CONTRIBUTING.md`: done by hand in stage `verification`.
- That no copy of slf4j prints a line: Gradle's worker prints before any test exists and on the build's console, where no
  test can read it, so the console output and the test reports are checked by hand in stage `corrections`
  (section 6.14).

**Commands per stage run only what exercises the change** (R-12, R-1025): `build-logic`'s deterministic set and the other
modules' suites are not run on their own; `./gradlew build` at the end runs `build-logic`'s tests because they exercise the
changed settings, catalogs and wording, and `test-harness`'s gating, component and deterministic sets.

## 10. Risks and edge cases

- **Cost and the cold home.** Three `build-logic` compilations, Dokka twice and a download of the Kotlin compiler, the carried plugins,
  Dokka's generator and the 195 MB Gradle API jar, the cost architecture assumption A9 left open: on one machine with a fast
  connection the first run takes two to three minutes and fills the home with about 1.1 GB (section 6.10); a slow network
  lengthens the download part. The 30-minute timeout per task covers a cold home on a slow network. The CI job of [#5](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5)
  starts with an empty TestKit home (setup-gradle caches only the Gradle user home) and may cache `build/testkit/home/caches/modules-2`.
- **Two Kotlin standard libraries** on every classpath the harness reaches, in no guaranteed order. API version 2.4 means every
  call compiled in the module exists in both; a `NoSuchMethodError` at run time would show the opposite. A consumer's tests
  compiled above 2.4 could call a 2.5-only function and fail with `NoSuchMethodError` when Gradle's 2.4.0 file comes first, so
  a module whose tests depend on the harness compiles those tests at Kotlin API version 2.4 or lower (`CONTRIBUTING.md`, section
  7). The plugin-module convention already compiles at 2.4.
- **slf4j providers.** Gradle's API jar holds its own provider (`slf4j-api` 2.0.17 and a provider, not relocated), and
  Gradle's test worker and the Tooling API's implementation inside each test JVM hold copies of slf4j of their own. The
  module's own tests name logback from the launcher session listener (section 6.14), which fails the test task when slf4j
  binds anything else. A class that used slf4j before the session opened would bind it without the name; nothing on the
  test runtime classpath does (JUnit logs through `java.util.logging`), and a library added to it later that did would
  show as the listener's failure. A consumer module's tests see Gradle's provider alone unless they name logback the same
  way: the harness's `info` lines are dropped there and `warn` goes to Gradle's console renderer. `slf4j-api` 2.0.20 beside
  the 2.0.17 copy has an identical public API.
- **System properties reach nested builds.** Every system property set in a test JVM when a nested build starts is set in
  that build's daemon for the build (section 2.3): `buildframework.testkit.home`, `buildframework.testkit.projects` and, on
  the two nested-build tasks, `buildframework.repository.dir`, none of which a sample's build reads (`build-logic` reads no
  system property). A system property a test sets, or one added to the `Test` tasks later, reaches every nested build
  too, which is why the listener restores slf4j's two before any test runs; `GradleRunner` has no way to limit them.
- **TestKit's internal class in a component test.** `NestedBuildComponentTest` casts the runner to TestKit's internal
  `DefaultGradleRunner` to read its TestKit directory (section 6.7), in three of its tests. A Gradle upgrade that moves or
  renames it fails the compilation of the module's tests, not of the harness; the remedy is to drop the read and the
  assertions on it, since the smoke test shows that the nested build's Gradle user home is the TestKit directory the
  system property names (section 6.8, method 9).
- **Windows.** Paths: the workspace root is short (`p-<label>-` and eight base-36 characters) and the labels are short
  (`smoke`, `km`, `pm`, `cc` and the like); a nested `build-logic/build/...` path can still approach 260 characters
  (A11). File locks: a daemon holding a file makes `close()` leave the workspace and the throwaway key's
  `gradle.properties` until `clean`. `.properties` values: a path must never be written with backslashes; the harness
  writes no path into a `.properties` file (the repository URIs are in Kotlin settings text). Names: a sample refuses
  the names Windows keeps for devices, in every segment of every path, a module name that ends with a dot, and one that
  is `buildSrc` in any case, whose directory Gradle would build as the build logic where the file system ignores case
  (section 6.3); a file path's segment that ends with a dot is written without its dots or makes `write` fail, and one
  that ends with a space or holds a character Windows refuses makes it fail with an `InvalidPathException` (section 4).
- **Environment.** `NestedBuild` removes `ORG_GRADLE_PROJECT_*` from every nested build's environment: the test JVM's by
  default, or the one a test gives it. The test JVMs of `test-harness` keep those variables: `build-logic`'s filter
  (`build-logic/build.gradle.kts`) applies to `build-logic`'s own test tasks only, and nothing in the harness reads or
  logs the environment. `nonfunctionalTest` adds two at execution, for the test of the scrub (section 6.1):
  `ORG_GRADLE_PROJECT_harnessCanary=planted`, which the scrub removes, and `HARNESS_KEPT=harness-kept-value-3T`, which
  it keeps. The runs of that test that pass the planted variable back pass the scrubbed environment and that one
  variable, so no other `ORG_GRADLE_PROJECT_*` variable of the machine reaches them. `JAVA_TOOL_OPTIONS` and
  `GRADLE_OPTS` reach the nested daemon unchanged.
- **Containment and deletion.** Every path a sample can hold stays inside its workspace and names no device (section
  6.3), and the nonfunctional set shows it (section 6.7). `close` deletes the workspace without following a link: a
  symbolic link or a junction inside it, which a nested build can make, is deleted itself, and the directory it points
  at keeps its files (section 6.2), as `ProjectWorkspaceNonFunctionalTest` shows. An entry that cannot be read or
  deleted stays, with the directories above it; the rest is deleted, and the warning names the workspace.
- **Read-only entries on Windows.** `close` takes the read-only mark off an entry Windows refuses to delete, and off
  that entry alone (section 6.2). One effect reaches outside the workspace: a hard link and the other names of its file
  share one mark (section 2.3), so a file outside that a nested build linked into the workspace, as a local `git clone`
  links a repository's object files, keeps its content and loses the mark. `File.deleteRecursively()` does the same on
  JDK 21, and no sample of the module makes such a link.
- **A seeded random source.** A test that creates two workspaces under one directory from sources seeded alike gets one
  name twice, and the second `create` fails as a name in use. The module's tests seed one source per test instance and
  draw every name of the instance from it, and each test method has a temporary directory of its own.
- **The sample task's configuration-cache safety** (A4) and **the text of Gradle's failure for an unresolved plugin** (A5) are
  read from source, not observed: the smoke test is the first observation; the assertion is on the artifact coordinates, which
  Gradle's message takes from the request.
- **Dokka on sample two** (A6): `failOnWarning` and `reportUndocumented` make an undocumented declaration or a warning fail the
  publication; the sample's sources are documented. A Dokka worker heap too small for a nested daemon with a capped heap would
  show as a failure, not a hang.
- **The Kotlin Gradle plugin 2.5.0 under Gradle 9.7.1** is outside Gradle's tested range (2.0.0 through 2.4.20-Beta1); the nested
  runs and the module's own build are the first evidence for the conventions together.
- **Repository-wide effects of adding a module.** `RootBuildFilesGatingTest` gains the test that pins the root settings'
  one `include`, `test-harness` (section 7); its other tests and the other gating tests read root files and are
  unaffected by the `include` line (checked against their patterns). `./gradlew dokkaGeneratePublicationHtml` still has no member
  module and passes, as in the landed sibling. The root `alias(libs.plugins.kotlin.jvm) apply false` keeps one Kotlin plugin
  class loader for the root and the module; a "loaded multiple times" warning in the first `./gradlew build` would be a finding.
- **A shared sample across methods** couples a test class's methods to one run: a failing `@BeforeAll` fails them all with one
  cause, which is the intended reading.
- **Compatibility and API.** The harness is unpublished and has no stability tier (architecture section 9 lists no harness
  surface); its public classes are the contract of the units that depend on it (section 12). A change to a signature there is a
  change to those units' tests. `PluginSource` is a closed `sealed interface`; a third source is a deliberate edit of the
  harness, which the exhaustiveness of `when` over it makes visible in every consumer.
- **Cross-repository impact.** None: KotlinBottools' and WebTools' own harness copies are removed in their own moves onto the
  framework (parent follow-up F7), not here.
- **Unrelated working-tree changes** are named in section 11.

## 11. Version control

- **Branch:** `feat/issue-4-test-harness`, cut from `main` (it exists; this plan never switches or creates a branch).
- **Commits** (Conventional Commits; types `build`, `test` and `docs` move no version; scopes `test-harness` and `build-logic`
  from `CONTRIBUTING.md`; each commit is a coherent unit and builds and passes the tests it carries; none names a commit hash or
  a pull request):

  | # | Type and subject | Holds |
  |---|---|---|
  | 1 | `build(test-harness): add the harness module with the project workspace` | stage `module`; **this plan, its replaced versions under `superseded/`, and the issue's `consequences.md`** (the first implementation commit) |
  | 2 | `build(test-harness): add the plugin source, sample projects and nested builds` | stage `samples` |
  | 3 | `build(test-harness): add the report readers and the throwaway signing key` | stage `readers` |
  | 4 | `test(test-harness): add the smoke test of a nested build on the JDK 21 toolchain` | stage `smoke` |
  | 5 | `test(test-harness): put build-logic's conventions under nested-build test` | stage `conventions` |
  | 6 | `build(build-logic): word componentTest's description and a Dokka test's name for what they cover` | stage `wording` |
  | 7 | `docs: add the harness to the README, CHANGELOG and CONTRIBUTING` | stage `prose`, with the walkthrough's outcome |
  | 8 | `build(test-harness): name the tests' slf4j provider from a launcher session listener` | stage `corrections`: the build script, the listener, its service file and its component test |
  | 9 | `build(test-harness): fail module metadata that lacks a mandatory value` | stage `corrections`: `ModuleMetadata.kt` and `ModuleMetadataComponentTest.kt` |
  | 10 | `docs: state the nested builds' first-run cost and how a consumer's tests name logback` | stage `corrections`: `README.md` and `CONTRIBUTING.md` |
  | 11 | `build(test-harness): scrub a given environment and name workspaces at random` | stage `sets`: `NestedBuild.kt`, `ProjectWorkspace.kt`, `NestedBuildComponentTest.kt` and `ProjectWorkspaceComponentTest.kt` |
  | 12 | `build(test-harness): keep every sample path inside its workspace` | stage `sets`: `SampleProject.kt` and `SampleProjectComponentTest.kt` |
  | 13 | `test(test-harness): declare the gating and deterministic sets and sort the tests into them` | stage `sets`: the build script's sets, header comment, logback dependency and gating region; the nine deterministic classes; the two classes of `component/build/` deleted and the four changed; the listener, its component test and its gating test; the two other gating classes |
  | 14 | `test(test-harness): add nonfunctional tests of the harness's security controls` | stage `sets`: the five nonfunctional classes, the build script's planted-variable region and the logback comment's last sentence |
  | 15 | `test(test-harness): show that buildAndFail throws on a passing nested build` | stage `sets`: `NestedBuildSmokeIntegrationTest.kt` |
  | 16 | `docs: name the harness's test sets and its security tests` | stage `sets`: `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` |
  | 17 | `build(test-harness): let a test fix a workspace's random name and keep its deletion inside it` | stage `coverage`: `ProjectWorkspace.kt`; `HarnessLogs.kt`, with the recorder of `ThrowawayPgpKeyNonFunctionalTest.kt` moved into it, and `HarnessLogsComponentTest.kt`; the field `random` of every component and gating class that creates a workspace; the cases of `ProjectWorkspaceComponentTest.kt`; `ProjectWorkspaceNonFunctionalTest.kt`; the logback comment of the build script |
  | 18 | `build(test-harness): give a file repository its URL when it is made` | stage `coverage`: `FileRepository.kt`; `FileRepositoryComponentTest.kt`; the literal URLs and the cases of the deterministic classes of `FileRepository`, `PluginSource` and `SampleProject`; the repository of `BuildSupportGatingTest.kt` |
  | 19 | `build(test-harness): take a throwaway key's creation time and random source` | stage `coverage`: `ThrowawayPgpKey.kt`; the key's component, deterministic and nonfunctional cases; the key of `BuildSupportGatingTest.kt` |
  | 20 | `build(test-harness): refuse sample paths Windows keeps for a device and module names Gradle refuses or reserves` | stage `coverage`: `SampleProject.kt`'s two patterns, its constant `BUILD_LOGIC_DIRECTORY`, its checks and their KDoc; the module-name and device cases of `SampleProjectDeterministicTest.kt` |
  | 21 | `build(test-harness): keep every runner out of debug mode, refuse an empty report list and document two readers' edge values` | stage `coverage`: `NestedBuild.kt`, `ResolutionReport.kt` and the KDoc of `withResolutionReport`, `ModuleMetadata.kt` and `TestReports.kt`; the runner and scrub cases of `NestedBuildComponentTest.kt`, and the scrub and empty-list cases of the deterministic classes of `NestedBuild`, `ResolutionReport` and `SampleProject`, with the class KDoc of `NestedBuildDeterministicTest.kt` |
  | 22 | `test(test-harness): show the readers' and samples' documented branches, text forms and logs` | stage `coverage`: the cases of the readers' component classes, of the deterministic classes of `ModuleMetadata`, `ResolutionReport` and `SampleProject` (the order of its files, the Gradle properties given to a multi-project sample and the message for a missing build script), and of `TestReportsNonFunctionalTest.kt`; the method of `PluginModuleConventionsIntegrationTest.kt`; the zip entry's time and the class KDoc of `BuildSupportGatingTest.kt` |
  | 23 | `test(test-harness): test the test support and give the gating tests the set folders as an input` | stage `coverage`: the deterministic and component classes of `PublishedFiles`; `ConventionSamples.kt`, its deterministic class and the comment of `KotlinModuleConventionsIntegrationTest.kt`; the KDoc of `BuildLogicSource.kt` and its component cases; the listener's component cases; the gating region of the build script |
  | 24 | `test(test-harness): show the repository controls, the scrub and the report's cache in real nested builds` | stage `coverage`: `NestedBuildNonFunctionalTest.kt`; the two cases of `SampleProjectNonFunctionalTest.kt`; `PluginSourceNonFunctionalTest.kt` and `ResolutionReportNonFunctionalTest.kt`; the planted region of the build script |
  | 25 | `test(test-harness): give the smoke test two repositories, a managed plugin request and every accepted module shape` | stage `coverage`: `NestedBuildSmokeIntegrationTest.kt` |
  | 26 | `docs: name the workspace deletion and the repository controls among the harness's security tests` | stage `coverage`: `CHANGELOG.md` |

- The commits are made through the repository's version-control process; each message ends with the attribution trailers that
  process supplies. No version moves and nothing is published.
- **Kept out of every commit above:** the generated board files of this issue folder (`dashboard.html`, `plan.js`, `plan.json`)
  and the uncommitted board files already in the working tree (`docs/plans/board.js`, `docs/plans/board.json`,
  `docs/plans/index.html`, and the `dashboard.html`, `plan.js` and `plan.json` of `docs/plans/1-jvm-build-framework/` and of
  `3-repository-build/`): they are the board tooling's, for a separate commit.

## 12. Interfaces with sibling units

Each unit is named by its slug and issue. "From here" is what this unit provides and fixes; "to here" is what it expects.

- **`repository-build` ([#3](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3), landed).**
  - *To here (the contracts this unit relies on, pinned to the landed code):* the conventions `buildframework.kotlin-jvm`,
    `buildframework.test-sets`, `buildframework.nested-build-tests`, `buildframework.plugin-module` and `buildframework.publication`
    with the behaviour of section 2.1; the system properties `buildframework.testkit.home` (the root project's
    `build/testkit/home`, absolute, one for the whole build, also the nested builds' Gradle user home) and
    `buildframework.testkit.projects` (the module's `build/testkit/projects`, absolute), set on `integrationTest`, `e2eTest` and
    `nonfunctionalTest` only (`TestSet.nestedBuildTaskNames`); the single-permit build service `testKitHomeLock`; the 30-minute
    timeout (`RepositoryBuild.NESTED_BUILD_TIMEOUT`); the task names `<set>Test` and `deleteTestRepository`,
    `publishAllPublicationsToTestRepository`; the `test` file repository (`RepositoryBuild.TEST_REPOSITORY_NAME`) at
    `<module>/build/test-repo`, emptied before each publication; a test publication unsigned at a `-SNAPSHOT`; the two catalog
    files `gradle/libs.versions.toml` (`libs`, published) and `gradle/build.versions.toml` (`buildLibs`, never published) and
    the aliases of section 6.1.
  - *From here:* the only edits to #3's files are the two wording fixes, `CatalogsGatingTest`'s pin of
    `build.versions.toml` and `RootBuildFilesGatingTest`'s pin of the root settings' one `include`, plus `build-logic`'s
    catalog file gaining entries (the generated `BuildVersions` is unchanged); the
    follow-up row of its section 6 about the nested-build behaviours is closed; the walkthrough of `CONTRIBUTING.md` is done
    here, so it is no longer waiting for `build-base`.
- **`ci` ([#5](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5)).**
  - *From here:* after this unit the tasks that start nested builds are `integrationTest` and `nonfunctionalTest`, in
    `:test-harness` (no module has `e2eTest`); they are not on `check` and are named at set level, so a later module joins with no
    workflow edit; the `build` job's `./gradlew build` runs `test-harness`'s gating, component and deterministic sets, and
    `gatingTest`, `componentTest`, `deterministicTest`, `integrationTest` and `nonfunctionalTest` exist in the build, each
    a task of `test-harness`, for a job that names one. The outer build's test JVM must be a
    JDK 21: on GitHub-hosted runners `actions/setup-java` with `java-version: 21` runs before the Gradle step, because their
    default `JAVA_HOME` is a JDK 17. The TestKit home (`build/testkit/home`) is empty on a fresh runner, so the first
    nested-build run downloads and needs the network, Maven Central and the Gradle Plugin Portal; each of the two tasks has a
    30-minute timeout.
  - *To here:* the job commands and their timeouts.
- **`base-plugin`, `jvm-library-plugin` and `publishing-plugin` ([#6](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6),
  [#7](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7), [#8](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8)),
  the plugin modules' integration tests.**
  - *From here:* `testImplementation(project(":test-harness"))`; `PluginSource.Injected`, with `NestedBuild(workspace,
    PluginSource.Injected)` calling `withPluginClasspath()` on the plugin-under-test metadata `java-gradle-plugin` generates
    (the module applies `buildframework.plugin-module`, which applies it); `SampleProject.singleProject`/`multiProject`, `withFile`,
    `withGradleProperty`; the readers. Their test classpath sees Gradle's slf4j provider alone (no logback unless they add it and
    name it as section 6.14 shows, never with a system property of their `Test` tasks); every system property set in their
    test JVMs reaches their nested builds (section 10); their tests compile at API 2.4 already (the plugin-module convention).
    Whether `api(gradleTestKit())` reaches their test classpath through `testImplementation(project(":test-harness"))` is
    assumption A1, which #6's build shows first. `Injected`'s first real nested build
    is in #6, which declares the `integration` set and applies `buildframework.nested-build-tests`; a sample in injected mode
    declares no Kotlin plugin of its own (it would load the Kotlin Gradle plugin twice). The harness's `SampleProject` and
    `PluginSource.pluginRequest` names are the surface they use. A module's name in `multiProject` is one path segment
    of a letter or digit, followed by letters, digits, `.`, `_` or `-`, not ending with `.`, and not `buildSrc` in any
    case; every path a sample holds stays inside its workspace and holds no name Windows keeps for a device (section
    6.3). `NestedBuild` takes the environment a nested build starts from, the process environment by default, scrubs it
    either way and keeps every runner out of debug mode; `ProjectWorkspace.create` takes the random source of a
    workspace's name, Kotlin's default one by default, and `close` deletes read-only files with the rest and nothing a
    link in the workspace points at (section 6.2). A `FileRepository` holds its URL, which one made from a directory
    takes from the directory when it is made (section 6.3).
  - *To here:* nothing.
- **`publication-checks` and `version-catalog` ([#9](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9),
  [#10](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10)).** *From here:* the report readers:
  `TestReports.resultClasses`, `ModuleMetadata.parse`/`variant`/`jvmVersion` (and `Variant`, `Dependency`), `PomFile.parse`/`text`/`dependencies`,
  `ResolutionReport.read`, `JarClasses.majors`/`entries`, each returning `Result`. *To here:* nothing.
- **`markers` ([#11](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11)).** *From here:* a
  consumer proof resolves from a file repository: `PluginSource.Published` over a `FileRepository`, made from a
  directory or a URL, renders the repositories into both settings sections, and a consumer script that requests no
  plugin is valid (the plugin source then only gives it the repositories); `ResolutionReport` reads what was selected.
  The harness gives a nested build no JDK other than the test JVM's: a test that needs another writes
  `org.gradle.java.home` itself with `withGradleProperty`, and names the JDK 21 where included builds read it. *To
  here:* the markers' own tests are in `markers-core`; the harness takes nothing from it.
- **`acceptance` ([#12](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12)).**
  - *From here:* `PluginSource.Published(repositories, version)` over every framework module's `build/test-repo` as one
    `FileRepository` each (or several in one `Published`, which renders one `exclusiveContent` block), with
    `groups = setOf("io.github.spartanlaboratories")`: `includeGroupAndSubgroups` covers the implementation group and
    every marker group under it (`io.github.spartanlaboratories.build.*`); the catalog imported by coordinates resolves
    through the second section. `ThrowawayPgpKey.generate(passphrase)`, its creation time and random source left to
    their defaults, the clock and a new `SecureRandom`, for a publication at a release version: the key reaches a nested
    build as a Gradle property in the generated `gradle.properties` inside the workspace, which no
    `ORG_GRADLE_PROJECT_*` variable can beat because `NestedBuild` removes those variables from the nested build's
    environment: `sample.withGradleProperty(<signing key property>, ThrowawayPgpKey.asPropertyValue(key))` and
    `withGradleProperty(<passphrase property>, <passphrase>)`; the property names belong to the publishing plugin and
    the harness names none. The key is never logged and never a command-line argument; the workspace's deletion on
    `close()` is best-effort. The module's tests compile at Kotlin API version 2.4 or lower, as every module whose tests
    depend on the harness does (section 10, **Two Kotlin standard libraries**).
  - *To here:* the module `acceptance-tests`, its publication tasks and the wiring of each module's `test` repository path into
    the `FileRepository` values, which this unit does not know.
- **`first-release` ([#14](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14)).** *From here:* nothing
  versioned: `test-harness` is unpublished and its version lines do not move.
- **After the first release ([#23](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23)), `test-harness` is
  built by the framework's JVM library plugin.** *From here, what of this build script must carry over:* `api(gradleTestKit())`
  and the four `implementation` libraries, `testImplementation` of the JUnit Platform launcher for the launcher session
  listener, which stays in the test sources, and `testImplementation(logback)`; the Kotlin **API version 2.4** override (the library
  plugin's default is 2.5, so the script overrides it, with the same reason); no system property on the `Test` tasks for the
  slf4j provider; `testSets { declare(GATING, COMPONENT, DETERMINISTIC, INTEGRATION, NONFUNCTIONAL) }`, the
  `readsRepositoryFiles()` region with its `buildframework.repository.dir` property and inputs, the region that gives the
  gating tests the repository directory, the build script and the set folders, empty ones counted, as inputs, and the
  region that plants the two variables on `nonfunctionalTest`, which stay on `buildframework.test-sets` and
  `buildframework.nested-build-tests` from `build-logic` (a module takes those two from `build-logic` and the Kotlin/JVM concern
  from the release); explicit API mode and the binary-compatibility check turned off through their DSLs. *To here:* the pinned
  release in `gradle/build.versions.toml`'s `[plugins]` table, the root `apply false` line.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `module` | The module | The `test-harness` module is in the build with its catalog entries, build script and logging configuration, and the project workspace has its component test. | work | `settings: Include the module in the root settings`; `catalogs: Add the four libraries and pin them in the catalog gating test`; `build-script: Write the module's build script`; `logging: Write the test logging configuration`; `workspace: Write ProjectWorkspace and its component test` |
| `samples` | Samples and nested builds | A test can describe a sample build, choose how it gets its plugins and run it as a nested build. | work | `quoting: Write the Kotlin string quoting`; `file-repository: Write FileRepository`; `plugin-source: Write PluginSource and its component test`; `sample-project: Write SampleProject and its component test`; `nested-build: Write NestedBuild and its component test` |
| `readers` | Readers and the key | A test can read a nested build's reports, module metadata, POMs, resolution reports and class files, and generate a throwaway signing key. | work | `test-reports: Write TestReports and its component test`; `module-metadata: Write ModuleMetadata and its component test`; `jar-classes: Write JarClasses and its component test`; `pom-file: Write PomFile and its component test`; `resolution-report: Write ResolutionReport, its script and withResolutionReport`; `throwaway-key: Write ThrowawayPgpKey and its component test` |
| `smoke` | Smoke test | A nested build starts on Gradle 9.7.1 with the JDK 21 toolchain and resolves a plugin by its marker from a file repository. | work | `published-files: Write the helpers that read a published repository`; `smoke-test: Write the smoke test` |
| `conventions` | Convention samples | build-logic's conventions run in nested builds: task execution, set selection, dependency resolution, configuration-cache reuse, the plugin markers and the emptying of the test repository. | work | `repository-property: Pass the repository directory and declare the copied files as inputs`; `build-logic-source: Write BuildLogicSource and its component test`; `samples: Write the two convention samples`; `kotlin-module-test: Write the Kotlin module integration test`; `plugin-module-test: Write the plugin module integration test`; `cache-test: Write the configuration-cache nonfunctional test` |
| `wording` | Wording fixes | componentTest's description and a Dokka test's name say what they cover. | work | `description: Reword componentTest's description`; `test-name: Rename the Dokka theme test` |
| `verification` | Verification | The build, the three nested-build runs and the walkthrough of the test-set instructions have been run and their outcomes recorded. | check | `build: Run ./gradlew build`; `reuse: Run it again and see the configuration cache reused`; `component: Run ./gradlew componentTest`; `integration: Run ./gradlew integrationTest`; `nonfunctional: Run ./gradlew nonfunctionalTest`; `dokka: Run ./gradlew dokkaGeneratePublicationHtml once`; `record: Record the outcomes, the run times and the walkthrough` |
| `prose` | Prose | The README, the CHANGELOG and CONTRIBUTING describe the harness and the walkthrough's outcome. | work | `readme: Write the README's part`; `changelog: Write the CHANGELOG entry`; `contributing: Update CONTRIBUTING.md` |
| `corrections` | Logging and corrections | The module's tests bind slf4j to logback from a launcher session listener and print no slf4j error, module metadata that lacks a mandatory value fails to parse, and the README and CONTRIBUTING state the first run's measured cost and how a consumer's tests name logback. | work | `listener: Write LogbackProviderSessionListener, its service file and its component test`; `build-script: Replace the Test tasks' slf4j.provider property with the launcher dependency`; `module-metadata: Make ModuleMetadata fail on a missing mandatory value, with its component test`; `readme: Reword the README's first-run sentence`; `contributing: Reword CONTRIBUTING's first-run cell and logging point`; `record: Run the first-run check and record its outcome` |
| `sets` | Test sets and security controls | Each of the module's tests is in the set whose definition it meets, with the gating and deterministic sets declared; `NestedBuild` takes the environment a nested build starts from; a workspace is named at random and a name in use fails; every path a sample holds stays inside its workspace; the harness's security controls have nonfunctional tests; and the README, CONTRIBUTING and the CHANGELOG name the sets. | work | `nested-build: Give NestedBuild an environment parameter, with the runner's component cases`; `workspace: Name workspaces at random and fail on a name in use, with the create failure case`; `containment: Keep every sample path inside its workspace`; `sets: Declare the gating and deterministic sets and give gatingTest and test the repository directory`; `deterministic: Move the pure cases into the deterministic set and add the quoting and text cases`; `component: Add the array and object cases of ModuleMetadata`; `listener: Give the launcher session listener a constructor for its bind and move its live checks to gating`; `gating: Write the gating tests of each part and of the declared sets`; `nonfunctional: Write the nonfunctional tests of the security controls`; `smoke: Add buildAndFail on a passing build to the smoke test`; `docs: Name the sets in the README, CONTRIBUTING and the CHANGELOG`; `record: Run the stage's commands and record the outcome` |
| `coverage` | Seams and coverage | Every input from outside a test of the harness is one the test gives: a workspace's random source, a key's creation time and random source, a file repository's URL; a workspace's deletion follows no link; a sample refuses the names Windows keeps for devices and a module name that ends with a dot; every runner is out of debug mode and a report needs a configuration; each documented branch, text form and log line of the harness and its test support has a case; the repository controls, the scrub and the report script's configuration cache are shown in nested builds; and the CHANGELOG names the new controls. | work | `workspace: Give ProjectWorkspace.create a random source and delete a workspace without following links, with the shared log recorder and their cases`; `file-repository: Give FileRepository its URL and render it as given, with its cases`; `key: Give ThrowawayPgpKey.generate a creation time and a random source, with its cases`; `sample-project: Refuse sample paths Windows keeps for a device and module names that end with a dot, with their cases`; `runner-report: Keep every runner out of debug mode, refuse an empty report list and document two readers' edge values`; `scrub-kdoc: Name in the scrub's deterministic test what the scrub removes and keeps`; `readers: Add the readers' and samples' unreached branches, text forms and logs`; `support: Test the test support and give the gating tests the set folders as an input`; `nonfunctional: Show the repository controls, the scrub and the report's cache in nested builds`; `smoke: Give the smoke test two repositories, a managed plugin request and every accepted module shape`; `docs: Name the new controls in the CHANGELOG`; `record: Run the stage's commands and record the outcome` |

### Order and commands

Stages land in table order; stage `verification` runs after `wording` and before `prose`, so `prose` can state the walkthrough's
outcome; stage `corrections` runs after `prose`, since it changes the build script of `module`, the reader of `readers` and
texts `prose` writes; stage `sets` runs after `corrections`, since it changes the listener and the build script
`corrections` leaves, the harness and tests of `samples` and `readers`, the smoke test, and texts `prose` writes; and
stage `coverage` runs last, after `sets`, since it changes the harness, the tests and the build script as `sets` leaves
them and the CHANGELOG bullet `sets` writes. Each stage's commands run only what exercises it (R-1025); every stage ends
with the repository building.

1. **`module`.**
   - `./gradlew :build-logic:gatingTest` (the updated `CatalogsGatingTest` and the root-file gating tests that read the settings);
   - `./gradlew :test-harness:componentTest` (`ProjectWorkspaceComponentTest`);
   - `./gradlew :test-harness:outgoingVariants --variant apiElements` (record what the variant shows of `gradleTestKit()`; A1 is
     settled by the first consumer);
   - `./gradlew :test-harness:build`.
   Record any compiler warning about the two standard libraries (A2).
2. **`samples`.** `./gradlew :test-harness:componentTest`.
3. **`readers`.** `./gradlew :test-harness:componentTest` (A3).
4. **`smoke`.** `./gradlew :test-harness:integrationTest` (cold home: minutes, network; A4, A5, A9).
5. **`conventions`.** `./gradlew :test-harness:integrationTest :test-harness:nonfunctionalTest` (A6, A7, A8, A11).
6. **`wording`.** `./gradlew :build-logic:componentTest` (the renamed test and `TestEnvironmentComponentTest` run).
7. **`verification`.**
   - `./gradlew build`; then the same again, which reports the configuration cache reused;
   - `./gradlew componentTest` and `./gradlew integrationTest`, as `CONTRIBUTING.md` says (the walkthrough of A10: the `import`, the
     `testSets { declare(...) }`, the task names, the sets that are not on `check`), then `./gradlew nonfunctionalTest`;
   - `./gradlew dokkaGeneratePublicationHtml` once: it must still pass with no member module, as the README's sentence says;
   - the outcomes, the nested-build run times and every divergence of `CONTRIBUTING.md` are recorded in the as-built record.
8. **`prose`.** No command; a final `./gradlew build` after the commit.
9. **`corrections`.**
   - `./gradlew :test-harness:componentTest` (the listener's component test and `ModuleMetadataComponentTest` with its new
     test);
   - the first-run check of section 6.14, in its order: `./gradlew :test-harness:clean`; `./gradlew build`;
     `./gradlew integrationTest nonfunctionalTest`, in which `PluginModuleConventionsIntegrationTest` parses the module
     metadata Gradle writes, so the stricter reader is shown on real files; the search of `test-harness/build/test-results/`
     for `SLF4J(`; the smoke test's `<system-out>`;
   - each outcome, and any line containing `SLF4J(` with its text and its task (A12), recorded in the as-built record.
10. **`sets`.**
   - `./gradlew :test-harness:test` after each of commits 11, 12 and 13 (the sets that start no nested build, with the
     cases of each commit);
   - `./gradlew :test-harness:gatingTest :test-harness:deterministicTest`, so each new set runs on its own task and finds
     its tests;
   - `./gradlew :test-harness:nonfunctionalTest` after commit 14 (the five new classes and the configuration-cache test;
     A13);
   - `./gradlew :test-harness:integrationTest` after commit 15 (the smoke test's fourteen methods and the convention
     samples);
   - `./gradlew build` after commit 16;
   - each outcome, with the run times of `integrationTest` and `nonfunctionalTest` with the TestKit home filled (section
     6.10), recorded in the as-built record.
11. **`coverage`.**
   - `./gradlew :test-harness:test` after each of commits 17 to 23 (the sets that start no nested build, with the cases
     of each commit);
   - `./gradlew :test-harness:nonfunctionalTest` after commits 17, 19 and 22, for the deletion's test, the key's log
     cases and the report refused through a workspace, and after commit 24, for its four classes (A13, A14, A16);
   - `./gradlew :test-harness:integrationTest` after commits 22 and 23, for the plugin module sample's new method and
     the Kotlin module sample's two declared sets;
   - `./gradlew :test-harness:gatingTest :test-harness:deterministicTest` after commit 23, so each set runs on its own
     task and finds its tests; then, by hand, `./gradlew :test-harness:gatingTest` four times: as the tree stands, when
     the task is up to date; with an empty folder `e2e` added under
     `test-harness/src/test/kotlin/com/spartanlabs/testing/`, when the task runs and `TestSetsGatingTest` fails on the
     folder; with the folder removed, when the task runs and passes; and once more, when it is up to date;
   - after commit 25, with the TestKit home filled, `./gradlew :test-harness:integrationTest`, for the smoke test's
     nineteen methods (A15, both halves, and A17), and then `./gradlew :test-harness:nonfunctionalTest`, which runs
     again on the changed test classes: the two runs' times, and each class's time from the test reports, give the
     run times and the first run's cost of section 6.10 (A18);
   - `./gradlew build` after commit 26;
   - each outcome, with the number of tests each set ran, which section 9's first table gives, the two tasks' run times,
     each class's time and the first run's cost derived from them, recorded in the as-built record.

### Follow-ups

- The unit's `consequences.md` (not part of this plan) records what this unit closes of the landed sibling's follow-ups: the
  nested-build behaviours of its section 6, the walkthrough of the test-set instructions, the two wording gaps of its section 8.
- The first `PluginSource.Injected` nested build and the `integration` sets of the plugin modules: #6 to #8.
- The consumer tests, the release-version signing and the publication wiring into `Published`: #12.
- The CI job: #5 (the JDK 21 and the cold TestKit home, section 12).
- `test-harness` on the framework's own JVM library plugin after the first release: #23 (what carries over, section 12).
- Whether `ci` splits the two sets across jobs or caches the TestKit home, with the run times of section 6.10: #5.
- The definitions of the component and integration sets (R-10068, R-10069), which list files among what a component test
  leaves out and an integration test exercises without saying whether a test's own temporary directory is one; this
  unit's component tests, as `build-logic`'s do, take it as part of the isolated unit (section 6.7). The unit's
  `consequences.md` records it.

## 14. Considerations

None. Every call this unit makes is settled by its requirements and the design above.
