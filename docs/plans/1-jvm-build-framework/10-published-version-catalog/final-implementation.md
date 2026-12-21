# Issue #10 — The published version catalog (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-10-published-version-catalog`.
- **Consequences:** [`consequences.md`](consequences.md): the outcome of the plan's assumptions (section 9), the
  follow-ups (section 7) and the known gaps (section 8).

A section number below is one of the plan's, unless the text names another file.

## As built

The module `build-catalog`, the publication convention's change and the root documents are the plan's, with the six
deviations below.

- **The module** (sections [5.1](plan.md#51-the-module-and-its-publication) and
  [5.2](plan.md#52-the-three-plugins-in-the-catalog)). Its script applies `version-catalog` and the three conventions,
  imports `gradle/libs.versions.toml` and adds the three plugins in code, each at the build's version on its own entry.
- **What Gradle writes** ([section 5.3](plan.md#53-what-gradle-publishes)). The generated `.toml` is the section's
  worked example, byte for byte. What the publication holds is in
  [`consequences.md`](consequences.md#1-published-artifacts), section 1.
- **The tests** ([section 5.4](plan.md#54-the-modules-tests)). `CatalogToml` reads the source file and the generated one
  into one shape, `PublishedCatalog` loads the files the tests read, and `FrameworkPlugins` holds the expected ids. One
  deterministic class tests the reader on literal text; five gating classes test the plugin entries, the alias set, the
  content, the publication and the test-set folders. [Verification](#verification) has their numbers.
- **The publication convention** ([section 5.5](plan.md#55-dokka-only-where-a-javadoc-jar-renders)).
  `buildframework.publication` applies Dokka and its theme inside two nested hooks, so only to a module with both
  `java-gradle-plugin` and the Kotlin JVM plugin, whichever comes first.
- **The root and the documents** (sections [6.1](plan.md#61-settingsgradlekts-changed) and
  [8](plan.md#8-documentation-impact)). `settings.gradle.kts` includes the module, the root `build.gradle.kts` changes
  in its comments alone, and `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md` have the parts the plan gives them.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). The catalog is built as its
[section 6.2](../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog) words it. Four passages of
other sections do not describe the module as it is built:

- **[Section 5](../architecture.md#5-the-repositorys-layout)** says that the catalog has no Kotlin plugin, and that the
  publishing plugin rejects it for that. The module applies the Kotlin JVM plugin for its tests, and the publishing
  plugin refuses it because it applies `version-catalog` ([section 2](plan.md#2-current-state)). The sentence has a
  dated correction beside it.
- **[Section 6.1](../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files)** gives the
  Dokka javadoc jar and the sources jar to "a Kotlin module", and puts "the published Kotlin modules" in the root
  aggregate. The catalog module is published and applies the Kotlin plugin, and it has neither jar and no place in the
  aggregate ([section 5.5](plan.md#55-dokka-only-where-a-javadoc-jar-renders)). The bullet has a dated correction beside
  it.
- **[Section 6.9](../architecture.md#69-the-acceptance-tests-acceptance-tests)** has every module of the framework line
  hold a jar, a sources jar and a Dokka javadoc jar. The catalog has none of the three; what [#12][i12]'s check finds
  for it instead is in [`consequences.md`](consequences.md#4-sibling-units), section 4.
- **[Section 7.1](../architecture.md#71-in-this-repository)** draws the modules whose tests use `test-harness`, without
  the catalog. The module's gating tests read its POM and its module metadata with the harness's `PomFile` and
  `ModuleMetadata`, as [section 5.4](plan.md#54-the-modules-tests) has them.

## Acceptance

The acceptance criteria of [#10][i10], in their order.

| # | Criterion | As built |
|---|---|---|
| 1 | The module `build-catalog` publishes `gradle/libs.versions.toml` as a version catalog, with the framework's three plugins added at the build's version under the aliases `build-base`, `build-jvm-library` and `build-publishing`. | Met. `CatalogContentGatingTest`, `the versions are the file's`, `the libraries are the file's` and `the plugins are the file's and the three`; `CatalogPluginsGatingTest`, `the published plugins hold the three at the build's version`; `CatalogPublicationGatingTest`, `the module metadata has one variant, a version catalog's` and `the variant has one toml file and no dependency or dependency constraint`. |
| 2 | Tests pin the catalog's plugin entries and its alias set. | Met. The plugin entries: the three tests of `CatalogPluginsGatingTest`. The alias set: `CatalogAliasesGatingTest`, `the versions table has exactly the listed aliases`, `the libraries table has exactly the listed aliases`, `the plugins table has exactly the listed aliases` and `there are no bundles`. |
| 3 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`. | Met. `./gradlew build` passes ([Verification](#verification)); `gradle.properties` is unchanged, with `version` and `markersVersion` at `1.0.0-SNAPSHOT`. |
| 4 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]`. | Met. The README's section "The version catalog", and the entry under `## [Unreleased]`, `### Added`, of the root `CHANGELOG.md`, the framework line's. |

## Deviations

1. **Twelve gating tests have fuller names than the plan's list.**
   [Section 9.2](plan.md#92-gating-set-gatingbuildcatalog) heads the tests of `CatalogAliasesGatingTest`,
   `CatalogPublicationGatingTest` and `TestSetsGatingTest` with short phrases, six of which name only what is looked at,
   such as "the versions" and "the POM's coordinates". In the code each test is named by the outcome it asserts, so a
   failing one says what no longer holds. Those six are `the tables are metadata, versions, libraries and plugins, in
   that order`, `the versions table has exactly the listed aliases` and the same for the libraries and the plugins
   tables, `the published POM has the module's name and description` and `the published POM has the module's coordinates
   at the build's version`. The twelve assert what the section lists. The design has a test pin the alias set
   ([`../architecture.md`](../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog), section
   6.2).
2. **The reader's test has five refusals more than the plan's list, and each refusal asserts its reason.**
   [Section 9.1](plan.md#91-deterministic-set-deterministicbuildcatalog) lists seven refused forms and has each name its
   line. `CatalogTomlDeterministicTest` has five more: `a library that is not an inline table fails the parse`, `a
   plugin that is not an inline table fails the parse`, `a field with no equals sign in an inline table fails the
   parse`, `a module with an empty part fails the parse` and `a module with a second colon fails the parse`. The reader
   refuses these forms too, and no other test covers those refusals. Each of the twelve also asserts the reason in the
   message, so a case fails when another check than its own refuses the text. The reader is the small line reader the
   research recommends ([`research/README.md`](research/README.md#reading-the-two-catalog-files-in-the-tests)).
3. **The reader takes a quoted key, and does not check the values of `[metadata]`.**
   [Section 5.4](plan.md#54-the-modules-tests) has a form the reader does not know fail the parse, and lists those
   forms; it keeps a bundle alone as it is written. An entry's quoted key is not in its list. `CatalogToml` takes one,
   its quotes kept in the alias, and passes over the values of `[metadata]` as over those of `[bundles]`. Neither file
   has a quoted key or a `[bundles]` table, and the one value of `[metadata]` is Gradle's own `format.version`. The
   reader's KDoc says what it does not check, and [`consequences.md`](consequences.md#8-known-gaps), section 8, what
   that leaves open. The research recommends a small reader of the two forms the files have, and no TOML library
   ([`research/README.md`](research/README.md#reading-the-two-catalog-files-in-the-tests)).
4. **A malformed POM fails with the exception of the harness's reader.**
   [Section 5.6](plan.md#56-failures-mutability-and-concurrency) has the four loaders `source`, `generated`, `pom` and
   `moduleMetadata` of `PublishedCatalog` throw an `IllegalArgumentException` for a file that does not parse. Three of
   them do. `pom` throws an `org.xml.sax.SAXException`, with which the harness's `PomFile.parse` refuses a file that is
   not well-formed XML or declares a DOCTYPE, and its KDoc says so. The test fails with the reader's message either way.
   The design has the harness own that reader
   ([`../architecture.md`](../architecture.md#68-the-test-harness-test-harness), section 6.8).
5. **Two tests and two helpers of `PublicationConventionComponentTest` have new names.**
   [Section 6.4](plan.md#64-build-logic-tests-changed) has the case "the javadoc and sources jars exist" gain the
   convention-first order, and [section 9.3](plan.md#93-build-logic-changed) has the other plugin-module and Dokka cases
   pass unchanged. The first checks both orders, under a name that says so: `plugin - the javadoc and sources jars
   exist, with the convention applied before or after the kind plugin`. Of the others, `dokka - a Kotlin module has the
   publication task and Maven Central's` becomes `dokka - a Gradle plugin module in Kotlin has the publication task and
   Maven Central's`, its assertions unchanged, and the helpers `kotlinModule` and `kotlinSubproject` become
   `gradlePluginModuleInKotlin` and `gradlePluginSubprojectInKotlin`. The module they make applies `java-gradle-plugin`
   beside the Kotlin JVM plugin, and a Kotlin module without it has no Dokka, so the old names leave out what gives the
   module its Dokka. The condition the names follow is the research's recommendation
   ([`research/README.md`](research/README.md#dokka-and-the-catalog-module)).
6. **The comments go further than section 8 lists.** [Section 8](plan.md#8-documentation-impact), level 1, lists the
   KDoc of the test support and the test classes, the comments of the module's script and the reworded comments of the
   publication convention. `CatalogToml` and `CatalogTomlDeterministicTest` also have regions by topic, the TOML texts
   and the regular expressions of the tests carry the editor's `//language=` hints, and line comments say why the reader
   splits a text and an entry as it does, and why six orders of the plugins are all of them. The code they stand beside
   is the plan's. The design says nothing of comments
   ([`../architecture.md`](../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog), section
   6.2).

## Verification

Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain, with the configuration cache on.

- **`./gradlew build --rerun-tasks`** passes, `build-logic`'s tests included. The `test` task of `build-catalog` runs 40
  tests in 6 classes, none of them failing: the 22 deterministic tests of `CatalogTomlDeterministicTest`, and 18 gating
  tests, 6 in `CatalogAliasesGatingTest`, 3 in `CatalogContentGatingTest`, 3 in `CatalogPluginsGatingTest`, 5 in
  `CatalogPublicationGatingTest` and 1 in `TestSetsGatingTest`. The `test` task of `build-logic` runs 123 tests in 17
  classes, none of them failing, with 25 in `PublicationConventionComponentTest`, 16 in `RootBuildFilesGatingTest` and 3
  in `ConventionsApplyGatingTest`.
- **`./gradlew :build-base:gatingTest :build-jvm-library:gatingTest :build-publishing:gatingTest`** passes: 9, 6 and 20
  tests. These sets read the POMs that the changed convention generates.
- **`./gradlew dokkaGeneratePublicationHtml`** passes with no warning. The list of files under each plugin module's
  `build/dokka/html` equals the one recorded before the convention changed: 79 files for `build-base`, 96 for
  `build-publishing`, and none for `build-jvm-library`, in which Dokka finds nothing public to document. `build-catalog`
  has no Dokka task.
- **`./gradlew :test-harness:integrationTest --tests "*PluginModuleConventionsIntegrationTest"`** passes: 7 tests, which
  publish a plugin module with the changed convention and read its javadoc jar, POM and module metadata back.
- **The configuration-cache check by hand** ([section 9.4](plan.md#94-the-check-by-hand-and-what-cannot-be-automated)).
  `generateCatalogAsToml` writes the worked example of [section 5.3](plan.md#53-what-gradle-publishes), its `\n` line
  ends included. With `logback` changed in `gradle/libs.versions.toml`, Gradle reports that the configuration cache
  cannot be reused because the file changed, the task runs and the output holds the new version. With the file restored,
  the output is the example again. Under `-Dorg.gradle.unsafe.isolated-projects=true` the module's script reports no
  violation.

None of these runs was on Linux or on a hosted runner; the pull request's first run is later than this file.

[i10]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10
[i12]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/12
