# Issue #8 — The publishing plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-8-publishing-plugin`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

A section number below is one of the plan's, unless the text names another file.

## As built

The code of the module, of `test-harness`, of `build-base` and of the root build files is the plan's
([section 6](plan.md#6-file-by-file-changes)), and so is the prose of [section 8](plan.md#8-documentation-impact), with
the time and the size of a first nested-build run taken from the runs under [Verification](#verification), as
[stage `verification`](plan.md#stage-verification) has them taken. What differs is in the module's gating set and in
the comments of the sources and the tests, and is listed under [Deviations](#deviations). All sixteen stages of
[section 13](plan.md#13-sequencing-and-follow-ups) are done.

- **The test helpers.** `test-harness` has `inMemoryProject`, `repositoryDirectory`, `catalogVersion` and
  `REPOSITORY_PROPERTY`. `build-base` and `build-jvm-library` use them and keep only their typed accessors ([section
  5.17](plan.md#517-the-shared-test-helpers)). The gating set of `build-base` checks that the in-memory project has the
  plugin asked for, in the test's own directory; the test JVMs of `test-harness` cannot run one. `catalogVersion`
  matches its key as it is written, a key with a dot included.
- **The module.** `build-publishing`, package `com.spartanlabs.build.publishing`, holds the plugin
  `io.github.spartanlaboratories.build.publishing` ([section 5.1](plan.md#51-the-module-and-its-build-script)). It is in
  the root settings, in the root API reference and in the two lists of `RootBuildFilesGatingTest`. Its API dump has the
  seven settings types. `build-base` is an `api` dependency, so a convention plugin of a library's own build compiles
  `spartanBuild { }` with this plugin's marker alone.
- **What it applies.** After the version check ([section 5.2](plan.md#52-the-version-check)): the base plugin, Dokka and
  the base of the Maven publish plugin, and no Kotlin plugin ([section 5.3](plan.md#53-the-plugins-it-applies)). It
  reads no setting while it is applied.
- **The steps after the script** ([section 5.4](plan.md#54-when-the-settings-are-read)). One `afterEvaluate` action
  checks the module's kind and makes the publication. It then adds a second action, which links the sources and names
  the organization. That one runs after every `afterEvaluate` action of the script, so a value set in one of those
  counts.
- **The settings.** The blocks `repository`, `pom`, `apiDocs` and `checks` on `spartanBuild` ([section
  5.5](plan.md#55-the-four-blocks)). `checks` has no setting. `repository.url` takes the address of a repository's page:
  one whose owner starts with a hyphen, or whose repository is `.` or `..`, is refused; an owner that ends in a hyphen
  or holds two of them, and a repository whose name starts with a dot, such as `.github`, are taken. `pom.customize`
  takes an `Action<in @SpartanBuildDsl MavenPom>`, so inside it a script reaches Gradle's model of the POM and none of
  the settings: the blocks `license` and `developer` do not compile there, and Gradle's own blocks `licenses` and
  `developers` add to the POM. The marker `SpartanBuildDsl` of `build-base` targets types as well as classes for it.
  Neither API dump changes. `SettingsBlocksIntegrationTest` holds the two misplaced blocks inside `customize` among its
  failing script's, and Gradle's `licenses` and `developers` blocks inside `customize` in its passing one.
- **The publication.** Signed, to Maven Central, with the jar, the sources jar, the API reference as the javadoc jar,
  the POM and the module metadata, the same in every order of the plugins ([section 5.7](plan.md#57-the-publication)).
  The POM comes from the settings with the organization's defaults ([section 5.8](plan.md#58-the-pom)). A script that
  makes a publication `maven` in another way than `mavenPublishing { configure(…) }` is refused, with a message that
  says what to call. `publishToMavenCentral` uploads and does not release, whatever Gradle property of the Maven publish
  plugin is set; `publishAndReleaseToMavenCentral` releases, and waits until Central has validated the upload. The
  README says both.
- **One upload for the build** ([section 5.7](plan.md#57-the-publication)). Once the task graph is ready, before any
  task runs, the plugin checks a build that uploads the library without its `publishAndReleaseToMavenCentral`. The
  upload stays out of the build's one deployment only where its version is a snapshot and its repository `mavenCentral`
  is not a directory on this machine. The version is the input `version` of the upload task,
  `prepareMavenCentralPublishing`; an upload without it counts as one at a release version. The repository is the one
  the Maven publish plugin chose by the project's version before the `afterEvaluate` actions of the script ran; a module
  without it counts as one whose repository is a directory. Any other upload fails beside another module's release,
  which releases the whole deployment, with a message that names both modules, and with Gradle's isolated projects,
  where a module sees its own tasks alone, in any build of more than one project, also in a root library with a child
  project. The decision is the internal function `checkUploadWithoutRelease`: a deterministic table runs it over the
  versions, the repositories and the two causes of failure, and the gating set runs its one case of a snapshot beside a
  release, which passes to Central's repository of snapshots and fails to a directory. In dry runs, a library whose
  publication is at a snapshot version and whose upload is at the release version is refused beside another module's
  release, and so is one whose upload has no version, and one whose version becomes a snapshot in its `afterEvaluate`
  and a release again once the task graph is ready. Each such test first asserts its premise from what the library
  prints once the task graph is ready, the versions of its project, publication and upload and the scheme of its
  repository, and each refusal below the root names that library and no other. A release of every module passes, and so
  do an upload that nothing releases and one at a snapshot version to Central's repository of snapshots. A library that
  is the build's one project uploads with isolated projects as anywhere else. The README says how the upload and the
  release go together, and that a module does not apply `com.vanniktech.maven.publish` beside this plugin. The check
  looks the module's two tasks for the upload up by name, which fails where the Maven publish plugin has no task of that
  name, and finds them in the task graph by path, so a build that does not run either task does not create it:
  `BuildFeaturesIntegrationTest`, `a build that does not upload to Maven Central creates neither task of the upload`,
  and `ReleaseIntegrationTest`, `an upload without its release does not create the task of the release`, show it. The
  names of the two tasks are the internal constants `UPLOAD_TASK` and `RELEASE_TASK`, and a component test asserts that
  the Maven publish plugin has both tasks under them. What the check leaves open is in
  [`consequences.md`](consequences.md#8-known-gaps), section 8.
- **The API reference.** Dokka fails on a warning and reports undocumented declarations, and has the theme, the footer
  and the links to the source from the settings (sections [5.9](plan.md#59-what-dokka-is-told),
  [5.11](plan.md#511-the-theme-and-the-footer) and [5.12](plan.md#512-the-links-to-the-source)). The address of a link
  is in ASCII and keeps the characters of the file's path: a letter outside ASCII is escaped as it stands, and an accent
  written as a character of its own stays one. A module whose sources are not in the settings directory has no links,
  and the plugin fails nothing for it. The README says that Dokka reads Java's own classes from the JDK that runs
  Gradle.
- **`check`** generates the POM and the API reference ([section 5.13](plan.md#513-what-check-makes)), and a module that
  is not a Kotlin/JVM library is refused with one error ([section 5.14](plan.md#514-the-modules-it-refuses)).
- **The gating set** evaluates an in-memory Kotlin/JVM library with the plugin, with no nested build, and finds each
  part of the plugin there. `SettingsBlocksGatingTest` reads the type argument of `customize`, Gradle's `MavenPom`,
  with the Kotlin reflection that Gradle's API brings, and finds the marker `SpartanBuildDsl` on it; the module
  declares no Kotlin reflection for its tests. Without the marker the test fails, with
  `org.gradle.api.publish.maven.MavenPom: []`, and the rest of the gating set passes. `RefusalsGatingTest` checks six of
  the plugin's refusals ([Deviations](#deviations), 1).
- **`build-base`.** The KDoc of `SpartanBuildExtension` says that a block of another plugin can hold a required setting.
  Its API dump is unchanged.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). Four things are built as the plan has them, and not as the
design words them:

- **A file collection with a default** (`apiDocs.styleSheets` and `apiDocs.assets`) is extended by `from(…)` and
  replaced by `setFrom(…)` and `=` ([section 5.11](plan.md#511-the-theme-and-the-footer)). The design has any value
  replace a collection's default whole, as finding F3 of
  [`../research/settings-dsl-shape.md`](../research/settings-dsl-shape.md) has it.
- **Dokka reads the sources at the versions of Kotlin's options** ([section
  5.10](plan.md#510-the-kotlin-versions-dokka-reads-at)), which the JVM library plugin fills from the settings, and not
  at the settings themselves.
- **Three settings are required:** `repository.url`, `pom.description` and `apiDocs.footer`
  ([section 5.6](plan.md#56-the-required-settings)).
- **The catalog carries Dokka 2.3.1,** and not 2.3.0 ([section 5.15](plan.md#515-dokka-231)).

## Acceptance

The acceptance criteria of [#8][i8], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | The module `build-publishing`, under the plugin id `io.github.spartanlaboratories.build.publishing`, sets up the Maven Central publication, signing of every publication, the sources jar, the Dokka javadoc jar and the POM from the settings | Met. `PublicationIntegrationTest` publishes the five files and reads the POM's entries, `SigningIntegrationTest` holds the signatures, and `PluginAppliesGatingTest`, `PublicationComponentTest` and `PomComponentTest` hold the parts of the publication. |
| 2 | The platform detection gives one result whether the publishing plugin is applied before or after the library plugin | Met, with the JVM library plugin and with the Kotlin plugin alone: `PublicationIntegrationTest`, `whichever plugin comes first, the published files are the same`. |
| 3 | The Dokka conventions are applied: `failOnWarning`, `reportUndocumented`, the language version from the settings, the theme and the source links | Met, with the language version read from the options of Kotlin's target, which the JVM library plugin fills from the settings (above). `ApiDocsComponentTest` holds each convention, and `ApiDocsIntegrationTest` the pages that come of them. |
| 4 | The four settings blocks are attached to `spartanBuild`: the repository, the POM, the API documentation and the checks, the last one as a shell | Met; `checks` has no setting. `AppliedPluginsComponentTest`, `the settings get the four blocks`, `SettingsBlocksIntegrationTest` and `SettingsBlocksGatingTest` hold them. |
| 5 | A module the plugin does not support is rejected with one clear error, and a build with a `build-base` of another framework version fails with a clear message instead of running | Met. `UnsupportedModuleComponentTest` and `RefusalsGatingTest` hold the refusals of a module, and `FrameworkVersionDeterministicTest` and `FrameworkVersionIntegrationTest` the refusal of the other version. The refusal of a module whose Kotlin plugin Dokka cannot see is put under test with [#12][i12] ([`consequences.md`](consequences.md#7-follow-ups-this-unit-leaves), section 7). |
| 6 | The module's tests are in their sets | Met. `TestSetsGatingTest` holds the declared sets to the folders of the tests. |
| 7 | The unit's tests settle assumptions A3, A4 and A8 of the design (section [3](../architecture.md#3-assumptions)); where one is false, what section 3 names for that case is done | Met: A3 and A4 hold, and A8 is false on Dokka 2.3.0, so the catalog names 2.3.1, the first release with the fix, and `failOnWarning` stays on ([`consequences.md`](consequences.md#9-the-plans-assumptions), section 9). `ApiDocsIntegrationTest`, `a private property inherited from another library does not fail the reference`, holds the case. |
| 8 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT` | Met, but for one integration test of the module that fails at times, [#40][i40] ([`consequences.md`](consequences.md#8-known-gaps), section 8): `./gradlew build` passes, and so does the module's integration set ([Verification](#verification)). `gradle.properties` is unchanged. |
| 9 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]` | Met: the README's section **The publishing plugin**, and the entry of the root `CHANGELOG.md` under `### Added`. |

## Deviations

1. **`RefusalsGatingTest`, a gating class that [section 9](plan.md#9-test-plan) does not name** (its
   [gating set](plan.md#gating-set)). The gating set runs before a commit and covers the new functions, and the
   refusals are among them, so the set has six more tests, one for each refusal that the plugin makes while it is
   configured, while its tasks run, or by its checks, but one: a module of another kind, a publication named `maven`
   that the script makes, a missing required setting, an API reference without a footer, an address that is not a
   repository's page, and a `build-base` of another version. Each asserts a fragment of the refusal's message, and each
   fails where its refusal does nothing, and only that one. Beside the check of an upload, the plan's gating set checks
   only a library that every check takes.
   The refusals of a module's kind and of a publication named `maven` that the script makes are reached by evaluating
   an in-memory library, those of a missing setting and of a bad address by generating its POM, and that of a missing
   footer through the first action of the task of the API reference, as `ApiDocsComponentTest` reaches it. The version
   test calls `checkFrameworkVersion` directly, the function the plugin calls when it is applied: an in-memory library
   runs with the one `build-base` of the test's class path, so its version cannot differ. The refusal of a module whose
   Kotlin plugin Dokka cannot see has no gating test, since an in-memory library cannot make it; its test is
   [#12][i12]'s. The gating set has 16 tests and the module 135, where section 9 counts 10 and 129. The design gives a
   plugin's checks that start no nested build to the gating, component and deterministic sets of its own module
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
2. **The comments of the sources and the tests are not the plan's, word for word** (sections
   [6](plan.md#6-file-by-file-changes) and [9](plan.md#9-test-plan), whose code blocks hold the files with their
   comments, and [section 8](plan.md#8-documentation-impact), which says what the inline documentation carries). They
   are worded in the sources, to the organization's documentation levels (R-11), and the code they stand beside is the
   plan's. The design behind the plan says nothing of comments ([`../architecture.md`][design-6.5], section 6.5).
   - *What the KDoc carries besides section 8's list.* Section 8 has KDoc on every public and internal declaration,
     with the purpose and the defaults of the settings types, and the imports grouped in the organization's regions.
     The KDoc also says on which thread a value is set and read. A script sets the settings of the seven settings types
     and of `SpartanBuildExtension` on the thread that evaluates it, and the plugins read them on that thread or later,
     through Gradle's providers; a script opens the block `checks` on that thread; and the helpers of `test-harness`
     run on the calling thread. The sources also have regions inside their files and hints for the editor, below.
   - *KDoc that is more exact.* The contract of `checkUploadWithoutRelease`: an upload at a snapshot version to a
     repository that is not a directory on this machine passes; any other upload fails where another module's release is
     seen, or where the tasks of the build's other projects are hidden from the module, and passes with neither; and a
     failure is for the build to stop on before any of its tasks runs. The KDoc of the refusal leaves the decision to
     that function, and says that the refusal runs once the task graph is ready, when the script of every module has
     run. The parameter `isolatedProjects` of `configurePublication` is a provider read once the task graph is ready.
     `addPublication` names Gradle's own exception, which it rethrows, beside its own. `GitHubRepository.of` names the
     forms of an address it takes and the ones it refuses, and `connection` and `developerConnection` give their forms.
     `catalogVersion` reads the file at each call and names the exception it throws. `inMemoryProject` names the folder
     it creates the project in, and the one it gives Gradle as the user home. The parameter `repositoryDirectory` of
     `BuildLogicSource` names the system property that `REPOSITORY_PROPERTY` names. The constants of `PluginIds` have
     KDoc.
   - *Reasons in line comments.* What the plugin's class opts in for: it reads the framework version of `build-base`, an
     experimental API, to refuse a `build-base` of another version. How the check of an upload finds the module's tasks
     without creating them, when it checks nothing, and why with isolated projects a parent or a child project hides the
     others from a module. Why the repository of an upload follows the version set before the script's `afterEvaluate`
     actions, a reason that the KDoc held before. Why `findsKotlinPlugin` names the class through the loader it is
     given. That the theme's files are sorted by name, so that they come in one order on every system. That each run of
     characters outside ASCII in a path is escaped as one, and that the SCM connections append `.git`. In the tests:
     what the regular expression of `RootBuildFilesGatingTest` matches; the accent written as a character of its own and
     the character outside the basic plane in `GitHubRepositoryDeterministicTest`; how the library `child` of
     `ApiDocsIntegrationTest` comes not to see the type `Hidden`; what the `unsafe` property of isolated projects is in
     `BuildFeaturesIntegrationTest` and `ReleaseIntegrationTest`; why `BuildSupportGatingTest` seeds a `SHA1PRNG`, and
     what the header of a class file holds; where the properties of `PublicationComponentTest`'s in-memory library are
     written, and why a task's property is read by its name; which files `BuildLogicSourceComponentTest` expects copied;
     and why `InMemoryLibraries.kt` generates the POM of the publication `sample`, a reason its KDoc held before.
   - *Hints for the editor.* `//language=RegExp` on the patterns `ADDRESS` and `OUTSIDE_ASCII` of
     `GitHubRepository.kt`, and `//language=CSS`, `XML`, `kotlin` and `RegExp` on the texts of the integration tests
     that hold a style sheet, an SVG image, Kotlin code or a pattern, each such text an argument on lines of its own.
   - *Regions.* `Publication.kt` has the regions "the publication", "the upload to Maven Central and its release" and
     "the POM", with `addPublication` and the constants each in its region, and `PomSettings.kt` "the values", "the
     blocks", "Gradle's own model" and "the blocks inside pom". `ReleaseIntegrationTest`, `PomComponentTest`,
     `BuildLogicSourceComponentTest` and `BuildSupportGatingTest`, and `DetektConventionComponentTest` and
     `TargetSeamComponentTest` of `build-base`, have their tests in regions. `javax.inject.Inject` is imported in the
     region of the intended function in `BuildPublishingPlugin.kt` and `PomSettings.kt`, which have no region of their
     own for `javax`, and `ProjectBuilder` in the region of programming infrastructure in `ApiDocsComponentTest`.

No other code, test or prose differs from the plan.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 21 starting Gradle and the JDK 21 toolchain, in a copy of the repository
with the files as they are. The times are of the whole command, with the Gradle caches filled, and the TestKit home too
except where the table says it was empty.

| Run | Time | Outcome |
|---|---|---|
| `./gradlew build --rerun-tasks` | 46 seconds | Passes, its 68 tasks all run, with `apiCheck`, `validatePlugins` and detekt: 618 tests, 119 in `build-logic` (gating 47, component 59, deterministic 13), 56 in `build-base` (gating 9, component 36, deterministic 11), 68 in `build-jvm-library` (gating 6, component 28, deterministic 34), 135 in `build-publishing` (gating 16, component 58, deterministic 61) and 240 in `test-harness` (gating 17, component 132, deterministic 91). |
| `./gradlew dokkaGeneratePublicationHtml --rerun-tasks` | 28 seconds | Passes with no documentation warning, and renders 53 pages, 22 of them `build-base`'s and 29 `build-publishing`'s. 33 of the 110 files under `build/dokka/html` hold `com.spartanlabs.build.publishing`, and none holds `1.0.0-SNAPSHOT`. |
| `./gradlew :build-publishing:integrationTest --rerun` | 1 minute 15 seconds | Passes: 30 tests in eight classes, with 27 nested builds. `ReleaseIntegrationTest` has 11 tests over twelve builds run with `--dry-run`, so no task runs and nothing is uploaded or signed; the two that name the account give it the stand-in `sample`. `BuildFeaturesIntegrationTest` has 4 tests over three builds that publish to a directory of the build. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue --rerun-tasks`, from an empty TestKit home | 5 minutes 57 seconds | Fails on one test of 131: `BuildFeaturesIntegrationTest`, `a build that does not upload to Maven Central creates neither task of the upload`. The first of the class's three builds ran its 16 tasks and printed none of the lines that the libraries' scripts print as Gradle creates their tasks, in its output or in the log of its daemon, so the test's first assertion fails. The other 130 pass: 21 in `:build-base:integrationTest`, 22 in `:build-jvm-library:integrationTest`, 29 in `:build-publishing:integrationTest`, 31 in `:test-harness:integrationTest` and 27 in `:test-harness:nonfunctionalTest`. The run fills the home with 1,275 MiB, 1.34 GB. |
| The same, a second time | 5 minutes 33 seconds | Fails in one class of `:test-harness:integrationTest`, `PluginModuleConventionsIntegrationTest`: the JVM of a Gradle worker that ran Dokka in the class's first nested build stopped with an access violation (Temurin 21.0.9), so the class's set-up failed and its tests did not run. Every other test passes, the 30 of `:build-publishing:integrationTest` among them, whose classes took 87 seconds. The run fills the home with 1,276 MiB, 1.34 GB. |

`BuildFeaturesIntegrationTest` passed in the second of these runs, in the third row's run, and in seven runs of the
class alone, one of them from an empty TestKit home. What its failure leaves open is in
[`consequences.md`](consequences.md#8-known-gaps), section 8.

The same command from an empty TestKit home passed in the plan's trial builds: in 5 minutes 29 seconds, with 16 of this
module's integration tests, and in 9 minutes 28 seconds and 10 minutes 42 seconds, with 24. Those runs filled the home
with 1,272 and 1,273 MiB. In the two later ones the sets of the other modules, which had not changed, took 1.5 to 1.9
times their time in the first. On this machine a first run thus takes five and a half to eleven minutes, and fills
about 1.3 GB.

The runs published to no remote repository. The tests that sign use a throwaway key made for the test.
`SigningIntegrationTest` shows that no key of the machine reaches a nested build, and `TestEnvironmentGatingTest` that
no `ORG_GRADLE_PROJECT_…` variable reaches the module's test JVMs.

None of these runs was on Linux or on a hosted runner. The pull request's first run on one is later than this file:
[`consequences.md`](consequences.md#9-the-plans-assumptions) section 9 says what it settles and where its outcome is
recorded.

[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i40]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40
[design-6.5]: ../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing
