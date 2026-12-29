# Issue #23 — The latest release builds test-harness and acceptance-tests (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#23][i23], unit 2, slug `self-hosting`, of the
  [roadmap after 1.0.0](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order).
- **Scope:** what this change does to the repository and what it leaves behind. The roadmap's own consequences are in
  [`../65-roadmap-after-1-0-0/consequences.md`](../65-roadmap-after-1-0-0/consequences.md); this file holds this unit's
  share of them.
- **Baseline:** `main` at `c60fbcf`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 7 for each setting of the test harness,
  section 8 for what Maven Central serves and for the marks on the older documents, section 12 for the seams with the
  other units, section 13 for the follow-ups), and [`final-implementation.md`](final-implementation.md) for what was
  built and how it was verified.

## 1. Published artifacts

None changes, so no library's build sees this change. The five published modules give the same files before and after
it, and the API reference the same pages ([`final-implementation.md`](final-implementation.md#verification)). Neither
version line moves, and no release follows.

## 2. Blast radius in this repository

- **New:** `.github/dependabot.yml`; `acceptance-tests/api/acceptance-tests.api`, an empty API dump; and
  `HarnessModuleGatingTest` in `test-harness` and `LoggingProviderGatingTest` in `acceptance-tests`.
- **Changed at the root:** `settings.gradle.kts` imports the released catalog as `spartan`. `build.gradle.kts` loads the
  release's JVM library plugin, detekt and the binary-compatibility validator, and applies none of them.
- **Changed in `test-harness/` and `acceptance-tests/`:** the two scripts, which take the release's plugin in place of
  two conventions of `build-logic`, and the gating tests that read them: both `TestSetsGatingTest` classes and
  `AcceptanceModuleGatingTest`. No other source or test of the two modules changes.
- **Changed in `build-logic/`:** the script makes the Dependabot file an input of its tests, `RootBuildFilesGatingTest`
  has five new tests, and the KDoc of `ConventionsApplyGatingTest` is reworded. No convention changes.
- **Changed documents:** `CONTRIBUTING.md`, `CHANGELOG.md`, and ten older documents, which get marks
  ([`plan.md`](plan.md#83-marks-on-the-older-documents) section 8.3).
- **Not changed:** the four modules of the framework line, `markers-core`, `markers-core-commoncheck`, both catalog
  files, `gradle.properties`, the wrapper, every workflow, the mirror's init script, the README and the project site.
- **What changes for every build of this repository:**
  - It needs the release. The first build on a machine downloads the catalog, the plugin's marker and two plugin modules
    from Maven Central, and without them it fails at its start. `build-logic` built by itself needs none of them.
  - Every module that has detekt or the validator takes it from the root script, at the newer of this build's version
    and the release's. The two are the same today.
- **What changes for a command:**
  - `./gradlew check` also checks the API dump of `acceptance-tests`.
  - Both modules have a task for each of the seven sets, so `./gradlew e2eTest` also runs `:test-harness:e2eTest`, and
    `./gradlew integrationTest` also runs `:acceptance-tests:integrationTest`. A set the module does not have selects no
    test, and its task passes.
  - A set folder added to one of the two modules, or taken from it, changes two things with it: `testSets` in the
    module's script and the list of sets in its `TestSetsGatingTest`. The test fails until both match the folders.
- **What a push of the merge to `main` does:** CI and the Pages workflow run, as for every merge, and both resolve the
  release. The site that is deployed is the same.

## 3. Adoption

In the terms of R-151 (Systems — the system types and the adoption state) this repository's build is declined until this
change and augmented from then on: the framework builds two modules, and `build-logic` adds what no release gives them
or the others yet. What becomes of each convention is in the
[roadmap's section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build). Every module of the
build, with its verdict:

| Module | Built by a release | Why |
|---|---|---|
| `test-harness`, `acceptance-tests` | From this change on | They publish nothing, and the JVM library plugin of `1.0.0` gives them what `build-logic` gave |
| `build-catalog`, for its tests | With [#79][i79] | The last user of `buildframework.kotlin-jvm`. Its script changes once, together with its publication. **Met** by [#79][i79] |
| `build-base`, `build-jvm-library`, `build-publishing` | With [#79][i79] | Their scripts change once, together with their publication, which no release can take yet. **Met** by [#79][i79] |
| `markers-core` | With [#80][i80] | No release configures a multiplatform module yet |
| `markers-core-commoncheck` | Never | It goes when [#20][i20] gives the markers their JavaScript target |
| `build-logic` | Never | It has to build whatever a release does |

The two modules take the plugin with three of its conventions switched off in `test-harness` and one in
`acceptance-tests` ([`plan.md`](plan.md#54-what-the-sources-do-not-meet) section 5.4). Meeting them is a follow-up
(section 7).

## 4. Sibling units

What each of the roadmap's later units takes from here is in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. What this change means for them besides:

- **[#79][i79], `self-publication`.** The need it has of this unit is met. It still waits for the release process
  ([SpartanLaboratories/.github#36][gh36]) and for a release that holds [#78][i78]. The script that compares the
  published files of two trees ([`plan.md`](plan.md#93-the-published-files-compared) section 9.3) serves it too.
  > **Met 2026-12-29 (#79 as built):** the release builds the four modules.
- **[#70][i70], `gradle-version`.** The wrapper now moves only to a Gradle that the release in the settings runs on,
  since that release builds two modules. Until this change no release was part of the build. A Gradle that renames its
  slf4j provider also needs an edit of `LoggingProviderGatingTest` (section 8).
- **[#71][i71], `unpublished-java-floor`.** Its check reaches both modules with the release that holds it, once the
  version in the settings moves.
- **[#17][i17] and [#18][i18], `library-root`.** This repository's root now has the lines and the import that a library
  writes, so the unit after them, `roots-adopt`, has the same work here as in a library.
- **Every later release of the framework** is taken up here by a change of its own, with what the release newly reports.
  Dependabot opens the change, or it is made by hand where Dependabot does not offer the move (section 8). A tool that a
  release adds to the JVM library plugin gets its line in the root script with it.

## 5. Neighbouring issues

- **[#29][i29]**, open: the state boards record each system's adoption state. For this repository's build it is
  augmented from now on (section 3).
- **[#38][i38]**, open: the harness's in-memory project helper is tested in `build-base`, because the harness's test
  JVMs bind logback. From now on the release's plugin adds logback to their run time too, so a test JVM without it has
  to leave it out, as the script of `acceptance-tests` does. Dropping the script's own dependency is not enough.
- **[#35][i35]**, open: a smoke test of behaviour in the gating sets of two plugins. Nothing here touches it.
- **[#74][i74]**, open: the Pages workflow resolves from Maven Central alone. It asks for four more small artifacts now.
- **[#37][i37]**, open: with isolated projects the JVM library plugin fails in a root project that has a project below
  it. The root script loads the plugin without applying it, and neither module has a project below it. The `check` of
  both passes with isolated projects.
- **[#19][i19]**, open: Kotlin's own ABI validation in place of the validator. The root script now names the validator,
  so its line goes when this build takes up the release that drops it.
- **[#26][i26] and [#27][i27]**, open: two faults in the harness's sources, which do not change here.
- **[#57][i57]**, open: a release of one module beside an upload of another. Neither of the two modules uploads
  anything.

## 6. The landed units' follow-ups and known gaps

What this change does with the rows of the landed units' files that concern it. The marks they get are in
[`plan.md`](plan.md#83-marks-on-the-older-documents) section 8.3, and the evidence for what the release settled in its
[section 8.2](plan.md#82-what-maven-central-serves-for-100).

| Row | Here |
|---|---|
| The design of #1, [section 4](../1-jvm-build-framework/architecture.md#4-non-goals), F10, and its row in [section 8](../1-jvm-build-framework/consequences.md#8-follow-ups-this-work-leaves) of the consequences | Met. The settings name the release, not the second catalog file |
| The same design, [section 3](../1-jvm-build-framework/architecture.md#3-assumptions), A11: Maven Central accepts the plugin markers and the catalog | Settled by the release: it does |
| #3, [section 6](../1-jvm-build-framework/3-repository-build/consequences.md#6-follow-ups-this-unit-leaves): the pinned release, and the two test modules on the JVM library plugin | Met, with the release named in the settings |
| #4, [section 7](../1-jvm-build-framework/4-test-harness/consequences.md#7-follow-ups-this-unit-leaves): `test-harness` on the JVM library plugin, with the settings its plan lists | Met: each setting is kept, or its change is named ([`plan.md`](plan.md#7-the-harnesss-settings-carried-over) section 7) |
| #5, [section 8](../1-jvm-build-framework/5-ci/consequences.md#8-known-gaps): no tool moves or watches the action pins | Stays. The Dependabot file moves the release alone (section 7) |
| #10, [section 7](../1-jvm-build-framework/10-published-version-catalog/consequences.md#7-follow-ups-this-unit-leaves): the catalog published at `1.0.0` | Settled by the release: Maven Central serves it, and this build takes it from there |
| #11, [section 7](../1-jvm-build-framework/11-markers/consequences.md#7-follow-ups-this-unit-leaves): the markers' first release | Settled by the release: Maven Central serves them. No build has resolved them from there (section 8) |
| #12, [section 7](../1-jvm-build-framework/12-acceptance-tests/consequences.md#7-follow-ups-this-unit-leaves): Maven Central's validation of the framework's own files, with A11 in [section 9](../1-jvm-build-framework/12-acceptance-tests/consequences.md#9-the-plans-assumptions) | Settled by the release |
| #14, [section 7](../1-jvm-build-framework/14-first-release/consequences.md#7-follow-ups-this-unit-leaves): the release, its publication confirmed, and the rows that only it closes | Settled: the nine version folders are served, and the rows are marked. The deployment's own state on the Central Portal was not read |
| #14, [section 8](../1-jvm-build-framework/14-first-release/consequences.md#8-known-gaps): what only the release shows, with assumptions 1 to 3 in [section 9](../1-jvm-build-framework/14-first-release/consequences.md#9-the-plans-assumptions) | Closed: the release succeeded, so its key, its credentials and its validation held, the last within the hour |
| The roadmap, [section 8.2](../65-roadmap-after-1-0-0/consequences.md#82-what-waits): the unit `test-modules-conventions` waits for this one | Shown: what each module meets is in [`plan.md`](plan.md#23-what-the-two-modules-meet-of-it) section 2.3, and the unit is due (section 7) |

## 7. Follow-ups this unit leaves

The follow-ups of [`plan.md`](plan.md#follow-ups) section 13, and what else is still to be done. All are open.

| Follow-up | Where it lands | What it brings |
|---|---|---|
| `test-modules-conventions`: the 20 declarations of `test-harness` that name no visibility, its API dump, and detekt's 344 and 57 findings; then the lines of the two scripts that switch the conventions off go ([`plan.md`](plan.md#23-what-the-two-modules-meet-of-it) section 2.3) | An issue of its own, which is not filed yet. The roadmap's [section 10.3](../65-roadmap-after-1-0-0/architecture.md#103-what-waits-and-for-what) makes it due with this change. Not decided: whether it is filed now, or once [#71][i71] has settled what a module that holds only tests takes. `acceptance-tests` is one | The two modules under every convention of the plugin that builds them |
| How the framework numbers its own bug-fix releases: with a higher last number alone, or with a letter too. The README allows both ([How releases are versioned](../../../README.md#how-releases-are-versioned)) | **Decided** for the first bug-fix release, which [#63][i63] makes: `1.0.1`, a higher last number and no letter. Open for the bug-fix releases after it | With the last number alone, Dependabot offers every later release here, and no step is left to make by hand (section 8) |
| The first runs on GitHub with the import in the settings ([`plan.md`](plan.md#95-what-only-a-run-on-github-shows) section 9.5) | CI on this change, before the merge; the Pages workflow at the merge; `release.yml` at the next change that moves a version | The plan's assumption 1 shown (section 9), and each workflow seen to resolve the release. The runs are later than this file, so it does not say how they came out |
| The version in the settings moved to the next release, and a look at the change Dependabot opens for it | The change that follows the first release after this one, by Dependabot where it offers the move and else by hand (section 8) | This repository on its newest release, and the plan's assumption 3 shown. The first change that Dependabot opens shows assumption 2 (section 9). **Closed** by [#79][i79], which moves the version to `1.2.0` by hand. What Dependabot opens is still to be seen |
| Whether Dependabot reads the version: the settings script among the files that the repository's page Insights, Dependency graph, Dependabot lists | A look right after the merge | A mistake in the file found before the first release that needs it |
| The two test-set statements that both scripts repeat, in one place | [#79][i79], which gives four more modules the same need | One definition instead of a copy in each script. **Closed** by [#79][i79]: `declareTestSets` |
| The action pins of the workflows moved by the same Dependabot file | A later change to that file. It has no issue: no move of a library needs it ([the roadmap](../65-roadmap-after-1-0-0/architecture.md#103-what-waits-and-for-what), section 10.3) | Pins that do not grow old unnoticed |
| The mirror for the Pages workflow | [#74][i74] | A deploy of the site that Maven Central's answer 429 does not fail |

[#38][i38] and [#35][i35] come after this issue in the roadmap's order, and section 5 says what it means for the first.

## 8. Known gaps

What the change leaves open. What it leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **A change to the framework reaches the two modules late.** It builds them only once it is released and the version in
  the settings has moved.
  > **Corrected 2026-12-29 (#79 as built):** this now holds for the six modules on the release.
- **Dependabot does not offer every release.** It passes over one that does not end as the version in the settings does:
  from `1.0.0` it offers no `1.0.0a`, and from `1.0.0a` no `1.0.0b` and none without a letter, such as `1.0.1`
  ([`plan.md`](plan.md#51-what-names-the-release) section 5.1). So a step that adds, changes or drops the letter is made
  by hand. `CONTRIBUTING.md` and the comment in the Dependabot file say so.
- **Nothing reports that the version stays behind.** No test compares it with the newest release on Maven Central. If
  Dependabot opens no change, as for a release it passes over, the two modules stay on an older release and every check
  passes.
- **A tool's version below the release's has no effect, and nothing says so.** The newer of the two loads. Setting
  detekt or the validator back in `gradle/libs.versions.toml` alone changes nothing while the release carries the newer
  one.
- **The gating tests read most of the two scripts as text.** They hold that the statements stand there. Java 17 alone is
  read from the class files, and the logging provider of `acceptance-tests` in its test JVM. That a set without a test
  fails was tried by hand ([`plan.md`](plan.md#94-faults-put-in-on-purpose) section 9.4), and no test repeats it.
  > **Closed in part 2026-12-29 (#79 as built):** `KotlinModuleConventionsIntegrationTest` shows that a named set
  > without a test fails. The gating tests still read the scripts as text.
- **A test names two internal classes of Gradle.** `LoggingProviderGatingTest` compares the logging provider of the test
  JVM of `acceptance-tests` with `StaticLoggerProvider` and `OutputEventListenerBackedLoggerContext`. Gradle promises
  neither name, so an upgrade that renames one fails the test although the provider is the right one.
- **No build has taken `markers-core` from Maven Central.** The first library that moves onto the framework does (the
  roadmap's assumption A1).

## 9. The plan's assumptions

The assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and what is known of each. None has failed.

| Assumption | Outcome |
|---|---|
| 1: the hosted runners resolve the release through CI's mirror | Open until CI's first run on this change (section 7). It holds in a build with an empty Gradle home on a work machine |
| 2: Dependabot reads the version of a catalog that the settings import, and GitHub accepts its change | Open until Dependabot opens its first change, which the first release may not bring (section 8) |
| 3: a later release runs on this build's Gradle and beside its own tools | Open until the settings name the first release after this change (section 7). **Since [#79][i79] (2026-12-29):** settled for `1.2.0`; open again with each later release |

[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i63]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i71]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71
[i74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i80]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/80
[gh36]: https://github.com/SpartanLaboratories/.github/issues/36
