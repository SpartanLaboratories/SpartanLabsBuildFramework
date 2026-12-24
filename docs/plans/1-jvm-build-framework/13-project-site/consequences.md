# Issue #13 — The project site (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#13][i13], unit `project-site` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file holds this unit's share of them.
- **Baseline:** `main` at `07b4680`.
- **Related:** [`plan.md`](plan.md) (section 2 for the current state and what the landed units hand this one, section 3
  for the assumptions, section 12 for the seams with the other units, section 13 for the follow-ups).

## 1. Published artifacts

No Maven artifact changes: both version lines stay at `1.0.0-SNAPSHOT`, and the root API reference keeps its four
members. What this unit publishes is the project site, on GitHub Pages at
<https://spartanlaboratories.github.io/SpartanLabsBuildFramework/>, from the first deployment after the repository's
Pages source is set (section 7):

- `/`, the landing page: the framework's purpose, its pre-release status, the CI badge, the five modules with their
  planned plugin ids or coordinates, and links to the API reference, the repository and its README. It names no version
  and gives no install instructions ([`plan.md`](plan.md#51-the-landing-page) section 5.1);
- `/api/`, the root API reference as the root build renders it, with pages for `build-base`, `build-publishing` and
  `markers-core` ([`plan.md`](plan.md#53-the-api-reference-at-api) section 5.3);
- a not-found page, `robots.txt` and `sitemap.xml`.

From the first deployment, the addresses `/` and `/api/` are a public surface: other sites link them, and a later move
breaks those links.

## 2. Blast radius in this repository

- **New:**
  - `website/`: `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `assets/styles.css`, `assets/site.js`,
    `assets/favicon.svg`, and a `README.md` of maintainer notes that is not published. The logo is not committed there:
    the workflow copies `docs/brand/` to `assets/brand/` ([`plan.md`](plan.md#61-website) section 6.1);
  - `.github/workflows/pages.yml`, the repository's second workflow
    ([`plan.md`](plan.md#62-githubworkflowspagesyml) section 6.2);
  - in `build-logic`'s tests: `PagesWorkflowGatingTest` and `ProjectSiteGatingTest` in the gating set,
    `ProjectSiteAccessibilityNonFunctionalTest` and `ProjectSiteSecurityNonFunctionalTest` in a new nonfunctional set,
    `PagesAssemblyIntegrationTest` in a new integration set, `ProjectSitePagesDeterministicTest` in the deterministic
    set, and the support file `ProjectSitePages.kt`, which holds the readers and link rules those tests share
    ([`plan.md`](plan.md#63-build-logic-test-support) sections [6.3](plan.md#63-build-logic-test-support),
    [6.4](plan.md#64-the-pages-workflow-test), [6.7](plan.md#67-the-links-test),
    [6.8](plan.md#68-the-accessibility-test), [6.10](plan.md#610-the-assembly-test) and
    [6.11](plan.md#611-the-tables-of-the-sites-helpers)).
- **Changed in `build-logic/`:** its build script registers two new set tasks, `integrationTest` and
  `nonfunctionalTest`, both off `check` and not selected by `test`, whose region comment and descriptions name the
  assembly script, the accessibility basics and the origin check, and the repository files its tests read gain
  `website/` and the API dumps of the four aggregate members. `ConventionIdsGatingTest` expects the two new set folders
  and that `test` leaves them out; `RootBuildFilesGatingTest` holds both root dependencies below; `RepositoryFiles.kt`
  names the new tasks in its KDoc and its message ([`plan.md`](plan.md#65-build-logicbuildgradlekts-and-the-root-script)
  sections 6.5 and 6.6). No convention, helper, constant or task type of its main sources changes.
- **Changed at the root:** `build.gradle.kts`. The root `integrationTest` and `nonfunctionalTest` depend on
  `build-logic`'s tasks of those names and name them in their descriptions, and the header comment says so. The
  comments on the aggregate say that it is over the published modules with Kotlin source, and that `build-jvm-library`,
  whose dump is blank, renders no page of its own. The aggregate and the root `check` are unchanged.
- **Changed documents:** `README.md` (a section on the site, and a sentence each in Building, Testing and Continuous
  integration), `CONTRIBUTING.md` (the commands table, the paragraph on the root's set tasks, the Continuous integration
  section, a section on the site and the `build-logic` section), the root `CHANGELOG.md` (one `### Added` entry under
  `## [Unreleased]`), and one word of
  [`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#9-the-plans-assumptions) section 9
  ([`plan.md`](plan.md#69-prose) section 6.9). `markers-core/CHANGELOG.md` is unchanged.
- **Not changed:** `ci.yml`, the root Dokka aggregate and its theme, `docs/brand/`, `docs/dokka/styles/`,
  `gradle.properties`, the code of every module and every convention of `build-logic`.
- **What a push to `main` does now:** besides `ci.yml`'s jobs, it runs `pages.yml`. Its build job renders the API
  reference, assembles the site and uploads it, and fails when the reference has no index page or no pages for a module
  whose API dump lists a declaration; its deploy job deploys it, and fails with "Ensure GitHub Pages has been
  enabled" until the Pages source is set. `pages.yml` is not a required check, and no pull request runs it. Its runs
  queue in the group `pages` and never cancel one another.
- **What a workflow's token may do:** `pages.yml` states its own permissions, as [#5][i5] asks of every later workflow:
  `contents: read` for the workflow, and `pages: write` and `id-token: write` on the deploy job alone, so the job that
  runs Gradle holds no deploy token.
- **What changes for a command:**
  - `./gradlew build` also runs the two new gating tests and the helpers' tables, through `build-logic`'s `test`;
  - `./gradlew integrationTest` and `./gradlew nonfunctionalTest`, and CI's jobs `Nested builds (integrationTest)` and
    `Nested builds (nonfunctionalTest)` with them, also run `build-logic`'s sets of those names, which start no nested
    build and fetch nothing; the jobs keep their names. The assembly test needs Linux: elsewhere its tests are reported
    as skipped;
  - `./gradlew :build-logic:integrationTest` and `./gradlew :build-logic:nonfunctionalTest` are new;
  - a change to `website/`, to an API dump or to `pages.yml` runs `build-logic`'s `gatingTest`, `integrationTest`,
    `nonfunctionalTest` and `test` again.
- **`test-harness`'s nested-build tests of `build-logic`'s conventions** copy `build-logic/build.gradle.kts` into their
  samples and take it as an input, so its edit runs them again once.
- **A run of `apiDump` with `build-logic`'s tests.** The dumps are outputs of each module's `apiDump` and inputs of
  `build-logic`'s test tasks, in another build, and no dependency orders the two: `./gradlew apiDump build` reads the
  dumps in no set order. CONTRIBUTING has `apiDump` run on its own. Gradle 9.7.1 reports nothing for such a run; later
  releases do (section 7).
- **Repository state outside the tree:** the deploy job deploys to the environment `github-pages`, which the repository
  does not have today, and it needs the Pages source, a repository setting (section 7). Nothing in the tree sets either.

## 3. Adoption

No existing class or file uses a mechanism this unit supersedes. The site's file set is a copy of KotlinBottools'
`website/`, with this repository's name and address, and `pages.yml` takes KotlinBottools' workflow as its model. The
copy's stylesheet adds one rule for narrow screens and its script carries comments of its own
([`final-implementation.md`](final-implementation.md#deviations), deviations 1 and 2), so a later change to the
template reaches this copy by hand, keeping both. The organization's other project sites keep their own copies, and
none of them changes ([`plan.md`](plan.md#22-what-the-landed-units-hand-this-one) section 2.2).

## 4. Sibling units

[#3][i3] to [#12][i12] have landed, and this unit's seams with them are pinned to their code as built in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. What the one later unit takes from this one:

- **[#14][i14] `first-release`:**
  - the page's pre-release status, which the first release replaces with the released state. It is in five elements of
    `website/index.html` and nowhere else: the `description` and `og:description` metas, the hero's eyebrow, the hero's
    lede, the lede of the modules section and the table's column header "Planned plugin id or coordinates".
    `website/README.md` names the same five and changes with them ([`plan.md`](plan.md#51-the-landing-page)
    section 5.1);
  - a page with no version number, so the version lines' move to `1.0.0` leaves nothing else on it to change, and
    `ProjectSiteGatingTest`, which asserts that the page names no version and nothing of its status, holds before the
    release and after it;
  - `pages.yml`, the site's address and its links, which need no change for the release;
  - the organization page's card for this repository, due at the first release (section 7).

## 5. Neighbouring issues

- **[#46][i46]**, open: the plugin-test job's nested builds get HTTP 429 from Maven Central. `build-logic`'s
  integration and nonfunctional sets start no nested build and fetch nothing, so the jobs of those sets send Central no
  more requests.
  `pages.yml`'s build job resolves what the `API docs (Dokka)` job resolves, once more for each push to `main`; a 429
  there fails a run that is not a required check, and a run on demand repeats it.
- **[#22][i22]**, open: the organization's Dokka theme shipped with the framework (F9). The site reads the theme's files
  where they are, `docs/brand/` and `docs/dokka/styles/`: the workflow copies `docs/brand/` to `assets/brand/`, and
  `build-logic`'s tests take both folders as inputs. A move of those files moves both.
- **[#19][i19]**, open: the Kotlin Gradle plugin's own ABI validation (F5). It keeps the dump location, so
  `ProjectSiteGatingTest` reads the same files; a dump's contents change once, and the test reads only whether a dump is
  blank.
- **[#15][i15], [#16][i16] and [#18][i18]**, open: each adds a published module. A module that joins the root aggregate
  with public API gets a link on the page and its dump as an input of `build-logic`'s tests, and `ProjectSiteGatingTest`
  fails until both are there, as CONTRIBUTING says.
- **[#17][i17]**, open: the root of a multi-module library (F3), with `verifyDocsAggregate`. The site's check that the
  rendered reference exists is the workflow's own, on this repository's root, and stays apart from that task.
- **[#29][i29]**, open: the system type and adoption state of each system in `docs/dashboards/systems.json`, where
  `project-site` is one of the entries.
- **[SpartanLaboratories/WebTools#101](https://github.com/SpartanLaboratories/WebTools/issues/101)** and
  **[SpartanLabsGaming/MyGameTools#142](https://github.com/SpartanLabsGaming/MyGameTools/issues/142)**, both open: each
  library's `pages.yml` grants `pages: write` and `id-token: write` to the job that runs Gradle. This repository's
  `pages.yml` grants them to the deploy job alone, as KotlinBottools' does, and `PagesWorkflowGatingTest` holds it.
- **[#20][i20], [#21][i21], [#23][i23], [#26][i26], [#27][i27] and [#33][i33] to [#39][i39]**, open: none changes what
  the site shows or how it is built.

## 6. The landed units' follow-ups and known gaps

What this unit does with the rows of the parent's and the landed units' files that concern it.

| Row | Here |
|---|---|
| The parent's [section 2](../consequences.md#2-blast-radius-in-this-repository): `website/` and `pages.yml`, and the Pages source, a repository setting set by hand that this unit names | Met: the site and the workflow (section 2). The setting is named in `pages.yml`'s header, which `PagesWorkflowGatingTest` holds, in the README, in CONTRIBUTING and in `website/README.md`, and it is set outside the tree (section 7) |
| The parent's [section 6](../consequences.md#6-sibling-units), this unit's row: the site, with the API reference at `/api/` | Met: [`plan.md`](plan.md#53-the-api-reference-at-api) section 5.3 |
| The parent's [section 7](../consequences.md#7-neighbouring-issues): WebTools#101 and MyGameTools#142, whose `pages.yml` grants the deploy scopes to the job that runs Gradle | Met here: the deploy job alone holds them (section 5) |
| #3, [section 4](../3-repository-build/consequences.md#4-sibling-units): the aggregate's output under the root's `build/dokka/html`, and the branding files | Met: the workflow copies `build/dokka/html` to `api/` and `docs/brand/` to `assets/brand/`, and fails when `build/dokka/html/index.html` is missing or a module with public API has no pages in it ([`plan.md`](plan.md#52-the-pages-workflow) section 5.2) |
| #5, [section 4](../5-ci/consequences.md#4-sibling-units) and follow-up ([section 7](../5-ci/consequences.md#7-follow-ups-this-unit-leaves)): the actions of `pages.yml` under the pin test from the day it exists, and the workflow's own permissions | Met: its five actions are pinned in the form `WorkflowsGatingTest` reads, and its permissions are those of section 2 |
| #5, known gaps ([section 8](../5-ci/consequences.md#8-known-gaps)): no tool moves or watches the action pins; a workflow file that only GitHub finds invalid | Hold for `pages.yml` too (section 8) |
| #6, [section 4](../6-base-plugin/consequences.md#4-sibling-units): the reference's first pages, with no module version | Met: the site serves them at `/api/build-base/`, and the landing page names no version either |
| #7, [section 4](../7-jvm-library-plugin/consequences.md#4-sibling-units): the index names `build-base` alone, and the rendered output has an empty folder `build-jvm-library` | Met: the page links no API for `build-jvm-library`, and `ProjectSiteGatingTest` fails for a link to it |
| #8, [section 4](../8-publishing-plugin/consequences.md#4-sibling-units): the index names `build-base` and `build-publishing` | Met: the page links both |
| #9, [section 4](../9-published-output-checks/consequences.md#4-sibling-units): the settings types' pages in the reference, and the README's account of the checks | Met: those pages are part of the reference the site serves at `/api/`, and the page's row for `build-publishing` takes its text from the README's section |
| #10, [section 4](../10-published-version-catalog/consequences.md#4-sibling-units): nothing in the reference; the README's section on the catalog is the source for a page on it, if the site has one | Met as far as the site goes: the site has no page per module ([`plan.md`](plan.md#4-non-goals) section 4), and the table's row for `build-catalog` takes its text and its coordinates from that section, with no API link |
| #11, [section 4](../11-markers/consequences.md#4-sibling-units): the reference's four members, `markers-core` a module of its own with the theme of the other three | Met: the page links `/api/markers-core/` and says that `markers-core` has its own version line |
| #12, [section 4](../12-acceptance-tests/consequences.md#4-sibling-units): nothing | Met. Its consequences document takes the one-word correction of its section 9 (section 2) |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The repository's Pages source set to GitHub Actions: `gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow`, then read back with `gh api repos/SpartanLaboratories/SpartanLabsBuildFramework/pages --jq '{build_type, html_url, status}'` ([`plan.md`](plan.md#56-the-pages-source) section 5.6) | A repository setting, set by hand by the repository's owner before or after the merge; nothing in the tree sets it | The site deployed by the next push to `main` or a run on demand (`gh workflow run pages.yml --ref main`). Until then each push to `main` shows a failed deploy job and publishes nothing |
| The live site looked at once it is deployed: `/`, `/api/`, `/api/build-base/`, and an unknown path for the not-found page; then `/` at a 375px and at a 320px wide screen, opening and closing the menu and switching the theme | The first deployment | Assumptions S2 and S3 settled (section 9), and the layout seen in both themes. At 375px and at 320px the page is no wider than the screen, with no sideways scroll; the header's project name wraps beside a smaller logo, and the menu button is whole and on screen. The menu button opens the navigation below the header, with the modules, the API reference, GitHub and the theme toggle, and closes it again; following a link of the navigation closes it too. The theme toggle switches between the dark and the light theme, and the choice is kept on the next visit |
| The page's pre-release status replaced in its five elements | [#14][i14] | The released state on the page, with no other change to the site (section 4). **Closed** by [#14][i14]: the page says where the releases are and names no version. Its stylesheet has one more rule, which underlines the links of the hero's lede, and gives the header's logo an outline |
| The organization page's card for this repository, with its API link | `SpartanLaboratories/OrganizationPage`, at the first release, as that repository's own record has it for KotlinBottools (`docs/plans/13-project-api-docs-links/consequences.md`, "Follow-ups"). No issue is open for it | The repository listed among the organization's projects |
| A module that gains public API or joins the aggregate: its link on the page, and its dump as an input of `build-logic`'s tests | The change that adds or changes the module ([#15][i15], [#16][i16], [#18][i18]) | `ProjectSiteGatingTest` passing again |
| A Gradle upgrade past 9.7.1 | The change that moves the wrapper | From Gradle 9.8.0, a run of `apiDump` with `build-logic`'s tests reports the undeclared dependency between the two builds as a deprecation, and Gradle 10 fails that run ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10). The two runs stay apart, as CONTRIBUTING has them, or the links test learns in another way which modules render pages |
| The 2026-12-21 note at [`../architecture.md`](../architecture.md) section 6.1 says the aggregate is over the modules that render an API reference; `build-jvm-library` is in the aggregate and renders no page | The next change that edits that section | The note saying what the root build script's comment says: the modules with Kotlin source |

Each follow-up of [`plan.md`](plan.md#13-sequencing-and-follow-ups) section 13 is a row above, but the action pins,
which stay a known gap (section 8).

## 8. Known gaps

What the build leaves open. What the design leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **The deployment is tested only by deploying.** No test reaches GitHub Pages. The deploy job and the `github-pages`
  environment first run once the Pages source is set, on `main`. Of the workflow's two jobs, only the build job's
  assembly script runs before the merge, as the gap on the assembly test below says.
- **`site.js` has no test that runs it.** No JavaScript engine is on the test classpath; `ProjectSiteGatingTest` reads
  the script as text, for the classes and ids it looks up, and its menu and theme toggles are checked by hand, as
  `website/README.md` says.
- **A change to Dokka's layout is found only at deployment.** The assembly test runs on a stand-in for the reference, so
  a Dokka release that moves its output or a module's pages passes the tests; the build job then fails at deployment,
  and the site stays as it was.
- **The reference's own pages are not crawled.** The links test reads the hand-written pages; the links inside the
  reference belong to Dokka.
- **The assembly test runs on Linux alone.** On Windows or macOS its four tests are reported as skipped, so on the
  Windows work machine they have not run: their first run is CI's `Nested builds (integrationTest)` job on the pull
  request that lands this change, on `ubuntu-latest`, with a stand-in for the rendered reference, and the required
  `Plugin tests (TestKit)` waits on it. The script they run was run on that machine with Git Bash, on the real render,
  in a copy outside the working tree ([`final-implementation.md`](final-implementation.md#verification)).
- **A workflow file that only GitHub finds invalid.** `PagesWorkflowGatingTest` reads `pages.yml` as text, by its
  indentation, and no YAML parser or schema is on its classpath. `pages.yml` runs on no pull request, so a mistake the
  test does not look for shows as a workflow-file error on the first run on `main`.
- **The workflow test finds a checkout step by its first key.** `PagesWorkflowGatingTest` counts the build job's steps
  that open with `- uses: actions/checkout@`, and holds that there is one and that it sets
  `persist-credentials: false`. A checkout step written with another key first, `- name:` for one, is not counted: as
  the job's only checkout it fails the test, and beside the one counted it passes unseen, keeping its token in the
  checkout's git config.
- **The live rendering is not tested.** The layout in both themes, the not-found page served for an unknown path, the
  logo, the badge and the reference under `/api/` are seen on the live site, by eye.
- **The accessibility test holds the basics only:** each page's language, one `<main>`, a heading, an `alt` on every
  image, a name on every button, every `aria-controls` target, a viewport of the device's width that leaves zoom on,
  and the stylesheet's rule that keeps the menu button on a phone's screen. Contrast, focus order and what a screen
  reader reads are not tested. Both nonfunctional tests are off `check`: `./gradlew build` does not run them, and
  `./gradlew nonfunctionalTest` and CI's job of that set do.
- **The origin check reads by pattern.** `ProjectSiteSecurityNonFunctionalTest` reads the pages and the styles with
  regular expressions, so it finds a load from another origin added by mistake, not one written to get past it. It does
  not decode a CSS comment between `@import` and its address, an address whose quotes are written as character
  references, or CSS escapes. It reads the addresses the pages and the styles name, not what a script does when it
  runs: an inline `<script>`, or `site.js`, that adds a script element or imports a module from elsewhere is not seen.
- **The Pages source's state.** It is a setting outside the tree, and no test reads it; the read-back command of
  section 7 shows it.
- **No tool moves or watches the action pins** of `pages.yml`, as for `ci.yml`
  ([`../5-ci/consequences.md`](../5-ci/consequences.md#8-known-gaps) section 8). Its two Pages actions stay at their
  releases until someone moves them, as CONTRIBUTING describes.
- **`/api/build-jvm-library/` is an empty folder.** The aggregate writes it for the module, which has no public API, the
  artifact carries it, and Pages answers there with a 404. Nothing links it, and the links test fails for a link to it.
- **A run of `apiDump` with `build-logic`'s tests reads the dumps in no set order** (section 2): the links test can read
  a dump before that run's `apiDump` writes it.

## 9. The plan's assumptions

The six assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and their outcome. None has failed; three wait for
the first deployment.

| Assumption | Outcome |
|---|---|
| S1: a module renders pages in the aggregate exactly when its API dump lists a public declaration | Holds on the render of the reference: `build/dokka/html` holds pages for the three modules whose dump is not blank, and an empty folder for `build-jvm-library`, whose dump is blank ([`final-implementation.md`](final-implementation.md#verification)). The assembly step's check of each module's pages holds it again at every deployment |
| S2: GitHub Pages serves the root `404.html` of the site for an unknown path under it | Open until the first deployment: an unknown path on the live site (section 7) |
| S3: the first deployment after the Pages source is set succeeds, the `github-pages` environment allowing the default branch | Open until the first deployment (section 7) |
| S4: `deploy-pages` v5.0.1 answers a repository whose Pages source is unset with the message quoted in [`plan.md`](plan.md#23-outside-world-facts-this-unit-rests-on) section 2.3 | Open: the first run of `pages.yml` on `main` while the setting is unset shows the message, if there is such a run. If the Pages source is set before the merge, nothing tests it, and nothing depends on it but the words the README and CONTRIBUTING quote |
| S5: the README's module sections keep saying what each module holds until the first release | Holds: this change leaves those sections as they are, and [#14][i14] rewrites them |
| S6: an `inputs.files` entry that names no file is tolerated, as in `test-harness`'s samples, which copy `build-logic/build.gradle.kts` without `website/` or the dumps | Holds: `test-harness`'s tests of `build-logic`'s conventions pass on the script, 31 integration and 11 nonfunctional tests ([`final-implementation.md`](final-implementation.md#verification)) |

[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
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
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i39]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/39
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
