# Issue #78 — A Gradle plugin module and a version catalog in the publishing plugin (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#78][i78], unit 5a, slug `plugin-and-catalog-modules`, of
  the [roadmap after 1.0.0](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order).
- **Scope:** what this change does to its surroundings and what it leaves behind. The roadmap's own consequences are in
  [`../65-roadmap-after-1-0-0/consequences.md`](../65-roadmap-after-1-0-0/consequences.md); this file holds this unit's
  share of them.
- **Baseline:** `main` at `e2f198c`, the commit `1.0.1` is released from.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 5 for the design, section 8 for the
  documents, section 12 for the seams with the other units, section 13 for the follow-ups),
  [`final-implementation.md`](final-implementation.md) for what was built and where it departs from the plan, and
  [`research/README.md`](research/README.md) for the findings the design rests on.

## 1. Published artifacts

This change publishes nothing. What it adds reaches a build with the framework's `1.1.0`, a release of its own after
`1.0.1`, which `build-logic` publishes as it published `1.0.0`.

- **`io.github.spartanlaboratories:build-publishing`** has one public getter more,
  `ReleaseMetadataSettings.getFailOnCatalogSnapshots`, and none is removed or renamed. Its POM has the same three
  dependencies and a new description. In its API reference the pages of nine of its ten public types change, all but
  that of `UmbrellaJarsSettings`: `ReleaseMetadataSettings` gains the setting, and the rest is wording.
- **`build-base`, `build-jvm-library` and `build-catalog`** move to `1.1.0` with it, since the framework's modules share
  one version. Nothing else in them changes: the catalog names the three plugins at the new version. `markers-core` has
  a version line of its own, which does not move.
- **A library** that publishes today publishes the same files, runs the same tasks and checks, and has nothing to set.
  One of its five checks, `verifyReleasableMetadata`, is registered as soon as the publishing plugin is applied, and no
  longer waits for the Kotlin plugin, so a script can name it earlier.
- **A Gradle plugin module and a version catalog** publish where the build failed before. What each puts into a
  repository is in [`plan.md`](plan.md#53-the-publications) section 5.3.
- **The rule for a catalog's versions is on by default and breaks no build,** because no earlier release publishes a
  catalog.
- **A module that stays refused** fails with another text ([`plan.md`](plan.md#58-what-is-refused) section 5.8). The
  texts are no part of the framework's surface.

## 2. Blast radius in this repository

- **New in `build-publishing/`:** the sources `ModuleKind.kt`, `MetadataCheck.kt`, `CatalogReader.kt` and
  `ReleasableCatalogScan.kt`; eight test classes; and the test support `StubPlugins.kt`, whose two plugin descriptors
  are the module's first test resources.
- **Changed in `build-publishing/`:** ten sources, and seven more in their KDoc alone; the API dump; the script, in a
  comment and in the POM's description; and the tests that hold what changes ([`plan.md`](plan.md) sections 6 and 9).
- **In `acceptance-tests/`:** three new classes of the `e2e` set, the support file they share,
  `PublishedModuleSample.kt`, and the two refusal texts that `RootScriptsEndToEndTest` holds.
- **Changed at the root:** the version in `gradle.properties`, `README.md`, `CHANGELOG.md` and the project site's page.
- **Changed documents of earlier work:** three passages of the roadmap, and a callout in the framework's design
  ([`plan.md`](plan.md#82-the-landed-documents) section 8.2).
- **Not changed:** `build-base`, `build-jvm-library`, `build-catalog`, `build-logic`, `test-harness`, `markers-core` and
  `markers-core-commoncheck`; the settings, the root script, `gradle/libs.versions.toml`, the wrapper,
  `CONTRIBUTING.md` and every workflow.
- **No module of this repository applies the publishing plugin,** so none of its own checks and publications changes.
  Here the tests alone run the plugin.
- **What changes for a command:**
  - `./gradlew :build-publishing:integrationTest` and `./gradlew :acceptance-tests:e2eTest` run three classes more each,
    in about the time they took before ([`final-implementation.md`](final-implementation.md#verification),
    "Verification").
  - One `e2e` class more, `KotlinDslModuleEndToEndTest`, needs the Gradle Plugin Portal, as
    `LibraryConventionEndToEndTest` does today.
- **What runs on GitHub before the merge:** CI, and the release workflow, since it starts on a pull request that changes
  `gradle.properties` (`.github/workflows/release.yml:24-27`). There it rehearses: it builds the five published modules
  at their versions and checks the files that would go to Maven Central. It signs nothing and publishes nothing.
- **What the merge to `main` does:** CI and the Pages workflow run, as for every merge. From then on the README and the
  project site describe `1.1.0`, which Maven Central does not serve until its release.

## 3. Adoption

Nothing moves onto the two kinds with this change. The builds of the organization that have a Gradle plugin module, a
version catalog or a platform, as the roadmap's
[findings](../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md#4-who-else-would-use-it) name them,
each with its verdict:

| Module or build | Verdict | Why |
|---|---|---|
| `build-base`, `build-jvm-library`, `build-publishing` and `build-catalog` here | With [#79][i79] | A release that holds this change has to publish them. Until then `build-logic` does, as before. **Met** by [#79][i79] |
| `build-logic` here | None | It is published nowhere, and has to build whatever a release does |
| The `build-logic` of KotlinBottools, WebTools, MyGameTools, GeneralTools, SpartanGraphics and OrganizationPage | None | Each is on `kotlin-dsl` and is published nowhere |
| MyGameServer's one module, an application with `kotlin-dsl` | Stays as it is | `kotlin-dsl` makes it a Gradle plugin module, and one that declares no plugin is refused (case 7 of [`plan.md`](plan.md#58-what-is-refused) section 5.8). The [roadmap](../65-roadmap-after-1-0-0/architecture.md#77-the-applications) has it drop `kotlin-dsl` before it applies the plugin in either case |
| SpartanGraphics' `graphics-bom` | Stays refused | It is a platform, which waits for the roadmap's `platform-modules` |

No library's move onto the framework waits for this change, and none meets anything new in it.

## 4. Sibling units

What each of the roadmap's later units takes from here is in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. What this change means for them besides:

- **[#79][i79], `self-publication`.** It needs three things, and two have landed: [#23][i23] and the release process
  ([SpartanLaboratories/.github#36][gh36]). It now waits for `1.1.0` on Maven Central alone.
  > **Met 2026-12-29 (#79 as built):** release `1.2.0` builds, checks and publishes the four modules.
- **[#15][i15], `multiplatform-library-plugin`.** The published-output checks left it a second kind of module to add,
  through one registration
  ([#9, section 4](../1-jvm-build-framework/9-published-output-checks/consequences.md#4-sibling-units)). The kinds are a
  list now, and that registration holds the four checks of the jar. The umbrella checks still read `src/main/kotlin`,
  the Kotlin/JVM layout, and need its source folders as before.
- **[#68][i68], `kotlin-consumer-floor`, and [#69][i69], `test-fixtures`.** Each adds a check of what a module
  publishes, and its design has to say which kinds the check is for. A version catalog publishes neither a standard
  library nor test fixtures.
- **[#71][i71], `unpublished-java-floor`.** It takes the Java floor's check to modules that are not published. Beside
  the publishing plugin that check now follows the module's kind, which has to stay so: a catalog with Kotlin for its
  tests publishes no class.
- **[#17][i17] with [#18][i18], `library-root`.** A catalog has no API reference, so the root's aggregate leaves it out.
  The README says so to the author of a root script, and the conventions of the root have to do it.
- **[#70][i70], `gradle-version`.** A Gradle that renames a publication, a task or a component this plugin reads fails
  the plugin's tests when the wrapper moves ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10). A line form that
  it adds to a catalog's file may not show there (section 8).
- **The release process** has a [known gap][gh36-gaps]: it has checked no plugin module and no catalog that this plugin
  publishes. The first are this repository's, once [#79][i79] has landed.
  > **Met 2026-12-29 (#79 as built):** the publishing plugin publishes this repository's three plugin modules and its
  > catalog, and the release process's file check accepts their files.

## 5. Neighbouring issues

- **[#84][i84], [#86][i86] and [#87][i87]**, open: three gaps in the checks of the jar. None is closed here, and all
  three now hold for a Gradle plugin module's jar too.
- **[#90][i90]**, open: detekt's type-resolving analysis does not know a module's compiler plugins. A module with
  `kotlin-dsl` meets it ([`plan.md`](plan.md#52-a-module-with-kotlin-dsl) section 5.2).
- **[#56][i56]**, open: a Gradle plugin module without Kotlin in `build-logic`'s publication convention, which does not
  change here. The publishing plugin refuses such a module, and the issue ends with [#79][i79].
  > **Closed 2026-12-29 (#79 as built):** [#56][i56] ends with the convention's plugin-module branch.
- **[#82][i82]**, open: detekt is switched off in `acceptance-tests`, so it does not see the three new classes and
  their support file there. That issue takes them up with the others.
- **[#35][i35]**, open: the gating sets of `build-base` and `build-jvm-library`. Nothing here touches them.

## 6. The landed units' follow-ups and known gaps

What this change does with the rows of the landed documents that concern it.

| Row | Here |
|---|---|
| The roadmap, [section 8.1](../65-roadmap-after-1-0-0/consequences.md#81-issues-to-file-amend-and-close), order 1: this unit, to be filed | Filed as [#78][i78], and built by this change |
| The roadmap, [section 8.2](../65-roadmap-after-1-0-0/consequences.md#82-what-waits): a plugin of the framework for Gradle plugin modules, with an id of its own | Stays. A plugin module takes the JVM library plugin and the publishing plugin, as a library does, and applies `java-gradle-plugin` itself |
| The same section: a platform (BOM) module, the unit `platform-modules` | Stays. A platform is refused as before |
| The roadmap, [section 10](../65-roadmap-after-1-0-0/consequences.md#10-the-plans-assumptions): A10, that Maven Central takes both kinds from this plugin | Stays open (section 9) |
| #8, [section 4](../1-jvm-build-framework/8-publishing-plugin/consequences.md#4-sibling-units): what a later unit needs after the script goes behind the refusal | Met, so a refused module still shows one error ([`plan.md`](plan.md#53-the-publications) section 5.3) |
| #8, [section 7](../1-jvm-build-framework/8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves): the first real upload to Maven Central by this plugin | Stays, for a library and for both new kinds |
| #9, [section 7](../1-jvm-build-framework/9-published-output-checks/consequences.md#7-follow-ups-this-unit-leaves): a second kind of the module-kind seam, for a multiplatform module | Stays with [#15][i15] (section 4) |
| The same section: the rows of [#84][i84], [#86][i86] and [#87][i87] | Stay (section 5) |
| #10, [section 8](../1-jvm-build-framework/10-published-version-catalog/consequences.md#8-known-gaps): the javadoc jar of a Gradle plugin module without Kotlin | Stays with [#56][i56] (section 5). **Closed** by [#79][i79] |
| #3, [section 6](../1-jvm-build-framework/3-repository-build/consequences.md#6-follow-ups-this-unit-leaves): the rule of a Dokka javadoc jar for every library names no exception for a version catalog | Stays with the organization's rules, now R-1018 (The javadoc jar). The plugin publishes a catalog without one, as this repository does |
| #12, [section 8](../1-jvm-build-framework/12-acceptance-tests/consequences.md#8-known-gaps): the module metadata of the plugin modules names no javadoc variant | Stays. In a plugin module published by this plugin the javadoc jar is a file of the publication too, and no variant |

## 7. Follow-ups this unit leaves

The follow-ups of [`plan.md`](plan.md#follow-ups) section 13, and what else is still to be done. All are open.

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The first runs on GitHub with this change: CI, and the rehearsal of the release (section 2) | The pull request, before the merge | The plan's assumption 3 shown for the new `e2e` class, CI's part of assumption 4 (section 9), and the files of `1.1.0` checked. The runs are later than this file, so it does not say how they came out |
| The release of `1.1.0` | A step of its own ([Releases](../../../CONTRIBUTING.md#releases)), then the change that moves this repository's settings to it ([The modules the latest release builds](../../../CONTRIBUTING.md#the-modules-the-latest-release-builds)) | Both kinds on Maven Central, which [#79][i79] waits for. **Closed** by [#79][i79], which moves the settings to `1.2.0` |
| The first release of either kind by this plugin | The first release of the framework line after [#79][i79] | Maven Central's answer to both (section 9) |
| `check` and a setting that a value source gives: `check` leaves out the logging-backend check and the umbrella checks where an environment variable, a system property or a `ValueSource` gives their setting | [#91][i91] | A check that is switched on runs on `check`, whatever its switch comes from. The defect is in `1.0.0` and `1.0.1`, and this change leaves it as it is |
| A precompiled script plugin, published | When a library of the organization has to publish one | A module whose plugins are scripts publishes as one whose plugins are classes does |
| The JVM library plugin beside `kotlin-dsl` | When a module wants both | A `kotlin-dsl` module under every convention of a library |

The state boards are brought up to date with this change's documents ([`plan.md`](plan.md#84-the-boards) section 8.4).

## 8. Known gaps

What the change leaves open. What it leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **No module of either kind has been uploaded by this plugin.** Maven Central has taken both kinds from `build-logic`.
  With this plugin the `e2e` tests publish both, signed, to a file repository alone.
- **The rule for a catalog knows the lines Gradle 9.7.1 writes.** A form that a later Gradle adds stops the check at
  every version, with a message that names the line and the setting. Until a release of the framework knows the form,
  such a catalog publishes only with the setting off, and its versions go unchecked
  ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10).
- **A catalog whose script chooses a library's jars gets no check of them.** `mavenPublishing { configure(…) }` with
  `KotlinJvm(…)` publishes a jar there, and the plugin does not look into a form the script has chosen
  ([`plan.md`](plan.md#53-the-publications) section 5.3).
- **A second publication that a plugin module's script adds in an `afterEvaluate` fails with the Maven publish plugin's
  text,** "Cannot add task 'dokkaJavadocJar' as a task with that name already exists.", which does not say what to do.
  One the script adds directly is refused by name ([`plan.md`](plan.md#58-what-is-refused) section 5.8, case 9).
- **A precompiled Groovy script plugin is not refused by name.** The plugin looks for `.gradle.kts` scripts, in a module
  with the plugin that `kotlin-dsl` brings. A Kotlin module whose plugins are `.gradle` scripts, which
  `groovy-gradle-plugin` makes plugins of, is not published either, but no message names the script. Where the
  publishing plugin is applied first and the module declares no other plugin, it is refused as one that declares none
  ([`plan.md`](plan.md#58-what-is-refused) section 5.8, case 7). Else its API reference fails, with Dokka's warning that
  the class Gradle generates for the script is undocumented.
- **Some texts say "library" whatever the module's kind.** The failure for a missing `pom.description` asks for "what
  the library does, in a sentence" in a Gradle plugin module and in a catalog too (`Publication.kt:257`). In a plugin
  module the descriptions of `verifyJavaFloor` and `verifyNoLoggingBackend` (`Checks.kt:108`, `:131`) and the failures
  of the two checks (`JavaFloorScan.kt:224`, `:228`, `VerifyJavaFloor.kt:98`, `VerifyNoLoggingBackend.kt:69-71`) say
  "library" as well. What they tell the author to do is right for each kind.
  [#92][i92] has the texts changed.
- **A plugin's id outside the account's namespaces is found by Maven Central alone,** which then refuses the whole
  upload. The README says which ids it takes.
- **A default that a script lays on a marker's POM is lost.** `.convention(…)` gives way to the declaration's string or
  the setting, where a value set with `=` or `.set(…)` wins ([`plan.md`](plan.md#54-the-pom-of-a-plugin-marker) section
  5.4).
- **A plugin that gives a module its kind in an `afterEvaluate` of its own comes too late.** The module is published or
  refused by what it was before ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10).
- **The API reference of a module with `kotlin-dsl` is made at another Kotlin than the module's own:** Dokka reads the
  sources at language version 2.4, and they compile at 2.2. No page and no warning differed in the trial
  ([`plan.md`](plan.md#52-a-module-with-kotlin-dsl) section 5.2).
- **How long a first run of the nested-build tests takes is not measured again.** The README and `CONTRIBUTING.md` give
  about half an hour, downloads included. The times measured are with the downloads in place
  ([`final-implementation.md`](final-implementation.md#verification), "Verification").

## 9. The plan's assumptions

The assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and what is known of each. None has failed.

| Assumption | Outcome |
|---|---|
| 1: the forms of the design compile in this module as they stand | Holds. The module compiles at Kotlin 2.4 in explicit API mode, and detekt and the API check pass. The reader's patterns differ from the plan's for another reason ([`final-implementation.md`](final-implementation.md#deviations), deviation 3) |
| 2: the plugin's whole way through a `kotlin-dsl` module works | Holds: `KotlinDslModuleEndToEndTest`, `a module whose plugin is a class passes check and is published with every file` |
| 3: continuous integration reaches the Gradle Plugin Portal | Holds at the baseline, where the `e2e` set needs it already and passes. Open for the new class until CI's first run on this change (section 7); on a work machine it passes |
| 4: the new nested builds fit the limits of their tasks and jobs | Holds for the tasks, each far inside its 30 minutes on a work machine ([`final-implementation.md`](final-implementation.md#verification)). Open for CI's jobs until the same run. At the baseline those of the integration, `e2e` and nonfunctional sets took 12, 7 and 5 of their 60 minutes ([the run on `e2f198c`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/52072818501)) |
| 5: Maven Central takes the two kinds from this plugin | Open until the first release of the framework line after [#79][i79], as the roadmap's A10 is |

[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i71]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i82]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/82
[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i90]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/90
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[i92]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/92
[gh36]: https://github.com/SpartanLaboratories/.github/issues/36
[gh36-gaps]: https://github.com/SpartanLaboratories/.github/blob/main/docs/plans/36-release-process/consequences.md#5-known-gaps
