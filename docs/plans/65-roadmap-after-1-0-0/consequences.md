# Issue #65 — Roadmap after 1.0.0 (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#65](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65).
- **Scope:** systems. What the roadmap of [`architecture.md`](architecture.md) changes by being written, in this
  repository and for the organization's libraries, and what it leaves to be done. It builds nothing: what a unit
  publishes or changes belongs to that unit's own documents.
- **Baseline:** `main` at `4236194`; the other repositories at the commits
  [`architecture.md`](architecture.md#23-the-repositories) section 2.3 names.
- **Related:** [`architecture.md`](architecture.md) (section 7 for each repository, section 10 for the units and for
  what waits, section 11 for the risks); the framework's [`consequences.md`](../1-jvm-build-framework/consequences.md),
  whose follow-ups F1 to F10 this roadmap orders.

## 1. Published artifacts

None. The roadmap is two documents: no module, no published file and no version changes. The releases its units imply
are in [`architecture.md`](architecture.md#102-the-releases-the-order-implies) section 10.2, and each belongs to its
unit.

## 2. Blast radius in this repository

- **Documents.** The folder `docs/plans/65-roadmap-after-1-0-0/`, with `architecture.md` and this file. No source, test,
  build script or workflow changes.
- **The README and the CHANGELOG** stay as they are: documents alone change nothing the README describes, and add no
  entry (R-135).
- **The state board.** It records for each system the issue that planned it. This roadmap designs no system, so it
  gives the board none: the multiplatform plugin, the application plugin and the others it names are each designed in a
  unit of their own.
- **The open issues.** None is changed, closed or filed. Each of the twenty open at the baseline has a place in
  [`architecture.md`](architecture.md#101-the-units-in-order) section 10.1 or 10.3.

## 3. Adoption

No repository adopts anything by this document. Each repository's verdict, its place in the order and what its move
needs first are in [`architecture.md`](architecture.md#7-integration-with-existing-systems) section 7. What changes now
is what a repository's state board can say of its build, in the terms of R-151: with the framework at `1.0.0`, a build
on conventions of its own that names no reason reads as delinquent.

| Repository | Its build until it moves | The reason its board names | Where the record stands |
|---|---|---|---|
| KotlinBottools | Moves first: [KotlinBottools#89][kb89] | — | [KotlinBottools#74][kb74], open |
| WebTools | Declined | It waits for units 4 and 7 | [WebTools#116][wt116], open |
| MyGameTools | Declined | It waits for unit 4, for unit 7 unless its move rides a major release that raises its floor to the framework's default, and for WebTools' first move | [MyGameTools#156][mgt156], open |
| GeneralTools | Declined | Its `3.0.0` waits for units 4, 7, 12 and 13 | No issue. Its state board stands on the branch for `3.0.0` alone |
| SpartanGraphics | Declined | It waits for units 4, 7, 11 and 12 | No issue. Its board names the type of its build systems and no adoption state |
| OrganizationPage | Declined | No plugin builds a module of any of its three kinds | [OrganizationPage#54][op54], open |
| MyGameServer, MyGameClient | Declined | The framework builds no application until `application-conventions` has landed | No issue, and no state board |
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

## 4. Downstream consumers

Nothing changes for a consumer by this document. Two things in the order are there for them
([`architecture.md`](architecture.md#24-who-compiles-against-whom) section 2.4):

- **A move keeps the Kotlin a library's consumers need.** `kotlin-consumer-floor` lands before a released library
  moves, so that the move does not raise the Kotlin its consumers compile with.
- **A library with `markers-core` in its API is read by compilers from 2.2.0.** For MyGameTools and for GeneralTools
  that belongs to a major release. MyGameClient, on 2.1.20, and MyGameServer, on 1.9.24, move their compilers before
  they take a newer `gametools`: [MyGameServer#15][mgs15], and an issue MyGameClient does not have yet.

## 5. The organization's rules and documents

This document changes no rule. The rules and documents that change with a unit, and the two issues that are new in
`SpartanLaboratories/.github`, are in [`architecture.md`](architecture.md#710-organization-rules-and-documents) section
7.10.

## 6. Sibling units

None. [#65][i65] has no parent issue and no sub-issue. The roadmap's units are issues of their own, in ten
repositories, and each lands by itself ([`architecture.md`](architecture.md#105-the-route) section 10.5).

## 7. Neighbouring issues

The roadmap changes no issue. It gives each of these a place.

| Repository | Issue | Its place | Section of [`architecture.md`](architecture.md) |
|---|---|---|---|
| This repository | The twenty open at the baseline | A unit with an order, or a reason to wait | 10.1, 10.3 |
| This repository | [#16][i16], [#39][i39], [#56][i56] | Each is closed or kept by a rule that a later unit settles | 10.3 |
| KotlinBottools | [KotlinBottools#89][kb89] | The first move | 7.2 |
| KotlinBottools | [KotlinBottools#79][kb79] | Settled by its move | 7.2 |
| KotlinBottools | [KotlinBottools#17][kb17] | It plans to publish test fixtures, which `test-fixtures` has to cover | 9 |
| KotlinBottools | [KotlinBottools#6][kb6], [#7][kb7], [#8][kb8] | MagicBot's first code waits for them, and `application-conventions` lands before that code | 6 |
| KotlinBottools | [KotlinBottools#9][kb9] | Its adapter for WebTools, the first of the organization's libraries it compiles against | 2.4 |
| KotlinBottools | [KotlinBottools#16][kb16] | It archives KotlinBottools' predecessors, which do not move | 7.9 |
| WebTools | [WebTools#104][wt104], [#122][wt122], part of [#108][wt108] | Settled by its first move | 7.3 |
| WebTools | [WebTools#107][wt107] | The split into core and device-family modules, which its second move attaches to | 7.3 |
| MyGameTools | [MyGameTools#127][mgt127] | Lands before its move | 7.4 |
| MyGameTools | [MyGameTools#147][mgt147], [#153][mgt153], [#157][mgt157] | Settled by its move | 7.4 |
| MyGameTools | [MyGameTools#133][mgt133] | Met by its move, on the test levels | 7.4 |
| MyGameTools | [MyGameTools#79][mgt79] | The first seam to carry the marker, in its `6.0.0` | 2.4 |
| GeneralTools | [GeneralTools#7][gt7] | Its `3.0.0`, the build that moves | 7.5 |
| GeneralTools | [GeneralTools#17][gt17], [#23][gt23], half of [#19][gt19] | Given by [#15][i15], and built twice otherwise | 7.5 |
| GeneralTools | [GeneralTools#21][gt21] | Its split into core and device-family modules, before `3.0.0` | 7.5 |
| GeneralTools | [GeneralTools#40][gt40] | Settled by its move | 7.5 |
| SpartanGraphics | [SpartanGraphics#9][sg9] | Its first release, which its move comes before | 7.6 |
| SpartanUI | [SpartanUI#2][sui2] | Met for its modules by the publishing plugin | 7.8 |
| MyGameServer | [MyGameServer#15][mgs15] | Its compiler, before it takes a newer `gametools` | 7.4, 7.7 |
| MagicBot | [MagicBot#2][mb2] | Its first build, which applies `application-conventions` | 7.7 |
| Five repositories | [#29][i29], [KotlinBottools#74][kb74], [WebTools#116][wt116], [MyGameTools#156][mgt156], [OrganizationPage#54][op54] | The board's record of each build's adoption state | 7 |

## 8. Follow-ups this work leaves

### 8.1 Issues to file

Work with no issue, in the order it lands. This work files none. The unit numbers and slugs are those of
[`architecture.md`](architecture.md#101-the-units-in-order) section 10.1, where each unit's scope stands. A title is a
working title.

| Order | Working title | Repository | Unit | Needs first |
|---|---|---|---|---|
| 1 | The release process recognises a module the publishing plugin publishes | `SpartanLaboratories/.github` | 4, `release-process` | Nothing. It lands before the first library's move, [KotlinBottools#89][kb89] |
| 2 | Conventions for a JVM application | This repository | `application-conventions` | [#46][i46]. It lands before MagicBot's first code, [MagicBot#2][mb2], and has no other place in the order |
| 3 | The Kotlin a library promises its consumers | This repository | 7, `kotlin-consumer-floor` | Nothing |
| 4 | Test fixtures of a published module | This repository | 8, `test-fixtures` | Nothing. It follows KotlinBottools' move, for what that move shows |
| 5 | Move the JVM modules onto the build framework | WebTools | 9, `move-webtools-jvm` | Units 4 and 7 |
| 6 | Move the build onto the build framework | MyGameTools | 10, `move-mygametools` | Unit 4; unit 7, unless the move rides a major release that raises its floor to the framework's default; [MyGameTools#127][mgt127]. It follows WebTools' first move |
| 7 | The Gradle the framework is built and tested on | This repository | 11, `gradle-version` | Nothing. It lands before SpartanGraphics' move |
| 8 | Move the build of `3.0.0` onto the build framework | GeneralTools | 14, `move-generaltools` | Units 4 and 7, [#15][i15] and [#20][i20] |
| 9 | Move the build onto the build framework | SpartanGraphics | 15, `move-spartangraphics` | Units 4, 7 and 11, and [#15][i15] |
| 10 | Move the multiplatform modules onto the build framework | WebTools | 16, `move-webtools-multiplatform` | Units 4, 8 and 9, and [#15][i15] |
| 11 | The root on the framework's conventions | Each moved library, one issue in each | 20, `roots-adopt` | [#17][i17] with [#18][i18] |
| Any time | R-30 says how Gradle plugin and task code logs | `SpartanLaboratories/.github` | `logging-rule` | Nothing |
| Any time | The build framework's card on the organization's page | OrganizationPage | `organization-page-card` | Nothing |
| Any time | The compiler moves to a Kotlin that reads the next `gametools` | MyGameClient | `consumer-compilers` | Nothing. It lands before MyGameClient takes a newer `gametools` |
| Any time | The adoption state of the build on the state board | SpartanGraphics, GeneralTools | No unit | Nothing |
| Any time | A state board | MyGameServer, MyGameClient | No unit | Nothing. R-136 asks every repository for one |

### 8.2 What waits

These wait for evidence, each with the rule that then settles it
([`architecture.md`](architecture.md#103-what-waits-and-for-what) section 10.3). None gets an issue before its rule
says so.

| What | Waits for |
|---|---|
| A published test harness, the unit `published-test-harness` | KotlinBottools' move and WebTools' first move, which show whether both keep tests that start nested builds |
| [#39][i39] and [#56][i56] | The harness's rule |
| [#16][i16] | The design of the library's root, [#17][i17] with [#18][i18] |
| A platform (BOM) module in the publishing plugin, the unit `platform-modules` | A second library that has one |
| The moves of MyGameServer, MyGameClient and OrganizationPage's server | `application-conventions` |
| [#19][i19], and with it the rest of [#37][i37] | A Kotlin release whose ABI validation needs no opt-in |
| Whether a release of the framework builds the markers | The design of [#15][i15] |

## 9. Known gaps

What the roadmap could not establish. What it leaves out on purpose is in
[`architecture.md`](architecture.md#4-non-goals) section 4.

- **No library was built on the framework.** What arrives with each move, and what stays the library's own, was read in
  its build scripts at the commits of section 2.3. A move's own plan may find a change the framework needs that no unit
  names (assumption A7).
- **Maven Central was not asked.** That it serves the five artifacts with every file a library's build asks for rests
  on the record of [#14][i14] and on the two GitHub releases (assumption A1). [#23][i23] is the first build to resolve
  them.
- **MagicBot's first code has no date.** `application-conventions` has a latest time, before [MagicBot#2][mb2] is taken
  up, and no place among the stages. [MagicBot#2][mb2] waits for three open phases of KotlinBottools.
- **Who else compiles against the released libraries is not known.** Section 2.4 names the organization's own
  consumers. A library that keeps the floor it has keeps the others too; one that raises it in a major release may
  leave some behind.
- **[#56][i56], if a harness is published.** The rule of section 10.3 closes it only where no harness is published.
  Otherwise it stays open as it is, and nothing here says when it is taken up.
- **A composite build of two builds on the framework has not been tried** (assumption A9). MagicBot's first build is to
  include KotlinBottools' in that way.
- **The diagram of section 6 was checked by hand.** No renderer has drawn it.
- **Three gaps of the framework's own build have no issue and no unit:** the workflows' action pins, a CI job on
  Windows, and the repository settings set by hand ([`architecture.md`](architecture.md#103-what-waits-and-for-what)
  section 10.3).
- **Board records with no home.** SpartanGraphics and GeneralTools have no issue for the adoption state of their
  builds, and MyGameServer and MyGameClient have no state board (section 3).

## 10. The plan's assumptions

The assumptions of [`architecture.md`](architecture.md#3-assumptions) section 3. No build has tried any of them yet:
each row says what holds at the baseline, or what first shows whether it holds.

| Assumption | Outcome |
|---|---|
| A1: Maven Central serves the five artifacts with every file a library's build asks for | Open until [#23][i23], the first build to resolve them |
| A2: KotlinBottools' skip of its test-fixtures variants works on top of the publishing plugin's publication | Open until KotlinBottools' move, [KotlinBottools#89][kb89] |
| A3: the Kotlin plugin's ABI validation still needs its opt-in in the Kotlin the framework carries | Holds for Kotlin 2.5.0. Open again with each Kotlin release the framework takes |
| A4: Kotlin keeps language version 2.3 usable while a library holds a floor of 2.3 | Holds for Kotlin 2.5.0, which compiles 2.3 without a warning. Open again with each later Kotlin |
| A5: no library has a release date this order has to meet | Holds at the baseline: no open milestone of the repositories read has a date |
| A6: SpartanUI's first code and MagicBot's first code are written after the units they need | Holds at the baseline: neither has code |
| A7: no move needs a change to the framework beyond the units named | Open until each move's own plan |
| A8: [WebTools#107][wt107] does not land before stage 4 | Holds at the baseline: it is open |
| A9: a composite build of two builds on the framework works, also when their pins differ | Open until the design of `application-conventions`, or [MagicBot#2][mb2] |

[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i16]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/16
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i65]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65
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
[mgt79]: https://github.com/SpartanLabsGaming/MyGameTools/issues/79
[mgt127]: https://github.com/SpartanLabsGaming/MyGameTools/issues/127
[mgt133]: https://github.com/SpartanLabsGaming/MyGameTools/issues/133
[mgt147]: https://github.com/SpartanLabsGaming/MyGameTools/issues/147
[mgt153]: https://github.com/SpartanLabsGaming/MyGameTools/issues/153
[mgt156]: https://github.com/SpartanLabsGaming/MyGameTools/issues/156
[mgt157]: https://github.com/SpartanLabsGaming/MyGameTools/issues/157
[mgs15]: https://github.com/SpartanLabsGaming/MyGameServer/issues/15
[gt7]: https://github.com/SpartanLaboratories/GeneralTools/issues/7
[gt17]: https://github.com/SpartanLaboratories/GeneralTools/issues/17
[gt19]: https://github.com/SpartanLaboratories/GeneralTools/issues/19
[gt21]: https://github.com/SpartanLaboratories/GeneralTools/issues/21
[gt23]: https://github.com/SpartanLaboratories/GeneralTools/issues/23
[gt40]: https://github.com/SpartanLaboratories/GeneralTools/issues/40
[sg9]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/9
[sui2]: https://github.com/SpartanLaboratories/SpartanUI/issues/2
[mb2]: https://github.com/SpartanLaboratories/MagicBot/issues/2
[op54]: https://github.com/SpartanLaboratories/OrganizationPage/issues/54
