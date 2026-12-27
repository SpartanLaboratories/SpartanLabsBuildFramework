# Plan: the Java-floor check holds the versioned classes that the floor's own release loads

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#73][i73], "verifyJavaFloor skips versioned classes that the
  floor's own Java release loads".
- **Architecture:** [the roadmap's units][roadmap], unit `first-fixes`. The code it corrects was built by the plan of
  [#9][i9] ([`../plan.md`](../plan.md)), so this folder sits inside that issue's.
- **Branch:** `fix/issue-73-java-floor-versioned-classes`, cut from `main` at `1972e01`.
- **What this plans:** which classes under `META-INF/versions/` `verifyJavaFloor` holds to the floor, with its tests.
- **Status:** planning only. **Target version:** `1.0.1`.

## 1. Requirements

1. A class under `META-INF/versions/N/` is left out only where `N` is a release above the floor. Every other class is
   held to the floor, as a class at the root is.
2. A folder there names a release where its name is a number as the [JAR specification][jar] writes one,
   `[1-9][0-9]*`, that fits an `Int`. A class in a folder of any other name, or straight under `META-INF/versions/`, is
   held to the floor.
3. One rule holds for the module's jars and its runtime classpath, for a jar and for a folder of class files, with or
   without `Multi-Release: true`: no manifest is read.
4. Each class file checked is counted, each copy of a versioned class for itself, and a class left out is in no count,
   so a jar whose only classes are versioned ones at or below the floor is no longer one with no class. A finding
   names the entry and reads as today.

## 2. Root cause

`isCheckedClass` (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt:138-139`) drops
every entry under `META-INF/versions/`, whatever its folder, and `scanJar` (`:144`) and `scanFolder` (`:154`) filter
by it, so such a class is neither counted nor read. The reason the KDoc gives (`:82-83`), that a runtime of that
release or a newer one alone loads it, holds only for a folder above the floor: from a multi-release jar, a runtime of
the floor's release reads the folders up to its own. The rule came unchanged with the scan from KotlinBottools' build
logic ([`../plan.md`](../plan.md#52-the-java-floor-check), section 5.2).

## 3. Fix

### `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/JavaFloorScan.kt`

- `private fun versionedRelease(entryName: String): Int?` gives the release of the folder under `META-INF/versions/`
  that holds the entry, and `null` for an entry outside it, straight under it, or in a folder whose name is no release.
  The folder's name is the path's part after `MULTI_RELEASE_PREFIX` up to the next `/`; it must match `[1-9][0-9]*` and
  give an `Int` by `toIntOrNull()`.
- `isCheckedClass(entryName: String, maxMajor: Int): Boolean` is true for a name that ends in `.class` whose
  `versionedRelease` is `null` or no greater than the floor's release, `maxMajor - MAJOR_OFFSET`. The two releases are
  compared, not the folder's major with `maxMajor`, so a folder such as `2147483647` does not overflow. `scanJar` and
  `scanFolder` pass their `maxMajor`.
- `classFiles(root: File, maxMajor: Int): Result<FloorScan>` keeps its signature and failures. The floor's release is
  derived from `maxMajor`, the inverse of `classFileMajor`, so no caller changes and the two cannot disagree.
- The KDoc of `classFiles` says which classes are left out and why, and that every other class is checked.

### `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt`

The class KDoc only: the task fails on a class of `jars` or of `runtimeClasspath` above the floor's major version, the
classes of a `META-INF/versions/N/` folder with `N` above the floor left out of both.

### Documents

- `README.md`, the `verifyJavaFloor` item (`:386`): the classes under `META-INF/versions/` are held to `javaFloor` too,
  except those of a folder `N` above it, which only a runtime of release `N` or newer loads.
- `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: `verifyJavaFloor` holds the classes under `META-INF/versions/` to the
  floor, except those of a release folder above it, so a library whose jar or runtime classpath holds a class there
  that is too new for the floor now fails `check` where it passed (#73).
- No version line moves: `gradle.properties` already names `1.0.1`. The API dump is unchanged.
- Once built, [`../consequences.md`](../consequences.md) takes, naming this fix: the first point of
  [section 5](#5-risks-and-edge-cases) as a known gap, and that the exclusion of `META-INF/versions/` in its plan
  (sections 5.2 and 6.6) now holds only for a folder above the floor.

## 4. Regression test

- **Set and package:** deterministic, `com.spartanlabs.testing.deterministic.build.publishing`, in `build-publishing`.
- **Path:**
  `build-publishing/src/test/kotlin/com/spartanlabs/testing/deterministic/build/publishing/JavaFloorScanDeterministicTest.kt`.
- **Test:** `in a jar a versioned class is held to the floor unless its folder is above it`. `lib.jar` holds
  `a/A.class` at major 55 and, at major 66, `META-INF/versions/<n>/a/A.class` for 11, 17 and 18, in this order:

  ```kotlin
  assertEquals(
      FloorScan(
          3,
          listOf(11, 17).map {
              "lib.jar!META-INF/versions/$it/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)"
          },
      ),
      JavaFloorScan.classFiles(jar, maxMajor = 61).getOrThrow(),
  )
  ```

  Today the scan is `FloorScan(1, emptyList())`. Folders 11, 17 and 18 are below, at and just above the floor. With
  `maxMajor = 55`, a floor of 11, the same jar gives two classes and the finding of folder 11 alone.
- **A second test,** `a class in a folder that names no release is held to the floor`: at major 66,
  `META-INF/versions/A.class`, and `a/A.class` in its folders `abc`, `022`, `+22` and `99999999999`. Five classes and
  five findings; today it counts none. `022` and `+22`, read as numbers, would be above the floor and left out.
- **The two tests with folder 22** stay right, and each is renamed to say that a folder above the floor is left out.
  The folder one gains `META-INF/versions/11/a/A.class` at major 66, which it reports.
- **`JavaFloorScanComponentTest`** (component), the case of #73 as reported: a jar written by `JarOutputStream` with
  `Multi-Release: true`, `a/A.class` at 55 and `META-INF/versions/11/a/A.class` at 66, gives two classes and the
  finding of folder 11 at `maxMajor = 61`. Today it gives one class and no finding.
- The KDoc of both test classes follows. No task or nested-build test: the task only hands the floor's major to the
  scan.
- **Run:**
  - `./gradlew :build-publishing:check`
  - `./gradlew :build-publishing:integrationTest --tests "*JavaFloorCheckIntegrationTest"`
  - `./gradlew :acceptance-tests:e2eTest --tests "*LibraryConventionsEndToEndTest" --tests "*ReadmeSnippetsEndToEndTest"`,
    which run the check on real classpaths, where the standard library's versioned `module-info.class` is now read.

## 5. Risks and edge cases

- **A folder above the floor stays unread,** also one whose class is newer than the folder names, such as major 67 in
  `versions/22`, which fails on Java 22. Finding it takes a check of a class against its folder, not against the floor.
- **A build that passed can now fail,** where its jar or a dependency's holds a class too new for the floor in a folder
  at or below it, or under `META-INF/versions/` outside any release folder, a `module-info.class` included. What a
  check reports is no part of the surface (`README.md`, "How releases are versioned"). A jar whose every versioned
  class sits in a release folder and is built for that release or an older one cannot fail by this change;
  kotlin-stdlib 2.5.0, kotlin-reflect 2.5.0, kotlinx-coroutines-core-jvm 1.10.2, slf4j-api 2.0.17, jackson-core 2.20.0,
  bcprov-jdk18on 1.81 and byte-buddy 1.17.7 are such jars.
- **Every copy at or below the floor is held,** also one that a newer folder, itself at or below the floor, hides from
  every release from the floor up, as a hidden class at the root is today.
- **Folders below 9** are below every floor, so they are held. The specification has a runtime ignore them; JDK 21
  still reads `versions/8`.
- **Without `Multi-Release: true`, or in a folder on the classpath,** no runtime reads a versioned entry. The same rule
  holds there, so a too-new class in a folder at or below the floor fails the check although nothing would load it.

## 6. Version control

- **Branch:** `fix/issue-73-java-floor-versioned-classes`, base `main`.
- **One `fix:` change, scoped `build-publishing`:** the source, the two test classes, `README.md`, `CHANGELOG.md` and
  this plan. Maven Central does not serve `1.0.1` yet, so the change rides it.

[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[jar]: https://docs.oracle.com/en/java/javase/21/docs/specs/jar/jar.html#multi-release-jar-files
[roadmap]: ../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order
