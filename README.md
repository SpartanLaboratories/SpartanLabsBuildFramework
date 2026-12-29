# SpartanLabsBuildFramework

The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers.
Its releases go to Maven Central under `io.github.spartanlaboratories`.

## Status

`1.0.0` is the version of the framework's first release and of its markers' first release. The
[releases page](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases) lists the versions that are
out. Maven Central can take a while longer to serve the files of a new one.

## Applying the framework

A library applies the framework in its settings and in the script of each module, and a library of several modules in
its root script as well. The scripts below are one library named `sample`, of the modules `core` and `stats`. The
sections after this one describe each plugin with all its settings.

### The settings

```kotlin
// settings.gradle.kts
pluginManagement {
    repositories { mavenCentral() }
}

dependencyResolutionManagement {
    repositories { mavenCentral() }
    versionCatalogs {
        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.2.0") }
    }
}

rootProject.name = "sample"
include("core", "stats")
```

- **The framework's version stands here and nowhere else.** [The catalog](#the-version-catalog) holds the framework's
  three plugins at its own version, so this one line moves a library to another release. `spartan` is the library's own
  name for it.
- **The plugins come from Maven Central.** Unless the settings name a repository for plugins, Gradle looks for them on
  the Gradle Plugin Portal alone, and the framework is not there. Every plugin the framework brings is on Maven Central
  too. A library that applies a plugin published on the Portal alone, such as the Foojay toolchain resolver, adds
  `gradlePluginPortal()` beside `mavenCentral()`.
- **A JDK 21** compiles and tests the library, unless [`javaToolchain`](#the-base-plugin) names another release. Gradle
  takes one it finds on the machine, and downloads one only in a build whose settings apply a toolchain resolver.

### A module

```kotlin
// core/build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
}

group = "io.github.spartanlaboratories"
version = "0.1.0"

spartanBuild {
    repository { url = "https://github.com/SpartanLaboratories/Sample" }
    pom { description = "What the library does, in a sentence." }
    apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
}
```

[The JVM library plugin](#the-jvm-library-plugin) makes the module a Kotlin/JVM library, and
[the publishing plugin](#the-publishing-plugin) publishes it. The three values in `spartanBuild` are those a published
module has to give; every other setting has a default or is optional. `stats/build.gradle.kts` has the same text, with
a description of its own. The group and the version can also stand once for all modules, in the root's
`gradle.properties`.

- **A new library** runs `./gradlew apiDump` once and commits the `api/<project>.api` of each module. `check` compares
  the public API with that file, and fails until it exists.
- **A library that published before** drops its own `publishToMavenCentral()` and `signAllPublications()` calls and the
  plugin `com.vanniktech.maven.publish`: the publishing plugin makes both calls, and a second one fails the build.
- **A module that is not published** applies the first plugin alone and has none of the three blocks.
- **A Java floor above 22** needs one more line in the module's script, which [the JVM library
  plugin](#the-jvm-library-plugin) shows. The default floor is 11.
- **A library of one module** has no `include` in its settings, and the module's script is the root's
  `build.gradle.kts`.

### The root script of a library of several modules

```kotlin
// build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    alias(spartan.plugins.dokka)
}

dependencies {
    dokka(project(":core"))
    dokka(project(":stats"))
}

dokka {
    dokkaPublications.configureEach { failOnWarning = true }
    pluginsConfiguration.html {
        customStyleSheets.from(fileTree("docs/dokka/styles") { include("*.css") })
        customAssets.from(fileTree("docs/brand"))
        footerMessage = "&copy; 2026 Spartan Laboratories"
    }
}
```

- **The two plugins with `apply false`** give every module the same copy of them and of the tools they bring. A root
  script that names one of those tools, such as Dokka or the Kotlin plugin, names these two as well: without them, the
  build of the modules can fail.
- **Dokka** makes one API reference over the modules, which the root lists one by one:
  `./gradlew dokkaGeneratePublicationHtml` writes it to `build/dokka/html`. The root applies no plugin of the framework,
  so it is given here what a module has from `apiDocs`: the style sheets and the logo, from the folders the modules take
  them from, and the footer.
- **A library without such a reference** keeps the first two lines of `plugins` and leaves out the rest.
- **The modules stand side by side.** A module below another one, such as `:core:extra`, fails while it is configured:
  [the JVM library plugin](#the-jvm-library-plugin) says why.

### A plugin the framework does not carry

A compiler plugin of Kotlin has the version of the Kotlin plugin the framework brings, which the catalog holds as
`kotlin`. This is the one for serialization:

```kotlin
// build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    kotlin("plugin.serialization") version spartan.versions.kotlin apply false
}

// core/build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
    kotlin("plugin.serialization")
}
```

The root script names the plugin with its version and `apply false`, and each module that uses it names it without a
version. Any other plugin goes the same way, with a version of its own. In a library of one module, the module's script
names the version.

The framework carries the Kotlin JVM plugin, Dokka, detekt, the binary-compatibility validator and the Maven publish
plugin. A root script that names one of them at another version gets the newer of the two for the whole build, and the
framework is tested with its own versions alone, but for one test of the published standard library on the next Kotlin
plugin.

### The Gradle version

The framework is built and tested on Gradle 9.7.1. Later releases of Gradle 9 are expected to work, and the plugins
refuse no newer Gradle. When a Gradle release breaks the Kotlin plugin the framework carries, a release of the framework
that carries a newer one answers it. An older Gradle is not tested.

### How releases are versioned

The framework follows the organization's
[versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md),
`Major.Feature.MinorChange`. What moves its version is what a release does to the framework's own surface:

- the ids of the three plugins;
- the settings of `spartanBuild` and their defaults;
- the names of the tasks: those of the seven test sets, `apiDump` and `apiCheck`, the seven published-output checks and
  `dokkaGeneratePublicationHtml`;
- the place of the API dump, `api/<project>.api`, and the name of the Gradle property `spartanBuild.releaseTag`;
- the coordinates of the artifacts and the alias names of the catalog.

A release that breaks any of these is a major release and one that adds to them a feature release. Any other moves the
last number, or adds a letter to it.

**What the checks report is not part of the surface, and neither are the versions of the tools the framework carries.**
A release that moves one of those tools can bring a library new findings in `check`, a detekt configuration that no
longer validates, an `apiCheck` that fails until `apiDump` has run again, or, in a library without a `kotlinFloor`, a
newer Kotlin standard library in what the library publishes. That alone does not make it a major release.
[`CHANGELOG.md`](CHANGELOG.md) names each such move under "Changed", with the tool, both versions and what a library may
see.

What carries `@ExperimentalSpartanBuildApi` may change in a minor release, except `SpartanBuildFramework.version`, whose
name and type stay until `2.0.0`. Most of it is for plugins built on the base plugin. A library's script meets it in one
value, `TestFixturesPublication.PUBLISHED` of [the publishing plugin](#the-publishing-plugin), and what the framework
does with test fixtures published on purpose may change with it. The markers have their own version line and their own
promises ([The markers](#the-markers)).

## The base plugin

`build-base` is the plugin the framework's other plugins build on: `io.github.spartanlaboratories.build.base`. It holds
what does not depend on a library's Kotlin target, and it registers the settings that describe the library to every one
of them, `spartanBuild`:

```kotlin
spartanBuild {
    javaFloor = 17
    experimentalMarker = "com.example.ExperimentalExampleApi"
    testSets { packageSuffix = "example" }
}
```

| Setting | Default | What it says |
|---|---|---|
| `javaFloor` | `11` | the oldest Java release the library runs on; the publishing plugin's check refuses one below 11 and holds the library's class files and module metadata to it |
| `javaToolchain` | `21` | the JDK release that compiles and tests the library |
| `kotlinFloor` | none | the Kotlin release the library promises to those who compile against it, in full, such as `"2.3.0"` |
| `kotlinLanguageVersion` | `"2.5"`, or that of `kotlinFloor` while it is set | the Kotlin language version the library compiles at |
| `kotlinApiVersion` | none | the Kotlin API version the library compiles against; unset, it is the language version |
| `experimentalMarker` | none | the library's own opt-in marker, by its fully qualified name |
| `testSets.packageRoot` | `"com.spartanlabs.testing"` | the package above every test set's |
| `testSets.packageSuffix` | none | the package between a test set's and the library's own |
| `staticAnalysis.configFile` | `config/detekt/detekt.yml` at the root, if it exists | the library's own detekt configuration |

The settings are read when a task needs them, so their order does not matter, with one exception: `javaToolchain`,
`kotlinFloor`, `testSets.packageRoot` and `testSets.packageSuffix` are final once read. A script that sets one of them
after it was read, for example by creating a test set's task, fails. The JVM library plugin reads `kotlinFloor` as soon
as the script has run, so a script sets it in its body or in its own `afterEvaluate`.

- **The toolchain** setting is the default of Gradle's own: a script that sets `java { toolchain { … } }` or
  `kotlin { jvmToolchain(…) }` overrides it.
- **detekt** comes with the module's Kotlin plugin. It runs its default rule set, the framework's overrides and the
  library's own file, and where two of them set a rule, the later one wins. The library's file therefore needs only the
  rules it changes; `./gradlew detektGenerateConfig` writes detekt's whole default configuration to each module's
  `build/spartan-build/detekt-defaults.yml`, to copy them from. `check` runs the analysis that resolves types for each
  JVM compilation, which finds, for example, a `runCatching` that swallows a coroutine's cancellation.
- **The test sets** are one task per named set, `gatingTest` to `uatTest`, each for the classes of one package. The
  plugin that brings the library's Kotlin target adds them, together with JUnit 5, `kotlin-test` and logback for the
  tests. They are not on `check`, whose `test` runs every class, and a set with no tests passes.
- **The Java floor, the Kotlin floor and versions and the marker** are for the plugin that compiles the library, which
  is [the JVM library plugin](#the-jvm-library-plugin). The publishing plugin's checks hold a module to both floors.

## The JVM library plugin

`build-jvm-library` makes a module a Kotlin/JVM library of the organization:
`io.github.spartanlaboratories.build.jvm-library`. It applies the base plugin, `java-library`, the Kotlin JVM plugin and
the binary-compatibility validator, in that order, and hands the settings of `spartanBuild` to the compilers and to the
validator. detekt comes with the base plugin as soon as the Kotlin plugin is applied. This plugin brings the Kotlin
plugin and the validator with it, so a library's root script needs no line for either. A root script that names the
Kotlin plugin or the base plugin names this plugin beside it, with `apply false`: without that line, an older Kotlin
plugin or the base plugin in the root script makes the build of the modules fail, with an error that does not say why.

```kotlin
spartanBuild {
    javaFloor = 17
    kotlinFloor = "2.3.0"
    experimentalMarker = "sample.ExperimentalSampleApi"
}
```

| Setting | What the plugin does with it |
|---|---|
| `javaFloor` | Kotlin and Java compile for that Java release, and neither may use a newer Java API. Gradle publishes the release as `org.gradle.jvm.version` of the library's variants. It is a whole number from 11 to the newest release the Kotlin plugin knows |
| `kotlinFloor` | Kotlin compiles at its language version and the library publishes `kotlin-stdlib` at that release, while the tests keep that of `kotlin-test` |
| `kotlinLanguageVersion` | the Kotlin compiler's language version, which is also the version of the Kotlin metadata in the library's classes; until it is set, that of `kotlinFloor` while that is set |
| `kotlinApiVersion` | the Kotlin compiler's API version; until it is set, the compiler takes the language version, also one a script sets in Kotlin's own block |
| `experimentalMarker` | the annotation whose declarations the API check leaves out of the dump, named with its package; one nested in a class is written with `$` before its own name, such as `sample.Api\$Marker` in a Kotlin script, since with a dot it is accepted and leaves nothing out |

A value that is not valid fails every build that needs it, with a message that names the setting. A build that compiles
needs the floors and the Kotlin versions; the marker is needed only when `apiBuild` runs. A build that needs none of the
values, such as `help`, still runs. A Kotlin floor is valid when it is a release in full, a Kotlin version when the
Kotlin plugin knows it, and a marker when it is a name with a package. The plugin checks no more: a Java floor above the
JDK that compiles, an API version above the language version, a language version the compiler no longer supports and a
Kotlin floor of 2.1 or older fail in the compiler's own words, a Kotlin floor that is a release that does not exist
fails when Gradle resolves it, and a marker that no annotation has leaves nothing out of the dump and fails no build.

- **The Kotlin floor** is the Kotlin a library promises to those who compile against it, as `javaFloor` is the Java it
  promises to those who run it, and names the release the library is built to. A consumer on that release or a newer one
  compiles against the library. A compiler often reads one line ahead, as Kotlin 2.2.0 reads the markers, which are
  built to 2.3.0, but Kotlin does not promise it: a library that promises Kotlin 2.2 sets `"2.2.0"`. That is the lowest
  the carried Kotlin plugin compiles for, with a deprecation warning, which fails a build that turns warnings into
  errors until it passes `-Xsuppress-version-warnings`. What the API exposes has to be at the floor too, so a library
  with the marker of `markers-core` in its API sets none lower than `"2.3.0"`.
- **Explicit API mode** is on for every library and has no setting: a declaration of the main source without a
  visibility modifier fails the compilation. A script can turn it off in Kotlin's own `kotlin { }` block.
- **The API check** is the validator, applied to the library's own module. `./gradlew apiDump` writes the public API to
  `api/<project>.api`, and `apiCheck`, which is part of `check`, compares the compiled classes with that file. A new
  library runs `apiDump` once and commits the file: `apiCheck` fails until it exists. It fails again when the public API
  changes, and a new `apiDump` records the change. A module without a public declaration has an empty file, which is
  committed too. What carries `experimentalMarker` is left out of the dump, with what carries a marker the script adds
  to the validator's own extension:

  ```kotlin
  apiValidation { nonPublicMarkers.add("sample.InternalSampleApi") }
  ```

- **The test sets and the test dependencies** are those of the base plugin, on the library's `test` source set. Each
  set's task runs the classes of that source set in its package, on the source set's run-time class path, also after a
  script has added to that path.
- **What a script can still set.** A `languageVersion`, an `apiVersion` or a `jvmTarget` in the `compilerOptions` of
  Kotlin's own `kotlin { }` block, or of its `target`, wins over the settings, also when it is set before this plugin is
  applied. The limit on the Java API, the release of the Java compile tasks and the published `org.gradle.jvm.version`
  follow that `jvmTarget`, and not `javaFloor`, so a script that sets it moves them together with the class files. The
  publishing plugin's Java-floor check then fails a library whose class files are above `javaFloor`.

  A `languageVersion` in `compilerOptions` and a `coreLibrariesVersion` in the `kotlin { }` block win over
  `kotlinFloor`, and the Kotlin-floor check then fails a library where one is above it. On the Kotlin plugin 2.5.0, a
  `coreLibrariesVersion` at the plugin's own version counts as none stated, and a script that resolves a class path
  while it runs gets the plugin's standard library there.

  One source set can have a release of its own, with its own limit on the Java API, such as tests for a newer Java than
  the library's. A script sets it on both compile tasks of the source set, also when it has no Java source, because the
  Kotlin plugin fails a build where the two differ:

  ```kotlin
  tasks.compileTestKotlin {
      compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_21 }
  }
  tasks.compileTestJava { options.release = 21 }
  ```

  A script adds compiler arguments of its own with `freeCompilerArgs.add(…)`: on a compile task, `set` replaces the
  list, and the limit on the Java API goes with it. Java's own `sourceCompatibility` and `targetCompatibility` in the
  `java { }` block have no effect: the plugin sets the `release` option of each Java compile task, which they do not
  override.
- **Two limits, both of the validator.** A library project below another one that has the plugin, `:core` and
  `:core:extra`, fails while it is configured, because the validator configures the project it is applied to and every
  project below it. Put the modules of a library side by side. A library in the root project with a plain project below
  it works, and the validator's own `ignoredProjects` setting leaves the lower project out of the check. Both hold
  without Gradle's isolated projects only: with them the plugin fails in any project that has a project below it,
  whatever that one applies, and `ignoredProjects` does not help. Move the library into a module of its own with no
  project below it, or turn isolated projects off. A floor above 22 compiles, and then `apiBuild` fails with
  "Unsupported class file major version", because the validator reads class files with ASM 9.6, which knows Java
  up to 22. A newer ASM in the library's script fixes it; `bcv-rt-jvm-cp` is the validator's own configuration, whose
  name the framework does not promise:

  ```kotlin
  dependencies { "bcv-rt-jvm-cp"("org.ow2.asm:asm-tree:9.9") }
  ```

- **A convention of the library's own,** in its build logic, can set what its modules share, such as the Java floor.
  With this plugin's marker, `<id>:<id>.gradle.plugin:<version>`, as a dependency it compiles `spartanBuild { }`.
  One that also uses `kotlin { }` or `apiValidation { }` needs the marker of `org.jetbrains.kotlin.jvm` or of
  `org.jetbrains.kotlinx.binary-compatibility-validator` as well, at the version this plugin brings.
- **One framework version.** The plugins of the framework work together at one version only. A build that applies this
  plugin with a `build-base` of another version fails when the plugin is applied, with a message that names both
  versions.

## The publishing plugin

`build-publishing` publishes a module to Maven Central, signed: `io.github.spartanlaboratories.build.publishing`. The
module is a Kotlin/JVM library, a Gradle plugin written in Kotlin, or a Gradle version catalog; the first two go with
their sources and their API reference. The plugin applies the base plugin, Dokka and
`com.vanniktech.maven.publish.base`, in that order, and adds five blocks to `spartanBuild`. It brings no Kotlin plugin,
so a library applies it beside the JVM library plugin, in either order:

```kotlin
plugins {
    id("io.github.spartanlaboratories.build.jvm-library")
    id("io.github.spartanlaboratories.build.publishing")
}

spartanBuild {
    repository { url = "https://github.com/SpartanLaboratories/Sample" }
    pom { description = "What the library does, in a sentence." }
    apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
}
```

These three values are required, and a version catalog needs no footer. Every other setting has a default or is
optional:

| Setting | Default | What it says |
|---|---|---|
| `repository.url` | required | the module's repository on GitHub, `https://github.com/<owner>/<repository>` with nothing after it |
| `repository.sourceRef` | `HEAD`, GitHub's name for the default branch | the branch, tag or commit the API reference's source links lead to |
| `pom.name` | the project's name | the module's name, and a plugin marker's where its declaration states none |
| `pom.description` | required | what the module does, in a sentence, and a plugin marker's description where its declaration states none |
| `pom.inceptionYear` | none | the year the module was begun |
| `pom.license.name`, `pom.license.url` | `Apache-2.0` and the address of its text | the licence; a module under another one sets both |
| `pom.developer.id`, `pom.developer.name`, `pom.developer.url` | `SpaSinghOut`, `Spartak Singh` and the GitHub page of the `id` | the developer; another `id` needs a `name` |
| `pom.organization.name`, `pom.organization.url` | none | the organization behind the module |
| `apiDocs.styleSheets` | the `.css` files directly in `docs/dokka/styles` at the root, if there are any | the style sheets of the API reference |
| `apiDocs.assets` | the files directly in `docs/brand` at the root, if there are any | the files the style sheets refer to, such as the logo |
| `apiDocs.footer` | required for a library and a Gradle plugin, unless Dokka's own `footerMessage` is set | the text at the foot of every page, which may hold HTML |
| `checks.loggingBackend.enabled` | `true` | whether `check` runs the logging-backend check |
| `checks.loggingBackend.additionalBarredModules` | none | the modules, as `group:module`, that the logging-backend check bars beside the framework's own |
| `checks.releaseMetadata.strictPins` | none | each dependency, as `group:module`, that the module pins with `strictly`, to the version it pins; a value may be a provider; no effect on a version catalog |
| `checks.releaseMetadata.failOnCatalogSnapshots` | `true` | for a version catalog, whether the release-metadata check fails a release with a `-SNAPSHOT` version in an entry; the release of a library or a Gradle plugin always fails on a snapshot dependency |
| `checks.umbrellaJars.modules` | none | for an umbrella module, the folders under the settings directory of the modules its jars fold in |
| `testFixtures.publication` | none | what the publication does with the module's test fixtures: `KEPT_OUT` leaves them out, and `PUBLISHED`, which is experimental, publishes them on purpose; unset, they are published as Gradle publishes them; no effect on a version catalog |

On `apiDocs.styleSheets` and `apiDocs.assets`, `from(…)` adds to the default, and `setFrom(…)` and `=` replace it. The
fourth block, `checks`, holds the settings of the published-output checks:

```kotlin
spartanBuild {
    checks {
        loggingBackend {
            enabled = false
            additionalBarredModules.add("org.example:backend")
        }
        releaseMetadata { strictPins.put("org.example:core", "1.0.0") }
        umbrellaJars { modules.addAll("core", "stats") }
    }
}
```

A required value that is missing, or an address of another form, fails only the builds that need it, with a message that
names the setting: the POM needs the address and the description, and the API reference needs the footer. `check` makes
both, in a version catalog the POM alone; a build that compiles or runs the tests makes neither.

- **What is published** of a library is its jar, its sources jar, its API reference as the javadoc jar, its POM and
  Gradle's module metadata, under the project's name and Gradle's own `group` and `version`; the next two bullets say it
  of the other two kinds.
  `./gradlew publishToMavenCentral` uploads them and does not release them, whatever Gradle property is set.
  `./gradlew publishAndReleaseToMavenCentral` also releases them, and waits until Central has validated them: for 15
  minutes at most, or for as many seconds as the Gradle property `SONATYPE_CLOSE_TIMEOUT_SECONDS` says. A build that
  fails there can still end in a release, so read the deployment's state on the
  [Central Portal](https://central.sonatype.com/publishing/deployments) before you upload again. One build uploads all
  its modules as one deployment, which a release of any module releases whole, so a build that releases another module
  and uploads the module without its release fails before any task runs. With Gradle's isolated projects the plugin
  cannot see another module's tasks, so there an upload without the release fails in any build of more than one project.
  An upload at a `-SNAPSHOT` version goes to Central's repository of snapshots and is not part of the deployment, as
  long as the version is set before the script's `afterEvaluate` actions run: the Maven publish plugin chooses the
  repository by the version then, and a version set later is uploaded with the deployment.
- **A Gradle plugin** written in Kotlin is published with the marker of each plugin the module declares, by which a
  build finds the module from the plugin's id:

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
      kotlinFloor = "2.4.0"
      repository { url = "https://github.com/SpartanLaboratories/Sample" }
      pom { description = "What the module does, in a sentence." }
      apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
  }
  ```

  The publications are Gradle's own. `pluginMaven` has the files a library has, and each `<name>PluginMarkerMaven` is a
  marker, a POM alone. The marker's group id is the plugin's id, so the id has to lie in a namespace that the account at
  Maven Central owns.

  A marker's POM takes its name from the declaration's `displayName` and its description from the declaration's
  `description`, and each that is missing or blank from `pom.name` or `pom.description`. A value that a script sets on
  every POM, as in `mavenPublishing { pom { } }`, reaches the markers too and wins over a declaration.

  The plugin's class may be `internal`, since Gradle finds it by its name, and is then not in the API reference. A
  public one needs KDoc on its `apply` too, or the reference fails.

  `mavenPublishing { coordinates(…) }` gives `pluginMaven` its group id and its artifact id, and
  `mavenPublishing { configure(GradlePlugin(…)) }` chooses its jars. The module has no publication beside Gradle's own:
  another one fails the build.

  A module with `kotlin-dsl` is a Gradle plugin module too. With plugins that are classes it is published as it is, with
  this plugin and without the JVM library plugin. `kotlin-dsl` comes from the Gradle Plugin Portal, which
  [the settings script](#the-settings) then names, and the module sets its Java floor as the module with the Kotlin
  plugin alone does, below. A precompiled script plugin, a `.gradle.kts` file in the main sources, is refused by name.
- **A version catalog** is published as its TOML file, its POM and Gradle's module metadata, through the publication
  `maven`:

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

  A catalog has no jar, so it needs no footer and has neither the API reference nor the checks of the jar. That holds
  also where the module has Kotlin for tests of its own, whose classes are published nowhere. A root script with one API
  reference over the modules leaves the catalog out of its list.

  The release-metadata check fails a release whose catalog has an entry that asks for a `-SNAPSHOT` version. A catalog
  that names a snapshot on purpose, or holds a line the check cannot read, turns that rule off:

  ```kotlin
  spartanBuild { checks { releaseMetadata { failOnCatalogSnapshots = false } } }
  ```

- **Test fixtures.** Where a library or a Gradle plugin module applies Gradle's plugin `java-test-fixtures`, Gradle
  publishes the source set `testFixtures` with the module, as variants of its own that a POM cannot hold.
  `testFixtures.publication` says what the module means to do with them. `KEPT_OUT` leaves them out of the publication:

  ```kotlin
  import com.spartanlabs.build.publishing.TestFixturesPublication

  plugins {
      alias(spartan.plugins.build.jvm.library)
      alias(spartan.plugins.build.publishing)
      `java-test-fixtures`
  }

  spartanBuild { testFixtures { publication = TestFixturesPublication.KEPT_OUT } }
  ```

  The other modules of the build can still use them, with `testFixtures(project(":core"))`. The published test fixtures
  of another module cannot: whoever takes those would be asked for fixtures that nobody publishes, and no check sees it.

  `PUBLISHED` publishes them on purpose, for the tests of a consumer, who asks for them by the coordinates the module is
  published under: `testImplementation(testFixtures("com.example:sample:1.0.0"))`. It is experimental, so a script that
  names it opts in:

  ```kotlin
  import com.spartanlabs.build.ExperimentalSpartanBuildApi
  import com.spartanlabs.build.publishing.TestFixturesPublication

  plugins {
      alias(spartan.plugins.build.jvm.library)
      alias(spartan.plugins.build.publishing)
      `java-test-fixtures`
  }

  @OptIn(ExperimentalSpartanBuildApi::class)
  spartanBuild { testFixtures { publication = TestFixturesPublication.PUBLISHED } }
  ```

  Fixtures published on purpose are part of what the module offers others. They are in the API reference, so each public
  declaration needs KDoc, and they compile in the explicit API mode of the main source. The two floors' checks read
  their classes and the libraries they bring a consumer's tests, and the logging-backend check reads their runtime
  classpath. The API dump leaves them out, so `apiCheck` does not see a change in them. A script leaves the reference or
  the explicit API mode out in the tools' own settings:

  ```kotlin
  import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
  import org.jetbrains.kotlin.gradle.tasks.KotlinCompile

  plugins {
      alias(spartan.plugins.build.jvm.library)
      alias(spartan.plugins.build.publishing)
      `java-test-fixtures`
  }

  dokka { dokkaSourceSets.named("testFixtures") { suppress = true } }
  tasks.named<KotlinCompile>("compileTestFixturesKotlin") { explicitApiMode = ExplicitApiMode.Disabled }
  ```

  A mode set there wins, unless something has made that compile task before the script says `PUBLISHED`, such as a
  `tasks.withType<KotlinCompile> { … }` above it or in a convention plugin. The script then says `PUBLISHED` in its
  body and sets the mode in an `afterEvaluate`. Nothing may read the mode of that task before the plugin has set it,
  neither the script above its `PUBLISHED` nor an action registered before the publishing plugin came: the reading
  makes the mode final, and the build fails.

  Where a module's coordinates differ from the group and the name of its project, its fixtures carry both: the
  coordinates for a consumer, and the project's for the other modules of the build. Gradle then refuses a consumer that
  uses the fixtures of two modules whose projects share a group and a name, such as `:x:core` and `:y:core`. It also
  refuses to add the coordinates where something resolves a class path that holds the fixtures, such as
  `testRuntimeClasspath`, or reads the artifacts of the module's publication, while the module is still being
  configured. A project with the group and the name of its artifact meets neither; `settings.gradle.kts` sets the name.

  Unset, Gradle publishes the fixtures as it always does, and the framework adds nothing to them. The setting is final
  once the script and its `afterEvaluate` actions have run, or once one of those actions has read what the module
  publishes.
- **The published-output checks** look at what the module publishes. Each fails with a message that names what it
  found, and writes a line under `build/reports/` when it passes. A check whose inputs have not changed does not run
  again, and its result can come from Gradle's build cache:
  - `verifyJavaFloor`: no class of the module's jar or of its runtime classpath is for a Java above `javaFloor`, and
    every library variant of its module metadata declares `javaFloor` as `org.gradle.jvm.version`. Classes under
    `META-INF/versions/` are held to `javaFloor` too, except those in the folder of a release above it, which only a
    runtime of that release or newer loads. A floor below 11 fails it.
  - `verifyKotlinFloor`: nothing a consumer's compiler reads is above the major and minor number of `kotlinFloor`: the
    classes and module files of the module's jar, the `kotlin-stdlib` its consumers compile against, and what its `api`
    and `compileOnlyApi` dependencies expose, their standard library and their own Kotlin classes. A newer patch of the
    floor's line passes, and so does a missing standard library, but a class of a pre-release Kotlin compiler fails it
    at any version. `implementation` dependencies are not looked at. It names the dependency at fault.
  - `verifyNoLoggingBackend`: the runtime classpath holds no logging backend, which the check knows by the framework's
    list of modules, by `additionalBarredModules` and by the files of slf4j's providers. A published module leaves the
    choice of a backend to the application, and puts the one of its tests in `testRuntimeOnly`.
  - `verifyReleasableMetadata`: the module metadata is at the version published, asks for no `-SNAPSHOT` version at a
    release version, carries each pin of `strictPins` as `strictly`, and matches the release tag when there is one. Of
    a version catalog it asks for the version and the tag, and, while `failOnCatalogSnapshots` is true, that no entry of
    the published file asks for a `-SNAPSHOT` version at a release version.
  - `verifyTestFixturesPublication`: the publication does with the module's test fixtures what
    `testFixtures.publication` says. With `KEPT_OUT` the module metadata has no variant of test fixtures, whoever added
    it, and with `PUBLISHED` it has at least one that a consumer's tests can use. The check knows such a variant by its
    name, which starts with `testFixtures`, or by a capability whose name ends in `-test-fixtures` and is not the one
    the module is published under.
  - `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar`, for a module that folds others into one artifact: its
    sources jar holds every Kotlin file of the modules of `umbrellaJars.modules`, and its javadoc jar the pages of
    each. A name in `umbrellaJars.modules` that is no folder under the settings directory fails both. The module's own
    script folds them in.

  `check` runs the Java-floor, Kotlin-floor, release-metadata and test-fixtures checks always, the logging-backend check
  while `enabled` is true, and the two umbrella checks while `modules` holds a module. The Kotlin-floor and the
  test-fixtures check have no switch of their own: each is part of `check` in every module that publishes a jar, and is
  skipped while its setting, `kotlinFloor` or `testFixtures.publication`, is unset. So `check` also builds the jar, the
  sources jar and the module metadata, and the javadoc jar while the umbrella checks run. Every publication, to Maven
  Central, to Maven Local or to a repository of the script, runs the release-metadata check and, in a module that
  publishes a jar, the test-fixtures check first, and a failure of either stops the upload. Any other check that is off
  is not part of `check`. A check that is off is skipped when it is run, and builds nothing it would read.

  Where a module publishes its test fixtures on purpose, the Java-floor and Kotlin-floor checks read them and their
  libraries too, and the logging-backend check reads their runtime classpath. A finding says when it is on a class path
  of the test fixtures. A file of no module there, such as Gradle's own API, is passed over, since no consumer gets it.
  `checks.loggingBackend.enabled` and `additionalBarredModules` hold for the module and its fixtures alike.

  A Gradle plugin module has the same checks as a library, on the module metadata of `pluginMaven`. In a version catalog
  `check` runs the release-metadata check alone.
- **The release tag** is the Gradle property `spartanBuild.releaseTag`, which a release passes, as in
  `./gradlew publishAndReleaseToMavenCentral -PspartanBuild.releaseTag=v1.0.0`. The release-metadata check accepts the
  version, `v` and the version, or the module's artifactId, `-` and the version, such as `sample-1.0.0`. Any other tag, an
  empty one included, fails it, and without the property it compares no tag. The third form is for a build that runs
  one module's check alone, `./gradlew :sample:verifyReleasableMetadata -PspartanBuild.releaseTag=sample-1.0.0`: in a
  build of several modules each module compares the tag with its own name. A build with another tag reuses the
  configuration cache, and the check sees the new tag.
- **A module with the Kotlin plugin alone**, without the JVM library plugin, has the checks too. Kotlin compiles it for
  the toolchain's Java, 21 by default, so the Java-floor check fails it until its script compiles for `javaFloor`, 11
  by default:

  ```kotlin
  plugins {
      kotlin("jvm")
      alias(spartan.plugins.build.publishing)
  }

  kotlin { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_11 } }
  tasks.withType<JavaCompile>().configureEach { options.release = 11 }
  ```

  `kotlin("jvm")` has no version here because the script stands below
  [the root script of a library of several modules](#the-root-script-of-a-library-of-several-modules), which brings the
  Kotlin plugin; a library of one module writes `kotlin("jvm") version spartan.versions.kotlin`.

  With a `kotlinFloor` set, its script sets `coreLibrariesVersion` and the `languageVersion` itself, since the setting
  moves neither without the JVM library plugin.

- **The signing key and the account** are no settings. They are the Gradle properties `signingInMemoryKey` and
  `signingInMemoryKeyPassword`, and `mavenCentralUsername` and `mavenCentralPassword`, in the user's Gradle home or as
  `ORG_GRADLE_PROJECT_…` variables. Without a key a `-SNAPSHOT` version is published unsigned, and publishing any other
  version fails.
- **The API reference** is Dokka's, from `./gradlew dokkaGeneratePublicationHtml`. A warning fails it, such as one for a
  public declaration without KDoc or for a link that leads nowhere. Dokka reads the sources at the Kotlin versions the
  module compiles at, which the JVM library plugin takes from `spartanBuild`. Dokka reads Java's own classes from the
  JDK that runs Gradle, not from the toolchain, and reports a type that JDK does not have as unresolved: a module that
  uses the API of Java 21 needs Gradle on a JDK 21 or newer. Each declaration links to its source on GitHub, except in a
  module whose sources are outside the settings directory, which has no links. A link to a branch shows the branch as it
  is when the reader follows it, where the line may have moved since the release. The test fixtures of a module are in
  its reference only where the module publishes them on purpose. In a version catalog the task is skipped, unless the
  script sets `enabled = true` on Dokka's publication.
- **What a script can still set.** A value that a script sets in Dokka's `dokka { }`, or on a POM in Gradle's
  `publishing { }` or in `mavenPublishing { pom { } }`, wins over the setting. What a script adds there,
  a licence, a developer, a style sheet, an asset or a source link, comes beside that of the settings, not in its place.
  What the POM's settings do not cover goes in `customize`:

  ```kotlin
  spartanBuild {
      pom { customize { issueManagement { url = "https://github.com/SpartanLaboratories/Sample/issues" } } }
  }
  ```

- **The library's publication** is the plugin's, and its name is `maven`. A version catalog's has the same name, and a
  Gradle plugin module's are Gradle's own, as [**A Gradle plugin**](#the-publishing-plugin) above says. A script that
  itself makes a publication of that name fails; a library's message says what to call instead. A script states other
  coordinates with `mavenPublishing { coordinates(…) }`, and chooses the jars with
  `mavenPublishing { configure(KotlinJvm(…)) }`, whose types are in `com.vanniktech.maven.publish`. It leaves out
  `java { withJavadocJar() }`, because the API reference is the javadoc jar: with both, `check` passes and publishing
  fails. A second publication needs an `artifactId` of its own: with the library's coordinates the two overwrite each
  other, and Gradle only warns.

  A script does not call `publishToMavenCentral()` or `signAllPublications()` in `mavenPublishing { }`: the plugin calls
  both, and a second call fails with "The value for this property is final and cannot be changed any further."

  A module does not apply `com.vanniktech.maven.publish` as well: this plugin applies its base,
  `com.vanniktech.maven.publish.base`, and the full plugin reads Gradle properties of its own. With
  `mavenCentralPublishing=true` or `signAllPublications=true` it makes one of the two calls again, and the build fails
  while the plugins are applied, with the same message; its `POM_*` properties set the POM over the settings.
- **A convention of the library's own,** in its build logic, can state what its modules share, such as the address and
  the footer. With this plugin's marker, `<id>:<id>.gradle.plugin:<version>`, as a dependency it compiles
  `spartanBuild { }` and the five blocks. One that also uses `dokka { }` or `mavenPublishing { }` needs the marker of
  `org.jetbrains.dokka` or of `com.vanniktech.maven.publish` as well, at the version this plugin brings.
- **A library of several modules.** When the root script names this plugin, or Dokka for one API reference over the
  modules, it names both plugins above, with `apply false`. Without those lines the build of the modules fails, because
  a plugin the root script names does not see the Kotlin plugin a module brings. The script, with the root's own API
  reference, is in [The root script of a library of several modules](#the-root-script-of-a-library-of-several-modules).
- **What the plugin does not publish:** a Kotlin Multiplatform module, a platform, a Gradle plugin module without
  Kotlin, one that declares no plugin, one with `com.gradle.plugin-publish`, with `automatedPublishing` set to `false`,
  with a precompiled script plugin in a `.gradle.kts` file or with a publication beside Gradle's own, a module that is a
  Gradle plugin and a version catalog at once, and, version catalogs aside, any other module without the Kotlin JVM
  plugin. Each fails once its script has run, with a message that says what the module is and, where there is a way out,
  what to do.
- **One framework version.** As with the JVM library plugin, a `build-base` of another version fails the build when the
  plugin is applied.

## The version catalog

`build-catalog` is the framework's Gradle version catalog: `io.github.spartanlaboratories:build-catalog:<version>`, a
`.toml` file with `toml` packaging and no jar. It holds the versions the framework's conventions use, the plugins of the
tools the framework carries and three libraries for a library's tests, and the framework's three plugins at the
framework's own version, so a library takes all of them from one pin.

A library imports it in its settings under a name of its own choosing, as in [The settings](#the-settings), and applies
a plugin by its alias, as in [A module](#a-module):

| Alias | Accessor, for a catalog named `spartan` | What it is |
|---|---|---|
| `build-base` | `spartan.plugins.build.base` | [the base plugin](#the-base-plugin), at the framework's version |
| `build-jvm-library` | `spartan.plugins.build.jvm.library` | [the JVM library plugin](#the-jvm-library-plugin), at the framework's version |
| `build-publishing` | `spartan.plugins.build.publishing` | [the publishing plugin](#the-publishing-plugin), at the framework's version |
| `kotlin-jvm` | `spartan.plugins.kotlin.jvm` | the Kotlin JVM plugin |
| `dokka` | `spartan.plugins.dokka` | Dokka |
| `detekt` | `spartan.plugins.detekt` | detekt |
| `binary-compatibility-validator` | `spartan.plugins.binary.compatibility.validator` | the binary-compatibility validator |
| `vanniktech-maven-publish` | `spartan.plugins.vanniktech.maven.publish` | the Maven publish plugin |
| `junit-bom` | `spartan.junit.bom` | JUnit's BOM |
| `kotlin-test-junit5` | `spartan.kotlin.test.junit5` | `kotlin-test` on JUnit 5 |
| `logback-classic` | `spartan.logback.classic` | logback, for a library's tests |
| each version's alias, such as `kotlin` | `spartan.versions.kotlin` | the version the conventions use |

From `1.0.0` the coordinates and the alias names are part of the framework's API: an alias removed or renamed is a
major release, and a new alias a feature release. The versions the entries hold are not promised: they move with the
framework's releases.

## The markers

`markers-core` holds the organization's markers: the annotations a library puts on its seams to state their stability
tier. Its one annotation so far, `@SupportedExtension` in the package `com.spartanlabs.annotation`, marks a seam of the
Supported Extension tier: an extension point for a likely but non-core need, which consumers may implement or call. A
declaration that carries it changes incompatibly only in a major release, as Stable Core does, and it needs no opt-in.

The coordinates are `io.github.spartanlaboratories:markers-core:<version>`. It is a Kotlin Multiplatform library with
one target, the JVM, whose classes are `io.github.spartanlaboratories:markers-core-jvm`: a Gradle build that depends on
`markers-core` is sent to them by the module metadata, and a Maven build, or any build that reads only the POM, gets them
through the root POM's one dependency.

```kotlin
dependencies {
    api("io.github.spartanlaboratories:markers-core:1.0.0")
}
```

The dependency is `api` because the annotation appears on the library's own public API, which its consumers compile
against. More targets, JavaScript and Wasm among them, are
[#20](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20).

The markers have their own version line, `markersVersion` in `gradle.properties`, and their own changelog,
[`markers-core/CHANGELOG.md`](markers-core/CHANGELOG.md). What they promise:

- The annotation's name, package, targets and retention, and the coordinates `markers-core` and `markers-core-jvm`, are
  Stable Core: a change to any of them is a major release of the markers line.
- The classes run on Java 11: they are Java 11 bytecode, and the JVM variants declare Java 11.
- A Kotlin 2.2.0 compiler reads them: they are compiled at language and API version 2.3 and depend on `kotlin-stdlib`
  2.3.0.
- Raising either floor, the Java release or the oldest Kotlin compiler that reads them, is a major release of the markers
  line.

## Building

Gradle needs a JDK 21 on the machine: the build finds it with Gradle's toolchain detection and never downloads one.

    ./gradlew build

builds the repository, runs the gating, component and deterministic tests of `build-base`, `build-jvm-library`,
`build-publishing` and `test-harness`, the gating tests of `build-catalog` and `acceptance-tests` and the gating and
component tests of `markers-core`, compiles the markers' shared sources for JavaScript in `markers-core-commoncheck`,
and also runs `build-logic`'s gating, component and deterministic tests.

    ./gradlew dokkaGeneratePublicationHtml

renders the API reference of the published modules into `build/dokka/html`. It has pages for `build-base`,
`build-publishing` and `markers-core`: `build-jvm-library` has no public API, and `build-catalog` has no code to
document. The project site serves it at `/api/` ([The project site](#the-project-site)).
[`CONTRIBUTING.md`](CONTRIBUTING.md) lists the other commands and how the build is laid out.

## Testing

`test-harness` is the repository's TestKit harness: it lets a test describe a sample build, run it as a nested Gradle
build and read what it produced. It is never published. The tests that start nested builds are not part of
`./gradlew build`:

    ./gradlew integrationTest e2eTest nonfunctionalTest

runs them. The first run downloads what the nested builds need, about 1.5 GB, into `build/testkit/home`, so it needs the
network; on a fast connection it takes about half an hour. A nested build runs on the JVM that runs the
test, which Gradle starts on the JDK 21 toolchain; started from an IDE on another JDK, the test fails with Gradle's "no
matching toolchains" message.

`./gradlew integrationTest` and `./gradlew nonfunctionalTest` also run `build-logic`'s own sets of those names. The
integration set runs the Pages workflow's assembly script with bash, on Linux alone (on another system that script's
tests are reported as skipped), and, on every system, applies the init script that makes CI's builds ask a mirror of
Maven Central first, in offline nested builds. The nonfunctional set starts no nested build: it checks the accessibility
of the project site's pages and that the site loads no code or style from another origin.

`acceptance-tests` holds the framework's acceptance tests, in the sets `gating`, `e2e` and `nonfunctional`. Its `e2e`
and `nonfunctional` tests take the framework as a library does: before those two sets run, the build publishes
`build-base`, `build-jvm-library`, `build-publishing` and `build-catalog` to each module's file repository,
`build/test-repo`, and the tests read those files and build sample libraries that apply the plugins by alias from the
published catalog; its gating tests read the module's own build files. The two sets check the plugin modules' jars, POMs
and plugin markers and the catalog; a library that gets every convention, publishes a signed release and is resolved by
a consumer; a library with a Kotlin floor that a consumer on an older Kotlin compiles against, and its publication on
the next Kotlin plugin; a library whose test fixtures the tests of a consumer use, and one that keeps them out; a Gradle
plugin and a version catalog that are published, signed and taken by a consumer; a module with `kotlin-dsl`; the root
scripts a library can and cannot have; two framework versions in one build; a library's own convention plugin; the
configuration cache and isolated projects; and the library this README describes, with every Kotlin snippet it shows. A
file repository proves the coordinates under the namespace, the markers' `pom` packaging, the catalog's files and every
file's POM metadata and checksums. The signatures of the framework's own files and Maven Central's acceptance of them
show only in a release.

## Continuous integration

`.github/workflows/ci.yml` runs the build, the API reference and the tests that start nested builds on every push and
pull request to `main`. [`CONTRIBUTING.md`](CONTRIBUTING.md#continuous-integration) says what each job runs and what a
change to the workflow has to keep. `.github/workflows/pages.yml` is the other workflow:
[The project site](#the-project-site).

## The project site

`website/` holds the project site's hand-written landing page: `index.html`, which shows no version number and links to
the releases page and to this README, a not-found page, `robots.txt` and `sitemap.xml`, the stylesheet, script and
favicon under `assets/`, and a `README.md` of maintainer notes that is not published. The site is at
<https://spartanlaboratories.github.io/SpartanLabsBuildFramework/>.

`.github/workflows/pages.yml` publishes it on each push to `main` and on demand. A build job renders the API reference
(`./gradlew dokkaGeneratePublicationHtml`), copies `website/` to the site's root, `docs/brand/` to `assets/brand/` and
`build/dokka/html` to `api/`, adds a `.nojekyll` file, and fails if the rendered reference is missing or has no pages for
a module with public API; a deploy job, the only job with the Pages permissions, deploys the result. So `/` is the landing
page and `/api/` is the API reference, which has pages for `build-base`, `build-publishing` and `markers-core`.

The repository's Pages source is a repository setting, set by hand outside the tree:

    gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow

(or Settings > Pages > Build and deployment > Source: GitHub Actions). Until it is set, each push to `main` runs the
workflow and its deploy job fails with "Ensure GitHub Pages has been enabled", and nothing is published. Once it is set,
the next push to `main`, or a run on demand, deploys the site.

`build-logic`'s tests check the workflow and the pages' links, run the workflow's assembly script with
`./gradlew integrationTest`, and check the pages' accessibility, and that the site loads no code or style from another
origin, with `./gradlew nonfunctionalTest`;
[`CONTRIBUTING.md`](CONTRIBUTING.md#the-project-site) says what a change to the site has to keep.

## Documentation

- State boards: [`docs/dashboards/`](docs/dashboards/index.html) shows the repository's systems as built at a named commit, with planned systems drawn dashed.
- Work boards: [`docs/plans/`](docs/plans/index.html) holds the plans, one folder per issue, and the boards that show how each issue's planning and development is going.

## Licence

Apache 2.0: see [`LICENSE`](LICENSE).
