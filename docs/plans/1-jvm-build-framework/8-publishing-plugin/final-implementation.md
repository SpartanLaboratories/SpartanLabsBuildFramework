# Issue #8 — The publishing plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-8-publishing-plugin`.
- **Consequences:** [`consequences.md`](consequences.md).

A section number below is one of the plan's, unless the text names another file.

## As built

The code and the prose are the plan's, word for word: the files of [section 6](plan.md#6-file-by-file-changes) and the
prose of [section 8](plan.md#8-documentation-impact). The tests are those that the tables of [section
9](plan.md#9-test-plan) name, and one gating class more, which [Deviations](#deviations) gives. All sixteen stages of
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
  is the build's one project uploads with isolated projects as anywhere else. The reverse case stays open: a module with
  the Maven publish plugin's own refuses nothing, so a release of the library also releases such a module that the build
  uploads without its release. The README says how the upload and the release go together, and that a module does not
  apply `com.vanniktech.maven.publish` beside this plugin. The check looks the module's two tasks for the upload up by
  name, which fails where the Maven publish plugin has no task of that name, and finds them in the task graph by path,
  so a build that does not run either task does not create it: `BuildFeaturesIntegrationTest`,
  `a build that does not upload to Maven Central creates neither task of the upload`, and `ReleaseIntegrationTest`,
  `an upload without its release does not create the task of the release`, show it. The names of the two tasks are the
  internal constants `UPLOAD_TASK` and `RELEASE_TASK`, and a component test asserts that the Maven publish plugin has
  both tasks under them.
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
  `org.gradle.api.publish.maven.MavenPom: []`, and the rest of the gating set passes. `RefusalsGatingTest` checks the
  plugin's refusals, each with a fragment of its message: a module of another kind, a publication named `maven` that
  the script makes, a missing required setting, an API reference without a footer, an address that is not a
  repository's page, and a `build-base` of another version. Each of its six tests fails where its refusal does nothing,
  and only that one. The refusal of a module whose Kotlin plugin Dokka cannot see is not among them: an in-memory
  library cannot make it, and its test has its home in issue #12.
- **`build-base`.** The KDoc of `SpartanBuildExtension` says that a block of another plugin can hold a required setting.
  Its API dump is unchanged.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). Four things are built as the plan has them, and not as the
design words them:

- **A file collection with a default** (`apiDocs.styleSheets` and `apiDocs.assets`) is extended by `from(…)` and
  replaced by `setFrom(…)` and `=` ([section 5.11](plan.md#511-the-theme-and-the-footer)). The design has any value
  replace a collection's default whole.
- **Dokka reads the sources at the versions of Kotlin's options** ([section
  5.10](plan.md#510-the-kotlin-versions-dokka-reads-at)), which the JVM library plugin fills from the settings, and not
  at the settings themselves.
- **Three settings are required:** `repository.url`, `pom.description` and `apiDocs.footer`
  ([section 5.6](plan.md#56-the-required-settings)).
- **The catalog carries Dokka 2.3.1,** and not 2.3.0 ([section 5.15](plan.md#515-dokka-231)).

## Deviations

- **`RefusalsGatingTest`, a gating class that [section 9](plan.md#9-test-plan) does not name.** The gating set has six
  more tests, one for each refusal that the plugin makes while it is configured, while its tasks run, or by its checks,
  but the one that this entry ends with, so that the set fails where a refusal stops refusing; beside the check of an
  upload, the plan's gating set checks only a library that every check takes. The refusals of a module's kind and of a
  publication named `maven` that the script makes are reached by evaluating an in-memory library, those of a missing
  setting and of a bad address by generating its POM, and that of a missing footer through the first action of the task
  of the API reference, as `ApiDocsComponentTest` reaches it. The version test calls `checkFrameworkVersion` directly,
  the function the plugin calls when it is applied: an in-memory library runs with the one `build-base` of the test's
  class path, so its version cannot differ. The refusal of a module whose Kotlin plugin Dokka cannot see has no gating
  test, since an in-memory library cannot make it; its test has its home in issue #12. The gating set has 16 tests, and
  the module 135.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain, on the working tree of the
branch with the Gradle caches filled. The times are of the whole command.

| Run | Time | Outcome |
|---|---|---|
| `./gradlew build --rerun-tasks` | 19 seconds | Passes, its 58 tasks all run, with `apiCheck`, `validatePlugins` and detekt: 618 tests, 119 in `build-logic` (gating 47, component 59, deterministic 13), 56 in `build-base` (gating 9, component 36, deterministic 11), 68 in `build-jvm-library` (gating 6, component 28, deterministic 34), 135 in `build-publishing` (gating 16, component 58, deterministic 61) and 240 in `test-harness` (gating 17, component 132, deterministic 91). |
| `./gradlew :build-publishing:check --rerun-tasks` | 14 seconds | Passes, its 28 tasks all run, with `apiCheck` and detekt: 135 tests (gating 16, component 58, deterministic 61). |
| `./gradlew :build-publishing:integrationTest` | 2 minutes 8 seconds | Passes: 30 tests in eight classes, with 27 nested builds. `ReleaseIntegrationTest` has 11 tests over twelve builds run with `--dry-run`, so no task runs and nothing is uploaded or signed; the two that name the account give it the stand-in `sample`. `BuildFeaturesIntegrationTest` has 4 tests over three builds that publish to a directory of the build. |
| `./gradlew dokkaGeneratePublicationHtml --rerun-tasks` | 18 seconds | Passes with no documentation warning, and renders 53 pages, 22 of them `build-base`'s and 29 `build-publishing`'s. 33 of the 110 files under `build/dokka/html` hold `com.spartanlabs.build.publishing`, and none holds `1.0.0-SNAPSHOT`. |
| `./gradlew integrationTest e2eTest nonfunctionalTest --continue --rerun-tasks`, an earlier run made at stage `outside-sources`, before the stages after it added tests to `:build-publishing:integrationTest` | 6 minutes 47 seconds | Passed, its 44 tasks all run: 119 tests, 21 in `:build-base:integrationTest` (60 seconds), 22 in `:build-jvm-library:integrationTest` (44 seconds), 18 in `:build-publishing:integrationTest` with 15 nested builds (112 seconds), 31 in `:test-harness:integrationTest` (96 seconds) and 27 in `:test-harness:nonfunctionalTest` (59 seconds). |

No test failed or was skipped. The run of every nested-build set was made at stage `outside-sources`; of the
nested-build sets, the stages after it change and reach only `:build-publishing:integrationTest`. Its own row is the run
after the last of them, so it counts more tests and nested builds than the earlier run. The nested-build run started
with the TestKit home already filled. The four to seven minutes and about 1.2 GB that the README and `CONTRIBUTING.md`
give are for a first run, from an empty home, which these runs did not make.

The runs published to no remote repository. The tests that sign use a throwaway key made for the test.
`SigningIntegrationTest` shows that no key of the machine reaches a nested build, and `TestEnvironmentGatingTest` that
no `ORG_GRADLE_PROJECT_…` variable reaches the module's test JVMs.

None of these runs was on Linux or on a hosted runner. The pull request's first run settles assumptions P2 and P3
([section 3](plan.md#3-assumptions)).
