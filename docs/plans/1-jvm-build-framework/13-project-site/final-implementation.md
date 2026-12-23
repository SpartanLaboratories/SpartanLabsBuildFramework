# Issue #13 — The project site (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-13-project-site`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to the repository (section 2), the
  follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

The site's files, the Pages workflow, the site's checks with the two test sets of `build-logic` they need, and the prose
are the plan's, with the nine deviations below.

- **The site** (sections [5.1](plan.md#51-the-landing-page) and [6.1](plan.md#61-website)). `website/` holds
  `index.html`, `404.html`, `robots.txt` and `sitemap.xml` as section 6.1 gives them, the stylesheet, script and favicon
  under `assets/`, and a `README.md` of maintainer notes that the site leaves out. The assets are KotlinBottools', with
  this project's name on their first line; the stylesheet adds one rule for narrow screens, and the script carries
  comments of its own (deviations 1 and 2). No logo is committed under `website/`.
- **The workflow** (sections [5.2](plan.md#52-the-pages-workflow), [5.6](plan.md#56-the-pages-source) and
  [6.2](plan.md#62-githubworkflowspagesyml)). `pages.yml` runs on a push to `main` and on demand, holds `contents: read`
  for the workflow and `pages: write` and `id-token: write` on the deploy job alone, and queues its runs in the group
  `pages`, none cancelling another. Its build job renders the reference with `./gradlew dokkaGeneratePublicationHtml`
  on JDK 21; assembles `_site` from `website/` without its README, `docs/brand/` under `assets/brand/` and
  `build/dokka/html` under `api/`, with a `.nojekyll`; fails with an `::error::` line and exit 1 when
  `build/dokka/html/index.html` is missing, and when a module of the root aggregate whose API dump lists a declaration
  has no `index.html` of its own there; and uploads `_site` with its dotfiles. Its deploy job deploys the upload to the
  environment `github-pages`. The header names the Pages source with its command, and the five actions are pinned by
  commit, each with its release beside it.
- **The checks** (sections [5.4](plan.md#54-the-sites-checks), [6.3](plan.md#63-build-logic-test-support) to
  [6.8](plan.md#68-the-accessibility-test), [6.10](plan.md#610-the-assembly-test) and
  [6.11](plan.md#611-the-tables-of-the-sites-helpers)). Beside the workflow's own check, six new test classes of
  `build-logic`: `PagesWorkflowGatingTest` and `ProjectSiteGatingTest` in the gating set,
  `ProjectSitePagesDeterministicTest` in the deterministic set, `PagesAssemblyIntegrationTest` in a new integration set,
  and `ProjectSiteAccessibilityNonFunctionalTest` and `ProjectSiteSecurityNonFunctionalTest` in a new nonfunctional set
  (deviation 7), with the support file `ProjectSitePages.kt`; and the changed `ConventionIdsGatingTest` and
  `RootBuildFilesGatingTest`. The two new sets are registered like `build-logic`'s others, read the repository's files,
  are off `check` and are not selected by `test`; the integration set's tests run on Linux alone and are reported as
  skipped elsewhere. The root `integrationTest` and `nonfunctionalTest` depend on `build-logic`'s tasks of those names,
  so CI's `Nested builds (integrationTest)` and `Nested builds (nonfunctionalTest)` jobs run the two sets, with `ci.yml`
  unchanged. `website/` and the API dumps of the aggregate's four members are inputs of `build-logic`'s `gatingTest`,
  `integrationTest`, `nonfunctionalTest` and `test`. The classes and their numbers are under
  [Verification](#verification).
- **The prose** (sections [5.5](plan.md#55-the-readme-changelog-and-contributing-text) and [6.9](plan.md#69-prose)).
  The README's section "The project site" and its sentences in Building, Testing and Continuous integration;
  CONTRIBUTING's rows for `build-logic`'s two new tasks, its paragraph on the root's set tasks, its bullet on the Pages
  source, its section on the site and its sentence on `build-logic`'s five sets; the root `CHANGELOG.md`'s entry under
  `## [Unreleased]`, `### Added`; and the one-word correction of
  [`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions) section 9.
  `markers-core/CHANGELOG.md` is unchanged.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). Three of its passages say other than the build shows, and each
has a dated correction beside it:

- **[Section 5](../architecture.md#5-the-repositorys-layout)**: the root `integrationTest` and `nonfunctionalTest` also
  depend on `build-logic`'s tasks of those names, whose sets start no nested build.
- **[Section 6.11](../architecture.md#611-the-project-site-website-docsbrand-docsdokkastyles-githubworkflowspagesyml)**:
  the workflow checks each module's pages as well as the aggregate's index, and the site's other checks are tests of
  `build-logic`, two of them in the integration and nonfunctional sets this change gives it.
- **[Section 12](../architecture.md#12-risks-at-the-systems-level)**, "Performance shape": not every integration and
  nonfunctional test starts a nested build. The correction also points at the measurement of assumption A9 in
  [`../12-acceptance-tests/final-implementation.md`](../12-acceptance-tests/final-implementation.md#acceptance).

## Acceptance

The acceptance criteria of [#13][i13], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | `website/` holds the landing page, and `.github/workflows/pages.yml` publishes it with the aggregated API reference at `/api/`, with the deploy permissions on the deploy job only. | Met in the tree ([As built](#as-built)). `PagesWorkflowGatingTest`, its nine tests, holds the triggers, the permissions, the concurrency, the command, the assembly script line for line, the upload and the deploy job. The first deployment follows the Pages source ([`consequences.md`](consequences.md#7-follow-ups-this-unit-leaves) section 7) |
| 2 | The site's checks pass, among them the check that the aggregated Dokka output exists. | Met for every check that runs on the work machine ([Verification](#verification)): the gating, deterministic and nonfunctional tests pass, and the workflow's own check, run on the real render, passes and fails where it should. `PagesAssemblyIntegrationTest` runs on Linux alone; CI's `Nested builds (integrationTest)` job runs it ([`consequences.md`](consequences.md#8-known-gaps) section 8) |
| 3 | The Pages source is named as a repository setting to apply: it is set outside the tree. | Met. `pages.yml`'s header, which `PagesWorkflowGatingTest` holds, the README, CONTRIBUTING and `website/README.md` name it with its command. Setting it is a follow-up ([`consequences.md`](consequences.md#7-follow-ups-this-unit-leaves) section 7) |
| 4 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`. | Met for the runs of [Verification](#verification), which are those of the tests the change touches; CI's `Build (gradlew build)` runs the whole build. `gradle.properties` holds `version` and `markersVersion` at `1.0.0-SNAPSHOT` |
| 5 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]`. | Met. The README's section "The project site" and its sentences in Building, Testing and Continuous integration; the root `CHANGELOG.md`'s entry under `## [Unreleased]`, `### Added` |

## Deviations

1. **The stylesheet has a rule for narrow screens** (section 6.1, where `website/assets/styles.css` differs from
   KotlinBottools' copy in its first line alone). It ends its header region with a `@media (max-width: 520px)` rule:
   the brand may shrink (`min-width: 0`), its name wraps, its mark is 40px and the menu button does not shrink. Without
   it, the repository's name, longer than the sibling sites', cannot shrink at a phone's width, the page lays out 411px
   wide at 375px, and the menu button is pushed off screen. With it the 40px button stays wholly on screen at 375px and
   at 320px. `website/README.md` and `CONTRIBUTING.md` name the rule where they describe the copied assets. The copy is
   of the file set the organization's project sites share
   ([section 2.2](plan.md#22-what-the-landed-units-hand-this-one)).
2. **`site.js` carries comments of its own** (sections 6.1 and [4](plan.md#4-non-goals), where the script is the
   template's, its first line aside). Its code is KotlinBottools' line for line. Its comments say when it runs (once,
   after the markup is parsed, with no teardown), why its theme key is shared by the sites on the same origin and what
   happens when storage cannot be read, how the tabs' arrows wrap, how long the copy button reads "Copied" and how its
   fallback copy works, and which band of the screen the scroll-spy watches. Its region markers are written `//region`,
   and its three highlighting patterns are marked `//language=RegExp`, with the formatter kept off them.
   Compared with the template's files, the site's assets differ in their first lines, these comments and the
   stylesheet's one rule (deviation 1). The script runs as it does on the organization's other sites, which is why its
   toggles are checked by hand ([section 9.3](plan.md#93-what-cannot-be-automated)).
3. **The workflow, the build scripts and the tests carry comments the plan's listings do not** (sections 6.2, 6.3, 6.4,
   6.5, 6.7, 6.8 and 6.10). `pages.yml` says what each job's time limit leaves room for, what
   `persist-credentials: false` keeps from the later steps, what the guard's `sed` expression prints and why a missing
   dump's error goes to `/dev/null`. The assembly script that `PagesWorkflowGatingTest` holds is still the plan's 21
   lines: its comments are shell comments, which the test leaves out. The root script's comments say that the aggregate
   is over the published modules with Kotlin source, and that a module whose dump is blank, `build-jvm-library` today,
   renders no page of its own. The comments of the support file and the tests say what each regular expression matches
   and why each reader removes carriage returns, and mark the languages of their literals with `//language=`;
   `readRepositoryFile`'s KDoc says that a Windows checkout's line endings reach its caller. None changes what runs.
   They are the level-1 documentation of [section 8](plan.md#8-documentation-impact).
4. **`PagesWorkflowGatingTest` reads the whole `on:` block and the checkout step** (section
   [6.4](plan.md#64-the-pages-workflow-test)). The trigger test reads `on:` up to the next top-level key, past blank
   lines, so a trigger after a blank line is seen; the build-job test holds that the job has one checkout step and that
   this step sets `persist-credentials: false`, where the plan's version finds the setting anywhere in the job. Its
   assembly test is the plan's, line for line. The checkout without credentials is `ci.yml`'s
   ([`../5-ci/plan.md`](../5-ci/plan.md#51-the-workflow) section 5.1). How the test finds the checkout step leaves an
   edge, in [`consequences.md`](consequences.md#8-known-gaps) section 8.
5. **`ProjectSiteGatingTest` checks more targets and has four more tests** (section
   [6.7](plan.md#67-the-links-test), where it has seven). It reads the aggregate, the modules that render pages, the
   rule for an external address, a link's path and whether the site holds a path through the shared functions of
   section 6.3, as the plan has it. Its link test also reads each `srcset` entry, each link to the site's own address
   and the URL of each URL-bearing meta (`og:image`, `twitter:image` and the like). The added tests: a URL-bearing meta
   names the site's own address; each page loads `assets/styles.css`, and the landing page loads `assets/site.js`; the
   classes and ids that `site.js` looks up are on the landing page; and the landing page's canonical link and `og:url`
   are exactly the site's address. The rules are those of [section 5.4](plan.md#54-the-sites-checks), applied to every
   place a page names an address.
6. **`ProjectSiteAccessibilityNonFunctionalTest` reads names more strictly and has two more tests** (section
   [6.8](plan.md#68-the-accessibility-test), where it has five). `<html>` declares its language by an attribute named
   `lang` itself, so `xml:lang` or `data-lang` alone fails. An `<img>` needs an `alt` attribute of its own; a button's
   `aria-labelledby` must name elements on the page that have text; and a button's text leaves out `aria-hidden`
   content and entities that stand for white space, such as `&nbsp;`. The added tests: each page has one viewport meta
   of the device's width that leaves zoom on, and the stylesheet's rules for a phone's width let `.brand` shrink and
   keep `.nav-toggle` whole. The basics are those of [section 5.4](plan.md#54-the-sites-checks).
7. **`ProjectSiteSecurityNonFunctionalTest`, a second class of the nonfunctional set** (sections
   [5.4](plan.md#54-the-sites-checks) and [9.1](plan.md#91-the-tests), whose checks and tests do not list it, and
   [6.3](plan.md#63-build-logic-test-support), which names it only as the test that no page loads a script or a
   stylesheet from another origin). Its four tests hold that the site loads no code or style from another origin: no
   page's `<script>`, or `<link>` that loads a stylesheet, a script or a module (`stylesheet`, `preload`,
   `modulepreload`, `import`), names an external address, nor does an `<iframe>`, `<frame>`, `<object>`, `<embed>` or
   `<base>`; and no `@import` or `url(...)` in the site's stylesheet, a page's `<style>` or a `style` attribute names
   one, a `data:` URL aside. The code and styles the pages name then come from the site itself, which no third party
   can change. Links and images, the CI badge among them, are content and may point elsewhere. The region comment of
   `build-logic/build.gradle.kts` and the description of its `nonfunctionalTest` name the check beside the
   accessibility basics. It reads the pages and the styles by pattern, with the limits
   [`consequences.md`](consequences.md#8-known-gaps) section 8 gives.
8. **The prose names the origin check** (sections [6.1](plan.md#61-website) and [6.9](plan.md#69-prose)).
   `CONTRIBUTING.md`, in its commands-table row for `:build-logic:nonfunctionalTest` and in the site section's bullet on
   the nonfunctional tests, the root `CHANGELOG.md`'s entry and `website/README.md` ("Its checks") name
   `ProjectSiteSecurityNonFunctionalTest` beside the other site tests. The README, in its Testing paragraph and its
   section "The project site", and CONTRIBUTING's sentence on `build-logic`'s five sets name the check that the site
   loads no code or style from another origin beside the accessibility checks, where section 6.9 names the
   accessibility checks alone.
9. **The published-path table's stand-in site files hold its two `..` paths** (section
   [6.11](plan.md#611-the-tables-of-the-sites-helpers)). In `ProjectSitePagesDeterministicTest`, the stand-in for
   `website/`'s files adds `../build.gradle.kts` and `assets/../README.md` to the plan's set, so the rows that expect
   both to stay out of the site hold only through `isPublishedPath`'s rule for a `..` segment, not through the file
   being absent.

## Verification

Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.

- **`build-logic`'s check.** `./gradlew :build-logic:check` passes, and passed with `--rerun-tasks`: `test`, 216 tests,
  none failing.
- **`build-logic`'s sets.** `./gradlew :build-logic:gatingTest --rerun :build-logic:integrationTest --rerun
  :build-logic:nonfunctionalTest --rerun` passes: the gating set's 77 tests and the nonfunctional set's 11 pass, and the
  integration set's 4 are reported as skipped, the task passing. The classes this change adds or changes, none of which
  starts a build:

  | Set | Class | Tests |
  |---|---|---|
  | gating | `PagesWorkflowGatingTest` | 9 |
  | gating | `ProjectSiteGatingTest` | 11 |
  | gating | `ConventionIdsGatingTest`, changed | 5 |
  | gating | `RootBuildFilesGatingTest`, changed | 20, where it had 18 |
  | deterministic | `ProjectSitePagesDeterministicTest` | 7 |
  | integration | `PagesAssemblyIntegrationTest` | 4, on Linux alone |
  | nonfunctional | `ProjectSiteAccessibilityNonFunctionalTest` | 7 |
  | nonfunctional | `ProjectSiteSecurityNonFunctionalTest` | 4 |

  The two nonfunctional classes' tests take 0.24 s together.
- **The root's tasks.** `./gradlew integrationTest nonfunctionalTest --dry-run` selects `:build-logic:integrationTest`
  and `:build-logic:nonfunctionalTest` beside the modules' own tasks.
- **Each check fails on what it guards against.** Each check added to the site's tests was seen to fail, in a copy of
  the repository outside the working tree, on a page, workflow, stylesheet, build script or helper broken in the way it
  guards against: among them, a `site.js` that looks up no class or id by a literal fails the test of the elements the
  script looks up, and an `isPublishedPath` without its rule for a `..` segment fails the helper's table on
  `../build.gradle.kts`.
- **The workflow's own check, on the real render.** `./gradlew dokkaGeneratePublicationHtml` renders pages for
  `build-base`, `build-publishing` and `markers-core` and an empty folder for `build-jvm-library`. The assembly script,
  read from `pages.yml` and run with `bash -e` (Git Bash) in a copy outside the working tree, builds the site from that
  render with the API reference under `api/`; it fails with its `::error::` line, exit 1 and no `_site/api` when
  `markers-core`'s pages are missing and when `build/dokka/html/index.html` is missing, and passes over a module with a
  blank dump and one with none.
- **`test-harness`'s tests of `build-logic`'s conventions**, which copy `build-logic/build.gradle.kts` into their sample
  builds, pass on the script with the two new sets registered:
  `:test-harness:integrationTest --tests 'com.spartanlabs.testing.integration.buildlogic.*'`, 31 tests, and
  `:test-harness:nonfunctionalTest --tests 'com.spartanlabs.testing.nonfunctional.buildlogic.*'`, 11 tests. The runs
  predate the present wording of the script's region comment and of its nonfunctional task's description, which
  changes nothing the samples run.
- **What stays unchanged.** `git diff --stat main -- .github/workflows/ci.yml docs/brand docs/dokka/styles
  gradle.properties` is empty, and both version lines stay at `1.0.0-SNAPSHOT`.

None of these runs was on Linux or on a hosted runner. The integration set's four tests run in CI's
`Nested builds (integrationTest)` job, on `ubuntu-latest`, whose result the required `Plugin tests (TestKit)` waits on.

[i13]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/13
