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
