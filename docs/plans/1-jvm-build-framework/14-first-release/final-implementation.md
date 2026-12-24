# Issue #14 — The first release (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-14-first-release`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to the repository (section 2), the
  follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

The code, the tests, the README, the changelogs, `CONTRIBUTING.md` and the site are the plan's
[section 6](plan.md#6-file-by-file-changes), with the eleven deviations below. The release itself follows the landing
([section 5.7](plan.md#57-the-release)) and is no part of this change.

- **The versions** (sections [5.1](plan.md#51-the-two-version-lines) and
  [6.5](plan.md#65-the-versions-and-what-holds-them)). `gradle.properties` holds `version` and `markersVersion` at
  `1.0.0` and `SONATYPE_CLOSE_TIMEOUT_SECONDS=3600`. `RootBuildFilesGatingTest` takes a version with or without a letter
  at its end and holds the waiting time. `ReleaseDocumentsGatingTest` holds the README's coordinates, the newest section
  of each CHANGELOG and the root's link to the markers' section to those two entries.
- **The settings surface** (sections [5.2](plan.md#52-the-settings-surface-frozen) and
  [6.1](plan.md#61-the-renamed-setting)). The setting `repository.sourceRef` stands in the place of
  `repository.defaultBranch`, with the same default, `HEAD`. Every other name is as it was. The dump of
  `build-publishing` differs in that one line, and those of the other modules not at all.
- **The README's account** (sections [5.3](plan.md#53-the-readmes-account) and [6.3](plan.md#63-readmemd)), in
  [Applying the framework](../../../../README.md#applying-the-framework): the settings, a module, the root script of a
  library of several modules, a plugin the framework does not carry, the Gradle version, and how releases are versioned.
- **The test of the README** (sections [5.4](plan.md#54-the-test-of-the-readmes-snippets), [6.2](plan.md#62-the-harness)
  and [6.6](plan.md#66-the-acceptance-tests)). `ReadmeSnippetsEndToEndTest` builds the README's fourteen Kotlin blocks
  in four nested builds: the library three of them describe, its other form with a plugin the framework does not carry,
  and ten pieces of a module's script. The harness's `KotlinSnippet` reads the blocks, and
  `PluginSource.Published.initScript` puts the framework's test publication in front of the repositories the README's
  settings name.
- **The changelogs** (sections [5.5](plan.md#55-the-changelogs-the-tags-and-the-release-notes) and
  [6.4](plan.md#64-the-changelogs)). Each line's file has an empty `## [Unreleased]` and the section
  `## [1.0.0] - 2026-12-24` with the one group `### Added`, and the root one links to the markers' section. The redrawn
  logo of [#59][i59], which the site and the API reference show, and the corrections to the headers it stands in
  (deviation 11) have no entry: nothing was published before them.
- **What is said of the release** (sections [5.6](plan.md#56-what-is-said-of-the-release-before-it-happens) and
  [6.7](plan.md#67-contributingmd-and-the-site)). The README, the landing page, `website/README.md` and
  `CONTRIBUTING.md` state no pre-release status, and the README and the page send the reader to the releases page.
- **The older documents** ([section 8.2](plan.md#82-marks-on-the-older-documents)). Eleven of them have the section's 26
  marks, the dated ones of 2026-12-23.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). Two of its passages say other than the build shows, and each
has a dated correction beside it:

- **[Section 8.7](../architecture.md#87-organization-rules-and-documents)** names three changes to the organization's
  rules that the first release needs. They are made, and R-150 (Versioning) has taken the place of R-25.
- **[Section 9](../architecture.md#9-extension-and-stability)**, "Versioning.", names a shorter surface than the README
  does. The place of the API dump, the name of the release-tag property and the coordinates belong to it too, as the
  section's own table has them.

## Acceptance

The acceptance criteria of [#14][i14], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | Both version lines are at `1.0.0`, and the repository builds with its tests green. | Met. `gradle.properties`; `RootBuildFilesGatingTest` and `ReleaseDocumentsGatingTest`; every set at `1.0.0` ([Verification](#verification)) |
| 2 | The README says how a library applies the framework: the settings block, the module block, the root block of a multi-module library, a plugin the framework does not carry, the Gradle range, and how the framework's releases are versioned. | Met. The six parts of [Applying the framework](../../../../README.md#applying-the-framework): [the settings](../../../../README.md#the-settings), [a module](../../../../README.md#a-module), [the root script](../../../../README.md#the-root-script-of-a-library-of-several-modules), [a plugin the framework does not carry](../../../../README.md#a-plugin-the-framework-does-not-carry), [the Gradle version](../../../../README.md#the-gradle-version) and [how releases are versioned](../../../../README.md#how-releases-are-versioned) |
| 3 | A test in `acceptance-tests` compiles each script snippet the README documents. | Met. `ReadmeSnippetsEndToEndTest`, its nine tests: the documented library passes `build`, its other form compiles, Gradle compiles and runs every piece, and no Kotlin block is left out (deviation 5). `KotlinSnippetDeterministicTest`, fifteen tests, for the reader |
| 4 | Each line's CHANGELOG has its first `## [1.0.0]` section, and the root file names the markers release with a link to it. | Met. `CHANGELOG.md` and `markers-core/CHANGELOG.md`; `ReleaseDocumentsGatingTest`, its three tests |
| 5 | The settings surface is frozen. | Met. One name changed before the freeze, and each part of the surface is held by the tests and dumps [section 5.2](plan.md#52-the-settings-surface-frozen) lists |

## Deviations

1. **The look of the lede's links** ([section 9.5](plan.md#95-what-cannot-be-automated)). The page was not switched
   between its themes by hand. Two copies of it, served locally with each theme set on the root element and without
   `site.js`, were rendered by a headless browser at a width of 1200 pixels, and the two pictures were looked at. In
   both themes the two links of the lede are underlined and stand apart from the text. A picture of each theme shows
   what the look by hand was for. The theme button was not exercised; the change leaves `site.js` as it is. The look by
   hand is how the site's own unit has the page checked in both themes
   ([`../13-project-site/plan.md`](../13-project-site/plan.md#93-what-cannot-be-automated), section 9.3).
2. **What the root's API reference is given** ([section 5.4](plan.md#54-the-test-of-the-readmes-snippets)).
   `ReadmeLibrary` adds one style sheet and one brand asset, in the folders the README's root script names, and
   `ReadmeSnippetsEndToEndTest` asserts that the root's reference has both, and the footer. Without them the test would
   pass over a root script that names no such folder. The section rests on the design's rule that a test compiles each
   script snippet the README documents ([`../architecture.md`](../architecture.md#9-extension-and-stability), section 9,
   "Additive growth.").
3. **The script of `stats`** (section 5.4). A script the README shows for `stats` takes the place of the one the test
   adds, which is the script of `core`. A README that shows one some day is then built as it stands, by the same rule of
   the design. A test holds both cases on a short README of its own; the repository's shows no script for `stats`.
4. **The piece for a module without the JVM library plugin** (section 5.4). The README's block now applies its own
   plugins, `kotlin("jvm")` and the publishing plugin. The plan's rule, that a block with a `plugins` block of its own
   is taken as it is, then builds it without the JVM library plugin, which is the module the text around it is about. A
   test holds the rule for every piece, and that the README has such a piece. The README also says where `kotlin("jvm")`
   stands without a version, below the root script of a library of several modules, and what a library of one module
   writes. That such a module is supported is the design's
   ([`../architecture.md`](../architecture.md#65-the-publishing-plugin-publication-and-api-documentation-build-publishing),
   section 6.5, "Supported modules at `1.0.0`.").
5. **A Kotlin block the reader does not know** (sections 5.4 and [6.2](plan.md#62-the-harness)).
   `KotlinSnippet.looseCount` counts whatever looks like the opening fence of a Kotlin block, such as `~~~kotlin`,
   `Kotlin`, `kotlin,ignore`, `{ .kotlin }`, `language-kotlin`, `gradle-kotlin-dsl` or one in a block quote, and
   `ReadmeSnippetsEndToEndTest` fails when the reader reads fewer. Without it a block in such a form would be skipped
   and nothing would say so, where the design has each snippet compiled (the rule of deviation 2).
6. **The files of the markers** ([section 5.7](plan.md#57-the-release)). `MarkersFilesEndToEndTest`, in `markers-core`,
   holds the eleven files of `markers-core` and `markers-core-jvm`, their checksums, what their sources and javadoc jars
   hold, and the licence, developer and SCM entries of both POMs. The plan left the list to the signed rehearsal, which
   runs once, before the landing; a test holds it at every later change. The list and the entries are what Maven
   Central requires
   ([findings, section 1](research/central-upload-and-its-outcomes.md#1-what-central-requires)).
7. **The name of the release's wait** ([section 6.5](plan.md#65-the-versions-and-what-holds-them)).
   `RootBuildFilesGatingTest` also fails when no class of the Maven publish plugin on `build-logic`'s classpath names a
   `SONATYPE_` property that `gradle.properties` sets, so an upgrade that renames it is seen. A property the plugin does
   not know is ignored without a word, and the plugin's own documentation gives another wait than its code
   ([findings, section 3](research/central-upload-and-its-outcomes.md#3-what-the-plugin-does-at-the-end-of-the-build-source-at-tag-0370)).
8. **The underline of the lede's links** ([section 5.6](plan.md#56-what-is-said-of-the-release-before-it-happens)).
   `ProjectSiteAccessibilityNonFunctionalTest` holds that the page has a `.lede` element with a link, and that the last
   `text-decoration` the stylesheet gives `.lede a`, comments aside, is the underline. Nothing else would show that the
   rule is gone. The class is where the site's accessibility basics are held
   ([`../13-project-site/plan.md`](../13-project-site/plan.md#68-the-accessibility-test), section 6.8).
9. **Texts** ([section 6.3](plan.md#63-readmemd) to [section 6.7](plan.md#67-contributingmd-and-the-site)):
   - the README says how long a library's release waits for Maven Central, 15 minutes unless
     `SONATYPE_CLOSE_TIMEOUT_SECONDS` says otherwise, and what to read after a build that fails there, since a library
     has the plugin's own limit (the findings of deviation 7);
   - the README says that what is marked experimental may change in a minor release, as its KDoc does, and the README
     and `CONTRIBUTING.md` say that `SpartanBuildFramework.version` stays until `2.0.0`, as the base plugin's unit
     promises ([`../6-base-plugin/plan.md`](../6-base-plugin/plan.md#57-the-target-seam-and-its-opt-in-marker), section
     5.7);
   - the README and `CONTRIBUTING.md` give about half an hour for the first run of the nested-build sets, by the times
     below, where they gave the thirteen minutes
     [`../12-acceptance-tests/final-implementation.md`](../12-acceptance-tests/final-implementation.md#verification)
     measured;
   - the README says that `apiDocs.footer` is required unless Dokka's own `footerMessage` is set, which is how the
     setting was built ([`../8-publishing-plugin/plan.md`](../8-publishing-plugin/plan.md#56-the-required-settings),
     section 5.6), and that the third form of a release tag begins with the library's artifactId
     ([`../9-published-output-checks/plan.md`](../9-published-output-checks/plan.md#54-the-release-metadata-check-and-the-release-tag),
     section 5.4);
   - the root `CHANGELOG.md` names all eight conventions of `build-logic`.
10. **KDoc and comments** ([section 8.1](plan.md#81-what-moves)). More of them change than the section lists, those of
    published sources among them. No API dump and no behaviour moves with them.
    - The eleven settings classes of `build-base` and `build-publishing` say "Gradle generates the implementation of
      these abstract properties", where they said what an interface would do. It is what the design says of them
      ([`../architecture.md`](../architecture.md#9-extension-and-stability), section 9: "Gradle creates the instances").
      Why they are no interfaces stays in
      [`../6-base-plugin/plan.md`](../6-base-plugin/plan.md#52-the-settings-root), section 5.2.
    - The KDoc of `build-publishing` states contracts it left out: when `apiDocs.footer` is required and that the
      failure names it, the defaults of the style sheets and the assets, which exception a build that could release the
      library otherwise fails with, that the key and the credentials are never committed and a release is for good, when
      the release-metadata check fails, and which characters of a source link are escaped.
    - The comments of `gradle.properties`, of the publication convention, which now says that nothing is uploaded where
      a task fails, of `build-logic`'s script, of the site's stylesheet, of the harness and of the tests are reworded,
      and two test classes are divided into regions.
11. **The dark headers** ([section 5.6](plan.md#56-what-is-said-of-the-release-before-it-happens) and
    [section 6.7](plan.md#67-contributingmd-and-the-site)). The plan gives the site's stylesheet one rule, for the lede,
    and leaves the API reference's as it is. The build also corrects two faults of the two headers, which are dark in
    both themes:
    - **The logo's word "SPARTAN" could not be read** ([#60][i60]). It is navy and reaches past the glow behind the
      logo. The logo now has a cream outline along its shape, in `website/assets/styles.css` and in
      `docs/dokka/styles/dokka-styles.css`.
    - **The API reference's version row was black on a narrow screen** ([#61][i61]). Below 900 pixels Dokka moves the
      version and the buttons to a second row and paints each. `.library-version` and `.navigation-controls`, whose
      slate block the issue does not name, now have no background of their own, and the header's shows through.

    Both come before the release because its javadoc jars carry the API reference with its theme, and a version on Maven
    Central can never be changed
    ([findings, section 2](research/central-upload-and-its-outcomes.md#2-deployment-states-and-what-can-be-done)).
    `BrandingGatingTest` holds the outline in both stylesheets and the row's background, in two more tests. In a
    browser, at 1200 and at 375 pixels, the word can be read on the landing page and in the API reference, the version
    row has the header's background, and the logo is not cut; the row was looked at in a javadoc jar of the rehearsal,
    since the aggregated reference shows no version. Both stylesheets came as copies of KotlinBottools', whose
    glow was made for the logo before this one: the API reference's with the repository build
    ([`../3-repository-build/plan.md`](../3-repository-build/plan.md#build-files-stage-repository-files-and-build-skeleton),
    section 6, "Build files"), the site's with the site
    ([`../13-project-site/plan.md`](../13-project-site/plan.md#61-website), section 6.1).

## Verification

Each command of the table, and the signed rehearsal, ran on 2026-12-23, on Windows, at `1.0.0`, on the files of this
change as they stand, the redrawn logo of [#59][i59] among them. The times of the three sets with nested builds are the
sums of their tests' times.

| Command | Result | Time | Tests |
|---|---|---|---|
| `./gradlew build` | passes | 33 s, partly up to date | 922: `build-base` 56, `build-jvm-library` 68, `build-publishing` 231, `build-catalog` 18, `markers-core` 18, `test-harness` 302, `acceptance-tests` 6, `build-logic` 223 |
| `./gradlew e2eTest` | passes | 12 min 29 s | 81: `acceptance-tests` 72, `markers-core` 9 |
| `./gradlew nonfunctionalTest` | passes | 7 min 5 s | 49: `test-harness` 34, `acceptance-tests` 3, `build-logic` 12 |
| `./gradlew integrationTest` | passes | 17 min 34 s | 156: `build-base` 21, `build-jvm-library` 22, `build-publishing` 63, `test-harness` 50; the four of `build-logic` run on Linux alone and were skipped |
| `./gradlew dokkaGeneratePublicationHtml` | passes | 1 s, partly up to date | – |

- **No crash and no HTTP 429** in these runs. In a run of `integrationTest` earlier that day the JVM of one nested build
  crashed in the garbage collector (`EXCEPTION_ACCESS_VIOLATION` in `jvm.dll`), which failed
  `MultiplatformLibraryConventionsIntegrationTest`; it passed when run again.
- **The fault of [section 9.4](plan.md#94-faults-put-in-on-purpose).** With the README's catalog at `1.0.1`,
  `ReadmeSnippetsEndToEndTest` failed with `Could not find io.github.spartanlaboratories:build-catalog:1.0.1`, and
  `ReleaseDocumentsGatingTest` failed too. The fault is undone.
- **The checks of deviations 2 to 8 and 11** were each seen to fail with a fault put in, and each fault is undone.
- **The signed rehearsal** ([section 9.3](plan.md#93-the-signed-rehearsal)): the 32 files of section 5.7 and no other,
  32 signatures that verify, no `SNAPSHOT`. Its last line was
  `The files are complete and signed, and none names a snapshot.`

[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i59]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/pull/59
[i60]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/60
[i61]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/61
