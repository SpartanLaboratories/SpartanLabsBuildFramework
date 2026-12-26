# Plan: the umbrella-jar checks report a listed module that has no folder

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#63][i63], "The umbrella-jar check does not notice a module
  folder that does not exist".
- **Architecture:** [the roadmap's units][roadmap], unit `first-fixes`. The code it corrects was built by the plan of
  [#9][i9] ([`../plan.md`](../plan.md)), so this folder sits inside that issue's.
- **Branch:** `fix/issue-63-umbrella-missing-module-folder`, cut from `main` at `cb54f18`.
- **What this plans:** the finding that both umbrella-jar checks give for a listed module with no folder, with its tests.
- **Status:** planning only. **Target version:** `1.0.1`.

## 1. Requirements

1. `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` each fail on a name in
   `spartanBuild.checks.umbrellaJars.modules` that is no folder under the settings directory, whatever the jar holds,
   with one finding for each such name, which names the setting and the folder.
2. A folder that holds no Kotlin source asks nothing of either jar and is no finding, as today.
3. A listed folder that goes between two builds runs the check again: a name that is no longer a folder never keeps a
   passing result, however the setting writes it.
4. The other findings and the two reports stay as they are.

## 2. Root cause

`moduleSources` (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt:58-66`) walks
`<root>/<module>/src/main/kotlin`, and walking a folder that is not there yields nothing, so a misspelled name reads as
a module with no Kotlin source. Nothing else looks at the folder: the sources check asks its jar for none of that
module's files (`:82-84`), and the javadoc check leaves the module out (`:104`). So beside another listed module, with
the misspelled one's files and pages missing from the umbrella's jars, both checks pass.

## 3. Fix

The sources are in `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/`.

### `UmbrellaJarScan.kt`

A new `fun missingFolders(root: File, modules: List<String>): List<String>` gives, for each module of `modules` that is
no directory under `root`, in their order, the line
`<module>: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder`.
`moduleSources`, `sources` and `javadoc` do not change. The object's KDoc says that a module with no folder is a
finding.

### `VerifyUmbrellaJars.kt`

`VerifyUmbrellaJar` gets one more input, computed when the task runs:

```kotlin
@get:Input
val folderFindings: List<String>
    get() = UmbrellaJarScan.missingFolders(rootDirectory.get().asFile, modules.get().sorted())
```

`verifyJar` fails on `folderFindings + result.missing` (`:85-90`), so both tasks report the folders, and those lines
stand first, where the 20-line limit cannot hide them. What else the same wrong name brings ("belongs to no module",
"nothing to fold", "nothing to document") follows, each still true. The exception is the whole report: no log event.

The property is an input because a folder's presence decides the result. Gradle records the folders that the
`sourceFiles` tree enters, so removing the folder of an ordinary name already runs the task again. A name that the
tree's include pattern cannot match, such as `./core`, is in no other input, and without this one its removal would
leave the task up to date.

The KDoc of the class and of `verifyJar`, and the `@throws` of both `verify` functions, say that a module with no folder
fails.

### `ChecksSettings.kt`

The KDoc of `UmbrellaJarsSettings.modules` adds that each name is a folder there, and that one that is not fails both
checks. The API dump is unchanged.

### Documents and the version

- `README.md`, the account of the two checks: a name in the setting that is no folder under the settings directory
  fails both. Its catalog coordinate (`:29`) becomes `build-catalog:1.0.1`.
- `gradle.properties`: `version=1.0.1`. `markersVersion` stays `1.0.0`.
- `CHANGELOG.md`: a section `## [1.0.1] - <date>`, which takes the entries under `[Unreleased]` and, under
  `### Fixed`: the umbrella-jar checks report a listed module that has no folder, so a library with such a name now
  fails `check` where it passed (#63).
- These three change together: `ReleaseDocumentsGatingTest` fails until they agree. `settings.gradle.kts` keeps naming
  the release that Maven Central serves.
- Once built, [`../consequences.md`](../consequences.md) takes, each naming this fix: the first point of
  [section 5](#5-risks-and-edge-cases) as a known gap, the last as a follow-up, and that its plan's non-goal
  ([section 4](../plan.md#4-non-goals)), "a module name that is not well formed is taken as written", no longer holds
  for a name that is no folder.

## 4. Regression test

- **Set and package:** component, in `build-publishing`, `com.spartanlabs.testing.component.build.publishing`.
- **Path:**
  `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/VerifyUmbrellaJarsComponentTest.kt`.
- **Test:** `a listed module with no folder fails both checks, whatever the jar holds`. `core` has `a/Core.kt`, the
  modules are `core` and `stast`, and each task's jar holds everything `core` asks for. For the sources task:

  ```kotlin
  assertEquals(
      ":VerifyUmbrellaSourcesJar: the umbrella's sources jar does not hold what its modules ask for:\n" +
          "  - stast: spartanBuild.checks.umbrellaJars.modules names it, and the settings directory has no such folder",
      assertFailsWith<VerificationException> { sources.verify() }.message,
  )
  ```

  and the same for the javadoc task, with its name and "javadoc jar". Today both `verify()` calls pass.
- **A second test of the class,** for the order: the module `stast` alone, and a sources jar that holds `s/Stats.kt`.
  The lines come in this order: the folder's, "nothing to fold", "belongs to no module".
- **`UmbrellaJarScanComponentTest`** (component): `missingFolders` reports a name that is absent and one that is a file,
  and not a folder with no Kotlin file.
- **`UmbrellaJarsIntegrationTest`** (integration): `CheckSamples.UMBRELLA_BUILD` also lists the module that the Gradle
  property `extraModule` names. With an empty folder `gamma` and `-PextraModule=./gamma` the sources check passes; with
  the folder deleted, the task of the same build is `FAILED` with the finding. Today it is `UP_TO_DATE`.
- **`UmbrellaJarScanDeterministicTest`** stays as it is: `moduleSources` still gives an empty list for a folder that is
  not there, which is true of its Kotlin files.
- **Run:**
  - `./gradlew :build-publishing:check`
  - `./gradlew :build-publishing:integrationTest --tests "*UmbrellaJarsIntegrationTest"`
  - `./gradlew :acceptance-tests:e2eTest --tests "*LibraryConventionsEndToEndTest" --tests "*ReadmeSnippetsEndToEndTest"`,
    which run the two tasks and build the README's scripts
  - `./gradlew :build-logic:gatingTest --tests "*ReleaseDocumentsGatingTest"`

## 5. Risks and edge cases

- **A folder with no Kotlin source still asks nothing,** so a wrong name that happens to name one passes where the meant
  module's files are missing from the jars.
- **A library with a wrong name in the setting fails `check`** where it passed. What a check reports is no part of the
  framework's surface (`README.md`, "How releases are versioned").
- **A name is tested as written.** A nested path and a trailing slash are folders, as before. On a file system that
  ignores case, a name that differs from its folder's only in case finds that folder, and gets no folder line.
- **A name that the include pattern cannot match,** such as `./core`, leaves that module's sources out of `sourceFiles`,
  so a file added to the module and missing from the jar keeps the last passing result. This fix does not change that.

## 6. Version control

- **Branch:** `fix/issue-63-umbrella-missing-module-folder`, base `main`.
- **One `fix:` change, scoped `build-publishing`:** the sources, the tests, the documents of [section 3](#3-fix) and
  this plan. It moves the framework line to `1.0.1`; the markers line stays.

[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i63]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63
[roadmap]: ../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order
