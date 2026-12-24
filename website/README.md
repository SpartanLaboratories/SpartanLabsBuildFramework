# Project website

The source of <https://spartanlaboratories.github.io/SpartanLabsBuildFramework/>, a static, dependency-free landing page
for SpartanLabsBuildFramework. There is no build step and no site generator: the files in this directory are published
as they are, with the two additions below. This README is not published.

| File | What it is |
|---|---|
| `index.html` | The page: what the framework is, the CI badge, the five modules with their plugin ids or coordinates, and the links to the releases, the API reference, the repository and its README |
| `assets/styles.css`, `assets/site.js`, `assets/favicon.svg` | The stylesheet, the script (theme toggle, mobile nav) and the favicon, copied from KotlinBottools' site so that this site looks like the organization's other project sites. The stylesheet adds two rules: one for narrow screens, so that the header's long project name wraps and the menu button stays on screen, and one that underlines the links of the hero's lede, which their colour alone does not set apart from the text. It also gives the header's logo an outline, so that its navy word can be read. This copy is this site's own: a change to it reaches no other site |
| `assets/brand/` | **Not committed here.** The Spartan Laboratories logo, copied from [`docs/brand/`](../docs/brand/) at publish time; that folder is the one home of the brand assets, shared with the Dokka theme |
| `404.html` | The not-found page; its paths are absolute (`/SpartanLabsBuildFramework/...`) because GitHub serves it from any depth |
| `robots.txt`, `sitemap.xml` | Crawler hints |

## What the page says about releases

The page carries no version number and does not say which versions are out, so neither a version bump nor a release
leaves anything on it stale. The hero's lede links to the repository's releases page, which lists the versions that are
out, and to the README's account of how a library applies the framework. The page has no install instructions of its
own.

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
`ProjectSiteSecurityNonFunctionalTest`, which also runs with `./gradlew nonfunctionalTest`, checks that the site loads
no code or style from another origin: no script, stylesheet, frame, embedded object or base address, and no `@import` or
`url(...)` in its stylesheet, a page's `<style>` or a `style` attribute, other than a `data:` URL. Links and images, such
as the CI badge, may point elsewhere.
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
