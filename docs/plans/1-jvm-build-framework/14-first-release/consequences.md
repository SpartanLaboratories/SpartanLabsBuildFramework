# Issue #14 — The first release (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#14][i14], unit `first-release` of
  [`../architecture.md`](../architecture.md#11-decomposition), the last of the twelve.
- **Scope:** what this unit's build does to the repository, what the release that follows its landing publishes, and
  what both leave behind. The whole design's consequences are the parent's [`../consequences.md`](../consequences.md);
  this file holds this unit's share of them.
- **Baseline:** `main` at `c52685f`.
- **Related:** [`plan.md`](plan.md) (section 2 for the current state and what the landed units hand this one, section 3
  for the assumptions, section 5.7 for the release, section 12 for the seams with the other units, section 13 for the
  follow-ups); [`final-implementation.md`](final-implementation.md) for what was built and how it was verified;
  [`research/README.md`](research/README.md) for what Maven Central checks and what a failed upload leaves.

## 1. Published artifacts

The change publishes nothing. It sets both version lines to `1.0.0`, and the release that follows its landing uploads
nine publications to Maven Central, under `io.github.spartanlaboratories`, in one build
([`plan.md`](plan.md#57-the-release) section 5.7). They are the first version of each, so what the parent's
[section 1](../consequences.md#1-published-artifacts) describes becomes something a library can apply:

| Publication | Version line | Files |
|---|---|---|
| `build-base`, `build-jvm-library`, `build-publishing` | framework, `1.0.0` | jar, sources jar, javadoc jar, POM, module metadata, each |
| The plugin markers `io.github.spartanlaboratories.build.base`, `.jvm-library` and `.publishing` | framework, `1.0.0` | a POM, each |
| `build-catalog` | framework, `1.0.0` | the catalog's `.toml`, POM, module metadata |
| `markers-core` | markers, `1.0.0` | jar, sources jar, javadoc jar, Kotlin's tooling metadata, POM, module metadata |
| `markers-core-jvm` | markers, `1.0.0` | jar, sources jar, javadoc jar, POM, module metadata |

- **For good.** A version on Maven Central can be neither changed nor removed nor uploaded again. A mistake in one of
  these files stays, and only a new version answers it.
- **Frozen from that release on:** the plugin ids, the settings and their defaults, the task names, the place of the API
  dump, the release-tag property's name, the coordinates and the catalog's alias names. A change to any of them is a
  major release ([`plan.md`](plan.md#52-the-settings-surface-frozen) section 5.2).
- **Against the last snapshot build** the files differ in the version, in their names and wherever they hold it; in one
  setting's name, `repository.sourceRef` for `repository.defaultBranch`; in the KDoc and the comments of `build-base`
  and `build-publishing`, which their sources jars and the API reference carry; and in the look of the javadoc
  jars that have pages, with the redrawn logo of [#59][i59] and the corrected header (section 2). No plugin behaves
  otherwise.
- **Not published:** `build-logic`, `test-harness`, `acceptance-tests` and `markers-core-commoncheck`.
- **On GitHub**, the release gives the tags `1.0.0` and `markers-core-1.0.0`, each with a GitHub release that opens with
  the first section of that line's CHANGELOG ([`plan.md`](plan.md#55-the-changelogs-the-tags-and-the-release-notes)
  section 5.5). They are out as soon as the release build has succeeded, before Maven Central serves the files
  ([`plan.md`](plan.md#when-it-is-done) section 5.7).

## 2. Blast radius in this repository

- **New:**
  - in `test-harness`: `KotlinSnippet`, a reader of the Kotlin blocks of a Markdown document with a loose count of its
    Kotlin fences, and `KotlinSnippetDeterministicTest`;
  - in `acceptance-tests`: `ReadmeSnippetsEndToEndTest` and its support class `ReadmeLibrary`;
  - in `markers-core`'s tests: `MarkersFilesEndToEndTest`, which holds the eleven files of `markers-core` and
    `markers-core-jvm`;
  - in `build-logic`'s tests: `ReleaseDocumentsGatingTest`.
- **Changed in `build-publishing/`:** the setting's name, in `RepositorySettings`, its default in
  `BuildPublishingPlugin`, its one use in `ApiDocs`, a parameter's name in `GitHubRepository`, three tests and one line
  of the API dump; and KDoc and comments of the settings, the plugin and those two files.
- **Changed in `build-base/`:** a comment of `StaticAnalysisSettings` and of `TestSetsSettings`.
- **Changed in `test-harness/`:** `PluginSource.Published` has `initScript()`, tested in
  `PluginSourceDeterministicTest`, which puts its file repositories in front of the repositories a build names itself.
  `repositoryStatements()` gives what it gave.
- **Changed in `acceptance-tests/`:** the script makes the root `README.md` an input of `e2eTest`;
  `AcceptanceModuleGatingTest` holds that; `FrameworkVersionsEndToEndTest` makes its newer `build-base` from any
  version, with a letter or without one.
- **Changed in `build-logic/`:** the script makes the README and the two changelogs inputs of the tasks that run the
  gating tests; `RootBuildFilesGatingTest` no longer pins both lines to `1.0.0-SNAPSHOT`, takes the letter a version may
  end in, holds the release's waiting time and checks that the Maven publish plugin on the classpath knows the
  property's name; `BrandingGatingTest` holds the two corrections of the dark headers;
  `ProjectSiteAccessibilityNonFunctionalTest` holds the underline of the links in the hero's lede; the comments of the
  publication convention name the property and say that nothing is uploaded where a task fails. No convention changes
  what it does.
- **Changed at the root:** `gradle.properties` holds both lines at `1.0.0` and `SONATYPE_CLOSE_TIMEOUT_SECONDS=3600`.
  Its comment on the retries is reworded, and the one on the configuration cache is gone.
- **Changed documents:** `README.md` (the section "Applying the framework", the status, the setting's row, and the
  sections that left the account to this unit), `CHANGELOG.md` and `markers-core/CHANGELOG.md` (their first released
  sections, and the link to the versioning rule, which was dead), `CONTRIBUTING.md` (the versioning rules, a section on
  releases, the harness, the acceptance tests and the site), `website/README.md`, and the marks on the older documents
  that [`plan.md`](plan.md#8-documentation-impact) section 8 lists.
- **Changed on the project site:** five elements of the landing page, which no longer state a pre-release status, and
  its stylesheet, which underlines the links of the hero's lede and gives the header's logo a cream outline.
- **Changed in the API reference's theme**, `docs/dokka/styles/dokka-styles.css`: the logo has the same outline, and the
  header's version row has no background of its own. The root reference, which the site serves under `/api/`, has the
  theme, and so have the javadoc jars of `build-base`, `build-publishing` and the two markers publications. The one of
  `build-jvm-library` has no page.
- **Not changed:** the plugins' behaviour, the published catalog's entries, the markers' code, the CI workflows, the
  root script with its Dokka aggregate, and every convention of `build-logic`.
- **What changes for a command:**
  - Every build is at `1.0.0`. A test publication has release file names and no `maven-metadata.xml` in its version
    folders, and it stays unsigned.
  - Publishing a module anywhere but to its `test` repository needs a signing key now, which the Maven publish plugin
    asks for at every version that is no snapshot. `publishToMavenLocal` without one fails, and with one it leaves a
    release version in the machine's local Maven repository, which can shadow the released one in a build that reads it.
  - `./gradlew check` fails when the README's coordinates, a CHANGELOG's newest section or the root's link to the
    markers' section do not agree with `gradle.properties`. A version bump and the documents that name it are one
    change; a branch that has the bump and not yet the documents fails that check until it has both.
  - `./gradlew e2eTest` runs two more classes. `ReadmeSnippetsEndToEndTest` takes about a minute on the work machine,
    and a change to the README runs `acceptance-tests`' set again; `MarkersFilesEndToEndTest` starts no nested build.
    The hosted job of that set took 8 min 41 s before them and has 60 minutes.
  - The three nested-build sets take about half an hour in all on the work machine
    ([`final-implementation.md`](final-implementation.md#verification)), and the README and `CONTRIBUTING.md` say so.
  - Nested builds that share the TestKit home take a republished framework at the unchanged version `1.0.0` as they took
    a new snapshot ([`plan.md`](plan.md#51-the-two-version-lines) section 5.1).
- **What a push of the merge to `main` does:** besides CI, `pages.yml` deploys the landing page without its pre-release
  status, and both the page and the API reference with their corrected headers, before the release is out. The page says
  where the releases are and not which one is out.

## 3. Adoption

- **The setting's old name** has no user: nothing was published, and no library applies the framework.
- **The older documents' tables** that name the old setting keep it, as records of their time; those that hand it to
  this unit are marked ([`plan.md`](plan.md#8-documentation-impact) section 8).
- **The other documents of this repository with Kotlin blocks**, `CONTRIBUTING.md` and the plans, are not built by the
  new test. `CONTRIBUTING.md` has one, on declaring a test set in a module of this repository, and it shows nothing a
  library copies.
- **The organization's libraries** move in their own issues after the release (the parent's
  [section 3](../consequences.md#3-adoption)). The README's account is what each move follows.

## 4. Sibling units

[#3][i3] to [#13][i13] have landed, and this unit's seams with them are pinned to their code as built in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. No unit of [#1][i1] comes after this one. What the
work after it takes from here:

- **The release** ([`plan.md`](plan.md#57-the-release) section 5.7): the merged commit at `1.0.0` for both lines, five
  modules in one invocation, the waiting time, the two sections its notes open with, and what to do at each end of its
  build.
- **Every later version bump:** `ReleaseDocumentsGatingTest`, which names each document that has to move with the
  version.
- **Every later change to the README:** a new Kotlin block is built by the end-to-end class without a change to it. A
  block that is no build script, such as a library's own source, fails it until `ReadmeLibrary` gives such blocks a
  place.
- **Each library that moves:** the account, a frozen surface, and artifacts on Maven Central once the release is served.

## 5. Neighbouring issues

- **[#57][i57]**, open: the framework's own build does not refuse a release of one module beside an upload of another.
  The release names the release task of all five modules in one invocation, and `CONTRIBUTING.md` says so for every
  later one. The guard replaces that sentence when it lands.
- **[#46][i46]**, open: nested builds get HTTP 429 from Maven Central. The new class adds four nested builds. They
  download one thing that no other class of the set does, Kotlin's serialization plugin, which the README's example
  names. A failure on a 429 is that issue's.
- **[#17][i17]**, open: the root of a multi-module library. The README shows the root script such a library writes until
  then: the two plugins with `apply false` and the API reference over the modules. `verifyDocsAggregate`, the toolchain
  resolver and an umbrella's construction stay with that issue, and the README's root script is what a root plugin
  replaces.
- **[#18][i18]**, open: a settings plugin. The README's settings block is what it would shorten.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release. It waits for `1.0.0` on Maven
  Central and can start once the release is served.
- **[#15][i15], [#16][i16], [#19][i19], [#20][i20] and [#21][i21]**, open: the design's other follow-ups. Each that adds
  a plugin, a setting or a way to apply the framework adds its part to the account, and the test builds it.
- **[#22][i22]**, open: the organization's Dokka theme shipped with the framework. It adds its part to the account too,
  and the theme it ships has to carry the two corrections of [#60][i60] and [#61][i61]: the logo's outline, and the
  version row without a background of its own. Without them each library that takes the theme has both faults.
- **[#37][i37]**, open: with isolated projects the JVM library plugin fails in a root project that has a project below
  it. The README's library applies no plugin of the framework in its root.
- **[#39][i39] and [#56][i56]**, open: two branches of the publication convention that no published module reaches. The
  nine publications of the release take neither.
  > **Closed 2026-12-29 (#79 as built):** [#56][i56] ends with the convention's plugin-module branch.
- **[#60][i60] and [#61][i61]**, closed by this change: two faults in the look of the dark headers. The word "SPARTAN"
  of the redrawn logo could not be read on the project site's and the API reference's, and on a narrow screen the
  reference's had a black row with the version. They are corrected before the release because a javadoc jar keeps the
  theme it is published with ([`final-implementation.md`](final-implementation.md#deviations), deviation 11).
- **[SpartanLaboratories/WebTools#124][w124] and [SpartanLaboratories/KotlinBottools#83][k83]**, open: the same word in
  those repositories' copies of the two stylesheets. The copies stay with those repositories, and they lack the
  correction of the version row as well.
- **[#26][i26], [#27][i27], [#29][i29], [#35][i35] and [#38][i38]**, open: none touches what the release publishes or
  what the new tests hold.
- **[SpartanLaboratories/.github#33][g33] and [SpartanLaboratories/.github#35][g35]**, closed: the two rules the release
  rests on, for the CHANGELOG of a second version line and for how far a dependency's new version moves a library's own.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of the landed units' files that concern it. The marks they get are in
[`plan.md`](plan.md#8-documentation-impact) section 8.

| Row | Here |
|---|---|
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): the two version entries | Met: both are `1.0.0` |
| #3, [section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves), and #11, section 7: the organization's rules on versioning build tooling and on a second line's CHANGELOG | Closed by [SpartanLaboratories/.github#35][g35] and [SpartanLaboratories/.github#33][g33], and followed here ([`plan.md`](plan.md#55-the-changelogs-the-tags-and-the-release-notes) section 5.5) |
| #3, known gap ([section 8](../3-repository-build/consequences.md#8-known-gaps)): a release's build can fail and the release still happen | Narrowed: a release waits an hour, and the plan says what to read and do at each end ([`plan.md`](plan.md#57-the-release) section 5.7). The gap stays: a build can still end while Maven Central goes on |
| #3, known gap (section 8): a release takes every upload of its build | Stays, with [#57][i57]. **Closed** by [#57][i57] ([`../3-repository-build/57-own-release-guard/plan.md`](../3-repository-build/57-own-release-guard/plan.md)) |
| #6, [section 7](../6-base-plugin/consequences.md#7-follow-ups-this-unit-leaves): the rule on the root script | Met in the README, in [the root script of a library of several modules](../../../../README.md#the-root-script-of-a-library-of-several-modules) |
| #7, [section 7](../7-jvm-library-plugin/consequences.md#7-follow-ups-this-unit-leaves): four rules in the README's account | Met in the README, in [a module](../../../../README.md#a-module) and in the root script |
| #8, [section 7](../8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves): three rules in the README's account | Met there too |
| #8, section 7: the setting `repository.defaultBranch` and the block `checks`, looked at once more | Met: the first is `repository.sourceRef`, the second stays ([`plan.md`](plan.md#52-the-settings-surface-frozen) section 5.2) |
| #9, [section 7](../9-published-output-checks/consequences.md#7-follow-ups-this-unit-leaves): the names of the checks, their settings and the release-tag property, looked at once more | Met: all stay |
| #9, known gap ([section 8](../9-published-output-checks/consequences.md#8-known-gaps)): no test uploads to Maven Central | Stays: the framework's own release runs none of the checks, so the first upload with them is that of the first library that moves. Since [#79][i79] the framework's releases of its own line run the checks |
| #10, [section 7](../10-published-version-catalog/consequences.md#7-follow-ups-this-unit-leaves): the catalog published at `1.0.0`, and the README's account | The account is met. The publication is the release's |
| #11, [section 7](../11-markers/consequences.md#7-follow-ups-this-unit-leaves): the markers' first release at `1.0.0` | Both changelogs are met. The publication is the release's |
| #12, [section 7](../12-acceptance-tests/consequences.md#7-follow-ups-this-unit-leaves): the test of the README's snippets | Met: `ReadmeSnippetsEndToEndTest` |
| #12, section 7: Maven Central's validation of the framework's own signed files | The release's |
| #12, known gap ([section 8](../12-acceptance-tests/consequences.md#8-known-gaps)): the release branch of `FrameworkFilesFixture` has not run | Met: it runs at `1.0.0` |
| #13, [section 7](../13-project-site/consequences.md#7-follow-ups-this-unit-leaves): the page's pre-release status | Met: the page states none |
| #13, section 7: the organization page's card for this repository | Stays: it is the organization page's work, due once the release is out |
| #13, known gap ([section 8](../13-project-site/consequences.md#8-known-gaps)): the accessibility test holds the basics only | Narrowed: it also holds the underline of the links in the hero's lede. Contrast, focus order and what a screen reader reads stay untested |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The release: the five modules uploaded and validated in one build, then the two tags pushed and the two GitHub releases made ([`plan.md`](plan.md#57-the-release) section 5.7) | The release process, after the landing | `1.0.0` of both lines released, and assumption A11 of the [design](../architecture.md#3-assumptions) settled by Maven Central's validation. **Closed** by the release of 2026-12-24, from `5fc7442`, with the tags `1.0.0` and `markers-core-1.0.0` and their GitHub releases ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2) |
| The publication confirmed: `PUBLISHED` on the Central Portal, and the nine version folders served | The record of the release, which says that it is not confirmed until then | The framework on Maven Central for a library's build. [#23][i23] and the first library's move wait for it. **Closed** by what Maven Central serves: the nine folders, with the 32 files of the plan's list and a signature for each. The deployment's state on the Central Portal was not read ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2) |
| The rows that only the release closes, marked: A11, the published catalog ([#10][i10]) and markers ([#11][i11]), Maven Central's validation ([#12][i12]) | The next change to those documents | Documents that say what the release showed. **Closed** by [#23][i23], which marks each ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#83-marks-on-the-older-documents), section 8.3) |
| Each library's move onto the framework | One issue for each library, KotlinBottools' first | The organization's libraries on one build logic |
| `test-harness` and `acceptance-tests` built by the latest release | [#23][i23] | This repository as the first user of its own release. **Closed** by [#23][i23] ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#5-design), section 5) |
| A guard in place of the rule that one invocation names every module that moves | [#57][i57] | A release that cannot take an upload nobody meant. **Closed** by [#57][i57] ([`../3-repository-build/57-own-release-guard/plan.md`](../3-repository-build/57-own-release-guard/plan.md)) |
| The two corrections of the dark header in the theme the framework is to ship | [#22][i22] | A header that can be read in each library that takes the theme |
| The same two corrections in the copies of WebTools and KotlinBottools | Those repositories: [SpartanLaboratories/WebTools#124][w124] and [SpartanLaboratories/KotlinBottools#83][k83] for the logo's word | Headers that can be read on their sites and in their API references |
| The organization page's card for this repository | The organization page's own repository | The framework found from the organization's page |

## 8. Known gaps

What the build leaves open. What the design leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **What only the release shows.** Open until then: that the signing key and the credentials are set where it runs, that
  the credentials may publish to the namespace, that Maven Central can fetch the public key, and that its validation
  accepts the plugin markers and the catalog. Each fails before anything is published.
  > **Settled 2026-12-25 ([#23][i23] as built):** the release of 2026-12-24 showed all of it: its files are signed, and
  > Maven Central validated them and serves them
  > ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section
  > 8.2).
- **A publication that fails after its validation is not reported.** The release build ends at the validation, so the
  tags and the GitHub releases are out by then, and only the look at the Portal and the version folders finds it. What
  to do is in [`plan.md`](plan.md#what-each-end-means), section 5.7.
- **The look of the headers is not tested.** `BrandingGatingTest` holds that the two corrections stand in the
  stylesheets, and no test renders a page. The ones in the API reference's are written for class names of Dokka's own
  stylesheet: where a later Dokka renames them, they do nothing, both faults are back and no test fails.
- **The outline costs the logo's small word some contrast.** The bronze "LABORATORIES" has a contrast of 1.4 to 2.4, and
  of at least 2.5 without the outline, as measured in SpartanGraphics with the same logo and rules ([#60][i60]). It can
  still be read at 56 pixels.
- **A library can turn off the API reference's failure on a warning.** The publishing plugin sets Dokka's
  `failOnWarning` as a default, which a value in the library's own script replaces, as for every other value of Dokka
  ([`../8-publishing-plugin/plan.md`](../8-publishing-plugin/plan.md#59-what-dokka-is-told), section 5.9). R-104 (Dokka
  and project sites) asks for it in every module, and nothing reports a library that has turned it off.
- **The README's prose is not tested.** The end-to-end class builds its Kotlin blocks. A sentence, a table or a shell
  command that goes wrong fails nothing.
- **A README block that names no file is built as a module's script.** The test proves that Gradle compiles and runs it,
  and not that it does what the text around it says; the tests of each plugin do.
- **The Gradle version the README names is tested on one release.** The tests run on Gradle 9.7.1 alone. That later
  releases of Gradle 9 work is expected and not shown.

## 9. The plan's assumptions

The assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and what is known of each.

| Assumption | Outcome |
|---|---|
| 1: Maven Central's validation accepts the plugin markers and the catalog (A11) | Open until the release build ends: one that succeeds has had them validated. Proved as far as a file repository and a signed rehearsal prove it. **Settled** by the release of 2026-12-24: the validation accepted them ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#82-what-maven-central-serves-for-100), section 8.2) |
| 2: the signing key and the credentials are set where the release runs, and the public key is on a key server | Open until the release, which checks them before the upload. **Settled** by the same release, whose files are served with their signatures |
| 3: the validation ends within an hour | Open until the release build ends. **Settled** by the same release: its GitHub releases, which follow the end of its build, were made within 12 minutes of the landing |
| 4: the end-to-end class passes on the hosted Linux runners | Open until the pull request's first run |
| 5: later releases of Gradle 9 work with the carried Kotlin plugin | Open. No test runs on another Gradle |
| 6: a republished framework at an unchanged version reaches later nested builds | Holds in a trial on 2026-12-23 ([`plan.md`](plan.md#51-the-two-version-lines) section 5.1) |

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i16]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/16
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i22]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i26]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/26
[i27]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/27
[i29]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/29
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[i38]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i59]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/pull/59
[i60]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/60
[i61]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/61
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[g33]: https://github.com/SpartanLaboratories/.github/issues/33
[g35]: https://github.com/SpartanLaboratories/.github/issues/35
[k83]: https://github.com/SpartanLaboratories/KotlinBottools/issues/83
[w124]: https://github.com/SpartanLaboratories/WebTools/issues/124
