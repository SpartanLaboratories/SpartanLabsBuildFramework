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
- **Distribution.** Maven Central only, with no Gradle Plugin Portal. The plugins work on Gradle 9.7.1, which
  KotlinBottools, WebTools, MyGameTools and MyGameServer build with, and on later 9.x releases.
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

### 11. Building this repository with its own released plugins: what Gradle allows

Once a release of the framework is on Maven Central, can the modules of this repository be built by the latest released
version of its plugins, resolved from Central, while the same build produces the next version of those plugins? Which
modules could they build, and how is "the latest release" taken: a pinned version moved after each release, or a dynamic
version?

- **Options.**
  - The repository's own unpublished build logic builds every module, and the framework's plugins reach a build only in
    the tests.
  - From the first release on, the latest released plugins, at a pinned version, build the modules they support; the
    build logic builds the rest, and built the first release.
  - The latest released plugins build every module, once the plugins support every kind of module in this repository.
  - The latest release taken by a dynamic version (`latest.release`, a `+` range), with or without dependency locking.
- **Requirements.**
  - **The first release.** Nothing is released before every part of the framework is built, and the first release is
    `1.0.0` on both version lines, so no release exists to build it.
  - **What the plugins support.** At `1.0.0` the publishing plugin publishes a Kotlin/JVM module only. A Kotlin module
    with `java-gradle-plugin`, a version catalog and a Kotlin Multiplatform module are not supported; support for each
    can arrive later as an addition.
  - **This repository's modules.**
    - The three plugin modules apply `java-gradle-plugin` and the Kotlin/JVM plugin, compile at Kotlin language and API
      version 2.4 for Java 17, and carry the Kotlin Gradle plugin, detekt, Dokka, the binary-compatibility validator and
      `com.vanniktech.maven.publish` at exact versions.
    - The catalog module has no Kotlin plugin.
    - The markers are Kotlin Multiplatform with one JVM target.
    - Two unpublished Kotlin/JVM modules hold the TestKit harness and the acceptance tests.
  - **The Kotlin Gradle plugin** fails when it is loaded in several subproject classloaders, so a multi-module build
    hoists it to the root with `apply false`.
  - **The release** is cut from the merged default branch by one invocation of the root build,
    `./gradlew <:module:publishAndReleaseToMavenCentral …>`, and builds the same from its commit at any later time.
  - **The tests.** The integration tests run each plugin on TestKit's injected classpath; the end-to-end and
    nonfunctional tests resolve the plugins from a file repository this build publishes to.
  - **A defective release** must not stop its own fix from being built.
- **Evidence that settles it.**
  - **Gradle 9.7.1's documentation and source** on:
    - plugin resolution and the build script classpath;
    - a plugin resolved from a repository whose coordinates are those of a project of the same build: substitution,
      conflict resolution, and the classloaders that hold each;
    - dynamic versions in the plugins DSL and in `pluginManagement`, and the dynamic-version cache;
    - dependency locking of build script classpaths and of settings plugins;
    - TestKit's injected classpath, and its in-process debug mode.
  - **The Kotlin Gradle plugin's rule on loading once per build**, and the version Gradle resolves when an included
    build's plugins and an external plugin carry different versions of it.
  - **Dependabot and Renovate**: whether each moves a Gradle plugin version declared in a version catalog or a plugins
    block, resolved from Maven Central.
- **Findings:** [`self-hosting-gradle-mechanics.md`](self-hosting-gradle-mechanics.md)

### 12. How published Gradle plugin projects build themselves with their own releases

Which published Gradle plugin projects build themselves with a released or pinned earlier version of their own plugins,
and how: where the version is pinned, who moves it and when, which of their modules it builds, how the first release was
built, and how the project recovers when a release breaks its own build?

- **Options.**
  - **A bootstrap.** An earlier release, or a pinned development build, of the plugins builds the next version.
  - **From source.** The build applies the plugins from an included build of its own source.
  - **Separate build logic.** Build logic of the project's own configures the build, which never applies the plugins it
    publishes.
- **Requirements.** Those of question 11.
- **Evidence that settles it.** The build scripts and history of published Gradle plugin projects, among them the Kotlin
  repository's bootstrap of its own compiler and Gradle plugin, Spotless, detekt, `com.vanniktech.maven.publish`, Dokka,
  Netflix's nebula plugins, ktlint-gradle and the binary-compatibility validator.
- **Findings:** [`self-hosting-prior-art.md`](self-hosting-prior-art.md)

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
  > **Did not hold in the build, 2026-12-14 (#7 as built):** `append` and `appendAll` are not public on Gradle 9.7.1.
  > They are on the internal `CollectionPropertyInternal`, and plugin code that calls them does not compile. The way to
  > add to a convention is `set(provider { … })` with the earlier values, which the provider takes from where the
  > convention takes them: for the validator's task, from the validator's extension. A provider that reads the
  > property it sets fails with "Circular evaluation detected". This also corrects two passages of the
  > [summary](#summary) that name `append` as the call to use, **Collection defaults** and **The opt-in marker**. See
  > [`7-jvm-library-plugin/plan.md`](../7-jvm-library-plugin/plan.md#58-the-binary-compatibility-check), section 5.8.
- **[`settings-dsl-shape.md`](settings-dsl-shape.md), claim 10 (F3).**
  > **Did not hold in the build, 2026-12-15 (#8 as built):** `from(…)` on a file collection that holds only its
  > convention adds to the convention, and `setFrom(…)` and `=` replace it. The note under F3 names the other passages
  > of that file it corrects. See
  > [`8-publishing-plugin/plan.md`](../8-publishing-plugin/plan.md#511-the-theme-and-the-footer), section 5.11.
- **[`version-catalog-publication.md`](version-catalog-publication.md), section 5, and the summary's
  [version catalog](#the-version-catalog).**
  > **Did not hold in the build, 2026-12-22 (#11 as built):** the markers' multiplatform plugin needs no entry in the
  > second catalog file, or in either. `build-logic` puts the Kotlin JVM plugin's marker on its classpath, and that
  > artifact brings `org.jetbrains.kotlin.multiplatform`, which the markers' conventions apply by id with no version: the
  > route that file left unverified. Of the markers' entries, the second file holds the standard library alone. See
  > [`11-markers/plan.md`](../11-markers/plan.md#23-outside-world-facts-this-unit-rests-on), section 2.3.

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

### Questions 11 and 12

The 48 load-bearing claims of [`self-hosting-gradle-mechanics.md`](self-hosting-gradle-mechanics.md) (27) and
[`self-hosting-prior-art.md`](self-hosting-prior-art.md) (21) were re-checked against their sources on 2026-12-06, each at
the tag, version or commit it names, and each commit's message, author and date through GitHub's API. Every quote is where
the claim puts it. These need a correction or a qualifier:

- **[`self-hosting-gradle-mechanics.md`](self-hosting-gradle-mechanics.md), claim 5.** A plugin request with a version is
  resolved as a required version; a plugin applied automatically, with no version, gets a preferred one. The framework's
  plugins are always requested with a version, so the claim holds for them.
- **[`self-hosting-gradle-mechanics.md`](self-hosting-gradle-mechanics.md), claim 8.** The injected class path that comes
  first in Gradle's resolver order is TestKit's alone.
- **[`self-hosting-gradle-mechanics.md`](self-hosting-gradle-mechanics.md), claim 3.** The quoted sentence sits in the
  passage on turning substitution off to resolve a published version. It supports the claim's reading.
- **[`self-hosting-prior-art.md`](self-hosting-prior-art.md), claim 11: unclear as worded.** Dokka's own build applies no
  Dokka plugin, and its integration tests take the plugin from a local file repository. The sample projects under its
  `examples/` folder, which are not part of its build, do apply it, so "no build file outside tests" is too broad. Nothing
  rests on the samples.
- **[`self-hosting-prior-art.md`](self-hosting-prior-art.md), claims 7, 15 and 20: dates.** detekt's `047cc28` is dated
  2026-12-05. ktlint-gradle's `95f2db2` was written on 2026-09-13 and committed on 2026-11-23. Kotlin's bootstrap commits
  carry their author dates; each was committed a day later.

The claims that rest on this organization's own rules hold against them: the release process recognises a published
module as one that applies `com.vanniktech.maven.publish`, directly or through a convention plugin, and declares
`coordinates(group, artifactId, version)`; the framework's publishing plugin, as [`../architecture.md`](../architecture.md)
section 6.5 designs it, applies the base plugin of `com.vanniktech.maven.publish` and sets no coordinates.

## Summary

### The plugins' form and how they are compiled

[`plugin-implementation-and-compatibility.md`](plugin-implementation-and-compatibility.md)

- **Binary plugins.** The three plugins are Kotlin classes implementing `Plugin<Project>` in `com.spartanlabs.build`,
  registered under their ids with `java-gradle-plugin`. Dokka, detekt, the Kotlin Gradle plugin and
  `com.vanniktech.maven.publish` are built the same way. Precompiled script plugins are not used, for three reasons:
  - Gradle advises against publishing them.
  - A script plugin's id is tied to its package and file name, so it cannot have an id under
    `io.github.spartanlaboratories.build` while its code sits in `com.spartanlabs.build`.
  - Every script in a `kotlin-dsl` module becomes a public plugin id with a marker artifact.
- **The plugin modules' compiler settings.** The modules are built with the Kotlin Gradle plugin 2.5.0, not `kotlin-dsl`. The
  language and API version are 2.4, and the bytecode is Java 17 (`jvmTarget`, `-Xjdk-release` and the Java compatibility), so
  the published `org.gradle.jvm.version` is 17. Each value has a reason:
  - **Language version.** A library's build scripts compile against the plugins' settings types with Gradle's embedded Kotlin:
    2.4.0 on Gradle 9.7.1, 2.4.10 on 9.8.0, 2.4.21 on 9.9.2 (the distributions' `lib/` folders). A compiler of version X
    reads metadata up to max(X+1, its language version), so the embedded compiler reads up to 2.5.0. The 2.5.0 compiler
    writes metadata equal to the language version. Language version 2.4 leaves a margin. 2.5 sits at the limit, and the next
    Kotlin the framework carries would break every library's script compile.
  - **API version.** Gradle pins `kotlin-stdlib` on the build-script classpath to its embedded version, so calls to API
    added in 2.5 would fail at run time. The API version is therefore 2.4 as well.
  - **Bytecode.** Gradle 9 runs on Java 17 or newer, and a plugin's `org.gradle.jvm.version` must not exceed the JVM running
    Gradle. `com.vanniktech.maven.publish` 0.37.0 and detekt 2.0.0-alpha.7 are class-file major 61 (Java 17) themselves.
- **Carried plugins.**
  - Each plugin module depends on the plugins it carries through `implementation` on their plugin jars, at exact versions,
    and applies them by id.
  - `kotlin-stdlib` is `compileOnly`, since Gradle supplies it.
  - The JVM library plugin applies the base plugin by class.
- **The Gradle range.**
  - The plugins are tested on Gradle 9.7.1.
  - The Kotlin Gradle plugin 2.5.0 documents support for Gradle 8.14 to 9.8.1, so a library on a later 9.x is outside that
    documented range.
  - A framework release that carries a newer Kotlin Gradle plugin widens the range.

### Distribution and a library's setup

[`plugin-distribution-and-consumer-setup.md`](plugin-distribution-and-consumer-setup.md)

- **Settings.**
  - A library's `settings.gradle.kts` adds `mavenCentral()` to both `pluginManagement.repositories` and
    `dependencyResolutionManagement.repositories`.
  - It imports `io.github.spartanlaboratories:build-catalog:<version>` under a name of its own beside `libs`.
  - The catalog's coordinate is the library's one pin on the framework. The plugin aliases come from it, so the three
    plugins cannot drift apart.
- **The root project of a multi-module library.**
  - The root applies the framework's plugins with `apply false`, and Dokka for the aggregate at the catalog's Dokka version.
  - The Kotlin Gradle plugin 2.5.0 reports an error when it loads in several subproject classloaders. Dokka 2.3.0 warns and
    asks for the same fix.
  - One `plugins {}` block is one resolution and one classloader, and the modules inherit it parent-first.
- **Plugin versions a library declares.** Gradle 9.7.1 treats a plugin request that carries a version as follows:
  - **An ancestor scope already loaded the plugin.** The request is accepted when its version equals the loaded one, and
    rejected when it differs.
  - **The plugin arrived only as a dependency.** The request is rejected as an unknown version. The Kotlin Gradle plugin the
    framework carries is such a plugin, so a module writes `kotlin("jvm")` with no version, or nothing at all, since the JVM
    library plugin applies it.
  - **One `plugins {}` block declares a version of a plugin the framework also carries.** The higher version wins, with no
    warning.
  - **A plugin the framework does not carry**, such as the serialization compiler plugin: it is requested in the root block
    at the catalog's Kotlin version.
- **No settings plugin.** A settings plugin of the framework would save the catalog block and the `apply false` lines, but:
  - it cannot remove the `pluginManagement` repository line, because it is itself resolved from that line;
  - it cannot be applied through a catalog alias;
  - it would add a fourth Stable Core id.

  Adding one later is additive.
- **Central.**
  - A verified namespace covers every group under it, hyphens included, so the plugins' marker artifacts publish under
    `io.github.spartanlaboratories`.
  - Marker artifacts use `pom` packaging: they need POM metadata and signatures, but no javadoc or sources jar.
  - Central takes no `-SNAPSHOT`.
- **A library's other plugins.** The foojay toolchain resolver is not on Central, so a library that keeps it also keeps
  `gradlePluginPortal()` in its own `pluginManagement`.

### The settings surface

[`settings-dsl-shape.md`](settings-dsl-shape.md)

- **One extension, `spartanBuild`, registered by the base plugin.**
  - **What it holds.** The settings that describe the library: the Java floor and toolchain, the Kotlin language and API
    version, the opt-in marker, the test sets and the static analysis.
  - **The publishing plugin's blocks.** The repository, POM, API documentation and checks are extensions the publishing
    plugin attaches to `spartanBuild`, so they exist only where it is applied.
  - **The JVM library plugin registers no block.** The later multiplatform library plugin then reads the same settings.
  - **Precedent.** Kotlin's `kotlin {}` and the Android plugin's `android {}` likewise hold one product's settings across
    several plugins.
  - **Gradle properties are not the API.** They are untyped, and every name would become a Stable Core string. The release
    tag is the one input external by nature: it is read from a Gradle property whose name is a setting.
- **Types.**
  - Settings are abstract classes with Gradle-managed members: `Property`, `SetProperty`, `ListProperty`, `MapProperty` and
    `ConfigurableFileCollection`.
  - A nested block is a `@get:Nested` getter with an `Action<in T>` method.
  - Defaults are `convention(...)` values the plugin sets.
  - A version is a `Property<Int>` for Java and a `Property<String>` for Kotlin ("2.5"), parsed inside the plugin, so no third
    party's enum enters a Stable Core signature.
  - Where Gradle or Kotlin already holds a value (the toolchain), the framework sets a convention there, and the native DSL
    still overrides it.
- **Collection defaults.** On Gradle 9.7.1, `add` on a collection property that holds only a convention discards the
  convention; only `append` extends it (verification results above). The barred logging modules are such a setting: the
  library extends a default list. Either:
  - the framework's own list stays out of the property, the property holds only the library's additions, and the check
    combines the two; or
  - the documented call is `append`.

  The binary-compatibility validator's task-level marker set is a convention filled from its extension, so the same holds
  there.
- **Additive evolution.**
  - A new setting arrives with a default that reproduces the earlier behaviour.
  - No default, block shape or element type changes before 2.0.0.
  - A new call is an overload, never a new parameter.
  - Signatures name only Gradle's own types.
  - Constructors are protected, and their KDoc says "not for subclassing".
  - The framework's own binary-compatibility check covers its settings types.
  - A TestKit test compiles each documented script snippet.
- **Values shared by a library's modules.** Each module applies the plugins and has its own `spartanBuild`, and Isolated
  Projects forbids reading another project's extension. A value every module repeats (the repository URL, the marker) is
  written in each module's script or in the library's own convention. Property-backed conventions can be added later without
  a break.
- **Settings the libraries need besides the list.** These come from [`codebase-blast-radius.md`](codebase-blast-radius.md).
  - **Test packages.** A test package root and an optional suffix (KotlinBottools' `bottools`).
  - **Dokka.** The theme as a set of assets (MyGameTools has two logos); the footer as raw HTML; the default branch for
    source links.
  - **POM.** The organization URL (SpartanLabsGaming differs).
  - **Java.** The toolchain, apart from the floor.
  - **Checks.** The name of the release-tag property; the umbrella modules.

  The POM's inception year and the footer's year have no home yet.
- **Unconfirmed.** Three points need a TestKit script before the shape is final:
  - that `spartanBuild { pom { } }` gets a type-safe accessor when a second plugin attaches `pom`;
  - that `@DslMarker` works with Gradle's `Action` receivers;
  - that Gradle instantiates an abstract extension with a protected constructor.

### The publishing plugin

[`publishing-plugin-shape.md`](publishing-plugin-shape.md)

- **One plugin that adapts.**
  - **What it applies.** Dokka and the base plugin of `com.vanniktech.maven.publish`.
  - **What it configures once.** `publishToMavenCentral()`, `signAllPublications()` and `pom { }`.
  - **The platform.** One `afterEvaluate` calls
    `configureBasedOnAppliedPlugins(JavadocJar.Dokka("dokkaGeneratePublicationHtml"), SourcesJar.Sources())`. The
    publishing plugin then detects the platform after every plugin is applied: multiplatform first, then
    `java-gradle-plugin`, then Kotlin/JVM, then `version-catalog`.
  - **Order.** Applying the publishing plugin before or after the library plugin therefore gives one result, and the later
    multiplatform library plugin needs no change here.
  - **Plugin modules.** A Kotlin module that also applies `java-gradle-plugin` publishes as a Gradle plugin: it reuses
    `pluginMaven` and leaves the marker publications to Gradle.
  - **Stability.** `configureBasedOnAppliedPlugins` is marked incubating.
- **Rejected.**
  - **Reacting to each plugin id with its own `configure(...)` call.** `configure` finalizes the platform, so a second call
    fails, and a Kotlin module with `java-gradle-plugin` would make two. `configure(KotlinJvm(...))` also fails at once when
    the Kotlin plugin is applied second.
  - **One plugin per target.** It adds Stable Core ids that detection makes unnecessary.
  - **A platform call made by each library plugin.** It leaves a module with no library plugin (a plugin module, the catalog)
    unconfigured, and couples two published modules.
- **Coordinates.** The plugin does not call `coordinates(...)`: Gradle's `group`, project name and `version` flow into every
  publication. It reads the version lazily; KotlinBottools' release-metadata check reads it eagerly, which breaks order
  independence.
- **Failing fast.** When none of the Kotlin JVM, Kotlin multiplatform and `java-gradle-plugin` plugins is applied, the plugin
  fails with one clear error. `com.vanniktech.maven.publish` only logs a warning.
- **Dokka 2.3.0 with the Kotlin Gradle plugin 2.5.0.**
  - It is the newest release (2026-11-05).
  - ktlint builds on Kotlin 2.5.0 with Dokka 2.3.0 and `com.vanniktech.maven.publish` 0.37.0.
  - V2 mode has been Dokka's default since 2.1.0, so a library needs no mode flag.
  - The fix for Dokka issue 4620 (unresolved-type warnings for private members inherited from a library class) is merged but
    in no release. Those warnings fail a build that runs with `failOnWarning`.
- **Javadoc jars on each platform.**
  - The publishing plugin's own tests prove the Dokka javadoc jar on Kotlin/JVM only.
  - A multiplatform root and its `-jvm` publication each get one, and so does a Gradle plugin module. The framework's TestKit
    scenarios have to prove those.
- **The release-metadata check on other module kinds.** KotlinBottools' check expects a library variant and fails on a version
  catalog. It has not met a Gradle plugin's marker publications or a multiplatform root.

### The binary-compatibility check

[`abi-validation-tool.md`](abi-validation-tool.md)

- **The validator 0.18.2, applied per module, with a stated path to the Kotlin Gradle plugin's ABI validation.**
  - **The Kotlin plugin's validation is experimental at Kotlin 2.5.0.** Its opt-in is an error-level `@RequiresOptIn` that
    "may be changed or removed in any future release". Its task names and DSL changed in 2.3.20 and 2.4.0: `checkLegacyAbi`
    became `checkKotlinAbi`, and `excluded {}` became `exclude {}` (the old spelling now throws).
  - **The validator is in maintenance mode, not experimental.** 0.18.2 (2026-09-02) is its newest release.
  - **KotlinBottools' move costs nothing.** The validator's tasks `apiDump` and `apiCheck` (on `check`), its
    `api/<module>.api` dumps and its `nonPublicMarkers` are what KotlinBottools uses today.
- **The path to the Kotlin plugin's validation.**
  - Both tools write `api/<project name>.api`.
  - Once the Kotlin plugin's validation drops its opt-in, the framework keeps the Stable Core names by registering `apiDump`
    and `apiCheck` itself over `updateKotlinAbi` and `checkKotlinAbi`.
  - The dumps' contents change once, so a library's `apiCheck` fails until it re-dumps. ktlint's move only deleted lines.
- **Isolated projects.** The validator is safe only when applied per module. Applied at the root, it walks parent projects.
- **The opt-in marker.** The validator's extension holds `nonPublicMarkers` as a plain mutable set, so the library's marker
  must be resolved before it is added there. The task-level set takes a provider through `append`.
- **Unproven on 2.5.0.** No public build applies the validator on Kotlin 2.5.0, so the framework's TestKit tests are the
  evidence.

### detekt

[`detekt-version-and-baseline.md`](detekt-version-and-baseline.md)

- **2.0.0-alpha.7, pinned exactly.**
  - It is the newest release (2026-11-29), built on the Kotlin 2.4.10 analysis engine. A 2.4.10 compiler reads
    `kotlin-stdlib` 2.5.0, whose metadata is 2.5.0.
  - 1.23.8, the last 1.x, embeds Kotlin 2.0.21 and cannot read that stdlib, and no 1.x update is planned.
  - alpha.6 has the same engine and rules, one release behind.
  - detekt's move to Kotlin 2.5 is an open draft with no date.
  - One public Kotlin 2.5.0 build runs alpha.7 green. None shows a rule firing on Kotlin 2.5 classes, so the framework needs
    a seeded-violation test.
- **The baseline.**
  - **Where it lives.** A YAML file shipped as a resource of `build-base`, holding the one override:
    `SuspendFunSwallowedCancellation` active.
  - **How it reaches detekt.** A cacheable task writes it to a build file, which goes first in detekt's `config`, with
    `buildUponDefaultConfig = true`. The library's `config/detekt/detekt.yml` goes last, and only when it exists.
  - **How detekt merges files.** detekt folds the config files per key: a later file wins, and its defaults rank lowest. A
    list is replaced whole. A missing path fails the run. Config validation is on, so an unknown key is fatal.
  - **Rejected mechanisms.**
    - A file written while the plugin is applied is gone after `clean` on a configuration-cache hit.
    - detekt's DSL cannot activate a rule.
    - Its Gradle plugin does not expose the CLI's `--config-resource`.
- **Wiring to `check`.**
  - detekt joins only its plain `detekt` task, which has no classpath, to `check`.
  - The type-resolving tasks are `detekt<Compilation>` on Kotlin/JVM, and `detekt<Compilation><Target>` on multiplatform,
    for `jvm` and `androidJvm` targets only.
  - The base plugin joins them to `check` by reacting to the Kotlin plugin ids, naming no target, as detekt itself does.
  - What the framework guarantees is that `check` type-resolves each compilation with the baseline. detekt's task names are
    not part of that guarantee, because its 2.0 milestone may still change them.
- **Upgrades.**
  - **What alpha.7 changed.** The active rules went from 119 to 129, and 33 rules moved into a new rule set.
  - **What a bump can do.** It can add findings, make a library's own `detekt.yml` invalid, and change the baseline file.
  - **When a library sees it.** When it moves its framework pin. It absorbs the change with its own file or a
    `detekt-baseline.xml`.

### The version catalog

[`version-catalog-publication.md`](version-catalog-publication.md)

- **One TOML, two readers.**
  - **The file.** `gradle/libs.versions.toml` holds the conventions' entries and nothing else: Kotlin 2.5.0 and its JVM
    plugin, Dokka, detekt, the validator, `com.vanniktech.maven.publish`, the JUnit BOM, `kotlin-test-junit5` and logback.
  - **The catalog module.** It applies `version-catalog` with `from(files(...))` on that file, and adds the three framework
    plugins in code at the project's version. Gradle 9.7.1 documents mixing an import with later `plugin()` calls.
  - **The plugin modules.** They read the same file as `libs` and depend on the carried plugins through it.
  - **What else must stay out of it.** `from(files())` publishes every entry, so an entry only the framework's own build needs
    (the markers' multiplatform plugin and stdlib) lives in a second catalog. A test pins the published alias set.
- **Versions the plugins add to a library.** The JUnit BOM, `kotlin-test-junit5` and logback are generated from `libs` into
  constants at build time, so the catalog and the constants cannot differ. The tool is `com.github.gmazzo.buildconfig`, as
  detekt uses, or a small cacheable task. A plugin never reads the library's catalog.
- **Publication.**
  - `com.vanniktech.maven.publish` 0.37.0 has a `VersionCatalog` platform. Its integration test asserts the signed `.toml`,
    POM and `.module`.
  - Central accepts `toml` packaging with no sources or javadoc jar (Ktor 3.6.2, Kotlin Wrappers 2026.12.0).
- **Drift guard.** Four tests:
  - the published `[plugins]` hold exactly the three ids at the project's version;
  - the alias set equals a pinned list;
  - each plugin module's runtime classpath holds the catalog's version of each carried plugin;
  - the generated constants equal the catalog.
- **Rejected.**
  - **A catalog declared in code, with the TOML generated from it.** The same build cannot import a generated TOML in its
    settings.
  - **Versions kept in the plugins, with the catalog generated from them.** The catalog module would read other projects'
    state, which Isolated Projects forbids, and the markers' build would have no catalog.
- **Aliases in a library's scripts.** A library's build scripts name the catalog's aliases, so renaming or removing one
  breaks them.

### The markers module

[`markers-multiplatform-publication.md`](markers-multiplatform-publication.md)

- **Kotlin Multiplatform with one `jvm()` target and its sources in `commonMain`, published with
  `com.vanniktech.maven.publish` 0.37.0.**
  - **The root POM** is rewritten with `pom.withXml` to depend on `markers-core-jvm`, as Okio 3.18.2 and AndroidX annotation
    1.11.0 do on Central. Neither the Kotlin Gradle plugin 2.5.0 nor the publishing plugin has an option for this.
  - **Gradle consumers** need no rewrite: the root `.module` already redirects them to `-jvm`.
  - **How the rewrite reads the coordinates.** It reads the `-jvm` coordinates after the publishing plugin renames the
    publications, and captures them as strings. Its configuration-cache behaviour is unmeasured.
  - **A separate JVM-only artifact is rejected**, because adding targets later would change what users depend on.
- **The non-JVM compile (R-1088).** A check-only module compiles `markers-core`'s `commonMain` for JavaScript, as WebTools'
  common-check plugin does.
  - **A guard.** The module checks that the shared directory holds sources. With no `expect` declaration, a wrong path would
    pass silently.
  - **An unpublished JavaScript target in `markers-core` is not possible.** A target's `publishable` is always true, and
    disabling its publish tasks leaves the root `.module` pointing at a module that does not exist.
- **Kotlin.**
  - **Accepted language and API versions.** The Kotlin Gradle plugin 2.5.0 accepts 2.2, which is deprecated and warns, and
    every later version. 2.0 and 2.1 are errors.
  - **Metadata.** It equals the language version, and a Kotlin 2.2.0 compiler reads metadata up to 2.3.0.
  - **Version 2.3** is the lowest that does not warn and that 2.2.0 still reads.
  - **The stdlib.** `kotlin-stdlib` is declared in `commonMain` at the API version, 2.3.0. The default would publish a 2.5.0
    stdlib requirement, which a 2.2.0 compiler cannot read.
  - **The cost.** A Kotlin 2.2.0 consumer then resolves stdlib 2.3.0, which its compiler reads. No measured effect of that
    bump was found.
  - **The alternative.** Language version 2.2 with stdlib 2.2.0 leaves such a consumer's stdlib unchanged. It costs the
    deprecation warning, and an edit once 2.2 is removed.
- **Java 11.** The Kotlin Gradle plugin 2.5.0 never sets `org.gradle.jvm.version` on a multiplatform JVM target. The module
  sets it by hand (`TARGET_JVM_VERSION_ATTRIBUTE` 11), with `jvmTarget` 11 and `-Xjdk-release=11`.
- **Javadoc and release.**
  - The publishing plugin puts a Dokka javadoc jar on every multiplatform publication.
  - A Central upload carries only the projects whose upload ran, so the markers release on their own, at their own version.
- **Adding targets later.**
  - JavaScript and Wasm targets add `markers-core-js` and `markers-core-wasm-js`, and new variants in the root `.module`.
    Nothing changes for JVM users.
  - Consumers of those targets need Kotlin 2.5 or later, because the klib ABI is 2.5.0.
  - The stdlib pin then splits by target, and the check-only module goes.
- **Rehearsal before the first release.**
  - Publish to a file repository and read both POMs and both `.module` files.
  - Build a Kotlin 2.2.0 JVM project on Java 11 against them, and a plain Maven project.
- **Consumers.** A library declares its own dependency on `markers-core`, as on any other library. No framework plugin adds
  it.

### Testing the plugins

[`plugin-testing-harness.md`](plugin-testing-harness.md)

- **Two sources for the plugins, split by test set.**
  - **Why one source is not enough.** TestKit's injected classpath puts every plugin in one build-wide classloader scope. Four
    behaviours can therefore be tested only against published artifacts:
    - the root `apply false` rule;
    - a library's own Kotlin plugin version;
    - the catalog import by coordinates;
    - resolution from Central alone.
  - **Per-plugin behaviour** uses the injected classpath.
  - **Everything about being a consumer** uses a file repository the build publishes to first,
    `publishAllPublicationsToTestRepository`, which also publishes the plugin markers.
- **Test sets.**
  - **Gating, component and deterministic tests** start no nested build.
  - **Integration tests** use the injected classpath: one class per plugin behaviour, in the module that owns it, ported from
    KotlinBottools.
  - **End-to-end tests** use the published repository. They cover:
    - the acceptance of a library that applies the JVM library and publishing plugins;
    - the multi-module build with the root `apply false` and the Dokka aggregate, with the negative case;
    - a library that requests its own Kotlin plugin version;
    - the catalog import;
    - publication unsigned at a snapshot version, and signed with a throwaway key;
    - a consumer resolving the published sample.
  - **Nonfunctional tests** use the published repository too: configuration-cache store and reuse, and one run with
    `--isolated-projects`.
  - **Where they run.** The end-to-end and nonfunctional tests live in an unpublished module that depends on every published
    module's test publication.
  - **No user-acceptance set.**
- **The harness.** An unpublished module in package `com.spartanlabs.testing.support.build`.
  - **What it ports.** KotlinBottools' `ProjectWorkspace`, `NestedBuild`, `SampleProject`, `TestReports`, `ModuleMetadata`
    and `JarClasses`, and WebTools' `PomFile`, `ResolutionReport` and `ThrowawayPgpKey`.
  - **The plugin source.** A sealed `PluginSource`, either injected or published with repositories and a version, decides
    the injection and the generated settings.
  - **Isolation.** One TestKit home is shared, and serialised by the `TestKitHomeLock` build service. The projects live under
    the build directory.
  - **Expected values.** Tests write the expected ids, task names and versions out, and never import them from production
    code.
- **Snapshots and signing.**
  - At a `-SNAPSHOT` version the publishing plugin needs no signing key.
  - At a release version the test publication needs one, so the end-to-end run at the release commit needs a throwaway key,
    or signing limited to Central.
  - A snapshot published to a file repository is timestamped, so those tasks never report up to date. The repository is
    deleted before each publish.
- **Cost.**
  - These nested builds have never been timed.
  - `setup-gradle` caches only `caches` and `notifications`, so the TestKit home is cold on every CI run.
  - Whether one CI job is enough is settled by the first full run.

### The existing build logic, and each library's move

[`codebase-blast-radius.md`](codebase-blast-radius.md)

- **The split follows KotlinBottools' files.** `bottools.kotlin-library` becomes the base plugin plus the JVM library plugin,
  and `bottools.published-library` becomes the publishing plugin. Its checks are already generic, apart from a few
  hard-coded values:
  - the `BotToolsBuild` constants;
  - floor 21 and the group;
  - the theme paths and the repository URLs;
  - `bottools.releaseTag` and the marker name;
  - the `bottools` test-package suffix.
- **What each plugin takes.**
  - **The base plugin:**
    - the toolchain and floor settings;
    - detekt with its baseline;
    - the seven test-set tasks, registered from `classesDirs` and `classpath` so a multiplatform plugin can pass its JVM
      test compilation's;
    - the test dependencies.
  - **The JVM library plugin:**
    - Kotlin/JVM;
    - the language and API version;
    - `jvmTarget`, `-Xjdk-release` and the Java compatibility, from the floor;
    - explicit API mode and the binary-compatibility check.
  - **The publishing plugin:** Dokka, the publication, and the checks of what is published:
    - the Java floor (the jars, the module metadata, the runtime classpath);
    - the logging backend, since R-30 says "A library publishes no logging backend among its dependencies";
    - the release metadata;
    - the umbrella jars.
- **The checks' generic forms.**
  - **The Java-floor check** is KotlinBottools' version. Its `sources` input lets a module with no sources pass, where
    WebTools' copy fails any jar with no class.
  - **The logging-backend check** takes the library's additions to a barred list.
  - **The release-metadata check** takes the release-tag property name and the strict pins.
  - **The umbrella checks.** Both libraries' checks fit one shape: the archive, the module folder names, the root directory
    and the modules' `.kt` sources, with the expectations derived from the real sources. MyGameTools' inline count and
    package-name guards give way to it.
- **The values the libraries differ on, each therefore a setting:**
  - Java floor: KotlinBottools 21, WebTools 11, MyGameTools none, GeneralTools 17.
  - Toolchain: KotlinBottools 21, WebTools none, MyGameTools 23, GeneralTools 17.
  - Kotlin: KotlinBottools 2.5.0-RC, WebTools 2.2.0, MyGameTools 2.2.0, GeneralTools 2.4.21 at language version 2.2.
  - Test packages:
    - KotlinBottools: `com.spartanlabs.testing.<set>.bottools`;
    - WebTools: `com.spartanlabs.testing.<set>`;
    - MyGameTools: `com.spartanlabs.gaming.testing.<set>`;
    - GeneralTools: one task filtered by a Gradle property.
  - Dokka: the theme (MyGameTools has two logos and an HTML footer), `reportUndocumented`, the default branch (`main` in
    KotlinBottools, `master` in WebTools) and `failOnWarning` (absent in MyGameTools).
  - The organization: MyGameTools publishes under `io.github.spartanlabsgaming`.
- **What the three plugins do not cover in a multi-module library.** Each library keeps these in its root build and settings
  scripts:
  - the root Dokka aggregate and its theme;
  - the `apply false` lines;
  - `verifyDocsAggregate` (KotlinBottools only);
  - the foojay toolchain resolver;
  - the wrapper;
  - the Dokka mode flags, which Dokka no longer needs.

  The serialization compiler plugin (KotlinBottools' `bottools-stats`, every MyGameTools module) is not carried; a library
  requests it at the catalog's Kotlin version.
- **Each library's later move, in an issue of its own.**
  - **KotlinBottools** moves first and fully.
    - It sets floor 21.
    - Its `release.yml` passes `bottools.releaseTag`, which a setting keeps working.
    - Its required CI job `build-logic (TestKit)` goes, so its GitHub ruleset changes.
    - Its gating tests that read `build-logic/` need a new home.
  - **WebTools.**
    - Its three JVM modules can move.
    - Its multiplatform modules and its two check modules wait for the multiplatform library plugin.
    - The hand-built test-fixtures variant of `webtools-http` is not covered.
  - **MyGameTools** is all JVM, and meets the most conventions for the first time: Kotlin 2.2.0 to 2.5.0, explicit API mode,
    ABI dumps, detekt and a floor. Its `GameServerPortsLock` stays its own.
  - **GeneralTools** is multiplatform (JVM, JavaScript, Wasm) on Gradle 9.0.0. It waits for the multiplatform library plugin,
    and its `@SupportedExtension` needs markers with JavaScript and Wasm targets.
- **Rules that name per-repository build logic.** They stay true until a library moves:
  - R-1091, in R-133;
  - R-134's worked example, which names WebTools;
  - R-1017, R-1018 and R-1021, in R-104, with MyGameTools as an example;
  - R-12's paragraph on a moved build file.
- **Precedents for this repository's CI and site.**
  - KotlinBottools' `ci.yml`: a build job that publishes to Maven Local and inspects the files, a Dokka job, and a
    nested-build job split by test set.
  - KotlinBottools' `pages.yml`: deploy permissions only on the deploy job.
  - `setup-gradle` stays on the v5 line, as in KotlinBottools and WebTools.

### Building this repository with its own released plugins

[`self-hosting-gradle-mechanics.md`](self-hosting-gradle-mechanics.md),
[`self-hosting-prior-art.md`](self-hosting-prior-art.md)

- **Gradle keeps a released version and the next version's source apart.** A plugin requested by id and version resolves
  its marker and implementation artifacts from a repository onto the build script's class path. Gradle puts a project in
  place of an external `group:name` only for an included build's projects; the main build's projects take that place only
  when the build includes itself with `includeBuild(".")`. A module of this repository can therefore apply a released
  framework plugin from Maven Central while the same build compiles the next version, with no error and no warning.
  - The released classes are on the build script's class path only. The module's compilation, `validatePlugins`,
    `pluginUnderTestMetadata`, the test JVM and TestKit's nested builds each use class paths of their own, so the two
    versions never meet.
  - TestKit's injected class path is consulted before any repository and ignores the requested version, so the
    integration tests always run the code being built. The end-to-end and nonfunctional tests keep the file repository
    exclusive for the organization's group, so a generated settings file cannot reach a release on Central.
  - A project configuration that holds both a project and an external module of one `group:name` takes the newer version
    unless it prefers project modules, so the released artifacts stay out of project configurations.
- **Each carried tool loads once, at the newer of the two versions asked for.** Requested together in the root
  `plugins {}` block with `apply false`, the repository's own conventions and a released framework plugin resolve into one
  class path. A released plugin therefore runs on the Kotlin Gradle plugin the catalog names when that is newer than the
  one it was built against; Kotlin states the stability of that plugin's API as an aim, not as a promise to other plugins.
  Requested in a module block alone, a released plugin gives a mixed class path. The release needs the single load as well:
  every published module uploads through one build service of `com.vanniktech.maven.publish` registered under a fixed
  name, and Gradle does not check that a second registration is of the same type.
- **What the released `1.0.0` plugins could build here.** The publishing plugin accepts a Kotlin/JVM module only, and none
  of this repository's published modules is one: three Gradle plugin modules, a catalog and a multiplatform module.
  - `test-harness` and `acceptance-tests`, unpublished Kotlin/JVM modules: entirely, through the JVM library plugin.
    Explicit API mode and the binary-compatibility check then apply to them too, unless their scripts turn both off
    through the Kotlin and validator DSLs.
  - The three plugin modules: the compile, analysis and test conventions, but not the publication, the `java-gradle-plugin`
    wiring or the nested-build test support. Whether the JVM library plugin and `java-gradle-plugin` work together on one
    module is untested.
  - The catalog, the markers and the markers' JavaScript check: nothing.
  - The rest follows only as the framework gains support for each kind: a Gradle plugin module and a catalog in the
    publishing plugin, and the multiplatform library plugin.
- **The first release cannot be built by a release.** Nothing is on Central before `1.0.0`, and Central takes no
  `-SNAPSHOT`. No project read built its first release with itself; detekt's 2.0 line was first analysed by its previous
  line's plugin.
- **Common practice is a static pin in separate build logic, moved by a bot after each release.**
  - `com.vanniktech.maven.publish` applies its previous release, pinned in its catalog, to every module through its own
    included build logic; Spotless formats every module with its previous release; detekt analyses its plugin module with
    its previous release and every other module from source; Kotlin builds with a pinned development build of itself, and
    Gradle with its released wrapper.
  - Renovate moves these pins 0 to 3 days after a release. The binary-compatibility validator, with no bot, builds with a
    release one minor line behind its latest.
  - Dependabot and Renovate both move a catalog's `[plugins]` entry and look the plugin's marker up in Maven Central:
    Renovate through the settings' `pluginManagement` repositories, Dependabot after the Gradle Plugin Portal, through
    `dependencyResolutionManagement`. A release process that never commits cannot move a pin, so the move is a change of
    its own after each release, once Central serves the release.
- **Dynamic versions trade away reproducibility.** The plugins DSL accepts `latest.release`, `1.+` and ranges, cached for
  24 hours. Without a lock, one commit can resolve another release on another day, so a release tag cannot be rebuilt as
  it was; ktlint-gradle takes `latest.release` and states that cost. A lock makes it reproducible, but no bot moves the
  build script lock files (`buildscript-gradle.lockfile`, `settings-gradle.lockfile`).
- **A defective release.** Under a static pin, the change that moves the pin runs the repository's checks and fails, so
  the release is never taken up; one taken up and found defective later is undone by moving the pin back. Every recovery
  found is a revert of the pin or a local fallback: vanniktech's release-candidate reverts, Kotlin's bootstrap revert and
  its local-bootstrap switch, Gradle's wrapper revert. Under a dynamic version a defective release reaches every build,
  the build of its own fix included.
- **What it costs.** The framework code that configures a module is the pinned release's, so a setting added in the next
  version reaches this repository's own scripts only once that version is released and pinned. A module must not take the
  same convention from both the release and the repository's own build logic, so that build logic's conventions are
  split by concern. A module published through the framework's publishing plugin declares no `coordinates(...)`, which
  is how the organization's release process recognises a published module today.
- **What both findings recommend.** The repository's own build logic builds every module of the first release. After it,
  the latest release can build the unpublished Kotlin/JVM modules at a static pin in the second catalog file, moved by a
  bot after each release, with that build logic kept as the way back; the other modules follow as the framework supports
  their kinds. No dynamic version, no `includeBuild(".")`, and no included build that carries the framework's
  coordinates.

### Where the findings differ

- **Which plugin joins detekt's type-resolving tasks to `check`.** The base plugin does, by reacting to the Kotlin plugin ids.
  [`codebase-blast-radius.md`](codebase-blast-radius.md) places this in the JVM library plugin, over its compilations.
  [`detekt-version-and-baseline.md`](detekt-version-and-baseline.md) places it in the base plugin. The base plugin holds
  because:
  - the base plugin carries detekt;
  - detekt itself reacts to the Kotlin plugin ids;
  - the multiplatform library plugin then needs no detekt code of its own.
- **Whether the framework's own modules can apply the framework's publishing plugin.**
  - [`publishing-plugin-shape.md`](publishing-plugin-shape.md) expects them to.
  - [`version-catalog-publication.md`](version-catalog-publication.md) and [`plugin-testing-harness.md`](plugin-testing-harness.md)
    say a module of the build that produces a plugin cannot apply it.
  - Both hold, for different layouts. Within one build a module cannot apply the plugin code being built. With the plugin
    modules in an included build, the main build's catalog and markers modules could apply them from source, while the
    plugin modules themselves still could not.
  - An earlier release is another matter: any module can apply one from Central, as long as no included build carries
    the framework's coordinates, whose projects would be substituted for the release
    ([`self-hosting-gradle-mechanics.md`](self-hosting-gradle-mechanics.md)). The publishing plugin can publish only the
    module kinds it accepts, though, and at `1.0.0` none of this repository's published modules is one.
  - The evidence favours this repository's own unpublished build logic for the first release and for every module kind the
    releases do not support:
    - R-1091 already requires an included `build-logic` build for the markers' multiplatform configuration.
    - Dokka builds its published plugin with build logic of its own and never applies itself.
      `com.vanniktech.maven.publish` applies its previous release to every module, its own plugin module included, through
      build logic of its own, which works because that plugin accepts a Gradle plugin module
      ([`self-hosting-prior-art.md`](self-hosting-prior-art.md)).
    - Precompiled script plugins suit unpublished build logic.
  - The framework's own build cannot take its plugins from Central before the first release. After it, the latest release
    can build the modules of the kinds it supports, at a pinned version ("Building this repository with its own released
    plugins", above).
- **The catalog's alias names.** [`plugin-distribution-and-consumer-setup.md`](plugin-distribution-and-consumer-setup.md)
  writes placeholder aliases. The aliases named in [`version-catalog-publication.md`](version-catalog-publication.md) match
  the artifact names: `build-base`, `build-jvm-library` and `build-publishing`.

### Gaps the design has to close

- **The catalog's aliases and version entries.** A library's scripts name them. The findings do not settle whether they
  carry the same stability promise as the plugin ids, settings and task names; section 9 of
  [`../architecture.md`](../architecture.md) does.
- **Versioning an upgrade.** How a framework release that moves detekt or Kotlin is versioned under R-25. Such a release can
  add findings to a library's `check`. Section 9 of [`../architecture.md`](../architecture.md) settles it.
- **The move to the Kotlin plugin's ABI validation.** How its one-time dump change ships.
- **The release-metadata check.** Its rule for a Gradle plugin module, the version catalog and a multiplatform root.
- **Defaults with no single source in the libraries today:**
  - the default branch for source links;
  - the footer text;
  - the POM's inception year.
- **Signing.** How the end-to-end tests sign at a release version.
- **Dokka issue 4620.** How a build with `failOnWarning` handles it until a Dokka release carries the fix.
- **Gradle after 9.8.1.** How the framework treats Gradle releases after 9.8.1 while it carries the Kotlin Gradle plugin 2.5.0.
- **Unmeasured behaviour.** None of the findings ran a build, so each of these rests on reading, not running:
  - the validator on Kotlin 2.5.0;
  - detekt alpha.7 on Kotlin 2.5 sources;
  - the publishing plugin's detection in both application orders;
  - the root POM rewrite under the configuration cache;
  - nested settings accessors;
  - the Kotlin Gradle plugin version that loads when the repository's own conventions and a released framework plugin
    are requested together, and the class path when the released plugin is requested in a module alone;
  - which artifact wins when a project and an external module of one `group:name` meet in one configuration;
  - a build script lock with `--update-locks`;
  - the JVM library plugin beside `java-gradle-plugin` on one module.

  The framework's own TestKit tests are the first evidence for each, or, for the last four, a build of this repository
  that applies a released version of its plugins.
