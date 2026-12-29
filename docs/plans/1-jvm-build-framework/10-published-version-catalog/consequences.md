# Issue #10 — The published version catalog (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#10][i10], unit `version-catalog` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `310b65f`.
- **Related:** [`plan.md`](plan.md) (section 2 for the current state, section 3 for the assumptions, section 12 for the
  seams with the other units, section 13 for the follow-ups), the research behind it,
  [`research/README.md`](research/README.md), and the as-built record,
  [`final-implementation.md`](final-implementation.md), with the build's deviations from the plan and its runs.

## 1. Published artifacts

This unit publishes nothing: both version lines stay at `1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s. It adds
one module to the framework line, `io.github.spartanlaboratories:build-catalog`:

- **A version catalog, with no jar.** Its publication `maven` holds `build-catalog-<version>.toml`, a POM with `toml`
  packaging and no dependency, and module metadata with one variant, `versionCatalogElements` (`org.gradle.category`
  `platform`, `org.gradle.usage` `version-catalog`), whose one file is the `.toml`. It has no jar, sources jar or javadoc
  jar, and no API reference ([`plan.md`](plan.md#53-what-gradle-publishes) section 5.3).
- **What the catalog holds:** the seven versions, three libraries and five plugins of `gradle/libs.versions.toml`, and the
  framework's three plugins under the aliases `build-base`, `build-jvm-library` and `build-publishing`, each at the
  framework's version, written in the entry itself with no entry in `[versions]`
  ([`plan.md`](plan.md#52-the-three-plugins-in-the-catalog) section 5.2). A library that imports the catalog as `spartan`
  applies them as `spartan.plugins.build.base`, `spartan.plugins.build.jvm.library` and
  `spartan.plugins.build.publishing`.
- **What it promises:** the coordinates and the alias names are Stable Core from `1.0.0`. A removed or renamed alias
  fails a library's script compile, so it is a major release, and a new alias is a feature release. The versions the
  entries hold are not promised: they move with the carried tools
  ([`../architecture.md`](../architecture.md#9-extension-and-stability) section 9).
- **The plugin modules' output is the same.** `build-base`, `build-jvm-library` and `build-publishing` render the same API
  pages and publish the same javadoc jars, POMs and module metadata. The publication convention now applies Dokka only to
  a module with both `java-gradle-plugin` and the Kotlin JVM plugin, which each of them has
  ([`plan.md`](plan.md#55-dokka-only-where-a-javadoc-jar-renders) section 5.5).

The parent's [section 1](../consequences.md#1-published-artifacts) gives the catalog's row among the framework's
modules; this unit adds nothing to what a library sees beyond it.

## 2. Blast radius in this repository

- **New:** the module `build-catalog/`: its script, which applies `version-catalog`, `buildframework.kotlin-jvm`,
  `buildframework.test-sets` and `buildframework.publication` and imports `gradle/libs.versions.toml` with the three
  plugins added; its test support (`CatalogToml`, `PublishedCatalog`, `FrameworkPlugins`); one deterministic test class
  and five gating classes ([`plan.md`](plan.md#6-file-by-file-changes) section 6). It has no main source.
  > **Corrected 2026-12-23 (#12 as built):** the reader `CatalogToml` and its deterministic test are `test-harness`'s,
  > and `PublishedCatalog` and `CatalogPluginsGatingTest` import the reader from there. The module declares the gating
  > set alone, so `./gradlew build` runs its gating tests alone, and not the deterministic set that the last bullet of
  > this section and the row for #5 in section 6 name. See
  > [`../12-acceptance-tests/plan.md`](../12-acceptance-tests/plan.md#68-build-catalog), section 6.8.
- **Changed in `build-logic/`:** `buildframework.publication` applies Dokka and its theme only where both
  `java-gradle-plugin` and the Kotlin JVM plugin are applied, in either order, so a catalog module that applies the
  Kotlin plugin for its tests gets none. `PublicationConventionComponentTest`, `ConventionsApplyGatingTest` and
  `RootBuildFilesGatingTest` change with it and with the new module.
- **Changed at the root:** `settings.gradle.kts` includes `build-catalog`; the root `build.gradle.kts`'s comments on the
  API reference name the published modules that render one, and its three members stay; `README.md` (a section on the
  catalog, and the **Building** sentences), `CHANGELOG.md` (one entry under `## [Unreleased]`) and `CONTRIBUTING.md` (the
  conventions table, a section on a catalog module, the catalogs, a commit scope and a command)
  ([`plan.md`](plan.md#8-documentation-impact) section 8).
- **Not changed:** `gradle/libs.versions.toml`, `gradle.properties`, the three plugin modules, `test-harness`,
  `RepositoryBuild.kt`, `themeDokka()`, `CatalogsGatingTest` and the workflows.
- **What the builds do now:** `./gradlew build` also generates the catalog, its POM and its module metadata and runs the
  module's gating and deterministic sets. The module starts no nested build, so all of it runs in the job
  `Build (gradlew build)`; it has no Dokka task, so `API docs (Dokka)` is as it was, and `Plugin tests (TestKit)` gains
  nothing. `publishAllPublicationsToTestRepository` publishes the catalog to `build-catalog/build/test-repo`, beside the
  other modules' test repositories.

## 3. Adoption

Nothing in this repository moves onto the catalog: the framework's own modules keep taking their versions from
`gradle/libs.versions.toml` as they do today, and no module applies a plugin by one of the catalog's aliases. No
library imports the catalog before the first release ([#14][i14]) and its own move, as the parent's
[section 3](../consequences.md#3-adoption) says. In its move, a library imports the catalog by its coordinates in its
settings, applies the framework's plugins by alias, and keeps its own catalog for its own dependencies.

## 4. Sibling units

[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin`, [#7][i7]
`jvm-library-plugin`, [#8][i8] `publishing-plugin` and [#9][i9] `publication-checks` have landed, and this unit's seams
with them are pinned to their code as built in [`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. What each
later unit takes from this one:

- **[#11][i11] `markers`:** `buildframework.publication` gives Dokka only to a module with both `java-gradle-plugin` and
  the Kotlin JVM plugin, so the markers' multiplatform module gets none from it, as before: its own convention applies
  Dokka, and themes it for a multiplatform module, since `themeDokka()` reads the Kotlin JVM extension. The convention's
  `VersionCatalog()` and `GradlePlugin(…)` platforms are unchanged. The markers are not in the catalog.
  > **Corrected 2026-12-22 (#11 as built):** `buildframework.publication` applies Dokka to a multiplatform module with
  > its multiplatform kind, and `themeDokka()` reads either Kotlin plugin's extension, so it themes the markers' pages
  > itself. Dokka for a Gradle plugin module, and the other kinds, are unchanged. See
  > [`../11-markers/plan.md`](../11-markers/plan.md#64-publicationdefaultskt-changed), section 6.4.
- **[#12][i12] `acceptance`:** the coordinates `io.github.spartanlaboratories:build-catalog:<version>`, the `.toml` with
  `toml` packaging in the module's file repository, the three aliases and their accessors, and the three framework plugin
  ids at the build's version in `[plugins]`, beside the carried tools' five. Its check of the framework's own files finds
  this module's `.toml`, POM and module metadata, and no jar of any kind. The reader `CatalogToml`, internal to this
  module's tests, may move to `test-harness` there. The import by coordinates, with Maven Central as the only other
  repository, is under test there and nowhere here.
- **[#13][i13] `project-site`:** nothing in the API reference. The README's section on the catalog is the source for a
  page on it, if the site has one.
- **[#14][i14] `first-release`:** the catalog published at `1.0.0`, with the three plugins at `1.0.0`, signed, in the one
  invocation over the framework line's modules; Maven Central meets a `toml` artifact under the namespace for the first
  time there. The coordinates and the alias names freeze. The README's account of how a library applies the framework
  builds on this unit's section and keeps its snippet's version.

## 5. Neighbouring issues

- **[#39][i39]**, open: whether the publication convention gives a Kotlin/JVM module that is not a Gradle plugin a
  publication with Dokka's output as its javadoc jar and a sources jar. A branch of the convention that reacts to the
  Kotlin plugin would reach `build-catalog`, which applies it for its tests; it leaves out a module that applies
  `version-catalog`, in either order, or the publication is configured twice and the build fails
  ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10). The parent design's
  [section 6.1](../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files) gives the
  javadoc jar and the sources jar "for a Kotlin module"; the dated correction beside it says which modules get them now,
  and leaves the others to [#39][i39].
- **[#15][i15] and [#16][i16]**, open: the multiplatform library plugin and an umbrella module. A new plugin of the
  framework line that a library applies by alias is a new alias of the catalog, a feature release: an entry in
  `build-catalog`'s `catalog` block, in `FrameworkPlugins.IDS` and in the alias-set test.
- **[#18][i18]**, open: a settings plugin, which would write a library's catalog block, the import of this catalog by its
  coordinates. As its issue says, a settings plugin cannot be applied through a catalog alias, so it adds none.
- **[#19][i19]**, open: the Kotlin Gradle plugin's own ABI validation. The catalog publishes the
  `binary-compatibility-validator` version and plugin aliases, so they stay, unused, until `2.0.0` once the check moves
  (the parent's [section 8](../consequences.md#8-follow-ups-this-work-leaves), F5).
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release. The catalog module stays on
  `build-logic` after the first release, as every module but those two.
- **[#29][i29]**, open: the system type of each system in `docs/dashboards/systems.json`. `version-catalog` is one of
  its entries.
- **[#32][i32], [#33][i33] and [#36][i36]**, open: the machine's signing key on a test publication, the POM's SCM address,
  and an upload that a Gradle property makes a release. Each reaches this module's publication through the convention, as
  it reaches the others', and is fixed there; the module's POM test reads neither the SCM entries nor the licence.
  > **Corrected 2026-12-22 (#11 as built):** [#32][i32] is fixed by [#11][i11], in the convention: a build that
  > publishes a module only to its `test` repository signs nothing of it. See
  > [`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4.
- **[#35][i35]**, open: the gating sets of two plugin modules test no behaviour of their plugin. This module's gating set
  tests what the module publishes.
- **[#46][i46]**, open: the plugin-test job's nested builds get HTTP 429 from Maven Central. This module starts no nested
  build and resolves nothing the other modules do not.
- **[#17][i17], [#20][i20] to [#22][i22], [#26][i26], [#27][i27], [#34][i34], [#37][i37] and [#38][i38]**, open: none
  changes what the catalog holds or how it is published.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md), [#4's
file](../4-test-harness/consequences.md), [#5's file](../5-ci/consequences.md), [#6's
file](../6-base-plugin/consequences.md), [#7's file](../7-jvm-library-plugin/consequences.md), [#8's
file](../8-publishing-plugin/consequences.md) and [#9's file](../9-published-output-checks/consequences.md) that concern
it:

| Row | Here |
|---|---|
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): the version-catalog platform of `buildframework.publication`; `gradle/libs.versions.toml` as the published catalog's source, the second catalog file never published | Met: the module applies `version-catalog`, which the convention publishes with `VersionCatalog()`; its `catalog` block imports `gradle/libs.versions.toml` alone, and `CatalogContentGatingTest` shows the generated catalog holds that file and the three plugins and nothing else ([`plan.md`](plan.md#54-the-modules-tests) section 5.4) |
| #4, [section 4](../4-test-harness/consequences.md#4-sibling-units): the report readers, a sample that asks for a resolution report naming a configuration | Not needed: the tests read the module's own generated catalog, POM and module metadata, the last two with the harness's `PomFile` and `ModuleMetadata`, and start no sample |
| #5, [section 4](../5-ci/consequences.md#4-sibling-units): its tests start no nested build, so they run in the first job | Met: the module declares the gating and deterministic sets alone |
| #5, follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): the plugin-test job's time with every module's sets | Not reached: the module adds no set to that job. [#12][i12] measures it |
| #6, [section 4](../6-base-plugin/consequences.md#4-sibling-units): nothing; `gradle/libs.versions.toml` is unchanged | Holds: the file is unchanged |
| #6, follow-up ([section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves)): R-30's sentence for Gradle's logger | Still open, in the organization's rules. The convention's Dokka line is logged through Gradle's logger, as before, now for a Gradle plugin module alone |
| #7, [section 4](../7-jvm-library-plugin/consequences.md#4-sibling-units): the alias `build-jvm-library` names this plugin | Met: `CatalogPluginsGatingTest` ties the alias to the id that `build-jvm-library/build.gradle.kts` declares |
| #8, [section 4](../8-publishing-plugin/consequences.md#4-sibling-units): the alias `build-publishing` names this plugin; the file it publishes names Dokka 2.3.1 | Met: the alias as above, and the generated `[versions]` holds the file's `dokka = "2.3.1"` |
| #8, follow-up ([section 7](../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves)): whether the publication convention gives a Kotlin/JVM module that is not a Gradle plugin a publication with Dokka's javadoc jar and a sources jar | Still [#39][i39]'s. This unit gives such a module no Dokka, and its answer leaves out a module that applies `version-catalog` (section 5) |
| #8, follow-up (section 7): whether a module that is not published belongs in the root API reference ([SpartanLaboratories/.github#32][g32]) | Still open, in the organization's rules. Not reached: `build-catalog` is published and renders no API reference, so it joins the aggregate on neither reading |
| #9, [section 4](../9-published-output-checks/consequences.md#4-sibling-units): nothing; its tests read the catalog's `logback` version | Holds: `gradle/libs.versions.toml` is unchanged |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The catalog imported by its coordinates and its aliases applied in a library's `plugins {}` block, with Maven Central as the only other repository | [#12][i12] | The catalog under test as a library meets it. **Closed** by [#12][i12]: its sample libraries import the catalog by its coordinates and apply the framework's plugins by alias ([`../12-acceptance-tests/plan.md`](../12-acceptance-tests/plan.md#54-the-library-that-applies-the-framework-by-alias), section 5.4) |
| The check of the framework's own files, with the catalog's `.toml`, POM and module metadata, and no jar for it | [#12][i12] | The framework line's files proved from the published form, the catalog's among them. **Closed** by [#12][i12]: `PublishedCatalogEndToEndTest` ([`../12-acceptance-tests/plan.md`](../12-acceptance-tests/plan.md#53-the-frameworks-own-files), section 5.3) |
| `CatalogToml` moved to `test-harness`, if the acceptance tests read the published catalog with it | [#12][i12] | One reader of the catalog's two forms. **Closed** by [#12][i12]: the reader is `test-harness`'s, and this module's tests import it (section 2) |
| The catalog published at `1.0.0`, and the README's account of how a library applies the framework, built on this unit's section | [#14][i14] | A catalog a library can import, and the names it keeps from then on. **Closed** by [#14][i14] for the README's account ([Applying the framework](../../../../README.md#applying-the-framework)). The release that follows its change publishes the catalog. **Closed** for the catalog too: Maven Central has served it since 2026-12-24 ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2) |
| A publication for a Kotlin/JVM module that is not a Gradle plugin leaves out a module that applies `version-catalog` | [#39][i39] | One publication per module, and the catalog module kept without Dokka |

Each follow-up of [`plan.md`](plan.md#13-sequencing-and-follow-ups) section 13 is a row above, but for four:

- the tests that tie a plugin module to the file, which stay with each plugin's unit ([`plan.md`](plan.md#4-non-goals)
  section 4);
- the open issues, which section 5 takes up;
- the parent design's sentence on the catalog and the Kotlin plugin, which has its dated correction
  ([`../architecture.md`](../architecture.md#5-the-repositorys-layout) section 5);
- the state boards, `docs/dashboards/`, which are brought to this unit's code with its documents.

## 8. Known gaps

What the build leaves open. What the design leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **The tests' catalog reader takes a quoted key for another alias.** `CatalogToml` keeps the quotes of an entry's
  quoted key in the alias, so to it `"build-base"` is not the alias `build-base`, and it checks no value of `[metadata]`
  or `[bundles]`; its KDoc says both. Neither catalog file it reads has a quoted key or a `[bundles]` table. With a
  quoted key in `gradle/libs.versions.toml`, `CatalogPluginsGatingTest`, `none of the three aliases is an alias of the
  source file`, would not see a clash with one of the three. `CatalogContentGatingTest` would fail all the same, on a
  clash or not: Gradle writes every alias bare, so the two files' tables differ in that key, and the message shows the
  difference and names no line. This is read from the code, not tried. If the reader moves to `test-harness` (section
  7), the gap moves with it.
  > **Corrected 2026-12-23 (#12 as built):** the reader has moved to `test-harness`, public and with its parsing
  > unchanged, and the gap with it; its KDoc says both still. See
  > [`../12-acceptance-tests/plan.md`](../12-acceptance-tests/plan.md#64-test-harness-main), section 6.4.
- **A Gradle plugin module without the Kotlin JVM plugin has a javadoc jar that cannot be built.**
  `buildframework.publication` makes the javadoc jar of every module with `java-gradle-plugin` from the output of
  `dokkaGeneratePublicationHtml`, and applies Dokka only beside the Kotlin JVM plugin
  ([`plan.md`](plan.md#55-dokka-only-where-a-javadoc-jar-renders) section 5.5). Without that plugin the module has no
  such task. The task of the jar looks it up by name and fails, so the module cannot be published (read from the Maven
  publish plugin's source, not run). It was so before this unit. `PublicationConventionComponentTest`, `dokka - a Gradle
  plugin module without the Kotlin JVM plugin has no Dokka`, pins that the module has neither Dokka nor its task, and no
  test builds the jar. No module of this build is of that kind: the three plugin modules get both plugins from
  `buildframework.plugin-module`.
  > **Closed 2026-12-29 (#79 as built):** the convention's branch is gone, and the publishing plugin refuses such a
  > module with a reason ([#56][i56]).

## 9. The plan's assumptions

The eight assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and their outcome:

| Assumption | Outcome |
|---|---|
| A1: Gradle replaces a plugin entry added in code with the file's entry of the same alias, with a warning and no failure | Not tried: no run puts one of the three aliases in the file. The comment in the module's script states it as Gradle's source has it. No test rests on it: `CatalogPluginsGatingTest`, `none of the three aliases is an alias of the source file`, fails on the clash whichever entry Gradle keeps |
| A2: an edit of `gradle/libs.versions.toml` reruns `generateCatalogAsToml` with the configuration cache on | Holds, by the check by hand ([`final-implementation.md`](final-implementation.md#verification)), so the module's script declares no further input |
| A3: `java` and the Kotlin JVM plugin beside `version-catalog` leave the publication as the catalog alone | Holds: `CatalogPublicationGatingTest` on the POM and the module metadata, and `PublicationConventionComponentTest`, `catalog - with the Kotlin JVM plugin, in any order, there is no Dokka and only the maven publication` |
| A4: the path of the imported file, from the isolated view of the root project, is safe with isolated projects | Holds, by a run with isolated projects turned on ([`final-implementation.md`](final-implementation.md#verification)) |
| A5: a module compiled for Java 21 uses the harness compiled for Java 17, and its tests compile at Kotlin API version 2.4 | Holds: the module's tests are compiled so and pass, and its script sets no `jvmTarget` |
| A6: the generated file is the worked example derived from Gradle's writer | Holds, byte for byte ([`final-implementation.md`](final-implementation.md#verification)) |
| A7: the module metadata lists the catalog's one file by a name that ends in `.toml` | Holds: the file is `build-catalog-1.0.0-SNAPSHOT.toml`. `CatalogPublicationGatingTest` asserts the count and the extension |
| A8: Gradle 9.9.x writes the same form as 9.7.1 and keeps the file's entry over the code's | Not tried: every run is on the wrapper's 9.7.1. A move of the wrapper that changes the entries, the aliases or the order of the tables fails the module's tests at the move |

The design's [A11](../architecture.md#3-assumptions), that Maven Central accepts the catalog under the namespace, is not
shown here: a file repository takes it in [#12][i12]'s tests, and Maven Central in [#14][i14]'s release.

> **Settled 2026-12-25 ([#23][i23] as built):** Maven Central took it in the release of 2026-12-24
> ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2).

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
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[g32]: https://github.com/SpartanLaboratories/.github/issues/32
