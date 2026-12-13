# Contributing to SpartanLabsBuildFramework

SpartanLabsBuildFramework follows the organization's [contributing guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md):
issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments. This file
adds what is specific to this repository.

## Coding rules

- Code follows the organization's policy and design manifesto.
- Tests sit in `com.spartanlabs.testing.<set>.*`, one package per test set: gating, component, integration,
  deterministic, e2e and nonfunctional. A module declares the sets it has, and each declared set has its own task
  (below).
- Every public declaration has KDoc.

## Build and test commands

Gradle runs on a JDK 21 or newer, and the build finds a JDK 21 on the machine for its toolchain: there is no toolchain
download.

| Command | What it does |
|---|---|
| `./gradlew build` | builds every module and runs its checks; the root `check` also runs `build-logic`'s tests |
| `./gradlew :build-logic:check` | `build-logic`'s own tests: its gating, component and deterministic sets |
| `./gradlew dokkaGeneratePublicationHtml` | the API reference, aggregated at the root; not part of `check` |
| `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it |
| `./gradlew integrationTest e2eTest nonfunctionalTest` | the sets that start nested builds, in each module that declares one; not on `check`; the first run downloads about 1 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes two to three minutes on a fast connection |
| `./gradlew :test-harness:test` | the harness's own gating, component and deterministic tests, which `build` also runs |

The root project has a task for each of the three sets that start nested builds. It runs nothing itself: it keeps the
set's name valid while no module declares the set. It also takes no test filter, so a filtered run names the module's
task:

    ./gradlew :test-harness:integrationTest --tests "*NestedBuildSmokeIntegrationTest"

A test that starts a nested build runs it on the JVM that runs the test. Gradle starts that JVM on the JDK 21 toolchain,
so under Gradle it is always a JDK 21. Started from an IDE on another JDK, the nested build fails with Gradle's "no
matching toolchains" message: run these tests through Gradle, or select a JDK 21 for the IDE's test run.

## Continuous integration

`.github/workflows/ci.yml` runs three jobs on every push and pull request to `main`, each on a fresh Linux runner with
a JDK 21:

| Job | Runs |
|---|---|
| `Build (gradlew build)` | `./gradlew build` |
| `API docs (Dokka)` | `./gradlew dokkaGeneratePublicationHtml` |
| `Plugin tests (TestKit)` | `./gradlew integrationTest e2eTest nonfunctionalTest` |

- **The jobs' names are a contract.** They are the checks that a ruleset on `main` requires. The ruleset is a repository
  setting, set by hand outside this tree, so a job is renamed only together with it. `build-logic`'s
  `WorkflowsGatingTest` checks the names, the commands and that every action is pinned.
- **A module joins the jobs without a change to the workflow**: the commands name no module, and Gradle runs a named
  task in every module that has it.
- **Every action is pinned** to the commit of a release, with the release in a comment on the same line. To move a pin,
  read the release's commit with `gh api repos/<owner>/<repository>/commits/<tag> --jq .sha` and change both.
  `setup-gradle` stays on its v5 line: from v6 on, its default caching is a separately licensed component.
- **A failed build or plugin-test job uploads its reports** as an artifact of the run.

## `build-logic`

The included `build-logic` build holds this repository's own conventions. It is never published. Each convention is a
separate concern, applied by id:

| Id | Applied by | Adds |
|---|---|---|
| `buildframework.kotlin-jvm` | an unpublished Kotlin/JVM module | the Kotlin JVM plugin, the JDK 21 toolchain, the standard library on `implementation` |
| `buildframework.plugin-module` | a Gradle plugin module | `java-gradle-plugin` and the Kotlin JVM plugin, language and API version 2.4, Java 17 bytecode, explicit API mode, the binary-compatibility validator, detekt, the standard library as `compileOnly` |
| `buildframework.test-sets` | any module with tests | the `testSets` extension, one `Test` task per declared set, `test`'s selection, the JUnit dependencies |
| `buildframework.nested-build-tests` | a module with a set that starts nested builds | the single-permit lock, the two TestKit system properties and the timeout on `integrationTest`, `e2eTest` and `nonfunctionalTest` |
| `buildframework.publication` | a published module | the publishing plugin with every choice explicit, signing, the POM, the Dokka theme, the `test` repository |

A module applies each concern once: the conventions apply no one another, and no two of them add the same thing.

A module declares its test sets in its script:

```kotlin
import com.spartanlabs.buildlogic.TestSet

testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION) }
```

## The test harness

`test-harness` is the repository's TestKit harness. It is never published, and its package is
`com.spartanlabs.testing.support.build`.

- A module whose tests start nested builds depends on it with `testImplementation(project(":test-harness"))` and
  applies `buildframework.nested-build-tests`.
- A sample's plugins come from `PluginSource.Injected` (the module's own classpath) or `PluginSource.Published` (file
  repositories at a version).
- The harness holds no expected value, so a test writes the ids, task names and versions out.
- A module whose tests depend on the harness compiles those tests at Kotlin API version 2.4 or lower: Gradle's own
  Kotlin standard library 2.4.0 is on their classpath beside the module's.
- The harness ships no logging backend. A module whose tests want logback adds it with `testRuntimeOnly` and names it
  as `test-harness`'s tests do, with a copy of `LogbackProviderSessionListener`, its `META-INF/services` file and a
  `testImplementation` of `junit-platform-launcher`: the listener sets the system property `slf4j.provider` only while
  slf4j binds, before any test runs. Set on a `Test` task, the property also reaches the copies of slf4j in Gradle's
  test worker and in the Tooling API, which cannot load logback and print an error, and every nested build.

## The catalogs

`gradle/libs.versions.toml` is published: it is the source of the framework's version catalog, so it holds the versions
the framework's conventions use and nothing else. `gradle/build.versions.toml` holds what only this repository's build
needs and is never published: the test harness's libraries and the versionless JUnit entries.

## Commit scopes

`build`, `ci` and `docs`, `test-harness` and `build-logic`, and the scopes the other modules add as they arrive.

## Versioning

- The framework line is set by `version` in the root `gradle.properties` and is shared by `build-base`,
  `build-jvm-library`, `build-publishing` and `build-catalog`. Its changes are recorded in the root `CHANGELOG.md`.
- The markers line is set by `markersVersion` in the same file and is shared by `markers-core` alone. Its changes are
  recorded in `markers-core/CHANGELOG.md`, which arrives with the markers module, and the root `CHANGELOG.md` names each
  markers release in one line.
- Every build is `1.0.0-SNAPSHOT` until the framework's first release, which moves both entries to `1.0.0`.
- A `build:` or `ci:` change moves no version.
