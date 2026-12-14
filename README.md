# SpartanLabsBuildFramework

The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers,
built here and published to Maven Central under `io.github.spartanlaboratories`.

## Status

Nothing is published yet, and no library can apply the framework: every build is `1.0.0-SNAPSHOT`, and Maven Central
takes no `-SNAPSHOT`.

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
| `javaFloor` | `11` | the oldest Java release the library runs on |
| `javaToolchain` | `21` | the JDK release that compiles and tests the library |
| `kotlinLanguageVersion` | `"2.5"` | the Kotlin language version the library compiles at |
| `kotlinApiVersion` | none | the Kotlin API version the library compiles against; unset, it is the language version |
| `experimentalMarker` | none | the library's own opt-in marker, by its fully qualified name |
| `testSets.packageRoot` | `"com.spartanlabs.testing"` | the package above every test set's |
| `testSets.packageSuffix` | none | the package between a test set's and the library's own |
| `staticAnalysis.configFile` | `config/detekt/detekt.yml` at the root, if it exists | the library's own detekt configuration |

The settings are read when a task needs them, so their order does not matter, with one exception: `javaToolchain`,
`testSets.packageRoot` and `testSets.packageSuffix` are final once read. A script that sets one of them after it was
read, for example by creating a test set's task, fails.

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
- **The Java floor, the Kotlin versions and the marker** are for the plugin that compiles the library, which is
  [the JVM library plugin](#the-jvm-library-plugin).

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
    kotlinLanguageVersion = "2.4"
    experimentalMarker = "sample.ExperimentalSampleApi"
}
```

| Setting | What the plugin does with it |
|---|---|
| `javaFloor` | Kotlin and Java compile for that Java release, and neither may use a newer Java API. Gradle publishes the release as `org.gradle.jvm.version` of the library's variants. It is a whole number from 11 to the newest release the Kotlin plugin knows |
| `kotlinLanguageVersion` | the Kotlin compiler's language version, which is also the version of the Kotlin metadata in the library's classes |
| `kotlinApiVersion` | the Kotlin compiler's API version; until it is set, the compiler takes the language version, also one a script sets in Kotlin's own block |
| `experimentalMarker` | the annotation whose declarations the API check leaves out of the dump, named with its package; one nested in a class is written with `$` before its own name, such as `sample.Api\$Marker` in a Kotlin script, since with a dot it is accepted and leaves nothing out |

A value that is not valid fails every build that needs it, with a message that names the setting. A build that compiles
needs the floor and the Kotlin versions; the marker is needed only when `apiBuild` runs. A build that needs none of the
values, such as `help`, still runs. A Kotlin version is valid when the Kotlin plugin knows it, and a marker when it is a
name with a package. The plugin checks no more: a floor above the JDK that compiles, an API version above the language
version and a language version the compiler no longer supports fail in the compiler's own words, and a marker that no
annotation has leaves nothing out of the dump and fails no build.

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
  follow that `jvmTarget`, and not `javaFloor`, so a script that sets it moves them together with the class files.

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
  it works, and the validator's own `ignoredProjects` setting leaves the lower project out of the check. A floor above
  22 compiles, and then `apiBuild` fails with "Unsupported class file major version", because the validator reads class
  files with ASM 9.6, which knows Java up to 22. A newer ASM in the library's script fixes it; `bcv-rt-jvm-cp` is the
  validator's own configuration, whose name the framework does not promise:

  ```kotlin
  dependencies { "bcv-rt-jvm-cp"("org.ow2.asm:asm-tree:9.9") }
  ```

- **One framework version.** The plugins of the framework work together at one version only. A build that applies this
  plugin with a `build-base` of another version fails when the plugin is applied, with a message that names both
  versions.

## Building

Gradle needs a JDK 21 on the machine: the build finds it with Gradle's toolchain detection and never downloads one.

    ./gradlew build

builds the repository, runs the gating, component and deterministic tests of `build-base`, `build-jvm-library` and
`test-harness`, and also runs `build-logic`'s tests.

    ./gradlew dokkaGeneratePublicationHtml

renders the API reference of the published modules into `build/dokka/html`. It has pages for `build-base` alone:
`build-jvm-library` has no public API.
[`CONTRIBUTING.md`](CONTRIBUTING.md) lists the other commands and how the build is laid out.

## Testing

`test-harness` is the repository's TestKit harness: it lets a test describe a sample build, run it as a nested Gradle
build and read what it produced. It is never published. The tests that start nested builds are not part of
`./gradlew build`:

    ./gradlew integrationTest e2eTest nonfunctionalTest

runs them. The first run downloads what the nested builds need, about 1.2 GB, into `build/testkit/home`, so it needs the
network; on a fast connection it takes five to seven minutes. A nested build runs on the JVM that runs the test, which
Gradle starts on the JDK 21 toolchain; started from an IDE on another JDK, the test fails with Gradle's "no matching
toolchains" message.

## Continuous integration

`.github/workflows/ci.yml` runs the build, the API reference and the tests that start nested builds on every push and
pull request to `main`. [`CONTRIBUTING.md`](CONTRIBUTING.md#continuous-integration) says what each job runs and what a
change to the workflow has to keep.

## Documentation

- State boards: [`docs/dashboards/`](docs/dashboards/index.html) shows the repository's systems as built at a named commit, with planned systems drawn dashed.
- Work boards: [`docs/plans/`](docs/plans/index.html) holds the plans, one folder per issue, and the boards that show how each issue's planning and development is going.

## Licence

Apache 2.0: see [`LICENSE`](LICENSE).
