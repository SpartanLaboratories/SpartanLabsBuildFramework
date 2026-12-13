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
| `kotlinApiVersion` | `kotlinLanguageVersion` | the Kotlin API version the library compiles against |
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
- **The Java floor, the Kotlin versions and the marker** are for the plugin that compiles the library.

## Building

Gradle needs a JDK 21 on the machine: the build finds it with Gradle's toolchain detection and never downloads one.

    ./gradlew build

builds the repository, runs the gating, component and deterministic tests of `build-base` and `test-harness`, and also
runs `build-logic`'s tests.

    ./gradlew dokkaGeneratePublicationHtml

renders the API reference of the published modules, so far `build-base`, into `build/dokka/html`.
[`CONTRIBUTING.md`](CONTRIBUTING.md) lists the other commands and how the build is laid out.

## Testing

`test-harness` is the repository's TestKit harness: it lets a test describe a sample build, run it as a nested Gradle
build and read what it produced. It is never published. The tests that start nested builds are not part of
`./gradlew build`:

    ./gradlew integrationTest e2eTest nonfunctionalTest

runs them. The first run downloads what the nested builds need, about 1.2 GB, into `build/testkit/home`, so it needs the
network; on a fast connection it takes about four minutes. A nested build runs on the JVM that runs the test, which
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
