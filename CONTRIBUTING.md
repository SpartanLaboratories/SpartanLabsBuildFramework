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
| `./gradlew :build-logic:integrationTest` | `build-logic`'s integration set: the Pages workflow's assembly script run with bash on copies of the repository's files, on Linux only (on another system these tests are reported as skipped), and the init script that makes CI's builds ask a mirror of Maven Central first, applied by offline nested builds on any system; is not on `check`, and runs under the root's `integrationTest` |
| `./gradlew :build-logic:nonfunctionalTest` | `build-logic`'s nonfunctional set, the accessibility of the project site's pages and the check that they load no code or style from another origin; reads the repository's files, starts no nested build, is not on `check`, and runs under the root's `nonfunctionalTest` |
| `./gradlew dokkaGeneratePublicationHtml` | the API reference, aggregated at the root; not part of `check`, which renders each plugin module's own reference instead |
| `./gradlew apiDump` | writes the public API of each plugin module and of `markers-core` into its `api/` directory; a change to the API comes with its new dump. It also writes the empty dumps of `acceptance-tests` and `build-catalog`, which have no main source |
| `./gradlew <set>Test` | one test set, for example `componentTest`, in each module that declares it. A module the latest release builds has a task for every set, and one it does not declare passes without a test |
| `./gradlew integrationTest e2eTest nonfunctionalTest` | the sets that start nested builds, in each module that declares one; the root `integrationTest` and `nonfunctionalTest` also run `build-logic`'s sets of those names; not on `check`; the first run downloads about 1.5 GB into `build/testkit/home`, needs the network, Maven Central and the Gradle Plugin Portal, and takes about half an hour on a fast connection |
| `./gradlew :test-harness:test` | the harness's own gating, component and deterministic tests, which `build` also runs |
| `./gradlew :acceptance-tests:gatingTest` | the acceptance module's gating tests, which its `check` and `build` run |
| `./gradlew :build-catalog:check` | the catalog module's gating tests, with the generation of the catalog, its POM and its module metadata they read, and what the release checks, including detekt over the tests, the empty API dump and the versions the catalog names |
| `./gradlew :markers-core:check` | the markers' API check, detekt and their gating and component tests, with the generation of the POMs and module metadata they read |
| `./gradlew :markers-core-commoncheck:check` | compiles the markers' shared sources for JavaScript, after checking that the directory holds Kotlin sources; `build` runs it too |

The root project has a task for each of the three sets that start nested builds. It runs no test of its own: it keeps
the set's name valid while no module declares the set. The root `integrationTest` and `nonfunctionalTest` also depend on
`build-logic`'s tasks of those names: a task name given at the root does not select an included build's task, so the
dependencies are what make the CI jobs of those sets run the site's assembly and accessibility tests. The root tasks
take no test filter, so a filtered run names the module's task:

    ./gradlew :test-harness:integrationTest --tests "*NestedBuildSmokeIntegrationTest"

A test that starts a nested build runs it on the JVM that runs the test. Gradle starts that JVM on the JDK 21 toolchain,
so under Gradle it is always a JDK 21. Started from an IDE on another JDK, the nested build fails with Gradle's "no
matching toolchains" message: run these tests through Gradle, or select a JDK 21 for the IDE's test run.

## Continuous integration

`.github/workflows/pages.yml` publishes the project site: see The project site below; it is not one of the required
checks. `.github/workflows/ci.yml` runs these jobs on every push and pull request to `main`, each on a fresh Linux
runner, with a JDK 21 where it runs Gradle:

| Job | Runs |
|---|---|
| `Build (gradlew build)` | `./gradlew build` |
| `API docs (Dokka)` | `./gradlew dokkaGeneratePublicationHtml` |
| `Nested builds (<set>Test)` | `./gradlew <set>Test`, one job for each set that starts nested builds |
| `Plugin tests (TestKit)` | no Gradle task: it passes when the job of every set did |

- **Three names are a contract.** `Build (gradlew build)`, `API docs (Dokka)` and `Plugin tests (TestKit)` are the
  checks that a ruleset on `main` requires. The ruleset is a repository setting, set by hand outside this tree, so one
  of them is renamed only together with it. `build-logic`'s `WorkflowsGatingTest` checks the names, the commands and
  that every action is pinned but the two shared workflows.
- **The Pages source is a repository setting too.** `pages.yml` deploys only once the repository's Pages source is
  GitHub Actions, which is set by hand outside this tree, like the ruleset:
  `gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow`. Until it is
  set, the deploy job of each push to `main` fails with "Ensure GitHub Pages has been enabled" and nothing is
  published; once it is, the next push to `main` or a run on demand deploys.
- **A module joins the jobs without a change to the workflow**: the commands name no module, and Gradle runs a named
  task in every module that has it.
- **Every action is pinned** to the commit of a release, with the release in a comment on the same line. To move a pin,
  read the release's commit with `gh api repos/<owner>/<repository>/commits/<tag> --jq .sha` and change both, in every
  workflow that uses the action. `setup-gradle` stays on its v5 line: from v6 on, its default caching is a separately
  licensed component. The two exceptions are `release.yml`'s call of the organization's shared release workflow and
  `post-footer.yml`'s call of its footer cleanup, which follow that repository's `main`, so that a change there needs
  none here.
- **CI's builds ask Google's mirror of Maven Central first**, and Maven Central only for what the mirror lacks, such as a
  version released hours ago: Maven Central limits the addresses that hosted runners share and answers 429. Before its
  Gradle command, each job installs `.github/gradle/maven-central-mirror.init.gradle.kts` in the two Gradle homes its
  builds use, `~/.gradle` and the nested builds' `build/testkit/home`. A new job that runs Gradle takes the same step.
  The script leaves the repositories a build script names alone, so a sample whose build scripts name Maven Central takes
  the mirror's address from the system property `buildframework.central.mirror`, which the script sets, ahead of
  `mavenCentral()`. Builds outside this workflow are untouched.
- **A failed build or nested-build job uploads its reports** as an artifact of the run.
- **`Plugin [id: ...] was not found` on a hosted run is not always a missing plugin.** Gradle reports any failed
  request for a plugin's marker that way and hides the cause, a 403 or a dropped connection among them.
  `gradle.properties` makes Gradle retry the answers worth a retry for up to 30 seconds. If the message still comes,
  check that the version is on Maven Central, then re-run the job once.

## The project site

`website/` is the hand-written landing page, and `.github/workflows/pages.yml` publishes it with the aggregated API
reference at `/api/`.

- **The assets** (`styles.css`, `site.js`, `favicon.svg`) are copies of KotlinBottools' site assets, so the
  organization's project sites look alike. `website/README.md` names what `styles.css` adds. Each site keeps its own
  copy, so a change made here reaches no other site. The logo is not committed under `website/`: the workflow
  copies `docs/brand/` to `assets/brand/`.
- **The page carries no version number** and does not say which versions are out, so a version bump and a release leave
  it as it is: it links to the releases page.
- **A module that joins the root Dokka aggregate** and has public API gets a link in the page's table, and its API
  dump is added to `readsRepositoryFiles()` in `build-logic/build.gradle.kts`. `ProjectSiteGatingTest` fails for a
  module that renders pages and has no link, and for a link to one that renders none. It reads the dumps as they
  are on disk, and nothing orders it after the modules' `apiDump`, so `./gradlew apiDump` runs on its own, before
  `./gradlew build`.
- **The workflow's contract**, held by `PagesWorkflowGatingTest`: `contents: read` at the top and the two deploy
  scopes on the deploy job alone; deployments never cancel one another; the assembly step, whose script the test
  holds line for line, and which fails when `build/dokka/html/index.html` is missing or a module whose API dump
  lists a declaration has no pages there; `include-hidden-files: true`, so `.nojekyll` ships. Its actions are
  pinned like `ci.yml`'s.
- **The assembly test** (`PagesAssemblyIntegrationTest`) runs that script with bash, as the runner does, on copies
  of `website/`, `docs/brand/`, the root script and the API dumps, with a stand-in for the rendered reference, and
  checks the files `_site` holds and the script's two failures. It is in `build-logic`'s integration set,
  `./gradlew integrationTest` or `./gradlew :build-logic:integrationTest`, and runs on Linux alone: on another
  system its tests are reported as skipped, and CI's `Nested builds (integrationTest)` job runs them. A change to
  the script changes the workflow test's copy of it too.
- **The accessibility test** (`ProjectSiteAccessibilityNonFunctionalTest`) and **the test that the site loads no code
  or style from another origin** (`ProjectSiteSecurityNonFunctionalTest`: no script, stylesheet, frame, embedded object
  or base address, and no `@import` or `url(...)` in its styles; links and images may point elsewhere) are in `build-logic`'s nonfunctional
  set: `./gradlew nonfunctionalTest`, or `./gradlew :build-logic:nonfunctionalTest`. `./gradlew build` does not run
  them.
- **Assemble a copy outside the working tree** to look at the site; `website/README.md` says how. The workflow's own
  `_site/` is not ignored by Git.
- **The readers and link rules** these tests share are in `ProjectSitePages.kt`, and their tables of inputs and
  outputs are in `ProjectSitePagesDeterministicTest`, which `./gradlew build` runs.
- **`site.js` has no test that runs it.** After a change to the page or its assets, check its menu and theme
  toggles by hand, as `website/README.md` says.
- **The Pages source** is the setting named above; read it back with
  `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework/pages`.

## `build-logic`

The included `build-logic` build holds this repository's own conventions. It is never published. Its tests are in five
sets: gating, component and deterministic run with `check`; integration, the Pages workflow's assembly script run with
bash on Linux and the init script of CI's mirror applied by offline nested builds, and nonfunctional, the project site's
accessibility and the check that it loads no code or style from another origin, are off `check` and run under the root's
`integrationTest` and `nonfunctionalTest`. Its conventions build `markers-core` and `markers-core-commoncheck`. Every
other module is built by the framework's latest release, and takes from `build-logic` only what no release gives
([The modules the latest release builds](#the-modules-the-latest-release-builds)). Each convention is a separate
concern, applied by id:

| Id | Applied by | Adds |
|---|---|---|
| `buildframework.plugin-module` | a Gradle plugin module, after the plugins of the release | the standard library as `compileOnly`, at the version Gradle embeds, and the compiler option `-Xsam-conversions=class` |
| `buildframework.multiplatform-library` | a Kotlin Multiplatform library | the Kotlin Multiplatform plugin with the JVM target, the JDK 21 toolchain, explicit API mode, language and API version 2.3, Java 11 bytecode and `org.gradle.jvm.version` 11 on the published variants, the markers' standard library 2.3.0 as `api`, the binary-compatibility validator, detekt |
| `buildframework.markers-line` | a module on the markers line, before `buildframework.publication` | `markersVersion` as the module's version; applied after the publication convention, it fails the build |
| `buildframework.common-check` | a `<library>-commoncheck` module | the Kotlin Multiplatform plugin with a JavaScript target that compiles `<library>/src/commonMain/kotlin` and runs nothing, the guard `verifySharedSources` before the compilation, the compilation on `check` |
| `buildframework.test-sets` | `markers-core`, after the convention of its kind | the `testSets` extension, one `Test` task per declared set over the kind's test source set (`test` with `java`, `jvmTest` on a multiplatform module, which also gets a `test` task that runs `jvmTest`), the selection on that source set's test task, the JUnit dependencies; it applies neither `java` nor a Kotlin plugin |
| `buildframework.nested-build-tests` | a module with a set that starts nested builds | the single-permit lock, the two TestKit system properties and the timeout on `integrationTest`, `e2eTest` and `nonfunctionalTest` |
| `buildframework.publication` | a published module that no release builds, `markers-core` | the publishing plugin with every choice explicit, signing, the POM, Dokka with the organization's theme on a multiplatform library, whose root POM depends on its JVM artifact; an upload to Maven Central releases nothing, whatever Gradle property is set (#36); a build that releases another module and only uploads this one fails before any task runs (#57) |
| `buildframework.test-repository` | every published module, after the plugin or convention that publishes it | the `test` repository at the module's `build/test-repo`, emptied before each publication to it; a build that publishes the module only there signs nothing, at any version, whatever key the machine holds (#32) |

A module applies each concern once: the conventions apply no one another, and no two of them add the same thing.

`markers-core` applies `buildframework.test-sets` and declares its test sets in its script:

```kotlin
import com.spartanlabs.buildlogic.TestSet

testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION) }
```

A module the latest release builds has the release's set tasks, and names its sets with `declareTestSets`, which is on a
script's class path once the script applies a convention of `build-logic`:

```kotlin
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets

declareTestSets(TestSet.COMPONENT, TestSet.INTEGRATION)
```

A set named there fails when it selects no test, and `test` runs the named sets that start no nested build.

## The modules the latest release builds

`build-base`, `build-jvm-library`, `build-publishing`, `build-catalog`, `test-harness` and `acceptance-tests` are built
by the framework's latest release as Maven Central serves it, and not by the plugins beside them in this repository.
They apply the framework as the README tells a library to: the root settings import the released catalog as `spartan`,
the root script requests the JVM library and publishing plugins with `apply false`, and each module applies what it needs
by alias. From `build-logic` each takes only what no release gives:

| Module | From the release | From `build-logic` |
|---|---|---|
| `build-base`, `build-jvm-library`, `build-publishing` | the JVM library and publishing plugins | `buildframework.plugin-module`, `buildframework.nested-build-tests`, `buildframework.test-repository` |
| `build-catalog` | the JVM library and publishing plugins | `buildframework.test-repository` |
| `test-harness`, `acceptance-tests` | the JVM library plugin | `buildframework.nested-build-tests` |

- **The release is named in one place**, the version of the catalog that `settings.gradle.kts` imports. Once Maven
  Central serves the next release, that version moves in a change of its own, opened by Dependabot or by hand, or, where
  a change needs what the release holds, in a commit of its own ahead of the rest of that change.
  `.github/dependabot.yml` lets Dependabot move this version and no other. What the release newly reports or needs, such
  as a finding, a dump to write again or a setting, is added with the move by hand. A release that breaks this build
  fails the change's checks and is not taken up. One found faulty later is undone by setting the version back, to
  `1.1.0` at the lowest: the scripts need the two kinds of module and `kotlinFloor`, which that release brought.
- **A step that adds, changes or drops the letter** at the end of the version is made by hand: Dependabot offers none
  from `1.0.0` to `1.0.0a`, or from `1.0.0a` to `1.0.0b` or `1.0.1`.
- **A change to a plugin module reaches this build with the release that holds it**, and not before. So each release is
  built, checked and published by the one before it.
- **Each tool those plugins bring loads once for the whole build.** Gradle loads the copy the root script's `plugins { }`
  block asks for, gives it to every module and hides the one `build-logic` brings. So the root script also names each of
  them, the Kotlin plugin, detekt, the validator, Dokka and the Maven publish plugin, from `gradle/libs.versions.toml`,
  and Gradle takes the newer of the two versions: a tool moved in that file moves for every module at once. A version
  below the release's has no effect there, and a tool that a later release adds gets its line in the block.
- **The values the four published modules share** are constants of `RepositoryBuild`, such as the Java floor and the
  repository's address, and so are those of the plugin modules alone, such as the Kotlin floor. Each script states its
  own in `spartanBuild`, since `build-logic` takes nothing from a release and cannot compile that block, and a gating
  test of `build-logic` holds the four scripts to them.
- **The four published modules meet every convention** of the release. `build-jvm-library` has no public API and
  `build-catalog` no main source, so their dumps are empty, and they are committed because `apiCheck` fails without them.
- **What a test module's sources do not meet is switched off in its script**: detekt in both, and in `test-harness`
  explicit API mode and the API dump as well. `acceptance-tests` keeps those two on. It has no main source, so its dump
  is empty, and it is committed for the same reason.
- **Each module's test sets** are named by one call of `declareTestSets`. The release's plugin registers a task for every
  set and lets one without tests pass. A module that gains or loses a set changes that call and the list in its
  `TestSetsGatingTest`, which fails until both match the set folders.

## A plugin module

A module that holds a plugin of the framework applies `java-gradle-plugin`, the release's JVM library and publishing
plugins and, after them, `buildframework.plugin-module`, `buildframework.nested-build-tests` and
`buildframework.test-repository`. It states its settings in `spartanBuild`, names its test sets with `declareTestSets`,
declares its plugin in `gradlePlugin` and leaves logback out of its tests' run time. `build-base/build.gradle.kts`,
`build-jvm-library/build.gradle.kts` and `build-publishing/build.gradle.kts` are the examples.

- **The plugins it carries** come from their catalog entries: `implementation(libs.plugins.detekt.marker())`. A plugin
  it only reacts to is `compileOnly`, and one class of the module alone names that plugin's types: Gradle then loads the
  class only where the plugin is applied. A plugin that brings a Kotlin target carries the Kotlin plugin and the
  validator the same way: `build-jvm-library` does. A plugin that reads JSON, such as Gradle's module metadata, reads it
  with the Groovy `JsonSlurper` of Gradle's own API, and adds no JSON library to its POM.
- **A plugin that builds on the base plugin** applies it by its id, since its class is internal, and compares
  `SpartanBuildFramework.version` with its own `BuildVersions.FRAMEWORK` before it calls anything else of `build-base`,
  failing with a message that names both versions. `checkFrameworkVersion` in `build-jvm-library` is the example. Each
  plugin module has its own copy: a shared one in `build-base` would be of the version it is there to check. It has
  `build-base` as `api`, as `build-publishing` does: a convention plugin in a library's own build logic then compiles
  `spartanBuild { }` with that plugin's marker as its one dependency.
- **The versions it needs at run time** are constants of a generated object, because a library's build has neither this
  repository's catalogs nor its `gradle.properties`. The module registers `GenerateBuildVersions` with its own package:
  two modules' objects in one package would hide each other.
- **Its tests** reach a plugin it does not carry through the configuration `samplePlugins`, which joins the test class
  path and the plugins injected into a nested build. A component test applies the plugin with the harness's
  `inMemoryProject`.
- **A plugin that signs or publishes** keeps the machine's key out of its tests: `build-publishing` removes every
  `ORG_GRADLE_PROJECT_…` variable from its test JVMs. A test that needs a key makes one with the harness's
  `ThrowawayPgpKey`.
- **What only the framework's other plugins call** carries `@ExperimentalSpartanBuildApi`, and so does what a library's
  script may use before its shape is proven, such as `TestFixturesPublication.PUBLISHED`.
- **It logs** through Gradle's logger, at info level, and carries no logging library.
- **A change to its public API** comes with a new dump, which `./gradlew apiDump` writes to the module's `api/`
  directory. The dump of `build-jvm-library` is empty, because its classes are internal, and it is committed all the
  same: `apiCheck` fails without it.
- **detekt analyses its tests too**, at the default rule set's 120 characters a line.
- **Its two floors** are promises. The classes are Java 17, since Gradle 9 runs on it, and Kotlin 2.4.0, the one Gradle
  9.7.1 embeds, reads them. `check` holds both.

## A catalog module

`build-catalog` publishes the framework's version catalog. It applies `version-catalog`, the release's JVM library and
publishing plugins and `buildframework.test-repository`, and no nested-build convention. The JVM library plugin is there
for its tests alone: the module has no main source, publishes no jar and has no API reference.

- **Its `catalog` block** imports `gradle/libs.versions.toml` and adds the framework's three plugins at the build's
  version, `build-base`, `build-jvm-library` and `build-publishing`.
- **The plugin ids** are written there and in each plugin module's `gradlePlugin` block, and the module's tests compare
  them.
- **Its tests** read its own generated catalog, POM and module metadata, which its script makes inputs of `gatingTest`
  and `test`, and start no nested build.

## A multiplatform library

`markers-core` is the repository's Kotlin Multiplatform library. It applies, in this order,
`buildframework.markers-line`, `buildframework.multiplatform-library`, `buildframework.test-sets`,
`buildframework.nested-build-tests`, `buildframework.publication` and `buildframework.test-repository`, and sets the name
and the description of its POM.

- **Its version** is `markersVersion` of the root `gradle.properties`, which `buildframework.markers-line` sets before
  `buildframework.publication` reads the version once.
- **Its sources** are shared ones, `src/commonMain/kotlin`, compiled for the one target, the JVM.
- **Its tests** are the JVM target's, in `src/jvmTest/kotlin`, and run on `jvmTest`, which carries the selection of the
  sets that start no nested build; `./gradlew test` runs them as in every module. A test that uses the harness has it
  through `kotlin { sourceSets { jvmTest.dependencies { implementation(project(":test-harness")) } } }`.
- **Its JavaScript check** is the module `markers-core-commoncheck`, which applies `buildframework.common-check` alone
  and has no sources of its own: it compiles `markers-core/src/commonMain/kotlin` for JavaScript, so the shared sources
  stay free of JVM-only API while the JVM is the library's one target.
- **A change to its public API** comes with a new dump, `./gradlew :markers-core:apiDump`, in `markers-core/api/`.
- **Its two floors** are promises: the classes are Java 11, and a Kotlin 2.2.0 compiler reads them. The test
  compilation targets the toolchain's Java 21, since the harness's variants are Java 17; the floors hold for the main
  compilation. Raising either is a major release of the markers line ([Versioning](#versioning)).

## The test harness

`test-harness` is the repository's TestKit harness. It is never published, the framework's latest release builds it
([The modules the latest release builds](#the-modules-the-latest-release-builds)), and its package is
`com.spartanlabs.testing.support.build`.

- A module whose tests start nested builds depends on it with `testImplementation(project(":test-harness"))` and
  applies `buildframework.nested-build-tests`.
- A sample's plugins come from `PluginSource.Injected` (the module's own classpath) or `PluginSource.Published` (file
  repositories at a version). `PluginSource.Published.initScript` puts those repositories in front of the ones a build
  names itself, for a sample whose settings are given.
- The harness holds no expected value, so a test writes the ids, task names and versions out. A gating test that
  compares a value with this repository's files reads them through `repositoryDirectory` and `catalogVersion`. Both
  need the system property `buildframework.repository.dir`, which the module's script sets on `gatingTest` and on the
  module's test task: `test`, or `jvmTest` in a Kotlin Multiplatform module such as `markers-core`. `acceptance-tests`
  also sets it on `e2eTest` and `nonfunctionalTest`.
- A test reads what a build published or printed with the harness's readers: `CatalogToml` reads a catalog file in its
  source or its generated form, `moduleDirectory`, `fileNames` and `withoutChecksums` list a module's files in a Maven
  repository, `configurationCacheProblems` gives the configuration-cache problems of a build's output, and
  `JarClasses.kotlinMetadataVersions` reads the Kotlin metadata version of each class of a jar. `KotlinSnippet` reads
  the Kotlin blocks of a Markdown document and the scripts of a block that names its files.
- `SampleProject.settings`, `singleProject` and `multiProject` take `dependencyResolutionStatements`, written inside
  `dependencyResolutionManagement` after its repositories, for a sample that needs a statement there, such as a
  version catalog taken from a repository.
- `inMemoryProject` gives a component test a project with a Gradle user home of the test's own. It does not run in a
  module whose tests bind slf4j to logback, so the harness's test of it is in `build-base`.
- A module whose tests depend on the harness compiles those tests at Kotlin API version 2.4 or lower: Gradle's own
  Kotlin standard library 2.4.0 is on their classpath beside the module's.
- The harness ships no logging backend. A module whose tests want logback adds it with `testRuntimeOnly` and names it
  as `test-harness`'s tests do, with a copy of `LogbackProviderSessionListener`, its `META-INF/services` file and a
  `testImplementation` of `junit-platform-launcher`: the listener sets the system property `slf4j.provider` only while
  slf4j binds, before any test runs. Set on a `Test` task, the property also reaches the copies of slf4j in Gradle's
  test worker and in the Tooling API, which cannot load logback and print an error, and every nested build. A module the
  latest release builds has logback at run time already: it names it in the same way, as `test-harness` does, or leaves
  it out of `testRuntimeClasspath`, as every other one here does.
- The harness is compiled for Java 17, the level of a plugin module, so that a plugin module's tests can depend on it: a
  test class path asks for the module's own Java level, and a variant of a newer level does not resolve there.
- **A sample's script that a test must observe at configuration time records it in a file; it does not print a line.**
  While Gradle compiles a Kotlin script it replaces the process's standard output, and where two scripts compile at
  once, as those of a multi-project sample do under isolated projects while `build/testkit/home` holds no compiled copy
  of them, it can leave it replaced: the line is then in neither the build's output nor the daemon's log.
  `LibrarySamples.CREATED` of `build-publishing` writes a file for each task it watches, and
  `LibrarySamples.createdTasks` reads them.

## The acceptance tests

`acceptance-tests` holds the framework's acceptance tests. The framework's latest release builds the module
([The modules the latest release builds](#the-modules-the-latest-release-builds)), while its tests take the framework
from the source beside it. It has the sets `gating`, `e2e` and `nonfunctional`, and is never published: it applies no
publication convention, is not in the API reference and reads no signing key.

- **Its nested-build sets take the framework as a library does.** `e2eTest` and `nonfunctionalTest` depend on
  `publishAllPublicationsToTestRepository` of `build-base`, `build-jvm-library`, `build-publishing` and `build-catalog`,
  by task path, and read the four `build/test-repo` folders as inputs, so a change to a publication runs them again.
  Their tests read those files and give a sample build `PluginSource.Published` over the four repositories at the
  build's version, which reaches them as the system property `buildframework.acceptance.version`.
- **`ReadmeSnippetsEndToEndTest` builds every Kotlin block of the root `README.md`**, which is an input of `e2eTest`.
  Where a block goes follows from the block: one whose lines name its files, such as `// core/build.gradle.kts`, is part
  of the library "Applying the framework" describes, or, when it names a file again, another form of that library; any
  other is the script of one more module of it. So a new block of the README is built without a change to the test. A
  block that is no build script, such as a library's own source, does not fit that rule and needs a place in
  `ReadmeLibrary`.
- **A new module of the framework line** is added to the script's list, `frameworkModules`, to
  `AcceptanceRepositories.MODULES`, to the modules that `test-harness`'s `RepositoryReleaseIntegrationTest` names, and,
  with its script, to `build-logic`'s `PublishedModuleScriptsGatingTest`.
- **Its gating tests** run on `check` and start no nested build.

## The catalogs

`gradle/libs.versions.toml` is published: it is the source of the framework's version catalog, so it holds the versions
the framework's conventions use and nothing else. `gradle/build.versions.toml` holds what only this repository's build
needs and is never published: the test harness's libraries, the versionless JUnit entries and the markers' standard
library, `markers-kotlin`, which reaches a consumer only as the dependency of the markers' POM and module metadata. The
third catalog, `spartan`, has no file here: it is the published catalog of the framework's latest release, which the
root settings import ([The modules the latest release builds](#the-modules-the-latest-release-builds)).

- **The framework's three plugins** are added in code by `build-catalog` and are never written in
  `gradle/libs.versions.toml`. Gradle lets an entry of the file replace the one added in code with only a warning, so a
  test of the module fails the build on it.
- **An alias added to, renamed in or removed from the file** changes a name of the published catalog, which is Stable
  Core from `1.0.0`, and the module's pinned alias lists change with it.

## Commit scopes

`build`, `ci` and `docs`, `build-base`, `build-catalog`, `build-jvm-library`, `build-publishing`, `markers-core`,
`markers-core-commoncheck`, `test-harness`, `acceptance-tests` and `build-logic`, and the scopes the other modules add
as they arrive.

## Versioning

- The framework line is set by `version` in the root `gradle.properties` and is shared by `build-base`,
  `build-jvm-library`, `build-publishing` and `build-catalog`. Its changes are recorded in the root `CHANGELOG.md`.
- The markers line is set by `markersVersion` in the same file and is shared by `markers-core` alone. Its changes are
  recorded in `markers-core/CHANGELOG.md`, and the root `CHANGELOG.md` names each markers release in one line with a
  link to its section, under `[Unreleased]` when the framework line does not move with it.
- **What moves the framework line** is what a change does to the framework's own surface, which the README lists under
  [How releases are versioned](README.md#how-releases-are-versioned). A new version of a tool the framework carries
  always moves it, since the published artifacts change, and is no major release for what the tool newly reports. Its
  CHANGELOG entry stands under "Changed" and names the tool, both versions and what a library may see.
- A breaking change to what carries `@ExperimentalSpartanBuildApi` is no major release, except to
  `SpartanBuildFramework.version`, whose name and type stay until `2.0.0`. The same holds for what follows from
  `TestFixturesPublication.PUBLISHED` alone, such as what the checks read of published test fixtures.
- Raising either of the markers' floors, the Java 11 classes or their reading by a Kotlin 2.2.0 compiler, is a major
  release of the markers line.
- A `build:` or `ci:` change moves no version.
- **A version moves together with the documents that name it**: the README's coordinates and the line's CHANGELOG
  section, `## [<version>] - <date>`, change with the entry in `gradle.properties`. `ReleaseDocumentsGatingTest` fails
  until they agree. The version in `settings.gradle.kts` is not one of them: it names a release that Maven Central
  serves ([The modules the latest release builds](#the-modules-the-latest-release-builds)).
- `main` stays at the last version set; there is no `-SNAPSHOT` between releases. Publishing a module anywhere but to
  its `test` repository therefore needs a signing key.

## Releases

A release goes out through GitHub Actions. The organization's workflow
[Publish a library](https://github.com/SpartanLaboratories/.github/actions/workflows/library-publish.yml) builds and
tests the merged commit, then signs and publishes those files, for all the modules whose version moved at once. This
repository's `Release` workflow rehearses that beforehand and makes the tags and GitHub releases after it. From a
computer, a release goes to Maven Central in one Gradle invocation that names `publishAndReleaseToMavenCentral` for each module
whose version moved, all of them in that one invocation: a release takes every upload of its build, so a build that
releases one module and only uploads another fails before any of its tasks runs. The tag of a framework release is the
version alone, `1.0.0`, and a markers release has `markers-core-<version>`.

- **A version on Maven Central cannot be changed, removed or uploaded again**, so everything that can be tested before
  the upload is: the version moves in the change that lands, and its tests run at that version.
- **After a build that fails during the upload or the wait for Maven Central's validation, read the deployment's state
  on the [Central Portal](https://central.sonatype.com/publishing/deployments) before anything else.** The upload was
  not necessarily dropped and can still be published. When the validation failed, nothing was published, and the same
  version can be uploaded again once the cause is corrected. The wait is `SONATYPE_CLOSE_TIMEOUT_SECONDS` in
  `gradle.properties`.
- **After a framework release**, this repository's own build moves to it, in a change of its own or, where a change needs
  what the release holds, in a commit of its own ahead of the rest
  ([The modules the latest release builds](#the-modules-the-latest-release-builds)).
