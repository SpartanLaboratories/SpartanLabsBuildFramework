# Plan: the project site

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#13][i13], "The project site", a sub-issue of [#1][i1]
  ("jvm build framework").
- **Architecture:** [`../architecture.md`](../architecture.md), unit 11, slug `project-site` (section 11, row 11; the
  design in [section 6.11](../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml);
  the follow-ups F3 and F9 of [section 4](../architecture.md#4-non-goals); the layout of
  [section 5](../architecture.md#5-the-repositorys-layout); "Repository settings outside the tree" in
  [section 12](../architecture.md#12-risks-at-the-systems-level)). What the later units take from this one is in
  [`../consequences.md`](../consequences.md#6-sibling-units), section 6.
- **Branch:** `feat/issue-13-project-site`, cut from `main` at the merge of pull request #52. This plan document is
  committed with the work it describes.
- **What this plans:** the project site: `website/` (the landing page, a not-found page, the crawler files, the three
  assets and a maintainers' README), `.github/workflows/pages.yml` that publishes it on GitHub Pages with the
  aggregated API reference at `/api/`, the site's checks (a gating test of the workflow, a gating test of the pages'
  links, a nonfunctional test of their accessibility, an integration test that runs the workflow's assembly script,
  input-to-output tables of the helpers those tests share, and the nonfunctional and integration test sets of
  `build-logic` they need), the README, CHANGELOG and CONTRIBUTING text, and the Pages source named as a repository
  setting to apply by hand.
- **Status:** planning only. **Target version:** none moves; both version lines stay at `1.0.0-SNAPSHOT` (`docs:`, `ci:`
  and `build:` changes move no version).

## 1. Requirements

1. **The landing page** (`website/index.html`) is the organization's project-site page in this repository's terms:
   - the README's purpose line, and a pre-release status: nothing is published yet, the page has no install
     instructions, and it shows no version number anywhere, so a version bump leaves nothing on it stale;
   - the CI badge of `ci.yml`;
   - a table of the five published modules, each with its plugin id or coordinates marked as planned and what it holds:
     `build-base` (`io.github.spartanlaboratories.build.base`), `build-jvm-library`
     (`io.github.spartanlaboratories.build.jvm-library`), `build-publishing`
     (`io.github.spartanlaboratories.build.publishing`), `build-catalog`
     (`io.github.spartanlaboratories:build-catalog`) and `markers-core`
     (`io.github.spartanlaboratories:markers-core`, on its own version line), what each holds taken from the README's
     sections of the same names;
   - an API-reference link only for `build-base`, `build-publishing` and `markers-core`, the three that render pages;
   - links to `api/` (the aggregate's index), the repository and its README;
   - a footer like the API reference's (`&copy; 2026 Spartan Laboratories`) with a link to the Apache 2.0 licence.

   The page claims no release that does not exist.
2. **The site's file set** is the template the organization's three other project sites share: `index.html`,
   `404.html`, `robots.txt` and `sitemap.xml` with this site's address
   (`https://spartanlaboratories.github.io/SpartanLabsBuildFramework/`; the not-found page uses absolute
   `/SpartanLabsBuildFramework/...` paths), `assets/styles.css`, `assets/site.js` and `assets/favicon.svg`, and an
   unpublished `website/README.md` of maintainer notes. The logo is not committed under `website/`: the workflow
   copies `docs/brand/` to `assets/brand/` at publish time and leaves `website/README.md` out of the site.
3. **The workflow** `.github/workflows/pages.yml` runs on a push to `main` and on demand; holds `contents: read` for
   the workflow and `pages: write` and `id-token: write` on the deploy job alone; never cancels a deployment; builds
   the aggregated API reference and assembles the site in one job; fails when `build/dokka/html/index.html` is
   missing, and when a module of the aggregate whose API dump lists a declaration has no pages in it; ships
   `.nojekyll`; deploys in a second job. Every action is pinned to a release commit with its release on
   the same line. Its header comment names the Pages source as a repository setting set outside the tree, with the
   command.
4. **The site's checks**, six:
   1. the workflow's own checks of the aggregated Dokka output: its index page, and the pages of each module of the
      aggregate whose API dump lists a declaration;
   2. a gating test of `pages.yml` in `build-logic`, which holds the assembly script line for line;
   3. a gating test of the pages' links in `build-logic`;
   4. a nonfunctional test of the pages' accessibility basics in `build-logic`, whose home is a new `nonfunctionalTest`
      task of `build-logic` that the root `nonfunctionalTest` reaches, so CI's `Nested builds (nonfunctionalTest)` job
      runs it with no change to `ci.yml`;
   5. an integration test in `build-logic` that runs the assembly script with bash, as the build job runs it, on copies
      of the repository's inputs and a stand-in for the rendered reference, whose home is a new `integrationTest` task of
      `build-logic` that the root `integrationTest` reaches, so CI's `Nested builds (integrationTest)` job runs it with
      no change to `ci.yml`. Its tests run on Linux, the system of the workflow's runner, and are reported as skipped on
      any other;
   6. a deterministic test of the pure helpers those tests share, each as a table of inputs and outputs.
5. **The Pages source** is a repository setting, set by hand outside the tree and never by this change. It is named,
   with its command, in the workflow's header comment, in `CONTRIBUTING.md` and in the README's site part, together
   with what happens until it is set.
6. **Prose.** The README has the site's part; the root `CHANGELOG.md` has one entry under `## [Unreleased]`,
   `### Added`; `CONTRIBUTING.md` names the Pages source and its command and accounts for `build-logic`'s new
   `integrationTest` and `nonfunctionalTest`. `markers-core/CHANGELOG.md` is unchanged; both version lines stay at
   `1.0.0-SNAPSHOT`.
7. **One documentation correction rides with the change:** in
   [`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions), section 9,
   "Assumption 13 is a false:" reads "Assumption 13 is false:". That word, and nothing else in that file.
8. **Unchanged:** `ci.yml`, the root Dokka aggregate and its theme, `docs/brand/`, `docs/dokka/styles/`,
   `gradle.properties`.

### How the acceptance criteria of the issue are met

| # | Criterion | Met by |
|---|---|---|
| 1 | `website/` holds the landing page; `pages.yml` publishes it with the API reference at `/api/`, the deploy permissions on the deploy job only | [5.1](#51-the-landing-page), [5.2](#52-the-pages-workflow), [5.3](#53-the-api-reference-at-api), [6.1](#61-website), [6.2](#62-githubworkflowspagesyml); the workflow test of [9.1](#91-the-tests) |
| 2 | The site's checks pass, among them the check that the aggregated Dokka output exists | [5.4](#54-the-sites-checks); the assembly script held line for line ([6.4](#64-the-pages-workflow-test)), the integration test that runs it and its two failures ([6.10](#610-the-assembly-test)), and the local run of the same cases on the real render in a scratch copy ([9.2](#92-runs-r-1025)) |
| 3 | The Pages source is named as a repository setting to apply, set outside the tree | [5.6](#56-the-pages-source); the header of [6.2](#62-githubworkflowspagesyml); [5.5](#55-the-readme-changelog-and-contributing-text) |
| 4 | The repository builds with its tests green; both version lines stay at `1.0.0-SNAPSHOT` | stage `verification` in [13](#13-sequencing-and-follow-ups); the root-files test of the two lines, which runs in it |
| 5 | The README has this unit's part; the CHANGELOG has its entry under `## [Unreleased]` | [5.5](#55-the-readme-changelog-and-contributing-text), [6.9](#69-prose) |

## 2. Current state

**Baseline.** `main` at the merge of pull request #52, with this unit's folder untracked beside it. There is no
`website/` folder and no `pages.yml`; `.github/workflows/ci.yml` is the only workflow.

### 2.1 The code today

| Place | Today | What this unit does there |
|---|---|---|
| `build.gradle.kts:1-3`, `:14-20`, `:24-33` | The header comment; the aggregate's four members (`:build-base`, `:build-jvm-library`, `:build-publishing`, `:markers-core`); the aggregate's name, `failOnWarning` (`:28`), theme (`:30-31`) and footer `&copy; 2026 Spartan Laboratories` (`:32`). | Consumed unchanged. Only the header comment is reworded (6.5). |
| `build.gradle.kts:37-53`, `:55-56` | The region that registers `integrationTest`, `e2eTest` and `nonfunctionalTest` in one loop whose text `RootBuildFilesGatingTest` reads (`:42-52`); the root `check` that depends on build-logic's `:check`. | Two blocks after the loop: the root `integrationTest` and `nonfunctionalTest` depend on build-logic's tasks of those names. The loop is not touched. |
| `build-logic/build.gradle.kts:124-129`, `:131-133` | The region comment ("build-logic starts no nested build, so it has no integration, e2e or nonfunctional task"); `repositoryDir`. | Reworded: it has no e2e task, and an integration and a nonfunctional one. |
| `build-logic/build.gradle.kts:135-155` | `readsRepositoryFiles()` sets `buildframework.repository.dir` and declares the repository files the gating tests read as inputs; `.github/workflows` is among them (`:153`), `website/` is not. | `website/` and the four modules' API dumps join the inputs. |
| `build-logic/build.gradle.kts:165-192`, `:194-204` | `registerBuildLogicTestSetTask`; `gatingTest`, `componentTest`, `deterministicTest`; `test`, on `check`, selecting those three. | A fourth and a fifth registration, `integration` and `nonfunctional`, each with the repository files; `test` is unchanged and selects neither. |
| `build-logic/build.gradle.kts:206-` | Every `Test` task filters its environment (`tasks.withType<Test>().configureEach`). | A new task gets it with no edit. |
| `ConventionIdsGatingTest.kt:72-86` | Asserts the set folders under `testing` are exactly `component`, `deterministic`, `gating`, and that `test` selects each. | Changed: two more folders, `integration` and `nonfunctional`, each with a task and neither selected. |
| `RootBuildFilesGatingTest.kt:171-192` | The tests of the root `check` and of the root loop. | Two more tests after them. |
| `RepositoryFiles.kt:8-30` | `repositoryRoot` and `readRepositoryFile`; the KDoc and the message name `gatingTest` and `test` as the tasks that set the property. | The KDoc and the message name `integrationTest` and `nonfunctionalTest` too. |
| `WorkflowsGatingTest.kt:167-184` | The pin test and the `setup-gradle` test read every workflow file. | Unchanged: they check `pages.yml`'s actions from the day it exists. |
| `ci.yml:34-46`, `:62-` | The three pins, `persist-credentials: false`, the JDK step, and the matrix job `Nested builds (${{ matrix.set }})` whose command is `./gradlew ${{ matrix.set }} --continue --stacktrace`, on `ubuntu-latest`. | Unchanged. The `integrationTest` and `nonfunctionalTest` legs of the matrix run `build-logic`'s new sets through the root dependencies. |
| `README.md:6-9`, `:370-386`, `:388-416` | Status; Building (the API reference rendered into `build/dokka/html`, pages for three modules); Testing; Continuous integration. | The site's part; two sentences ([6.9](#69-prose)). |
| `CONTRIBUTING.md:20-69`, `:71-95`, `:232-247` | The commands table and its paragraph on the root's three tasks; Continuous integration (names the ruleset as a setting set by hand, and the pins' form); the `build-logic` section; commit scopes; versioning. | Rows, a bullet, a section ([6.9](#69-prose)). |
| `CHANGELOG.md:9-91` | `## [Unreleased]` with `### Added` and `### Fixed`. | One entry under `### Added`. |

**The aggregate as a local run renders it** (built 2026-12-22 into `build/dokka/html`, which `.gitignore` ignores): an
`index.html` that links `build-base/index.html`, `build-publishing/index.html` and `markers-core/index.html` alone; those
three folders with their pages; an **empty** `build-jvm-library/` folder; and the shared `images/`, `scripts/`, `styles/`
and `ui-kit/` folders, `navigation.html` and `package-list`. No file name starts with an underscore. The API dumps agree:
`build-jvm-library/api/build-jvm-library.api` is empty (0 bytes), and `build-base/api/build-base.api` (1380 bytes),
`build-publishing/api/build-publishing.api` (3163 bytes) and `markers-core/api/markers-core.api` (131 bytes) list public
declarations. `build-catalog` is not in the aggregate.

`.gitignore` has no `_site/`: the workflow's assembly writes `_site/` in the working directory, so the local runs of
this plan do it in a scratch copy ([9.2](#92-runs-r-1025)).

### 2.2 What the landed units hand this one

- **`repository-build` ([#3][i3]):** the aggregate at the root's `build/dokka/html` with its theme and footer, and the
  branding files `docs/brand/spartan-laboratories-logo.png` and `docs/dokka/styles/dokka-styles.css`
  (`BrandingGatingTest` checks them). Pinned in [`../3-repository-build/consequences.md`](../3-repository-build/consequences.md#4-sibling-units),
  section 4.
- **`ci` ([#5][i5]):** "the actions of `pages.yml` are under the pin test from the day it exists, and the workflow
  states its own permissions" ([`../5-ci/consequences.md`](../5-ci/consequences.md#4-sibling-units), section 4); the
  required job names and `ci.yml` stay as they are; the root set tasks are #5's.
- **`base-plugin` ([#6][i6]):** `:build-base`, the first aggregate member whose pages the site serves.
- **`jvm-library-plugin` ([#7][i7]), `publishing-plugin` ([#8][i8]), `publication-checks` ([#9][i9]),
  `version-catalog` ([#10][i10]), `markers` ([#11][i11]), `acceptance` ([#12][i12]):** what the page says of each module
  comes from their README sections; [#12][i12]'s `consequences.md` takes the one-word correction.
- **The organization's project sites.** KotlinBottools' and WebTools' sites, both on `spartanlaboratories.github.io`,
  share one file set whose assets differ only in the project's name on their first line. MyGameTools' site, a Spartan
  Gaming repository on `spartanlabsgaming.github.io`, has the same structure with that organization's palette, favicon
  and theme key (`gametools-theme`). Each site keeps its own copy. KotlinBottools' is the newest: its `404.html` has a
  real `<h1>`, where WebTools' has a `<p>`. Its `pages.yml` ran successfully on 2026-12-22, with the deploy permissions
  on the deploy job only.

### 2.3 Outside-world facts this unit rests on

Read on 2026-12-22, each from its source:

| Fact | Source |
|---|---|
| `actions/upload-pages-artifact` v5.0.1 (released 2026-12-17, the newest) is commit `184611a949513b20f61dfa428290541c8711cfdf`. Its `action.yml` declares the input `include-hidden-files`, default `"false"`: "Include hidden files and directories (those starting with a dot) in the artifact. Excludes .git and .github regardless." Without it the `tar` of the artifact excludes `.[^/]*`, so `.nojekyll` is dropped. | `gh api repos/actions/upload-pages-artifact/commits/v5.0.1 --jq .sha`; `gh api "repos/actions/upload-pages-artifact/contents/action.yml?ref=184611a949513b20f61dfa428290541c8711cfdf"` |
| `actions/deploy-pages` v5.0.1 (the newest, released 2026-09-01) is commit `368f82528645a54fb793d4d04e342629a3f51346`; it runs on `node24`. When creating the deployment answers 404 it reports "Failed to create deployment (status: 404) with build version … Ensure GitHub Pages has been enabled: <server>/<owner>/<repository>/settings/pages". | `gh api repos/actions/deploy-pages/commits/v5.0.1 --jq .sha`; `src/internal/deployment.js` and `action.yml` of that commit |
| The three actions `ci.yml` pins: `actions/checkout` v7.0.1 `3d3c42e5aac5ba805825da76410c181273ba90b1`, `actions/setup-java` v6.3.0 `d1374f8ac74474200d16ef8ecee22c7ae7a51880`, `gradle/actions/setup-gradle` v5.0.2 `0723195856401067f7a2779048b490ace7a47d7c`. `setup-gradle` stays on its v5 line. | `ci.yml:34`, `:38`, `:42`; [`../5-ci/plan.md`](../5-ci/plan.md#51-the-workflow) section 5.1 |
| GitHub Pages is not enabled on the repository: `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework/pages` answers 404 and `has_pages` is `false`. The repository is public, its default branch is `main`, it has no environments, and a ruleset `main` is active. | `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework`, `…/environments`, `…/rulesets` |
| The model workflow, KotlinBottools' `pages.yml`, keeps the deploy scopes on the deploy job, the concurrency group `pages` with `cancel-in-progress: false`, and `include-hidden-files: true`; WebTools' `pages.yml` comments `.nojekyll` and the missing-output failure. | `SpartanLaboratories/KotlinBottools` `.github/workflows/pages.yml`; `SpartanLaboratories/WebTools` `.github/workflows/pages.yml` |
| A task that uses an output of a task in another build of the composite, with no dependency declared between them, is reported from Gradle 9.8.0 on as a deprecation, "Producing a file in one build and consuming it in another build without declaring an explicit dependency", which becomes an error in Gradle 10. Gradle 9.7.1, the wrapper's version, has no such check. | `subprojects/core/src/main/java/org/gradle/execution/plan/MissingTaskDependencyDetector.java` of `gradle/gradle` at the tags `v9.7.1` and `v9.8.0`; <https://docs.gradle.org/current/userguide/validation_problems.html#implicit_dependency> |
| On a Linux runner, a `run` step that names no `shell` runs its script as a file with `bash -e <file>` (with `sh -e` where there is no bash), the argument form of `sh`. `pages.yml` names no shell, and its assembly script sets `-euo pipefail` itself. | `src/Runner.Worker/Handlers/ScriptHandler.cs` (the branch for an empty `shell`) and `ScriptHandlerHelpers.cs:15-20` of `actions/runner`, read on its default branch, whose latest release is v2.339.1 |
| A test that JUnit skips, such as a method that `@EnabledOnOs` disables, is counted among a test task's tests: Gradle 9.7.1 fails a task whose filter sets `failOnNoMatchingTests` ("No tests found for given includes") only when the task ran no test at all, skipped ones counted. | `AbstractTestTask` and `TestCountLogger` of `gradle/gradle` at the tag `v9.7.1` |
| The JDK has carried no JavaScript engine since JDK 15, which removed Nashorn. `build-logic`'s test classpath holds JUnit 5 and `kotlin-test` alone, and the repository has no JavaScript tooling. | <https://openjdk.org/jeps/372>; `build-logic/build.gradle.kts:37-40` |

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| S1 | A module renders pages in the aggregate exactly when its API dump lists a public declaration. Every aggregate member applies explicit API mode and the binary-compatibility validator, so a module with an empty dump has nothing public to document (`build-jvm-library`). The link tests derive "renders pages" from the root script's `dokka(project(...))` members and a non-blank dump, and the assembly step checks the same relation on the real render at every deployment. | A module with public API whose pages do not render fails the assembly with `::error::`, so that deployment stops and the site stays as it was; the page is edited, and the tests' relation is replaced by a literal list. A module with an empty dump that renders pages is a link the page does not carry, which no test notices. |
| S2 | GitHub Pages serves the root `404.html` of a project site for an unknown path under it, as it does for the organization's other three sites. It can be seen only on the live site. | The page is unused and harmless; nothing else depends on it. |
| S3 | The first deploy after the Pages source is set succeeds: the `github-pages` environment, which GitHub creates on the first deploy, allows the default branch, as it does for the organization's other sites. | The deploy job fails with the environment's own message; the environment's branch rule is a repository setting and is corrected there. |
| S4 | `deploy-pages` v5.0.1 answers a repository whose Pages source is unset with the message quoted in [2.3](#23-outside-world-facts-this-unit-rests-on), read from its source at that commit and not observed. | The words quoted in the README and CONTRIBUTING move to the message the first run shows; the behaviour they describe (the deploy job fails, nothing is published) does not change. |
| S5 | The README's sections "The base plugin", "The JVM library plugin", "The publishing plugin", "The version catalog" and "The markers" keep saying what each module holds until the first release replaces them. | A page row says what a README section no longer says; the row is edited with the section. |
| S6 | An `inputs.files(...)` entry that names a file that does not exist is tolerated by Gradle (it counts as absent). `test-harness`'s nested samples copy `build-logic/build.gradle.kts` into a workspace with no `website/` and no API dumps, where the new entries name nothing. | The nested-build tests of `test-harness` that copy the script fail in stage `verification`; the entries move into a guard. |

## 4. Non-goals

- **Applying the Pages source**, or any other repository setting, and any `gh api -X POST`. The change names the
  setting; the repository's owner sets it ([5.6](#56-the-pages-source)).
- **`ci.yml`, the root Dokka aggregate and its theme, `docs/brand/`, `docs/dokka/styles/`, `gradle.properties`.** F3
  (the root block of a multi-module library) and F9 (the organization's theme shipped with the framework) stay as the
  architecture has them: the theme files stay at R-104's paths and nothing here moves them.
- **A release workflow, install instructions, a version number on the page.** The page is the pre-release page; the
  first release replaces its status ([12](#12-interfaces-with-sibling-units)).
- **A page per module, a documentation section, a search, analytics, a custom domain.** The site is the landing page
  and the aggregated API reference.
- **A trimmed template.** `site.js` keeps the tabs, copy buttons and highlighter the page does not use, and
  `styles.css` their styles, so the organization's sites stay byte-comparable. The highlighter and its `escapeHtml`
  run only on `pre code[data-lang]` blocks, and the tabs and copy buttons only on `[data-tabs]` and `[data-copy]`
  elements, none of which these pages have, so no test runs them.
- **A test that runs `site.js`.** The script is the template's, its first line aside, and runs as it is on WebTools'
  and KotlinBottools' sites. A test of its menu and theme toggles needs a JavaScript engine and a DOM, which neither
  the JDK nor `build-logic`'s test classpath has, and the repository has no JavaScript tooling
  ([2.3](#23-outside-world-facts-this-unit-rests-on)): a test dependency of its own, for a copied script this change
  does not edit. The toggles are checked by hand ([9.3](#93-what-cannot-be-automated)).
- **The organization page's card** for this repository: due at the first release ([13](#13-sequencing-and-follow-ups)).
- **A change to the state boards** under `docs/dashboards/`, which are brought to the build when the work is recorded as
  built.

## 5. Design

```mermaid
flowchart LR
    subgraph Tree["In the tree"]
        W["website/ (hand-written)"]
        B["docs/brand/ (the logo)"]
        G["./gradlew dokkaGeneratePublicationHtml"]
    end
    G --> D["build/dokka/html (aggregate)"]
    subgraph Build["pages.yml: build job (contents: read)"]
        A["Assemble _site"]
    end
    W --> A
    B -->|"assets/brand/"| A
    D -->|"api/ (fails if index.html or a module's pages are missing)"| A
    A --> U["upload-pages-artifact<br/>(include-hidden-files: true)"]
    subgraph Deploy["pages.yml: deploy job (pages: write, id-token: write)"]
        P["deploy-pages"]
    end
    U --> P --> S["https://spartanlaboratories.github.io/SpartanLabsBuildFramework/"]
    R["Pages source = GitHub Actions<br/>(a repository setting, set by hand)"] -.->|"until set: deploy fails, nothing published"| P
```

### 5.1 The landing page

[`website/index.html`](#61-website) is hand-written HTML on the shared template, with the pages' own text.

- **Head.** A title and a description that state the purpose and the pre-release state ("It is pre-release: nothing is
  published yet."), a canonical link and `og:` tags with the site's address, the favicon and the stylesheet. No version
  number.
- **Header.** The logo (`assets/brand/spartan-laboratories-logo.png`, decorative, `alt=""`) and the repository's name; a
  navigation toggle button and a navigation with the links `#modules`, `api/` and the repository, and the theme toggle
  button. A skip link leads to `#main`.
- **Hero** (`<h1>`). The README's purpose line, reworded so that it claims no release: the organization's build logic for
  JVM libraries (convention plugins, a version catalog and the organization's markers), "built in this repository to be
  published to Maven Central under `io.github.spartanlaboratories`"; then "It is pre-release: nothing is published yet,
  so this page has no install instructions." Three actions: the modules, the API reference, the README.
- **Build status strip.** The CI badge of `ci.yml`, linked to the workflow's runs.
- **Modules** (`#modules`). A table of the five modules with the columns Module, Planned plugin id or coordinates, What
  it holds and API. The text of each row is a sentence of the README's section of that name. The API cell links
  `api/<module>/` for `build-base`, `build-publishing` and `markers-core`, and holds a dash for `build-jvm-library` (no
  public API, so its folder in the aggregate is empty) and `build-catalog` (no code, and not in the aggregate); a line
  of fine print says so.
- **API reference** (`#api`). A paragraph and a button to `api/`.
- **Footer.** `&copy; 2026 Spartan Laboratories`, "Licensed under Apache 2.0" linking
  `https://www.apache.org/licenses/LICENSE-2.0.txt`, and links to the repository, the README and the API reference.

**The elements that carry the pre-release status**, which the first release replaces and which nothing else on the page
repeats (a grep for `pre-release`, `planned` and `published yet` over `website/` finds exactly these, and the maintainers'
README, which names them):

1. the `<meta name="description">` and `<meta property="og:description">` in the head: the sentence "It is pre-release:
   nothing is published yet.";
2. the hero's `<p class="eyebrow">`: its last word, "pre-release";
3. the hero's `<p class="lede">`: the sentences "It is pre-release: nothing is published yet, so this page has no install
   instructions." and the purpose line's "to be published";
4. the `<p class="section-lede">` of `#modules`: "These are the planned plugin ids and coordinates; none is published
   yet.";
5. the table's column header "Planned plugin id or coordinates".

The page carries no version number: [5.4](#54-the-sites-checks) holds that as a test, so the first release changes the
five elements above and nothing about a version.

### 5.2 The Pages workflow

[`pages.yml`](#62-githubworkflowspagesyml) is the whole workflow, in R-104's shape. Two jobs:

| Job id | Name | Permissions | Limit | Does |
|---|---|---|---|---|
| `build` | `Build site` | the workflow's `contents: read` | 30 minutes | checks out (no credentials kept), installs the toolchain's JDK 21, sets up Gradle, renders the aggregate, assembles `_site/`, uploads it |
| `deploy` | `Deploy to GitHub Pages` | `pages: write`, `id-token: write` (its own block) | 15 minutes | `needs: build`; environment `github-pages` with the page's URL; `actions/deploy-pages` |

- **Triggers.** A push to `main` and `workflow_dispatch`. A run on demand deploys once the Pages source is set, and
  repeats a deployment that failed, with no new commit. `main` is changed by merge only (the ruleset), so the site is
  rebuilt after every merge. No path filter: a change to the Kotlin sources changes the API reference too.
- **Permissions.** `contents: read` at the top. The job that runs Gradle holds no deploy token: `pages: write` and
  `id-token: write` are on the deploy job alone. The checkout sets `persist-credentials: false`, so no later step of the
  build job holds the token. The deploy job runs no Gradle and no checkout.
- **Concurrency.** The group `pages`, `cancel-in-progress: false`: a deployment is never cancelled by a later one, so a
  cancelled run cannot leave the site out of date.
- **The JDK.** `actions/setup-java` installs a Temurin 21, the toolchain's JDK (`RepositoryBuild.JDK_TOOLCHAIN`), for the
  reason `ci.yml` gives: the build downloads no toolchain and the image's default JDK is not a 21.
- **The command.** `./gradlew dokkaGeneratePublicationHtml --stacktrace`, the task `RepositoryBuild.DOKKA_PUBLICATION_TASK`
  names; the same command as the `API docs (Dokka)` job.
- **The assembly** (one step, `set -euo pipefail`), in this order: empty `_site/`; copy `website/.` to it; remove
  `_site/README.md`; copy `docs/brand/.` to `_site/assets/brand/`; fail with `::error::` and exit 1 when
  `build/dokka/html/index.html` is missing (the one path, no fallback search); fail the same way, naming the module,
  when a module of the root aggregate whose API dump lists a declaration has no `build/dokka/html/<module>/index.html`,
  the page the landing page links (the modules are the root script's `dokka(project(":<module>"))` entries, as the
  link test reads them, and a dump of white space alone lists nothing); copy `build/dokka/html` to `_site/api`; add
  `_site/.nojekyll`. The step fails before anything is uploaded, so a moved or empty Dokka output, or one whose module
  pages are not where the landing page links them, can never publish a site with no API reference or with dead API
  links. The second check is assumption S1, held on the real render at every deployment.
- **`.nojekyll`.** R-104 requires it because Dokka writes names that start with an underscore; no Jekyll runs on a
  workflow deployment and today's output has no such name, so it is a safeguard. `upload-pages-artifact` drops every
  dotfile unless `include-hidden-files: true`, so the step sets it.
- **The pins.** Five actions, each at the commit of a release with the release in a comment on the same line (the form
  `WorkflowsGatingTest` reads): the three of `ci.yml`, and the two Pages actions, both at their newest release. Dependabot
  rewrites a comment only on the pin's own line.
- **Reaching the repository setting.** The header comment names the Pages source and its command ([5.6](#56-the-pages-source)).

### 5.3 The API reference at `/api/`

The site serves the root aggregate, unchanged, at `/api/`. `build/dokka/html` is copied whole to `_site/api`, so:

| URL | What it is |
|---|---|
| `/api/` | the aggregate's `index.html`, which lists the three modules with pages |
| `/api/build-base/`, `/api/build-publishing/`, `/api/markers-core/` | each module's own pages (`index.html`, its packages) |
| `/api/build-jvm-library/` | an empty folder in the artifact, so a 404 on the live site: nothing links it |
| `/api/images/…`, `/api/styles/…`, `/api/scripts/…`, `/api/ui-kit/…` | the aggregate's shared assets, themed by `docs/dokka/styles/dokka-styles.css` and the logo |

The page links only `api/` and the three module folders; deeper links belong to Dokka's own navigation. The addresses `/`
and `/api/` are the site's public surface: other sites link them (R-132), so a later move of the reference is a break
for those links ([10](#10-risks-and-edge-cases)). The reference stays the root project's: this unit renders nothing
itself and edits no Dokka configuration.

### 5.4 The site's checks

The site has six checks. The first is the workflow's own; the other five are tests of `build-logic`, none of which starts
a build. Four read the repository's files through `readRepositoryFile`, and the integration test also runs the
workflow's assembly script; the deterministic test reads nothing.

| Check | Where it runs | What it holds |
|---|---|---|
| The aggregated output and the modules' pages exist | the build job's assembly step | `build/dokka/html/index.html`, and `build/dokka/html/<module>/index.html` for each module of the aggregate whose API dump lists a declaration; otherwise `::error::` and exit 1 |
| `PagesWorkflowGatingTest` | gating set, `gatingTest` and `test` (so `build`) | the workflow's triggers, permissions, concurrency, command, JDK, the assembly script line for line, the artifact and the deploy job |
| `ProjectSiteGatingTest` | gating set | the pages' links, their in-page targets, the API links, the absence of a version, the site's address |
| `ProjectSiteAccessibilityNonFunctionalTest` | nonfunctional set, `nonfunctionalTest` | language and one `<main>`, a heading, `alt` on every `<img>`, a name on every `<button>`, every `aria-controls` target |
| `PagesAssemblyIntegrationTest` | integration set, `integrationTest`; Linux alone | the assembly script as the runner receives it, run with `bash -e` on copies of `website/`, `docs/brand/`, the root script and the API dumps, with a stand-in reference: the files `_site` holds and their bytes, and its two failures |
| `ProjectSitePagesDeterministicTest` | deterministic set, `deterministicTest` and `test` | the readers of attributes and tags, the rule for an external address, a link's path under the site's root, and whether the site holds a path, as tables of inputs and outputs |

**The nonfunctional set of `build-logic`.** Accessibility belongs to the nonfunctional set (R-12), and `build-logic` had
no such set: its region comment said it starts no nested build, so it has no nonfunctional task. The set is registered
like the others, by `registerBuildLogicTestSetTask`, reads the repository files, is off `check` and is not selected by
`test`, as the nonfunctional set is in every module. The root `nonfunctionalTest` depends on
`gradle.includedBuild("build-logic").task(":nonfunctionalTest")`, the way the root `check` depends on `:check`: a task
name given at the root selects the root build's projects' tasks and not an included build's, so the dependency is what
makes `./gradlew nonfunctionalTest` reach it. CI's job `Nested builds (nonfunctionalTest)` runs
`./gradlew nonfunctionalTest --continue --stacktrace`, so it runs the new set with no change to `ci.yml`, and no required
check changes its name. The set starts no nested build, needs no network and takes seconds. The root task's description
names `build-logic`'s set beside the modules', and the comment above the dependency says why it has one.

**The integration set of `build-logic`.** The assembly script is run, not only read: a test that starts processes (bash
and the commands the script calls) and writes files is the integration set's (R-12), and `build-logic` had no such set.
It is registered as the nonfunctional set is: by `registerBuildLogicTestSetTask`, with the repository files, off `check`
and not selected by `test`; the root `integrationTest` depends on
`gradle.includedBuild("build-logic").task(":integrationTest")`, for the reason the root `nonfunctionalTest` does, so
CI's job `Nested builds (integrationTest)`, on `ubuntu-latest`, runs it with no change to `ci.yml`. Each of its tests
carries `@EnabledOnOs(OS.LINUX)`: the workflow runs the script on Ubuntu, and another system's bash, `cp` and `grep`,
where it has them, can behave differently, so a pass there would prove nothing about the runner. Elsewhere JUnit reports
the tests as skipped, and a run of skipped tests is not an empty run, so the task's `isFailOnNoMatchingTests` holds
([2.3](#23-outside-world-facts-this-unit-rests-on)). The test reads the script from `pages.yml` as the runner receives it
and runs it as the runner does, `bash -e <file>`, so it runs exactly what the workflow runs; the gating test holds the
same script's text, line for line, so that a line added to it, which a run of the cases might not notice, fails there.

**The helpers' tables.** The helpers the site's tests share live in `ProjectSitePages.kt`. Those that are pure, the
readers of a page's attributes and tags, the rule that tells an external address, a link's path under the site's root
and whether the published site holds a path, each have an input-to-output table in `ProjectSitePagesDeterministicTest`:
a reader that missed a form, or a rule that accepted too much, would let a broken page pass the tests that read the
pages while those tests still pass on today's pages. The two helpers that read the repository, the aggregate's modules
and those that render pages, are exercised by the gating and integration tests that use them.

**What the link test reads.** Every relative `href` and `src` of every `website/*.html` must name something the
published site holds:

- a file of `website/` other than `README.md` (the exact case of the name, because GitHub Pages serves from a
  case-sensitive file system and a Windows or macOS checkout is not one);
- `assets/brand/<f>` for a file `<f>` of `docs/brand/`;
- `api/`;
- `api/<module>/` only for an aggregate member that renders pages.

Absolute `/SpartanLabsBuildFramework/...` paths (the not-found page) are read the same way, and every link on that page
must be absolute, since GitHub serves it from any depth. Every in-page `#id` link has its target on its own page.

**How the test knows which members render pages** (assumption S1): the members are the `dokka(project(":x"))` lines of
the root script, and a member renders pages when `<member>/api/<member>.api` is non-blank. The test needs no second list
to keep: a module that joins the aggregate is read from the script, and the only manual step is the dump input of
`build-logic/build.gradle.kts` ([6.5](#65-build-logicbuildgradlekts-and-the-root-script)), which
`RootBuildFilesGatingTest`'s literal member list reminds. A fifth member with public API fails the "links the API
reference of the modules that render pages and of no other" test until the page links it, which is the intent.

**The test of the page's version.** The landing page names no version: no `\d+.\d+.\d+` outside its inline `<svg>`
elements (whose path data holds digits that read as one) and no `SNAPSHOT`. It does not assert the pre-release words,
so the first release changes the page's status with no test edit.

### 5.5 The README, CHANGELOG and CONTRIBUTING text

R-135 requires the README and CHANGELOG to move with a change that alters what lands on `main`: a workflow, a folder,
two test sets and their commands.

- **README.** A new section **The project site** between Continuous integration and Documentation: what `website/`
  holds, how `pages.yml` assembles and deploys it, the address, the Pages source as a setting to apply with its command,
  and what happens until it is set. Sentences elsewhere: Building says the root's API reference is the site's `/api/`;
  Testing says the `integrationTest` and `nonfunctionalTest` commands also run `build-logic`'s sets of those names.
  Exact text in [6.9](#69-prose).
- **CHANGELOG.** One entry under `## [Unreleased]`, `### Added`, of the root file: the framework line's. The markers' file
  is unchanged.
- **CONTRIBUTING.** The commands table gains the rows of `:build-logic:integrationTest` and
  `:build-logic:nonfunctionalTest`, and its paragraph on the root's tasks accounts for the two dependencies; the
  Continuous integration section names the Pages source beside the ruleset, with its command; a new section **The
  project site** says what a change to the site has to keep.

### 5.6 The Pages source

The Pages source is a repository setting, **set by hand, outside the tree, and not by this change**. This change runs no
`gh api -X POST` and edits no repository setting. It names the setting:

```
gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow
```

or, in the repository's settings, Settings > Pages > Build and deployment > Source: GitHub Actions.

**Until it is set**, each push to `main` runs `pages.yml`: the build job renders and assembles the site and passes, and the
deploy job fails with `actions/deploy-pages`' own message, "Failed to create deployment (status: 404) … Ensure GitHub Pages
has been enabled: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/settings/pages". Nothing is
published, and the run shows red. The workflow is not a required check of the ruleset, so no merge waits on it.

**Once it is set**, the next push to `main`, or a run on demand (`gh workflow run pages.yml --ref main`, or the Actions
tab), deploys the site, and the environment's URL shows on the deploy job.

**Read back** (read-only): `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework/pages --jq '{build_type, html_url, status}'`
reads `build_type` as `workflow` and `html_url` as `https://spartanlaboratories.github.io/SpartanLabsBuildFramework/`.

The setting is named in four places: the header comment of `pages.yml` (a test holds its command), CONTRIBUTING's
Continuous integration section and its site section, the README's site part, and `website/README.md`. Applying it
before or after the merge are both safe ([13](#13-sequencing-and-follow-ups)).

### 5.7 Error handling, mutability and concurrency (R-29)

- **Errors.** No code here has an expected failure to hand on, so no `Result`. The workflow's expected failures, a
  missing Dokka output and a module with public API that has no pages in it, are each `echo "::error::…"` and `exit 1`,
  under `set -euo pipefail`; every other failed command fails the step. In the tests, a broken rule fails an assertion
  with a message that names the page, the target or the line. The integration test does not wait on a script that hangs:
  after a minute it stops the process and fails with the script's output so far.
  `repositoryRoot` throws `IllegalStateException` when the property is unset (a test run outside the tasks that set
  it), and `readRepositoryFile` throws `FileNotFoundException` for a missing file, as today; both are programmer errors
  and stay thrown. `projectSitePages()` returns an empty map for a `website/` with no page, which the callers turn into
  an assertion; a file it cannot read propagates its `IOException`.
- **Mutability.** Every value is a `val`; every list, set and map is read-only.
- **Concurrency.** None in the code. The tests keep no shared state: each integration test works in its own temporary
  folder and starts one process, which it waits for. The workflow's two jobs run in sequence and the group `pages` runs
  one deployment at a time.

## 6. File-by-file changes

Paths are relative to the repository root. The tables name each change; the code is in 6.1 to 6.9.

### 6.1 `website/`

| File | Change |
|---|---|
| `website/index.html` (new) | The page of [5.1](#51-the-landing-page), below. |
| `website/404.html` (new) | KotlinBottools' file with this repository's name and paths, below. Its `<h1>` holds the not-found message. |
| `website/robots.txt`, `website/sitemap.xml` (new) | KotlinBottools' files with this site's address, below. |
| `website/assets/styles.css` (new) | A copy of KotlinBottools' `website/assets/styles.css`; line 1, `/* BotTools - project site`, reads `/* SpartanLabsBuildFramework - project site`. Nothing else changes. |
| `website/assets/site.js` (new) | A copy of KotlinBottools' `website/assets/site.js`; line 1, `/* BotTools - project site behaviour.`, reads `/* SpartanLabsBuildFramework - project site behaviour.`. The storage key `"webtools-theme"` stays: WebTools' and KotlinBottools' sites use it on the same origin, `spartanlaboratories.github.io`, so a visitor's theme follows them from site to site. |
| `website/assets/favicon.svg` (new) | A byte copy of KotlinBottools'. It has no header comment, so it has no name to change. |
| `website/README.md` (new) | Maintainer notes, not published: below. |

`.gitattributes` has `* text=auto`, so the line endings of the copies are normalized on commit; the tests remove `\r`.

**`website/index.html`**

```html
<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SpartanLabsBuildFramework - build logic for JVM libraries</title>
<meta name="description" content="SpartanLabsBuildFramework is the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers. It is pre-release: nothing is published yet. Apache-2.0.">
<link rel="canonical" href="https://spartanlaboratories.github.io/SpartanLabsBuildFramework/">
<meta property="og:type" content="website">
<meta property="og:title" content="SpartanLabsBuildFramework - build logic for JVM libraries">
<meta property="og:description" content="SpartanLabsBuildFramework is the organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's markers. It is pre-release: nothing is published yet. Apache-2.0.">
<meta property="og:url" content="https://spartanlaboratories.github.io/SpartanLabsBuildFramework/">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#0e1c2e">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/styles.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header" id="top">
  <div class="wrap header-inner">
    <a class="brand" href="#top">
      <img class="brand-mark" src="assets/brand/spartan-laboratories-logo.png" alt="" width="56" height="56">
      <span>SpartanLabsBuildFramework</span>
    </a>

    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Toggle navigation">
      <span></span><span></span><span></span>
    </button>

    <nav class="site-nav" id="site-nav" aria-label="Main">
      <a href="#modules">Modules</a>
      <a href="api/" class="nav-api">API reference</a>
      <a class="nav-gh" href="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework" rel="noopener">
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" width="16" height="16"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
        <span>GitHub</span>
      </a>
      <button class="theme-toggle" type="button" aria-label="Switch colour theme" title="Switch colour theme">
        <svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></g></svg>
        <svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>
      </button>
    </nav>
  </div>
</header>

<main id="main">

  <section class="hero">
    <div class="wrap">
      <div class="hero-copy">
        <p class="eyebrow">Gradle &middot; Kotlin / JVM &middot; Apache-2.0 &middot; pre-release</p>
        <h1>Build logic for <span class="grad">JVM libraries</span>.</h1>
        <p class="lede">
          The organization's build logic for JVM libraries: convention plugins, a version catalog and the organization's
          markers, built in this repository to be published to Maven Central under
          <code>io.github.spartanlaboratories</code>. It is pre-release: nothing is published yet, so this page has no
          install instructions. The API reference is generated from the build.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#modules">The modules</a>
          <a class="btn btn-ghost" href="api/">Browse the API reference</a>
          <a class="btn btn-ghost" href="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/README.md" rel="noopener">Read the README</a>
        </div>
      </div>
    </div>
  </section>

  <section class="strip" aria-label="Build status">
    <div class="wrap">
      <p>
        <strong>Build status</strong>
        <a href="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/workflows/ci.yml" rel="noopener"><img src="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/workflows/ci.yml/badge.svg" alt="CI status" loading="lazy" width="90" height="20"></a>
      </p>
    </div>
  </section>

  <section id="modules" class="section">
    <div class="wrap">
      <h2 class="section-title">Modules</h2>
      <p class="section-lede">Five modules in two version lines: the plugins and the catalog share the framework's, and the markers have their own. These are the planned plugin ids and coordinates; none is published yet.</p>

      <div class="table-wrap">
      <table class="table">
        <thead><tr><th scope="col">Module</th><th scope="col">Planned plugin id or coordinates</th><th scope="col">What it holds</th><th scope="col">API</th></tr></thead>
        <tbody>
          <tr><th scope="row"><code>build-base</code></th><td><code>io.github.spartanlaboratories.build.base</code></td><td>The plugin the framework's other plugins build on: the <code>spartanBuild</code> settings that describe a library, the JDK toolchain and detekt.</td><td><a href="api/build-base/">API</a></td></tr>
          <tr><th scope="row"><code>build-jvm-library</code></th><td><code>io.github.spartanlaboratories.build.jvm-library</code></td><td>Makes a module a Kotlin/JVM library of the organization: Kotlin and Java compiled for the library's Java floor and Kotlin versions, explicit API mode and the binary-compatibility check.</td><td>&mdash;</td></tr>
          <tr><th scope="row"><code>build-publishing</code></th><td><code>io.github.spartanlaboratories.build.publishing</code></td><td>Publishes a Kotlin/JVM library to Maven Central, signed, with its sources and its API reference as the javadoc jar, and checks what it publishes.</td><td><a href="api/build-publishing/">API</a></td></tr>
          <tr><th scope="row"><code>build-catalog</code></th><td><code>io.github.spartanlaboratories:build-catalog</code></td><td>The framework's Gradle version catalog: the versions the conventions use, the plugins of the tools it carries and the framework's three plugins, so a library takes them from one pin.</td><td>&mdash;</td></tr>
          <tr><th scope="row"><code>markers-core</code></th><td><code>io.github.spartanlaboratories:markers-core</code></td><td>The organization's markers: annotations a library puts on its seams to state their stability tier, such as <code>@SupportedExtension</code>. A Kotlin Multiplatform library with its own version line.</td><td><a href="api/markers-core/">API</a></td></tr>
        </tbody>
      </table>
      </div>

      <p class="fineprint"><code>build-jvm-library</code> has no public API and <code>build-catalog</code> has no code to document, so neither has pages in the API reference.</p>
    </div>
  </section>

  <section id="api" class="section section-alt">
    <div class="wrap narrow">
      <h2 class="section-title">API reference</h2>
      <p>
        The API reference is generated by Dokka from the current build, as one reference over the modules that have a
        public API, and published with this page. It covers only what the build holds today.
      </p>
      <p class="hero-actions"><a class="btn btn-primary" href="api/">Open the API reference</a></p>
    </div>
  </section>

</main>

<footer class="site-footer">
  <div class="wrap footer-inner">
    <p>
      &copy; 2026 Spartan Laboratories. Licensed under
      <a href="https://www.apache.org/licenses/LICENSE-2.0.txt" rel="noopener">Apache 2.0</a>.
    </p>
    <p class="footer-links">
      <a href="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework" rel="noopener">GitHub</a>
      <a href="https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/README.md" rel="noopener">README</a>
      <a href="api/">API reference</a>
    </p>
  </div>
</footer>

<script src="assets/site.js" defer></script>
</body>
</html>
```

The page has one `<main>`, one `<h1>`, two `<h2>`; the ids `top`, `main`, `site-nav`, `modules` and `api`; no version
number. `assets/site.js` finds `.theme-toggle`, `.nav-toggle` and `#site-nav` by those names.

**`website/404.html`**

```html
<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found - SpartanLabsBuildFramework</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/SpartanLabsBuildFramework/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/SpartanLabsBuildFramework/assets/styles.css">
<style>
  .notfound { min-height: 70vh; display: grid; place-items: center; text-align: center; }
  .notfound .code { font: 700 clamp(4rem, 2rem + 12vw, 8rem)/1 var(--mono); }
</style>
</head>
<body>
<main class="notfound">
  <div class="wrap narrow">
    <p class="eyebrow">404</p>
    <h1 class="code grad">Not found</h1>
    <p class="lede" style="margin-inline:auto">
      That page is not part of this site. The API reference lives under <code>/api/</code>,
      and everything else starts from the home page.
    </p>
    <p class="hero-actions" style="justify-content:center">
      <a class="btn btn-primary" href="/SpartanLabsBuildFramework/">Home</a>
      <a class="btn btn-ghost" href="/SpartanLabsBuildFramework/api/">API docs</a>
    </p>
  </div>
</main>
</body>
</html>
```

**`website/robots.txt`**

```
User-agent: *
Allow: /

Sitemap: https://spartanlaboratories.github.io/SpartanLabsBuildFramework/sitemap.xml
```

**`website/sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://spartanlaboratories.github.io/SpartanLabsBuildFramework/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://spartanlaboratories.github.io/SpartanLabsBuildFramework/api/</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

**`website/README.md`** (the maintainers' notes; `pages.yml` removes it from the site):

````markdown
# Project website

The source of <https://spartanlaboratories.github.io/SpartanLabsBuildFramework/>, a static, dependency-free landing page
for SpartanLabsBuildFramework. There is no build step and no site generator: the files in this directory are published
as they are, with the two additions below. This README is not published.

| File | What it is |
|---|---|
| `index.html` | The page: what the framework is and that it is pre-release, the CI badge, the five modules with their planned plugin ids or coordinates, and the links to the API reference, the repository and its README |
| `assets/styles.css`, `assets/site.js`, `assets/favicon.svg` | The stylesheet, the script (theme toggle, mobile nav) and the favicon, copied from KotlinBottools' site so that this site looks like the organization's other project sites. This copy is this site's own: a change to it reaches no other site |
| `assets/brand/` | **Not committed here.** The Spartan Laboratories logo, copied from [`docs/brand/`](../docs/brand/) at publish time; that folder is the one home of the brand assets, shared with the Dokka theme |
| `404.html` | The not-found page; its paths are absolute (`/SpartanLabsBuildFramework/...`) because GitHub serves it from any depth |
| `robots.txt`, `sitemap.xml` | Crawler hints |

## What the page says about the release

The page carries no version number, so a version bump leaves nothing on it stale. Its pre-release status is in five
places, and the first release replaces them: the `description` and `og:description` metas; the hero's eyebrow; the
hero's lede; the lede of the modules section; and the table's column header "Planned plugin id or coordinates".
`grep -n -i "pre-release\|planned\|published yet" website/*.html` finds them.

## How it is published

The workflow `.github/workflows/pages.yml` runs on every push to `main` and on demand. It renders the aggregated API
reference (`./gradlew dokkaGeneratePublicationHtml`), copies this directory to the site root, `docs/brand/` to
`assets/brand/` and `build/dokka/html` to `api/`, adds `.nojekyll`, and deploys the result. It fails when
`build/dokka/html/index.html` is missing, and when a module with public API has no pages there, so a link of the page's
table would be dead. So `/` is this page and `/api/` is the API reference.

The repository's Pages source is a repository setting, set by hand outside the tree:

    gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow

Until it is set, the deploy job fails with "Ensure GitHub Pages has been enabled" and nothing is published.

## Its checks

`build-logic` checks the workflow (`PagesWorkflowGatingTest`), the pages' links (`ProjectSiteGatingTest`, which runs with
`./gradlew build`) and their accessibility (`ProjectSiteAccessibilityNonFunctionalTest`, which runs with
`./gradlew nonfunctionalTest`). The links test fails for a module that has public API and no API link on the page.
`PagesAssemblyIntegrationTest`, which runs with `./gradlew integrationTest`, runs the workflow's assembly script with bash
on Linux; elsewhere its tests are reported as skipped. The readers and link rules these tests share have tables of
inputs and outputs in `ProjectSitePagesDeterministicTest`.

`site.js` has no test that runs it. After a change to the page or its assets, check by hand, in a local copy: at a
phone's width the menu button opens and closes the menu, and its `aria-expanded` follows; the theme button switches the
theme, and a reload keeps the choice.

## Working on it locally

Any static file server will do, as the page uses relative paths. Assemble a copy outside the working tree, so that the
brand assets and `_site/` are not added to it:

```bash
site="$(mktemp -d)"
cp -R website/. "$site"/ && rm -f "$site/README.md"
mkdir -p "$site/assets/brand" && cp -R docs/brand/. "$site/assets/brand/"
python3 -m http.server 8000 --directory "$site"
# then open http://localhost:8000/
```
````

### 6.2 `.github/workflows/pages.yml`

New file. Comments carry the why: the Pages source, the permissions, the concurrency, the JDK, the pins, the assembly, the
dotfiles. The test of [6.4](#64-the-pages-workflow-test) reads this layout: whole-line comments, no end-of-line comment in
the assembly script, two spaces a level, the script's literal block ten spaces deep; the test of
[6.10](#610-the-assembly-test) runs that block.

```yaml
name: GitHub Pages

# Publishes website/ with the aggregated Dokka API reference at /api/. The repository's Pages source has to be GitHub
# Actions, a repository setting that is set by hand, outside this tree:
#   gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow
# (or Settings > Pages > Build and deployment > Source: GitHub Actions). Until it is set, each push to main builds the
# site, the deploy job fails with "Ensure GitHub Pages has been enabled", and nothing is published. Once it is set, the
# next push to main, or a run on demand, deploys the site.
on:
  push:
    branches: [main]
  workflow_dispatch: # a run on demand deploys once the Pages source is set, or repeats a deployment that failed

# The job that runs Gradle holds no deploy token: the two scopes that deploy are on the deploy job alone.
permissions:
  contents: read

# A cancelled deployment can leave the site out of date, so deployments never cancel one another.
concurrency:
  group: pages
  cancel-in-progress: false

# Every action is pinned to the commit of the release named beside it, as in ci.yml. setup-gradle stays on its v5 line:
# from v6 on, its default caching is a separately licensed component.
jobs:
  build:
    name: Build site
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      # The build downloads no toolchain, and the image's default JDK is not a 21.
      - uses: actions/setup-java@d1374f8ac74474200d16ef8ecee22c7ae7a51880 # v6.3.0
        with:
          distribution: temurin
          java-version: "21"
      - uses: gradle/actions/setup-gradle@0723195856401067f7a2779048b490ace7a47d7c # v5.0.2
      - run: ./gradlew dokkaGeneratePublicationHtml --stacktrace
      # The site is website/ at its root, the logo under assets/brand/ and the aggregated API reference under api/.
      - name: Assemble _site
        run: |
          set -euo pipefail
          rm -rf _site
          mkdir -p _site
          cp -R website/. _site/
          # website/README.md holds notes for maintainers and is not part of the site.
          rm -f _site/README.md
          # The logo is committed once, in docs/brand, and shared with the Dokka theme.
          mkdir -p _site/assets/brand
          cp -R docs/brand/. _site/assets/brand/
          # Dokka writes the aggregate to build/dokka/html. There is no fallback search: a moved output has to fail here,
          # not publish a site with no API reference.
          docs="build/dokka/html"
          if [ ! -f "$docs/index.html" ]; then
            echo "::error::No Dokka output found - expected build/dokka/html/index.html"
            exit 1
          fi
          # Each module of the root aggregate whose API dump lists a declaration has its pages in the output, in the
          # folder the landing page links, api/<module>/. A module with an empty dump has nothing to document.
          for module in $(sed -nE 's/.*dokka\(project\(":([^"]+)"\)\).*/\1/p' build.gradle.kts); do
            if grep -q '[^[:space:]]' "$module/api/$module.api" 2>/dev/null && [ ! -f "$docs/$module/index.html" ]; then
              echo "::error::No API reference for $module - expected $docs/$module/index.html"
              exit 1
            fi
          done
          echo "Publishing the API reference from $docs"
          cp -R "$docs" _site/api
          # Dokka writes names that start with an underscore, which Jekyll would drop. No Jekyll runs on a workflow
          # deployment, so this file is a safeguard, and the organization's standard asks for it.
          touch _site/.nojekyll
      - uses: actions/upload-pages-artifact@184611a949513b20f61dfa428290541c8711cfdf # v5.0.1
        with:
          path: _site
          # Without this the artifact drops every dotfile, .nojekyll among them.
          include-hidden-files: true

  deploy:
    name: Deploy to GitHub Pages
    needs: build
    runs-on: ubuntu-latest
    timeout-minutes: 15
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5.0.1
```

The deploy job's 15 minutes sit above `deploy-pages`' own 10-minute timeout, so the action fails first with its message and
the limit is only the backstop of a hang. `ci.yml` is not touched, and the existing pin and `setup-gradle` tests read this
file.

The loop reads the modules as `ProjectSiteGatingTest` reads them, one `dokka(project(":<module>"))` entry a line of the
root script (`RootBuildFilesGatingTest` holds that list), and a module's dump as that test does: a dump with no character
but white space, or no dump, lists nothing. A failed `grep` in an `if` condition, or on the left of `&&`, does not end the
script under `set -e`; it only makes the condition false, so a missing dump passes the module over. The run of the
script on the real render, and its two failures, are in [9.2](#92-runs-r-1025).

### 6.3 `build-logic` test support

`build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ProjectSitePages.kt` (new). The site's tests read
the pages, their attributes and tags, the classification of a link and the aggregate's modules through it, so each is
defined once. The pure functions among them have their tables in [6.11](#611-the-tables-of-the-sites-helpers).

```kotlin
package com.spartanlabs.testing.support.buildlogic

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertTrue
//endregion

/**
 * The project site's hand-written pages, the `.html` files of `website/`, as text by file name, in the order of their
 * names. Each carriage return is removed: a Windows checkout may end lines with CRLF, which the tests' patterns do not
 * match.
 *
 * @return the pages; empty when `website/` holds none.
 * @throws IllegalStateException if the system property `buildframework.repository.dir` is not set, as [repositoryRoot]
 *   says.
 * @throws java.io.IOException if a page cannot be read.
 */
internal fun projectSitePages(): Map<String, String> =
    repositoryRoot.resolve("website").listFiles { file -> file.isFile && file.extension == "html" }.orEmpty()
        .sortedBy { it.name }.associate { it.name to it.readText().replace("\r", "") }

/**
 * Runs [check] on each page of [projectSitePages], after asserting that the site has its landing page and its not-found
 * page, so that an empty `website/` fails and is not passed vacuously.
 *
 * @param check what to assert about a page, given its file name and its text.
 */
internal fun forEachProjectSitePage(check: (name: String, text: String) -> Unit) {
    val pages = projectSitePages()

    assertTrue(pages.keys.containsAll(listOf("index.html", "404.html")), "website/ holds ${pages.keys}")
    pages.forEach { (name, text) -> check(name, text) }
}

/**
 * The value of each attribute called [name] in [text], in the order they occur, however it is written: the name in any
 * case, white space around the `=`, and the value in double quotes, in single quotes or unquoted, as HTML reads it. The
 * name is matched whole, so `data-id` does not count as `id` and `aria-label` does not count as `label`; a prefix
 * before a colon does count, so `xlink:href` is an `href`. An attribute written with no value has none to return and is
 * not listed.
 *
 * @param text the page's text, or one of its tags.
 * @param name the attribute's name, for example `href`.
 * @return the values; empty when there is none.
 */
internal fun attributeValues(text: String, name: String): List<String> =
    //language=RegExp
    Regex("""(?<![\w-])${Regex.escape(name)}\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))""", RegexOption.IGNORE_CASE)
        .findAll(text).map { match -> match.groups.drop(1).firstNotNullOf { it?.value } }.toList()

/**
 * Each opening tag of the element called [name] in [text], from its `<` to its `>`, in the order they occur. The name is
 * matched in any case and whole, so `link` does not find `<linkx>`; a `>` inside a quoted attribute value does not end
 * the tag.
 *
 * @param text the page's text.
 * @param name the element's name, for example `meta`.
 * @return the tags; empty when there is none.
 */
internal fun openingTags(text: String, name: String): List<String> =
    //language=RegExp
    Regex("""<${Regex.escape(name)}(?![\w-])(?:[^>"']|"[^"]*"|'[^']*')*>""", RegexOption.IGNORE_CASE)
        .findAll(text).map { it.value }.toList()

/**
 * Whether [target] is an address that can lead off the site: one with a scheme (`https:`, `mailto:`, `data:`), in any
 * case, or one relative to the scheme (`//host/...`). White space before it is passed over, as a browser passes it over.
 * A path with a colon after its first slash, such as `assets/a:b.png`, is not external, and neither is a scheme that
 * starts with a digit.
 *
 * @param target an `href`, a `src` or another URL as a page writes it.
 * @return true when the target is external.
 */
internal fun isExternalAddress(target: String): Boolean =
    //language=RegExp
    Regex("""^\s*([a-zA-Z][a-zA-Z0-9+.-]*:|//)""").containsMatchIn(target)

/**
 * [target], a link or a source that is not external ([isExternalAddress]), as a path under the published site's root:
 * its query and fragment dropped, [siteRoot] removed from an absolute path under it, and the link of a folder, one that
 * ends in `/` or is empty, pointed at the folder's `index.html`. A folder named without its closing `/` is read as a file.
 *
 * @param target the link as the page writes it.
 * @param siteRoot the site's root as an absolute path, with a `/` at each end, for example `/SpartanLabsBuildFramework/`.
 * @return the path under the root; null for an absolute path outside [siteRoot], which leaves the site.
 */
internal fun sitePath(target: String, siteRoot: String): String? {
    val path = target.substringBefore('#').substringBefore('?')
    val relative = when {
        path.startsWith(siteRoot) -> path.removePrefix(siteRoot)
        path.startsWith("/") -> return null
        else -> path
    }
    return if (relative.isEmpty() || relative.endsWith("/")) "${relative}index.html" else relative
}

/**
 * Whether the published site holds [path], a path under its root as [sitePath] gives it. The site is `website/` without
 * its root `README.md`, the files of `docs/brand/` under `assets/brand/`, and the API reference under `api/`, of which
 * only `api/index.html` and the `api/<module>/index.html` of each module in [renderingModules] are known to be there. A
 * path with a `..` segment is never held, and nor is a deeper path under `api/` or a file of `website/api/`.
 *
 * @param path the path under the site's root.
 * @param renderingModules the modules whose pages the API reference holds.
 * @param isSiteFile whether `website/` holds a file at a path relative to it.
 * @param isBrandFile whether `docs/brand/` holds a file at a path relative to it.
 * @return true when the published site holds the path.
 */
internal fun isPublishedPath(
    path: String,
    renderingModules: Set<String>,
    isSiteFile: (String) -> Boolean,
    isBrandFile: (String) -> Boolean,
): Boolean = when {
    ".." in path.split('/') || path == "README.md" -> false
    path.startsWith("assets/brand/") -> isBrandFile(path.removePrefix("assets/brand/"))
    path == "api/index.html" -> true
    path.startsWith("api/") -> {
        //language=RegExp
        val module = Regex("""api/([^/]+)/index\.html""").matchEntire(path)?.groupValues?.get(1)
        module != null && module in renderingModules
    }
    else -> isSiteFile(path)
}

/**
 * The modules of the root Dokka aggregate, as the root script lists them: `dokka(project(":build-base"))`.
 *
 * @return the modules' names, in the script's order; empty when it lists none.
 * @throws IllegalStateException if the system property `buildframework.repository.dir` is not set, as [repositoryRoot]
 *   says.
 * @throws java.io.FileNotFoundException if the root script does not exist.
 */
internal fun aggregateModules(): List<String> =
    //language=RegExp
    Regex("""dokka\(project\(":([^"]+)"\)\)""").findAll(readRepositoryFile("build.gradle.kts"))
        .map { it.groupValues[1] }.toList()

/**
 * The modules of [aggregateModules] that render pages in the API reference: those whose API dump,
 * `<module>/api/<module>.api`, lists a declaration. Each module of the aggregate applies explicit API mode and the
 * binary-compatibility validator, so a module whose dump is blank, or that has none, has nothing to document. The Pages
 * workflow's assembly step applies the same rule to the real render.
 *
 * @return the modules' names.
 * @throws IllegalStateException as [aggregateModules] does.
 * @throws java.io.IOException if the root script or a dump cannot be read.
 */
internal fun renderingModules(): Set<String> = aggregateModules().filter { module ->
    repositoryRoot.resolve("$module/api/$module.api").let { dump -> dump.isFile && dump.readText().isNotBlank() }
}.toSet()
```

`readRepositoryFile` and `repositoryRoot` are in the same package, so the file imports nothing new. `RepositoryFiles.kt`
changes only its KDoc and message (6.5). The links test reads the aggregate, the modules that render pages, the rule for
an external address, a link's path and whether the site holds it through these functions ([6.7](#67-the-links-test)), and
the assembly test reads the aggregate and the modules that render pages ([6.10](#610-the-assembly-test)).
`ProjectSiteSecurityNonFunctionalTest`, the nonfunctional test that no page loads a script or a stylesheet from another
origin, imports `isExternalAddress` in place of its private `isExternal`, which is the same rule: the private function
and its comment go, and its two `.filter(::isExternal)` read `.filter(::isExternalAddress)`. Its other members, and what
its tests assert, do not change.

### 6.4 The Pages workflow test

`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/PagesWorkflowGatingTest.kt` (new), a class of its
own: `WorkflowsGatingTest` reads `ci.yml` as its `ci` and its KDoc is about that file; its pin and `setup-gradle` tests
already read `pages.yml`, so its KDoc stays true ("in every workflow file").

```kotlin
package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the Pages workflow: `pages.yml` runs on a push to `main` and on demand; holds `contents: read` for the
 * workflow and the two scopes that deploy, `pages: write` and `id-token: write`, on the deploy job alone; never cancels a
 * deployment; renders the API reference with the repository's Dokka task on the toolchain's JDK and persists no
 * credentials; assembles `website/` without its README at the site's root, `docs/brand/` under `assets/brand/` and the
 * aggregated Dokka output under `api/`, failing when that output is missing or lacks the pages of a module whose API
 * dump lists a declaration; uploads the site with its dotfiles; and names the Pages source, the repository setting that
 * is applied by hand. The pins of its actions are checked by [WorkflowsGatingTest], which reads every workflow file. The
 * assembly script is held here line for line, and `PagesAssemblyIntegrationTest` runs it.
 *
 * No YAML parser is on the test classpath: the file is read by its indentation, two spaces a level.
 */
class PagesWorkflowGatingTest {

    // The file as written, for the comment that names the Pages source.
    private val file: String = readRepositoryFile(".github/workflows/pages.yml").replace("\r", "")

    // The file without its whole-line comments: what GitHub reads, and the script of the assembly step, whose own
    // comments are shell comments.
    private val pages: String = file.lines().filterNot { it.trimStart().startsWith("#") }.joinToString("\n")

    // The build job, from its key to the deploy job's, and the deploy job, from its key to the end of the file. Both are
    // empty when the job is missing, so a test that reads one fails on it.
    private val buildJob: String = pages.substringAfter("\n  build:\n", "").substringBefore("\n  deploy:\n")
    private val deployJob: String = pages.substringAfter("\n  deploy:\n", "").let { if (it.isEmpty()) "" else "  deploy:\n$it" }

    @JUnitTest
    fun `the Pages workflow runs on a push to main and on demand`() {
        // The block runs from the `on:` key to the next blank line, each entry without a trailing " #" comment. A filter
        // on paths or branches would be one more line.
        assertEquals(
            listOf("push:", "branches: [main]", "workflow_dispatch:"),
            pages.substringAfter("\non:\n").substringBefore("\n\n").lines().map { it.substringBefore(" #").trim() },
        )
    }

    @JUnitTest
    fun `contents read is the workflow's permission and the two deploy scopes are the deploy job's alone`() {
        //language=yaml
        assertTrue("\npermissions:\n  contents: read\n\n" in pages)
        // Every line of the file that grants write: the two scopes, and nothing else, whatever the job.
        assertEquals(listOf("pages: write", "id-token: write"), pages.lines().filter { "write" in it }.map { it.trim() })
        // Both are in the deploy job's own block; the workflow's block and the deploy job's are the only two.
        //language=yaml
        assertTrue("    permissions:\n      pages: write\n      id-token: write\n" in deployJob)
        //language=RegExp
        assertEquals(2, Regex("""(?m)^\s*permissions:""").findAll(pages).count())
    }

    @JUnitTest
    fun `deployments never cancel one another`() {
        //language=yaml
        assertTrue("\nconcurrency:\n  group: pages\n  cancel-in-progress: false\n\n" in pages)
        // No job has a concurrency block of its own.
        //language=RegExp
        assertEquals(1, Regex("""(?m)^\s*concurrency:""").findAll(pages).count())
    }

    @JUnitTest
    fun `the build job renders the API reference on the toolchain's JDK and keeps no credentials`() {
        //language=RegExp
        val commands = Regex("""(?m)^ {6}- run: \./gradlew (.+)$""").findAll(pages).map { it.groupValues[1] }.toList()

        // The one Gradle command in the file, whole, and none in the deploy job.
        assertEquals(listOf("${RepositoryBuild.DOKKA_PUBLICATION_TASK} --stacktrace"), commands)
        assertEquals(1, Regex("""\./gradlew""").findAll(pages).count())
        assertTrue(deployJob.isNotEmpty() && "./gradlew" !in deployJob)
        assertEquals(
            listOf(RepositoryBuild.JDK_TOOLCHAIN.toString()),
            //language=RegExp
            Regex("""(?m)^ {10}java-version: "(.+)"$""").findAll(pages).map { it.groupValues[1] }.toList(),
        )
        assertTrue("        with:\n          persist-credentials: false\n" in buildJob)
    }

    @JUnitTest
    fun `each of the two jobs has a time limit`() {
        //language=RegExp
        val limits = Regex("""(?m)^ {4}timeout-minutes: (\d+)$""").findAll(pages).map { it.groupValues[1].toInt() }.toList()

        assertEquals(2, limits.size, "one limit for each of the build and the deploy job: $limits")
        assertTrue(limits.all { it in 1..60 }, "$limits")
    }

    @JUnitTest
    fun `the build job assembles the site with exactly this script`() {
        // The step's script: the lines of its literal block, trimmed, without the blank ones; its whole-line comments
        // are already left out of `pages`. A line added, removed or changed fails here: a run of the script, in
        // PagesAssemblyIntegrationTest, sees only what its cases look at. `${'$'}` is a `$` of the script.
        val step = buildJob.substringAfter("      - name: Assemble _site\n", "").substringBefore("\n      - ")
        val script = step.substringAfter("        run: |\n", "").lines().map { it.trim() }.filter { it.isNotEmpty() }

        assertEquals(
            """
            set -euo pipefail
            rm -rf _site
            mkdir -p _site
            cp -R website/. _site/
            rm -f _site/README.md
            mkdir -p _site/assets/brand
            cp -R docs/brand/. _site/assets/brand/
            docs="build/dokka/html"
            if [ ! -f "${'$'}docs/index.html" ]; then
            echo "::error::No Dokka output found - expected build/dokka/html/index.html"
            exit 1
            fi
            for module in $(sed -nE 's/.*dokka\(project\(":([^"]+)"\)\).*/\1/p' build.gradle.kts); do
            if grep -q '[^[:space:]]' "${'$'}module/api/${'$'}module.api" 2>/dev/null && [ ! -f "${'$'}docs/${'$'}module/index.html" ]; then
            echo "::error::No API reference for ${'$'}module - expected ${'$'}docs/${'$'}module/index.html"
            exit 1
            fi
            done
            echo "Publishing the API reference from ${'$'}docs"
            cp -R "${'$'}docs" _site/api
            touch _site/.nojekyll
            """.trimIndent().lines(),
            script,
        )
    }

    @JUnitTest
    fun `the build job uploads the assembled site with its dotfiles after assembling it`() {
        // The upload is the build job's last step, so its lines run to the end of the job.
        val upload = buildJob.substringAfter("      - uses: actions/upload-pages-artifact@", "").lines().map { it.trim() }

        assertTrue("path: _site" in upload, "$upload")
        assertTrue("include-hidden-files: true" in upload, "$upload")
        assertTrue(buildJob.indexOf("Assemble _site") in 0 until buildJob.indexOf("upload-pages-artifact"))
    }

    @JUnitTest
    fun `the deploy job needs the build and deploys to the github-pages environment`() {
        assertTrue("    needs: build\n" in deployJob)
        //language=yaml
        assertTrue("    environment:\n      name: github-pages\n      url: \${{ steps.deployment.outputs.page_url }}\n" in deployJob)
        assertTrue("      - id: deployment\n        uses: actions/deploy-pages@" in deployJob)
    }

    @JUnitTest
    fun `the workflow names the Pages source and the command that sets it`() {
        assertTrue("gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow" in file)
        assertTrue("Settings > Pages > Build and deployment > Source: GitHub Actions" in file)
    }
}
```

### 6.5 `build-logic/build.gradle.kts` and the root script

One patch each, against the baseline; the hunk headers are indicative, and the implementer applies each hunk by hand.

```diff
--- a/build-logic/build.gradle.kts
+++ b/build-logic/build.gradle.kts
@@ -124,15 +124,17 @@
 //region build-logic's own test sets
 // build-logic's tests follow the organization's test sets: one package per set,
 // com.spartanlabs.testing.<set>.buildlogic, and one task per set that has tests. build-logic starts no nested build, so
-// it has no integration, e2e or nonfunctional task, and a build cannot apply its own conventions, so the tasks are
-// registered here. Each fails on an empty run: every set has tests, so an empty run means a broken filter or a lost
-// test class.
+// it has no e2e task. Its integration set runs the Pages workflow's assembly script with bash, and its nonfunctional
+// set holds the project site's accessibility checks; as in every module both are off `check`, `test` selects neither,
+// and the root's tasks of those names run them. A build cannot apply its own conventions, so the tasks are registered
+// here. Each fails on an empty run: every set has tests, so an empty run means a broken filter or a lost test class. The
+// integration set's tests run on Linux alone, and elsewhere are reported as skipped, which is not an empty run.
 
-// Read by the gating tests: the repository root, whose catalogs, properties, scripts, workflows, .gitattributes
-// and .gitignore, branding files and Dokka styles they read.
+// Read by the gating, integration and nonfunctional tests: the repository root, whose catalogs, properties, scripts,
+// workflows, .gitattributes and .gitignore, branding files, Dokka styles, project site and API dumps they read.
 val repositoryDir: String = layout.projectDirectory.asFile.parentFile.absolutePath
 
 /**
-* Prepares this task to run the gating tests: gives it the repository root as the system property
-* `buildframework.repository.dir`, and declares the repository's files those tests read as its inputs, so a change to
-* one reruns it.
+* Prepares this task to run the gating, integration or nonfunctional tests: gives it the repository root as the
+* system property `buildframework.repository.dir`, and declares the repository's files those tests read as its inputs,
+* so a change to one reruns it.
 */
@@ -151,6 +153,11 @@
         fileTree("../docs/brand"),
         fileTree("../docs/dokka/styles"),
         fileTree("../.github/workflows"),
+        // The project site: its files, which the site's tests read and the assembly test copies, and the API dump of each
+        // module of the root Dokka aggregate, which tells whether the module renders pages. A module that joins the
+        // aggregate adds its dump here.
+        fileTree("../website"),
+        "../build-base/api/build-base.api", "../build-jvm-library/api/build-jvm-library.api",
+        "../build-publishing/api/build-publishing.api", "../markers-core/api/markers-core.api",
     ).withPropertyName("repositoryFiles").withPathSensitivity(PathSensitivity.RELATIVE)
 }
@@ -178,8 +185,9 @@
 registerBuildLogicTestSetTask(
     "gating",
-    "Gating - build-logic's pre-commit checks of the catalogs, the root files, the workflows, the convention ids, " +
-        "the branding, the test JVMs' environment and the conventions applied together.",
+    "Gating - build-logic's pre-commit checks of the catalogs, the root files, the workflows, the project site's links, " +
+        "the convention ids, the branding, the test JVMs' environment and the conventions applied together.",
 ).configure { readsRepositoryFiles() }
 registerBuildLogicTestSetTask(
     "component",
@@ -186,10 +194,23 @@
     "Component - each convention applied by id to an in-memory project, the task that generates a plugin module's " +
         "versions, and the test JVM's environment.",
 )
+registerBuildLogicTestSetTask(
+    "integration",
+    "Integration - the Pages workflow's assembly script, run with bash on copies of the repository's files. Linux " +
+        "only; off check, and the root's integrationTest runs it.",
+).configure { readsRepositoryFiles() }
 registerBuildLogicTestSetTask(
     "deterministic",
-    "Deterministic - pure checks of the test sets, their selection, the catalog helpers and the publication " +
-        "convention's signing decision.",
+    "Deterministic - pure checks of the test sets, their selection, the catalog helpers, the publication " +
+        "convention's signing decision and the readers and link rules of the project site's tests.",
 )
+registerBuildLogicTestSetTask(
+    "nonfunctional",
+    "Nonfunctional - the accessibility basics of the project site's pages. Off check; the root's nonfunctionalTest runs it.",
+).configure { readsRepositoryFiles() }
 
-// `test` runs the three sets and is on `check`. It fails on an empty run too.
+// `test` runs the gating, component and deterministic sets and is on `check`; the integration and nonfunctional sets
+// are not selected. It fails on an empty run too.
 tasks.named<Test>("test") {
```

The integration set is registered after the component set and before the deterministic set, the order of R-12. The
deterministic task needs no repository files: its tests of the site's helpers read nothing.

```diff
--- a/build.gradle.kts
+++ b/build.gradle.kts
@@ -1,3 +1,4 @@
 // The root project has no source. It holds the project-wide API reference, one Dokka aggregate over the published
 // modules that render an API reference, the plugin classpath that aggregate needs, and a task for each test set that
-// starts nested builds. Its check also runs build-logic's.
+// starts nested builds. Its check also runs build-logic's tests, and its integrationTest and nonfunctionalTest run
+// build-logic's sets of those names.
@@ -51,6 +52,21 @@
     }
 }
+
+// A task name given at the root selects the tasks of this build's projects, never an included build's. build-logic's
+// integration set, which runs the Pages workflow's assembly script, and its nonfunctional set, which reads the project
+// site's pages, start no nested build, so the root's tasks of those names reach them by a dependency, as the root check
+// reaches build-logic's. The CI job of each set then runs it.
+tasks.named("integrationTest") {
+    dependsOn(gradle.includedBuild("build-logic").task(":integrationTest"))
+    description = "Runs integrationTest in each module that declares the set, and build-logic's integration set. " +
+        "The root project has no tests of its own."
+}
+tasks.named("nonfunctionalTest") {
+    dependsOn(gradle.includedBuild("build-logic").task(":nonfunctionalTest"))
+    description = "Runs nonfunctionalTest in each module that declares the set, and build-logic's nonfunctional set. " +
+        "The root project has no tests of its own."
+}
 //endregion
```

The loop `listOf("integrationTest", "e2eTest", "nonfunctionalTest").forEach { setTask -> tasks.register(setTask) { … } }` is
untouched, so `RootBuildFilesGatingTest`'s reading of it still matches; `tasks.named` finds each lazily registered task,
and its action runs after the loop's, so the description it sets replaces the loop's for these two tasks. `dependsOn`
is each block's first statement, where the tests of [6.6](#66-the-two-existing-tests-that-change) look for it. Each
task's lifecycle line, for example `nonfunctionalTest runs in each module that declares the set: ./gradlew help --task
nonfunctionalTest lists them.`, stays as the loop writes it: `help --task` lists this build's tasks of that name, and
the description names `build-logic`'s. `e2eTest` keeps the loop's description and no dependency: `build-logic` has no
e2e set.

**`RepositoryFiles.kt`** (KDoc and message only, in `build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/`):

```diff
- * The repository root, from the system property `buildframework.repository.dir`, which build-logic's `gatingTest` and
- * `test` tasks set.
+ * The repository root, from the system property `buildframework.repository.dir`, which build-logic's `gatingTest`,
+ * `integrationTest`, `nonfunctionalTest` and `test` tasks set.
@@
-            "buildframework.repository.dir is not set: run the test through build-logic's gatingTest or test task"
+            "buildframework.repository.dir is not set: run the test through build-logic's gatingTest, integrationTest, " +
+                "nonfunctionalTest or test task"
```

### 6.6 The two existing tests that change

**`ConventionIdsGatingTest.kt`** (`gating/buildlogic/`). The class KDoc's clause "every test set folder has its task and is
selected by `test`" becomes "every test set folder has its task, and `test` selects each but the integration and
nonfunctional sets, which are off `check`". The test:

```kotlin
    @JUnitTest
    fun `every set folder under testing has a task in build-logic, and test selects each but integration and nonfunctional`() {
        val sets = repositoryRoot.resolve("build-logic/src/test/kotlin/com/spartanlabs/testing")
            .listFiles(File::isDirectory).orEmpty().map { it.name }.filter { it != "support" }.sorted()
        val script = readRepositoryFile("build-logic/build.gradle.kts")
        // The `test` block, up to its closing brace at the start of a line.
        val testBlock = script.substringAfter("""tasks.named<Test>("test")""").substringBefore("\n}")

        assertEquals(listOf("component", "deterministic", "gating", "integration", "nonfunctional"), sets)
        sets.forEach { set ->
            //language=RegExp
            assertTrue(Regex("""registerBuildLogicTestSetTask\(\s*"$set",""").containsMatchIn(script), "no task for $set")
            // The integration and nonfunctional sets are off `check`, as in every module: `test` does not run them.
            assertEquals(
                set !in setOf("integration", "nonfunctional"),
                """includeTestsMatching("com.spartanlabs.testing.$set.buildlogic.*")""" in testBlock,
                "test's selection of $set",
            )
        }
    }
```

**`RootBuildFilesGatingTest.kt`** (`gating/buildlogic/`): two tests after `the root script has a task for each set that
starts nested builds`, and the class KDoc's clause "and it has a task for each test set that starts nested builds" gains
"and its `integrationTest` and `nonfunctionalTest` depend on build-logic's". The first:

```kotlin
    @JUnitTest
    fun `the root integrationTest depends on build-logic's integrationTest`() {
        assertTrue(
            // `tasks.named("integrationTest") { dependsOn(gradle.includedBuild("build-logic").task(":integrationTest"))`,
            // with any white space around its opening brace and the dependency as the block's first statement. The
            // pattern matches the block as the script has it, so a reformatted block fails this test.
            //language=RegExp
            Regex("""tasks\.named\("integrationTest"\)\s*\{\s*dependsOn\(gradle\.includedBuild\("build-logic"\)\.task\(":integrationTest"\)\)""")
                .containsMatchIn(readRepositoryFile("build.gradle.kts")),
        )
    }
```

The second:

```kotlin
    @JUnitTest
    fun `the root nonfunctionalTest depends on build-logic's nonfunctionalTest`() {
        assertTrue(
            // `tasks.named("nonfunctionalTest") { dependsOn(gradle.includedBuild("build-logic").task(":nonfunctionalTest"))`,
            // with any white space around its opening brace and the dependency as the block's first statement. The
            // pattern matches the block as the script has it, so a reformatted block fails this test.
            //language=RegExp
            Regex("""tasks\.named\("nonfunctionalTest"\)\s*\{\s*dependsOn\(gradle\.includedBuild\("build-logic"\)\.task\(":nonfunctionalTest"\)\)""")
                .containsMatchIn(readRepositoryFile("build.gradle.kts")),
        )
    }
```

### 6.7 The links test

`build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/ProjectSiteGatingTest.kt` (new).

```kotlin
package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.aggregateModules
import com.spartanlabs.testing.support.buildlogic.attributeValues
import com.spartanlabs.testing.support.buildlogic.forEachProjectSitePage
import com.spartanlabs.testing.support.buildlogic.isExternalAddress
import com.spartanlabs.testing.support.buildlogic.isPublishedPath
import com.spartanlabs.testing.support.buildlogic.projectSitePages
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.renderingModules
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
import com.spartanlabs.testing.support.buildlogic.sitePath
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the project site's pages, the `.html` files of `website/`: every relative `href` and `src`, and every
 * absolute path of the not-found page, names something the published site holds (a file of `website/` other than its
 * README, a file of `docs/brand/` under `assets/brand/`, `api/`, and `api/<module>/` only for a module of the root Dokka
 * aggregate that renders pages); the not-found page links by absolute paths only; every in-page link has its target on
 * the same page; the landing page links the API reference of the modules that render pages and of no other, and names
 * no version; and the files that name the site's address name this repository's.
 *
 * A module renders pages when its API dump lists a public declaration: each member of the aggregate applies explicit API
 * mode and the binary-compatibility validator, so a member with an empty dump has nothing to document. The pages are read
 * by their shape, with regular expressions: no HTML parser is on the test classpath. The test starts no build. The
 * readers and the link rules it uses have their own tables in `ProjectSitePagesDeterministicTest`.
 */
class ProjectSiteGatingTest {

    // The modules of the root Dokka aggregate, and those of them that render pages.
    private val aggregate: List<String> = aggregateModules()
    private val rendering: Set<String> = renderingModules()

    // Whether `base/relative` is a file whose name matches in case: GitHub Pages serves from a case-sensitive file system,
    // and the checkout of a developer may not be one.
    private fun isFileOfExactCase(base: File, relative: String): Boolean =
        base.resolve(relative).let { file -> file.isFile && file.canonicalPath.replace('\\', '/').endsWith("/$relative") }

    // Whether the published site holds [path], a path under its root as `sitePath` gives it, a file of `website/` or of
    // `docs/brand/` only when its name matches in case.
    private fun published(path: String): Boolean = isPublishedPath(
        path,
        rendering,
        isSiteFile = { isFileOfExactCase(repositoryRoot.resolve("website"), it) },
        isBrandFile = { isFileOfExactCase(repositoryRoot.resolve("docs/brand"), it) },
    )

    @JUnitTest
    fun `the aggregate has members and some render pages`() {
        assertTrue(aggregate.isNotEmpty(), "the root script lists no dokka(project(...))")
        assertTrue(rendering.isNotEmpty(), "no member of $aggregate has an API dump")
    }

    @JUnitTest
    fun `every relative link and source names something the published site holds`() {
        forEachProjectSitePage { name, text ->
            (attributeValues(text, "href") + attributeValues(text, "src"))
                .filterNot { it.isEmpty() || it.startsWith("#") || isExternalAddress(it) }
                .forEach { target ->
                    val path = assertNotNull(sitePath(target, SITE_ROOT), "$name: $target is outside the site")
                    assertTrue(published(path), "$name: $target is not in the published site")
                }
        }
    }

    @JUnitTest
    fun `the not-found page links by absolute paths, because it is served from any depth`() {
        val text = projectSitePages().getValue("404.html")
        val links = (attributeValues(text, "href") + attributeValues(text, "src"))
            .filterNot { it.startsWith("#") || isExternalAddress(it) }

        assertTrue(links.isNotEmpty())
        assertEquals(emptyList(), links.filterNot { it.startsWith(SITE_ROOT) })
    }

    @JUnitTest
    fun `every in-page link has its target on the same page`() {
        forEachProjectSitePage { name, text ->
            val ids = attributeValues(text, "id").toSet()
            attributeValues(text, "href").filter { it.startsWith("#") && it.length > 1 }.forEach { link ->
                assertTrue(link.removePrefix("#") in ids, "$name: $link has no element with that id")
            }
        }
    }

    @JUnitTest
    fun `the landing page links the API reference of the modules that render pages and of no other`() {
        val links = attributeValues(projectSitePages().getValue("index.html"), "href").filter { it.startsWith("api/") }.toSet()

        assertEquals(setOf("api/") + rendering.map { "api/$it/" }, links)
    }

    @JUnitTest
    fun `the landing page names no version`() {
        // The icons' path data holds digits that read as a version, so the text is read without the svg elements.
        val text = projectSitePages().getValue("index.html").replace(Regex("(?s)<svg\\b.*?</svg>"), "")

        //language=RegExp
        assertNull(Regex("""\d+\.\d+\.\d+""").find(text)?.value, "the page names a version")
        assertFalse("SNAPSHOT" in text)
    }

    @JUnitTest
    fun `the files that name the site's address name this repository's`() {
        val files = listOf("index.html", "404.html", "robots.txt", "sitemap.xml")
            .associateWith { readRepositoryFile("website/$it").replace("\r", "") }
        //language=RegExp
        val address = Regex("""https://spartanlaboratories\.github\.io/([^/"\s<]+)/""")

        files.forEach { (name, text) ->
            assertFalse("bottools" in text.lowercase(), "$name names another repository")
            address.findAll(text).forEach { assertEquals(REPOSITORY, it.groupValues[1], "$name names another site") }
        }
        assertEquals(
            listOf(SITE_ADDRESS, "${SITE_ADDRESS}api/"),
            Regex("<loc>([^<]+)</loc>").findAll(files.getValue("sitemap.xml")).map { it.groupValues[1] }.toList(),
        )
        assertTrue("Sitemap: ${SITE_ADDRESS}sitemap.xml" in files.getValue("robots.txt").lines())
    }

    private companion object {
        const val REPOSITORY: String = "SpartanLabsBuildFramework"
        const val SITE_ROOT: String = "/$REPOSITORY/"
        const val SITE_ADDRESS: String = "https://spartanlaboratories.github.io/$REPOSITORY/"
    }
}
```

The class reads the aggregate, the modules that render pages, the rule for an external address, a link's path under the
site's root and whether the site holds a path through the functions of [6.3](#63-build-logic-test-support), whose tables
are in [6.11](#611-the-tables-of-the-sites-helpers). Of the link classification it keeps only `isFileOfExactCase`, which
reads the file system, and `published`, which hands `isPublishedPath` the case-exact lookups of `website/` and
`docs/brand/`. Every test of the class that turns a target into its path passes the site's root, `sitePath(target,
SITE_ROOT)`, and every test that sets external targets aside uses `isExternalAddress`. The rule passes over white space
before a scheme, as a browser does, so a link written ` https://…` counts as external and is not looked for in the site.

### 6.8 The accessibility test

`build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/buildlogic/ProjectSiteAccessibilityNonFunctionalTest.kt`
(new), modelled on KotlinBottools' test of that name without its link checks, which are the gating test above.

```kotlin
package com.spartanlabs.testing.nonfunctional.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.attributeValues
import com.spartanlabs.testing.support.buildlogic.forEachProjectSitePage
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - the accessibility basics of the project site's hand-written pages, the `.html` files of
 * `website/`: each page declares its language on `<html lang="...">`, has exactly one `<main>` and at least one heading;
 * every `<img>` has an `alt` attribute, empty for a decorative image; every `<button>` has an accessible name, from its
 * text, `aria-label` or `aria-labelledby`; and every id an `aria-controls` names is on the same page.
 *
 * No HTML parser is on the test classpath, so the pages are read by their shape, with regular expressions. The test
 * starts no build and needs no network.
 */
class ProjectSiteAccessibilityNonFunctionalTest {

    @JUnitTest
    fun `each page declares its language and has exactly one main element`() {
        forEachProjectSitePage { name, text ->
            //language=RegExp
            val lang = Regex("""<html\b[^>]*\blang="([^"]*)"""").find(text)?.groupValues?.get(1)
            assertTrue(!lang.isNullOrBlank(), "$name: <html> has no lang value")
            //language=RegExp
            assertEquals(1, Regex("""<main\b""").findAll(text).count(), "$name: not exactly one <main>")
        }
    }

    @JUnitTest
    fun `each page has at least one heading`() {
        forEachProjectSitePage { name, text ->
            //language=RegExp
            assertTrue(Regex("""<h[1-6]\b""").containsMatchIn(text), "$name: no heading")
        }
    }

    @JUnitTest
    fun `every image has an alt attribute`() {
        forEachProjectSitePage { name, text ->
            //language=RegExp
            Regex("""<img\b[^>]*>""").findAll(text).forEach { image ->
                //language=RegExp
                assertTrue(Regex("""\balt="""").containsMatchIn(image.value), "$name: an image has no alt: ${image.value}")
            }
        }
    }

    @JUnitTest
    fun `every button has an accessible name`() {
        forEachProjectSitePage { name, text ->
            //language=RegExp
            Regex("""(?s)<button\b([^>]*)>(.*?)</button>""").findAll(text).forEach { button ->
                val attributes = button.groupValues[1]
                val label = (attributeValues(attributes, "aria-label") + attributeValues(attributes, "aria-labelledby"))
                    .any { it.isNotBlank() }
                //language=RegExp
                val content = button.groupValues[2].replace(Regex("""<[^>]*>"""), "").isNotBlank()
                assertTrue(label || content, "$name: a button has no accessible name: <button$attributes>")
            }
        }
    }

    @JUnitTest
    fun `every id an aria-controls names is on the same page`() {
        forEachProjectSitePage { name, text ->
            val ids = attributeValues(text, "id").toSet()
            attributeValues(text, "aria-controls")
                //language=RegExp
                .flatMap { it.trim().split(Regex("""\s+""")) }
                .filter { it.isNotEmpty() }
                .forEach { id -> assertTrue(id in ids, "$name: aria-controls names $id, which no element has") }
        }
    }
}
```

### 6.9 Prose

**`README.md`.**

1. Building (`:376-379`), the sentence "and also runs `build-logic`'s tests." becomes "and also runs `build-logic`'s gating,
   component and deterministic tests."
2. Building (`:381-386`): after "…`build-catalog` has no code to document." add "The project site serves it at `/api/`
   ([The project site](#the-project-site))."
3. Testing (`:394-399`): after the paragraph that says "runs them", add: "`./gradlew integrationTest` and
   `./gradlew nonfunctionalTest` also run `build-logic`'s own sets of those names, which start no nested build: the
   integration set runs the Pages workflow's assembly script with bash, on Linux alone (on another system its tests are
   reported as skipped), and the nonfunctional set checks the accessibility of the project site's pages."
4. A new section between Continuous integration and Documentation:

```markdown
## The project site

`website/` holds the project site's hand-written landing page: `index.html`, which says that nothing is published yet and
shows no version number, a not-found page, `robots.txt` and `sitemap.xml`, the stylesheet, script and favicon under
`assets/`, and a `README.md` of maintainer notes that is not published. The site is at
<https://spartanlaboratories.github.io/SpartanLabsBuildFramework/>.

`.github/workflows/pages.yml` publishes it on each push to `main` and on demand. A build job renders the API reference
(`./gradlew dokkaGeneratePublicationHtml`), copies `website/` to the site's root, `docs/brand/` to `assets/brand/` and
`build/dokka/html` to `api/`, adds a `.nojekyll` file, and fails if the rendered reference is missing or has no pages for
a module with public API; a deploy job, the only job with the Pages permissions, deploys the result. So `/` is the landing
page and `/api/` is the API reference, which has pages for `build-base`, `build-publishing` and `markers-core`.

The repository's Pages source is a repository setting, set by hand outside the tree:

    gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow

(or Settings > Pages > Build and deployment > Source: GitHub Actions). Until it is set, each push to `main` runs the
workflow and its deploy job fails with "Ensure GitHub Pages has been enabled", and nothing is published. Once it is set,
the next push to `main`, or a run on demand, deploys the site.

`build-logic`'s tests check the workflow and the pages' links, run the workflow's assembly script with
`./gradlew integrationTest`, and check the pages' accessibility with `./gradlew nonfunctionalTest`;
[`CONTRIBUTING.md`](CONTRIBUTING.md#the-project-site) says what a change to the site has to keep.
```

The README's Status section stays as it is: nothing is published. The README's Continuous integration section gains the
sentence "`.github/workflows/pages.yml` is the other workflow: [The project site](#the-project-site)."

**`CONTRIBUTING.md`.**

1. Commands table: after the `:build-logic:check` row, two rows: ``| `./gradlew :build-logic:integrationTest` |
   `build-logic`'s integration set, the Pages workflow's assembly script run with bash on copies of the repository's
   files; Linux only (on another system its tests are reported as skipped), starts no nested build, is not on `check`,
   and runs under the root's `integrationTest` |`` and ``| `./gradlew :build-logic:nonfunctionalTest` | `build-logic`'s
   nonfunctional set, the accessibility of the project site's pages; reads the repository's files, starts no nested build,
   is not on `check`, and runs under the root's `nonfunctionalTest` |``. The `:build-logic:check` row keeps its text (its
   gating, component and deterministic sets). In the nested-build row, "the sets that start nested builds, in each module
   that declares one" gains "; the root `integrationTest` and `nonfunctionalTest` also run `build-logic`'s sets of those
   names".
2. The paragraph on the root's three tasks (`:34-36`), whose second sentence "It runs nothing itself" the dependencies
   make untrue, reads, up to the filtered-run example it introduces: "The root project has a task for each of the three
   sets that start nested builds. It runs no test of its own: it keeps the set's name valid while no module declares the
   set. The root `integrationTest` and `nonfunctionalTest` also depend on `build-logic`'s tasks of those names: a task
   name given at the root does not select an included build's task, so the dependencies are what make the CI jobs of
   those sets run the site's assembly and accessibility tests. The root tasks take no test filter, so a filtered run
   names the module's task:"
3. Continuous integration: the lead sentence names the other workflow ("`.github/workflows/pages.yml` publishes the
   project site: see The project site below; it is not one of the required checks."); the "Three names are a contract"
   bullet's "a ruleset on `main` requires" keeps its text, and a bullet follows it:

   > - **The Pages source is a repository setting too.** `pages.yml` deploys only once the repository's Pages source is
   >   GitHub Actions, which is set by hand outside this tree, like the ruleset:
   >   `gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow`. Until it is
   >   set, the deploy job of each push to `main` fails with "Ensure GitHub Pages has been enabled" and nothing is
   >   published; once it is, the next push to `main` or a run on demand deploys.

   The pin bullet's "change both" reads "change both, in every workflow that uses the action".
4. A new section **The project site** after Continuous integration:

   > ## The project site
   >
   > `website/` is the hand-written landing page, and `.github/workflows/pages.yml` publishes it with the aggregated API
   > reference at `/api/`.
   >
   > - **The assets** (`styles.css`, `site.js`, `favicon.svg`) are copies of KotlinBottools' site assets, so the
   >   organization's project sites look alike. Each site keeps its own copy, so a change made here reaches no other
   >   site. The logo is not committed under `website/`: the workflow copies `docs/brand/` to `assets/brand/`.
   > - **The page carries no version number**, so a version bump leaves it as it is. Its pre-release status is in the five
   >   places `website/README.md` lists; the first release replaces them.
   > - **A module that joins the root Dokka aggregate** and has public API gets a link in the page's table, and its API
   >   dump is added to `readsRepositoryFiles()` in `build-logic/build.gradle.kts`. `ProjectSiteGatingTest` fails for a
   >   module that renders pages and has no link, and for a link to one that renders none. It reads the dumps as they
   >   are on disk, and nothing orders it after the modules' `apiDump`, so `./gradlew apiDump` runs on its own, before
   >   `./gradlew build`.
   > - **The workflow's contract**, held by `PagesWorkflowGatingTest`: `contents: read` at the top and the two deploy
   >   scopes on the deploy job alone; deployments never cancel one another; the assembly step, whose script the test
   >   holds line for line, and which fails when `build/dokka/html/index.html` is missing or a module whose API dump
   >   lists a declaration has no pages there; `include-hidden-files: true`, so `.nojekyll` ships. Its actions are
   >   pinned like `ci.yml`'s.
   > - **The assembly test** (`PagesAssemblyIntegrationTest`) runs that script with bash, as the runner does, on copies
   >   of `website/`, `docs/brand/`, the root script and the API dumps, with a stand-in for the rendered reference, and
   >   checks the files `_site` holds and the script's two failures. It is in `build-logic`'s integration set,
   >   `./gradlew integrationTest` or `./gradlew :build-logic:integrationTest`, and runs on Linux alone: on another
   >   system its tests are reported as skipped, and CI's `Nested builds (integrationTest)` job runs them. A change to
   >   the script changes the workflow test's copy of it too.
   > - **The accessibility test** (`ProjectSiteAccessibilityNonFunctionalTest`) is in `build-logic`'s nonfunctional set:
   >   `./gradlew nonfunctionalTest`, or `./gradlew :build-logic:nonfunctionalTest`. `./gradlew build` does not run it.
   > - **The readers and link rules** these tests share are in `ProjectSitePages.kt`, and their tables of inputs and
   >   outputs are in `ProjectSitePagesDeterministicTest`, which `./gradlew build` runs.
   > - **`site.js` has no test that runs it.** After a change to the page or its assets, check its menu and theme
   >   toggles by hand, as `website/README.md` says.
   > - **Assemble a copy outside the working tree** to look at the site; `website/README.md` says how. The workflow's own
   >   `_site/` is not ignored by Git.
   > - **The Pages source** is the setting named above; read it back with
   >   `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework/pages`.

5. The `build-logic` section gains a sentence: "Its tests are in five sets: gating, component and deterministic run with
   `check`; integration, the Pages workflow's assembly script run with bash on Linux, and nonfunctional, the project
   site's accessibility, are off `check` and run under the root's `integrationTest` and `nonfunctionalTest`."
6. Commit scopes and versioning stay: `docs` and `ci` are scopes already, and "A `build:` or `ci:` change moves no
   version" stays.

**`CHANGELOG.md`**, one entry, last under `### Added`:

```markdown
- The project site: `website/` holds the landing page (the framework's purpose and pre-release state, the CI badge, the
  five modules with their planned plugin ids and coordinates, and links to the API reference, the repository and the
  README), a not-found page and the site's assets; `.github/workflows/pages.yml` publishes it on GitHub Pages on each push
  to `main` and on demand, with the aggregated API reference at `/api/`, the deploy permissions on the deploy job alone,
  deployments that never cancel one another, and a failure when the rendered reference is missing or has no pages for a
  module with public API. The repository's Pages source is a repository setting, set by hand outside the tree.
  `build-logic` gains an integration test set, which runs the workflow's assembly script with bash on Linux, and a
  nonfunctional one, with a test of the pages' accessibility, both off `check` and run by the root's tasks of those
  names; its gating tests check `pages.yml`, its assembly script line for line, and the pages' links, and its
  deterministic tests the readers and link rules those tests share.
```

**`docs/plans/1-jvm-build-framework/12-acceptance-tests/consequences.md`**, section 9, the one-word correction:

```diff
-The sixteen assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and their outcome. Assumption 13 is a
+The sixteen assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and their outcome. Assumption 13 is
 false: the plugin-test job took 19 min 51 s on the pull request's first run on a hosted runner, so the split of
```

Only the word "a" is removed, at the end of line 230; line 231 and every other line of the file stay as they are.

### 6.10 The assembly test

`build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/PagesAssemblyIntegrationTest.kt` (new), the
first class of `build-logic`'s integration set. It reads the script out of `pages.yml` as the runner receives it, the
step's literal block without its ten spaces of indentation, and runs it as the runner runs a step that names no shell on
Linux, `bash -e <file>` ([2.3](#23-outside-world-facts-this-unit-rests-on)), in a temporary copy of the files the script
reads. The stand-in reference has the shape of the real render: an index page, a navigation page and a stylesheet, a
folder of pages for each module that renders pages, and an empty folder for each module of the aggregate that does not.
A stale `_site/` in the copy shows that the script empties the folder first.

```kotlin
package com.spartanlabs.testing.integration.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.aggregateModules
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.renderingModules
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.concurrent.TimeUnit
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import kotlin.test.fail
import org.junit.jupiter.api.condition.EnabledOnOs
import org.junit.jupiter.api.condition.OS
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - the Pages workflow's assembly script, run with bash as the workflow's runner runs it, in a copy of
 * the files it reads: `website/`, `docs/brand/`, the root script and the API dump of each module of the root Dokka
 * aggregate, with a stand-in for the rendered reference under `build/dokka/html` and a stale `_site/`. The site it
 * assembles is `website/` without its root README, `docs/brand/` under `assets/brand/`, the reference under `api/` and an
 * empty `.nojekyll`, and nothing else, each file as its source has it. It fails, naming the page it lacks and publishing
 * no reference, when the reference has no index page and when a module whose dump lists a declaration has no pages; a
 * module whose dump lists nothing, or that has none, needs no pages.
 *
 * The tests run on Linux alone, the system of the workflow's runner: another system's bash, `cp`, `grep` and `sed`, where
 * it has them, can behave differently, so a pass there would say nothing about the runner. On any other system they are
 * reported as skipped. `PagesWorkflowGatingTest` holds the script's text line for line.
 */
class PagesAssemblyIntegrationTest {

    @TempDir lateinit var temporary: File

    // The assembly step's script as the runner receives it: the lines of the step's literal block, without the block's
    // ten spaces of indentation. Empty when the step is missing, which the first assertion of `assemble` reports.
    private val script: String = readRepositoryFile(".github/workflows/pages.yml").replace("\r", "")
        .substringAfter("      - name: Assemble _site\n        run: |\n", "").substringBefore("\n      - ")
        .lines().joinToString("\n", postfix = "\n") { it.removePrefix(" ".repeat(10)) }

    // The modules of the root aggregate that render pages, which have pages in the stand-in reference.
    private val rendering: Set<String> = renderingModules()

    // A copy of what the build job's checkout holds when the step runs, as far as the script reads it, and a stale
    // `_site/`.
    private fun checkout(): File {
        val checkout = temporary.resolve("checkout")
        repositoryRoot.resolve("website").copyRecursively(checkout.resolve("website"))
        repositoryRoot.resolve("docs/brand").copyRecursively(checkout.resolve("docs/brand"))
        repositoryRoot.resolve("build.gradle.kts").copyTo(checkout.resolve("build.gradle.kts"))
        aggregateModules().forEach { module ->
            repositoryRoot.resolve("$module/api/$module.api").takeIf { it.isFile }
                ?.copyTo(checkout.resolve("$module/api/$module.api"))
        }
        val docs = checkout.resolve("build/dokka/html")
        mapOf(
            "index.html" to "<!doctype html><title>API reference</title>",
            "navigation.html" to "<nav></nav>",
            "styles/style.css" to "body { margin: 0; }",
        ).forEach { (path, text) -> docs.resolve(path).writeWithFolders(text) }
        rendering.forEach { module -> docs.resolve("$module/index.html").writeWithFolders("<title>$module</title>") }
        (aggregateModules() - rendering).forEach { module -> docs.resolve(module).mkdirs() }
        checkout.resolve("_site/stale.html").writeWithFolders("stale")
        return checkout
    }

    private fun File.writeWithFolders(text: String) {
        parentFile.mkdirs()
        writeText(text)
    }

    // Runs the script in [checkout] as the runner runs a step's script on Linux, `bash -e <file>`, its output and its
    // errors in one log. A script still running after a minute is stopped, and the test fails with its log so far.
    private fun assemble(checkout: File): Pair<Int, String> {
        assertTrue(script.startsWith("set -euo pipefail\n"), "the assembly step's script, as read: $script")
        val file = temporary.resolve("assemble.sh").apply { writeText(script) }
        val log = temporary.resolve("assemble.log")
        val process = ProcessBuilder("bash", "-e", file.absolutePath).directory(checkout)
            .redirectErrorStream(true).redirectOutput(log).start()

        if (!process.waitFor(60, TimeUnit.SECONDS)) {
            process.destroyForcibly()
            fail("the script did not end within a minute:\n${log.readText()}")
        }
        return process.exitValue() to log.readText()
    }

    // The files under [folder], by their path relative to it, with their bytes.
    private fun filesOf(folder: File): Map<String, ByteArray> = folder.walkTopDown().filter { it.isFile }
        .associate { it.relativeTo(folder).invariantSeparatorsPath to it.readBytes() }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `the site is website without its README, the brand files, the reference and nojekyll, and nothing else`() {
        val checkout = checkout()

        val (exit, log) = assemble(checkout)

        assertEquals(0, exit, log)
        val expected = filesOf(checkout.resolve("website")).filterKeys { it != "README.md" } +
            filesOf(checkout.resolve("docs/brand")).mapKeys { "assets/brand/${it.key}" } +
            filesOf(checkout.resolve("build/dokka/html")).mapKeys { "api/${it.key}" } +
            (".nojekyll" to ByteArray(0))
        val site = filesOf(checkout.resolve("_site"))
        assertEquals(expected.keys, site.keys, log)
        expected.forEach { (path, bytes) -> assertTrue(bytes.contentEquals(site.getValue(path)), "_site/$path differs") }
    }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `the script fails and publishes no reference when the reference has no index page`() {
        val checkout = checkout()
        assertTrue(checkout.resolve("build/dokka/html/index.html").delete())

        val (exit, log) = assemble(checkout)

        assertEquals(1, exit, log)
        assertTrue(log.lines().any { it.startsWith("::error::") && "build/dokka/html/index.html" in it }, log)
        assertFalse(checkout.resolve("_site/api").exists(), log)
    }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `the script fails and publishes no reference when a module with public API has no pages`() {
        val module = assertNotNull(rendering.firstOrNull(), "no module of the aggregate renders pages")
        val checkout = checkout()
        assertTrue(checkout.resolve("build/dokka/html/$module/index.html").delete())

        val (exit, log) = assemble(checkout)

        assertEquals(1, exit, log)
        assertTrue(log.lines().any { it.startsWith("::error::") && "build/dokka/html/$module/index.html" in it }, log)
        assertFalse(checkout.resolve("_site/api").exists(), log)
    }

    @JUnitTest
    @EnabledOnOs(OS.LINUX, disabledReason = RUNNER)
    fun `a module whose API dump lists nothing, or that has none, needs no pages`() {
        val checkout = checkout()
        checkout.resolve("build.gradle.kts")
            .appendText("\ndependencies {\n    dokka(project(\":blank-module\"))\n    dokka(project(\":module-without-dump\"))\n}\n")
        checkout.resolve("blank-module/api/blank-module.api").writeWithFolders("\n")

        val (exit, log) = assemble(checkout)

        assertEquals(0, exit, log)
        assertTrue(checkout.resolve("_site/api/index.html").isFile, log)
        assertFalse(checkout.resolve("_site/api/blank-module").exists(), log)
        assertFalse(checkout.resolve("_site/api/module-without-dump").exists(), log)
    }

    private companion object {
        // Why the tests run on Linux alone.
        const val RUNNER: String = "the Pages workflow runs its assembly script with bash on Ubuntu"
    }
}
```

The two failing cases check that `_site/api` is absent, so the failure stopped the step before the copy; the step then
fails the job, and nothing is uploaded. The first case compares every file of `_site` with its source byte for byte, so a
line added to the script that removes, moves or adds a file fails it: a reference copied into an `api/` folder that
already exists lands at `_site/api/html/`, which this comparison names. The class reads no network and starts no build;
its four tests take a few seconds.

### 6.11 The tables of the site's helpers

`build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/ProjectSitePagesDeterministicTest.kt` (new).
Each test is one helper's table: rows of an input and the output it gives, each row's input in the message of its
assertion. The tables hold the forms HTML allows that today's pages do not use, so the readers stay right when a page
starts to use one.

```kotlin
package com.spartanlabs.testing.deterministic.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.attributeValues
import com.spartanlabs.testing.support.buildlogic.isExternalAddress
import com.spartanlabs.testing.support.buildlogic.isPublishedPath
import com.spartanlabs.testing.support.buildlogic.openingTags
import com.spartanlabs.testing.support.buildlogic.sitePath
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the readers and the link rules the project site's tests share, each as a table of inputs and the
 * output each gives: the values of an attribute however HTML writes it, the opening tags of an element, whether an
 * address can lead off the site, a link's path under the site's root, and whether the published site holds a path. The
 * tests read no file: sets of paths stand in for the site's files.
 */
class ProjectSitePagesDeterministicTest {

    @JUnitTest
    fun `an attribute's value is read in any case, with white space around the equals sign, quoted either way or not at all`() {
        listOf(
            """<a href="x">""" to listOf("x"),
            """<a HREF="x">""" to listOf("x"),
            """<a Href = "x">""" to listOf("x"),
            """<a href='x'>""" to listOf("x"),
            """<a href=x>""" to listOf("x"),
            """<a href=x y>""" to listOf("x"),
            """<a href="">""" to listOf(""),
            """<a href="1"><a href="2">""" to listOf("1", "2"),
            """<a href="x" HREF='y'>""" to listOf("x", "y"),
        ).forEach { (text, values) -> assertEquals(values, attributeValues(text, "href"), text) }
    }

    @JUnitTest
    fun `an attribute's name is matched whole`() {
        listOf(
            Triple("""<div data-id="a" id="b">""", "id", listOf("b")),
            Triple("""<button aria-label="a">""", "label", emptyList<String>()),
            Triple("""<a hreflang="en" href="x">""", "href", listOf("x")),
            Triple("""<use xlink:href="#i">""", "href", listOf("#i")),
            Triple("""<input disabled>""", "disabled", emptyList<String>()),
            Triple("""<p>""", "href", emptyList<String>()),
        ).forEach { (text, name, values) -> assertEquals(values, attributeValues(text, name), "$name of $text") }
    }

    @JUnitTest
    fun `a quoted value is read whole, with the characters that end an unquoted one`() {
        listOf(
            Triple("""<img alt="a > b">""", "alt", "a > b"),
            Triple("""<img alt="a = b">""", "alt", "a = b"),
            Triple("""<a title="it's">""", "title", "it's"),
            Triple("""<a title='say "hi"'>""", "title", "say \"hi\""),
        ).forEach { (text, name, value) -> assertEquals(listOf(value), attributeValues(text, name), "$name of $text") }
    }

    @JUnitTest
    fun `the opening tags of an element are found whole, in any case, past a quoted greater-than sign`() {
        listOf(
            Triple("""<meta a="1"><meta b="2">""", "meta", listOf("""<meta a="1">""", """<meta b="2">""")),
            Triple("""<META charset="utf-8">""", "meta", listOf("""<META charset="utf-8">""")),
            Triple("""<meta content="a > b">""", "meta", listOf("""<meta content="a > b">""")),
            Triple("""<meta content='a > b'>""", "meta", listOf("""<meta content='a > b'>""")),
            Triple("<meta\nname=\"x\">", "meta", listOf("<meta\nname=\"x\">")),
            Triple("""<meta/>""", "meta", listOf("""<meta/>""")),
            Triple("""<link rel="icon"><linkx>""", "link", listOf("""<link rel="icon">""")),
            Triple("""<metadata>""", "meta", emptyList<String>()),
            Triple("""<meta-data x="1">""", "meta", emptyList<String>()),
            Triple("""</meta>""", "meta", emptyList<String>()),
            Triple("""<p>""", "meta", emptyList<String>()),
        ).forEach { (text, name, tags) -> assertEquals(tags, openingTags(text, name), "$name in $text") }
    }

    @JUnitTest
    fun `an address with a scheme, or relative to the scheme, is external, and a path is not`() {
        listOf(
            "https://example.org/" to true,
            "HTTPS://EXAMPLE.ORG/" to true,
            "mailto:someone@example.org" to true,
            "data:image/svg+xml,x" to true,
            "//cdn.example.org/x.js" to true,
            " https://example.org/" to true,
            "assets/styles.css" to false,
            "/SpartanLabsBuildFramework/" to false,
            "#modules" to false,
            "api/" to false,
            "assets/a:b.png" to false,
            "1http://example.org/" to false,
            "" to false,
        ).forEach { (target, external) -> assertEquals(external, isExternalAddress(target), "'$target'") }
    }

    @JUnitTest
    fun `a link becomes its path under the site's root, or null when it leaves the site`() {
        listOf(
            "assets/styles.css" to "assets/styles.css",
            "index.html" to "index.html",
            "" to "index.html",
            "api/" to "api/index.html",
            "api" to "api",
            "page.html#part" to "page.html",
            "page.html?x=1" to "page.html",
            "api/?q=1#top" to "api/index.html",
            "a#b?c" to "a",
            "/SpartanLabsBuildFramework/" to "index.html",
            "/SpartanLabsBuildFramework/assets/styles.css" to "assets/styles.css",
            "/SpartanLabsBuildFramework/api/" to "api/index.html",
            "/other/x" to null,
            "/" to null,
        ).forEach { (target, path) -> assertEquals(path, sitePath(target, "/SpartanLabsBuildFramework/"), "'$target'") }
    }

    @JUnitTest
    fun `the published site holds the site's files but its README, the brand files and the reference's index pages`() {
        val siteFiles = setOf("index.html", "404.html", "assets/styles.css", "README.md", "api/x.html")
        val brandFiles = setOf("logo.png")
        val rendering = setOf("build-base", "markers-core")

        listOf(
            "index.html" to true,
            "assets/styles.css" to true,
            "missing.html" to false,
            "README.md" to false,
            "assets/brand/logo.png" to true,
            "assets/brand/other.png" to false,
            "api/index.html" to true,
            "api/build-base/index.html" to true,
            "api/build-jvm-library/index.html" to false,
            "api/build-base/com/example/index.html" to false,
            "api/x.html" to false,
            "../build.gradle.kts" to false,
            "assets/../README.md" to false,
        ).forEach { (path, held) ->
            assertEquals(held, isPublishedPath(path, rendering, siteFiles::contains, brandFiles::contains), path)
        }
    }
}
```

`escapeHtml` and the highlighters of `site.js` get no table: no JavaScript engine is on the test classpath, and they run
only on blocks these pages do not have ([4](#4-non-goals)).

## 7. Logging events

R-30 asks for logging at lifecycle events, data flows and failure states. The code here is a workflow and tests.

| Event | Level | Where |
|---|---|---|
| The aggregated Dokka output is missing: `::error::No Dokka output found - expected build/dokka/html/index.html`, then exit 1 | error (an annotation of the run) | the assembly step |
| A module whose API dump lists a declaration has no pages in the output: `::error::No API reference for <module> - expected build/dokka/html/<module>/index.html`, then exit 1 | error (an annotation of the run) | the assembly step |
| The API reference is taken from `build/dokka/html` | info (`echo "Publishing the API reference from $docs"`) | the assembly step |
| The Gradle run of the aggregate and its failure's cause | `--stacktrace` on the command | the build job |
| The deployment's page URL, and `deploy-pages`' failure message (including "Ensure GitHub Pages has been enabled") | the action's own output; the URL is the environment's | the deploy job |

The tests log nothing: an assertion's message carries what failed, naming the page, the target, the line or the table's
input, and the assembly test's carry the script's output. The root tasks' own lifecycle lines are unchanged.

## 8. Documentation impact

- **Level 1.** The comments of `pages.yml` (the Pages source and its command, the permissions, the concurrency, the pins,
  the JDK, the assembly's steps and its check of the modules' pages, the dotfiles); the KDoc of `PagesWorkflowGatingTest`,
  `ProjectSiteGatingTest`, `ProjectSiteAccessibilityNonFunctionalTest`, `PagesAssemblyIntegrationTest`,
  `ProjectSitePagesDeterministicTest` and of the nine support functions (each with `@param`, `@return` and `@throws` as it
  has them); the comments of the root script (its header, the dependencies') and the descriptions of the root
  `integrationTest` and `nonfunctionalTest`; the comments of `build-logic/build.gradle.kts` (the region comment, the
  inputs, the `test` comment, the descriptions of the set tasks it adds or changes); the KDoc of `repositoryRoot` and its
  message; the class KDoc of `ConventionIdsGatingTest` and `RootBuildFilesGatingTest`.
- **Level 2.** None. No KDoc of a published module changes, and the aggregate renders as it does today. The site serves
  the reference; it does not alter it.
- **Level 3.** The landing page itself (R-11 puts the hand-written landing page at this level); `website/README.md`;
  `README.md` (R-135 requires the update: the change adds a workflow, a folder, two test sets and their commands to what
  lands on `main`); `CONTRIBUTING.md`; the root `CHANGELOG.md`'s entry; this unit's folder (this plan, then
  `consequences.md` and `final-implementation.md` when the work is recorded, R-138); the one-word correction in
  `12-acceptance-tests/consequences.md`. When the build is recorded as built, the parent architecture gets a dated
  callout at sections 5 and 6.11 (the site's checks, the integration and nonfunctional sets of `build-logic`, the root
  dependencies); that belongs to the as-built record, not to the implementation's change.
- **Level 4.** `docs/dashboards/` draws `project-site` as planned; it is brought to the build when the work is recorded as
  built (R-136), and no stage of this unit writes it. The work boards under `docs/plans/` are the tooling's.
- **Moves with the change:** CONTRIBUTING's `:build-logic:check` row, its nested-build row and its paragraph on the
  root's tasks, the README's Building sentence ("also runs `build-logic`'s tests") and its Testing paragraph, the region
  comment of `build-logic/build.gradle.kts` and the deterministic task's description, and `RepositoryFiles.kt`'s KDoc
  and message.

## 9. Test plan

### 9.1 The tests

Every class below starts no build, and each fails when its rule is broken. All but `PagesAssemblyIntegrationTest`, which
runs bash in a temporary folder, read text alone.

| Set | Package | Path (under `build-logic/src/test/kotlin/com/spartanlabs/testing/`) | Class | Behaviours locked down |
|---|---|---|---|---|
| gating | `gating.buildlogic` | `gating/buildlogic/` | `PagesWorkflowGatingTest` (new, 9 tests) | triggers are a push to `main` and `workflow_dispatch` alone; `contents: read` at the top, and the only `write` lines of the file are `pages: write` and `id-token: write`, in the deploy job's own block, with exactly two `permissions:` keys; `cancel-in-progress: false` in the group `pages`, one `concurrency:`; the one Gradle command is `RepositoryBuild.DOKKA_PUBLICATION_TASK --stacktrace`, none in the deploy job, JDK `RepositoryBuild.JDK_TOOLCHAIN`, checkout without credentials; a limit on each of the two jobs; the assembly script, its non-blank lines trimmed, exactly the 21 lines of [6.4](#64-the-pages-workflow-test), so a line added, removed or changed fails; the upload's `path: _site` and `include-hidden-files: true` after the assembly; the deploy job's `needs: build`, environment `github-pages` with the page URL and `actions/deploy-pages`; the header names the Pages source and its command |
| gating | `gating.buildlogic` | `gating/buildlogic/` | `ProjectSiteGatingTest` (new, 7 tests) | the aggregate has members and some render pages; every relative `href`/`src` names a file of `website/` (not the README) in exact case, `assets/brand/<f>` of `docs/brand/`, `api/`, or `api/<module>/` of a rendering member; the not-found page's links are all absolute; every in-page `#id` link has its target; the landing page's API links are `api/` and one for each rendering module; no version and no `SNAPSHOT` outside its `<svg>`; the address and the sitemap and robots entries are this repository's and no file names `bottools`; the aggregate, the rendering modules and the link rules are read through `ProjectSitePages.kt` |
| gating | `gating.buildlogic` | `gating/buildlogic/` | `ConventionIdsGatingTest` (changed, one test) | the set folders are `component`, `deterministic`, `gating`, `integration`, `nonfunctional`; each has a registered task; `test` selects each but `integration` and `nonfunctional` |
| gating | `gating.buildlogic` | `gating/buildlogic/` | `RootBuildFilesGatingTest` (changed, 2 tests added) | the root `integrationTest` depends on build-logic's `:integrationTest`, and the root `nonfunctionalTest` on build-logic's `:nonfunctionalTest`, each as its block's first statement (the version-line test of the same class runs with them: both lines at `1.0.0-SNAPSHOT`) |
| integration | `integration.buildlogic` | `integration/buildlogic/` | `PagesAssemblyIntegrationTest` (new, 4 tests; Linux alone, skipped elsewhere) | the script read from `pages.yml`, run with `bash -e` on copies of `website/`, `docs/brand/`, the root script and the dumps and on a stand-in reference: `_site` holds exactly `website/` without its README, `docs/brand/` under `assets/brand/`, the reference under `api/` and an empty `.nojekyll`, byte for byte, and no stale file; with no `build/dokka/html/index.html`, exit 1, an `::error::` line naming it, no `_site/api`; with no pages for the first rendering module, exit 1, an `::error::` line naming `build/dokka/html/<module>/index.html`, no `_site/api`; a module of the aggregate with a blank dump, or none, needs no pages: exit 0 and no folder for it |
| deterministic | `deterministic.buildlogic` | `deterministic/buildlogic/` | `ProjectSitePagesDeterministicTest` (new, 7 tests) | the tables of [6.11](#611-the-tables-of-the-sites-helpers): `attributeValues` in any case, with white space around `=`, quoted either way or not, empty, repeated; its name matched whole (`data-id`, `aria-label`, `hreflang`, `xlink:href`, no value); a quoted value kept whole with `>`, `=` and the other quote; `openingTags` whole, in any case, past a quoted `>`, across a line, self-closed, not `<metadata>`, `<meta-data>`, `</meta>` or `<linkx>`; `isExternalAddress` for schemes in any case, `mailto:`, `data:`, `//`, leading white space, and not for paths, a colon after a slash, a digit first or the empty string; `sitePath` for files, folders, queries, fragments, the site's root and paths outside it; `isPublishedPath` for site files, the README, the brand files, `api/index.html`, a rendering and a non-rendering module, a deeper page, a file of `website/api/` and `..` |
| nonfunctional | `nonfunctional.buildlogic` | `nonfunctional/buildlogic/` | `ProjectSiteAccessibilityNonFunctionalTest` (new, 5 tests) | each page's `<html lang>` and exactly one `<main>`; a heading on each page; an `alt` on every `<img>`; an accessible name on every `<button>`; every `aria-controls` target on its page |
| (support) | `support.buildlogic` | `support/buildlogic/` | `ProjectSitePages.kt` (new) and `RepositoryFiles.kt` (KDoc and message) | helpers. The pure ones have their tables in `ProjectSitePagesDeterministicTest`; `projectSitePages`, `forEachProjectSitePage`, `aggregateModules` and `renderingModules`, which read the repository, are exercised by the gating, integration and nonfunctional classes above, and an empty `website/` fails them |

**What breaks and is fixed in this change:** `ConventionIdsGatingTest`'s one test, which would fail on the new
`integration` and `nonfunctional` folders as written; nothing else reads the set folders. `WorkflowsGatingTest` passes
as it is and now also reads `pages.yml`: its pin test and its `setup-gradle` test. A page that breaks a rule: a link to
`api/build-jvm-library/`, a link to a file that is not in `website/`, a not-found link without the prefix, a duplicate
`<main>`, an `<img>` without `alt`, an unnamed `<button>`, an `aria-controls` with no target, a version number on the
page, a `bottools` left from the template, a missing `include-hidden-files`, a deploy scope on the build job, a
cancelling concurrency group. A script that breaks a rule: a line added to the assembly, such as one that removes
`_site/api`; a copy that leaves out, moves or adds a file; a check that lets a missing index page or a module's missing
pages through; a check that asks a blank dump for pages. A reader that breaks a row: a form of an attribute it misses, a
name it matches inside another, a tag it cuts at a quoted `>`, an address it misclassifies, a path it maps wrongly.

### 9.2 Runs (R-1025)

Only tests that exercise the change run. The nested-build suites of the modules the change leaves untouched are not run.

| Stage | Command | Why it exercises the change |
|---|---|---|
| `workflow` | `./gradlew :build-logic:gatingTest --tests '*PagesWorkflowGatingTest' --tests '*WorkflowsGatingTest'` | The new test, with its copy of the script, and the pin test that now reads `pages.yml`. |
| `checks` | `./gradlew :build-logic:gatingTest :build-logic:deterministicTest :build-logic:nonfunctionalTest :build-logic:integrationTest` | The new and changed tests of the gating set (the whole set, since the root-files and convention-id tests changed), the deterministic set with its new tables, the new nonfunctional set, and the new integration set. On Windows or macOS the integration set's four tests are reported as skipped and the task passes, which shows its wiring: the filter matches, and a run of skipped tests is not an empty one. |
| `verification` | `./gradlew :build-logic:check` | `build-logic`'s own `test`: the gating, component and deterministic sets, which the build script's change touches. |
| `verification` | `./gradlew integrationTest nonfunctionalTest --dry-run` | Shows `:build-logic:integrationTest` and `:build-logic:nonfunctionalTest` among the tasks the root's select, beside the modules' own. Runs nothing. |
| `verification` | `./gradlew dokkaGeneratePublicationHtml`, then the assembly step by hand in a scratch copy | The workflow's own assembly, against the real output. |
| `verification` | The two failure cases and the blank-dump case in the scratch copy | No index page, and no pages for `markers-core`: each fails with its `::error::` line and exit 1, and writes no `api/`. A module added to the copied root script with a blank dump, and one with none: exit 0. |
| `verification` | `./gradlew :test-harness:integrationTest --tests 'com.spartanlabs.testing.integration.buildlogic.*' :test-harness:nonfunctionalTest --tests 'com.spartanlabs.testing.nonfunctional.buildlogic.*'` | The only nested-build run. `test-harness`'s tests of `build-logic`'s conventions copy `build-logic/build.gradle.kts` into their sample builds, so they compile and run the edited script where `website/` and the API dumps do not exist (assumption S6). The harness's other nested-build tests read no part of the change and do not run. |

The integration set's first run on Linux is CI's `Nested builds (integrationTest)` job on the pull request, on
`ubuntu-latest`, where JUnit runs its four tests. The required check `Plugin tests (TestKit)` passes only when every
`Nested builds` job does, so the pull request merges only once they pass ([13](#13-sequencing-and-follow-ups), step 6).

`./gradlew build` and the other modules' sets are not run: no module's code changes. The module-level proof that nothing
else moved is that `ci.yml`, the root aggregate, `docs/brand/`, `docs/dokka/styles/` and `gradle.properties` are
byte-identical to the baseline (`git diff --stat main -- <those paths>` is empty), and that the aggregate's output is read,
not changed, by the assembly.

**The local assembly and its failure cases** run in a scratch directory outside the working tree, so no `_site/` and no
`assets/brand/` appears in the tree, and no deliberate break is made in it. On Windows, Git Bash runs them; that run
shows the script against the real render, and the integration test's run on Linux is the one that stands for the
runner:

```bash
scratch="$(mktemp -d)"                       # outside the repository
mkdir -p "$scratch/docs" "$scratch/build/dokka"
cp -R website "$scratch/website"
cp -R docs/brand "$scratch/docs/brand"
cp build.gradle.kts "$scratch/"
for module in build-base build-jvm-library build-publishing markers-core; do
  mkdir -p "$scratch/$module/api" && cp "$module/api/$module.api" "$scratch/$module/api/"
done
cp -R build/dokka/html "$scratch/build/dokka/html"
# the step's script, read from the workflow so the run is of what the workflow holds
awk '/name: Assemble _site/{f=1;next} f&&/run: \|/{g=1;next} g&&/^      - /{exit} g{sub(/^          /,"");print}' \
  .github/workflows/pages.yml > "$scratch/assemble.sh"
(cd "$scratch" && bash -e assemble.sh)       # expect: exit 0
# expect in "$scratch/_site": index.html, 404.html, robots.txt, sitemap.xml, assets/styles.css, assets/site.js,
# assets/favicon.svg, assets/brand/spartan-laboratories-logo.png, api/index.html, api/build-base/index.html,
# api/build-publishing/index.html, api/markers-core/index.html, .nojekyll; and no README.md
mv "$scratch/build/dokka/html/markers-core/index.html" "$scratch/markers-core-index.html" && rm -rf "$scratch/_site"
(cd "$scratch" && bash -e assemble.sh); echo "exit $?"   # expect: the ::error:: line naming markers-core, exit 1, no _site/api
mv "$scratch/markers-core-index.html" "$scratch/build/dokka/html/markers-core/index.html"
printf '\ndokka(project(":blank-module"))\ndokka(project(":module-without-dump"))\n' >> "$scratch/build.gradle.kts"
mkdir -p "$scratch/blank-module/api" && printf '\n' > "$scratch/blank-module/api/blank-module.api" && rm -rf "$scratch/_site"
(cd "$scratch" && bash -e assemble.sh); echo "exit $?"   # expect: exit 0, no _site/api/blank-module or module-without-dump
rm "$scratch/build/dokka/html/index.html" && rm -rf "$scratch/_site"
(cd "$scratch" && bash -e assemble.sh); echo "exit $?"   # expect: the ::error:: line, exit 1, no _site/api
```

The first run is also the place to look at `_site/index.html` in a browser (the page's layout in both themes, its table, its
links) and to try `site.js`'s two toggles ([9.3](#93-what-cannot-be-automated)), which no test sees.

### 9.3 What cannot be automated

- **The deployment** itself, and the Pages environment: only once the Pages source is set, and by a run of `pages.yml` on
  `main`. The integration test runs the assembly's script on Linux before the merge, on a stand-in reference; the first
  hosted run of the build job is the first run of the script on the real render on a runner, where its check of the
  modules' pages holds assumption S1.
- **The live site's rendering**: the layout in both themes, the not-found page being served (assumption S2), the logo, the
  badge, the Dokka reference under `/api/`. Dokka's own pages and the links between them are Dokka's output, copied as
  it is; no test crawls them.
- **`site.js`'s behaviour.** No JavaScript engine or DOM is on the test classpath ([4](#4-non-goals)). By hand, on the
  local copy of [9.2](#92-runs-r-1025) and on the live site after the first deployment: at a phone's width the menu
  button opens and closes the menu, and its `aria-expanded` follows; the theme button switches the theme, and a reload
  keeps the choice.
- **YAML validity and GitHub's workflow schema.** No parser or schema is on the test classpath; an invalid file shows as a
  workflow-file error with no jobs, on the first run on `main`.
- **The Pages source's state.** It is a setting outside the tree; the read-back command of
  [5.6](#56-the-pages-source) checks it.
- **Contrast, focus order and a screen reader's reading**: the accessibility test holds the basics only.

## 10. Risks and edge cases

- **Until the Pages source is set, every push to `main` shows a red deploy job**, with the message of [5.6](#56-the-pages-source).
  The build job is green, nothing is published, and the workflow is not a required check. The README, CONTRIBUTING and the
  workflow's header say so.
- **The first hosted run is after the merge.** `pages.yml` has no pull-request trigger, and a run on demand needs the file
  on `main`, so the build job runs on a runner for the first time on `main`. Its command is the `API docs (Dokka)` job's,
  its assembly script runs on Linux in the pull request's `Nested builds (integrationTest)` job, and it runs on the real
  render locally first; a fault is fixed in a follow-up change.
- **The integration tests run on Linux alone.** On Windows or macOS, `./gradlew integrationTest` reports the four as
  skipped, so a developer there who changes the script learns of a failure from the pull request's
  `Nested builds (integrationTest)` job, which runs them on `ubuntu-latest` and fails the required
  `Plugin tests (TestKit)` check with it. The gating test's copy of the script fails on every system first.
- **A change of Dokka's layout.** The tests before the merge see the stand-in reference, which has the layout of
  today's render. A Dokka update that puts a module's pages elsewhere fails the deployment's assembly with `::error::`
  naming the module, after the merge: the site stays as it was, and the next deployment after the fix publishes.
- **The 404 of `/api/build-jvm-library/`.** The aggregate holds an empty folder for it; the artifact carries it and Pages
  serves nothing there. The page links only the three rendering modules, and the link test enforces it.
- **A module gains public API.** `ProjectSiteGatingTest` fails until the page links it and `build-logic/build.gradle.kts`
  names its dump: the intended prompt, written in CONTRIBUTING. Conversely, the root-files test's literal member list
  fails first for a new member.
- **The API dumps are read across builds.** They are inputs of `build-logic`'s test tasks and outputs of each module's
  `apiDump`, a task of the main build. No dependency orders the two, so a run that has both, `./gradlew apiDump build`,
  reads the dumps in no set order; CONTRIBUTING has `apiDump` run on its own. Gradle 9.7.1 reports nothing for such a
  run. Gradle 9.8 and later report a task that uses another build's output without a declared dependency as a
  deprecation, and Gradle 10 makes it an error, so after an upgrade that run warns, and then fails. No CI job runs
  `apiDump`.
- **A moved Dokka output** (a directory or a name that changes with a Dokka move) fails the assembly with `::error::`; no
  fallback search hides it.
- **A folder `website/api/`** would make `cp -R` put the reference at `_site/api/html/`, under the existing folder. No
  such folder exists; the link test does not count its files as published, and the assembly test's comparison of
  `_site` names the difference.
- **`.nojekyll`.** A safeguard today; without `include-hidden-files: true` it would be dropped silently, which the test
  holds.
- **Case.** A link whose case differs from the file passes on a case-insensitive checkout and breaks on the case-sensitive
  site; the test compares the file's canonical name, so it fails there too. A repository reached through a symbolic link
  inside the checked path could make the canonical path differ; the test then fails loudly, not silently.
- **The integration and nonfunctional sets are off `check`.** `./gradlew build` runs neither the assembly test nor the
  accessibility test; a developer who edits the page or the workflow gets the gating tests and the helpers' tables at
  `build`, and the other two from `integrationTest` and `nonfunctionalTest` or in CI. CONTRIBUTING says so. The CI jobs
  `Nested builds (integrationTest)` and `Nested builds (nonfunctionalTest)` keep their names, so the ruleset's required
  names do not change, and each job gains seconds, not minutes.
- **Edits of `build-logic/build.gradle.kts` re-run `test-harness`'s nested-build tests** that copy it (their inputs), as in
  every earlier edit of it; the verification runs the two packages that read the script.
- **The theme's storage key** `webtools-theme` is shared with WebTools' and KotlinBottools' sites, the other two project
  sites on the origin `spartanlaboratories.github.io`: a visitor's choice follows them across the three. MyGameTools'
  site, on another origin, has a key of its own.
- **The site's addresses are a public surface (R-132).** `/` and `/api/` are linked from other sites (the organization's
  page will link them at the first release). They are not moved by this change; a later move is a break for those links.
- **`_site/` is not ignored by Git.** The workflow writes it in a runner's checkout, where it is harmless; a developer who
  runs the assembly in the tree could commit it. The local runs here, and `website/README.md`, assemble outside the tree;
  an ignore entry is not added, because it would hide a stray directory that a scratch copy avoids.
- **Line endings.** `* text=auto` normalizes the copies on commit; every test removes `\r`.
- **Hardware fault of the work machine.** No deliberate break-it experiment is made in the working tree; the failure case
  runs in a scratch copy. `hs_err_pid*.log` and `replay_pid*.log` files are never committed.
- **Cross-repository.** None changes. This unit copies KotlinBottools' site; WebTools' and MyGameTools' sites hold their
  own copies of the same file set ([2.2](#22-what-the-landed-units-hand-this-one)). None of them reads this repository,
  and each site keeps its own copy, so a change to this site's assets reaches no other site ([6.9](#69-prose)).
- **Concurrency.** The group `pages` queues deployments; a newer push to `main` waits for the one in flight.

## 11. Version control

- **Branch:** `feat/issue-13-project-site`, which exists and is checked out; this plan proposes no other.
- **What lands together, and its type** (each unit builds and passes the tests it carries; the commits are made through the
  repository's version-control process; none names a commit hash or a pull request):

  | Unit | Type | Holds |
  |---|---|---|
  | The site's files | `docs:` | stage `site`: everything under `website/`. The landing page is level 3 documentation (R-11), and no test reads it yet. |
  | The workflow with its test | `ci:` | stage `workflow`: `pages.yml` and `PagesWorkflowGatingTest.kt`. The test reads the workflow and holds its assembly script line for line, so they go together; the workflows folder is an input already. |
  | The integration and nonfunctional sets and the site's checks | `build(build-logic):` | stage `checks`: `build-logic/build.gradle.kts`, the root `build.gradle.kts`, the support files, `ProjectSiteGatingTest.kt`, `ProjectSiteAccessibilityNonFunctionalTest.kt`, `PagesAssemblyIntegrationTest.kt`, `ProjectSitePagesDeterministicTest.kt`, and the two changed tests. They land as one unit: the convention-ids test needs the `integration` and `nonfunctional` folders, each set's task fails on an empty run so it needs its test, and the tests read the support file and the declared inputs. |
  | The prose and the correction | `docs:` | stage `prose`: `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and the one word of `12-acceptance-tests/consequences.md`. |
  | The unit's documents | `docs:` | this plan, then `consequences.md` and `final-implementation.md` with the parent architecture's callouts. |

  A fault found by the verification is fixed in a commit of its own, typed for what it fixes.
- **No version moves.** `docs:`, `ci:` and `build:` change nothing a consumer of a published artifact sees. Both lines stay at
  `1.0.0-SNAPSHOT`.
- **Kept out of every commit above:** the board files the repository's tooling wrote, which are already in the working tree:
  `docs/plans/**/dashboard.html`, `plan.js` and `plan.json` (including those of `12-acceptance-tests/` and of this unit's
  own folder), `docs/plans/board.js`, `docs/plans/board.json` and `docs/plans/index.html`. They go in commits of their own.
  `hs_err_pid*.log` and `replay_pid*.log` files are never committed.
- **Trailer.** Each commit carries the attribution trailer the repository's commit guidelines ask for, as the committer adds
  it.

## 12. Interfaces with sibling units

Each unit is named by its slug and issue. "From here" is what this unit provides and fixes; "to here" is what it
expects, pinned to the code as built. The units are those of the architecture's [section 11](../architecture.md#11-decomposition).

- **`repository-build` ([#3][i3]), landed.**
  - *To here:* the root aggregate at `build/dokka/html` with its four members (`build.gradle.kts:17-20`), name, theme and
    footer `&copy; 2026 Spartan Laboratories` (`build.gradle.kts:24-33`); `docs/brand/spartan-laboratories-logo.png` and
    `docs/dokka/styles/dokka-styles.css`; `RepositoryBuild.JDK_TOOLCHAIN` (`RepositoryBuild.kt:15`) and
    `DOKKA_PUBLICATION_TASK` (`:55`); `readRepositoryFile` and `repositoryRoot` (`RepositoryFiles.kt:14-30`);
    `readsRepositoryFiles()` and `registerBuildLogicTestSetTask` (`build-logic/build.gradle.kts:140-176`); the root `check`
    that depends on build-logic's (`build.gradle.kts:56`).
  - *From here:* the site consumes the aggregate, theme, footer and branding files unchanged. It adds one input family to
    `readsRepositoryFiles()`, a fourth and a fifth set task and two root dependencies, and rewords the region and header
    comments.
- **`ci` ([#5][i5]), landed.**
  - *To here:* the pin test and the `setup-gradle` test of `WorkflowsGatingTest` (`:167-184`) read every workflow file, so
    `pages.yml`'s five actions are under them from the day it exists; the three required job names and `ci.yml` stay as they
    are; the root `integrationTest`, `e2eTest` and `nonfunctionalTest` tasks (`build.gradle.kts:42-52`); the matrix job
    `Nested builds (<set>)` running `./gradlew <set> --continue --stacktrace`.
  - *From here:* `ci.yml` is unchanged. The `integrationTest` and `nonfunctionalTest` legs of the matrix run
    `build-logic`'s new sets through the root dependencies, on `ubuntu-latest`, with no change to the workflow or to a
    required check. `pages.yml` states its own permissions and is not a required check; `PagesWorkflowGatingTest` reads
    `pages.yml` alone, as `WorkflowsGatingTest`'s other tests read `ci.yml` alone.
- **`base-plugin` ([#6][i6]), landed.** *To here:* `:build-base` is an aggregate member with a non-blank API dump, so its
  pages are served at `/api/build-base/`. *From here:* the page links it.
- **`jvm-library-plugin` ([#7][i7]), landed.** *To here:* `:build-jvm-library` is a member with an empty dump
  (`build-jvm-library/api/build-jvm-library.api`, 0 bytes) and an empty folder in the aggregate; its README section is what
  its row says. *From here:* the page links no API for it; if the module ever gains public API, `ProjectSiteGatingTest`
  asks for the link.
- **`publishing-plugin` ([#8][i8]), landed.** *To here:* `:build-publishing` renders pages; its README section is what its
  row says. *From here:* the page links `/api/build-publishing/`.
- **`publication-checks` ([#9][i9]), landed.** *To here:* nothing beyond its README text. *From here:* nothing.
- **`version-catalog` ([#10][i10]), landed.** *To here:* `build-catalog` is not in the aggregate and has no code to
  document; its coordinates are `io.github.spartanlaboratories:build-catalog`. *From here:* the page shows a dash in its API
  cell and says why.
- **`markers` ([#11][i11]), landed.** *To here:* `:markers-core` renders pages (`markers-core/api/markers-core.api`, 131
  bytes); its version line is `markersVersion`; `markers-core/CHANGELOG.md`. *From here:* the page links
  `/api/markers-core/` and says it has its own version line; `markers-core/CHANGELOG.md` is unchanged.
- **`acceptance` ([#12][i12]), landed.** *To here:* `acceptance-tests` is not in the aggregate; its consequences document is
  the file that takes the one-word correction. *From here:* the one word of its `consequences.md` section 9 ("Assumption 13
  is a false:" reads "Assumption 13 is false:"), and nothing else of that file. Its measurement of the nested-build jobs is
  not changed by `build-logic`'s two sets, which take seconds.
- **`first-release` ([#14][i14]), not landed; it takes the site.** *From here:* at the first release it replaces the
  page's pre-release status and its "planned" marks with the released state, and only these elements of
  `website/index.html` carry them: (1) the `description` and `og:description` metas, (2) the hero's `<p class="eyebrow">`,
  (3) the hero's `<p class="lede">`, (4) the `<p class="section-lede">` of `#modules`, (5) the table header "Planned plugin
  id or coordinates"; `website/README.md` names the same five and changes with them. The page carries no version number,
  so the version lines moving to `1.0.0` change nothing else on it, and `ProjectSiteGatingTest` (which asserts no version and
  says nothing of the release status) stays true. `pages.yml`, the site's address and the link set need no change. *To here:* the
  README's account of how a library applies the framework is its own; the page does not copy it. The organization page's
  card is a follow-up of the release ([13](#13-sequencing-and-follow-ups)).
- **F9 (the theme shipped with the framework) and F3 (the root block of a multi-module library)**, follow-ups of the
  architecture: the theme files stay at R-104's paths and nothing here moves them.

## 13. Sequencing and follow-ups

### Stages

The stages land in order on the one branch. `site` first, because the checks read it; `workflow` before `checks`; `prose` after
the checks, since its text names them.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `site` | The site's files | `website/` holds the landing page, the not-found page, the crawler files, the three assets and the maintainers' README. | work | `site-assets: Copy the stylesheet, script and favicon`; `site-pages: Write the landing page and the not-found page`; `site-crawlers: Write robots.txt and sitemap.xml`; `site-readme: Write website/README.md` |
| `workflow` | The Pages workflow | `pages.yml` builds the site and deploys it, failing when the reference or a module's pages are missing, and a gating test holds its permissions, concurrency, command, assembly script line for line and deploy job. | work | `workflow-yml: Write pages.yml`; `workflow-guard: Check each module's pages in the assembly`; `workflow-test: Write PagesWorkflowGatingTest`; `workflow-pin: Hold the assembly script line for line` |
| `checks` | The site's checks and their wiring | `build-logic` has an integration and a nonfunctional set off `check`, the root's tasks of those names reach them, the pages' links and accessibility are tested, the assembly script is run with bash, and the shared readers and link rules have their tables. | work | `checks-support: Write the support file`; `checks-wiring: Register the set, declare the inputs, add the root dependency`; `checks-links: Write ProjectSiteGatingTest`; `checks-accessibility: Write ProjectSiteAccessibilityNonFunctionalTest`; `checks-existing: Change the two existing tests and the support KDoc`; `checks-tables: Move the link rules into the support file and write ProjectSitePagesDeterministicTest`; `checks-assembly: Register the integration set, add its root dependency and write PagesAssemblyIntegrationTest` |
| `prose` | The prose | The README, CONTRIBUTING and the CHANGELOG describe the site and its checks, and the one-word correction is made. | work | `readme: Write the README's part`; `contributing: Write CONTRIBUTING's part`; `changelog: Write the CHANGELOG entry`; `correction: Correct the word in the acceptance-tests records` |
| `verification` | Verification | The checks pass, the assembly makes the site from the rendered reference, its failure cases fail and a blank dump passes in a scratch copy, the integration set runs on Linux in the pull request, and no setting was touched. | check | `verify-gating: Run the gating and nonfunctional tests of build-logic`; `verify-check: Run build-logic's check`; `verify-dry-run: Show the root nonfunctionalTest reaching build-logic's`; `verify-assembly: Render the reference and run the assembly in a scratch copy`; `verify-failure: Run the missing-output case in a scratch copy`; `verify-guard: Run the module-pages and blank-dump cases in a scratch copy`; `verify-integration: Run the integration set, skipped off Linux, and see it pass in the pull request`; `verify-harness: Run the harness's tests that copy the build script`; `verify-unchanged: Show the unchanged files and both version lines` |

### Order

1. `site`. Nothing runs: no test reads the files yet. Open `index.html` locally from a scratch copy.
2. `workflow`. `./gradlew :build-logic:gatingTest --tests '*PagesWorkflowGatingTest' --tests '*WorkflowsGatingTest'`.
3. `checks`. `./gradlew :build-logic:gatingTest :build-logic:deterministicTest :build-logic:nonfunctionalTest
   :build-logic:integrationTest` (on Windows or macOS the integration set's tests are reported as skipped).
4. `prose`. Nothing runs; the links resolve.
5. `verification`: `./gradlew :build-logic:check`; `./gradlew integrationTest nonfunctionalTest --dry-run` (the root's
   tasks and build-logic's `:integrationTest` and `:nonfunctionalTest` appear); `./gradlew dokkaGeneratePublicationHtml`,
   the assembly, its two failure cases and the blank-dump case in a scratch copy ([9.2](#92-runs-r-1025)); the two
   `test-harness` packages that copy the build script; `git diff --stat main -- ci.yml` and the other unchanged paths
   (empty), and the root-files test of the two version lines (in step 3).

After the stages, which the version-control process carries out:

6. **The pull request's runs.** The workflows that run on a pull request are `ci.yml`'s: the three required checks, of
   which `Plugin tests (TestKit)` passes only when the `Nested builds` legs do: the `integrationTest` leg, which runs the
   integration set on Linux for the first time, and the `nonfunctionalTest` leg, which runs the nonfunctional set.
   `pages.yml` does not run on a pull request.
7. **The merge.** The push to `main` runs `pages.yml`: the build job should pass; the deploy job fails with the message of
   [5.6](#56-the-pages-source) until the setting is applied.
8. **The Pages source**, by the repository's owner, outside the tree ([5.6](#56-the-pages-source)): before or after the merge,
   both are safe. Before it, the merge's own run deploys; after it, a run on demand (`gh workflow run pages.yml --ref main`)
   does. Then the read-back command, and the live site: `/`, `/api/`, `/api/build-base/`, and an unknown path for the
   not-found page (assumptions S2, S3).

### Follow-ups

- **The first release ([#14][i14])** replaces the page's pre-release status in the five elements of
  [5.1](#51-the-landing-page).
- **The organization page's card.** `SpartanLaboratories/OrganizationPage` lists project cards with API links; a card for this
  repository is due at the first release, as that repository's own record has it for KotlinBottools
  (`docs/plans/13-project-api-docs-links/consequences.md`, "Follow-ups"). No issue is filed now.
- **The Pages source**, applied by hand ([5.6](#56-the-pages-source)).
- **A module that gains public API or joins the aggregate** adds its API link and its dump input, as CONTRIBUTING says.
- **A Gradle upgrade past 9.7.1** makes a run of `apiDump` together with `build-logic`'s tests report the undeclared
  dependency between the two builds, and Gradle 10 fails that run ([10](#10-risks-and-edge-cases)). The upgrade keeps
  the two runs apart, as CONTRIBUTING has them, or changes how the links test learns which modules render pages.
- **The pins** move by hand as releases arrive, in every workflow that uses the action; no automation is planned here (the
  architecture's F10 `dependabot.yml` is for the framework's own release).

## 14. Considerations

None.

[i1]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/1
[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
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
