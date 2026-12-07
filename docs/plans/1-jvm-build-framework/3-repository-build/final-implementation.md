# Issue #3 — The repository's own build (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-3-repository-build`.

## As built

### Repository files

- The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte
  from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names.
- `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks; `.gitattributes` the five lines of the plan.
- `gradle.properties` holds the ten entries of plan section 5.3, each with a comment.
- `gradle/libs.versions.toml` and `gradle/build.versions.toml` hold the entries of plan section 5.3, each file with a
  header comment.

### Build skeleton

- `docs/brand/spartan-laboratories-logo.png` is KotlinBottools' blob; `docs/dokka/styles/dokka-styles.css` is its blob
  with header lines 2 and 4 rewritten to name the SpartanLabsBuildFramework API reference and
  `buildframework.publication`.
- `settings.gradle.kts`: `pluginManagement` includes `build-logic` and resolves from Maven Central;
  `FAIL_ON_PROJECT_REPOS` with Maven Central; `buildLibs` from `gradle/build.versions.toml`; no `include`.
- `build-logic/settings.gradle.kts`: the Gradle Plugin Portal for plugins, Maven Central for dependencies, `libs` and
  `buildLibs` from the two catalog files.
- `build-logic/build.gradle.kts`: `kotlin-dsl`, the JDK 21 toolchain, the five marker dependencies built by `marker()`
  from `libs.plugins.*`, the test dependencies, the cacheable `generateBuildVersions` task (declared in the script) that
  writes `com.spartanlabs.buildlogic.BuildVersions` into `build/generated/buildVersions/kotlin`, added to `main` through
  the task's output provider, and the test tasks of plan section 5.5. Every `Test` task's `doFirst` adds the canary
  `ORG_GRADLE_PROJECT_buildframeworkCanary=planted`, replaces the environment with a copy without the
  `ORG_GRADLE_PROJECT_` keys, then adds `BUILDFRAMEWORK_TEST_ENVIRONMENT=filtered`; nothing is added at configuration.
  `gatingTest`'s description names the catalogs, the root files, the convention ids, the branding, the test JVMs'
  environment and the conventions applied together.
- `build.gradle.kts`: `base`, the Kotlin JVM plugin `apply false`, Dokka, the aggregate of plan section 5.3, and `check`
  depending on `build-logic`'s `check`. `./gradlew help` runs and stores a configuration-cache entry.

### Spike

The first run, `./gradlew :build-logic:compileKotlin`, resolved the five marker dependencies and their dependencies
from Maven Central and generated `BuildVersions.kt` with four constants. A throwaway test applied a throwaway script
plugin by id, then `java-gradle-plugin`, `org.jetbrains.kotlin.jvm`, `com.vanniktech.maven.publish.base`,
`org.jetbrains.dokka` (with no plugin-mode property), `dev.detekt` and the validator to one in-memory project, called
`configure(GradlePlugin(JavadocJar.Dokka("dokkaGeneratePublicationHtml"), SourcesJar.Sources()))`,
`publishToMavenCentral()`, `signAllPublications()`, `coordinates(...)` and `pom { }`, read `TaskInternal.onlyIf` and
`TaskInternal.requiredServices`, evaluated the project with `ProjectInternal.evaluate()` and read the POM through
`MavenPomInternal`. Every call passed. The test and the script plugin were deleted once the convention tests carried
their assertions.

| Assumption | Outcome |
|---|---|
| U1 | Holds: the publishing plugin's base plugin, its four calls and the validator apply, and the project evaluates with the Kotlin plugin and Dokka together. |
| U2 | Holds: Dokka 2.3.0 applies with no plugin-mode property. |
| U5 | Holds: a precompiled script plugin applies by its file-name id through `pluginManager.apply(...)`. |
| U6 | Holds: every dependency of the five carried plugins resolves from Maven Central. |
| U9 | Holds: the four internal reads exist on Gradle 9.7.1. |

Task names taken from the spike: the sources jar is `sourcesJar`, the javadoc jar `dokkaJavadocJar`, a publication's
signing task `sign<Publication>Publication` (`signPluginMavenPublication`, `signSamplePluginMarkerMavenPublication`),
and `publishToMavenCentral` is a task. Before evaluation a `java-gradle-plugin` module has no publication; after it,
`pluginMaven` carries the coordinates and POM and the marker publication keeps the plugin id as its group.

### Helpers

Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:

- `RepositoryBuild.kt`: the constants of plan section 5.4. The repository URL, branch, footer and brand paths are
  `REPOSITORY_URL`, `SOURCE_BRANCH`, `DOKKA_FOOTER`, `DOKKA_STYLESHEET_PATH` and `BRAND_LOGO_PATH`.
- `TestSet.kt`: the enum of the six sets (id, description, `startsNestedBuilds`, `taskName`, `packagePattern`,
  `taskDescription`, `nestedBuildTaskNames`) and `selectedByTest`.
- `TestSetsExtension.kt`: constructed with the project's `tasks`, `sourceSets`, `logger` and path (`projectPath`, a
  private `val`). `declare` first checks the call for a set declared before or twice in it, then registers each set's
  `Test` task with `tasks.register<Test>` (a task name another plugin already took fails there, with Gradle's own
  `InvalidUserDataException`), logs "buildframework: declared test set {} in {}" with the set's id and the project path once
  per set, and adds the gated sets' patterns to `test`'s filter with `isFailOnNoMatchingTests`.
- `TestKitHomeLock.kt`: the service, `registerTestKitHomeLock` (debug log inside the `registerIfAbsent` action, so only
  the registering call logs) and `configureNestedBuildTests` (by task name, through `tasks.withType<Test>().configureEach`).
- `PublicationDefaults.kt`: `organizationDefaults` (KotlinBottools' POM form for this repository), `themeDokka` (every
  Dokka source set has one source link, from the module's `src` directory to
  `<repository URL>/blob/main/<module>/src`) and `addTestRepository` (every task named `publish…ToTestRepository` depends on `deleteTestRepository`, wired through
  `tasks.configureEach` so no task is realised early).

Tests under `build-logic/src/test/kotlin/com/spartanlabs/testing/`: the support files `RepositoryFiles.kt` and
`CatalogFile.kt`; the deterministic `TestSetDeterministicTest` and `TestSetSelectionDeterministicTest`; the gating
`CatalogsGatingTest`, `RootBuildFilesGatingTest`, `BrandingGatingTest` and `TestEnvironmentGatingTest` (the marker
`BUILDFRAMEWORK_TEST_ENVIRONMENT` is `filtered` and no `ORG_GRADLE_PROJECT_` variable, the canary included, is in the
test JVM; it passes under both `gatingTest` and `test`). U10 holds: `kotlin.test` 2.5.0 compiles and
runs under the embedded Kotlin.

### Conventions

Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:

- `buildframework.kotlin-jvm.gradle.kts`: the Kotlin JVM plugin, `jvmToolchain(21)`, `implementation(kotlin("stdlib"))`.
- `buildframework.test-sets.gradle.kts`: `java`, the `testSets` extension (`TestSetsExtension` created with the
  project's `tasks`, `sourceSets`, `logger` and `path`), `test`'s `onlyIf` on a non-empty filter (the condition reads the task
  alone), `useJUnitPlatform()` on every `Test` task and the four JUnit dependencies from `BuildVersions`.
- `buildframework.nested-build-tests.gradle.kts`: `configureNestedBuildTests()`.
- `buildframework.plugin-module.gradle.kts`: section 5.2 of the plan; the Java floor and toolchain come from
  `RepositoryBuild`'s constants.
- `buildframework.publication.gradle.kts`: the base plugin with `publishToMavenCentral()`, `signAllPublications()`,
  `coordinates(...)` read at application and the organization's POM; the platform from `plugins.withId(...)` hooks;
  Dokka applied and themed for a Kotlin module; `addTestRepository()`.

Tests under `build-logic/src/test/kotlin/com/spartanlabs/testing/`: the support file `ConventionProjects.kt` (the four
internal reads each in one function); the component `KotlinJvmConventionComponentTest`,
`TestSetsConventionComponentTest`, `NestedBuildTestsConventionComponentTest`, `PluginModuleConventionComponentTest` and
`PublicationConventionComponentTest`; the gating `ConventionIdsGatingTest` and `ConventionsApplyGatingTest`. The
"sets no group" check of `ConventionIdsGatingTest` looks for a top-level `group =` line, since a task's indented
`group = "verification"` is no project group. `ConventionsApplyGatingTest` applies and evaluates the three module
shapes: an unpublished Kotlin module (`buildframework.kotlin-jvm`, `.test-sets`, `.nested-build-tests`), a Gradle plugin
module (`buildframework.plugin-module`, `.test-sets`, `.nested-build-tests`, `.publication`, one declared plugin) and a
version catalog module (`version-catalog`, `buildframework.publication`). `PublicationConventionComponentTest` asserts
that every Dokka source set, `main`, `test`, `javaMain` and `javaTest` among them, has one source link from the
module's `src` directory to `.../blob/main/module/src`. The spike's assertions
are carried by these classes; the spike test is deleted.

Beyond the behaviours of plan section 9, the test classes also assert:

| Set | Class | Also asserts |
|---|---|---|
| component | `TestSetsConventionComponentTest` | A set whose task name is already registered fails with `InvalidUserDataException`; two `declare` calls add both sets' patterns to `test`; a set task's description and `testClassesDirs` (the `test` source set's classes directories); `test` runs on the JUnit Platform; `declared` lists the sets in declaration order across calls; a `Test` task another plugin registers runs on the JUnit Platform. |
| component | `PublicationConventionComponentTest` | The POM's licence distribution and the developer's name and URL; `publishMavenPublicationToTestRepository` depends on `deleteTestRepository` and `publishMavenPublicationToMavenCentralRepository` does not; every Dokka source set's language and API version follow the compiler options; `reportUndocumented` on every Dokka source set; in a subproject, the stylesheet and logo resolve under the root project directory and every source set's link runs from `<root>/module/src` to `.../blob/main/module/src`; a Kotlin module with neither kind plugin has Dokka and no publication. |
| component | `TestEnvironmentComponentTest` (a class of its own) | The two assertions of `TestEnvironmentGatingTest`, in the JVM that runs the component set: the marker is `filtered` and no `ORG_GRADLE_PROJECT_` variable is present. |
| component | `PluginModuleConventionComponentTest` | In a subproject, the detekt baseline resolves under the root project directory. |
| gating | `RootBuildFilesGatingTest` | The root `check` depends on build-logic's `:check`; the Dokka aggregate's name, no module version, `failOnWarning`, stylesheet and logo paths and footer; the root settings set `FAIL_ON_PROJECT_REPOS` and every `repositories` block holds `mavenCentral()` alone; `.gitignore`'s negations `!**/src/main/**/build/` and `!**/src/test/**/build/` follow its `build/` line; `.gitattributes` keeps `gradlew` at LF, `*.bat` at CRLF and `*.jar` binary; the root settings import `gradle/build.versions.toml` as `buildLibs`. |
| gating | `ConventionIdsGatingTest` | Every set folder under `testing` (`support` aside) has its task in `build-logic/build.gradle.kts` and is selected by `test`. |
| deterministic | `TestSetDeterministicTest` | All six task descriptions. |

The declaration snippet in `CONTRIBUTING.md`, in `TestSetsExtension`'s KDoc and in the header comment of
`buildframework.test-sets.gradle.kts` carries `import com.spartanlabs.buildlogic.TestSet`, without which it does not
compile in a module script.

`TestSetsExtension.declare`'s KDoc says that a set declared before or twice in the call is found before any task is
registered, and that a task name another plugin already took fails with Gradle's own `InvalidUserDataException`.

### Prose

- `LICENSE`: KotlinBottools' blob, whose appendix already reads "Copyright 2026 Spartan Laboratories".
- `README.md`: the title, the purpose paragraph, **Status**, **Building**, the `## Documentation` section unchanged, and
  **Licence**.
- `CONTRIBUTING.md`: coding rules, build and test commands, `build-logic`'s five conventions, the catalogs, commit
  scopes and versioning.
- `CHANGELOG.md`: KotlinBottools' Keep a Changelog header, `## [Unreleased]` with one `### Added` entry.

### Verification

| Run | Outcome |
|---|---|
| `./gradlew build`, from an empty `build-logic/build` and no configuration-cache entry | Passes. The root `check` runs `:build-logic:check`, whose `test` runs 73 tests (gating 21, component 42, deterministic 10), all passing; `:build-logic:validatePlugins` passes. A configuration-cache entry is stored. |
| `./gradlew build` again | "Configuration cache entry reused"; every task up to date. |
| `./gradlew :build-logic:check` | Passes. |
| `./gradlew build` with `ORG_GRADLE_PROJECT_probe=one`, then `=two` | Both runs report "Configuration cache entry reused". With `ORG_GRADLE_PROJECT_signingInMemoryKey` set, `:build-logic:test --rerun` passes. |
| `./gradlew :build-logic:test --rerun`, with the tests above | Passes: 86 tests (gating 25, component 51, deterministic 10). |
| `./gradlew build`, with the tests above | Passes. |
| `./gradlew :build-logic:test --rerun`, with the source links, the environment filter's canary and marker, `TestEnvironmentGatingTest` and `ConventionsApplyGatingTest` | Passes: 91 tests (gating 30, component 51, deterministic 10). Before `themeDokka` and the filter were changed, the new source-link test failed (`javaMain` linked `src/javaMain/kotlin`) and `TestEnvironmentGatingTest` failed (`BUILDFRAMEWORK_TEST_ENVIRONMENT` was null). |
| `./gradlew :build-logic:test --rerun`, with `TestEnvironmentComponentTest` and the cases added beside it | Passes: 100 tests (gating 33, component 57, deterministic 10). |
| `./gradlew :build-logic:componentTest --rerun` | Passes; `TestEnvironmentComponentTest` passes under it. |
| `./gradlew build`, with the same tests | Passes. |
| `./gradlew :build-logic:gatingTest --rerun` | Passes; `TestEnvironmentGatingTest` passes under it. |
| `./gradlew build`, then again | Passes; the second run reports "Configuration cache entry reused". |
| `./gradlew dokkaGeneratePublicationHtml` | Passes. Dokka reports "publication does not have 1+ modules" and "got 0 moduleOutputDirectories", runs with `moduleVersion=null`, the theme files and the footer, and writes an empty `build/dokka/html`. |

The one deprecation the build reports comes from the machine, not the build: the JDK 21 that toolchain detection finds
here was auto-provisioned into the Gradle user home earlier, and Gradle 9.7.1 warns "Using toolchain … installed via
auto-provisioning without toolchain repositories. This behavior has been deprecated. This will fail with an error in
Gradle 10."

### The plan's assumptions

| Assumption | Outcome |
|---|---|
| U1 | Holds (stage `spike`; carried by `PublicationConventionComponentTest` and `PluginModuleConventionComponentTest`). |
| U2 | Holds: Dokka 2.3.0 applies with no plugin-mode property. |
| U3 (architecture A10) | Holds: the root aggregate runs with no member module and passes; its output directory is empty. |
| U4 | Holds on this machine, through a JDK 21 in the Gradle user home that an earlier build auto-provisioned; Gradle 9.7.1 marks that use deprecated, to fail in Gradle 10 (above). |
| U5 | Holds: each convention applies by its file-name id. |
| U6 | Holds: the five carried plugins resolve from Maven Central alone. |
| U7 | Holds as far as the configuration goes: Dokka runs with `moduleVersion=null`. No index is rendered while the aggregate has no module, so the rendered page is first seen when a module joins. |
| U8 | Holds: a changed `ORG_GRADLE_PROJECT_` variable reuses the configuration-cache entry. |
| U9 | Holds: the four internal reads exist on Gradle 9.7.1, each in one function of `ConventionProjects.kt`. |
| U10 | Holds: `kotlin-test-junit5` 2.5.0 compiles and runs under the embedded Kotlin 2.4.0. |

## Deviations

1. **`RepositoryBuild.NESTED_BUILD_TIMEOUT` is a `val` of type `java.time.Duration`, not a `const val`** (plan section
   5.4, "Mutability: constants are `const val`"). A `Duration` cannot be a compile-time constant; the value is immutable.
2. **`gradle.properties`' comments are new text** (plan section 5.3, "Each entry commented, as KotlinBottools' is").
   KotlinBottools' `gradle.properties` at `84ed6ea` has no comments, so there was none to copy; each entry carries a
   comment written for this repository.
3. **build-logic's gating task and `test` also declare `.gitignore` and `.gitattributes` as inputs** (plan section 5.5,
   which lists the files they read without them). `RootBuildFilesGatingTest` reads both, so a change to either reruns
   the tests.
4. **The test classes assert more than plan section 9 lists** (section 9's tables). The additions, listed under
   **Conventions** above, cover the behaviours sections 5.2 to 5.4 specify: the declaration's failures, the Dokka
   language and API versions and `reportUndocumented` on every source set, the full POM, the test repository's
   deletion, the theme, source-link and baseline paths in a subproject, a Kotlin module with no kind plugin (section 10),
   `declared`'s order, `useJUnitPlatform()` on any `Test` task, the root script's `check` and aggregate, the
   repositories mode and the root settings' `buildLibs`, the `.gitignore` negations and `.gitattributes` rules, each
   test set's task and its selection by `test`, and the environment filter in the component set's JVM, a class of its
   own, `TestEnvironmentComponentTest`.
