# Research: the TestKit harness

The module `test-harness` lets a test describe a sample build, run it as a nested build with Gradle TestKit, and read
what it produced ([architecture section 6.8](../../architecture.md#68-the-test-harness-test-harness)). It ports
KotlinBottools' and WebTools' harness classes into package `com.spartanlabs.testing.support.build`, adds the plugin
source, and is not published. Its own tests start nested builds of two kinds: samples that apply this repository's
conventions from a copy of `build-logic`, and a smoke test that resolves a plugin by its marker from a file repository on
Gradle 9.7.1 with the JDK 21 toolchain.

## What the questions take as given

- **The parent research, where it is still current.** [`plugin-testing-harness.md`](../../research/plugin-testing-harness.md)
  answers, for Gradle 9.7.1 and the plugin versions this repository still uses:
  - the two plugin sources, injected and published, and why each is needed (F1 to F3);
  - signing at a `-SNAPSHOT` version (F4) and timestamped snapshots in a file repository (F5);
  - the configuration-cache test by two runs of the same build (F7);
  - TestKit's environment: its own Gradle user home, its own daemons, no control over the nested build's JDK, and no
    reading of the user-level `gradle.properties` (F8).

  Its load-bearing claims were re-checked against their sources on 2026-12-06
  ([verification results](../../research/README.md#verification-results)). The questions below take those findings as
  given and ask only what they leave open.
- **The build as it stands.**
  - Gradle 9.7.1.
  - The root build resolves from Maven Central alone (`FAIL_ON_PROJECT_REPOS`).
  - `build-logic`'s own settings take `kotlin-dsl` from the Gradle Plugin Portal.
  - The Kotlin convention requests the JDK 21 toolchain (`jvmToolchain(21)`), and `build-logic` compiles on it too.
  - No toolchain is downloaded (`org.gradle.java.installations.auto-download=false`).
  - Every nested-build test task shares one TestKit home, `build/testkit/home`.
- **Versions.** A version only this repository's build needs lives in `gradle/build.versions.toml`, which is never
  published. logback's version, 1.6.8, is in `gradle/libs.versions.toml`.
- **R-30.**
  - All Kotlin code logs through kotlin-logging 8.0.7, on slf4j on the JVM.
  - kotlin-logging is an internal dependency, never in a public API.
  - A library ships no logging backend; logback is the backend for tests.
- **The machine the build is verified on.** `JAVA_HOME` is unset and a JDK 23 is first on `PATH`. The only JDK 21 is
  one an earlier build downloaded into the Gradle user home's `jdks/` directory.
- **The throwaway key.** WebTools generates its key with `org.bouncycastle:bcpg-jdk18on` 1.86: an ASCII-armoured RSA-2048
  secret key ring under a passphrase. Its end-to-end test signs a nested build's publication with that key through the
  publishing plugin's in-memory signing, on Gradle 9.7.1.

## Questions

### 1. How a nested build finds the JDK 21

How does a build that TestKit starts on Gradle 9.7.1 find the JDK 21 toolchain that this repository's conventions
request, when the outer build downloads no toolchain and the nested build's Gradle user home is the TestKit home?

- **Options.**
  - (a) Toolchain detection finds the JVM the nested build runs on. This works if TestKit starts its daemon on the test
    JVM's Java home, which is the test task's JDK 21 toolchain.
  - (b) The sample's generated `gradle.properties` names the JDK in `org.gradle.java.installations.paths`. The path is
    either the test JVM's `java.home` or one the outer build passes to the test task.
  - (c) The sample's generated `gradle.properties` pins the nested daemon's JVM with `org.gradle.java.home`.
  - (d) A toolchain resolver plugin in the sample's settings, as KotlinBottools' samples apply the foojay resolver from
    the Gradle Plugin Portal.
- **Requirements an answer must meet.**
  - **No downloads.** No toolchain is downloaded, and a sample's own settings resolve from Maven Central alone.
  - **No inherited JDK.** The TestKit home has no `jdks/` directory of its own, so the JDK the outer build found there is
    not visible to a nested build.
  - **Configuration cache.** The nested build runs with the configuration cache on.
  - **Any machine.** The answer works on the machine described above and on a CI runner, whose JDK setup is not yet
    written.
  - **Proof.** A test can show, from the nested build's own output, that it compiled with the JDK 21 toolchain.
- **Evidence that would settle it.**
  - Gradle 9.7.1's source for the Java home of the daemon TestKit starts. That means `GradleRunner`'s implementation and
    the Tooling API connection it opens, and whether a project's `gradle.properties` changes that Java home.
  - Gradle 9.7.1's toolchain detection:
    - the sources of installations it reads: the current JVM, `org.gradle.java.installations.paths`, the locations it
      scans;
    - where it reads that property from: the build's own `gradle.properties`, the Gradle user home's, or the command
      line;
    - how it reports which source found an installation.
  - How Gradle plugin builds that test with TestKit get a specific JDK into their nested builds: the Kotlin Gradle
    plugin's integration tests, Dokka, detekt, the publishing plugin.
- **Findings:** [`nested-build-jdk.md`](nested-build-jdk.md)

### 2. What the module's classpath holds

Which libraries should `test-harness` declare, and in which configurations? TestKit, logging, the JSON and XML readers
and the OpenPGP key generator must work together on the module's own classpath and on the test classpath of every
module that uses it.

- **Options.**
  - **TestKit.** `gradleTestKit()`. The open question is what it adds on Gradle 9.7.1 to a plain Kotlin/JVM module that
    applies neither `java-gradle-plugin` nor `kotlin-dsl`: the TestKit jar alone, or also the Gradle API, Groovy,
    Gradle's own Kotlin standard library, the slf4j API and Gradle's slf4j binding.
  - **Logging.** `io.github.oshai:kotlin-logging-jvm` 8.0.7 on slf4j, with logback as the backend of the module's own
    tests. The open question is how slf4j behaves when another slf4j version's API classes or binding are on the same
    classpath.
  - **JSON, for Gradle module metadata.** Four candidates:
    - Groovy's `JsonSlurper`, which the port source uses through the Gradle API that `kotlin-dsl` supplies;
    - the tree API of `kotlinx-serialization-json`, which needs no compiler plugin;
    - Jackson's tree model;
    - a small hand-written reader.
  - **XML, for POMs and JUnit reports.** The JDK's parsers with DOCTYPE declarations disallowed, as the port source does.
  - **OpenPGP.** `org.bouncycastle:bcpg-jdk18on`, at 1.86 or a later release. The open question is whether the ported
    generator compiles against the later release unchanged.
- **Requirements an answer must meet.**
  - R-30 as given above.
  - Every version the module adds goes in `gradle/build.versions.toml`, except logback's, which stays in
    `gradle/libs.versions.toml`.
  - Everything resolves from Maven Central alone.
  - The root `gradle.properties` sets `kotlin.stdlib.default.dependency=false`, and the Kotlin convention adds the Kotlin
    2.5.0 standard library.
  - The module is not published. Later modules take it through `testImplementation(project(":test-harness"))`, so what
    it brings lands on their test classpaths beside their own. A plugin module's test classpath already holds the Gradle
    API and `gradleTestKit()`, which `java-gradle-plugin` adds.
- **Evidence that would settle it.**
  - Gradle 9.7.1's source for what the `gradleTestKit()` notation resolves to, and the contents of the generated jars it
    names: which third-party packages are relocated and which are not.
  - slf4j 2's documentation on providers and on bindings written for slf4j 1, and kotlin-logging 8.0.7's published POM.
  - Maven Central for the current release of each library compared, and BouncyCastle's release notes since 1.86.
- **Findings:** [`harness-classpath.md`](harness-classpath.md)

### 3. The published plugin source's settings

How must a sample's settings declare a file repository so that `plugins { id("…") version "…" }` resolves the plugin's
marker and implementation from that repository, and everything else from Maven Central alone, on Gradle 9.7.1?

- **Options.**
  - `exclusiveContent` in `pluginManagement.repositories` and `dependencyResolutionManagement.repositories`, with a
    filter that matches by regex both the organization's groups and the marker groups.
  - `content { }` filters on the file repository and on Maven Central.
  - Repository order alone.
- **Requirements an answer must meet.**
  - **Marker groups.** A marker's group is the plugin id (for example `io.github.spartanlaboratories.build.base`), not
    the organization's group, and the filter must match both.
  - **No Portal.** The Gradle Plugin Portal is never consulted.
  - **Snapshots.** A `-SNAPSHOT` publication in a file repository is timestamped, and the sample must resolve it at its
    `-SNAPSHOT` version.
  - **Stand-in plugin.** The smoke test publishes a stand-in plugin to a file repository and resolves it by its marker
    through these settings.
- **Evidence that would settle it.**
  - Gradle 9.7.1's documentation and source for:
    - `exclusiveContent` and its filters;
    - whether `pluginManagement.repositories` honours them when it resolves a plugin marker;
    - how a plugin request becomes a marker coordinate;
    - how a timestamped snapshot resolves from a file repository.
  - The settings that comparable plugin builds generate for their nested builds: Dokka, the publishing plugin, detekt.
- **Findings:** [`published-plugin-settings.md`](published-plugin-settings.md)

### 4. How the module's tests name their logging backend

How do `test-harness`'s own tests name logback as their slf4j provider on Gradle 9.7.1, when the name must not reach the
copy of slf4j inside Gradle's own test worker?

With `systemProperty("slf4j.provider", "ch.qos.logback.classic.spi.LogbackServiceProvider")` on the module's `Test`
tasks, every test task prints, as its worker JVM starts, `SLF4J(E): Failed to instantiate the specified
SLF4JServiceProvider (ch.qos.logback.classic.spi.LogbackServiceProvider)` and the stack trace of a
`ClassNotFoundException` thrown in `org.slf4j.LoggerFactory` under
`org.gradle.process.internal.worker.messaging.WorkerConfigSerializer.<clinit>`. The tasks pass, and the tests' own log
lines are in `logback-test.xml`'s pattern.

- **Options.**
  - (a) The system property on the module's `Test` tasks, as above.
  - (b) A JUnit Platform `LauncherSessionListener` in the module's test sources, registered in `META-INF/services`, that
    sets the property when the launcher session opens.
  - (c) A JUnit Jupiter extension registered by automatic detection, or a setup step in each test class, that sets the
    property.
  - (d) No property: slf4j takes the first provider it finds on the classpath.
  - (e) kotlin-logging's own setting that logs to logback without slf4j.
- **Requirements an answer must meet.**
  - R-30 as given above. logback stays `testRuntimeOnly` of the module's tests, and the harness ships no backend.
  - The tests' provider is named, not left to classpath order: the module's test classpath holds logback's provider and
    the one inside the Gradle API jar ([`harness-classpath.md`](harness-classpath.md), F3 and F4).
  - Gradle's own worker prints no error.
  - It covers every test task of the module: `test`, `integrationTest` and `nonfunctionalTest` all run the `test` source
    set's classes on its runtime classpath.
  - Nothing of it reaches a nested build's daemon.
  - A module whose tests use the harness can do the same in its own tests.
- **Evidence that would settle it.**
  - Gradle 9.7.1's source for a test worker's start: the class loaders of the worker's own classes and of the test
    classes, the packages shared between them for JUnit Platform, when the worker's own slf4j chooses its provider, and
    the context class loader that test processing runs under.
  - JUnit Platform 1.14.5's source and user guide: how a `LauncherSessionListener` is registered, which class loader
    finds it, and when it is notified relative to discovery and execution; and when Gradle opens the launcher session.
  - slf4j 2.0.20's source and documentation: when the provider is chosen and with which class loader, and what its
    internal reporter prints by default.
  - Gradle's issue tracker on a provider property reaching the worker; kotlin-logging 8.0.7's documentation for its
    logback setting.
- **Findings:** [`test-logging-backend.md`](test-logging-backend.md)

## Verification results

The load-bearing claims at the end of the three findings files were re-checked against their sources on 2026-12-07: 62
claims, 19 in [`nested-build-jdk.md`](nested-build-jdk.md), 20 in [`harness-classpath.md`](harness-classpath.md) and 23
in [`published-plugin-settings.md`](published-plugin-settings.md). Each source was re-opened at the tag or version the
claim names: Gradle at `v9.7.1`, the Kotlin Gradle plugin at `v2.5.0`, slf4j at `v_2.0.17`, Dokka at `v2.3.0`, the
publishing plugin at 0.37.0 and WebTools at `3cbbd37`. Each measured claim was measured again, on this machine or against
Maven Central:

- the contents of the jars `gradleTestKit()` resolves to;
- the `javap` listings of slf4j-api and BouncyCastle;
- the JDK 21 XML parser's answer to a DOCTYPE;
- the marker POMs Central serves.

Every claim holds. None fails and none is unclear.

The 24 load-bearing claims of [`test-logging-backend.md`](test-logging-backend.md) were re-checked the same way on
2026-12-07, against Gradle at `v9.7.1`, JUnit at `r5.14.5`, slf4j at `v_2.0.17` and `v_2.0.20`, kotlin-logging at
`8.0.7`, the JDK 21 documentation and its source at `jdk-21-ga`, and the two comparable builds at the commits they name.
The comparison of slf4j's `LoggerFactory.java` and `Reporter.java` between `v_2.0.17` and `v_2.0.20` was measured again
and shows no difference. Every claim holds. None fails and none is unclear.

### Holds, with a narrower reading

None of these changes a recommendation.

- **[`nested-build-jdk.md`](nested-build-jdk.md), claim 2.** The Tooling API connection is not the only place that sets
  the daemon's requested JVM from a map of properties: the command-line launcher's
  `BuildEnvironmentConfigurationConverter` does too. TestKit takes the Tooling API's path, the one cited.
- **[`nested-build-jdk.md`](nested-build-jdk.md), claim 17.** The quoted `IllegalArgumentException` wording is that of
  `Properties.load(Reader)`. The `load(InputStream)` that Gradle calls words it for an input stream, with the same
  meaning.
- **[`harness-classpath.md`](harness-classpath.md), claim 13.** The sorted `javap -protected` listing of slf4j-api has
  about 792 lines, not 754, depending on which classes are included. The listings of 2.0.17, 2.0.19 and 2.0.20 are still
  identical.
- **[`harness-classpath.md`](harness-classpath.md), claim 15.** BouncyCastle's main branch carries a 1.88 entry with no
  date. 1.87 is the newest release on Maven Central.
- **[`published-plugin-settings.md`](published-plugin-settings.md), claim 9.** The source shows the exclusion for a group
  that one filter includes and another excludes, which is the case F3 describes. The claim's heading reads wider than
  that.
- **[`published-plugin-settings.md`](published-plugin-settings.md), claim 16.** `FileTransport`'s check also passes when
  no base name is given.
- **[`test-logging-backend.md`](test-logging-backend.md), claim 22.** The JDK 21 javadoc's sentence on the public
  constructor with no parameters sits in its section on providers deployed as modules. For a provider on the class path,
  its Errors section and the JDK source (`ServiceLoader.java` at `jdk-21-ga`) set the same requirement. In the forum
  thread the plain class is its asker's own workaround, and no post says that a Kotlin `object`'s constructor is private:
  that rests on the language.
- **[`test-logging-backend.md`](test-logging-backend.md), claims 23 and 24.** Both builds' lines hold as quoted. Neither
  says why it keeps the property off Gradle's test worker or names a provider that slf4j-api holds: the reason section 4
  gives is the findings' own reading.
- **[`test-logging-backend.md`](test-logging-backend.md), F4 and F5.** `slf4j.internal.verbosity` also accepts `DEBUG`.
  The daemon also leaves `java.runtime.version` and every key containing `.awt.` as they are; no slf4j key is among the
  keys it leaves.

### Claims about this repository

The findings' statements about this repository were checked against its code as it stood on 2026-12-07:

- the root build resolves plugins and dependencies from Maven Central alone and fails on a project repository
  (`settings.gradle.kts`), and `build-logic` takes `kotlin-dsl` from the Gradle Plugin Portal
  (`build-logic/settings.gradle.kts`);
- the root `gradle.properties` turns off toolchain downloads and the Kotlin plugin's default standard library;
- the nested-build test tasks receive the root's `build/testkit/home` and their module's `build/testkit/projects` as
  system properties (`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestKitHomeLock.kt`);
- `gradle/build.versions.toml` holds only the two versionless JUnit libraries, and `CatalogsGatingTest` pins exactly
  that;
- the plugin-module convention compiles at Kotlin language and API version 2.4, because Gradle pins the standard library
  on the script classpath to its embedded version (`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts`);
- every set task runs the `test` source set's classes on its runtime classpath
  (`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestSetsExtension.kt`), so one registration of a launcher
  session listener in the test resources covers `test` and every set task;
- the test-set convention adds the JUnit BOM as a platform of `testImplementation` and the JUnit Platform launcher as
  `testRuntimeOnly` only (`build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts`), and
  `gradle/build.versions.toml` holds the launcher as the versionless alias `junit-platform-launcher`;
- `NestedBuild` scrubs the environment of a nested build and nothing else: it calls
  `.withEnvironment(scrubbedEnvironment())` and sets no system property
  (`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/NestedBuild.kt:88`);
- with `slf4j.provider` set on the module's `Test` tasks, the test reports of the first test class that starts a nested
  build in each task (`NestedBuildSmokeIntegrationTest`, `ConfigurationCacheNonFunctionalTest`, under
  `test-harness/build/test-results/`) hold an `SLF4J(E)` error and a `ClassNotFoundException` stack trace beside the one
  Gradle's worker prints on the console. They come from `org.gradle.tooling.internal.provider.DefaultConnection`, which
  the Tooling API loads into the test JVM in a class loader of its own, and that copy prints nothing after falling back,
  so it finds one provider. The first test class that logs in every task holds slf4j's `SLF4J(I)` announcement of the
  named provider.

### In the build

No claim of the findings failed in the build. These points, which they derive from sources without a run (section 8 of
each), were seen when the module's tests ran ([`../final-implementation.md`](../final-implementation.md#assumptions), by
the plan's assumptions):

- [`nested-build-jdk.md`](nested-build-jdk.md): the nested daemon runs on the test JVM's JDK 21, for which
  `isCurrentJvm` is `true` (A9), and the task that prints the launcher's facts is safe under the configuration cache
  (A4).
- [`harness-classpath.md`](harness-classpath.md): the module compiles against kotlinx-serialization-json 1.13.0 and
  `bcpg-jdk18on` 1.87 under Kotlin 2.5.0 at API version 2.4, and the compiler prints no warning about the two standard
  libraries (A2, A3).
- [`published-plugin-settings.md`](published-plugin-settings.md): a `-SNAPSHOT` plugin resolves from a file repository
  through `pluginManagement` (A5); one `exclusiveContent` block serves two file repositories (the smoke test's
  `consumer-two`); and the failure for an unresolved plugin names the marker and the repository with its URL (A5, A17).
- [`test-logging-backend.md`](test-logging-backend.md): with the listener in place no copy of slf4j in the test JVMs
  prints a line, and no property is left set (A12).

The module takes one recommendation differently: logback is `testImplementation`, not `testRuntimeOnly`, because the
tests record the harness's log events with logback's own appender
([`../plan.md`](../plan.md#61-the-module-and-its-build-script) section 6.1). It reaches no consumer either way.

Three of the statements about this repository are of its code before the module was finished. As built,
`gradle/build.versions.toml` also holds the harness's four libraries; `NestedBuild` scrubs the environment its caller
gives, the process environment by default; and no `Test` task sets `slf4j.provider`.

## Summary

### The nested build's JDK 21

**Found** ([`nested-build-jdk.md`](nested-build-jdk.md), F1 to F4).

- TestKit sets no Java home for the build it starts, so the Tooling API starts the nested daemon on the JVM that runs the
  test.
- Gradle gives every `Test` task the launcher of the project's toolchain, so the nested-build test tasks run on the
  JDK 21 that the Kotlin convention requests.
- Inside the nested build, that JVM is the current JVM: a toolchain source every build has without any property, and the
  one Gradle ranks above every other installation.
- A `gradle.properties` in a sample's root directory is read for that build alone. It does not reach an included build
  such as the copy of `build-logic`.

**Recommended approach** ([section 6](nested-build-jdk.md#6-recommendation-for-this-repo)).

- The harness writes nothing about the JDK into a sample's `gradle.properties`, and the outer build passes the nested
  build nothing about it. The JDK 21 the conventions request is the JVM the nested daemon already runs on, for the sample
  and for an included copy of `build-logic` alike.
- The smoke test shows this from the nested build's own output. The sample registers a task that prints three facts of
  the launcher for Java 21: its language version, `isCurrentJvm` and its installation path. The task reads them through
  providers, so it is safe under the configuration cache. The test asserts 21, `true`, and the canonical `java.home` of
  the test JVM. It does not assert on the toolchain report's "Detected by" line, which names any one of the sources that
  find the same JDK.

**What follows from it.**

- A nested-build test started outside Gradle on a JDK other than 21, from an IDE for instance, fails with Gradle's message
  that no toolchain matches the request.
- A CI runner runs the build on a JDK 21. GitHub's hosted images set `JAVA_HOME` to a JDK 17, so the job installs 21 with
  `actions/setup-java` before the Gradle step.
- A later test that needs a nested daemon on another JVM writes `org.gradle.java.home` into its sample, and names the
  JDK 21 where included builds read it ([section 5](nested-build-jdk.md#5-pitfalls-and-regrets), pitfall 4). Nothing in
  this module needs that.

**Where sources disagreed.** The earlier research recommended writing the JDK 21's location into each sample's
`gradle.properties` as `org.gradle.java.installations.paths`, read from the outer build's launcher
([`plugin-testing-harness.md`](../../research/plugin-testing-harness.md#6-recommendation-for-this-repo)). Gradle's source
shows that the property is redundant for the sample's root build, which already finds the current JVM, and that it does
not reach the included copy of `build-logic`. The current-JVM source serves both builds, so nothing is written.

**Not taken.**

- `org.gradle.java.home` in the sample's file. Gradle honours it, but it only restates the JVM the daemon runs on.
- A toolchain resolver plugin. It is never consulted when a matching JDK is found, and it needs the Gradle Plugin Portal
  and a download this build turns off.
- A `gradle.properties` in the TestKit home that turns off toolchain detection and downloads for every nested build. It
  would make a missing JDK 21 fail the same way on every machine, at the cost of a file every nested-build task shares.
  While the current JVM ranks first and nothing can be downloaded, it adds nothing. It is the remedy if a nested build is
  ever seen to pick another JDK 21.

### The module's classpath

**Found** ([`harness-classpath.md`](harness-classpath.md), F1 to F8).

- On Gradle 9.7.1, `gradleTestKit()` resolves to:
  - the TestKit jar;
  - a relocated Gradle API jar;
  - ten Groovy jars, `groovy-json` among them, and `javaparser-core`;
  - Gradle's own Kotlin standard library and reflection jars at 2.4.0;
  - the installation beacon.
- The Gradle API jar holds slf4j 2.0.17's API and Gradle's own slf4j 2 provider, neither relocated. The BouncyCastle,
  Jackson and kotlinx-serialization classes inside it are relocated.
- slf4j 2 uses the first provider it finds, and warns when there are more, unless the `slf4j.provider` system property
  names one.
- kotlin-logging 8.0.7 brings no slf4j API of its own.
- The ported key generator calls only classes and methods that exist unchanged in BouncyCastle 1.87. Its deprecated
  key-pair constructor has a non-deprecated equivalent.
- The JDK's XML parser, with DOCTYPE declarations disallowed, rejects one on JDK 21.

**Recommended approach** ([section 6](harness-classpath.md#6-recommendation-for-this-repository)).

- `gradleTestKit()` as `api`, because `GradleRunner` and `BuildResult` appear in the harness's signatures. It is the only
  Gradle notation the module declares: the Gradle API and Groovy are inside it.
- kotlin-logging 8.0.7, slf4j-api 2.0.20, kotlinx-serialization-json 1.13.0 and `bcpg-jdk18on` 1.87 as `implementation`,
  with their versions in `gradle/build.versions.toml`.
  - slf4j-api is declared because kotlin-logging leaves it to its user.
  - Its public API is identical in 2.0.17, the copy inside the Gradle API jar, and in 2.0.20.
- logback, from `gradle/libs.versions.toml`, as `testRuntimeOnly`, so it reaches the module's own tests and no consumer.
  - The module's tests name it from a JUnit Platform launcher session listener (see "The tests' logging provider"
    below).
  - A `logback-test.xml` keeps the Tooling API's own logging at INFO and above.
  - A consuming module's tests get Gradle's provider alone.
- `ModuleMetadata` reads a `.module` file with kotlinx-serialization's JSON tree instead of Groovy's `JsonSlurper`, and
  keeps its public types.
- The key generator uses `JcaPGPKeyPair(PublicKeyPacket.VERSION_4, PGPPublicKey.RSA_GENERAL, keyPair, date)`.
- POMs and JUnit reports are read with the JDK's XML parser, DOCTYPE declarations disallowed. No library is added for XML.

**Two Kotlin standard libraries.** `gradleTestKit()` adds Gradle's 2.4.0 standard library as a plain file, which
dependency resolution does not reconcile with the module's 2.5.0. Both are on every classpath the harness reaches, and
which one comes first is not guaranteed. The module therefore compiles at Kotlin API version 2.4, so every
standard-library call it makes exists in both, whichever comes first. The plugin-module convention pins 2.4 for the same
reason, and the harness needs nothing newer.

**Where sources disagreed.** `JsonSlurper` still compiles and runs unchanged, because `groovy-json` is inside
`gradleTestKit()`. The JSON tree holds as the reader because:

- it is typed and null-safe;
- it needs no compiler plugin and no reflection;
- it does not depend on Gradle keeping Groovy in that notation.

Its cost is one catalog entry and two small jars.

**Not taken.**

- `gradleApi()` or `localGroovy()`: both are already inside `gradleTestKit()`.
- Jackson's tree model: a second JSON library for one reader.
- A hand-written JSON reader: code to keep for a format a library already reads.
- A second Groovy or JSON jar from Maven Central: it would duplicate classes that Gradle's loader picks by name.
- A logging backend shipped with the harness. A library ships none (R-30), and a consumer that wants logback adds it to
  its own tests.

### The published plugin source's settings

**Found** ([`published-plugin-settings.md`](published-plugin-settings.md), F2 to F6).

- A request `id("x") version "v"` becomes a request for the marker `x:x.gradle.plugin:v`, resolved against
  `pluginManagement.repositories` with their content filters.
- The marker, the implementation and the implementation's own dependencies resolve through the plugin repositories. A
  catalog imported by coordinates and the projects' dependencies resolve through
  `dependencyResolutionManagement.repositories`.
- Declaring any plugin repository removes the Gradle Plugin Portal default.
- `exclusiveContent` includes its filter on the repositories it lists, and excludes the same filter on every other
  repository, present and future. Two blocks over one group therefore exclude each other.
- `includeGroupAndSubgroups(g)` matches `g` and every group under it. A regex filter must match the whole group.
- A `-SNAPSHOT` resolves from a file repository through the version's `maven-metadata.xml`, with no setting.

**Recommended approach** ([section 6](published-plugin-settings.md#6-recommendation-for-this-repo)).

- The published plugin source renders the same repositories in `pluginManagement.repositories` and
  `dependencyResolutionManagement.repositories`, and nothing else:
  - one `exclusiveContent` block that lists every file repository it is given;
  - its filter, `includeGroupAndSubgroups` for each group in the union of the groups its caller names;
  - then `mavenCentral()`.
- A file repository is its name, its directory and the groups it serves. The directory is rendered as a URI, so a
  Windows path needs no escaping.
- The injected plugin source renders no `exclusiveContent` block. Its samples resolve from Maven Central alone.
- Generated settings fail on a project repository, as the root build's do. The framework's plugins declare no repository
  ([architecture section 6.3](../../architecture.md#63-the-base-plugin-build-base)), so a convention that adds one fails
  a test, instead of resolving from a source no library declared.

**The smoke test** (F7, F8).

1. A first nested build publishes a stand-in plugin to a file repository at `1.0.0-SNAPSHOT`. The stand-in is built
   with `java-gradle-plugin` and `maven-publish` from one Java class that prints a value unique to the run. The test
   checks the marker POM, the snapshot metadata, and the marker's dependency on the implementation.
2. A second nested build applies the stand-in by id and version through the published plugin source, and prints that
   value. Gradle has no public way to ask which repository served a component, so the value is the proof.
3. A negative control over an empty repository fails with Gradle's "could not resolve plugin artifact" message. The
   message names the file repository and not the Portal.
4. A case whose plugin id lies outside the groups the filter lists fails the same way.

**Where sources disagreed.** The earlier research proposed a regex over the organization's groups and the marker groups
([`plugin-testing-harness.md`](../../research/plugin-testing-harness.md#6-recommendation-for-this-repo)). Two findings
decide against it:

- `includeGroupAndSubgroups` with the organization's group covers the implementation group and every marker group under
  it, with no pattern to escape;
- a regex naming the group alone misses the markers, because it must match the whole group
  ([section 5](published-plugin-settings.md#5-pitfalls--regrets), pitfall 2).

The subgroup filter holds. The earlier research's rule stands: the filter covers the marker groups, and the Portal is
never consulted.

**Not taken.**

- Order alone, with the file repository before Maven Central. A missing marker falls through to Central, and a test can
  pass for the wrong reason.
- `content { }` filters on each repository with an exclusion on Central. They are the semantics of `exclusiveContent`
  written by hand, and they have to be repeated on every repository added later.
- One `exclusiveContent` block per file repository. Two blocks over one group exclude each other, and the group resolves
  from nowhere.
- `gradlePluginPortal()` in the generated settings. Everything such a sample needs is on Maven Central, the markers of
  the plugins it carries included (F9).

### The tests' logging provider

**Found** ([`test-logging-backend.md`](test-logging-backend.md), F1 to F8).

- A Gradle test worker loads its own classes, with its own copy of slf4j, in a class loader that holds Gradle's
  implementation and shares only `org.junit` with the system class loader, which holds the test runtime classpath. The
  worker's copy binds as the JVM starts, before its logging is set up and before any test.
- A system property of a `Test` task is a system property of the worker JVM, so every copy of slf4j in it reads it.
- JUnit Platform opens the launcher session once per worker, after the worker's slf4j has bound and before any test class
  is loaded, and calls then every `LauncherSessionListener` registered through `META-INF/services`. That registration is
  on by default. `ServiceLoader` creates a listener through a public constructor with no parameters, so a listener is a
  class.
- slf4j binds once, on its first use. It reads `slf4j.provider` then, through the class loader of its `LoggerFactory`. A
  named provider that loader cannot load costs an `SLF4J(E)` error with a stack trace, which no setting silences, and
  slf4j falls back to the providers it finds itself. Its announcements are printed at the level
  `slf4j.internal.verbosity` sets, read once; at the default, `INFO`, it announces a named provider.
- By default the Tooling API passes every system property of the client JVM to the build, and the daemon sets them for
  the build's duration. TestKit limits none, and `GradleRunner` has no way to.
- kotlin-logging's own logback setting is a system property too, and still takes whichever provider slf4j bound.

**Recommended approach** ([section 6](test-logging-backend.md#6-recommendation-for-this-repository)).

- A JUnit Platform launcher session listener in the module's test sources, registered in
  `META-INF/services/org.junit.platform.launcher.LauncherSessionListener`. When the session opens it sets `slf4j.provider`
  to logback's provider and `slf4j.internal.verbosity` to `WARN`, binds slf4j through `LoggerFactory.getILoggerFactory()`,
  checks that the factory is logback's `LoggerContext`, and restores both properties, whatever happens.
- The binding goes through slf4j itself, not kotlin-logging, whose first use prints a line of its own.
- The module's tests compile against the launcher with `testImplementation(buildLibs.junit.platform.launcher)`, which the
  JUnit BOM versions.
- No system property on any `Test` task. A module whose tests depend on the harness and want logback copies the listener,
  its service file and that one dependency.

**What follows.** With the property gone from the `Test` tasks, neither the worker's copy nor the Tooling API's reads
the name, and each finds Gradle's own provider alone, as the Tooling API's copy already does after its fallback. The tests'
copy binds to logback before any test class loads and before the first nested build, and no nested build receives the
name.

**Where sources disagreed.** [`harness-classpath.md`](harness-classpath.md) section 8 says that `slf4j.provider` on the
module's `Test` tasks does not reach TestKit's daemons. The Tooling API's source and its documented default (F5) show
that every system property of the test JVM reaches each nested build, and F5 holds. The listener does not depend on it
either way: it leaves no property set once slf4j has bound, and slf4j reads the property once.

**Not taken.**

- The property on the `Test` tasks: Gradle's worker and the Tooling API's implementation read it and print an error, and
  it reaches every nested build.
- A JUnit Jupiter extension: automatic extension detection is off by default, and the extension runs after the test
  classes are loaded and discovered.
- A setup step in every test class: a class that leaves it out binds slf4j by classpath order.
- No name at all: the provider is then the first slf4j finds, and slf4j warns that there are several.
- kotlin-logging's logback setting: a system property with the same reach, which still takes slf4j's choice.
- A separate `JavaExec` for the code that logs, as another build does: the module's tests run on `Test` tasks.
