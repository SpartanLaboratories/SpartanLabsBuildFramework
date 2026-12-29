# Issue #12 — The acceptance tests (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#12][i12], unit `acceptance` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file holds this unit's share of them.
- **Baseline:** `main` at `aa4fb16`.
- **Related:** [`plan.md`](plan.md) (section 2 for the current state and what the landed units hand this one, section 3
  for the assumptions, section 12 for the seams with the other units, section 13 for the follow-ups).

## 1. Published artifacts

This unit publishes nothing: both version lines stay at `1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s.
`acceptance-tests` is not published, applies no publication convention and is no member of the root API reference.
`test-harness`, whose public members grow, is not published either. The four framework-line modules publish the same
files as before: the module reads them and changes none of them.

The parent's [section 1](../consequences.md#1-published-artifacts) lists `acceptance-tests` among the modules that are
not published.

## 2. Blast radius in this repository

- **New module:** `acceptance-tests/`, with its script and, under `src/test/kotlin/com/spartanlabs/testing/`, two gating
  classes, nine end-to-end classes, one nonfunctional class and three support files
  ([`plan.md`](plan.md#61-acceptance-testsbuildgradlekts) sections 6.1 and 6.3). Its `e2eTest` and `nonfunctionalTest`
  depend on the four framework-line modules' `publishAllPublicationsToTestRepository` by task path and read the four
  `build/test-repo` folders.
- **Changed at the root:** `settings.gradle.kts` includes the module, first in its list. The root `build.gradle.kts` is
  unchanged: the module is no member of the API reference, and its set tasks run under the names the root lifecycle
  tasks already have.
- **Changed in `test-harness`:**
  - its main sources gain `CatalogToml`, moved from `build-catalog`'s tests; `PublishedFiles.kt` and `BuildOutput.kt`,
    the helpers moved from its own tests; `JarClasses.kotlinMetadataVersions`; and the parameter
    `dependencyResolutionStatements` of `SampleProject.settings`, `singleProject` and `multiProject`, defaulted, so no
    sample's text changes ([`plan.md`](plan.md#64-test-harness-main) section 6.4). All are public, and the harness stays
    unpublished;
  - its tests: the helpers' tests move with their subject's package, `CatalogTomlDeterministicTest` moves in from
    `build-catalog`, `JarClassesComponentTest`, `BuildSupportGatingTest` and `SampleProjectDeterministicTest` gain
    cases, and the seven nested-build tests that use the helpers change their imports and nothing else
    ([`plan.md`](plan.md#65-test-harness-tests) section 6.5).
- **Changed in `build-catalog`:** `CatalogToml.kt` and `CatalogTomlDeterministicTest.kt` are deleted, and
  `PublishedCatalog.kt` and `CatalogPluginsGatingTest` import the harness's reader. With its only deterministic test
  gone, the module declares the gating set alone, and `TestSetsGatingTest` expects the one folder `gating`
  ([`plan.md`](plan.md#68-build-catalog) section 6.8). Its publication is unchanged.
- **Changed in `build-logic`'s tests:** `RootBuildFilesGatingTest`'s list of the root settings' includes gains
  `acceptance-tests` ([`plan.md`](plan.md#69-build-logic) section 6.9).
- **Changed documents:** `README.md` (the Testing paragraph, the Building list, which names `build-catalog`'s gating
  tests alone, and the figures of the nested-build sets), `CONTRIBUTING.md` (the commands table, `build-catalog`'s row
  among them, the test-harness section, a section for the module and the commit scopes) and the root `CHANGELOG.md`
  (one `### Added` entry under `## [Unreleased]`) ([`plan.md`](plan.md#8-documentation-impact) section 8).
  `markers-core/CHANGELOG.md` is unchanged.
- **The CI job is split:** the plugin-test job took 19 min 51 s on the pull request's first run, so
  `.github/workflows/ci.yml`, `WorkflowsGatingTest` and `CONTRIBUTING.md`'s CI table have the split of
  [`plan.md`](plan.md#59-assumption-a9-and-the-split) section 5.9: one job per nested-build set and an aggregating job
  that keeps the required check's name, `Plugin tests (TestKit)`.
- **Not changed:** the code of the four framework-line modules and of `markers-core`, every convention and task type of
  `build-logic`, `gradle/libs.versions.toml`, `gradle/build.versions.toml`, `gradle.properties` and the root API
  reference's members.
- **What the builds do now:** `./gradlew build` also runs the module's gating tests. `e2eTest` and `nonfunctionalTest`,
  run at the root as the plugin-test job runs them, first publish `build-base`, `build-jvm-library`, `build-publishing`
  and `build-catalog` to their `test` repositories, unsigned, and then start 32 nested builds more, in eight
  workspaces, from the TestKit home that every nested-build task shares
  ([`final-implementation.md`](final-implementation.md#verification)); the three test classes of the framework's own
  files start none. The README's and `CONTRIBUTING.md`'s figures for the nested-build sets are those of the measure
  from an empty TestKit home.
- **Earlier documents:** the architecture's
  [section 6.9](../architecture.md#69-the-acceptance-tests-acceptance-tests) has a dated correction: the catalog
  publishes no jar, and a file repository proves A11 only in part
  ([`final-implementation.md`](final-implementation.md#where-the-build-differs-from-the-designs-wording)). The parent's
  [`consequences.md`](../consequences.md#6-sibling-units) links this file in sections 6 and 9. The landed units' files
  have a closed mark or a dated note beside each passage this unit closes or makes no longer current (section 6):
  [#4's](../4-test-harness/consequences.md) section 7, [#5's](../5-ci/consequences.md) section 7,
  [#6's](../6-base-plugin/consequences.md) sections 7 and 9, [#7's](../7-jvm-library-plugin/consequences.md) sections 7
  and 9, [#8's](../8-publishing-plugin/consequences.md) sections 7 to 9,
  [#9's](../9-published-output-checks/consequences.md) sections 7 to 9 and
  [#10's](../10-published-version-catalog/consequences.md) sections 2, 7 and 8, the note in section 2 saying that the
  catalog module's reader and its deterministic test are the harness's and that the module declares the gating set
  alone. The state boards draw `acceptance-tests` as a planned system (`docs/dashboards/systems.json`), and the version
  catalog's board counts the module's deterministic class (`docs/dashboards/index.html:988`); both are brought to the
  build with the unit's documents, as are the boards of the other systems whose files the unit changes:
  `test-harness`, `repository-build` (`build-logic`'s test and `settings.gradle.kts`) and, with the CI split,
  `continuous-integration`.

## 3. Adoption

Nothing in the repository moves onto `acceptance-tests`: no module depends on it.

The members that move into the harness leave no copy behind: `build-catalog`'s tests take `CatalogToml` from the
harness's main sources, and the harness's own tests take the published-file helpers and the problem reader from there.
No other module holds a copy of any of them. The other tests that could use them keep their own checks:

- The configuration-cache tests of `build-base`, `build-jvm-library` and `build-publishing` (each module's
  `BuildFeaturesIntegrationTest`, and `build-publishing`'s `ConfigurationCacheReuseIntegrationTest`) assert that a
  build's output holds no "problem" at all, a stricter check than the reader's lines.
- `markers-core`'s end-to-end test finds its one published JVM jar with a listing of its own, which the helpers would
  not shorten.

`markers-core` keeps its own end-to-end wiring and its two system properties: it reads its own publication, which
`acceptance-tests` does not read.

## 4. Sibling units

[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7]
`jvm-library-plugin`, [#8][i8] `publishing-plugin`, [#9][i9] `publication-checks`, [#10][i10] `version-catalog` and
[#11][i11] `markers` have landed, and this unit's seams with them are pinned to their code as built in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. What each later unit takes from this one:

- **[#13][i13] `project-site`:** nothing. The module has no public API and publishes nothing, and the root API
  reference keeps its four members.
- **[#14][i14] `first-release`:**
  - the module and its `e2e` set, where #14 adds the test that compiles each snippet of the README's account of how a
    library applies the framework (the parent's [section 6](../consequences.md#6-sibling-units), unit 10), and
    `LibrarySample`, whose script is a model for those snippets;
  - what a file repository proves of A11, and what it leaves to Central: the three markers' POMs with `pom` packaging,
    one dependency and the entries Central requires; the catalog's `.toml`, POM and module metadata, with no jar; and a
    release of a library signed with a throwaway key, with an `.asc` beside every published file but
    `maven-metadata.xml` and the checksums. Central's validation of the framework's own signed files waits for the
    first upload ([`plan.md`](plan.md#55-assumption-a11-as-far-as-a-file-repository-proves-it) section 5.5);
  - the measurement of A9, from an empty TestKit home on the work machine and on the pull request's first run, and the
    shape of the plugin-test job that follows from it ([`plan.md`](plan.md#59-assumption-a9-and-the-split) section 5.9,
    and section 9 here);
  - tests that read the build's version, so the module runs unchanged on the release's commit at `1.0.0`, where the
    framework's test publication is unsigned as at a snapshot ([`plan.md`](plan.md#53-the-frameworks-own-files)
    section 5.3).

## 5. Neighbouring issues

- **[#46][i46]**, open: the plugin-test job's nested builds get HTTP 429 from Maven Central. This unit adds 32 nested
  builds to that job ([`final-implementation.md`](final-implementation.md#verification)). They take only versions
  that other sets already fetch, make one build per case and carry no retry property
  ([`plan.md`](plan.md#91-acceptance-tests) section 9.1), and the repository's retries do not reach them. A failure on a
  429 is that issue's; the remedy it settles applies to these builds as to the others. A split job (section 2) fills
  three cold TestKit homes, where the issue bites hardest.
- **[#33][i33]**, open: the POMs' `git://` address. The assertions on the framework's POM entries ask only that each is
  present and not blank, and pin no scheme and no licence text, so the fix changes no assertion here.
- **[#34][i34]**, open: a library's own convention cannot compile `spartanBuild` with the JVM library plugin's marker
  alone. The assertion on `build-jvm-library`'s POM names `build-base` by group, artifact and version and leaves its
  scope unasserted, so it holds before the fix and after it. The convention test takes the publishing plugin's marker,
  whose `build-base` is in compile scope. The case of the JVM library plugin's marker alone comes with the fix
  (section 7).
- **[#36][i36]**, open: the framework's own publication can release on upload through a Gradle property. No test sets
  the property, and none uploads.
- **[#37][i37]**, open: under isolated projects the JVM library plugin fails in a root project with any project below
  it. No sample applies a framework plugin in its root project: the root scripts hold `apply false` lines only.
- **[#39][i39]**, open: the publication convention's Kotlin/JVM branch does not name its javadoc jar. The three plugin
  modules take the plugin-module branch, which names Dokka's, so the javadoc assertions read what is published now and
  never reach the branch.
- **[#17][i17]**, open: the root of a multi-module library. The pass case of the umbrella checks, over an umbrella
  module that folds others in, is that issue's; here the two checks are shown off, and on, failing on a folder no
  project owns. A plugin for a library's root changes the table of root scripts, which pins today's results.
- **[#19][i19]**, open: the Kotlin Gradle plugin's own ABI validation. The library's `apiDump` and `apiCheck` rows
  change when the check moves, and the validator's refusal of library projects below one another, which no test pins,
  goes with it.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release. The module applies the
  Kotlin/JVM conventions `build-logic` supplies, as the harness does, and moves with it.
- **[#16][i16]**, open: an umbrella module that bundles the plugins. A new framework-line module joins the module's list
  of four in its script, and the tests of the framework's own files with it.
- **[#26][i26] and [#27][i27]**, open: two defects of the harness's `ProjectWorkspace`, a directory value that is not a
  path and an `Error` hidden by `close()`. The module's tests create and close workspaces as every nested-build test
  does, and neither defect changes what they prove.
- **[#29][i29]**, open: the system type and adoption state of each system in `docs/dashboards/systems.json`.
  `acceptance-tests` is one of its entries.
- **[#15][i15], [#18][i18], [#20][i20], [#21][i21], [#22][i22], [#35][i35] and [#38][i38]**, open: none changes what the
  module's tests hold. One that changes how a library applies the framework adds its case to this module.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of the landed units' files that concern it. Every test case their notes assign to
this unit is built ([`plan.md`](plan.md#22-what-the-landed-units-hand-this-one) section 2.2).

| Row | Here |
|---|---|
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): the framework modules' `test` repositories, each emptied before a publication, and a test publication unsigned at every version | Met: the module's two sets depend on each framework-line module's `publishAllPublicationsToTestRepository`, which `deleteTestRepository` runs before, and read the four folders; the tests of the framework's own files find no `.asc` ([`plan.md`](plan.md#51-the-module-and-what-reaches-its-tests) sections 5.1 and 5.3) |
| #4, [section 4](../4-test-harness/consequences.md#4-sibling-units): `PluginSource.Published` over each framework module's `build/test-repo`, under the group `io.github.spartanlaboratories`; `ThrowawayPgpKey.generate` and `withGradleProperty` for a publication at a release version | Met: every nested build of the module that applies the framework takes it from four `FileRepository` values under that group (section 5.1); the key signs the sample library's release, written into its `gradle.properties` ([`plan.md`](plan.md#56-the-library-published-signed-and-resolved) section 5.6) |
| #4, follow-up ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): the consumer tests and the publication's wiring into `PluginSource.Published` | Met: the library that applies the framework and the consumer that resolves its release, over the wiring of section 5.1. The signing part of the row stays closed by [#11][i11] |
| #5, [section 4](../5-ci/consequences.md#4-sibling-units) and follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): A9 measured with every module's sets, and the job split by test set at 15 minutes or more, with the patch made by hand where a later unit changed one of its files | Met on the work machine: the measurement from an empty TestKit home ([`final-implementation.md`](final-implementation.md#verification)), and the patch adapted to the three files as they are now and checked against them ([`plan.md`](plan.md#59-assumption-a9-and-the-split) section 5.9). The job took 19 min 51 s on the pull request's first run, so it is split by test set (section 9) |
| #5, known gap ([section 8](../5-ci/consequences.md#8-known-gaps)): no test watches the plugin-test job's time | Holds: the time is measured once here and read on the pull request's first run; no test watches it later |
| #6, section 4 and follow-up ([section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the base plugin from a file repository (its B1), and a library of two modules with its root lines and without them | Met: `BasePluginEndToEndTest`, two modules with the Kotlin plugin and the base plugin by alias, `check` with an empty root script and with both plugins `apply false` ([`plan.md`](plan.md#57-root-scripts-and-the-builds-around-them) section 5.7) |
| #6, known gap ([section 8](../6-base-plugin/consequences.md#8-known-gaps)): a root script that names the base plugin and not the Kotlin plugin fails with detekt's message | Under test as it is: case k fails, and the test asserts the failure and the absence of the framework's two refusal texts, not detekt's wording. The gap stays #6's |
| #7, section 4 and follow-up ([section 7](../7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the plugin from a file repository (its J1) in a library of one module and one of two, with its root line and without it; two framework versions in one build; a library whose root script names its own Kotlin plugin; a javadoc jar with no page | Met: the library of one module (section 5.4), the root cases a, b, f and g, and `FrameworkVersionsEndToEndTest` (section 5.7); the javadoc assertions ask for a page only of `build-base` and `build-publishing` (section 5.3) |
| #7, known gap ([section 8](../7-jvm-library-plugin/consequences.md#8-known-gaps)): a root script that names an older Kotlin plugin, and not this plugin, fails with the name of a method | Under test as it is: case l, its failure asserted and its message not pinned. The gap stays #7's |
| #7, follow-up (section 7), and #8's section 4: the machine's signing key kept out of the framework's own test publication | Closed by [#11][i11]; the tests of the framework's own files hold it, finding no `.asc` |
| #8, [section 4](../8-publishing-plugin/consequences.md#4-sibling-units) and follow-up ([section 7](../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the plugin from a file repository (its P1) with both plugins and three values; the root scripts that pass and fail; a library's own convention; the refusal of a Dokka that does not see the Kotlin plugin; a module in a build with no Kotlin Gradle plugin; an unsigned snapshot beside a signed release; a javadoc jar with pages | Met: the library (section 5.4), root cases a to m with case i for the refusal and case m for the module in a build with no Kotlin Gradle plugin, `LibraryConventionEndToEndTest` (section 5.7), builds 1 and 2 of section 5.6, and section 5.3 |
| #8, known gap ([section 8](../8-publishing-plugin/consequences.md#8-known-gaps)): no test runs the plugin in a build that has no Kotlin Gradle plugin | Closed: case m refuses the module with the plugin's own message, and its output names no missing class |
| #8, known gap (section 8): a root script that names this plugin alone fails with detekt's message | Under test as it is: case j, as case k. The gap stays #8's |
| #9, [section 4](../9-published-output-checks/consequences.md#4-sibling-units) and follow-up ([section 7](../9-published-output-checks/consequences.md#7-follow-ups-this-unit-leaves)): the checks taken from a repository, with Groovy's JSON at run time (its A1), `check` and a publication of a sample library, and the framework's own files held to the same facts | Met: `check` in section 5.4; the publication, the release tag in three forms and a wrong one, and the snapshot dependency in section 5.6; the framework's files held to the floor, the logging and the releasable facts in section 5.3 |
| #9, follow-up (section 7) and known gap ([section 8](../9-published-output-checks/consequences.md#8-known-gaps)): the first-run time of the nested-build sets, measured again, in the README and `CONTRIBUTING.md` | Met: from an empty TestKit home on the work machine, `README.md:396-397` and `CONTRIBUTING.md:27` say about thirteen minutes and about 1.5 GB ([`final-implementation.md`](final-implementation.md#verification)) |
| #10, [section 4](../10-published-version-catalog/consequences.md#4-sibling-units) and follow-up ([section 7](../10-published-version-catalog/consequences.md#7-follow-ups-this-unit-leaves)): the catalog imported by its coordinates with Maven Central as the only other repository, its aliases and accessors; the check of the framework's own files, the catalog's with no jar; `CatalogToml` moved to `test-harness` | Met: the import and the aliases in section 5.4, `PublishedCatalogEndToEndTest` in section 5.3, and the move in [`plan.md`](plan.md#52-support-code-and-what-moves-into-the-harness) section 5.2 |
| #11, [section 4](../11-markers/consequences.md#4-sibling-units): `markers-core` declares `e2e` first; the test publication is unsigned at every version; `acceptance-tests` applies its kind's convention before its sets; the markers' system properties are their own; the job's time includes the markers' nineteen nested builds | Met: [`plan.md`](plan.md#61-acceptance-testsbuildgradlekts) section 6.1 and section 5.1; the measurement covers every module's sets (section 5.9) |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The README's account of how a library applies the framework, with the test in this module's `e2e` set that compiles each of its snippets | [#14][i14] | A README whose every snippet builds against the published framework. **Closed** by [#14][i14]: `ReadmeSnippetsEndToEndTest` builds the library the README describes, in each form it shows, and every other Kotlin snippet of the README as the script of a module |
| Central's validation of the framework's own artifacts, signed, the three markers and the catalog among them | [#14][i14], at the first upload | A11 settled beyond what a file repository shows. **Closed** by the release of 2026-12-24, which Maven Central validated and published ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2) |
| The pass case of the umbrella checks, over an umbrella module that folds others in | [#17][i17] | The two checks shown passing on the construction a library uses |
| A library's own convention with the JVM library plugin's marker alone as its dependency | [#34][i34], with its fix | The case left out here ([`plan.md`](plan.md#4-non-goals) section 4). **Closed** by [#34][i34]: `JvmLibraryConventionEndToEndTest`, and `PluginModuleFilesEndToEndTest` states the scope of `build-jvm-library`'s `build-base` ([`../7-jvm-library-plugin/34-build-base-compile-scope/final-implementation.md`](../7-jvm-library-plugin/34-build-base-compile-scope/final-implementation.md)) |
| The validator's refusal of library projects below one another | None: [#19][i19] retires the refusal | No test pins it meanwhile |

Each follow-up of [`plan.md`](plan.md#13-sequencing-and-follow-ups) section 13 is a row above, and the first row is
section 5.9's.

## 8. Known gaps

What the build leaves open. What the design leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **The plugin modules' module metadata names no javadoc variant.** `build-base`, `build-jvm-library` and
  `build-publishing` each publish Dokka's javadoc jar, which the publication convention configures
  (`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:45`), and their `.module` files declare the API,
  runtime and sources variants and none for it: the javadoc jar is a file of the publication, found by its name and
  classifier and not through the module metadata. The issue asks for no javadoc variant. `PluginModuleFilesEndToEndTest`
  asserts the javadoc jar as a file and the sources variant, and nothing of a javadoc variant, so one added later
  changes no assertion here.
  > **Corrected 2026-12-29 (#79 as built):** the framework's publishing plugin configures the javadoc jar now. The gap
  > stays: it is a file of the publication, and no variant.
- **The fixture of the framework's files has no test of its own, and its release branch has not run.**
  `FrameworkFilesFixture` writes a published file's name as the tests do: at a snapshot version it replaces the
  timestamp and the build number after the version with `-SNAPSHOT`, and at a release version it keeps the name as
  published. The tests of the framework's own files run the first branch on every run, and a name it does not write
  as they expect fails the lookup, naming the file and the names held. The second branch first runs on the release's
  commit, at `1.0.0` ([#14][i14]), where a wrong name fails those tests in the same way, before the release.
  > **Corrected 2026-12-23 (#14 as built):** the second branch has run: with the build at `1.0.0`, the tests of the
  > framework's own files pass on it.
- **The module's gating tests leave the gating tasks' block of its script unasserted.** `AcceptanceModuleGatingTest`
  holds the block of the nested-build sets and not the one after it, which gives `gatingTest` and `test` the
  repository's root and the module's script, the root settings and the set folders as inputs. Without the root, every
  gating test fails, naming the property. Without the inputs, an edit of those files would leave the two tasks up to
  date, and no test would fail. This is read from the script, not tried.

## 9. The plan's assumptions

The sixteen assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and their outcome. Assumption 13 is
false: the plugin-test job took 19 min 51 s on the pull request's first run on a hosted runner, so the split of
[`plan.md`](plan.md#59-assumption-a9-and-the-split) section 5.9 is made
([`final-implementation.md`](final-implementation.md#verification)). The split jobs' times are in the resolution comment
of [#12][i12].

| Assumption | Outcome |
|---|---|
| 1: a task dependency on another project's task by its path, and that project's folder read through `isolated.rootProject.projectDirectory`, work under isolated projects | Holds: the module's script wires both sets so, and with isolated projects on the two configure with no problem and pass ([`final-implementation.md`](final-implementation.md#verification)) |
| 2: the plugin modules' classes that carry Kotlin metadata carry `mv = [2, 4, 0]` | Holds: `PluginModuleFilesEndToEndTest`, `every class of each jar that carries Kotlin metadata carries version 2_4_0` |
| 3: a published plugin jar holds its plugin's descriptor and its implementation class | Holds: `PluginModuleFilesEndToEndTest`, `each jar holds the plugin's class and its descriptor` |
| 4: the javadoc jars of `build-base` and `build-publishing` hold pages, and the one of `build-jvm-library` none | Holds: 22 and 39 pages, and none in the jar of `build-jvm-library`. `PluginModuleFilesEndToEndTest` holds the first two to Dokka's files |
| 5: a marker publication is a POM of `pom` packaging with one dependency and the module's POM entries, and no module metadata | Holds: `MarkerArtifactsEndToEndTest`, its first three tests |
| 6: a file repository serves its newest snapshot to nested builds that share one TestKit home | Holds: each run empties the four test repositories and publishes the modules under a new timestamp, and the nested builds of every later run resolve the new files from the one home the runs share |
| 7: `-Pversion=1.0.0` makes a library at `1.0.0-SNAPSHOT` a release, and a release signed with a throwaway key publishes to its own file repository | Holds: `LibraryReleaseEndToEndTest`, `every file of the release is signed` |
| 8: a library's included `build-logic` takes `kotlin-dsl` from the Gradle Plugin Portal and its dependencies from the file repositories and Maven Central | Holds: `LibraryConventionEndToEndTest` |
| 9: the root-script results of the two trials hold with the plugins from the four test repositories, by catalog alias | Holds: `RootScriptsEndToEndTest`, its thirteen cases, each with the result of [`plan.md`](plan.md#57-root-scripts-and-the-builds-around-them) section 5.7 |
| 10: the Kotlin plugin 2.2.0 comes once into the shared TestKit home, where the markers' end-to-end test already takes it | Holds: the markers' consumers and cases g and l take it, and the home holds it beside 2.4.0 and 2.5.0 |
| 11: `strictPins` accepts the standard library that the library declares `strictly` at the Kotlin plugin's version | Holds: `LibraryConventionsEndToEndTest`, `a pin at another version fails the release-metadata check, which passes at the library's own` |
| 12: the root `build/dokka/html/index.html` exists after the aggregate renders | Holds: `RootScriptsEndToEndTest`, case d, reads it and both modules' pages |
| 13: the work machine's time for the three sets from an empty TestKit home stands for the hosted job's | False: 19 min 51 s on the pull request's first run (above). On the work machine the sets take 12 min 52 s from an empty home ([`final-implementation.md`](final-implementation.md#verification)) |
| 14: one JVM, Gradle 9.7.1 and the JDK 21 toolchain on the work machine | Holds for every run here, and no sample sets a `javaToolchain` |
| 15: a file repository serves a made `build-base`, a jar and a POM, as its POM describes it | Holds: in `FrameworkVersionsEndToEndTest`, the JVM library plugin fails on the made, newer `build-base`, naming both versions |
| 16: the Dokka page `build/dokka/html/index.html` carries the footer the library sets | Holds: `LibraryConventionEndToEndTest` and `LibraryConventionsEndToEndTest` read the footer there |

This unit also settles assumptions of the design and of the landed units:

| Assumption | Outcome |
|---|---|
| A11 of the [design](../architecture.md#3-assumptions): Maven Central accepts the three marker artifacts and the catalog under the namespace | Proved as far as a file repository proves it ([`plan.md`](plan.md#55-assumption-a11-as-far-as-a-file-repository-proves-it) section 5.5). Maven Central's validation of the framework's own signed files waits for the first upload, [#14][i14] (section 7). **Settled** by the release of 2026-12-24: Maven Central accepted them ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2) |
| A9 of the design: one CI job runs every nested-build set in acceptable time on a hosted runner | Assumption 13 above |
| B1 of [#6][i6]: taken from a repository, the base plugin behaves as it does from an injected class path | Holds: `BasePluginEndToEndTest` |
| J1 of [#7][i7]: taken from a repository, the JVM library plugin behaves as it does from an injected class path | Holds: the library of `LibraryConventionsEndToEndTest`, `RootScriptsEndToEndTest` and `FrameworkVersionsEndToEndTest` |
| P1 of [#8][i8]: taken from a repository, the publishing plugin behaves as it does from the class path of its own tests | Holds: the library of `LibraryConventionsEndToEndTest` and its release in `LibraryReleaseEndToEndTest`, `RootScriptsEndToEndTest` and `LibraryConventionEndToEndTest` |
| A1 of [#9][i9]: Groovy's JSON is visible to the plugin at run time | Holds from a file repository: the Java-floor and release-metadata checks, which read module metadata with it, pass in `LibraryConventionsEndToEndTest`, and the release-metadata check fails where that class and `LibraryReleaseEndToEndTest` say it does |

[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i16]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/16
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i22]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i34]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
