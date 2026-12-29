# Issue #3 — The repository's own build (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#3][i3], unit `repository-build` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `94b4402`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 12 for the seams with the other units, section
  13 for the follow-ups); [`final-implementation.md`](final-implementation.md), the build as built;
  [`research/README.md`](research/README.md).

## 1. Published artifacts

None. No module is included in the build, `build-logic` is an unpublished included build that sets no group, and every
build stays at `1.0.0-SNAPSHOT`. The first published module, `build-base`, arrives with [#6][i6]; what the framework
publishes is the parent's [section 1](../consequences.md#1-published-artifacts).

## 2. Blast radius in this repository

Everything is new except `README.md`, which gains its first form with its `## Documentation` section unchanged.

- **New at the root:** the Gradle 9.7.1 wrapper (`gradlew`, `gradlew.bat`, `gradle/wrapper/`), `.gitignore`,
  `.gitattributes`, `gradle.properties`, `gradle/libs.versions.toml`, `gradle/build.versions.toml`, `settings.gradle.kts`,
  `build.gradle.kts`, `LICENSE`, `CONTRIBUTING.md` and `CHANGELOG.md`; the branding files
  `docs/brand/spartan-laboratories-logo.png` and `docs/dokka/styles/dokka-styles.css`.
- **New in `build-logic/`:** its settings and build scripts, the five convention scripts, the helpers in
  `com.spartanlabs.buildlogic`, and its tests in `com.spartanlabs.testing.<set>.buildlogic`
  ([`plan.md`](plan.md#6-file-by-file-changes) section 6).
- **The commands the repository gains:** `./gradlew build`, whose `check` also runs `build-logic`'s tests;
  `./gradlew :build-logic:check`; and `./gradlew dokkaGeneratePublicationHtml`, off `check`, whose aggregate has no
  member, and so writes no page, until `build-base` joins it.
- **What a build now needs:** a JDK 21 that Gradle's toolchain detection finds on the machine, since no toolchain is
  downloaded; and no repository declared in a project, since the settings fail the build on one.
- **Ignored paths:** `build/` directories are ignored except under `src/main/` and `src/test/`, so the framework's package
  `com.spartanlabs.build` is never ignored.

## 3. Adoption

Nothing to adopt. The repository had no build, and no class in it uses a mechanism this unit replaces. KotlinBottools'
files are copied from its `main` at
[`84ed6ea`](https://github.com/SpartanLaboratories/KotlinBottools/tree/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac), and
KotlinBottools is not changed.

> **Corrected 2026-12-23 (#33 as built):** `organizationDefaults()` no longer writes KotlinBottools' POM form, which
> section 5.2 of [`plan.md`](plan.md#52-the-five-conventions) and [`final-implementation.md`](final-implementation.md#helpers)
> say it does: the licence is `Apache-2.0`, at its `https` address, with the distribution `repo`; the SCM `url` has no
> slash at its end; and the SCM connection reads over `https`. See
> [`33-pom-scm-and-licence/final-implementation.md`](33-pom-scm-and-licence/final-implementation.md).

> **Corrected 2026-12-23 (#36 as built):** `buildframework.publication` gives `publishToMavenCentral` both arguments,
> `automaticRelease = false` and `validateDeployment = DeploymentValidation.VALIDATED`, where section 5.2 of
> [`plan.md`](plan.md#52-the-five-conventions) and [`final-implementation.md`](final-implementation.md#conventions) have
> the call without them, which left both to Gradle properties. See
> [`36-publication-auto-release/final-implementation.md`](36-publication-auto-release/final-implementation.md).

## 4. Sibling units

No sibling unit has landed. What each later unit takes from this one is the parent's
[section 6](../consequences.md#6-sibling-units); the values this unit fixes at each seam are given in full in
[`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12.

Every Kotlin module that applies `buildframework.publication` sits directly under the root directory, in a directory
named as its project, where [the parent's layout](../architecture.md#5-the-repositorys-layout) places each, because
`themeDokka()` builds the module's Dokka source link, `<repository>/blob/main/<module name>/src`, from the project's name
([`final-implementation.md`](final-implementation.md#helpers)). This binds `build-base`, `build-jvm-library` and
`build-publishing` ([#6][i6] to [#8][i8]), and `markers-core` ([#11][i11]) if its Dokka configuration goes through
`themeDokka()`.

- **[#4][i4] `test-harness`:** the system properties `buildframework.testkit.home` and `buildframework.testkit.projects`,
  the single-permit lock `testKitHomeLock` and the 30-minute timeout on `integrationTest`, `e2eTest` and
  `nonfunctionalTest`; the per-module `test` repository the published plugin source reads from; the throwaway key the
  harness supplies for a test publication at a release version.
- **[#5][i5] `ci`:** root `build` and `check`, whose `check` runs `build-logic`'s; `dokkaGeneratePublicationHtml`, off
  `check`, which passes with no member module (section 7, U3), so `ci` can land before `base-plugin`. A set's task exists
  only where a module declares the set, so a job that names one before any module declares it needs a lifecycle task at
  the root.
- **[#6][i6] `base-plugin`:** the detekt baseline at `build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml`
  exists before any module applies `buildframework.plugin-module`, because detekt fails on a listed file that is missing;
  the opt-in marker joins that convention's `apiValidation { nonPublicMarkers }`; `build-base` is included in the settings
  and in the root aggregate.
- **[#7][i7] `jvm-library-plugin` and [#8][i8] `publishing-plugin`:** the same four conventions as `base-plugin`; each
  module is included in the settings and in the root aggregate.
- **[#9][i9] `publication-checks`:** nothing; no convention here applies the checks to the framework's modules.
- **[#10][i10] `version-catalog`:** the version-catalog platform of `buildframework.publication`; `gradle/libs.versions.toml`
  as the published catalog's source, the second catalog file never published.
- **[#11][i11] `markers`:** `markersVersion`, which the markers' script sets as `version` before it applies
  `buildframework.publication`, since the convention reads the version once, when it is applied; `FAIL_ON_PROJECT_REPOS`,
  which the JavaScript target's Node and Yarn repository runs into; `kotlin.stdlib.default.dependency=false`, so the
  markers pin their standard library at 2.3.0 themselves; the markers' conventions and the multiplatform kind, which that
  unit adds to `build-logic`.
  > **Corrected 2026-12-22 (#11 as built):** the JavaScript target, with no environment chosen, declares no Node or Yarn
  > repository, so the markers build under `FAIL_ON_PROJECT_REPOS` with the settings unchanged. See
  > [`../11-markers/consequences.md`](../11-markers/consequences.md#6-the-landed-units-follow-ups-and-known-gaps),
  > section 6.
- **[#12][i12] `acceptance`:** the framework modules' `test` repositories, each emptied before a publication; a test
  publication unsigned at a snapshot version and signed with the harness's throwaway key at a release version.
  > **Corrected 2026-12-22 (#11 as built):** a test publication is unsigned at a release version too, and needs no key: a
  > build that publishes a module only to its `test` repository signs nothing of it, at any version. See
  > [`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4.
- **[#13][i13] `project-site`:** the aggregate's output under the root's `build/dokka/html`, and the branding files.
- **[#14][i14] `first-release`:** the two version entries it moves to `1.0.0`, which the gating test of the root files
  accepts.

## 5. Neighbouring issues

- **[#22][i22]**, open: the organization's Dokka theme shipped with the framework (F9). Until it lands, the theme lives at
  R-104's paths, which this unit lays down from KotlinBottools' copy.
- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release (F10). It relies on the
  conventions being separate plugins, so that a module can take one concern from a release and the nested-build
  convention from `build-logic`, and it puts the pinned release in a `[plugins]` table of `gradle/build.versions.toml`.
  > **Corrected 2026-12-25 ([#23][i23] as built):** the release is named in the settings, by the version of the
  > published catalog they import, and not in `gradle/build.versions.toml` (section 6).

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The markers' conventions and the multiplatform kind of `buildframework.publication` | [#11][i11] | The multiplatform library with its JVM target, and the JavaScript compile check, in `build-logic`; the repositories mode relaxed, or the Node and Yarn repository declared in the settings, if the JavaScript target needs it. **Closed** by [#11][i11]: the three conventions and the kind are in `build-logic`, and the settings need neither change ([`../11-markers/consequences.md`](../11-markers/consequences.md#6-the-landed-units-follow-ups-and-known-gaps), section 6) |
| A lifecycle task at the root for a set's task name, and the API documentation job's command | [#5][i5] | A CI job that can name a set before every module declares it |
| The signing of a test publication at a release version | The units that publish at a release version, with the key from [#4][i4] | Test publications that pass unchanged on the release commit. **Closed** by [#11][i11], with no key: a build that publishes a module only to its `test` repository signs nothing of it, at any version ([`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4) |
| What the in-memory tests cannot show: configuration-cache store and reuse, task execution, dependency resolution, the published plugin markers, and the deletion of the test repository before a publication | The nested-build tests, from [#4][i4] on | Those behaviours under test |
| The pinned release in `gradle/build.versions.toml`, and the two test modules on the JVM library plugin | [#23][i23] | The test modules built by a release. **Closed** by [#23][i23], with the release named in the settings, by the version of the published catalog they import ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#51-what-names-the-release), section 5.1) |
| `build-base`'s opt-in marker in `buildframework.plugin-module` | [#6][i6] | Declarations behind the marker kept out of the API dumps |
| R-30's sentence for Gradle's logger in build logic | The organization's rules, before [#6][i6] lands ([parent section 5](../consequences.md#5-the-organizations-rules-and-documents)) | Until then `build-logic` logs through Gradle's logger while R-30 names kotlin-logging for all Kotlin code |
| R-25's sentence: build tooling that carries third-party tools is versioned by what a release does to its own surface | The organization's rules, before the first release, [#14][i14] ([parent section 5](../consequences.md#5-the-organizations-rules-and-documents)) | The rule behind `CONTRIBUTING.md`'s versioning of a framework that carries the Kotlin, Dokka, detekt, validator and publishing plugins. **Closed** by [SpartanLaboratories/.github#35](https://github.com/SpartanLaboratories/.github/issues/35): R-150, which replaced R-25, says of every published library how far a dependency's new version moves its own, and the README and `CONTRIBUTING.md` say what the framework's own surface is |
| R-135's sentence: a repository with a second version line keeps that line's CHANGELOG in the line's module, and the root file names each of its releases with a link | The organization's rules, before the first release, [#14][i14] ([parent section 5](../consequences.md#5-the-organizations-rules-and-documents)) | The rule behind the markers line's `markers-core/CHANGELOG.md`, which `CONTRIBUTING.md` already describes. **Closed** by [SpartanLaboratories/.github#33](https://github.com/SpartanLaboratories/.github/issues/33) |
| The first walkthrough of `CONTRIBUTING.md`'s test-set instructions: a module's `testSets { declare(...) }` and `./gradlew <set>Test` | [#6][i6], with `build-base`, the first module that declares a set ([`plan.md`](plan.md#9-test-plan) section 9) | The instructions followed as written on a real module |
| The root aggregate's first member: its rendered index, which shows no module version (assumption U7, section 7), and the README's **Building** sentence "No module is in the build yet, so it writes no page for now.", which stops being true then ([`final-implementation.md`](final-implementation.md#deviations), deviation 8) | [#6][i6], when `build-base` joins the aggregate | U7 seen on the page, and a README that says what `dokkaGeneratePublicationHtml` writes once a module is in the build; if a version shows, [#13][i13] settles how the aggregate names the two version lines |
| The `git://` SCM connection in the publishing conventions of four libraries, the fault that [#33][i33] corrects in this repository ([`33-pom-scm-and-licence/final-implementation.md`](33-pom-scm-and-licence/final-implementation.md)) | [KotlinBottools#79][kb79], [WebTools#122][wt122], [MyGameTools#157][mgt157] and [GeneralTools#40][gt40] | Published POMs of those libraries that name a source anyone can read |
| The javadoc jar of a Gradle plugin module without the Kotlin JVM plugin, a [known gap of #10](../10-published-version-catalog/consequences.md#8-known-gaps) that [#36][i36]'s change leaves as it is; no module here is of that kind | [#56][i56] | A publication of such a module that builds, or a clear refusal of the module. **Closed** by [#79][i79]: the publishing plugin refuses such a module |
| R-104's requirement of a Dokka javadoc jar for every library, which names no exception for a version catalog, a publication with no code to document: `build-catalog` publishes none ([`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12), which [#36][i36]'s change leaves as it is | The organization's rules | The catalog excepted by the rule, or given a jar |

## 7. The plan's assumptions

Every assumption of [`plan.md`](plan.md#3-assumptions) section 3 holds. Two hold with a limit: U7's is a follow-up
(section 6) and U4's a known gap (section 8). The outcomes rest on [the spike](final-implementation.md#spike) and
[the verification](final-implementation.md#verification).

| Assumption | Outcome |
|---|---|
| U1: the publishing plugin's base plugin, its calls and the validator apply under `ProjectBuilder`, and the project evaluates with the Kotlin plugin and Dokka | Holds |
| U2: Dokka 2.3.0 applies with no plugin-mode property | Holds |
| U3: the parent's A10, the root aggregate runs with no member module | Holds: the aggregate passes and writes no page, so [#5][i5] can land before [#6][i6] |
| U4: Gradle's toolchain detection finds a JDK 21 | Holds, on the machine the build was verified on, only through a JDK 21 that an earlier build auto-provisioned into the Gradle user home (section 8) |
| U5: a convention applies by its file-name id | Holds |
| U6: the carried plugins and their dependencies resolve from Maven Central alone | Holds |
| U7: the root aggregate shows no module version | Holds in the configuration: Dokka runs with no module version. No page is written before a module joins, so the page itself is first seen with `build-base` (section 6) |
| U8: the environment filter leaves the configuration-cache entry independent of the environment | Holds: a changed `ORG_GRADLE_PROJECT_` variable leaves the entry reused |
| U9: the four internal-API reads exist on Gradle 9.7.1 | Holds |
| U10: `kotlin-test-junit5` 2.5.0 compiles and runs under the embedded Kotlin 2.4.0 | Holds |

## 8. Known gaps

- **A JDK 21 that only an earlier download provides.** The build downloads no toolchain, and on the machine it was verified
  on, Gradle's toolchain detection finds a JDK 21 only in the Gradle user home, where an earlier build auto-provisioned it.
  Gradle 9.7.1 reports that use as deprecated, to fail with an error in Gradle 10
  ([`final-implementation.md`](final-implementation.md#verification)). A build there passes today and fails once the
  wrapper moves to Gradle 10, unless a JDK 21 is installed where detection finds it, as `CONTRIBUTING.md` asks; a CI
  runner installs one ([#5][i5]).
- **`componentTest`'s description leaves out the environment check.** `build-logic/build.gradle.kts` describes the task
  as "Component - each convention applied by id to an in-memory project.", but the task also runs
  `TestEnvironmentComponentTest`, which checks that the JVM it runs in holds the filter's marker and no
  `ORG_GRADLE_PROJECT_` variable ([`final-implementation.md`](final-implementation.md#helpers)). The description gains
  the check with the next unit that changes `build-logic`, and no later than [#6][i6], whose opt-in marker edits
  `buildframework.plugin-module` (section 6).
- **A test name in `PublicationConventionComponentTest` misstates where the footer comes from.** The test "dokka - the
  theme and the footer come from the root project directory" asserts that the stylesheet and the logo are read from the
  root project directory and that the footer is the constant `RepositoryBuild.DOKKA_FOOTER`, read from no file, as
  `themeDokka()`'s KDoc says. The name is corrected in the same change as `componentTest`'s description.
- **No test compares the entries of a plugin marker's POM** ([#33][i33],
  [`33-pom-scm-and-licence/final-implementation.md`](33-pom-scm-and-licence/final-implementation.md)).
  `assertOrganizationPom` holds the generated POMs of the catalog, of `pluginMaven` and of the two multiplatform
  publications to the exact entries. Of a marker's publication the component tests compare the group alone, and the
  acceptance tests ask that the entries Maven Central asks for are there and not blank. One `pom { }` action covers every
  publication, so a marker's entries come to differ only if that changes, and no test would then fail. Comparing the
  POM of the sample's `samplePluginMarkerMaven` in `PublicationConventionComponentTest` would close it.
  > **Closed 2026-12-29 (#79 as built):** the publishing plugin publishes the plugin modules, and
  > `GradlePluginModuleComponentTest` compares a marker's POM entries.
- **A release takes every upload of its build** ([#36][i36]). The Maven publish plugin sends what one build uploads as
  one deployment, which is released if the build releases any module of it: beside
  `publishAndReleaseToMavenCentral` of one module, `publishToMavenCentral` of another releases that one too.
  `buildframework.publication` refuses no such build, where `build-publishing` refuses a library's
  ([`36-publication-auto-release/plan.md`](36-publication-auto-release/plan.md#5-risks-and-edge-cases) section 5). A
  release of the framework names `publishAndReleaseToMavenCentral` for each module it uploads. [#57][i57] asks for the refusal.
  **Closed** by [#57][i57]: `buildframework.publication` refuses such a build before any of its tasks runs
  ([`57-own-release-guard/plan.md`](57-own-release-guard/plan.md)).
- **A release's build can fail and the release still happen** ([#36][i36]). The wait for Maven Central's validation
  ends after 15 minutes, or `SONATYPE_CLOSE_TIMEOUT_SECONDS`, and the build then fails. The upload has been sent for
  automatic release by then, which the failure does not withdraw: Central
  [publishes it if it passes validation][central-api].
  > **Corrected 2026-12-23 (#14 as built):** the wait is an hour: the root `gradle.properties` sets
  > `SONATYPE_CLOSE_TIMEOUT_SECONDS`. What to do after a build that fails while it waits is in
  > [`../14-first-release/plan.md`](../14-first-release/plan.md#57-the-release), section 5.7.
- **With isolated projects an upload at a release version without its release fails, even where nothing would release
  it** ([#57][i57]). A module cannot read the other projects' tasks there, and every published module stands below the
  root ([`57-own-release-guard/plan.md`](57-own-release-guard/plan.md#5-risks-and-edge-cases) section 5), as in a library
  of more than one project
  ([`../8-publishing-plugin/consequences.md`](../8-publishing-plugin/consequences.md#8-known-gaps), section 8). Nothing
  in the repository turns isolated projects on. With them on, a module is uploaded by `publishAndReleaseToMavenCentral`,
  which releases it; an upload alone needs them off, as the failure says.
- **On a hit of the configuration cache the check does not run again** ([#57][i57]), as
  [the library's](../8-publishing-plugin/consequences.md#8-known-gaps) does not: the stored task graph is one the check
  let through, and no test reuses the entry of a build that uploads to Maven Central.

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
[i22]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
[i33]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/33
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[i56]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/56
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[kb79]: https://github.com/SpartanLaboratories/KotlinBottools/issues/79
[wt122]: https://github.com/SpartanLaboratories/WebTools/issues/122
[mgt157]: https://github.com/SpartanLabsGaming/MyGameTools/issues/157
[gt40]: https://github.com/SpartanLaboratories/GeneralTools/issues/40
[central-api]: https://central.sonatype.org/publish/publish-portal-api/
