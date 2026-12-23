# Issue #33 — The SCM connection and the licence in the framework's own POMs (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-33-pom-scm-and-licence`.
- **Records:** the follow-up and the known gap this fix leaves are in [#3's `consequences.md`](../consequences.md),
  sections 6 and 8.

A section number below is one of the plan's.

## As built

- **The POM entries** ([section 3](plan.md#3-fix)). `MavenPom.organizationDefaults()` writes the licence as
  `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as
  `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as
  `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature and the other entries are
  as they were, and `buildframework.publication`, which calls it, is unchanged.
- **Comments and KDoc** ([section 3](plan.md#3-fix)). The KDoc of `organizationDefaults()` states the forms of the licence
  and of the two SCM connections (deviation 1). Line comments say why `distribution` is `repo` and why `connection` is an
  `https` address (deviation 2). The KDoc of `REPOSITORY_URL` names the constant as the POM's URL and its SCM URL, and as
  the base of Dokka's source links. The KDoc of `MULTIPLATFORM_LIBRARY_KOTLIN` names the alias of the markers' standard
  library (deviation 3).
- **The regression test** ([section 4](plan.md#4-regression-test)). `assertOrganizationPom` expects the five amended
  entries. `generatedPom`, with which it reads a publication's POM, has a comment on the task name it builds (deviation
  2).
- **The changelogs** ([section 3](plan.md#3-fix)). `CHANGELOG.md` and `markers-core/CHANGELOG.md` each record the
  corrected entries under `### Fixed` of `## [Unreleased]`, a heading the markers' file gains.

No version moves: both version lines stay at `1.0.0-SNAPSHOT`, and nothing of them is published.

## Deviations

1. **The KDoc of `organizationDefaults()` changes** ([section 3](plan.md#3-fix), which keeps it). It states that the
   licence is named by its SPDX identifier, with the distribution `repo`, that both SCM connections have Maven's form
   `scm:git:<address>`, and that `connection` reads over `https` without an account while `developerConnection` writes
   over `ssh`. A published POM cannot be changed, so the forms the function writes belong to its contract, not the list of
   entries alone. The forms are those of the [research on Maven's licence and SCM entries][research-f1].
2. **Two more line comments** ([section 3](plan.md#3-fix) and its
   [documentation impact](plan.md#documentation-impact), which name one, on `repo`). On `connection`, why the address is
   an `https` one: GitHub serves no `git://` address ([research, F3][research-f3]), and an `ssh` one asks for an account
   even to read. In `generatedPom`, that the string it builds is the name Gradle gives the task that writes a
   publication's POM: the helper reaches the task by that name, which Gradle derives from the publication's and no code of
   this repository declares.
3. **The KDoc of `MULTIPLATFORM_LIBRARY_KOTLIN` is corrected** ([section 3](plan.md#3-fix), which changes only the KDoc of
   `REPOSITORY_URL` in `RepositoryBuild.kt`). It named `markers-kotlin`, a version in `gradle/build.versions.toml`, as the
   standard library the markers publish. The library is the alias `markers-kotlin-stdlib`, at the version
   `markers-kotlin` ([#11's plan, section 5.2](../../11-markers/plan.md#52-the-two-floors)).
4. **Four more places in the same files documented** ([section 3](plan.md#3-fix), which names none of them), with no change to
   what the code does. The KDoc of `leaveTestPublicationsUnsigned()` states when the signing decision is made and read. The
   constant `DOKKA_FOOTER` is marked as HTML for the editor. The KDoc of `generatedPom` states that the written file is
   parsed as XML. In `assertOrganizationPom`, a line comment says which of the POM's elements are not compared.

## Verification

Run on 2026-12-23, on Windows.

| Command | Result |
|---|---|
| `./gradlew :build-logic:componentTest --tests "*PublicationConventionComponentTest" --tests "*MultiplatformPublicationComponentTest"`, with the expected entries amended and the convention untouched | 40 tests, 3 failed: the three that section 4 names, each on the licence's name, address and distribution, the SCM `url` and the SCM connection |
| The same command, with the fix | 40 tests, all passed |
| `./gradlew :build-logic:check` | passed: 216 tests, none failed or skipped |
| The `generatePomFileFor…Publication` task of each of the nine publications | every POM, the three plugin markers' included, meets the four requirements of section 1, and none holds a `git://` address |

[research-f1]: ../../8-publishing-plugin/research/pom-entries.md#f1-mavens-text-on-licence-and-scm-consensus-maven-pom-reference
[research-f3]: ../../8-publishing-plugin/research/pom-entries.md#f3-git-is-gone-from-github-consensus-github-2021-and-2022
