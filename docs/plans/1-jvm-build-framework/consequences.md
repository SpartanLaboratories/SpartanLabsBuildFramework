# Issue #1 — JVM build framework (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#1](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1).
- **Scope:** systems. What the published artifacts, this repository, the organization's libraries and their consumers,
  and the organization's rules gain or lose once the twelve units of [`architecture.md`](architecture.md) section 11
  have landed and the first release is out. The file-level detail belongs to each unit's own plan.
- **Baseline:** `main` at `5227d77`; the libraries at the commits [`architecture.md`](architecture.md#2-current-state)
  section 2 names.
- **Related:** [`architecture.md`](architecture.md) (section 4 for the follow-ups, section 8 for each library, section 9
  for the stability tiers, section 12 for the risks); [`research/README.md`](research/README.md).

## 1. Published artifacts

Everything below is new on Maven Central, under `io.github.spartanlaboratories`, at `1.0.0`.

| Artifact | Version line | What a consumer sees |
|---|---|---|
| `build-base`, plugin `io.github.spartanlaboratories.build.base` | framework | The settings root `spartanBuild`, the toolchain convention, detekt with the framework's baseline and a library's own file layered on it, the seven test-set tasks and their test dependencies. Brings detekt's Gradle plugin 2.0.0-alpha.7 onto the build classpath. |
| `build-jvm-library`, plugin `io.github.spartanlaboratories.build.jvm-library` | framework | Kotlin/JVM at language and API version 2.5 by default, the Java floor's compiler options and Java compatibility, explicit API mode, `apiDump` and `apiCheck`. Brings the Kotlin Gradle plugin 2.5.0, the binary-compatibility validator 0.18.2 and `build-base` at the same version. |
| `build-publishing`, plugin `io.github.spartanlaboratories.build.publishing` | framework | Publication to Maven Central with signing, the sources jar, the Dokka javadoc jar and the POM from the settings; the API documentation with `failOnWarning` and `reportUndocumented`; the four published-output checks. Kotlin/JVM modules only; any other module fails with one clear error. Brings Dokka 2.3.0, `com.vanniktech.maven.publish` 0.37.0 and `build-base` at the same version. |
| Three plugin marker artifacts, one per plugin id | framework | `pom` packaging: what a `plugins {}` request by id resolves to. |
| `build-catalog` | framework | A version catalog, `toml` packaging and no jars: the versions the conventions use and the three plugins at the release version, under aliases that are Stable Core. |
| `markers-core`, with `markers-core-jvm` | markers | `@SupportedExtension` in `com.spartanlabs.annotation`: Java 11 class files, language and API version 2.3, a dependency on the standard library 2.3.0. The root POM depends on `markers-core-jvm`, so a consumer that reads only the POM resolves the classes. |

> **Corrected 2026-12-15 (#8 as built):** `build-publishing` brings Dokka 2.3.1 and not 2.3.0, and so does the move of
> MyGameTools in section 3. See [`architecture.md`](architecture.md#3-assumptions), section 3.

**Every plugin module** is Java 17 bytecode with Kotlin metadata that Gradle 9.7.1's script compiler reads. It is built
and tested on Gradle 9.7.1, later 9.x releases are meant to work, and no plugin refuses a newer Gradle. A build that
mixes framework versions fails with one clear message
([`architecture.md`](architecture.md#71-in-this-repository) section 7.1).

**Not published:** `build-logic`, `markers-core-commoncheck`, `test-harness` and `acceptance-tests`.

**From `1.0.0`** the plugin ids, the settings and their defaults, the task names, the dump location, the release-tag
property's name, the coordinates and the catalog's alias names are Stable Core: no incompatible change before `2.0.0`.
Every release of the framework line is versioned by what it does to that surface, and a move of a carried tool always
moves a version and is recorded under `Changed`. The base plugin's target seam stays Experimental until F1 is built on
it ([`architecture.md`](architecture.md#9-extension-and-stability) section 9).

**Releases.** Every build is `1.0.0-SNAPSHOT` until the last unit lands, and no unit publishes: the tests publish to a
file repository inside the build directory. The release that follows the last unit publishes both lines at `1.0.0` in
one invocation over the five modules, and each line's CHANGELOG then holds its `1.0.0` section, the root file naming the
markers release with a link. Maven Central meets the marker artifacts and the catalog first at that release
(assumption A11); a failed validation publishes nothing, and both lines stay unreleased together. Before it, nothing can
apply the framework: Central takes no `-SNAPSHOT`, and the framework is published nowhere else.

## 2. Blast radius in this repository

At the baseline the repository holds only a one-line `README.md`: everything the units build is new, and the README is
the one file of the baseline they change.

- **Build** (unit 1; [`architecture.md`](architecture.md#5-the-repositorys-layout) sections 5 and 6.1): the Gradle 9.7.1
  wrapper, `settings.gradle.kts`, the root `build.gradle.kts` with the Dokka aggregate, `gradle/libs.versions.toml`, the
  second catalog file, and the included `build-logic` with its conventions laid out as separate plugins by concern.
- **Modules:** `test-harness` (unit 2), `build-base` (unit 4), `build-jvm-library` (unit 5), `build-publishing` (units 6
  and 7), `build-catalog` (unit 8), `markers-core` and `markers-core-commoncheck` (unit 9), `acceptance-tests` (unit 10).
- **Documents:** the README, from its first form (unit 1) to the account of how a library applies the framework
  (unit 12), each unit adding its part; `CHANGELOG.md` for the framework line (unit 1) and `markers-core/CHANGELOG.md`
  for the markers (unit 9), with each unit's entry under `Unreleased` and the `1.0.0` sections in unit 12;
  `CONTRIBUTING.md` and the licence (unit 1).
- **Workflows and the site:** `.github/workflows/ci.yml` (unit 3); `website/` and `.github/workflows/pages.yml`
  (unit 11), with the branding files in `docs/brand/` and `docs/dokka/styles/` from unit 1.
- **Repository settings outside the tree:** the ruleset on `main` that requires the three CI jobs (unit 3 names it) and
  the Pages source (unit 11 names it). Each is set by hand; until it is, the CI jobs gate nothing and the site is not
  deployed.
- **After the first release** (F10): the pinned release in the second catalog file, the root `apply false` line, the two
  test modules' scripts on the JVM library plugin, and `.github/dependabot.yml`, which moves the pin and nothing else.
  > **Corrected 2026-12-25 (#23 as built):** the release is named in the settings, by the version of the published
  > catalog they import, and not in the second catalog file
  > ([`architecture.md`](architecture.md#5-the-repositorys-layout) section 5).

## 3. Adoption

No library changes in this work. Each moves onto the framework in its own issue after the first release (F7);
[`architecture.md`](architecture.md#8-integration-with-existing-systems) section 8 holds each file's verdict and what
each move needs.

| Library | What its move brings | What it waits for | Section |
|---|---|---|---|
| KotlinBottools, first and fully | Its `build-logic` removed: the two convention plugins, `BotToolsBuild` and the checks. Its values become settings (floor 21, its opt-in marker, the test package suffix `bottools`, its POM texts, the strict pins, the umbrella modules); its release workflow passes the framework's release-tag property; Kotlin 2.5.0-RC moves to 2.5.0. Its tests of its own root scripts, workflows and site need a new home. | The first release | [8.1](architecture.md#81-kotlinbottools-moves-first-and-fully) |
| WebTools | `webtools-udp`, `-scraping` and `-browser` move: Kotlin 2.2.0 to 2.5.0, a JDK 21 toolchain, and explicit API mode, the binary-compatibility check, detekt and the two metadata checks for the first time. A reduced `build-logic` stays for `webtools-http` and `webtools-feeds`. | The first release; F1 for its multiplatform modules | [8.2](architecture.md#82-webtools-its-jvm-modules-first) |
| MyGameTools | Every module moves: Kotlin 2.2.0 to 2.5.0, Dokka 2.2.0 to 2.3.0, a Java floor, explicit API mode across a code base with no `public` modifiers, its first binary-compatibility dumps, detekt, and `failOnWarning`, which R-104 requires and MyGameTools sets nowhere today. Its group, theme and test package root become settings, and `@SupportedExtension` comes from the markers, in a major release of its own. | The first release | [8.3](architecture.md#83-mygametools-all-jvm-the-most-new-conventions) |
| GeneralTools | Its multiplatform build logic gives way to the multiplatform library plugin, and its `@SupportedExtension` to the markers once they have JavaScript and Wasm targets. | F1, F6, its Gradle wrapper (9.0.0) and GeneralTools#7 | [8.4](architecture.md#84-generaltools-waits-for-the-multiplatform-library-plugin) |
| SpartanGraphics | `graphics-desktop` moves to the JVM library and publishing plugins: Kotlin 2.4.21 to 2.5.0, its language and API version 2.2 and its floor and toolchain 21 as settings, detekt and the published-output checks for the first time. Its BOM module, `VerifyBomCoverage` and `verifyDokkaSourceSets` stay its own. | The first release for `graphics-desktop`; F1 for `graphics-core`; SpartanGraphics#3 | [8.5](architecture.md#85-spartangraphics-its-build-logic-in-progress) |
| MyGameServer | Its root-script publication gives way to the publishing plugin: Kotlin 1.9.24 to 2.5.0, the base plugin's conventions and the published-output checks for the first time. Whether an application takes explicit API mode and the binary-compatibility check is settled in its move. | The first release | [8.6](architecture.md#86-mygameserver-one-published-module-no-build-logic) |
| MyGameClient, OrganizationPage | Nothing: they publish nothing to Maven Central. | — | [8](architecture.md#8-integration-with-existing-systems) |

KotlinBottools' build logic is the source the framework is made from. Its tests of the conventions and its TestKit
harness, with WebTools' harness readers, are ported into this repository now (units 2, 4 to 7 and 10); each library's
own copies are removed in its move.

## 4. Downstream consumers

- **The organization's libraries** consume the framework, and none changes before its own move (section 3).
- **A library's build**, once it has moved, carries the framework's tools on its build classpath (section 1), so its
  Kotlin Gradle plugin, Dokka, detekt and publishing plugin move with the framework's releases. A library that requests
  its own Kotlin plugin version beside the framework's plugins gets one version, the higher of the two.
- **A library's own consumers** see what the library then publishes: the standard library of the Kotlin Gradle plugin
  the framework carries (2.5.0 at `1.0.0`) unless the library declares its own, class metadata at the language version
  it sets (2.5 by default, which a Kotlin 2.4 or newer compiler reads), and class files at its Java floor (11 by
  default). A carried tool's move in a later framework release reaches them in the library's next release, which the
  library versions under R-25 by what its consumers see.
- **`@SupportedExtension`** moves to package `com.spartanlabs.annotation` in `markers-core`. For the consumers of
  MyGameTools and GeneralTools that is a breaking change, in each library's own major release when it adopts the
  markers. KotlinBottools has no release yet, so its adoption breaks no released API if it lands before KotlinBottools'
  first release, [SpartanLaboratories/KotlinBottools#16](https://github.com/SpartanLaboratories/KotlinBottools/issues/16).
  A consumer on Kotlin 2.2.0 and Java 11 compiles against the markers and resolves the standard library 2.3.0 through
  them ([`architecture.md`](architecture.md#67-the-markers-markers-core-markers-core-commoncheck) section 6.7).

## 5. The organization's rules and documents

Cross-repository work in `SpartanLaboratories/.github`, in the order this work needs it. What each rule says today and
the change in full are in [`architecture.md`](architecture.md#87-organization-rules-and-documents) section 8.7.

| When | Rule or document | What changes |
|---|---|---|
| Before unit 4, `base-plugin`, lands | R-30 | A sentence: Gradle plugin and task code logs through Gradle's logger. |
| Before the first release | R-25 | A sentence: build tooling that carries third-party tools is versioned by what a release does to its own surface. **Closed** by [SpartanLaboratories/.github#35](https://github.com/SpartanLaboratories/.github/issues/35): R-150, which replaced R-25 here and in section 4, says it of every published library ([`architecture.md`](architecture.md#87-organization-rules-and-documents) section 8.7). |
| Before the first release | R-135 | A sentence: a repository with a second version line keeps that line's CHANGELOG in the line's module, and the root file names each of its releases with a link. **Closed** by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33). |
| Before the first release | The release process | A module's GitHub release opens with the module's own `CHANGELOG.md` when it has one. **Closed** by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33). |
| Before the first library moves | The release process | A module published through the framework's publishing plugin, which declares no `coordinates(...)`, is recognised as published. |
| When the first library moves | R-104 (R-1017, R-1018, R-1021) and its worked example | The module-level lines name the framework's publishing plugin; the root-level lines stay until F3. |
| When WebTools' JVM modules move | R-134's worked example | Repointed at the framework's floor setting and check. |
| With F1 | R-1091, in R-133 | Revised for the multiplatform library plugin. |
| — | R-12 | Unchanged: its paragraph on a build file moved onto shared build logic governs how each move is verified. |

Each library's `docs/dashboards/systems.json`, `CONTRIBUTING.md` and `README.md` are rewritten in its own move.

## 6. Sibling units

Unit 1 `repository-build`, as built: [`3-repository-build/consequences.md`](3-repository-build/consequences.md#4-sibling-units),
section 4.

Unit 2 `test-harness`, as built: [`4-test-harness/consequences.md`](4-test-harness/consequences.md#4-sibling-units),
section 4.

Unit 3 `ci`, as built: [`5-ci/consequences.md`](5-ci/consequences.md#4-sibling-units), section 4.

Unit 4 `base-plugin`, as built: [`6-base-plugin/consequences.md`](6-base-plugin/consequences.md#4-sibling-units),
section 4.

Unit 5 `jvm-library-plugin`, as built:
[`7-jvm-library-plugin/consequences.md`](7-jvm-library-plugin/consequences.md#4-sibling-units), section 4.

Unit 6 `publishing-plugin`, as built:
[`8-publishing-plugin/consequences.md`](8-publishing-plugin/consequences.md#4-sibling-units), section 4.

Unit 7 `publication-checks`, as built:
[`9-published-output-checks/consequences.md`](9-published-output-checks/consequences.md#4-sibling-units), section 4.

Unit 8 `version-catalog`, as built:
[`10-published-version-catalog/consequences.md`](10-published-version-catalog/consequences.md#4-sibling-units),
section 4.

Unit 9 `markers`, as built: [`11-markers/consequences.md`](11-markers/consequences.md#4-sibling-units), section 4.

Unit 10 `acceptance`, as built:
[`12-acceptance-tests/consequences.md`](12-acceptance-tests/consequences.md#4-sibling-units), section 4.

Unit 11 `project-site`, as built:
[`13-project-site/consequences.md`](13-project-site/consequences.md#4-sibling-units), section 4.

Unit 12 `first-release`, as built:
[`14-first-release/consequences.md`](14-first-release/consequences.md#4-sibling-units), section 4.

What each unit gives the units after it, beyond the scope and blockers
[`architecture.md`](architecture.md#11-decomposition) section 11 lists:

| Unit | What the later units take from it | Taken by |
|---|---|---|
| 1 `repository-build` | The wrapper, the two catalog files, `build-logic`'s conventions for plugin modules, for published modules (with the file repository the tests resolve from) and for tests (with the support for nested builds), the two version declarations, the root Dokka aggregate with the branding files, `CONTRIBUTING.md`, the root `CHANGELOG.md` and the README's first form. | Every unit |
| 2 `test-harness` | The workspace, nested builds, sample projects, the report readers, the plugin source (a module's injected classpath, or a file repository at a version) and the throwaway signing key. | The CI unit's plugin-test job (3), and every unit whose tests start a nested build (4 to 7, 9 and 10) |
| 3 `ci` | The three required jobs, whose commands name set-level tasks, so a later unit's module joins them with no workflow edit. | Every later unit |
| 4 `base-plugin` | `spartanBuild` and the base settings types, the target seam behind its opt-in marker, the generated constants with the framework's own version, and detekt with the baseline. `build-base` is also the first published Kotlin module, the first member of the root Dokka aggregate whose output the site serves. | 5, 6 and 11 |
| 5 `jvm-library-plugin` | The JVM library plugin. | 10 |
| 6 `publishing-plugin` | The publication, the platform detection, and the checks block as a shell on `spartanBuild`. | 7 |
| 7 `publication-checks` | The four checks, each joined to `check` when it is on, with the release-metadata check before every publication. | 10 |
| 8 `version-catalog` | The catalog publication with the three plugin aliases at the build's version. | 10 |
| 9 `markers` | The markers line and its CHANGELOG. | 12 |
| 10 `acceptance` | The module `acceptance-tests`, where unit 12 adds the test that compiles each of the README's script snippets. | 12 |
| 11 `project-site` | The site, with the API reference at `/api/`. | 12 |

The seams the units on either side must agree on:

- **The settings shape.** `build-base` registers `spartanBuild`, and `build-publishing` attaches its four blocks to it
  (assumption A4). The shape freezes in unit 12, so an earlier unit may still correct it.
- **One framework version.** Units 5 and 6 each fail on a `build-base` of another framework version; unit 4's generated
  constants carry the framework's own version.
- **The checks block.** Unit 6 attaches the checks block to `spartanBuild` as a shell; unit 7 gives it the checks'
  settings, joins the checks to `check`, and runs the release-metadata check before every publication.
- **The catalog file.** Unit 1 writes `gradle/libs.versions.toml`; unit 4 generates its run-time constants from it, the
  plugin modules carry their plugins at its versions, and unit 8 publishes it. The tests that tie a plugin module to the
  file belong to that plugin's unit.

## 7. Neighbouring issues

- **[SpartanLaboratories/KotlinBottools#65](https://github.com/SpartanLaboratories/KotlinBottools/issues/65)**, open:
  adds to KotlinBottools' `bottools.published-library` the skip of its modules' test-fixtures variants from publication,
  and a check that fails on a test-fixtures variant or capability in a published `.module` file. The publishing plugin
  has neither
  ([`architecture.md`](architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing)
  sections 6.5 and 6.6), so once it lands, KotlinBottools' move needs a home for both, which that move settles:
  KotlinBottools' own scripts, or a setting a later framework release adds. Its detekt excludes are KotlinBottools' own
  overrides, which the base plugin layers on the baseline.
- **[SpartanLaboratories/KotlinBottools#16](https://github.com/SpartanLaboratories/KotlinBottools/issues/16)**, open:
  KotlinBottools' first release. Whether KotlinBottools' adoption of the markers breaks a released API depends on which
  of the two lands first (section 4).
- **[SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3)**, open:
  builds SpartanGraphics' own Kotlin/JVM, multiplatform and publishing conventions, not yet committed, while this work
  is built. Each convention it adds is one more for that library's move to replace, and the move waits for it
  ([`architecture.md`](architecture.md#85-spartangraphics-its-build-logic-in-progress) sections 8.5 and 12).
- **[SpartanLaboratories/GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7)**, open:
  GeneralTools' multiplatform move. Its branch holds GeneralTools' build logic, merged there from GeneralTools#25
  (closed); `master` holds none. GeneralTools' move onto the framework waits for it, for F1 and for F6.
- **[SpartanLabsGaming/MyGameTools#142](https://github.com/SpartanLabsGaming/MyGameTools/issues/142)** and
  **[SpartanLaboratories/WebTools#101](https://github.com/SpartanLaboratories/WebTools/issues/101)**, both open: each
  library's `pages.yml` grants `pages: write` and `id-token: write` to the job that runs Gradle. This repository's
  `pages.yml` grants them to the deploy job only
  ([`architecture.md`](architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml)
  section 6.11).

## 8. Follow-ups this work leaves

Named in [`architecture.md`](architecture.md#4-non-goals) section 4; none is part of #1.

| Follow-up | What it waits for | What it brings |
|---|---|---|
| **F1.** The multiplatform library plugin, `build-multiplatform-library` | The first release | Kotlin Multiplatform support in the publishing plugin, the target seam out of Experimental, and R-1091 revised. WebTools' multiplatform modules, GeneralTools and SpartanGraphics' `graphics-core` can then move. |
| **F2.** An umbrella module that bundles the plugins | More plugins for it to cover than the three | — |
| **F3.** The root of a multi-module library | Nothing | The Dokka aggregate and its theme, the `apply false` lines, `verifyDocsAggregate`, the foojay toolchain resolver and an umbrella module's construction, with R-104's root-level lines. Until then the README documents the root block a library writes. |
| **F4.** A settings plugin | Nothing | A new plugin id, added without a break. |
| **F5.** The Kotlin Gradle plugin's own ABI validation | A Kotlin release whose ABI validation needs no opt-in | The same `apiDump`, `apiCheck` and dump location over the Kotlin plugin's validation. The dumps' contents change once, and the validator's catalog entry stays, unused, until `2.0.0`. |
| **F6.** JavaScript and Wasm targets for the markers | The markers' first release | GeneralTools' copy of `@SupportedExtension`, used in shared code, can then be replaced. |
| **F7.** Each library's move onto the framework | The first release, and for each library what section 3 lists | One issue per library. |
| **F8.** Values shared by a library's modules | Nothing | Property-backed conventions, added without a break. |
| **F9.** The organization's Dokka theme shipped with the framework | Nothing | Until then each library keeps its theme files at R-104's paths. |
| **F10.** `test-harness` and `acceptance-tests` built by the latest release | `1.0.0` on Maven Central | The pinned release in the second catalog file, the root `apply false` line, the two modules on the JVM library plugin by catalog alias, and a `.github/dependabot.yml` that moves the pin alone ([`architecture.md`](architecture.md#5-the-repositorys-layout) section 5, "After the first release"). **Closed** by [#23](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23), with the release named in the settings, by the version of the published catalog they import ([`../23-self-hosting/plan.md`](../23-self-hosting/plan.md#51-what-names-the-release), section 5.1) |

## 9. Known gaps

The known gaps of what is built are in section 8 of each landed unit's own file:
[`3-repository-build`](3-repository-build/consequences.md#8-known-gaps),
[`4-test-harness`](4-test-harness/consequences.md#8-known-gaps), [`5-ci`](5-ci/consequences.md#8-known-gaps),
[`6-base-plugin`](6-base-plugin/consequences.md#8-known-gaps),
[`7-jvm-library-plugin`](7-jvm-library-plugin/consequences.md#8-known-gaps),
[`8-publishing-plugin`](8-publishing-plugin/consequences.md#8-known-gaps),
[`9-published-output-checks`](9-published-output-checks/consequences.md#8-known-gaps),
[`10-published-version-catalog`](10-published-version-catalog/consequences.md#8-known-gaps),
[`11-markers`](11-markers/consequences.md#8-known-gaps),
[`12-acceptance-tests`](12-acceptance-tests/consequences.md#8-known-gaps),
[`13-project-site`](13-project-site/consequences.md#8-known-gaps) and
[`14-first-release`](14-first-release/consequences.md#8-known-gaps). What the design could not
establish is in its assumptions ([`architecture.md`](architecture.md#3-assumptions) section 3), each proved or disproved
by the tests of the unit the table names, with what changes if it is false.
