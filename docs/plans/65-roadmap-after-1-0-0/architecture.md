# Systems design: the roadmap after 1.0.0

Covers: [SpartanLaboratories/SpartanLabsBuildFramework#65](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65),
"Roadmap after 1.0.0".

This document orders the work that follows the framework's first release: the open issues of this repository and the
move of each of the organization's libraries onto the framework, as one roadmap. It designs no unit: each unit has, or
gets, an issue of its own, and its design or plan is written there.

Status: systems design — implementation plans to follow.

Related: the framework's design, [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md),
whose section 4 (the follow-ups F1 to F10) and section 8 (each library's build logic, file by file) this roadmap
continues; what that work left, in
[`../1-jvm-build-framework/consequences.md`](../1-jvm-build-framework/consequences.md) and in each unit's
`consequences.md` beside it; its research index,
[`../1-jvm-build-framework/research/README.md`](../1-jvm-build-framework/research/README.md); and the
[README](../../../README.md), which says how a library applies the framework. A path below that starts with a number
or with `research/`, such as `8-publishing-plugin/consequences.md`, is under `../1-jvm-build-framework/`. A path in
another repository is given from that repository's root, in the paragraph or row that names the repository.

## 1. Requirements

One ordered roadmap over two bodies of work:

- **The open issues of this repository**, twenty at the baseline: for each, what it depends on, what it belongs with,
  when it lands and why, or that it waits or can be closed.
- **The move of each library onto the framework `1.0.0`**: for each repository of the organizations SpartanLaboratories
  and SpartanLabsGaming, whether it is a candidate; for each candidate, its place in the order, what it needs from the
  framework first, and the risks of its move.

The two are one order: what the libraries need decides which framework issues come first.

**Acceptance criteria:**

1. Every issue open at the baseline has a place: a unit with an order, or a named reason to wait or to be closed.
2. Every public repository of the two organizations has a verdict.
3. Every statement about a build names the file it was read in, at the commit section 2.3 gives, and every statement
   about an issue names the issue.
4. Work that has no issue is named as new, with the repository its issue belongs in.
5. Each open choice of scope, of order or of a tier stands in section 12, with its options and a recommendation. None
   is made here.
6. The document changes no code and files no issue.

## 2. Current state

Baseline: `main` at `4236194`. The issue lists of every repository named here were read on 2026-12-24, and each other
repository at the commit section 2.3 gives.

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
- **This repository's own build.** `build-logic` builds every module, and nothing here takes the released artifacts as
  Maven Central serves them ([#23][i23]).
- **CI.** The push of `095ffaa` to `main` on 2026-12-24 failed in `Nested builds (integrationTest)` and
  `Plugin tests (TestKit)`: the reports of its nested builds hold Maven Central's answer 429 to requests for the Kotlin
  standard library and Dokka's modules
  ([the run](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/51486812388), [#46][i46]).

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
| [#46][i46] | CI: Maven Central answers 429 to the nested builds and to the API docs job | CI | — |
| [#56][i56] | The publication convention gives a plugin module without Kotlin a javadoc jar from a task it never registers | This build; latent | A module of that kind, which this build does not have |
| [#57][i57] | This build does not refuse a release of one module beside an upload of another | This build | — |
| [#63][i63] | The umbrella-jar check passes a module name that matches no folder | A fix to a published check | — |

### 2.3 The repositories

The public repositories of the two organizations, as GitHub listed them on 2026-12-24. Where a local checkout was behind
its default branch, the commits between change only files under `docs/`, so the build files read are the default
branch's.

| Repository | What it is | Gradle | Kotlin | Its own conventions | What it publishes | Read at |
|---|---|---|---|---|---|---|
| KotlinBottools | A library of six JVM modules, one of them an umbrella | 9.7.1 | 2.5.0-RC | `build-logic`: detekt 2.0.0-alpha.6, the validator 0.18.2, the Maven publish plugin 0.37.0, the output checks the framework took over, and a check that no test fixtures are published | Nothing yet: `1.0.0-SNAPSHOT` | `8224a77` |
| WebTools | A library of three JVM modules and two multiplatform modules, with two unpublished compile checks | 9.7.1 | 2.2.0 | `build-logic`: the Maven publish plugin 0.36.0, the validator on the multiplatform modules, no detekt, a Java floor of 11 with its check | Each module at its own version: `webtools-udp` 2.0.1a; `webtools-scraping`, `webtools-browser` and `webtools-http` 1.0.0a; `webtools-feeds` 1.0.0 | `7a580e4` |
| MyGameTools | A library of four JVM modules, one of them an umbrella | 9.7.1 | 2.2.0 | `build-logic`: the Maven publish plugin 0.36.0, no validator, no detekt, a JDK 23 toolchain with no Java floor, five test levels | `io.github.spartanlabsgaming:gametools` and its three modules, 5.1.0 | `2c3a718` |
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

### 2.5 What the libraries' builds hold that the framework does not

| What | Where it exists today | In the framework at `1.0.0` | On this roadmap |
|---|---|---|---|
| A Kotlin floor for consumers: the language and API version, and the standard library pinned to match | The markers' convention here (`build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts:31`, `gradle/build.versions.toml:11`); GeneralTools' branch (`gradle/libs.versions.toml:13-17`, `:33`); SpartanGraphics (`gradle/libs.versions.toml:7`, `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Floor.kt:55-58`, `build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts:34-35`) | The two version settings; nothing for the standard library | New: `kotlin-consumer-floor` |
| Test fixtures kept out of a publication, with a check | KotlinBottools (`bottools-core/build.gradle.kts:3`, `build-logic/src/main/kotlin/bottools.published-library.gradle.kts:70-73`, `:122-132`) | Nothing | New: `test-fixtures` |
| Test fixtures published as a variant, on purpose | WebTools' `webtools-http` (`webtools-http/build.gradle.kts:73-101`) | Nothing | New: `test-fixtures` |
| Conventions for a multiplatform module | WebTools (`webtools.kotlin-multiplatform-library.gradle.kts`), GeneralTools' branch (`generaltools.kotlin-multiplatform-library.gradle.kts`), SpartanGraphics (`spartangraphics.kmp-library.gradle.kts`), and the markers' convention here | The publishing plugin refuses the module | [#15][i15] |
| A compile check of shared code, for a multiplatform module whose only target is the JVM: an unpublished module beside it compiles its shared sources for JavaScript | WebTools, for two modules (`build-logic/src/main/kotlin/webtools.kotlin-common-check.gradle.kts:1-4`); the markers here (`build-logic/src/main/kotlin/buildframework.common-check.gradle.kts:11-13`) | Nothing | Section 12, consideration 11 |
| The Kotlin plugin's own ABI validation | GeneralTools' branch (`generaltools.kotlin-multiplatform-library.gradle.kts:69`), SpartanGraphics (`build-logic/src/main/kotlin/com/spartanlabs/graphics/build/PublicApi.kt:18-29`) | The binary-compatibility validator | [#19][i19], and the tool [#15][i15] builds on |
| One API reference over the modules, with a check of it | KotlinBottools (`build.gradle.kts:24`, `:45-62`), WebTools, MyGameTools and SpartanGraphics, each by hand | The root block of the README | [#17][i17] |
| A platform (BOM) module, with a coverage check | SpartanGraphics (`graphics-bom/build.gradle.kts`, `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/VerifyBomCoverage.kt`) | The publishing plugin refuses the module | Section 12, consideration 6 |
| An application's build | MyGameServer, MyGameClient, OrganizationPage's server; MagicBot when its code arrives | Nothing | Section 12, consideration 2 |
| A harness for tests that start a nested build | KotlinBottools and WebTools, each a copy under `build-logic/src/test/`; this repository's `test-harness`, ported from both and unpublished | Not published | Section 12, consideration 7 |

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| A1 | Maven Central serves the five artifacts with every file a library's build asks for: the plugin markers, the catalog's `.toml`, the module metadata. The record of [#14][i14] names each artifact as released; no build but the release has resolved them yet. | [#23][i23] meets it first, in this repository, and a fix release comes before any library's move. |
| A2 | KotlinBottools' skip of its test-fixtures variants works on top of the publishing plugin's own publication, as [KotlinBottools#89][kb89] expects. Nothing has tried the two together. | `test-fixtures` moves ahead of KotlinBottools' move, or that move keeps KotlinBottools' own publishing convention until then. |
| A3 | The Kotlin plugin's ABI validation still needs its opt-in in the Kotlin release the framework carries, as it does in 2.5.0. | [#19][i19] stops waiting and moves ahead of [#15][i15], which then builds on it. |
| A4 | Kotlin keeps language version 2.3 usable for as long as a library holds a floor of 2.3. | A floor of 2.3 rises with the Kotlin release that drops it, in a major release of each library that promised it. The markers line makes the same assumption (`11-markers/consequences.md:278`). |
| A5 | No library has a release date this order has to meet. | The stage that library sits in moves, and what depends on it moves with it: section 12, considerations 3 and 4. |
| A6 | SpartanUI's first code and MagicBot's first code are written after the units they need: [#15][i15] for SpartanUI, the outcome of consideration 2 for MagicBot. | Each writes conventions of its own first, as SpartanGraphics did, and moves later at a higher cost. |
| A7 | No move needs a change to the framework beyond the units named here. Each library was read at the level of its build scripts; none was tried on the framework. | The move's own plan names the change, and it becomes a unit: before the move if it blocks it, after it if the library can carry the difference. |

## 4. Non-goals

- **No unit's design.** Setting names, task names, file lists and tests belong to each unit's own design or plan.
- **No dates and no version numbers.** R-150 gives each release its number from what it changes. Section 10.2 says only
  which kind of release a unit rides.
- **No library's own roadmap.** KotlinBottools' phases, GeneralTools `3.0.0`, SpartanGraphics' steps to its first
  release and MyGameTools' next major release are named only where a move attaches to them.
- **Module kinds no library has.** The Android and web device-family modules R-133 names (`-android`, `-web`), and a
  library's own Gradle plugin or version catalog. No unit here builds for them.
- **The carried tools' routine moves.** A new Kotlin, Dokka, detekt or Maven publish plugin is a release of the
  framework each time, not a unit of this roadmap. Section 11 says what such a release means for the libraries.
- **Left for later, by name:** section 10.3.

## 5. System inventory

The systems of this design are streams of work. Each has one responsibility, and each unit of section 10 belongs to
one.

| Stream | Responsibility | Units | Does not own |
|---|---|---|---|
| Ground | This repository's CI and own build carry every later unit | [#46][i46], [#23][i23], [#57][i57]; waiting: [#39][i39], [#56][i56] | What the plugins give a library |
| Published fixes | A defect in what is already published is fixed in the `1.0` line | [#63][i63], and the half of [#37][i37] that does not wait | New settings |
| Test hygiene | The framework's own tests fail where they should and sit where they belong | [#26][i26] with [#27][i27]; [#38][i38] with [#35][i35] | Anything published |
| Boards | The state board says what each system is and where it stands | [#29][i29] | — |
| The consumer contract | What a library promises those who compile against it beyond its API: the Kotlin they need, and whether its test support ships | New: `kotlin-consumer-floor`, `test-fixtures` | The Java floor, which exists |
| Multiplatform | A multiplatform module builds and publishes through the framework | [#15][i15], [#20][i20]; new: `gradle-version` | Android and web device families |
| The library level | What a library states once for all its modules: its settings file, its root script, the values its modules share, its theme | [#22][i22], [#21][i21], [#17][i17] with [#18][i18]; [#16][i16] | A module's own conventions |
| Carried tools | The tool behind a Stable Core name changes and the name stays | [#19][i19] | Routine version moves |
| The moves | Each library builds on the framework, and its own conventions go | One or two units for each library: section 7 | The framework's code |
| Organization rules | The rules and the release process say what the builds now do | New, in `SpartanLaboratories/.github`: `release-process`, `logging-rule`; the edits that ride a unit: section 7.10 | — |

**Why these issues belong together:**

- [#26][i26] and [#27][i27] change how one class of the harness reports a failure.
- [#38][i38] and [#35][i35] are both tests on the in-memory project.
- [#63][i63] and the interim half of [#37][i37] are the only open defects in published code, and make one fix release.
- [#17][i17] and [#18][i18] are one design. Both name the `apply false` lines, and the toolchain resolver that
  [#17][i17] lists is a settings plugin, which only a library's settings can apply.
- [#39][i39] and [#56][i56] are branches of one convention for kinds of module this build does not have.
- [#15][i15] holds three things that cannot land apart: the plugin, the publishing plugin's support for the module kind,
  and the target seam's graduation.

## 6. Interactions

A solid arrow reads "has to land before". A dotted arrow reads "lands before, for what it shows or saves". A dotted line
with no arrow joins two units that are designed with each other in view. An arrow into the box of the moves holds for
each move in it.

```mermaid
flowchart TD
  subgraph ground["Stage 1: ground"]
    F46["#46 CI's dependency resolution"]
    F23["#23 built by the latest release"]
    F57["#57 release guard of this build"]
    RP["release process, new, in .github"]
    FIX["#63 and #37: first fix release"]
  end

  subgraph contract["Stage 3: the consumer contract"]
    FLOOR["Kotlin consumer floor, new"]
    FIXT["test fixtures, new"]
  end

  subgraph multi["Stage 5: multiplatform"]
    GRADLE["Gradle version, new"]
    F15["#15 multiplatform library plugin"]
    F20["#20 markers for JavaScript and Wasm"]
  end

  subgraph level["Stage 6: the library level"]
    F22["#22 theme"]
    F21["#21 shared values"]
    ROOT["#17 with #18: root and settings"]
    F16["#16 umbrella of the plugins"]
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

  F46 -.-> F23
  F57 -.-> FIX
  F57 -.-> F20
  F23 -.-> KB
  FIX -.-> KB
  RP --> moves
  KB -.-> FIXT
  KB -.-> F21
  KB -.-> ROOT
  FLOOR -.-> F15
  FLOOR --> WTJ
  FLOOR -.-> MGT
  FLOOR --> GT
  FLOOR --> SG
  WTJ -.-> MGT
  F15 --> GT
  F15 --> SG
  F15 --> WTM
  F20 --> GT
  GRADLE --> SG
  FIXT --> WTM
  WTJ --> WTM
  F15 -.-> ROOT
  F22 -.-> ROOT
  F21 -.-> ROOT
  ROOT -.-> F16
  F15 -.- F19
```

What the arrows rest on:

- **CI before more of it resolves from Maven Central.** [#23][i23] adds the framework's own artifacts to what CI
  resolves there, and every later unit lands through the same jobs ([#46][i46]).
- **This repository meets its release before a library does.** [#23][i23] applies the plugins through the catalog and
  Maven Central, as the README tells a library to. A fault there is found in two small modules, not in a library's move.
- **[#23][i23] changes what builds the harness, so [#38][i38] follows it.** The JVM library plugin brings logback to a
  module's tests (`README.md:215-217`), and [#38][i38] needs a test JVM without it. If the plugin cannot leave it out,
  [#38][i38] names a setting the framework lacks.
- **The release guard before the next release.** The two version lines moved together once. The first fix release moves
  the framework line and leaves `markers-core` at `1.0.0`, and [#20][i20] releases the markers alone. Until [#57][i57]
  such a release depends on naming each module's task by hand.
- **The release process before a library releases through the publishing plugin.** It finds a published module by the
  module's `coordinates(...)` call, which a module on the publishing plugin does not make (section 7.10).
- **The first move is the evidence for three designs.** What KotlinBottools still carries after its move (section 7.2)
  is the list `test-fixtures`, [#17][i17] and [#21][i21] have to cover.
- **The floor before the multiplatform plugin, and before a released library moves.** It belongs to the base plugin's
  settings, which both target plugins read. Three multiplatform builds hold one today: the markers' here, GeneralTools'
  branch and SpartanGraphics (section 2.5). None of them can move without it, and the plugin they move onto is designed
  with it in place.
- **[#15][i15] and [#19][i19] meet at the ABI tool.** Two of the three multiplatform builds already use the Kotlin
  plugin's own validation. [#15][i15]'s design says which tool a multiplatform module gets, so that [#19][i19] does not
  change the same modules' dumps a second time.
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

**What crosses each boundary.** Between a moved library and this repository, one thing: the version of the catalog in
the library's settings, which the library moves (`README.md:37-39`). The artifacts come from Maven Central, and the two
builds share no code. Between the units, order alone, except where one adds a setting the next reads: the floor, in the
base plugin's settings, which the multiplatform plugin reads as the JVM library plugin does.

## 7. Integration with existing systems

Section 8 of [the framework's design](../1-jvm-build-framework/architecture.md#8-integration-with-existing-systems)
gives a verdict for each file of each library's build logic. The files it names are in place at the commits of section
2.3, and its verdicts stand, with three changes: KotlinBottools has two files more (section 7.2); SpartanGraphics' build
logic is on its default branch (section 7.6); and GeneralTools' `master` has no build logic, so its rows are the
branch's (section 7.5). This section adds the order, what each move needs first, and its risks.

**How a move is proved.** R-12's paragraph on a build file moved onto shared build logic governs each move, as section
8.7 of the framework's design records: a module whose code the move leaves untouched is shown unaffected by what it
publishes before and after, with each difference named, and not by running its test suites again.

**The state boards.** With the framework at `1.0.0`, R-151 reads a repository that builds on conventions of its own and
gives no reason as delinquent. Until its move, or where it does not move, a repository's board records its build as
declined, with the reason: the unit it waits for, or that the framework builds no module of its kind. After a move that
leaves conventions of the library's own, the board records the build as augmented, and each thing left as an addition.
The issues for those records are open here ([#29][i29]) and in three libraries ([KotlinBottools#74][kb74],
[WebTools#116][wt116], [MyGameTools#156][mgt156]).

### 7.1 This repository's own build

| Convention in `build-logic` | Applied by | Verdict |
|---|---|---|
| `buildframework.kotlin-jvm`, `buildframework.test-sets`, `buildframework.nested-build-tests` | `test-harness`, `acceptance-tests` | In scope now: [#23][i23] puts both modules on the released JVM library plugin |
| `buildframework.kotlin-jvm`, `buildframework.test-sets`, `buildframework.publication` | `build-catalog` | Stays: a version catalog is no kind of module the framework builds |
| `buildframework.plugin-module`, `buildframework.publication`, with the two test conventions | `build-base`, `build-jvm-library`, `build-publishing` | Stays: a Gradle plugin module is no kind of module the framework builds |
| `buildframework.multiplatform-library`, `buildframework.markers-line`, `buildframework.common-check` | `markers-core`, `markers-core-commoncheck` | Named follow-up of [#15][i15]: once a release holds the multiplatform plugin, it can build the markers, as [#23][i23] has a release build the two test modules. [#15][i15]'s design says whether. [#20][i20] lands on `build-logic` either way, and gives `markers-core` the second target that ends the need for `markers-core-commoncheck` |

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
  | The tests of its own root scripts, workflows, strict-pin consumer and site, and the harness they run on (`build-logic/src/test/kotlin/com/spartanlabs/testing/support/bottools/buildlogic/`) | Section 12, consideration 7 |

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
    set for the occasion. Otherwise the step is WebTools' first release.

### 7.3 WebTools: its JVM modules second, its multiplatform modules after #15

- **Verdict.** A candidate, in two moves. Neither has an issue. Whether it is two moves or one is consideration 4.

**The JVM modules** (`webtools-udp`, `webtools-scraping`, `webtools-browser`):

- **Needs first.** `kotlin-consumer-floor`, unless consideration 1 goes the other way: MyGameTools compiles against
  WebTools with Kotlin 2.2.0, and at the framework's defaults a new WebTools release needs 2.4. The release process
  (section 7.10).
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
  - It is likely the first library to release through the publishing plugin, and so the first to meet Maven Central's
    answer to such a deployment.
  - R-134's worked example names WebTools' constant and task, and changes with this move (section 7.10).

**The multiplatform modules** (`webtools-http`, `webtools-feeds`, and the two compile checks):

- **Needs first.** [#15][i15]. The published half of `test-fixtures`, for `webtools-http`
  (`webtools-http/build.gradle.kts:73-101`).
- **Attaches to.** [WebTools#107][wt107], which splits each multiplatform library into a core module and device-family
  modules. A split made on the framework's plugin shapes the modules once.
- **What stays its own.** The two compile checks and their convention, `webtools.kotlin-common-check`, unless
  consideration 11 takes the kind into the framework. [WebTools#107][wt107] keeps both checks, on the core modules.
- **Risks.** Released modules change their build under a published API, and their API dumps move from the validator to
  the tool [#15][i15] builds on.

### 7.4 MyGameTools: third; all JVM; the largest move

- **Verdict.** A candidate, in one move. It has no issue.
- **Needs first.** Nothing from the framework blocks it. `kotlin-consumer-floor` if it holds a floor for its consumers.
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
- **Settles.** [MyGameTools#147][mgt147], the Java floor; [MyGameTools#153][mgt153], the umbrella guards over two
  modules; [MyGameTools#157][mgt157], the POM's `git://` address. It meets [MyGameTools#133][mgt133], on the test
  levels. [MyGameTools#127][mgt127] has to land before it: an unresolved KDoc link fails the framework's API reference.
- **Two parts with two version effects.** The build's move changes no API. Replacing its copy of `@SupportedExtension`
  (`gametools-core/src/main/kotlin/com/spartanlabs/gaming/annotation/SupportedExtension.kt`) with `markers-core` changes
  a package in a published API, which is a major release under R-150. Its own design says whether both land in its next
  major release or the marker follows the build.
- **Risks.** It has the most edits to source of any move: modifiers, KDoc, findings. Its consumers lag: MyGameServer's
  compiler reads no library Kotlin 2.5.0 compiles, and MyGameClient's only one at the deprecated 2.2 (section 2.4). Both
  pin `gametools` 5.0.0 and are untouched until they take a newer one; each moves its compiler before it does
  ([MyGameServer#15][mgs15]; MyGameClient has no issue for it).

### 7.5 GeneralTools: with its 3.0.0, after #15 and #20

- **Verdict.** A candidate. Which of its two builds moves is consideration 3. It has no issue.
- **State.** `master` is one JVM module on one script, published as 2.2.0 (`build.gradle.kts:8-10`, `:32`). The branch
  for `3.0.0` ([GeneralTools#7][gt7]) is a multiplatform module with conventions of its own, written before the
  framework's release.
- **Needs first**, for the multiplatform build. [#15][i15]. [#20][i20], to replace its copy of the marker, which stands
  in shared code (`src/commonMain/kotlin/generaltools/SupportedExtension.kt` on the branch). `kotlin-consumer-floor`:
  its conventions hold a floor of 2.2.0 for MyGameTools and MyGameClient (`gradle/libs.versions.toml:13-17`). Its
  wrapper moves from 9.0.0 to the framework's Gradle.
- **What [#15][i15] gives it that it would otherwise build by hand.** Three of its open issues, whole or in part:
  [GeneralTools#17][gt17], the root artifact usable from plain Maven, which the markers' convention here already does
  for `markers-core` (`README.md:513-516`); the half of [GeneralTools#19][gt19] that is the Dokka javadoc jar; and
  [GeneralTools#23][gt23], the Java floor and its check. The move also settles [GeneralTools#40][gt40], the POM's
  `git://` address.
- **Risks.** Its `3.0.0` waits for the framework if the move comes first (consideration 3). The marker's new package is
  a breaking change, which `3.0.0` can carry. [GeneralTools#21][gt21] splits the build into a core module and
  device-family modules before `3.0.0`, the shape R-133 asks for, so the move meets both kinds of module.

### 7.6 SpartanGraphics: whole, after #15

- **Verdict.** A candidate, in one move of the whole build. It has no issue.
- **State.** Its `build-logic` is on `main`: SpartanGraphics#3, which built it, closed on 2026-12-23. It is unreleased,
  at `0.1.0-SNAPSHOT` (`gradle.properties`), and its first release is [SpartanGraphics#9][sg9].
- **Needs first.** [#15][i15], for `graphics-core`. `gradle-version`: its wrapper is 9.9.4, past the Gradle the
  framework is tested on and past the range the Kotlin plugin 2.5.0 documents. `kotlin-consumer-floor`. [#20][i20] once
  it marks a seam in shared code.
- **Why not `graphics-desktop` alone, now.** It depends on `graphics-core`, and takes the BOM, the floor and the ABI
  check from the same conventions (`build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts:24-35`). Alone on
  the framework it would change its ABI tool to the validator and back with [#19][i19], while the build kept two
  publishing conventions.
- **What stays its own.** `graphics-bom` and `VerifyBomCoverage.kt`, unless consideration 6 takes platforms into the
  framework; `verifyDokkaSourceSets` (`Docs.kt`) until [#17][i17].
- **Risks.** Its floor is 2.2, which Kotlin 2.5.0 deprecates. Its ABI check is the Kotlin plugin's own, so its move
  depends on the tool [#15][i15] builds on. A move before its first release changes the build of nothing published.

### 7.7 The applications

| Repository | State | Verdict |
|---|---|---|
| MyGameServer | One module with `application` and `kotlin-dsl`, on Kotlin 1.9.24, published to Maven Central (`build.gradle.kts:2-5`, `:32`) | A candidate by its publication alone. The publishing plugin refuses the module while it applies `kotlin-dsl` (`8-publishing-plugin/consequences.md:133`). Its compiler moves first ([MyGameServer#15][mgs15]). Whether an application takes the framework at all is consideration 2 |
| MyGameClient | One module on Kotlin 2.1.20 and Gradle 9.0.0; it publishes nothing | Not a candidate at `1.0.0`: consideration 2 |
| MagicBot | No code yet; an application on `bottools` | Its first build is written once consideration 2 is settled (assumption A6) |
| OrganizationPage | A multiplatform module, a Ktor server and a Kotlin/JS front end; nothing published to Maven Central | Not a candidate at `1.0.0`. It owes the framework its card on the organization's page (`14-first-release/consequences.md:207`), which has no issue |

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
| The organization's release process: it recognises a module the publishing plugin publishes, which declares no `coordinates(...)` ([the framework's design](../1-jvm-build-framework/architecture.md#87-organization-rules-and-documents), section 8.7) | The first library's move, and before it | None open. New: `release-process` |
| R-30: Gradle plugin and task code logs through Gradle's logger. The rule does not say so yet | Nothing; owed since the base plugin | None open. New: `logging-rule` |
| R-104's module-level lines: the publishing plugin applies Dokka and sets the javadoc jar and the theme | KotlinBottools' move | Rides the move. SpartanLaboratories/.github#6 and #32, both open, change the same page |
| R-134's worked example, which names WebTools' constant and its task | WebTools' first move | Rides the move |
| R-133: its lines on convention plugins (R-1091), on the version catalog and on the Maven publish plugin | [#15][i15] | Rides [#15][i15], as the issue says |
| R-104's root-level lines: the API reference over the modules and `apply false` | [#17][i17] | Rides [#17][i17], as the issue says |
| Each library's `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and state board | Its move | In the move (R-135) |

## 8. Extension and stability

Every unit here adds to the framework's surface or leaves it alone. None changes a Stable Core name or default.

| Surface | Unit | Open or closed | Tier |
|---|---|---|---|
| A setting for the Kotlin a library promises its consumers, and a published-output check that holds what is published to it | `kotlin-consumer-floor` | Open by parameter, as `javaFloor` is. Unset, a library publishes what it does today | Stable Core. It is the Kotlin counterpart of `javaFloor`, and three builds already hold such a floor |
| Settings for a module's test fixtures, and the name of a sixth published-output check | `test-fixtures` | Open by parameter. Unset, a module's fixtures are published as Gradle publishes them today, since a changed default is a major release | Stable Core for keeping them out. The tier of publishing them is consideration 5 |
| The plugin id of the multiplatform library plugin, its catalog alias, and the multiplatform module kind in the publishing plugin | [#15][i15] | Closed: names. The plugin reads the same settings as the JVM library plugin | Stable Core for the names. A setting it adds for a target starts in the tier its own design gives it: Experimental until its first library has built against it (R-131) |
| The base plugin's target seam | [#15][i15] | Open: it exists so that another target plugin can be built on the base | It leaves Experimental. Which tier it enters is consideration 9 |
| The new targets of `markers-core` and their artifacts' coordinates | [#20][i20] | Closed | Stable Core, on the markers line. The line's two floors stay; the new artifacts state the Kotlin their consumers need |
| The shipped theme | [#22][i22] | Open: a library's own files still win | Stable Core as an addition a library asks for. As the default of `apiDocs.styleSheets` and `apiDocs.assets` it is a changed default, and waits for a major release |
| Values shared by a library's modules | [#21][i21] | Open by parameter; added without a break, as the issue says | Stable Core |
| The settings plugin's id and the root conventions | [#17][i17] with [#18][i18] | Closed: names | Stable Core for the plugin id. The tier of anything else is their design's to place |
| The Gradle the framework is tested on | `gradle-version` | — | A documented statement, as today |
| The published harness, if consideration 7 takes it | `published-test-harness` | Open: a library's tests call it | Experimental at first: no build outside this repository has used it |
| The compile check of shared code, if consideration 11 takes it | [#15][i15] | Closed: a name a check module applies | Experimental at first: no library has built against the framework's form of it |

## 9. Alternatives considered

- **The multiplatform plugin before any library moves.** It unblocks the most: three libraries and SpartanUI's start.
  It does not come first because it is the largest unit, the floor belongs in the base settings before it, and the
  publishing plugin has not yet met Maven Central through a library. It wins if GeneralTools `3.0.0` or SpartanUI's
  first code has a date the JVM moves would delay: [#15][i15] then follows unit 2 at once, and designs the floor inside
  itself.
- **The library level before the first move**, so that the first move leaves no hand-written root. The first moves are
  the evidence for those conventions, which have to fit at least two different roots, and they unblock nothing: a
  library can carry its root block from the README. It wins only if writing each root twice costs more than designing
  the conventions unseen, and with five libraries it does not.
- **MyGameTools second.** It moves whole, with no mixed build. It is also the largest change to source, and it compiles
  against WebTools. It wins if WebTools waits whole for [#15][i15] (consideration 4).
- **WebTools whole, after [#15][i15].** It spares one build two sets of conventions and a compiler that moves under
  modules that did not. It leaves the organization's most released library on its own conventions through the longest
  stage, and puts off the first release through the publishing plugin. It wins if [WebTools#107][wt107] lands before
  stage 4.
- **Every consumer's compiler first, and no floor.** Consideration 1, option (b).
- **One library finished before the next begins**: KotlinBottools down to no build of its own before WebTools starts.
  What it would still carry waits for `test-fixtures` and [#17][i17], and the second and third moves are evidence for
  both.
- **One branch for the whole roadmap.** Section 10.5.

## 10. Decomposition

This document is the whole of [#65][i65]. The units below are issues of their own, in the repository each row names,
and none is a part of [#65][i65].

### 10.1 The units, in order

"After" in the last column is order, for the reason section 6 gives; every other entry is a need.

| # | Slug | Where | Issue | Scope | Depends on |
|---|---|---|---|---|---|
| | **Stage 1: ground** | | | | |
| 1 | `ci-dependency-resolution` | This repository | [#46][i46] | CI resolves what its builds and nested builds need without Maven Central throttling a job into failure | — |
| 2 | `self-hosting` | This repository | [#23][i23] | `test-harness` and `acceptance-tests` built by the released JVM library plugin from Maven Central; the Dependabot file that moves the pin | After 1 |
| 3 | `own-release-guard` | This repository | [#57][i57] | This build refuses a release of one module beside an upload of another | — |
| 4 | `release-process` | `SpartanLaboratories/.github` | New | The release process recognises a module the publishing plugin publishes | — |
| 5 | `first-fixes` | This repository | [#63][i63], [#37][i37] | The umbrella check reports a module folder that does not exist; the JVM library plugin's limit under isolated projects is stated, or fails early. Released as the first fix release | After 3 |
| | **Stage 2: the first library** | | | | |
| 6 | `move-kotlinbottools` | KotlinBottools | [KotlinBottools#89][kb89] | Its six modules on the JVM library and publishing plugins; `markers-core` for its marker; a smaller build of its own for what section 7.2 lists | 4; after 2 and 5 |
| | **Stage 3: the consumer contract** | | | | |
| 7 | `kotlin-consumer-floor` | This repository | New | The Kotlin a library promises its consumers: the standard library it publishes follows it, and a check holds it | —; consideration 1 decides whether it stands here |
| 8 | `test-fixtures` | This repository | New | A published module's test fixtures: kept out of the publication with a check, or published as a variant on purpose | After 6 |
| | **Stage 4: the released JVM libraries** | | | | |
| 9 | `move-webtools-jvm` | WebTools | New | `webtools-udp`, `webtools-scraping` and `webtools-browser` on the framework; the whole build on its Kotlin and Maven publish plugins; the multiplatform conventions kept | 4, 7 |
| 10 | `move-mygametools` | MyGameTools | New | Its four modules on the framework; the marker with its next major release | 4; 7 if it holds a floor; after 9 |
| | **Stage 5: multiplatform** | | | | |
| 11 | `gradle-version` | This repository | New | The Gradle the framework is built and tested on moves forward, and the README says what a library's wrapper may be | —; consideration 8 decides its shape |
| 12 | `multiplatform-library-plugin` | This repository | [#15][i15] | The plugin; the publishing plugin's multiplatform module kind; the target seam out of Experimental; R-133 revised | After 7 |
| 13 | `markers-web-targets` | This repository, the markers line | [#20][i20] | JavaScript and Wasm targets of `markers-core` | After 3 |
| 14 | `move-generaltools` | GeneralTools | New | The multiplatform build of `3.0.0` on the framework; its marker replaced | 4, 7, 12, 13; consideration 3 |
| 15 | `move-spartangraphics` | SpartanGraphics | New | The whole build on the framework before its first release; the BOM as consideration 6 leaves it | 4, 7, 11, 12 |
| 16 | `move-webtools-multiplatform` | WebTools | New | `webtools-http` and `webtools-feeds` on the framework; of its `build-logic`, only what consideration 11 leaves it | 4, 8, 9, 12 |
| | **Stage 6: the library level** | | | | |
| 17 | `organization-theme` | This repository | [#22][i22] | The organization's Dokka theme shipped, for a library to ask for | — |
| 18 | `shared-values` | This repository | [#21][i21] | Values stated once for all of a library's modules | After 6 |
| 19 | `library-root` | This repository | [#17][i17], [#18][i18] | One design for what a library writes outside its modules, the settings plugin and the root conventions, in two landings | After 6, 12, 17 and 18 |
| 20 | `roots-adopt` | Each moved library | New, one in each | Its hand-written root block, its copy of the theme and its repeated values go | 19 |
| | **Beside the stages, at any time** | | | | |
| — | `harness-workspace-failures` | This repository | [#26][i26], [#27][i27] | The harness's workspace returns the failures it promises, and lets an `Error` through | — |
| — | `in-memory-plugin-tests` | This repository | [#38][i38], [#35][i35] | The in-memory project helper tested in its own module; a smoke test of behaviour in two plugins' gating sets | After 2 |
| — | `board-system-types` | This repository | [#29][i29] | The system type and adoption state of the board's entries | — |
| — | `logging-rule` | `SpartanLaboratories/.github` | New | R-30 says how Gradle plugin and task code logs | — |
| — | `organization-page-card` | OrganizationPage | New | The framework's card on the organization's page | — |
| — | `consumer-compilers` | MyGameServer, MyGameClient | [MyGameServer#15][mgs15]; new in MyGameClient | Each application's compiler moves to a Kotlin that reads what `gametools` is next compiled at | — |

**Landing order:** as numbered. Units 3 and 4 do not wait for 1 and 2. Unit 17 depends on nothing and unit 18 follows
unit 6 alone, so both may land long before stage 6; they stand there because only unit 19 waits for them. Units 12 and
13 are built side by side. Stage 5 comes before stage 6 because it frees three libraries and stage 6 frees none.

### 10.2 The releases the order implies

- Units 1 to 3, and this repository's units beside the stages, move no version of the framework: none changes what
  it publishes (R-150).
- Unit 5 is a fix release of the framework line. What a check reports is no part of the surface (`README.md:169-173`).
- Units 7 and 8 are feature releases: new settings and a new check name.
- Unit 12 is a feature release: a new plugin id and a new catalog alias. Its CHANGELOG records the seam's graduation
  (R-131).
- Unit 13 is a feature release of the markers line alone.
- Units 17 to 19 are feature releases.
- Each move is a release of its library, whose kind the library's own design gives it. Where it replaces the library's
  marker in a published API, it is a major release.

### 10.3 What waits, and for what

| Issue or item | Waits for | Then |
|---|---|---|
| [#19][i19] | A Kotlin release whose ABI validation needs no opt-in (assumption A3) | It lands as a carried tool's move. It ends [#37][i37], and the validator's two limits go with the validator: a library module below another, and a Java floor above 22 (`README.md:290-296`) |
| The rest of [#37][i37] | [#19][i19] | Closed by it. No build read here has a library in its root project with a project below it |
| [#16][i16] | Unit 19 | Closed if the settings plugin gives a library every plugin from one line; built otherwise (consideration 10) |
| [#39][i39], [#56][i56] | A module of the kind each describes | Answered by the unit that adds one (consideration 10) |
| `platform-modules` | A second library with a BOM (consideration 6) | A new unit after unit 12 |
| `application-conventions`, and the builds of MyGameServer, MyGameClient and MagicBot | Consideration 2 | A new unit, timed by MagicBot's first code |
| `published-test-harness` | Units 6 and 9, which show how many tests stay with a library (consideration 7) | A new unit, or each library keeps its copy |
| The markers built by a release | Unit 12 | [#15][i15]'s design says whether (section 7.1) |

Three recorded gaps have no issue and no unit here, since no move needs them: the workflows' action pins, which a later
change to the Dependabot file of unit 2 can take over (`5-ci/consequences.md:137-139`); a CI job on Windows
(`5-ci/consequences.md:142`); and the repository settings that are set by hand.

### 10.4 What is new

Each row is work with no issue. This document files none.

| Repository | New issue | Unit |
|---|---|---|
| This repository | The Kotlin a library promises its consumers | 7 |
| This repository | Test fixtures of a published module | 8 |
| This repository | The Gradle the framework is tested on | 11 |
| This repository | A platform module; an application's conventions; a published harness | Only as considerations 6, 2 and 7 decide. The compile check of consideration 11 is part of [#15][i15] or of no unit |
| `SpartanLaboratories/.github` | The release process and the publishing plugin | 4 |
| `SpartanLaboratories/.github` | R-30 and Gradle plugin code | `logging-rule` |
| WebTools | The move of its JVM modules; the move of its multiplatform modules | 9, 16 |
| MyGameTools | Its move | 10 |
| GeneralTools | Its move | 14 |
| SpartanGraphics | Its move | 15 |
| MyGameClient | Its compiler's move | `consumer-compilers` |
| MyGameServer | Its move, if consideration 2 gives it one | — |
| OrganizationPage | The framework's card | `organization-page-card` |
| Each moved library | Its root on the framework's conventions | 20, once unit 19 lands |

KotlinBottools' move is the one move with an issue: [KotlinBottools#89][kb89].

### 10.5 The route

The units are issues of their own, in ten repositories. They share no branch, and there is no combined change to
review: each lands on the default branch of its own repository, by itself, in the order above. No unit of the framework
leaves this repository's default branch in a breaking intermediate state:

- Every unit of the framework adds to its surface (a plugin id, a setting whose default keeps today's behaviour, a check
  name, targets of the markers) or changes what a check reports, which is no part of the surface.
- The one seam whose shape may still change, the target seam, is Experimental until unit 12 graduates it, and a change
  to an Experimental seam is no break.

Two units carry a change to a published API that forces a major release, each inside one library: the marker's package
in MyGameTools (unit 10) and in GeneralTools (unit 14). Each of those moves has a design of its own, which states its
route: where the move is planned as more than one unit, a break that lands while units of the same plan are still to
come takes one branch, merged once they all have landed. A unit of the framework whose design finds it needs a changed
default is a major release, and that design states its own route.

## 11. Risks at the systems level

- **One pin under every library.** After the moves a release of the framework reaches each library when its pin moves.
  A carried tool's move brings new findings, a detekt configuration to validate again, new dumps and a newer standard
  library in what the library publishes (`README.md:169-173`). Unit 2 has this repository meet each release first, and
  unit 7 keeps a compiler's move away from the libraries' consumers.
- **The defaults are frozen through `1.x`, the default Kotlin language version among them.** Kotlin 2.5.0 already
  deprecates 2.2, and a later Kotlin will deprecate 2.5. A `2.0.0` of the framework is therefore coming on Kotlin's
  schedule, not on this roadmap's. What waits for it: the default language version, the validator's catalog alias
  ([#19][i19]), the theme as a default ([#22][i22]), and any closed surface opened under R-131.
- **Conventions are still being written by hand while [#15][i15] waits.** GeneralTools' branch and SpartanGraphics both
  built multiplatform conventions in December 2026, the second within two days of the framework's release. Each further
  piece, such as [GeneralTools#17][gt17], [#19][gt19] and [#23][gt23] there, is built once in the library and once in
  [#15][i15].
- **Mixed builds.** From unit 9 to unit 16 WebTools has two sets of conventions. From unit 6 until units 8 and 19
  KotlinBottools keeps a build of its own. A convention that changes is then changed in two places for those libraries.
- **The first deployment through the publishing plugin.** The framework's own release ran none of the plugin's checks,
  and no library has uploaded through it (`14-first-release/consequences.md:185`). The first that does may meet a
  refusal that needs a fix release.
- **CI's load on Maven Central** grows with unit 12, a fourth plugin module with nested-build tests, and would double
  under consideration 8, option (b). Unit 1 is sized for that, not for today's jobs alone.
- **A pre-release tool in every library's `check`:** detekt 2.0.0-alpha.7.
- **Breaking changes.** None to the framework's surface. The marker's package in MyGameTools and in GeneralTools, each
  in a major release of its own.
- **Cross-repository.** `SpartanLaboratories/.github`: section 7.10. KotlinBottools, MyGameTools, GeneralTools and
  SpartanGraphics: one move each; WebTools: two. MyGameServer and MyGameClient: their compilers. OrganizationPage: the
  card. No protocol or shared type changes but `@SupportedExtension`.
- **Settings outside the tree.** A move that renames or removes a required CI job changes the ruleset of that
  repository's default branch in the same step.
- **The state boards.** Until stage 5 GeneralTools and SpartanGraphics have not moved, and WebTools has moved in part.
  Each reads as delinquent under R-151 unless its board names the unit it waits for (section 7).

## 12. Considerations

Each is an open choice of scope, of order or of a tier, with its options and a recommendation. None is settled above:
where the order depends on one, the unit says so.

1. **The Kotlin a moved library's consumers need.** At the framework's defaults a library is compiled at language
   version 2.5 and publishes the standard library 2.5.0, so its consumers need Kotlin 2.4 or later. MyGameTools (2.2.0),
   MyGameClient (2.1.20) and MyGameServer (1.9.24) compile against the organization's libraries with older compilers
   (section 2.4).
   - (a) A library keeps the floor it has when it moves, and raises it only in a major release of its own. The
     framework gains the half of a floor it lacks (unit 7).
   - (b) Every library moves at the defaults, and each consumer in the organization moves its compiler to 2.4 or later
     first. No new setting. Each released library's move then drops consumers it serves today.
   - (c) Each library chooses.

   **Recommendation: (a).** Three builds hold such a floor today (section 2.5): the markers, which promise theirs as
   Stable Core, and GeneralTools' branch and SpartanGraphics, which [#15][i15] serves. The framework therefore needs
   the setting whichever way the JVM libraries go. A library's floor value stays its own: one at 2.2 today chooses
   between 2.2 with Kotlin's deprecation warning and 2.3, which drops consumers on Kotlin 2.1. **It decides** where
   unit 7 stands and whether units 9 and 10 wait for it.

2. **Applications.** MyGameServer, MyGameClient, OrganizationPage's server and the planned MagicBot are applications.
   The framework builds libraries: explicit API mode and an API dump mean little to an application, and the test sets
   come only with a plugin that brings a Kotlin target (`README.md:215-217`).
   - (a) Not for now. Each application's board records its build as declined, since the framework builds no application,
     and MyGameServer keeps its own publication.
   - (b) A plugin for a JVM application, the new unit `application-conventions`: the base plugin, Kotlin/JVM, the test
     sets and the Java floor, without explicit API mode or the API dump. It would use the target seam before
     [#15][i15] does.
   - (c) An application applies `build-base` beside its own Kotlin plugin, which gives it the toolchain and detekt today
     and nothing else.

   **Recommendation: (b), timed by MagicBot:** built before MagicBot's first code, so that the organization's next
   application writes no conventions of its own; and (a) until then for the two game applications, each of one module.
   MyGameServer's README calls it a prototype (`README.md:14` there). Whether it goes on publishing to Maven Central is
   its own question, for its move. **It decides** `application-conventions` and the verdicts of section 7.7.

3. **GeneralTools: which build moves, and whether its `3.0.0` waits for [#15][i15].**
   - (a) Only the `3.0.0` build moves, once units 12 and 13 are released, and `3.0.0` is the first release through the
     multiplatform plugin. `master` stays as it is.
   - (b) `master` moves now, the smallest move there is: one module, and a release of the `2.x` line through the
     publishing plugin soon. The `3.0.0` build moves later.
   - (c) `3.0.0` is released on its own conventions without waiting, and moves afterwards.

   **Recommendation: (a).** Three of GeneralTools' open build issues are things [#15][i15] gives every multiplatform
   library (section 7.5), so (c) builds them twice, and (b) spends edits for explicit API mode and detekt on sources the
   branch moves. (c) if `3.0.0` is wanted before unit 12 can be released. **It decides** whether unit 14 or unit 15 is
   the first multiplatform move.

4. **WebTools: its JVM modules in stage 4, or the whole build after [#15][i15].** The framework's design has the JVM
   modules move first. Reading the build shows the cost: one Kotlin plugin serves the whole build, so the multiplatform
   modules compile with 2.5.0 from the first move, on WebTools' own conventions (section 7.3).
   - (a) Two moves: units 9 and 16.
   - (b) One move after unit 12, together with the split of [WebTools#107][wt107].

   **Recommendation: (a),** with the floor of unit 7 held in WebTools' own multiplatform convention until unit 16. (b)
   if [WebTools#107][wt107] is to land before stage 4. **It decides** whether MyGameTools moves second.

5. **Test fixtures: both halves, or keeping them out only.**
   - (a) Both. A module's fixtures are kept out of its publication with a check, as KotlinBottools has it, or published
     on purpose, as `webtools-http` has it and [KotlinBottools#17][kb17] plans it.
   - (b) Keeping them out only. A library that publishes fixtures does so in its own script.

   **Recommendation: (a).** `webtools-http` cannot leave its own conventions otherwise. Keeping them out is Stable Core
   at its release. Publishing them starts as Experimental: one hand-built variant on a multiplatform module is all the
   evidence there is.

6. **A platform (BOM) module.** `graphics-bom` is the only one, and the publishing plugin refuses the kind. R-133 gives
   every multiplatform library several artifacts, so more may follow.
   - (a) It stays SpartanGraphics' own, with its publishing convention reduced to that module and its coverage check.
   - (b) The publishing plugin learns the kind, with a coverage check: the new unit `platform-modules`, after unit 12.

   **Recommendation: (a) now, (b) when a second library has one.** SpartanGraphics then keeps a small `build-logic`
   after its move.

7. **A published test harness.** After its move a library still tests its own scripts, workflows and site in nested
   builds, on a harness of its own (section 2.5).
   - (a) Each library keeps its copy.
   - (b) The framework publishes its harness, Experimental at first: the new unit `published-test-harness`. It would be
     the first plain Kotlin/JVM module this build publishes, which is what [#39][i39] asks about.

   **Recommendation: settle it after units 6 and 9,** which show how many such tests stay with a library; (b) if both
   keep tests that start nested builds. [KotlinBottools#89][kb89] already keeps the checks that stay there with their
   tests.

8. **Gradle: one tested version that libraries align with, or a tested range.** KotlinBottools' predecessors aside,
   the wrappers of the builds in section 2.3 stand at 9.0.0, 9.7.1, 9.8.0 and 9.9.4, and the framework is tested on
   9.7.1.
   - (a) One version. The framework names the Gradle it is tested on and moves it forward on purpose, and a library's
     wrapper is that version at its move.
   - (b) A range. The framework's nested-build tests run on its oldest and its newest supported Gradle.

   **Recommendation: (a).** Option (b) doubles the nested builds [#46][i46] is about. Under (a), unit 11 takes the
   framework's Gradle to SpartanGraphics' or past it before unit 15, either with the Kotlin plugin's next move or
   outside the range the Kotlin plugin 2.5.0 documents; unit 11 says which. It also meets the two faults a newer Gradle
   is recorded to bring to this build (`13-project-site/consequences.md:171`,
   `3-repository-build/consequences.md:154-156`).

9. **The tier the target seam enters when it leaves Experimental.** [#15][i15] graduates it.
   - (a) Stable Core, with no new dependency.
   - (b) Supported Extension, marked with `@SupportedExtension` from `markers-core`. `build-base` then depends on a
     released `markers-core`, the first dependency between the two version lines
     ([the framework's design](../1-jvm-build-framework/architecture.md#9-extension-and-stability), section 9).

   **Recommendation: (b).** What the framework is for is what a library reaches: the settings and the checks. A target
   plugin built on the base is a need beside that, and R-131 gives a seam for such a need this tier, with the same
   guarantee as Stable Core. Its cost is the dependency between the two version lines. [#15][i15]'s design places the
   seam; it stands here because a tier is never defaulted.

10. **Issues that wait with nothing to act on.** [#16][i16] waits for more plugins, and after unit 19 the settings
    plugin gives a library every plugin from one line, which is what [#16][i16] is for. [#39][i39] and [#56][i56] each
    describe a kind of module this build does not have. For each: keep it open until its subject exists, or close it
    with the reason and let the unit that brings the subject ask again.

    **Recommendation:** close [#16][i16] when unit 19's design confirms it is covered. Keep [#39][i39] open only if
    consideration 7 goes to (b), which gives it its module, and close it and [#56][i56] with the reason otherwise.

11. **A compile check of shared code, for a multiplatform module whose only target is the JVM.** Such a module accepts
    JVM API in its shared sources, so an unpublished module beside it compiles those sources for JavaScript. WebTools
    has two, and keeps them after its split ([WebTools#107][wt107]); the markers have one until [#20][i20] gives them a
    second target (section 2.5). R-133 makes every multiplatform library a core module with a module for each device
    family, so a library with one device family has such a core.
    - (a) The multiplatform plugin's design, [#15][i15], carries the check, Experimental at first.
    - (b) It stays WebTools' own, and WebTools keeps a small `build-logic` after unit 16.

    **Recommendation: (a).** Two builds hold the same convention today, and the organization's own module layout
    produces the case. It also depends on a Kotlin behaviour that is announced to change, a JavaScript target with no
    environment (`build-logic/src/main/kotlin/webtools.kotlin-common-check.gradle.kts:35-36` in WebTools), which is
    better met in one place. **It decides** what unit 16 leaves of WebTools' `build-logic`.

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
