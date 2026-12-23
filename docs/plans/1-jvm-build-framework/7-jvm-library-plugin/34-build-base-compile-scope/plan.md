# Plan: `build-base` in compile scope in the JVM library plugin

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#34][i34], "A library's own convention plugin cannot compile
  spartanBuild with the JVM library plugin alone".
- **Architecture:** none. The fix corrects a dependency of `build-jvm-library`, which the plan of [#7][i7] built
  ([`../plan.md`](../plan.md)), so this folder sits inside that issue's. It is no unit of a design.
- **Branch:** `fix/issue-34-build-base-compile-scope`, from `main`.
- **What this plans:** the scope in which `build-jvm-library` publishes `build-base`, the tests that hold it, and the
  README and CHANGELOG.
- **Status:** planning only. **Target version:** none moves.

The fix lands before the first release ([#14][i14]), since a published POM and module metadata cannot be changed.

## 1. Requirements

1. A precompiled script plugin in a library's own `kotlin-dsl` build logic, whose one dependency is the JVM library
   plugin's marker and whose `plugins { }` block names that plugin, compiles `spartanBuild { }`, and a module that
   applies the script gets those settings.
2. The POM of `build-jvm-library` names `build-base` in compile scope, and its module metadata names it on `apiElements`
   and `runtimeElements`, as `build-publishing`'s do.
3. The Kotlin JVM plugin and the binary-compatibility validator stay in runtime scope.

## 2. Root cause

`build-jvm-library/build.gradle.kts:36` declares `implementation(project(":build-base"))`. Gradle publishes that in
runtime scope and on `runtimeElements` alone, so a build logic that depends on the marker lacks `build-base` on its
compile class path. The accessor Gradle generates there for `spartanBuild` then takes an `Action<Any>`
("`com.spartanlabs.build.SpartanBuildExtension` is not available"), and the script fails in `compileKotlin` with
"Unresolved reference 'javaFloor'". A trial build from a file repository gives that error on the published files as they
are, and passes, with Java 17 class files, once the same files name `build-base` in compile scope.

A plugin that builds on the base plugin has `build-base` as `api` (`CONTRIBUTING.md`, **A plugin module**), as
`build-publishing/build.gradle.kts:37` does.

No test fails on it. A module's own script and the builds with an injected class path see the whole runtime class path;
`PublishedPluginGatingTest.kt:62` holds the scope at `runtime`; `PluginModuleFilesEndToEndTest.kt:143-147` and
`:230-242` leave it open; and `LibraryConventionEndToEndTest` takes the publishing plugin's marker.

## 3. Fix

- **`build-jvm-library/build.gradle.kts`**, in `dependencies`, the two markers unchanged:

  ```kotlin
  // In compile scope: a convention plugin of a library's own build compiles `spartanBuild { }` against its types.
  api(project(":build-base"))
  ```

- **`README.md`**, in **The JVM library plugin**, a bullet before **One framework version**:

  > - **A convention of the library's own,** in its build logic, can set what its modules share, such as the Java floor.
  >   With this plugin's marker, `<id>:<id>.gradle.plugin:<version>`, as a dependency it compiles `spartanBuild { }`.
  >   One that also uses `kotlin { }` or `apiValidation { }` needs the marker of `org.jetbrains.kotlin.jvm` or of
  >   `org.jetbrains.kotlinx.binary-compatibility-validator` as well, at the version this plugin brings.

- **`CHANGELOG.md`**, under `## [Unreleased]`, `### Fixed`: `build-jvm-library` publishes `build-base` in compile scope,
  so a convention plugin in a library's own build logic compiles `spartanBuild { }` with the JVM library plugin's marker
  as its one dependency (#34).
- **Records**, once the change is built, each with a link to this folder's `final-implementation.md`:
  - [`../consequences.md`](../consequences.md) section 1: a dated note that `build-base` is in compile scope, where it
    says that all three dependencies are in runtime scope;
  - a **Closed** mark on the follow-up row that names #34 in section 7 of
    [`../../8-publishing-plugin/consequences.md`](../../8-publishing-plugin/consequences.md) and of
    [`../../12-acceptance-tests/consequences.md`](../../12-acceptance-tests/consequences.md), and on the former's
    section 4 sentence that `build-jvm-library` does not take `build-base` as `api` yet.
- **Unchanged:** `CONTRIBUTING.md`, which states the rule, and `build-jvm-library/api/build-jvm-library.api`, which
  stays empty.

## 4. Regression test

The tests are written first. The new test and each changed assertion fail before the fix and pass after it.

### New: a convention with the JVM library plugin's marker alone

- **Set and package:** e2e, `com.spartanlabs.testing.e2e.build.acceptance`
  (`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/`).
- **Class:** `JvmLibraryConventionEndToEndTest`, with the shape and KDoc style of `LibraryConventionEndToEndTest`: one
  build in `@BeforeAll` (workspace `cj`, `NestedBuild(workspace, injectPluginClasspath = false).build("jar")`), closed in
  `@AfterAll`.
- **Sample:** the root settings are `SampleProject.settings(source, "convention", pluginManagementStatements =
  listOf("includeBuild(\"build-logic\")"))`; the script is `plugins { id("library-convention") }`, with no plugin request
  of its own; the source is one documented public function; `gradle.properties` is `SampleProject.GRADLE_PROPERTIES`.
  The convention:

  ```kotlin
  plugins { id("io.github.spartanlaboratories.build.jvm-library") }

  spartanBuild { javaFloor = 17 }
  ```

- **Test:** `the module compiles to the Java release its convention sets`.
- **Assertion:** `JarClasses.majors(build/libs/convention.jar)` gives class files of major version 61 alone. The default
  floor is 11, so 61 shows that the convention's value arrived. Today the build in `@BeforeAll` fails with "Unresolved
  reference 'javaFloor'".
- **Support:** the included build's settings and `kotlin-dsl` script move from `LibraryConventionEndToEndTest` into a new
  `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/BuildLogic.kt`, which both classes call:

  ```kotlin
  // The sample with an included build-logic: a kotlin-dsl build that depends on the marker of pluginId alone, with
  // convention as its precompiled script library-convention.
  internal fun SampleProject.withBuildLogic(
      source: PluginSource.Published,
      pluginId: String,
      convention: String,
  ): SampleProject
  ```

### Changed: the published scope

The gating class is in `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/gating/build/jvm/`, the e2e class in
the folder above.

| Set and package | Test | Assertion after the fix |
|---|---|---|
| gating, `com.spartanlabs.testing.gating.build.jvm` | `PublishedPluginGatingTest`, `the published POM names build-base, the Kotlin plugin and the validator and nothing else` | `build-base`'s entry ends in `"compile"`, where it ends in `"runtime"`. The class KDoc gains the words `build-publishing`'s has on the scope |
| e2e, as above | `PluginModuleFilesEndToEndTest`, `each module metadata declares the module's dependencies on its API and runtime variants` | `build-jvm-library`'s is `mapOf(API to setOf(base), RUNTIME to setOf(base, kotlin, validator))`, and the comment on the open scope goes |
| e2e, as above | the same class, `each POM carries the module's dependencies` | `build-base`'s entry of `build-jvm-library` gains `"compile"`; the `take(3)` mapping and its comment go |

### Run

- Before the fix and after it: `./gradlew :build-jvm-library:gatingTest`, and `./gradlew :acceptance-tests:e2eTest
  --tests "*JvmLibraryConventionEndToEndTest" --tests "*PluginModuleFilesEndToEndTest"`.
- Then `./gradlew :build-jvm-library:check :acceptance-tests:gatingTest :acceptance-tests:e2eTest`. No other module's set
  is run: the tests of `build-publishing` take this module's plugin by its runtime class path, which does not change.

## 5. Risks and edge cases

- **A library's build logic** gets `build-base` on its compile class path. No class path gains an artifact it did not
  have at run time, and `build-base` publishes no dependency in compile scope, so detekt stays at run time.
- **`kotlin { }` and `apiValidation { }`** in a convention still need those plugins' own markers, as the trial build
  shows: a plugin module carries other plugins as `implementation` (`CONTRIBUTING.md`).
- **A library that added the base plugin's marker by hand** keeps working: it names the same version.
- **Compatibility:** nothing is published, so no consumer holds the old metadata.
- **CI:** the new class adds one nested build to the e2e job, which [#46][i46] (HTTP 429 from Maven Central) affects.

## 6. Version control

- **Branch:** `fix/issue-34-build-base-compile-scope`, from `main`.
- **One `fix:` change**, scoped `build-jvm-library`: the build script, the tests, `README.md` and `CHANGELOG.md`, with
  this plan and the records above. No version moves: every build is `1.0.0-SNAPSHOT` until the first release
  (`CONTRIBUTING.md`, **Versioning**).

[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i34]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
