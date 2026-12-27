# The Java-floor check holds the versioned classes that the floor's own release loads (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-73-java-floor-versioned-classes`.
- **Consequences:** [`../consequences.md`](../consequences.md), the file of the unit whose work this fix corrects, holds
  the follow-ups it leaves, [#86][i86], [#87][i87], [KotlinBottools#102][kb102] and [WebTools#131][wt131]
  ([section 7](../consequences.md#7-follow-ups-this-unit-leaves)), its known gaps and the statement that no longer holds
  ([section 8](../consequences.md#8-known-gaps)).

A section number below is one of the plan's.

## As built

- **What the check leaves out** ([section 3](plan.md#3-fix)). `verifyJavaFloor` leaves out a class only in a
  `META-INF/versions/N/` folder with `N` above `javaFloor`. It holds every other class of the module's jars and of its
  runtime classpath to the floor, with or without `Multi-Release: true`: at the root, and under `META-INF/versions/` in
  the folder of a release at or below the floor, in a folder whose name is no release, or straight under it. A name is
  a release where it matches `[1-9][0-9]*` and fits an `Int`.
- **The scan** ([section 3](plan.md#3-fix)). `versionedRelease` gives the release of an entry's folder (deviation 1),
  and `isCheckedClass` compares it with `maxMajor - MAJOR_OFFSET`, the floor's release. `classFiles` keeps its signature
  and failures, and neither the task's code nor the API dump changes.
- **The counts** ([section 1](plan.md#1-requirements)). The report line and the debug line count each class file
  checked, each copy of a versioned class for itself: on a runtime classpath that holds the Kotlin standard library
  2.5.0, its `META-INF/versions/9/module-info.class` now counts too. A jar whose only classes are versioned ones at or
  below the floor is no longer one with no class. A finding names the entry and reads as before.
- **The tests** ([section 4](plan.md#4-regression-test)). New in `JavaFloorScanDeterministicTest`:
  `in a jar a versioned class is held to the floor unless its folder is above it` and
  `a class in a folder that names no release is held to the floor`. Its two tests with folder 22 are renamed, and the
  folder one has a class in `versions/11` too. New in `JavaFloorScanComponentTest`:
  `in a multi-release jar a class in a folder below the floor is held to the floor`.
- **The version and the documents** ([section 3](plan.md#3-fix)). No version line moves: the fix goes out with the
  framework's `1.0.1`, which Maven Central does not serve yet. With the change go `README.md`, whose account of
  `verifyJavaFloor` says which classes under `META-INF/versions/` are held to `javaFloor`, and `CHANGELOG.md`, whose
  `## [1.0.1]` section records the fix under `### Fixed`.

## Deviations

1. **`versionedRelease` is a private function of the file, not of `JavaFloorScan`** ([section 3](plan.md#3-fix), which
   names the file and not the holder). Inside the object it would be the twelfth function, and detekt's
   `TooManyFunctions` allows eleven. `MULTI_RELEASE_PREFIX`, which it alone reads, stands beside it at file level. The
   signature and the behaviour are the plan's.
2. **The jar of `in a jar a versioned class is held to the floor unless its folder is above it` has one entry more**
   ([section 4](plan.md#4-regression-test)): `META-INF/versions/2147483647/a/A.class` at major 66, which both scans
   leave out, so the expected values are the plan's. [Section 3](plan.md#3-fix) compares releases so that this folder
   does not overflow, and no listed test holds that. With the folder's class-file major compared instead, the major
   overflows to a negative number, the class is held to the floor, and the test fails with a fourth class and a finding
   for it.
3. **The comments and KDoc go further than section 3 lists** ([section 3](plan.md#3-fix), which has the KDoc of
   `classFiles` and of `VerifyJavaFloor` say which classes are left out).
   - The KDoc of `VerifyJavaFloor` also corrects older wording: the task deletes its report once `javaFloor` is
     accepted, not at the start of every run, so a run that refuses the floor leaves an earlier report in place, a
     [known gap](../consequences.md#8-known-gaps) that [#87][i87] holds.
   - The KDoc of `classFiles` also gives the order of its violations and each way it fails. That of `moduleMetadata`
     names its file's format and the order of its violations, and that of `JavaFloorScan` says that a file of the wrong
     kind is a failure too.
   - The JSON text of one deterministic test is marked as JSON.

## Acceptance

| Requirement ([section 1](plan.md#1-requirements)) | Outcome |
|---|---|
| 1. Only a class under `META-INF/versions/N/` with `N` above the floor is left out | Met. `JavaFloorScanDeterministicTest`, at floors of 11 and 17, in a jar and in a folder; `JavaFloorScanComponentTest`, on a multi-release jar written as the JDK writes one |
| 2. A release folder is named `[1-9][0-9]*` and fits an `Int`; every other class under `META-INF/versions/` is held | Met. `a class in a folder that names no release is held to the floor`: straight under the folder, `abc`, `022`, `+22` and `99999999999`. The folder of the largest `Int` is left out |
| 3. One rule for the jars and the runtime classpath, a jar and a folder, with or without `Multi-Release: true`; no manifest is read | Met. Both inputs go through the one scan, which reads no manifest: the deterministic jars and folders have none, and the component jar is marked `Multi-Release` |
| 4. Each class file checked is counted and no other; a finding names the entry and reads as before | Met. The counts and findings of the scan tests. The empty-jar finding reads the same count, and `VerifyJavaFloorComponentTest` and `JavaFloorCheckIntegrationTest` pass unchanged |

## Verification

Run on 2026-12-26 and 2026-12-27 (UTC). `:build-publishing:check` and the API reference ran on the final code. The
integration set and the sets of `acceptance-tests` ran before the last changes, which are a deterministic test entry,
comments and KDoc.

| What ran | Result |
|---|---|
| `:build-publishing:check`: the module's gating, component and deterministic sets, detekt, `apiCheck` and `validatePlugins` | 21, 117 and 101 tests, all passing, with no finding |
| `build-publishing`'s integration set, `JavaFloorCheckIntegrationTest` among it | 64 tests, all passing |
| The e2e set of `acceptance-tests`, `LibraryConventionsEndToEndTest` and `ReadmeSnippetsEndToEndTest` among it | 72 tests, all passing |
| The gating and nonfunctional sets of `acceptance-tests` | 11 and 3 tests, all passing |
| `dokkaGeneratePublicationHtml` | no warning |

### The regression tests without the fix

`./gradlew :build-publishing:deterministicTest --tests "*JavaFloorScan*" :build-publishing:componentTest --tests
"*JavaFloorScan*" --continue`, with the new tests and the source as it was: 3 of the 12 tests of
`JavaFloorScanDeterministicTest` and 1 of the 6 of `JavaFloorScanComponentTest` failed. Each scan left the versioned
classes out, as [section 2](plan.md#2-root-cause) says.

```text
JavaFloorScanDeterministicTest > in a folder a class at the floor passes, and a versioned folder above the floor is left out() FAILED
  expected: <FloorScan(classes=2, violations=[classes/META-INF/versions/11/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)])>
  but was: <FloorScan(classes=1, violations=[])>
JavaFloorScanDeterministicTest > in a jar a versioned class is held to the floor unless its folder is above it() FAILED
  expected: <FloorScan(classes=3, violations=[lib.jar!META-INF/versions/11/a/A.class: class-file major 66 (Java 22), above 61 (Java 17), lib.jar!META-INF/versions/17/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)])>
  but was: <FloorScan(classes=1, violations=[])>
JavaFloorScanDeterministicTest > a class in a folder that names no release is held to the floor() FAILED
  expected: <FloorScan(classes=5, violations=[lib.jar!META-INF/versions/A.class: class-file major 66 (Java 22), above 61 (Java 17), lib.jar!META-INF/versions/abc/a/A.class: class-file major 66 (Java 22), above 61 (Java 17), lib.jar!META-INF/versions/022/a/A.class: class-file major 66 (Java 22), above 61 (Java 17), lib.jar!META-INF/versions/+22/a/A.class: class-file major 66 (Java 22), above 61 (Java 17), lib.jar!META-INF/versions/99999999999/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)])>
  but was: <FloorScan(classes=0, violations=[])>
JavaFloorScanComponentTest > in a multi-release jar a class in a folder below the floor is held to the floor() FAILED
  expected: <FloorScan(classes=2, violations=[lib.jar!META-INF/versions/11/a/A.class: class-file major 66 (Java 22), above 61 (Java 17)])>
  but was: <FloorScan(classes=1, violations=[])>
```

[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[kb102]: https://github.com/SpartanLaboratories/KotlinBottools/issues/102
[wt131]: https://github.com/SpartanLaboratories/WebTools/issues/131
