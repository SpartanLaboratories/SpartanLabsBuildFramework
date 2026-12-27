# The Java-floor check holds the versioned classes that the floor's own release loads (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-73-java-floor-versioned-classes`.

A section number below is one of the plan's.

## Deviations

1. **`versionedRelease` is a private function of the file, not of `JavaFloorScan`** ([section 3](plan.md#3-fix), which
   names the file and not the holder). Inside the object it is the twelfth function, and detekt's `TooManyFunctions`
   allows eleven, so `:build-publishing:check` failed. `MULTI_RELEASE_PREFIX`, which it alone reads, stands beside it
   at file level. The signature and the behaviour are the plan's.
2. **The jar of `in a jar a versioned class is held to the floor unless its folder is above it` has one entry more**
   ([section 4](plan.md#4-regression-test)): `META-INF/versions/2147483647/a/A.class` at major 66, which both scans
   leave out, so the expected values are the plan's. [Section 3](plan.md#3-fix) compares releases so that this folder
   does not overflow, and no listed test holds that. With the folder's class-file major compared instead, the major
   overflows to a negative number, the class is held to the floor, and the test fails with a fourth class and a finding
   for it.

## The regression tests without the fix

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
