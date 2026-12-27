# Issue #78 — A Gradle plugin module and a version catalog in the publishing plugin (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `feat/issue-78-plugin-and-catalog-modules`.
- **Consequences:** [`consequences.md`](consequences.md): what the change does to its surroundings (sections 1 to 6),
  the follow-ups (section 7), the known gaps (section 8) and the outcome of the plan's assumptions (section 9).

A section number below is one of the plan's, unless the text names another file.

## As built

`io.github.spartanlaboratories.build.publishing` publishes a Kotlin/JVM library, a Gradle plugin module written in
Kotlin and a Gradle version catalog. Its types, its signatures, the texts of its failures and its log lines are the
ones the plan gives, but for the [deviations](#deviations) below. Which files are new and which change is in
[`consequences.md`](consequences.md#2-blast-radius-in-this-repository) section 2.

- **The kinds** (section [5.1](plan.md#51-the-kinds-of-module)). `ModuleKind` holds the three. A module's kind follows
  from the plugins it applies, and says what a message calls the module, what its main publication is named and whether
  it publishes a jar.
- **The publications** (section [5.3](plan.md#53-the-publications)). A library's and a catalog's is `maven`. A plugin
  module's are Gradle's own, `pluginMaven` and one `<name>PluginMarkerMaven` for each declared plugin.
- **A marker's POM** (section [5.4](plan.md#54-the-pom-of-a-plugin-marker)) takes its name and its description, each for
  itself, from a value the script sets on the POM, else from the plugin's declaration, else from `pom.name` and
  `pom.description`.
- **The checks and the API reference** (section [5.5](plan.md#55-the-checks-and-the-api-reference-by-kind)). A plugin
  module has a library's. A catalog has the release-metadata check alone, and Dokka's publication is off there unless
  the script turns it on.
- **The rule for a catalog** (sections [5.6](plan.md#56-the-release-metadata-check-of-a-catalog) and
  [5.7](plan.md#57-the-setting)). At a release version `verifyReleasableMetadata` fails a catalog with an entry that
  asks for a `-SNAPSHOT` version. `checks.releaseMetadata.failOnCatalogSnapshots`, `true` by default, turns that rule
  off. The setting is the one public name the change adds.
- **The refusals** (section [5.8](plan.md#58-what-is-refused)): the ten cases, in the plan's order, each with its text.
- **A module with `kotlin-dsl`** (section [5.2](plan.md#52-a-module-with-kotlin-dsl)) is published where its plugins are
  classes. One with a precompiled script plugin is refused, and the message names the script.
- **The tests** (section [9](plan.md#9-test-plan)). Eleven classes are new, eight in `build-publishing` and three in
  `acceptance-tests`, each in the set the plan gives.
- **The documents and the version** (sections [8.1](plan.md#81-the-documents-that-move) to
  [8.3](plan.md#83-the-version)). The README, the CHANGELOG, the project site's page and the POM's description name the
  three kinds. The roadmap's three passages are amended, and the framework's design has a dated callout in its section
  6.5. The version is `1.1.0`.

## Acceptance

The points of the table in [section 1](plan.md#how-the-points-of-the-issue-are-met), in their order.

| # | Point | As built |
|---|---|---|
| 1 | A Gradle plugin module that has Kotlin is published, in either order of the plugins | Met. `GradlePluginPublicationIntegrationTest` publishes a module of each order. In `GradlePluginReleaseEndToEndTest` a release is signed in every file, and a consumer's build applies its plugin by the id and runs the plugin's task |
| 2 | Each marker's POM takes its name and its description from the settings unless the plugin's declaration states its own | Met, each of the two for itself. `GradlePluginModuleComponentTest` has a declaration with both, with one, with none and with a blank one, and `GradlePluginPublicationIntegrationTest` reads the published POMs |
| 3 | A version catalog is published, also one with Kotlin for its tests | Met. `VersionCatalogPublicationIntegrationTest` publishes one of each. In `VersionCatalogReleaseEndToEndTest` a release is signed in every file, and a consumer's build imports it and reads its aliases |
| 4 | Each published-output check applies by the module's kind | Met. `ChecksRegistrationComponentTest` holds a library's checks, `GradlePluginModuleComponentTest` a plugin module's and `VersionCatalogModuleComponentTest` a catalog's |
| 5 | The API reference applies by kind | Met. `VersionCatalogModuleComponentTest` and `VersionCatalogPublicationIntegrationTest` show a catalog's skipped, with no footer, and `BuildFeaturesIntegrationTest` shows it beside a plugin module's, which is generated |
| 6 | The release-metadata check has a rule for a catalog, and one setting turns that rule off | Met. In `ReleasableCatalogIntegrationTest` a snapshot in a version, in a library's own version and in an imported file each fail a release, and a catalog with a snapshot passes with the setting off |
| 7 | A library that publishes today sees no change; no plugin id and no task name is added | Met, with one setting added (section [5.7](plan.md#57-the-setting)). What `PublicationComponentTest`, `ChecksRegistrationComponentTest` and `VerifyReleasableMetadataComponentTest` hold of a library's publication, checks and metadata is unchanged but in one moment: `verifyReleasableMetadata` no longer waits for the Kotlin plugin ([`consequences.md`](consequences.md#1-published-artifacts) section 1). `ChecksNamesGatingTest` and `PublishedPluginGatingTest` hold the names |
| 8 | A Gradle plugin module without Kotlin stays refused, with an error that says why | Met by case 4 of section [5.8](plan.md#58-what-is-refused), which `UnsupportedModuleComponentTest` holds |
| 9 | A module that applies `com.gradle.plugin-publish` is refused, with an error that names that plugin | Met by case 2 of section [5.8](plan.md#58-what-is-refused), which `UnsupportedModuleComponentTest` and `RefusalsGatingTest` hold |
| 10 | The design says what the plugin does with a `kotlin-dsl` module | Met by section [5.2](plan.md#52-a-module-with-kotlin-dsl). `KotlinDslModuleEndToEndTest` publishes such a module whose plugin is a class, and has one with a precompiled script fail |
| 11 | The plugin has a notion of a module's kind that the multiplatform kind ([#15][i15]) is added to | Met by `ModuleKind`, which `ModuleKindComponentTest` holds. Section [12](plan.md#provides-to) says what [#15][i15] adds to it |
| 12 | It is a feature release that `build-logic` publishes as it published `1.0.0` | Met by the files. The version is `1.1.0`, `ReleaseDocumentsGatingTest` holds the README and the CHANGELOG to it, and `build-logic` is unchanged. The release is a [follow-up](consequences.md#7-follow-ups-this-unit-leaves) |

## Deviations

1. **Five test classes hold cases the plan does not list** (sections [9.1](plan.md#91-deterministic) to
   [9.3](plan.md#93-gating)). Each case holds something the design says and the listed cases leave untested. There is no
   test class that the plan does not name.
   - **`CatalogReaderDeterministicTest`.** The reader refuses every line it does not know
     (section [6.8](plan.md#68-mcatalogreaderkt-new)), so the class has more such lines than the plan: a tab in a value,
     single quotation marks, a trailing comma, an empty `reject`, a comment after a value, an entry without its spaces
     or with one before it, an alias with a dot, an entry under no table, and a line that ends in a carriage return. It
     also reads a bundle and `reject` lists of 5,000 entries, and refuses two such lists whose last entry has an unknown
     form (deviation 3). The forms Gradle writes are in
     [`catalog-version-forms.md`](research/catalog-version-forms.md#3-findings) section 3.2.
   - **`UnsupportedModuleComponentTest`,** on case 8 of section [5.8](plan.md#58-what-is-refused): a precompiled script
     outside the module's directory, which the message names by its file name, and a script in a module without the
     plugin that makes plugins of scripts, which is accepted. What counts as a precompiled script plugin is in
     [`research/README.md`](research/README.md#facts-beside-the-findings).
   - **`GradlePluginModuleComponentTest`.** The coordinates that `mavenPublishing { coordinates(…) }` states are those
     of `pluginMaven`, of the metadata check and of the dependency in a marker's POM
     (section [5.3](plan.md#53-the-publications)). And in a plugin module the metadata check takes the strict pins and
     no catalog, and never reads the catalog's setting (section
     [5.5](plan.md#55-the-checks-and-the-api-reference-by-kind)).
   - **`RefusalsGatingTest` and `PluginAppliesGatingTest`.** A release of a catalog that asks for a snapshot is refused
     with the entry and the setting's name, and a marker's POM has the settings' description. So the gating set fails
     too when the rule of section [5.6](plan.md#56-the-release-metadata-check-of-a-catalog) or the fallback of section
     [5.4](plan.md#54-the-pom-of-a-plugin-marker) breaks.
2. **The test support has a value source the plan does not list** (section [9.7](plan.md#97-test-support)).
   `InMemoryLibraries.kt` also holds `TrueSource` and `trueFromValueSource`, since `ChecksRegistrationComponentTest` and
   `VersionCatalogModuleComponentTest` each give a setting by a value source (section [9.2](plan.md#92-component)). Why
   such a value needs a test of its own is in [`research/README.md`](research/README.md#tried-beside-the-findings).
3. **The repeated groups in `CatalogReader`'s patterns are possessive** (section
   [6.8](plan.md#68-mcatalogreaderkt-new)). `LIST`, `VERSION` and the pattern of a bundle repeat a group with `*+`,
   where the plan has `*`. Java matches the plan's form by recursion, so a bundle or a `reject` list of thousands of
   entries overflows the stack. The lines that match are the same, since none of these groups ever has to give an
   element back. The plan's form is that of
   [`catalog-version-forms.md`](research/catalog-version-forms.md#6-recommendation-for-this-repo) section 6. It read
   every file of the trials there, and none of those has such a list.
4. **The KDoc says "module" where a contract holds for more than a library** (section
   [6](plan.md#6-file-by-file-changes), its opening). The plan leaves "library" in `VerifyJavaFloor.kt`,
   `VerifyNoLoggingBackend.kt`, their two scans, `LoggingBackendSettings`, and the licence, developer and organization
   blocks of `PomSettings.kt`. All of these hold for a Gradle plugin module too, and the blocks of the POM for a catalog
   as well (section [5.9](plan.md#59-settings-a-kind-has-no-use-for)), so their KDoc says so. That of `ApiDocsSettings`
   also says that the two default folders are read without their subfolders, and that a catalog has a reference once its
   script turns Dokka's publication on. The descriptions of the tasks and the texts of the failures stay as the plan has
   them, which leaves a [known gap](consequences.md#8-known-gaps). That both kinds are now part of what the plugin
   promises is in the roadmap's [architecture](../65-roadmap-after-1-0-0/architecture.md#8-extension-and-stability),
   section 8.
5. **The README names every kind of module that is refused** (section [8.1](plan.md#81-the-documents-that-move), "What
   the plugin does not publish"). It has three cases more than the plan's text, which are cases 6, 7 and 9 of section
   [5.8](plan.md#58-what-is-refused): a plugin module with `automatedPublishing` set to `false`, one that declares no
   plugin, and one with a publication beside Gradle's own. A reader would else take these for published. The README also
   says that the message tells what to do "where there is a way out", since those of cases 1, 4 and 5 name none. What
   becomes of the first and the third without the refusal is in
   [`marker-pom-defaults.md`](research/marker-pom-defaults.md#34-a-module-with-automated-publishing-off) section 3.4 and
   in [`research/README.md`](research/README.md#facts-beside-the-findings).

## Verification

On 2026-12-27, at version `1.1.0`, each command with `--max-workers=2` on Linux, with the nested builds' downloads
already in place:

| Command | Result | Time |
|---|---|---|
| `./gradlew build` | passed; `build-publishing` 327 tests and `build-logic` 245, and the tests of the other modules, whose inputs had not changed since they last passed, were up to date | 35 s |
| `./gradlew :build-publishing:integrationTest` | passed, 81 tests | 2 min 16 s; before this work, 64 tests in 2 min 15 s |
| `./gradlew :acceptance-tests:e2eTest :acceptance-tests:nonfunctionalTest` | passed, 85 and 3 tests | 4 min 3 s; before this work, 72 and 3 tests in 4 min 5 s |
| `./gradlew :build-logic:nonfunctionalTest` | passed, 12 tests of the project site's pages | 1 s |
| `./gradlew :build-logic:integrationTest` | passed, 7 tests, the site's assembly among them | 13 s |
| `./gradlew dokkaGeneratePublicationHtml` | passed, the pages up to date; those of `ReleaseMetadataSettings` show `failOnCatalogSnapshots` | 10 s |

- **The 327 tests of `build-publishing`** are 25 of the gating set, 173 of the component set and 129 of the
  deterministic set.
- **The sets that start nested builds ran before the last changes,** which are in KDoc, in comments and in the line
  breaks of one call of an `e2e` test. On the final files `./gradlew :build-publishing:check :acceptance-tests:check
  dokkaGeneratePublicationHtml` passes.
- **The nested-build tests take about as long as before,** so the README and `CONTRIBUTING.md` keep the time they give
  for a first run. That run was not measured ([known gap](consequences.md#8-known-gaps)).
- **Not shown by these runs:** the same tests on GitHub's runners, and Maven Central's answer to the two new kinds
  ([`consequences.md`](consequences.md#9-the-plans-assumptions) section 9, assumptions 3 to 5).

[i15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
