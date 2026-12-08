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
