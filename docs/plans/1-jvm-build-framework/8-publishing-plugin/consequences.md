# Issue #8 — The publishing plugin (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#8][i8], unit `publishing-plugin` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `7e64a26`.
- **Related:** [`plan.md`](plan.md) (section 2 for the trial builds, section 3 for the assumptions, section 12 for the
  seams with the other units, section 13 for the follow-ups); [`research/README.md`](research/README.md) (the POM's
  forms, the address of the source links and the Dokka release).

## 1. Published artifacts

`build-publishing` is the framework's third published module. This unit publishes nothing: both version lines stay at
`1.0.0-SNAPSHOT`, and the first release is [#14][i14]'s. That release takes from here:

- **Two artifacts:** `io.github.spartanlaboratories:build-publishing`, as Java 17 class files, and the marker of the
  plugin id `io.github.spartanlaboratories.build.publishing`.
- **Three dependencies:** `build-base` at the framework's version in compile scope, and the markers of Dokka 2.3.1 and
  of `com.vanniktech.maven.publish` 0.37.0 in runtime scope. There is no Kotlin plugin among them and no logging
  library. The compile scope is what lets a convention plugin of a library's own compile `spartanBuild { }` and the four
  blocks with this plugin's marker alone ([`plan.md`](plan.md#51-the-module-and-its-build-script) section 5.1).
- **A public API of seven settings types** in `com.spartanlabs.build.publishing`. No constructor is in the committed
  dump `build-publishing/api/build-publishing.api`, so a library can read and set the settings and cannot create one.
  The types have their pages in the root API reference and in the module's javadoc jar.

What a library sees of the plugin is in the parent's [section 1](../consequences.md#1-published-artifacts), but for
nine things:

- **Three settings are required:** the repository's address, the POM's description and the footer of the API reference.
  A missing one fails the POM or the API reference, and with them `check` and every publication. It does not fail the
  compilation, the tests or detekt ([`plan.md`](plan.md#56-the-required-settings) section 5.6).
- **`check` generates the POM and the API reference.** A library's ordinary `check` then runs Dokka whenever its sources
  or its settings have changed ([`plan.md`](plan.md#513-what-check-makes) section 5.13).
- **The API reference follows the Kotlin versions the library compiles at,** also the ones its script sets in Kotlin's
  own block, and not the settings alone ([`plan.md`](plan.md#510-the-kotlin-versions-dokka-reads-at) section 5.10).
  Java's own classes it takes from the JDK that runs Gradle (section 8).
- **Dokka is 2.3.1** and not 2.3.0, which fails a library that inherits a private member whose type it does not see
  ([`plan.md`](plan.md#515-dokka-231) section 5.15).
- **A value that a script sets on Dokka or on a publication's POM wins over the setting.** A licence or a developer
  added there comes beside the one of the settings. Inside `customize { }` none of the settings is in reach: a licence
  goes in Gradle's own `licenses { license { } }` there, and `license { }` does not compile. Everything a script can
  still set, with its outcome, is in [`plan.md`](plan.md#516-what-a-librarys-script-can-still-set) section 5.16.
- **The library's publication, `maven`, is the plugin's.** A script chooses its jars with
  `mavenPublishing { configure(…) }`. One that makes a publication of that name in another way fails, with a message
  that says what to call ([`plan.md`](plan.md#57-the-publication) section 5.7).
- **A script that calls `publishToMavenCentral()` or `signAllPublications()` itself fails,** because the plugin has made
  both calls. So does a library that applies `com.vanniktech.maven.publish` as well, with `mavenCentralPublishing` or
  `signAllPublications` at `true`: that plugin makes the call again.
- **An upload does not release the library, whatever Gradle property is set.** `publishToMavenCentral` uploads, and
  `publishAndReleaseToMavenCentral` releases and waits until Central has validated the upload. The Maven publish
  plugin's Gradle properties for both choices have no effect ([`plan.md`](plan.md#53-the-plugins-it-applies)
  section 5.3). The Maven publish plugin uploads every module of a build as one deployment, which a release of any of
  them releases, so a build that uploads the library without its release fails before any task runs where it
  releases another module, and, with Gradle's isolated projects, where it has another project
  ([`plan.md`](plan.md#57-the-publication) section 5.7).
- **A root script that names this plugin or Dokka names both plugins of the framework,** with `apply false`
  ([`plan.md`](plan.md#2-current-state) section 2 has the cases).

The four published-output checks of that section arrive with [#9][i9]. Until then the block `checks` is empty.

## 2. Blast radius in this repository

- **New:** the module `build-publishing/`: its script, the plugin in `com.spartanlabs.build.publishing`, the API dump,
  and its tests in `com.spartanlabs.testing.<set>.build.publishing`.
- **Changed at the root:** `settings.gradle.kts` includes `build-publishing`, `build.gradle.kts` adds it to the root API
  reference, and `gradle/libs.versions.toml` names Dokka 2.3.1.
- **Changed in `test-harness/`:** two new files in `com.spartanlabs.testing.support.build`. `RepositoryFiles.kt` has
  `REPOSITORY_PROPERTY`, `repositoryDirectory` and `catalogVersion`, and `InMemoryProjects.kt` has `inMemoryProject`.
  The module's own tests cover the first and take the property's name from it. The KDoc of `BuildSupportGatingTest`
  says that the gating check of the second is in `build-base`.
- **Changed in `build-base/`:** the KDoc of `SpartanBuildExtension`, which says that a block of another plugin can hold
  a required setting, and the marker `@SpartanBuildDsl`, which also targets types, with a KDoc that says when a block
  puts it on a type ([`plan.md`](plan.md#621-build-basesrcmainkotlincomspartanlabsbuildspartanbuilddslkt) section 6.21).
  Seven test classes import the two helpers from the harness, the module's own copies are gone, and the harness's
  `inMemoryProject` has its component test and its gating check here. The dump of `build-base` is the same: it records
  no annotation's targets.
- **Changed in `build-jvm-library/`:** its tests alone: the same two helpers, in seven classes.
- **Changed in `build-logic/`:** one test, `RootBuildFilesGatingTest`, whose two lists name the module.
- **Not changed:** the conventions of `build-logic`, the workflow, and the sources of `build-jvm-library`.
- **What names Dokka's version:** one line of the build, `gradle/libs.versions.toml:7`. No source, test, script or
  workflow does: the gating test of the carried plugins reads it from the catalog, and the case that 2.3.0 fails is a
  test of its own ([`plan.md`](plan.md#integration-set) section 9). The state board `docs/dashboards/index.html` shows
  2.3.0 until the board tooling brings it up to date. The plan documents of the design, of [#3][i3] and of [#4][i4] name
  2.3.0 as records of their time; the passages of the design that say what the framework carries have a dated note
  (below).
- **What `./gradlew build` does now:** it also compiles `build-publishing`, runs its gating, component and deterministic
  sets through `test`, compares its public API with the dump, validates the plugin and runs detekt over its main and
  test sources. A change to `gradle/libs.versions.toml`, `gradle.properties`, the module's script or its set folders
  runs those tests again, and so does a change to `build-base`, which the module is built on, or to `build-jvm-library`,
  which its tests apply.
- **What the nested-build sets do now:** `./gradlew integrationTest` also runs this module's 30 tests with 27 nested
  builds. What they take, and what the command of the plugin-test job takes from an empty TestKit home with the size of
  the home it fills, are in [`final-implementation.md`](final-implementation.md#verification).
- **What `./gradlew dokkaGeneratePublicationHtml` does now:** it renders pages for `build-base` and `build-publishing`,
  with Dokka 2.3.1.
- **The CI jobs** take the module with no edit to the workflow. On a hosted runner the plugin-test job took 5 minutes 32
  seconds without it, and about 7 minutes are expected with it (section 9).
- **Earlier documents:** four of the parent's have dated notes on what this unit made no longer current
  ([`plan.md`](plan.md#with-the-as-built-record) section 6): [`architecture.md`](../architecture.md) (sections 3, 6.3,
  6.5, 7.1, 8.3 and 11), [`consequences.md`](../consequences.md) (section 1, beside this unit's line in section 6
  and the link to its known gaps in section 9), [`research/settings-dsl-shape.md`](../research/settings-dsl-shape.md)
  (finding F3) and [`research/README.md`](../research/README.md#verification-results) (claim 10 of that finding, among
  the claims that do not hold).
- **Prose:** `README.md` (a section **The publishing plugin**, two sentences of **Building**, and the time and the size
  of a first nested-build run in **Testing**), `CONTRIBUTING.md` (the sections **A plugin module** and **The test
  harness**, the commit scope `build-publishing`, and the same two numbers in its table of commands) and `CHANGELOG.md`
  (an entry under `## [Unreleased]` / `### Added`, and the harness's entry extended).

## 3. Adoption

Nothing in this repository moves onto the plugin with this unit, and no library does before its own move, as the
parent's [section 3](../consequences.md#3-adoption) says. These do the same work, and stay until then:

- **`buildframework.publication`**, with `PublicationDefaults.kt`, publishes this repository's own modules, because a
  build cannot apply a plugin it is still building. Its POMs have the licence's long name with an `http` address, and an
  SCM connection over `git://`, where the plugin writes other forms ([#33][i33], section 5).
  > **Corrected 2026-12-29 (#79 as built):** the latest release publishes the four modules of the framework line. The
  > convention publishes `markers-core` alone.
- **KotlinBottools' convention `bottools.published-library` and its twin in WebTools** are the source of the port, with
  their tests; [`plan.md`](plan.md#2-current-state) section 2 says where each part and each test case went. Each library
  removes its own copy in its move.
- **The publication blocks of MyGameTools, GeneralTools, SpartanGraphics and MyGameServer** are as before.

What this unit adds to the moves the parent lists:

| Library | What its move meets |
|---|---|
| Every one | The three required values. Its own calls of `publishToMavenCentral()` and `signAllPublications()` go, and `com.vanniktech.maven.publish` itself, which every one of them but SpartanGraphics applies today. Four things in its POM change ([`plan.md`](plan.md#58-the-pom) section 5.8), and the year it states today stays only where it sets `pom.inceptionYear`. A Gradle property that makes an upload a release, or chooses what a release waits for, has no effect; no repository of the organization sets one in its files. A build that releases one module and uploads another without its release fails before any task runs; a release of every module passes |
| KotlinBottools, WebTools, MyGameTools | Their style sheets and logos are in `docs/dokka/styles` and `docs/brand` already, so no setting names them. The footer is the one value of the theme they state |
| KotlinBottools, WebTools, MyGameTools | Each has its conventions in a `build-logic` of its own. GeneralTools has one on a topic branch and not yet on its default branch. A convention that stays there can state the three required values once for every module: it compiles `spartanBuild { }` with this plugin's marker as its dependency ([`plan.md`](plan.md#51-the-module-and-its-build-script) section 5.1) |
| KotlinBottools, WebTools, MyGameTools | Their call of `mavenPublishing { configure(…) }` can go, because the plugin's detection gives a Kotlin/JVM library the same jars. One that stays keeps the script's choice. No library of the organization makes a publication of its own today, so none meets the refusal of a second `maven` |
| WebTools, MyGameTools, GeneralTools, MyGameServer | Their default branch is `master`. The source links follow it with no setting |
| KotlinBottools | The skip of its test-fixtures variants and the check on them ([KotlinBottools#65][kb65]) have no counterpart in the plugin. Its move gives them a home |
| MyGameServer | Its one module applies `kotlin-dsl`, which makes it a Gradle plugin module, and the plugin refuses it. The module has to drop `kotlin-dsl` before it can apply the plugin |

## 4. Sibling units

[#3][i3] `repository-build`, [#4][i4] `test-harness`, [#5][i5] `ci`, [#6][i6] `base-plugin` and [#7][i7]
`jvm-library-plugin` have landed, and this unit's seams with them are pinned to their code as built. What each later
unit takes from this one is the parent's [section 6](../consequences.md#6-sibling-units); the values this unit fixes at
each seam are in [`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12.

Seven things bind every plugin module ([#6's section 4](../6-base-plugin/consequences.md#4-sibling-units)), and this
unit adds an eighth: **a plugin module takes `build-base` as `api`.** A library's own convention plugin compiles against
what a marker hands on in compile scope, and the settings' root is a type of `build-base`
([`plan.md`](plan.md#51-the-module-and-its-build-script) section 5.1). `build-jvm-library` does not do so yet
([#34][i34]). **Closed** by [#34][i34]
([`../7-jvm-library-plugin/34-build-base-compile-scope/final-implementation.md`](../7-jvm-library-plugin/34-build-base-compile-scope/final-implementation.md)).

Four facts concern any later plugin, [#9][i9]'s checks first:

- **A provider that fails ends the whole build where a task's parameters are stored in the configuration cache.** A
  required value that such a parameter takes is given to it as it is, and an action of the task checks that it is there.
  Then only that task fails. The footer is checked this way. The POM's values need no such care, because Gradle keeps
  their failure for the POM's own task ([`plan.md`](plan.md#56-the-required-settings) section 5.6).
- **Gradle runs `afterEvaluate` actions in rounds.** Each action that was there when the script ended runs, also after
  another has failed. The actions they add run after all of them, and not at all once one has failed. This plugin has
  one action, whose first step refuses a module of another kind, and which adds one for what asks whether a setting has
  a value. What a later unit needs after the script goes behind the refusal, so that a refused module shows one error:
  into the first action, or into the added one where a value that the script sets in an `afterEvaluate` is to count
  ([`plan.md`](plan.md#54-when-the-settings-are-read) section 5.4).
- **On a file collection with a default, `from(…)` adds and `setFrom(…)` and `=` replace.** The design had any value
  replace the default ([`plan.md`](plan.md#511-the-theme-and-the-footer) section 5.11).

- **A block that hands a script a type that is not a settings type puts the marker on it,** as `customize` does with
  `Action<in @SpartanBuildDsl MavenPom>`. Without the marker the settings of the outer blocks stay in reach inside the
  block, and a script that means to add to Gradle's model changes a setting instead
  ([`plan.md`](plan.md#55-the-four-blocks) section 5.5).

What each unit meets:

- **[#9][i9] `publication-checks`:** the block `checks` of the type `ChecksSettings`, empty and with no default;
  `mavenPublications`, the live collection of the publications; the library's publication `maven`, created after the
  script has run; and `required` and `missingSetting`, which give a required setting the message of the others. Its
  tasks join `check` where the POM and the API reference do. The POM is generated on `check` already, so a check that
  reads it adds no new work there. Its tests find their libraries in `InMemoryLibraries.kt` and `LibrarySamples.kt`.
- **[#10][i10] `version-catalog`:** the alias `build-publishing` names this plugin. The file it publishes names Dokka
  2.3.1.
- **[#11][i11] `markers`:** nothing but Dokka 2.3.1, which makes the markers' API reference.
- **[#12][i12] `acceptance`:** the cases that need the plugins from a repository, all tried by hand
  ([`plan.md`](plan.md#2-current-state) section 2): a library with both plugins and its three values; a library of two
  modules, with the root scripts that pass and the ones that fail; a library whose own convention sets the blocks; and
  an unsigned snapshot beside a release signed with the harness's throwaway key. The convention is a precompiled script
  plugin in the library's `build-logic`, with this plugin's marker as its one dependency. That build applies
  `kotlin-dsl`, which Gradle takes from the Gradle Plugin Portal and which Maven Central does not have. The javadoc jar
  of this module holds pages, as the one of `build-base` does and the one of `build-jvm-library` does not. It keeps the
  machine's signing key out of the framework's own test publication ([#32][i32]), and measures the plugin-test job's
  time again. The plugin's refusal of a Dokka that does not see the module's Kotlin plugin is reached only with a root
  script that names Dokka alone. With one that names the publishing plugin alone, a module fails earlier, while its
  plugins are applied, with detekt's message ([`plan.md`](plan.md#2-current-state) section 2). The Maven publish
  plugin's own check of the Kotlin plugin fails at the same point where it alone is on the root's class loader: "Make
  sure the Kotlin version 2.2.0 or newer is applied." A test of the refusal takes the root script that names Dokka
  alone.
  > **Corrected 2026-12-22 (#11 as built):** the machine's key is kept out of the framework's own test publication
  > already ([#32][i32] is fixed by [#11][i11]). See
  > [`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4.
- **[#13][i13] `project-site`:** the index of the root API reference names `build-base` and `build-publishing`.
- **[#14][i14] `first-release`:** the plugin id, the four blocks with their settings and defaults, what the plugin's
  marker hands on at compile time, what `check` generates, that an upload does not release and that a build that
  could release it otherwise fails, and the name of the task `dokkaGeneratePublicationHtml` freeze there. Its account
  of how a library applies the framework holds three rules from this unit, and two names deserve a second look before
  they freeze (section 7).

## 5. Neighbouring issues

Ten issues were opened from this unit's work. All but the eighth are for what it found outside its own scope: the first
seven are among the issues below, the ninth is in section 6 and the last in section 7. The eighth is for one of this
module's own tests, and is in section 8:

- [SpartanLaboratories/SpartanLabsBuildFramework#33][i33]
- [SpartanLaboratories/SpartanLabsBuildFramework#34][i34]
- [SpartanLaboratories/SpartanLabsBuildFramework#35][i35]
- [SpartanLaboratories/SpartanLabsBuildFramework#36][i36]
- [SpartanLaboratories/SpartanLabsBuildFramework#37][i37]
- [SpartanLaboratories/SpartanLabsBuildFramework#38][i38]
- [SpartanLaboratories/SpartanLabsBuildFramework#39][i39]
- [SpartanLaboratories/SpartanLabsBuildFramework#40][i40]
- [SpartanLaboratories/.github#31][g31]
- [SpartanLaboratories/.github#32][g32]

The issues that bear on this unit:

- **[#15][i15]**, open: the multiplatform library plugin. The refusal of a multiplatform module becomes support there.
  The Maven publish plugin's detection knows that kind already. The versions Dokka reads at come from the Kotlin/JVM
  plugin's options alone, so they need the multiplatform plugin's beside them. Its module takes `build-base` as `api`
  (section 4).
- **[#17][i17]**, open: the root of a multi-module library. Whatever writes that root block names both plugins with
  `apply false` where it names Dokka, and gives the aggregate its theme and its footer, which this plugin sets on
  modules alone.
- **[#19][i19]**, open: the Kotlin Gradle plugin's own ABI validation in place of the validator that `build-jvm-library`
  carries. With isolated projects that validator keeps the JVM library plugin out of a module that has another project
  below it, also a plain one: the plugin fails when it is applied, "Project ':lib' cannot access
  'Project.configurations' functionality on subprojects via 'allprojects'". The move that the issue asks for takes the
  validator out. Without isolated projects a plain project below the module does no harm, and this plugin has no such
  limit.
- **[#21][i21]**, open: values shared by a library's modules. The repository's address and the footer are the same in
  every module of a library. Until then each module states them, or a convention plugin of the library's own does.
- **[#22][i22]**, open: the organization's theme shipped with the framework. It would become the default of
  `apiDocs.styleSheets` and `apiDocs.assets`.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release. Neither is published, so
  neither applies this plugin.
- **[#26][i26] and [#27][i27]**, open: defects in `test-harness`. This unit changes neither, and no test of
  `build-publishing` depends on either.
- **[#29][i29]**, open: the system type of each system in `docs/dashboards/systems.json`. `publishing-plugin` is one of
  its entries.
- **[#32][i32]**, open: the framework's own test publication signed with the machine's key. This unit changes nothing
  there. Its own tests cannot sign with that key: a nested build has a Gradle user home of its own, and the module's
  test JVMs get none of the variables that set a Gradle property.
  > **Corrected 2026-12-22 (#11 as built):** fixed by [#11][i11]: a build that publishes a module only to its `test`
  > repository signs nothing of it. See [`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule),
  > section 5.4.
- **[#33][i33]**, open: the framework's own POMs. `PublicationDefaults.kt` gives them an SCM connection over `git://`,
  which GitHub has not served since 2022, and the licence's long name with an `http` address. The issue asks for the
  forms this plugin gives a library, in `build-logic`. This unit changes nothing there.
- **[#34][i34]**, open: `build-base` in runtime scope in the landed `build-jvm-library`. A convention plugin of a
  library's own with that plugin's marker alone does not compile `spartanBuild { }`: "Unresolved reference 'javaFloor'".
  With this plugin's marker beside it, it does. The issue asks for the scope this module has, with the gating test that
  names it. This unit does not touch `build-jvm-library`'s script.
- **[#35][i35]**, open: the gating sets of `build-base` and `build-jvm-library` check the build's metadata alone, so
  `gatingTest` passes where a change breaks what either plugin does to a project. The issue asks for one test in each
  that applies the plugin to an in-memory project, as this module's `PluginAppliesGatingTest` does (section 7).
- **[#36][i36]**, open: the framework's own publication. `buildframework.publication.gradle.kts` calls
  `publishToMavenCentral()` without its arguments, so a Gradle property such as `mavenCentralAutomaticPublishing=true`
  makes an upload of the framework's modules a release. The issue asks for the two arguments this plugin gives, in
  `build-logic`. This unit changes nothing there.
- **[#37][i37]**, open: with Gradle's isolated projects the JVM library plugin fails in a root project that has any
  project below it, through the binary-compatibility validator ([#19][i19] above). Section 2 of [#7's
  plan](../7-jvm-library-plugin/plan.md#2-current-state) says that such a library works, which holds only with isolated
  projects off. The issue asks for the limit to be stated, or for the plugin to fail early with a message of its own.
  The integration test of a root library with a child project here applies the Kotlin plugin alone for that reason.
- **[#38][i38]**, open: the tests of the harness's `inMemoryProject` are in `build-base`, since the harness's own test
  JVMs bind logback and Gradle's `ProjectBuilder` cannot run there. The issue asks for a test JVM of the harness without
  logback, and the two classes moved into it (section 7).
- **[#39][i39]**, open: the framework's own publication again, as a question of design.
  `buildframework.publication.gradle.kts` makes a publication for a Gradle plugin module, with Dokka's output as its
  javadoc jar and a sources jar, and for a version catalog; a module with neither plugin has none. The three published
  modules are Gradle plugin modules, and no other module of the build applies the convention. The issue asks whether the
  convention should give a Kotlin/JVM module that is not a Gradle plugin a publication with the same two jars, for when
  the build first has one. Nothing published today is affected, and this unit changes nothing there.
- **[KotlinBottools#65][kb65]**, open: that library's test-fixtures variants kept out of its publication. The plugin
  publishes them where `java-test-fixtures` is applied, as the Maven publish plugin does.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md), [#4's
file](../4-test-harness/consequences.md), [#5's file](../5-ci/consequences.md), [#6's
file](../6-base-plugin/consequences.md) and [#7's file](../7-jvm-library-plugin/consequences.md) that concern it:

| Row | Here |
|---|---|
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): the four conventions of `build-base`, and the module in the settings and in the root API reference | Met, with the two lists of `RootBuildFilesGatingTest` |
| #4, follow-up ([section 7](../4-test-harness/consequences.md#7-follow-ups-this-unit-leaves)): the integration sets of the plugin modules with `PluginSource.Injected` | Closed: this module is the last of the three, with eight classes and 27 nested builds |
| #4, follow-up (section 7): what the organization's definitions of the component and integration sets (R-10068, R-10069) say of a temporary directory of the test's own | Still open, in the organization's rules: [SpartanLaboratories/.github#31](https://github.com/SpartanLaboratories/.github/issues/31). The five component classes of `build-publishing` work on such a directory and are in the component set on the same reading, and so are the harness's `RepositoryFilesComponentTest`, which also sets a system property and restores it after each test, and `InMemoryProjectsComponentTest` in `build-base` ([`plan.md`](plan.md#9-test-plan) section 9) |
| #5, follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): the plugin-test job's time with every module's sets | Carried on: this module's set joins the job, and [#12][i12] measures it with every module's |
| #6, [section 4](../6-base-plugin/consequences.md#4-sibling-units): the seven things that bind every plugin module | Met ([`plan.md`](plan.md#follow-ups) section 13) |
| #6, follow-up ([section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves)): the base plugin taken from a repository, and a library's root script without its `apply false` lines | Carried on to [#12][i12], with this plugin too |
| #6, follow-up (section 7): the rule on the root script in the README's account of applying the framework | Carried on to [#14][i14], in the wider form of section 7 here. The README's section on this plugin has it already |
| #6, follow-up (section 7): R-30's sentence for Gradle's logger | Still open, in the organization's rules. This module logs through Gradle's logger too |
| #6, known gap ([section 8](../6-base-plugin/consequences.md#8-known-gaps)): a root script that names the base plugin and not the Kotlin plugin fails with detekt's message | Stays, and reaches this plugin: a root script that names it alone fails with the same message (section 8) |
| #7, [section 4](../7-jvm-library-plugin/consequences.md#4-sibling-units): where the version a library compiles at is held, and that a value set before the plugin is applied stays | Both taken: Dokka's versions come from the options of Kotlin's target, and every value is handed on as a convention |
| #7, follow-up ([section 7](../7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves)): one home for the helpers `RepositoryFiles.kt` and `inMemoryProject` | Closed: both are in `test-harness`, and no plugin module has a copy. The tests of `inMemoryProject` stay in `build-base` until the harness can run them (section 7) |
| #7, follow-up (section 7): the machine's signing key kept out of the framework's own test publication | Still [#12][i12]'s ([#32][i32]). **Closed** by [#11][i11], which fixes [#32][i32] ([`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4) |
| #7, follow-up (section 7): four rules in the README's account of how a library applies the framework | Still [#14][i14]'s, with the three of section 7 here |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The plan's P2 and P3 settled on a hosted runner (section 9) | The pull request's first run, before the merge | The outcome of each, and a fix, or the plugin-test job split by test set, where one fails |
| The plugin taken from a repository, the root scripts that pass and the ones that fail, a convention plugin of a library's own, the refusal of a Dokka that does not see the Kotlin plugin, and a module in a build that has no Kotlin Gradle plugin | [#12][i12] | All of them under test (the plan's P1), the refusal with the root script that reaches it (section 4), and the module refused with the plugin's own message (section 8). **Closed** by [#12][i12]: the library of `LibraryConventionsEndToEndTest`; `RootScriptsEndToEndTest`'s thirteen cases, among them Dokka alone at the root, refused with the plugin's message, and a module in a build with no Kotlin Gradle plugin; and `LibraryConventionEndToEndTest`, a convention plugin of a library's own ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#6-the-landed-units-follow-ups-and-known-gaps), section 6) |
| Three rules in the README's account of how a library applies the framework: the three required values; a root script that names this plugin or Dokka names both plugins, with `apply false`; and a library drops its own two calls of the Maven publish plugin, and that plugin's id | [#14][i14] | A library author who reads them before a build fails. **Closed** by [#14][i14]: the README has the three, in [a module](../../../../README.md#a-module) and [the root script of a library of several modules](../../../../README.md#the-root-script-of-a-library-of-several-modules) |
| The names of the settings, looked at once more before they freeze | [#14][i14] | `repository.defaultBranch` also takes a tag or a commit, which its name does not say, and the name of the block `checks` once [#9][i9] has filled it. **Closed** by [#14][i14]: the setting is `repository.sourceRef` now, and `checks` keeps its name ([`../14-first-release/plan.md`](../14-first-release/plan.md#52-the-settings-surface-frozen), section 5.2) |
| The framework's own POMs in the forms the plugin writes (section 5) | [#33][i33], before the first release ([#14][i14]), since a published POM cannot change | The framework's modules described as the libraries it publishes are. `PublicationConventionComponentTest` holds the old forms and changes with them. **Closed** by [#33][i33]: the framework's POMs state the forms the plugin writes, and the component tests expect them ([`../3-repository-build/33-pom-scm-and-licence/final-implementation.md`](../3-repository-build/33-pom-scm-and-licence/final-implementation.md)) |
| `build-base` in compile scope in `build-jvm-library` too (section 5) | [#34][i34], before the first release ([#14][i14]), which freezes the scopes | A convention plugin that has the JVM library plugin's marker alone compiles `spartanBuild { }`. **Closed** by [#34][i34]: `build-jvm-library` has `build-base` as `api` ([`../7-jvm-library-plugin/34-build-base-compile-scope/final-implementation.md`](../7-jvm-library-plugin/34-build-base-compile-scope/final-implementation.md)) |
| The framework's own publication given both arguments of `publishToMavenCentral` (section 5) | [#36][i36], before the first release ([#14][i14]), since a release cannot be undone | An upload of the framework's modules that no Gradle property makes a release. **Closed** by [#36][i36] ([`../3-repository-build/36-publication-auto-release/final-implementation.md`](../3-repository-build/36-publication-auto-release/final-implementation.md)) |
| A gating test that applies the plugin, in `build-base` and in `build-jvm-library`, whose gating sets check the build's metadata alone | [#35][i35] | A change that breaks either plugin fails in the set that runs before a commit, as in this module, whose `PluginAppliesGatingTest` evaluates a library with the plugin |
| The tests of the harness's `inMemoryProject`, `InMemoryProjectsComponentTest` and `InMemoryProjectsGatingTest`, moved from `build-base` to `test-harness` | [#38][i38], which gives the harness's tests a JVM without logback, where an in-memory project runs | The helper's tests in the module that holds the helper, and `build-base`'s tests of its own plugin alone |
| Whether the framework's own publication convention gives a Kotlin/JVM module that is not a Gradle plugin a publication, with Dokka's output as its javadoc jar and a sources jar, as the plugin modules have (section 5) | [#39][i39] | The convention's answer for such a module, for when the build first has one: a publication like the plugin modules', or none, as today |
| `BuildFeaturesIntegrationTest`, `a build that does not upload to Maven Central creates neither task of the upload`, which fails at times (section 8): the cause found, and the test made to observe the creation of the tasks in a way that cannot be lost | [#40][i40] | An integration set of the module that does not fail at times, and a failure of that test that says something of the plugin's tasks. **Closed** by [#40][i40]: [`final-implementation.md`](../../40-build-features-test-first-build-output/final-implementation.md) |
| Whether a module that is not published belongs in the root API reference: R-104 says to aggregate the modules of a multi-module build at the root, and not whether one that is not published is among them | [SpartanLaboratories/.github#32][g32], in the organization's rules | The rule stated for a module that is not published, and the root API reference of this build, which holds the three published modules and leaves out `test-harness`, as it did before this unit, shown to follow it or brought in line with it |
| The release process for a module without `coordinates(…)`, and R-104's lines on a module | The organization's rules, before and with the first library that moves (the parent's [section 5](../consequences.md#5-the-organizations-rules-and-documents)) | A library that moves is recognised as published, and the rule names this plugin |
| The first real upload to Maven Central, as an exploratory step: `publishToMavenCentral`, Central's validation of the deployment, which is then dropped, and `publishAndReleaseToMavenCentral` | The first library that moves, after the first release ([#14][i14]) | The outcome of the plan's P4: Central's answer to a publication of this plugin, and a fix in a release of the framework where it refuses one |

The other follow-ups of [`plan.md`](plan.md#follow-ups) section 13 are the skip of a library's test-fixtures variants
(section 5), and two that this unit carries on, R-30's sentence and the plugin-test job's time (section 6).

## 8. Known gaps

- **A link to the source follows the branch and not the release.** The default branch moves on after a release, so a
  line can have moved and a file can be gone. `repository.defaultBranch` takes the release's tag where a library wants
  fixed links. The README says so.
  > **Corrected 2026-12-23 (#14 as built):** the setting is `repository.sourceRef` now.
- **A Kotlin version set on one source set or one compile task alone does not reach Dokka.** The options of Kotlin's
  target do not hold it. Such a library sets the `languageVersion` of Dokka's source set itself.
- **A library on a Kotlin newer than Dokka's compiler is read as that compiler reads it.** Dokka 2.3.1 embeds the
  release candidate of Kotlin 2.5.0, which knows the language versions up to 2.7. A library on a newer Kotlin plugin
  hands Dokka its language version, and Dokka reads a version after 2.7 at 2.5, without a message
  ([`plan.md`](plan.md#510-the-kotlin-versions-dokka-reads-at) section 5.10). What the newer version changes shows
  first in the API reference.
- **The API reference takes Java's own classes from the JDK that runs Gradle, and not from the toolchain.** A library
  whose public API or KDoc names a type which that JDK does not have compiles, and then its API reference and `check`
  fail with "… is unresolved", which does not point to the JDK. Dokka has no setting for another one
  ([`plan.md`](plan.md#59-what-dokka-is-told) section 5.9). The default floor, 11, keeps newer types out. KotlinBottools
  sets Java 21 and MyGameTools Java 23 today, and the CI of both starts Gradle on that JDK. A type that Java has dropped
  since a library's floor fails the same way. The README says which JDK Gradle has to run on.
- **An address or an organization that a script sets in an `afterEvaluate` inside another one comes too late.** The POM
  has the address, but the API reference has no link to the source and the POM names no organization, without a word.
- **A script cannot make a publication named `maven` itself.** The plugin refuses it and names
  `mavenPublishing { configure(…) }`, which chooses the jars and nothing else. A publication the script fills by hand
  takes another name, and stands beside the plugin's.
- **A second publication of the library can overwrite the first.** Without an `artifactId` of its own it has the
  library's coordinates. Gradle warns that the two will overwrite each other, and publishes both. The README says so.
- **`java { withJavadocJar() }` fails the publishing, and `check` does not show it.** Java's task and the plugin's write
  the same `-javadoc.jar`, and Gradle stops at `:dokkaJavadocJar` with an implicit dependency. The README says to leave
  the call out.
- **The source links take the settings directory for the root of the repository.** A build in a subfolder of its
  repository adds its own `sourceLink`, and so does a module whose sources are outside the settings directory, which
  has no link from the plugin. A module on another drive than the settings directory configures, and fails by itself
  in Kotlin's incremental compilation, in detekt's entry in the configuration cache and in Dokka's task that logs the
  pages' address, each on the two roots ([`plan.md`](plan.md#2-current-state) section 2).
- **A second call of `publishToMavenCentral()` or `signAllPublications()` fails with the Maven publish plugin's
  message,** which says that the value is final and not that this plugin made the call. A library that applies
  `com.vanniktech.maven.publish` as well, with `mavenCentralPublishing` or `signAllPublications` at `true`, fails with
  the same message while its plugins are applied. The README has the message and says to leave that id out.
- **`com.vanniktech.maven.publish` applied as well, with neither property set, passes.** Its `POM_NAME` and
  `POM_DESCRIPTION` then give the POM its name and its description over the settings, and its other `POM_*` Gradle
  properties set their entries as a script does, without a word. The README says to leave that id out.
- **A licence or a developer that a script adds comes beside the one of the settings.** A library with two licences sets
  the first with the settings and adds the second. No setting leaves the entry out.
- **One missing value is shown at a time for each task.** A POM that lacks the description and the address names the
  description, and the address on the next run.
- **A blank text passes as a required value.** `footer = ""` gives the pages Dokka's own text at their foot, "© 2026
  Copyright", and `description = ""` gives the POM an empty `<description/>`.
- **A root script that names this plugin alone fails with detekt's message,** "Failed to apply plugin class
  'dev.detekt.gradle.plugin.DetektBasePlugin'.", which does not say that the Kotlin plugin is missing there.
- **No test runs the plugin in a build that has no Kotlin Gradle plugin.** The plugin keeps its one use of that
  plugin's types in `KotlinVersions`, a class of its own, so that it runs in such a build and refuses the module, which
  has no Kotlin JVM plugin, with its own message. That it does is not shown: the module's test JVMs and its nested
  builds all have the Kotlin Gradle plugin on their class path. A build from a repository can show it ([#12][i12],
  section 7). **Closed** by [#12][i12]: in a build from the file repositories with no Kotlin Gradle plugin, the plugin
  refuses the module with its own message, and the output names no missing class
  ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#6-the-landed-units-follow-ups-and-known-gaps),
  section 6)
- **A release can be published unsigned where a script asks for it.** `signing { isRequired = false }` takes the
  requirement away, and a repository other than Maven Central may take the files.
- **With Gradle's isolated projects an upload without the release fails in a build of more than one project,** also
  where no module would release it, because a module cannot see the tasks of another there. Such a library is
  uploaded with its release, by `publishAndReleaseToMavenCentral`, or with isolated projects off
  ([`plan.md`](plan.md#57-the-publication) section 5.7).
- **A release of the library also releases a module of the build that the Maven publish plugin's own uploads without
  its release.** The deployment is one for the build, and only a module with this plugin refuses an upload beside a
  release ([`plan.md`](plan.md#57-the-publication) section 5.7).
- **On a hit of the configuration cache the check of an upload without its release does not run again.** The build
  takes its task graph from the stored entry, which the check let through when the entry was stored. No change has been
  found that alters what the check decides and still lets a build reuse that entry, and none is under test.
- **Only a repository on GitHub has a setting.** A library elsewhere sets the POM's address, its SCM entries and Dokka's
  source link in Gradle's and Dokka's own blocks.
- **In a Groovy script a block opens inside another.** No marker binds Groovy, which looks a name up in the blocks
  around the one whose object lacks it: `spartanBuild { pom { repository { … } } }` sets the repository's settings, and
  so does `repository { … }` inside `customize`, once the publication is made. A name that Gradle's POM has stays
  Gradle's there: `license { … }` inside `customize` adds a licence to the POM ([`plan.md`](plan.md#2-current-state)
  section 2). GitHub's code search finds a Groovy build script in one repository of the organizations,
  `SpartanLaboratories/BotTools`, whose default branch was last changed in 2022.
- **`BuildFeaturesIntegrationTest`, `a build that does not upload to Maven Central creates neither task of the upload`,
  fails at times.** Its first assertion is its premise: the lines that the libraries' scripts print as Gradle creates
  the publishing tasks of the class's first build. That build has run its tasks without printing any of them, and the
  test then fails ([`final-implementation.md`](final-implementation.md#verification)). What keeps the lines out of the
  build's output is not known ([#40][i40], section 7). A failure on that assertion says nothing of the plugin's tasks.
  **Closed** by [#40][i40], which found the cause
  ([`plan.md`](../../40-build-features-test-first-build-output/plan.md#2-root-cause), section 2): the "not known" above
  no longer holds, and the test reads files that the libraries' scripts write where it read their lines
  ([`final-implementation.md`](../../40-build-features-test-first-build-output/final-implementation.md)). The exception
  of acceptance row 8 in [`final-implementation.md`](final-implementation.md#acceptance), "but for one integration test
  of the module that fails at times", was for that reading, which the test no longer does.

## 9. The plan's assumptions

The five assumptions of [`plan.md`](plan.md#3-assumptions) section 3 are settled after this file: P2 and P3 by the pull
request's first run on a hosted runner, before the merge; P1 by [#12][i12]; P4 by the first library that moves, in the
exploratory step of section 7. P5 stays one. The run's link, the plugin-test job's time and the outcome of P2 and P3
are in the resolution comment of [#8][i8].
Where one fails, the fix, or the split of the job by test set that
[`../5-ci/plan.md`](../5-ci/plan.md#64-the-split-applied-only-if-c1-is-false) section 6.4 holds ready, is made on the
same branch.

| Assumption | What is known without the run |
|---|---|
| P1: taken from a repository, the plugin behaves as it does from the class path of its own tests | It held in trial builds from a file repository, of libraries of one module and of two, and of one with a convention plugin of its own ([`plan.md`](plan.md#2-current-state) section 2). **Holds** in [#12][i12]'s tests ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9) |
| P2: the module's tests pass on Linux | They pass on Windows |
| P3: the plugin-test job stays under 15 minutes with this module's set | About 7 minutes are expected. The job took 5 minutes 32 seconds without it on a hosted runner. What the module's set and the job's command take on one machine is in [`final-implementation.md`](final-implementation.md#verification) |
| P4: Maven Central accepts a library's publication as this plugin makes it | A release made with a throwaway key has the five files with their signatures, and its POM has every entry that Maven Central requires |
| P5: GitHub keeps answering `blob/HEAD/<path>` with the default branch's file | It does today, without a redirect. GitHub does not document it ([the research's second question](research/README.md#2-where-the-source-links-point)) |

This unit also settles three assumptions of the design, and shows one of a landed unit again. What keeps each under test
is in [`plan.md`](plan.md#3-assumptions) section 3.

| Assumption | Outcome |
|---|---|
| A3 of the [design](../architecture.md#3-assumptions): one result whichever of the library plugin and the publishing plugin is applied first | Holds, with the JVM library plugin and with the Kotlin plugin alone |
| A4 of the design: the blocks attached to `spartanBuild` | Holds for this plugin's four blocks, with the `internal` constructor that [#6][i6] found |
| A8 of the design: Dokka 2.3.0 passes without the fix of its issue 4620 | False in one case, a private member inherited from another library. The catalog names 2.3.1, which has the fix |
| A1 of [#4][i4]: `testImplementation(project(":test-harness"))` brings TestKit to a consumer's tests | Holds for a third plugin module |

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
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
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
[i40]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40
[g31]: https://github.com/SpartanLaboratories/.github/issues/31
[g32]: https://github.com/SpartanLaboratories/.github/issues/32
[kb65]: https://github.com/SpartanLaboratories/KotlinBottools/issues/65
