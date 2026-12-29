# Issue #69 — The test fixtures of a published module (consequences)

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#69][i69], unit 8, slug `test-fixtures`, of the
  [roadmap after 1.0.0](../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order).
- **Scope:** what this change does to its surroundings and what it leaves behind. The roadmap's own consequences are in
  [`../65-roadmap-after-1-0-0/consequences.md`](../65-roadmap-after-1-0-0/consequences.md); this file holds this unit's
  share of them.
- **Baseline:** `main` at `52c27b7`. KotlinBottools is read at `265db47` and WebTools at `8116494`.
- **Related:** [`plan.md`](plan.md) (section 3 for the assumptions, section 5 for the design, section 8 for the
  documents, section 12 for the seams with the other units, section 13 for the follow-ups).

## 1. Published artifacts

This change publishes nothing. What it adds reaches a build with the framework's next feature release, `1.2.0`
([`plan.md`](plan.md#83-the-version) section 8.3).

- **`io.github.spartanlaboratories:build-publishing`** has two public types more, `TestFixturesSettings` and the enum
  `TestFixturesPublication`. The enum's value `PUBLISHED` stands behind `@ExperimentalSpartanBuildApi`, so the API dump
  leaves it out. Nothing is removed or renamed, and the POM gains no dependency.
- **`build-base`** keeps the public API it has. The KDoc of `ExperimentalSpartanBuildApi` and the message a compiler
  shows for it change.
- **`build-jvm-library`** does not change. **`build-catalog`** names the three plugins at the release's version, as in
  every release. `markers-core` has a version line of its own, which does not move.
- **In the API reference** the two types have pages, and those of `ExperimentalSpartanBuildApi` and `ChecksSettings`
  change.
- **A library or a Gradle plugin module that does not set it** publishes the same files. It has one task more,
  `verifyTestFixturesPublication`, which is skipped, and, where it applies `java-test-fixtures`, one configuration more,
  `kotlinFloorTestFixturesClasspath`, which the `dependencies` report lists and resolves. A version catalog publishes
  and checks what it does today, whatever the setting says.
- **A module that keeps its fixtures out** publishes no variant and no jar of them, and its POM does not name their
  libraries. Where an earlier release of the library had them, the next one takes them from whoever uses them, which is
  a breaking change of that library.
- **A module that publishes them on purpose** publishes the variants it has today, each with one capability more where
  the module's coordinates differ from the project's. Its javadoc jar holds the fixtures' pages, and so does a reference
  that aggregates the module's, such as an umbrella's javadoc jar. Its `check` builds and reads more: it fails on a
  fixture without KDoc or without a visibility modifier, on one above a floor, on a library they bring that is above a
  floor, and on a logging backend on their runtime class path.

## 2. Blast radius in this repository

- **In `build-base/`:** one source, `ExperimentalSpartanBuildApi.kt`, in its KDoc and its message.
- **In `build-publishing/`:** seven new sources; nine changed ones, and one in its KDoc alone; the API dump, and a
  comment of the build script.
- **Tests:** nine new classes, eight in `build-publishing` and one in `acceptance-tests`, and the classes and the test
  support that hold what changes ([`plan.md`](plan.md#9-test-plan) section 9).
- **Changed at the root:** `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`, and `gradle.properties`, whose `version`
  moves to `1.2.0`.
- **Changed documents of earlier work:** three dated notes in the framework's design
  ([`plan.md`](plan.md#82-the-landed-documents) section 8.2).
- **Not changed:** `build-jvm-library`, `build-catalog`, `build-logic`, `test-harness`, `markers-core` and
  `markers-core-commoncheck`; the settings, the root script, the two catalog files, the wrapper, the project site's
  page and every workflow.
- **No build of this repository's own modules changes.** None applies the publishing plugin or `java-test-fixtures`,
  `build-logic` builds the modules that are published, and `test-harness` and `acceptance-tests` have the JVM library
  plugin of the release the settings name, `1.0.0`. Here the tests alone run the setting and the check.
- **What changes for a command:** `./gradlew :build-publishing:integrationTest` runs two classes more, and
  `./gradlew :acceptance-tests:e2eTest` one class and three blocks of the README more.
  `./gradlew :acceptance-tests:nonfunctionalTest` has a module with published fixtures in its builds. Their times are in
  the [record](final-implementation.md#verification).
- **What runs on GitHub before the merge:** CI; the release workflow, since `gradle.properties` changes
  (`.github/workflows/release.yml:24-27`), which rehearses the release and publishes nothing; and `post-footer.yml`,
  which builds nothing.
- **What the merge to `main` does:** CI and the Pages workflow run, as for every merge. From then on the README
  describes the setting and names the catalog of `1.2.0`, which Maven Central does not serve until that release.

## 3. Adoption

No module takes the setting with this change, and none has to: unset, a module publishes what it publishes today. Two of
the organization's libraries hold by hand what the setting does
([the roadmap](../65-roadmap-after-1-0-0/architecture.md#25-what-the-libraries-builds-hold-that-the-framework-does-not),
section 2.5). Each takes it in work of its own, once a release holds it.

| Module | Taken with | What goes, and what it meets |
|---|---|---|
| KotlinBottools' `bottools-core`, the one of its six modules with test fixtures | [KotlinBottools#17][kb17], which publishes fixtures through the setting | From its convention go the skip of the three variants, the publication it makes itself so that the third exists, and the check `verifyNoPublishedTestFixtures` (`build-logic/src/main/kotlin/bottools.published-library.gradle.kts:28-59`), with the check's two sources and the tests of the skip and of the check. [KotlinBottools#76][kb76], the wording of that check's failure, ends with it. The setting takes the source set as a whole, so the contract suite that stands in it today goes along. Its public declarations name no visibility, which published fixtures have to, and each needs KDoc. Their pages then also stand in the two references that aggregate the modules': the umbrella's javadoc jar (`bottools/build.gradle.kts:16`) and the site (`build.gradle.kts:23`) |
| WebTools' `webtools-http` | [WebTools#129][wt129], once [#15][i15] is released | The region written by hand goes (`webtools-http/build.gradle.kts:72-172`). Its fixtures are in the reference, in explicit API mode and under the Java floor's check already. Their capability is the one the setting gives to a module of those coordinates, so a consumer's script can stay as it is. The rule on logging backends is new to them, and so is a Kotlin floor where the module sets one. The publishing plugin refuses a multiplatform module until [#15][i15] |
| This repository's modules | None | None has test fixtures |

- **Nothing has to change in either until then.** The names of the setting and of the check differ from KotlinBottools',
  so its check and this one can stand side by side in one module.
- **In a convention that several modules share, `KEPT_OUT` can stand for every module and `PUBLISHED` cannot.** A module
  without test fixtures passes the check while it keeps them out, and fails it while it says that it publishes them.
  KotlinBottools' convention serves six modules, and one has fixtures. A module that publishes them says so in its own
  script, whose value replaces the convention's.
- **A consumer asks for fixtures by the coordinates of the module that has them.** An umbrella such as KotlinBottools'
  `bottools`, which re-exports its modules, has none of its own.
- **Neither library meets the limits of section 8 on coordinates, on a project's name or on what is read too early.**
  Every published module of both has the group and the name of its project, so none gains a second capability or meets
  what Gradle refuses with one, and no project is called `…-test-fixtures`. No script of either reads the explicit API
  mode of a compile task or the artifacts of a publication. WebTools holds its fixtures to that mode with a compiler
  argument (`webtools-http/build.gradle.kts:99-103`), which goes with the region.
- **A build that includes the library's own build gets the fixtures from there,** kept-out ones too
  ([`plan.md`](plan.md#22-the-facts-this-work-rests-on) section 2.2). MagicBot is to include KotlinBottools' build in
  that way, but its build has to work from a repository too, where only published fixtures exist
  ([that library's design, C1][kb-c1]).
- **A logging backend in published fixtures fails the check.** The fixtures of neither library bring one today.
  `bottools-core` has logback in its own tests alone (`bottools-core/build.gradle.kts:16`) and does not publish its
  fixtures. Two plans there meet the rule only together. The design of its core foundation moves a test helper written
  on logback's `ListAppender` from core's tests to core's fixtures ([its section 4][kb-core]), and whether core's
  fixtures are published is open until [KotlinBottools#17][kb17] is planned ([C1][kb-c1]). With both, and logback a
  runtime dependency of the fixtures, the check fails. The ways out are that library's: logback in
  `testFixturesCompileOnly`, so that the consumer's tests bring it, or the helper kept out of what is published.
  Switching the check off would switch it off for the module's own class path too.

## 4. Sibling units

What each of the roadmap's later units takes from here is in [`plan.md`](plan.md#12-interfaces-with-sibling-units)
section 12. What this change means for them besides:

- **[#15][i15], `multiplatform-library-plugin`.** The code here names what a Kotlin/JVM module has: the component
  `java`, the source set `testFixtures`, the task `compileTestFixturesKotlin` and the configurations of
  `java-test-fixtures`. In `webtools-http` the source set is `jvmTestFixtures`, the task
  `compileTestFixturesKotlinJvm`, and the variants are declared by hand and added to the Kotlin plugin's own
  publication. Its design says how a multiplatform module gets them, under the same setting and the same check. Both
  apply to a module whose kind publishes a jar (`ModuleKind.publishesJar`), which the kind that issue adds has to say.
- **[#21][i21], `shared-values`.** The setting is one more value that modules could share, with two limits. `PUBLISHED`
  holds only for a module that has fixtures (section 3). And a shared value has to reach a module before the setting is
  final there, so while its `afterEvaluate` actions still run ([`plan.md`](plan.md#51-the-setting) section 5.1).
- **[#17][i17] with [#18][i18], `library-root`.** The umbrella checks read `src/main/kotlin` of the modules an umbrella
  folds in, so they do not ask for the modules' fixtures ([`plan.md`](plan.md#4-non-goals) section 4). A root reference
  that aggregates the modules' has the pages of published fixtures without a step of its own.
- **[#67][i67], `application-conventions`.** The setting stands on the publishing plugin, and an application publishes
  nothing.
- **[#70][i70], `gradle-version`.** The tests of `build-publishing` fail when the wrapper moves to a Gradle that renames
  a variant, a configuration or the capability's suffix ([`plan.md`](plan.md#3-assumptions) section 3), or that words
  one of three refusals anew: of a value set once the setting is final, of a change to the publication once something
  has read its artifacts, and of a capability added after that ([`plan.md`](plan.md#92-build-publishing-in-memory)
  section 9.2).
- **[#79][i79], `self-publication`,** does not wait for this change.

## 5. Neighbouring issues

- **[#87][i87], [#91][i91], [#92][i92] and [#95][i95]**, open: four defects of the other checks. The new check has none
  of them ([`plan.md`](plan.md#4-non-goals) section 4), and none is closed here. What the checks read of the fixtures is
  free of [#91][i91] and [#95][i95] too: its switches go through `flatMap`, and the fixtures' files and their
  coordinates are two lists, the form [#95][i95] proposes for the module's own class path, which keeps its map.
- **[#98][i98]**, open: a fifth defect. Two of those checks read files on a module's own class path that no consumer
  gets (section 7). On the fixtures' class paths they pass such files over.
- **[#86][i86]**, open: a versioned class built for a newer release than its folder names. It now holds for the jar of
  published fixtures too, which `verifyJavaFloor` reads with the same scan.
- **[#84][i84]**, open: the inputs of the umbrella checks. Nothing here touches it.
- **[#82][i82]**, open: detekt is switched off in `acceptance-tests`, so it does not see the new class there. That issue
  takes it up with the others.
- **[#35][i35]**, open: the gating sets of `build-base` and `build-jvm-library`, to which this change adds no test.
- **[#96][i96]**, open: what KotlinBottools' move answers, in the roadmap's consequences. The answer on its skip is one
  of them (section 6), and stays that issue's to record.

## 6. The landed units' follow-ups and known gaps

What this change does with the rows of the landed documents that concern it.

| Row | Here |
|---|---|
| The roadmap, [section 7](../65-roadmap-after-1-0-0/consequences.md#7-neighbouring-issues): [KotlinBottools#17][kb17] plans to publish test fixtures, which this unit has to cover | Met by `PUBLISHED`. Which fixtures are published is that issue's to settle |
| The roadmap, [section 10](../65-roadmap-after-1-0-0/consequences.md#10-the-plans-assumptions): A2, that KotlinBottools' skip works on top of the publishing plugin's publication | Answered by KotlinBottools' move: it does, once that library's convention makes the publication itself ([section 2.3 of its record][kb89-cons]). The setting needs no such step. The note in the roadmap's file is [#96][i96]'s |
| #68, [section 4](../68-kotlin-consumer-floor/consequences.md#4-sibling-units): this unit's design says whether the classes of published fixtures are held to the Kotlin floor | Met: they are, while the module publishes them on purpose ([`plan.md`](plan.md#56-what-the-other-checks-read) section 5.6) |
| #68, [section 8](../68-kotlin-consumer-floor/consequences.md#8-known-gaps): the classes of a further variant pass the check of the Kotlin floor | Met for fixtures published on purpose. Stays for fixtures while the setting is unset, and for every other variant |
| #78, [section 4](../78-plugin-and-catalog-modules/consequences.md#4-sibling-units): this unit's design says which kinds of module its check is for | Met: a library and a Gradle plugin module ([`plan.md`](plan.md#55-the-check) section 5.5) |
| #68, [section 7](../68-kotlin-consumer-floor/consequences.md#7-follow-ups-this-unit-leaves), and #78, [section 7](../78-plugin-and-catalog-modules/consequences.md#7-follow-ups-this-unit-leaves): the release of `1.1.0`, then the change that moves this repository's settings to it | Released on 2026-12-29 from `main` at `52c27b7`, without this change. The settings' move stays. **Closed** by [#79][i79], which moves the settings to `1.2.0` |
| #78, sections 7 and [8](../78-plugin-and-catalog-modules/consequences.md#8-known-gaps): the rows of [#91][i91] and [#92][i92] | Stay (section 5) |
| #68 and #78, section 8 of each: how long a first run of the nested-build tests takes | Stays (section 8) |
| #8, [section 3](../1-jvm-build-framework/8-publishing-plugin/consequences.md#3-adoption): KotlinBottools' skip and its check have no counterpart in the plugin | The setting and the check are the counterpart. That library keeps its own until [KotlinBottools#17][kb17] |
| #8, [section 5](../1-jvm-build-framework/8-publishing-plugin/consequences.md#5-neighbouring-issues): the plugin publishes test fixtures where `java-test-fixtures` is applied | Holds while the setting is unset |
| #8, [section 7](../1-jvm-build-framework/8-publishing-plugin/consequences.md#7-follow-ups-this-unit-leaves): the skip of a library's test-fixtures variants | Met by `KEPT_OUT` |
| #9, [section 7](../1-jvm-build-framework/9-published-output-checks/consequences.md#7-follow-ups-this-unit-leaves): the rows of [#84][i84], [#86][i86] and [#87][i87] | Stay (section 5) |
| #9, [section 8](../1-jvm-build-framework/9-published-output-checks/consequences.md#8-known-gaps): the logging-backend check keys a jar's module by its file name | Stays for the module's own class path, as [#95][i95]. The fixtures' is read without such a map |
| The framework's design, [section 7 of its consequences](../1-jvm-build-framework/consequences.md#7-neighbouring-issues): KotlinBottools' skip and its check need a home, its own scripts or a setting of a later release | Its own scripts since its move, and the setting from the release that holds this change |
| The framework's design, [section 8.2](../1-jvm-build-framework/architecture.md#82-webtools-its-jvm-modules-first): no plugin covers the hand-built test-fixtures variant of `webtools-http` | Stays until [#15][i15]. The setting and the check are there for it |

## 7. Follow-ups this unit leaves

The follow-ups of [`plan.md`](plan.md#follow-ups) section 13, and what else is still to be done. All are open.

| Follow-up | Where it lands | What it brings |
|---|---|---|
| CI's first run with this change | The pull request, before the merge | What the longer sets take in CI's jobs |
| The release of `1.2.0` | A step of its own ([Releases](../../../CONTRIBUTING.md#releases)), then the change that moves this repository's settings to it ([The modules the latest release builds](../../../CONTRIBUTING.md#the-modules-the-latest-release-builds)) | The setting and the check on Maven Central, which [KotlinBottools#17][kb17] and [WebTools#129][wt129] wait for. **Closed** by [#79][i79], which moves the settings to `1.2.0` |
| `PUBLISHED`, and what follows from it alone, out of Experimental | A release after a consumer has built against fixtures published with the setting. For KotlinBottools' fixtures that consumer is to be MagicBot ([C1][kb-c1]) | Both values of the setting as Stable Core, with the promotion named in the CHANGELOG |
| The binary-compatibility dump of published fixtures | When a consumer needs one | `apiCheck` holds what a consumer's tests compile against (section 8) |
| The skip and the variants that two libraries write by hand | The work section 3 names for each | One way to say what happens to a module's fixtures, and one check of it |
| Files of no module on a module's own runtime class path, such as Gradle's API and test kit | [#98][i98] | `verifyJavaFloor` and `verifyNoLoggingBackend` pass a module that has them. Today both fail a Gradle plugin module with `implementation(gradleTestKit())`, although no consumer gets those files. `ConsumerClassPath` leaves them out of what is read of the fixtures already |

The boards have an owner of their own and are not edited with this change ([`plan.md`](plan.md#84-the-boards) section
8.4).

## 8. Known gaps

What the change leaves open. What it leaves out on purpose is in the plan's non-goals
([`plan.md`](plan.md#4-non-goals) section 4).

- **Some faults pass the check and first show at a consumer:** published fixtures that use the kept-out fixtures of
  another module; `java-test-fixtures` with no source, which publishes an empty jar; a fixtures jar that a script adds
  as a bare artifact; a logging backend inside the fixtures' own jar; and a publication that a script adds beside the
  framework's ([`plan.md`](plan.md#10-risks-and-edge-cases) section 10).
- **`apiCheck` does not see a change in published fixtures,** so a release can break the tests of a consumer without a
  finding (section 7).
- **The opt-in holds in Kotlin scripts alone.** `valueOf("PUBLISHED")` and a Groovy script take the experimental value
  without it ([`plan.md`](plan.md#51-the-setting) section 5.1).
- **A library cannot keep its fixtures out where something reads the artifacts of its publication before the plugin's
  turn.** Gradle takes no change of the publication after that, and the build fails with its refusal
  ([`plan.md`](plan.md#52-kept-out) section 5.2).
- **Under `PUBLISHED` an explicit API mode that a script chose for the fixtures can give way to the module's own:** one
  chosen before the publishing plugin came, and some that are chosen after it. It does not come back where a later value
  takes `PUBLISHED` back ([`plan.md`](plan.md#53-published-on-purpose) section 5.3).
- **A module that publishes its fixtures on purpose fails where something reads the explicit API mode of their compile
  task before the plugin has set it,** since the reading makes the mode final. A script does so that says `PUBLISHED`
  only after such a reading. So does an action that was registered before the publishing plugin came, such as one of a
  convention plugin, wherever the script says `PUBLISHED`. The way round is to apply the plugin and to say `PUBLISHED`
  before anything reads the mode (the same section).
- **The check can take a module's main variant for test fixtures** where its project is called `…-test-fixtures`, it is
  published under another name, and its script declares the project's name as a capability itself. The check then fails
  while the module keeps its fixtures out, and passes at `PUBLISHED` without any ([`plan.md`](plan.md#55-the-check)
  section 5.5).
- **Two modules whose projects share a group and a name cannot both be used for their fixtures by one consumer,** where
  they are published under other coordinates. Gradle refuses the two on one class path
  ([`plan.md`](plan.md#54-the-coordinates-a-consumer-asks-for) section 5.4).
- **Where a module publishes its fixtures under other coordinates than its project's, nothing may use them while the
  module is still being configured,** neither through a class path that holds them nor by reading the artifacts of the
  publication. Gradle then refuses the second capability (the same section).
- **Coordinates that a script changes after its `afterEvaluate` actions are not seen,** and a consumer then does not
  find the fixtures by them ([`plan.md`](plan.md#54-the-coordinates-a-consumer-asks-for) section 5.4).
- **Strict dependency locking needs lock state for `kotlinFloorTestFixturesClasspath`** in every module with
  `java-test-fixtures`, also while the setting is unset.
- **Four things were not tried:** an IDE import, a Gradle newer than 9.7.1, a consumer that builds with Maven, and a
  multiplatform module ([`plan.md`](plan.md#95-what-is-not-proved) section 9.5).
- **How long a first run of the nested-build tests takes is not measured again,** nor how much it downloads. The README
  and `CONTRIBUTING.md` give about half an hour and about 1.5 GB, and this change adds three classes to those sets.

## 9. The plan's assumptions

The assumptions of [`plan.md`](plan.md#3-assumptions) section 3, and what the build shows of each. None has failed.

| Assumption | Outcome |
|---|---|
| 1: the code of the plan's section 6 compiles in the module and passes detekt | Holds ([the runs](final-implementation.md#verification)) |
| 2: no other work moves the version before this one lands | Holds: `main` has had no commit after `52c27b7`, from which `1.1.0` was released, while this work was done |
| 3: Gradle keeps the names of the two variants, the capability's suffix and the configurations | Holds on 9.7.1. A newer Gradle is a known gap (section 8), which [#70][i70] meets (section 4) |
| 4: the Maven publish plugin keeps the name `testFixturesSourcesElements` | Holds in 0.37.0, the version the framework carries. The tests of `build-publishing` show it again when that version moves |
| 5: what a multiplatform module needs can be added without changing the names | Not shown here: no multiplatform module was tried (section 8). The design of [#15][i15] settles it (section 4) |
| 6: one hand-built variant shows what publishing on purpose needs | Not shown yet, which is why `PUBLISHED` is Experimental. A consumer that has built against fixtures published with the setting settles it (section 7) |

[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[i17]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/17
[i18]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/18
[i21]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/21
[i35]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/35
[i67]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67
[i69]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/69
[i70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i82]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/82
[i84]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/84
[i86]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/86
[i87]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/87
[i91]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/91
[i92]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/92
[i95]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/95
[i96]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/96
[i98]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/98
[kb17]: https://github.com/SpartanLaboratories/KotlinBottools/issues/17
[kb76]: https://github.com/SpartanLaboratories/KotlinBottools/issues/76
[kb89-cons]: https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/89-library-on-the-framework/consequences.md#23-documents-and-boards
[kb-c1]: https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/architecture.md#17-considerations
[kb-core]: https://github.com/SpartanLaboratories/KotlinBottools/blob/main/docs/plans/1-bottools-consolidation/4-phase-2-core-foundation/architecture.md#4-non-goals
[wt129]: https://github.com/SpartanLaboratories/WebTools/issues/129
