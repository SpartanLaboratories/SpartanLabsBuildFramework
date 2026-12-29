# Issue #65 — Roadmap after 1.0.0 (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#65](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65).
- **Scope:** systems. What the roadmap of [`architecture.md`](architecture.md) changes by being written, in this
  repository and for the organization's libraries, and what it leaves to be done. It builds nothing: what a unit
  publishes or changes belongs to that unit's own documents.
- **Baseline:** this repository at `988ddea`, with its issue list of 2026-12-25; the other repositories at the commits
  [`architecture.md`](architecture.md#23-the-repositories) section 2.3 names.
- **Related:** [`architecture.md`](architecture.md) (section 7 for each repository, section 10 for the units and for
  what waits, section 11 for the risks); [`research/README.md`](research/README.md), on this repository's build on the
  framework's releases; the framework's [`consequences.md`](../1-jvm-build-framework/consequences.md), whose follow-ups
  F1 to F10 this roadmap orders; and the roadmap of the game client's split ([SpartanGraphics#22][sg22]), which shares
  nine issues with this one.

## 1. Published artifacts

None. The roadmap is documents alone: no module, no published file and no version changes. The releases its units imply
are in [`architecture.md`](architecture.md#102-the-releases-the-order-implies) section 10.2, and each belongs to its
unit. The units that put this repository's own modules on a release leave the files those modules publish identical
([`architecture.md`](architecture.md#71-this-repositorys-own-build) section 7.1).

## 2. Blast radius in this repository

- **Documents.** The folder `docs/plans/65-roadmap-after-1-0-0/`: `architecture.md` and this file, the findings under
  `research/`, and the replaced architecture under `superseded/`. No source, test, build script or workflow changes.
- **The framework's design.** It says other things of this repository's own build than this roadmap does. Its sections
  and the dated notes they get with unit 2 are in
  [`architecture.md`](architecture.md#710-organization-rules-and-documents) section 7.10.
- **The README and the CHANGELOG** stay as they are: documents alone change nothing the README describes, and add no
  entry (R-135).
- **The state board.** It records for each system the issue that planned it. This roadmap designs no system, so it
  gives the board none: the multiplatform plugin, the application plugin and the others it names are each designed in a
  unit of their own.
- **The open issues.** These documents change, close and file none. Each of the twenty-six open at the baseline has a
  place in [`architecture.md`](architecture.md#101-the-units-in-order) section 10.1 or 10.3. What is to be filed,
  amended and closed is in section 8.1.

## 3. Adoption

No repository adopts anything by this document. Each repository's verdict, its place in the order and what its move
needs first are in [`architecture.md`](architecture.md#7-integration-with-existing-systems) section 7. What changes now
is what a repository's state board can say of its build, in the terms of R-151: with the framework at `1.0.0`, a build
on conventions of its own that names no reason reads as delinquent.

| Repository | Its build until it moves | The reason its board names | Where the record stands |
|---|---|---|---|
| This repository | Declined | It waits for unit 2. From then on the build is augmented, and what `build-logic` still holds waits for `self-publication` (5b), `markers-on-a-release` (13a) and `roots-adopt` (20) | [#29][i29], open |
| KotlinBottools | Declined | It waits for unit 4, and moves first: [KotlinBottools#89][kb89] | [KotlinBottools#74][kb74], open |
| WebTools | Declined | It waits for units 4 and 7 | [WebTools#116][wt116], open |
| MyGameTools | Declined | It waits for units 4 and 7 and for [MyGameTools#127][mgt127], and follows WebTools' first move | [MyGameTools#156][mgt156], open |
| GeneralTools | Declined | Its `3.0.0` waits for units 4, 7, 12 and 13 and for [GeneralTools#21][gt21] | [GeneralTools#42][gt42], open. Its state board stands on the branch for `3.0.0` alone |
| SpartanGraphics | Declined | It waits for units 4, 7, 11 and 12 | [SpartanGraphics#21][sg21], open |
| OrganizationPage | Declined | No plugin builds a module of any of its three kinds | [OrganizationPage#54][op54], open |
| MyGameServer, MyGameClient | Declined | The framework builds no application until `application-conventions` has landed | [MyGameServer#18][mgs18] and [MyGameClient#10][mgc10], open. Each asks for the state board its repository does not have yet |
| SpartanUI, MagicBot | No build yet | Each applies the framework in its first build | — |

The unit numbers are those of [`architecture.md`](architecture.md#101-the-units-in-order) section 10.1.

**After a move.** A library that keeps conventions of its own beside the framework is augmented, and what it keeps is
an addition. An addition is planned, in R-151's terms, when it is on the framework's roadmap, and this document is that
roadmap. [`architecture.md`](architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not) section 2.5
lists what the libraries' builds hold that the framework does not, with the unit that covers each: where a board
records one of those as an addition, it is planned from the landing of this roadmap. Two stand on the roadmap under a
condition ([`architecture.md`](architecture.md#103-what-waits-and-for-what) section 10.3): a platform (BOM) module,
which SpartanGraphics keeps until a second library has one, and a harness for tests that start nested builds, which
KotlinBottools and WebTools keep until their first moves show whether both still need one. One thing stays a library's
own with no unit: MyGameTools' `GameServerPortsLock.kt`.

This repository's own build is read the same way. Its conventions for tests that start nested builds wait with the
harness, and the two lines its plugin modules still take from `build-logic` wait for a second repository that publishes
a Gradle plugin. What else it keeps has no unit: the build code of its plugin modules, the `test` repository its
acceptance tests read, and the root script's tasks for its own layout
([`architecture.md`](architecture.md#71-this-repositorys-own-build) section 7.1).

## 4. Downstream consumers

Nothing changes for a consumer by this document. Two things in the order are there for them
([`architecture.md`](architecture.md#24-who-compiles-against-whom) section 2.4):

- **A move keeps the Kotlin a library's consumers need.** `kotlin-consumer-floor` is released before a released library
  moves, so that the move does not raise the Kotlin its consumers compile with.
- **A library with `markers-core` in its API is read by compilers from 2.2.0.** That belongs to a major release:
  GeneralTools' `3.0.0` and MyGameTools' `6.0.0`. MyGameClient, on 2.1.20, and MyGameServer, on 1.9.24, move their
  compilers before they take a newer `gametools` ([MyGameServer#15][mgs15], [MyGameClient#9][mgc9]).

## 5. The organization's rules and documents

This document changes no rule. The rules and documents that change with a unit, and the two issues for them in
`SpartanLaboratories/.github` ([.github#36][gh36], [.github#37][gh37]), are in
[`architecture.md`](architecture.md#710-organization-rules-and-documents) section 7.10.

## 6. Sibling units

None. [#65][i65] has no parent issue and no sub-issue. The roadmap's units are issues of their own, in ten
repositories, and each lands by itself ([`architecture.md`](architecture.md#105-the-route) section 10.5).

## 7. Neighbouring issues

Each of these has a place in the roadmap. What is to change in an issue's text is in section 8.1.

| Repository | Issue | Its place | Section of [`architecture.md`](architecture.md) |
|---|---|---|---|
| This repository | The twenty-six open at the baseline | A unit with an order, or a reason to wait | 10.1, 10.3 |
| This repository | [#16][i16] | Closed or built, as the design of unit 19 settles | 10.3 |
| This repository | [#39][i39], [#56][i56] | Ended by this repository's own build on releases: the first has nothing left to do and closes with this roadmap, the second closes with `self-publication` (5b). [#56][i56] is **closed** by [#79][i79] | 10.3 |
| This repository | [#71][i71] | The Java floor's check for a module that is not published. It also decides for `acceptance-tests`, a module that holds only tests | 6, 7.1 |
| SpartanGraphics | [SpartanGraphics#22][sg22] | A second roadmap with nine issues of this one. Four things it settles are part of this design | 2 |
| Five libraries | [KotlinBottools#89][kb89], [WebTools#128][wt128], [WebTools#129][wt129], [MyGameTools#162][mgt162], [GeneralTools#41][gt41], [SpartanGraphics#20][sg20] | The moves | 10.1 |
| KotlinBottools | [KotlinBottools#79][kb79] | Settled by its move | 7.2 |
| KotlinBottools | [KotlinBottools#17][kb17] | It plans to publish test fixtures, which `test-fixtures` has to cover | 9 |
| KotlinBottools | [KotlinBottools#6][kb6], [#7][kb7], [#8][kb8] | MagicBot's first code waits for them, and `application-conventions` is released before that code | 6 |
| KotlinBottools | [KotlinBottools#9][kb9] | Its adapter for WebTools, the first of the organization's libraries it compiles against | 2.4 |
| KotlinBottools | [KotlinBottools#16][kb16] | It archives KotlinBottools' predecessors, which do not move | 7.9 |
| WebTools | [WebTools#104][wt104], [#122][wt122], part of [#108][wt108] | Settled by its first move | 7.3 |
| WebTools | [WebTools#107][wt107] | The split into core and device-family modules, which its second move attaches to | 7.3 |
| MyGameTools | [MyGameTools#127][mgt127] | Lands before its move | 7.4 |
| MyGameTools | [MyGameTools#147][mgt147] | Settled by its move | 7.4 |
| MyGameTools | [MyGameTools#133][mgt133] | Met by its move, on the test levels | 7.4 |
| MyGameTools | [MyGameTools#165][mgt165], with [#153][mgt153] and [#157][mgt157] | Its `6.0.0`, the release on GeneralTools 3, which takes `markers-core` apart from its move | 7.4 |
| MyGameTools | [MyGameTools#79][mgt79] | The first seam to carry the marker | 2.4 |
| GeneralTools | [GeneralTools#7][gt7] | Its `3.0.0`, the build that moves, released from the framework | 7.5 |
| GeneralTools | [GeneralTools#17][gt17], [#23][gt23], half of [#19][gt19] | Settled by its move, with what [#15][i15] gives it | 7.5 |
| GeneralTools | [GeneralTools#21][gt21] | Its split into core and device-family modules, before its move | 7.5 |
| GeneralTools | [GeneralTools#40][gt40] | Settled by its move | 7.5 |
| SpartanGraphics | [SpartanGraphics#4][sg4], [#9][sg9] | Its basic types and its first release, which its move comes before | 7.6 |
| SpartanUI | [SpartanUI#2][sui2] | Met for its modules by the publishing plugin | 7.8 |
| MyGameServer, MyGameClient | [MyGameServer#15][mgs15], [MyGameClient#9][mgc9] | Each compiler, before it takes a newer `gametools`, and MyGameClient's wrapper after unit 11 | 7.4, 7.7 |
| MagicBot | [MagicBot#2][mb2] | Its first build, which applies `application-conventions` | 7.7 |
| OrganizationPage | [OrganizationPage#118][op118] | The framework's card on the organization's page | 7.7 |
| Nine repositories | [#29][i29], [KotlinBottools#74][kb74], [WebTools#116][wt116], [MyGameTools#156][mgt156], [GeneralTools#42][gt42], [SpartanGraphics#21][sg21], [OrganizationPage#54][op54], [MyGameServer#18][mgs18], [MyGameClient#10][mgc10] | The board's record of each build's adoption state | 7 |

## 8. Follow-ups this work leaves

### 8.1 Issues to file, amend and close

These documents file, change and close none. The unit numbers and slugs are those of
[`architecture.md`](architecture.md#101-the-units-in-order) section 10.1, where each unit's scope stands.

**To file**, in the order they land. The first three are filed with this roadmap, the fourth once unit 19 is released.

| Order | Title | Repository | Unit | Needs first |
|---|---|---|---|---|
| 1 | A Gradle plugin module and a version catalog in the publishing plugin | This repository | 5a, `plugin-and-catalog-modules` | Nothing. It follows unit 3 |
| 2 | The framework's own modules built and published by its latest release | This repository | 5b, `self-publication` | Units 2 and 4 landed, and a release that holds 5a |
| 3 | The markers built and published by the framework's latest release | This repository, the markers line | 13a, `markers-on-a-release` | Unit 13 landed, and a release that holds units 7 and 12. It follows 5b |
| 4 | The root on the framework's conventions | Each moved library and this repository, one issue in each | 20, `roots-adopt` | A release that holds unit 19 |

**To add to the roadmap's units**, their texts as they are: [#71][i71], [#73][i73] and [#74][i74].

**To amend:** the texts of [#15][i15], [#23][i23], [#68][i68], [#70][i70] and [.github#36][gh36]. What changes in each
is in [`architecture.md`](architecture.md#104-what-is-new) section 10.4. The text of [#65][i65] gains this repository's
own build as the third thing the roadmap covers.

**To close:** [#39][i39], with the reason [`architecture.md`](architecture.md#103-what-waits-and-for-what) section 10.3
gives. [#56][i56] closes with `self-publication` (5b).

> **Closed 2026-12-29 (#79 as built):** [#56][i56] is closed by [#79][i79].

### 8.2 What waits

These wait for evidence, each with the rule that then settles it
([`architecture.md`](architecture.md#103-what-waits-and-for-what) section 10.3). What has no issue gets none before
its rule says so.

| What | Waits for |
|---|---|
| A published test harness, the unit `published-test-harness` | KotlinBottools' move and WebTools' first move, which show whether both keep tests that start nested builds |
| The conventions unit 2 switches off in `test-harness` and `acceptance-tests`, the unit `test-modules-conventions` | Unit 2, which shows what each of the two modules meets as it is. Shown by [#23][i23]: detekt in both, and in `test-harness` explicit API mode and the API dump as well ([`../23-self-hosting/consequences.md`](../23-self-hosting/consequences.md#7-follow-ups-this-unit-leaves), section 7) |
| [#56][i56] | `self-publication` (5b). **Closed** by [#79][i79] |
| [#16][i16] | The design of the library's root, [#17][i17] with [#18][i18] |
| A platform (BOM) module in the publishing plugin, the unit `platform-modules` | A second library that has one |
| A plugin of the framework for Gradle plugin modules, with an id of its own | A second repository that publishes a Gradle plugin |
| The moves of MyGameServer, MyGameClient and OrganizationPage's server | `application-conventions`, and for the first two each compiler |
| [#19][i19], and with it the rest of [#37][i37] | A Kotlin release whose ABI validation needs no opt-in |

## 9. Known gaps

What the roadmap could not establish. What it leaves out on purpose is in
[`architecture.md`](architecture.md#4-non-goals) section 4.

- **No library was built on the framework.** What arrives with each move, and what stays the library's own, was read in
  its build scripts at the commits of section 2.3. A move's own plan may find a change the framework needs that no unit
  names (assumption A7).
- **This repository's own build on a release was tried outside its CI, with no upload.** What the trial builds left out
  is in [`research/own-build-on-a-release.md`](research/own-build-on-a-release.md#6-not-tried) section 6 and
  [`research/publishing-a-plugin-and-a-catalog.md`](research/publishing-a-plugin-and-a-catalog.md#5-gaps) section 5.
  Assumptions A10 to A12 rest on it. No release can build `markers-core` yet, so `markers-on-a-release` (13a) was not
  tried (assumption A13).
- **No build has resolved `markers-core` from Maven Central** (assumption A1).
- **MagicBot's first code has no date.** `application-conventions` has a latest time, before [MagicBot#2][mb2] is taken
  up, and no place among the stages. [MagicBot#2][mb2] waits for three open phases of KotlinBottools.
- **Who else compiles against the released libraries is not known.** Section 2.4 names the organization's own
  consumers. A library that keeps the floor it has keeps the others too; one that raises it in a major release may
  leave some behind.
- **A composite build of two builds on the framework has not been tried** (assumption A9). MagicBot's first build is to
  include KotlinBottools' in that way.
- **The diagram of section 6 was checked by hand.** No renderer has drawn it.
- **Three gaps of the framework's own build have no issue and no unit:** the workflows' action pins, a CI job on
  Windows, and the repository settings set by hand ([`architecture.md`](architecture.md#103-what-waits-and-for-what)
  section 10.3).

## 10. The plan's assumptions

The assumptions of [`architecture.md`](architecture.md#3-assumptions) section 3. Each row says what holds at the
baseline, what a trial build has shown, or what first shows whether it holds.

| Assumption | Outcome |
|---|---|
| A1: Maven Central serves the five artifacts with every file a build asks for | Holds for the three plugins and the catalog, which trial builds resolved from there. Open for `markers-core` until KotlinBottools' move, the first build to resolve it |
| A2: KotlinBottools' skip of its test-fixtures variants works on top of the publishing plugin's publication | Open until KotlinBottools' move, [KotlinBottools#89][kb89] |
| A3: the Kotlin plugin's ABI validation still needs its opt-in in the Kotlin the framework carries | Holds for Kotlin 2.5.0. Open again with each Kotlin release the framework takes |
| A4: Kotlin keeps language version 2.3 usable while a library holds a floor of 2.3 | Holds for Kotlin 2.5.0, which compiles 2.3 without a warning. Open again with each later Kotlin |
| A5: no library has a release date this order has to meet | Holds at the baseline: no open milestone of the repositories read has a date |
| A6: SpartanUI's first code and MagicBot's first code are written after the units they need | Holds at the baseline: neither has code |
| A7: no move needs a change to the framework beyond the units named | Open until each move's own plan |
| A8: [WebTools#107][wt107] does not land before stage 4 | Holds at the baseline: it is open |
| A9: a composite build of two builds on the framework works, also when their pins differ | Open until the design of `application-conventions`, or [MagicBot#2][mb2] |
| A10: Maven Central takes what the released publishing plugin uploads for a Gradle plugin module and a version catalog | Open until the first release of the framework line after `self-publication` (5b). In the trial the files were those `build-logic` makes from the same source, and the plugins' jars and sources jars those Maven Central serves |
| A11: a release of the framework builds this repository on the next version of each tool it carries and on the next Gradle | Open until the first of these moves after unit 2 |
| A12: Dependabot moves the version of a catalog that a settings script imports | Holds in two other projects. Open here until the first release after unit 2. **Since [#23][i23] (2026-12-25):** open until Dependabot opens its first change here, which the first release may not bring: it makes no step that adds, changes or drops a letter at the end of the version ([`../23-self-hosting/consequences.md`](../23-self-hosting/consequences.md#9-the-plans-assumptions), section 9) |
| A13: the multiplatform plugin holds `markers-core` to what its line promises, with no change to what it publishes | Open until the design of [#15][i15], and shown by `markers-on-a-release` (13a) |

[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i16]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/16
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i65]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i71]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71
[i73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[i74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[gh36]: https://github.com/SpartanLaboratories/.github/issues/36
[gh37]: https://github.com/SpartanLaboratories/.github/issues/37
[kb6]: https://github.com/SpartanLaboratories/KotlinBottools/issues/6
[kb7]: https://github.com/SpartanLaboratories/KotlinBottools/issues/7
[kb8]: https://github.com/SpartanLaboratories/KotlinBottools/issues/8
[kb9]: https://github.com/SpartanLaboratories/KotlinBottools/issues/9
[kb16]: https://github.com/SpartanLaboratories/KotlinBottools/issues/16
[kb17]: https://github.com/SpartanLaboratories/KotlinBottools/issues/17
[kb74]: https://github.com/SpartanLaboratories/KotlinBottools/issues/74
[kb79]: https://github.com/SpartanLaboratories/KotlinBottools/issues/79
[kb89]: https://github.com/SpartanLaboratories/KotlinBottools/issues/89
[wt104]: https://github.com/SpartanLaboratories/WebTools/issues/104
[wt107]: https://github.com/SpartanLaboratories/WebTools/issues/107
[wt108]: https://github.com/SpartanLaboratories/WebTools/issues/108
[wt116]: https://github.com/SpartanLaboratories/WebTools/issues/116
[wt122]: https://github.com/SpartanLaboratories/WebTools/issues/122
[wt128]: https://github.com/SpartanLaboratories/WebTools/issues/128
[wt129]: https://github.com/SpartanLaboratories/WebTools/issues/129
[mgt79]: https://github.com/SpartanLabsGaming/MyGameTools/issues/79
[mgt127]: https://github.com/SpartanLabsGaming/MyGameTools/issues/127
[mgt133]: https://github.com/SpartanLabsGaming/MyGameTools/issues/133
[mgt147]: https://github.com/SpartanLabsGaming/MyGameTools/issues/147
[mgt153]: https://github.com/SpartanLabsGaming/MyGameTools/issues/153
[mgt156]: https://github.com/SpartanLabsGaming/MyGameTools/issues/156
[mgt157]: https://github.com/SpartanLabsGaming/MyGameTools/issues/157
[mgt162]: https://github.com/SpartanLabsGaming/MyGameTools/issues/162
[mgt165]: https://github.com/SpartanLabsGaming/MyGameTools/issues/165
[mgs15]: https://github.com/SpartanLabsGaming/MyGameServer/issues/15
[mgs18]: https://github.com/SpartanLabsGaming/MyGameServer/issues/18
[mgc9]: https://github.com/SpartanLabsGaming/MyGameClient/issues/9
[mgc10]: https://github.com/SpartanLabsGaming/MyGameClient/issues/10
[gt7]: https://github.com/SpartanLaboratories/GeneralTools/issues/7
[gt17]: https://github.com/SpartanLaboratories/GeneralTools/issues/17
[gt19]: https://github.com/SpartanLaboratories/GeneralTools/issues/19
[gt21]: https://github.com/SpartanLaboratories/GeneralTools/issues/21
[gt23]: https://github.com/SpartanLaboratories/GeneralTools/issues/23
[gt40]: https://github.com/SpartanLaboratories/GeneralTools/issues/40
[gt41]: https://github.com/SpartanLaboratories/GeneralTools/issues/41
[gt42]: https://github.com/SpartanLaboratories/GeneralTools/issues/42
[sg4]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/4
[sg9]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/9
[sg20]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/20
[sg21]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/21
[sg22]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/22
[sui2]: https://github.com/SpartanLaboratories/SpartanUI/issues/2
[mb2]: https://github.com/SpartanLaboratories/MagicBot/issues/2
[op54]: https://github.com/SpartanLaboratories/OrganizationPage/issues/54
[op118]: https://github.com/SpartanLaboratories/OrganizationPage/issues/118
