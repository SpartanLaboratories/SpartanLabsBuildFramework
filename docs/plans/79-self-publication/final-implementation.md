# Issue #79 — The framework's own modules built and published by its latest release (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-79-self-publication`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to its surroundings (sections 1 to 6),
  the follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

The framework's latest release, `1.2.0` as Maven Central serves it, builds, checks and publishes `build-base`,
`build-jvm-library`, `build-publishing` and `build-catalog`. `build-logic` gives them what no release does, and builds
`markers-core` and `markers-core-commoncheck`. Every statement and every test is the one the plan gives in sections
[6](plan.md#6-file-by-file-changes) and [9.1](plan.md#91-the-tests). What differs from the plan is in comments and in
two places of the contributors' guide: the [deviations](#deviations) below. Which files are new, which change and which
are gone is in [`consequences.md`](consequences.md#2-blast-radius-in-this-repository) section 2.

- **The release in use** (section [5.1](plan.md#51-what-names-the-release)). The version of the catalog `spartan` in
  `settings.gradle.kts` is the only place that names it. Its move to `1.2.0` is a commit of its own, ahead of the rest.
- **The root script** (section [5.2](plan.md#52-one-copy-of-each-carried-tool)) names the release's two plugins and
  every tool they bring, so that the whole build loads one copy of each. Of these it applies Dokka alone, as before.
- **The three plugin modules** (section [5.3](plan.md#53-the-three-plugin-modules)) apply the release's JVM library and
  publishing plugins, and after them three conventions of `build-logic`. Each states its settings in `spartanBuild`,
  the Kotlin floor `2.4.0` among them.
- **The catalog module** (section [5.4](plan.md#54-the-catalog-module)) applies the same two plugins and the convention
  of the `test` repository. Its API dump is empty.
- **What `build-logic` gives these modules** (sections [5.5](plan.md#55-the-plugin-module-convention) to
  [5.7](plan.md#57-the-test-sets)). `buildframework.plugin-module` is two statements. `buildframework.test-repository`
  adds the `test` repository, and leaves the module's publications unsigned in a build that publishes them nowhere else.
  `declareTestSets` names a module's test sets, in one call in each of the six modules on the release.
- **What `build-logic` keeps for the markers** (section
  [5.6](plan.md#56-the-publication-convention-and-the-test-repository) and the unit
  [`declared-sets`](plan.md#declared-sets)). `buildframework.publication` configures a multiplatform library alone.
  `buildframework.test-sets` is unchanged, and a nested build of the harness's multiplatform library sample runs it.
- **The two version lines** (section [5.8](plan.md#58-two-version-lines-in-one-build)). Neither is released beside a
  mere upload of the other, which `RepositoryReleaseIntegrationTest` shows on a copy of this repository's build files.
- **The way back from a release that publishes these modules wrongly** (section
  [5.10](plan.md#510-when-a-release-is-at-fault)) is to revert the unit `four-modules`. That is the commit
  `build: build and publish the framework's own modules with its latest release`.
- **The documents** (sections [8.2](plan.md#82-the-contributors-guide) and
  [8.3](plan.md#83-marks-on-the-older-documents)). `CONTRIBUTING.md` says which modules the release builds, what each
  takes from `build-logic`, and how a plugin module and a catalog module are set up. `CHANGELOG.md` has the entry of
  this change under `## [Unreleased]`. The older documents have their marks. Among these are the dated corrections of
  the two designs: four in [section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build) of the
  roadmap's, and one each in sections 1 and 6.1 of the
  [framework's](../1-jvm-build-framework/architecture.md).

## Acceptance

The points of the table in [section 1](plan.md#how-the-points-of-the-issue-are-met), in their order.

| # | Point | As built |
|---|---|---|
| 1 | The release builds, checks and publishes the four modules | Met. `PublishedModuleScriptsGatingTest` holds the scripts to the release's two plugins, `./gradlew check` runs the release's checks on the modules, and the end-to-end set of `acceptance-tests` reads the files they publish |
| 2 | The plugin-module convention shrinks | Met, to two statements. `PluginModuleConventionComponentTest` holds both, and that the convention applies no plugin |
| 3 | The publication convention keeps the markers' kind alone | Met. `PublicationConventionComponentTest` holds that a Gradle plugin module gets no API reference and no javadoc jar from it, and a Kotlin module no publication |
| 4 | The published files and the API reference are compared | Met. They differ as section [9.3](plan.md#93-the-published-files-and-the-api-reference-compared) expects and in nothing else ([Verification](#verification)) |
| 5 | A release of one line beside an upload of the other is refused | Met in both directions, and a release of all five modules at once is accepted. `RepositoryReleaseIntegrationTest` holds the three |
| 6 | No version moves | Met. `gradle.properties` keeps `1.2.0` and `1.0.0` |
| 7 | [#56][i56] ends | Met. The convention's branch for a Gradle plugin module is gone, and the publishing plugin refuses such a module without Kotlin and says why, which `UnsupportedModuleComponentTest` holds |
| 8 | The test-set statements stand in one place | Met, in `declareTestSets`. `DeclaredTestSetsComponentTest` holds the function, and the `TestSetsGatingTest` of each of the six modules its call |
| 9 | The release in use is `1.2.0` | Met. The runs of section [9.2](plan.md#92-runs) pass on it ([Verification](#verification)) |
| 10 | The Kotlin floor on the plugin modules | Met, `2.4.0` in each. `PublishedModuleScriptsGatingTest` holds the scripts, and `PluginModuleFilesEndToEndTest` that every published class with Kotlin metadata carries that version |

## Deviations

1. **The KDoc of `PluginModuleConventionsIntegrationTest` names `buildframework.test-repository`** already in the
   `test-repository` unit (section 6, [`test-repository`](plan.md#test-repository), which names no edit of that class).
   Its sample applies the convention there, and what the KDoc says of the emptied repository and of signing is that
   convention's. The KDoc is then right on its own when the `four-modules` unit, which rewrites it, is reverted (section
   [5.10](plan.md#510-when-a-release-is-at-fault)). That the `test` repository and its signing rule outlast the rest of
   the publication convention is in the roadmap's
   [section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build).
2. **The contributors' guide says which modules share which values** (`CONTRIBUTING.md`,
   "[The modules the latest release builds](../../../CONTRIBUTING.md#the-modules-the-latest-release-builds)", the bullet
   on the constants of `RepositoryBuild`; section [8.2](plan.md#82-the-contributors-guide)). The plan's text has the
   four published modules share both floors. `build-catalog` publishes no jar and states no Kotlin floor (section
   [5.4](plan.md#54-the-catalog-module)), so the guide gives the Java floor and the repository's address to all four and
   the Kotlin floor to the plugin modules. Which modules here are to state a Kotlin floor is in
   [`consequences.md` of #68](../68-kotlin-consumer-floor/consequences.md#3-adoption), section 3.
3. **The last sentence of `PublishedModuleScriptsGatingTest`'s KDoc** changes with the nested builds of
   `buildframework.test-sets`, whose list of files (section [13](plan.md#from-the-code-at-df00001)) does not name this
   class. The sentence says that a script can lose several of these lines and still build and pass every other test on
   `check`. It said so of each line, which does not hold (section [9.4](plan.md#94-faults-put-in-on-purpose)): without
   its `javaFloor` a module stops the build before any task runs, and without the `experimentalMarker` of `build-base`
   that module's API check fails. What a script on a release has to state is in section 2 of
   [`own-build-on-a-release.md`](../65-roadmap-after-1-0-0/research/own-build-on-a-release.md#2-on-a-release-that-publishes-the-two-kinds).
4. **The comments go beyond the plan's texts** (sections [5.3](plan.md#53-the-three-plugin-modules),
   [5.5](plan.md#55-the-plugin-module-convention), [5.7](plan.md#57-the-test-sets) and
   [6](plan.md#6-file-by-file-changes)). No statement, no test and no assertion differs, so the plan's texts stay as
   they are and the files have the current ones.
   - **`DeclaredTestSets.kt`.** The plan's KDoc has `test` skipped "where none is named", but a call names at least one
     set. `test` is skipped when every named set starts nested builds, and the KDoc says that. A comment gives the
     reason for the condition: with no pattern in its filter `test` would run every class, those that start nested
     builds included. That the release's `test` runs every set, and a module narrows it, is in the roadmap's
     [section 7.1](../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build).
   - **`buildframework.plugin-module`** also says why it names the configuration `compileOnly` by a string: Gradle
     generates `compileOnly(...)` only for a script whose own `plugins` block brings the configuration.
   - **`RepositoryBuildFiles.kt`** also describes its two parameters, and says why its second check for `null` stands
     and which file it counts beside the scripts.
   - **The scripts of the three plugin modules** title a region "the plugin", which was "the plugin and its
     publication", since the POM's block that stood there is gone.
   - **In code whose comments the plan leaves alone.** In `PublicationDefaults.kt` the KDoc of the upload guard marks it
     as security-sensitive, and that of `organizationDefaults()` names the constant `INCEPTION_YEAR` in place of the
     year. `readsRepositoryFiles()` in the script of `test-harness` has a KDoc. The `TestSetsGatingTest` of
     `markers-core` explains the pattern it finds the sets with, as those of the six modules on the release do.
5. **The guide's row on `./gradlew dokkaGeneratePublicationHtml` says what `check` renders** (`CONTRIBUTING.md`, the table
   of commands; section [8.2](plan.md#82-the-contributors-guide), which leaves that row alone). The reference that is
   aggregated at the root is still not part of `check`, but `check` now renders the own reference of each of the three
   plugin modules, since the release's publishing plugin puts that task there. That it does is in section 1 of the
   [plugin's `consequences.md`](../1-jvm-build-framework/8-publishing-plugin/consequences.md).

## Verification

On 2026-12-29, on Linux with four cores, Gradle 9.7.1 and the JDK 21 toolchain:

| Run | Result |
|---|---|
| The test tasks of section [9.2](plan.md#92-runs), with both of `build-logic`'s sets off `check` in full, in one build and each with `--rerun` | Pass, in 13 min 32 s: 1,519 tests in 207 classes, none skipped |
| `./gradlew build dokkaGeneratePublicationHtml` | Passes with no warning, in 1 min 7 s |
| The comparison of section [9.3](plan.md#93-the-published-files-and-the-api-reference-compared) | As the section expects: 41 files and 78 pages, which differ in one comment of the style sheet alone |
| The rehearsal of the same section | Passes. The release process's file check accepts the nine artifacts, and its only warnings say that their versions are on Maven Central already |

- **The 1,519 tests by set:** gating 207, component 600, deterministic 443, integration 110, end-to-end 108 and
  nonfunctional 51.
- **`build` ran on the files as they stand.** The test tasks ran before the last changes to comments, KDoc, the titles
  of regions and the documents, and the comparison and the rehearsal before the last tests as well. No file that a
  module publishes has changed since.
- **The faults of section [9.4](plan.md#94-faults-put-in-on-purpose)** each fail what its two tables say. Each is
  undone.
- **Not run here:** 6 integration classes of `build-base` and 21 of `build-publishing`, which exercise unchanged sources
  and which section [9.2](plan.md#92-runs) leaves to CI. What only GitHub and Maven Central can show is a
  [follow-up](consequences.md#7-follow-ups-this-unit-leaves).

[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
