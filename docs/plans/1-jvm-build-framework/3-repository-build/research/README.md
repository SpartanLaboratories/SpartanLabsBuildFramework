# Research: the repository's own build

Research for [SpartanLaboratories/SpartanLabsBuildFramework#3](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3),
"The repository's own build", unit `repository-build` of [`../../architecture.md`](../../architecture.md). The parent
design's research, [`../../research/README.md`](../../research/README.md), already settles the versions the build carries,
the plugin modules' compile settings, the catalog's shape, detekt's baseline mechanism and the test harness's layout. It
is cited here, not repeated.

## Questions

### 1. Component tests of the conventions on an in-memory project

How can a component test apply each of `build-logic`'s precompiled convention plugins to an in-memory Gradle project
(`ProjectBuilder`) on Gradle 9.7.1, and observe what the convention configured? The conventions apply the Kotlin Gradle
plugin 2.5.0 with `java-gradle-plugin`, `com.vanniktech.maven.publish` 0.37.0, Dokka 2.3.0, detekt 2.0.0-alpha.7 and the
binary-compatibility validator 0.18.2.

- **The conventions under test.** Five precompiled script plugins in the included `build-logic` build, each applied to a
  module by id:
  - **Kotlin/JVM:** the Kotlin JVM plugin, the JDK 21 toolchain, and the standard library on the classpath.
  - **The plugin module:**
    - `java-gradle-plugin` with the Kotlin JVM plugin;
    - language and API version 2.4, `jvmTarget` 17, `-Xjdk-release=17`, `-Xsam-conversions=class`, Java compatibility 17;
    - explicit API mode and the validator;
    - detekt with `buildUponDefaultConfig` and a baseline file, its per-compilation tasks joined to `check`;
    - `kotlin-stdlib` as `compileOnly`.
  - **The test sets:** one `Test` task per declared set, selecting its classes by package and failing when nothing
    matches, plus the JUnit dependencies.
  - **The nested-build tests:** the tasks that start nested builds share a build service with one permit, a TestKit home
    and a projects directory, all passed as system properties, and they have a timeout.
  - **Publication:**
    - `com.vanniktech.maven.publish` with the platform for the module's kind;
    - the Dokka javadoc jar and the sources jar;
    - signing and the POM;
    - `coordinates(...)`;
    - a `test` file repository in the build directory.
- **Options.**
  - (a) Apply the convention by id, then assert on extensions, tasks, compiler options, filters and declared
    dependencies, without evaluating the project.
  - (b) As (a), then evaluate the project (`ProjectInternal.evaluate()`) before asserting on what the applied plugins
    configure late: `afterEvaluate` hooks, the publication's platform and its POM.
  - (c) Keep the wiring in plain Kotlin functions that the scripts call. Test those functions on a project that carries
    only the third-party plugins they configure.
- **Requirements an answer meets.**
  - No nested build and no TestKit: these are component tests in `build-logic`'s own test source set.
  - No network: nothing resolves a configuration.
  - One test class per convention. Each asserts what the convention sets, not the third-party plugins' own behaviour.
  - Runs on Gradle 9.7.1 with a JDK 21 toolchain, and stays valid across the Gradle 9.x releases the framework supports.
  - Each test project is independent of the others and of the developer's Gradle user home.
- **Evidence that settles it.**
  - Gradle's documentation and source for `ProjectBuilder` on 9.x:
    - what it supports;
    - its known limits, for build services, `afterEvaluate`, providers and the configuration cache;
    - whether `ProjectInternal.evaluate()` is the way to run the evaluation lifecycle.
  - For each of the five plugins:
    - whether its own tests apply it with `ProjectBuilder`;
    - whether it applies cleanly there;
    - which of its configuration happens at application, which in `afterEvaluate`, and which only when a task is
      realised.
  - How comparable projects component-test their convention plugins without TestKit.
  - The organization's existing `ProjectBuilder` tests of build logic in KotlinBottools, WebTools and SpartanGraphics.
- **Findings:** [`projectbuilder-convention-tests.md`](projectbuilder-convention-tests.md)

## Verification results

Each load-bearing claim of [`projectbuilder-convention-tests.md`](projectbuilder-convention-tests.md#7-load-bearing-claims)
was re-opened at its source on 2026-12-07, at the tag or version the claim names.

- **Hold:** claims 1 to 3, 5 to 21 and 23 to 29.
  - Claim 6 holds with a looser label than its wording suggests: the quoted sentence is the deprecation notice of the 8.x
    notes, announcing that Gradle 9.0 runs `ProjectBuilder` on Java 17 or newer.
  - Claim 21 holds. The validator registers its tasks from `withPlugin(...)` callbacks, so they appear when the Kotlin plugin
    is applied, before or after the validator.
- **Unclear: claim 4, in part.** The quoted loader code holds. That `ProjectBuilder` reads Gradle properties through that
  loader is not shown by the cited file. Clearing `ORG_GRADLE_PROJECT_*` from the test JVMs (findings, section 5) costs
  nothing whether or not it does.
- **Did not hold: claim 22.** The Dokka test it cites calls `enableV2Plugin()`, which writes the plugin-mode property into
  the project's `gradle.properties` before the plugin is applied. What holds is that Dokka takes `V2EnabledWithHelpers`,
  a V2 mode, when the property is unset. No test shows Dokka applied with no property at all. Claim 22 and finding F11
  state this; the fallback is to write the mode into the test project's `gradle.properties` before `build()`.
  - **In the build** the derived part holds: Dokka 2.3.0 applies to an in-memory project with no plugin-mode property,
    and the project evaluates, so no test project writes one (assumption U2,
    [`../consequences.md`](../consequences.md#7-the-plans-assumptions)). The root `gradle.properties` sets the mode for the
    repository's own build, as [`../plan.md`](../plan.md#53-the-settings-the-root-build-and-the-properties) section 5.3
    has it.
- **Did not hold in the build: F11's account of Dokka's source sets.** F11 gives Dokka one source set per Kotlin source
  set. Dokka 2.3.0 also registers one named `java<Name>` for each Gradle source set (`javaMain`, `javaTest`), suppressed
  in a Kotlin module and left out of the generation, so the build's Dokka configuration gives every source set its
  source link, not only the Kotlin ones ([`../plan.md`](../plan.md#2-current-state) section 2,
  [`../final-implementation.md`](../final-implementation.md#helpers)).

Currency on the same date: Gradle's newest release is 9.9.3 (2026-11-27); Kotlin 2.5.0, `com.vanniktech.maven.publish`
0.37.0, detekt 2.0.0-alpha.7, the binary-compatibility validator 0.18.2 and Dokka 2.3.0 are each the newest of their line.

## Summary

### Component tests of the conventions

- **The approach.** Each convention gets one component test class. The class applies the convention by id to a fresh
  `ProjectBuilder` project and asserts what it registered and configured: extensions, tasks, compiler options, filters,
  build-service registrations and declared dependencies. It does not evaluate the project (option (a)). KGP's, detekt's
  and Dokka's own tests observe their plugins the same way (findings F7, F9, F11; claims 9, 20).
- **Evaluation in two places only** (option (b)). The publication on a `java-gradle-plugin` module exists only after
  evaluation, because Gradle creates `pluginMaven` and the plugin markers in `afterEvaluate` (claim 15). One further test
  evaluates the plugin-module convention's project once, so the late hooks of `java-gradle-plugin`, the validator and KGP
  are known to pass. Evaluation goes through `ProjectInternal.evaluate()`, an internal method that is not deprecated and
  that KGP's own tests use (claims 7 to 9).
- **Plain helpers keep their own tests** (part of option (c)): the naming and selection logic of the test sets is pure and
  gets gating and deterministic tests. Option (c) as the main approach is not used: it tests a helper on a project with no
  plugin, not the convention as a module applies it.
- **The fixture.** `ProjectBuilder.builder().withName(...).withProjectDir(...).withGradleUserHomeDir(...)`, both
  directories from JUnit's `@TempDir`, so no test reads the developer's Gradle user home or another test's project (claims
  2, 3, 5). The three internal-API reads each sit in a one-line support function, so a Gradle upgrade changes one line:
  `ProjectInternal.evaluate()`, `TaskInternal.requiredServices` for `usesService` (claim 27) and `MavenPomInternal` for
  the POM's licences, developers and SCM (claim 28).
- **What the tests require of the conventions.**
  - **No convention reads a version catalog from the project.** A `ProjectBuilder` project has none, and a `libs` accessor
    in a precompiled script fails there (claims 11, 12). `build-logic`'s own build reads the catalogs; the conventions
    take the versions from it.
  - **Nothing is registered in `afterEvaluate`.** A test-set task is registered when the module declares the set, so the
    test sees it without evaluating (findings section 3.4; claim 10).
  - **The publication's platform is chosen from `plugins.withId(...)` hooks**, so applying the convention before or after
    the module's kind plugin gives the same publications, and the late call of `com.vanniktech.maven.publish` is a no-op
    after an explicit `configure(...)` (claims 16 to 18).
  - **Nothing in a test resolves a configuration or reads an unset toolchain-backed value** (findings section 5): no
    network, no JDK lookup.
- **What these tests cannot show:** configuration-cache store and reuse, task execution, dependency resolution, class
  loading across modules and the published marker artifacts (findings F2, claim 1). They belong to the tests that start
  nested builds, from the TestKit harness on.
- **Open until the first test runs** (findings section 8). Nothing was executed. The first test written is a throwaway
  check that applies KGP 2.5.0, `java-gradle-plugin`, `com.vanniktech.maven.publish`, Dokka, detekt and the validator
  to one in-memory project and evaluates it.
  - `com.vanniktech.maven.publish` 0.37.0 and the validator 0.18.2 have no `ProjectBuilder` evidence at all, and
    evaluation with KGP and Dokka together was not seen. If a plugin cannot be applied or evaluated there, that
    convention's test keeps the assertions that do pass, and the rest moves to the nested-build tests.
  - Dokka applied with no plugin-mode property is derived from its source. The fallback is the property written into
    the test project before `build()`.
  - The sources-jar and signing task names come from the first run's `tasks.names`, not from this research.

### What the organization's repositories already do

- **KotlinBottools** (`main` at
  [`84ed6ea`](https://github.com/SpartanLaboratories/KotlinBottools/tree/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac)):
  - It runs on the Gradle 9.7.1 wrapper, with the distribution checksum in
    [`gradle-wrapper.properties`](https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/gradle/wrapper/gradle-wrapper.properties).
  - Its `build-logic` gives every task that starts nested builds one TestKit home and a projects directory, both as
    system properties, the single-permit `TestKitHomeLock` service through `registerIfAbsent`, and a 30-minute timeout
    ([`build-logic/build.gradle.kts:43-75`](https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/build.gradle.kts#L43-L75)).
  - Its `test` task runs the gating, component and deterministic packages and fails on an empty run
    ([`build-logic/build.gradle.kts:160-167`](https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/build.gradle.kts#L160-L167)).
  - Its root Dokka aggregate carries the theme and the footer
    ([`build.gradle.kts:27-34`](https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build.gradle.kts#L27-L34)).
  - Its conventions hold the JUnit and logback versions as hand-written constants
    ([`BotToolsBuild.kt:70-73`](https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/build-logic/src/main/kotlin/BotToolsBuild.kt#L70-L73)).
    This repository's build takes every version from its catalog files instead
    ([`../../architecture.md`](../../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files),
    section 6.1).
- **Where the plugins resolve from**, checked on 2026-12-07:
  - Maven Central serves the plugin markers of the five carried plugins at the catalog's versions: the Kotlin JVM plugin
    2.5.0, Dokka 2.3.0, detekt 2.0.0-alpha.7, `com.vanniktech.maven.publish` 0.37.0 and the validator 0.18.2. The root
    build therefore resolves its plugins from Maven Central alone.
  - `org.gradle.kotlin.kotlin-dsl`, which `build-logic` applies, is served by the Gradle Plugin Portal and not by Maven
    Central ([its marker on the Portal](https://plugins.gradle.org/m2/org/gradle/kotlin/kotlin-dsl/org.gradle.kotlin.kotlin-dsl.gradle.plugin/maven-metadata.xml)),
    so `build-logic`'s settings name the Portal for plugins.
