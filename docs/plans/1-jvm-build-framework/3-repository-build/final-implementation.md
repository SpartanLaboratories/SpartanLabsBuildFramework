# Issue #3 — The repository's own build (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-3-repository-build`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of each of the plan's assumptions (section 7), the
  follow-ups (section 6) and the known gaps (section 8).

## As built

### Repository files

- The Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`) is KotlinBottools' at `84ed6ea`, byte for byte
  from its repository blobs; `gradle-wrapper.jar` has the SHA-256 the plan names.
- `.gitignore` holds KotlinBottools' build-output and IDE-and-editor blocks, with two comments of its own in the first
  (deviation 7): one above `!gradle/wrapper/gradle-wrapper.jar`, saying the wrapper's jar is not ignored where a wider
  rule ignores jars, and one above the negations under `src/main` and `src/test`, saying a directory named `build`, `out`
  or `bin` there is a source package, not output. `.gitattributes` holds the five lines of the plan.
- `gradle.properties` holds the ten entries of plan section 5.3, each with a comment (deviation 2).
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
  the task's output provider, and the test tasks of plan section 5.5:
  - `gatingTest`, `componentTest` and `deterministicTest`, each selecting its set's package and failing on an empty run,
    and `test`, which runs the three packages and is on `check`. `gatingTest` and `test` declare the repository files the
    gating tests read as inputs, `.gitignore` and `.gitattributes` among them (deviation 3). `gatingTest`'s description
    names the catalogs, the root files, the convention ids, the branding, the test JVMs' environment and the conventions
    applied together; `componentTest`'s names the conventions applied by id to an in-memory project and not the
    environment check the task also runs ([known gap](consequences.md#8-known-gaps)).
  - Every `Test` task's `doFirst`, in this order, adds the canary `ORG_GRADLE_PROJECT_buildframeworkCanary=planted`,
    replaces the environment with a copy without the `ORG_GRADLE_PROJECT_` keys, then adds the marker
    `BUILDFRAMEWORK_TEST_ENVIRONMENT=filtered`. Nothing is added at configuration, so no `Test` task copies the
    environment before it runs.
- `build.gradle.kts`: `base`, the Kotlin JVM plugin `apply false`, Dokka, the aggregate of plan section 5.3, and `check`
  depending on `build-logic`'s `check`. `./gradlew help` runs and stores a configuration-cache entry.

### Spike

The carried plugins apply together to one in-memory project, and the project evaluates. `ConventionsApplyGatingTest`
applies `buildframework.plugin-module`, `.test-sets`, `.nested-build-tests` and `.publication` to a Gradle plugin module.
They bring `java-gradle-plugin`, `org.jetbrains.kotlin.jvm`, `com.vanniktech.maven.publish.base` with
`configure(GradlePlugin(JavadocJar.Dokka(RepositoryBuild.DOKKA_PUBLICATION_TASK), SourcesJar.Sources()))`,
`publishToMavenCentral()`, `signAllPublications()`, `coordinates(...)` and `pom { }`, `org.jetbrains.dokka`, `dev.detekt`
and the validator; the test then evaluates the project with `ProjectInternal.evaluate()`. Each convention applies by its
file-name id through `pluginManager.apply(...)`. No test project sets Dokka's plugin mode: Dokka 2.3.0 applies with none,
and the root `gradle.properties` sets it for the repository's own build. The four internal reads,
`ProjectInternal.evaluate()`, `TaskInternal.requiredServices`, `TaskInternal.onlyIf` and `MavenPomInternal`, each sit in
one function of `ConventionProjects.kt`.

The names the carried plugins give their tasks: the sources jar is `sourcesJar`, the javadoc jar `dokkaJavadocJar`, a
publication's signing task `sign<Publication>Publication` (`signMavenPublication`, `signPluginMavenPublication`,
`signSamplePluginMarkerMavenPublication`), and `publishToMavenCentral` is a task; `PublicationConventionComponentTest`
asserts the two jars, `signMavenPublication` and `publishToMavenCentral`. Before evaluation a `java-gradle-plugin`
module has no publication; after it, `pluginMaven` carries the coordinates and the POM, and the marker publication keeps
the plugin id as its group.

### Helpers

Under `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/`:

- `RepositoryBuild.kt`: the constants of plan section 5.4, `NESTED_BUILD_TIMEOUT` among them as a `Duration`
  (deviation 1). The repository URL, branch, footer and brand paths are `REPOSITORY_URL`, `SOURCE_BRANCH`,
  `DOKKA_FOOTER`, `DOKKA_STYLESHEET_PATH` and `BRAND_LOGO_PATH`. The POM's URL, its SCM URL and Dokka's source links
  follow `REPOSITORY_URL`; the POM's two SCM connection strings are written out in `organizationDefaults`.
- `TestSet.kt`: the enum of the six sets (id, description, `startsNestedBuilds`, `taskName`, `packagePattern`,
  `taskDescription`, `nestedBuildTaskNames`) and `selectedByTest`.
- `TestSetsExtension.kt`: constructed with the project's `tasks`, `sourceSets`, `logger` and path (`projectPath`, a
  private `val`). `declare` first checks the call for a set declared before or twice in it, then registers each set's
  `Test` task with `tasks.register<Test>` (a task name another plugin already took fails there, with Gradle's own
  `InvalidUserDataException`), logs "buildframework: declared test set {} in {}" with the set's id and the project path
  once per set, and adds the gated sets' patterns to `test`'s filter with `isFailOnNoMatchingTests`. Its KDoc states
  both failures.
- `TestKitHomeLock.kt`: the service, `registerTestKitHomeLock` (debug log inside the `registerIfAbsent` action, so only
  the registering call logs) and `configureNestedBuildTests`, which configures, through
  `tasks.withType<Test>().configureEach`, the `Test` tasks named `integrationTest`, `e2eTest` and `nonfunctionalTest`,
  and no other task.
- `PublicationDefaults.kt`: `organizationDefaults` (KotlinBottools' POM form for this repository), `themeDokka` and
  `addTestRepository` (every task named `publish…ToTestRepository` depends on `deleteTestRepository`, wired through
  `tasks.configureEach` so no task is realised early). `themeDokka` reads the stylesheet and the logo from the root
  project directory, sets the footer `DOKKA_FOOTER`, and gives every Dokka source set, `javaMain` and `javaTest` among
  them, one source link, from the module's `src` directory to `<REPOSITORY_URL>/blob/main/<module name>/src`. The
  address is built from the project's name, so it is right for a module whose directory sits directly under the root
  project directory, under that name; the function's KDoc states that precondition.

Tests under `build-logic/src/test/kotlin/com/spartanlabs/testing/`: the support files `RepositoryFiles.kt` and
`CatalogFile.kt`; the deterministic `TestSetDeterministicTest` and `TestSetSelectionDeterministicTest`; the gating
`CatalogsGatingTest`, `RootBuildFilesGatingTest`, `BrandingGatingTest` and `TestEnvironmentGatingTest`; and the
component `TestEnvironmentComponentTest` (deviation 5). The two environment classes assert that the marker
`BUILDFRAMEWORK_TEST_ENVIRONMENT` is `filtered` and that no `ORG_GRADLE_PROJECT_` variable, the canary included, is in
the JVM they run in: `TestEnvironmentGatingTest` runs in the JVMs of `gatingTest` and `test`,
`TestEnvironmentComponentTest` in those of `componentTest` and `test`.

### Conventions

Under `build-logic/src/main/kotlin/`, each opening with a comment block and grouped in regions:

- `buildframework.kotlin-jvm.gradle.kts`: the Kotlin JVM plugin, `jvmToolchain(21)`, `implementation(kotlin("stdlib"))`.
- `buildframework.test-sets.gradle.kts`: `java`, the `testSets` extension (`TestSetsExtension` created with the
  project's `tasks`, `sourceSets`, `logger` and `path`), `test`'s `onlyIf` on a non-empty filter (the condition reads the
  task alone), `useJUnitPlatform()` on every `Test` task and the four JUnit dependencies from `BuildVersions`. The
  declaration snippet in its header comment, in `TestSetsExtension`'s KDoc and in `CONTRIBUTING.md` carries
  `import com.spartanlabs.buildlogic.TestSet` (deviation 6).
- `buildframework.nested-build-tests.gradle.kts`: `configureNestedBuildTests()`.
- `buildframework.plugin-module.gradle.kts`: section 5.2 of the plan; the Java floor and toolchain come from
  `RepositoryBuild`'s constants.
- `buildframework.publication.gradle.kts`: the base plugin with `publishToMavenCentral()`, `signAllPublications()`,
  `coordinates(...)` read at application and the organization's POM; the platform from `plugins.withId(...)` hooks;
  Dokka applied and themed for a Kotlin module; `addTestRepository()`.

Tests under `build-logic/src/test/kotlin/com/spartanlabs/testing/`: the support file `ConventionProjects.kt`; the
component `KotlinJvmConventionComponentTest`, `TestSetsConventionComponentTest`,
`NestedBuildTestsConventionComponentTest`, `PluginModuleConventionComponentTest` and
`PublicationConventionComponentTest`; the gating `ConventionIdsGatingTest` and `ConventionsApplyGatingTest`. The "sets
no group" check of `ConventionIdsGatingTest` looks for a top-level `group =` line, since a task's indented
`group = "verification"` is no project group. `ConventionsApplyGatingTest` applies and evaluates the three module
shapes: an unpublished Kotlin module (`buildframework.kotlin-jvm`, `.test-sets`, `.nested-build-tests`), a Gradle plugin
module (`buildframework.plugin-module`, `.test-sets`, `.nested-build-tests`, `.publication`, one declared plugin) and a
version catalog module (`version-catalog`, `buildframework.publication`). `PublicationConventionComponentTest` asserts
that every Dokka source set, `main`, `test`, `javaMain` and `javaTest` among them, has one source link from the module's
`src` directory to `.../blob/main/module/src`.

Beyond the behaviours of plan section 9, the test classes also assert (deviation 4):

| Set | Class | Also asserts |
|---|---|---|
| component | `TestSetsConventionComponentTest` | A set whose task name is already registered fails with `InvalidUserDataException`; two `declare` calls add both sets' patterns to `test`; a set task's description and `testClassesDirs` (the `test` source set's classes directories); `test` runs on the JUnit Platform; `declared` lists the sets in declaration order across calls; a `Test` task another plugin registers runs on the JUnit Platform. |
| component | `PublicationConventionComponentTest` | The POM's licence distribution and the developer's name and URL; `publishMavenPublicationToTestRepository` depends on `deleteTestRepository` and `publishMavenPublicationToMavenCentralRepository` does not; every Dokka source set's language and API version follow the compiler options; `reportUndocumented` on every Dokka source set; in a subproject, the stylesheet and logo resolve under the root project directory and every source set's link runs from `<root>/module/src` to `.../blob/main/module/src`; a Kotlin module with neither kind plugin has Dokka and no publication. |
| component | `PluginModuleConventionComponentTest` | In a subproject, the detekt baseline resolves under the root project directory. |
| gating | `RootBuildFilesGatingTest` | The root `check` depends on build-logic's `:check`; the Dokka aggregate's name, no module version, `failOnWarning`, stylesheet and logo paths and footer; the root settings set `FAIL_ON_PROJECT_REPOS` and every `repositories` block holds `mavenCentral()` alone; `.gitignore`'s negations `!**/src/main/**/build/` and `!**/src/test/**/build/` follow its `build/` line; `.gitattributes` keeps `gradlew` at LF, `*.bat` at CRLF and `*.jar` binary; the root settings import `gradle/build.versions.toml` as `buildLibs`. |
| gating | `ConventionIdsGatingTest` | Every set folder under `testing` (`support` aside) has its task in `build-logic/build.gradle.kts` and is selected by `test`. |
| deterministic | `TestSetDeterministicTest` | All six task descriptions. |

### Prose

- `LICENSE`: KotlinBottools' blob, whose appendix already reads "Copyright 2026 Spartan Laboratories".
- `README.md`: its title and its `## Documentation` section as they were, with the purpose paragraph, **Status**,
  **Building** and **Licence** added. **Building** says that `./gradlew dokkaGeneratePublicationHtml` renders the API
  reference into `build/dokka/html` and, while no module is in the build, writes no page (deviation 8).
- `CONTRIBUTING.md`: coding rules, build and test commands, `build-logic`'s five conventions, the catalogs, commit
  scopes and versioning.
- `CHANGELOG.md`: KotlinBottools' Keep a Changelog header, `## [Unreleased]` with one `### Added` entry, whose last
  clause names the licence and `CONTRIBUTING.md`, then the README's purpose paragraph and its Status, Building and
  Licence sections (deviation 9).

### Verification

Each run is of the build as it stands.

| Run | Outcome |
|---|---|
| `./gradlew build :build-logic:test --rerun` | Passes. The root `check` runs `:build-logic:check`, `validatePlugins` among it; `:build-logic:test` runs 100 tests, none failing or skipped: gating 33, component 57, deterministic 10. |
| `./gradlew :build-logic:gatingTest --rerun :build-logic:componentTest --rerun :build-logic:test --rerun`, with `ORG_GRADLE_PROJECT_signingInMemoryKey` set | Passes: `gatingTest` runs the 33 gating tests, `componentTest` the 57 component tests and `test` all 100. `TestEnvironmentGatingTest` passes in the JVMs of `gatingTest` and `test`, and `TestEnvironmentComponentTest` in those of `componentTest` and `test`, so the variable reaches none of the three. |
| `./gradlew build` with `ORG_GRADLE_PROJECT_probe=one`, then again with `ORG_GRADLE_PROJECT_probe=two` | Both pass with every task up to date. The second reports "Configuration cache entry reused": the variable is no input of the entry. |
| `./gradlew dokkaGeneratePublicationHtml --rerun` | Passes, with no Dokka warning. At info level Dokka logs "skipping check - publication does not have 1+ modules" and "got 0 moduleOutputDirectories"; it runs with `moduleVersion=null`, `failOnWarning=true`, the stylesheet, the logo and the footer, and writes an empty `build/dokka/html`. |

The build reports one deprecation, which comes from the machine it ran on rather than from the build: the JDK 21 that
toolchain detection finds there was auto-provisioned into the Gradle user home by an earlier build, and Gradle 9.7.1
warns "Using toolchain … installed via auto-provisioning without toolchain repositories. This behavior has been
deprecated. This will fail with an error in Gradle 10." What that leaves open is a
[known gap](consequences.md#8-known-gaps).

## Deviations

1. **`RepositoryBuild.NESTED_BUILD_TIMEOUT` is a `val` of type `java.time.Duration`, not a `const val`** (plan section
   5.4, "Mutability: constants are `const val`"). A `Duration` cannot be a compile-time constant; the value is
   immutable. The 30-minute timeout is KotlinBottools'
   ([research, "What the organization's repositories already do"](research/README.md#what-the-organizations-repositories-already-do)).
2. **`gradle.properties`' comments are new text** (plan section 5.3, "Each entry commented, as KotlinBottools' is").
   [KotlinBottools' `gradle.properties` at `84ed6ea`](https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/gradle.properties)
   has no comments, so there was none to copy; each entry carries a comment written for this repository. The entries
   follow the libraries' root files as the parent's research surveys them
   ([`codebase-blast-radius.md`, section 4](../research/codebase-blast-radius.md#4-root-level-build-logic-that-every-multi-module-library-repeats)).
3. **build-logic's gating task and `test` also declare `.gitignore` and `.gitattributes` as inputs** (plan section 5.5,
   which lists the files they read without them). `RootBuildFilesGatingTest` reads both, so a change to either reruns
   the tests. The tasks follow KotlinBottools' `build-logic`
   ([research, "What the organization's repositories already do"](research/README.md#what-the-organizations-repositories-already-do)).
4. **The test classes assert more than plan section 9 lists** (section 9's tables). The additions, listed under
   **Conventions** above, cover the behaviours sections 5.2 to 5.4 specify: the declaration's failures, the Dokka
   language and API versions and `reportUndocumented` on every source set, the full POM, the test repository's
   deletion, the theme, source-link and baseline paths in a subproject, a Kotlin module with no kind plugin (section 10),
   `declared`'s order, `useJUnitPlatform()` on any `Test` task, the root script's `check` and aggregate, the
   repositories mode and the root settings' `buildLibs`, the `.gitignore` negations and `.gitattributes` rules, and each
   test set's task and its selection by `test`. The classes keep the approach of the research
   ([research, "Component tests of the conventions"](research/README.md#component-tests-of-the-conventions)).
5. **A component test class tests no convention: `TestEnvironmentComponentTest`** (plan section 9, whose component set
   holds one class per convention, as requirement 5 has it). It asserts in the JVM that runs the component set what
   `TestEnvironmentGatingTest` asserts in the gating set's: the marker is `filtered` and no `ORG_GRADLE_PROJECT_`
   variable is present. Every `Test` task of `build-logic` runs the filter, and the component set builds in-memory
   projects, which an `ORG_GRADLE_PROJECT_` variable could reach as a Gradle property
   ([findings, section 5, P6](research/projectbuilder-convention-tests.md#5-pitfalls-and-regrets));
   `TestEnvironmentGatingTest` shows the filter only in the JVMs of `gatingTest` and `test`, so `componentTest`'s JVM
   gets the same check.
6. **The declaration snippet carries an import** (plan section 5.2, whose snippet
   `testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION) }` has none). Its three copies, in `CONTRIBUTING.md`, in
   `TestSetsExtension`'s KDoc and in the header comment of `buildframework.test-sets.gradle.kts`, carry
   `import com.spartanlabs.buildlogic.TestSet`, without which the snippet does not compile in a module script. The
   declaration registers each set's task at once
   ([research, "Component tests of the conventions"](research/README.md#component-tests-of-the-conventions)).
7. **`.gitignore` carries two comments that KotlinBottools' blocks do not** (plan section 6, whose `.gitignore` row is
   KotlinBottools' build-output and IDE-and-editor blocks). Its negations do not explain themselves: one keeps the
   wrapper's jar from being ignored where a wider rule ignores jars, and the others do the same for a source package
   named `build`, `out` or `bin` under `src/main` and `src/test`. A comment above the wrapper's negation and one above
   the first of the `src/main` and `src/test` negations say so. The blocks are
   [KotlinBottools' at `84ed6ea`](https://github.com/SpartanLaboratories/KotlinBottools/blob/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac/.gitignore#L22-L52).
8. **The README says where the API reference goes and that it holds no page yet** (plan section 6, "README, first
   form", whose **Building** has `./gradlew dokkaGeneratePublicationHtml` for the API reference). The sentence after the
   command reads "renders the API reference into `build/dokka/html`. No module is in the build yet, so it writes no page
   for now." The aggregate has no member module, so the command passes and writes an empty directory (**Verification**
   above; [`consequences.md`](consequences.md#2-blast-radius-in-this-repository), section 2), and the README says so
   where it gives the command. The sentence stops being true when the first module joins the aggregate
   ([`consequences.md`](consequences.md#6-follow-ups-this-unit-leaves), section 6). That the aggregate runs with no
   member module is the parent's assumption A10 ([`../architecture.md`](../architecture.md#3-assumptions), section 3).
9. **The changelog entry names the README's new parts, not the README** (plan section 6, whose `CHANGELOG.md` row ends
   the entry with "the licence, `CONTRIBUTING.md` and the README"). Its last clause reads "the licence and
   `CONTRIBUTING.md`; the README's purpose paragraph and its Status, Building and Licence sections". `README.md`
   existed before this change, with its title and its `## Documentation` section (plan section 2), so the change adds
   those parts, not the file. Each unit adds its part to the README and its entry to the CHANGELOG of its version line
   ([`../architecture.md`](../architecture.md#11-decomposition), section 11).
