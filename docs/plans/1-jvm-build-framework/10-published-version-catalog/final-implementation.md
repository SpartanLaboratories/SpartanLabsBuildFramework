# Issue #10 — The published version catalog (as built)

## Deviations

- **One plugin-module test of `PublicationConventionComponentTest` is renamed** (plan section 6.4, the case "the javadoc
  and sources jars exist"). The case now checks both orders, the convention applied before and after the kind plugin, and
  its name says so: `plugin - the javadoc and sources jars exist, with the convention applied before or after the kind
  plugin`. What it asserts for the kind-plugin-first order is unchanged.
- **One Dokka test of `PublicationConventionComponentTest` is renamed too** (not in plan section 6.4): `dokka - a Gradle
  plugin module in Kotlin has the publication task and Maven Central's`. Its module applies `java-gradle-plugin` beside
  the Kotlin JVM plugin, and a Kotlin module alone gets no Dokka, so the name and the class's two helpers,
  `gradlePluginModuleInKotlin` and `gradlePluginSubprojectInKotlin`, say which module it is. Its assertions are unchanged.
- **Five tests of the catalog are named by the outcome they assert** (plan section 9.2, where they are the noun phrases
  "the versions", "the libraries", "the plugins", "the POM's name and description" and "the POM's coordinates"), so a
  failing test says what no longer holds. In `CatalogAliasesGatingTest`: `the versions table has exactly the listed
  aliases`, `the libraries table has exactly the listed aliases` and `the plugins table has exactly the listed aliases`.
  In `CatalogPublicationGatingTest`: `the published POM has the module's name and description` and `the published POM has
  the module's coordinates at the build's version`. They assert what the plan lists.
- **`CatalogTomlDeterministicTest` has five refusal cases more than the plan's list** (plan section 9.1, "refusals"): a
  library and a plugin that are not inline tables, a field of an inline table with no `=`, a `module` with an empty part
  and a `module` with a second colon. The reader refuses these forms too, and without the cases no test covers those
  refusals. Every refusal case also asserts the reason in the message, beside the line the plan asks for, so a case fails
  when another check refuses its text.

## Verification

The outcomes of the checks of plan section 13, stage `verification`, on the branch's working tree with Gradle 9.7.1 and
the configuration cache on:

| Check | Outcome |
|---|---|
| `./gradlew :build-catalog:check` | passes: `CatalogTomlDeterministicTest` 22 tests; `CatalogAliasesGatingTest` 6, `CatalogContentGatingTest` 3, `CatalogPluginsGatingTest` 3, `CatalogPublicationGatingTest` 5, `TestSetsGatingTest` 1 |
| `./gradlew :build-logic:check` | passes: 123 tests in `test`, among them `PublicationConventionComponentTest` (25), `ConventionsApplyGatingTest` (3) and `RootBuildFilesGatingTest` (16) |
| `./gradlew :build-base:gatingTest :build-jvm-library:gatingTest :build-publishing:gatingTest` | passes: 9, 6 and 20 tests |
| `./gradlew dokkaGeneratePublicationHtml` | passes; the page lists under each plugin module's `build/dokka/html` equal those recorded before the convention changed: 79 files for `build-base`, 96 for `build-publishing`, none for `build-jvm-library` (Dokka finds nothing public to document there, before and after). `build-catalog` has no Dokka task |
| `./gradlew :test-harness:integrationTest --tests "*PluginModuleConventionsIntegrationTest"` | passes: 7 tests |
| The configuration-cache check by hand | `generateCatalogAsToml` writes the worked example of plan section 5.3 byte for byte, `\n` line ends included. With `logback` changed in `gradle/libs.versions.toml`, Gradle reports that the configuration cache cannot be reused because the file changed, the task runs and the output holds the new version; with the file restored (`git diff` empty) the output is the example again. Under `-Dorg.gradle.unsafe.isolated-projects=true` the module's script reports no violation |
| `./gradlew build` | passes |

What the first run showed of the plan's assumptions:

- **A2:** an edit of `gradle/libs.versions.toml` reruns the generation with the configuration cache on; the module's
  script declares no extra input.
- **A3:** the module applies `java` and the Kotlin JVM plugin beside `version-catalog`, and its publication is the
  catalog alone: the POM has `toml` packaging and no dependency, the module metadata the one variant
  `versionCatalogElements`.
- **A4:** `isolated.rootProject.projectDirectory` reports no isolated-projects violation in the module's script.
- **A6:** the generated file is the plan's worked example.
- **A7:** the module metadata's one file is `build-catalog-1.0.0-SNAPSHOT.toml`; the test asserts its count and its
  `.toml` extension.
