# Research: a Gradle plugin module and a version catalog in the publishing plugin

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#78](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78)

The publishing plugin publishes a Kotlin/JVM library and refuses every other module. It is to publish two kinds more: a
Gradle plugin module written in Kotlin, and a version catalog. That the tools it carries can publish both is known.
Three questions about those tools are open, and each has a findings file. The verification results and the summary of
the findings follow the questions.

## What the questions take as given

- **Earlier findings, where they are still current.**
  - [`publishing-a-plugin-and-a-catalog.md`](../../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md):
    what the Maven publish plugin does with each kind, the five parts of the publishing plugin that assume one
    publication with a jar in it, and why both kinds go into this plugin and not into one of their own.
  - [`catalog-generation.md`](../../1-jvm-build-framework/10-published-version-catalog/research/catalog-generation.md),
    section 3.4: the text Gradle writes for a catalog, as far as this repository's own catalog needs it.
  - [`version-catalog-publication.md`](../../1-jvm-build-framework/research/version-catalog-publication.md), sections
    3.2 and 3.3: the files of a catalog's publication, and that Maven Central takes one with no sources or javadoc jar.
  - [`plugin-implementation-and-compatibility.md`](../../1-jvm-build-framework/research/plugin-implementation-and-compatibility.md),
    F1 to F3: what `kotlin-dsl` applies and sets, that it makes each precompiled script a plugin of its own, and that
    Gradle advises against publishing such scripts.
  - [`central-upload-and-its-outcomes.md`](../../1-jvm-build-framework/14-first-release/research/central-upload-and-its-outcomes.md),
    section 1: what Maven Central requires of a POM, the name and the description among it.
- **The versions.** Gradle 9.7.1, the Kotlin Gradle plugin 2.5.0, Dokka 2.3.1 and `com.vanniktech.maven.publish` 0.37.0.
- **What the class files of Gradle 9.7.1 and of the Maven publish plugin 0.37.0 show.**
  - Gradle makes the publications of a plugin module after its script has run, in an `afterEvaluate` action it adds once
    the module has both `java-gradle-plugin` and `maven-publish`. The action reads each declaration's `displayName` and
    `description`, which are plain strings and no Gradle properties, so neither can be given a default.
  - The tasks that make a plugin module's sources jar and javadoc jar are a library's, `sourcesJar` and
    `dokkaJavadocJar`.
  - Signing, which the publishing plugin turns on, applies Gradle's base plugin. A module therefore has the tasks
    `check` and `assemble` also where it applies neither Kotlin nor Java, as a catalog module may.
  - `java-gradle-plugin` adds Gradle's API to `compileOnlyApi`, so it is not on the module's runtime class path.

## Questions

### 1. How does a plugin marker's POM get the module's name and description where its declaration states none?

Gradle makes one marker publication for each plugin id a module declares, and Maven Central takes no POM without a name
and a description. The settings give the module one name and one description.

- **Options.** Defaults laid on the marker's POM once more, after Gradle has laid its own; the two values written into
  the declaration before Gradle reads it; the finished POM's XML completed; an error that has every declaration state
  both.
- **Requirements an answer must meet.**
  - The two fields are taken separately: a declaration that states only one keeps it, and the other comes from the
    settings.
  - A value the script sets on the marker's POM itself wins over both.
  - It holds for a module with several plugins, in either order of the plugins applied, for declarations made before and
    after the publishing plugin is applied, and for the plugins `kotlin-dsl` declares for precompiled scripts.
  - What a module gets that turns Gradle's automated publishing off is known.
  - Only Gradle's public API is used, no setting is read before the script has run, and the configuration cache and
    isolated projects both work.
- **Evidence that would settle it.** The source of Gradle's plugin development plugins at `v9.7.1` and at its latest
  release; the marker POMs that small builds generate in each of these cases.
- **Findings:** [`marker-pom-defaults.md`](marker-pom-defaults.md)

### 2. In which forms does Gradle write a version into a published catalog, and how does a check read them?

A release must not name a snapshot. A catalog's module metadata lists no dependency, so the versions a catalog gives its
consumers stand in its generated `.toml` file alone.

- **Options.** A reader of the lines Gradle generates; a search of the values that hold a version for `-SNAPSHOT`; a
  TOML parser as a dependency of the plugin; a parser or a model Gradle itself gives a plugin.
- **Requirements an answer must meet.**
  - Every version the catalog asks for is seen: a version alias, a version written on a library or on a plugin, and each
    part of a rich version. A library with no version is no fault.
  - A finding names the table and the alias it stands under.
  - Nothing else is reported: no comment, no alias, no group or module name, no rejected version, no bundle.
  - A form the check does not know fails it, and never passes unread. The form is Gradle's own, and a later Gradle may
    change it.
  - The plugin's POM gains no dependency, and no class internal to Gradle is used.
- **Evidence that would settle it.** The source of Gradle's catalog writer and its tests at `v9.7.1` and at its latest
  release; files generated by a small build with every form; the TOML specification; what a plugin's class loader sees
  of the parser Gradle bundles. For the switch that lets such a catalog through: how other tools that refuse a release
  with snapshot dependencies name theirs, and which way it stands by default.
- **Findings:** [`catalog-version-forms.md`](catalog-version-forms.md)

### 3. Does a module that applies `kotlin-dsl` publish as any other Gradle plugin module does?

`kotlin-dsl` applies `java-gradle-plugin` and Gradle's embedded Kotlin, so by its plugins such a module is a Gradle
plugin module written in Kotlin. It may hold plugin classes, precompiled scripts or both.

- **Options.** Published as a plugin module, with nothing added; published with adjustments that the publishing plugin
  makes; refused by name, with an error that says why.
- **Requirements an answer must meet.**
  - The API reference renders with `failOnWarning` and `reportUndocumented` on, as they are by default, and asks for no
    documentation of what Gradle generates.
  - Every plugin of the module, precompiled scripts included, has a marker, in either order of the plugins applied.
  - The published files are those of any plugin module, and a consumer's build can resolve what their POM and module
    metadata name.
  - The configuration cache and isolated projects both work, or what does not is named.
- **Evidence that would settle it.** Small builds of a `kotlin-dsl` module with a plugin class, with a precompiled
  script in a package and with one in none, on the versions above; the source and the open issues of Dokka and of
  Gradle; the files of plugins built with `kotlin-dsl` that are published today.
- **Findings:** [`kotlin-dsl-module.md`](kotlin-dsl-module.md)

## Verification results

The load-bearing claims of the three findings files, and five facts beside them that the design rests on, were
re-checked against their sources on 2026-12-27: 34 claims. One fails, and what follows from it still stands. The other
33 hold, some in a narrower reading. The findings files are corrected where a claim was wrong or too wide.

### Fails

- **That Dokka leaves generated files out only under `build/generated`**
  ([`kotlin-dsl-module.md`](kotlin-dsl-module.md), claim 3). Dokka 2.3.1 also leaves out the folders in the
  `generatedKotlin` set of a Kotlin source set, with the Kotlin Gradle plugin 2.3.0 or later
  ([source](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt)).
  What the claim was there to explain stands. Gradle adds what it generates for a precompiled script to the ordinary
  `kotlin` set, at 9.7.1 and at 9.9.4 alike, so neither rule reaches it, and the API reference of such a module failed
  in every trial.

### Holds, with a narrower reading

None of these changes a recommendation.

- **Gradle's advice on precompiled scripts** ([`kotlin-dsl-module.md`](kotlin-dsl-module.md), claim 6). It is advice and
  no restriction: the same section says first that such a script can be published.
- **Another version of Kotlin beside `kotlin-dsl`** (the same file, claim 5). Gradle 9.9.4 still only warns, now about
  the compiler's version. A Kotlin Gradle plugin older than 1.8.0 fails in a module with precompiled scripts.
- **A namespace on Maven Central** (the same file, claim 7). It covers the group ids under it too, and one of a code
  host, such as `io.github.<account>`, needs no web domain.
- **Which releases of Gradle refuse an escape in a catalog**
  ([`catalog-version-forms.md`](catalog-version-forms.md), claim 7). Of the open-source releases, 8.14.7 and 9.9.1
  onwards. Some releases that only subscribers get do too, 9.7.3 among them. 9.7.1 does not.
- **A version string with `!!`** (the same file, claim 5). One that begins with `!!` is an error for the consumer, and
  the parts of a rich version are not split.
- **The end of rich versions on a plugin** (the same file, claim 8). It covers a plugin's `version.ref` to one too.
- **What Gradle's guide says of `automatedPublishing = false`**
  ([`marker-pom-defaults.md`](marker-pom-defaults.md), claim 8). The sentence is in the guide at 9.9.4 and not at 9.7.1,
  where the code shows the same.

### Facts beside the findings

Read in the source of the Maven publish plugin 0.37.0
([`MavenPublishBaseExtension`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt),
[`Platform`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt)
and
[`JavadocJar`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/tasks/JavadocJar.kt))
and in the source and the guide of Gradle 9.7.1. The second and the third were seen in a build as well (below).

- **A module's form is chosen once.** `configure(…)` fixes it, and a second call fails. The detection by the applied
  plugins, `configureBasedOnAppliedPlugins`, does nothing where the form has been chosen.
- **A catalog is published as `maven`,** the name a library's publication has, from the component `versionCatalog` and
  with no sources jar and no javadoc jar.
- **A plugin module has room for one publication beside its markers.** The task of the javadoc jar is registered once
  for each publication that is no marker, always under one name, so a second such publication fails the build with
  `Cannot add task 'dokkaJavadocJar' as a task with that name already exists.`
- **`com.gradle.plugin-publish` applies `java-gradle-plugin` and `maven-publish` itself,** since its version 1.0.0
  ([guide](https://docs.gradle.org/9.7.1/userguide/publishing_gradle_plugins.html)).
- **A precompiled script plugin is a file `*.gradle.kts` among the Kotlin sources of `main`,** in a module with the
  plugin `org.gradle.kotlin.kotlin-dsl.precompiled-script-plugins`, which `kotlin-dsl` applies and which can be applied
  alone
  ([source](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt)).

### Tried beside the findings

Throwaway builds of 2026-12-27 on Gradle 9.7.1, with the released `build-jvm-library` 1.0.0, Dokka 2.3.1 and the Maven
publish plugin 0.37.0. Two modules had `java-gradle-plugin`, one before and one after the other plugins. Two were
catalogs, one of them with the JVM library plugin. Their own scripts did what the publishing plugin is to do.

- **The JVM library plugin works beside both kinds.** `check` passed in all four modules, compiled at Kotlin 2.4 for
  Java 11. The API reference and a publish to a folder passed with isolated projects on, and again from the reused
  configuration cache.
- **The base plugin works beside `kotlin-dsl`.** In a build of its own, a `kotlin-dsl` module with one plugin class and
  the released `build-base` 1.0.0, compiled for Java 17, passed `check`, its API reference included, and published to a
  folder. detekt's analysis does not know the receiver that `kotlin-dsl` gives a lambda: it logged a compiler error for
  `register("greet") { doLast { … } }` and passed.
- **The publishing plugin can be applied beside `kotlin-dsl`.** The released `build-publishing` 1.0.0 was applied there
  and registered its five checks. Dokka was to read the sources at Kotlin 2.4, the default of the Kotlin plugin that
  `kotlin-dsl` brings, although such a module compiles at 2.2 ([`kotlin-dsl-module.md`](kotlin-dsl-module.md), F9). Once
  the script had run, the plugin refused the module as it refuses every Gradle plugin today.
- **A module's precompiled scripts can be named while it is configured.** In a small `kotlin-dsl` module, the pattern
  `**/*.gradle.kts` on the `kotlin` extension of the source set `main` gave its two scripts, and neither of two files of
  that ending among its resources. A script added later discards the stored configuration cache entry, so such a search
  sees it.
- **The marker POMs came out field by field, in both orders:** the declaration's string where it states one, else the
  default laid in the second round.
- **A catalog's form, stated by `configure(VersionCatalog())`,** published the TOML file, the POM and the module
  metadata, with Kotlin and without.
- **A consumer takes both kinds.** A small build applied the two plugins of one module by their ids, from the folder it
  was published to, and ran their tasks. It imported the catalog in its settings script and read an alias of it. Its
  scripts had the Kotlin standard library at 2.4.0, Gradle's own, although the plugin's POM asks for 2.5.0. A plugin
  module therefore sets `kotlinLanguageVersion` to `"2.4"`, the Kotlin it runs with.
- **A default can switch Dokka's publication off.** With `dokkaPublications.configureEach { enabled.convention(…) }`
  at `false`, `dokkaGeneratePublicationHtml` was skipped and none of its actions ran.
- **A public plugin class needs KDoc on `apply` as well.** Without it the reference fails under the publishing plugin's
  defaults: `Undocumented: sample/FarewellPlugin/apply/#org.gradle.api.Project/ (jvm)`.
- **A plugin class can be `internal`.** Such a module passes the reference too, with nothing in it: where every class is
  `internal`, the javadoc jar holds a manifest and no page.
- **A second publication in a plugin module fails,** made by the script directly or in its `afterEvaluate`. A script
  that customises `pluginMaven` itself, as Gradle documents it, works. One that chooses a library's form gets `maven`
  beside `pluginMaven`, with no error.
- **The module metadata of a plugin module** waits for the jar and the sources jar, and not for the API reference.
- **In a library's module metadata the shorthand is split.** In a small library with Gradle's own plugins alone,
  `1.0-SNAPSHOT!!`, written in the script or taken from a catalog, came out as `strictly` with `1.0-SNAPSHOT`, and
  `[1.0,2.0[!!1.5-SNAPSHOT` as `strictly` with the range and `prefers` with the version. The metadata scan reads both
  fields today. `require("1.0-SNAPSHOT!!")` keeps the string whole: there it is a version of that name.
- **A switch that selects a task's file has to be a `flatMap` to the file's `elements`.** As a `map` to a file
  collection it lost the producing task when the switch's value came from a `ValueSource`: the check ran first and found
  no file. The `flatMap` form kept the task in every case, took no file while it was off, and was stored and reused by
  the configuration cache.
- **The same switch in the checks as they are.** The released `build-publishing` 1.0.0 was applied to a library that
  depends on another project, and `loggingBackend.enabled` was left at its default or given by a constant, a provider,
  a Gradle property, an environment variable, a system property and a `ValueSource`.
  - Run by its name, the logging-backend check waited for the other project's jar each time. Its files, a `map`, lose
    that task in the last three cases when they are read alone; its coordinates, a `flatMap` over the same artifacts,
    keep it.
  - `check` left the logging-backend check out in those three cases, and the umbrella checks where one of the three gave
    `umbrellaJars.modules`; release 1.0.1 does the same. What `dependsOn` gets there is a `map` to a list of tasks. A
    `flatMap` to a provider of the list kept the tasks in every case, and so did a `Callable`.
  - A plain `provider { … }`, through which a module's kind can be read, lost nothing in any of these forms.

### Claims about this repository

What the findings say of this repository's code holds at `e2f198c`. The metadata scan reads library variants alone, so
it would find nothing to check in any catalog, and `spartanBuild.pom.customize { }` reaches every publication, the
markers included.

## Summary

**The name and the description of a plugin marker.** Gradle lays a declaration's two strings on the marker's POM as
defaults in an `afterEvaluate` action, and where a declaration states none it clears what stood there before. An action
added from inside an `afterEvaluate` action runs after Gradle's, in either order of the plugins, and Gradle documents
that. So the defaults are laid once more there, each field for itself: the declaration's string, else the setting. A
marker is paired with its declaration by the documented name, `<name>PluginMarkerMaven`. Every case tried came out as
asked, precompiled scripts, the configuration cache and isolated projects included
([`marker-pom-defaults.md`](marker-pom-defaults.md), sections 3 and 6). Three limits come with it:

- What a script sets on a marker's POM wins. A default that a script lays there with `.convention(…)` does not.
- A value set for every publication, as `mavenPublishing { pom { … } }` and `pom.customize { }` set it, wins over each
  declaration's own strings.
- With `automatedPublishing = false` there is no publication, and the publish tasks succeed with nothing published. An
  error that names the switch is better than that.

**The versions in a published catalog.** Gradle writes a catalog in a few regular line forms and escapes nothing, and
the writer has not changed since 2023. A search for strings that end in `-SNAPSHOT` misses two forms that a consumer
reads as a snapshot: an escape inside the string, and the shorthand `1.0-SNAPSHOT!!`. No parser for the file is in a
plugin's reach without a new dependency, and no public model holds the entries. What fits is a small reader of those
lines that fails on any line it does not know, so that a new form stops the check and never passes unread. It read every
file of the trials and the published catalogs of Ktor, Micronaut Platform and Kotlin Wrappers
([`catalog-version-forms.md`](catalog-version-forms.md), sections 3 and 6). A catalog with no version in it passes:
there is nothing in it that could be a snapshot.

**The switch for that rule.** Every tool compared refuses a release with a snapshot dependency by default. The Gradle
plugins among them name the switch by what it makes the build do and let `true` mean that the rule holds. The name that
follows is `failOnCatalogSnapshots`. Switched off, the file is better left unread: a changed form then cannot stop a
release over a rule that is off.

**A module with `kotlin-dsl`.** One that holds plugin classes alone publishes as any plugin module does, and needs
nothing. A precompiled script publishes too, with its marker, in either order of the plugins, but the module's API
reference then fails ([`kotlin-dsl-module.md`](kotlin-dsl-module.md), F1 to F4). Two ways fit:

| | Accept a module with precompiled scripts | Refuse one, with an error that names the script |
|---|---|---|
| How | The scripts and Gradle's generated folders are taken out of what Dokka reads | The author writes the plugin as a class, which publishes unchanged |
| For it | The trials passed with an adjustment of a few lines. Publishing such scripts works, and other projects do it | The author of a class says whether the reference shows the plugin: a public class has to be documented, and an `internal` one is left out. Nothing rests on how Gradle generates its code. It can be opened later as an addition |
| Against it | The class Gradle generates for a script is public, and its `apply` has no documentation. The reference would leave the class out and not say so, where any other such declaration fails the build. The adjustment names folders that are Gradle's own | An author has to rewrite the script. It goes further than Gradle's own advice, which is to convert such a script before publishing it |

The findings recommend the first way. The second fits this plugin better for now, by the measure the roadmap takes for
the other forms it leaves refused: no module of the organization publishes a precompiled script
([`publishing-a-plugin-and-a-catalog.md`](../../65-roadmap-after-1-0-0/research/publishing-a-plugin-and-a-catalog.md),
section 4), so nothing is taken from anyone. To accept scripts later is an addition, while to refuse them later would be
a break, and accepting them is a promise that rests on the names of Gradle's generated folders. The first library that
has to publish one turns the balance, and the adjustment is known.

An empty reference is no reason against scripts. A module of scripts alone would publish a javadoc jar without a page,
but so does any module whose classes are all `internal`, this framework's own `build-jvm-library` among them
([its `consequences.md`](../../1-jvm-build-framework/7-jvm-library-plugin/consequences.md#1-published-artifacts),
section 1).

**The publications of the two kinds.** The Maven publish plugin detects a plugin module's form by itself. A catalog's
has to be stated, since a catalog with Kotlin for its tests is taken for a library, and only where the script has not
chosen one. The jars, and with them the checks of a jar and the API reference, are a library's and a plugin module's. A
catalog has neither.

**What does not fit.**

- Writing the settings into the plugin declarations: Gradle has read them already in one of the two orders.
- Completing the finished POM's XML: the POM's model stays empty for whatever reads it.
- A TOML parser of the plugin's own: it adds to the published POM, or needs its classes repackaged.
- `failOnWarning` or `reportUndocumented` off for a module with scripts, or its files merely suppressed: the first two
  hide real gaps, and four warnings survive the last.

**What stays uncertain.** No trial published a module of either kind through the publishing plugin itself, since the
released one refuses both, and none signed or uploaded anything. The trials ran on Gradle 9.7.1, and 9.9.4 was compared
by its source. The two pieces of code that the findings sketch, for the markers and for the reader, were not compiled as
part of this repository.
