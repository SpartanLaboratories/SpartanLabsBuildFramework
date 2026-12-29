# Issue #79 — The framework's own modules built and published by its latest release (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#79][i79], unit 5b, slug `self-publication`, of the
  [roadmap after 1.0.0](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order), and [#56][i56], which ends
  with it.
- **Scope:** what this change does to its surroundings and what it leaves behind. The roadmap's own consequences are in
  [`../65-roadmap-after-1-0-0/consequences.md`](../65-roadmap-after-1-0-0/consequences.md); this file holds this unit's
  share of them.
- **Baseline:** `main` at `48a134c`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 5 for the design, section 7 for each setting
  carried over, section 8 for the documents, section 12 for the seams with the other units, section 13 for the
  follow-ups).

## 1. Published artifacts

This change publishes nothing and moves no version, and no library's build sees it. What changes is which build code
makes the framework's files.

- **The five published modules** give the same 41 files but for one comment. The style sheet of the API references says
  what loads it, and that comment is rewritten. So the four javadoc jars that hold the sheet differ in it: those of
  `build-base`, `build-publishing`, `markers-core` and `markers-core-jvm`. The fifth, that of `build-jvm-library`, holds
  a manifest and no page, as before, since the module has no public API (#7,
  [section 1](../1-jvm-build-framework/7-jvm-library-plugin/consequences.md#1-published-artifacts)). No POM and no
  module metadata changes ([`plan.md`](plan.md#93-the-published-files-and-the-api-reference-compared) section 9.3).
- **The API reference** has the same 78 pages, and the same new comment in its style sheet.
- **The files of the framework line's next release** are made by the release before it, which also holds them to its
  checks. `build-logic` made those of every release up to `1.2.0`. It still makes those of `markers-core`.

## 2. Blast radius in this repository

- **New in `build-logic/`:** the function `declareTestSets`, the convention `buildframework.test-repository`, and the
  test classes `DeclaredTestSetsComponentTest`, `TestRepositoryConventionComponentTest` and
  `PublishedModuleScriptsGatingTest`.
- **New elsewhere:** in the tests of `test-harness`, `RepositoryReleaseIntegrationTest` and the copier it uses,
  `RepositoryBuildFiles`, with a test of its own; in `build-catalog`, an empty API dump.
- **Deleted:** `buildframework.kotlin-jvm` and its test.
- **Changed at the root:** `settings.gradle.kts` names release `1.2.0`. `build.gradle.kts` loads two plugins more, the
  release's publishing plugin and the Maven publish plugin, and applies neither. Comments change in both files, in
  `gradle.properties`, in the Dependabot file and in the style sheet.
- **Changed in the four modules of the framework line:** their scripts, which take the release's two plugins in place of
  the conventions of `build-logic`, and their `TestSetsGatingTest`. In `build-catalog` two lines of the tests are
  wrapped for detekt.
- **Changed in the other modules:** `test-harness` and `acceptance-tests` name their test sets with `declareTestSets`,
  and the script of `markers-core` gains one line, the convention of the `test` repository. The gating tests that read
  these scripts change with them, as do the harness's convention samples and the tests that build them, and one KDoc of
  `acceptance-tests`.
- **Changed in `build-logic/`:** the conventions `buildframework.plugin-module` and `buildframework.publication`, which
  shrink; `RepositoryBuild.kt`, `PublicationDefaults.kt` and the script; and the tests of what changes
  ([`plan.md`](plan.md#91-the-tests) section 9.1).
- **Changed documents:** `CONTRIBUTING.md`, `CHANGELOG.md`, and sixteen older documents, which get marks
  ([`plan.md`](plan.md#83-marks-on-the-older-documents) section 8.3).
- **Not changed:** the sources of the published plugins, both catalog files, the wrapper, every workflow, the mirror's
  init script, the README, the changelog of `markers-core`, the project site's page and `markers-core-commoncheck`.
- **What changes for every build of this repository:**
  - It needs one plugin more of the release. The first build on a machine also downloads `build-publishing` and the
    plugin's marker from Maven Central. `build-logic` built by itself still needs nothing of a release.
  - The Maven publish plugin loads from the root script for every module, as Dokka, detekt and the validator do already,
    at the newer of this build's version and the release's. The two are the same today.
- **What changes for a command:**
  - `./gradlew check` runs 40 tasks more, 206 in place of 166, and none fewer: for each plugin module its API reference,
    its sources jar, its marker's POM, its module metadata and the release's five checks of what it publishes; for
    `build-catalog` detekt over its tests, the API check and the check of its release metadata.
  - Each of the four modules has a task for each of the seven sets. So `./gradlew e2eTest` also runs
    `:build-base:e2eTest`, for example, which selects no test and passes.
  - `./gradlew apiDump` also writes the empty dump of `build-catalog`.
  - `./gradlew :test-harness:integrationTest` runs one class more, in about half a minute.
- **What runs on GitHub before the merge:** CI, and the release workflow, since it starts on a pull request that changes
  `gradle.properties`, here in a comment (`.github/workflows/release.yml:24-27`). There it rehearses: it builds the five
  published modules and checks the files that would go to Maven Central. It signs nothing and publishes nothing. Its
  warnings that the versions are on Maven Central already are right, since none moves.
- **What the merge to `main` does:** CI and the Pages workflow run, as for every merge. The site that is deployed
  differs in the style sheet's comment alone.

## 3. Adoption

In the terms of R-151 (Systems — the system types and the adoption state) this repository's build stays augmented. The
framework now builds six of its eight modules, and `build-logic` adds what no release gives them. Every module of the
build, with its verdict:

| Module | Built by a release | Why |
|---|---|---|
| `build-base`, `build-jvm-library`, `build-publishing` | From this change on | Release `1.1.0` brought the kind of module they are, and the Kotlin floor they state |
| `build-catalog` | From this change on | Release `1.1.0` brought its kind |
| `test-harness`, `acceptance-tests` | Since [#23][i23] | The JVM library plugin is all they need |
| `markers-core` | With [#80][i80] | No release configures a multiplatform module yet |
| `markers-core-commoncheck` | Never | It goes when [#20][i20] gives the markers their JavaScript target |
| `build-logic` | Never | It has to build whatever a release does |

What becomes of each convention of `build-logic` is in the
[roadmap's section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build). Its additions are those
that the [roadmap's consequences](../65-roadmap-after-1-0-0/consequences.md#3-adoption) name in section 3, and one more:
`declareTestSets`, which has no unit in the roadmap.

## 4. Sibling units

What each of the roadmap's later units takes from here is in [`plan.md`](plan.md#12-interfaces-with-sibling-units)
section 12. What this change means for them besides:

- **[#80][i80], `markers-on-a-release`.** It comes after this unit, and still waits for [#20][i20] and for a release
  that holds [#15][i15]. `buildframework.publication`, with its upload guard, and `buildframework.test-sets` go whole
  with it, since the `test` repository is a convention of its own now. The harness's multiplatform samples apply them
  as `markers-core` does, so the samples and the tests that build them change in the same step.
  `RepositoryReleaseIntegrationTest` then shows the publishing plugin's guard for all five modules.
- **[#70][i70], `gradle-version`.** The wrapper moves only to a Gradle that the release in the settings runs on, and
  that release now builds the published modules too. The Kotlin floor of the plugin modules is a constant, so it stays
  where it is when a new wrapper embeds a newer Kotlin, and a change moves it on purpose. The standard library they
  compile against follows the wrapper, as before.
- **[#15][i15], [#67][i67], and [#17][i17] with [#18][i18].** Each brings a module that holds a plugin of the framework.
  The release in use builds, checks and publishes it from its first version on, and it joins the lists of modules that
  the contributors' guide names ([The acceptance tests](../../../CONTRIBUTING.md#the-acceptance-tests)).
- **Every later release of the framework** is taken up here by a change of the version, and what it newly reports is now
  held against the framework's own published modules, as it is against a library's.

## 5. Neighbouring issues

- **[#56][i56]**, closed by this change: the publication convention loses its branch for a Gradle plugin module, and the
  publishing plugin refuses such a module without the Kotlin JVM plugin, with a reason.
- **[#74][i74]**, open: the Pages workflow resolves from Maven Central alone. It asks for one plugin more of the release
  now.
- **[#82][i82]**, open: detekt is switched off in `test-harness`, so it does not see the new classes there. That issue
  takes them up with the others.
- **[#98][i98]**, open: two checks fail a module over files that no consumer gets. None of the four modules has such a
  file on its run-time class path ([`plan.md`](plan.md#53-the-three-plugin-modules) section 5.3).
- **[#84][i84], [#86][i86], [#87][i87], [#91][i91], [#92][i92] and [#95][i95]**, open: six defects of the checks and
  their texts, which now run on the framework's own modules. None stops one, and what a check misses in a library it
  misses here too, until the release that holds the fix is in use.
- **[#38][i38]**, open: the harness's in-memory project helper is tested in `build-base`, and cannot be where logback is
  bound. The release adds logback to the tests of `build-base` too, and its script leaves it out, so they run as before.
- **[#35][i35]**, open: the gating sets of `build-base` and `build-jvm-library`. This change adds no test to them.
- **[#37][i37]**, open: with isolated projects the JVM library plugin fails in a root project that has a project below
  it. The root script loads the release's plugins without applying them, and none of the six modules has a project below
  it.
- **[#29][i29]**, open: the state boards record each system's adoption state. That of this repository's build stays
  augmented (section 3).

## 6. The landed units' follow-ups and known gaps

What this change does with the rows of the landed documents that concern it. The marks they get are in
[`plan.md`](plan.md#83-marks-on-the-older-documents) section 8.3.

| Row | Here |
|---|---|
| The roadmap, [section 8.1](../65-roadmap-after-1-0-0/consequences.md#81-issues-to-file-amend-and-close), order 2: this unit, to be filed | Filed as [#79][i79], and built by this change |
| The roadmap, sections [7](../65-roadmap-after-1-0-0/consequences.md#7-neighbouring-issues), 8.1 and [8.2](../65-roadmap-after-1-0-0/consequences.md#82-what-waits): [#56][i56] waits for this unit | Closed |
| The roadmap, [section 10](../65-roadmap-after-1-0-0/consequences.md#10-the-plans-assumptions): A10, that Maven Central takes both kinds of module from the publishing plugin, and A11, that a release builds this repository on newer tools and a newer Gradle | Both stay open (sections 7 and 9) |
| #3, [section 6](../1-jvm-build-framework/3-repository-build/consequences.md#6-follow-ups-this-unit-leaves), #10, [section 8](../1-jvm-build-framework/10-published-version-catalog/consequences.md#8-known-gaps), #14, [section 5](../1-jvm-build-framework/14-first-release/consequences.md#5-neighbouring-issues), and #78, [section 6](../78-plugin-and-catalog-modules/consequences.md#6-the-landed-units-follow-ups-and-known-gaps): the javadoc jar of a Gradle plugin module without Kotlin | Closed with [#56][i56] (section 5) |
| #3, [section 8](../1-jvm-build-framework/3-repository-build/consequences.md#8-known-gaps): no test compares the entries of a plugin marker's POM | Closed. The publishing plugin makes the markers of the plugin modules, and its tests compare those entries |
| #6, [section 3](../1-jvm-build-framework/6-base-plugin/consequences.md#3-adoption), #7, [section 3](../1-jvm-build-framework/7-jvm-library-plugin/consequences.md#3-adoption), and #8, [section 3](../1-jvm-build-framework/8-publishing-plugin/consequences.md#3-adoption): `build-logic` does the plugins' work for this repository's own modules | Met for the four modules of the framework line. For `markers-core` it goes on until [#80][i80] |
| #9, sections [4](../1-jvm-build-framework/9-published-output-checks/consequences.md#4-sibling-units) and [8](../1-jvm-build-framework/9-published-output-checks/consequences.md#8-known-gaps), and #14, [section 6](../1-jvm-build-framework/14-first-release/consequences.md#6-the-landed-units-follow-ups-and-known-gaps): the framework's own release runs none of the checks of published output | From the next release of the framework line on it runs them. The markers' runs none until [#80][i80] |
| #11, [section 1](../1-jvm-build-framework/11-markers/consequences.md#1-published-artifacts): the rule that leaves a test publication unsigned is the publication convention's | It is `buildframework.test-repository`'s, and holds for the same five modules |
| #11, [section 8](../1-jvm-build-framework/11-markers/consequences.md#8-known-gaps): two conventions have no automated case with isolated projects | For `buildframework.test-sets` met in part: the multiplatform library sample applies it and is built with isolated projects, and no set task runs there. For `buildframework.nested-build-tests` it stays, and holds for `declareTestSets` too (section 8) |
| #12, [section 8](../1-jvm-build-framework/12-acceptance-tests/consequences.md#8-known-gaps): the plugin modules' module metadata names no javadoc variant | Stays. The publishing plugin, too, publishes the jar as a file of the publication and no variant |
| #23, sections [3](../23-self-hosting/consequences.md#3-adoption) and [4](../23-self-hosting/consequences.md#4-sibling-units): the four modules, and what this unit waits for | Met |
| #23, [section 7](../23-self-hosting/consequences.md#7-follow-ups-this-unit-leaves): the version in the settings, and the change that Dependabot opens for it | The version is moved by hand, to `1.2.0`. What Dependabot opens is still to be seen (section 7) |
| The same section: the test-set statements that two scripts repeat | Closed: `declareTestSets`, which each of the six modules on the release calls once |
| #23, [section 8](../23-self-hosting/consequences.md#8-known-gaps): a change to the framework arrives late, and nothing reports a version that stays behind | Both stay, for six modules now (section 8) |
| The same section: a tool's version below the release's has no effect, and nothing says so | Stays, and holds for Dokka and the Maven publish plugin too, which the publishing plugin brings |
| The same section: no test repeats that a named set without a test fails | Closed: `KotlinModuleConventionsIntegrationTest` shows it. The gating tests still read the scripts as text (section 8) |
| #23, [section 9](../23-self-hosting/consequences.md#9-the-plans-assumptions), assumption 3: a later release runs on this build's Gradle and beside its own tools | Holds for `1.2.0` (section 9) |
| #68, [section 3](../68-kotlin-consumer-floor/consequences.md#3-adoption): the Kotlin floor of the three plugin modules | Met: each states `"2.4.0"` |
| #68, [section 7](../68-kotlin-consumer-floor/consequences.md#7-follow-ups-this-unit-leaves), #69, sections [6](../69-test-fixtures/consequences.md#6-the-landed-units-follow-ups-and-known-gaps) and [7](../69-test-fixtures/consequences.md#7-follow-ups-this-unit-leaves), and #78, [section 7](../78-plugin-and-catalog-modules/consequences.md#7-follow-ups-this-unit-leaves): the settings moved to the release that holds each unit | Closed, with `1.2.0` |
| #78, sections [3](../78-plugin-and-catalog-modules/consequences.md#3-adoption) and [4](../78-plugin-and-catalog-modules/consequences.md#4-sibling-units): the four modules on the release that holds the two kinds, and the release process's check of their files | Met. The check accepts them ([`plan.md`](plan.md#93-the-published-files-and-the-api-reference-compared) section 9.3) |
| #78, sections 7 and [8](../78-plugin-and-catalog-modules/consequences.md#8-known-gaps), with assumption 5 in [section 9](../78-plugin-and-catalog-modules/consequences.md#9-the-plans-assumptions): no module of either kind has been uploaded by the publishing plugin | Stays until the next release of the framework line (section 7) |

## 7. Follow-ups this unit leaves

The follow-ups of [`plan.md`](plan.md#follow-ups) section 13, and what else is still to be done. All are open.

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The first runs on GitHub with this change: CI, and the rehearsal of the release (section 2) | The pull request, before the merge | The rest of the plan's assumption 1 shown (section 9), and the files of the two kinds checked by the release process itself. The runs are later than this file, so it does not say how they came out |
| The first upload of files that the framework's own publishing plugin made | The next release of the framework line ([Releases](../../../CONTRIBUTING.md#releases)) | Maven Central's answer to a Gradle plugin module and a version catalog from that plugin, the roadmap's A10 |
| `markers-core` on a release | [#80][i80] | The last library conventions out of `build-logic` (section 4) |
| The values that the four scripts repeat, and the lines of the root script | [#21][i21], then the roadmap's unit `roots-adopt` | Each value stated once, in the way a library states it |
| The sources of the two test modules under every convention | [#82][i82] | detekt over the tests of `test-harness` and `acceptance-tests`, the new ones among them |
| A report that the release in use has fallen behind | No issue | A build that says so where Dependabot opens no change (section 8) |
| A look at the first change that Dependabot opens for a release | The next release that it offers | Assumption 2 of [#23][i23] shown ([section 9](../23-self-hosting/consequences.md#9-the-plans-assumptions) of its consequences) |
| The release process's own record, whose [known gaps][gh36-gaps] say that no module of either kind from the publishing plugin has been checked | `SpartanLaboratories/.github` | That gap closed there, once the rehearsal on this change has passed |

The state boards that name the conventions change with commits of their own once the change is built
([`plan.md`](plan.md#84-the-boards) section 8.4).

## 8. Known gaps

What the change leaves open. What it leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **A change to the framework reaches the six modules late:** once it is released and the version in the settings has
  moved. That holds for detekt's configuration too, which is a file of `build-base` that the release ships. The modules'
  own tests run on the source beside them.
- **Nothing reports that the version in the settings stays behind.** Dependabot passes over a release whose version does
  not end as the one in use does. Every check then passes on the older release, which goes on publishing the framework's
  own modules.
- **Two upload guards stand in two places with the same text,** the publishing plugin's and `build-logic`'s, until
  [#80][i80]. A change to one has to be made to the other, and no test compares them. That each refuses is held
  ([`plan.md`](plan.md#58-two-version-lines-in-one-build) section 5.8). They differ already in what they let pass at a
  snapshot version, which no module of this build meets ([`plan.md`](plan.md#22-what-the-release-gives-a-module) section
  2.2).
- **`./gradlew build` does not notice when `buildframework.publication` loses its upload guard.** `build-logic`'s own
  tests hold what the guard decides and which tasks it looks up, and not that the convention calls it. Two classes of
  the integration set of `test-harness` alone hold that, `RepositoryReleaseIntegrationTest` and
  `MultiModulePublicationReleaseIntegrationTest`. CI runs that set on every pull request. The convention and its guard
  go with [#80][i80].
- **The `java` branch of `buildframework.test-sets` has no user** until the convention goes with [#80][i80]. The tests
  of `build-logic` still hold it. Of the branch that `markers-core` uses, they hold two claims that no nested build
  shows ([`plan.md`](plan.md#91-the-tests) section 9.1).
- **No test holds that the API reference of `markers-core` takes the language version and the API version each from its
  own compiler option.** `themeDokka()` of `build-logic` reads the two, and `markers-core`, the one module that uses it,
  sets both from one constant, so a mix-up changes nothing there ([`plan.md`](plan.md#91-the-tests) section 9.1). The
  function goes with [#80][i80].
- **`buildframework.publication` does not refuse a module of another kind.** It makes the API reference and the jars of
  a multiplatform library alone, as planned
  ([`plan.md`](plan.md#56-the-publication-convention-and-the-test-repository) section 5.6). A Gradle plugin module that
  applied it would be published with no API reference and no javadoc jar, and a Kotlin module would have no publication,
  which `PublicationConventionComponentTest` holds. `markers-core` alone applies the convention, and it goes with
  [#80][i80].
- **Most component tests of `test-harness` work on real files.** Twelve of the fifteen classes of that set, among them
  `RepositoryBuildFilesComponentTest`, which this change adds, use temporary folders, where R-12 (Testing — Named Test
  Sets) has a component test mock every external call. Whether the tests of such support classes belong in the
  integration set is a question about all twelve, so this change moves none of them.
- **The nested builds of the harness's samples ask a repository less often than this repository's build does.** Two
  samples and the copy of this repository's build now take the release from Maven Central or its mirror. The samples
  lack the five tries that `gradle.properties` sets, so where the mirror lacks a fresh release and Maven Central answers
  429 their tests fail, and the job is run once more. The copy has the repository's own properties.
- **`declareTestSets` has no automated case with isolated projects.** It was run with them by hand, in `build-base` and
  `build-catalog` ([`plan.md`](plan.md#23-what-the-tests-hold-today) section 2.3).
- **The scripts of the four modules are read as text.** `PublishedModuleScriptsGatingTest` holds that each value, the
  `buildframework.plugin-module` line, the catalog module's standard library and the logback line stand there. What the
  two floors do to the files is held off `check`, by the end-to-end set of `acceptance-tests`. What the others do to
  them was compared once, by hand.

## 9. The plan's assumptions

The assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and what is known of each. None has failed.

| Assumption | Outcome |
|---|---|
| 1: hosted runners resolve release `1.2.0` through CI's mirror or from Maven Central | Shown for Maven Central: GitHub's dependency submission, which runs on each push, resolves the whole build on a hosted runner without the mirror. Open for CI's mirror until its first run on this change (section 7) |
| 2: a later release runs on this build's Gradle and beside its own tools | Holds for `1.2.0`. Open again with each later release, as the roadmap's A11 is |

[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i67]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i80]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/80
[i82]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/82
[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[i92]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/92
[i95]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/95
[i98]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/98
[gh36-gaps]: https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/consequences.md#5-known-gaps
