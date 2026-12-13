# SpartanLabsBuildFramework

The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers,
built here and published to Maven Central under `io.github.spartanlaboratories`.

## Status

Nothing is published yet, and no library can apply the framework: every build is `1.0.0-SNAPSHOT`, and Maven Central
takes no `-SNAPSHOT`.

## Building

Gradle needs a JDK 21 on the machine: the build finds it with Gradle's toolchain detection and never downloads one.

    ./gradlew build

builds the repository, runs the gating, component and deterministic tests of `test-harness` and also runs
`build-logic`'s tests.

    ./gradlew dokkaGeneratePublicationHtml

renders the API reference into `build/dokka/html`. No published module is in the build yet, so it writes no page for now.
[`CONTRIBUTING.md`](CONTRIBUTING.md) lists the other commands and how the build is laid out.

## Testing

`test-harness` is the repository's TestKit harness: it lets a test describe a sample build, run it as a nested Gradle
build and read what it produced. It is never published. The tests that start nested builds are not part of
`./gradlew build`:

    ./gradlew integrationTest e2eTest nonfunctionalTest

runs them. The first run downloads what the nested builds need, about 1 GB, into `build/testkit/home`, so it needs the
network; on a fast connection it takes two to three minutes. A nested build runs on the JVM that runs the test, which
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
