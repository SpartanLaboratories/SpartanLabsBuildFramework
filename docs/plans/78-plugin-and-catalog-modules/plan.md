# Plan: a Gradle plugin module and a version catalog in the publishing plugin

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#78][i78], "A Gradle plugin module and a version catalog in
  the publishing plugin", point by point in [section 1](#how-the-points-of-the-issue-are-met).
- **Architecture:** unit 5a, slug `plugin-and-catalog-modules`, of the roadmap after 1.0.0: sections 8 and 10.1 of its
  [architecture](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order). The framework's design is
  [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md), section 6.5.
- **Research:** [`research/README.md`](research/README.md) and its three findings files.
- **Branch:** `feat/issue-78-plugin-and-catalog-modules`, cut from `main` at `e2f198c`. The plan is committed with the
  work.
- **What this plans:** two kinds of module more in `io.github.spartanlaboratories.build.publishing`, with the checks and
  the API reference applied by kind, a rule of the release-metadata check for a catalog and the one setting that turns
  it off, the refusals, the documents and the tests.
- **Status:** planning only. **Target version:** `1.1.0`.

Paths are shortened once: `M/` is `build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/`, `T/` is
`build-publishing/src/test/kotlin/com/spartanlabs/testing/`, and `A/` is
`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/`. Line numbers are those of the baseline.

## 1. Requirements

`io.github.spartanlaboratories.build.publishing` publishes a Kotlin/JVM library and refuses every other module. After
this work it also publishes a Gradle plugin module written in Kotlin and a Gradle version catalog. The unit after this
one, `self-publication` ([#79][i79]), moves this repository's own modules onto the released plugin and needs this work
on Maven Central.

- **The catalog rule.** At a release version, a catalog with a `-SNAPSHOT` version in any entry fails
  `verifyReleasableMetadata`. That is the default, and one setting of the consumer's build turns it off. The setting
  reaches catalogs only: a library's release, and a plugin module's, always fails on a snapshot dependency, and nothing
  turns that off. `strictPins` is about libraries and is not held against a catalog's entries.
- **Per field.** A plugin marker's name and its description fall back to the settings each on its own. A value a script
  sets on a POM itself still wins.
- **Version.** `1.0.1` to `1.1.0`, with a CHANGELOG section of its own. `1.0.1` is released: its tag is at the baseline
  and Maven Central has it. So `1.1.0` is a release of its own after it, and this work publishes nothing.
- **Order.** This work needs nothing first. It comes after [#57][i57], which has landed.

### How the points of the issue are met

| # | Point | Built in | Proved by |
|---|---|---|---|
| 1 | A Gradle plugin module that has Kotlin is published, in either order of the plugins. | [5.1](#51-the-kinds-of-module), [5.3](#53-the-publications) | `GradlePluginModuleComponentTest`, `GradlePluginPublicationIntegrationTest`, `GradlePluginReleaseEndToEndTest` |
| 2 | Each marker's POM takes its name and its description from the settings unless the plugin's declaration states its own. | [5.4](#54-the-pom-of-a-plugin-marker) | `GradlePluginModuleComponentTest`, `GradlePluginPublicationIntegrationTest` |
| 3 | A version catalog is published, also one with Kotlin for its tests. | [5.1](#51-the-kinds-of-module), [5.3](#53-the-publications) | `VersionCatalogModuleComponentTest`, `VersionCatalogPublicationIntegrationTest`, `VersionCatalogReleaseEndToEndTest` |
| 4 | Each published-output check applies by the module's kind. | [5.5](#55-the-checks-and-the-api-reference-by-kind) | `ChecksRegistrationComponentTest`, `VersionCatalogModuleComponentTest`, `GradlePluginModuleComponentTest` |
| 5 | The API reference applies by kind. | [5.5](#55-the-checks-and-the-api-reference-by-kind) | `VersionCatalogModuleComponentTest`, `VersionCatalogPublicationIntegrationTest`, `BuildFeaturesIntegrationTest` |
| 6 | The release-metadata check has a rule for a catalog, and one setting turns that rule off. | [5.6](#56-the-release-metadata-check-of-a-catalog), [5.7](#57-the-setting) | `CatalogReaderDeterministicTest`, `ReleasableCatalogScanComponentTest`, `VerifyReleasableMetadataComponentTest`, `ReleasableCatalogIntegrationTest`, `VersionCatalogReleaseEndToEndTest` |
| 7 | A library that publishes today sees no change; no plugin id and no task name is added. | [5.5](#55-the-checks-and-the-api-reference-by-kind), [5.6](#56-the-release-metadata-check-of-a-catalog) | the unchanged assertions of `ChecksRegistrationComponentTest`, `PublicationComponentTest` and `VerifyReleasableMetadataComponentTest`; `ChecksNamesGatingTest`, `PublishedPluginGatingTest` |
| 8 | A Gradle plugin module without Kotlin stays refused, with an error that says why. | [5.8](#58-what-is-refused), case 4 | `UnsupportedModuleComponentTest` |
| 9 | A module that applies `com.gradle.plugin-publish` is refused, with an error that names that plugin. | [5.8](#58-what-is-refused), case 2 | `UnsupportedModuleComponentTest`, `RefusalsGatingTest` |
| 10 | The design says what the plugin does with a `kotlin-dsl` module. | [5.2](#52-a-module-with-kotlin-dsl) | `KotlinDslModuleEndToEndTest` |
| 11 | The plugin has a notion of a module's kind that the multiplatform kind ([#15][i15]) is added to. | [5.1](#51-the-kinds-of-module) | `ModuleKindComponentTest` |
| 12 | It is a feature release that `build-logic` publishes as it published `1.0.0`. | [8.3](#83-the-version) | `ReleaseDocumentsGatingTest` of `build-logic`, unchanged |

Point 7 departs from the issue's words in one place: one setting is added ([5.7](#57-the-setting)).

## 2. Current state

Baseline: `main` at `e2f198c`, where `./gradlew build` passes.

### 2.1 What the publishing plugin does today

1. **`apply`** (`M/BuildPublishingPlugin.kt:46-76`) checks the framework's version, applies `build-base`, Dokka and
   `com.vanniktech.maven.publish.base`, creates the four blocks, lays two conventions (`:57-58`), and calls
   `configurePublication`, `configureApiDocs` and `configureChecks`.
2. **The hook on Kotlin.** Three things wait for `org.jetbrains.kotlin.jvm`: the POMs on `check`
   (`M/Publication.kt:62-64`), Dokka's Kotlin versions with the API reference on `check` (`M/ApiDocs.kt:53-60`), and
   the five checks (`M/Checks.kt:43-45`).
3. **The `afterEvaluate` action** (`M/BuildPublishingPlugin.kt:65-74`) refuses, creates the publication, and adds a
   second action that links the sources and names the organization.
4. **`requireSupportedModule`** (`M/SupportedModule.kt:23-42`) refuses a module with
   `org.jetbrains.kotlin.multiplatform`, `java-gradle-plugin`, `version-catalog` or `java-platform` (`:12-14`), one
   without the Kotlin JVM plugin, and one whose Kotlin plugin Dokka cannot see.
5. **The publication** (`M/Publication.kt:76-92`) is made by the Maven publish plugin's detection, with the API
   reference as the javadoc jar and a sources jar, under the name `maven` (`:27`).
6. **The POM** of every Maven publication is filled from the settings as it is added (`M/Publication.kt:61`,
   `:208-234`).
7. **The five checks** come with the Kotlin plugin (`M/Checks.kt:58-79`) and read the publication `maven`
   (`M/PublishedOutputs.kt:66-71`, `:89`).

### 2.2 What the tools it carries do

- **Gradle makes a plugin module's publications,** `pluginMaven` and one marker for each declared plugin, in an
  `afterEvaluate` action of its own, and lays each declaration's `displayName` and `description` on the marker's POM
  as conventions; a missing string clears what stood there
  ([`marker-pom-defaults.md`](research/marker-pom-defaults.md), sections 3.1 and 3.2).
- **The Maven publish plugin chooses a module's form once.** Its detection takes a catalog that has Kotlin for a
  library, adds the sources and javadoc jars to every publication that is no marker, and registers the javadoc jar's
  task under one name ([`research/README.md`](research/README.md#facts-beside-the-findings)).
- **Gradle writes a catalog in a few line forms** and escapes nothing
  ([`catalog-version-forms.md`](research/catalog-version-forms.md), sections 3.1 to 3.3).
- **Signing applies `lifecycle-base`,** so `check` exists also in a module with neither Kotlin nor Java
  ([`research/README.md`](research/README.md#what-the-questions-take-as-given)).
- **Dokka fails on a precompiled script plugin** ([`kotlin-dsl-module.md`](research/kotlin-dsl-module.md), F2 and F3).
- **The metadata task of `pluginMaven`** waits on `compileKotlin`, `compileJava`, `pluginDescriptors`,
  `processResources`, `classes`, `jar` and `sourcesJar`, and on nothing of Dokka's
  ([`research/README.md`](research/README.md#tried-beside-the-findings)).
- **A plugin runs with Gradle's Kotlin.** Gradle 9.7.1 runs a plugin with its own standard library, 2.4.0, and compiles
  a consumer's script with its own compiler ([design](../1-jvm-build-framework/architecture.md), section 6.1), while
  `kotlinLanguageVersion` is `"2.5"` by default. A trial's consumer applied a plugin compiled at 2.4 by its id and ran
  its task. A plugin module's Java floor may stay 11: Gradle 9 runs on Java 17 or newer, so 17 excludes no build.
- **Maven Central asks for `name` and `description`** in every POM, a marker's included
  ([findings](../1-jvm-build-framework/14-first-release/research/central-upload-and-its-outcomes.md), section 1).
- **No other build of the organization** publishes a Gradle plugin or a version catalog
  ([findings](../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md), section 4).

### 2.3 What the tests and documents pin

| What | Where | Moves with |
|---|---|---|
| The refusal's text, and the four refused plugin ids | `T/component/build/publishing/UnsupportedModuleComponentTest.kt:42-84` | [5.8](#58-what-is-refused) |
| The two refusal texts of the root scripts | `A/e2e/build/acceptance/RootScriptsEndToEndTest.kt:239-245` | [5.8](#58-what-is-refused) |
| The five checks come with the Kotlin plugin; a module without it has none | `T/component/build/publishing/ChecksRegistrationComponentTest.kt:81-96` | [5.5](#55-the-checks-and-the-api-reference-by-kind) |
| The text of the plugin POM's description | `T/gating/build/publishing/PublishedPluginGatingTest.kt:43-52` | [8.1](#81-the-documents-that-move) |
| The library's refusal of a second publication `maven` | `T/component/build/publishing/PublicationComponentTest.kt:220` | does not change |
| Every Kotlin block of the README builds | `A/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt` | [8.1](#81-the-documents-that-move) |
| The README's coordinate and the CHANGELOG's section are at the version | `ReleaseDocumentsGatingTest` of `build-logic` | [8.3](#83-the-version) |
| "What the plugin does not publish" | `README.md:476-478` | [8.1](#81-the-documents-that-move) |

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| 1 | The forms of [section 5](#5-design) and [section 6](#6-file-by-file-changes) compile in this module as they stand, at Kotlin 2.4 and in its explicit API mode. They were tried as script code in throwaway builds, with Gradle 9.7.1 and the tools at the versions this plugin carries; none was compiled as part of this repository, analysed by detekt, signed or uploaded. | The form changes in its file, the design does not, and `final-implementation.md` says what differs. |
| 2 | The plugin's whole way through a `kotlin-dsl` module works. Release 1.0.0 was applied to one and registered its checks there, before it refused the module as it refuses every plugin module today; the publications, `check` and the reference were tried with the carried plugins. | `KotlinDslModuleEndToEndTest` fails, and the wiring at fault is mended before the work lands, since the README names such a module as one the plugin publishes. |
| 3 | Continuous integration reaches the Gradle Plugin Portal. `LibraryConventionEndToEndTest` needs it today, for its sample's `kotlin-dsl` build logic. | The e2e job fails for both classes, and says so. |
| 4 | The new nested builds fit the 30 minutes of a set's task and the 60 of its job. | The classes of a set share more builds; no case is dropped, and the limits stay `build-logic`'s. |
| 5 | Maven Central takes the two kinds from this plugin as it took them from `build-logic`: the roadmap's [assumption A10](../65-roadmap-after-1-0-0/architecture.md#3-assumptions). | As that assumption says. |

## 4. Non-goals

- A Kotlin Multiplatform module, which is [#15][i15]'s, and a platform, the roadmap's `platform-modules`.
- A Gradle plugin module without Kotlin, one with `com.gradle.plugin-publish`, one with a precompiled script plugin and
  a module of two kinds: each is refused with a message of its own ([5.8](#58-what-is-refused)), and accepting one later
  is an addition.
- **This repository's own modules on the plugin,** which is [#79][i79]'s: `buildframework.publication` and the script of
  `build-catalog` stay as they are, and build `1.1.0` as they built `1.0.0`.
- The release of `1.1.0`, a step of its own.
- A kind of module that a library can add ([5.1](#51-the-kinds-of-module)).
- The JVM library plugin beside `kotlin-dsl` ([5.2](#52-a-module-with-kotlin-dsl)).
- What a catalog holds beyond its versions, such as an alias that is gone since the last release.
- The other open issues of the checks and the tests, each work of its own: the umbrella checks and a source listed as
  `./x` ([#84][i84]), versioned classes of a newer release ([#86][i86]), the floor check's earlier report
  ([#87][i87]), detekt's analysis without a module's compiler plugins ([#90][i90]), the javadoc jar of `build-logic`'s
  convention for a plugin module without Kotlin ([#56][i56]), and the gating sets of the two other plugins
  ([#35][i35]).

## 5. Design

The plugin names one **kind** for each module, from the plugins applied to it. The kind chooses the form of the
publication, which checks and whether the API reference run, and what the release-metadata check asks. A module that is
of no kind the plugin publishes is refused once its script has run.

### 5.1 The kinds of module

A kind is what the plugin publishes a module as. New file `M/ModuleKind.kt`:

```kotlin
//region the plugins that give a module its kind
/** The id of Gradle's plugin for the development of Gradle plugins. */
internal const val JAVA_GRADLE_PLUGIN = "java-gradle-plugin"

/** The id of Gradle's plugin that publishes a version catalog. */
internal const val VERSION_CATALOG_PLUGIN = "version-catalog"

/** The id of Gradle's plugin that gives a module `check` and `assemble`. Signing applies it, so every module has it. */
internal const val LIFECYCLE_PLUGIN = "lifecycle-base"
//endregion

/**
 * A kind of module this plugin publishes. The list is the plugin's own: a library cannot add to it.
 *
 * @property noun what a message calls a module of the kind.
 * @property publication the name of the module's main publication.
 * @property publishesJar whether the kind publishes a jar. The checks of the jar and the API reference are for such
 *   kinds.
 */
internal enum class ModuleKind(val noun: String, val publication: String, val publishesJar: Boolean) {
    /** A Kotlin/JVM library. */
    LIBRARY("library", PUBLICATION, publishesJar = true),

    /** A module of Gradle plugins, whose publications Gradle makes: the module's own and a marker for each plugin. */
    GRADLE_PLUGIN("Gradle plugin", PLUGIN_PUBLICATION, publishesJar = true),

    /** A Gradle version catalog. */
    VERSION_CATALOG("version catalog", PUBLICATION, publishesJar = false),
    ;

    /** The task that writes the module metadata of [publication]. */
    val metadataTask: String
        get() = "generateMetadataFileFor${publication.replaceFirstChar(Char::uppercaseChar)}Publication"
}

/**
 * The kind the applied plugins make this module. Total: what no kind fits is a library, and is refused as one.
 *
 * @return the kind by the plugins applied when it is called.
 */
internal fun PluginManager.moduleKind(): ModuleKind = when {
    hasPlugin(VERSION_CATALOG_PLUGIN) -> ModuleKind.VERSION_CATALOG
    hasPlugin(JAVA_GRADLE_PLUGIN) -> ModuleKind.GRADLE_PLUGIN
    else -> ModuleKind.LIBRARY
}

/**
 * The module's kind, read when it is asked for, so a plugin applied after this one counts.
 *
 * @return a provider of the kind, which holds the plugin manager and not the project.
 */
internal fun Project.moduleKind(): Provider<ModuleKind> {
    val plugins = pluginManager
    return providers.provider { plugins.moduleKind() }
}
```

- **`version-catalog` comes first,** because a catalog that has Kotlin for its tests is still a catalog.
- **The kind is a total function of the applied plugins, read lazily.** The plugins may come in any order, so nothing
  reads the kind while a plugin is applied. A task gets values mapped from the kind (a `Boolean`, a name, a map), never
  the enum itself. The provider holds the `PluginManager`, which the configuration cache resolves when it stores an
  entry, as it does with the task and publication containers the module already holds.
- **It is known to be supported only once the module's script has run.** `requireSupportedModule()` then refuses
  ([5.8](#58-what-is-refused)) or returns the kind, and everything that names the kind to a person comes after it.
- **Where the kind is asked:** the publication and the marker POMs ([5.3](#53-the-publications),
  [5.4](#54-the-pom-of-a-plugin-marker)), the checks and the API reference
  ([5.5](#55-the-checks-and-the-api-reference-by-kind)), the catalog's rule
  ([5.6](#56-the-release-metadata-check-of-a-catalog)) and the refusals ([5.8](#58-what-is-refused)).
- **Adding a kind** ([#15][i15], and the roadmap's `platform-modules`) is an addition in the few places that
  [section 12](#12-interfaces-with-sibling-units) names.
- **Closed to libraries:** what the plugin promises of a kind rests on conventions and tests of its own, so a kind a
  library adds could carry no promise.
- **No class of the Kotlin Gradle plugin is named** in `ModuleKind.kt`, `SupportedModule.kt`, `Publication.kt`,
  `Checks.kt`, `MetadataCheck.kt` and `PublishedOutputs.kt`: the plugin runs in builds that have none
  (`RootScriptsEndToEndTest`, case `m`, asserts that no class is missing). `KotlinVersions` stays the one that does.
  `SourceDirectorySet`, `GradlePluginDevelopmentExtension`, `VersionCatalogPlugin` and the Maven publish plugin's types
  are safe.

**Not:**

- Asking the Maven publish plugin which form it chose: its public API does not say, and it takes a catalog with Kotlin
  for a library.
- A condition on plugin ids at each place that differs: every new kind would touch every place.

### 5.2 A module with kotlin-dsl

`kotlin-dsl` applies `java-gradle-plugin` and Kotlin's JVM plugin, so such a module is a Gradle plugin module.

- **One whose plugins are classes is published, with nothing added for it.** A trial build published one unchanged
  ([`kotlin-dsl-module.md`](research/kotlin-dsl-module.md), F1), and one beside the released base plugin passed `check`
  too ([`research/README.md`](research/README.md#tried-beside-the-findings)). `kotlin-dsl` is on the Gradle Plugin
  Portal only, so the build that uses it has the Portal among its plugin repositories, which the README describes
  already (`README.md:41-43`). The module sets its Java floor and its `jvmTarget` as any module with the Kotlin plugin
  alone does (`README.md:415-431`).
- **Two things are as they are today and stay.** detekt's analysis, which the base plugin puts on `check`, does not know
  the receiver `kotlin-dsl` gives a lambda: it logs a compiler error for `register("greet") { doLast { … } }` and
  passes ([#90][i90]). Dokka reads the sources at the default of the Kotlin plugin `kotlin-dsl` brings, 2.4, though they
  compile at 2.2: `kotlin-dsl` sets the version on the compile tasks, and `KotlinVersions` reads the target's options;
  no page and no warning differed ([`kotlin-dsl-module.md`](research/kotlin-dsl-module.md), F9).
- **One with a precompiled script plugin is refused, by the script's name.** This departs from the recommendation of
  the research ([`kotlin-dsl-module.md`](research/kotlin-dsl-module.md), section 6), which is to accept it with Dokka's
  sources adjusted. The two forms:

| | Accept it, with Dokka's sources adjusted | Refuse it, and name the script |
|---|---|---|
| For | A few lines are enough: Dokka's source roots computed again without `**/*.gradle.kts` and without the generated folders; the trial builds then published such a module. Gradle publishes a script as a plugin like any other, and other projects do so. The author rewrites nothing. | No module of the organization publishes such a script, which is the measure the roadmap takes for the other forms it leaves refused ([non-goals](../65-roadmap-after-1-0-0/architecture.md#4-non-goals)). Accepting one later is an addition; refusing one later would break a library. With a class the author says whether the reference shows the plugin: a public class has to be documented, and an `internal` one is left out. |
| Against | The class Gradle generates for a script is public, and its `apply` has no KDoc: the reference would leave the class out and not say so, while the plugin's defaults fail a build over any other such declaration. The adjustment is a promise that rests on the names of Gradle's generated folders, `build/generated-sources/kotlin-dsl-*/kotlin`. | It goes further than Gradle's advice, which is to convert such scripts to classes before publishing them, and which says that one can publish them. An author with a script rewrites it as a class. |

  Without the adjustment the API reference fails, and `check` with it: Dokka reports the wrapper classes that Gradle
  generates for a script, and the script itself, and `failOnWarning` is on. Dokka's settings that suppress files are
  not enough, since four warnings of links that lead nowhere survive them
  ([`kotlin-dsl-module.md`](research/kotlin-dsl-module.md), F2 and F3). Dokka's default for generated files does not
  reach the wrappers either: Gradle adds their folders to the ordinary `kotlin` set of `main`
  ([`research/README.md`](research/README.md#fails)).
- **What would change it** is a library of the organization that has to publish such a script
  ([follow-ups](#follow-ups)).
- **How a script is found:** only where the plugin `org.gradle.kotlin.kotlin-dsl.precompiled-script-plugins`, which
  `kotlin-dsl` applies, is on the module; in the Kotlin sources of `main` as the module's own model has them, with the
  pattern `kotlin-dsl` itself uses, `**/*.gradle.kts`. The set is the extension `kotlin` of the source set `main`, a
  `SourceDirectorySet`; not `allSource`, which holds resources too. A script in a test's resources or in a build of the
  module's own (`buildSrc`) is not one. The function of [5.8](#58-what-is-refused) found a small module's two scripts
  so, and neither of two files of that ending among its resources; a script added later discards the stored
  configuration cache entry, so the refusal is not passed by
  ([`research/README.md`](research/README.md#tried-beside-the-findings)).
- **The JVM library plugin beside `kotlin-dsl`** is not part of this work: `kotlin-dsl` brings another Kotlin, and
  Gradle warns of it. The README's form is the publishing plugin beside `kotlin-dsl` alone.

**Not:**

- Refusing every `kotlin-dsl` module: it would refuse what publishes unchanged.
- Accepting a script with nothing added: `check` fails, as above.

### 5.3 The publications

| Kind | Publications | Who makes them | Files |
|---|---|---|---|
| library | `maven` | the Maven publish plugin's detection, `KotlinJvm(JavadocJar.Dokka(…), SourcesJar.Sources())` | jar, sources jar, javadoc jar, POM, module metadata |
| Gradle plugin | `pluginMaven`, and `<name>PluginMarkerMaven` for each declared plugin | Gradle, in its own `afterEvaluate` action; the detection chooses `GradlePlugin(…)`, which adds the two jars to `pluginMaven` | jar, sources jar, javadoc jar, POM, module metadata; and a POM for each marker |
| version catalog | `maven` | the Maven publish plugin, `VersionCatalog()`, stated by this plugin | the TOML file, POM, module metadata |

The names are constants of `M/Publication.kt`: `PUBLICATION = "maven"` stays, and `PLUGIN_PUBLICATION = "pluginMaven"`
and `MARKER_SUFFIX = "PluginMarkerMaven"` are new. Gradle documents both names.

```kotlin
/**
 * Creates the module's main publication, or has it made, in the form of its kind. It is for a module whose script has
 * run and is supported. Where the script has chosen a form itself, with `mavenPublishing { configure(…) }`, the
 * publications stay as that call has made them.
 *
 * @param kind the module's kind.
 * @throws InvalidUserDataException when the module has a publication named `maven` that no such call has made; and,
 *   rethrown as it is, Gradle's own, where the Maven publish plugin fails with one to make the publication while the
 *   module had no publication of that name.
 */
internal fun Project.addPublication(kind: ModuleKind) {
    val publishing = extensions.getByType(MavenPublishBaseExtension::class.java)
    val detect = {
        publishing.configureBasedOnAppliedPlugins(JavadocJar.Dokka(API_REFERENCE_TASK), SourcesJar.Sources())
    }
    // Also true after the script's call of `configure`; the detection then does nothing.
    val taken = PUBLICATION in extensions.getByType(PublishingExtension::class.java).publications.names
    try {
        when (kind) {
            ModuleKind.LIBRARY, ModuleKind.GRADLE_PLUGIN -> detect()
            // Stated: the detection takes a catalog with Kotlin for a library. A form is chosen once, so where the
            // script has chosen one the detection leaves it as it is.
            ModuleKind.VERSION_CATALOG -> if (taken) detect() else publishing.configure(VersionCatalog())
        }
    } catch (failure: InvalidUserDataException) {
        if (!taken) throw failure
        throw InvalidUserDataException(takenPublication(kind), failure)
    }
}
```

- **The library's branch is today's code** (`M/Publication.kt:76-92`), and so is its message. `takenPublication(kind)`
  gives: "io.github.spartanlaboratories.build.publishing creates the `${kind.noun}`'s publication
  '`${kind.publication}`', and the module already has one of that name. Remove that one." and, for a library only,
  " To choose the jars the library publishes, call
  `mavenPublishing { configure(KotlinJvm(javadocJar, sourcesJar)) }`." The library's text comes out as it is today,
  which `PublicationComponentTest` and `RefusalsGatingTest` hold.
- **Why a catalog's form is stated:** the detection asks for `org.jetbrains.kotlin.jvm` before it asks for
  `version-catalog`, so a catalog with Kotlin for its tests would be published as a library with an empty jar.
- **A form is chosen once.** `configure(…)` fixes the module's form, and a second call fails with an
  `IllegalStateException`. A script that has chosen its jars keeps them in every kind: `configure(KotlinJvm(…))` in a
  library, `configure(GradlePlugin(…))` in a plugin module, `configure(VersionCatalog())` in a catalog.
- **A plugin module's `pluginMaven` may be customised by the script** as Gradle documents it,
  `create<MavenPublication>("pluginMaven") { … }`: Gradle's own action then finds it and uses it.
- **`mavenPublishing { coordinates(…) }`** gives the group id and the artifact id to the main publication only; a marker
  keeps the ones Gradle derives from the plugin's id. The version goes to every publication.
- **The order inside `afterEvaluate`:** the refusals ([5.8](#58-what-is-refused)) come first and stop everything after
  them; then this function; then, in the second round, the source links, the organization and the markers' defaults
  ([5.4](#54-the-pom-of-a-plugin-marker)).

  ```kotlin
  target.afterEvaluate { project ->
      val kind = project.requireSupportedModule()
      project.addPublication(kind)
      project.afterEvaluate {
          it.linkSources(repository)
          it.nameOrganization(pom.organization)
          it.describeMarkers(pom)
      }
  }
  ```

- **Limits.** A publication that a plugin module's script makes in an `afterEvaluate` of its own comes too late for the
  refusal of [5.8](#58-what-is-refused); it fails with the Maven publish plugin's "Cannot add task 'dokkaJavadocJar' as
  a task with that name already exists." A catalog whose script calls `configure(KotlinJvm(…))` publishes what that call
  says, which is a library's form, and gets no check of a jar: the plugin does not look into a form the script has
  chosen.

**Not:**

- The detection for all kinds: it publishes a catalog with Kotlin as a library.
- A stated form for all kinds: a form is chosen once, so a script's own choice of jars would fail.
- Publications made by this plugin itself: they would repeat what Gradle and the Maven publish plugin do, and lose the
  jars the latter adds.

### 5.4 The POM of a plugin marker

Gradle's `java-gradle-plugin` lays a declaration's `displayName` and `description` on the marker's POM as conventions,
in an `afterEvaluate` action of its own, and a `null` clears the convention that stood there. So the framework's
defaults are laid after that action, once for each field:

```kotlin
/**
 * Gives the POM of each plugin marker a name and a description where the plugin's declaration states none. Each field
 * stands for itself: a value the script sets on the POM wins; else the declaration's string, a blank one counting as
 * none; else the setting `pom.name` or `pom.description`. It is for a module whose script has run, and does nothing in
 * a module without the block `gradlePlugin`. It reads no setting itself.
 *
 * @param settings the block `pom`.
 */
internal fun Project.describeMarkers(settings: PomSettings) {
    val development = extensions.findByType(GradlePluginDevelopmentExtension::class.java) ?: return
    val description = requiredDescription(settings)
    development.plugins.configureEach { declaration ->
        mavenPublications.matching { it.name == "${declaration.name}$MARKER_SUFFIX" }.configureEach { marker ->
            marker.pom.name.convention(
                providers.provider { declaration.displayName?.takeIf(String::isNotBlank) }.orElse(settings.name),
            )
            marker.pom.description.convention(
                providers.provider { declaration.description?.takeIf(String::isNotBlank) }.orElse(description),
            )
        }
    }
}
```

`requiredDescription(settings)` is a private function that `describe` and this one share:
`required(settings.description, "pom.description", "what the library does, in a sentence")`, with the text as it is
today (`M/Publication.kt:210-211`).

- **What counts, in this order, for each of the two fields:** a value the script sets on the POM (`marker.pom { }`,
  `pom.customize { }`, `mavenPublishing { pom { } }`); the declaration's own string, a blank one counting as none; the
  setting, `pom.name` (the project's name by default) or `pom.description`. With no description anywhere, generating the
  marker's POM fails and names `spartanBuild.pom.description`, as for every POM.
- **Everything else of a marker's POM** (address, licence, developer, SCM, inception year, organization) comes from the
  settings through `describe` and `nameOrganization`, which reach every publication already.
- **Why it is after Gradle's action in either order of the plugins:** an action added inside an `afterEvaluate` action
  runs in a round after every action the scripts and plugins have added, which Gradle documents
  ([`marker-pom-defaults.md`](research/marker-pom-defaults.md), section 3.1). `linkSources` and `nameOrganization` rest
  on the same rule.
- **How a marker and its declaration are paired:** by the documented name, `<declaration name>PluginMarkerMaven`
  ([`marker-pom-defaults.md`](research/marker-pom-defaults.md), section 3.3). Both collections are live, so nothing
  depends on the order.
- **Limits:** a default a script lays on a marker's POM with `.convention(…)` is replaced; a value set for every
  publication wins over each declaration's own strings; a declaration added in a script's own `afterEvaluate` gets no
  marker from Gradle, and so none here.

```mermaid
sequenceDiagram
    participant S as Module's script
    participant P as Publishing plugin
    participant G as java-gradle-plugin
    participant M as Publications

    S->>P: applies the plugin, sets spartanBuild
    S->>G: applies the plugin, declares gradlePlugin { plugins }
    Note over P,G: First round of afterEvaluate, in the order the two plugins were applied
    P->>P: names the kind, refuses or returns it
    P->>M: chooses the form, which adds the jars to pluginMaven
    G->>M: makes pluginMaven and one marker for each declaration
    G->>M: lays each declaration's displayName and description on its marker's POM
    Note over P,M: Second round, after every action of the first
    P->>M: links the sources, names the organization
    P->>M: lays each marker's name and description, field by field
```

**Not:**

- Writing the settings into the declarations: in one of the two orders Gradle has read them already.
- `pom.withXml`: the model stays empty for whatever reads it, and the text would have to be looked for.
- A rule that every declaration states both: the fallback to the settings is what is asked for.

### 5.5 The checks and the API reference by kind

| | library | Gradle plugin | version catalog |
|---|---|---|---|
| Main publication | `maven` | `pluginMaven`, and a marker for each plugin | `maven` |
| `verifyReleasableMetadata`, on `check` and before every publication | version, release tag, snapshot dependencies, `strictPins` | the same, on `pluginMaven`'s metadata; it runs before a marker's publication too | version, release tag, and the entries' versions while the setting is on ([5.6](#56-the-release-metadata-check-of-a-catalog)) |
| `verifyJavaFloor` | on `check` | on `check` | off |
| `verifyNoLoggingBackend` | on `check` by its setting | the same | off |
| `verifyUmbrellaSourcesJar`, `verifyUmbrellaJavadocJar` | on `check` by their setting | the same | off |
| POMs generated on `check` | yes | yes, the markers' too | yes |
| API reference on `check` | yes | yes | no; Dokka's publication is off by default |
| `apiDocs.footer` | needed by the reference | needed by the reference | not needed |
| `repository.url`, `pom.description` | needed by the POM | needed by the POM; a marker's own description may come from its declaration | needed by the POM |

"Off" for a check of the jar is what it is today for a check a setting switches off: the task is not part of `check`,
is skipped when it is run by name, and builds none of its inputs. A catalog without Kotlin has none of the four tasks; a
catalog with Kotlin has them, off.

**When the tasks are registered.** Today the five tasks come with the Kotlin plugin. `verifyReleasableMetadata` is now
registered as soon as the publishing plugin is applied, in every module, because a catalog may have no Kotlin. The four
checks of the jar still come with the Kotlin plugin. A library has the same five tasks from the moment Kotlin is
applied, in either order, and their names, their group and their part in `check` do not change.

```kotlin
// PublishedOutputs.kt
/** What the release-metadata check reads of a module, whatever its kind. Lazy, as every published output is. */
internal interface PublishedMetadata {
    /** The module metadata file of the module's main publication. */
    val moduleMetadata: Provider<RegularFile>

    /** The version of the module's main publication, read when it is asked for. */
    val version: Provider<String>
}

internal interface PublishedOutputs : PublishedMetadata { /* jar, runtimeArtifacts, sources, sourcesJar, javadocJar */ }

/**
 * The published metadata of the main publication of the module's kind. Its providers hold the module's task and
 * publication containers, and never the project.
 *
 * @param tasks the module's tasks.
 * @param providers the factory of the module's providers.
 * @param publications the module's Maven publications, the ones added later included.
 * @param kind the module's kind.
 */
internal class PublicationMetadata(
    tasks: TaskContainer,
    providers: ProviderFactory,
    publications: NamedDomainObjectCollection<MavenPublication>,
    kind: Provider<ModuleKind>,
) : PublishedMetadata {
    override val moduleMetadata: Provider<RegularFile> = kind.flatMap {
        tasks.output(providers, it.metadataTask, GenerateModuleMetadata::class.java) { task -> task.outputFile }
    }

    // Read when the task graph is ready: a script may set the version after the plugins, in an `afterEvaluate` or
    // through the Maven publish plugin's `coordinates(…)`.
    override val version: Provider<String> = kind.map { publications.getByName(it.publication).version }
}

internal fun Project.publishedMetadata(kind: Provider<ModuleKind> = moduleKind()): PublishedMetadata
internal fun Project.kotlinJvmOutputs(metadata: PublishedMetadata = publishedMetadata()): PublishedOutputs

// Checks.kt
internal fun Project.configureChecks(settings: ChecksSettings, floor: Property<Int>) {
    val kind = moduleKind()
    val metadata = publishedMetadata(kind)
    registerMetadataCheck(settings.releaseMetadata, kind, metadata)
    pluginManager.withPlugin(KOTLIN_JVM_PLUGIN) {
        registerJarChecks(settings, floor, kotlinJvmOutputs(metadata), kind.map { it.publishesJar })
    }
}

internal fun Project.registerJarChecks(
    settings: ChecksSettings,
    floor: Property<Int>,
    outputs: PublishedOutputs,
    publishesJar: Provider<Boolean>,
)

// MetadataCheck.kt, a new file
internal fun Project.registerMetadataCheck(
    settings: ReleaseMetadataSettings,
    kind: Provider<ModuleKind>,
    metadata: PublishedMetadata,
) {
    val moduleTasks = tasks   // the container and not the project: the providers below are kept with the task
    val isCatalog = kind.map { it == ModuleKind.VERSION_CATALOG }
    val off = providers.provider { false }
    // The setting is asked in a catalog alone.
    val readsCatalog = isCatalog.flatMap { if (it) settings.failOnCatalogSnapshots else off }
    val noFiles = objects.fileCollection()
    val noPins = providers.provider { emptyMap<String, String>() }
    val check = tasks.register(VERIFY_RELEASABLE_METADATA, VerifyReleasableMetadata::class.java) { task ->
        // group, moduleMetadata, publishedVersion, releaseTag and report as today, from [metadata]
        task.publishesCatalog.set(isCatalog)
        // flatMap and elements: with map, a setting that a value source gives would lose the task that writes the file.
        task.catalog.from(
            readsCatalog.flatMap { reads ->
                if (reads) {
                    moduleTasks.named(VersionCatalogPlugin.GENERATE_CATALOG_FILE_TASKNAME).get().outputs.files.elements
                } else {
                    noFiles.elements
                }
            },
        )
        task.strictPins.set(isCatalog.flatMap { if (it) noPins else settings.strictPins })
    }
    pluginManager.withPlugin(LIFECYCLE_PLUGIN) {
        tasks.named(LifecycleBasePlugin.CHECK_TASK_NAME) { it.dependsOn(check) }
    }
    tasks.withType(AbstractPublishToMaven::class.java).configureEach { it.dependsOn(check) }
}
```

- **The metadata of a plugin module is `pluginMaven`'s.** A marker has no component, so Gradle writes no module metadata
  for it; the check runs before its publication all the same, through `AbstractPublishToMaven`. The task that writes
  `pluginMaven`'s waits on what the jar and the sources jar are built from, and not on the API reference, so the check
  does not bring Dokka to a publication's way ([2.2](#22-what-the-tools-it-carries-do)).
- **The four checks of the jar and the kind.** `registerJarChecks` computes
  `loggingOn = publishesJar.zip(settings.loggingBackend.enabled) { jar, on -> jar && on }` and
  `umbrellaOn = publishesJar.zip(settings.umbrellaJars.modules) { jar, modules -> jar && modules.isNotEmpty() }`, and
  joins `check` with `whenOn(publishesJar, javaFloor)`, `whenOn(loggingOn, logging)` and
  `whenOn(umbrellaOn, sources, javadoc)`. Each of the four tasks gets a first
  `onlyIf("the module publishes a jar") { publishesJar.get() }` before the condition it has today, so a library's skip
  reasons stay as they are.
- **An off check builds nothing it would read.** Gradle builds the inputs of a task that is then skipped, so each input
  is empty while the check is off. The Java floor's four inputs and the logging check's files go through one helper,
  called outside the task's configuration:

  ```kotlin
  // The files, or none while the check is off. `map` hands a file tree over whole, with the root its paths are relative
  // to. Where a value source gives the switch, `map` loses the tasks that build the files, and another input of the
  // task has to keep them.
  private fun Project.filesWhen(on: Provider<Boolean>, files: Any): Provider<FileCollection> {
      val all = objects.fileCollection().from(files)
      val none = objects.fileCollection()
      return on.map { if (it) all else none }
  }
  ```

  It takes one `files: Any` and no `vararg`, since detekt's `SpreadOperator` is on. The logging check's coordinates and
  the umbrella checks' archive stay the `flatMap`s they are today. The umbrella's source files come from
  `on.zip(settings.modules) { active, modules -> … }`: no tree while `active` is false, else today's
  (`M/Checks.kt:173-174`).
- **A switch that a value source gives.** A consumer may take a setting's value from an environment variable, a system
  property or a `ValueSource`. A `map` on such a value loses the tasks that build the files it selects; a `flatMap` to
  the files' `elements`, or to a provider that has the tasks, keeps them
  ([`research/README.md`](research/README.md#tried-beside-the-findings)). So the catalog's file above goes through
  `flatMap` to `elements`, and the logging check keeps its tasks by its coordinates, a `flatMap` over the same
  artifacts, which has to stay one. The module's kind is no such value, so `map` is safe for the Java floor and for the
  API reference.
- **`whenOn` stays as it is** (`M/Checks.kt:184-186`). It is a `map` as well, so `check` leaves out the logging-backend
  check and the umbrella checks where their setting comes from such a value, before this work and after it. That is a
  defect of its own ([follow-ups](#follow-ups)). What this work changes on `check` hangs on the kind alone.
- **The POMs on `check`, for every kind.** The hook in `configurePublication` (`M/Publication.kt:62-64`) goes from
  `withPlugin(KOTLIN_JVM_PLUGIN)` to `withPlugin(LIFECYCLE_PLUGIN)`; what it adds stays, every task of the type
  `GenerateMavenPom`, so the markers' POMs are generated too.
- **The API reference by kind,** in `configureApiDocs` (`M/ApiDocs.kt`):

  ```kotlin
  val publishesJar = moduleKind().map { it.publishesJar }   // before line 40
  // line 40 becomes
  dokka.dokkaPublications.configureEach {
      it.failOnWarning.convention(true)
      // A kind without a jar has no javadoc jar, so its reference is off unless the script turns it on.
      it.enabled.convention(publishesJar)
  }
  // line 59 becomes, still in the hook of the Kotlin plugin
  tasks.named("check") { check ->
      check.dependsOn(publishesJar.map { if (it) listOf(API_REFERENCE_TASK) else emptyList() })
  }
  ```

  Without the second line `./gradlew dokkaGeneratePublicationHtml`, which the README gives for a whole build
  (`README.md:111`, `:162`, `:437`, `:555`), would fail in a catalog for want of a footer. With it the task is skipped
  there, "publication must be enabled", and `requireFooter` is not reached; `enabled = true` in a script still wins. A
  library and a plugin module see no change, since `true` is Dokka's own default. Dokka's language version and API
  version stay in the Kotlin hook.
- **Where the functions stand.** detekt allows 11 functions in a file, private ones counted. `Checks.kt` ends at ten,
  `filesWhen` among them, so the registration of the metadata check is a file of its own, `MetadataCheck.kt`.
  `Publication.kt` ends at ten too, with `describeMarkers`, `requiredDescription` and `takenPublication`.

**Not:**

- The checks registered by kind once the script has run: a script could not name the tasks in its own text, which it
  can today.
- All five tasks in every module: a catalog would list four checks that can never run.

### 5.6 The release-metadata check of a catalog

What `verifyReleasableMetadata` holds a catalog to: the component's version in its module metadata is the published one;
the release tag, where one is given, is one of the three accepted forms; and at a release version no entry of the
catalog asks for a version that ends in `-SNAPSHOT`, unless the setting of [5.7](#57-the-setting) is off.

**What is read.** The published file itself, `libs.versions.toml` as Gradle writes it (the output of the task
`VersionCatalogPlugin.GENERATE_CATALOG_FILE_TASKNAME`, `generateCatalogAsToml`), since that is what a consumer receives.
A `-SNAPSHOT` version counts wherever Gradle would take it for a version to ask for: in `[versions]`, `[libraries]` and
`[plugins]`, as a plain string or as the `require`, `strictly` or `prefer` of a rich version. It does not count in
`reject`, where it is a version not to take. A plain string of the form `1.0-SNAPSHOT!!` or
`[1.0,2.0[!!1.5-SNAPSHOT` is split at `!!`, as Gradle splits it. A bundle names no version. An entry that takes its
version by `version.ref` is not followed: the version itself is a finding under `[versions]`, once.

**The reader.** Two Gradle-free files beside `ReleasableMetadataScan.kt`: `CatalogReader.kt`
([6.8](#68-mcatalogreaderkt-new)) and `ReleasableCatalogScan.kt`:

```kotlin
/**
 * What a scan of a version catalog found. Immutable.
 *
 * @property findings one line for each entry that asks for a snapshot at a release version; empty when none does.
 * @property versions how many versions the scan read.
 */
internal data class CatalogScan(val findings: List<String>, val versions: Int)

/** The scan of a published version catalog. It touches no Gradle type and keeps no state between calls. */
internal object ReleasableCatalogScan {
    /**
     * Reads a catalog's file and reports, at a release version, each version that ends in `-SNAPSHOT`.
     *
     * @param file the catalog's published file.
     * @param publishedVersion the version the catalog is published at.
     * @return the scan; or a failure when [file] cannot be read or has a line of a form [CatalogReader] does not know.
     */
    fun scan(file: File, publishedVersion: String): Result<CatalogScan> = runCatching {
        val versions = CatalogReader.read(file.readText()).getOrThrow()
        val snapshots = versions.filter { !isSnapshot(publishedVersion) && isSnapshot(it.version) }
        CatalogScan(
            findings = snapshots.map {
                "[${it.table}] ${it.alias} asks for ${it.version}, a snapshot, for the release $publishedVersion"
            },
            versions = versions.size,
        )
    }

    private fun isSnapshot(version: String): Boolean = version.endsWith(ReleasableMetadataScan.SNAPSHOT_SUFFIX)
}
```

A finding reads, for example, "[libraries] lib-lit asks for 1.0-SNAPSHOT, a snapshot, for the release 1.0". It names no
file, since a catalog has one. `SNAPSHOT_SUFFIX` is the constant of `ReleasableMetadataScan`
(`M/ReleasableMetadataScan.kt:31`), which becomes `internal`. The literal in the upload guard
(`M/Publication.kt:165`) stays.

**The task** (`M/VerifyReleasableMetadata.kt`) gets two inputs:

```kotlin
/** Whether the module is a version catalog, whose module metadata has no library variant. */
@get:Input
abstract val publishesCatalog: Property<Boolean>

/** The catalog's published file; empty when the module is no catalog, and while its versions are not checked. */
@get:InputFiles
@get:PathSensitive(PathSensitivity.NAME_ONLY)
abstract val catalog: ConfigurableFileCollection
```

and its action is divided, so that it stays within detekt's limits and a library's path reads as it does today:

```kotlin
@TaskAction
fun verify() {
    val reportFile = report.get().asFile
    clearReport(reportFile)
    val version = publishedVersion.get()
    val scans = scanMetadata(version)
    val line = if (publishesCatalog.get()) checkCatalog(version, scans) else checkVariants(version, scans)
    writeReport(reportFile, line)
    logger.debug("spartanBuild: {} wrote {}", path, reportName(reportFile))
    logger.info("spartanBuild: {} passed: {}", path, line)
}

private fun metadataFiles(): List<File>                                         // line 77 of today
private fun scanMetadata(version: String): List<MetadataScan>                   // lines 75, 76 and 79 of today
private fun checkVariants(version: String, scans: List<MetadataScan>): String   // lines 80-90 of today, same texts
private fun checkCatalog(version: String, scans: List<MetadataScan>): String {
    val catalogs = catalog.files.map { ReleasableCatalogScan.scan(it, version).orUnreadable(path, it, UNREAD_HINT) }
    val versions = catalogs.sumOf { it.versions }
    logger.debug("spartanBuild: {} scanned {}", path, counted(versions, "catalog version"))
    val snapshots = catalogs.flatMap { it.findings }
    val findings = scans.flatMap { it.findings } +
        listOfNotNull("no module metadata to check".takeIf { scans.isEmpty() }) + snapshots
    if (findings.isNotEmpty()) {
        throw verificationFailure(
            "$path: the version catalog is not fit to publish at $version:",
            findings,
            SNAPSHOT_HINT.takeIf { snapshots.isNotEmpty() },
        )
    }
    val files = "${counted(scans.size, "metadata file")} checked at $version"
    return if (catalogs.isEmpty()) files else "${counted(versions, "catalog version")} and $files"
}
```

- **A library's path is unchanged:** the finding "no library variant to check in the module metadata: […]", the heading
  "the module metadata is not fit to publish at …" and the report line "1 library variant in 1 metadata file checked at
  1.0.0" stay letter for letter; `VerifyReleasableMetadataComponentTest` holds them. The first of these names the files,
  which a `MetadataScan` does not hold, so `scanMetadata` and `checkVariants` both take them from `metadataFiles()`. The
  rule on library variants asks nothing of a catalog, whose metadata has one variant of the category `platform` and no
  dependencies.
- **`scan(…)` of `ReleasableMetadataScan` is unchanged,** and also runs on a catalog's metadata: the version, the tag.
  The registration gives it no pins for a catalog ([5.5](#55-the-checks-and-the-api-reference-by-kind)).
- **The report of a catalog:** "12 catalog versions and 1 metadata file checked at 1.0.0", and with the setting off
  "1 metadata file checked at 1.0.0".
- **Two texts say what the way out is,** and only where it is one, both private constants of the task's file:
  - `SNAPSHOT_HINT`, after a snapshot: "To publish the catalog all the same, set
    spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots to false."
  - `UNREAD_HINT`, after a file the reader refuses: "To publish a catalog this check cannot read, set
    spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots to false."
- **`orUnreadable` takes the hint** ([6.11](#611-mcheckresultskt-changed)).
- **The file is read at every version while the setting is on,** and a snapshot is a finding at a release version only.
  So a form the reader does not know shows in a daily build, not on the day of a release.
- **An empty catalog passes,** with "0 catalog versions and 1 metadata file checked at …": it asks for no snapshot, and
  what a catalog holds is its author's business.

**Not:**

- A search of the file for `-SNAPSHOT`: it misses a snapshot behind an escape and one in the short form
  `1.0-SNAPSHOT!!`, takes an alias that ends so for a version, and lets a new form pass unread
  ([`catalog-version-forms.md`](research/catalog-version-forms.md), sections 3.4 and 5).
- A TOML parser of the plugin's own: a fourth dependency of the published POM, or a parser repackaged into the jar, for
  a file of a handful of line forms.
- Gradle's own parser or the catalog's model: `tomlj` is hidden from a plugin, and the model behind the task is an
  internal class ([`catalog-version-forms.md`](research/catalog-version-forms.md), section 3.5).
- A finding for a library in the catalog that is pinned otherwise than `strictPins` states: a pin says what a library
  depends on, and a catalog depends on nothing.

### 5.7 The setting

`spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots`, on `ReleaseMetadataSettings` in `M/ChecksSettings.kt`:

```kotlin
/**
 * Whether a version catalog is held to its entries' versions: at a release version, the check fails while a version, a
 * library or a plugin of the catalog asks for a `-SNAPSHOT` version. Default: `true`. Off, the catalog's entries are
 * not read. It reaches version catalogs only: a library's release and a Gradle plugin's always fail on a snapshot
 * dependency.
 */
public abstract val failOnCatalogSnapshots: Property<Boolean>
```

- **Its default** is laid in `BuildPublishingPlugin.apply` beside the one at line 58:
  `checks.releaseMetadata.failOnCatalogSnapshots.convention(true)`. A convention, so that a script's value wins, and
  nothing is read while the plugin is applied.
- **`strictPins`** gets one more sentence in its KDoc: "It has no effect on a version catalog."
- **Its form is the one the block beside it has:** a flat `Property<Boolean>` where `true` means that the check runs, as
  `checks.loggingBackend.enabled`. The name follows `failOnWarning` of Dokka and `failOnSnapshotDependencies` of
  gradle-release, and says what it reaches ([`catalog-version-forms.md`](research/catalog-version-forms.md), sections
  4.2 and 6).
- **Tier: Stable Core.** It is a name in a library's script, its default is settled, and every setting of the framework
  is Stable Core. It is an addition, so the release is a feature release. `apiDump` adds one line to
  `build-publishing/api/build-publishing.api`.
- **It differs from the roadmap.** Its sections
  [8](../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability) and
  [10.1](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order), and the issue's Scope, say that no plugin
  id, setting or task name is added. The rule for a catalog is one that an author can have a reason to go against (a
  catalog may name a snapshot on purpose, and the catalog itself resolves nothing), so it needs a place where it is
  turned off. One setting is added; no plugin id and no task name is. The roadmap's text is amended with this work
  ([8.2](#82-the-landed-documents)).

**Not:**

- `allowCatalogSnapshots`: its default would be `false`, the one setting that turns a check on by a negative.
- `failOnSnapshots`: it reads as if it reached a library's dependencies.
- No setting: nothing but another plugin version would then get such a catalog out.

### 5.8 What is refused

`requireSupportedModule()` runs first in the publishing plugin's `afterEvaluate` action, as today, and one refusal stops
everything after it, so a refused module fails with one error. It returns the kind. Each case has a reason of its own,
and the first that holds, in this order, is the one reported:

| | The module | The message |
|---|---|---|
| 1 | applies `org.jetbrains.kotlin.multiplatform` or `java-platform` | head, "it applies `<id>`" |
| 2 | applies `com.gradle.plugin-publish` (which applies `java-gradle-plugin`, so it comes before 4) | its own |
| 3 | applies `version-catalog` and `java-gradle-plugin` | its own |
| 4 | applies `java-gradle-plugin`, and no Kotlin/JVM plugin | head, "it applies java-gradle-plugin without org.jetbrains.kotlin.jvm" |
| 5 | is no catalog, and applies no Kotlin/JVM plugin | head, "it does not apply org.jetbrains.kotlin.jvm" |
| 6 | is a plugin module with `gradlePlugin.automatedPublishing = false` | its own |
| 7 | is a plugin module that declares no plugin | its own |
| 8 | is a plugin module with a precompiled script plugin ([5.2](#52-a-module-with-kotlin-dsl)) | its own |
| 9 | is a plugin module with a publication beside `pluginMaven` and the markers | its own |
| 10 | has a jar, and Dokka's class loader does not see the Kotlin plugin, as today | its own, today's reworded |

The texts are fixed letter for letter, and tests pin them. The **head** is

> io.github.spartanlaboratories.build.publishing publishes a Kotlin/JVM library, a Gradle plugin written in Kotlin and a
> version catalog, and this module is none of them: `<reason>`.

and the others are:

- **Case 2:** "io.github.spartanlaboratories.build.publishing does not publish a module with com.gradle.plugin-publish:
  that plugin sets the publication up in a form of its own, whose javadoc jar is not the API reference. Leave it out of
  this module."
- **Case 3:** "io.github.spartanlaboratories.build.publishing publishes a module as one kind, and this one is two: it
  applies version-catalog and java-gradle-plugin. Put the catalog in a module of its own."
- **Case 6:** "io.github.spartanlaboratories.build.publishing publishes a Gradle plugin through the publications Gradle
  makes for it, and this module has none: gradlePlugin.automatedPublishing is false. Leave it at its default, true."
- **Case 7:** "io.github.spartanlaboratories.build.publishing publishes the plugins a module declares, and this module
  declares none once its script has run. Declare each in gradlePlugin { plugins { } }, or, to publish the module as a
  library, leave out java-gradle-plugin, which kotlin-dsl applies too."
- **Case 8:** "io.github.spartanlaboratories.build.publishing publishes a Gradle plugin that is a class, and this module
  has a precompiled script plugin: src/main/kotlin/conventions.gradle.kts. The API reference, which is published as the
  javadoc jar, fails on the class Gradle generates for such a script. Write the plugin as a class that implements
  Gradle's Plugin and declare it in gradlePlugin { plugins { } }." The script is named by its path from the module's
  directory (`File.pathIn`), or by its file name where it is outside; with several, the first in path order and
  ", and `<n>` more".
- **Case 9:** "io.github.spartanlaboratories.build.publishing publishes a Gradle plugin as Gradle's own publication
  'pluginMaven' and one marker for each plugin, and this module has another publication: '`<name>`'. Remove that one. To
  choose the jars, call `mavenPublishing { configure(GradlePlugin(javadocJar, sourcesJar)) }`."
- **Case 10:** "Dokka cannot see the module's Kotlin plugin, so the module's API reference would be empty. In the root
  build script, name the plugin that brings Kotlin and the plugins of the build framework with `apply false` beside
  Dokka."

The reason for each:

- **1** stays as it is: the multiplatform kind is [#15][i15]'s, `java-platform` the roadmap's `platform-modules`.
- **2:** the Maven publish plugin gives such a module another form, `GradlePublishPlugin`: its set-up is wholly that
  plugin's, and its javadoc jar is the plain `Javadoc()` one, which is no Dokka output (R-1018 (The javadoc jar)). No
  build of the organization applies it. Opening it later is an addition.
- **3:** one module has one main publication, so one of the two kinds would be published and the other left out unsaid.
- **4:** this plugin publishes modules written in Kotlin, and no build of the organization has a plugin module without
  it.
- **6:** without automated publishing the module has no publication, so a release would publish nothing and pass.
- **7:** the release would hold plugins that nobody can apply by id, and a release cannot be undone. Accepting such a
  module later is an addition. A declaration made in an `afterEvaluate` of the script's own comes too late for Gradle
  too, which makes no marker for it.
- **8:** [section 5.2](#52-a-module-with-kotlin-dsl).
- **9:** the Maven publish plugin adds its two jars to every publication that is no marker, by one task each, so a
  second one fails with "Cannot add task 'dokkaJavadocJar' as a task with that name already exists."; and a script's
  `configure(KotlinJvm(…))` puts a second publication, `maven`, at the coordinates of `pluginMaven` without any failure.
  A library's second publication stays allowed, as today.
- **10** is asked for the kinds with a jar alone, since a catalog has no API reference.

A catalog with Kotlin, or with `java-library`, is a catalog: its classes are published nowhere, which the README says.

**The shape of `SupportedModule.kt`:**

```kotlin
/** The kinds of module that also publish, each through a form of its own, and that this plugin does not publish. */
private val UNPUBLISHED_KINDS = listOf("org.jetbrains.kotlin.multiplatform", "java-platform")

/** The id of the plugin that publishes to the Gradle Plugin Portal. */
private const val PLUGIN_PUBLISH = "com.gradle.plugin-publish"

/** The id of the plugin that makes a plugin of each script; `kotlin-dsl` applies it. */
private const val PRECOMPILED_SCRIPTS_PLUGIN = "org.gradle.kotlin.kotlin-dsl.precompiled-script-plugins"

internal fun Project.requireSupportedModule(): ModuleKind {
    val kind = pluginManager.moduleKind()
    refusal(kind)?.let { throw InvalidUserDataException(it) }
    logger.info("spartanBuild: {} publishes a {} through the publication {}", path, kind.noun, kind.publication)
    return kind
}

// The first reason not to publish the module, or null.
private fun Project.refusal(kind: ModuleKind): String?

// Cases 1 to 5: the plugins the module applies.
private fun Project.kindRefusal(kind: ModuleKind): String?

// Cases 6 to 9: what a Gradle plugin module declares. Only for one, since it reads the block `gradlePlugin`.
private fun Project.pluginRefusal(): String?

// The scripts kotlin-dsl makes plugins of, by the pattern its own plugin selects them with.
private fun Project.precompiledScripts(): List<File> {
    if (!pluginManager.hasPlugin(PRECOMPILED_SCRIPTS_PLUGIN)) return emptyList()
    val main = extensions.getByType(JavaPluginExtension::class.java).sourceSets.getByName("main")
    val kotlin = (main as ExtensionAware).extensions.getByName("kotlin") as SourceDirectorySet
    return kotlin.matching { it.include("**/*.gradle.kts") }.files.sorted()
}
```

`refusal` gives `kindRefusal(kind)`; else, for a Gradle plugin module, `pluginRefusal()`; else, for a kind with a jar
whose Kotlin plugin Dokka does not find, the text of case 10. `pluginRefusal` reads
`GradlePluginDevelopmentExtension` (`isAutomatedPublishing`, `plugins`), `precompiledScripts()` and the names of the
module's publications: one that is neither `PLUGIN_PUBLICATION` nor ends in `MARKER_SUFFIX` is case 9. A source set
without the extension `kotlin` would be a programming error, and the cast throws: the function is reached only after
case 4 has passed.

**Not:**

- The form of `com.gradle.plugin-publish` published too: a third set of publications, none of whose conventions are this
  plugin's, for no build that has it.
- One text for all cases: the way out differs from one to the next.

### 5.9 Settings a kind has no use for

`strictPins`, `loggingBackend`, `umbrellaJars`, `apiDocs` and `spartanBuild.javaFloor` have no effect in a catalog, and
`failOnCatalogSnapshots` has none in a library or a plugin module. Each is accepted there and documented, with no error
and no warning: a convention plugin of a consumer's own may set them for all of its modules. In a plugin module every
setting but `failOnCatalogSnapshots` works as in a library.

### 5.10 Failures, mutability and concurrency

- **Failures,** by the kind the code has today: a refused module and an invalid setting throw
  `InvalidUserDataException`; a finding of a check is a `VerificationException`; a file that cannot be read, or that the
  reader does not know, is a `GradleException` that names the task and the file. The reader and the scan return `Result`
  (R-29 (Error handling)), and the task unwraps it at the edge.
- **Mutability:** `CatalogVersion`, `CatalogScan` and `ModuleKind` are immutable. `CatalogReader` and
  `ReleasableCatalogScan` keep no state between calls.
- **Threads:** they run on the thread of the task that calls them. Settings are set on the thread that evaluates the
  script and read there or later, through providers.
- **What a provider holds:** the `PluginManager` and the task and publication containers, never the project, so that the
  configuration cache and isolated projects stay on. Nothing reads a setting, the version or the kind while the plugin
  is applied.

### 5.11 Seams, openness and stability

| Seam | Tier or state | Evolves by |
|---|---|---|
| A Gradle plugin module and a version catalog as kinds the plugin publishes | Stable Core, as an addition: a build that failed publishes | a later kind is another addition |
| `checks.releaseMetadata.failOnCatalogSnapshots` and its default | Stable Core | the default does not change inside `1.x` |
| The publications `pluginMaven` and `<name>PluginMarkerMaven` | Gradle's own names, not this plugin's | Gradle |
| The fallback of a marker's name and description | Stable Core, with the settings `pom.name` and `pom.description` it is a default of | as those settings |
| `ModuleKind`, `PublishedMetadata`, `PublicationMetadata`, `CatalogReader`, `ReleasableCatalogScan` | internal, no tier | [#15][i15] extends the first in this module |
| The texts of failures, and which check applies to a kind | no part of the surface (`README.md:154-175`, "How releases are versioned") | any release |

No `@SupportedExtension` and no experimental marker is needed.

## 6. File-by-file changes

[Section 5](#5-design) holds the code; this section says what each file gains, changes and loses. Every public or
`internal` type, function and property gets KDoc (R-11 (Documentation levels)), with `@param`, `@return` and `@throws`
where they apply, and without a word on how a decision was made. Log lines are [section 7](#7-logging-events)'s.

KDoc that says "library" of a library's own thing stays: `VerifyJavaFloor.kt`, `VerifyNoLoggingBackend.kt`, their
scans, `LoggingBackendSettings`, the licence, developer and organization blocks of `PomSettings.kt`,
`GitHubRepository.kt`. The descriptions of the four tasks of the jar stay too.

### 6.1 `M/ModuleKind.kt`, new

The file of [5.1](#51-the-kinds-of-module): three constants, `enum class ModuleKind` and the two `moduleKind()`
functions. Nothing fails, nothing is logged, nothing is mutable. It uses `PUBLICATION` and `PLUGIN_PUBLICATION` of
`Publication.kt`.

### 6.2 `M/SupportedModule.kt`, changed

- **Goes:** `OTHER_KINDS` (`:12-14`).
- **Stays:** `KOTLIN_JVM_PLUGIN` (`:9-10`), its KDoc now "The id of Kotlin's plugin for a JVM module, which a library
  and a Gradle plugin apply."; `findsKotlinPlugin` (`:44-53`).
- **Changed:** `requireSupportedModule` (`:16-42`) returns the kind. Its KDoc says that it checks that the module is of
  a kind the plugin publishes, is for a module whose script has run, returns that kind, and throws
  `InvalidUserDataException` with the first reason of [5.8](#58-what-is-refused).

The constants and the signatures are in [5.8](#58-what-is-refused), "The shape of `SupportedModule.kt`".

### 6.3 `M/Publication.kt`, changed

- **Constants** beside `PUBLICATION` (`:26-27`): its KDoc becomes "The name of a library's and of a catalog's
  publication."; new `PLUGIN_PUBLICATION`, "The name Gradle gives the publication of a plugin module itself.", and
  `MARKER_SUFFIX`, "What the name of a plugin marker's publication ends in, after the declaration's name."
- **The hook** of `:62-64` moves to `LIFECYCLE_PLUGIN` ([5.5](#55-the-checks-and-the-api-reference-by-kind)).
- **`addPublication(kind)`** of [5.3](#53-the-publications) replaces `:67-92`.
- **New:** `private fun takenPublication(kind: ModuleKind): String`, `internal fun Project.describeMarkers` of
  [5.4](#54-the-pom-of-a-plugin-marker), and
  `private fun Project.requiredDescription(settings: PomSettings): Provider<String>`, which `:210-211` calls too.
- **KDoc of `configurePublication`** (`:33-46`) says "the module" where it says "the library" of what every kind gets.
- **Unchanged:** the upload guard (`:95-185`).

A publication already named `maven` throws `InvalidUserDataException` with the text of
[5.3](#53-the-publications); a missing description fails a marker's POM task with the text of `required`.

### 6.4 `M/PublishedOutputs.kt`, changed

- **New:** `PublishedMetadata`, `PublicationMetadata` and `publishedMetadata(…)`.
- `PublishedOutputs` extends `PublishedMetadata` and loses its own `moduleMetadata` and `version` (`:34-38`); their KDoc
  moves to the new interface and speaks of the module's main publication.
- `KotlinJvmOutputs` takes `metadata: PublishedMetadata` in place of `publications`, and loses `MODULE_METADATA_TASK`.
  Its private `output` (`:79-85`) becomes a function of the file, which `PublicationMetadata` uses too:

```kotlin
internal class KotlinJvmOutputs(
    tasks: TaskContainer,
    providers: ProviderFactory,
    metadata: PublishedMetadata,
    override val runtimeArtifacts: ArtifactCollection,
    override val sources: FileCollection,
) : PublishedOutputs {
    override val moduleMetadata: Provider<RegularFile> = metadata.moduleMetadata
    override val version: Provider<String> = metadata.version
    // jar, sourcesJar and javadocJar as today, through the function below
}

// The task is looked up by name when the provider is asked, so that a task the script's end creates is found.
private fun <T : Task> TaskContainer.output(
    providers: ProviderFactory,
    name: String,
    type: Class<T>,
    file: (T) -> Provider<RegularFile>,
): Provider<RegularFile> =
    providers.provider { if (name in names) named(name, type) else null }.flatMap { it.flatMap(file) }

/**
 * The published metadata of the module's main publication.
 *
 * @param kind the module's kind.
 * @return the metadata.
 */
internal fun Project.publishedMetadata(kind: Provider<ModuleKind> = moduleKind()): PublishedMetadata =
    PublicationMetadata(tasks, providers, mavenPublications, kind)
```

`kotlinJvmOutputs(metadata = publishedMetadata())` hands `metadata` on; its KDoc gains the `@param`. Nothing fails
here: a missing task leaves the file's provider empty, which the check reports.

### 6.5 `M/MetadataCheck.kt`, new

`registerMetadataCheck` of [5.5](#55-the-checks-and-the-api-reference-by-kind). The task's group is `verification`, its
report is `reports/releasable-metadata/verifyReleasableMetadata.txt` under the build directory, as
`M/Checks.kt:129` has it, and its description is "Checks that the module's metadata, and the versions of a version
catalog, are fit to publish." Its KDoc says that it registers the check in a module of any kind, joins it to `check` and
runs it before every publication, and that it reads no setting. Nothing fails at registration.

### 6.6 `M/Checks.kt`, changed

- `configureChecks` (`:36-45`) as in [5.5](#55-the-checks-and-the-api-reference-by-kind). Its KDoc says that the
  release-metadata check comes in every module, and the four checks of the jar once the Kotlin plugin is applied.
- `registerChecks` (`:47-79`) becomes `registerJarChecks`, with the new parameter `publishesJar`.
- `CHECKS` (`:83-84`) goes from 5 to 4 and its KDoc names the checks of the jar.
- `registerReleasableMetadata` (`:118-130`) moves out.
- New `filesWhen`. The inputs of the four go through it and `publishesJar`:

| Task | Inputs | `onlyIf`, in order |
|---|---|---|
| `verifyJavaFloor` | `jars`, `moduleMetadata`, `runtimeClasspath`, `sources`, each `from(filesWhen(publishesJar, …))` | the jar |
| `verifyNoLoggingBackend` | `files.from(filesWhen(on, outputs.runtimeArtifacts.artifactFiles))`; `coordinates` as today, `on` being `loggingOn` | the jar, then the setting |
| `verifyUmbrellaSourcesJar`, `verifyUmbrellaJavadocJar` | `archive` as today, `on` being `umbrellaOn`; `sourceFiles` by `on.zip(settings.modules)` | the jar, then the setting |

`registerJavaFloor` and the three other registration functions of the four each take `publishesJar` and add the first
`onlyIf` themselves, the umbrella ones before they call `umbrellaInputs`, whose parameters do not change. No function
has more than five parameters.

### 6.7 `M/ApiDocs.kt`, changed

Lines 40 and 59 as in [5.5](#55-the-checks-and-the-api-reference-by-kind), with `publishesJar` declared before line 40.
The KDoc (`:21-33`) says that a kind without a jar has its reference off by default and out of `check`, and that a
script's own `enabled` wins.

### 6.8 `M/CatalogReader.kt`, new

The reader of [`catalog-version-forms.md`](research/catalog-version-forms.md), section 6, with one change: an empty
version is dropped, by `filter(String::isNotEmpty)` before `distinct()`, since Gradle writes `version = ""` for an entry
that has none.

```kotlin
/**
 * A version a catalog's entry asks for. Immutable.
 *
 * @property table the table the entry stands in: `versions`, `libraries` or `plugins`.
 * @property alias the entry's alias.
 * @property version the version asked for, never empty.
 */
internal data class CatalogVersion(val table: String, val alias: String, val version: String)

internal object CatalogReader {
    // A string as Gradle writes it, unescaped. One that TOML would read differently from its text does not match.
    private const val TEXT = """"[^"\\\u0000-\u001F\u007F]*""""
    private const val LIST = """\[$TEXT(?:, $TEXT)*]"""
    private const val PART = """(?:(?:strictly|prefer|require) = $TEXT|reject = $LIST|rejectAll = true)"""
    private const val VERSION = """(?<version>$TEXT|\{ $PART(?:, $PART)* })"""
    private const val ALIAS = """(?<alias>[A-Za-z0-9-]+)"""
    private const val TAIL = """(?:version\.ref = $TEXT|version = $VERSION) }"""
    private const val METADATA = "metadata"

    private val LINES = mapOf(
        METADATA to Regex("""format\.version = "1\.1""""),
        "versions" to Regex("""$ALIAS = $VERSION"""),
        "libraries" to Regex("""$ALIAS = \{group = $TEXT, name = $TEXT, $TAIL"""),
        "bundles" to Regex("""[A-Za-z0-9-]+ = \[(?:$TEXT(?:, $TEXT)*)?]"""),
        "plugins" to Regex("""$ALIAS = \{id = $TEXT, $TAIL"""),
    )
    private val REJECTED = Regex("""reject = $LIST""")
    private val QUOTED = Regex(""""([^"]*)"""")

    fun read(text: String): Result<List<CatalogVersion>> = runCatching {
        var table: String? = null
        var formatSeen = false
        val versions = text.split('\n').flatMapIndexed { index, line ->
            fun unknown(): Nothing = throw IllegalArgumentException("line ${index + 1}: unknown form: $line")
            when {
                line.isEmpty() || line.startsWith("#") -> emptyList()
                line.startsWith("[") -> {
                    table = LINES.keys.firstOrNull { line == "[$it]" } ?: unknown()
                    emptyList()
                }
                else -> {
                    val name = table ?: unknown()
                    val match = LINES.getValue(name).matchEntire(line) ?: unknown()
                    if (name == METADATA) formatSeen = true
                    if (name == METADATA || name == "bundles") emptyList() else versionsOf(name, match)
                }
            }
        }
        require(formatSeen) { "no format.version under [metadata]" }
        versions
    }

    private fun versionsOf(table: String, match: MatchResult): List<CatalogVersion> {
        val written = match.groups["version"]?.value ?: return emptyList()
        val alias = requireNotNull(match.groups["alias"]).value
        val asked = QUOTED.findAll(written.replace(REJECTED, "")).map { it.groupValues[1] }
        // A consumer reads a plain string a!!b as strictly a, prefer b; a rich version's parts it takes as written.
        val parts = if (written.startsWith("{")) asked else asked.flatMap { it.split("!!").asSequence() }
        return parts.filter(String::isNotEmpty).distinct().map { CatalogVersion(table, alias, it) }.toList()
    }
}
```

What its KDoc says:

- **The object:** reads the version catalog Gradle writes, the format a consumer's build receives; it touches no Gradle
  type, keeps no state and runs on the caller's thread. It is strict: one whole-line pattern for each table,
  `format.version = "1.1"` required, `\n` line ends, empty lines and `#` lines skipped. Gradle's writer has few forms
  and does not escape strings, so a value with a quotation mark, a backslash or a control character is an unknown form
  too, and none is misread.
- **`read`:** `@param text` the file's content; `@return` the versions, in the file's order; or a failure that names the
  first line of an unknown form as "line N: unknown form: …", or says that no format version is there.

Each regular expression carries `//language=RegExp` and the comment R-11 (Documentation levels) asks of one. Expected
failures travel in the `Result`; `unknown()` throws only inside its `runCatching`.

### 6.9 `M/ReleasableCatalogScan.kt`, new

`CatalogScan` and `ReleasableCatalogScan` of [5.6](#56-the-release-metadata-check-of-a-catalog). A file that cannot be
read and an unknown form are a failed `Result`; the task unwraps it.

### 6.10 `M/ReleasableMetadataScan.kt`, changed

`SNAPSHOT_SUFFIX` (`:31`) becomes `internal`, with the KDoc "What a version that is a snapshot ends in."

### 6.11 `M/CheckResults.kt`, changed

`orUnreadable` (`:36-45`) takes the hint. Its four other calls do not change.

```kotlin
/**
 * The value of a scan of a file that a task reads.
 *
 * @param path the task's path, which the failure names.
 * @param file the file the scan read.
 * @param hint a last line that says what to do about a file the scan cannot read; none by default.
 * @return the value.
 * @throws GradleException naming the task and the file, with the scan's exception as its cause, when the scan failed.
 */
internal fun <T> Result<T>.orUnreadable(path: String, file: File, hint: String? = null): T
```

The hint goes on a line of its own, after the message as it is today.

### 6.12 `M/VerifyReleasableMetadata.kt`, changed

The two inputs, the divided action and the two hints of [5.6](#56-the-release-metadata-check-of-a-catalog). The class's
KDoc (`:26-37`) gains what a catalog is held to and says "the module's" for "the library's"; that of `verify`
(`:63-69`) names the findings of a catalog, and `@throws GradleException` covers a catalog's file that cannot be read.

### 6.13 `M/ChecksSettings.kt`, changed

- `failOnCatalogSnapshots` in `ReleaseMetadataSettings` (`:98-120`), with the KDoc of [5.7](#57-the-setting). The
  class's KDoc becomes: "The settings of the release-metadata check, which fails when a module's published metadata is
  not fit to publish: …" with today's list, and "for a version catalog, when a release names a snapshot in an entry".
- The sentence added to `strictPins`.
- The KDoc of `ChecksSettings` (`:16-20`) says that a version catalog has the release-metadata check alone.

### 6.14 `M/BuildPublishingPlugin.kt`, changed

- The KDoc (`:18-41`) names the three kinds and what each gets, and the refusal of every other module.
- The convention of [5.7](#57-the-setting) beside line 58.
- The `afterEvaluate` action (`:65-74`) as in [5.3](#53-the-publications). Its comment keeps its two reasons.
- KDoc of `APPLIED_PLUGINS` (`:79`): "The ids of the plugins a module gets from this one."

### 6.15 `M/PomSettings.kt`, changed, KDoc alone

- The class (`:18-25`): "The settings of the POM a module is published with. They apply to every Maven publication of
  the module, the markers of its Gradle plugins included."
- `name` and `description` (`:31-38`): each says that a plugin marker takes it where the plugin's declaration gives
  none.
- `customize` (`:86-98`): it reaches the markers, and wins over a declaration.

### 6.16 `M/ApiDocsSettings.kt` and `M/RepositorySettings.kt`, changed, KDoc alone

Lines 14 and 13 say "a module's". The former also says that a version catalog has no API reference.

### 6.17 `build-publishing/api/build-publishing.api`, changed

By `./gradlew :build-publishing:apiDump`, one line in `ReleaseMetadataSettings` (lines 50-52 today):

```text
public abstract fun getFailOnCatalogSnapshots ()Lorg/gradle/api/provider/Property;
```

### 6.18 `build-publishing/build.gradle.kts`, changed

The comment of line 8 and the POM's description (lines 28-29), as [8.1](#81-the-documents-that-move) has them. No
dependency changes.

### 6.19 Tests of `build-publishing`

The classes and support files of [section 9](#9-test-plan).

### 6.20 Tests of `acceptance-tests`

The classes of [9.5](#95-end-to-end). No other module's source changes; `build-logic`, `build-catalog`,
`test-harness`, `settings.gradle.kts`, `gradle/libs.versions.toml` and the CI workflow do not either.

### 6.21 Repository files

`gradle.properties:6`, `version=1.0.1` to `version=1.1.0` (`markersVersion=1.0.0` stays); `README.md`,
`CHANGELOG.md`, `website/index.html:91`, and `CONTRIBUTING.md:29` where the measured time changes:
[section 8](#8-documentation-impact).

## 7. Logging events

Gradle's own logger, at `info` for what the plugin did and `debug` for detail, as the module has it
(R-30 (Logging)). No value of a setting that may hold a secret, and no path of the machine.

| Where | Level | Event |
|---|---|---|
| `MetadataCheck.kt`, once registered | info | "spartanBuild: {} joins check and runs before every publication in {}" (`verifyReleasableMetadata`, the project's path) |
| `Checks.kt`, in place of the lines at 66, 71-76 and 78 | info | "spartanBuild: registered {} checks of the published jar in {}; {} joins check, and the others join it by their settings" (the constant 4, the path, `verifyJavaFloor`) |
| `SupportedModule.kt`, once the module is accepted | info | "spartanBuild: {} publishes a {} through the publication {}" (the path, the kind's `noun`, its `publication`) |
| `VerifyReleasableMetadata.kt`, for a catalog | debug | "spartanBuild: {} scanned {}" for the versions of a catalog, beside the lines the task has today |

`BuildPublishingPlugin.kt:75` stays. No test pins the plugin's log lines, and none is part of the surface.

## 8. Documentation impact

- **Level 1, KDoc and line comments:** the API contracts of every changed declaration; the file format and its quirks
  on `CatalogReader`; the plugin's lifecycle overview on `BuildPublishingPlugin`; the comments of the regular
  expressions.
- **Level 2, the API reference:** the pages of `ReleaseMetadataSettings`, `PomSettings`, `ChecksSettings`,
  `ApiDocsSettings` and `RepositorySettings`, from that KDoc.
- **Level 3:** the README, the CHANGELOG, the project site, this plan and the landed documents.
- **Level 4:** the boards, not edited here.

### 8.1 The documents that move

The texts below are drafts, to be fitted to each file. Each place is given by its line at the baseline.

**`README.md`**

- **Line 29:** the catalog's coordinate, `build-catalog:1.0.1` to `build-catalog:1.1.0`;
  `ReleaseDocumentsGatingTest` holds it to the version.
- **Lines 315-318,** the opening: "`build-publishing` publishes a module to Maven Central, signed:
  `io.github.spartanlaboratories.build.publishing`. The module is a Kotlin/JVM library, a Gradle plugin written in
  Kotlin, or a Gradle version catalog; the first two go with their sources and their API reference. …", and the rest as
  it is. The library's snippet (lines 320-331) stays the first.
- **Line 333:** the three required values, "and a version catalog needs no footer".
- **Lines 335-351,** the settings table: `pom.name` and `pom.description` (339-340) are the module's, and a plugin
  marker's where its declaration states none; `apiDocs.footer` (347) is required for a library and a Gradle plugin; and
  a new row after line 350: "`checks.releaseMetadata.failOnCatalogSnapshots` | `true` | for a version catalog, whether
  the release-metadata check fails a release with a `-SNAPSHOT` version in an entry; a library's release always fails on
  a snapshot dependency".
- **Lines 373-385,** "What is published", whose first sentence is a library's: "**What is published** of a library is
  its jar, its sources jar, its API reference as the javadoc jar, its POM and Gradle's module metadata, under the
  project's name and Gradle's own `group` and `version`; the next two bullets say it of the other two kinds." The rest,
  on the upload, the release and a `-SNAPSHOT` version, holds for every kind, and says "the module" for "the library".
- **Two new bullets after it,** each with a code block in the form of the bullet at lines 415-431.
  `ReadmeSnippetsEndToEndTest` builds every Kotlin block that names no file as a module of its own, so each block has to
  configure as it stands, and no change to that test is needed.

*A Gradle plugin:*

```kotlin
plugins {
    `java-gradle-plugin`
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
}

group = "io.github.spartanlaboratories"
version = "1.0.0"

gradlePlugin {
    plugins {
        create("sample") {
            id = "io.github.spartanlaboratories.sample"
            implementationClass = "com.example.SamplePlugin"
            displayName = "Sample"
            description = "What the plugin does, in a sentence."
        }
    }
}

spartanBuild {
    // The Kotlin of the Gradle the plugin runs in: 2.4 in Gradle 9.7.
    kotlinLanguageVersion = "2.4"
    repository { url = "https://github.com/SpartanLaboratories/Sample" }
    pom { description = "What the module does, in a sentence." }
    apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
}
```

The text beside it says:

- What is published ([5.3](#53-the-publications)), under Gradle's own names `pluginMaven` and `<name>PluginMarkerMaven`;
  a marker is a POM alone, by which a build finds the module from the plugin's id.
- Where a marker's name and description come from, each for itself, and that a value a script sets on every POM reaches
  the markers too and wins over a declaration ([5.4](#54-the-pom-of-a-plugin-marker)).
- That the plugin's id is the marker's group id, so it has to lie in a namespace that the account at Maven Central owns.
- That the plugin class may be `internal`, since Gradle finds it by its name, and is then not in the API reference,
  while a public one needs KDoc on its `apply` too, or the reference fails.
- That `mavenPublishing { coordinates(…) }` gives the main publication its group id and artifact id, that
  `configure(GradlePlugin(…))` chooses the jars, and that the module has no publication beside Gradle's own.
- On `kotlin-dsl`, in prose and with no code block, since the README's test would build one beside the JVM library
  plugin: a module with it is a Gradle plugin module; with plugins that are classes it is published as it is, with this
  plugin and without the JVM library plugin; its plugin comes from the Gradle Plugin Portal, which the settings script
  names as above (lines 41-43); its Java floor is set as in the bullet on the Kotlin plugin alone; and a precompiled
  script plugin, a `.gradle.kts` file in the main sources, is refused by name.

*A version catalog:*

```kotlin
plugins {
    `version-catalog`
    alias(spartan.plugins.build.publishing)
}

group = "io.github.spartanlaboratories"
version = "1.0.0"

catalog {
    versionCatalog {
        version("sample", project.version.toString())
        library("sample-core", "io.github.spartanlaboratories", "sample-core").versionRef("sample")
    }
}

spartanBuild {
    repository { url = "https://github.com/SpartanLaboratories/Sample" }
    pom { description = "What the catalog holds, in a sentence." }
}
```

and the switch, a block of one line:

```kotlin
spartanBuild { checks { releaseMetadata { failOnCatalogSnapshots = false } } }
```

The text says: what is published, the TOML file, the POM and the module metadata, through the publication `maven`; that
a catalog has no jar, so it needs no footer and has neither the API reference nor the checks of the jar, also where it
has Kotlin for tests of its own, whose classes are published nowhere; what the release-metadata check asks of it, and
the switch, for a catalog that names a snapshot on purpose or holds a line the check cannot read; and that a root script
leaves it out of its aggregate of API references.

- **Lines 386-407,** the checks: what `verifyReleasableMetadata` asks of a catalog (lines 396-397); that a Gradle plugin
  module has the same checks as a library, on the metadata of `pluginMaven`; and that `check` runs the release-metadata
  check alone in a catalog (lines 403-407).
- **Lines 437-443,** the API reference: in a catalog the task is skipped, unless the script sets `enabled = true` on
  Dokka's publication.
- **Lines 454-467,** the library's publication: one sentence that a catalog's has the same name and that a plugin
  module's are Gradle's own, with a link to the bullet.
- **Lines 476-478,** rewritten: "**What the plugin does not publish:** a Kotlin Multiplatform module, a platform, a
  Gradle plugin module without Kotlin, one with `com.gradle.plugin-publish` or with a precompiled script plugin, a
  module that is a Gradle plugin and a version catalog at once, and any other module without the Kotlin JVM plugin. Each
  fails once its script has run, with a message that says what the module is and what to do."
- **Line 571,** the time of the nested-build tests, where the measured time changes; and **lines 584-588,** what the two
  sets of `acceptance-tests` check, which gains "a Gradle plugin and a version catalog that are published, signed and
  taken by a consumer; a module with `kotlin-dsl`". Lines 3, 9, 111, 162, 437 and 555 stay.

**`CHANGELOG.md`:** a section `## [1.1.0] - <the day it lands>` below `## [Unreleased]` and above `## [1.0.1]`, which
stays:

- *Added:* "The publishing plugin publishes two more kinds of module: a Gradle plugin written in Kotlin, with the marker
  of each plugin it declares, and a Gradle version catalog. A marker's POM takes its name and its description from the
  plugin's declaration, and from `spartanBuild.pom` where the declaration gives none. (#78)"
- *Added:* "`spartanBuild.checks.releaseMetadata.failOnCatalogSnapshots`, `true` by default: at a release version,
  `verifyReleasableMetadata` fails a version catalog with a `-SNAPSHOT` version in an entry. `false` turns that rule
  off. It reaches version catalogs only. (#78)"
- *Changed:* "A module the publishing plugin does not publish fails with a message that names the three kinds it
  publishes; a module with `com.gradle.plugin-publish`, with a precompiled script plugin, or of two kinds fails with a
  message of its own. (#78)"

**`website/index.html:91`,** the cell of the publishing plugin: "Publishes a Kotlin/JVM library, a Gradle plugin or a
version catalog to Maven Central, signed; a library and a plugin with their sources and their API reference as the
javadoc jar. It checks what it publishes." No test pins it; lines 7, 11 and 55 stay.

**`build-publishing/build.gradle.kts`:**

- The POM's description, which `PublishedPluginGatingTest` pins and follows: "The publishing plugin of the Spartan
  Laboratories build framework: the signed publication of a Kotlin/JVM library, a Gradle plugin or a version catalog to
  Maven Central, with its POM, its sources and its API reference."
- The comment of line 8: "The publishing plugin: the publication of a library, a Gradle plugin or a version catalog to
  Maven Central, and the API reference, on the base plugin."

**`CONTRIBUTING.md:29`:** only where the measured time changes. Its rules on this module (no JSON library, no new POM
dependency, one class that names a merely reacted-to plugin's types) hold as they are.

### 8.2 The landed documents

**The roadmap,** [`../65-roadmap-after-1-0-0/architecture.md`](../65-roadmap-after-1-0-0/architecture.md): three
passages, amended in place, since they state what this unit adds.

1. **Lines 274-277,** the non-goal on plugin modules and catalogs, its last sentence. Today:
   "A Gradle plugin module without Kotlin stays refused, and one that applies `com.gradle.plugin-publish` is not
   covered: no build of the organization has either (…)." New: "A Gradle plugin module without Kotlin stays refused, and
   so is one that applies `com.gradle.plugin-publish`, each with an error that says why: no build of the organization
   has either (…)." The link to the findings stays as it stands.
2. **Line 881,** section 8. Today: "No plugin id, setting or task name is added." New: "No plugin id and no task name is
   added, and one setting is: `checks.releaseMetadata.failOnCatalogSnapshots`, `true` by default, which turns the rule
   for a catalog's versions off." The tier cell stays.
3. **Line 1011,** section 10.1, the row of 5a. Today: "No plugin id, setting or task name is added". New: "No plugin id
   and no task name is added, and one setting is, which turns that rule off". Its Issue cell says "New" and becomes
   `[#78][i78]`, with the definition
   `[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78` after `[i74]` (line 1253). The
   row of 5b is that unit's to change.

Its other sentences on this unit stay true (lines 343, 450, 841, 934, 966-970, 1064-1066, 1093, 1095, 1109, 1124), and
so does assumption A10 (line 260).

**The framework's design,** [`../1-jvm-build-framework/architecture.md`](../1-jvm-build-framework/architecture.md),
section 6.5: the bullet "**Supported modules at `1.0.0`.**" (lines 563-567) stays true and gets a dated callout below
it, indented by two spaces, in the document's own form, `> **Corrected <date> (#78 as built):** …`: from `1.1.0` the
plugin also publishes a Gradle plugin module written in Kotlin and a version catalog, with a link to this plan. It is
written when the change is built, since it says "as built".

**Every other landed record stays.** No follow-up of an earlier plan is closed by this work.

### 8.3 The version

`1.0.1` to `1.1.0`, a feature release (R-150 (Versioning)): two kinds of module and one setting are added, and nothing a
library publishes today changes. `gradle.properties:6`, the README's coordinate and the CHANGELOG's section move in the
same change, which `ReleaseDocumentsGatingTest` holds. The framework's modules share the version; the markers' line
(`markersVersion`) does not move.

### 8.4 The boards

The state boards under `docs/dashboards/` are brought up to date once the change is built, and the work boards under
`docs/plans/` have an owner of their own; neither is edited here.

## 9. Test plan

Each test stands in one named set (R-12 (Testing — Named Test Sets)). The integration, e2e and nonfunctional sets start
nested builds and are not on `check`.

**Runs.** `./gradlew :build-publishing:check` while the work goes on, and at the end, with `--max-workers=2` where
memory is short: `./gradlew build`; `./gradlew :build-publishing:integrationTest`;
`./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest`, whose samples apply this plugin; and
`./gradlew dokkaGeneratePublicationHtml`. No set of `build-base`, `build-jvm-library`, `markers-core` or `test-harness`
is run on its own: none of them depends on this module, and `./gradlew build` leaves their test tasks up to date
(R-1025 (Run only the tests that exercise the change)).

**The time.** A task that starts nested builds may take 30 minutes (`NESTED_BUILD_TIMEOUT`,
`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt:100`), and the CI job that runs one, 60
(`.github/workflows/ci.yml:81`). The two sets are timed before and after; each new class shares one workspace among its
tests; and where the documented time (`README.md:571`, `CONTRIBUTING.md:29`, "about half an hour") no longer holds, both
places are corrected.

**What the tests cannot show:** that Maven Central accepts the two new kinds ([assumption 5](#3-assumptions)). The first
release of either kind by this plugin shows it.

### 9.1 Deterministic

`T/deterministic/build/publishing/`.

| Class | Locks down |
|---|---|
| `CatalogReaderDeterministicTest`, new | Every line form Gradle's writer has, in each table: a plain version; a rich version with `strictly`, `require`, `prefer`, `reject` and `rejectAll`, alone and together; a library and a plugin with a version of their own, with `version.ref` and with none; a bundle; empty tables; the comment at the head. The short forms `1.0-SNAPSHOT!!` and `[1.0,2.0[!!1.5-SNAPSHOT`, split; a version in `reject`, not returned; an empty version, dropped; one that stands twice in an entry, returned once; the order of the file kept. Each unknown form, a failure with the number of its line: a value with a quotation mark or a backslash, a value with a line break, an unknown table, an unknown key, no `format.version`, another `format.version`. |
| `CheckResultsDeterministicTest`, changed | `orUnreadable` with a hint puts it last, on a line of its own; without one the text is as it was. |

### 9.2 Component

`T/component/build/publishing/`; modules evaluated in memory.

| Class | Locks down |
|---|---|
| `ModuleKindComponentTest`, new | The kind for each set of plugins, in each order, a catalog with Kotlin and a module with no plugin among them; a kind asked for before a plugin is applied is the one after it; and, against the evaluated module, that `metadataTask` names a task of the type `GenerateModuleMetadata`, that `publication` names a publication and that a marker's name ends in `MARKER_SUFFIX`. These hold the names that are Gradle's own. |
| `GradlePluginModuleComponentTest`, new | For the plugins in both orders, the publications `pluginMaven` and one marker for each declaration; `pluginMaven` with the jar, the sources jar and the API reference; a marker's POM for a declaration with both strings, with one, with none and with a blank one, each field on its own; a value the script sets on a marker's POM and one set for every POM, which win; no description anywhere, a failure that names `spartanBuild.pom.description`; the rest of a marker's POM from the settings, with settings set after the plugins and in an `afterEvaluate`; what `check` depends on, the markers' POMs among it; the metadata check before the publication of `pluginMaven` and of a marker, on `pluginMaven`'s metadata; `create<MavenPublication>("pluginMaven") { … }` in the script, accepted; the script's own `configure(GradlePlugin(…))`, kept; the same module beside the JVM library plugin. |
| `VersionCatalogModuleComponentTest`, new | Without Kotlin and with it, the publication `maven` with the TOML file alone; the script's own `configure(VersionCatalog())`, kept; a publication `maven` that the script makes, refused with the text that names a version catalog; the POM's entries from the settings; no footer needed; `check` with the metadata check and the POM and without the API reference; Dokka's publication off, its task skipped with "publication must be enabled", and on again where the script sets `enabled = true`; with Kotlin, the four checks of the jar out of `check`, skipped with "the module publishes a jar" and with no input to build; the metadata check's inputs with the setting on, off and given by a `ValueSource`, where it still depends on `generateCatalogAsToml`; no pin of `strictPins` handed to it. |
| `ReleasableCatalogScanComponentTest`, new, on files in a `@TempDir` | A snapshot in each table, with the finding's text; none at a snapshot version; an alias that ends in `-SNAPSHOT`, no finding; a version behind `version.ref`, one finding; an empty catalog, 0 versions; an unknown line and a missing file, a failed `Result`. |
| `UnsupportedModuleComponentTest`, changed | The helper's text (lines 42-54) is the new head, and it takes a whole message where the refusal has one of its own. The parameterized test (56-63) keeps multiplatform and `java-platform`. The test "a Gradle plugin written in Kotlin is rejected as a Gradle plugin" (65-70) goes. "a rejected module whose publication is refused too has the one error" (72-78) uses `java-platform`. One test is added for each of the cases 2 to 4 and 6 to 9 of [5.8](#58-what-is-refused), with its text letter for letter, in both orders where the case is about plugins; for case 8 one script, several, and one that stands only among the module's test resources, which is accepted; for case 9 also the second publication `configure(KotlinJvm(…))` makes. |
| `ChecksRegistrationComponentTest`, changed | "the five checks come with the Kotlin plugin, in the group verification" (81-89) becomes: the release-metadata check is there with the publishing plugin alone, and the other four come with Kotlin. "a module with no Kotlin plugin has no check" (91-96) becomes: it has the release-metadata check and none of the jar. New: in a library, `publishesCatalog` is `false`, `catalog` is empty, and the catalog's setting is never read, also when the task's inputs are; the logging check still depends on the task that builds its file where a `ValueSource` gives `loggingBackend.enabled` ([5.5](#55-the-checks-and-the-api-reference-by-kind)), with the library of lines 254-259; and the catalog's setting joins those of "registering the checks reads no setting and no version" (230-246). **Every other test of the class keeps its assertions word for word:** they show that a library sees no change. |
| `VerifyReleasableMetadataComponentTest`, changed | The helper that makes the task (57-69) sets `publishesCatalog` to `false`; the library's tests stay as they are. New: a catalog that passes with its report line, with the setting on and with no file; each finding with its heading and the hint; the finding on missing metadata; an unread file with its hint; a second run after a failure leaves no old report. |
| `AppliedPluginsComponentTest` (76-107) and `ChecksSettingsComponentTest` (44-52 and 100-115), changed | The new setting among those that nothing reads while the plugins are applied, and its default, `true`. |

### 9.3 Gating

`T/gating/build/publishing/`.

| Class | Locks down |
|---|---|
| `RefusalsGatingTest`, changed | `com.gradle.plugin-publish` is refused by its name; the KDoc's list gains it. Its other assertions hold as they are. |
| `PluginAppliesGatingTest`, changed | A Gradle plugin module and a version catalog evaluate, each with its publications and its checks. |
| `PublishedPluginGatingTest`, changed | The POM's description (43-52). The three dependencies it pins stay. |

### 9.4 Integration

`T/integration/build/publishing/`; one sample and as few builds as serve for each class.

| Class | Locks down |
|---|---|
| `GradlePluginPublicationIntegrationTest`, new | One build, `check publishAllPublicationsToLocalRepository` at a snapshot version: two modules, one for each order of the plugins, each with two declarations, one with its own strings and one with a description alone. The files of the module and of each marker; the markers' POMs, their dependency on the module among them; pages in the javadoc jar and Kotlin files in the sources jar; the checks run, and the metadata check before the first publication. |
| `VersionCatalogPublicationIntegrationTest`, new | One build, `check dokkaGeneratePublicationHtml publishAllPublicationsToLocalRepository`: a catalog without Kotlin and one with Kotlin and a source file of its own. The TOML file, the POM and the module metadata, and nothing else; the reference skipped in both; no footer in either script. |
| `ReleasableCatalogIntegrationTest`, new | At `1.0.0`, one build, `verifyReleasableMetadata --continue`, which needs no key: a module that passes; one with a snapshot in `[versions]`; one in a library's own version; one in a file the script imports with `from(files(…))`; one with a snapshot and the setting off, which passes; one with a value the reader does not know, which fails and names the setting. |
| `SettingsBlocksIntegrationTest`, changed | The line with `strictPins` in its script gains `failOnCatalogSnapshots = false`. |
| `BuildFeaturesIntegrationTest`, changed | A Gradle plugin module and a catalog without a footer stand beside its two libraries, in the same three builds with isolated projects. The entry is stored with no problem and reused; the catalog's reference is skipped and its metadata check is up to date in the second build. What it asserts of the two libraries stays. |

### 9.5 End to end

`A/e2e/build/acceptance/`; the framework taken from its own publication to a file repository, by alias from the
published catalog; `LibraryReleaseEndToEndTest` is the model.

| Class | Locks down |
|---|---|
| `GradlePluginReleaseEndToEndTest`, new | A snapshot published unsigned; a release published with a key made for the test, with a signature beside every file of the module and of each marker; the entries Maven Central asks of a POM in each marker's; and a consumer's build that applies the plugin by its id from those files, `sample.acceptance.greeting` for example, and runs its task. The id lies under the sample's group, `sample.acceptance`, because the repository a sample build is given answers for that group and its subgroups (`test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt:107`). |
| `VersionCatalogReleaseEndToEndTest`, new | The same for a catalog, whose consumer imports it in its settings and reads an alias; and, at the release version, an entry at a snapshot fails `verifyReleasableMetadata` and passes with the setting off. |
| `KotlinDslModuleEndToEndTest`, new | A module with `` `kotlin-dsl` `` and the publishing plugin, without the JVM library plugin, whose plugin is a class: `check publishAllPublicationsToOwnRepository` passes and leaves the module's files and the marker. And, in a build of its own, a module with a precompiled script: it fails once its script has run, with the text of case 8. |
| `RootScriptsEndToEndTest`, changed | `DOKKA_REFUSAL` (lines 239-241), `KIND_REFUSAL` (243-245) and the KDoc (30-41) take the new texts. Case `m` keeps its other assertion, that no class is missing in a build without Kotlin. |
| `ReadmeSnippetsEndToEndTest`, not changed | It builds the README's new blocks. |

`KotlinDslModuleEndToEndTest` stands here and not in `build-publishing`, because `kotlin-dsl` is on the Gradle Plugin
Portal alone and cannot share the class path a nested build of that module injects. The settings of its sample add
`gradlePluginPortal()` (`SampleProject.settings`, `pluginManagementStatements`); its script sets `javaFloor = 17` with
the matching `jvmTarget` and `options.release`. The samples of the new classes stand in those classes, or in one support
file where two share them; `support/acceptance/LibrarySample.kt` stays.

### 9.6 Nonfunctional

Nothing is added. `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest` builds a library with this plugin and shows
that its configuration did not change.

### 9.7 Test support

`T/support/publishing/`.

| File | Gains |
|---|---|
| `InMemoryLibraries.kt` | An in-memory Gradle plugin module, an in-memory catalog, and `skipReason`, which moves out of `ChecksRegistrationComponentTest` (lines 71-77), since two classes use it. `generatedPom` (lines 74-90) takes the publication's name, `sample` by default, and adds a publication under that default alone: a second one fails in a plugin module. A marker's POM can be generated so, since a marker has no component and resolves nothing. The POM of `pluginMaven` cannot, for the reason the function gives for the library's own; its two fields are read from the publication's model. |
| `LibrarySamples.kt` | The scripts of a plugin module and of a catalog, the latter without a footer. |
| `StubPlugins.kt`, new | Two plugins that stand in, in memory, for two the tests cannot have: `org.gradle.kotlin.kotlin-dsl.precompiled-script-plugins`, which does nothing, and `com.gradle.plugin-publish`, which applies `java-gradle-plugin` as the real one does. |

The stubs' descriptors, `META-INF/gradle-plugins/<id>.properties`, are the first files of
`build-publishing/src/test/resources/`. A nested build does not see them.

## 10. Risks and edge cases

- **Names that are Gradle's own:** `pluginMaven`, `<name>PluginMarkerMaven`, `generateCatalogAsToml`, the component of a
  catalog, the id of the precompiled-scripts plugin. All are documented or public constants but the last.
  `ModuleKindComponentTest` and the e2e classes hold them, so a Gradle that changes one fails them when the wrapper
  moves.
- **A line form a later Gradle adds to a catalog's file** stops the check, at every version. That is meant: nothing
  passes unread. The message names the line and the setting that lets the catalog out meanwhile.
- **A plugin that gives a module its kind once the script has run** (another plugin's `afterEvaluate`) comes too late:
  the kind is asked in this plugin's `afterEvaluate` action, and the module is refused or published by what it was then.
- **A module whose plugin classes are all `internal`** publishes a javadoc jar without a page, as a library with nothing
  public does today.
- **A plugin's id outside the account's namespace:** Maven Central refuses the marker, and with it the whole upload. The
  README says so; the plugin cannot know the account's namespaces.
- **`check` in a plugin module** is as heavy as a library's: it renders the reference, which needs the sources
  documented.
- **Limits detekt sets:** 11 functions in a file, private ones counted; no spread operator; 60 lines and a cyclomatic
  complexity of 14 for a function; 5 parameters for a function and 6 for a constructor; 2 `return`s and 2 `throw`s. The
  placement of [5.5](#55-the-checks-and-the-api-reference-by-kind) keeps to them. No baseline entry is added.
- **An unexplained failure of a nested build,** seen once on one machine and not in continuous integration: detekt's
  base plugin could not be created, because `KotlinBasePlugin` was missing from its class path. The cause is not known.
  A failure with that text is kept with its log, and the run on GitHub decides.
- **The network:** the e2e builds need Maven Central, which may answer 429, and the Gradle Plugin Portal.
- **Machine state:** no test writes to the machine's `~/.m2`, and no key of the machine is in a test's reach
  (`CONTRIBUTING.md:216-218`).

## 11. Version control

The branch is `feat/issue-78-plugin-and-catalog-modules`.

| Unit | Type |
|---|---|
| The plugin's code with its tests, the API dump, the README, the CHANGELOG, the project site's cell and the version, `1.1.0`: `ReleaseDocumentsGatingTest` and the README's test fail them apart. | `feat` |
| This plan, its research, `consequences.md`, `final-implementation.md`, the roadmap's three passages and the callout in the framework's design. | `docs` |

**Kept out:** the boards under `docs/plans/` and `docs/dashboards/`; `hs_err_pid*.log`. **Commit scopes** are those of
`CONTRIBUTING.md:340-344`, and each commit carries the trailer the organization's commit guidelines ask for.

## 12. Interfaces with sibling units

### Expects from

Landed work.

| Unit | What this unit relies on | Pinned to |
|---|---|---|
| The publishing plugin ([#8][i8]) | The order in `apply`; `describe` and `nameOrganization`, which reach every publication; `required(…)`; the upload guard; one error for a refused module, with what a later step needs behind the refusal | `M/BuildPublishingPlugin.kt:46-76`; `M/Publication.kt:208-250`, `:95-185`; `M/RequiredSetting.kt:27-28`; its [`consequences.md`](../1-jvm-build-framework/8-publishing-plugin/consequences.md), lines 155-161 |
| The published-output checks ([#9][i9]) | `PublishedOutputs`; the five tasks and their frozen names; results that can be cached; a release tag that is no input of the configuration cache; metadata that does not wait on the API reference | `M/PublishedOutputs.kt:24-45`; `M/Checks.kt:19-32`, `:128`; `M/VerifyReleasableMetadata.kt:38`; its [`consequences.md`](../1-jvm-build-framework/9-published-output-checks/consequences.md), line 34 |
| The published catalog ([#10][i10]) and the acceptance tests ([#12][i12]) | The four modules' test repositories, the library sample, the README's test | `acceptance-tests/build.gradle.kts:68`; `A/support/acceptance/LibrarySample.kt:41`; `A/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt:45` |
| The base plugin and the JVM library plugin ([#6][i6], [#7][i7]) | `spartanBuild.javaFloor`, `kotlinLanguageVersion` | `build-base/src/main/kotlin/com/spartanlabs/build/SpartanBuildExtension.kt:46`, `:62` |
| The test harness ([#4][i4]) | `SampleProject.settings`, `PluginSource` | `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/SampleProject.kt:173-179`; `PluginSource.kt:10`, `:107` |
| The floor of versioned classes ([#73][i73]) | It holds a plugin's jar too | `M/JavaFloorScan.kt:88-91` |

### Provides to

- **[#79][i79], `self-publication`:** the plugin that publishes this repository's plugin modules and its catalog, once
  `1.1.0` is on Maven Central. Each of its modules states `repository.url`, `pom.description` and, where it has a jar,
  `apiDocs.footer`, its Java floor and its Kotlin versions; a marker without strings of its own takes the module's;
  `build-catalog` has Kotlin for its tests and is a catalog all the same; `failOnCatalogSnapshots` can stay on. This
  repository's own modules are built by the latest release, so a feature reaches them one release late
  (`CONTRIBUTING.md`, "The modules the latest release builds").
- **[#15][i15], `multiplatform-library-plugin`:** the notion of a kind. It adds an entry to `ModuleKind`, a branch in
  `moduleKind()` and a branch in the exhaustive `when` of `addPublication`; takes `org.jetbrains.kotlin.multiplatform`
  out of the refusals; and calls `registerJarChecks(settings, floor, outputs, publishesJar)` with a `PublishedOutputs`
  of its own, and puts the reference on `check`, from its own `withPlugin(…)` hook. The release-metadata check is there
  already, by `ModuleKind.metadataTask`.
- **The organization's release process** ([SpartanLaboratories/.github#36][gh36], landed): what its rehearsal asks for
  (`.github/workflows/library-rehearse.yml:164-200` there, at `886da31`). That is, in every POM, a name, a description,
  an address, a licence, a developer and the address of the source; of a module with a jar, the three jars and the
  marker of each plugin whose descriptor the jar holds; and of a catalog, its TOML file.
  [Sections 5.3](#53-the-publications) and [5.4](#54-the-pom-of-a-plugin-marker) give each. The upload and release
  tasks, the signing properties and the release tag are the same for all three kinds.
- **[#68][i68], `kotlin-consumer-floor`:** a check of the published jar joins `registerJarChecks` and has the kind's
  switch with it.
- **`platform-modules`,** which has no issue: the same places as [#15][i15], without a jar.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `kind` | The kinds and the refusals | The plugin tells a library, a Gradle plugin and a version catalog apart, and refuses every other module with a message that says why | work | `kind-list`: `ModuleKind.kt`; `kind-refusals`: `SupportedModule.kt`; `kind-support`: the tests' in-memory modules and stand-in plugins; `kind-tests`: the component and gating tests, and the two texts `RootScriptsEndToEndTest` holds |
| `publication` | The publications and the markers' POMs | A Gradle plugin module and a version catalog get their publications, and every plugin marker a POM with a name and a description | work | `publication-form`: the form of each kind; `publication-markers`: the defaults of a marker's POM; `publication-tests`: the component and gating tests of the publications and the POMs |
| `catalog-rule` | The rule for a catalog and its setting | A catalog that asks for a snapshot version fails its release check, and one setting turns that off | work | `catalog-reader`: the reader and the scan; `catalog-task`: the check's inputs, action and texts; `catalog-setting`: the setting, its default and the API dump; `catalog-tests`: the deterministic and component tests |
| `checks` | The checks and the API reference by kind | The release-metadata check is there in every module, and the checks of the jar and the API reference run where a jar is published | work | `checks-outputs`: the published metadata by kind; `checks-metadata`: the registration of the release-metadata check; `checks-jar`: the four checks of the jar; `checks-reference`: the API reference; `checks-tests`: the component and gating tests of the checks and the reference |
| `nested-builds` | The nested-build tests | Real builds publish both kinds, run their checks and reuse the configuration cache with isolated projects | work | `nested-plugin`: the plugin module; `nested-catalog`: the catalog and its rule; `nested-changed`: the two classes that change |
| `acceptance` | The end-to-end tests | A consumer applies a published plugin by its id and imports a published catalog, and a module with `kotlin-dsl` publishes | work | `acceptance-plugin`: the signed release of a plugin; `acceptance-catalog`: the signed release of a catalog; `acceptance-kotlin-dsl`: a plugin class published and a script refused |
| `prose` | The documents and the version | The documents say what the plugin publishes, and the version is 1.1.0 | work | `prose-readme`: the README; `prose-version`: the version and the changelog; `prose-site`: the project site, and the POM's description with the test that pins it; `prose-design`: the roadmap's three passages and the note in the framework's design |
| `verification` | The repository check | The whole build, the nested-build tests and the API reference pass, and the measured times are recorded | check | `verify-build`: `./gradlew build`; `verify-integration`: `./gradlew :build-publishing:integrationTest`; `verify-acceptance`: `./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest`; `verify-docs`: `./gradlew dokkaGeneratePublicationHtml` and a search of the pages for the setting; `verify-record`: the outcomes and the measured times recorded |

### Order

The order of the table. `publication` and `catalog-rule` need `kind` and not each other, `checks` needs both, and
`prose` can start after `catalog-rule` and is finished last, because the README's test builds its blocks. Each work
stage leaves `./gradlew :build-publishing:check` green, with no test that fails or is skipped, so an assertion is
written in the stage that makes it true:

| Stage | From section 6 | Tests, from section 9 |
|---|---|---|
| `kind` | 6.1, 6.2, and the constants `PLUGIN_PUBLICATION` and `MARKER_SUFFIX` of 6.3, which both files use | the support of 9.7; `ModuleKindComponentTest`, `UnsupportedModuleComponentTest`, `RefusalsGatingTest`; the two texts and the KDoc of `RootScriptsEndToEndTest` |
| `publication` | the rest of 6.3 without the hook, the action of 6.14, 6.15 | what `GradlePluginModuleComponentTest`, `VersionCatalogModuleComponentTest` and `PluginAppliesGatingTest` say of the publications and the POMs |
| `catalog-rule` | 6.8 to 6.13, the convention of 6.14, 6.17 | `CatalogReaderDeterministicTest`, `CheckResultsDeterministicTest`, `ReleasableCatalogScanComponentTest`, `VerifyReleasableMetadataComponentTest`, `AppliedPluginsComponentTest`, `ChecksSettingsComponentTest` |
| `checks` | the hook of 6.3, 6.4 to 6.7, the KDoc of 6.14, 6.16 | `ChecksRegistrationComponentTest`, and what the three classes of `publication` say of `check`, the checks and the API reference |
| `nested-builds` | none | 9.4 |
| `acceptance` | none | the three new classes of 9.5 |
| `prose` | 6.18, 6.21 | `PublishedPluginGatingTest`, which pins the POM's description |
| `verification` | none | the runs of [section 9](#9-test-plan) |

Until `checks` moves it to its own file, today's registration of the release-metadata check (`M/Checks.kt:118-130`)
hands the task `publishesCatalog = false` and no file: `catalog-rule` adds that one line.

### Follow-ups

- **A precompiled script plugin:** due when a library of the organization has to publish one. The adjustment of what
  Dokka reads is known ([`kotlin-dsl-module.md`](research/kotlin-dsl-module.md), section 6).
- **The JVM library plugin beside `kotlin-dsl`:** due when a module wants both. Nobody has built the two together;
  Gradle warns of the second Kotlin.
- **`check` and a setting that a value source gives:** `check` leaves out the logging-backend check and the umbrella
  checks where their setting comes from an environment variable, a system property or a `ValueSource`
  ([5.5](#55-the-checks-and-the-api-reference-by-kind)). It is a defect of the checks as they are, with an issue of
  its own, [#91][i91]: `whenOn` gives `dependsOn` a `map`, where a `Callable`, or a `flatMap` to a provider of the
  tasks, keeps them.

## 14. Considerations

None.

[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[i73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i90]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/90
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[gh36]: https://github.com/SpartanLaboratories/.github/issues/36
