# Research: the published version catalog

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#10](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10)

The module `build-catalog` publishes `gradle/libs.versions.toml` as a version catalog, with the framework's three plugins
added at the build's version
([architecture section 6.2](../../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog)). How a
catalog is published from that file is already established. Two facts the module rests on are not: what Gradle writes
when the file's import is mixed with plugins added in code, and what the module's own tests change in what it publishes.
Each has one question below and one findings file. The verification results and the summary of the findings follow the
questions.

## What the questions take as given

- **The parent research, where it is still current.**
  [`version-catalog-publication.md`](../../research/version-catalog-publication.md) answers, for Gradle 9.7.1 and
  `com.vanniktech.maven.publish` 0.37.0:
  - the `version-catalog` plugin importing the file with `from(files(...))`, and the three plugins added in code;
  - the publishing plugin's `VersionCatalog()` platform, which publishes signed `.toml`, `.pom` and `.module` files with
    `toml` packaging and no jars;
  - Maven Central's acceptance of such a catalog;
  - the three plugin aliases kept out of the file, whose plugin versions would otherwise have to equal the build's own;
  - a library's import of the catalog by its coordinates.

  Its gaps are the facts the first question takes up: the import mixed with plugins added in code was read in Gradle's
  documentation and source but not run, and how a module other than the root names the file under the configuration cache
  and isolated projects was not checked.
- **The versions.** Gradle 9.7.1, the Kotlin Gradle plugin 2.5.0, `com.vanniktech.maven.publish` 0.37.0, Dokka 2.3.1 and
  JUnit 5.14.5, as `gradle/libs.versions.toml` and the wrapper pin them.
- **The repository.**
  - `build-logic`'s `buildframework.publication` puts a module that applies `version-catalog` on the `VersionCatalog()`
    platform. It also applies Dokka, with the organization's theme, to every module that applies the Kotlin JVM plugin.
  - The build runs with the configuration cache on. Its scripts already keep to what isolated projects allow: a module
    reaches the repository's root directory through `isolated.rootProject.projectDirectory`.
  - Every module's tests are Kotlin, in the organization's named test sets. A module's gating tests read the files its own
    build generates, such as its POM, through the test harness, and the catalog module's tests start no nested build.
- **The rules.**
  - From `1.0.0` every alias name of the catalog is Stable Core: a library names them in its scripts, so a removed or
    renamed alias breaks its build
    ([architecture section 9](../../architecture.md#9-extension-and-stability)).
  - The catalog holds the versions the conventions use and the framework's three plugins at the release version, and
    nothing else.

Each question is examined from three sides wherever they bear on it: the best systems for the purpose, the conventions a
consumer of a Gradle version catalog expects and this repository follows, and idiomatic Kotlin.

## Questions

### 1. What Gradle writes for the imported file and the plugins added in code

When a project's `catalog` block imports `gradle/libs.versions.toml` from the repository's root and adds three plugin
entries in code at the project's version, what does Gradle 9.7.1 build, and what exactly is in the `.toml` file it
publishes?

- **Options.**
  - **The plugins' version.** Given on each entry, `plugin(alias, id).version(project.version.toString())`; or a version
    alias added in code that each entry references with `versionRef`, as Ktor's published catalog does.
  - **The file's path.** `isolated.rootProject.projectDirectory.file("gradle/libs.versions.toml")`,
    `rootProject.file(...)`, the settings directory through the project layout, or a path relative to the module,
    `files("../gradle/libs.versions.toml")`.
- **Requirements an answer must meet.**
  - The published catalog holds exactly the file's entries and the three plugins. Nothing is dropped, renamed or added,
    since every alias name is Stable Core from `1.0.0`.
  - The build keeps the configuration cache on and stays within what isolated projects allow. A change to the file reruns
    the catalog's generation.
  - An alias declared both in the file and in code fails the build rather than one entry silently replacing the other.
  - The module's tests read the published file, so its exact text is known: the header, the order of the tables, how an
    alias is spelled (as the file writes it, `kotlin-jvm`, or in a normalised form), how an entry is written (its keys,
    whether `version.ref` is kept or resolved), and the order of the entries.
- **Evidence that would settle it.**
  - Gradle 9.7.1's source at its tag: the `version-catalog` plugin, the catalog builder and its import of a file, the
    TOML generator, and the rules an alias name must follow.
  - Gradle's user manual on publishing a catalog, and Gradle's release notes since 9.0 for any change to the generated
    file.
  - Catalogs on Maven Central whose build imports a TOML file and adds entries in code: their build scripts at the
    released tag, and the `.toml` files they published.
- **Findings:** [`catalog-generation.md`](catalog-generation.md)

### 2. What the module's own tests change in what it publishes

When the catalog module also applies the `java` and Kotlin JVM plugins so that it compiles and runs its own tests, what
changes in what the `VersionCatalog()` platform of `com.vanniktech.maven.publish` 0.37.0 publishes, and in the module's
tasks?

- **Options.**
  - The tests in the catalog module itself, in Kotlin, with the Kotlin JVM plugin applied beside `version-catalog`.
  - The tests in the catalog module in Java, with only the `java` plugin applied.
  - The tests in another module of the build, reading the files the catalog module generates.
  - The tests in the included build that holds the conventions, reading the source file and the module's script only.
- **Requirements an answer must meet.**
  - The publication stays the catalog alone: the `.toml` file, the `.pom` with `toml` packaging and no dependencies, and
    the `.module` file with the catalog's one variant, each signed at a release version. No jar, sources jar or javadoc
    jar is published, and the module metadata holds no Java variant.
  - No project reads another project's model, or another project's task outputs, in a way isolated projects forbid.
  - The tests start no nested build.
  - An API reference is built only for a module that publishes one. What Dokka 2.3.1 does in a module with no main
    sources (an empty page, a warning, or a failure when warnings fail the build) bears on whether the catalog module may
    have Dokka applied at all.
- **Evidence that would settle it.**
  - The source of `com.vanniktech.maven.publish` 0.37.0 at its tag: the base plugin, the `VersionCatalog` platform, and
    anything in it that reacts to the `java` plugin.
  - Gradle 9.7.1's source and user manual: the `version-catalog` plugin's component and configurations beside those of
    the `java` plugin; what isolated projects allow a project to read of another.
  - Dokka 2.3.1's source or documentation on a module with no sources.
  - Comparable projects whose catalog module carries tests, or that test the content of a catalog they publish, and how.
- **Findings:** [`catalog-module-tests.md`](catalog-module-tests.md)

## Verification results

The load-bearing claims at the end of the two findings files were re-checked against their sources on 2026-12-21: 36
claims, 21 in [`catalog-generation.md`](catalog-generation.md#7-load-bearing-claims) and 15 in
[`catalog-module-tests.md`](catalog-module-tests.md#8-load-bearing-claims). Each source file was read again at the tag the
claim names (Gradle `v9.7.1`, `com.vanniktech.maven.publish` `0.37.0`, Dokka `v2.3.1`), each page of Gradle's manual at
9.7.1, and the published catalogs on Maven Central were downloaded again. Every claim holds. None fails and none is
unclear.

### Holds, with a narrower reading

- **[`catalog-generation.md`](catalog-generation.md), claims 4 and 6.** That an entry of the file replaces an entry added
  in code under the same alias, with a warning and no failure, is read from the catalog builder at 9.7.1. Gradle's own
  test of that order ("TOML file wins over settings") declares a library in a settings script, not a plugin in a
  project's `catalog` block, and no build was run.
- **[`catalog-generation.md`](catalog-generation.md), claim 7.** Gradle's test that a changed TOML file invalidates the
  configuration cache uses the settings form as well. That a project's `from(files(...))` is tracked the same way follows
  from claim 8, since a file opened while the build is configured is recorded as an input, but it was not observed.
- **[`catalog-module-tests.md`](catalog-module-tests.md), claim 4.** The quoted sentence of the publishing plugin's
  documentation goes on: "or when you want to configure the sources and javadoc jars that are being published." The
  base plugin never calls `configureBasedOnAppliedPlugins()` itself; only the full plugin does, after the project is
  evaluated.
- **[`catalog-module-tests.md`](catalog-module-tests.md), claims 13 and 14.** Dokka 2.3.1 takes its "Nothing to
  document" exit, a progress message, only when no source set reaches the generator at all. A source set that is not
  suppressed becomes a module of the documentation model even when it has no source root, so a module whose `main`
  source set is empty most likely renders an empty page instead. Whether that page brings a warning, and with
  `failOnWarning` a failure, was not observed. The claims are true of Dokka's code; they do not show that Dokka would
  pass silently in the catalog module.
- Five quotes (generation 5, 7, 11, 12 and 19) join or compress lines of their source, and keep its meaning.

### Later releases

- Gradle 9.9.4 (2026-12-10) is the latest release; the build's wrapper is 9.7.1. The catalog's TOML writer, its
  generation task and its model are unchanged in 9.9.4, so the generated file's form holds there too.
- 9.9.4's catalog builder deprecates a plugin version declared with constraints other than a required version, and
  refuses the sequences `*/` and `\u` in plugin ids and versions. Neither touches a required version given with
  `version(String)`, and its warning on a duplicate plugin entry is unchanged.
- `com.vanniktech.maven.publish` 0.37.0 and Dokka 2.3.1 are still the latest releases.

### Claims about this repository

The findings' statements about this repository hold against its code at `310b65f`, but for the last one listed here:

- `buildframework.test-sets` applies `java`.
- The modules name the repository's root through `isolated.rootProject.projectDirectory` (`build-base`'s script and
  `buildframework.plugin-module`).
- `gradle.properties` sets `group` and `version` for every project, and no module's script sets a version of its own.
  It does not turn isolated projects on.
- `build-base`'s `gatingTest` and `test` declare the task that generates its POM as an input.
- **Did not hold in the build: the test-set tasks on `check`.** [`catalog-module-tests.md`](catalog-module-tests.md),
  sections 2 and 3.4, has `test`, `gatingTest`, `componentTest` and `deterministicTest` run on `check`. `check` runs
  `test` alone, which selects each declared set that starts no nested build. A set's own task is not part of `check`,
  and a module has one only for a set it declares, so `build-catalog` has `gatingTest` and `deterministicTest` and no
  `componentTest`. Every test of the module runs on `check` all the same, through `test`, and nothing in the design
  rests on the difference.

## Summary

### The catalog Gradle builds and writes

**Found** ([`catalog-generation.md`](catalog-generation.md), sections 3.1 to 3.6).

- The `version-catalog` plugin's `versionCatalog { }` block is the catalog builder, which mixes the import of a file
  with entries added in code. `from(files(...))` only records the import. The file is read, and its entries added, when
  the catalog's model is first read: after every entry added in code.
- Under one alias, a plugin, library or bundle of the file replaces the entry added in code, with a warning in the log.
  A version added in code stays, and the file's is dropped without a word. Gradle fails on neither.
- The published file is Gradle's own rendering of the catalog, not a copy of the source:
  - a three-line header, then `[metadata]` with `format.version = "1.1"`;
  - the tables `[versions]`, `[libraries]`, `[bundles]` and `[plugins]` in that order, each left out when it is empty;
  - the entries of each table sorted by alias, and `_` or `.` in an alias written as `-`;
  - a library as `{group = "…", name = "…", version.ref = "…" }`, a plugin as `{id = "…", version.ref = "…" }`, or
    `{id = "…", version = "…" }` when its version is given in code;
  - the source's comments and blank lines dropped, lines ended with `\n`, the text in UTF-8.

  Ktor 3.6.2, Micronaut Platform 5.2.10 and Kotlin Wrappers 2026.12.0 publish files of this form.
- The file is written to the module's `build/version-catalog/libs.versions.toml`, and is the publication's artifact. The
  task's one input is the catalog's model. The source file reaches the configuration cache's inputs as a file opened
  while the build is configured.
- A library reaches the three plugins as `<catalog>.plugins.build.base`, `.build.jvm.library` and `.build.publishing`.
  None of the aliases, the file's or the three, breaks a rule of Gradle's alias names.

**Recommended approach** ([section 6](catalog-generation.md#6-recommendation-for-this-repo)).

- The module's `catalog` block imports `files(isolated.rootProject.projectDirectory.file("gradle/libs.versions.toml"))`
  and adds the three plugins with `plugin(alias, id).version(project.version.toString())`. The version is given on each
  entry, so the published `[versions]` holds the file's versions and no others.
- Since Gradle lets the file's entry win without failing, the module's tests stand in for the failure: they check that
  none of the three aliases is an alias of the source file, and pin the three entries of the generated file. An alias
  added to the file under one of the three names then fails the build at its tests.
- The tests compare parsed entries, never text. They read the generated file, with the task that writes it declared as an
  input of the test tasks.
- That an edit of the source file reruns the generation with the configuration cache on is checked by hand once: the
  task run, a version in the file changed, the task run again.

**Where sources disagreed.** Gradle's manual says the calls after `from()` "add to or override" the file's content.
That holds for versions. For plugins, libraries and bundles the file is read last and its entry wins, as Gradle's own
test of that order records.

**Not taken.**

- A version alias added in code and named by each plugin with `versionRef`, as Ktor's catalog does: it publishes a
  version alias the file does not have, and every alias is Stable Core from `1.0.0`.
- `rootProject.file(...)`: it calls a method of another project, which isolated projects forbid. The project layout's
  settings directory and a path relative to the module name the same file safely; `isolated.rootProject.projectDirectory`
  is the form the repository's scripts already use.

### Where the module's tests live

**Found** ([`catalog-module-tests.md`](catalog-module-tests.md), sections 3.1 to 3.5 and 5).

- `configure(VersionCatalog())` makes one publication, `maven`, from the `versionCatalog` component, with no javadoc jar
  and no sources jar. The POM's packaging comes from its one artifact, `toml`, and the `.module` file holds one variant,
  `versionCatalogElements`.
- `java` and the Kotlin JVM plugin applied beside `version-catalog` change nothing in that publication. The `java`
  component is another component, which nothing adds to it, and the publishing plugin's base plugin reacts to the
  Kotlin plugin only with a check of its minimum version. `version-catalog` and `java` do not conflict.
- The one way the Kotlin plugin would change the publication is the publishing plugin's choice of a platform from the
  plugins applied, which tests the Kotlin plugin before `version-catalog`. Only the full plugin makes that choice;
  `buildframework.publication` applies the base plugin and names the platform itself.
- The module gains an empty jar on `assemble`, which nothing publishes or signs, and its tests run on `check`.
- Under isolated projects another project may not reach the module's tasks or build directory. It shares outputs only
  through variants, and the module exports none for its POM or its `.module` file.
- No comparable published catalog module carries tests. Micronaut tests the generation of its catalog in its plugin's
  repository, with nested builds.

**Recommended approach** ([section 7](catalog-module-tests.md#7-recommendation-for-this-repository)).

- The tests live in `build-catalog`, in Kotlin, with `buildframework.kotlin-jvm` and `buildframework.test-sets` applied
  beside `version-catalog` and `buildframework.publication`.
- They read the module's own generated `.toml`, POM and `.module` file, as `build-base`'s gating tests read its POM. The
  three tasks that write them, `generateCatalogAsToml`, `generatePomFileForMavenPublication` and
  `generateMetadataFileForMavenPublication`, are inputs of `gatingTest` and `test`, and the repository's directory reaches
  the tests as a system property.
- A component test of `buildframework.publication` pins the publication of a catalog module that also applies the Kotlin
  JVM plugin, with the plugins applied in either order: the one publication `maven`, and no sources or javadoc jar.

**Not taken.**

- Tests in Java with `java` alone: every module's tests here are Kotlin, and `buildframework.test-sets` applies `java`
  anyway.
- Tests in another module: the catalog module would have to export its POM and its `.module` file as variants.
- Tests in `build-logic`: the included build cannot see the generated files. It keeps the tests of its convention's own
  behaviour.

### Dokka and the catalog module

**Found** ([`catalog-module-tests.md`](catalog-module-tests.md), section 3.6, and the verification results above).

- `buildframework.publication` applies Dokka, with `failOnWarning`, to every module that applies the Kotlin JVM plugin.
  The catalog module, which applies it for its tests, would get Dokka, and the documentation job of CI would render it.
- What Dokka 2.3.1 does with a module whose `main` source set is empty was not observed: most likely an empty page, with
  or without a warning.
- The catalog's publication has no javadoc jar, so nothing Dokka renders in that module is published.
- The publishing plugin's javadoc jar names the Dokka task inside the registration of the jar task
  ([`JavadocJar.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/tasks/JavadocJar.kt)
  at `0.37.0`), so a plugin module's javadoc jar finds the Dokka task whichever order its plugins are applied in.

**Recommended approach.** Dokka is applied where the publication's javadoc jar is Dokka's output: in a module that
applies both `java-gradle-plugin` and the Kotlin JVM plugin, in either order. The three plugin modules keep their API
reference as it is. The catalog module gets no Dokka. A module that applies the Kotlin JVM plugin and neither kind
plugin gets neither Dokka nor a publication, where it gets Dokka alone today.

**Where sources disagreed.** The findings read Dokka's "Nothing to document" exit, a progress message, as what an empty
module gets. That exit is taken only when no source set reaches Dokka at all; an empty `main` source set most likely
renders an empty page. The difference leaves the recommendation as it is.

**Not taken.**

- Dokka kept on the catalog module: an unobserved path under `failOnWarning` in the documentation job, for a page nothing
  publishes.
- Dokka skipped when `version-catalog` is applied: the check would depend on the order the plugins are applied in, which
  the convention avoids everywhere else.

**What follows from it.** A later publication for a Kotlin/JVM module that is not a Gradle plugin brings Dokka with its
own platform, and leaves out a module that applies `version-catalog`.

### Reading the two catalog files in the tests

Both files hold one entry per line: a quoted string in `[versions]`, an inline table of quoted strings in the other
tables. The source file writes a library's coordinates as `module = "group:name"`, and the generated file as `group` and
`name`. A small line reader in the module's test support, of the kind `build-logic`'s test support already has for the
two catalog files, reads both, and a comparison of the two splits `module` before it compares. A TOML library would add a
dependency to read what those two forms need of it.
