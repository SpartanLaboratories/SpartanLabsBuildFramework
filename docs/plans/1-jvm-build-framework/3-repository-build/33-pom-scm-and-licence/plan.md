# Plan: the SCM connection and the licence in the framework's own POMs

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#33][i33], "The framework's own POMs state a git:// address
  that GitHub no longer serves".
- **Architecture:** none. The fix corrects the POM defaults of the repository's own build, code that the plan of
  [#3][i3] built ([`../plan.md`](../plan.md)), so this folder sits inside that issue's. It is no unit of a design.
- **Branch:** `fix/issue-33-pom-scm-and-licence`, cut from `main`. This plan document is committed with the work it
  describes.
- **What this plans:** the licence and SCM entries that `organizationDefaults()` writes into every POM this repository
  publishes, the expected entries its component tests hold, and the two changelogs.
- **Status:** planning only. **Target version:** none moves: both version lines are at `1.0.0-SNAPSHOT` and nothing of
  them is published.

The fix lands before the first release ([#14][i14]), since a published POM cannot be changed.

## 1. Requirements

Every publication of `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog` and `markers-core`, the
plugin markers included, states:

1. an SCM connection that reads the source without an account,
   `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`;
2. the licence as `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`;
3. the licence's distribution as `repo`, Maven's word for a project that may be downloaded from a Maven repository;
4. the SCM entries' `url` as the repository's address, with no slash at its end.

The other entries stay: `url`, the inception year, the developer, the SCM developer connection, and each module's name
and description.

Not part of this fix: the release that an upload can make ([#36][i36]), the scope of `build-base` in the POM of
`build-jvm-library` ([#34][i34]), and the same `git://` connection in the publishing conventions of four libraries
([KotlinBottools#79][kb79], [WebTools#122][wt122], [MyGameTools#157][mgt157], [GeneralTools#40][gt40]).

## 2. Root cause

`MavenPom.organizationDefaults()`, in `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt`,
writes these entries as literals, in the forms of KotlinBottools' convention `bottools.published-library`, from which
the repository's build took them ([#3][i3]):

- `:49`, the connection over `git://`, which GitHub [removed on 2022-03-15][git-removed]. The `https` address reads the
  public repository with no credentials (`git ls-remote`, run on 2026-12-23).
- `:35-37`, the licence: its long name, an `http` address, and that address again as `distribution`, for which the
  [Maven POM reference][pom-ref] states two values, `repo` and `manual`. The same page recommends an SPDX identifier as
  the name.
- `:48`, `scm.url` with a slash added to the repository's address.

One call applies the function, `build-logic/src/main/kotlin/buildframework.publication.gradle.kts:39`, and it reaches all
nine publications of the five modules, the three plugin markers included: each of their generated POMs carries the
`git://` connection today. No test fails on the entries because the tests assert these very values
(`build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt:55-57` and `:61-62`).

`build-publishing` already writes the required forms for a library (`Publication.kt`, `GitHubRepository.kt`), so with
the fix the framework's own POMs state these entries as a library's do. Its [research][pom-research] gives the evidence
for each.

## 3. Fix

**`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt`**, in `organizationDefaults()`:

```kotlin
license {
    name.set("Apache-2.0")
    url.set("https://www.apache.org/licenses/LICENSE-2.0.txt")
    // Maven's word for a project that may be downloaded from a Maven repository.
    distribution.set("repo")
}
// ...
scm {
    url.set(RepositoryBuild.REPOSITORY_URL)
    connection.set("scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git")
    developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/SpartanLabsBuildFramework.git")
}
```

The function's signature and KDoc stay. It only sets properties, so it gains no failure path and logs nothing.

**`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/RepositoryBuild.kt`**: the KDoc of `REPOSITORY_URL` (`:64`)
calls it the base of the SCM URL. Its first sentence becomes "The repository's address on GitHub: the POM's URL and its
SCM URL, and the base of Dokka's source links." The second, that the two connection strings are written out, stays true.

**`build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/GeneratedPom.kt`**: the expected entries of
`assertOrganizationPom`, amended first ([section 4](#4-regression-test)).

**`CHANGELOG.md`** and **`markers-core/CHANGELOG.md`** (the markers' POMs change too, and their line has its own file):
one entry each under `## [Unreleased]`, `### Fixed` (a new heading in the markers' file): the POMs state an SCM
connection over `https`, where they stated a `git://` address that GitHub no longer serves, and the licence as
`Apache-2.0` with the `https` address of its text (#33).

Unchanged: `build-publishing`; the script `buildframework.publication`, which calls the function; `acceptance-tests`,
whose `FrameworkFilesFixture.POM_ENTRIES` asks only that each entry is present; `PomFileComponentTest` in `test-harness`,
where the long licence name is sample text for the POM reader; and the README, which states nothing about the
framework's own POMs.

### Documentation impact

- **Level 1:** the KDoc of `REPOSITORY_URL` and the line comment on `repo`.
- **Level 3:** the two changelogs. No README change: the fix leaves the project's external shape as it was.
- **Records**, under `docs/plans/1-jvm-build-framework/`, once the change is built. The landed documents take these
  edits and no other, each with a link to this folder's `final-implementation.md`:

| Record | Place | What it takes |
|---|---|---|
| `3-repository-build/consequences.md` | section 3, Adoption | a note (`> **Corrected <date> (#33 as built):** …`) that `organizationDefaults()` no longer writes KotlinBottools' POM form, which section 5.2 of that issue's `plan.md` and the helpers in its `final-implementation.md` say it does |
| | section 6 | a follow-up naming #33: the `git://` connection in the conventions of four libraries ([KotlinBottools#79][kb79], [WebTools#122][wt122], [MyGameTools#157][mgt157], [GeneralTools#40][gt40]) |
| | section 8 | any known gap the build leaves, naming #33 |
| `8-publishing-plugin/consequences.md` | section 7, the row "The framework's own POMs in the forms the plugin writes" | a **Closed** mark |
| `11-markers/consequences.md` | the follow-up row on the POMs' address and the release on upload | a **Closed** mark for the address; the upload stays #36's |

No follow-up or known gap of `3-repository-build/consequences.md` is closed by this fix. The other places that name #33
as open (sections 3 and 5 of `8-publishing-plugin/consequences.md`, and a bullet each in `10-published-version-catalog`,
`11-markers` and `12-acceptance-tests`) give the position when those units landed, and stay as they are.

## 4. Regression test

- **Set and package:** component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`
  (`build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/`).
- **Tests:** in `PublicationConventionComponentTest`, `catalog - the POM carries the organization's entries` and
  `plugin - pluginMaven has the coordinates and the POM`; in `MultiplatformPublicationComponentTest`,
  `both generated POMs carry the organization's entries`.
- **Assertion:** `assertOrganizationPom` holds the generated POM's `url`, `inceptionYear`, `licenses`, `developers` and
  `scm` entries equal to one exact list. The amended list has `Apache-2.0`, the `https` licence address, `repo`, the
  `scm/url` without a slash and the `https` connection.
- **Test first:** with the list amended and the convention untouched, the three tests fail; with the fix they pass.
  Both classes pass on `main` today (40 tests).
- **Run:** `./gradlew :build-logic:componentTest --tests "*PublicationConventionComponentTest" --tests
  "*MultiplatformPublicationComponentTest"` for the failure and the pass, then `./gradlew :build-logic:check`.
- **No new test:** the exact comparison holds every entry on each kind of publication. The plugin markers take the same
  `pom { }` action, and the acceptance tests ask that their entries are present. No other module's set is run: their
  code is untouched, and none of their tests compares these entries.

## 5. Risks and edge cases

- **Compatibility:** no consumer is affected, since nothing is published. After the first release the entries of a
  published version are permanent.
- **A tool that knows the licence by its long name only** would miss `Apache-2.0`. The tools the
  [research][pom-research] read (deps.dev, CycloneDX, the Gradle licence report plugin and Licensee) each map it, and
  libraries get this form from the publishing plugin.
- **Reach:** one `pom { }` action covers every publication, so all of them change together.

## 6. Version control

- **Branch:** `fix/issue-33-pom-scm-and-licence`, from `main`.
- **One `fix:` change**, scoped `build-logic`: the two source files, the test support and the two changelogs, with this
  plan and the records above. No version moves.
- **Kept out:** the generated board files, which the boards' own commits carry.

[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i34]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/34
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[git-removed]: https://github.blog/changelog/2022-03-15-removed-unencrypted-git-protocol-and-certain-ssh-keys/
[pom-ref]: https://maven.apache.org/pom.html
[pom-research]: ../../8-publishing-plugin/research/pom-entries.md
[kb79]: https://github.com/SpartanLaboratories/KotlinBottools/issues/79
[wt122]: https://github.com/SpartanLaboratories/WebTools/issues/122
[mgt157]: https://github.com/SpartanLabsGaming/MyGameTools/issues/157
[gt40]: https://github.com/SpartanLaboratories/GeneralTools/issues/40
