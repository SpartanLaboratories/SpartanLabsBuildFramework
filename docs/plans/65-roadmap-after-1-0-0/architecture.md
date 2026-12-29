# Systems design: the roadmap after 1.0.0

Covers: [SpartanLaboratories/SpartanLabsBuildFramework#65](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65),
"Roadmap after 1.0.0".

This document orders the work that follows the framework's first release: the open issues of this repository, the
move of each of the organization's libraries onto the framework, and the move of this repository's own modules onto the
framework's releases, as one roadmap. It designs no unit: each unit has, or gets, an issue of its own, and its design or
plan is written there. The units with no issue at the baseline go by their slug and their number in section 10.1:
`plugin-and-catalog-modules` (5a), `self-publication` (5b), `markers-on-a-release` (13a) and `roots-adopt` (20).

Status: systems design — implementation plans to follow.

Related: the framework's design, [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md),
whose section 4 (the follow-ups F1 to F10) and section 8 (each library's build logic, file by file) this roadmap
continues; what that work left, in
[`../1-jvm-build-framework/consequences.md`](../1-jvm-build-framework/consequences.md) and in each unit's
`consequences.md` beside it; its research index,
[`../1-jvm-build-framework/research/README.md`](../1-jvm-build-framework/research/README.md); the findings on this
repository's build on its own releases, [`research/README.md`][f-index]; the roadmap of the game client's split,
[its `architecture.md`][sg-roadmap] ([SpartanGraphics#22][sg22]), which shares nine issues with this one (section 2);
and the [README](../../../README.md), which says how a library applies the framework. A path below that is no link and
starts with a number or with `research/`, such as `8-publishing-plugin/consequences.md`, is under
`../1-jvm-build-framework/`; this roadmap's own findings are always given as links. A path in another repository is
given from that repository's root, in the paragraph or row that names the repository.

## 1. Requirements

One ordered roadmap over three bodies of work:

- **The open issues of this repository**, twenty-six at the baseline: for each, what it depends on, what it belongs
  with, when it lands and why, or that it waits or can be closed.
- **The move of each library onto the framework `1.0.0`**: for each repository of the organizations SpartanLaboratories
  and SpartanLabsGaming, whether it is a candidate; for each candidate, its place in the order, what it needs from the
  framework first, and the risks of its move.
- **This repository's own build on the framework's releases.** The framework uses itself as far as it can: each module
  of this repository is built, checked and published by the framework's latest release, as a library's module is,
  wherever a release can do it. For each convention of this repository's own build logic: whether a release can take it
  over, what the framework needs first, what that gains and costs, and what stays for the build to start from and to
  fall back on.

The three are one order: what the libraries and this repository's own modules need decides which framework issues come
first.

**What the order holds to:**

- **A move drops no consumer.** A library keeps through its move the Kotlin its consumers need today, and raises it
  only in a major release of its own. The value of that floor is the library's: one at 2.2 today holds it under
  Kotlin's deprecation warning, or moves to 2.3 in such a release (section 2.4).
- **One Gradle.** The framework is built and tested on one Gradle version, which it moves forward on purpose, and a
  library's wrapper is that version at its move.
- **The next application writes no conventions of its own.** The framework has conventions for a JVM application
  before MagicBot's first code. Until then an application's build stays as it is.
- **This repository takes each release first, and builds when none works.** A build can use only what is already
  published, so a capability reaches this repository's own modules one release after the framework gains it. The
  release that builds this repository is named in one place and moved on purpose. What this repository keeps of its
  own build logic can still build it, and publish a fix, when a release is at fault.

**Acceptance criteria:**

1. Every issue open at the baseline has a place: a unit with an order, or a named reason to wait or to be closed.
2. Every public repository of the two organizations has a verdict.
3. Every statement about a build names the file it was read in, at the commit section 2.3 gives, and every statement
   about an issue names the issue.
4. Work that has no issue is named as new, with the repository its issue belongs in.
5. No choice of scope, of order or of a tier is left open. A choice that waits for evidence stands in section 10.3,
   with what it waits for and the rule that then settles it.
6. The document changes no code and files no issue.
7. Every convention of this repository's build logic, its build code, the root script and the settings has a verdict:
   the unit that puts it on a release, or the reason it stays (section 7.1).
8. Every need between two units says how it is met: by the other unit's landing, or only by a published version of a
   named artifact (section 10.1).

## 2. Current state

Baseline: this repository at `988ddea`, with its issue list as read on 2026-12-25. Each other repository was read at the
commit section 2.3 gives, and its issue list on 2026-12-24; the issues filed there since for units of this roadmap were
read on 2026-12-25.

**A second roadmap shares nine issues with this one.** [The roadmap of the game client's split][sg-roadmap]
([SpartanGraphics#22][sg22]) orders SpartanGraphics, SpartanUI and the game client, and holds [.github#36][gh36],
[#57][i57], [#68][i68], [#20][i20], [#70][i70], [#15][i15], [SpartanGraphics#20][sg20], [MyGameClient#9][mgc9] and
[MyGameServer#15][mgs15] as units of its own. A shared issue is worked once, and its closing frees what waits for it
in both. That roadmap puts no order of its own on a shared issue, and reaches units 7, 12 and 13 early: here unit 7
waits for nothing, unit 12 comes after unit 7 alone, and unit 13 after unit 3 alone (section 10.1). Four things it
settles are part of this design: GeneralTools `3.0.0` is released from a build on the framework (section 7.5);
SpartanGraphics moves before its basic types, and not only before its first release (section 7.6); MyGameTools takes
`markers-core` in `6.0.0`, its release on GeneralTools 3, apart from its build's move (section 7.4); and MyGameClient's
compiler and wrapper move after unit 11 (section 10.1). It counts seven releases a month for each Maven Central
namespace, the framework's among them.

### 2.1 The framework at 1.0.0

- **Released.** Both version lines are at `1.0.0` (`gradle.properties:6`, `:10`), tagged `1.0.0` and
  `markers-core-1.0.0`, each with a GitHub release of 2026-12-24. The record of [#14][i14] names the five artifacts on
  Maven Central: `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`.
- **What it builds.** Kotlin/JVM library modules. The publishing plugin refuses a Kotlin Multiplatform module, a Gradle
  plugin module, a version catalog and a platform
  (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/SupportedModule.kt:13-14`, `README.md:471-473`).
- **What a moving library meets**, unless it sets otherwise: Kotlin 2.5.0, Dokka 2.3.1, detekt 2.0.0-alpha.7, the
  binary-compatibility validator 0.18.2 and the Maven publish plugin 0.37.0 (`gradle/libs.versions.toml:6-10`); a Java
  floor of 11, a JDK 21 toolchain and Kotlin language version 2.5 (`README.md:195-197`); explicit API mode; an API dump
  that `check` compares; detekt on `check`; an API reference that fails on a warning; the five published-output checks;
  and the seven named test sets.
- **What stays as it is through `1.x`.** The plugin ids, the settings and their defaults, the task names, the place of
  the API dump, the release-tag property, the coordinates and the catalog's alias names (`README.md:157-167`). A changed
  default is a major release, so the default Kotlin language version stays 2.5 through `1.x`
  ([the framework's design](../1-jvm-build-framework/architecture.md#9-extension-and-stability), section 9).
- **The standard library.** `kotlinLanguageVersion` and `kotlinApiVersion` set the compiler (`README.md:197-198`,
  `:242-243`). No source of the three plugin modules names the Kotlin standard library, so a library publishes the one
  the Kotlin plugin adds, 2.5.0.
- **Gradle.** The framework is built and tested on Gradle 9.7.1 alone. Later releases of Gradle 9 are expected to work,
  and an older Gradle is not tested (`README.md:149-151`). The Kotlin plugin 2.5.0 documents Gradle 8.14 to 9.8.1
  (`research/plugin-implementation-and-compatibility.md:271-272`).
- **What a library still writes by hand.** Its settings block; its root script, with the `apply false` lines, the API
  reference over the modules and the theme lines (`README.md:82-116`); and an umbrella module's folded jars
  (`README.md:394-396`).
- **This repository's own build.** The included build `build-logic` holds eight conventions, which build, check and
  publish every module (`CONTRIBUTING.md:138-147`), and nothing here takes the released artifacts as Maven Central
  serves them ([#23][i23]). `1.0.0` was published by `build-logic`'s publication convention, which runs none of the
  publishing plugin's checks (`14-first-release/consequences.md:185`). Trial builds outside the checkout show how far a
  release can take this over: `1.0.0` builds the two test modules, and a release whose publishing plugin takes a Gradle
  plugin module and a version catalog publishes the framework's four modules as files identical to those of
  `build-logic` ([findings][f-own], sections 1 and 2). Nothing was uploaded, and no such build has run on this
  repository's CI.
- **CI.** Each job of `ci.yml` that runs Gradle first installs an init script, so its builds and their nested builds
  ask Google's mirror of Maven Central before Maven Central, which throttles the addresses hosted runners share
  ([#46][i46], landed; `CONTRIBUTING.md:76-82`). The mirror holds `1.0.0` ([findings][f-own], section 1). The workflow
  that builds the project site does not install the script ([#74][i74]).

### 2.2 The open issues of this repository

| Issue | What it asks for | Kind | What it waits for, by its own text |
|---|---|---|---|
| [#15][i15] | A plugin for Kotlin Multiplatform modules, their publication, and the base plugin's target seam out of the Experimental tier | A new published plugin | Nothing, since `1.0.0` |
| [#16][i16] | An umbrella module that bundles the plugins | A new published module | More plugins than the three |
| [#17][i17] | Conventions for the root of a multi-module library: the API reference over the modules and its theme, the `apply false` lines, `verifyDocsAggregate`, the toolchain resolver, an umbrella module's construction | New published conventions | Nothing |
| [#18][i18] | A settings plugin, which saves a library the catalog block and the `apply false` lines | A new published plugin | Nothing |
| [#19][i19] | The Kotlin plugin's own ABI validation in place of the validator | A carried tool | A Kotlin release whose ABI validation needs no opt-in |
| [#20][i20] | JavaScript and Wasm targets for `markers-core` | The markers line | Nothing |
| [#21][i21] | The values a library's modules share, stated once | New settings | Nothing |
| [#22][i22] | The organization's Dokka theme shipped with the framework | New published files | Nothing |
| [#23][i23] | `test-harness` and `acceptance-tests` built by the latest release, and a Dependabot file that moves that pin | This build | Nothing, since `1.0.0` |
| [#26][i26] | `ProjectWorkspace.create` and `BuildLogicSource.copyInto` throw on an invalid path where they promise a failed result | A fix to the unpublished harness | — |
| [#27][i27] | `ProjectWorkspace.close()` hides an `Error` | A fix to the unpublished harness | — |
| [#29][i29] | The system type and the adoption state of eleven entries of the state board | Boards | — |
| [#35][i35] | A smoke test of the plugin's behaviour in the gating sets of `build-base` and `build-jvm-library` | Tests | — |
| [#37][i37] | With isolated projects, the JVM library plugin fails in a root project that has a project below it | A limit of a published plugin | [#19][i19] ends it; until then the limit is stated, or the plugin fails early with a clear message |
| [#38][i38] | The in-memory project helper is tested in `build-base`, because the harness's test JVMs bind logback | Tests | — |
| [#39][i39] | Whether this build's publication convention gives a plain Kotlin/JVM module a publication | This build; a design question | A module of that kind, which this build does not have |
| [#56][i56] | The publication convention gives a plugin module without Kotlin a javadoc jar from a task it never registers | This build; latent | A module of that kind, which this build does not have. **Closed** by [#79][i79] |
| [#57][i57] | This build does not refuse a release of one module beside an upload of another | This build | — |
| [#63][i63] | The umbrella-jar check passes a module name that matches no folder | A fix to a published check | — |
| [#67][i67] | A plugin for a JVM application: the base plugin, Kotlin/JVM, the test sets and the Java floor, without explicit API mode or the API dump | A new published plugin | Nothing; it lands before MagicBot's first code |
| [#68][i68] | A setting for the Kotlin a library promises its consumers: the standard library it publishes follows it, and a published-output check holds it | New settings and a check | Nothing |
| [#69][i69] | Settings for a published module's test fixtures: kept out of the publication with a sixth check, or published as a variant on purpose | New settings and a check | KotlinBottools' move, for what it shows |
| [#70][i70] | The one Gradle the framework is built and tested on moves to SpartanGraphics' or past it | The tested Gradle | Nothing |
| [#71][i71] | The Java floor's check for a module that is not published, and what a module that holds only tests takes | A check of a published plugin, for more kinds of module | — |
| [#73][i73] | `verifyJavaFloor` leaves out versioned classes that a runtime of the floor's own Java release loads | A fix to a published check | — |
| [#74][i74] | The workflow that builds the project site resolves from Maven Central alone, so its answer 429 can fail a deploy of the site | CI | — |

### 2.3 The repositories

The public repositories of the two organizations, as GitHub listed them on 2026-12-24. Where a local checkout was behind
its default branch, the commits between change only files under `docs/`, so the build files read are the default
branch's.

| Repository | What it is | Gradle | Kotlin | Its own conventions | What it publishes | Read at |
|---|---|---|---|---|---|---|
| KotlinBottools | A library of six JVM modules, one of them an umbrella | 9.7.1 | 2.5.0-RC | `build-logic`: detekt 2.0.0-alpha.6, the validator 0.18.2, the Maven publish plugin 0.37.0, the output checks the framework took over, and a check that no test fixtures are published | Nothing yet: `1.0.0-SNAPSHOT` | `8224a77` |
| WebTools | A library of three JVM modules and two multiplatform modules, with two unpublished compile checks | 9.7.1 | 2.2.0 | `build-logic`: the Maven publish plugin 0.36.0, the validator on the multiplatform modules, no detekt, a Java floor of 11 with its check | Each module at its own version: `webtools-udp` 2.0.1a; `webtools-scraping`, `webtools-browser` and `webtools-http` 1.0.0a; `webtools-feeds` 1.0.0 | `7a580e4` |
| MyGameTools | A library of four JVM modules, one of them an umbrella | 9.7.1 | 2.2.0 | `build-logic`: the Maven publish plugin 0.36.0, no validator, no detekt, a JDK 23 toolchain with no Java floor, five test levels | `io.github.spartanlabsgaming:gametools`, `gametools-core` and `gametools-net`, 5.1.0 (`CHANGELOG.md:7-10`); `gametools-world` is new and in no release yet | `2c3a718` |
| GeneralTools, `master` | A library of one JVM module | 9.0.0 | 2.2.0 | None: one script | `GeneralTools` 2.2.0 | `c196d1a` |
| GeneralTools, branch `feat/issue-7-kotlin-multiplatform` | The same library as a multiplatform module with JVM, JavaScript and Wasm targets, for its `3.0.0` | 9.0.0 | 2.4.21, with a floor of 2.2.0 | `build-logic`: the Kotlin plugin's own ABI validation, the Maven publish plugin 0.37.0 | Nothing yet | `56d93e9` |
| SpartanGraphics | A library: `graphics-core` (multiplatform, JVM and JavaScript), `graphics-desktop` (JVM), `graphics-bom` (a platform) | 9.9.4 | 2.4.21, with a floor of 2.2.0 | `build-logic`: the Kotlin plugin's own ABI validation, the Maven publish plugin 0.37.0, a coverage check of the BOM | Nothing yet: `0.1.0-SNAPSHOT` | `54c1f62` |
| MyGameServer | An application of one module, with `kotlin-dsl` applied | 9.7.1 | 1.9.24 | None | `io.github.spartanlabsgaming:MyGameServer` 2.0.0 | `ac3135e` |
| MyGameClient | An application of one module | 9.0.0 | 2.1.20 | None | Nothing | `02974ac` |
| OrganizationPage | A web application: a multiplatform module, a Ktor server and a Kotlin/JS front end | 9.8.0 | 2.4.20 | None: Dokka is set up in the root script | Nothing to Maven Central | `992b3a6` |
| SpartanUI | A planned multiplatform library on SpartanGraphics; documents only | — | — | — | — | `a461d4e` |
| MagicBot | A planned application on `bottools`; no code yet | — | — | — | — | `9cdcc59` |
| GKB, GKB2, BotTools | KotlinBottools' predecessors | 7.5.1, 7.5.1, 7.4.2 | — | — | Nothing | `d31a8eb`, `2c38481`, `6b4499f` |
| RivenFell, `.dashboards`, `.scripts`, `.github` of each organization, and the organization's repository of tool configuration | Documents, policies, boards and configuration | No JVM build | — | — | — | — |

Where each fact stands: the Gradle version in each `gradle/wrapper/gradle-wrapper.properties`; the Kotlin version in
`settings.gradle.kts` (KotlinBottools `:6-7`, WebTools `:10-11`, MyGameTools `:14-15`), in `gradle/libs.versions.toml`
(GeneralTools' branch `:12`, SpartanGraphics `:6`, OrganizationPage `:2`) or in `build.gradle.kts` (GeneralTools'
`master` `:8`, MyGameServer `:2`, MyGameClient `:2`); the published versions in each module's script.

### 2.4 Who compiles against whom

| Consumer | Its Kotlin compiler | What it compiles against |
|---|---|---|
| MyGameTools | 2.2.0 | `GeneralTools` 2.2.0, as `api` of every module (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:18`); `WebTools` 2.0.0c, the single artifact WebTools published before it had modules, in `gametools-net` (`gametools-net/build.gradle.kts:9`) |
| MyGameServer | 1.9.24 | `gametools` 5.0.0 (`build.gradle.kts:17`) |
| MyGameClient | 2.1.20 | `gametools` 5.0.0, as `api` (`build.gradle.kts:38`) |
| KotlinBottools | 2.5.0-RC | None of the organization's libraries yet. Its adapter for WebTools is [KotlinBottools#9][kb9], open, and MagicBot is to build on it |
| WebTools, GeneralTools, SpartanGraphics | — | None of the organization's libraries |

What a consumer's compiler has to do with a library's build
(`research/markers-multiplatform-publication.md:310-316`, `research/README.md:843-853`):

- The Kotlin metadata in a library's classes is at the library's language version, and a consumer reads it with a
  compiler from the language version before it onwards.
- The standard library a library publishes reaches its consumers' builds, and a consumer's compiler has to read that
  too.
- Kotlin 2.5.0 compiles at language versions 2.2 to 2.5, and warns that 2.2 is deprecated.

| A library compiled at language version | Read by compilers from | Which of the consumers above can take it |
|---|---|---|
| 2.5, the framework's default | 2.4 | KotlinBottools |
| 2.3, the lowest that Kotlin 2.5.0 compiles without a warning | 2.2 | KotlinBottools, MyGameTools |
| 2.2, deprecated in Kotlin 2.5.0 | 2.1 | KotlinBottools, MyGameTools, MyGameClient |

MyGameServer's compiler, 1.9.24, is older than all three rows ask for. In each row the standard library the library
publishes has to follow the language version: one published at 2.5.0 is unreadable to a 2.2.0 compiler whatever the
language version (`research/README.md:848-849`).

**The marker sets a floor of its own.** `markers-core` stands in the second row: it is compiled at language version 2.3
and depends on the standard library 2.3.0, so compilers from 2.2.0 read it, and a library names it as `api`, because
the annotation stands on the library's public API (`README.md:518-524`, `:534-535`). A library with the marker in its
API is therefore read by no compiler before 2.2.0, whatever floor it holds itself. Of the consumers above that leaves
MyGameClient behind, at 2.1.20.

**No release holds a library's own copy of the marker.** KotlinBottools has no release. MyGameTools added its copy
after `v5.1.0`, its latest release, and lists it under `[Unreleased]` (its `CHANGELOG.md:101-108`); nothing but the
copy's own test carries it. Its `6.0.0`, the release on GeneralTools 3, replaces the copy with `markers-core`, and no
`5.x` release comes before it ([MyGameTools#165][mgt165]), so the copy reaches no release. The first seam to take the
marker is [MyGameTools#79][mgt79]. GeneralTools' copy stands on the branch for `3.0.0` alone: `master` and the release
`2.2.0` hold none.

### 2.5 What the libraries' builds hold that the framework does not

| What | Where it exists today | In the framework at `1.0.0` | On this roadmap |
|---|---|---|---|
| A Kotlin floor for consumers: the language and API version, and the standard library pinned to match | The markers' convention here (`build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts:31`, `gradle/build.versions.toml:11`); GeneralTools' branch (`gradle/libs.versions.toml:13-17`, `:33`); SpartanGraphics (`gradle/libs.versions.toml:7`, `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Floor.kt:55-58`, `build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts:34-35`) | The two version settings; nothing for the standard library | [#68][i68], `kotlin-consumer-floor` |
| Test fixtures kept out of a publication, with a check | KotlinBottools (`bottools-core/build.gradle.kts:3`, `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:70-73`, `:122-132`) | Nothing | [#69][i69], `test-fixtures` |
| Test fixtures published as a variant, on purpose | WebTools' `webtools-http` (`webtools-http/build.gradle.kts:73-101`) | Nothing | [#69][i69], `test-fixtures` |
| Conventions for a multiplatform module | WebTools (`webtools.kotlin-multiplatform-library.gradle.kts`), GeneralTools' branch (`generaltools.kotlin-multiplatform-library.gradle.kts`), SpartanGraphics (`spartangraphics.kmp-library.gradle.kts`), and the markers' convention here | The publishing plugin refuses the module | [#15][i15] |
| A compile check of shared code, for a multiplatform module whose only target is the JVM: an unpublished module beside it compiles its shared sources for JavaScript | WebTools, for two modules (`build-logic/src/main/kotlin/webtools.kotlin-common-check.gradle.kts:1-4`); the markers here (`build-logic/src/main/kotlin/buildframework.common-check.gradle.kts:11-13`) | Nothing | [#15][i15], which carries the check (section 7.3) |
| The Kotlin plugin's own ABI validation | GeneralTools' branch (`generaltools.kotlin-multiplatform-library.gradle.kts:69`), SpartanGraphics (`build-logic/src/main/kotlin/com/spartanlabs/graphics/build/PublicApi.kt:18-29`) | The binary-compatibility validator | [#19][i19], and the tool [#15][i15] builds on |
| One API reference over the modules, with a check of it | KotlinBottools (`build.gradle.kts:24`, `:45-62`), WebTools, MyGameTools and SpartanGraphics, each by hand | The root block of the README | [#17][i17] |
| A platform (BOM) module, with a coverage check | SpartanGraphics (`graphics-bom/build.gradle.kts`, `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/VerifyBomCoverage.kt`) | The publishing plugin refuses the module | It stays SpartanGraphics' own; `platform-modules` once a second library has one (section 10.3) |
| A Gradle plugin module and a version catalog, built and published | This repository alone (`build-logic/src/main/kotlin/buildframework.plugin-module.gradle.kts`, `buildframework.publication.gradle.kts:53-60`). No other repository of the organization publishes either ([findings][f-pub], section 4) | The publishing plugin refuses both | New: `plugin-and-catalog-modules`, then `self-publication` (section 7.1) |
| An application's build | MyGameServer, MyGameClient, OrganizationPage's server; MagicBot when its code arrives | Nothing | [#67][i67], `application-conventions` |
| A harness for tests that start a nested build | KotlinBottools and WebTools, each a copy under `build-logic/src/test/`; this repository's `test-harness`, ported from both and unpublished | Not published | `published-test-harness`, if the first two moves leave such tests with both libraries (section 10.3) |

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| A1 | Maven Central serves the five artifacts with every file a build asks for: the plugin markers, the catalog's `.toml`, the module metadata. The record of [#14][i14] names each artifact as released. Trial builds resolved the three plugins and the catalog from there, and the files' checksums are the ones Maven Central states ([findings][f-own], section 1 and claim 1). No build has resolved `markers-core` from Maven Central yet. | For the plugins and the catalog, [#23][i23] meets a fault first, in this repository, and a fix release comes before any library's move. For `markers-core`, KotlinBottools' move is the first build to resolve it, and a fix release of the markers line comes before that move is done. |
| A2 | KotlinBottools' skip of its test-fixtures variants works on top of the publishing plugin's own publication, as [KotlinBottools#89][kb89] expects. Nothing has tried the two together. | `test-fixtures` moves ahead of KotlinBottools' move, or that move keeps KotlinBottools' own publishing convention until then. |
| A3 | The Kotlin plugin's ABI validation still needs its opt-in in the Kotlin release the framework carries, as it does in 2.5.0. | [#19][i19] stops waiting and moves ahead of [#15][i15], which then builds on it. |
| A4 | Kotlin keeps language version 2.3 usable for as long as a library holds a floor of 2.3. | A floor of 2.3 rises with the Kotlin release that drops it, in a major release of each library that promised it. The markers line makes the same assumption (`11-markers/consequences.md:278`). |
| A5 | No library has a release date this order has to meet. | The stage that library sits in moves, and what depends on it moves with it. GeneralTools `3.0.0` is released from a build on the framework (section 7.5), so a date for it brings units 7, 12 and 13 forward and leaves `3.0.0` off conventions of its own (section 9). |
| A6 | SpartanUI's first code and MagicBot's first code are written after the units they need: [#15][i15] for SpartanUI, `application-conventions` for MagicBot, whose first code is [MagicBot#2][mb2]. | Each writes conventions of its own first, as SpartanGraphics did, and moves later at a higher cost. |
| A7 | No move needs a change to the framework beyond the units named here. Each library was read at the level of its build scripts; none was tried on the framework. | The move's own plan names the change, and it becomes a unit: before the move if it blocks it, after it if the library can carry the difference. |
| A8 | [WebTools#107][wt107], the split of WebTools' multiplatform modules into core and device-family modules, does not land before stage 4. | WebTools moves once, whole, after unit 12 and together with the split, and MyGameTools moves second (section 9). |
| A9 | A composite build of two builds that both apply the framework works, also when their pins differ. MagicBot is to include KotlinBottools' build in that way ([MagicBot#2][mb2]), and nothing has tried it. | The two builds keep one pin, and `application-conventions` states the limit. |
| A10 | Maven Central takes what the released publishing plugin uploads for a Gradle plugin module and a version catalog as it took the files of `1.0.0`. The trial's files are identical to those `build-logic` publishes, and the plugins' jars and sources jars to what Maven Central serves ([findings][f-own], section 2). No upload has been made through the plugin. | The first release after `self-publication` (5b) fails Maven Central's validation, which publishes nothing and leaves the version free. The module's script sets what is missing, or the modules go back onto `build-logic`'s convention (section 7.1). |
| A11 | A release of the framework builds this repository on the next version of each tool it carries and on the next Gradle. The root script names the Kotlin plugin and Dokka at this repository's own versions, and a build has one copy of each, the newer (`build.gradle.kts:10-11`, `README.md:143-145`). No build has run a release on a newer Gradle or Kotlin plugin than it was built against. | The move takes two steps: a release that runs on the newer tool or Gradle is made on the older one, then the tool's version or the wrapper moves together with the version of the release that builds this repository. |
| A12 | Dependabot keeps moving the version of a catalog that a settings script imports. It parses such a line, and its own pull requests moved one in two other projects in December 2026 ([findings][f-own], section 5). It has not run on this repository. | The version is moved by hand with each release, in the same one line. |
| A13 | The multiplatform plugin of unit 12 holds `markers-core` to what its line promises, with no change to what it publishes: Java 11 classes, language version 2.3, the standard library 2.3.0 as `api`, and a root POM that plain Maven reads (`CONTRIBUTING.md:142`, `:147`, `:222-224`). | `markers-on-a-release` (13a) waits for a release that does. Raising a floor of the markers to fit the plugin is a major release of the markers line, which that unit does not make. |

## 4. Non-goals

- **No unit's design.** Setting names, task names, file lists and tests belong to each unit's own design or plan.
- **No dates and no version numbers.** R-150 gives each release its number from what it changes. Section 10.2 says only
  which kind of release a unit rides.
- **No library's own roadmap.** KotlinBottools' phases, GeneralTools `3.0.0`, SpartanGraphics' steps to its first
  release and MyGameTools' next major release are named only where a move attaches to them.
- **Module kinds no build of the organization has.** The Android and web device-family modules R-133 names
  (`-android`, `-web`). No unit here builds for them.
- **A plugin of the framework for Gradle plugin modules or for version catalogs.** This repository has both kinds, and
  the publishing plugin publishes them from `plugin-and-catalog-modules` (5a) on, with no plugin id of their own. A
  Gradle plugin module without Kotlin stays refused, and so is one that applies `com.gradle.plugin-publish`, each with
  an error that says why: no build of the organization has either ([findings][f-pub], sections 1 and 4).
- **`build-logic` built by a release.** It is the part of this build that needs no release, and the way back when none
  works (section 7.1).
- **The carried tools' routine moves.** A new Kotlin, Dokka, detekt or Maven publish plugin is a release of the
  framework each time, not a unit of this roadmap. Section 11 says what such a release means for the libraries.
- **GeneralTools' `master`.** The one-module build of its `2.x` line does not move. The library moves with `3.0.0`.
- **A tested range of Gradle versions.** The framework names one version.
- **A platform (BOM) module in the framework**, while one library has one.
- **An application's publication.** `application-conventions` builds and tests an application. Whether MyGameServer
  goes on publishing to Maven Central belongs to its own move.
- **Left for later, by name:** section 10.3.

## 5. System inventory

The systems of this design are streams of work. Each has one responsibility, and each unit of section 10 belongs to
one.

| Stream | Responsibility | Units | Does not own |
|---|---|---|---|
| Ground | This repository's CI and its releases carry every later unit | [#46][i46], landed; [#57][i57]; [#74][i74] | What the plugins give a library |
| Self-use | This repository's modules are built, checked and published by the framework's latest release | [#23][i23]; new: `plugin-and-catalog-modules`, `self-publication`, `markers-on-a-release`; this repository's part of `roots-adopt`; the ends of [#39][i39] and [#56][i56] | `build-logic`'s own build, and how this repository's tests start nested builds |
| Published fixes | A defect in what is already published is fixed in the `1.0` line | [#63][i63], [#73][i73], and the half of [#37][i37] that does not wait | New settings |
| Test hygiene | The framework's own tests fail where they should and sit where they belong | [#26][i26] with [#27][i27]; [#38][i38] with [#35][i35] | Anything published |
| Boards | The state board says what each system is and where it stands | [#29][i29] | — |
| The consumer contract | What a library promises those who compile against it beyond its API: the Kotlin they need, and whether its test support ships | [#68][i68], [#69][i69] | The Java floor, which exists |
| Multiplatform | A multiplatform module builds and publishes through the framework | [#15][i15], [#20][i20], [#70][i70] | Android and web device families |
| The library level | What a library states once for all its modules: its settings file, its root script, the values its modules share, its theme | [#22][i22], [#21][i21], [#17][i17] with [#18][i18]; [#16][i16] | A module's own conventions |
| Applications | A JVM application builds and is tested on the framework's conventions, and a module that is not published is held to its Java floor | [#67][i67], [#71][i71] | An application's publication; explicit API mode and the API dump, which are a library's |
| Carried tools | The tool behind a Stable Core name changes and the name stays | [#19][i19] | Routine version moves |
| The moves | Each library builds on the framework, and its own conventions go | One or two units for each library: section 7 | The framework's code |
| Organization rules | The rules and the release process say what the builds now do | In `SpartanLaboratories/.github`: [.github#36][gh36], [.github#37][gh37]; the edits that ride a unit: section 7.10 | — |

**Why these issues belong together:**

- [#26][i26] and [#27][i27] change how one class of the harness reports a failure.
- [#38][i38] and [#35][i35] are both tests on the in-memory project.
- [#63][i63], [#73][i73] and the interim half of [#37][i37] are the open defects in published code, and make one fix
  release.
- [#17][i17] and [#18][i18] are one design. Both name the `apply false` lines, and the toolchain resolver that
  [#17][i17] lists is a settings plugin, which only a library's settings can apply.
- [#39][i39] and [#56][i56] are about branches of one convention, `buildframework.publication`, for kinds of module
  this build does not have. Self-use ends both (section 10.3).
- [#15][i15] holds three things that cannot land apart: the plugin, the publishing plugin's support for the module kind,
  and the target seam's graduation.
- [#23][i23], `self-publication` and `markers-on-a-release` are one move in three steps, each as early as a release can
  take it: the two test modules at `1.0.0`, the framework's four modules at the release that holds
  `plugin-and-catalog-modules`, and the markers at the release that holds [#15][i15].
- `plugin-and-catalog-modules` and `self-publication` are two units because a build uses only what is published: the
  release that first holds the two kinds is built without them.
- [#67][i67] and [#71][i71] both say what a module that is not published is held to.

## 6. Interactions

A solid arrow reads "has to land before". A thick arrow reads "has to be released before": the later unit builds with a
version of what the earlier one publishes, as Maven Central serves it. A dotted arrow reads "lands before, for what it
shows or saves". A dotted line with no arrow joins two units that are designed with each other in view. An arrow into
the box of the moves holds for each move in it. MagicBot's first code is no unit: it is the event
`application-conventions` is released before. Unit 1 has landed and stands in no arrow.

```mermaid
flowchart TD
  subgraph ground["Stage 1: ground"]
    F23["#23 test modules built by the latest release"]
    F57["#57 release guard of this build"]
    RP[".github#36 release process"]
    FIX["#63, #73 and #37: first fix release"]
    PCM["5a plugin-and-catalog-modules, new: two more kinds of module to publish"]
    SELF["5b self-publication, new: the framework's modules on a release"]
  end

  subgraph contract["Stage 3: the consumer contract"]
    FLOOR["#68 Kotlin consumer floor"]
    FIXT["#69 test fixtures"]
  end

  subgraph multi["Stage 5: multiplatform"]
    GRADLE["#70 Gradle version"]
    F15["#15 multiplatform library plugin"]
    F20["#20 markers for JavaScript and Wasm"]
    MARK["13a markers-on-a-release, new: the markers on a release"]
  end

  subgraph level["Stage 6: the library level"]
    F22["#22 theme"]
    F21["#21 shared values"]
    ROOT["#17 with #18: root and settings"]
    F16["#16 umbrella of the plugins"]
    ADOPT["20 roots-adopt, new: the root of each library and of this repository"]
  end

  subgraph moves["The moves"]
    KB["KotlinBottools"]
    WTJ["WebTools: JVM modules"]
    MGT["MyGameTools"]
    GT["GeneralTools 3.0.0"]
    SG["SpartanGraphics"]
    WTM["WebTools: multiplatform modules"]
  end

  F19["#19 Kotlin's own ABI validation, waits for Kotlin"]
  APP["#67 application conventions"]
  F71["#71 Java floor of an unpublished module"]
  MB(["MagicBot: first code, no unit"])

  F57 -.-> FIX
  F57 -.-> PCM
  F57 -.-> F20
  F23 --> SELF
  RP --> SELF
  PCM ==> SELF
  F23 -.-> KB
  FIX -.-> KB
  RP --> moves
  KB -.-> FIXT
  KB -.-> F21
  KB -.-> ROOT
  SELF -.-> F21
  FLOOR -.-> F15
  FLOOR ==> WTJ
  FLOOR ==> MGT
  FLOOR ==> GT
  FLOOR ==> SG
  WTJ -.-> MGT
  F15 ==> GT
  F15 ==> SG
  F15 ==> WTM
  F20 ==> GT
  GRADLE --> SG
  FIXT ==> WTM
  WTJ --> WTM
  FLOOR ==> MARK
  F15 ==> MARK
  F20 --> MARK
  SELF -.-> MARK
  F15 -.-> ROOT
  F22 -.-> ROOT
  F21 -.-> ROOT
  ROOT -.-> F16
  ROOT ==> ADOPT
  PCM -.- F15
  GRADLE -.- SELF
  F15 -.- F19
  APP -.- F15
  F71 -.- APP
  F71 -.- F15
  APP ==> MB
```

What the arrows rest on:

- **This repository meets its release before a library does.** [#23][i23] applies the plugins through the catalog and
  Maven Central, as the README tells a library to. A fault there is found in two unpublished modules, not in a
  library's move and not in a module this repository publishes.
- **[#23][i23] changes what builds the harness, so [#38][i38] follows it.** Both change the script of `test-harness` and
  its test tasks, which the released plugin registers from then on, so the test JVM [#38][i38] adds is set up once.
  The in-memory project tests pass with logback on their class path, where the plugin puts it (`README.md:215-217`).
  What keeps them out of the harness is its own binding of slf4j to logback
  (`test-harness/build.gradle.kts:58-66`), so [#38][i38] asks the framework for no setting ([findings][f-own], section
  2).
- **The release guard before the next release.** The two version lines moved together once. The first fix release and
  the release of `plugin-and-catalog-modules` (5a) move the framework line and leave `markers-core` at `1.0.0`, and
  [#20][i20] releases the markers alone. Until [#57][i57] such a release depends on naming each module's task by hand.
- **The release process before a library, or this repository, releases through the publishing plugin.** It finds a
  published module by the module's `coordinates(...)` call, which a module on the publishing plugin does not make
  (section 7.10).
- **A build uses only what is published, so `self-publication` (5b) follows 5a's release.** The release that first has
  the publishing plugin publish a Gradle plugin module and a version catalog is itself published by `build-logic`. 5b
  takes the framework's four modules onto that release, and the release after it is the first the framework publishes
  through its own plugin.
- **5b stands on unit 2 and on the release process.** Unit 2 brings what names the release: the import of the released
  catalog in the settings, the root's `apply false` line and the Dependabot file (section 7.1). And once the four
  modules leave `build-logic`'s publication convention, nothing declares `coordinates(...)` for them: the one call
  stands in that convention (`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:47`).
- **5a and [#15][i15] each bring kinds of module to the publishing plugin.** Whichever lands first gives the plugin its
  notion of a kind, and the other adds to it ([findings][f-pub], section 2). Neither waits for the other.
- **The markers move last, with `markers-on-a-release` (13a).** `markers-core` needs the multiplatform plugin of unit 12
  and the floor of unit 7 from one release, and it moves in the form [#20][i20] leaves it in. [#20][i20] lands on
  `build-logic`'s convention, beside unit 12: GeneralTools `3.0.0` needs both published, and a [#20][i20] that waited
  for unit 12's release would lengthen that path by a step. 13a comes after 5b because it removes the conventions that
  the four modules apply until 5b, the test sets and the publication.
- **The first move is the evidence for three designs.** What KotlinBottools still carries after its move (section 7.2)
  is the list `test-fixtures`, [#17][i17] and [#21][i21] have to cover. For [#21][i21], 5b adds evidence of its own:
  the scripts of this repository's three plugin modules then repeat nine values ([findings][f-own], section 2).
- **The floor before the multiplatform plugin, and before a released library moves.** It belongs to the base plugin's
  settings, which both target plugins read. Three multiplatform builds hold one today: the markers' here, GeneralTools'
  branch and SpartanGraphics (section 2.5). None of them can move without it, and the plugin they move onto is designed
  with it in place.
- **[#15][i15] and [#19][i19] meet at the ABI tool.** GeneralTools' branch and SpartanGraphics already use the Kotlin
  plugin's own validation, and WebTools' multiplatform modules the validator (section 2.5). [#15][i15]'s design says
  which tool a multiplatform module gets, so that [#19][i19] does not change the same modules' dumps a second time.
- **A build has one Kotlin plugin.** A root script that names a carried tool at another version gets the newer for the
  whole build (`README.md:143-145`). A library that moves some of its modules moves the compiler of all of them, which
  is why WebTools' first move needs the floor (section 7.3).
- **The theme before the root.** The root's API reference takes the theme lines a module gets from the publishing plugin
  (`README.md:110-113`); [#22][i22] decides where those files come from.
- **The root after the multiplatform plugin.** The root conventions and the settings plugin cover every plugin the
  framework has, and an API reference over multiplatform modules has needs of its own: SpartanGraphics checks its
  source sets (`Docs.kt`).
- **The settings plugin decides the umbrella of the plugins.** [#16][i16] exists so that a library names one thing for
  all plugins, which [#18][i18] also gives it.
- **The markers reach shared code through [#20][i20].** Consumers of the new targets need Kotlin 2.5 or later, because
  the klib ABI is the compiler's (`research/README.md:859-863`).
- **The Gradle version before SpartanGraphics.** Its wrapper, 9.9.4, is past the Gradle the framework is tested on and
  past the range the Kotlin plugin 2.5.0 documents (section 2.1). Unit 11 takes the framework's one Gradle there or
  past it, with the Kotlin plugin's next move or outside that range, and says which. A newer Gradle is recorded to
  bring this build two faults, one from 9.8.0 and one at Gradle 10 (`13-project-site/consequences.md:171`,
  `3-repository-build/consequences.md:154-156`), and unit 11 meets them. From unit 2 on, the release that builds this
  repository has to run on the Gradle the wrapper moves to, and from 5b on the modules it publishes depend on that
  too (assumption A11). MyGameClient's wrapper moves to the same Gradle ([MyGameClient#9][mgc9]).
- **The application conventions before MagicBot's first code.** That code is [MagicBot#2][mb2], a build of one module,
  which waits for three open phases of KotlinBottools ([KotlinBottools#6][kb6], [#7][kb7], [#8][kb8]). The unit has no
  place among the stages. Its plugin is released before [MagicBot#2][mb2] is taken up, which builds with it.
- **Two more plugins on the target seam.** `application-conventions` and [#15][i15] are both built on it, and
  [#15][i15] takes it out of Experimental. Whichever lands first, the seam's shape is settled with both in view.
- **[#71][i71] meets two plugins.** It gives the Java floor's check to a module that is not published. An application
  takes the check with `application-conventions`, and an unpublished multiplatform module with [#15][i15]; of each
  pair, the one that lands later joins the two. `acceptance-tests` here is a module that holds only tests, the kind
  [#71][i71] decides for (section 7.1).

**What crosses each boundary.** Between a moved library and this repository, one thing: the version of the catalog in
the library's settings, which the library moves (`README.md:37-39`). The artifacts come from Maven Central, and the two
builds share no code. Between this repository and its own releases, the same one thing: the version of the catalog in
its settings (section 7.1). The released plugins stand on the build's class path and configure the modules; what a
module compiles against is this repository's own source. Between the units, order alone, except where one adds a
setting the next reads: the floor, in the base plugin's settings, which the multiplatform plugin reads as the JVM
library plugin does. From unit 12 one dependency joins the two version lines: `build-base` on a released
`markers-core`, for the marker on the target seam (section 8).

## 7. Integration with existing systems

Section 8 of [the framework's design](../1-jvm-build-framework/architecture.md#8-integration-with-existing-systems)
gives a verdict for each file of each library's build logic. The files it names are in place at the commits of section
2.3, and its verdicts stand, with four changes: KotlinBottools has two files more (section 7.2); SpartanGraphics' build
logic is on its default branch (section 7.6); GeneralTools' `master` has no build logic, so its rows are the branch's
(section 7.5); and MyGameTools' copy of the marker is in no release, so what makes its replacement a major release is
the Kotlin its consumers then need, and not yet its package (section 7.4). This section adds the order, what each move
needs first, and its risks. Section 7.1 gives a verdict for each file of this repository's own build logic.

**How a move is proved.** R-12's paragraph on a build file moved onto shared build logic governs each move, as section
8.7 of the framework's design records: a module whose code the move leaves untouched is shown unaffected by what it
publishes before and after, with each difference named, and not by running its test suites again.

**The state boards.** With the framework at `1.0.0`, R-151 reads a repository that builds on conventions of its own and
gives no reason as delinquent. Until its move, or where it does not move, a repository's board records its build as
declined, with the reason: the unit it waits for, or that the framework builds no module of its kind. After a move that
leaves conventions of the library's own, the board records the build as augmented, and each thing left as an addition,
which is planned in R-151's terms where a unit of this roadmap covers it. Each record has an open issue: here
([#29][i29]), in the five libraries ([KotlinBottools#74][kb74], [WebTools#116][wt116], [MyGameTools#156][mgt156],
[GeneralTools#42][gt42], [SpartanGraphics#21][sg21]) and in OrganizationPage ([OrganizationPage#54][op54]).
MyGameServer and MyGameClient have no state board yet, and [MyGameServer#18][mgs18] and [MyGameClient#10][mgc10] ask
for one that holds the record.

### 7.1 This repository's own build

The framework uses itself as far as a release can build it. A build uses only what is already published, so each step
follows the release that first holds what it needs, and `build-logic` keeps what no release gives. The steps are unit
2; `self-publication` (5b), on the release that holds `plugin-and-catalog-modules` (5a); `markers-on-a-release` (13a);
and this repository's part of unit 20. What was tried, with its measurements, is in the findings:
[this build on a release][f-own], [the two kinds of module in the publishing plugin][f-pub] and
[their index][f-index], which also says what stays uncertain.

**Each convention of `build-logic`.** The conventions are the scripts of `build-logic/src/main/kotlin`, and their
helper classes stand in `com/spartanlabs/buildlogic/` below it. The line counts are those of the baseline, 1,096 lines
in all, with each convention's helper classes counted in ([findings][f-own], section 3).

| Convention | Applied by | Can a release take it over | What that needs first | Gains | Costs | Verdict |
|---|---|---|---|---|---|---|
| `buildframework.kotlin-jvm`, 20 lines | `test-harness`, `acceptance-tests`; `build-catalog`, for its tests | Yes, at `1.0.0`: the JVM library plugin | Nothing | The plugins are resolved through the catalog and Maven Central, as a library resolves them, first in modules that publish nothing | The sources do not meet explicit API mode, the API dump or detekt as they are, so a module switches each off in its script or meets it | Goes: the two test modules with unit 2, `build-catalog`'s tests with 5b |
| `buildframework.test-sets`, 166 lines | Every module with tests | For a Kotlin/JVM module, at `1.0.0`: the JVM library plugin registers the seven sets. For the markers' JVM target, only the multiplatform plugin | Nothing; unit 12 for the markers | One definition of the sets, the published one | The plugin's `test` task runs every set, so a module keeps its nested-build sets out of it in its script. The gating tests that read a script's text change with it: `TestSetsGatingTest`, `AcceptanceModuleGatingTest`, `MarkersPublicationGatingTest` | Goes module by module, with units 2, 5b and 13a. The names of the nested-build sets stay (`TestSet.kt`) |
| `buildframework.plugin-module`, 72 lines | `build-base`, `build-jvm-library`, `build-publishing` | All but two lines, at `1.0.0`: the JVM library plugin gives the Java floor, the Kotlin versions, explicit API mode, the validator and detekt | Nothing of its own; it moves in one change with the publication | The framework's plugins are compiled and checked by the conventions they ship | Each script grows by 13 lines, and nine of its values are the same in all three until unit 18 | Shrinks with 5b to what no release gives a Gradle plugin module: Gradle's own Kotlin standard library as `compileOnly`, and the compiler option `-Xsam-conversions=class` (`buildframework.plugin-module.gradle.kts:39`, `:50`) |
| `buildframework.publication`, 321 lines | The five published modules | Not at `1.0.0`: the publishing plugin refuses a Gradle plugin module, a version catalog and a multiplatform module (`SupportedModule.kt:13-14`) | Two more kinds of module in the publishing plugin, 5a, for four modules; the multiplatform kind of unit 12 for the markers | The framework's releases pass the published-output checks, which `1.0.0` did not run, and the framework meets Maven Central through the plugin before a library has to. The published files stay identical | The first release after 5b has no earlier release that publishes its kinds | Goes: the two kinds with 5b, the rest with 13a. The `test` repository that the acceptance tests read stays, with its rule that a build publishing to it alone signs nothing (`PublicationDefaults.kt:159-230`) |
| `buildframework.multiplatform-library`, 74 lines; `buildframework.markers-line`, 9 lines | `markers-core` | Only by the multiplatform plugin. At `1.0.0` the base plugin alone would take the toolchain and detekt, 17 lines | Unit 12, in a release that also holds the floor of unit 7 | The markers pass the checks a library's multiplatform module passes, and the last library conventions leave `build-logic` | Until then two sources of conventions stand in one build | Go with 13a. The module's script then sets its version from `markersVersion` |
| `buildframework.common-check`, 102 lines, with the module `markers-core-commoncheck` | `markers-core-commoncheck` | It is not taken over | — | — | — | Goes with unit 13: the JavaScript target of `markers-core` compiles the shared sources itself |
| `buildframework.nested-build-tests`, 125 lines | Each module with a set that starts nested builds | No: no release holds it | A published harness, which section 10.3 leaves to a rule | — | — | Stays. It registers no task and applies no plugin: it gives the three nested-build sets, whichever plugin registers them, the one lock on the shared TestKit home, two system properties and a time limit (`buildframework.nested-build-tests.gradle.kts:6-9`) |

> **Corrected 2026-12-29 (#79 as built):** `buildframework.kotlin-jvm` is gone, `buildframework.plugin-module` holds the
> two statements of its row, and `buildframework.publication` holds the multiplatform kind, Maven Central, signing, the
> POM and the guard. The `test` repository and its signing rule are a convention of their own,
> `buildframework.test-repository`, and a module on the release names its test sets with `declareTestSets`. The
> published files differ from the convention's in one way, a comment in the style sheet that the API references carry.
> See
> [`../79-self-publication/plan.md`](../79-self-publication/plan.md#93-the-published-files-and-the-api-reference-compared),
> section 9.3.

**The rest of the build.**

| Part | Where | Verdict |
|---|---|---|
| Build code of the three plugin modules: the generated `BuildVersions` object, and a catalog entry as a plugin marker's coordinates | `GenerateBuildVersions.kt`, `CatalogNotations.kt`, 105 lines | Stays: it is how the framework's own plugins are made, and no plugin of the framework gives it to a library |
| The constants of the conventions | `RepositoryBuild.kt`, 102 lines | Shrinks with each convention, to the constants of what stays |
| `build-logic`'s own build, and its tests | `build-logic/build.gradle.kts`, `build-logic/settings.gradle.kts` | Stays, on nothing of a release: Gradle builds it with its embedded Kotlin before any plugin of the root script is loaded, so it builds whatever a release does. The tests of a convention that leaves go with it |
| The root's API reference over the modules, its theme lines and its `apply false` line | `build.gradle.kts:6-35` | Units 2, 5b and 13a each add the `apply false` line of the released plugin they bring. The block goes with unit 20, onto the root conventions of unit 19 and the shipped theme of unit 17 |
| The root's tasks that keep the name of each nested-build set valid, and its links to `build-logic`'s tests | `build.gradle.kts:43-72` | Stay: they follow from this build's layout, an included build with tests of its own and modules that declare a set or do not |
| The settings | `settings.gradle.kts` | Unit 2 adds the import of the released catalog. The catalog block goes with unit 20, onto the settings plugin of unit 19. `includeBuild("build-logic")` stays |
| The two catalog files | `gradle/libs.versions.toml`, `gradle/build.versions.toml` | Stay: the first is the source of the catalog `build-catalog` publishes, the second holds what this build alone needs. Neither names the release |

**Partial uses.**

| Partial use | Possible | Verdict |
|---|---|---|
| The publishing plugin alone on a published module | Not at `1.0.0`: it refuses all five | With 5b and 13a |
| The JVM library plugin on the three plugin modules and on `build-catalog`'s tests, with the publication left on `build-logic` | Yes, at `1.0.0` | No step of its own: each script would change twice. It is one change with the publication, in 5b, and the step to take if 5a's release is long delayed (section 9) |
| The base plugin alone on `markers-core` | Yes, at `1.0.0` | No step of its own: 17 lines would leave a convention that goes whole with 13a |
| Everything but the publication on `markers-core` | No: no released plugin configures a multiplatform module | 13a |
| The base plugin on `build-logic` | — | No: `build-logic` takes nothing from a release |

**What this build uses each published artifact for.**

| Artifact | Its use here | From |
|---|---|---|
| `build-catalog` | It names the release: the settings import it | Unit 2 |
| `build-base`, `build-jvm-library` | They build the two test modules, then the three plugin modules and `build-catalog`'s tests | Unit 2; 5b |
| `build-publishing` | It checks and publishes the framework's four modules, then `markers-core` | 5b; 13a |
| `markers-core` | `@SupportedExtension` on the base plugin's target seam, as a dependency of `build-base` | Unit 12 |
| The multiplatform library plugin, with the floor of unit 7 | It builds `markers-core` | 13a |
| The shipped theme, the shared values, the settings plugin, the root conventions | This repository's root, its settings and the values its scripts repeat | Unit 20 |
| The Java floor's check for a module that is not published | `test-harness` and `acceptance-tests`; `acceptance-tests` also takes what [#71][i71] decides for a module that holds only tests | The release that holds [#71][i71] (section 10.3) |
| The application plugin | Nothing: no module here is an application | — |

**What names the release.** The import of the released catalog in the settings,
`create("spartan") { from("io.github.spartanlaboratories:build-catalog:<version>") }`, as `README.md:26-31` gives it
to a library. One line then names the release for every plugin of the framework, `build-catalog` is used for what it
is published for, and Dependabot moves the line with a change to the settings script alone. A `[plugins]` entry in
`gradle/build.versions.toml`, where section 5 of the framework's design puts the version, is not used: GitHub refuses
Dependabot's change to a catalog file that the settings declare. `gradle/libs.versions.toml` cannot hold it, since
`build-catalog` publishes every entry of that file ([findings][f-own], section 5). The root script names each released
plugin that a module applies, with `apply false`, beside the Kotlin plugin. One copy of each carried tool then loads
for the whole build: the newest that the root script, `build-logic` or the release asks for
(`research/self-hosting-gradle-mechanics.md:131-165`). Each move of the version is a change of its own. A release can
bring new findings, an API dump to write again or a detekt configuration to validate again, as it can for a library
(`README.md:169-173`), and that is hand work which Dependabot's change does not do.

> **Corrected 2026-12-25 ([#23][i23] as built):** a version that `build-logic` asks for does not count. For every module
> Gradle loads what the root script's `plugins {}` block asks for, the newer version where that block brings a tool
> twice, and hides the copies `build-logic` brings. So the root script also names each tool that a released plugin
> brings, from `gradle/libs.versions.toml`. The same goes for what this section says of a newer version of a carried
> tool, under the table that follows. See
> [`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#52-one-copy-of-each-carried-tool), section 5.2. And
> Dependabot makes no step that adds, changes or drops a letter at the end of the version, as from `1.0.0` to `1.0.0a`
> or from `1.0.0a` to `1.0.1`: those are made by hand
> ([section 5.1](../23-self-hosting/plan.md#51-what-names-the-release) there).

> **Corrected 2026-12-29 (#79 as built):** a later move of the version is a change of its own, or, where a change needs
> what the release holds, a commit of its own ahead of the rest of that change
> ([`../79-self-publication/plan.md`](../79-self-publication/plan.md#51-what-names-the-release), section 5.1).

**The first release that can take each step.**

| Step | The first release that can take it |
|---|---|
| Unit 2: the two test modules | `1.0.0` |
| 5b: the framework's four modules | The release that holds 5a, which `build-logic` publishes |
| The first release the framework publishes through its own plugin | The first of the framework line after 5b |
| 13a: `markers-core` | The first release that holds both unit 12 and unit 7 |
| The first markers release the framework publishes through its own plugins | The first of the markers line after 13a |
| Unit 20 here: the root, the settings, the repeated values | The release that holds units 17, 18 and 19 |

A setting, a check or a kind of module that a release adds reaches this repository's own modules one release late. So
does a newer version of a carried tool, unless the root script or `build-logic` names it, which makes it the build's
at once with the release's plugins on top of it (assumption A11).

**What `build-logic` keeps.** After 13a it holds its own build and tests, the nested-build conventions with the names
of their sets, the `test` repository, the build code of the three plugin modules and the two lines of a Gradle plugin
module. It takes nothing from a release. Until 13a it also holds the publication convention, from 5b on for
`markers-core` alone.

**One upload, two guards.** A build sends what it uploads to Maven Central as one deployment, released if any module
of it is released, and a build with modules on the released plugin beside `markers-core` on the convention still has
one upload service ([findings][f-own], section 2). The guard belongs to the module that is merely uploaded. The
released plugin refuses such an upload of a module that applies it, whichever plugin registered the release task it
finds in the build (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:118-136`), and
it says nothing for a module that does not apply it. From 5b until 13a a mere upload of `markers-core` beside a
release of the framework line is therefore refused by the convention's guard alone, unit 3, which reads the whole
build's tasks as the plugin's does. 5b shows by test that a release of either line beside a mere upload of the other
is refused. From 13a the released plugin's guard covers every module, and unit 3's goes with the convention.

> **Corrected 2026-12-29 (#79 as built):** the test is `RepositoryReleaseIntegrationTest`, in the integration set of
> `test-harness`: three dry runs on a copy of this repository's build files.

**When the release that builds this repository is at fault.** Maven Central changes and withdraws no published
version, and publishes nothing of an upload whose validation fails
(`14-first-release/research/central-upload-and-its-outcomes.md`, section 2), so every way back ends in a new
version, and none needs a release that cannot be made ([index][f-index], summary).

| When | The way back |
|---|---|
| A release fails this repository's checks | The change that would take it up fails its own CI and is not made. The fix is built by the release in use |
| The fault shows after the release was taken up | The version in the settings goes back to the last good release, in the change that fixes the fault. That release published the faulty one, so it can publish the fix. A setting that only the newer release has goes back with it |
| The release publishes a Gradle plugin module or a version catalog wrongly, and no release has been made through the plugin yet | The modules it stops go back onto `build-logic`'s publication convention, which stays there until 13a: 5b's change to their scripts and to the convention's two kinds is reverted. The fix is published as `1.0.0` was, and 5b's change is made again on the fixed release |
| The release publishes `markers-core` wrongly | It stops no release of the framework line, which publishes the fix through its own plugin. The markers are released once the fixed release builds them. Reverting 13a is for a markers release that cannot wait for that |
| A tool the release carries is at fault | The root script names a newer version of the tool, which the whole build then takes, as a library's can (`README.md:143-145`) |
| Maven Central refuses an upload | Nothing was published, and the version is free. The module's script sets what is missing, or one of the ways above applies |
| The fault is in files already published | They cannot be changed. The fix is a new version, by one of the ways above |

> **Corrected 2026-12-29 (#79 as built):** 5b's change has several parts, and the one to revert is `four-modules`, which
> holds the scripts and the convention's two kinds. What goes back with it, and what stays, is in
> [`../79-self-publication/plan.md`](../79-self-publication/plan.md#510-when-a-release-is-at-fault), section 5.10.

**How each step is shown done.** R-12's rule for a build file moved onto shared build logic governs 5b and 13a as it
governs a library's move (section 7): the files each module publishes, and the API reference over the modules, are
compared with those of the convention it leaves, and each difference is named. For 5b's four modules the trial found
none ([findings][f-own], section 2); nothing could be tried for the markers, which no released plugin builds. Unit 2
publishes nothing: the test sets of both modules pass on the released plugin, the end-to-end set of `acceptance-tests`
among them.

**The state board.** This repository's board records its own build in the terms section 7 gives for a library's
([#29][i29]): declined until unit 2, with the units it waits for as the reason, and augmented from then on. Each
convention `build-logic` still holds is then an addition, planned in R-151's terms where 5b, 13a or unit 20 takes it
over.

### 7.2 KotlinBottools: first, and now

- **Verdict.** A candidate, and the first to move. Its issue exists: [KotlinBottools#89][kb89].
- **Why first.** All six modules are JVM modules. It builds on Gradle 9.7.1 and on the tools the framework carries, each
  at the framework's version or one step behind it (`settings.gradle.kts:6-8`, `build-logic/build.gradle.kts:17-20`).
  The framework's checks were ported from its own. And it has released nothing
  (`build-logic/src/main/kotlin/BotToolsBuild.kt:45`), so no consumer sees its move, the marker's new package included.
- **Needs first.** Nothing from the framework. The organization's release process changes before it (section 7.10).
- **What it shows the framework.** The first build that is not this repository's own: an umbrella module under the
  umbrella checks with real folded jars; strict pins; a Java floor of 21; the first consumer of `markers-core`; a
  compiler plugin beside the framework's Kotlin; a root script written from the README.
- **What stays its own after the move.** An included build remains, smaller, until the units in this table land.

  | What stays | Until |
  |---|---|
  | The skip of the test-fixtures variants and `verifyNoPublishedTestFixtures`, with `TestFixturesScan.kt`, `VerifyNoPublishedTestFixtures.kt` and their tests. Both files are newer than the framework's design | `test-fixtures` |
  | The root's API reference, `verifyDocsAggregate`, and the umbrella module's folded jars | [#17][i17] |
  | Its copy of the theme files | [#22][i22] |
  | The values its six modules repeat: the repository address, the footer, the floor, the marker, the test package suffix | [#21][i21]; until then each script, or a convention of its own (`README.md:302-305`, `:463-466`) |
  | The tests of its own root scripts, workflows, strict-pin consumer and site, and the harness they run on (`build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/`) | `published-test-harness`, if section 10.3's rule brings it; its own copy otherwise |

- **Settles.** [KotlinBottools#79][kb79], the POM's `git://` address: the publishing plugin writes the connection from
  the repository's `https` address
  (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt:20-21`). The same holds for
  the like issue of each library below.
- **Risks.**
  - It is the first to resolve the framework from Maven Central in a build of several modules. [#23][i23] goes first so
    that this repository meets a fault before it does.
  - Assumption A2.
  - Its `check` changes: detekt 2.0.0-alpha.7 reads its own `config/detekt/detekt.yml` over the framework's
    configuration.
  - Its required CI check `build-logic (TestKit)` is named in the ruleset of its default branch, a setting outside the
    tree that changes with the job.
  - The first upload through the publishing plugin that Maven Central validates is recorded as a step of the first
    library's move (`8-publishing-plugin/consequences.md:321`). KotlinBottools' version is a snapshot, which Maven
    Central takes outside a deployment (`README.md:380-382`), so its move reaches that step only at a release version
    set for the occasion. Otherwise the step is the framework's own first release after `self-publication` (5b, section
    7.1), or the release of a library that comes before it.

### 7.3 WebTools: its JVM modules second, its multiplatform modules after #15

- **Verdict.** A candidate, in two moves: its JVM modules in stage 4 ([WebTools#128][wt128]), and its multiplatform
  modules after [#15][i15] ([WebTools#129][wt129]).

**The JVM modules** (`webtools-udp`, `webtools-scraping`, `webtools-browser`):

- **Needs first.** `kotlin-consumer-floor`: MyGameTools compiles against WebTools with Kotlin 2.2.0, and at the
  framework's defaults a new WebTools release needs 2.4. The release process (section 7.10).
- **What arrives.** Kotlin 2.2.0 to 2.5.0; a JDK 21 toolchain where there is none; explicit API mode, which its JVM
  convention leaves off (`build-logic/src/main/kotlin/webtools.kotlin-jvm-library.gradle.kts:13`); the first API dumps;
  detekt; the logging-backend and release-metadata checks. Its floor of 11 is the framework's default
  (`build-logic/src/main/kotlin/WebToolsBuild.kt:45`).
- **Settles.** [WebTools#104][wt104], the API dump and explicit API mode for `webtools-udp`; [WebTools#122][wt122], the
  POM's `git://` address; and the part of [WebTools#108][wt108] that is the tools' versions, which come from the
  framework's catalog.
- **Risks.**
  - A build has one Kotlin plugin, so the framework's 2.5.0 replaces 2.2.0 for the whole build
    (`settings.gradle.kts:10-11`, `build-logic/build.gradle.kts:13-14`). The two multiplatform modules compile with
    2.5.0 from the same day, still on WebTools' own conventions, and those conventions then hold the floor themselves.
    The same goes for the Maven publish plugin, 0.36.0 there (`build-logic/build.gradle.kts:16`) and 0.37.0 from the
    framework. This move is in effect the move of the whole build's tools.
  - Two sets of conventions in one build until [#15][i15].
  - It releases module by module, with tags `<artifactId>-<version>`, which the release-metadata check accepts
    (`README.md:403-408`). One build uploads all its modules as one deployment, so a release names one module's task.
  - It, or GeneralTools with `3.0.0`, is the first library to release through the publishing plugin. The framework's own
    first release after `self-publication` (5b) meets Maven Central's answer to such a deployment before either, where
    the stages are worked in order (section 7.1).
  - R-134's worked example names WebTools' constant and task, and changes with this move (section 7.10).

**The multiplatform modules** (`webtools-http`, `webtools-feeds`, and the two compile checks):

- **Needs first.** [#15][i15]. The published half of `test-fixtures`, for `webtools-http`
  (`webtools-http/build.gradle.kts:73-101`).
- **Attaches to.** [WebTools#107][wt107], which splits each multiplatform library into a core module and device-family
  modules. A split made on the framework's plugin shapes the modules once.
- **The compile checks.** Both check modules move onto the check [#15][i15] carries, and their convention,
  `webtools.kotlin-common-check`, goes. [WebTools#107][wt107] keeps both checks, on the core modules: under R-133 a
  library with one device family has a core module of one target.
- **What stays its own.** None of its conventions. Tests that start nested builds, where any stay, run on its own
  harness or on the published one (section 10.3).
- **Risks.** Released modules change their build under a published API, and their API dumps move from the validator to
  the tool [#15][i15] builds on.

### 7.4 MyGameTools: third; all JVM; the largest move

- **Verdict.** A candidate, in one move: [MyGameTools#162][mgt162].
- **Needs first.** `kotlin-consumer-floor`, so that a consumer still needs no more than Kotlin 2.2.0 after the move.
  Nothing else from the framework.
- **What arrives.** Kotlin 2.2.0 to 2.5.0 and Dokka 2.2.0 to 2.3.1 (`settings.gradle.kts:14-16`); explicit API mode over
  sources that have none; the first API dumps; detekt for the first time; a Java floor, where today the toolchain, 23,
  is also the target (`build-logic/src/main/kotlin/gametools.kotlin-library.gradle.kts:12`); an API reference that fails
  on a warning; seven test sets for five (`:66-70`); and the umbrella checks over three modules for inline guards over
  two (`gametools/build.gradle.kts:72-107`).
- **What it sets.** The group `io.github.spartanlabsgaming`; the test package root `com.spartanlabs.gaming.testing`; its
  own theme files and a footer with HTML, both of which the settings take (`README.md:342-344`). A floor above 22 needs
  the one extra line of `README.md:77-78`.
- **What stays its own.** `GameServerPortsLock.kt`, which reaches the test-set tasks by their names; and the
  dependencies its convention adds to every module (`gametools.kotlin-library.gradle.kts:18-25`), which move to its
  module scripts.
- **Settles.** [MyGameTools#147][mgt147], the Java floor. It meets [MyGameTools#133][mgt133], on the test levels.
  [MyGameTools#127][mgt127] has to land before it: an unresolved KDoc link fails the framework's API reference.
- **The marker comes apart from the move.** The build's move changes no API. Its copy of `@SupportedExtension`
  (`gametools-core/src/main/kotlin/com/spartanlabs/gaming/annotation/SupportedExtension.kt`) is replaced by
  `markers-core` in `6.0.0`, its release on GeneralTools 3 ([MyGameTools#165][mgt165]), which also carries
  [MyGameTools#153][mgt153], the umbrella guards over two modules, and [MyGameTools#157][mgt157], the POM's `git://`
  address. With `markers-core` in its API, `gametools` is read by no compiler before 2.2.0, where today one from 2.1
  reads it: a consumer loses its build, which is a breaking change under R-150 (section 2.4). `6.0.0` is a major
  release in any case, since GeneralTools `3.0.0` asks a consumer for Kotlin 2.2.0 already, and no release holds the
  copy, so replacing it breaks no released API. The two are not ordered: `6.0.0` waits for GeneralTools `3.0.0` on
  Maven Central, and the move for units 4, 7 and 9.
- **Risks.** It has the most edits to source of any move: modifiers, KDoc, findings. Its consumers lag: MyGameServer's
  compiler reads no library Kotlin 2.5.0 compiles, and MyGameClient's only one at the deprecated 2.2 (section 2.4). Both
  pin `gametools` 5.0.0 and are untouched until they take a newer one; each moves its compiler before it does
  ([MyGameServer#15][mgs15], [MyGameClient#9][mgc9]).

### 7.5 GeneralTools: with its 3.0.0, after #15 and #20

- **Verdict.** A candidate, in one move: the multiplatform build of `3.0.0`, which is then the first release through
  the multiplatform plugin. `master` does not move. Its issue is [GeneralTools#41][gt41], a part of `3.0.0`
  ([GeneralTools#7][gt7]): `3.0.0` is released from the build on the framework, and not first on conventions of its
  own.
- **State.** `master` is one JVM module on one script, published as 2.2.0 (`build.gradle.kts:8-10`, `:32`). The branch
  for `3.0.0` ([GeneralTools#7][gt7]) is a multiplatform module with conventions of its own, written before the
  framework's release.
- **Needs first**, for the multiplatform build. [#15][i15]. [#20][i20], to replace its copy of the marker, which stands
  in shared code (`src/commonMain/kotlin/generaltools/SupportedExtension.kt` on the branch). `kotlin-consumer-floor`:
  its conventions hold a floor of 2.2.0 for MyGameTools and MyGameClient (`gradle/libs.versions.toml:13-17`). Its
  wrapper moves from 9.0.0 to the framework's Gradle. Its split into a core module and device-family modules,
  [GeneralTools#21][gt21], lands before the move.
- **What [#15][i15] gives it that it would otherwise build by hand.** Three of its open issues, whole or in part:
  [GeneralTools#17][gt17], the root artifact usable from plain Maven, which the markers' convention here already does
  for `markers-core` (`README.md:513-516`); the half of [GeneralTools#19][gt19] that is the Dokka javadoc jar; and
  [GeneralTools#23][gt23], the Java floor and its check. The move also settles [GeneralTools#40][gt40], the POM's
  `git://` address.
- **Risks.** Its `3.0.0` waits for units 7, 12 and 13, each as a published version (section 10.1). Its copy of the
  marker is in no release, so replacing it breaks no released API. With `markers-core` in its API, though, `3.0.0` is
  read by no compiler before 2.2.0 (section 2.4), and the floor its branch holds for MyGameClient's 2.1.20 ends there.
  `3.0.0` is a major release and can carry that; MyGameClient's compiler moves before it takes a `gametools` built on
  `3.0.0` ([MyGameClient#9][mgc9]). [GeneralTools#21][gt21] splits the build into a core module and device-family
  modules, the shape R-133 asks for, so the move meets both kinds of module.

### 7.6 SpartanGraphics: whole, after #15

- **Verdict.** A candidate, in one move of the whole build: [SpartanGraphics#20][sg20].
- **State.** Its `build-logic` is on `main`: SpartanGraphics#3, which built it, closed on 2026-12-23. It is unreleased,
  at `0.1.0-SNAPSHOT` (`gradle.properties`), and its first release is [SpartanGraphics#9][sg9].
- **Needs first.** [#15][i15], for `graphics-core`. `gradle-version`: its wrapper is 9.9.4, past the Gradle the
  framework is tested on and past the range the Kotlin plugin 2.5.0 documents. `kotlin-consumer-floor`. [#20][i20] once
  it marks a seam in shared code.
- **Before its basic types.** The move lands before [SpartanGraphics#4][sg4], which puts GeneralTools' types into the
  shared code of `graphics-core`. Its compiler, Kotlin 2.4.21, cannot read the web libraries of GeneralTools `3.0.0`,
  which Kotlin 2.5.0 writes, and the move brings the framework's 2.5.0.
- **Why not `graphics-desktop` alone, now.** It depends on `graphics-core`, and takes the BOM, the floor and the ABI
  check from the same conventions (`build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts:24-35`). Alone on
  the framework it would change its ABI tool to the validator and back with [#19][i19], while the build kept two
  publishing conventions.
- **What stays its own.** `graphics-bom`, `VerifyBomCoverage.kt` and a publishing convention reduced to that module,
  in a small `build-logic`, until a second library has a platform module (section 10.3); `verifyDokkaSourceSets`
  (`Docs.kt`) until [#17][i17].
- **Risks.** Its floor is 2.2, which Kotlin 2.5.0 deprecates. Its ABI check is the Kotlin plugin's own, so its move
  depends on the tool [#15][i15] builds on. A move before its first release changes the build of nothing published.

### 7.7 The applications

The framework builds no application at `1.0.0`. `application-conventions` ([#67][i67]) adds a plugin for a JVM
application: the base plugin, Kotlin/JVM, the test sets and the Java floor, without explicit API mode or the API dump,
which are a library's. It is a plugin module in this repository beside `build-jvm-library`, with a catalog alias of
its own, and it lands before MagicBot's first code (section 6). Until it has landed, an application's build stays as
it is. A module that is not published has the Java floor's compiler settings and no check of the result, since the
publishing plugin alone registers that check; [#71][i71] gives it the check, and an application takes it with this
plugin.

| Repository | State | Verdict |
|---|---|---|
| MyGameServer | One module with `application` and `kotlin-dsl`, on Kotlin 1.9.24, published to Maven Central (`build.gradle.kts:2-5`, `:32`) | Not now: it is an application, and the framework builds none. Its build is declined for that reason, on a state board it does not have yet ([MyGameServer#18][mgs18]), and it keeps its own publication. At `1.0.0` the publishing plugin refuses the module while it applies `kotlin-dsl`, which makes it a Gradle plugin module (`8-publishing-plugin/consequences.md:133`). From the release that holds `plugin-and-catalog-modules` (5a) the plugin publishes Gradle plugin modules, and that unit's design says what it does with one made by `kotlin-dsl`; this module drops `kotlin-dsl` before it applies the plugin in either case. Once `application-conventions` has landed, its move is an issue of its own, which also settles whether it goes on publishing. Its compiler moves first ([MyGameServer#15][mgs15]) |
| MyGameClient | One module on Kotlin 2.1.20 and Gradle 9.0.0; it publishes nothing | Not now, for the same reason, and with no state board yet either ([MyGameClient#10][mgc10]): declined until `application-conventions` has landed, then an issue of its own. Its compiler and its wrapper move first, to the framework's Kotlin and to the Gradle unit 11 leaves it tested on ([MyGameClient#9][mgc9]) |
| MagicBot | No code yet; an application on `bottools` | Its first build, [MagicBot#2][mb2], applies `application-conventions` (assumption A6) |
| OrganizationPage | A multiplatform module, a Ktor server and a Kotlin/JS front end; nothing published to Maven Central | Not a candidate at `1.0.0`: its board records the build as declined, since no plugin builds a module of any of its three kinds. Its server is an application; whether that module takes `application-conventions` is for an issue of its own once the unit has landed. It owes the framework its card on the organization's page (`14-first-release/consequences.md:207`, [OrganizationPage#118][op118]) |

### 7.8 SpartanUI

A planned multiplatform library on SpartanGraphics, with documents only. It has no move: its first build applies the
framework, once [#15][i15] is released (assumption A6). [SpartanUI#2][sui2], the API reference and the project site, is
then met for its modules by the publishing plugin.

### 7.9 Repositories that do not move

| Repository | Why |
|---|---|
| GKB, GKB2, BotTools | KotlinBottools' predecessors, on Gradle 7. [KotlinBottools#16][kb16] archives them |
| RivenFell, `.dashboards`, `.scripts`, `.github` of each organization, and the organization's repository of tool configuration | No JVM build |

### 7.10 Organization rules and documents

| Rule or document | Changes with | Issue |
|---|---|---|
| The organization's release process: it recognises every module the publishing plugin publishes, none of which declares `coordinates(...)`: a library's module, a Gradle plugin module with its plugin markers, and a version catalog ([the framework's design](../1-jvm-build-framework/architecture.md#87-organization-rules-and-documents), section 8.7) | `self-publication` (5b) and the first library's move, and before both | [.github#36][gh36], `release-process` |
| R-30: Gradle plugin and task code logs through Gradle's logger. The rule does not say so yet | Nothing; owed since the base plugin | [.github#37][gh37], `logging-rule` |
| R-104's module-level lines: the publishing plugin applies Dokka and sets the javadoc jar and the theme | KotlinBottools' move | Rides the move. SpartanLaboratories/.github#6 and #32, both open, change the same page |
| R-134's worked example, which names WebTools' constant and its task | WebTools' first move | Rides the move |
| R-133: its lines on convention plugins (R-1091), on the version catalog and on the Maven publish plugin | [#15][i15] | Rides [#15][i15], as the issue says |
| R-104's root-level lines: the API reference over the modules and `apply false` | [#17][i17] | Rides [#17][i17], as the issue says |
| Each library's `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and state board | Its move | In the move (R-135) |
| This repository's `CONTRIBUTING.md`, which describes each convention of `build-logic`, each kind of module and a release, and its state board | Units 2, 5b and `markers-on-a-release` (13a) | In each unit (R-135) |
| The framework's design. Its sections 1, 4 (F10) and 5 name the release in the second catalog file and leave every module but the two test modules to `build-logic`, its section 10 sets aside what 5b and 13a do, and its `consequences.md` repeats F10 (sections 2 and 8) | Unit 2 | Dated notes there that point at section 7.1, in unit 2's landing |

## 8. Extension and stability

Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default. Unit 2,
`self-publication` (5b) and `markers-on-a-release` (13a) leave it alone: they change what builds this repository's
modules, and what those modules publish stays identical (section 7.1).

| Surface | Unit | Open or closed | Tier |
|---|---|---|---|
| A Gradle plugin module and a version catalog as kinds of module the publishing plugin publishes | `plugin-and-catalog-modules` (5a) | Closed: the kinds are a list in the plugin, which a library cannot add to. No plugin id and no task name is added, and one setting is: `checks.releaseMetadata.failOnCatalogSnapshots`, `true` by default, which turns the rule for a catalog's versions off. The publications of a plugin module are Gradle's own, `pluginMaven` and one `<name>PluginMarkerMaven` for each plugin id, and a catalog's is `maven`, as a library's is ([findings][f-pub], sections 1 and 3) | Stable Core, as an addition: a build that failed with an error publishes. Publishing a module is what the plugin is for, and the promise is that both kinds go on publishing through `1.x`. Which checks apply to a kind is what the checks report, and no part of the surface (`README.md:169-173`) |
| A setting for the Kotlin a library promises its consumers, and a published-output check that holds what is published to it | `kotlin-consumer-floor` | Open by parameter, as `javaFloor` is. Unset, a library publishes what it does today | Stable Core. It is the Kotlin counterpart of `javaFloor`, and three builds already hold such a floor |
| Settings for a module's test fixtures, and the name of a seventh published-output check | `test-fixtures` | Open by parameter. Unset, a module's fixtures are published as Gradle publishes them today, since a changed default is a major release | Stable Core for keeping them out. Experimental for publishing them: one hand-built variant on a multiplatform module, in `webtools-http`, is all the evidence there is |
| The plugin id of the multiplatform library plugin, its catalog alias, and the multiplatform module kind in the publishing plugin | [#15][i15] | Closed: names. The plugin reads the same settings as the JVM library plugin | Stable Core for the names. A setting it adds for a target starts in the tier its own design gives it: Experimental until its first library has built against it (R-131) |
| The base plugin's target seam | [#15][i15] | Open: it exists so that another target plugin can be built on the base | Supported Extension, marked with `@SupportedExtension` from `markers-core`. What the framework is for is what a library reaches: the settings and the checks. A target plugin built on the base is a need beside that, with the same guarantee (R-131). `build-base` then depends on a released `markers-core`, the first dependency between the two version lines ([the framework's design](../1-jvm-build-framework/architecture.md#9-extension-and-stability), section 9) |
| The new targets of `markers-core` and their artifacts' coordinates | [#20][i20] | Closed | Stable Core, on the markers line. The line's two floors stay; the new artifacts state the Kotlin their consumers need |
| The shipped theme | [#22][i22] | Open: a library's own files still win | Stable Core as an addition a library asks for. As the default of `apiDocs.styleSheets` and `apiDocs.assets` it is a changed default, and waits for a major release |
| Values shared by a library's modules | [#21][i21] | Open by parameter; added without a break, as the issue says | Stable Core |
| The settings plugin's id and the root conventions | [#17][i17] with [#18][i18] | Closed: names | Stable Core for the plugin id. The tier of anything else is their design's to place |
| The Gradle the framework is tested on | `gradle-version` | — | A documented statement, as today |
| The published harness, if section 10.3's rule brings it | `published-test-harness` | Open: a library's tests call it | Experimental at first: no build outside this repository has used it |
| The compile check of shared code | [#15][i15] | Closed: a name a check module applies | Experimental at first: no library has built against the framework's form of it. It graduates once WebTools' check modules have |
| The plugin id of the application plugin and its catalog alias | `application-conventions` | Closed: names. The plugin reads the base plugin's settings | Stable Core for the names, as for every plugin id and alias of the framework (`README.md:157-167`). The tier of a setting it adds is its design's to place |
| The Java floor's check on a module that is not published | [#71][i71] | Closed: the check keeps its published name | Stable Core for the name, which exists. The tier of anything it adds for a module that holds only tests is its design's to place |

## 9. Alternatives considered

- **The multiplatform plugin before any library moves.** It unblocks the most: three libraries and SpartanUI's start.
  It does not come first because it is the largest unit, the floor belongs in the base settings before it, and the
  publishing plugin has not yet met Maven Central in an upload. It wins if GeneralTools `3.0.0` or SpartanUI's
  first code has a date the JVM moves would delay: [#15][i15] then follows unit 2 at once, and designs the floor inside
  itself.
- **The library level before the first move**, so that the first move leaves no hand-written root. The first moves are
  the evidence for those conventions, which have to fit at least two different roots, and they unblock nothing: a
  library can carry its root block from the README. It wins only if writing each root twice costs more than designing
  the conventions unseen, and with five libraries it does not.
- **MyGameTools second.** It moves whole, with no mixed build. It is also the largest change to source, and it compiles
  against WebTools. It wins if WebTools waits whole for [#15][i15] (assumption A8).
- **WebTools whole, after [#15][i15].** It spares one build two sets of conventions and a compiler that moves under
  modules that did not. It leaves the organization's most released library on its own conventions through the longest
  stage, and puts off the first release through the publishing plugin. It wins if [WebTools#107][wt107] lands before
  stage 4.
- **Every library at the framework's defaults, and each consumer's compiler moved first.** It needs no new setting. A
  released library's move would then drop consumers it serves today, and the three builds that hold a floor (section
  2.5) would have nothing to move onto. It wins only if those three give up their floors, which for the markers is a
  major release of a Stable Core promise.
- **Each library choosing at its move between its floor and the defaults.** A raised floor drops consumers, so it
  belongs in a major release, which the design already allows. It wins for a library whose consumers are all on Kotlin
  2.4 or later, and no released library is one (section 2.4).
- **No conventions for an application, or `build-base` beside an application's own Kotlin plugin.** The first leaves
  MagicBot to write conventions of its own and to move later, as SpartanGraphics did. The second gives an application
  the toolchain and detekt and nothing else: the test sets come only with a plugin that brings a Kotlin target
  (`README.md:215-217`). Either wins if no further application is to be written, and MagicBot is planned.
- **GeneralTools' `master` first, or its `3.0.0` on its own conventions first.** Moving `master` spends the edits for
  explicit API mode and detekt on sources the branch for `3.0.0` moves; it wins if the `2.x` line is to live on beside
  `3.0.0`. Releasing `3.0.0` first builds by hand what [#15][i15] gives every multiplatform library, and then moves
  the build of a released library (section 7.5). It wins if `3.0.0` has to be out before unit 12 can be released, and
  nothing asks for that: `3.0.0` is released from the build on the framework.
- **Test fixtures kept out only, with no way to publish them.** `webtools-http` publishes its fixtures as a variant
  (`webtools-http/build.gradle.kts:73-101`) and could then not leave its own conventions, and
  [KotlinBottools#17][kb17] plans to publish its own. It wins if no library publishes fixtures.
- **The platform (BOM) kind in the publishing plugin now.** One library has one, and a convention drawn from one case
  is drawn again when the second arrives. It wins when a second library has a platform module, and is then the unit
  `platform-modules` (section 10.3).
- **A tested range of Gradle versions.** Each library could keep its wrapper. The nested-build tests would run on the
  oldest and the newest supported Gradle, which doubles the builds whose requests Maven Central already throttles
  ([#46][i46]). It wins if a library cannot move its wrapper with its pin.
- **The target seam in Stable Core.** It needs no dependency between the two version lines. Stable Core is what a
  library exists to provide (R-131), which for the framework is what a library reaches; a seam for another target
  plugin is a need beside that. It wins if `build-base` cannot carry a dependency on `markers-core`.
- **The compile check kept as WebTools' own.** WebTools would keep a `build-logic` for one convention, and that
  convention rests on a Kotlin behaviour that is announced to change, a JavaScript target with no environment
  (`build-logic/src/main/kotlin/webtools.kotlin-common-check.gradle.kts:35-36` in WebTools). It wins if no library is
  left with a multiplatform module of one target, and WebTools keeps two after its split ([WebTools#107][wt107]).
- **The markers readable by a Kotlin 2.1 compiler**, so that a library with the marker in its API keeps a consumer on
  Kotlin 2.1 (section 2.4). The markers would be compiled at language version 2.2, which Kotlin 2.5.0 deprecates, in
  place of the 2.3 their line states (`README.md:534-537`). The one such consumer, MyGameClient, moves its compiler
  before it takes a newer `gametools` in any case (section 7.4). It wins if a consumer on Kotlin 2.1 has to take a
  library with the marker before its compiler can move.
- **One library finished before the next begins**: KotlinBottools down to no build of its own before WebTools starts.
  What it would still carry waits for `test-fixtures` and [#17][i17], and the second and third moves are evidence for
  both. It wins if a mixed build costs one library more than the wait costs the others.
- **One branch for the whole roadmap.** The units land in ten repositories, and none leaves this repository's default
  branch in a breaking state (section 10.5). It wins if a unit of the framework turns out to need a changed default
  while later units are still to land.
- **A plugin of the framework for Gradle plugin modules, with an id and a catalog alias.** It would hold
  `java-gradle-plugin`, Gradle's own Kotlin standard library as `compileOnly` and one compiler option, and the
  publishing plugin would have to learn the kind all the same: a name to keep through `1.x` for two lines and one user
  ([findings][f-pub], section 3). It wins when a second repository publishes a Gradle plugin (section 10.3).
- **A plugin of the framework for version catalogs.** Nothing is left for it to hold: what a catalog module states is
  its own entries. It wins if catalog modules come to share a convention beyond their publication, in more than one
  repository.
- **`plugin-and-catalog-modules` (5a) and `self-publication` (5b) after unit 12**, so that the publishing plugin learns
  its three further kinds in one design. The releases of units 7, 8 and 12 would then still be made by `build-logic`,
  and a library's first upload through the plugin could come before the framework's own. It would win if unit 12 were
  designed before 5a; unit 12 comes after unit 7, and 5a after unit 3 alone.
- **The plugin modules' compile, analysis and test half with unit 2**, at `1.0.0`. Three scripts would change twice,
  and the smallest step would carry published modules. It wins if 5a's release is long delayed.
- **The catalog left on `build-logic`.** The publication convention, its signing rule and its release guard would stay
  for one module, whose release would run none of the checks. It wins if 5a's design finds no rule the
  release-metadata check can hold a catalog to.
- **This build made from its own current source**, with the plugins taken from an included build or from the build's
  own output in place of a release. A fault in the source then stops the build that has to make its fix, nothing here
  meets the files as Maven Central serves them, and an included build that carries the framework's coordinates
  replaces the released artifact silently (`research/self-hosting-gradle-mechanics.md:357-358`). It wins if this
  repository has to use a capability in the release that adds it, and nothing here does.
- **[#20][i20] straight on the released multiplatform plugin, with no `markers-on-a-release` (13a).** It spares
  `build-logic`'s multiplatform convention two targets shortly before the convention goes. [#20][i20] would wait for
  unit 12's release, though, and GeneralTools `3.0.0` needs both published, so its path would grow by a step. It would
  win if no library waited for the markers' new targets.
- **The release named in a catalog file of this repository**, a `[plugins]` entry in `gradle/build.versions.toml`. It
  works in the build, with an entry for each plugin, and nothing moves it: GitHub refuses Dependabot's change to a
  catalog file that the settings declare ([findings][f-own], section 5). It wins if this build is to depend on nothing
  of the released catalog, once GitHub accepts such a change.
- **Nothing more than unit 2**: `build-logic` goes on building and publishing every published module. The framework's
  releases would go on without the checks a library's pass, two thirds of `build-logic` and most of the tests of its
  conventions would stay, and the first upload through the publishing plugin would be a library's
  ([index][f-index], summary). It wins if assumption A11 fails so often that each move of a carried tool takes two
  releases.

## 10. Decomposition

This document is the whole of [#65][i65]. The units below are issues of their own, in the repository each row names,
and none is a part of [#65][i65].

### 10.1 The units, in order

In "Needs", a number is a unit of this table, and L or P says how the need is met: L by the needed unit's landing on
its default branch, P only by a published version of the artifact named, as Maven Central serves it. "After" is an
order, for the reason section 6 gives, and no need. Section 10.4 says what "amended" changes in an issue's text. A
landed unit is built and closed.

| # | Slug | Where | Issue | Scope | Needs | After |
|---|---|---|---|---|---|---|
| | **Stage 1: ground** | | | | | |
| 1 | `ci-dependency-resolution` | This repository | [#46][i46], landed | CI's builds and their nested builds ask a mirror of Maven Central first, so that Maven Central's throttling fails no job | — | — |
| 2 | `self-hosting` | This repository | [#23][i23], landed | `test-harness` and `acceptance-tests` built by the released JVM library plugin from Maven Central; the release named by the import of the released catalog in the settings; the root's `apply false` line; the Dependabot file that moves that one version | — | — |
| 3 | `own-release-guard` | This repository | [#57][i57] | This build refuses a release of one module beside an upload of another | — | — |
| 4 | `release-process` | `SpartanLaboratories/.github` | [.github#36][gh36], amended | The release process recognises every module the publishing plugin publishes: a library's module, a Gradle plugin module with its plugin markers, and a version catalog | — | — |
| 5 | `first-fixes` | This repository | [#63][i63], [#73][i73], [#37][i37] | The umbrella check reports a module folder that does not exist; the Java floor's check holds a versioned class to the floor where a runtime of the floor's release loads it; the JVM library plugin's limit under isolated projects is stated, or fails early. Released as the first fix release | — | 3 |
| 5a | `plugin-and-catalog-modules` | This repository | [#78][i78] | The publishing plugin publishes a Gradle plugin module that has Kotlin, and a version catalog: the POMs of the plugin markers filled, each check and the API reference applied by kind, and a rule of the release-metadata check for a catalog. No plugin id and no task name is added, and one setting is, which turns that rule off | — | 3 |
| 5b | `self-publication` | This repository | [#79][i79], landed | `build-base`, `build-jvm-library`, `build-publishing` and `build-catalog` built, checked and published by the latest release, with any plugin module that has landed by then; `buildframework.plugin-module` shrinks to two lines, and the two kinds leave `buildframework.publication`. It moves no version | 2 (L); 4 (L); 5a (P `io.github.spartanlaboratories:build-publishing`) | — |
| | **Stage 2: the first library** | | | | | |
| 6 | `move-kotlinbottools` | KotlinBottools | [KotlinBottools#89][kb89] | Its six modules on the JVM library and publishing plugins; `markers-core` for its marker; a smaller build of its own for what section 7.2 lists | 4 (L) | 2, 5 |
| | **Stage 3: the consumer contract** | | | | | |
| 7 | `kotlin-consumer-floor` | This repository | [#68][i68], amended | The Kotlin a library promises its consumers: the standard library it publishes follows it, and a check holds it. A missing standard library is no finding for the check, and the module's own classes are held all the same | — | — |
| 8 | `test-fixtures` | This repository | [#69][i69] | A published module's test fixtures: kept out of the publication with a check, or published as a variant on purpose | — | 6 |
| | **Stage 4: the released JVM libraries** | | | | | |
| 9 | `move-webtools-jvm` | WebTools | [WebTools#128][wt128] | `webtools-udp`, `webtools-scraping` and `webtools-browser` on the framework; the whole build on its Kotlin and Maven publish plugins; the multiplatform conventions kept | 4 (L); 7 (P `io.github.spartanlaboratories:build-base`) | — |
| 10 | `move-mygametools` | MyGameTools | [MyGameTools#162][mgt162] | Its four modules on the framework. Its marker is replaced apart from the move, in `6.0.0` ([MyGameTools#165][mgt165]) | 4 (L); 7 (P `io.github.spartanlaboratories:build-base`); [MyGameTools#127][mgt127] (L) | 9 |
| | **Stage 5: multiplatform** | | | | | |
| 11 | `gradle-version` | This repository | [#70][i70], amended | The one Gradle the framework is built and tested on moves to SpartanGraphics' or past it, and the README names it as the version of a library's wrapper. The release that builds this repository runs on that Gradle when the wrapper moves | — | — |
| 12 | `multiplatform-library-plugin` | This repository | [#15][i15], amended | The plugin; the publishing plugin's multiplatform module kind; the compile check of shared code; the target seam out of Experimental and into Supported Extension, with `build-base` on a released `markers-core`; R-133 revised. `markers-core` is one of the modules its design has to fit | — | 7 |
| 13 | `markers-web-targets` | This repository, the markers line | [#20][i20] | JavaScript and Wasm targets of `markers-core`, on `build-logic`'s convention. The check module `markers-core-commoncheck` and its convention go | — | 3 |
| 13a | `markers-on-a-release` | This repository, the markers line | New | `markers-core` built, checked and published by the latest release; the last library conventions leave `build-logic`: `buildframework.multiplatform-library`, `buildframework.markers-line`, `buildframework.test-sets`, and `buildframework.publication` but for the `test` repository. It moves no version | 7 (P `io.github.spartanlaboratories:build-base`); 12 (P `io.github.spartanlaboratories:build-multiplatform-library`); 13 (L) | 5b |
| 14 | `move-generaltools` | GeneralTools | [GeneralTools#41][gt41] | The multiplatform build of `3.0.0` on the framework, which `3.0.0` is released from; its marker replaced. `master` does not move | 4 (L); 7 (P `io.github.spartanlaboratories:build-base`); 12 (P `io.github.spartanlaboratories:build-multiplatform-library`); 13 (P `io.github.spartanlaboratories:markers-core`); [GeneralTools#21][gt21] (L) | — |
| 15 | `move-spartangraphics` | SpartanGraphics | [SpartanGraphics#20][sg20] | The whole build on the framework, before its basic types ([SpartanGraphics#4][sg4]); `graphics-bom` stays its own | 4 (L); 7 (P `io.github.spartanlaboratories:build-base`); 11 (L); 12 (P `io.github.spartanlaboratories:build-multiplatform-library`) | — |
| 16 | `move-webtools-multiplatform` | WebTools | [WebTools#129][wt129] | `webtools-http`, `webtools-feeds` and the two compile checks on the framework; its conventions gone | 4 (L); 8 (P `io.github.spartanlaboratories:build-publishing`); 9 (L); 12 (P `io.github.spartanlaboratories:build-multiplatform-library`) | — |
| | **Stage 6: the library level** | | | | | |
| 17 | `organization-theme` | This repository | [#22][i22] | The organization's Dokka theme shipped, for a library to ask for | — | — |
| 18 | `shared-values` | This repository | [#21][i21] | Values stated once for all of a library's modules | — | 6, 5b |
| 19 | `library-root` | This repository | [#17][i17], [#18][i18] | One design for what a library writes outside its modules, the settings plugin and the root conventions, in two landings | — | 6, 12, 17, 18 |
| 20 | `roots-adopt` | Each moved library, and this repository | New, one in each | Its hand-written root block, its settings block, its copy of the theme and its repeated values go. Here: the root's API reference and `apply false` lines, the catalog import of the settings, and the values the plugin modules' scripts repeat | 19 (P, the artifact of the settings plugin, which unit 19's design names) | — |
| | **Bound by an event outside the stages** | | | | | |
| — | `application-conventions` | This repository | [#67][i67] | A plugin for a JVM application: the base plugin, Kotlin/JVM, the test sets and the Java floor, without explicit API mode or the API dump. Its plugin is released before MagicBot's first code ([MagicBot#2][mb2]), which builds with it | — | — |
| | **Beside the stages, at any time** | | | | | |
| — | `harness-workspace-failures` | This repository | [#26][i26], [#27][i27] | The harness's workspace returns the failures it promises, and lets an `Error` through | — | — |
| — | `in-memory-plugin-tests` | This repository | [#38][i38], [#35][i35] | The in-memory project helper tested in its own module; a smoke test of behaviour in two plugins' gating sets | — | 2 |
| — | `board-system-types` | This repository | [#29][i29] | The system type and adoption state of the board's entries | — | — |
| — | `site-dependency-resolution` | This repository | [#74][i74] | The workflow that builds the project site asks the mirror of Maven Central first, as CI's jobs do | — | — |
| — | `unpublished-java-floor` | This repository | [#71][i71] | The Java floor's check for a module that is not published, and what a module that holds only tests takes. It is designed with `application-conventions` and unit 12 in view (section 6) | — | — |
| — | `logging-rule` | `SpartanLaboratories/.github` | [.github#37][gh37] | R-30 says how Gradle plugin and task code logs | — | — |
| — | `organization-page-card` | OrganizationPage | [OrganizationPage#118][op118] | The framework's card on the organization's page | — | — |
| — | `consumer-compilers` | MyGameServer, MyGameClient | [MyGameServer#15][mgs15], [MyGameClient#9][mgc9] | Each application's compiler moves to a Kotlin that reads what `gametools` is next compiled at. MyGameClient's wrapper moves to the Gradle the framework is tested on | For MyGameClient: 11 (L) | — |

**Landing order:** as numbered, wherever the two columns leave a choice; only what they name holds a unit back. Units
2, 3, 4 and 7 wait for nothing, and units 5 and 5a come after unit 3 alone. 5b waits for the release that holds 5a, and
the order goes on meanwhile: of the other units, only 13a and 18 come after 5b. Unit 17 depends on nothing and unit 18
follows units 6 and 5b alone, so both may land long before stage 6; they stand there because only unit 19 waits for
them. Units 12 and 13 are built side by side, and 13a follows once unit 12 is released. Stage 5 comes before stage 6
because it frees three libraries and stage 6 frees none. `application-conventions` has no place among the stages: its
plugin is released before MagicBot's first code (section 6).

### 10.2 The releases the order implies

- Units 1 to 3, `self-publication` (5b), `markers-on-a-release` (13a) and unit 20's part here, and this repository's
  units beside the stages but [#71][i71], move no version of the framework: none changes what it publishes (R-150). 5b
  and 13a leave the published files identical (section 7.1).
- Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`).
  > **Note 2026-12-26 ([#63][i63] as built):** [#63][i63] is the first of the three to be built, and moves the framework
  > line to `1.0.1`. The three are one fix release, as sections 5, 6 and 10.1 have it, only where no release is made
  > before [#73][i73] and [#37][i37] have landed
  > ([as built](../1-jvm-build-framework/9-published-output-checks/63-umbrella-missing-module-folder/final-implementation.md)).
- `plugin-and-catalog-modules` (5a) is a feature release of the framework line: two kinds of module publish where the
  build failed before. `build-logic`'s convention publishes it, as it published `1.0.0`. It is one release with unit 5
  only where both have landed before either is released, and neither waits for the other.
- The first release of the framework line after 5b is the first that the framework publishes through its own plugin,
  under the published-output checks. Worked in the listed order it is unit 7's.
- Units 7 and 8 are feature releases: new settings and a new check name.
- Unit 11 moves a version only where the plugins have to change to run on the new Gradle. That release is made on the
  old Gradle, and the wrapper then moves together with the version of the release that builds this repository
  (assumption A11).
- Unit 12 is a feature release: a new plugin id, a new catalog alias, and a dependency of `build-base` on
  `markers-core`. Its CHANGELOG records the seam's graduation (R-131).
- `application-conventions` is a feature release: a new plugin id and a new catalog alias. [#71][i71] is one too: the
  Java floor's check for more kinds of module.
- Unit 13 is a feature release of the markers line alone, which `build-logic`'s convention publishes. The first release
  of the markers line after 13a is the first that the framework's plugins publish.
- Units 17 to 19 are feature releases.
- Each move is a release of its library, whose kind the library's own design gives it. Where it brings `markers-core`
  into the API of a library that a compiler before 2.2.0 reads today, it is a major release (section 2.4): GeneralTools
  `3.0.0`. MyGameTools takes the marker in `6.0.0`, apart from its move (section 7.4).

### 10.3 What waits, and for what

| Issue or item | Waits for | Then |
|---|---|---|
| [#19][i19] | A Kotlin release whose ABI validation needs no opt-in (assumption A3) | It lands as a carried tool's move. It ends [#37][i37], and the validator's two limits go with the validator: a library module below another, and a Java floor above 22 (`README.md:290-296`). This repository's own dumps change one release later, with the release that builds it |
| The rest of [#37][i37] | [#19][i19] | Closed by it. No build read here has a library in its root project with a project below it |
| [#16][i16] | The design of unit 19 | Closed when that design confirms that the settings plugin gives a library every plugin from one line; built otherwise |
| `published-test-harness` | Units 6 and 9, which show how many tests that start nested builds stay with a library | A new unit if KotlinBottools and WebTools both keep such tests: the framework publishes its harness, Experimental at first, as a Kotlin/JVM library that the released plugins build and publish. Otherwise each library keeps its copy |
| [#39][i39] | Nothing | Closed, with the reason. `build-logic`'s publication convention gives a module that is neither a Gradle plugin module, a version catalog nor a multiplatform library no publication at all (`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:51-69`). A plain Kotlin/JVM module that this repository comes to publish, a published harness among them, takes the released publishing plugin, which has published that kind with its API reference as the javadoc jar since `1.0.0` (`README.md:370-371`, `:410-426`) |
| [#56][i56] | `self-publication` (5b) | Closed by it: the branch for a Gradle plugin module leaves the convention, and the publishing plugin refuses such a module without Kotlin with an error that says why (`plugin-and-catalog-modules`, 5a). **Closed** by [#79][i79] |
| `test-modules-conventions` | Unit 2, which shows what `test-harness` and `acceptance-tests` meet as they are | A new unit beside the stages for each convention of the JVM library plugin that unit 2 switches off in the two modules: explicit API mode and the API dump of `test-harness`, detekt in both. Where unit 2 meets them all, there is none. `acceptance-tests` takes what [#71][i71] decides for a module that holds only tests with the release that holds it |
| `platform-modules` | A second library with a platform (BOM) module | A new unit: the publishing plugin learns one kind more, with a coverage check. It is a smaller step once 5a or unit 12 has given the plugin its notion of a kind. Until then `graphics-bom` stays SpartanGraphics' own |
| A plugin of the framework for Gradle plugin modules, with an id and a catalog alias | A second repository that publishes a Gradle plugin | A new unit: `java-gradle-plugin` and the two lines `buildframework.plugin-module` keeps, behind a plugin id. Until then they stay this repository's own (section 7.1) |
| The moves of MyGameServer, MyGameClient and OrganizationPage's server | `application-conventions`; for MyGameServer and MyGameClient, each compiler first ([MyGameServer#15][mgs15], [MyGameClient#9][mgc9]) | An issue in each repository once the unit has landed. Until then each build is declined, with the reason, on its repository's board (section 7) |

Three recorded gaps have no issue and no unit here, since no move needs them: the workflows' action pins, which a later
change to the Dependabot file of unit 2 can take over (`5-ci/consequences.md:148-150`); a CI job on Windows
(`5-ci/consequences.md:153`); and the repository settings that are set by hand.

### 10.4 What is new

Each row of the first table is work with no issue at the baseline. This document files none.

| Repository | New issue | Unit |
|---|---|---|
| This repository | A Gradle plugin module and a version catalog in the publishing plugin | 5a, `plugin-and-catalog-modules` |
| This repository | The framework's own modules built and published by its latest release | 5b, `self-publication` |
| This repository, the markers line | The markers built and published by the framework's latest release | 13a, `markers-on-a-release` |
| This repository | A platform module; a published harness; a plugin id for Gradle plugin modules; the conventions unit 2 switches off in the two test modules | Not yet: each waits for what section 10.3 names |
| MyGameServer, MyGameClient, OrganizationPage | Each application's move | Not yet: once `application-conventions` has landed (section 10.3) |
| Each moved library, and this repository | The root on the framework's conventions | 20, `roots-adopt`, once unit 19 is released |

An issue marked "amended" in section 10.1 keeps its number and its purpose. Its text changes in this:

| Issue | What changes in its text |
|---|---|
| [#23][i23] | The release is named by the import of the released catalog in the settings, in place of an exact version in the second catalog file's `[plugins]` table, and the Dependabot file moves that one line. The two modules switch off, in their scripts, what their sources do not meet as they are. It is the first of three steps, with 5b and 13a (section 7.1) |
| [.github#36][gh36] | It covers a Gradle plugin module with its plugin markers and a version catalog beside a library's module, and it lands before 5b as well as before the first library's move |
| [#68][i68] | A missing Kotlin standard library is no finding for its check, and the module's own classes are held all the same: a Gradle plugin module may compile against Gradle's own. A version catalog publishes no jar, and the check is off there |
| [#70][i70] | This repository's wrapper moves only once the release that builds it runs on the new Gradle. Where the plugins have to change for that, the unit takes two steps: a release made on the old Gradle, then the wrapper (assumption A11) |
| [#15][i15] | Its table of what the first libraries need gains this repository's `markers-core`: its targets, its own version line, and the two floors the markers hold as promises (assumption A13). The multiplatform kind joins the kinds 5a gives the publishing plugin, where 5a has landed |

### 10.5 The route

The units are issues of their own, in ten repositories. They share no branch and make no combined change: each lands
on the default branch of its own repository, by itself, in the order above. No unit of the framework leaves this
repository's default branch in a breaking intermediate state:

- Every unit of the framework adds to its surface (a plugin id, a setting whose default keeps today's behaviour, a check
  name, targets of the markers) or changes what a check reports, which is no part of the surface.
- The one seam whose shape may still change, the target seam, is Experimental until unit 12 graduates it, and a change
  to an Experimental seam is no break.
- Units 2, 5b and 13a change what builds this repository's modules and leave what the modules publish identical
  (section 7.1). A release made between two of them is, for a library, the release it would have been.

One unit carries a change that forces a major release, inside one library: `markers-core` in the API of GeneralTools
(unit 14), which raises the Kotlin a consumer needs (section 2.4). It is the `3.0.0` its branch already builds.
MyGameTools takes the marker in `6.0.0`, apart from its move (section 7.4). Each move has a design of its own, which
states its route: where the move is planned as more than one unit, a break that lands while units of the same plan are
still to come takes one branch, merged once they all have landed. A unit of the framework whose design finds it needs a
changed default is a major release, and that design states its own route.

## 11. Risks at the systems level

- **One pin under every library.** After the moves a release of the framework reaches each library when its pin moves. A
  carried tool's move brings new findings, a detekt configuration to validate again, new dumps and a newer standard
  library in what the library publishes (`README.md:169-173`). Unit 2, `self-publication` (5b) and
  `markers-on-a-release` (13a) have this repository meet each release first, in the end with every module it publishes,
  and unit 7 keeps a compiler's move away from the libraries' consumers.
- **The first release after each step of this build's move.** The first release of the framework line after 5b is
  published by a plugin that has uploaded no module of its two kinds, and the first of the markers line after 13a may
  be the first multiplatform upload. The trial compared the files and planned an upload; it ran none
  ([findings][f-own], sections 2 and 6). Assumption A10 says what that rests on, and section 7.1 gives the way back.
- **Two sources of conventions in this build, from unit 2 until 13a.** `build-logic` and a release each bring the
  Kotlin plugin, Dokka and detekt, and from 5b the Maven publish plugin. One copy of each loads, the newest asked for,
  which holds only while the root script names each released plugin a module applies (section 7.1). A build that
  uploads a module on the released plugin beside `markers-core` on `build-logic`'s convention was planned in the
  trial, with one upload service, and not run. The guard against a release beside a mere upload belongs to the
  module that is merely uploaded, so until 13a unit 3's alone stands for `markers-core` (section 7.1).
  > **Corrected 2026-12-25 ([#23][i23] as built):** the newest version that the root script asks for loads. The one
  > `build-logic` asks for does not count (section 7.1).
- **Each move of the release is a change of its own.** A release that brings new findings, a dump to write again or a
  tool this build's sources do not meet stays unused until someone does that work, and a fix this repository needs
  from its own release waits with it. The change that takes a release up is made soon after the release, while what it
  changed is known.
- **A new Gradle meets the release that builds this repository.** From unit 2 the wrapper cannot move ahead of what
  that release runs on. Where the plugins have to change for a new Gradle, unit 11 takes two steps and one release
  more (assumption A11).
- **One more release in the framework's namespace.** `plugin-and-catalog-modules` (5a) is a release of its own where
  unit 5 is released before it lands. The roadmap of the game client's split counts seven releases a month for each
  Maven Central namespace (section 2), and the framework's two lines share the count of `io.github.spartanlaboratories`
  with every library published under it. A release that waits for the next month holds back 5b, which needs it
  published.
- **The defaults are frozen through `1.x`, the default Kotlin language version among them.** Kotlin 2.5.0 already
  deprecates 2.2, and a later Kotlin will deprecate 2.5. A `2.0.0` of the framework is therefore coming on Kotlin's
  schedule, not on this roadmap's. What waits for it: the default language version, the validator's catalog alias
  ([#19][i19]), the theme as a default ([#22][i22]), and any closed surface opened under R-131.
- **Conventions are still being written by hand while [#15][i15] waits.** GeneralTools' branch and SpartanGraphics both
  built multiplatform conventions in December 2026, the second within two days of the framework's release. Each further
  piece, such as [GeneralTools#17][gt17], [#19][gt19] and [#23][gt23] there, is built once in the library and once in
  [#15][i15].
- **Mixed builds.** From unit 9 to unit 16 WebTools has two sets of conventions. From unit 6 until units 8 and 19
  KotlinBottools keeps a build of its own, and SpartanGraphics keeps a small one for its platform module after unit 15.
  A convention that changes is then changed in two places for those libraries.
- **The first deployment through the publishing plugin.** The release `1.0.0` ran none of the plugin's checks, and
  nothing has been uploaded through the plugin (`14-first-release/consequences.md:185`). The first upload may meet a
  refusal that needs a fix release. Worked in the listed order it is the framework's own, the first release after 5b;
  otherwise it is a library's.
- **CI's load on its mirror of Maven Central** grows with `application-conventions` and with unit 12, each a further
  plugin module with nested-build tests, and from unit 2 CI also asks it for the framework's own release. A mirror
  that throttles or is down fails CI, and Maven Central is then not asked (`5-ci/consequences.md:155-159`). The
  workflow that builds the project site still asks Maven Central alone ([#74][i74]).
- **The two version lines meet.** From unit 12 `build-base` depends on a released `markers-core`, and from 13a a
  release of the framework line builds the markers. Each line then builds on a release of the other, and neither may
  depend on the other's unreleased state: a change that needs both is two releases, the markers' first where the
  framework's needs it. A guard keeps a release of one line from carrying the other: unit 3's alone until 5b, unit 3's
  and the released plugin's between them until 13a, and the released plugin's from then on (section 7.1).
- **One Gradle for every library.** When unit 11 moves the tested Gradle, each library that has already moved is on an
  older Gradle than the framework tests, until its wrapper follows with its pin.
- **Two plugins on a seam that may still change.** If `application-conventions` lands before unit 12, it is built on
  the target seam while the seam is Experimental. Both plugins are in this repository and change with the seam, so no
  build outside it sees the change.
- **A pre-release tool in every library's `check`:** detekt 2.0.0-alpha.7.
- **Breaking changes.** None to the framework's surface. In MyGameTools and in GeneralTools, `markers-core` in the API
  raises the Kotlin a consumer needs to 2.2.0, each in a major release of its own (sections 7.4 and 7.5).
- **Cross-repository.** `SpartanLaboratories/.github`: section 7.10. KotlinBottools, MyGameTools, GeneralTools and
  SpartanGraphics: one move each; WebTools: two. MyGameTools also takes the marker, in its `6.0.0`. MyGameServer and
  MyGameClient: their compilers, and MyGameClient's wrapper. OrganizationPage: the card. MagicBot: its first build
  applies `application-conventions`. No protocol or shared type changes but `@SupportedExtension`. Nine of these
  issues stand in the roadmap of the game client's split as well, whose order has to agree with this one (section 2).
- **Settings outside the tree.** A move that renames or removes a required CI job changes the ruleset of that
  repository's default branch in the same step.
- **The state boards.** Until stage 5 GeneralTools and SpartanGraphics have not moved, and WebTools has moved in part.
  Each reads as delinquent under R-151 unless its board names the unit it waits for (section 7). An application's
  board names the reason, that the framework builds no application, until `application-conventions` has landed, and
  MyGameServer and MyGameClient have no board to carry it yet (section 7). This repository's own build stands in the
  same way until unit 2, and its board names what `build-logic` still holds from then on (section 7.1).

[f-index]: research/README.md
[f-own]: research/own-build-on-a-release.md
[f-pub]: research/publishing-a-plugin-and-a-catalog.md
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
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i63]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/63
[i65]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65
[i67]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i71]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71
[i73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[i74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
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
[sg-roadmap]: https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/plans/22-split-game-client/architecture.md
[sui2]: https://github.com/SpartanLaboratories/SpartanUI/issues/2
[mb2]: https://github.com/SpartanLaboratories/MagicBot/issues/2
[op54]: https://github.com/SpartanLaboratories/OrganizationPage/issues/54
[op118]: https://github.com/SpartanLaboratories/OrganizationPage/issues/118
