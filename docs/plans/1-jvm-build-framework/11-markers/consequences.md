# Issue #11 — The markers module (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#11][i11], unit `markers` of
  [`../architecture.md`](../architecture.md#11-decomposition), and [#32][i32], which the same change fixes.
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file holds this unit's share of them.
- **Baseline:** `main` at `3571fa9`.
- **Related:** [`plan.md`](plan.md) (section 2 for the current state, section 3 for the assumptions, section 12 for the
  seams with the other units, section 13 for the follow-ups), the as-built record
  [`final-implementation.md`](final-implementation.md), and the research behind the plan,
  [`../research/markers-multiplatform-publication.md`](../research/markers-multiplatform-publication.md).

## 1. Published artifacts

This unit publishes nothing: both version lines stay at `1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s. It adds
the markers line's one module, `io.github.spartanlaboratories:markers-core`, with two publications:

- **`markers-core`, the root.** Its jar, module metadata, POM, sources jar, javadoc jar and Kotlin tooling metadata. The
  module metadata sends a Gradle consumer to the JVM variants of `markers-core-jvm`; the POM holds exactly one dependency,
  `markers-core-jvm` at the same version, scope `compile`, in place of the dependencies Kotlin writes there, so a
  consumer that reads only the POM gets the same classes ([`plan.md`](plan.md#53-the-root-pom-and-the-jvm-pom) section
  5.3; [`final-implementation.md`](final-implementation.md#deviations), deviation 2). Its sources jar holds a manifest
  alone: with one target, Kotlin puts the shared sources in the JVM module's sources jar. With a second target, tried
  with a JavaScript one in a copy of the repository, the root's sources jar holds `commonMain` too.
- **`markers-core-jvm`.** Its jar, module metadata, POM, sources jar and javadoc jar. Its classes are class-file major 55,
  its three JVM variants carry `org.gradle.jvm.version` 11, its class metadata is 2.3.0, and its one dependency is
  `org.jetbrains.kotlin:kotlin-stdlib:2.3.0`, scope `compile`. Its sources jar holds the shared sources.
- **What it holds:** `com.spartanlabs.annotation.SupportedExtension`, KotlinBottools' annotation in the organization's
  package, with KotlinBottools' KDoc and one sentence more on what the binary retention means
  ([`final-implementation.md`](final-implementation.md#deviations), deviation 1), and the module's API reference, which
  joins the root aggregate.
- **What it promises:** the annotation's name, package, targets and retention, and the two coordinates, are Stable Core
  on the markers' version line from its `1.0.0`. Its classes run on Java 11 and a Kotlin 2.2.0 compiler reads them;
  raising either floor is a major release of the markers line, as the README and `markers-core/CHANGELOG.md` say
  ([`plan.md`](plan.md#52-the-two-floors) sections 5.2 and 5.9).
- **The framework line's modules publish the same files, and a test publication is unsigned.** A build that publishes
  a module only to its `test` repository now signs nothing of it, at any version, whatever key the machine holds; a
  publication to Maven local or Maven Central is signed as before, the module's copies in the `test` repository included
  when both are in one build. Each module decides from its own publish tasks
  ([`plan.md`](plan.md#54-the-signing-rule) section 5.4). The rule is the publication convention's, so it holds for
  `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core` alike.
  > **Corrected 2026-12-29 (#79 as built):** the rule is `buildframework.test-repository`'s, which all five modules
  > apply.

`markers-core-commoncheck` is not published. The parent's [section 1](../consequences.md#1-published-artifacts) gives the
markers' row among the framework's modules.

## 2. Blast radius in this repository

- **New modules:** `markers-core/`, with its script, the annotation in `src/commonMain`, the API dump
  `api/markers-core.api`, `CHANGELOG.md`, and its component, gating and end-to-end tests with their support under
  `src/jvmTest`; and `markers-core-commoncheck/`, a script alone ([`plan.md`](plan.md#66-markers-corebuildgradlekts-new)
  sections 6.6 to 6.8).
- **New in `build-logic/`:** the conventions `buildframework.markers-line`, `buildframework.multiplatform-library` and
  `buildframework.common-check`; the task type `VerifySharedSources`; the constants `MULTIPLATFORM_LIBRARY_JAVA_FLOOR`
  and `MULTIPLATFORM_LIBRARY_KOTLIN` in `RepositoryBuild`, and `MARKERS_KOTLIN_STDLIB` in the generated `BuildVersions`;
  six component test classes and one deterministic class, `SigningDecisionDeterministicTest`; and in the test support,
  `GeneratedPom.kt` and the helper `Task.onlyIfConditions()` of `ConventionProjects.kt`
  ([`plan.md`](plan.md#65-the-three-new-conventions-new) sections 6.5 and 9.4).
- **Changed in `build-logic/`:**
  - `buildframework.publication` gains the multiplatform kind (Dokka with the theme, both jars, the root POM's dependency)
    and the signing rule, which reaches every published module.
  - `PublicationDefaults.kt`: `themeDokka()` themes a Kotlin JVM and a multiplatform module alike;
    `dependOnJvmPublication()`, `leaveTestPublicationsUnsigned()` and the decision it reads, `signsFor`, are new;
    `addTestRepository()` reads the task-name suffix the rule reads.
  - `buildframework.test-sets` no longer applies `java` and serves the test source set of the module's kind, and
    `TestSetsExtension.declare` refuses a module whose kind has given it none. `build-base`, `build-jvm-library`,
    `build-publishing`, `build-catalog` and `test-harness` apply their kind's plugin first, so they build as before, and
    their tests are the proof ([`plan.md`](plan.md#95-runs-r-1025) section 9.5).
  - `build-logic/build.gradle.kts`: the standard library's constant, the check module's script among the gating tests'
    inputs, and KDoc on the functions it already held.
  - Tests: `PublicationConventionComponentTest`, `TestSetsConventionComponentTest` and
    `NestedBuildTestsConventionComponentTest`; the gating classes `ConventionIdsGatingTest`, `CatalogsGatingTest`,
    `RootBuildFilesGatingTest` and `ConventionsApplyGatingTest`.
- **Changed at the root:** `settings.gradle.kts` includes both modules; the root `build.gradle.kts` adds `:markers-core`
  to the API reference, which then has four members; `gradle.properties` switches off the Kotlin plugin's warning for a
  JavaScript target with no environment, and its comment on `markersVersion` names the convention that sets it;
  `gradle/build.versions.toml` holds the markers' standard library, `markers-kotlin` 2.3.0; `README.md` (a section on the
  markers, and the **Building** and **Testing** paragraphs), `CHANGELOG.md` (one `### Fixed` entry, for [#32][i32]) and
  `CONTRIBUTING.md` (the commands, the conventions table, a section on a multiplatform library, the catalogs, the commit
  scopes and the versioning) ([`plan.md`](plan.md#8-documentation-impact) section 8).
- **Changed in `test-harness`'s tests:**
  - three samples in `ConventionSamples`, `multiplatformLibrary()`, `publishingModules()` and `commonCheck()`, with their
    deterministic cases; and the support function `configurationCacheProblems()` in `BuildOutput.kt`, with
    `BuildOutputDeterministicTest`: every check of a build's configuration-cache problems in the harness's tests reads
    it, `ResolutionReportNonFunctionalTest`'s among them;
  - the integration classes `MultiplatformLibraryConventionsIntegrationTest`,
    `MultiModulePublicationSigningIntegrationTest` and `CommonCheckConventionsIntegrationTest`, new, and
    `PluginModuleConventionsIntegrationTest`, whose sample now holds a throwaway key and which starts three builds more;
  - the nonfunctional class `IsolatedProjectsNonFunctionalTest`, new, and `ConfigurationCacheNonFunctionalTest`, which
    gains the multiplatform and check-module samples.

  With `markers-core`'s end-to-end class, the change adds nineteen nested builds;
  [`final-implementation.md`](final-implementation.md#verification) gives them by class.
- **Not changed:** `gradle/libs.versions.toml`, `.github/workflows/ci.yml`, every file of `test-harness/src/main`, the
  code of the four framework modules, `build-logic`'s dependencies, and the repository retries of `gradle.properties`.
- **Earlier documents:** the parent's [`architecture.md`](../architecture.md) has dated corrections in sections 3, 6.2,
  7.3, 9 and 11 ([`plan.md`](plan.md#8-documentation-impact) section 8), the parent's research a note in its
  [verification results](../research/README.md#does-not-hold) on the multiplatform plugin's catalog entry, and the
  parent's [`consequences.md`](../consequences.md#6-sibling-units) links this file in sections 6 and 9. The landed
  units' files have a dated note or a closed mark beside each passage this unit closes or makes no longer current:
  [#3's](../3-repository-build/consequences.md) sections 4 and 6, [#4's](../4-test-harness/consequences.md) sections 6
  and 7, [#5's](../5-ci/consequences.md) section 4, [#7's](../7-jvm-library-plugin/consequences.md) sections 4 and 7,
  [#8's](../8-publishing-plugin/consequences.md) sections 4 to 6,
  [#9's](../9-published-output-checks/consequences.md) sections 5 and 6, and
  [#10's](../10-published-version-catalog/consequences.md) sections 4 and 5.
- **What the builds do now:** `./gradlew build` also compiles the markers for the JVM, generates their POMs and module
  metadata, checks their API dump, runs detekt and their gating and component sets, and compiles their shared sources
  for JavaScript once the guard has found them. The job `API docs (Dokka)` renders the markers' pages in the aggregate.
  The job `Plugin tests (TestKit)` (`ci.yml:84`) gains `:markers-core:e2eTest`, which publishes both publications to
  `markers-core/build/test-repo`, unsigned, and starts one nested build of two Kotlin 2.2.0 consumers, which a cold
  TestKit home fetches from Maven Central; and the harness's sets start the other eighteen nested builds the change adds.
  The README's and `CONTRIBUTING.md`'s figures for the nested-build sets moved with the measure from an empty TestKit
  home ([`final-implementation.md`](final-implementation.md#verification)).

## 3. Adoption

Nothing in this repository moves onto the markers: no plugin module depends on `markers-core`, and the framework has no
Supported Extension seam at `1.0.0`, so the two version lines share no dependency
([`../architecture.md`](../architecture.md#9-extension-and-stability) section 9). The three copies of the annotation stay
as they are until each library's move, after the first release, as the parent's [section 3](../consequences.md#3-adoption)
says: KotlinBottools' and MyGameTools' copies are replaced in their moves
([sections 8.1](../architecture.md#81-kotlinbottools-moves-first-and-fully) and
[8.3](../architecture.md#83-mygametools-all-jvm-the-most-new-conventions)), GeneralTools' once the markers have
JavaScript and Wasm targets, [#20][i20]
([section 8.4](../architecture.md#84-generaltools-waits-for-the-multiplatform-library-plugin)).

Inside the repository two mechanisms change under the modules that use them, and each module takes the change with no
edit of its own: the signing of a publication, from the publication convention, and the test sets, from
`buildframework.test-sets` (section 2).

## 4. Sibling units

[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7]
`jvm-library-plugin`, [#8][i8] `publishing-plugin`, [#9][i9] `publication-checks` and [#10][i10] `version-catalog` have
landed, and this unit's seams with them are pinned to their code as built in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. What each later unit takes from this one:

- **[#12][i12] `acceptance`:** `markers-core` is the first module that declares `e2e`, so the root's `e2eTest` has a
  module's task beside it from this unit on. A build that publishes only to the test repository signs nothing at any
  version, so the check of the framework's own files at a release version needs no throwaway key, and the machine's key
  stays out of every test publication. `buildframework.test-sets` serves the test source set of the module's kind and
  refuses a declaration with none, so `acceptance-tests` applies its kind's convention before it declares its sets. The
  system properties `buildframework.published.dir` and `buildframework.published.version` are `markers-core`'s own, not
  a contract of the harness. The plugin-test job's time, which [#12][i12] measures again
  ([#5's file](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)), includes this unit's nineteen nested builds.
- **[#13][i13] `project-site`:** the root API reference has four members, `:build-base`, `:build-jvm-library`,
  `:build-publishing` and `:markers-core`, the last a module of its own with the theme of the other three.
- **[#14][i14] `first-release`:** the markers line moves to `1.0.0` beside the framework line; `markers-core` and
  `markers-core-jvm` are published signed; `markers-core/CHANGELOG.md` gets its `## [1.0.0]` section and the root file
  names the markers' release in one line with a link. A markers release opens its GitHub release with
  `markers-core/CHANGELOG.md` once the release process reads a module's own file, a change the parent's
  [section 5](../consequences.md#5-the-organizations-rules-and-documents) schedules before the first release. A test
  publication at `1.0.0` is unsigned and needs no key, as at a snapshot version. The tests of the two floors hold the
  promise from then on.

## 5. Neighbouring issues

- **[#32][i32]**: a test publication is signed with the machine's own signing key. Fixed by this unit's signing rule,
  and closed by this change's landing ([`plan.md`](plan.md#54-the-signing-rule) section 5.4): `markers-core`'s
  end-to-end test is the first test of this repository's own build that publishes to a module's `test` repository,
  where the machine's key would sign.
- **[#20][i20]**, open: JavaScript and Wasm targets for the markers (the parent's F6). The check module's compile for
  JavaScript keeps the shared sources target-neutral until then, and can go once `markers-core` has a JavaScript target
  of its own. What the test-set convention does in a multiplatform module with no JVM target is in section 8.
- **[#15][i15]**, open: the multiplatform library plugin (the parent's F1). The markers' conventions are this
  repository's own build logic for its one multiplatform module, kept in an included `build-logic` as R-1091 asks of a
  multiplatform library; no library applies them.
- **[#33][i33] and [#36][i36]**, open: the POMs' `git://` address, and a release on upload through a Gradle property.
  Each reaches the markers' POMs and publication through the publication convention, as it reaches the other modules',
  and is fixed there.
- **[#39][i39]**, open: the publication convention's Kotlin/JVM branch does not name its javadoc jar. It does not reach
  the markers: the multiplatform kind names both its jars.
- **[#46][i46]**, open: the plugin-test job's nested builds get HTTP 429 from Maven Central. This unit adds nineteen
  nested builds to that job, one of them fetching Kotlin 2.2.0, and the repository's retries
  (`gradle.properties:42-43`) do not reach nested builds; the remedy that issue settles applies to them as to the
  others.
- **[#19][i19]**, open: the Kotlin Gradle plugin's own ABI validation. `markers-core/api/markers-core.api` is one more
  dump whose contents change once when the check moves.
- **[#22][i22]**, open: the organization's Dokka theme shipped with the framework. `themeDokka()` themes the markers'
  pages too, so what that issue changes in the theme reaches them.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release. The markers stay on
  `build-logic` after the first release, as every module but those two.
- **[#26][i26] and [#27][i27]**, open: two defects of `ProjectWorkspace`. The markers' end-to-end test creates and closes
  a workspace as every nested-build test does, and neither defect changes what it proves.
- **[#29][i29]**, open: the system type of each system in `docs/dashboards/systems.json`. `markers` is one of its
  entries.
- **[SpartanLaboratories/.github#33][g33]**, open: R-135 has no rule for the CHANGELOG of a repository's second version
  line (section 7).
- **[#16][i16] to [#18][i18], [#21][i21], [#34][i34], [#35][i35], [#37][i37] and [#38][i38]**, open: none changes what
  the markers hold or how they are built.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md), [#4's
file](../4-test-harness/consequences.md), [#5's file](../5-ci/consequences.md), [#6's
file](../6-base-plugin/consequences.md), [#7's file](../7-jvm-library-plugin/consequences.md), [#8's
file](../8-publishing-plugin/consequences.md), [#9's file](../9-published-output-checks/consequences.md) and [#10's
file](../10-published-version-catalog/consequences.md) that concern it. Each file has a dated note beside the rows this
unit closes or makes no longer current.

| Row | Here |
|---|---|
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): `markersVersion`, which the markers' script sets as `version` before it applies `buildframework.publication` | Met, in `buildframework.markers-line`, which comes first and fails the build when it is applied after the publication convention or `markersVersion` is missing ([`plan.md`](plan.md#51-the-conventions-and-their-order) sections 5.1 and 6.5) |
| #3, section 4: `FAIL_ON_PROJECT_REPOS`, which the JavaScript target's Node and Yarn repository runs into | Not reached: `js()` with no environment declares no repository and downloads nothing, and the mode stays ([`plan.md`](plan.md#23-outside-world-facts-this-unit-rests-on) section 2.3); `CommonCheckConventionsIntegrationTest` compiles a check module under it |
| #3, section 4: `kotlin.stdlib.default.dependency=false`, so the markers pin their standard library themselves | Met: `markers-kotlin` 2.3.0 in `gradle/build.versions.toml`, declared as `api` of `commonMain` ([`plan.md`](plan.md#52-the-two-floors) section 5.2) |
| #3, section 4: every Kotlin module that applies `buildframework.publication` sits directly under the root in a directory named as its project, `markers-core` among them if its Dokka configuration goes through `themeDokka()` | Met: it goes through `themeDokka()`, and `markers-core/` sits directly under the root |
| #3, follow-up ([section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves)): the markers' conventions and the multiplatform kind of `buildframework.publication`, with the repositories mode relaxed or the Node and Yarn repository declared if the JavaScript target needs it | Met: the three conventions and the kind; the settings need neither change (row above) |
| #3, follow-up (section 6): the signing of a test publication at a release version, with the key from #4; and section 4, for [#12][i12]: a test publication signed with the harness's throwaway key at a release version | Replaced: a build that publishes only to the test repository signs nothing at any version ([`plan.md`](plan.md#54-the-signing-rule) section 5.4), so no test publication needs a key and every one passes unchanged on the release commit, which is what the follow-up brings |
| #3, follow-up (section 6): R-135's sentence for a second version line | Still open, in the organization's rules, as [SpartanLaboratories/.github#33][g33], before the first release (section 7). This unit writes `markers-core/CHANGELOG.md`, the file the sentence is about |
| #4, [section 4](../4-test-harness/consequences.md#4-sibling-units): `PluginSource.Published` over a `FileRepository` for a consumer proof | Not used: it requests plugins, and the consumers request none of the framework's; the repository it writes declares no metadata sources, which the POM-only consumer needs ([`plan.md`](plan.md#57-the-consumer-proof) section 5.7) |
| #4, section 4: the markers' conventions and the multiplatform kind compile in each convention sample's copy | Met: the multiplatform library and common-check samples apply them in nested builds, in `MultiplatformLibraryConventionsIntegrationTest`, `CommonCheckConventionsIntegrationTest`, `ConfigurationCacheNonFunctionalTest` and `IsolatedProjectsNonFunctionalTest` |
| #4, [section 6](../4-test-harness/consequences.md#6-the-landed-siblings-follow-ups-and-known-gaps) and follow-up ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): a test publication signed at a release version, with `ThrowawayPgpKey` | Replaced, as in #3's row: no test publication is signed. `ThrowawayPgpKey` stays in use where a test signs on purpose, or holds a key so that an unsigned result can fail: `build-publishing`'s `SigningIntegrationTest` and `ReleasableMetadataIntegrationTest`, and the harness's `PluginModuleConventionsIntegrationTest`, `MultiplatformLibraryConventionsIntegrationTest`, `MultiModulePublicationSigningIntegrationTest` and `IsolatedProjectsNonFunctionalTest`. The rest of the follow-up, `PluginSource.Published` over the framework's own modules, stays [#12][i12]'s |
| #5, [section 4](../5-ci/consequences.md#4-sibling-units): the consumer proof on Java 11 is the first test that may need a second JDK on the runner | Not needed: the consumers compile for Java 11 on the JDK 21 toolchain, and `ci.yml` is unchanged ([`plan.md`](plan.md#22-what-the-landed-units-hand-this-one) section 2.2) |
| #5, section 4: [#12][i12]'s module is the first that declares `e2e` | Changed: `markers-core` declares it first, and `Plugin tests (TestKit)` runs it with no workflow edit |
| #5, follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): A9 measured with every module's sets | Still [#12][i12]'s, on a hosted runner. This unit adds nineteen nested builds to the job, and the README's and `CONTRIBUTING.md`'s figures moved with its measure from an empty TestKit home ([`final-implementation.md`](final-implementation.md#verification)) |
| #6, [section 4](../6-base-plugin/consequences.md#4-sibling-units): nothing; `gradle/libs.versions.toml` is unchanged, and no plugin module depends on the markers | Holds |
| #6, follow-up ([section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves)): R-30's sentence for Gradle's logger | Still open, in the organization's rules. The new conventions log through Gradle's logger at info, as the others do |
| #6, follow-up (section 7), and #8's ([section 7](../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves)): whether a module that is not published joins the root API reference ([SpartanLaboratories/.github#32][g32]) | Still open, in the organization's rules. `markers-core` is published and joins it; `markers-core-commoncheck`, not published, applies no Dokka and has no source of its own: it compiles `markers-core`'s, whose pages `markers-core` renders |
| #7, [section 4](../7-jvm-library-plugin/consequences.md#4-sibling-units): nothing | Holds |
| #7, follow-up ([section 7](../7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the machine's signing key kept out of the framework's own test publication ([#32][i32]) | Met here, ahead of [#12][i12] (section 5) |
| #8, [section 4](../8-publishing-plugin/consequences.md#4-sibling-units): nothing but Dokka 2.3.1, which makes the markers' API reference | Met: the multiplatform kind applies Dokka 2.3.1 with the theme |
| #8, section 4, for [#12][i12]: the machine's signing key kept out of the framework's own test publication ([#32][i32]) | Met here, as #7's row |
| #8, follow-up (section 7): a publication with Dokka's javadoc jar and a sources jar for a Kotlin/JVM module that is not a Gradle plugin | Still [#39][i39]'s, and not reached: the multiplatform kind names both its jars |
| #9, [section 4](../9-published-output-checks/consequences.md#4-sibling-units): nothing; its tests read the catalog's `logback` version | Holds: `gradle/libs.versions.toml` is unchanged |
| #10, [section 4](../10-published-version-catalog/consequences.md#4-sibling-units): the publication convention gives Dokka only to a Gradle plugin module with the Kotlin JVM plugin, so the markers' own convention applies it, and `themeDokka()` reads the Kotlin JVM extension; the markers are not in the catalog | Changed: the publication convention's multiplatform kind applies Dokka, and `themeDokka()`, which reads either Kotlin plugin's extension, themes it ([`plan.md`](plan.md#64-publicationdefaultskt-changed) section 6.4). Dokka for a Gradle plugin module and the other kinds are unchanged, and the catalog holds no entry for the markers |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| R-135's sentence: a repository with a second version line keeps that line's CHANGELOG in the line's module, and the root file names each of its releases with a link | [SpartanLaboratories/.github#33][g33], in the organization's rules, before the first release, [#14][i14] (the parent's [section 5](../consequences.md#5-the-organizations-rules-and-documents)) | The rule behind `markers-core/CHANGELOG.md`, which R-135 as it stands does not describe: it asks for one `CHANGELOG.md` per repository. **Closed** by [SpartanLaboratories/.github#33][g33], with which a markers release also opens its GitHub release with `markers-core/CHANGELOG.md` (section 4) |
| JavaScript and Wasm targets, and the check module retired once `markers-core` has a JavaScript target | [#20][i20] | The markers for shared code, and GeneralTools' copy replaceable |
| Each library's move to the markers: KotlinBottools, MyGameTools, GeneralTools | Each library's own issue, after the first release (the parent's F7) | One `@SupportedExtension` for the organization |
| Nested builds that do not depend on Maven Central answering each of them | [#46][i46] | The consumer proof and the other nested builds clear of HTTP 429 |
| The POMs' `git://` address and a release on upload through a Gradle property, in the markers' publication as in the others' | [#33][i33] and [#36][i36] | The markers' POMs and upload fixed with the other modules'. **Closed** for the address by [#33][i33] ([`../3-repository-build/33-pom-scm-and-licence/final-implementation.md`](../3-repository-build/33-pom-scm-and-licence/final-implementation.md)), and for the upload by [#36][i36] ([`../3-repository-build/36-publication-auto-release/final-implementation.md`](../3-repository-build/36-publication-auto-release/final-implementation.md)) |
| The markers' first release at `1.0.0`, signed, with the sections of both changelogs | [#14][i14] | Coordinates a library can depend on. **Closed** by [#14][i14] for the two changelogs. The release that follows its change publishes the markers. **Closed** for the markers too: Maven Central has served both artifacts, signed, since 2026-12-24 ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2). No build has resolved them from there yet |

Each follow-up of [`plan.md`](plan.md#13-sequencing-and-follow-ups) section 13 is a row above, and none is closed by
this change. The design's dated corrections that [`plan.md`](plan.md#8-documentation-impact) section 8 schedules are
written beside the sentences they correct, in sections [3](../architecture.md#3-assumptions),
[6.2](../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog),
[7.3](../architecture.md#73-where-each-plugin-gets-tested) and [9](../architecture.md#9-extension-and-stability) of
`architecture.md`, with one in [section 11](../architecture.md#11-decomposition) beside the open point that section 7.3
settled. The state boards, `docs/dashboards/`, are brought to this unit's code with its documents.

## 8. Known gaps

What the build leaves open. What the design leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **A multiplatform module with no JVM target cannot run its `test` task.** In every module with the Kotlin
  Multiplatform plugin, `buildframework.test-sets` registers a `test` task that depends on `jvmTest` by name
  (`build-logic/src/main/kotlin/buildframework.test-sets.gradle.kts:50-57`). A module that applies the convention and has
  no JVM target has no `jvmTest`, so a build that runs its `test`, `./gradlew test` at the root among them, fails to
  find the task. This is read from the code, not run. No module of this build is of that kind: `markers-core` has its
  JVM target, and `markers-core-commoncheck` does not apply the convention. More targets arrive with [#20][i20] and the
  multiplatform library plugin with [#15][i15].
- **No test publishes to the test repository after a build that signed the same files.** In
  `PluginModuleConventionsIntegrationTest` the release `2.0.0` goes to the test repository before the build that signs
  it for Maven local, and the build that publishes `3.0.0` to both signs; no later build publishes a signed version to
  the test repository alone. Tried by hand: such a build publishes no signature file.
- **No test shows JVM-only API in the shared sources failing the JavaScript compile.**
  `CommonCheckConventionsIntegrationTest` compiles shared sources that compile for JavaScript, and removes them to show
  the guard; none puts a JVM-only call in `commonMain`, the case the check module exists for
  ([`plan.md`](plan.md#55-the-javascript-compile-check) section 5.5). Tried by hand: `compileKotlinJs` fails on one.
- **`buildframework.test-sets` and `buildframework.nested-build-tests` have no automated isolated-projects case.** The
  four samples of `IsolatedProjectsNonFunctionalTest` apply neither convention. The Kotlin module sample, which applies
  both, runs in `ConfigurationCacheNonFunctionalTest` with the configuration cache alone, and `markers-core`, which
  applies both, runs with isolated projects in no test.
  > **Corrected 2026-12-29 (#79 as built):** the multiplatform library sample applies `buildframework.test-sets` and
  > declares a set, so `IsolatedProjectsNonFunctionalTest` configures the convention with isolated projects; it runs
  > no set task. The Kotlin module sample applies `buildframework.nested-build-tests` and names its sets with
  > `declareTestSets`; neither has an automated isolated-projects case.

## 9. The plan's assumptions

The three assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and their outcome:

| Assumption | Outcome |
|---|---|
| 1: Maven Central serves the Kotlin 2.2.0 plugin and compiler to the nested build for as long as the proof runs | Held in every run of the proof on this machine, the run from an empty TestKit home among them ([`final-implementation.md`](final-implementation.md#verification)). On a hosted runner it is [#46][i46]'s: the HTTP 429 that issue reports would stop the proof's build step as it stops the other nested builds |
| 2: A newer Gradle keeps running the Kotlin 2.2.0 Gradle plugin | Not tried: every run is on the wrapper's 9.7.1. A Gradle that refuses the old plugin fails `MarkersConsumersEndToEndTest` at the move, and the plan's remedy applies: the proof on an older Gradle, or on the oldest Kotlin plugin the new Gradle runs |
| 3: Kotlin keeps language version 2.3 usable | Holds on the Kotlin Gradle plugin 2.5.0: the markers compile at language and API version 2.3, and their class metadata is 2.3.0 (`MultiplatformLibraryConventionComponentTest`, `SupportedExtensionComponentTest`). Not tried on a later Kotlin: a move of the Kotlin plugin that drops 2.3 fails the markers' compile at the move, and moving them off the floor is a major release of the markers line |

The design's [A5 and A6](../architecture.md#3-assumptions), which this unit's tests settle, hold; the dated correction
beside them names the tests.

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
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i22]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i32]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i34]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[g32]: https://github.com/SpartanLaboratories/.github/issues/32
[g33]: https://github.com/SpartanLaboratories/.github/issues/33
