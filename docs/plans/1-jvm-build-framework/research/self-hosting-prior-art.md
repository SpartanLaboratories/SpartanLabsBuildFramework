# How published Gradle plugin projects build themselves with their own releases

## Question

Which published Gradle plugin projects build themselves with a released or pinned earlier version of their own plugins,
and how: where the version is pinned, who moves it and when, which modules it builds, how the first release was built, and
how the project recovers when a release breaks its own build? The answer has to let three patterns be judged against each
other for a repository that publishes convention plugins, a version catalog and a multiplatform library:

- **A bootstrap:** an earlier release, or a pinned development build, builds the next version.
- **From source:** the build applies its plugins from an included build of its own source.
- **Separate build logic:** build logic of the project's own configures the build, which never applies the plugins it
  publishes.

Requirements the answer meets: the framework's three plugins are binary plugins with `java-gradle-plugin`; the publishing
plugin accepts a Kotlin/JVM module only at `1.0.0`; the first release is `1.0.0` and nothing is on Maven Central before it;
a release is one root-build invocation `./gradlew <:module:publishAndReleaseToMavenCentral ...>` that never edits files or
commits; Gradle 9.7.1.

## Bottom line

- **Every project read that applies its own plugin to itself applies a released, pinned version in a separate build, never
  the code it is building.** `com.vanniktech.maven.publish` (all modules, 0.37.0), Spotless (all modules, formatting only,
  8.12.0), detekt (its Gradle plugin module only, 2.0.0-alpha.7), the dependency-analysis plugin (its build logic, 3.20.4),
  the binary-compatibility validator (its API check, 0.17.0), Nebula's plugin-plugin (all modules, `25.+`) and ktlint-gradle
  (its plugin module, `latest.release`). A project that applies the plugins from source does so from an included build, in
  the root build only, and keeps a pinned release for the module that is the plugin (detekt, ktlint-gradle). Dokka applies
  nothing of itself in its main build; it tests the plugin from a file repository.
- **`com.vanniktech.maven.publish` applies itself.** Its included `build-logic` puts
  the previously released plugin on the classpath, and the shared convention applies it to every published module, including
  the module that is the plugin. Dokka is the one that uses separate build logic and never applies itself.
- **The pin is moved by a bot after a release, or by a person during the release, and a project that has no bot goes
  stale.** Renovate moved the pin within 0 to 3 days of a release in vanniktech, Spotless, detekt and the dependency-analysis
  plugin. The binary-compatibility validator's pin (0.17.0) trails its latest release (0.18.2) by a minor line, moved only
  in a general "update dependencies" change. Kotlin's bot advances its bootstrap about weekly.
- **Recovery is always the same two moves: revert the pin commit, or leave the self-applied path.** vanniktech reverted
  rc pins five times in one day (0.34.0) and documents "downgrade back to stable publish plugin". Kotlin reverted a bootstrap
  advance and offers `bootstrap.local=true`. Gradle reverted a wrapper update. No project read has a failure mode that
  needs more than a revert, because the pin is a one-line change in a file under version control.
- **The first release is never built by itself.** detekt's first 2.0 alpha was analysed by the 1.23.8 plugin of the previous
  plugin id. For vanniktech, Spotless, Nebula, ktlint-gradle and the validator the first release is not established.
- **For this repository: keep separate build logic for every module at `1.0.0`.** At `1.0.0` no module of this repository
  is one the released publishing plugin accepts, nothing is on Central to pin, and a release that never commits cannot move
  a pin. A pinned release of the framework's own plugins can be added after `1.0.0` to a bounded aspect of unpublished
  modules, as detekt, Spotless and the dependency-analysis plugin do, with a bot-moved static pin and separate build logic
  kept as the way back. See the recommendation.

## Findings

Each project below was read at the commit named in its heading. The "evidence" column of the comparison names the tier:
**common practice** where more than one mature project does the same, **one project** where only one does.

### 1. `com.vanniktech.maven.publish` (vanniktech/gradle-maven-publish-plugin)

Read at [`5530b6b`](https://github.com/vanniktech/gradle-maven-publish-plugin/tree/5530b6bd807912d18e398782d29a165679c4b58f)
(2026-11-28); the project's latest release is 0.37.0 (2026-06-21).

- **(a) Pattern.** A bootstrap through separate build logic: the previously released plugin is applied to this build's own
  modules.
  [`settings.gradle.kts`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/settings.gradle.kts)
  has `includeBuild("build-logic")` in `pluginManagement`. `build-logic/build.gradle.kts` has
  `implementation(libs.maven.publish.plugin)`, and the precompiled convention
  [`shared.gradle.kts`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/build-logic/src/main/kotlin/shared.gradle.kts)
  applies `id("com.vanniktech.maven.publish")`.
- **(b) Pin.** [`gradle/libs.versions.toml`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/gradle/libs.versions.toml):
  `maven-publish-plugin = "com.vanniktech:gradle-maven-publish-plugin:0.37.0"`. Static, an exact released version, as a
  library coordinate on the build-logic classpath (not a plugin alias).
- **(c) Who moves it, when.** Two actors. A maintainer sets a release candidate during the release, by hand
  (`use 0.37.0-rc1`, 2026-06-20, `05f6b6e`); Renovate then moves it to the final version after the release
  (`Update dependency com.vanniktech:gradle-maven-publish-plugin to v0.37.0`, 2026-06-21, `a499e39`). The same two-step
  appears for 0.36.0 (2026-01-18) and 0.35.0 (2025-11-11). Renovate's `automerge` is on for minor and patch updates, and its
  `allowedVersions` expression `/^v?[0-9]+(\.[0-9]+){0,2}$/` excludes `-rc` versions, so the bot never picks an rc.
- **(d) Modules.** Both: `:plugin` and `:central-portal` apply `id("shared")`. The plugin's own module is published by its
  previous release. This works because the released plugin supports a `java-gradle-plugin` module; the framework's
  publishing plugin at `1.0.0` would not.
- **(e) First release.** Not established. The oldest layout read (`buildSrc`, 2022-09, before the move to an included build)
  already had `implementation("com.vanniktech:gradle-maven-publish-plugin:0.21.0")`
  ([`5e48420`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5e48420edb6df03d9afbc17072cfd2fac02a68da/buildSrc/build.gradle.kts)).
- **(f) Recovery.** Documented and exercised.
  [`RELEASING.md`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/RELEASING.md)
  makes the pin a gate: tag an rc, set the pin to the rc, push, wait for the snapshot built by that rc to publish, then tag
  the final release. If either publish fails: fix, "Downgrade back to stable publish plugin", and "bump the `rc` version by
  1". On 2025-07-13 the 0.34.0 release took six rcs (`rc1` to `rc6` tags), with the pin moved and reverted in a run of commits
  the same day: `update to rc1` ([`4a30abb`](https://github.com/vanniktech/gradle-maven-publish-plugin/commit/4a30abbc69686f93d7ac6145a123aa882ba41bf4)),
  `downgrade rc` ([`6e702ce`](https://github.com/vanniktech/gradle-maven-publish-plugin/commit/6e702cea1f6db5d6b1edba53365f87656a7ea475)),
  `Revert "use rc2"` ([`a131f23`](https://github.com/vanniktech/gradle-maven-publish-plugin/commit/a131f2377ac60760a390aa0512bef81ff0d37127)),
  `use rc5` (`544def9`). The release's version comes from the tag
  ([`publish-release.yml`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/.github/workflows/publish-release.yml)
  sets `ORG_GRADLE_PROJECT_VERSION_NAME` from `github.ref_name`), and `gradle.properties` carries `VERSION_NAME=0.1.0-SNAPSHOT`
  "only for integration tests", so the release step itself edits no file; the pin commits are separate.

### 2. detekt (detekt/detekt)

Read at [`047cc28`](https://github.com/detekt/detekt/tree/047cc28c533983fdfcf37f93d149a9b4651dfea2) (2026-12-06); latest
release `v2.0.0-alpha.7` (2026-11-29).

- **(a) Pattern.** Two at once. The root build applies the plugin from source; the plugin's own module applies a pinned
  release.
  - From source: [`settings.gradle.kts`](https://github.com/detekt/detekt/blob/047cc28c533983fdfcf37f93d149a9b4651dfea2/settings.gradle.kts)
    has `includeBuild("build-logic")` and `includeBuild("detekt-gradle-plugin")` in `pluginManagement`, and the root
    [`build.gradle.kts`](https://github.com/detekt/detekt/blob/047cc28c533983fdfcf37f93d149a9b4651dfea2/build.gradle.kts)
    applies `id("dev.detekt")` to every project with `apply(plugin = "dev.detekt")`, analysing with `detekt(project(":detekt-cli"))`
    built from the same checkout.
  - A pinned release: [`detekt-gradle-plugin/build.gradle.kts`](https://github.com/detekt/detekt/blob/047cc28c533983fdfcf37f93d149a9b4651dfea2/detekt-gradle-plugin/build.gradle.kts)
    has the comment `// We use this published version of the detekt plugin to self analyse this project.` above
    `id("dev.detekt") version "2.0.0-alpha.7"`, and `detektPlugins("dev.detekt:detekt-rules-ktlint-wrapper:2.0.0-alpha.7")`.
    The plugin's module cannot apply the plugin from source in its own build.
- **(b) Pin.** Static, in the plugin module's plugins block (line 22) and its `detektPlugins` dependency (line 162). The
  version being built is a separate constant, `Versions.DETEKT` in `build-logic/src/main/kotlin/Versions.kt`.
- **(c) Who moves it.** Renovate, with a human fix when the new release adds findings: alpha.7 was released 2026-11-29 and
  the pin moved in `09f1343` (2026-12-02), whose message records the fixes it needed (a rule moved to a new rule set, an
  import for an extension). Earlier moves: `bc11df7` (alpha.6, 2026-08-05), `60de838` (alpha.3, 2026-05-09). The `detekt`
  group in `.github/renovate.json` keeps the artifacts in one change.
- **(d) Modules.** The pinned release covers one aspect of one module: self-analysis of `detekt-gradle-plugin`. Every other
  module is analysed by the plugin from source.
- **(e) First release.** The 2.0 line's first alpha was analysed by the previous line's plugin. Before `fb824c6`
  (2025-10-11, "Update DGP to use detekt 2.0.0-alpha.0") the plugin module had `id("io.gitlab.arturbosch.detekt") version "1.23.8"`;
  that change switched it to `id("dev.detekt") version "2.0.0-alpha.0"` once alpha.0 existed.
- **(f) Recovery.** Not established as an incident. Structurally, a broken release cannot stop the build of the other
  modules (source path), and the plugin module's pin is one line.
- **Release wiring.** The root build's `publishAndReleaseToMavenCentral` task only `dependsOn`
  `gradle.includedBuild("detekt-gradle-plugin").task(":publishAndReleaseToMavenCentral")`
  ([`releasing.gradle.kts`](https://github.com/detekt/detekt/blob/047cc28c533983fdfcf37f93d149a9b4651dfea2/build-logic/src/main/kotlin/releasing.gradle.kts)).
  An included build's task is reachable from a root task, though not as `:module:task` of the root.

### 3. Dokka (Kotlin/dokka)

Read at [`d86a311`](https://github.com/Kotlin/dokka/tree/d86a3110844ca3eb2b2e3ebe0bd3aaf3364afaa2) (2026-12-05).

- **(a) Pattern.** Separate build logic. Dokka's published Gradle plugin is its own included build
  (`includeBuild("dokka-runners/dokka-gradle-plugin")`), and every module is configured by the included `build-logic`
  (`dokkabuild.*` convention plugins), which publishes with Gradle's `maven-publish`, `signing` and the plugin-publish plugin. No build file outside tests applies `org.jetbrains.dokka`.
- **(b)-(d)** No self-applied pin exists. The plugin is tested instead: the integration-test projects apply
  `id("org.jetbrains.dokka") version "/* %{DGP_VERSION} */"`, a placeholder replaced with the version just built, resolved
  from a local file repository that the build fills. `dokkabuild.dev-maven-publish` describes itself as a "Utility for
  publishing a project to a local Maven directory for use in integration tests", and gives its reason: Maven Local "has
  some flaws". `integration_test.dokkaVersionOverride` runs the tests with a chosen Dokka version.
- **(e), (f)** Not applicable. The build never depends on a released Dokka plugin, so a defective release cannot block it.

### 4. Spotless (diffplug/spotless)

Read at [`aab4e62`](https://github.com/diffplug/spotless/tree/aab4e62ce4e15dcbca8f57af6d2593197870bd4e) (2026-11-23).

- **(a) Pattern.** Separate build logic that applies the released plugin.
  [`build-logic/build.gradle.kts`](https://github.com/diffplug/spotless/blob/aab4e62ce4e15dcbca8f57af6d2593197870bd4e/build-logic/build.gradle.kts)
  has `implementation(plugin("spotless"))` and `implementation(plugin("spotless-changelog"))`;
  `spotless.spotless-conventions.gradle.kts` applies `id("com.diffplug.spotless")`. The same build logic applies Spotless's
  own second plugin, `com.diffplug.spotless-changelog`, to compute versions.
- **(b) Pin.** [`gradle/libs.versions.toml`](https://github.com/diffplug/spotless/blob/aab4e62ce4e15dcbca8f57af6d2593197870bd4e/gradle/libs.versions.toml):
  `spotless = "com.diffplug.spotless:8.12.0"` and `spotless-changelog = "com.diffplug.spotless-changelog:3.1.2"`. Static.
- **(c) Who moves it.** Renovate, the same day as the release: 8.12.0 is dated 2026-11-21 in `plugin-gradle/CHANGES.md`
  and the bump (`e9d7838`, "Update plugin spotless to v8.12.0") is dated 2026-11-21. A maintainer sometimes lands the same
  bump by hand (8.11.0, `5cffcf6`, 2026-11-20). `.github/renovate.json5` disables Renovate for
  `gradle/pinned-libs.versions.toml`, a separate catalog that holds versions with a reason to stay.
- **(d) Modules.** All, for one aspect: `spotless.java-setup` (applied by `lib`, `lib-extra`, `plugin-gradle`,
  `plugin-maven` and `testlib`) and the root build apply the Spotless conventions, so the Gradle plugin module is
  formatted by the previous release.
- **(e) First release.** Not established.
- **(f) Recovery.** Not established. The release process in `RELEASE_CHECKLIST.md` tests the new release on external
  projects (Apache Beam, JUNG) by bumping the version there, not in this repository.

### 5. The dependency-analysis plugin (autonomousapps/dependency-analysis-gradle-plugin)

Read at [`f2c404d`](https://github.com/autonomousapps/dependency-analysis-gradle-plugin/tree/f2c404da9607f3747a57426fc26ad3abc2f0a7e2)
(found by search, beyond the projects the question names). Latest release 3.21.0 (2026-11-27); the build is at
`VERSION=3.21.1-SNAPSHOT`.

- **(a) Pattern.** Separate build logic that applies the released plugin. `build-logic/convention/build.gradle.kts` applies
  `id("com.autonomousapps.dependency-analysis")` and has `implementation(libs.dependencyAnalysisPlugin)`; the root
  `settings.gradle.kts` carries a "For dogfooding" `latestSnapshot` property, a snapshot repository restricted to the
  project's own groups, and an `-Dlocal` switch that adds `mavenLocal()`.
- **(b) Pin.** `gradle/libs.versions.toml`: `dagp = "3.20.4"`, shared by the plugin alias and the library coordinate. Static.
- **(c) Who moves it.** Renovate, with the chore message `chore: update dagp to v3.20.4.` (`868b7e3`, 2026-11-18, two days
  after the 3.20.4 release on 2026-11-16). The one commit that is not Renovate's, `chore: use latest DAGP. Fix buildHealth
  issue.` (`eedebca`, 2026-07-15), is a maintainer's.
- **(d) Modules.** The build logic's own modules (dependency analysis of the build logic and of the root). Which of the
  published modules it covers is not established.
- **(e), (f)** Not established. The `-Dlocal` switch and the snapshot repository are the local fallbacks.

### 6. Nebula's plugin-plugin (nebula-plugins/nebula-plugin-plugin)

Read at [`de20a04`](https://github.com/nebula-plugins/nebula-plugin-plugin/tree/de20a04c0587142cc891e7ac47ff773bd7eecf52)
(2026-10-19). This is the closest to a convention-plugin set: the plugin "sets up publishing and release process for all of
the other nebula plugins".

- **(a) Pattern.** A bootstrap from the project's own previous line, in the build's settings.
  [`settings.gradle`](https://github.com/nebula-plugins/nebula-plugin-plugin/blob/de20a04c0587142cc891e7ac47ff773bd7eecf52/settings.gradle):
  `id("com.netflix.nebula.plugin-plugin") version("25.+")` inside `pluginManagement.plugins`, and `build.gradle.kts` applies
  `id("com.netflix.nebula.plugin-plugin")`.
- **(b) Pin.** Dynamic, bounded by the major line: `25.+`. `v26.0.0` (2026-09-14) was built with the same line: the
  [`settings.gradle` at `v26.0.0`](https://github.com/nebula-plugins/nebula-plugin-plugin/blob/v26.0.0/settings.gradle)
  still says `25.+`, and main still says `25.+` five weeks later.
- **(c) Who moves it.** A maintainer, by hand, only on a major line. Within a line the version floats. A weekly workflow
  (`refresh-locks.yml`, `./gradlew resolve --write-locks --refresh-dependencies`, then a pull request "Update dependencies")
  rewrites `gradle.lockfile` for the build's dependencies; the lockfile read has no entry for the plugin itself.
- **(d) Modules.** Single-module repository: the plugin builds itself.
- **(e) First release.** Not established.
- **(f) Recovery.** Not established. A dynamic pin recovers by Gradle resolving the next release of the line, or by
  pinning an exact version in the file.

### 7. ktlint-gradle (JLLeitschuh/ktlint-gradle)

Read at [`95f2db2`](https://github.com/JLLeitschuh/ktlint-gradle/tree/95f2db25791c0732c276088674cd266e35e1bb64)
(2026-11-23).

- **(a) Pattern.** Both. The `plugin/` build applies the latest released plugin; the root build (samples) applies it from
  source.
  - Released: [`plugin/settings.gradle.kts`](https://github.com/JLLeitschuh/ktlint-gradle/blob/95f2db25791c0732c276088674cd266e35e1bb64/plugin/settings.gradle.kts)
    has `id("org.jlleitschuh.gradle.ktlint") version "latest.release"` and the comment "We just always pull the latest
    published version of the plugin. Downside is that the build is now not 100% reproducible. Upside is that we don't need
    to update the version in the settings.gradle.kts every release".
  - From source: the root `settings.gradle.kts` has `includeBuild("./plugin")` in `pluginManagement`, and the root
    `build.gradle.kts` applies `id("org.jlleitschuh.gradle.ktlint")`.
- **(b) Pin.** Dynamic (`latest.release`), since `b4ac270` (2025-04-25). Before it the pin read a file,
  `VERSION_LATEST_RELEASE.txt`, that the release workflow updated (`8e542fd`, 2022-03-10); before that a person moved an
  exact version after each release (`Use latest released version of plugin on itself.`, `3ac94a4`, 2021-09-09, 10.1.0 to
  10.2.0; `cf2f0f7`, 2021-12-27, 10.2.0 to 10.2.1).
- **(c) Who moves it.** Nobody now. Over time: a person after each release (2021), the release workflow (2022-2025), then
  Gradle resolution (since 2025-04).
- **(d) Modules.** The plugin module's own ktlint run.
- **(e), (f)** Not established. No issue about a release breaking the build was found by search.

### 8. The binary-compatibility validator (Kotlin/binary-compatibility-validator)

Read at [`534b4eb`](https://github.com/Kotlin/binary-compatibility-validator/tree/534b4eb256fdf5625ab1047d3091670308c84f04)
(2026-09-02); latest release 0.18.2 (2026-09-02).

- **(a) Pattern.** Separate build logic that applies a released earlier version: `buildSrc/build.gradle.kts` has
  `implementation(libs.gradlePlugin.bcv)`, and the root build applies
  `id("org.jetbrains.kotlinx.binary-compatibility-validator")` with no version, so the buildSrc classpath supplies it.
- **(b) Pin.** `gradle/libs.versions.toml`: `kotlinx-bcv = "0.17.0"`. Static, and one release line behind the build's own
  latest (0.18.2).
- **(c) Who moves it.** A maintainer, occasionally, in a general dependency update (0.13.1 to 0.17.0 in `a89014f`,
  2025-06-24, "Update dependencies"). There is no bot for it.
- **(d) Modules.** One module; the API dump check of the validator itself.
- **(e), (f)** Not established.

### 9. The Kotlin repository (JetBrains/kotlin)

Read at [`7bdc52c`](https://github.com/JetBrains/kotlin/tree/7bdc52c284043efaa9404d0a1d27b2f51094d683) (2026-12-05).

- **(a) Pattern.** A bootstrap, at tool level. The Kotlin plugin and the compiler that build the repository are an earlier
  development build, not the sources: `gradle.properties` has `bootstrap.kotlin.default.version=2.5.20-dev-6103`, and the
  [`kotlin-bootstrap` settings convention](https://github.com/JetBrains/kotlin/blob/7bdc52c284043efaa9404d0a1d27b2f51094d683/repo/gradle-settings-conventions/kotlin-bootstrap/src/main/kotlin/kotlin-bootstrap.settings.gradle.kts)
  forces it: `pluginManagement.resolutionStrategy.eachPlugin { if (requested.id.id.startsWith("org.jetbrains.kotlin.")) { useVersion(bootstrapVersion) } }`,
  puts the bootstrap repository under `exclusiveContent`, overrides `kotlinCompilerClasspath` and
  `kotlinBuildToolsApiClasspath`, and substitutes the bootstrap stdlib, reflect and compiler-embeddable projects.
- **(b) Pin.** Static development version, in `gradle.properties`, with overrides: `bootstrap.local`, `bootstrap.local.path`,
  `bootstrap.kotlin.version` with `bootstrap.kotlin.repo`, and TeamCity build coordinates.
- **(c) Who moves it.** A bot ("Kotlin Infrastructure Git Bot"), about weekly: `Advance bootstrap to 2.5.20-dev-6103`
  (`36e9972`, 2026-11-25), `...-dev-5146` (2026-11-18), `...-dev-4223` (2026-11-11), `...-dev-2623` (2026-10-29).
- **(d) Modules.** All of them. Applies to the compiler plugin, the build tools API and the stdlib the build uses.
- **(e) First release.** Not established for the Gradle plugin. The mechanism needs a bootstrap that exists; the
  `bootstrap.local` option is the way to produce one from a local build.
- **(f) Recovery.** Three, all in the repository: revert the advance (`Revert "Advance bootstrap to 2.2.20-dev-3958"`,
  [`83279bb`](https://github.com/JetBrains/kotlin/commit/83279bb6), 2025-05-22); build the compiler locally and point at it
  (`# Enable bootstrap from local build of compiler (build from ./gradlew publish)` with `#bootstrap.local=true` and
  `bootstrap.local.path`, default `./build/repo`); or name another version and repository.

### 10. Gradle itself (gradle/gradle)

Read at [`43af220`](https://github.com/gradle/gradle/tree/43af2208fdcdc88fda60dfa09ef18e35f190b66a) (2026-12-05).

- **(a) Pattern.** A bootstrap through the wrapper: `gradle/wrapper/gradle-wrapper.properties` has
  `distributionUrl=https\://services.gradle.org/distributions/gradle-9.9.3-bin.zip`, a released Gradle, built with a pinned
  checksum. The build's own conventions are separate (`includeBuild("build-logic")`, `includeBuild("build-logic-commons")`).
  The wrapper is moved to release candidates and milestones too (`9.9.0-rc-1`, `9.9.0-milestone-2`).
- **(c) Who moves it.** A bot account (`bot-gradle`, `Update Gradle wrapper to version 9.9.3`, 2026-11-27) after each
  release, and a person for milestones and release candidates.
- **(d)-(f)** Every build. The wrapper has been reverted when a newer one broke it
  (`Revert "Update wrapper to 9.0-milestone-2 for Kotlin 2.1 (#33112)"`, `d4e59fd`, 2025-04-25). The first release is not
  established.

## How comparable projects do it

| Project (commit) | Pattern | Pin: where, kind | Who moves it | Reaches | Recovery |
|---|---|---|---|---|---|
| vanniktech publish plugin (`5530b6b`) | Bootstrap through separate build logic | `gradle/libs.versions.toml` `0.37.0`, static | Maintainer sets rc; Renovate sets final | All modules, publishing | Revert to previous stable, new rc (six rcs for 0.34.0) |
| detekt (`047cc28`) | From source (root) and bootstrap (plugin module) | `detekt-gradle-plugin/build.gradle.kts` `2.0.0-alpha.7`, static | Renovate, human fix | Plugin module's self-analysis only | One-line pin; source path unaffected |
| Dokka (`d86a311`) | Separate build logic; file repository for tests | none | none | Tests only | Not needed |
| Spotless (`aab4e62`) | Bootstrap through separate build logic | `gradle/libs.versions.toml` `8.12.0`, static | Renovate, same day | All modules, formatting | Not established |
| Dependency-analysis plugin (`f2c404d`) | Bootstrap through separate build logic | `dagp = "3.20.4"`, static | Renovate, 0-3 days | Build logic and root analysis | `-Dlocal`, snapshot repository |
| Nebula plugin-plugin (`de20a04`) | Bootstrap, dynamic | `settings.gradle` `25.+` | Maintainer, major lines only | The one module | Not established |
| ktlint-gradle (`95f2db2`) | From source (root) and bootstrap (`plugin/`) | `plugin/settings.gradle.kts` `latest.release`, dynamic | Gradle resolution (earlier: release workflow, a person) | The plugin module's ktlint run | Not established |
| Binary-compatibility validator (`534b4eb`) | Bootstrap through separate build logic | `gradle/libs.versions.toml` `0.17.0`, static | A maintainer, occasionally | One module, API check | Not established |
| Kotlin (`7bdc52c`) | Bootstrap (development build) | `gradle.properties` `2.5.20-dev-6103`, static | Bot, about weekly | All modules | Revert; `bootstrap.local=true` |
| Gradle (`43af220`) | Bootstrap (wrapper) | `gradle-wrapper.properties` `9.9.3`, static | Bot after each release | All builds | Revert the wrapper |

Reading across the table, established across more than one mature project (**common practice**):

- The pin lives in a version-controlled file, as an exact version, and a bot moves it after a release (vanniktech, Spotless,
  detekt, the dependency-analysis plugin, Kotlin, Gradle).
- A plugin module cannot take its own plugin from source in its own build; a project that uses from-source builds still
  keeps a pinned release for the module that is the plugin (detekt, ktlint-gradle).
- Applying to one aspect of unpublished or non-publishing work (formatting, analysis, an API dump) is the usual scope;
  applying the released plugin to publishing and to the plugin module itself is rare and needs the released plugin to
  support its own module kind (vanniktech: a `java-gradle-plugin` module).

**One project** each: a release-candidate gate (vanniktech), a dynamic major-bounded pin (Nebula), a dynamic `latest.release`
pin with a stated cost (ktlint-gradle), and a file repository with a version placeholder for the tests (Dokka).

## Pitfalls and regrets

- **A pin that nobody moves goes stale.** The validator's pin trails its latest release by a minor line. Where a bot moves
  the pin, the lag is 0 to 3 days.
- **Each bump can add findings or break the build.** detekt's pin move to alpha.7 needed a configuration change and a
  source import in the same commit; a newer analyser or formatter adds checks. Spotless keeps a separate catalog,
  `pinned-libs.versions.toml`, out of the bot's reach for versions with a reason to stay.
- **Dynamic pins trade reproducibility.** ktlint-gradle states it in a comment: "the build is now not 100% reproducible".
  Nebula bounds the dynamic range to a major line, so a major version is a deliberate edit.
- **A release gate costs releases.** vanniktech's gate (pin the rc, wait for the snapshot built by it) took six rcs for one
  release (0.34.0) in a day. The gate needs a commit between the release candidate and the release, which a release process
  that never commits cannot make.
- **The module that is the plugin needs the plugin to accept it.** vanniktech's own plugin module is a `java-gradle-plugin`
  module and its plugin supports one; a plugin that accepts only a Kotlin/JVM module cannot publish its own plugin modules.
- **From source stops at the root.** detekt's root applies the plugin from an included build, but that build's modules are
  built and released through a root task that depends on the included build's task, not as modules of the root.
- **Tool-level bootstraps need a local way out.** Kotlin's `bootstrap.local` and Gradle's wrapper revert exist because the
  mechanism is otherwise blocked by its own failure.

## Recommendation for this repository

- **Keep separate build logic for every module at `1.0.0`.** Three reasons that come from the evidence:
  - Nothing exists to pin. The projects that bootstrap from a released version have a release to name; the one project that
    built a first release of a new line (detekt 2.0) used the previous line's plugin, which this repository does not have.
  - The released publishing plugin at `1.0.0` accepts a Kotlin/JVM module only, and none of this repository's published
    modules is one: the three plugin modules are `java-gradle-plugin` modules, the catalog has no Kotlin plugin, the markers
    are multiplatform. The self-applying projects that publish with their own plugin (vanniktech) do so because their plugin
    accepts their own module kind.
  - The release is one root invocation that edits nothing. A pin move after a release is a separate, ordinary change, as it
    is in every project read; a gate like vanniktech's needs a pin commit before the release and cannot be part of it.
- **This is Dokka's and detekt's shape** for the tests: separate build logic builds every module, and the framework's
  plugins are applied to test projects from a file repository the build fills (Dokka's `dev-maven-publish`). The existing
  acceptance tests are that mechanism.
- **After `1.0.0`, one bounded use of the released plugins is supported by precedent, if wanted.** Apply the released
  `build.base` (the one that carries detekt and the Kotlin plugin) to unpublished Kotlin/JVM modules only (the test
  harness, the acceptance tests), at an exact version in a catalog entry of this repository's own, moved by a dependency bot
  or by a person after each release, with a change to the entry as the recovery. It must not reach a module the release
  publishes, so a defective release cannot block the build of its own fix. The precedent is detekt's plugin module, Spotless
  and the dependency-analysis plugin: a bounded aspect, a static pin, a bot.
- **Rejected:** a dynamic pin (`latest.release` or `1.+`), because it makes the build depend on what is on Central the day it
  runs and removes the pin's role as the recovery; a release-candidate gate, because it needs a commit the release process
  does not make; the released plugins on the plugin modules or the markers, because the publishing plugin does not accept
  them at `1.0.0`.

## Load-bearing claims

1. **vanniktech pins its own released plugin on the build-logic classpath.**
   - Quote: `maven-publish-plugin = "com.vanniktech:gradle-maven-publish-plugin:0.37.0"` (`gradle/libs.versions.toml`) and
     `implementation(libs.maven.publish.plugin)` (`build-logic/build.gradle.kts`).
   - Sources: [libs.versions.toml](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/gradle/libs.versions.toml),
     [build-logic/build.gradle.kts](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/build-logic/build.gradle.kts).
   - Applies to: commit `5530b6b` (2026-11-28).
2. **The shared convention applies the plugin to every module, including the plugin's own.**
   - Quote: `id("com.vanniktech.maven.publish")` in `shared.gradle.kts`; `plugin/build.gradle.kts` and
     `central-portal/build.gradle.kts` each begin `plugins {` / `id("shared")`.
   - Sources: [shared.gradle.kts](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/build-logic/src/main/kotlin/shared.gradle.kts),
     [plugin/build.gradle.kts](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/plugin/build.gradle.kts).
   - Applies to: `5530b6b`.
3. **vanniktech's release gate and recovery.**
   - Quote: "The release process consists of first publishing a release candidate and then using that release candidate to
     first publish a new snapshot and then the final release." and "If the snapshot publishing fails in step 7 or the final
     release publishing after step 9 fails: 1. Fix the issue that caused the failure 2. Downgrade back to stable publish
     plugin 3. Start the whole process again and bump the `rc` version by 1".
   - Source: [RELEASING.md](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/RELEASING.md).
   - Applies to: `5530b6b`.
4. **vanniktech's pin was moved and reverted through rcs in one day.**
   - Quote: commit messages `update to rc1`, `downgrade rc`, `Revert "use rc2"`, `use rc5` on 2025-07-13.
   - Sources: [`4a30abb`](https://github.com/vanniktech/gradle-maven-publish-plugin/commit/4a30abbc69686f93d7ac6145a123aa882ba41bf4),
     [`6e702ce`](https://github.com/vanniktech/gradle-maven-publish-plugin/commit/6e702cea1f6db5d6b1edba53365f87656a7ea475),
     [`a131f23`](https://github.com/vanniktech/gradle-maven-publish-plugin/commit/a131f2377ac60760a390aa0512bef81ff0d37127).
   - Applies to: 2025-07-13; the repository has tags `0.34.0-rc1` to `0.34.0-rc6`.
5. **Renovate moves vanniktech's pin to the final release, and its rule excludes rc versions.**
   - Quote: `// Enable auto-merge for minor/patch updates.` and `allowedVersions: '/^v?[0-9]+(\\.[0-9]+){0,2}$/'`; the commit
     `Update dependency com.vanniktech:gradle-maven-publish-plugin to v0.37.0 (#1382)`, 2026-06-21.
   - Sources: [renovate.json5](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/.github/renovate.json5),
     [`a499e39`](https://github.com/vanniktech/gradle-maven-publish-plugin/commit/a499e391).
   - Applies to: `5530b6b`.
6. **vanniktech's release takes its version from the tag and edits no file.**
   - Quote: `echo "ORG_GRADLE_PROJECT_VERSION_NAME=${{ github.ref_name }}" >> $GITHUB_ENV` (publish-release workflow) and
     `# only exists for integration tests, not used for actual publishing:` / `VERSION_NAME=0.1.0-SNAPSHOT`
     (`gradle.properties`).
   - Sources: [publish-release.yml](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/.github/workflows/publish-release.yml),
     [gradle.properties](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/5530b6bd807912d18e398782d29a165679c4b58f/gradle.properties).
   - Applies to: `5530b6b`.
7. **detekt applies the plugin from source in the root build and a pinned release in the plugin module.**
   - Quote: `includeBuild("detekt-gradle-plugin")` (in `pluginManagement`, `settings.gradle.kts`);
     `// We use this published version of the detekt plugin to self analyse this project.` followed by
     `id("dev.detekt") version "2.0.0-alpha.7"` (`detekt-gradle-plugin/build.gradle.kts`).
   - Sources: [settings.gradle.kts](https://github.com/detekt/detekt/blob/047cc28c533983fdfcf37f93d149a9b4651dfea2/settings.gradle.kts),
     [detekt-gradle-plugin/build.gradle.kts](https://github.com/detekt/detekt/blob/047cc28c533983fdfcf37f93d149a9b4651dfea2/detekt-gradle-plugin/build.gradle.kts).
   - Applies to: `047cc28` (2026-12-06).
8. **detekt's pin is moved by Renovate after a release and the move needed source fixes.**
   - Quote: `Update detekt to v2.0.0-alpha.7 (#9930)` with the body `Fix build for detekt 2.0.0-alpha.7` and
     `Move DoubleMutabilityForCollection config to the new standard-library rule set in the Gradle plugin's detekt config`
     (2026-12-02); the release `v2.0.0-alpha.7` is dated 2026-11-29.
   - Sources: [`09f1343`](https://github.com/detekt/detekt/commit/09f13434),
     [release](https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7).
   - Applies to: 2026-11-29 to 2026-12-02.
9. **detekt's first 2.0 alpha was self-analysed by the previous line's plugin.**
   - Quote: the change `Update DGP to use detekt 2.0.0-alpha.0 (#8752)` replaces
     `id("io.gitlab.arturbosch.detekt") version "1.23.8"` with `id("dev.detekt") version "2.0.0-alpha.0"`.
   - Source: [`fb824c6`](https://github.com/detekt/detekt/commit/fb824c63).
   - Applies to: 2025-10-11.
10. **detekt's root release task reaches the included build by a task dependency.**
    - Quote: `description = "Publish and release included builds to Maven Central"` and
      `dependsOn(gradle.includedBuild("detekt-gradle-plugin").task(":publishAndReleaseToMavenCentral"))`.
    - Source: [releasing.gradle.kts](https://github.com/detekt/detekt/blob/047cc28c533983fdfcf37f93d149a9b4651dfea2/build-logic/src/main/kotlin/releasing.gradle.kts).
    - Applies to: `047cc28`.
11. **Dokka's main build does not apply Dokka, and its integration tests take the build's own plugin from a local file
    repository.**
    - Quote: `* Utility for publishing a project to a local Maven directory for use in integration tests.` and
      `id("org.jetbrains.dokka") version "/* %{DGP_VERSION} */"` (integration-test project).
    - Sources: [dokkabuild.dev-maven-publish.gradle.kts](https://github.com/Kotlin/dokka/blob/d86a3110844ca3eb2b2e3ebe0bd3aaf3364afaa2/build-logic/src/main/kotlin/dokkabuild.dev-maven-publish.gradle.kts),
      [it-kotlin-jvm/build.gradle.kts](https://github.com/Kotlin/dokka/blob/d86a3110844ca3eb2b2e3ebe0bd3aaf3364afaa2/dokka-integration-tests/gradle/projects/it-kotlin-jvm/build.gradle.kts).
    - Applies to: `d86a311` (2026-12-05). The absence of `org.jetbrains.dokka` in any non-test build file was established by
      searching the repository's Gradle files at this commit.
12. **Spotless pins its released plugins in a catalog and applies them in build logic.**
    - Quote: `spotless = "com.diffplug.spotless:8.12.0"` and `spotless-changelog = "com.diffplug.spotless-changelog:3.1.2"`
      (`gradle/libs.versions.toml`); `implementation(plugin("spotless"))` (`build-logic/build.gradle.kts`);
      `id("com.diffplug.spotless")` (`spotless.spotless-conventions.gradle.kts`).
    - Sources: [libs.versions.toml](https://github.com/diffplug/spotless/blob/aab4e62ce4e15dcbca8f57af6d2593197870bd4e/gradle/libs.versions.toml),
      [build-logic/build.gradle.kts](https://github.com/diffplug/spotless/blob/aab4e62ce4e15dcbca8f57af6d2593197870bd4e/build-logic/build.gradle.kts).
    - Applies to: `aab4e62` (2026-11-23).
13. **Spotless's pin moved the day of the release.**
    - Quote: `## [8.12.0] - 2026-11-21` (`plugin-gradle/CHANGES.md`) and the commit `Update plugin spotless to v8.12.0` by
      `renovate[bot]`, 2026-11-21.
    - Sources: [CHANGES.md](https://github.com/diffplug/spotless/blob/aab4e62ce4e15dcbca8f57af6d2593197870bd4e/plugin-gradle/CHANGES.md),
      [`e9d7838`](https://github.com/diffplug/spotless/commit/e9d7838f).
    - Applies to: 2026-11-21.
14. **Nebula's plugin-plugin builds itself with a major-bounded dynamic version of its own previous line, including the
    major-26 release.**
    - Quote: `id("com.netflix.nebula.plugin-plugin") version("25.+")` in `settings.gradle` at `de20a04` and at the tag
      `v26.0.0`.
    - Sources: [settings.gradle at `de20a04`](https://github.com/nebula-plugins/nebula-plugin-plugin/blob/de20a04c0587142cc891e7ac47ff773bd7eecf52/settings.gradle),
      [settings.gradle at `v26.0.0`](https://github.com/nebula-plugins/nebula-plugin-plugin/blob/v26.0.0/settings.gradle).
    - Applies to: 2026-09-14 (`v26.0.0`) and 2026-10-19.
15. **ktlint-gradle applies the latest release to itself and states the cost.**
    - Quote: "We just always pull the latest published version of the plugin / Downside is that the build is now not 100%
      reproducible" and `id("org.jlleitschuh.gradle.ktlint") version "latest.release"`.
    - Source: [plugin/settings.gradle.kts](https://github.com/JLLeitschuh/ktlint-gradle/blob/95f2db25791c0732c276088674cd266e35e1bb64/plugin/settings.gradle.kts).
    - Applies to: `95f2db2` (2026-11-23); the dynamic form dates from `b4ac270` (2025-04-25).
16. **ktlint-gradle's root build applies its plugin from an included build of its own source.**
    - Quote: `includeBuild("./plugin")` (in `pluginManagement`) and `id("org.jlleitschuh.gradle.ktlint")` in the root
      `build.gradle.kts`.
    - Sources: [settings.gradle.kts](https://github.com/JLLeitschuh/ktlint-gradle/blob/95f2db25791c0732c276088674cd266e35e1bb64/settings.gradle.kts),
      [build.gradle.kts](https://github.com/JLLeitschuh/ktlint-gradle/blob/95f2db25791c0732c276088674cd266e35e1bb64/build.gradle.kts).
    - Applies to: `95f2db2`.
17. **The binary-compatibility validator builds with its own released 0.17.0 while 0.18.2 is its latest release.**
    - Quote: `kotlinx-bcv = "0.17.0"` (`gradle/libs.versions.toml`), `implementation(libs.gradlePlugin.bcv)`
      (`buildSrc/build.gradle.kts`) and `id("org.jetbrains.kotlinx.binary-compatibility-validator")` (root
      `build.gradle.kts`); the latest release tag is `0.18.2`, 2026-09-02.
    - Sources: [libs.versions.toml](https://github.com/Kotlin/binary-compatibility-validator/blob/534b4eb256fdf5625ab1047d3091670308c84f04/gradle/libs.versions.toml),
      [buildSrc/build.gradle.kts](https://github.com/Kotlin/binary-compatibility-validator/blob/534b4eb256fdf5625ab1047d3091670308c84f04/buildSrc/build.gradle.kts),
      [releases](https://github.com/Kotlin/binary-compatibility-validator/releases/tag/0.18.2).
    - Applies to: `534b4eb` (2026-09-02).
18. **The dependency-analysis plugin pins its own released version in build logic and a bot moves it.**
    - Quote: `dagp = "3.20.4"` (`gradle/libs.versions.toml`), `id("com.autonomousapps.dependency-analysis")`
      (`build-logic/convention/build.gradle.kts`) and the commit `chore: update dagp to v3.20.4.` by `renovate[bot]`
      (2026-11-18).
    - Sources: [libs.versions.toml](https://github.com/autonomousapps/dependency-analysis-gradle-plugin/blob/f2c404da9607f3747a57426fc26ad3abc2f0a7e2/gradle/libs.versions.toml),
      [convention/build.gradle.kts](https://github.com/autonomousapps/dependency-analysis-gradle-plugin/blob/f2c404da9607f3747a57426fc26ad3abc2f0a7e2/build-logic/convention/build.gradle.kts),
      [`868b7e3`](https://github.com/autonomousapps/dependency-analysis-gradle-plugin/commit/868b7e36).
    - Applies to: `f2c404d` (the commit read).
19. **Kotlin builds its Gradle plugin and compiler from a pinned development build, forced for every Kotlin plugin id.**
    - Quote: `bootstrap.kotlin.default.version=2.5.20-dev-6103` (`gradle.properties`) and
      `if (requested.id.id.startsWith("org.jetbrains.kotlin.")) {` / `useVersion(bootstrapVersion)` (`kotlin-bootstrap.settings.gradle.kts`).
    - Sources: [gradle.properties](https://github.com/JetBrains/kotlin/blob/7bdc52c284043efaa9404d0a1d27b2f51094d683/gradle.properties),
      [kotlin-bootstrap.settings.gradle.kts](https://github.com/JetBrains/kotlin/blob/7bdc52c284043efaa9404d0a1d27b2f51094d683/repo/gradle-settings-conventions/kotlin-bootstrap/src/main/kotlin/kotlin-bootstrap.settings.gradle.kts).
    - Applies to: `7bdc52c` (2026-12-05).
20. **Kotlin's bot advances the bootstrap, a revert and a local option exist.**
    - Quote: commits `Advance bootstrap to 2.5.20-dev-6103` (2026-11-25, "Kotlin Infrastructure Git Bot") and
      `Revert "Advance bootstrap to 2.2.20-dev-3958"` (2025-05-22); `# Enable bootstrap from local build of compiler (build
      from ./gradlew publish)` / `#bootstrap.local=true`.
    - Sources: [`36e9972`](https://github.com/JetBrains/kotlin/commit/36e99721),
      [`83279bb`](https://github.com/JetBrains/kotlin/commit/83279bb6),
      [gradle.properties](https://github.com/JetBrains/kotlin/blob/7bdc52c284043efaa9404d0a1d27b2f51094d683/gradle.properties).
    - Applies to: 2025-05-22 and 2026-11-25.
21. **Gradle builds itself with a released wrapper that a bot moves, and has reverted a wrapper update.**
    - Quote: `distributionUrl=https\://services.gradle.org/distributions/gradle-9.9.3-bin.zip`; commits
      `Update Gradle wrapper to version 9.9.3` by `bot-gradle` (2026-11-27) and
      `Revert "Update wrapper to 9.0-milestone-2 for Kotlin 2.1 (#33112)"` (2025-04-25).
    - Sources: [gradle-wrapper.properties](https://github.com/gradle/gradle/blob/43af2208fdcdc88fda60dfa09ef18e35f190b66a/gradle/wrapper/gradle-wrapper.properties),
      [`a592940`](https://github.com/gradle/gradle/commit/a5929409), [`d4e59fd`](https://github.com/gradle/gradle/commit/d4e59fd5).
    - Applies to: `43af220` (2026-12-05).

## Gaps

- **First releases.** Only detekt's 2.0 line is shown. How vanniktech, Spotless, Nebula, ktlint-gradle, the validator and the
  dependency-analysis plugin built their first release is not established; the oldest layouts read already have a self-pin.
- **Recovery incidents.** Shown for vanniktech (rc reverts), Kotlin and Gradle (reverts). For Spotless, Nebula, the
  validator and the dependency-analysis plugin no incident was found; ktlint-gradle's issue tracker was searched for
  "itself", "latest.release" and "build fails" with no result. A search of titles is not a search of discussions.
- **What the pins cover in the dependency-analysis plugin and Spotless's changelog plugin.** Read only at the level of the
  build-logic files; which published modules each covers was not traced.
- **Release dates quoted from commits and tags** (the `36e9972` and `83279bb` bot and revert dates, tag dates) come from the
  GitHub API, not from the projects' release notes, except where a release page is cited.
- **Whether a bot can move a version declared as a Gradle plugin alias or a library coordinate** is a Renovate and
  Dependabot question that is outside this report.
- **The framework's own `build.base` on unpublished modules.** The report shows that precedent exists for a bounded aspect;
  whether the released `build.base` would be correct on the test harness and acceptance tests was not examined.
