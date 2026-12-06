# Research: the JVM build framework

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#1](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1)

The framework is the organization's build logic for JVM libraries, published on Maven Central under
`io.github.spartanlaboratories`. It has a base convention plugin, a JVM library plugin and a publishing plugin, each its own
module, plus a version catalog and a markers module. Its source is KotlinBottools' `build-logic`, made generic over the
library. The questions below are the open points its design depends on, one findings file each. The verification results
and the summary of the findings follow them.

## What the questions take as given

- **Names.**
  - Plugin ids: `io.github.spartanlaboratories.build.base`, `io.github.spartanlaboratories.build.jvm-library` and
    `io.github.spartanlaboratories.build.publishing`.
  - Artifacts: `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog`, and `markers-core` with
    `markers-core-jvm`.
  - Packages: the plugins' code in `com.spartanlabs.build`, the markers in `com.spartanlabs.annotation`.
- **Versions.** There are two version lines.
  - The markers have a version of their own, released only when they change. The plugin modules and the catalog share the
    other, released together.
  - Nothing is released until every part of the framework is built. Every build before then is `1.0.0-SNAPSHOT`, and the
    first release is `1.0.0` on both lines.
  - From `1.0.0` the plugin ids, the settings and the task names are Stable Core (R-131).
- **Kotlin.**
  - The plugins carry the Kotlin Gradle plugin 2.5.0 as their own dependency, so a library's Kotlin version moves with the
    framework's.
  - A library compiles at language and API version 2.5 unless it sets another.
- **Defaults.** A library that sets nothing gets:
  - Java floor 11 on a JDK 21 toolchain;
  - detekt's default rule set with `SuspendFunSwallowedCancellation` active, with the library's own
    `config/detekt/detekt.yml` layered on top;
  - the logging-backend check on and the umbrella-jar checks off.
- **Distribution.** Maven Central only, with no Gradle Plugin Portal. The plugins work on Gradle 9.7.1, the version every
  organization library builds with, and on later 9.x releases.
- **The catalog.** It holds the versions the conventions use and the framework's three plugins at the release version.
  There is no umbrella plugin.
- **The markers module.**
  - It is a Kotlin Multiplatform library with only a JVM target, and its root POM depends on `markers-core-jvm`.
  - Its first release holds `@SupportedExtension` alone.
  - It targets Java 11 and stays readable by Kotlin 2.2.0 compilers.
- **The repository.** This repository's own CI, with a Dokka job, and its project site are part of the work.
- **Out of scope.**
  - The multiplatform library plugin. The base plugin leaves room for it.
  - Moving any library onto the framework.

Each question is examined from three sides wherever they bear on it:

- **Established practice.** How well-run builds and mature Gradle plugins solve the problem.
- **Convention.** What a consumer of a published Gradle plugin expects, and what this organization's repositories already
  do.
- **Idiomatic Kotlin.** Which language constructs suit the design.

## Questions

### 1. The publishing plugin's shape

The publishing plugin may be applied to several kinds of module:

- a Kotlin/JVM library now;
- a Kotlin Multiplatform library once the multiplatform library plugin exists;
- the framework's own Gradle plugin modules;
- its multiplatform markers module.

How should it configure the publication of each? As one plugin that adapts to the Kotlin or Gradle plugin applied, or as
one plugin per target?

- **Options.**
  - One plugin that reacts to `org.jetbrains.kotlin.jvm`, `org.jetbrains.kotlin.multiplatform` and `java-gradle-plugin`,
    and configures the matching publication platform.
  - One plugin per target: a JVM one now, a multiplatform one later.
  - A publishing plugin that is neutral about the platform, with the platform set by each library plugin. This is the split
    WebTools and GeneralTools use.
- **Requirements.**
  - **Published.** It is its own published module, and its id and settings are Stable Core from `1.0.0`.
  - **What every publication carries.**
    - The javadoc jar is the Dokka output on every platform (R-104).
    - Every publication has a sources jar and is signed.
    - The POM's metadata comes from the library's settings.
    - The publication goes to Maven Central.
    - The release-metadata check runs before every publication.
  - **Application order.** Applying it before or after the library plugin gives the same result.
  - **Room for multiplatform.** Whatever it does for a multiplatform module now must not need an incompatible change when
    the multiplatform library plugin arrives.
  - **Dokka.** It needs a Dokka release that works with the Kotlin Gradle plugin 2.5.0.
- **Evidence that settles it.**
  - The publishing plugin's source and documentation at its current release: how it detects the platform, what
    `configure(...)` does, and what happens when it is called twice or late.
  - Dokka's publication tasks per platform, and its current release on Kotlin 2.5.0.
  - How published convention-plugin collections split publishing.
- **Findings:** [`publishing-plugin-shape.md`](publishing-plugin-shape.md)
- **Earlier findings to start from:**
  - KotlinBottools'
    [`documentation-abi-and-publishing-gates.md`](https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/research/documentation-abi-and-publishing-gates.md),
    which covers the publishing plugin 0.37.0 and Dokka 2.3.0 on Kotlin 2.5.0-RC.
  - GeneralTools'
    [`kmp-maven-central-publishing.md`](https://github.com/SpartanLaboratories/GeneralTools/blob/master/docs/plans/7-kotlin-multiplatform/research/kmp-maven-central-publishing.md).

### 2. The plugin modules' form, and their Kotlin and Gradle compatibility

How should the convention plugins be implemented and compiled so that a library building with Gradle 9.7.1, or a later
9.x, applies them, configures them from its Kotlin build scripts, and gets the Kotlin Gradle plugin 2.5.0 they carry?

- **Options.**
  - Precompiled script plugins (`*.gradle.kts`) in modules built with `kotlin-dsl`.
  - Binary plugins: Kotlin classes implementing `Plugin<Project>`, built with `java-gradle-plugin` and the Kotlin JVM
    plugin.
  - A mix of the two.
- **Requirements.**
  - **Modules.** Each plugin is a separately published module. The JVM library plugin applies the base plugin.
  - **Carried plugins.** The plugins carry the Kotlin Gradle plugin 2.5.0, Dokka, the publishing plugin, detekt and the ABI
    check as their own dependencies.
  - **Readable settings types.** A library's Kotlin build scripts must read the plugins' settings types. Gradle 9.7.1
    embeds Kotlin 2.4.0 (its distribution's `lib/` holds `kotlin-stdlib-2.4.0.jar`), and a Kotlin compiler reads metadata
    only up to a bounded newer version.
  - **Gradle features.** The plugins are compatible with the configuration cache and with isolated projects.
  - **Tests and documentation.** They are testable with TestKit. Each plugin module publishes a Dokka javadoc jar
    (R-104).
- **Evidence that settles it.**
  - Gradle's documentation on precompiled script plugins and on publishing them.
  - The Kotlin version each Gradle 9.x release embeds, and its metadata compatibility rule.
  - How `kotlin-dsl` sets the compiler.
  - The Kotlin compiler's rule for reading newer metadata.
  - How widely used published convention plugins are built, and why.
  - Gradle's guidance on plugins that apply third-party plugins.
- **Findings:** [`plugin-implementation-and-compatibility.md`](plugin-implementation-and-compatibility.md)

### 3. Distribution and a library's setup

How does a library resolve and apply plugins published only to Maven Central? How does it align the versions of the
three plugin modules and the catalog? And how does it keep the Kotlin Gradle plugin and Dokka in one classloader across its
root project and its modules?

- **Options.**
  - The library's settings add `mavenCentral()` to the plugin repositories and import the catalog. Its modules apply the
    plugins by catalog alias, and its root project applies them with `apply false`.
  - A settings plugin of the framework does the repositories, the catalog import and the classpath setup.
  - A `buildscript` classpath on the root project.
- **Requirements.**
  - **Ids and versions.** The plugin ids sit under `io.github.spartanlaboratories.build.`. The plugin modules and the
    catalog share one version.
  - **One pin.** A library that applies the JVM library and publishing plugins pins one framework version.
  - **One classloader.** A multi-module library's Dokka aggregate needs Dokka and the Kotlin Gradle plugin in one
    classloader (R-104).
  - **The library's own versions.** A library may also declare its own version of a plugin the framework carries, such as
    the Kotlin plugin. What happens then has to be known.
  - **Central's rule for groups.** It accepts a group only under a verified namespace, and a plugin's marker artifact
    takes the plugin id as its group.
- **Evidence that settles it.**
  - Gradle's documentation on plugin resolution, plugin marker artifacts and `pluginManagement`.
  - Gradle's rule for a plugin requested with a version when it is already on the classpath.
  - The classloader each project's `plugins {}` block uses.
  - Sonatype Central's namespace rules.
  - Dokka's documentation of the classloader problem.
  - Published plugin sets that align several plugin modules.
- **Findings:** [`plugin-distribution-and-consumer-setup.md`](plugin-distribution-and-consumer-setup.md)

### 4. The settings surface

What shape should the settings a library gives the plugins take: one extension or one per plugin, with what names, types
and defaults, and how should it evolve? It has to read idiomatically in Kotlin build scripts, stay safe for the
configuration cache and isolated projects, and grow additively as Stable Core from `1.0.0`.

- **Options.**
  - One extension registered by the base plugin, with nested blocks that the other plugins add to.
  - One extension per plugin.
  - Gradle properties for scalar values, and an extension for the structured ones.
- **Requirements.** These settings, each with its default:
  - **Opt-in marker.** The fully qualified name of the library's opt-in marker, whose declarations the ABI dump leaves
    out.
  - **Java versions.** The Java floor (11) and the toolchain (21).
  - **Kotlin.** The Kotlin language and API version (2.5).
  - **Tests.** The root of the test packages (R-12).
  - **detekt.** The framework's baseline with the library's file layered on top.
  - **The logging-backend check.** On by default; the library can switch it off and name further modules it bars.
  - **The umbrella-jar checks.** Off by default.
  - **Releases.** The strict pins the release-metadata check enforces, and the release-tag property.
  - **POM.** Name, description, URL, SCM, licence and developer. The licence and the developer default to the
    organization's.
  - **Source links.** The repository URL and default branch for Dokka's source links.
  - **Theme.** The Dokka theme files and footer, by default at R-104's paths.
  - **Group and version.** Set through Gradle's own `group` and `version`.
  - Every setting is wired lazily.
  - New settings come in additively, with the current behaviour as each default (R-132).
- **Evidence that settles it.**
  - Gradle's documentation and best-practice guidance on extensions: managed properties, conventions, nested objects,
    `Action<T>`.
  - The constraints of the configuration cache and isolated projects.
  - The DSL idioms of widely used plugins (`kotlin {}`, `mavenPublishing {}`, `dokka {}`, `detekt {}`) and how they
    evolved.
  - How the Kotlin DSL generates accessors.
  - What adding a member to a published DSL type does to compatibility.
- **Findings:** [`settings-dsl-shape.md`](settings-dsl-shape.md)

### 5. The binary-compatibility check

Which binary-compatibility check should the JVM library plugin apply on the Kotlin Gradle plugin 2.5.0? The kotlinx
binary-compatibility validator, or the Kotlin Gradle plugin's own ABI validation?

- **Options.**
  - The validator.
  - The Kotlin Gradle plugin's ABI validation.
  - The validator now, with a stated path to the plugin's own validation.
- **Requirements.**
  - **Stable surface.** The check's task names and dump location are part of what a library relies on from `1.0.0`.
  - **Opt-in marker.** The library's opt-in marker keeps a declaration out of the dump.
  - **Wiring.** The check is joined to `check`, and each library commits its dumps.
  - **Multiplatform.** The multiplatform library plugin can use the same check later.
  - **Existing dumps.** KotlinBottools' committed dumps keep working when it moves onto the framework.
- **Evidence that settles it.**
  - The status of the Kotlin Gradle plugin's ABI validation at 2.5.0: experimental or stable.
  - Its DSL, task names, dump format and dump location.
  - The validator's maintenance status, and how it works with the Kotlin Gradle plugin 2.5.0.
  - The migration path JetBrains states.
- **Findings:** [`abi-validation-tool.md`](abi-validation-tool.md)
- **Earlier findings to start from:** the ABI part of KotlinBottools'
  [`documentation-abi-and-publishing-gates.md`](https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/research/documentation-abi-and-publishing-gates.md),
  which was read against 2.5.0-RC.

### 6. detekt: the release, and the baseline beside a library's own configuration

Which detekt release should the base plugin carry with the Kotlin Gradle plugin 2.5.0? And how should it apply the
framework's baseline configuration together with a library's own file?

- **Options.**
  - **Release.** 2.0.0-alpha.7, 2.0.0-alpha.6, or a 1.23 release.
  - **Baseline.** One of:
    - shipped as a resource in the plugin jar and passed to detekt with the library's file;
    - written by a task;
    - expressed through detekt's Gradle DSL.
- **Requirements.**
  - **Baseline.** Every library's baseline is detekt's default rule set with `SuspendFunSwallowedCancellation` active.
  - **Layering.** A library's `config/detekt/detekt.yml`, when it has one, is layered on top.
  - **Type resolution.** Type-resolving analysis of every compilation runs on `check`.
  - **Configuration cache.** It is safe for the configuration cache.
  - **Upgrades.** What a detekt upgrade means for a library pinned to a Stable Core framework, where a new finding fails
    its build, has to be known.
- **Evidence that settles it.**
  - detekt's releases and changelogs.
  - The Kotlin compiler or Analysis API its current release embeds.
  - How detekt merges several configuration files.
  - How its Gradle plugin reads `config`.
  - Its open issues on Kotlin 2.5.
- **Findings:** [`detekt-version-and-baseline.md`](detekt-version-and-baseline.md)
- **Earlier findings to start from:** KotlinBottools'
  [`detekt-on-the-toolchain.md`](https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/3-phase-1-build-skeleton/research/detekt-on-the-toolchain.md),
  read against 2.0.0-alpha.6.

### 7. Publishing the version catalog

How should the framework publish its version catalog and keep it the single source of the versions the plugins are built
with, carry, and add to a library?

- **Options.**
  - The catalog module is built from the repository's `gradle/libs.versions.toml`. The plugin modules read the same file
    when they are built, and the versions they add at run time are generated as constants.
  - The catalog is declared in code, and the TOML file is generated from it.
  - The versions live in the plugins, and the catalog is generated from them.
- **Requirements.**
  - **Published.** The catalog is published on Central as `build-catalog`, released together with the plugin modules on
    one version.
  - **Contents.** It holds the versions the conventions use and the framework's three plugins at the release version.
  - **Import.** A library imports it in its settings beside its own catalog.
  - **The markers' build.** The markers' build keeps its versions in a version catalog (R-133).
- **Evidence that settles it.**
  - Gradle's documentation on publishing and importing catalogs.
  - The publishing plugin's support for a catalog publication.
  - Published catalogs that list their own project's plugins at the release version.
- **Findings:** [`version-catalog-publication.md`](version-catalog-publication.md)
- **Earlier findings to start from:** GeneralTools'
  [`build-logic-and-version-catalog.md`](https://github.com/SpartanLaboratories/GeneralTools/blob/03915b3586fb31869e4a3610c37a7ece0315530a/docs/plans/7-kotlin-multiplatform/research/build-logic-and-version-catalog.md),
  as of the commit that added it.

### 8. The markers module

How should the markers module be built and published as a Kotlin Multiplatform library with only a JVM target? Its root
POM has to depend on `markers-core-jvm`, Gradle consumers have to resolve the JVM variant, and libraries compiling with
Kotlin 2.2.0 for Java 11 have to be able to use it. Other targets have to be addable later without changing it for its
users.

- **Options.**
  - **Root POM.** One of:
    - a POM rewrite, as Okio does;
    - an option of the Kotlin Gradle plugin or of the publishing plugin, if one exists;
    - a separate JVM artifact.
  - **Non-JVM compile (R-1088).** One of:
    - a check-only module that compiles the shared sources for JavaScript, as WebTools' check module does;
    - an unpublished JavaScript target in the module itself;
    - another target.
- **Requirements.**
  - **Coordinates.** `markers-core` and `markers-core-jvm` under `io.github.spartanlaboratories`, in the package
    `com.spartanlabs.annotation`.
  - **First release.** It holds `@SupportedExtension` in KotlinBottools' shape.
  - **Compatibility.** Java floor 11, and Kotlin metadata that Kotlin 2.2.0 reads.
  - **R-133.** A shared core module named `<library>-core`, a non-JVM compile, the Gradle 9 wrapper, a version catalog,
    and publishing and signing through the publishing plugin.
  - **Documentation.** A Dokka javadoc jar on every publication (R-104).
  - **Version line.** Its own, released only when the markers change.
- **Evidence that settles it.**
  - The Kotlin Gradle plugin's documentation and source on root publications and Maven consumers.
  - Okio's root POM.
  - Kotlin's metadata compatibility rules: which language and API versions the 2.5.0 compiler can target, and which
    metadata version results.
  - Annotation-only multiplatform libraries.
- **Findings:** [`markers-multiplatform-publication.md`](markers-multiplatform-publication.md)
- **Earlier findings to start from:**
  - GeneralTools' `kmp-maven-central-publishing.md`, `kmp-build-and-kotlin-compat.md` and
    `java-floor-on-a-multiplatform-jvm-target.md`, in
    [`docs/plans/7-kotlin-multiplatform/research/`](https://github.com/SpartanLaboratories/GeneralTools/tree/03915b3586fb31869e4a3610c37a7ece0315530a/docs/plans/7-kotlin-multiplatform/research),
    as of the commit that added the last of them.
  - WebTools'
    [`common-check-plugin.md`](https://github.com/SpartanLaboratories/WebTools/blob/master/docs/plans/55-http-client-stack/62-http-core/research/common-check-plugin.md).

### 9. Testing the plugins

How should each plugin's behaviour be tested once, here, with Gradle TestKit, the way a library will consume it?

- **Options.**
  - TestKit with the plugin-under-test classpath.
  - TestKit builds that resolve the plugins, with their marker artifacts, from a local repository the test build
    publishes to.
  - Both, divided by test set.
- **Requirements.**
  - **Placement.** The tests sit in R-12's named sets, in packages `com.spartanlabs.testing.<set>`, and run on Gradle 9.7.1.
  - **Acceptance.** A JVM library that applies the JVM library and publishing plugins gets the conventions KotlinBottools'
    build-logic applies today.
  - **Configuration cache.** Its reuse is checked.
  - **Practicalities.**
    - Nested builds share one TestKit home.
    - Windows file locks are handled.
    - CI time on hosted runners stays reasonable.
- **Evidence that settles it.**
  - Gradle's TestKit documentation, and the limits of classpath injection.
  - How widely used published plugins test themselves.
  - The organization's existing harnesses.
- **Findings:** [`plugin-testing-harness.md`](plugin-testing-harness.md)
- **Earlier findings to start from:**
  - WebTools'
    [`testkit-harness.md`](https://github.com/SpartanLaboratories/WebTools/blob/master/docs/plans/55-http-client-stack/61-build-logic/research/testkit-harness.md).
  - GeneralTools'
    [`build-logic-tests.md`](https://github.com/SpartanLaboratories/GeneralTools/blob/af5de61f7ee92b6d91dde7b0cd61379a60cbf376/docs/plans/7-kotlin-multiplatform/25-convention-plugins/research/build-logic-tests.md),
    as of the commit that added it.

### 10. What the existing build logic applies, and what each library's move involves

What does each of the existing `build-logic` builds apply: KotlinBottools', WebTools', MyGameTools' and GeneralTools'? Which
plugin and setting of the framework takes each convention, which values differ between libraries, and what does each
library's move onto the framework involve?

- **Requirements.**
  - **KotlinBottools' conventions.** Everything its `build-logic` applies reaches a JVM library through the JVM library
    and publishing plugins, with the library's own settings.
  - **Checks.**
    - The logging-backend check is a framework check, on by default.
    - The umbrella-jar checks are framework checks, off by default. KotlinBottools and MyGameTools both have umbrellas,
      with different checks.
    - The release-metadata check is generic.
  - **What stays.** KotlinBottools' own tests of its root scripts stay in KotlinBottools.
  - **Each library's move.** Moving a library onto the framework comes later, in an issue of its own.
- **Evidence that settles it.**
  - **The libraries' sources.**
    - Their `build-logic` sources and tests.
    - Their root build and settings scripts.
    - Their catalogs.
    - Their CI and Pages workflows, also as precedents for this repository's own.
    - Their `docs/dashboards/systems.json`.
    - Their contributing guides.
  - **The organization's rules** that name `build-logic` (R-1091).
  - **History.** `git log` on each `build-logic`.
- **Findings:** [`codebase-blast-radius.md`](codebase-blast-radius.md)

## Verification results

The load-bearing claims at the end of each findings file were re-checked against their sources on 2026-12-06: about 218
claims. Each source was re-opened at the tag or version the claim names, and each measured claim (the class-file version and
Kotlin metadata of a published jar, the contents of a published POM or `.module` file) was measured again. The claims that
rest on this organization's own repositories and rules were checked against those repositories.

### Does not hold

- **[`settings-dsl-shape.md`](settings-dsl-shape.md), claim 9 (F3).** On Gradle 9.7.1, `add` and `addAll` on a collection
  property that holds only a convention do not append to it: they start from an empty value and the convention is lost.
  Only `append` and `appendAll` extend a convention. `add` reaches `withAppendedValue`, which takes the explicit value or an
  empty default, while `append` reaches `setToConventionIfUnset()`
  ([`AbstractCollectionProperty.java`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/model-core/src/main/java/org/gradle/api/internal/provider/AbstractCollectionProperty.java),
  [`ValueState.java`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/model-core/src/main/java/org/gradle/api/internal/provider/ValueState.java),
  v9.7.1). Two passages of that file rest on the wrong reading:
  - the `barredModules` sketch ("`add(...)` appends");
  - F10's route for the opt-in marker, `add(markerProvider)` on the binary-compatibility validator's task. The validator
    fills that task's `nonPublicMarkers` as a convention from its extension
    ([`BuildTaskBase.kt`](https://github.com/Kotlin/binary-compatibility-validator/blob/0.18.2/src/main/kotlin/BuildTaskBase.kt),
    0.18.2), so `add` there would drop every marker the library set on the extension.

### Holds, with a correction that matters

- **[`plugin-implementation-and-compatibility.md`](plugin-implementation-and-compatibility.md), claim 25.**
  - The detekt row was measured on 2.0.0-alpha.6. The plugin class of 2.0.0-alpha.7 is class-file major 61 (Java 17) with
    metadata 2.0.0.
  - `com.vanniktech.maven.publish` 0.37.0 is major 61 as well.
  - Every carried plugin still writes metadata at 2.2 or lower. Their runtime classpath needs Java 17, which Gradle 9 needs
    anyway.
- **[`plugin-implementation-and-compatibility.md`](plugin-implementation-and-compatibility.md), claim 22.** Dokka's
  comment on embedded versions concerns dependency exclusions having no effect. It gives no reason for a low language
  version.
- **[`plugin-implementation-and-compatibility.md`](plugin-implementation-and-compatibility.md), claim 7.** The embedded
  Kotlin was read from the local distributions' `lib/` folders:
  - Gradle 9.7.1 ships `kotlin-stdlib-2.4.0.jar`;
  - Gradle 9.8.0 ships `kotlin-stdlib-2.4.10.jar`;
  - Gradle 9.9.2 ships `kotlin-stdlib-2.4.21.jar`.
- **[`publishing-plugin-shape.md`](publishing-plugin-shape.md), claim 9.** The publishing plugin's default javadoc choice
  checks `org.jetbrains.dokka-javadoc` first, and picks the HTML task only when that plugin is not applied. The
  recommendation names `JavadocJar.Dokka("dokkaGeneratePublicationHtml")` explicitly, so it is unaffected.
- **[`plugin-distribution-and-consumer-setup.md`](plugin-distribution-and-consumer-setup.md), claim 7.** For a plugin
  request applied automatically, Gradle resolves a preferred version rather than a required one. The quoted `require` is the
  default branch.
- **[`markers-multiplatform-publication.md`](markers-multiplatform-publication.md), claim 14.** `org.gradle.jvm.version`
  also appears in one functional test of the Kotlin Gradle plugin. No main source sets it, so setting it by hand stands.
- **[`abi-validation-tool.md`](abi-validation-tool.md), claim 2.** The ABI validation page was last changed on
  2026-06-03. It is still marked experimental, with the opt-in.
- **[`plugin-testing-harness.md`](plugin-testing-harness.md), claim 18.** The newest `gradle/actions` is v6.4.1. It caches
  the same Gradle user home folders.
- **[`publishing-plugin-shape.md`](publishing-plugin-shape.md), claim 25, and
  [`markers-multiplatform-publication.md`](markers-multiplatform-publication.md), claim 16.** The publishing plugin's
  "tested up to" list is longer than quoted: it also names Gradle 9.7.0-milestone-1.

### This organization's repositories

These claims rest on the organization's own code and rules, and hold against them:

- [`codebase-blast-radius.md`](codebase-blast-radius.md), claims 1 to 6:
  - WebTools' build-logic comments at `3cbbd37`;
  - GeneralTools' build-logic comments at `6139d73`.
- [`version-catalog-publication.md`](version-catalog-publication.md), claim 17: R-133's version-catalog rule.
- [`markers-multiplatform-publication.md`](markers-multiplatform-publication.md), claim 13: WebTools'
  `kmp-build-topology.md`.

The values the findings cite from the four repositories hold where they were checked:

- **KotlinBottools.**
  - Its Java floor and toolchain are both 21.
  - Its Java-floor check skips modules with no sources (`sources` input, `e1c5bb5`).
  - Its release workflow passes `bottools.releaseTag`.
  - Its build logic compiles to class-file major 67.
- **GeneralTools.** Java floor 17, Kotlin 2.4.21.
- **MyGameTools.** Toolchain 23, Kotlin 2.2.0, group `io.github.spartanlabsgaming`.
- **WebTools.** Kotlin 2.2.0.

All other claims hold as written.
