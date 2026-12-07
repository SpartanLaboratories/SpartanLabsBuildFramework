# SpartanLabsBuildFramework

The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers,
built here and published to Maven Central under `io.github.spartanlaboratories`.

## Status

Nothing is published yet, and no library can apply the framework: every build is `1.0.0-SNAPSHOT`, and Maven Central
takes no `-SNAPSHOT`.

## Building

Gradle needs a JDK 21 on the machine: the build finds it with Gradle's toolchain detection and never downloads one.

    ./gradlew build

builds the repository and also runs `build-logic`'s tests.

    ./gradlew dokkaGeneratePublicationHtml

renders the API reference into `build/dokka/html`. No module is in the build yet, so it writes no page for now.
[`CONTRIBUTING.md`](CONTRIBUTING.md) lists the other commands and how the build is laid out.

## Documentation

- State boards: [`docs/dashboards/`](docs/dashboards/index.html) shows the repository's systems as built at a named commit, with planned systems drawn dashed.
- Work boards: [`docs/plans/`](docs/plans/index.html) holds the plans, one folder per issue, and the boards that show how each issue's planning and development is going.

## Licence

Apache 2.0: see [`LICENSE`](LICENSE).
