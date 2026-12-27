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
