# Issue #4 — The TestKit harness (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#4][i4], unit `test-harness` of
  [`../architecture.md`](../architecture.md#11-decomposition).
- **Scope:** what this unit's build does to the repository and what it leaves for the units after it. The whole design's
  consequences are the parent's [`../consequences.md`](../consequences.md); this file adds what this unit fixes.
- **Baseline:** `main` at `bebeca7`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 12 for the seams with the other units, section
  13 for the follow-ups); [`final-implementation.md`](final-implementation.md), the build as built;
  [`research/README.md`](research/README.md).

## 1. Published artifacts

None. `test-harness` is an unpublished project of the root build: it applies no publication convention and is not a
member of the root Dokka aggregate, so no consumer outside this repository sees it. It declares no group or version of its
own: like every project of the build it takes the group `io.github.spartanlaboratories` and the version `1.0.0-SNAPSHOT`
from the root `gradle.properties`, and its `apiElements` variant carries the capability
`io.github.spartanlaboratories:test-harness:1.0.0-SNAPSHOT`, which only projects of this build resolve
([`final-implementation.md`](final-implementation.md#assumptions), A1). Both version lines stay at `1.0.0-SNAPSHOT`
([`plan.md`](plan.md#613-the-version-lines) section 6.13). What the framework publishes is the parent's
[section 1](../consequences.md#1-published-artifacts).

## 2. Blast radius in this repository

- **New:** the module `test-harness/`: its build script; the harness in `com.spartanlabs.testing.support.build` (the
  workspace, nested builds, sample projects, the plugin source with its file repositories, the five report readers with
  the resolution-report script, and the throwaway key); and its tests in the gating, component, deterministic,
  integration and nonfunctional sets ([`plan.md`](plan.md#67-the-modules-test-sets) section 6.7), with the support only
  they use, among it the JUnit Platform launcher session listener that names logback as their slf4j provider and the
  recorder of the harness's log that their log cases share ([`plan.md`](plan.md#7-file-by-file-changes) section 7).
- **Changed at the root:** `settings.gradle.kts` includes `test-harness`, the build's first project;
  `gradle/build.versions.toml` gains a `[versions]` table and the harness's four libraries (kotlin-logging, slf4j-api,
  kotlinx-serialization-json and BouncyCastle's `bcpg-jdk18on`). `build.gradle.kts` and `gradle.properties` are unchanged.
- **Changed in `build-logic/`:** `CatalogsGatingTest` pins the second catalog file's new content, and
  `RootBuildFilesGatingTest` pins `test-harness` as the one project the root settings include; `componentTest`'s
  description and one test name of `PublicationConventionComponentTest` are reworded
  ([`plan.md`](plan.md#611-build-logics-wording-fixes) section 6.11). No convention, helper or generated constant changes.
- **What `./gradlew build` does now:** it also compiles `test-harness` and runs its gating, component and deterministic
  sets through `test`. Adding or removing a set folder of the module's test sources, an empty one included, runs the
  gating tests again. The sets that start nested builds are not on `check`:
  `./gradlew integrationTest nonfunctionalTest` runs them, one nested build at a time behind the build's single-permit
  lock, each task within its 30-minute timeout ([`plan.md`](plan.md#610-running-the-tests-and-what-they-cost) section
  6.10). `nonfunctionalTest` holds the tests of the harness's security controls ([`plan.md`](plan.md#nonfunctional-set)
  section 9). What the module's script gives each task, its inputs and its environment included, is in
  [`final-implementation.md`](final-implementation.md#the-module).
- **What those sets need:** on a cold TestKit home (`build/testkit/home`, empty on a fresh clone or runner), the network,
  Maven Central and the Gradle Plugin Portal, for the Kotlin compiler, the carried plugins, Dokka's generator, `kotlin-dsl`
  and the generated Gradle API jar; and a JDK 21 test JVM, which Gradle gives every test task from the toolchain. Started
  from an IDE on another JDK, a nested build fails with Gradle's "no matching toolchains" message.
- **`build-logic` under nested-build test:** the convention samples copy `build-logic`'s settings, build script and
  `src/main`, with the two catalog files, and those files are inputs of `test-harness`'s `integrationTest` and
  `nonfunctionalTest`. A change to a convention or a catalog makes both tasks out of date, every file under
  `build-logic/src/main` compiles again in each sample's copy, and `./gradlew integrationTest nonfunctionalTest` is the run
  that shows the change in a real build ([`plan.md`](plan.md#69-the-convention-samples) section 6.9).
- **Prose:** `README.md` (the **Building** sentences, which name the three sets `./gradlew build` runs, and a **Testing**
  section), `CHANGELOG.md` (an entry under `## [Unreleased]` / `### Added`, which names the module's sets and its security
  tests) and `CONTRIBUTING.md` (the commands, among them `./gradlew :test-harness:test` for the harness's own sets, the
  nested builds' JDK, the harness, the catalogs and the commit scopes)
  ([`plan.md`](plan.md#612-the-readme-and-changelog) section 6.12, and section 7).

## 3. Adoption

Nothing to adopt: no code in this repository starts a nested build or uses TestKit. The harness is ported from
KotlinBottools' `build-logic` test support at
[`84ed6ea`](https://github.com/SpartanLaboratories/KotlinBottools/tree/84ed6ea1e5c3ff4eb3df1c9ddaf31769cc0955ac) and
WebTools' readers and key at
[`3cbbd37`](https://github.com/SpartanLaboratories/WebTools/tree/3cbbd37a02df530beffb0455ce4c2ee53fc6e2dc), and neither
library changes; each library's own copy is removed in its move onto the framework
([parent section 3](../consequences.md#3-adoption), F7). KotlinBottools' `ModuleSource`, which reads that repository's
root scripts into a generated build, has no counterpart here: no test runs this repository's root scripts in a nested
build.

## 4. Sibling units

[#3][i3] `repository-build` has landed, and this unit's seams with it are pinned to its code as built. What each later
unit takes from this one is the parent's [section 6](../consequences.md#6-sibling-units); the values this unit fixes at
each seam are given in full in [`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12.

Every module whose tests depend on the harness compiles those tests at Kotlin API version 2.4 or lower: `gradleTestKit()`
brings Gradle's own Kotlin standard library 2.4.0 onto the test classpath beside the module's 2.5.0, in no guaranteed
order ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10). The harness gives a nested build no JDK other than the
test JVM's, and ships no logging backend. A module whose tests want logback names it as `test-harness`'s tests do, from a
JUnit Platform launcher session listener ([`plan.md`](plan.md#614-the-tests-logging-provider) section 6.14), never with a
system property of its `Test` tasks: Gradle's test worker and the Tooling API's implementation would read it too, fail to
load logback and print an error. Every system property set in a test JVM when a nested build starts is set in that build's
daemon for the build ([`research/test-logging-backend.md`](research/test-logging-backend.md), F5): a system property a
module's tests set, on their `Test` tasks or in a test, is one every nested build they start sees.

- **[#5][i5] `ci`:** the plugin-test job runs `./gradlew integrationTest nonfunctionalTest` with the build on a JDK 21,
  installed with `actions/setup-java` before the Gradle step because GitHub's hosted images set `JAVA_HOME` to a JDK 17,
  and from a TestKit home that is empty on a fresh runner. `./gradlew build` runs `test-harness`'s gating, component and
  deterministic sets. Since `test-harness` declares them, `gatingTest`, `componentTest`, `deterministicTest`,
  `integrationTest` and `nonfunctionalTest` exist in the build, and a job can name them with no lifecycle task at the
  root; a set no module declares, `e2eTest` among them, still has no task.
- **[#6][i6] `base-plugin`, [#7][i7] `jvm-library-plugin` and [#8][i8] `publishing-plugin`:**
  `testImplementation(project(":test-harness"))` with `PluginSource.Injected`. `build-base`'s `integration` set runs the
  first injected nested build, and its build is the first to show that `api(gradleTestKit())` reaches a consumer's test
  classpath (assumption A1, [`plan.md`](plan.md#3-assumptions) section 3): `test-harness` alone cannot show it, since
  `gradleTestKit()` is a file dependency, which Gradle's variant and dependency reports do not list. If it does not reach
  it, the consumer's test compilation fails on the first TestKit type it names, and one line closes it: `java-library`
  applied in `test-harness`'s build script, or `testImplementation(gradleTestKit())` in the consumer's. Their tests already
  compile at API version 2.4, through `buildframework.plugin-module`. A module's name in a multi-project sample is one
  directory and project name, a letter or digit followed by letters, digits, `.`, `_` or `-`, not ending with `.`, and
  not `buildSrc` in any case; every path a sample holds stays inside its workspace and holds no name Windows keeps for
  a device. `NestedBuild` takes the environment a nested build starts from, the process environment by default, removes
  every `ORG_GRADLE_PROJECT_` variable from it either way and keeps every runner out of debug mode.
  `ProjectWorkspace.create` takes the random source of a workspace's name, Kotlin's default one by default, and `close`
  deletes nothing a link in the workspace points at ([`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12).
  What [#6][i6] adds to `build-logic` runs in the convention samples too.
- **[#9][i9] `publication-checks` and [#10][i10] `version-catalog`:** the report readers. A sample that asks for a
  resolution report names at least one configuration: an empty list is refused at the call
  ([`plan.md`](plan.md#65-the-report-readers) section 6.5).
- **[#11][i11] `markers`:** `PluginSource.Published` over a `FileRepository`, made from a directory or a URL, for a
  consumer proof. The markers' conventions and the multiplatform kind it adds to `build-logic` compile in each
  convention sample's copy.
- **[#12][i12] `acceptance`:** `PluginSource.Published` over each framework module's `build/test-repo`, with the group
  `io.github.spartanlaboratories`, under which the plugin markers' groups sit; `ThrowawayPgpKey.generate` for a
  publication at a release version, its creation time and random source left to their defaults, the clock and a new
  `SecureRandom`, and the key written into the sample's `gradle.properties` with `withGradleProperty`.
- **[#13][i13] `project-site`:** nothing; `test-harness` is not in the root Dokka aggregate.
- **[#14][i14] `first-release`:** nothing; `test-harness` is never published and moves no version.

## 5. Neighbouring issues

- **[#23][i23]**, open: `test-harness` and `acceptance-tests` built by the latest release (F10). What of this unit's build
  script carries over onto the JVM library plugin is in [`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12,
  among it the override to Kotlin API version 2.4, since that plugin's default is 2.5.

## 6. The landed sibling's follow-ups and known gaps

What this unit does with the rows of [#3's file](../3-repository-build/consequences.md) that concern it:

| Row of #3's file | Here |
|---|---|
| Follow-up ([section 6](../3-repository-build/consequences.md#6-follow-ups-this-unit-leaves)): what the in-memory tests cannot show, namely configuration-cache store and reuse, task execution, dependency resolution, the published plugin markers, and the deletion of the test repository before a publication | Closed in full: the convention samples put each behaviour under nested-build test once ([`plan.md`](plan.md#69-the-convention-samples) section 6.9) |
| Follow-up (section 6): the first walkthrough of `CONTRIBUTING.md`'s test-set instructions | Closed: `test-harness` is the first module that declares sets, and the instructions hold on it as written ([`final-implementation.md`](final-implementation.md#the-walkthrough-of-contributingmds-test-set-instructions)) |
| Known gap ([section 8](../3-repository-build/consequences.md#8-known-gaps)): `componentTest`'s description leaves out the environment check | Closed ([`plan.md`](plan.md#611-build-logics-wording-fixes) section 6.11) |
| Known gap (section 8): a test name in `PublicationConventionComponentTest` misstates where the footer comes from | Closed, in the same change |
| Follow-up (section 6): the root aggregate's first member and the README's **Building** sentence | Still [#6][i6]'s. The sentence reads "No published module is in the build yet, so it writes no page for now.", which stays true with `test-harness` in the build until `build-base` joins the aggregate |
| Follow-up (section 6): the signing of a test publication at a release version | Still with the units that publish at a release version; the key they sign with is the harness's `ThrowawayPgpKey`. **Closed** by [#11][i11], with no key: a build that publishes a module only to its `test` repository signs nothing of it, at any version ([`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4) |
| Follow-up (section 6): a lifecycle task at the root for a set's task name | Still [#5][i5]'s, for the sets no module declares (section 4) |

## 7. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The first nested build with `PluginSource.Injected`, and the plugin modules' `integration` sets | [#6][i6] to [#8][i8] | The injected classpath run in a real nested build, and assumption A1 shown by [#6][i6]'s test compilation, with its one-line remedy if it fails (section 4) |
| The consumer tests, the publication's wiring into `PluginSource.Published`, and a test publication signed at a release version | [#12][i12] | `Published` over the framework's own modules, and the throwaway key's first use. The signing of the framework's own test publication is **closed** by [#11][i11]: it is unsigned at a release version too, and needs no key ([`../11-markers/plan.md`](../11-markers/plan.md#54-the-signing-rule), section 5.4). The consumer tests and the wiring are **closed** by [#12][i12]: every nested build of `acceptance-tests` that applies the framework takes it through `PluginSource.Published` over the four framework-line modules' test repositories, and a consumer resolves a library's release signed with the throwaway key ([`../12-acceptance-tests/consequences.md`](../12-acceptance-tests/consequences.md#6-the-landed-units-follow-ups-and-known-gaps), section 6) |
| The plugin-test job | [#5][i5] | The nested-build sets on every push and pull request, on a JDK 21 runner |
| Whether the plugin-test job splits the two sets across jobs or caches the TestKit home's downloads | [#5][i5], with the run times of [`final-implementation.md`](final-implementation.md#nested-build-run-times) | A job that fits the runner's time and bandwidth |
| `test-harness` on the framework's JVM library plugin | [#23][i23] | The module built by a release, with the overrides of [`plan.md`](plan.md#12-interfaces-with-sibling-units) section 12. **Closed** by [#23][i23], which keeps each of those settings or names what takes its place ([`../../23-self-hosting/plan.md`](../../23-self-hosting/plan.md#7-the-harnesss-settings-carried-over), section 7) |
| What the definitions of the component and integration sets say of a test's own temporary directory | The organization's definitions of the two sets, R-10068 and R-10069, and the checks that apply them | The definitions list files among what a component test leaves out and what an integration test exercises, and say nothing of a temporary directory the test creates and deletes itself. This module's component tests take that directory as part of the unit under test, as `build-logic`'s do, and so stay in the component set ([`plan.md`](plan.md#67-the-modules-test-sets) section 6.7). Definitions that say so settle where such a test sits; read literally, the present ones put the ten component classes that work on a temporary directory of their own in the integration set |

## 8. Known gaps

What the build leaves open. What the plan could not establish is in section 9.

- **A path segment that Windows writes under another name or refuses.** `SampleProject` refuses the names Windows keeps
  for devices, in every segment of every path, and a module name that ends with a dot
  ([`plan.md`](plan.md#63-sample-projects-and-the-plugin-source) section 6.3); it refuses no other name that Windows
  treats apart. On Windows, a file path's last segment loses the dots it ends with and a segment before it loses one;
  `ProjectWorkspace.write` fails on a path whose last segment is dots alone or whose earlier segment ends with two dots
  or more, and with an `InvalidPathException` on a segment that ends with a space or holds `<`, `>`, `:`, `"`, `|`,
  `?`, `*` or a control character. Each stays inside the workspace, and no sample of this unit holds such a segment
  ([`plan.md`](plan.md#4-non-goals) section 4).
- **A directory value that is no path throws instead of giving a failed `Result`.** `ProjectWorkspace.create` takes the
  projects directory as a string, by default the value of the system property `buildframework.testkit.projects`, and the
  test support `BuildLogicSource.copyInto` the repository's directory, by default the value of
  `buildframework.repository.dir`. Each returns every other failure of its directory, an unset property among them, as a
  failed `Result`, but a value the file system refuses as a path (on Windows one that holds `<`, say) throws an
  `InvalidPathException` from the call, because `Path.of` reads it before the `Result` chain starts; the KDoc of both
  states it. The build sets both properties to its own directories, so only a run or a call that gives another value
  meets it. It is closed when both read the path inside the chain, with a component test of each, and the two `@throws`
  lines go.

## 9. The plan's assumptions

None of the eighteen assumptions of [`plan.md`](plan.md#3-assumptions) section 3 failed. A2 to A18 hold; what the runs
showed of each is in [`final-implementation.md`](final-implementation.md#assumptions). A1, that `api(gradleTestKit())`
reaches a consumer's test classpath, is a follow-up (section 7, first row): this module alone cannot show it, and
[#6][i6]'s tests settle it when they compile against the harness, with a one-line remedy if it fails (section 4). Each
follow-up of [`plan.md`](plan.md#13-sequencing-and-follow-ups) section 13 is a row of section 7, but the first: what
this unit closes of [#3][i3]'s is in section 6.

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
[i23]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/23
