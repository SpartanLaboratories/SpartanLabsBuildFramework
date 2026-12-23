# Issue #33 — The SCM connection and the licence in the framework's own POMs (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-33-pom-scm-and-licence`.

A section number below is one of the plan's.

## As built

- **The POM entries** ([section 3](plan.md#3-fix)). `MavenPom.organizationDefaults()` writes the licence as
  `Apache-2.0`, at `https://www.apache.org/licenses/LICENSE-2.0.txt`, with the distribution `repo`; the SCM `url` as
  `RepositoryBuild.REPOSITORY_URL`, with no slash at its end; and the SCM connection as
  `scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git`. Its signature, its KDoc and the other
  entries are as they were.
- **The KDoc of `REPOSITORY_URL`** names the constant as the POM's URL and its SCM URL, and as the base of Dokka's
  source links.
- **The regression test** ([section 4](plan.md#4-regression-test)). `assertOrganizationPom` expects the five amended
  entries.

## Deviations

None.

## Verification

Run on 2026-12-23, on Windows.

| Command | Result |
|---|---|
| `./gradlew :build-logic:componentTest --tests "*PublicationConventionComponentTest" --tests "*MultiplatformPublicationComponentTest"`, with the expected entries amended and the convention untouched | 40 tests, 3 failed: the three that section 4 names, each on the licence's name, address and distribution, the SCM `url` and the SCM connection |
| The same command, with the fix | 40 tests, all passed |
| `./gradlew :build-logic:check` | passed: 216 tests, none failed or skipped |
| `./gradlew :build-base:generatePomFileForPluginMavenPublication` | the generated POM states the licence and SCM entries above |
