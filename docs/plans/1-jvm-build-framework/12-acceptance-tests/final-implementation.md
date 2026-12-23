# Issue #12 — The acceptance tests (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-12-acceptance-tests`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to the repository (section 2), the
  follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

The module, its tests and support files, the members that move into the harness and the reader added there, the changes
to `build-catalog` and to `build-logic`'s test, and the documents are the plan's, with the twelve deviations below.

- **The module** (sections [5.1](plan.md#51-the-module-and-what-reaches-its-tests),
  [6.1](plan.md#61-acceptance-testsbuildgradlekts) and [6.2](plan.md#62-settingsgradlekts)). `acceptance-tests` applies
  `buildframework.kotlin-jvm`, `buildframework.test-sets` and `buildframework.nested-build-tests`, in that order, and no
  publication convention, and declares the gating, end-to-end and nonfunctional sets. Its `e2eTest` and
  `nonfunctionalTest` depend on the four framework-line modules' `publishAllPublicationsToTestRepository` by the task's
  path and read the four `build/test-repo` folders as inputs. The root settings include it, first in their list.
- **The tests** (sections [5.3](plan.md#53-the-frameworks-own-files) to [5.8](plan.md#58-the-nonfunctional-set) and
  [6.3](plan.md#63-acceptance-testssrctestkotlincomspartanlabstesting)). Two gating classes, nine end-to-end classes and
  one nonfunctional class, with the support files `AcceptanceRepositories`, `FrameworkFilesFixture` and
  `LibrarySample`. No nested build takes the framework from an injected class path: each that applies it resolves it
  from the four test repositories, and `FrameworkVersionsEndToEndTest` resolves a made `build-base` from a fifth. The
  classes and their numbers are under [Verification](#verification).
- **The harness** (sections [5.2](plan.md#52-support-code-and-what-moves-into-the-harness),
  [6.4](plan.md#64-test-harness-main) and [6.5](plan.md#65-test-harness-tests)). Its main sources hold `CatalogToml`,
  moved from `build-catalog`'s tests, and `PublishedFiles.kt` and `BuildOutput.kt`, moved from its own tests, all
  public; `JarClasses.kotlinMetadataVersions`; and the parameter `dependencyResolutionStatements` of
  `SampleProject.settings`, `singleProject` and `multiProject`, defaulted. The tests of the moved members moved with
  their subject's package.
- **`build-catalog` and `build-logic`** (sections [6.8](plan.md#68-build-catalog) and [6.9](plan.md#69-build-logic)).
  `build-catalog`'s tests import the harness's reader and keep no copy of it, and the module declares the gating set
  alone. `RootBuildFilesGatingTest` lists `acceptance-tests` among the root settings' includes.
- **The documents** ([section 8](plan.md#8-documentation-impact)). `README.md`, `CONTRIBUTING.md` and the root
  `CHANGELOG.md` have the parts section 8 gives them, and `markers-core/CHANGELOG.md` has no entry, since nothing of the
  markers moves.
- **The CI split** ([section 5.9](plan.md#59-assumption-a9-and-the-split)). A9 is false: the plugin-test job took
  19 min 51 s on the [pull request's first run](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/51223625174). `ci.yml` runs each nested-build
  set in a job of its own, `Plugin tests (TestKit)` sums their results, and `WorkflowsGatingTest` and `CONTRIBUTING.md`
  follow, as the plan's patch has them.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). One of its passages says other than the build shows, and has a
dated correction beside it:

- **[Section 6.9](../architecture.md#69-the-acceptance-tests-acceptance-tests)** gives every module of the framework
  line a jar, a sources jar and a Dokka javadoc jar. The catalog publishes its `.toml`, its POM and its module metadata,
  and no jar of any kind ([section 2.3](plan.md#23-outside-world-facts-this-unit-rests-on)), and the tests hold it to
  those files ([section 5.3](plan.md#53-the-frameworks-own-files)). The correction also says what a file repository
  proves of A11 and what waits for Maven Central.

## Acceptance

The acceptance criteria of [#12][i12], in their order, and the test cases the landed units' notes assign to this unit.

| # | Criterion | As built |
|---|---|---|
| 1 | The unpublished module `acceptance-tests` holds the end-to-end and nonfunctional sets of section 6.9, run over the file-repository publication of every module of the framework line. | Met. `TestSetsGatingTest`; `AcceptanceModuleGatingTest`, its four tests. The ten end-to-end and nonfunctional classes run over the four modules' `build/test-repo` folders: three read the files, and the nested builds of the other seven that apply the framework take it from them, with no injected class path |
| 2 | A test proves the second acceptance criterion of #1: a JVM library that applies the JVM library and publishing plugins by catalog alias gets the conventions, with its own settings. | Met. `LibraryConventionsEndToEndTest`, its thirteen tests: Java 17 classes and variants; language and API version 2.4 in explicit API mode; the API dump and its check; detekt with the library's own configuration and without it; the gating set; the POM and its SCM; the API reference with the library's footer and style sheet; and the checks with the library's own settings |
| 3 | The assertions on the framework's own files pass: each module's jar, sources jar, Dokka javadoc jar, POM and module metadata, the plugin classes' Java version and metadata version, the three marker artifacts, and the catalog's plugins. | Met. `PluginModuleFilesEndToEndTest`, its fourteen tests, for `build-base`, `build-jvm-library` and `build-publishing`, whose classes are Java 17 with Kotlin metadata 2.4.0; `MarkerArtifactsEndToEndTest`, its four tests; `PublishedCatalogEndToEndTest`, its five tests, for the catalog, whose files are its `.toml`, POM and module metadata and no jar ([Where the build differs from the design's wording](#where-the-build-differs-from-the-designs-wording)) |
| 4 | Assumption A11 of the design (section 3) is proved as far as a file repository can prove it, and assumption A9 is measured; where A9 is false, the CI job is split by test set. | A11: met, for what a file repository shows ([section 5.5](plan.md#55-assumption-a11-as-far-as-a-file-repository-proves-it)): `MarkerArtifactsEndToEndTest`, `PublishedCatalogEndToEndTest` and `PluginModuleFilesEndToEndTest` for the coordinates under the namespace, the markers' `pom` packaging and dependency, the catalog's `toml` packaging, the POM entries Central asks for and the checksums beside every file; `LibraryReleaseEndToEndTest`, `every file of the release is signed`, for a library's signed release. Maven Central's validation of the framework's own signed files waits for the first upload, [#14][i14]. A9: measured from an empty TestKit home on the work machine, 12 min 52 s ([Verification](#verification)). False on a hosted runner: the plugin-test job took 19 min 51 s on the [pull request's first run](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/51223625174), so the job is split by test set ([section 5.9](plan.md#59-assumption-a9-and-the-split)) |
| 5 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`. | Met. [Verification](#verification); `gradle.properties` holds `version` and `markersVersion` at `1.0.0-SNAPSHOT` |
| 6 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]`. | Met. The README's "Testing" section, its paragraph on `acceptance-tests` and the figures of the nested-build sets, and its "Building" section; the root `CHANGELOG.md`'s entry under `## [Unreleased]`, `### Added` |
| Assigned | Every test case that a landed unit's notes assign to this unit is built ([section 1](plan.md#1-requirements), requirement 7). | Met: [`consequences.md`](consequences.md#6-the-landed-units-follow-ups-and-known-gaps) section 6 gives each case with where it is met |

## Deviations

1. **`JarClasses.kotlinMetadataVersions` has no `@throws` tag** (section 6.4). Every failure of the reader is the
   returned `Result`'s, as with `majors` and `entries` beside it, so its KDoc names the failures under `@return` and
   has no `@throws` line. The section takes the reader's form from the harness's readers, which return an operational
   failure in their `Result` ([`../4-test-harness/plan.md`](../4-test-harness/plan.md#65-the-report-readers) section
   6.5).
2. **`JarClassesComponentTest` covers the reader further than section 6.5 lists** (section 6.5). Beside the annotated
   and plain classes, the entry that is not a class file and the missing file, it has: a class entry that ends after
   its header; an interface with the annotation; a class with the annotation and no `mv`; class files built byte by
   byte, one read whole, one with an element value of an unknown kind and one with a constant-pool tag the reader does
   not know, each failure naming the entry; a file that is not a zip; and the reader's log events. The annotated class
   compiled in the test holds a `static final` `long` and `double`, so its constant pool has entries of two slots, and
   its annotation has string-array, string, enum, class and nested-annotation elements beside `mv`, so the reader is
   shown skipping both. The class is the reader's component test, where the harness's test plan puts each reader's
   cases ([`../4-test-harness/plan.md`](../4-test-harness/plan.md#component-set), section 9).
3. **The gating tasks of `acceptance-tests` also have the root `settings.gradle.kts` as an input** (section 6.1).
   `AcceptanceModuleGatingTest` reads the root settings for the module's include, so `gatingTest` and `test` take that
   file beside the module's own script and the set folders, and a change to the includes reruns them. The block is
   otherwise the one of `test-harness/build.gradle.kts`
   ([`../4-test-harness/plan.md`](../4-test-harness/plan.md#61-the-module-and-its-build-script) section 6.1).
4. **`BasePluginEndToEndTest` runs its second `check` with `--rerun-tasks`** (section 5.7). The second build has the
   plugins and the sources of the first, so without the option both modules' `detektMain` are `UP-TO-DATE` and the
   build would not show detekt analysing them under the root script that names the plugins; with it, both are
   `SUCCESS` in each build, as the section asks. The case is the base plugin's B1, which
   [`../6-base-plugin/consequences.md`](../6-base-plugin/consequences.md#4-sibling-units) section 4 hands to this unit.
5. **`LibrarySample` has three settings the plan's library does not use, and `LibraryConventionsEndToEndTest` builds
   the library four times** (sections 5.4 and 9.1, where it builds three times). The library has a second gating class
   in another package under `com.spartanlabs.testing.gating`, which its gating set does not run; a run-time dependency
   on its barred module, from a repository the test writes into the workspace, while the Gradle property `barredOn` is
   set; and the version of its strict pin from the Gradle property `pinnedKotlin` while that is set. The failing build
   of the umbrella checks also sets both properties and runs the logging-backend and release-metadata checks, so each
   of the library's check settings changes a check's outcome. A fourth build deletes the library's
   `config/detekt/detekt.yml` and fails `detektMain` on the violation, which shows that the framework's own
   configuration is applied. The reference test also asserts the library's style sheet in the rendered pages. The
   library's own settings are what [`../architecture.md`](../architecture.md#69-the-acceptance-tests-acceptance-tests)
   section 6.9 asks the acceptance to show.
6. **`RootScriptsEndToEndTest` runs each passing case with `--rerun-tasks`, and each failing case's root script writes
   a file** (section 5.7). Without the option, a passing case takes the tasks of the case before as up to date. So each
   passing case asserts its tasks `SUCCESS`, and case d's aggregate pages are read right after its build. The file that
   a failing case's root script writes shows that the root's plugins resolved and that the failure is the modules',
   not a failure to resolve the plugins. The cases and their results are the trial builds' that
   [`../8-publishing-plugin/consequences.md`](../8-publishing-plugin/consequences.md#4-sibling-units) section 4 hands to
   this unit (the plan's assumption 9).
7. **`LibraryConventionEndToEndTest` also renders the API reference** (section 5.7, where it builds the POM alone).
   The module holds one documented declaration, so that the reference has a page, and the test asserts the footer the
   convention sets. The case is the convention plugin of a library's own that
   [`../8-publishing-plugin/consequences.md`](../8-publishing-plugin/consequences.md#4-sibling-units) section 4 hands to
   this unit.
8. **`PluginModuleFilesEndToEndTest` also reads the module metadata's dependencies and its sources variant** (section
   5.3). The API and runtime variants' dependencies are asserted for each module, and for `build-jvm-library` the API
   variant is held to nothing beside `build-base`, whose place is an open issue's. The javadoc jars of the two modules
   with public API are held to Dokka's own files. The files are the ones
   [`../architecture.md`](../architecture.md#69-the-acceptance-tests-acceptance-tests) section 6.9 names for every
   module of the framework line.
9. **`BasePluginEndToEndTest` builds the library three times** (sections 5.7 and 9.1, where it builds twice). A third
   build deletes the library's `config/detekt/detekt.yml` and runs `:a:detektMain`, which fails on the violation in `a`,
   `SuspendFunSwallowedCancellation`, and the class's third test asserts it. The two passing builds would also pass if
   detekt applied no such rule; the failure without the file shows that the framework's configuration applies it and
   that the library's own file is what lifts it. The passing builds prove the base plugin taken from a repository,
   which [`../6-base-plugin/consequences.md`](../6-base-plugin/consequences.md#4-sibling-units) section 4 hands to this
   unit as its plan's B1.
10. **`BuildSupportGatingTest` gains five checks, where section 6.5 lists two** (sections 6.5 and 9.2). Beside the
    catalog reader on a two-line `[plugins]` file and the problem reader on a line of build output, it checks the
    statements a sample's settings take in their dependency resolution, the Kotlin metadata version of a class built
    byte by byte, and a module's version directory with its file names, with and without checksums. The class holds one
    check of each part of the harness, and section 6.4 adds five parts, not two; its KDoc names them all. That is the
    class's role in [`../4-test-harness/plan.md`](../4-test-harness/plan.md#9-test-plan) section 9.
11. **`JarClasses.kotlinMetadataVersions` also fails, naming the entry, on a malformed UTF-8 constant** (section 6.4,
    which names a wrong magic number, an unknown constant-pool tag and a truncated entry). `DataInputStream.readUTF`
    reports such a constant with a `UTFDataFormatException`, an `IOException`, which the section's contract keeps for a
    jar that is missing or is not a zip. The reader wraps it in an `IllegalStateException`, "`<entry>` is not a class
    file: a UTF-8 constant is malformed", as it does the other class entries it cannot read, and its KDoc names the
    case. `JarClassesComponentTest` has a case for it, a class entry whose one UTF-8 constant is the byte `0xFF`. The
    reader is the harness's, where [`../architecture.md`](../architecture.md#68-the-test-harness-test-harness) section
    6.8 places `JarClasses`.

12. **`WorkflowsGatingTest` holds more than the split's patch** ([section 5.9](plan.md#59-assumption-a9-and-the-split)).
    It compares the three Gradle commands, the set job's `strategy` block and the whole of the aggregating job as
    pieces, and requires that no `run` line carries on to the next, in a test of its own. Single-line matching let an
    appended `|| true`, a matrix `exclude` or a moved `if: always()` pass.

## Verification

Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.

- **Every test set**, with `build-logic`'s tests, passes on the build without the cases of deviations 9 and 11: 1125
  tests, none failing: gating 142, component 439, integration 156, deterministic 285, end-to-end 66 and nonfunctional
  37. With those two cases the build has 1127 tests, component 440 and end-to-end 67, and both pass: the harness's
  tests on the build as it stands, `JarClassesComponentTest`'s 17 among them, and `BasePluginEndToEndTest`'s three.
- **On the head that merges `main`**, whose merge brings documents alone, the tests of the changed modules run again
  and pass: 643 tests, none failing.
- **The module's classes**, with the nested builds each starts:

  | Set | Class | Nested builds | Tests |
  |---|---|---|---|
  | gating | `TestSetsGatingTest` | 0 | 1 |
  | gating | `AcceptanceModuleGatingTest` | 0 | 4 |
  | e2e | `PluginModuleFilesEndToEndTest` | 0 | 14 |
  | e2e | `MarkerArtifactsEndToEndTest` | 0 | 4 |
  | e2e | `PublishedCatalogEndToEndTest` | 0 | 5 |
  | e2e | `LibraryConventionsEndToEndTest` | 4 | 13 |
  | e2e | `LibraryReleaseEndToEndTest` | 7, in two workspaces | 7 |
  | e2e | `RootScriptsEndToEndTest` | 13 | 13 |
  | e2e | `BasePluginEndToEndTest` | 3 | 3 |
  | e2e | `FrameworkVersionsEndToEndTest` | 1 | 1 |
  | e2e | `LibraryConventionEndToEndTest` | 1 | 2 |
  | nonfunctional | `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` | 3 | 3 |

  The module starts 32 nested builds in eight workspaces, where section 9.1 counts 30: `LibraryConventionsEndToEndTest`
  and `BasePluginEndToEndTest` build once more each (deviations 5 and 9).
- **The harness's changed classes.** `BuildSupportGatingTest` has 18 tests, where it had 13, `JarClassesComponentTest`
  17, where it had 7, and `SampleProjectDeterministicTest` 45, where it had 42. The moved
  `CatalogTomlDeterministicTest`, `PublishedFilesComponentTest`, `PublishedFilesDeterministicTest` and
  `BuildOutputDeterministicTest` keep their 22, 2, 2 and 3. In `build-catalog`, `TestSetsGatingTest` and
  `CatalogPluginsGatingTest` keep their 1 and 3, and in `build-logic`, `RootBuildFilesGatingTest` its 18.
- **Isolated projects** (assumption 1). With isolated projects on, a dry run of
  `:acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest` configures the module and the four modules'
  publications with no problem and stores its configuration cache entry, and a run of the two sets that reuses the
  entry passes in 3 min 7 s. Like the measurement below, the run is of the branch before its last nested builds were
  added: it starts 30 of them.
- **The nested-build sets from an empty TestKit home** (section 5.9).
  `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, run in a copy of the repository with no `build`
  folder and so no `build/testkit/home`, took 12 min 52 s and left the home at 1,563,362,462 bytes (1,491 MiB,
  1.56 GB). Three tests failed when the work machine's test JVM crashed (`EXCEPTION_ACCESS_VIOLATION`), as its JVMs have
  crashed outside these tests too, and each passed when run again. The measurement is of the branch before its last
  nested builds were added, so it covers fewer than the 32 above. The README's "Testing" paragraph and
  `CONTRIBUTING.md`'s row for the nested-build sets say about thirteen minutes on a fast connection, where they said
  about eleven, and about 1.5 GB, as before.

None of these runs was on a hosted runner. On one, the plugin-test job of the
[pull request's first run](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/51223625174) passed in 19 min 51 s, over the 15 minutes of A9. The
split's own runs are later than this file; their outcome is in the resolution comment of [#12][i12].

[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
