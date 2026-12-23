# Issue #34 — `build-base` in compile scope in the JVM library plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-34-build-base-compile-scope`.
- **Records:** [#7's `consequences.md`](../consequences.md) notes the scope in section 1, and the follow-up is marked
  closed in [#8's](../../8-publishing-plugin/consequences.md) and [#12's](../../12-acceptance-tests/consequences.md). The
  fix leaves no follow-up and no known gap.

A section number below is one of the plan's.

## As built

- **The dependency** ([section 3](plan.md#3-fix)). `build-jvm-library/build.gradle.kts` declares
  `api(project(":build-base"))`, under a line comment that says why. The two carried plugin markers are
  `implementation`, as before.
- **What the module publishes** ([section 1](plan.md#1-requirements)). Its POM names `build-base` in compile scope and
  the two markers in runtime scope. Its module metadata names `build-base` on `apiElements`, and all three on
  `runtimeElements`.
- **The new test** ([section 4](plan.md#new-a-convention-with-the-jvm-library-plugins-marker-alone)).
  `JvmLibraryConventionEndToEndTest` builds a module that applies a convention of the library's own and no other plugin.
  The JVM library plugin's marker is the one dependency of the build logic that holds the convention, the convention sets
  `spartanBuild { javaFloor = 17 }`, and the module's class files are of major version 61.
- **The shared build logic** (section 4). `BuildLogic.kt`, in `acceptance-tests`, writes the included build for both
  convention tests. `LibraryConventionEndToEndTest` uses it and tests what it tested before.
- **The scope assertions** ([section 4](plan.md#changed-the-published-scope)). `PublishedPluginGatingTest` expects
  `compile`. `PluginModuleFilesEndToEndTest` states `build-base` on the API variant of `build-jvm-library` and its scope
  in the POM, as it does for `build-publishing`.
- **The README and the changelog** ([section 3](plan.md#3-fix)). The README's section on the JVM library plugin has a
  bullet on a library's own convention, and `CHANGELOG.md` records the scope under `### Fixed` of `## [Unreleased]`.

No version moves: every build is `1.0.0-SNAPSHOT`, and nothing is published.

## Deviations

1. **The words of the gating test's KDoc** ([section 4](plan.md#changed-the-published-scope), which takes them from
   `build-publishing`'s). The KDoc of `PublishedPluginGatingTest` says that `build-base` is in compile scope, so that a
   convention plugin of a library's own build compiles `spartanBuild { }` against its types. These are the words of the
   comment on the dependency, and they name the scope the test holds.
2. **Comments the plan does not name** ([section 4](plan.md#4-regression-test)). The two convention tests mark their
   Kotlin strings as Kotlin for the editor, and `JAVA_17_MAJOR`, in the new test and in
   `PluginModuleFilesEndToEndTest`, has a line comment on how the class-file major version follows from the release.
   Nothing the tests do changes.
3. **The e2e set ran for the three classes of the change** ([section 4](plan.md#run), which runs it whole). No other class
   of the set reads the scope the change moves. CI runs the whole set on a pull request to `main`.

## Verification

Run on 2026-12-23, on Windows.

| What ran | Result |
|---|---|
| The new test and the changed assertions, before the change to the build script | failed |
| `./gradlew --continue :build-jvm-library:test --rerun :build-jvm-library:check :acceptance-tests:gatingTest --rerun :acceptance-tests:e2eTest --rerun --tests "*.JvmLibraryConventionEndToEndTest" --tests "*.LibraryConventionEndToEndTest" --tests "*.PluginModuleFilesEndToEndTest"` | passed: 90 tests, none failed or skipped. They are 68 of `build-jvm-library` (gating, component and deterministic) and, of `acceptance-tests`, 5 gating and 17 e2e |
| The build of the API reference with Dokka | passed |
| The POM and the module metadata that `build-jvm-library` publishes to its test repository | the scopes and variants under **As built** |

Not run: `:build-jvm-library:integrationTest`, whose builds take the plugin from an injected class path, and the
nonfunctional set of `acceptance-tests`, whose builds take the plugins' runtime class path, which the change leaves as it
was.
