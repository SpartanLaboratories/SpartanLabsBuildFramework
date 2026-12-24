# Plan: the first release

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#14][i14], "The first release", unit 12 of the twelve in
  the design of [#1][i1] ("JVM build framework: convention plugins, version catalog and the organization's markers").
  The same change closes the follow-ups that the landed units hand to this one
  ([2.2](#22-what-the-landed-units-hand-this-one)).
- **Architecture:** [`../architecture.md`](../architecture.md), unit 12, slug `first-release`: section 11, row 12;
  sections 3 (assumption A11), 5 (the layout), 7.3 (where each part is tested), 8.7 (the organization's rules), 9
  (extension and stability) and 12 (risks) of the same file. Research: [`research/README.md`](research/README.md).
- **Branch:** `feat/issue-14-first-release`, cut from `main` at `c52685f`, the merge of pull request #58. The plan is
  committed with the work it describes.
- **What this plans:** both version lines at `1.0.0`; one setting renamed and the settings surface frozen; the README's
  account of how a library applies the framework, with an end-to-end test that builds every Kotlin snippet the README
  shows; the first released section of both changelogs; the texts that state the pre-release status; how long a release
  waits for Maven Central; and what the release that follows the landing needs, does and means.
- **Status:** planning only.
- **Target version:** `version` (`gradle.properties:6`) and `markersVersion` (`gradle.properties:10`) both move from
  `1.0.0-SNAPSHOT` to `1.0.0`, in this change.

## 1. Requirements

1. Both version entries are `1.0.0` when the change lands, and the repository builds with its tests green at that
   version, every nested-build set included.
2. The README says how a library applies the framework: the settings, a module's script, the root script of a library of
   several modules, a plugin the framework does not carry, the Gradle version, how releases are versioned.
3. The root script the README shows has the framework's plugins with `apply false` and the API reference over the
   modules as R-104 (Dokka and project sites) asks. The rest a root can hold stays with [#17][i17].
4. A test in `acceptance-tests` builds every Kotlin snippet of the README, read from the README itself. A test holds the
   versions the README names to the build's.
5. Each version line's CHANGELOG has its first `## [1.0.0] - <date>` section: one `### Added` group and no `### Fixed`,
   since no version was published that a fix could be a fix to. The root one names the markers' release in one line with
   a link to its section.
6. The settings surface is frozen: `repository.defaultBranch` is `repository.sourceRef`, and every other name stays.
7. The README, the project site and `CONTRIBUTING.md` say nothing that is false before the release, between the release
   and the day its files are served, or if the release is put off. No second change is needed after the release.
8. The README says what the framework's own surface is, and that what its checks report is not part of it.
   `CONTRIBUTING.md` agrees, and both agree with
   [section 9 of the architecture](../architecture.md#9-extension-and-stability).
9. A release waits an hour for Maven Central's validation.
10. The release follows the landing as one Gradle build that names the release task of each of the five published
    modules.
11. The older documents that this change, or a rule closed before it, makes untrue are marked where they stand.

### How the acceptance criteria of the issue are met

| # | Criterion | Built in | Proved by |
|---|---|---|---|
| 1 | Both version lines are at `1.0.0`, and the repository builds with its tests green. | [6.5](#65-the-versions-and-what-holds-them) | `RootBuildFilesGatingTest`, `ReleaseDocumentsGatingTest`, and the runs of [9.2](#92-runs-r-1025) |
| 2 | The README says how a library applies the framework: the settings block, the module block, the root block of a multi-module library, a plugin the framework does not carry, the Gradle range, and how the framework's releases are versioned. | [5.3](#53-the-readmes-account), [6.3](#63-readmemd) | `ReadmeSnippetsEndToEndTest` for the scripts; the six subsections of the new section |
| 3 | A test in `acceptance-tests` compiles each script snippet the README documents. | [5.4](#54-the-test-of-the-readmes-snippets), [6.2](#62-the-harness), [6.6](#66-the-acceptance-tests) | `ReadmeSnippetsEndToEndTest`, `KotlinSnippetDeterministicTest`, and the faults of [9.4](#94-faults-put-in-on-purpose) |
| 4 | Each line's CHANGELOG has its first `## [1.0.0]` section, and the root file names the markers release with a link to it. | [5.5](#55-the-changelogs-the-tags-and-the-release-notes), [6.4](#64-the-changelogs) | `ReleaseDocumentsGatingTest` |
| 5 | The settings surface is frozen. | [5.2](#52-the-settings-surface-frozen), [6.1](#61-the-renamed-setting) | the tests and API dumps listed in [5.2](#52-the-settings-surface-frozen) |

## 2. Current state

**Baseline.** `main` at `c52685f`. Both version lines are `1.0.0-SNAPSHOT`. All eleven other units of the design are
landed. The repository has no tag and no GitHub release, and nothing of it is on Maven Central. Line numbers below are
those of the source at this commit.

### 2.1 The code today

| Place | Today | What this unit does there |
|---|---|---|
| `gradle.properties:6`, `:10` | `version` and `markersVersion`, both `1.0.0-SNAPSHOT`. | Both `1.0.0`; the release's wait is added. |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt:40`, `:57-62` | A version pattern without a letter, although the organization's scheme allows one; a test that pins both lines to `1.0.0-SNAPSHOT` (`:58`). | The pattern takes the letter; the test goes. |
| `build-logic/src/main/kotlin/buildframework.publication.gradle.kts:40-42` | `publishToMavenCentral` with the wait for the validation, and a comment that gives the plugin's limit of 15 minutes. | The comment names the root `gradle.properties`. |
| `build-publishing/.../RepositorySettings.kt:39`; `BuildPublishingPlugin.kt:53`, `:83`; `ApiDocs.kt:86`; `GitHubRepository.kt:36` | The setting `repository.defaultBranch`, its convention `HEAD`, its one use, and the function it feeds. | Renamed to `repository.sourceRef`. |
| `build-publishing/api/build-publishing.api:55`; `ApiDocsComponentTest.kt:272`, `AppliedPluginsComponentTest.kt:81`, `SettingsBlocksIntegrationTest.kt:35`; `README.md:167` | The API dump, three tests and the README's row name the setting. | They take the new name. |
| `README.md:6-9` | Status: nothing is published and no library can apply the framework. | The version of the first release and where the releases are listed. |
| `README.md:300-320` | The catalog is "not published yet"; a snippet of its import, and a paragraph that leaves the account to the first release. | A link to the account in their place. |
| `README.md:351`, `:359`; `:417-419`; `:430` | The markers' two sentences on the release; the acceptance tests' sentence on what waits for it; the site "says that nothing is published yet". | Each says what is true around the release. |
| `CHANGELOG.md:9`, `:11`, `:91`; `markers-core/CHANGELOG.md:11`, `:13`, `:28` | `## [Unreleased]` with `### Added` and `### Fixed`. | An empty `## [Unreleased]` and `## [1.0.0] - <date>`. |
| `CHANGELOG.md:6`; `markers-core/CHANGELOG.md:8` | A dead link to the versioning rule: the page moved to `policy/public-surface/versioning.md`. | The new path. |
| `website/index.html:7`, `:11`, `:52`, `:56-58`, `:81`, `:85`; `website/README.md:15-20` | The pre-release status in five elements (the two descriptions, the eyebrow, the hero's lede, the modules' lede with the table header), and the maintainer's note on them. | The status goes; the lede links to the releases and the README. |
| `CONTRIBUTING.md:91-92`, `:301` | The page's pre-release status, and "Every build is `1.0.0-SNAPSHOT` until the framework's first release". | What moves a version, what moves with it, and how a release is made. |

What reads the version in the tests: `FrameworkFilesFixture.isSnapshot` (`FrameworkFilesFixture.kt:40`, `:76`) and the
made version of `FrameworkVersionsEndToEndTest.kt:49-52`.

What needs no change at `1.0.0`: the samples' own versions (`LibrarySample.VERSION`,
`LibraryReleaseEndToEndTest.RELEASE_VERSION` and `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest.VERSION`), and
the README's remaining `-SNAPSHOT` mentions, which speak of a library's own snapshots.

### 2.2 What the landed units hand this one

| From | What | Settled in |
|---|---|---|
| [#3][i3] ([notes](../3-repository-build/consequences.md#4-sibling-units)) | The two version entries. | [5.1](#51-the-two-version-lines) |
| [#3][i3] | The two rules of the organization due before the first release, both closed: [SpartanLaboratories/.github#33][g33] (the CHANGELOG of a second version line) and [SpartanLaboratories/.github#35][g35] (how a new version of a dependency moves a library's own version). | [5.3](#53-the-readmes-account), [5.5](#55-the-changelogs-the-tags-and-the-release-notes), [8.2](#82-marks-on-the-older-documents) |
| [#3][i3] | The known gap that a release's build can fail and the release still happen. | [5.7](#57-the-release) |
| [#6][i6] | The README's rule on a root script that names the base plugin or a plugin that brings it. | [5.3](#53-the-readmes-account) |
| [#7][i7] | Four README rules: `apiDump` once before the first `check`; the line a Java floor above 22 needs; modules side by side; the root script. | [5.3](#53-the-readmes-account) |
| [#8][i8] | Three README rules: the three values a published module has to give (`repository.url`, `pom.description`, `apiDocs.footer`); a root script that names the publishing plugin or Dokka names both plugins, with `apply false`; a library that published before drops its own `publishToMavenCentral()` and `signAllPublications()` calls and the plugin `com.vanniktech.maven.publish`. | [5.3](#53-the-readmes-account) |
| [#8][i8] | A second look at `repository.defaultBranch` and at the block `checks`. | [5.2](#52-the-settings-surface-frozen) |
| [#9][i9] | A second look at the names of the checks' settings, the five task names and `spartanBuild.releaseTag`. | [5.2](#52-the-settings-surface-frozen) |
| [#10][i10] | The catalog published at `1.0.0` with the three plugins at `1.0.0`. | [5.7](#57-the-release) |
| [#11][i11] | The markers line moves beside the framework's, with its CHANGELOG section and its own release notes. | [5.5](#55-the-changelogs-the-tags-and-the-release-notes) |
| [#12][i12] | The snippet test goes into its `e2e` set; the release branch of `FrameworkFilesFixture` first runs at `1.0.0`; its assumption 6, that nested builds take new files because each snapshot has a new timestamp, does not cover a version that stays the same. | [5.4](#54-the-test-of-the-readmes-snippets), [5.1](#51-the-two-version-lines) |
| [#13][i13] | The five status elements of the page and the section of `website/README.md`. | [5.6](#56-what-is-said-of-the-release-before-it-happens) |

[#4][i4] and [#5][i5] hand this unit nothing.

### 2.3 Outside-world facts this unit rests on

| Fact | Source |
|---|---|
| The release is 32 files in nine publications. | [findings, section 1](research/central-upload-and-its-outcomes.md#1-what-central-requires) |
| An upload of the release task is `AUTOMATIC`: one that passes the validation is published with no further step. | [findings, section 2](research/central-upload-and-its-outcomes.md#2-deployment-states-and-what-can-be-done) |
| A published version can never be changed, removed or replaced. | [findings, section 2](research/central-upload-and-its-outcomes.md#2-deployment-states-and-what-can-be-done) |
| A failed validation publishes nothing and leaves the version free. | [findings, section 2](research/central-upload-and-its-outcomes.md#2-deployment-states-and-what-can-be-done) |
| The Maven publish plugin 0.37.0 waits 15 minutes by its code, although its documentation says 60, and drops nothing when a build fails. It reads the limit as a Gradle property, so `gradle.properties` sets it. | [findings, section 3](research/central-upload-and-its-outcomes.md#3-what-the-plugin-does-at-the-end-of-the-build-source-at-tag-0370) |
| A release built on Windows is accepted: a release of this organization was uploaded from Windows on 2026-12-22. | [research, verification](research/README.md#claims-about-this-repository-and-the-organizations-releases) |

Two rules as they stand:

- R-150 (Versioning): "A version moves only when a consumer of a published artifact would see a difference: in its API,
  its behaviour, the dependencies it publishes, or the artifact itself." and "When a published library takes a new
  version of a dependency, what that version does to the library's own public surface decides how far the library's
  version moves."
- R-135 (READMEs and CHANGELOGs): the second version line keeps its CHANGELOG in its module, in the same layout, and the
  root file names each of that line's releases in one line with a link to its section.

Checked on 2026-12-23: none of the nine coordinates is on Maven Central (404 on `repo1.maven.org`), and the repository
has no tag and no GitHub release, so no change of a name breaks anyone.

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| 1 | A11 of the [design](../architecture.md#3-assumptions): Maven Central's validation accepts the three plugin markers and the catalog. | Nothing is published. The publication convention is corrected in a change of its own and the same version is released again ([5.7](#57-the-release)). |
| 2 | The signing key and the credentials for Maven Central are set where the release runs, and the public key is on a key server Central reads. They are not verified here: the release step checks them, the properties by name only ([5.7](#57-the-release)). | The build fails before the upload, or the validation fails. Either way nothing is published. |
| 3 | Maven Central validates the upload within an hour. | The build fails, and the upload can still be published ([5.7](#57-the-release)). |
| 4 | The new end-to-end class passes on the hosted Linux runners as it does on Windows, where it was tried. | The required check fails before the merge. |
| 5 | Later releases of Gradle 9 work with the carried Kotlin plugin, as the README says is expected. Kotlin 2.5.0 documents Gradle up to 9.8.1 ([findings F10](../research/plugin-implementation-and-compatibility.md#f10-the-gradle-range-against-the-kotlin-gradle-plugin-250)); the tests run on 9.7.1 alone. | A release of the framework that carries a newer Kotlin plugin. |
| 6 | A republished framework at an unchanged version reaches later nested builds. It was tried ([5.1](#51-the-two-version-lines)). | The TestKit home is emptied when the framework changes. |

## 4. Non-goals

- A guard that refuses a release of one module beside an upload of another ([#57][i57]). Until then the release is the
  one invocation of [5.7](#57-the-release).
- Retries for HTTP 429 from Maven Central ([#46][i46]).
- The rest a root script of a library can hold, `verifyDocsAggregate`, the toolchain resolver and an umbrella's
  construction, and a root plugin ([#17][i17]).
- Building `test-harness` and `acceptance-tests` by the framework's latest release ([#23][i23]). Both stay on the
  repository's own conventions, since no release exists to build them with.
- The moves of the organization's libraries onto the framework (the design's
  [F7](../consequences.md#8-follow-ups-this-work-leaves)).
- [#56][i56], [#39][i39], [#38][i38], [#37][i37], [#35][i35] and the other open issues.
- A release workflow in CI ([architecture, section 4](../architecture.md#4-non-goals)).
- A verification task inside the release build, and an upload that waits for a person to publish it
  ([research](research/README.md#what-has-to-hold-before-the-upload), "Not taken").
- An install section or a version number on the landing page.
- Any change to the organization's rules or to its release process.
- The organization page's card for this project.

## 5. Design

### 5.1 The two version lines

**The entries move in this change**, beside the README and the changelogs that name them, and not after the tests. What
is tested is then what is released:

- the framework's version is in the classes of each plugin module (the other two compare `build-base`'s with their own),
  in the catalog's three plugin entries, in the POMs and in the module metadata;
- the README's snippets name `1.0.0`, which only a publication at `1.0.0` serves;
- the tests of the framework's own files take another branch at a release version.

**What the landing takes as given:** the versions are set and no further bump is due; the release's candidates are the
five modules `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`; they are
released in one invocation.

**`main` stays at `1.0.0` after the release.** R-150 moves a version only when a consumer would see a difference, so the
next version comes with the change a consumer sees. `ReleaseDocumentsGatingTest` (gating, `build-logic`) makes that move
whole: the README's coordinates, each line's newest CHANGELOG section and the root's link follow the entries. Between
releases, what `main` builds at a published version is published nowhere, since Central refuses a version it has. Off a
snapshot the Maven publish plugin asks for a signature, so from now on a module published anywhere but to its `test`
repository (to Maven Local, for one) needs a signing key. The tests need none.

**An unchanged version in the nested builds.** They share one Gradle user home, `build/testkit/home`, and take the
framework from the modules' `build/test-repo` folders. At a snapshot each publication has a new timestamp; at `1.0.0`
the file names stay the same. Tried on 2026-12-23 in a copy of the repository: after a run at `1.0.0`, a setting added
to the publishing plugin and a version added to the catalog reached the next run's nested builds from the same home.
Gradle reads a repository on disk in place and keeps no copy of its files.

**The version pattern** of `RootBuildFilesGatingTest` takes the optional letter of the organization's scheme, and the
test that pinned both lines to `1.0.0-SNAPSHOT` goes.

**Not taken:** the version moved by the landing after the tests (the tested state would be `1.0.0-SNAPSHOT`, and the
README's snippets could not be built before the landing); a `-SNAPSHOT` version on `main` after the release (a version
that names no difference, and a README whose snippets no build of `main` serves).

### 5.2 The settings surface, frozen

From `1.0.0` a renamed or removed setting, a changed default, and a renamed task, property, alias or coordinate is a
major release ([architecture, section 9](../architecture.md#9-extension-and-stability)). So this is the last change in
which a name can move freely.

| Name | Verdict | Why |
|---|---|---|
| `repository.defaultBranch` | becomes `repository.sourceRef` | It takes a branch, a tag or a commit, and its default is `HEAD`, so the old name says less than it holds: a library that links to its tag would write `defaultBranch = "v1.2.3"`. It stands beside `repository.url`, as ExDoc's `:source_ref` stands beside `:source_url`, and GitHub's API and `actions/checkout` call the same three things a `ref`. The default stays `HEAD`. |
| the block `checks` | stays | It holds the settings of the published-output checks and leaves room for a check of another kind. detekt's settings are in `staticAnalysis`. |
| `checks.loggingBackend` with `enabled` and `additionalBarredModules` | stays | "additional" says that the framework's own list still applies. |
| `checks.releaseMetadata.strictPins` | stays | It names what the library declares with `strictly`. |
| `checks.umbrellaJars.modules` | stays | It takes folders today. The general name lets it take project paths later without a break. |
| the tasks `verifyJavaFloor`, `verifyNoLoggingBackend`, `verifyReleasableMetadata`, `verifyUmbrellaSourcesJar`, `verifyUmbrellaJavadocJar` | stay | They are Stable Core in the design, and libraries of the organization already have tasks of these names, so their scripts and habits carry over. |
| the property `spartanBuild.releaseTag` | stays | It matches the extension's name. |

What holds the frozen surface, so that a later break fails a test:

| Frozen | Held by |
|---|---|
| the settings types and their members | `build-base/api/build-base.api` and `build-publishing/api/build-publishing.api`, with `apiCheck` on `check`; `build-jvm-library` has no public type, so its dump is empty |
| the extension's name and the base settings' defaults | `SpartanBuildExtensionComponentTest` |
| the publishing blocks' defaults | `ChecksSettingsComponentTest`, `PomComponentTest`, `ApiDocsComponentTest` |
| the blocks' shape in a script | `SettingsBlocksGatingTest`, `SettingsBlocksIntegrationTest` |
| the plugin ids | `PublishedPluginGatingTest` of each plugin module |
| the seven test-set tasks | `TestSetDeterministicTest` of `build-base` |
| the five check tasks and the release-tag property | `ChecksNamesGatingTest` |
| `apiDump`, `apiCheck` and `api/<project>.api` | `ApiValidationComponentTest`, `ApiValidationIntegrationTest` |
| `dokkaGeneratePublicationHtml` | `PluginAppliesGatingTest` and `ApiDocsComponentTest` of `build-publishing` |
| the catalog's coordinates and aliases | `CatalogPublicationGatingTest`, `CatalogAliasesGatingTest` |
| the markers' annotation, floors and coordinates | `SupportedExtensionComponentTest`, `MarkersPublicationGatingTest`, `MarkersConsumersEndToEndTest` |
| each documented script | `ReadmeSnippetsEndToEndTest` (new) |

The target seam of `build-base` stays Experimental, behind `ExperimentalSpartanBuildApi`. No Supported Extension surface
exists at `1.0.0`. The one member that changes its name is Stable Core from this release on.

### 5.3 The README's account

One new section, "Applying the framework", stands right after "Status". It has the six topics of the issue as six
subsections. The sections on each plugin stay the reference, and the account links to them instead of repeating a
setting's table. Three passages that would now say the same thing twice give way to a link: the catalog's own snippet
with the paragraph after it, and the publishing plugin's sentence on the root's API reference.

**One library runs through it**, `sample`, of the modules `core` and `stats`: a settings file, a module script, a root
script. Each block's first line is a comment with the file's path, which tells the reader where it goes, and the test
too.

**The root script** has the framework's two plugins with `apply false` and Dokka, one `dokka(project(…))` line per
module, `failOnWarning`, the style sheets, the assets and the footer. R-104 asks for an aggregate over a library's
modules, and the root applies no plugin of the framework that could give it these values. The two `apply false` lines
give every module the same copy of the plugins and of the tools they bring. Without them, a root that names one of those
tools can break the build of the modules; `RootScriptsEndToEndTest` holds the thirteen cases. A library without an API
reference over its modules keeps the two lines alone.

**A plugin the framework does not carry** is shown with a Kotlin compiler plugin, whose version has to be the Kotlin
plugin's: `spartan.versions.kotlin` from the catalog.

| Rule a landed unit left | Where the account has it |
|---|---|
| A root script that names the base plugin or a plugin that brings it ([#6][i6]) | "The root script of a library of several modules", first point. The base plugin by name stays in the section on the JVM library plugin. |
| `apiDump` once before the first `check` ([#7][i7]) | "A module", "A new library" |
| The line a Java floor above 22 needs ([#7][i7]) | "A module", "A Java floor above 22" |
| The modules side by side ([#7][i7]) | "The root script of a library of several modules", last point |
| The root script ([#7][i7], [#8][i8]) | "The root script of a library of several modules" |
| The three required values ([#8][i8]) | "A module" |
| A library that published before drops its own calls and the plugin ([#8][i8]) | "A module", "A library that published before" |

**"How releases are versioned"** lists the framework's own surface (the ids, the settings and their defaults, the task
names, the dump's place, the release-tag property, the coordinates and the aliases) and says that what the checks report
and the versions of the carried tools are not part of it. This is section 9 of the architecture in a library's words.

**Not taken:** a page of its own under `docs/` (the README is where a library looks, and the issue asks for the README);
the account spread over the plugins' reference sections, which a reader would have to put together; a root plugin
([#17][i17]).

### 5.4 The test of the README's snippets

The README is the source and the test reads it, so the text a library copies is the text that is built. Nothing is
repeated in the test, and no marker or tool is added to the README.

**Where a block goes follows from the block alone**, so a block added to the README later is built with no change to the
test:

| The block | What the test does with it |
|---|---|
| its lines name its files (`// settings.gradle.kts`), all of them new | adds them to the documented library |
| it names a file again | builds another form of that library, with the block's files in place of the library's own (today: the plugin the framework does not carry) |
| it names no file | a piece of a module's script: it becomes the script of one more module, `line-<n>`, after its line in the README; one that applies no plugin gets the README's two plugins in front |

```mermaid
flowchart TD
    A["a Kotlin block of README.md"] --> B{"do its lines name files?"}
    B -- no --> C["script of the module line-n"]
    C --> D{"does it apply a plugin?"}
    D -- no --> E["the two plugins of the module script go in front"]
    D -- yes --> F["taken as it is"]
    B -- yes --> G{"is one of the files already named?"}
    G -- no --> H["files of the documented library"]
    G -- yes --> I["another form of the library"]
```

**What is built**, in four nested builds, each with the harness's init script:

1. the documented library, with `apiDump`;
2. the same library, with `build dokkaGeneratePublicationHtml`;
3. each other form, with `compileKotlin` (one form today);
4. the library with the pieces' modules, with `:line-<n>:help` for each, which compiles and runs each script.

**What the README does not show, the test adds:** `stats/build.gradle.kts` with the text of `core`'s, as the README
says; one documented public function in each module; the harness's `gradle.properties`.

**The settings are the README's own.** The framework at `1.0.0` is on no server before the release, so an init script
(`PluginSource.Published.initScript`) puts the four file repositories in front of the repositories the settings name,
for the framework's groups alone. It adds no Maven Central, so a README whose settings leave Maven Central out fails;
and a README that names another version of the framework fails, because the file repositories serve the build's version
alone. Both were tried with the fault put in on purpose, and both failed as they should
([9.4](#94-faults-put-in-on-purpose)).

**Where the code is.** The reader of a document's Kotlin blocks is a general part of the harness, `KotlinSnippet`, with
deterministic tests of its own. The rule of where a block goes is the acceptance tests' own, `ReadmeLibrary`. The
versions are also held by a gating test in `build-logic`, `ReleaseDocumentsGatingTest`, so that a version bump without
its README fails on `check`, in seconds. A README that changes reruns the set: it is an input of `e2eTest`.

The README holds fourteen Kotlin blocks: four that name files and ten pieces.

**Not taken:** a fixed list of headings with a build for each (a new block would go untested until someone adds it);
sample files the README is generated from (a generator to maintain, and a README nobody can edit by hand); compiling the
blocks with the Kotlin compiler alone (it would not know Gradle's plugins, accessors or repositories).

### 5.5 The changelogs, the tags and the release notes

- Each line's CHANGELOG has an empty `## [Unreleased]` and below it `## [1.0.0] - <date>`, where `<date>` is the day of
  the landing. The implementer writes the day of the work. Just before the landing the date is set to its day, in both
  headings and in the root's link, and `ReleaseDocumentsGatingTest` fails when the link and the markers' heading differ.
- There is one group, `### Added`. The seven entries under `### Fixed`, six in the root file and one in the markers',
  go: no version was published that they fix. What a library can see of them is in `Added`, such as `build-base` in
  compile scope ([#34][i34]).
- Each section opens with a sentence for the reader of a GitHub release, since the release's notes open with this text.
- The root names the markers' release in one entry with a link to `markers-core/CHANGELOG.md#100---<date>`, the anchor
  GitHub gives the heading.
- The tags are `1.0.0` for the framework line, whose GitHub release opens with the root section, and
  `markers-core-1.0.0` for the markers line, whose release opens with the section of `markers-core/CHANGELOG.md`. Both
  name the merge commit of the landing, and [5.7](#when-it-is-done) says when they are pushed. The rules this rests on
  are in force: [SpartanLaboratories/.github#33][g33] and [SpartanLaboratories/.github#35][g35] are closed.
- Before the landing the headings and the linked line are read once more against R-135, and each file is searched for
  the heading as the release process looks for it, `## [1.0.0] - `.
- Both files' dead link to the versioning rule is corrected.

### 5.6 What is said of the release before it happens

The change lands before the release, and Central serves the files some time after it. In between, the releases page
already lists `1.0.0`, because the GitHub releases are made as soon as the release build succeeds
([5.7](#when-it-is-done)). One text is true at all three moments.

| Place | What it says | Why it is true at each moment |
|---|---|---|
| the README's first paragraph and Status | `1.0.0` is the version of the first release; the releases page lists what is out; Central can take longer to serve it. | It names a version and sends the reader to the list. It claims no release. |
| the README's catalog and markers sections | No "not published yet". | The coordinates are what they are before and after. |
| the site's five elements | No status. The lede links to the releases page and to the README's account. Still no version number, which `ProjectSiteGatingTest` holds. | "Its releases go to Maven Central" holds with none out. |
| `website/README.md` | The page carries no version and does not say which versions are out. | A release leaves it as it is. |
| `CONTRIBUTING.md` | The bullet on `1.0.0-SNAPSHOT` goes; what moves the framework line, the documents that move with a version and how a release is made come in. | These are rules, not states. |

If the release is put off or fails, every one of these stays true.

The stylesheet gets one rule, `.lede a { text-decoration: underline; }`. The lede now holds links, the site's links have
no underline, and their colour alone differs from the lede's text by 1.13:1 in the dark theme and 2.03:1 in the light
one, where WCAG 1.4.1 asks for 3:1 or another cue.

Rows of the older documents that only the release closes stay open in the documents that land
([8.2](#82-marks-on-the-older-documents)).

### 5.7 The release

#### What it is

After the landing, one Gradle build from the merged commit:

```bash
./gradlew :build-base:publishAndReleaseToMavenCentral :build-jvm-library:publishAndReleaseToMavenCentral \
    :build-publishing:publishAndReleaseToMavenCentral :build-catalog:publishAndReleaseToMavenCentral \
    :markers-core:publishAndReleaseToMavenCentral --console=plain
```

- **One invocation**, because a build's uploads are one deployment and a release takes every upload of its build
  ([#57][i57]). Two invocations would be two release events, and a build that uploads one module and releases another
  would release both.
- No plain `publishToMavenCentral` runs in the same build, and `dropMavenCentralDeployment` never runs in one build with
  a publish task.
- It uploads one deployment, named `io.github.spartanlaboratories-1.0.0`, as `AUTOMATIC`: once it passes the validation
  it is published with no further step.
- It uploads the 32 files of nine publications below, each with its signature and checksums, and nothing of
  `test-harness`, `acceptance-tests` or `markers-core-commoncheck`, which have no publication. The paths are those under
  `io/github/spartanlaboratories/`.

```text
build-base/1.0.0/build-base-1.0.0-javadoc.jar
build-base/1.0.0/build-base-1.0.0-sources.jar
build-base/1.0.0/build-base-1.0.0.jar
build-base/1.0.0/build-base-1.0.0.module
build-base/1.0.0/build-base-1.0.0.pom
build-catalog/1.0.0/build-catalog-1.0.0.module
build-catalog/1.0.0/build-catalog-1.0.0.pom
build-catalog/1.0.0/build-catalog-1.0.0.toml
build-jvm-library/1.0.0/build-jvm-library-1.0.0-javadoc.jar
build-jvm-library/1.0.0/build-jvm-library-1.0.0-sources.jar
build-jvm-library/1.0.0/build-jvm-library-1.0.0.jar
build-jvm-library/1.0.0/build-jvm-library-1.0.0.module
build-jvm-library/1.0.0/build-jvm-library-1.0.0.pom
build-publishing/1.0.0/build-publishing-1.0.0-javadoc.jar
build-publishing/1.0.0/build-publishing-1.0.0-sources.jar
build-publishing/1.0.0/build-publishing-1.0.0.jar
build-publishing/1.0.0/build-publishing-1.0.0.module
build-publishing/1.0.0/build-publishing-1.0.0.pom
build/base/io.github.spartanlaboratories.build.base.gradle.plugin/1.0.0/io.github.spartanlaboratories.build.base.gradle.plugin-1.0.0.pom
build/jvm-library/io.github.spartanlaboratories.build.jvm-library.gradle.plugin/1.0.0/io.github.spartanlaboratories.build.jvm-library.gradle.plugin-1.0.0.pom
build/publishing/io.github.spartanlaboratories.build.publishing.gradle.plugin/1.0.0/io.github.spartanlaboratories.build.publishing.gradle.plugin-1.0.0.pom
markers-core-jvm/1.0.0/markers-core-jvm-1.0.0-javadoc.jar
markers-core-jvm/1.0.0/markers-core-jvm-1.0.0-sources.jar
markers-core-jvm/1.0.0/markers-core-jvm-1.0.0.jar
markers-core-jvm/1.0.0/markers-core-jvm-1.0.0.module
markers-core-jvm/1.0.0/markers-core-jvm-1.0.0.pom
markers-core/1.0.0/markers-core-1.0.0-javadoc.jar
markers-core/1.0.0/markers-core-1.0.0-kotlin-tooling-metadata.json
markers-core/1.0.0/markers-core-1.0.0-sources.jar
markers-core/1.0.0/markers-core-1.0.0.jar
markers-core/1.0.0/markers-core-1.0.0.module
markers-core/1.0.0/markers-core-1.0.0.pom
```

#### What has to hold before the landing

A published version can never be changed, so everything that can be tested is tested on the branch, at `1.0.0`.

| What | Checked by |
|---|---|
| every module builds and passes its checks | `./gradlew build` ([9.2](#92-runs-r-1025)) |
| the three nested-build sets pass | `integrationTest`, `e2eTest`, `nonfunctionalTest` ([9.2](#92-runs-r-1025)) |
| the API reference renders with no warning | `dokkaGeneratePublicationHtml` |
| the README's snippets build | `ReadmeSnippetsEndToEndTest` |
| each plugin module's files, the jars' contents and class versions, the POM's entries and dependencies, the module metadata | `PluginModuleFilesEndToEndTest` |
| the marker POMs | `MarkerArtifactsEndToEndTest` |
| the catalog's files and entries | `PublishedCatalogEndToEndTest` |
| the markers' POMs and module metadata, their classes and what a consumer resolves | `MarkersPublicationGatingTest`, `SupportedExtensionComponentTest`, `MarkersConsumersEndToEndTest` |
| the release's files are complete, each with a signature that verifies | the signed rehearsal ([9.3](#93-the-signed-rehearsal)) |
| no `SNAPSHOT` in any POM, module metadata or catalog | the signed rehearsal |
| the changelogs' headings and link | `ReleaseDocumentsGatingTest` and the reading against R-135 ([5.5](#55-the-changelogs-the-tags-and-the-release-notes)) |
| the three required CI checks are green | the pull request |

#### What only the release step can check

The signing key and the credentials are not verified here. Each point below is checked before the release command runs.

1. The checkout is the merge commit of the landing on `main`, and its working tree is clean.
2. `version` and `markersVersion` are both `1.0.0`. A `-SNAPSHOT` version is left out of the deployment without a word
   and sent to the snapshot repository instead.
3. None of the nine version folders answers on `repo1.maven.org`. Each line of this prints `404`:

   ```bash
   for publication in build-base build-jvm-library build-publishing build-catalog markers-core markers-core-jvm \
       build/base/io.github.spartanlaboratories.build.base.gradle.plugin \
       build/jvm-library/io.github.spartanlaboratories.build.jvm-library.gradle.plugin \
       build/publishing/io.github.spartanlaboratories.build.publishing.gradle.plugin; do
       url=https://repo1.maven.org/maven2/io/github/spartanlaboratories/$publication/1.0.0/
       echo "$(curl -s -o /dev/null -w '%{http_code}' "$url") $url"
   done
   ```

4. No earlier upload of these coordinates is still under way. Before the first attempt there is none. After a failed
   one, the [Portal's deployments page](https://central.sonatype.com/publishing/deployments), behind the account's
   sign-in, lists it.
5. The four properties `mavenCentralUsername`, `mavenCentralPassword`, `signingInMemoryKey` and
   `signingInMemoryKeyPassword` are set where the build runs (`signingInMemoryKeyId` too, when the key needs one). They
   are seen by name only: in the `gradle.properties` of the Gradle user home, or as `ORG_GRADLE_PROJECT_<name>`
   variables. No value is printed, so `./gradlew properties` is not used. In place of the signing ones a machine can
   have Gradle's own `signing.keyId`, `signing.password` and `signing.secretKeyRingFile`, which the plugin falls back
   to.
6. The public half of the signing key is on a key server Central reads (`keyserver.ubuntu.com`, `keys.openpgp.org` or
   `pgp.mit.edu`), and the signature is the primary key's. Both are read from one signature made with the release's key,
   with nothing uploaded:

   ```bash
   ./gradlew :build-catalog:publishToMavenLocal -Dmaven.repo.local=<empty folder>
   # in the folder of build-catalog 1.0.0, with GNUPGHOME set to another empty folder
   gpg --list-packets build-catalog-1.0.0.toml.asc          # names the id of the key that signed
   gpg --keyserver keyserver.ubuntu.com --recv-keys <key id>
   gpg --status-fd 1 --verify build-catalog-1.0.0.toml.asc build-catalog-1.0.0.toml
   ```

   The last command prints a `GOODSIG` line; an expired key gives `EXPKEYSIG` in its place, and a key the server does
   not have `NO_PUBKEY`. In its `VALIDSIG` line the first fingerprint, the signing key's, equals the last, the primary
   key's. Both folders are deleted afterwards.
7. The two tags are made on the merge commit, locally. None is pushed before the release build has succeeded
   ([When it is done](#when-it-is-done)). A tag that already exists at another commit stops the release here, with
   nothing uploaded.

   ```bash
   git tag -a 1.0.0 <merge commit> -m "1.0.0"
   git tag -a markers-core-1.0.0 <merge commit> -m "markers-core-1.0.0"
   ```

8. `./gradlew build` passes on the same commit. Where it fails, nothing was uploaded, and it is handled like a task that
   fails in the release build ([below](#what-each-end-means)).

Whether the credentials may publish to the namespace shows only at the upload. A refusal publishes nothing.

#### While it runs

- It can take more than an hour: the build, then up to an hour of waiting. Nothing may end it before, so no shell or job
  limit below that applies, and nobody interrupts it.
- Its whole output is written to a file that is kept, because the deployment's id is printed once:
  `Uploaded bundle to Central Portal as AUTOMATIC, deployment id: <id>`. `--console=plain` leaves every line in it.

#### What each end means

The line with the id divides the cases
([findings, section 4](research/central-upload-and-its-outcomes.md#4-the-ways-the-build-can-end)). A failure after the
tasks reads `Failed to stop service 'maven-central-build-service'.`, with the cause below it.

| The build ends | Published? | Do |
|---|---|---|
| Success | Validated, its publication under way and not confirmed. | Record the release, push the two tags and make the two GitHub releases, at once ([When it is done](#when-it-is-done)). |
| A task fails (`> Task … FAILED`), and there is no `Uploaded bundle` line | No. Nothing was uploaded. | Delete the two local tags. Correct the cause and run the same command again, at the same version. A correction that changes the repository lands first, and the checks above hold for the new commit. |
| The validation fails (`Deployment <id> failed validation:`) | No. The version is still free. | Delete the two local tags. Read the errors, correct, release the same version again. |
| The upload request fails (`Upload failed:`, or a network error), and no id is printed | Unknown. | Look at the nine version folders once: where all of them are served, as a success. Otherwise keep the local tags and read the Portal's deployments page. A deployment there is read as after the wait's limit. Upload again only when none is there, or it is `FAILED`. |
| The wait reaches its limit (`Deployment validation timed out after 3600s. Last known state: <state>`), or a status request fails or is lost after the id | It may be, now or later. | Look at the nine version folders once: where all of them are served, as a success. Otherwise keep the local tags and read the state of that id on the Portal. `PENDING`, `VALIDATING`, `VALIDATED`, `PUBLISHING`: wait, and never upload again. `PUBLISHED`: as a success. `FAILED`: as a failed validation. |
| Interrupted (Ctrl+C, the daemon or the machine lost) | Unknown. | As when the upload request fails, or, once an id was printed, as after the wait's limit. |

- **No failed build is run again by itself.** A person reads the cause first, because a second upload beside one that is
  still under way cannot be taken back.
- **Before the version is used again after a `FAILED` deployment**, each of the nine folders is looked at on
  `repo1.maven.org`. Where one of them serves a file, that version cannot be uploaded again: the correction goes out
  under a new version, in a change of its own.
- **A publication can still fail after a build that succeeded**, and the build does not report it. The tags and the
  GitHub releases are out by then. Where the same commit is released again, they stay. Where a corrected commit or a new
  version takes its place, they are taken back by hand first: they name files Maven Central does not serve, and a tag
  that exists at another commit stops a release.

```mermaid
flowchart TD
    TAGS["make the two tags on the merge commit, push none"] --> RUN["the one release command"]
    RUN --> OUTCOME{"how does the build end?"}
    OUTCOME -- "it succeeds: validated" --> DONE["record the release as not confirmed yet, push the tags, make the GitHub releases"]
    OUTCOME -- "a task or the validation failed: nothing is published" --> AGAIN["delete the local tags, correct the cause, run again at the same version"]
    OUTCOME -- "any other end: unknown" --> SERVED{"does repo1 serve all nine version folders?"}
    SERVED -- yes --> DONE
    SERVED -- no --> STATE{"the deployment on the Portal"}
    STATE -- "none for 1.0.0" --> AGAIN
    STATE -- "PENDING, VALIDATING, VALIDATED, PUBLISHING" --> WAIT["wait, never upload again"]
    WAIT --> STATE
    STATE -- PUBLISHED --> DONE
    STATE -- FAILED --> LOOK{"does repo1 serve a file of 1.0.0?"}
    LOOK -- no --> AGAIN
    LOOK -- yes --> NEW["a new version, in a change of its own"]
    DONE --> CONFIRMED["later: PUBLISHED, and the nine version folders are served: confirmed"]
```

#### If the validation refuses the plugin markers or the catalog

This is assumption A11. Nothing is published, no tag is pushed, and both lines stay unreleased together. The
publication convention (`buildframework.publication`) is corrected in a change of its own, with a test, and the same
version is released again.

#### When it is done

The release is made when its build succeeds. Maven Central has validated the upload by then and publishes it with no
further step, so what follows waits neither for `PUBLISHED` nor for the files:

1. The record of the release names the versions and the deployment's id, and says that the publication is not confirmed
   yet.
2. The two tags are pushed.
3. The two GitHub releases of [5.5](#55-the-changelogs-the-tags-and-the-release-notes) are made, one from each tag.

A11 is settled by the same answer of Maven Central: a build that succeeds has had the plugin markers and the catalog
validated with the rest. The publication is confirmed later, when the Portal says `PUBLISHED` and the nine version
folders are served, and no step of the release waits for it. No commit follows the release.

#### The wait

`SONATYPE_CLOSE_TIMEOUT_SECONDS=3600` stands in the root `gradle.properties`, which every release then uses, whoever
starts it. The plugin's default is 15 minutes. The end of the wait changes nothing at Central and only loses the build's
report of the outcome. A gating test holds the entry.

**Not taken:** a check task inside the release build, which would read the very files the upload sends, whose form
Central's validation covers and whose contents the tests cover; an upload that a person publishes afterwards, which
would leave a deployment on the Portal that a later step has to publish or drop
([research](research/README.md#what-has-to-hold-before-the-upload)); tags and GitHub releases that wait until Maven
Central serves the files, which would leave a release that can no longer be stopped without its tags for as long as that
takes.

### 5.8 Error handling, mutability and concurrency

R-29 (Error handling) applies to every new signature.

| Signature | On failure |
|---|---|
| `KotlinSnippet.parse(markdown: String): Result<List<KotlinSnippet>>` | A document it cannot read (a block that is not closed, a line before the first file's name, a file named twice) is an expected failure: an `IllegalArgumentException` whose message starts with `line <n>:`. |
| `KotlinSnippet(line, heading, text)` | Throws the same exception for a block that breaks the last two rules, since such a value must not exist. |
| `ReadmeLibrary(readme: String)` | Unwraps the reader with `getOrThrow()`: the README is this repository's own, and a test's setup has no use for the failure as a value. Throws `NoSuchElementException` when no block names `core/build.gradle.kts`. |
| `PluginSource.Published.initScript(): String` | Cannot fail. |

Every type is immutable: `val`s and read-only collections, and no `var` outside the reader's own loop. Nothing is shared
between threads; the nested builds run one after another in `@BeforeAll`, under the harness's one TestKit home and its
lock. No production behaviour gains a failure path: the rename changes a name.

## 6. File-by-file changes

In the order of the stages. A new file goes in as given. A hunk is applied to the file as it is on `main`. The
repository's files have the line ends `.gitattributes` gives them.

### 6.1 The renamed setting

`repository.defaultBranch` becomes `repository.sourceRef`, with its convention's constant and the parameter of
`GitHubRepository.source`, and the tests that name it follow. The files, under `build-publishing/`:

- `src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt`, `BuildPublishingPlugin.kt`, `ApiDocs.kt`,
  `GitHubRepository.kt`;
- `src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt`,
  `AppliedPluginsComponentTest.kt`;
- `src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt`;
- `api/build-publishing.api`, which `./gradlew :build-publishing:apiDump` writes, never a hand. The hunk shows what it
  writes.

The README's row of the setting is in [6.3](#63-readmemd) and lands with this rename.

```diff
--- a/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt
+++ b/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/RepositorySettings.kt
@@ -37,4 +37,4 @@
      * moved and a file may be gone.
      */
-    public abstract val defaultBranch: Property<String>
+    public abstract val sourceRef: Property<String>
 }
--- a/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt
+++ b/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/BuildPublishingPlugin.kt
@@ -51,5 +51,5 @@
         val apiDocs = blocks.create("apiDocs", ApiDocsSettings::class.java)
         val checks = blocks.create("checks", ChecksSettings::class.java)
-        repository.defaultBranch.convention(DEFAULT_BRANCH)
+        repository.sourceRef.convention(DEFAULT_SOURCE_REF)
         checks.loggingBackend.enabled.convention(true)
 
@@ -81,5 +81,5 @@
 
         /** GitHub shows the default branch of a repository under this name, whatever the branch's own. */
-        const val DEFAULT_BRANCH = "HEAD"
+        const val DEFAULT_SOURCE_REF = "HEAD"
     }
 }
--- a/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt
+++ b/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt
@@ -84,5 +84,5 @@
         set.sourceLink { link ->
             link.localDirectory.set(sources)
-            link.remoteUrl.set(repository.defaultBranch.map { github.source(it, path) })
+            link.remoteUrl.set(repository.sourceRef.map { github.source(it, path) })
         }
     }
--- a/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt
+++ b/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/GitHubRepository.kt
@@ -30,10 +30,10 @@
      * The address of a file or folder on GitHub.
      *
-     * @param branch a branch, a tag or a commit, or `HEAD` for the default branch.
+     * @param ref a branch, a tag or a commit, or `HEAD` for the default branch.
      * @param file the path from the repository's root, with `/` between its parts.
      * @return the address, with what a URL does not take escaped.
      */
-    fun source(branch: String, file: String): URI {
-        val address = URI("https", "github.com", "/$path/blob/$branch/$file", null).toString()
+    fun source(ref: String, file: String): URI {
+        val address = URI("https", "github.com", "/$path/blob/$ref/$file", null).toString()
         // The constructor leaves a letter outside ASCII as it is. toASCIIString() would first compose an accent with
         // its letter, and to git that is another path.
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/ApiDocsComponentTest.kt
@@ -270,5 +270,5 @@
         mapOf(null to "HEAD", "v1.2.3" to "v1.2.3").forEach { (set, shown) ->
             val project = inMemoryLibrary(directory.resolve(shown))
-            set?.let(project.repositorySettings.defaultBranch::set)
+            set?.let(project.repositorySettings.sourceRef::set)
 
             val links = project.evaluated().dokka.dokkaSourceSets.map { it.sourceLinks.single() }
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/AppliedPluginsComponentTest.kt
@@ -79,5 +79,5 @@
         with(project.repositorySettings) {
             url.set(project.unread())
-            defaultBranch.set(project.unread())
+            sourceRef.set(project.unread())
         }
         with(project.pomSettings) {
--- a/build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt
+++ b/build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/SettingsBlocksIntegrationTest.kt
@@ -33,5 +33,5 @@
             |    repository {
             |        url = "https://github.com/SpartanLaboratories/Sample"
-            |        defaultBranch = "main"
+            |        sourceRef = "main"
             |    }
             |    pom {
--- a/build-publishing/api/build-publishing.api
+++ b/build-publishing/api/build-publishing.api
@@ -53,5 +53,5 @@
 
 public abstract class com/spartanlabs/build/publishing/RepositorySettings {
-	public abstract fun getDefaultBranch ()Lorg/gradle/api/provider/Property;
+	public abstract fun getSourceRef ()Lorg/gradle/api/provider/Property;
 	public abstract fun getUrl ()Lorg/gradle/api/provider/Property;
 }
```

### 6.2 The harness

The harness gains a reader of a document's Kotlin blocks, and a published plugin source gains its init script.

New: `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/KotlinSnippet.kt`.

```kotlin
package com.spartanlabs.testing.support.build

/**
 * A Kotlin block of a Markdown document, as a README shows a script to its reader: the lines between an opening fence
 * of the language `kotlin`, `kt` or `kts` and its closing fence. An immutable value.
 *
 * @property line the number of the opening fence's line in the document, from 1.
 * @property heading the text of the nearest heading above the block, without its `#` signs; empty when there is none.
 * @property text the block's lines, each ending in `\n`, without the opening fence's indentation, so a block inside a
 *   list item reads as one outside it.
 * @throws IllegalArgumentException if [text] names its files and holds a line before the first name, or names one file
 *   twice; the message starts with `line <n>:`.
 */
public data class KotlinSnippet(val line: Int, val heading: String, val text: String) {

    /**
     * The scripts the block holds, by path, when it names their files. A line that is a comment of nothing but a path
     * ending in `.gradle.kts`, such as `// core/build.gradle.kts`, starts the script of that path, which ends at the
     * next such line or at the block's end, without the blank lines around it. In the block's order, as a read-only
     * map; empty when the block names no file.
     */
    public val scripts: Map<String, String> = scriptsOf(line, text.lines())

    /** The reader of a document's Kotlin blocks. */
    public companion object {
        private val LANGUAGES = setOf("kotlin", "kt", "kts")

        // A fence of three or more backticks. Group 1 is its indentation, group 2 its backticks and group 3 the
        // language, the first word after them. No backtick follows them, so a line of inline code is no fence.
        //language=RegExp
        private val FENCE = Regex("""( *)(`{3,})\s*([^\s`]*)[^`]*""")

        // A heading written with `#` signs; group 1 is its text, without the signs a heading may also end with.
        //language=RegExp
        private val HEADING = Regex("""#{1,6}\s+(.*?)(?:\s+#+)?\s*""")

        // A line that names the file of the script below it; group 1 is the path.
        //language=RegExp
        private val FILE_NAME = Regex("""//\s*(\S+\.gradle\.kts)\s*""")

        /**
         * Reads the Kotlin blocks of a Markdown document, in its order. `\r\n` and `\n` line ends read alike. Blocks
         * of other languages are skipped, and a `#` line inside one is no heading. A fence of tildes and a heading
         * underlined with `=` or `-` are not recognised.
         *
         * @param markdown the document's text.
         * @return the blocks, as a read-only list, or a failure holding an [IllegalArgumentException] whose message
         *   starts with `line <n>:` when a block is not closed, or when a Kotlin block names its files and holds a line
         *   before the first name or names one file twice.
         */
        public fun parse(markdown: String): Result<List<KotlinSnippet>> = runCatching { read(markdown.lines()) }

        private fun read(lines: List<String>): List<KotlinSnippet> {
            val snippets = mutableListOf<KotlinSnippet>()
            var heading = ""
            var index = 0
            while (index < lines.size) {
                val fence = FENCE.matchEntire(lines[index])
                if (fence == null) {
                    HEADING.matchEntire(lines[index])?.let { heading = it.groupValues[1] }
                    index++
                } else {
                    val (indentation, backticks, language) = fence.destructured
                    val end = (index + 1..lines.lastIndex).firstOrNull { closes(lines[it], backticks) }
                    requireNotNull(end) { "line ${index + 1}: the block is not closed" }
                    if (language in LANGUAGES) {
                        val text = lines.subList(index + 1, end)
                            .joinToString("") { it.drop(it.commonPrefixWith(indentation).length) + "\n" }
                        snippets += KotlinSnippet(index + 1, heading, text)
                    }
                    index = end + 1
                }
            }
            return snippets
        }

        // A closing fence holds nothing but backticks, at least as many as the opening one.
        private fun closes(line: String, backticks: String): Boolean =
            line.trim().let { it.length >= backticks.length && it.all { character -> character == '`' } }

        private fun scriptsOf(line: Int, lines: List<String>): Map<String, String> {
            // Where each script starts: the index of the line that names its file, and the path.
            val starts = lines.withIndex().mapNotNull { (index, text) ->
                FILE_NAME.matchEntire(text)?.let { index to it.groupValues[1] }
            }
            if (starts.isEmpty()) return emptyMap()
            require(lines.take(starts.first().first).all(String::isBlank)) {
                "line $line: a block that names its files holds a line before the first name"
            }
            require(starts.distinctBy { it.second }.size == starts.size) { "line $line: a block names a file twice" }
            val ends = starts.drop(1).map { it.first } + lines.size
            return starts.zip(ends).associate { (start, end) ->
                val (index, path) = start
                path to script(lines.subList(index + 1, end))
            }
        }

        // A script's lines as a file holds them, without the blank lines around them.
        private fun script(lines: List<String>): String =
            lines.dropWhile(String::isBlank).dropLastWhile(String::isBlank).joinToString("") { "$it\n" }
    }
}
```

Changed: `test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt`. The `exclusiveContent`
block becomes a function of its own, which the repository statements and the init script share.

```diff
--- a/test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt
+++ b/test-harness/src/main/kotlin/com/spartanlabs/testing/support/build/PluginSource.kt
@@ -75,5 +75,29 @@
         override val injectsClasspath: Boolean get() = false
 
-        override fun repositoryStatements(): List<String> =
+        override fun repositoryStatements(): List<String> = exclusiveContent() + MAVEN_CENTRAL
+
+        /**
+         * A Gradle init script that puts the file repositories in front of the repositories a build names itself, for
+         * its plugins and for its dependencies: for a build whose settings are given, such as those a document shows.
+         * The script adds the `exclusiveContent` block of [repositoryStatements] and not Maven Central, which the
+         * settings have to name. A build takes it with `--init-script`.
+         *
+         * @return the script, ending with a line break.
+         */
+        public fun initScript(): String =
+            buildString {
+                appendLine("beforeSettings {")
+                listOf("pluginManagement", "dependencyResolutionManagement").forEach { section ->
+                    appendLine("    $section {")
+                    appendLine("        repositories {")
+                    exclusiveContent().forEach { appendLine("            $it") }
+                    appendLine("        }")
+                    appendLine("    }")
+                }
+                appendLine("}")
+            }
+
+        // The one block over every repository, line by line, that serves the groups from the file repositories alone.
+        private fun exclusiveContent(): List<String> =
             buildList {
                 add("exclusiveContent {")
@@ -85,5 +109,4 @@
                 add("    }")
                 add("}")
-                add(MAVEN_CENTRAL)
             }
 
```

New: `test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/KotlinSnippetDeterministicTest.kt`.

```kotlin
package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.KotlinSnippet
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the reader of a Markdown document's Kotlin blocks on literal text: a block with its line, the
 * heading above it and its text; the three names of the language, and other languages skipped with what they hold; a
 * block in a list item without its indentation; `\r\n` and `\n` read alike; a longer fence that holds a shorter one;
 * the scripts of a block that names its files; and the documents it refuses, with the line and the reason.
 */
class KotlinSnippetDeterministicTest {

    private fun read(vararg lines: String): List<KotlinSnippet> =
        KotlinSnippet.parse(lines.joinToString("\n")).getOrThrow()

    private fun assertRefused(line: Int, reason: String, vararg lines: String) {
        val failure = KotlinSnippet.parse(lines.joinToString("\n")).exceptionOrNull()

        assertIs<IllegalArgumentException>(failure)
        assertEquals("line $line: $reason", failure.message)
    }

    //region the blocks of a document
    @JUnitTest
    fun `a block is read with its line, the heading above it and its text`() {
        assertEquals(
            listOf(KotlinSnippet(4, "Use it", "val a = 1\n\nval b = 2\n")),
            read("# Title", "", "## Use it ##", "```kotlin", "val a = 1", "", "val b = 2", "```", "## After"),
        )
    }

    @JUnitTest
    fun `a block above every heading has an empty heading`() {
        assertEquals(listOf(KotlinSnippet(1, "", "a\n")), read("```kotlin", "a", "```"))
    }

    @JUnitTest
    fun `the language is kotlin, kt or kts, with or without words after it`() {
        listOf("```kotlin", "```kt", "``` kts", "```kotlin title=\"x\"").forEach { fence ->
            assertEquals(listOf(KotlinSnippet(1, "", "a\n")), read(fence, "a", "```"), fence)
        }
    }

    @JUnitTest
    fun `a block of another language or of none is skipped, and a comment in it is no heading`() {
        assertEquals(
            listOf(KotlinSnippet(9, "Real", "a\n")),
            read(
                "# Real", "```sh", "# not a heading", "```", "```", "b", "```", "text ```kotlin``` text",
                "```kotlin", "a", "```",
            ),
        )
    }

    @JUnitTest
    fun `a block in a list item loses the fence's indentation and no more`() {
        assertEquals(
            "a {\n    b\n}\nc\n",
            read("- item", "", "  ```kotlin", "  a {", "      b", "  }", "c", "  ```").single().text,
        )
    }

    @JUnitTest
    fun `both line ends read alike`() {
        val lines = listOf("# H", "```kotlin", "// a.gradle.kts", "a", "```", "")

        assertEquals(KotlinSnippet.parse(lines.joinToString("\n")), KotlinSnippet.parse(lines.joinToString("\r\n")))
    }

    @JUnitTest
    fun `a fence is closed by one at least as long`() {
        assertEquals(listOf(KotlinSnippet(1, "", "```\na\n```\n")), read("````kotlin", "```", "a", "```", "`````"))
    }

    @JUnitTest
    fun `a document without a Kotlin block has none`() {
        assertTrue(read("# Title", "text").isEmpty())
    }
    //endregion

    //region the scripts of a block
    @JUnitTest
    fun `a block that names its files holds a script for each, without the blank lines around it`() {
        val snippet = read(
            "```kotlin", "// settings.gradle.kts", "a", "", "b", "",
            "// core/build.gradle.kts", "", "c // d.gradle.kts", "```",
        ).single()

        assertEquals(
            listOf("settings.gradle.kts" to "a\n\nb\n", "core/build.gradle.kts" to "c // d.gradle.kts\n"),
            snippet.scripts.toList(),
        )
    }

    @JUnitTest
    fun `a block that names no file holds no script`() {
        assertEquals(emptyMap(), read("```kotlin", "// a comment about build.gradle.kts", "a", "```").single().scripts)
    }
    //endregion

    //region refusals
    @JUnitTest
    fun `a block that is not closed is refused`() {
        assertRefused(2, "the block is not closed", "# H", "```kotlin", "a")
        assertRefused(1, "the block is not closed", "```sh", "a")
    }

    @JUnitTest
    fun `a line before the first file's name is refused`() {
        assertRefused(
            1, "a block that names its files holds a line before the first name",
            "```kotlin", "a", "// build.gradle.kts", "b", "```",
        )
    }

    @JUnitTest
    fun `a file named twice in one block is refused`() {
        assertRefused(
            1, "a block names a file twice",
            "```kotlin", "// build.gradle.kts", "a", "// build.gradle.kts", "b", "```",
        )
    }
    //endregion
}
```

Changed: `test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt`.

```diff
--- a/test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt
+++ b/test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/PluginSourceDeterministicTest.kt
@@ -24,5 +24,6 @@
  * Deterministic tests - [PluginSource]: what each of the two sources renders for a settings `repositories` block and for
  * a plugin request, the one `exclusiveContent` block of the published source with the union of its repositories' groups,
- * and the published sources and plugin requests it refuses.
+ * the init script that puts that block in front of a build's own repositories, and the published sources and plugin
+ * requests it refuses.
  */
 class PluginSourceDeterministicTest {
@@ -114,4 +115,39 @@
     }
 
+    @JUnitTest
+    fun `published - the init script puts the block in front of a build's plugin and dependency repositories alone`() {
+        assertEquals(
+            """
+            |beforeSettings {
+            |    pluginManagement {
+            |        repositories {
+            |            exclusiveContent {
+            |                forRepositories(
+            |                    maven { name = "r1"; url = uri("file:///file-repositories/a/") },
+            |                )
+            |                filter {
+            |                    includeGroupAndSubgroups("g1")
+            |                }
+            |            }
+            |        }
+            |    }
+            |    dependencyResolutionManagement {
+            |        repositories {
+            |            exclusiveContent {
+            |                forRepositories(
+            |                    maven { name = "r1"; url = uri("file:///file-repositories/a/") },
+            |                )
+            |                filter {
+            |                    includeGroupAndSubgroups("g1")
+            |                }
+            |            }
+            |        }
+            |    }
+            |}
+            |""".trimMargin(),
+            published(FileRepository("r1", first, setOf("g1"))).initScript(),
+        )
+    }
+
     @JUnitTest
     fun `no statement of either source mentions the plugin portal`() {
```

### 6.3 `README.md`

The new section goes between "Status" and "The base plugin", ahead of the heading `## The base plugin`, with a blank
line between them. The outer fence below is not part of the README.

````markdown
## Applying the framework

A library applies the framework in its settings and in the script of each module, and a library of several modules in
its root script as well. The scripts below are one library named `sample`, of the modules `core` and `stats`. The
sections after this one describe each plugin with all its settings.

### The settings

```kotlin
// settings.gradle.kts
pluginManagement {
    repositories { mavenCentral() }
}

dependencyResolutionManagement {
    repositories { mavenCentral() }
    versionCatalogs {
        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }
    }
}

rootProject.name = "sample"
include("core", "stats")
```

- **The framework's version stands here and nowhere else.** [The catalog](#the-version-catalog) holds the framework's
  three plugins at its own version, so this one line moves a library to another release. `spartan` is the library's own
  name for it.
- **The plugins come from Maven Central.** Unless the settings name a repository for plugins, Gradle looks for them on
  the Gradle Plugin Portal alone, and the framework is not there. Every plugin the framework brings is on Maven Central
  too. A library that applies a plugin published on the Portal alone, such as the Foojay toolchain resolver, adds
  `gradlePluginPortal()` beside `mavenCentral()`.
- **A JDK 21** compiles and tests the library, unless [`javaToolchain`](#the-base-plugin) names another release. Gradle
  takes one it finds on the machine, and downloads one only in a build whose settings apply a toolchain resolver.

### A module

```kotlin
// core/build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
}

group = "io.github.spartanlaboratories"
version = "0.1.0"

spartanBuild {
    repository { url = "https://github.com/SpartanLaboratories/Sample" }
    pom { description = "What the library does, in a sentence." }
    apiDocs { footer = "&copy; 2026 Spartan Laboratories" }
}
```

[The JVM library plugin](#the-jvm-library-plugin) makes the module a Kotlin/JVM library, and
[the publishing plugin](#the-publishing-plugin) publishes it. The three values in `spartanBuild` are those a published
module has to give; every other setting has a default or is optional. `stats/build.gradle.kts` has the same text, with
a description of its own. The group and the version can also stand once for all modules, in the root's
`gradle.properties`.

- **A new library** runs `./gradlew apiDump` once and commits the `api/<project>.api` of each module. `check` compares
  the public API with that file, and fails until it exists.
- **A library that published before** drops its own `publishToMavenCentral()` and `signAllPublications()` calls and the
  plugin `com.vanniktech.maven.publish`: the publishing plugin makes both calls, and a second one fails the build.
- **A module that is not published** applies the first plugin alone and has none of the three blocks.
- **A Java floor above 22** needs one more line in the module's script, which [the JVM library
  plugin](#the-jvm-library-plugin) shows. The default floor is 11.
- **A library of one module** has no `include` in its settings, and the module's script is the root's
  `build.gradle.kts`.

### The root script of a library of several modules

```kotlin
// build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    alias(spartan.plugins.dokka)
}

dependencies {
    dokka(project(":core"))
    dokka(project(":stats"))
}

dokka {
    dokkaPublications.configureEach { failOnWarning = true }
    pluginsConfiguration.html {
        customStyleSheets.from(fileTree("docs/dokka/styles") { include("*.css") })
        customAssets.from(fileTree("docs/brand"))
        footerMessage = "&copy; 2026 Spartan Laboratories"
    }
}
```

- **The two plugins with `apply false`** give every module the same copy of them and of the tools they bring. A root
  script that names one of those tools, such as Dokka or the Kotlin plugin, names these two as well: without them, the
  build of the modules can fail.
- **Dokka** makes one API reference over the modules, which the root lists one by one:
  `./gradlew dokkaGeneratePublicationHtml` writes it to `build/dokka/html`. The root applies no plugin of the framework,
  so it is given here what a module has from `apiDocs`: the style sheets and the logo, from the folders the modules take
  them from, and the footer.
- **A library without such a reference** keeps the first two lines of `plugins` and leaves out the rest.
- **The modules stand side by side.** A module below another one, such as `:core:extra`, fails while it is configured:
  [the JVM library plugin](#the-jvm-library-plugin) says why.

### A plugin the framework does not carry

A compiler plugin of Kotlin has the version of the Kotlin plugin the framework brings, which the catalog holds as
`kotlin`. This is the one for serialization:

```kotlin
// build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library) apply false
    alias(spartan.plugins.build.publishing) apply false
    kotlin("plugin.serialization") version spartan.versions.kotlin apply false
}

// core/build.gradle.kts
plugins {
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
    kotlin("plugin.serialization")
}
```

The root script names the plugin with its version and `apply false`, and each module that uses it names it without a
version. Any other plugin goes the same way, with a version of its own. In a library of one module, the module's script
names the version.

The framework carries the Kotlin JVM plugin, Dokka, detekt, the binary-compatibility validator and the Maven publish
plugin. A root script that names one of them at another version gets the newer of the two for the whole build, and the
framework is tested with its own versions alone.

### The Gradle version

The framework is built and tested on Gradle 9.7.1. Later releases of Gradle 9 are expected to work, and the plugins
refuse no newer Gradle. When a Gradle release breaks the Kotlin plugin the framework carries, a release of the framework
that carries a newer one answers it. An older Gradle is not tested.

### How releases are versioned

The framework follows the organization's
[versioning standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md),
`Major.Feature.MinorChange`. What moves its version is what a release does to the framework's own surface:

- the ids of the three plugins;
- the settings of `spartanBuild` and their defaults;
- the names of the tasks: those of the seven test sets, `apiDump` and `apiCheck`, the five published-output checks and
  `dokkaGeneratePublicationHtml`;
- the place of the API dump, `api/<project>.api`, and the name of the Gradle property `spartanBuild.releaseTag`;
- the coordinates of the artifacts and the alias names of the catalog.

A release that breaks any of these is a major release and one that adds to them a feature release. Any other moves the
last number, or adds a letter to it.

**What the checks report is not part of the surface, and neither are the versions of the tools the framework carries.**
A release that moves one of those tools can bring a library new findings in `check`, a detekt configuration that no
longer validates, an `apiCheck` that fails until `apiDump` has run again, or a newer Kotlin standard library in what the
library publishes. That alone does not make it a major release. [`CHANGELOG.md`](CHANGELOG.md) names each such move
under "Changed", with the tool, both versions and what a library may see.

What `build-base` marks with `@ExperimentalSpartanBuildApi` may change in any release. The markers have their own
version line and their own promises ([The markers](#the-markers)).
````

The other edits: the first paragraph, Status, the setting's row, the publishing plugin's and the catalog's passages, the
markers' two sentences, the acceptance tests' sentence and the site's.

````diff
--- a/README.md
+++ b/README.md
@@ -2,4 +2,4 @@
 
-The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers,
-built here and published to Maven Central under `io.github.spartanlaboratories`.
+The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers.
+Its releases go to Maven Central under `io.github.spartanlaboratories`.
 
@@ -7,4 +7,5 @@
 
-Nothing is published yet, and no library can apply the framework: every build is `1.0.0-SNAPSHOT`, and Maven Central
-takes no `-SNAPSHOT`.
+`1.0.0` is the version of the framework's first release and of its markers' first release. The
+[releases page](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases) lists the versions that are
+out. Maven Central can take a while longer to serve the files of a new one.
 
@@ -166,3 +167,3 @@
 | `repository.url` | required | the library's repository on GitHub, `https://github.com/<owner>/<repository>` with nothing after it |
-| `repository.defaultBranch` | `HEAD`, GitHub's name for the default branch | the branch, tag or commit the API reference's source links lead to |
+| `repository.sourceRef` | `HEAD`, GitHub's name for the default branch | the branch, tag or commit the API reference's source links lead to |
 | `pom.name` | the project's name | the library's name |
@@ -288,4 +289,4 @@
   modules, it names both plugins above, with `apply false`. Without those lines the build of the modules fails, because
-  a plugin the root script names does not see the Kotlin plugin a module brings. The root's own API reference is for the
-  library to configure, in Dokka's own block.
+  a plugin the root script names does not see the Kotlin plugin a module brings. The script, with the root's own API
+  reference, is in [The root script of a library of several modules](#the-root-script-of-a-library-of-several-modules).
 - **What the plugin does not publish** is any module that is not a Kotlin/JVM library: a Kotlin Multiplatform module, a
@@ -299,23 +300,8 @@
 `build-catalog` is the framework's Gradle version catalog: `io.github.spartanlaboratories:build-catalog:<version>`, a
-`.toml` file with `toml` packaging and no jar. Like the plugins, it is not published yet ([Status](#status)). It holds
-the versions the framework's conventions use, the plugins of the tools the framework carries and three libraries for a
-library's tests, and the framework's three plugins at the framework's own version, so a library takes all of them from
-one pin.
+`.toml` file with `toml` packaging and no jar. It holds the versions the framework's conventions use, the plugins of the
+tools the framework carries and three libraries for a library's tests, and the framework's three plugins at the
+framework's own version, so a library takes all of them from one pin.
 
-A library imports it in its settings under a name of its own choosing and applies a plugin by its alias:
-
-```kotlin
-// settings.gradle.kts
-dependencyResolutionManagement {
-    versionCatalogs {
-        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }
-    }
-}
-
-// build.gradle.kts
-plugins { alias(spartan.plugins.build.jvm.library) }
-```
-
-`1.0.0` is the version of the first release. The repositories a library declares, the root block of a library of several
-modules and the rest of how a library applies the framework are the first release's account.
+A library imports it in its settings under a name of its own choosing, as in [The settings](#the-settings), and applies
+a plugin by its alias, as in [A module](#a-module):
 
@@ -350,3 +336,3 @@
 `markers-core` is sent to them by the module metadata, and a Maven build, or any build that reads only the POM, gets them
-through the root POM's one dependency. Like the plugins, it is not published yet ([Status](#status)).
+through the root POM's one dependency.
 
@@ -358,4 +344,4 @@
 
-`1.0.0` is the version of the first release. The dependency is `api` because the annotation appears on the library's
-own public API, which its consumers compile against. More targets, JavaScript and Wasm among them, are
+The dependency is `api` because the annotation appears on the library's own public API, which its consumers compile
+against. More targets, JavaScript and Wasm among them, are
 [#20](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20).
@@ -416,5 +402,6 @@
 a consumer; the root scripts a library can and cannot have; two framework versions in one build; a library's own
-convention plugin; and the configuration cache and isolated projects. A file repository proves the coordinates under the
-namespace, the markers' `pom` packaging, the catalog's files and every file's POM metadata and checksums; the signature
-of the framework's own files and Maven Central's acceptance of them wait for the first release.
+convention plugin; the configuration cache and isolated projects; and the library this README describes, with every
+Kotlin snippet it shows. A file repository proves the coordinates under the namespace, the markers' `pom` packaging, the
+catalog's files and every file's POM metadata and checksums. The signatures of the framework's own files and Maven
+Central's acceptance of them show only in a release.
 
@@ -429,5 +416,5 @@
 
-`website/` holds the project site's hand-written landing page: `index.html`, which says that nothing is published yet and
-shows no version number, a not-found page, `robots.txt` and `sitemap.xml`, the stylesheet, script and favicon under
-`assets/`, and a `README.md` of maintainer notes that is not published. The site is at
+`website/` holds the project site's hand-written landing page: `index.html`, which shows no version number and links to
+the releases page and to this README, a not-found page, `robots.txt` and `sitemap.xml`, the stylesheet, script and
+favicon under `assets/`, and a `README.md` of maintainer notes that is not published. The site is at
 <https://spartanlaboratories.github.io/SpartanLabsBuildFramework/>.
````

### 6.4 The changelogs

In both `CHANGELOG.md` and `markers-core/CHANGELOG.md`, everything from `## [Unreleased]` to the end of the file is
replaced by the text below. In each header, the link's path `policy/version/README.md` becomes
`policy/public-surface/versioning.md`. `<yyyy-mm-dd>` is the date of
[5.5](#55-the-changelogs-the-tags-and-the-release-notes), three times: two headings and one link.

`CHANGELOG.md`:

```markdown
## [Unreleased]

## [1.0.0] - <yyyy-mm-dd>

The framework's first release: its three plugins and its version catalog. The
[README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/README.md#applying-the-framework)
says how a library applies them.

### Added

- `build-base`, the base plugin `io.github.spartanlaboratories.build.base` (package `com.spartanlabs.build`): the
  settings `spartanBuild` with their defaults; the JDK toolchain; detekt, which comes with the module's Kotlin plugin,
  reads the framework's configuration under the library's own and has the type-resolving analysis of each JVM
  compilation on `check`; and, for the plugins that bring a Kotlin target, a task per named test set, the test
  dependencies and the framework's version, behind the opt-in marker `ExperimentalSpartanBuildApi`; and the DSL marker
  `SpartanBuildDsl`, on the settings and on a type, so that inside a block a script reaches no setting of the blocks
  around it.
- `build-jvm-library`, the JVM library plugin `io.github.spartanlaboratories.build.jvm-library` (package
  `com.spartanlabs.build.jvm`): it applies the base plugin, `java-library`, the Kotlin JVM plugin and the
  binary-compatibility validator; compiles Kotlin and Java for the Java floor of `spartanBuild`, and Kotlin at its
  language and API version, in explicit API mode; has `apiDump` and `apiCheck`, with dumps in `api/` that leave out what
  carries the library's own opt-in marker; gives the `test` source set the named test sets and the test dependencies;
  and fails, when it is applied, on a `build-base` of another framework version. It has `build-base` in compile scope,
  so a convention plugin in a library's own build logic compiles `spartanBuild { }` with this plugin's marker as its one
  dependency (#34).
- `build-publishing`, the publishing plugin `io.github.spartanlaboratories.build.publishing` (package
  `com.spartanlabs.build.publishing`): it applies the base plugin, Dokka 2.3.1 and the Maven publish plugin's base; adds
  the blocks `repository`, `pom`, `apiDocs` and `checks` to `spartanBuild`; publishes a Kotlin/JVM library to Maven
  Central with its POM, its sources jar and its API reference as the javadoc jar, every publication signed, and
  releases it only with `publishAndReleaseToMavenCentral`; has Dokka fail on a warning, report undocumented
  declarations, read the sources at the library's Kotlin versions and link them to GitHub; has `check` generate the POM
  and the API reference; and fails on a module that is not a Kotlin/JVM library, on a `build-base` of another framework
  version, and on a build that could release the library otherwise.
- The published-output checks of `build-publishing`, on every Kotlin/JVM module with the publishing plugin:
  `verifyJavaFloor` holds the library's jar, its runtime classpath and its module metadata to `spartanBuild.javaFloor`
  and refuses a floor below 11; `verifyNoLoggingBackend` fails on a logging backend on the runtime classpath;
  `verifyReleasableMetadata` checks the module metadata's version, its `-SNAPSHOT` dependencies at a release version,
  the library's `strictly` pins and the release tag of the Gradle property `spartanBuild.releaseTag`; and
  `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` check that an umbrella's sources jar and javadoc jar hold
  what its modules have. Their settings are the blocks `loggingBackend`, `releaseMetadata` and `umbrellaJars` of
  `spartanBuild.checks`. `check` runs the Java-floor, release-metadata and logging-backend checks by default, and the
  umbrella checks once `umbrellaJars.modules` names a module; every publication runs the release-metadata check first;
  and a check whose inputs have not changed does not run again, and its result can come from Gradle's build cache.
- `build-catalog`, the framework's version catalog (`io.github.spartanlaboratories:build-catalog`, `toml` packaging, no
  jars): it publishes `gradle/libs.versions.toml`, the versions the conventions use, with the three plugins of the
  framework added at the build's version under the aliases `build-base`, `build-jvm-library` and `build-publishing`, so
  a library takes the carried tools' versions and the framework's plugins from one pin; its tests pin the plugin entries
  and the alias set, every alias name being part of the framework's API from `1.0.0`.
- `markers-core` 1.0.0, the first release of the organization's markers, which have a version line of their own:
  [its changelog](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/markers-core/CHANGELOG.md#100---<yyyy-mm-dd>).
- The README's account of how a library applies the framework: its settings, a module's script, the root script of a
  library of several modules, a plugin the framework does not carry, the Gradle version and how releases are versioned.
  An end-to-end test builds the library it describes and every other Kotlin snippet of the README, and a gating test
  holds the versions they name to the build's.
- The repository's own build: the Gradle 9.7.1 wrapper; the two catalog files, `gradle/libs.versions.toml` and
  `gradle/build.versions.toml`; the included `build-logic` with the conventions `buildframework.kotlin-jvm`,
  `buildframework.plugin-module`, `buildframework.test-sets`, `buildframework.nested-build-tests` and
  `buildframework.publication`, and its tests; the framework and markers version lines; the root Dokka aggregate and the
  branding files; the licence, `CONTRIBUTING.md` and the README.
- `test-harness`, the unpublished TestKit harness (package `com.spartanlabs.testing.support.build`): project
  workspaces, nested builds, sample projects with a plugin source that injects the framework's plugins or resolves
  them from a file repository, readers for test reports, module metadata, POMs, resolution reports, class files and
  this repository's own files, a reader of the Kotlin blocks of a Markdown document, in-memory projects for component
  tests, and a throwaway signing key; its gating, component and deterministic tests, nonfunctional tests of its security
  controls (the environment scrub, the key kept out of the log, the refusal of external entities, the containment of a
  sample in its workspace and of a workspace's deletion, the file repositories as the only source of the groups they
  list, and the refusal of a repository declared in a project), a smoke test of a nested build on Gradle 9.7.1 with the
  JDK 21 toolchain, and nested-build tests of `build-logic`'s conventions.
- Continuous integration: `.github/workflows/ci.yml` runs the build, the API reference and the tests that start nested
  builds on every push and pull request to `main`; the root project has a task for each test set that starts nested
  builds, so a command can name a set that no module declares; a gating test checks the jobs' names, their commands and
  that every action is pinned.
- `acceptance-tests`, the framework's unpublished acceptance tests, in the sets `gating`, `e2e` and `nonfunctional`:
  their nested-build sets publish the four framework-line modules to their test repositories first and take the
  framework from those files, as a library does. They check the plugin modules' jars, classes, POMs and plugin markers
  and the published catalog; a library that applies the plugins by alias from the catalog and gets every convention,
  publishes an unsigned snapshot and a signed release with its tag in each accepted form, and is resolved by a
  consumer; the thirteen root scripts a library of two modules can and cannot have; the base plugin in two modules;
  two framework versions in one build; a library's own convention plugin; the configuration cache and isolated
  projects; and what the README shows. With them `test-harness` gains the catalog reader `CatalogToml`, the readers of a
  repository's published files and of a build's configuration-cache problems, `JarClasses.kotlinMetadataVersions`, the
  `dependencyResolutionStatements` parameter of `SampleProject.settings`, `singleProject` and `multiProject`, and the
  init script of a published plugin source.
- The project site: `website/` holds the landing page (the framework's purpose, the CI badge, the five modules with
  their plugin ids and coordinates, and links to the releases, the API reference, the repository and the README), a
  not-found page and the site's assets; `.github/workflows/pages.yml` publishes it on GitHub Pages on each push to
  `main` and on demand, with the aggregated API reference at `/api/`, the deploy permissions on the deploy job alone,
  deployments that never cancel one another, and a failure when the rendered reference is missing or has no pages for a
  module with public API. The repository's Pages source is a repository setting, set by hand outside the tree.
  `build-logic` gains an integration test set, which runs the workflow's assembly script with bash on Linux, and a
  nonfunctional one, with a test of the pages' accessibility and `ProjectSiteSecurityNonFunctionalTest`, which checks
  that the site loads no code or style from another origin (no script, stylesheet, frame, embedded object or base
  address, and no `@import` or `url(...)` in its styles), both off `check` and run by the root's tasks of those
  names; its gating tests check `pages.yml`, its assembly script line for line, and the pages' links, and its
  deterministic tests the readers and link rules those tests share.
```

`markers-core/CHANGELOG.md`:

```markdown
## [Unreleased]

## [1.0.0] - <yyyy-mm-dd>

The first release of the organization's markers. The
[README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/README.md#the-markers) says how a
library depends on them.

### Added

- `markers-core`, a Kotlin Multiplatform library at `io.github.spartanlaboratories:markers-core`, on the markers' own
  version line.
- `@SupportedExtension` (package `com.spartanlabs.annotation`), which marks a seam of the Supported Extension tier: an
  extension point for a likely but non-core need, which consumers may implement or call, with the same
  semantic-versioning guarantee as Stable Core and no opt-in. Its name, package, targets (class, function, property,
  constructor, type alias), binary retention and binary shape are Stable Core.
- One target, the JVM, published as `io.github.spartanlaboratories:markers-core-jvm`. The root module's Gradle module
  metadata sends a Gradle consumer to it, and the root POM depends on it at scope `compile`, so a Maven build or a build
  that reads only POMs gets the same classes.
- Two floors: the classes are Java 11 bytecode and the JVM variants declare Java 11; and a Kotlin 2.2.0 compiler reads
  them (language and API version 2.3, with `kotlin-stdlib` 2.3.0 as their one dependency). Raising either floor is a
  major release of the markers line.
```

### 6.5 The versions and what holds them

`gradle.properties`: both entries, and the release's wait.

```diff
--- a/gradle.properties
+++ b/gradle.properties
@@ -4,9 +4,9 @@
 # The framework line: build-base, build-jvm-library, build-publishing and build-catalog. Gradle's own key, so it is
 # every project's project.version. Its changes are recorded in the root CHANGELOG.md.
-version=1.0.0-SNAPSHOT
+version=1.0.0
 
 # The markers line, which `buildframework.markers-line` sets as the module's version before the publication convention
 # reads it.
-markersVersion=1.0.0-SNAPSHOT
+markersVersion=1.0.0
 
 # Kotlin's official code style.
@@ -42,2 +42,7 @@
 systemProp.org.gradle.internal.repository.max.tentatives=5
 systemProp.org.gradle.internal.repository.initial.backoff=2000
+
+# How long a release waits for Maven Central to validate its upload, in seconds. The Maven publish plugin's default is
+# 900. The end of the wait fails the build and changes nothing at Maven Central, where the upload can still be
+# published.
+SONATYPE_CLOSE_TIMEOUT_SECONDS=3600
```

`build-logic/build.gradle.kts` (the README and the changelogs become inputs of the tests that read the repository),
`build-logic/src/main/kotlin/buildframework.publication.gradle.kts` (the comment) and
`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt`.

```diff
--- a/build-logic/build.gradle.kts
+++ b/build-logic/build.gradle.kts
@@ -133,5 +133,6 @@
 
 // Read by the gating, integration and nonfunctional tests: the repository root, whose catalogs, properties, scripts,
-// workflows, .gitattributes and .gitignore, branding files, Dokka styles, project site and API dumps they read.
+// workflows, .gitattributes and .gitignore, README and changelogs, branding files, Dokka styles, project site and API
+// dumps they read.
 val repositoryDir: String = layout.projectDirectory.asFile.parentFile.absolutePath
 
@@ -151,4 +152,5 @@
         "../markers-core-commoncheck/build.gradle.kts",
         "../gradle/wrapper/gradle-wrapper.properties", "../.gitignore", "../.gitattributes",
+        "../README.md", "../CHANGELOG.md", "../markers-core/CHANGELOG.md",
         fileTree("src/main/kotlin") { include("*.gradle.kts") },
         fileTree("../docs/brand"),
@@ -187,6 +189,7 @@
 registerBuildLogicTestSetTask(
     "gating",
-    "Gating - build-logic's pre-commit checks of the catalogs, the root files, the workflows, the project site's links, " +
-        "the convention ids, the branding, the test JVMs' environment and the conventions applied together.",
+    "Gating - build-logic's pre-commit checks of the catalogs, the root files, the versions the README and the " +
+        "changelogs name, the workflows, the project site's links, the convention ids, the branding, the test JVMs' " +
+        "environment and the conventions applied together.",
 ).configure { readsRepositoryFiles() }
 registerBuildLogicTestSetTask(
--- a/build-logic/src/main/kotlin/buildframework.publication.gradle.kts
+++ b/build-logic/src/main/kotlin/buildframework.publication.gradle.kts
@@ -39,5 +39,5 @@
     // chooses them.
     // A release uploads once, after the build's tasks, and nothing is uploaded where the build fails. It then waits for
-    // the validation for up to 15 minutes, or `SONATYPE_CLOSE_TIMEOUT_SECONDS`.
+    // the validation for as long as `SONATYPE_CLOSE_TIMEOUT_SECONDS` in the root gradle.properties says.
     publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)
     // The plugin requires a signature only off -SNAPSHOT.
--- a/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
+++ b/build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/RootBuildFilesGatingTest.kt
@@ -22,21 +22,21 @@
 
 /**
- * Gating tests - the root files: `gradle.properties` declares the group, the two version lines, the build's switches
- * and Gradle's retries of a failing repository; the wrapper names Gradle 9.7.1 with a checksum; the root settings
- * include build-logic alone as a build and each module as a project, name the root project, never name the Gradle
- * Plugin Portal and resolve from Maven Central alone, failing on a project repository; the root script's `check` runs
- * build-logic's, its Dokka aggregate has each published module with an API reference, the repository's name, no module
- * version, `failOnWarning`, the organization's theme and footer, and it has a task for each test set that starts nested
- * builds, and its `integrationTest` and `nonfunctionalTest` depend on build-logic's; the root settings import
- * `buildLibs`, and build-logic's both catalog files; the script of `markers-core-commoncheck` applies
- * `buildframework.common-check`, which is all that compiles the markers for JavaScript; `.gitignore` keeps the `build`
- * directories under `src/main` and `src/test`; `.gitattributes` keeps `gradlew` at LF, batch files at CRLF and the jar
- * binary.
+ * Gating tests - the root files: `gradle.properties` declares the group, the two version lines, the build's switches,
+ * Gradle's retries of a failing repository and how long a release waits for Maven Central; the wrapper names Gradle
+ * 9.7.1 with a checksum; the root settings include build-logic alone as a build and each module as a project, name the
+ * root project, never name the Gradle Plugin Portal and resolve from Maven Central alone, failing on a project
+ * repository; the root script's `check` runs build-logic's, its Dokka aggregate has each published module with an API
+ * reference, the repository's name, no module version, `failOnWarning`, the organization's theme and footer, and it has
+ * a task for each test set that starts nested builds, and its `integrationTest` and `nonfunctionalTest` depend on
+ * build-logic's; the root settings import `buildLibs`, and build-logic's both catalog files; the script of
+ * `markers-core-commoncheck` applies `buildframework.common-check`, which is all that compiles the markers for
+ * JavaScript; `.gitignore` keeps the `build` directories under `src/main` and `src/test`; `.gitattributes` keeps
+ * `gradlew` at LF, batch files at CRLF and the jar binary.
  */
 class RootBuildFilesGatingTest {
 
-    // A version as the build writes it: major.minor.patch, with an optional -SNAPSHOT.
+    // A version as the build writes it: major.feature.minorchange, with an optional letter and an optional -SNAPSHOT.
     //language=RegExp
-    private val versionLine = Regex("""\d+\.\d+\.\d+(-SNAPSHOT)?""")
+    private val versionLine = Regex("""\d+\.\d+\.\d+[a-z]?(-SNAPSHOT)?""")
 
     private fun properties(path: String): Properties =
@@ -51,15 +51,8 @@
         listOf("version", "markersVersion").forEach { key ->
             val value = properties.getProperty(key).orEmpty()
-            assertTrue(versionLine.matches(value), "$key=$value is not Major.Feature.MinorChange with an optional -SNAPSHOT")
+            assertTrue(versionLine.matches(value), "$key=$value is not Major.Feature.MinorChange[letter][-SNAPSHOT]")
         }
     }
 
-    @JUnitTest
-    fun `both version lines are 1_0_0-SNAPSHOT until the first release`() {
-        val properties = properties("gradle.properties")
-
-        listOf("version", "markersVersion").forEach { key -> assertEquals("1.0.0-SNAPSHOT", properties.getProperty(key), key) }
-    }
-
     @JUnitTest
     fun `gradle properties sets the build's switches`() {
@@ -82,4 +75,9 @@
     }
 
+    @JUnitTest
+    fun `gradle properties gives a release an hour for Maven Central's validation`() {
+        assertEquals("3600", properties("gradle.properties").getProperty("SONATYPE_CLOSE_TIMEOUT_SECONDS"))
+    }
+
     @JUnitTest
     fun `the wrapper names Gradle 9_7_1 and a distribution checksum`() {
```

New: `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ReleaseDocumentsGatingTest.kt`.

```kotlin
package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.StringReader
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the documents that name a version move with it: each coordinate the README shows is at the version of
 * its line in `gradle.properties`, the markers' at `markersVersion` and any other at `version`; the newest section of
 * each line's CHANGELOG, the root's and `markers-core`'s own, is for the line's version; and the root's links to every
 * released section of the markers' own.
 *
 * A version that ends in `-SNAPSHOT` is not a release, so no section is asked for it.
 */
class ReleaseDocumentsGatingTest {

    private val version: String
    private val markersVersion: String

    init {
        val properties = Properties().apply { load(StringReader(readRepositoryFile("gradle.properties"))) }
        version = properties.getProperty("version")
        markersVersion = properties.getProperty("markersVersion")
    }

    // The headings of a CHANGELOG's released sections, newest first, without their `##`: `[<version>] - <yyyy-mm-dd>`.
    private fun releases(path: String): List<String> =
        //language=RegExp
        Regex("""(?m)^## (\[\S+] - \d{4}-\d{2}-\d{2})$""").findAll(readRepositoryFile(path))
            .map { it.groupValues[1] }.toList()

    @JUnitTest
    fun `each coordinate the README shows is at its line's version`() {
        // A coordinate of this repository's group with a version: group 1 is the artifact, group 2 the version.
        //language=RegExp
        val coordinates = Regex("""io\.github\.spartanlaboratories:([a-z][a-z-]*):(\d[\w.-]*)""")
            .findAll(readRepositoryFile("README.md")).map { it.groupValues[1] to it.groupValues[2] }.toList()

        assertEquals(setOf("build-catalog", "markers-core"), coordinates.map { it.first }.toSet())
        coordinates.forEach { (artifact, shown) ->
            val expected = if (artifact == "markers-core") markersVersion else version
            assertEquals(expected, shown, "README.md: the version of $artifact, which moves with gradle.properties")
        }
    }

    @JUnitTest
    fun `the newest section of each line's CHANGELOG is for the line's version`() {
        mapOf("CHANGELOG.md" to version, "markers-core/CHANGELOG.md" to markersVersion)
            .filterValues { !it.endsWith("-SNAPSHOT") }
            .forEach { (path, released) ->
                val newest = releases(path).firstOrNull()?.substringBefore(' ')
                assertEquals("[$released]", newest, "$path: the first `## [<version>] - <yyyy-mm-dd>` section")
            }
    }

    @JUnitTest
    fun `the root CHANGELOG links to each released section of the markers' own`() {
        val root = readRepositoryFile("CHANGELOG.md")

        releases("markers-core/CHANGELOG.md").forEach { heading ->
            // GitHub's anchor for a heading: its text in lower case without its punctuation, hyphens aside, and with a
            // hyphen for each space.
            //language=RegExp
            val anchor = heading.lowercase().replace(Regex("""[^a-z0-9 -]"""), "").replace(' ', '-')
            val link = "/markers-core/CHANGELOG.md#$anchor)"
            assertTrue(link in root, "CHANGELOG.md has no link that ends in $link")
        }
    }
}
```

### 6.6 The acceptance tests

`acceptance-tests/build.gradle.kts` (the README is an input of `e2eTest`) and, under
`acceptance-tests/src/test/kotlin/com/spartanlabs/testing/`, `gating/build/acceptance/AcceptanceModuleGatingTest.kt`
(holds that input) and `e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt` (its made version is newer also than a
version with a letter).

```diff
--- a/acceptance-tests/build.gradle.kts
+++ b/acceptance-tests/build.gradle.kts
@@ -70,4 +70,13 @@
 //endregion
 
+//region the README the end-to-end set builds
+// One end-to-end class builds the Kotlin the README shows, so the README is an input of that set: a change to it reruns
+// the set.
+tasks.named<Test>("e2eTest") {
+    inputs.file(repositoryDir.file("README.md")).withPropertyName("readme")
+        .withPathSensitivity(PathSensitivity.RELATIVE)
+}
+//endregion
+
 //region the repository files the gating tests read
 // The gating tests read this build script, the root settings and the set folders of the module's test sources, so the
--- a/acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt
+++ b/acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/AcceptanceModuleGatingTest.kt
@@ -21,5 +21,6 @@
  * published; its end-to-end and nonfunctional sets publish the four framework-line modules to their test repositories
  * first, by each task's path, the same four the tests' repositories serve, read each test repository as an input and
- * receive the repository's root and the build's version as system properties; and the root settings include the module.
+ * receive the repository's root and the build's version as system properties; the end-to-end set reads the README as an
+ * input; and the root settings include the module.
  */
 class AcceptanceModuleGatingTest {
@@ -74,4 +75,11 @@
     }
 
+    @JUnitTest
+    fun `the end-to-end set reads the README as an input`() {
+        val endToEndSet = script.substringAfter("""tasks.named<Test>("e2eTest")""", "").substringBefore("//endregion")
+
+        assertTrue("""inputs.file(repositoryDir.file("README.md"))""" in endToEndSet, script)
+    }
+
     @JUnitTest
     fun `the root settings include the module`() {
--- a/acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt
+++ b/acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/FrameworkVersionsEndToEndTest.kt
@@ -47,7 +47,8 @@
     private val version = AcceptanceRepositories.version
 
-    // The build's version with its patch number raised by one and no -SNAPSHOT, so it is newer at any version.
-    private val madeVersion: String = version.removeSuffix("-SNAPSHOT").split('.').let { (major, minor, patch) ->
-        "$major.$minor.${patch.toInt() + 1}"
+    // The build's version with its last number raised by one, without a letter or a -SNAPSHOT after it, so it is newer at
+    // any version.
+    private val madeVersion: String = version.split('.').let { (major, minor, patch) ->
+        "$major.$minor.${patch.takeWhile(Char::isDigit).toInt() + 1}"
     }
 
```

New: `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/support/acceptance/ReadmeLibrary.kt`.

```kotlin
package com.spartanlabs.testing.support.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.KotlinSnippet
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/**
 * The library the README's "Applying the framework" describes, written from the README's own Kotlin blocks, and the
 * README's other Kotlin blocks as scripts of modules beside its own.
 *
 * Where a block goes follows from the blocks alone, so a block added to the README is built without a change here:
 *
 * - A block that names its files, such as `// core/build.gradle.kts`, belongs to the library. In the README's order,
 *   one whose files are all new adds them to [library]; one that names a file again shows another form of the library,
 *   with the block's files in place of the library's own ([otherForms]).
 * - A block that names no file is a piece of a module's script ([withFragments]).
 *
 * The README shows the script of `core` and says that `stats` has the same, so both modules get it. It shows no source
 * file: each module gets one documented public function, and the build the harness's `gradle.properties`.
 *
 * Every sample is an immutable value, and nothing here reads or writes a file.
 *
 * @param readme the README's text.
 * @throws IllegalArgumentException if the harness's reader refuses the README ([KotlinSnippet.parse]).
 * @throws NoSuchElementException if no block of the README names `core/build.gradle.kts`.
 */
internal class ReadmeLibrary(readme: String) {

    private val snippets: List<KotlinSnippet> = KotlinSnippet.parse(readme).getOrThrow()

    private val scripts: Map<String, String> = snippets.fold(emptyMap()) { files, snippet ->
        if (snippet.scripts.keys.any(files::containsKey)) files else files + snippet.scripts
    }

    /** The paths of the scripts the README shows for the library, in its order. */
    internal val documentedFiles: List<String> = scripts.keys.toList()

    /** The library, each of its scripts from the first block of the README that names it. */
    internal val library: SampleProject = sample(scripts)

    /** The library in each other form the README shows, by the line of the block that shows it. */
    internal val otherForms: Map<Int, SampleProject> =
        snippets.filter { snippet -> snippet.scripts.any { (path, text) -> scripts[path] != text } }
            .associate { snippet -> snippet.line to sample(scripts + snippet.scripts) }

    /** The blocks that name no file, each a piece of a module's script, in the README's order. */
    internal val fragments: List<KotlinSnippet> = snippets.filter { it.scripts.isEmpty() }

    /**
     * The library with one more module for each of [fragments], named by [moduleOf], whose script is the fragment. A
     * fragment that applies no plugin gets the two the README's module applies, in front of it.
     */
    internal val withFragments: SampleProject = fragments.fold(
        library.withFile(
            SampleProject.SETTINGS_FILE,
            library.files.getValue(SampleProject.SETTINGS_FILE) +
                fragments.joinToString("") { "include(\"${moduleOf(it)}\")\n" },
        ),
    ) { sample, fragment ->
        val plugins = if ("plugins {" in fragment.text) "" else MODULE_PLUGINS
        sample.withFile("${moduleOf(fragment)}/${SampleProject.BUILD_SCRIPT_FILE}", plugins + fragment.text)
    }

    /**
     * The name of the module that holds [fragment] in [withFragments].
     *
     * @param fragment one of [fragments].
     * @return `line-<n>`, after the fragment's line in the README, so the output of a build that fails names the line.
     */
    internal fun moduleOf(fragment: KotlinSnippet): String = "line-${fragment.line}"

    private fun sample(scripts: Map<String, String>): SampleProject {
        val stats = "stats/build.gradle.kts" to scripts.getValue("core/build.gradle.kts")
        val properties = SampleProject.GRADLE_PROPERTIES_FILE to SampleProject.GRADLE_PROPERTIES
        return (scripts + stats + properties + SOURCES).entries
            .fold(SampleProject.EMPTY) { sample, (path, text) -> sample.withFile(path, text) }
    }

    internal companion object {
        /** The modules of the library the README describes. */
        internal val MODULES: List<String> = listOf("core", "stats")

        // Each module's one source file, which passes the framework's explicit API mode and detekt.
        private val SOURCES: Map<String, String> = MODULES.associate { module ->
            "$module/src/main/kotlin/sample/$module/Trimmed.kt" to
                //language=kotlin
                """
                |package sample.$module
                |
                |/** The text without the spaces around it. */
                |public fun trimmed(text: String): String = text.trim()
                |""".trimMargin()
        }

        //language=kotlin
        private val MODULE_PLUGINS: String = """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |""".trimMargin()
    }
}
```

New: `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/ReadmeSnippetsEndToEndTest.kt`.

```kotlin
package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.ReadmeLibrary
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the Kotlin this repository's README shows, built as its reader would build it, with the framework
 * taken from its test publication. The library "Applying the framework" describes passes `build` once its API is
 * dumped, and its root's API reference has the pages of both modules; each other form of that library the README shows,
 * such as the one with a plugin the framework does not carry, compiles; and every other Kotlin block of the README is
 * the script of one more module of the library, which Gradle compiles and runs.
 *
 * The settings are the README's own. An init script puts the framework's file repositories in front of the repositories
 * they name: the README therefore has to name the framework at the build's version, and, since the init script adds no
 * Maven Central, a README whose settings leave Maven Central out fails here.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ReadmeSnippetsEndToEndTest {

    private val readme = ReadmeLibrary(repositoryDirectory.resolve("README.md").readText())

    private lateinit var workspace: ProjectWorkspace
    private lateinit var dumped: BuildResult
    private lateinit var built: BuildResult
    private lateinit var otherForms: Map<Int, BuildResult>
    private lateinit var fragments: BuildResult

    @BeforeAll
    fun buildWhatTheReadmeShows() {
        workspace = ProjectWorkspace.create("rm").getOrThrow()
        val initScript = AcceptanceRepositories.source().initScript()
        workspace.write(SampleProject.EMPTY.withFile(INIT_SCRIPT, initScript)).getOrThrow()

        workspace.write(readme.library.under("library")).getOrThrow()
        dumped = build("library", "apiDump")
        built = build("library", "build", "dokkaGeneratePublicationHtml")

        otherForms = readme.otherForms.mapValues { (line, form) ->
            workspace.write(form.under("form-$line")).getOrThrow()
            build("form-$line", "compileKotlin")
        }

        workspace.write(readme.withFragments.under("fragments")).getOrThrow()
        fragments = build("fragments", *readme.fragments.map { ":${readme.moduleOf(it)}:help" }.toTypedArray())
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun build(directory: String, vararg tasks: String): BuildResult =
        NestedBuild(workspace, injectPluginClasspath = false, projectDir = workspace.resolve(directory))
            .build("--init-script", workspace.resolve(INIT_SCRIPT).toString(), *tasks)

    private fun assertSucceeded(result: BuildResult, task: String, where: String = task) {
        assertEquals(TaskOutcome.SUCCESS, result.task(task)?.outcome, "$where\n${result.output}")
    }

    @JUnitTest
    fun `the README shows the library's three scripts, another form of it and pieces of scripts`() {
        assertEquals(listOf("settings.gradle.kts", "core/build.gradle.kts", "build.gradle.kts"), readme.documentedFiles)
        assertTrue(readme.otherForms.isNotEmpty())
        assertTrue(readme.fragments.isNotEmpty())
    }

    @JUnitTest
    fun `the documented library builds once its API is dumped`() {
        ReadmeLibrary.MODULES.forEach { module ->
            assertSucceeded(dumped, ":$module:apiDump")
            listOf("apiCheck", "detektMain", "verifyJavaFloor", "build")
                .forEach { assertSucceeded(built, ":$module:$it") }
        }
    }

    @JUnitTest
    fun `the root's API reference has the pages of both modules`() {
        assertSucceeded(built, ":dokkaGeneratePublicationHtml")
        (listOf("index.html") + ReadmeLibrary.MODULES.map { "$it/index.html" }).forEach { page ->
            assertTrue(Files.exists(workspace.resolve("library/build/dokka/html/$page")), page)
        }
    }

    @JUnitTest
    fun `each other form of the library the README shows compiles`() {
        otherForms.forEach { (line, result) ->
            ReadmeLibrary.MODULES.forEach { assertSucceeded(result, ":$it:compileKotlin", "README.md:$line, :$it") }
        }
    }

    @JUnitTest
    fun `every other Kotlin block of the README is the script of a module that Gradle runs`() {
        readme.fragments.forEach { fragment ->
            val where = "README.md:${fragment.line}, ${fragment.heading}"
            assertSucceeded(fragments, ":${readme.moduleOf(fragment)}:help", where)
        }
    }

    private companion object {
        const val INIT_SCRIPT = "framework.init.gradle.kts"
    }
}
```

### 6.7 `CONTRIBUTING.md` and the site

`CONTRIBUTING.md`: the site's notes, the harness's and the acceptance tests' new parts, and the rules on versions and
releases.

```diff
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -87,7 +87,7 @@
 - **The assets** (`styles.css`, `site.js`, `favicon.svg`) are copies of KotlinBottools' site assets, so the
-  organization's project sites look alike. `styles.css` adds one rule for narrow screens, which lets the header's
-  long project name wrap so that the menu button stays on screen. Each site keeps its own copy, so a change made here
-  reaches no other site. The logo is not committed under `website/`: the workflow copies `docs/brand/` to `assets/brand/`.
-- **The page carries no version number**, so a version bump leaves it as it is. Its pre-release status is in the five
-  places `website/README.md` lists; the first release replaces them.
+  organization's project sites look alike. `styles.css` adds two rules, which `website/README.md` names. Each site keeps
+  its own copy, so a change made here reaches no other site. The logo is not committed under `website/`: the workflow
+  copies `docs/brand/` to `assets/brand/`.
+- **The page carries no version number** and does not say which versions are out, so a version bump and a release leave
+  it as it is: it links to the releases page.
 - **A module that joins the root Dokka aggregate** and has public API gets a link in the page's table, and its API
@@ -226,3 +226,4 @@
 - A sample's plugins come from `PluginSource.Injected` (the module's own classpath) or `PluginSource.Published` (file
-  repositories at a version).
+  repositories at a version). `PluginSource.Published.initScript` puts those repositories in front of the ones a build
+  names itself, for a sample whose settings are given.
 - The harness holds no expected value, so a test writes the ids, task names and versions out. A gating test that
@@ -235,3 +236,4 @@
   repository, `configurationCacheProblems` gives the configuration-cache problems of a build's output, and
-  `JarClasses.kotlinMetadataVersions` reads the Kotlin metadata version of each class of a jar.
+  `JarClasses.kotlinMetadataVersions` reads the Kotlin metadata version of each class of a jar. `KotlinSnippet` reads
+  the Kotlin blocks of a Markdown document and the scripts of a block that names its files.
 - `SampleProject.settings`, `singleProject` and `multiProject` take `dependencyResolutionStatements`, written inside
@@ -269,2 +271,8 @@
   build's version, which reaches them as the system property `buildframework.acceptance.version`.
+- **`ReadmeSnippetsEndToEndTest` builds every Kotlin block of the root `README.md`**, which is an input of `e2eTest`.
+  Where a block goes follows from the block: one whose lines name its files, such as `// core/build.gradle.kts`, is part
+  of the library "Applying the framework" describes, or, when it names a file again, another form of that library; any
+  other is the script of one more module of it. So a new block of the README is built without a change to the test. A
+  block that is no build script, such as a library's own source, does not fit that rule and needs a place in
+  `ReadmeLibrary`.
 - **A new module of the framework line** is added to the script's list of four, `frameworkModules`, and to
@@ -297,6 +305,31 @@
 - The markers line is set by `markersVersion` in the same file and is shared by `markers-core` alone. Its changes are
-  recorded in `markers-core/CHANGELOG.md`, and the root `CHANGELOG.md` names each markers release in one line.
+  recorded in `markers-core/CHANGELOG.md`, and the root `CHANGELOG.md` names each markers release in one line with a
+  link to its section, under `[Unreleased]` when the framework line does not move with it.
+- **What moves the framework line** is what a change does to the framework's own surface, which the README lists under
+  [How releases are versioned](README.md#how-releases-are-versioned). A new version of a tool the framework carries
+  always moves it, since the published artifacts change, and is no major release for what the tool newly reports. Its
+  CHANGELOG entry stands under "Changed" and names the tool, both versions and what a library may see.
+- A breaking change to what carries `@ExperimentalSpartanBuildApi` is no major release.
 - Raising either of the markers' floors, the Java 11 classes or their reading by a Kotlin 2.2.0 compiler, is a major
   release of the markers line.
-- Every build is `1.0.0-SNAPSHOT` until the framework's first release, which moves both entries to `1.0.0`.
 - A `build:` or `ci:` change moves no version.
+- **A version moves together with the documents that name it**: the README's coordinates and the line's CHANGELOG
+  section, `## [<version>] - <date>`, change with the entry in `gradle.properties`. `ReleaseDocumentsGatingTest` fails
+  until they agree.
+- `main` stays at the last version set; there is no `-SNAPSHOT` between releases. Publishing a module anywhere but to
+  its `test` repository therefore needs a signing key.
+
+## Releases
+
+A release goes to Maven Central in one Gradle invocation that names `publishAndReleaseToMavenCentral` for each module
+whose version moved, all of them in that one invocation: a release takes every upload of its build
+([#57](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57)). The tag of a framework release is
+the version alone, `1.0.0`, and a markers release has `markers-core-<version>`.
+
+- **A version on Maven Central cannot be changed, removed or uploaded again**, so everything that can be tested before
+  the upload is: the version moves in the change that lands, and its tests run at that version.
+- **After a build that fails during the upload or the wait for Maven Central's validation, read the deployment's state
+  on the [Central Portal](https://central.sonatype.com/publishing/deployments) before anything else.** The upload was
+  not necessarily dropped and can still be published. When the validation failed, nothing was published, and the same
+  version can be uploaded again once the cause is corrected. The wait is `SONATYPE_CLOSE_TIMEOUT_SECONDS` in
+  `gradle.properties`.
```

`website/index.html`, `website/assets/styles.css` and `website/README.md`: the status goes, and the lede's links are
underlined.

```diff
--- a/website/index.html
+++ b/website/index.html
@@ -6,3 +6,3 @@
 <title>SpartanLabsBuildFramework - build logic for JVM libraries</title>
-<meta name="description" content="SpartanLabsBuildFramework is the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers. It is pre-release: nothing is published yet. Apache-2.0.">
+<meta name="description" content="SpartanLabsBuildFramework is the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers. Apache-2.0.">
 <link rel="canonical" href="https://spartanlaboratories.github.io/SpartanLabsBuildFramework/">
@@ -10,3 +10,3 @@
 <meta property="og:title" content="SpartanLabsBuildFramework - build logic for JVM libraries">
-<meta property="og:description" content="SpartanLabsBuildFramework is the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers. It is pre-release: nothing is published yet. Apache-2.0.">
+<meta property="og:description" content="SpartanLabsBuildFramework is the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers. Apache-2.0.">
 <meta property="og:url" content="https://spartanlaboratories.github.io/SpartanLabsBuildFramework/">
@@ -51,3 +51,3 @@
       <div class="hero-copy">
-        <p class="eyebrow">Gradle &middot; Kotlin / JVM &middot; Apache-2.0 &middot; pre-release</p>
+        <p class="eyebrow">Gradle &middot; Kotlin / JVM &middot; Apache-2.0</p>
         <h1>Build logic for <span class="grad">JVM libraries</span>.</h1>
@@ -55,5 +55,7 @@
           The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's
-          markers, built in this repository to be published to Maven Central under
-          <code>io.github.spartanlaboratories</code>. It is pre-release: nothing is published yet, so this page has no
-          install instructions. The API reference is generated from the build.
+          markers. Its releases go to Maven Central under <code>io.github.spartanlaboratories</code>, and the
+          <a href="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/releases" rel="noopener">releases page</a>
+          lists the versions that are out. The README says
+          <a href="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/README.md#applying-the-framework" rel="noopener">how a library applies the framework</a>.
+          The API reference is generated from the build.
         </p>
@@ -80,3 +82,3 @@
       <h2 class="section-title">Modules</h2>
-      <p class="section-lede">Five modules in two version lines: the plugins and the catalog share the framework's, and the markers have their own. These are the planned plugin ids and coordinates; none is published yet.</p>
+      <p class="section-lede">Five modules in two version lines: the plugins and the catalog share the framework's, and the markers have their own.</p>
 
@@ -84,3 +86,3 @@
       <table class="table">
-        <thead><tr><th scope="col">Module</th><th scope="col">Planned plugin id or coordinates</th><th scope="col">What it holds</th><th scope="col">API</th></tr></thead>
+        <thead><tr><th scope="col">Module</th><th scope="col">Plugin id or coordinates</th><th scope="col">What it holds</th><th scope="col">API</th></tr></thead>
         <tbody>
--- a/website/assets/styles.css
+++ b/website/assets/styles.css
@@ -234,2 +234,3 @@
 .lede { color: var(--muted); font-size: 1.06rem; max-width: 56ch; }
+.lede a { text-decoration: underline; }
 
--- a/website/README.md
+++ b/website/README.md
@@ -8,4 +8,4 @@
 |---|---|
-| `index.html` | The page: what the framework is and that it is pre-release, the CI badge, the five modules with their planned plugin ids or coordinates, and the links to the API reference, the repository and its README |
-| `assets/styles.css`, `assets/site.js`, `assets/favicon.svg` | The stylesheet, the script (theme toggle, mobile nav) and the favicon, copied from KotlinBottools' site so that this site looks like the organization's other project sites. The stylesheet adds one rule for narrow screens, so that the header's long project name wraps and the menu button stays on screen. This copy is this site's own: a change to it reaches no other site |
+| `index.html` | The page: what the framework is, the CI badge, the five modules with their plugin ids or coordinates, and the links to the releases, the API reference, the repository and its README |
+| `assets/styles.css`, `assets/site.js`, `assets/favicon.svg` | The stylesheet, the script (theme toggle, mobile nav) and the favicon, copied from KotlinBottools' site so that this site looks like the organization's other project sites. The stylesheet adds two rules: one for narrow screens, so that the header's long project name wraps and the menu button stays on screen, and one that underlines the links of the hero's lede, which their colour alone does not set apart from the text. This copy is this site's own: a change to it reaches no other site |
 | `assets/brand/` | **Not committed here.** The Spartan Laboratories logo, copied from [`docs/brand/`](../docs/brand/) at publish time; that folder is the one home of the brand assets, shared with the Dokka theme |
@@ -14,8 +14,8 @@
 
-## What the page says about the release
+## What the page says about releases
 
-The page carries no version number, so a version bump leaves nothing on it stale. Its pre-release status is in five
-places, and the first release replaces them: the `description` and `og:description` metas; the hero's eyebrow; the
-hero's lede; the lede of the modules section; and the table's column header "Planned plugin id or coordinates".
-`grep -n -i "pre-release\|planned\|published yet" website/*.html` finds them.
+The page carries no version number and does not say which versions are out, so neither a version bump nor a release
+leaves anything on it stale. The hero's lede links to the repository's releases page, which lists the versions that are
+out, and to the README's account of how a library applies the framework. The page has no install instructions of its
+own.
 
```

## 7. Logging events

None. The change adds no production code that runs in a library's build. The harness's new reader logs nothing either,
as `CatalogToml.parse` does not: its `Result` carries the failure to the caller. The release build's own output is kept
([5.7](#57-the-release)).

## 8. Documentation impact

### 8.1 What moves

| Document | What changes | Level |
|---|---|---|
| KDoc and comments | `KotlinSnippet`, `PluginSource.Published.initScript`, `ReadmeLibrary`, the new test classes, the class KDoc of `RootBuildFilesGatingTest`, `AcceptanceModuleGatingTest` and `PluginSourceDeterministicTest`, the parameter of `GitHubRepository.source`, the comments of the publication convention, the build scripts and `gradle.properties` | 1: the API contracts (KDoc) and the line comments |
| the API reference of `build-publishing` | `sourceRef` in the place of `defaultBranch`, generated from the KDoc | 2 |
| `README.md` | the account, and every sentence on the release | 3 |
| `CHANGELOG.md`, `markers-core/CHANGELOG.md` | the first released sections | 3 |
| `CONTRIBUTING.md`, `website/README.md` | the rules on versions, releases and the site | 3 |
| the landing page, `website/index.html` | the status goes | 3 |
| the state boards under `docs/dashboards/` | they name the old setting; they are brought up to date once the change is built, and not edited here | 4 |

### 8.2 Marks on the older documents

The older documents list two of the organization's rules as due, name the renamed setting, or say something this change
makes untrue. Each place below gets its mark and no other edit, once the change is built. `<date>` is the day the mark
is written. A **row** takes its text at the end of its last cell. A **callout** stands under the text it corrects, with
that text's indentation. The paths are those of `docs/plans/1-jvm-build-framework/`.

**`architecture.md`**

- Section 8.7, a callout under its first paragraph:

  ```markdown
  > **Corrected <date> (#14 as built):** R-150 (Versioning) has replaced R-25, so R-25 reads as R-150 wherever this
  > document names it. The three changes the first release needed are made; the rows below say which.
  ```

- Section 8.7, the row "R-25":

  ```markdown
   **Closed** by [SpartanLaboratories/.github#35](https://github.com/SpartanLaboratories/.github/issues/35), in a wider form: R-150, which replaced R-25, says of every published library that what a dependency's new version does to the library's own public surface decides how far the library's version moves. It lists no build tool's surface: the framework says what its own is (section 9)
  ```

- Section 8.7, the row "R-135":

  ```markdown
   **Closed** by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33)
  ```

- Section 8.7, the row "The organization's release process":

  ```markdown
   **Closed** for the change before the first release by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33). The change before the first library moves is open
  ```

- Section 9, a callout under the bullet "**Versioning.**":

  ```markdown
  > **Corrected <date> (#14 as built):** the rule is R-150, which says this of every published library (section 8.7).
  > The framework's own surface also holds the place of the API dump, the name of the release-tag property and the
  > coordinates. [`README.md`](../../../README.md#how-releases-are-versioned) lists it for a library.
  ```

**`consequences.md`**

- Section 5, the row "Before the first release", R-25:

  ```markdown
   **Closed** by [SpartanLaboratories/.github#35](https://github.com/SpartanLaboratories/.github/issues/35): R-150, which replaced R-25 here and in section 4, says it of every published library ([`architecture.md`](architecture.md#87-organization-rules-and-documents) section 8.7).
  ```

- Section 5, the rows "Before the first release", R-135 and the release process, each:

  ```markdown
   **Closed** by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33).
  ```

- Section 6, a paragraph after the one on unit 11:

  ```markdown
  Unit 12 `first-release`, as built: [`14-first-release/consequences.md`](14-first-release/consequences.md#4-sibling-units),
  section 4.
  ```

- Section 9, the end of the list of links, whose last two lines become these three:

  ```markdown
  [`12-acceptance-tests`](12-acceptance-tests/consequences.md#8-known-gaps),
  [`13-project-site`](13-project-site/consequences.md#8-known-gaps) and
  [`14-first-release`](14-first-release/consequences.md#8-known-gaps). What the design could not
  ```

**`3-repository-build/consequences.md`**

- Section 6, the row "R-25's sentence":

  ```markdown
   **Closed** by [SpartanLaboratories/.github#35](https://github.com/SpartanLaboratories/.github/issues/35): R-150, which replaced R-25, says of every published library how far a dependency's new version moves its own, and the README and `CONTRIBUTING.md` say what the framework's own surface is
  ```

- Section 6, the row "R-135's sentence":

  ```markdown
   **Closed** by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33)
  ```

- Section 8, a callout under the bullet "**A release's build can fail and the release still happen**":

  ```markdown
  > **Corrected <date> (#14 as built):** the wait is an hour: the root `gradle.properties` sets
  > `SONATYPE_CLOSE_TIMEOUT_SECONDS`. What to do after a build that fails while it waits is in
  > [`../14-first-release/plan.md`](../14-first-release/plan.md#57-the-release), section 5.7.
  ```

**`6-base-plugin/consequences.md`**, section 7, the row "The rule on the root script in the README's account":

  ```markdown
   **Closed** by [#14][i14]: the README has it in [the root script of a library of several modules](../../../../README.md#the-root-script-of-a-library-of-several-modules)
  ```

**`7-jvm-library-plugin/consequences.md`**, section 7, the row "Four rules in the README's account":

  ```markdown
   **Closed** by [#14][i14]: the README has the four, in [a module](../../../../README.md#a-module) and [the root script of a library of several modules](../../../../README.md#the-root-script-of-a-library-of-several-modules)
  ```

**`8-publishing-plugin/consequences.md`**

- Section 7, the row "Three rules in the README's account":

  ```markdown
   **Closed** by [#14][i14]: the README has the three, in [a module](../../../../README.md#a-module) and [the root script of a library of several modules](../../../../README.md#the-root-script-of-a-library-of-several-modules)
  ```

- Section 7, the row "The names of the settings, looked at once more":

  ```markdown
   **Closed** by [#14][i14]: the setting is `repository.sourceRef` now, and `checks` keeps its name ([`../14-first-release/plan.md`](../14-first-release/plan.md#52-the-settings-surface-frozen), section 5.2)
  ```

- Section 8, a callout under the bullet "**A link to the source follows the branch and not the release.**":

  ```markdown
  > **Corrected <date> (#14 as built):** the setting is `repository.sourceRef` now.
  ```

**`9-published-output-checks/consequences.md`**

- Section 7, the row "The names this unit adds":

  ```markdown
   **Closed** by [#14][i14]: every name is kept ([`../14-first-release/plan.md`](../14-first-release/plan.md#52-the-settings-surface-frozen), section 5.2)
  ```

- Section 8, a callout under the bullet "**No test uploads to Maven Central.**":

  ```markdown
  > **Corrected <date> (#14 as built):** the framework's own release runs none of the checks (section 4), so the first
  > upload with the check before it is that of the first library that moves onto the framework.
  ```

**`10-published-version-catalog/consequences.md`**, section 7, the row "The catalog published at `1.0.0`":

  ```markdown
   **Closed** by [#14][i14] for the README's account ([Applying the framework](../../../../README.md#applying-the-framework)). The release that follows its change publishes the catalog
  ```

**`11-markers/consequences.md`**

- Section 7, the row "R-135's sentence":

  ```markdown
   **Closed** by [SpartanLaboratories/.github#33][g33], with which a markers release also opens its GitHub release with `markers-core/CHANGELOG.md` (section 4)
  ```

- Section 7, the row "The markers' first release at `1.0.0`":

  ```markdown
   **Closed** by [#14][i14] for the two changelogs. The release that follows its change publishes the markers
  ```

**`12-acceptance-tests/consequences.md`**

- Section 7, the row "The README's account of how a library applies the framework":

  ```markdown
   **Closed** by [#14][i14]: `ReadmeSnippetsEndToEndTest` builds the library the README describes, in each form it shows, and every other Kotlin snippet of the README as the script of a module
  ```

- Section 8, a callout under the bullet "**The fixture of the framework's files has no test of its own, and its release
  branch has not run.**":

  ```markdown
  > **Corrected <date> (#14 as built):** the second branch has run: with the build at `1.0.0`, the tests of the
  > framework's own files pass on it.
  ```

**`13-project-site/consequences.md`**, section 7, the row "The page's pre-release status replaced in its five elements":

  ```markdown
   **Closed** by [#14][i14]: the page says where the releases are and names no version. Its stylesheet has one more rule, which underlines the links of the hero's lede, and gives the header's logo an outline
  ```

The rows that only the release closes stay open: assumption A11 of `architecture.md` section 3, the published catalog
and markers, and `12-acceptance-tests`' row on Maven Central's validation. This change lands before the release.

## 9. Test plan

### 9.1 The tests

| Set | Class and path | What it locks down |
|---|---|---|
| deterministic | `KotlinSnippetDeterministicTest` (new, 13 tests), `test-harness/src/test/kotlin/com/spartanlabs/testing/deterministic/build/` | the blocks of a document, the scripts of a block that names its files, and each refusal with its line |
| deterministic | `PluginSourceDeterministicTest` (one more), same folder | the init script puts the block in front of the plugin and dependency repositories and adds no Maven Central |
| gating | `ReleaseDocumentsGatingTest` (new, 3 tests), `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/` | the README's coordinates are at their lines' versions; each line's newest section is for its version; the root links to each released section of the markers |
| gating | `RootBuildFilesGatingTest` (one test goes, one comes, the pattern), same folder | a version may carry a letter; a release waits 3600 seconds |
| gating | `AcceptanceModuleGatingTest` (one more), `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/gating/build/acceptance/` | the README is an input of `e2eTest` |
| e2e | `ReadmeSnippetsEndToEndTest` (new, 5 tests over four nested builds), `acceptance-tests/src/test/kotlin/com/spartanlabs/testing/e2e/build/acceptance/` | the README shows the three scripts, another form and pieces; the library builds once dumped; the root's reference has both modules' pages; each other form compiles; every other block runs |
| e2e | `FrameworkVersionsEndToEndTest` (changed), same folder | two framework versions in one build fail, with a made version newer than any the build has |
| component | `ApiDocsComponentTest`, `AppliedPluginsComponentTest`, `build-publishing/src/test/kotlin/com/spartanlabs/testing/component/build/publishing/` | the source links follow `sourceRef`; it is not read while the plugins are applied |
| integration | `SettingsBlocksIntegrationTest`, `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/` | a script sets `sourceRef` in its block |

`FrameworkFilesFixture`, the support code of `acceptance-tests`, first runs its release branch, through
`PluginModuleFilesEndToEndTest`, `MarkerArtifactsEndToEndTest` and `PublishedCatalogEndToEndTest`.

### 9.2 Runs (R-1025)

The version is an input of every published module and of every nested build, so every set of the repository exercises
the change, and each runs once at `1.0.0`. They are separate commands, because the nested-build sets are long and a JVM
has crashed now and then on the work machine. A lone crash is run again and reported. An HTTP 429 from Maven Central is
[#46][i46].

```bash
./gradlew :build-publishing:apiDump          # stage rename: the dump's one changed line
./gradlew build
./gradlew dokkaGeneratePublicationHtml
./gradlew integrationTest
./gradlew e2eTest
./gradlew nonfunctionalTest
```

Times of the trial, on 2026-12-23 in a copy of the repository with a filled TestKit home: `build` 50 s,
`integrationTest` 12 min 26 s, `e2eTest` 6 min 8 s, `nonfunctionalTest` 6 min 3 s. An empty home is filled first, with
about 1.5 GB. The new class alone takes 1 min:
`./gradlew :acceptance-tests:e2eTest --tests '*ReadmeSnippetsEndToEndTest'`.

Tests of the trial at `1.0.0`, by module and task. None failed. The four of `build-logic`'s `integrationTest` run on
Linux alone and are skipped on Windows; CI runs them.

| Module | `check` | `integrationTest` | `e2eTest` | `nonfunctionalTest` |
|---|---|---|---|---|
| `build-base` | 56 | 21 | – | – |
| `build-jvm-library` | 68 | 22 | – | – |
| `build-publishing` | 231 | 63 | – | – |
| `build-catalog` | 18 | – | – | – |
| `markers-core` | 18 | – | 5 | – |
| `test-harness` | 300 | 50 | – | 34 |
| `acceptance-tests` | 6 | – | 68 | 3 |
| `build-logic` | 220 | 4, skipped | – | 11 |

### 9.3 The signed rehearsal

A test publication is unsigned at every version, so no test sees a signed file. The script below publishes the five
modules to an empty folder of its own, not to `~/.m2`, signed with a key it makes for the run, and compares the files
with the list of [5.7](#57-the-release). It needs no key or credential of the machine. It is run from the repository's
root and is not committed.

```bash
#!/usr/bin/env bash
# Publishes the five modules into a new folder, signed with a key made for this run, and compares the files with a list.
# From the repository's root, in bash (Git Bash on Windows): bash rehearsal.sh <file that holds the list of section 5.7>
set -euo pipefail
list=$(realpath "$1")
folder=$(mktemp -d)
export GNUPGHOME=$folder/gnupg
trap 'cd /; gpgconf --kill gpg-agent; rm -rf "$folder"' EXIT
mkdir "$GNUPGHOME"
chmod 700 "$GNUPGHOME"

key() { gpg --batch --quiet --pinentry-mode loopback --passphrase rehearsal "$@"; }
key --quick-generate-key "Rehearsal <rehearsal@example.invalid>" rsa3072 sign never
fingerprint=$(gpg --batch --with-colons --list-secret-keys |
    awk -F: '/^fpr/ && !found { found = $10 } END { print found }')

# The build takes a key from these three properties before any that the machine has. The id is this key's, so that an id
# of the machine is not combined with it. The password is not empty, because Windows drops an empty variable.
ORG_GRADLE_PROJECT_signingInMemoryKey=$(key --armor --export-secret-keys "$fingerprint")
export ORG_GRADLE_PROJECT_signingInMemoryKey
export ORG_GRADLE_PROJECT_signingInMemoryKeyId=${fingerprint: -8}
export ORG_GRADLE_PROJECT_signingInMemoryKeyPassword=rehearsal

# Gradle takes the folder in the form of its own platform.
repository=$folder/repository
if command -v cygpath > /dev/null; then repository=$(cygpath -m "$repository"); fi
./gradlew --quiet :build-base:publishToMavenLocal :build-jvm-library:publishToMavenLocal \
    :build-publishing:publishToMavenLocal :build-catalog:publishToMavenLocal :markers-core:publishToMavenLocal \
    "-Dmaven.repo.local=$repository"

cd "$folder/repository/io/github/spartanlaboratories"
expected() { tr -d '\r' < "$list" | LC_ALL=C sort; }
# The files, without the signatures and Maven Local's own index: those of the list and no other.
find . -type f ! -name '*.asc' ! -name maven-metadata-local.xml | sed 's|^\./||' | LC_ALL=C sort | diff <(expected) -
# A signature of each file, by the key of this run, the only one in its folder.
expected | while read -r file; do
    gpg --batch --quiet --verify "$file.asc" "$file" 2> /dev/null || { echo "no good signature: $file"; exit 1; }
done
# No snapshot version in a POM, a module metadata file or the catalog.
if grep -rl SNAPSHOT --include='*.pom' --include='*.module' --include='*.toml' .; then exit 1; fi
echo "The files are complete and signed, and none names a snapshot."
```

It has to end with `The files are complete and signed, and none names a snapshot.`: the 32 files of 5.7 and no other, 32
signatures that verify, no `SNAPSHOT`.

### 9.4 Faults put in on purpose

Each check was tried with its fault and seen to fail; the fault is undone afterwards. The implementer repeats the second
one.

| Fault | What fails |
|---|---|
| The README's settings without Maven Central for plugins | `ReadmeSnippetsEndToEndTest`: `Plugin [id: 'org.jetbrains.dokka', version: '2.3.1'] was not found` |
| The README's catalog at `1.0.1` | `ReadmeSnippetsEndToEndTest`: `Could not find io.github.spartanlaboratories:build-catalog:1.0.1`; and `ReleaseDocumentsGatingTest`, naming `build-catalog` |

### 9.5 What cannot be automated

- Maven Central's own validation, and the release.
- The look of the lede's two links in both themes, by hand on the page served locally as `website/README.md` says.
- How the two GitHub releases read.

## 10. Risks and edge cases

| Risk or edge case | What answers it |
|---|---|
| A version published with a mistake can never be taken back. | The checks of [5.7](#57-the-release), before the landing and before the command. |
| The README is read before the release. | [5.6](#56-what-is-said-of-the-release-before-it-happens). |
| A library tries the README before Central serves the files and gets `Could not find`. The releases page lists the version by then ([5.7](#when-it-is-done)). | The README says that Central can take a while longer to serve the files of a new version. |
| The publication fails after the tags and the GitHub releases are out. | [5.7](#what-each-end-means), "What each end means". |
| `publishToMavenLocal` at `1.0.0` leaves a release version in `~/.m2` that can shadow the real one. | The rehearsal and the release step's signing check each use a folder of their own. |
| One build releases only some modules, or uploads one beside another's release ([#57][i57]). | The one invocation of [5.7](#57-the-release). |
| A build ends while it waits. | [5.7](#57-the-release), "What each end means". |
| A new README block is no build script, such as a library's source. | The end-to-end class fails with the block's line number, and the block gets a place in `ReadmeLibrary`. |
| The hosted end-to-end job takes longer: 8 min 41 s on `main`'s last run (2026-12-23), with a limit of 60. | It grows by a minute or two. |
| HTTP 429 from Maven Central, and a crashed JVM. | [#46][i46]; run again and reported. |
| A later version bump is committed apart from the README and the changelogs. | `check` stays red until both are there, which is the purpose of `ReleaseDocumentsGatingTest`. |
| `publishToMavenLocal` without a signing key fails at `1.0.0`. | Expected; `CONTRIBUTING.md` says so. |
| A carried tool gets a new release of its own. | It does not matter to a release already tested. |
| The landing slips past midnight, and the headings' date is stale. | The date is set just before the landing, and the test ties the link to the markers' heading. |
| The rename breaks a script. | Nothing is published, so no library is affected. A script with the old name fails to compile with `Unresolved reference`. |

## 11. Version control

- **Branch:** `feat/issue-14-first-release`, which exists; this plan proposes no other.
- **Units that belong together**, each with its conventional type, in one pull request of type `feat`:

| Unit | Type |
|---|---|
| the rename with its tests, the API dump and the README's row; nothing is published, so it breaks nobody and is not marked as a breaking change | `refactor(build-publishing)` |
| the harness's reader and init script with their tests | `feat(test-harness)` |
| the README's account with the end-to-end test that builds it, the module's input and the gating test of it | `feat(acceptance-tests)` |
| the two version entries with the changelogs, the waiting time and its comment, the made version of `FrameworkVersionsEndToEndTest`, and the gating tests that tie the README and the changelogs to the entries | `build` |
| the site and `CONTRIBUTING.md` | `docs` |
| the two corrections of the dark headers, in the site's stylesheet and the API reference's, with two tests in `BrandingGatingTest` ([`final-implementation.md`](final-implementation.md#deviations), deviation 11); they close [#60][i60] and [#61][i61] | `fix(docs)` |
| this plan, its research and the marks on older documents | `docs` |

- The versions are set by the change itself ([5.1](#51-the-two-version-lines)): the landing adds no bump.
- **Kept out:** the boards under `docs/plans/` and `docs/dashboards/`, which change with their own commits;
  `hs_err_pid*.log` and `replay_pid*.log` files.
- **Commit scopes** are those of `CONTRIBUTING.md:287-291`. Each commit carries the trailer the organization's commit
  guidelines ask for.

## 12. Interfaces with sibling units

### Expects from

| Unit (slug, issue) | What this unit relies on | Pinned to |
|---|---|---|
| `repository-build` ([#3][i3]) | The publication convention, its `test` repository and its unsigned test publication; the two version entries; the nested-build conventions with their one TestKit home and lock. | `buildframework.publication.gradle.kts:42`; `PublicationDefaults.kt:159`, `:198`; `gradle.properties:6`, `:10`; `TestKitHomeLock.kt:42` |
| `test-harness` ([#4][i4]) | `PluginSource.Published`, `SampleProject`, `ProjectWorkspace`, `NestedBuild` with its `projectDir`, `repositoryDirectory`. | `PluginSource.kt:61`; `SampleProject.kt:13`, `:26`, `:54`; `ProjectWorkspace.kt:45`, `:63`; `NestedBuild.kt:53`; `RepositoryFiles.kt:19` |
| `ci` ([#5][i5]) | One job for each set that starts nested builds, and the required checks. | `.github/workflows/ci.yml:69-104` |
| `base-plugin` ([#6][i6]) | The plugin id, `spartanBuild` and its defaults, the seven test-set tasks, what 5.2 freezes. | `README.md:11-51` |
| `jvm-library-plugin` ([#7][i7]) | The plugin id, `apiDump` and `apiCheck`, the version check. | `BuildJvmLibraryPlugin.kt:49`; `README.md:53-140` |
| `publishing-plugin` ([#8][i8]) | The plugin id, the blocks and their settings, the signing and release rules. | `BuildPublishingPlugin.kt:44-53`; `README.md:142-295` |
| `publication-checks` ([#9][i9]) | The five task names, their settings and the release-tag property, which 5.2 freezes. | `ChecksNamesGatingTest`; `README.md:185-238` |
| `version-catalog` ([#10][i10]) | The coordinates, the aliases and `spartan.versions.kotlin`. | `build-catalog/build.gradle.kts:30-35`; `gradle/libs.versions.toml:6` |
| `markers` ([#11][i11]) | `markers-core` on its own version line. | `buildframework.markers-line.gradle.kts:6-7`; `markers-core/CHANGELOG.md` |
| `acceptance` ([#12][i12]) | `AcceptanceRepositories.source()` and the module's script. | `AcceptanceRepositories.kt:72`; `acceptance-tests/build.gradle.kts:56-69` |
| `project-site` ([#13][i13]) | The page and its gating tests. | `website/index.html`; `ProjectSiteGatingTest.kt:199` |

### Provides to

| Who | What it gets |
|---|---|
| the libraries that move onto the framework | the account of how to apply it, the frozen surface and the released artifacts |
| [#17][i17] | a documented root block to replace |
| [#23][i23] | a release to build the two test modules with |
| [#57][i57] | until it lands, the one documented invocation |
| the next version bump | the gating test that lists what moves |

### Unlanded siblings

None. This is the last unit.

## 13. Sequencing and follow-ups

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `rename` | The renamed setting | The setting that says what the source links lead to carries the name it keeps. | work | `rename-setting: Rename the setting and what reads it`; `rename-dump: Write the API dump` |
| `harness` | The harness's reader and init script | The test harness reads a document's Kotlin blocks and puts file repositories in front of a build's own. | work | `harness-snippets: Read a document's Kotlin blocks`; `harness-init: Make a plugin source's init script` |
| `readme` | The README's account | The README says how a library applies the framework. | work | `readme-section: Write the new section`; `readme-reference: Correct the reference sections and the status` |
| `changelogs` | The first released sections | Both changelogs have their section for the first release. | work | `changelogs-root: Write the framework's section`; `changelogs-markers: Write the markers' section` |
| `versions` | Both lines at 1.0.0 | Both version lines are at 1.0.0, and the documents that name them are tied to them. | work | `versions-entries: Move the entries and set the wait`; `versions-tests: Tie the documents to the entries` |
| `snippet-test` | The test of the README's snippets | Every Kotlin snippet of the README is built by a test. | work | `snippet-library: Read the README as a library`; `snippet-builds: Build what it shows`; `snippet-fault: See it fail on a wrong version` |
| `prose` | The site and the contributors' guide | The site and the contributors' guide read true before and after the release. | work | `prose-site: Replace the page's status`; `prose-contributing: Write the versioning and release rules` |
| `verification` | The verification at 1.0.0 | The whole repository passes at 1.0.0, and the files of a release come out complete and signed. | check | `verify-build: ./gradlew build`; `verify-docs: The API reference`; `verify-integration: integrationTest`; `verify-e2e: e2eTest`; `verify-nonfunctional: nonfunctionalTest`; `verify-rehearsal: The signed rehearsal`; `verify-headings: The changelogs' headings and link`; `verify-page: The lede in both themes` |

### Order

The stages are built in the order of the table. `readme` and `changelogs` come before `versions`, because the gating
test that ties them to the entries runs on `check` and needs both. `snippet-test` comes after `versions`, because the
version the README names resolves only then. Each stage leaves `./gradlew build` green.

What each stage takes from section 6:

| Stage | From section 6 |
|---|---|
| `rename` | 6.1, and the setting's row of 6.3 |
| `harness` | 6.2 |
| `readme` | 6.3 |
| `changelogs` | 6.4 |
| `versions` | 6.5, and `FrameworkVersionsEndToEndTest` of 6.6 |
| `snippet-test` | the rest of 6.6 |
| `prose` | 6.7 |

`snippet-fault` is the second fault of [9.4](#94-faults-put-in-on-purpose).

### Follow-ups

- The publication of the release confirmed: `PUBLISHED` on the Portal, and the nine version folders served
  ([5.7](#when-it-is-done)).
- Each library's move onto the framework (the design's F7).
- `test-harness` and `acceptance-tests` built by the latest release: [#23][i23].
- The refusal of a release beside an upload: [#57][i57].
- Retries for HTTP 429: [#46][i46].
- The root of a multi-module library: [#17][i17].
- The rows of the older documents that only the release closes: marked by the next change to those documents.

## 14. Considerations

None.

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i4]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/4
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i6]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/6
[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i9]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/9
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i34]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i60]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/60
[i61]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/61
[g33]: https://github.com/SpartanLaboratories/.github/issues/33
[g35]: https://github.com/SpartanLaboratories/.github/issues/35
