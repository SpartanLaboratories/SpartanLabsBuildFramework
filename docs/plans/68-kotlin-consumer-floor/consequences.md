# Issue #68 — The Kotlin a library promises its consumers (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#68][i68], unit 7, slug `kotlin-consumer-floor`, of the
  [roadmap after 1.0.0](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order).
- **Scope:** what this change does to its surroundings and what it leaves behind. The roadmap's own consequences are in
  [`../65-roadmap-after-1-0-0/consequences.md`](../65-roadmap-after-1-0-0/consequences.md); this file holds this unit's
  share of them.
- **Baseline:** `main` at `197ce0f`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 5 for the design, section 8 for the
  documents, section 12 for the seams with the other units, section 13 for the follow-ups), and
  [`research/README.md`](research/README.md) for the findings the design rests on.

## 1. Published artifacts

This change publishes nothing. What it adds reaches a build with the framework's next feature release, `1.1.0` or
`1.2.0` ([`plan.md`](plan.md#83-the-version) section 8.3).

- **`io.github.spartanlaboratories:build-base`** has one public getter more, `SpartanBuildExtension.getKotlinFloor`, and
  one function behind `@ExperimentalSpartanBuildApi`, `kotlinFloorRelease`. Nothing is removed or renamed.
- **`build-jvm-library` and `build-publishing`** keep the public API they have, and no plugin's POM gains a dependency.
- **`build-catalog`** names the three plugins at the release's version, as in every release. `markers-core` has a
  version line of its own, which does not move.
- **In the API reference** the pages of `SpartanBuildExtension`, `ExperimentalSpartanBuildApi` and `ChecksSettings`
  change, and `kotlinFloorRelease` has a page.
- **A library that does not set `kotlinFloor`** compiles at the same versions and publishes the same files. It has one
  task more, `verifyKotlinFloor`, which is skipped, and one configuration more, `kotlinFloorClasspath`, which the
  `dependencies` report lists and resolves.
- **A library that sets it** publishes classes and a `kotlin-stdlib` that a compiler of that release reads, and its
  `check` fails where something a consumer's compiler reads is above the floor.

## 2. Blast radius in this repository

- **In `build-base/`:** the new source `KotlinFloor.kt`; two changed ones, and one in its KDoc alone; one line of the
  API dump.
- **In `build-jvm-library/`:** the new source `KotlinStandardLibrary.kt`, and two changed ones.
- **In `build-publishing/`:** eight new sources; three changed ones, and two in their KDoc alone.
- **Tests:** nine new classes, one each in `build-base`, `build-jvm-library` and `acceptance-tests` and six in
  `build-publishing`, and the classes that hold what changes ([`plan.md`](plan.md) sections 6 and 9).
- **Changed at the root:** `README.md` and `CHANGELOG.md`, and `gradle.properties` only where the version moves.
  `CONTRIBUTING.md` changes only where the time it states for the nested-build tests no longer holds.
- **Changed documents of earlier work:** three passages of the roadmap, and two callouts in the framework's design
  ([`plan.md`](plan.md#82-the-landed-documents) section 8.2).
- **Not changed:** `build-catalog`, `build-logic`, `test-harness`, `markers-core` and `markers-core-commoncheck`; the
  settings, the root script, the two catalog files, the wrapper, the project site's page and every workflow.
- **No build of this repository's own modules changes.** None applies the publishing plugin, `build-logic` builds the
  modules that are published, and `test-harness` and `acceptance-tests` have the JVM library plugin of the release the
  settings name, `1.0.0`. Here the tests alone run the setting and the check.
- **What changes for a command:** `./gradlew :build-publishing:integrationTest` and
  `./gradlew :acceptance-tests:e2eTest` run one class more each, so both take longer. The new `e2e` class fetches the
  Kotlin plugin 2.5.20-Beta1 from Maven Central, and the 2.2.0 that the markers' test takes already.
- **What runs on GitHub before the merge:** CI. The release workflow starts on a pull request that changes
  `gradle.properties` (`.github/workflows/release.yml:24-27`), so it rehearses the release only where the version moves.
- **What the merge to `main` does:** CI and the Pages workflow run, as for every merge. From then on the README
  describes the setting, which Maven Central does not serve until the release that holds it.

## 3. Adoption

No library and no module takes the setting with this change. Each states its floor in the work the table names, and
needs a release that holds the setting. What the libraries hold by hand today is in the roadmap's
[section 2.5](../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not),
and who compiles against them in its
[section 2.4](../65-roadmap-after-1-0-0/architecture.md#24-who-compiles-against-whom).

That a consumer on Kotlin 2.2.0 reads a library at `"2.2.0"` is Kotlin's promise. It reads one at `"2.3.0"` too, one
line ahead, which Kotlin does not promise. A library with the marker of `markers-core` in its API can state none below
`"2.3.0"`.

| Library or module | Taken with | The floor it can state |
|---|---|---|
| WebTools' JVM modules | [WebTools#128][wt128] | It compiles with Kotlin 2.2.0 today, and MyGameTools compiles against it with the same. `"2.2.0"` keeps what it promises, and `"2.3.0"` avoids the deprecation warning. Its multiplatform modules hold theirs by hand until they move ([the roadmap](../65-roadmap-after-1-0-0/architecture.md#73-webtools-its-jvm-modules-second-its-multiplatform-modules-after-15), section 7.3) |
| MyGameTools | [MyGameTools#162][mgt162] | The same two, since GeneralTools 2.2.0, which every module of it exposes, is built with Kotlin 2.2.0. From its `6.0.0` on, which takes the marker and GeneralTools `3.0.0`, none below `"2.3.0"` |
| GeneralTools | [GeneralTools#41][gt41], once [#15][i15] is released | Its branch holds 2.2.0 by hand. With the marker in the API of `3.0.0`, `"2.3.0"` |
| SpartanGraphics | [SpartanGraphics#20][sg20], once [#15][i15] is released | It holds 2.2.0 by hand. It can keep `"2.2.0"` until its API carries the marker or, with [SpartanGraphics#4][sg4], GeneralTools' types |
| KotlinBottools | None | It has no release, nothing compiles against it yet, and the framework's default is the Kotlin line it is on |
| `build-base`, `build-jvm-library` and `build-publishing` here | [#79][i79], or the first change after it whose release has the setting | `"2.4.0"`, the Kotlin of the Gradle they run in. They publish no standard library, which is no finding |
| `markers-core` here | [#80][i80] | `"2.3.0"`, which its line promises |
| `test-harness` and `acceptance-tests` here | None | Neither is published |
| MyGameServer, MyGameClient and OrganizationPage | None | Applications, and no build of the organization compiles against one |

## 4. Sibling units

What each of the roadmap's later units takes from here is in [`plan.md`](plan.md#12-interfaces-with-sibling-units)
section 12. What this change means for them besides:

- **The moves of WebTools and MyGameTools** (units 9 and 10) wait for nothing in the framework but the release that
  holds this change.
- **[#15][i15], `multiplatform-library-plugin`.** `kotlinFloorClasspath` is one configuration for a module, so a module
  with several targets needs one for each. The code that gives the published standard library its default is internal to
  `build-jvm-library`, as the checks of the settings' values are, and its design settles where both live.
- **[#69][i69], `test-fixtures`.** Its design says whether the classes of published fixtures are held to the Kotlin
  floor. Here their standard library alone is.
- **[#21][i21], `shared-values`.** The floor is one more value that a library's modules share. Until it lands, each
  module's script states it, or a convention of the library's own.
- **[#67][i67], `application-conventions`.** The setting stands on the base plugin's extension, so a module with that
  unit's plugin has it too. Its design says what the setting means for an application, which nothing compiles against.
- **[#70][i70], `gradle-version`.** The new end-to-end test has a consumer on the Kotlin plugin 2.2.0, as the markers'
  has. A Gradle that no longer runs that plugin fails both
  ([#11, section 9](../1-jvm-build-framework/11-markers/consequences.md#9-the-plans-assumptions)).
- **[#79][i79], `self-publication`,** does not wait for this change. The roadmap has this unit's release as the first
  that the framework's own plugin publishes, where the units are worked in order
  ([section 10.2](../65-roadmap-after-1-0-0/architecture.md#102-the-releases-the-order-implies)). A `1.1.0` that holds
  this change is published by `build-logic`, and the first of the framework's own plugin comes after [#79][i79].

## 5. Neighbouring issues

- **[#87][i87], [#91][i91], [#92][i92] and [#95][i95]**, open: four defects of the other checks. The new check has none
  of them ([`plan.md`](plan.md#4-non-goals) section 4), and none is closed here.
- **[#84][i84] and [#86][i86]**, open: two more gaps in the checks of the jar. Nothing here touches them.
- **[#82][i82]**, open: detekt is switched off in `acceptance-tests`, so it does not see the new class there. That issue
  takes it up with the others.
- **[#35][i35]**, open: the gating sets of `build-base` and `build-jvm-library`, to which this change adds no test.

## 6. The landed units' follow-ups and known gaps

What this change does with the rows of the landed documents that concern it.

| Row | Here |
|---|---|
| The roadmap, [section 3](../65-roadmap-after-1-0-0/consequences.md#3-adoption): WebTools, MyGameTools, GeneralTools and SpartanGraphics wait for unit 7 | Built by this change. Each waits for the release that holds it (section 3) |
| The roadmap, [section 4](../65-roadmap-after-1-0-0/consequences.md#4-downstream-consumers): a move keeps the Kotlin a library's consumers need | Met by the setting, once the library's move states its floor |
| The roadmap, [section 8.1](../65-roadmap-after-1-0-0/consequences.md#81-issues-to-file-amend-and-close): the amended text of [#68][i68], by which the check passes a module without a standard library | Met for the standard library. The module's own classes are held all the same, and the roadmap's two passages are amended to say so ([`plan.md`](plan.md#82-the-landed-documents) section 8.2) |
| The roadmap, [section 10](../65-roadmap-after-1-0-0/consequences.md#10-the-plans-assumptions): A4, that Kotlin keeps language version 2.3 usable | Stays open with each later Kotlin (section 8) |
| The same section: A11, that a release of the framework builds this repository on the next version of each tool it carries | Stays open. In a throwaway build of a library the released plugins ran on the Kotlin plugin 2.5.20-Beta1 ([research](research/README.md#tried-beside-the-findings)) |
| #78, [section 4](../78-plugin-and-catalog-modules/consequences.md#4-sibling-units): this unit's design says which kinds of module its check is for | Met: every module that publishes a jar ([`plan.md`](plan.md#53-the-check) section 5.3) |
| #78, [section 7](../78-plugin-and-catalog-modules/consequences.md#7-follow-ups-this-unit-leaves): the release of `1.1.0` | Stays. It holds this change where this lands first |
| #78, sections 7 and [8](../78-plugin-and-catalog-modules/consequences.md#8-known-gaps): the rows of [#91][i91] and [#92][i92] | Stay (section 5) |
| #7, [section 4](../1-jvm-build-framework/7-jvm-library-plugin/consequences.md#4-sibling-units): what a plugin minds that takes a version from the settings, or hands a setting to another tool | Met: the check reads the classes and not the setting, and the version of the standard library is a default that a script's own wins over |
| #7, [section 7](../1-jvm-build-framework/7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves): where the checks of the settings' values live | Stays with [#15][i15]. The rule of the new setting is in `build-base`, and those of the others stay in `build-jvm-library` |
| The same section: a root script that names an older Kotlin plugin alone | Stays. The catalog's Kotlin plugin does not move here |
| #9, [section 7](../1-jvm-build-framework/9-published-output-checks/consequences.md#7-follow-ups-this-unit-leaves): the rows of [#84][i84], [#86][i86] and [#87][i87] | Stay (section 5) |
| #9, [section 8](../1-jvm-build-framework/9-published-output-checks/consequences.md#8-known-gaps): the logging-backend check keys a jar's module by its file name | Stays, as [#95][i95] |
| The framework's design, [section 4](../1-jvm-build-framework/consequences.md#4-downstream-consumers): what a library's own consumers see by default | Holds while the setting is unset |

## 7. Follow-ups this unit leaves

The follow-up of [`plan.md`](plan.md#follow-ups) section 13, and what else is still to be done. All are open.

| Follow-up | Where it lands | What it brings |
|---|---|---|
| CI's first run with this change | The pull request, before the merge | Assumption 5 shown (section 9), and what the longer sets take in CI's jobs |
| The release that holds the setting | A step of its own ([Releases](../../../CONTRIBUTING.md#releases)), then the change that moves this repository's settings to it ([The modules the latest release builds](../../../CONTRIBUTING.md#the-modules-the-latest-release-builds)) | The setting and the check on Maven Central, which the moves wait for |
| The final Kotlin plugin 2.5.20 in the end-to-end test, in place of its beta | When it is released, planned for March 2027, where the framework is not on it by then | Assumption 2 shown on the release |
| One way in place of two to give the published standard library its version | The change that moves the framework's own Kotlin plugin to 2.5.20 or later | The property alone, without the lookup by its name and without the end-to-end build on the newer plugin |
| The floors that are held by hand | The work section 3 names for each | One way to state a floor, and one check of it |

The state boards are brought up to date with this change's documents ([`plan.md`](plan.md#84-the-boards) section 8.4).

## 8. Known gaps

What the change leaves open. What it leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **Some faults pass the check and first show at a consumer:** what a `force` or a rule on every configuration hides, an
  `api` library that `versionMapping` raises, the classes of a further variant, an inline function that calls a newer
  standard library, and a class without a stable ABI ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10).
- **A floor lasts as long as the Kotlin plugin the framework carries compiles for it.** Kotlin 2.5.0 has dropped 2.1 and
  deprecated 2.2. Once a release of the framework carries a Kotlin without 2.2, a library at `"2.2.0"` no longer
  compiles on it.
- **On the Kotlin plugin 2.5.0, a `coreLibrariesVersion` at the plugin's own version counts as none stated,** and the
  library publishes the floor's. A script that resolves a class path while it runs gets the plugin's standard library
  there, and the check fails on it ([`plan.md`](plan.md#52-the-published-standard-library) section 5.2).
- **A floor no compiler or repository knows fails in their words:** one of 2.1 or older in the compiler's, and a release
  that does not exist in Gradle's (the same section).
- **A module without the JVM library plugin keeps to its floor by hand.** The setting moves nothing there, and the check
  alone holds it.
- **One older compiler is under test,** 2.2.0. For the others the rule stands on Kotlin's sources
  ([research](research/README.md#facts-beside-the-findings)).

## 9. The plan's assumptions

The assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and what is known of each at the baseline.

| Assumption | Outcome |
|---|---|
| 1: the forms of the design compile in these modules and pass detekt | Open until the build. They were tried in throwaway builds |
| 2: the final 2.5.20 keeps the beta's property | Open until its release. The main branch of Kotlin's repository had it in the same shape on 2026-12-28 ([research](research/README.md#facts-beside-the-findings)) |
| 3: an IDE import of a library with the setting works | Open until the first one |
| 4: the design holds on Gradle's newer 9.x releases | Open until [#70][i70]. The lines of Gradle that seven claims of the findings quote are unchanged at 9.9.4 ([research](research/README.md#facts-beside-the-findings)) |
| 5: CI reaches Maven Central for the Kotlin plugin 2.5.20-Beta1 | Open until CI's first run on this change (section 7) |

[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i67]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i80]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/80
[i82]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/82
[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[i92]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/92
[i95]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/95
[wt128]: https://github.com/SpartanLaboratories/WebTools/issues/128
[mgt162]: https://github.com/SpartanLabsGaming/MyGameTools/issues/162
[gt41]: https://github.com/SpartanLaboratories/GeneralTools/issues/41
[sg4]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/4
[sg20]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/20
