# What the catalog module's own tests change in what it publishes

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#10](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/10)
Applies to: Gradle 9.7.1, `com.vanniktech.maven.publish` 0.37.0, Dokka 2.3.1, Kotlin Gradle plugin 2.5.0. Researched 2026-12-21.

## 1. Question

When the `build-catalog` module also applies the `java` and Kotlin JVM plugins, so that it compiles and runs its own Kotlin
tests, what changes in what the `VersionCatalog()` platform of `com.vanniktech.maven.publish` 0.37.0 publishes, and in the
module's tasks? Where may the module's tests live, and may the publication convention keep applying Dokka to such a module?

The answer has to keep these facts true: the publication is the catalog alone (signed `.toml`, `.pom` with `toml` packaging
and no dependencies, `.module` with one variant; no jar, sources jar, javadoc jar, no Java variant); no project reads another
project's mutable state or task outputs in a way isolated projects forbid; the tests start no nested build; every Dokka
configuration fails on a warning, and CI's docs job runs `dokkaGeneratePublicationHtml` in every project that has it.

Method: everything below is read from source at pinned tags and from Gradle's manual. No build was run, so each behaviour is
"source-read" unless it says otherwise.

## 2. Bottom line

- **Applying `java` and the Kotlin JVM plugin beside `version-catalog` changes nothing in what `VersionCatalog()` publishes.**
  The platform creates one `maven` publication from `components["versionCatalog"]` with `JavadocJar.None()` and
  `SourcesJar.None()`; Gradle takes that publication's files, POM packaging and module variants from that one component, and
  the `java` component is a different object that nothing here adds. The POM keeps `toml` packaging and no dependencies; the
  `.module` keeps the single `versionCatalogElements` variant. Nothing in the base plugin reacts to `java`, `java-library` or
  the Kotlin plugin once `configure(VersionCatalog())` is called. (Source-read, not run.)
- **The one trap is auto-detection, and the repository's convention is already outside it.** `configureBasedOnAppliedPlugins()`
  tests `org.jetbrains.kotlin.jvm`, `java-library` and `java` before `version-catalog`, so an auto-detected platform would
  publish a `java` component with a sources jar. The convention applies the base plugin and calls
  `configure(VersionCatalog())` itself, so it keeps the result. It must never be changed to the non-base plugin id or to
  `configureBasedOnAppliedPlugins()`.
- **No conflict exists between `version-catalog` and `java`.** `java-platform` refuses `java` (both plugins throw a
  "cannot be applied together" error); `VersionCatalogPlugin.apply` has no such guard and registers a differently named
  component, configuration and task. Applying the repository's `buildframework.test-sets` already applies `java` to the module,
  so "Java plugin applied" is the module's state whether or not the Kotlin plugin is added.
- **The module's tasks gain the JVM lifecycle and one harmless artefact.** `compileJava`/`compileKotlin` are `NO-SOURCE`
  (no `src/main`), `jar` builds an empty jar on `assemble`/`build` (the `java` plugin wires it there) which no publication
  includes and no signing task covers, and `test`/`gatingTest`/`componentTest`/`deterministicTest` run on `check`.
  `generateCatalogAsToml` already runs on `assemble` through the `version-catalog` plugin's hook on `base`.
- **Dokka is the one real effect, and it is a decision, not a hazard.** The convention's Kotlin hook would apply Dokka with
  `failOnWarning` to the catalog module, and the docs job would then run `dokkaGeneratePublicationHtml` there. By source,
  Dokka 2.3.1 does not warn on a module with no sources: `main` has no source root, the `test` source set is suppressed as
  unpublished, and an empty documentation model ends in a progress message ("Exiting Generation: Nothing to document"), not a
  warning or a failure. That is inference from reading, not an observed run. The module publishes no javadoc jar, so Dokka
  produces nothing that is published. Leaning: do not apply Dokka to a module that applies `version-catalog`.
- **Tests belong in the catalog module itself, in Kotlin.** Another module cannot read the module's POM or `.module` without the
  catalog module exposing them as a consumable variant, and cannot reach its tasks at all under isolated projects; the
  `.toml` alone is reachable through the variant `versionCatalogElements` that the `version-catalog` plugin already declares.
  No comparable published catalog module carries tests (see section 5).

## 3. Findings

### 3.1 What `configure(VersionCatalog())` creates (Common practice, source-read; vanniktech 0.37.0)

- `VersionCatalog` is a `Platform` with `javadocJar = JavadocJar.None()` and `sourcesJar = SourcesJar.None()`. Its
  `configure(project)` first checks `project.plugins.hasPlugin("version-catalog")`, then creates one `MavenPublication` named
  `maven` (`PUBLICATION_NAME`) with `it.from(project.components.getByName("versionCatalog"))`. It adds no sources or javadoc
  task, because both options are `None`. Source: `VersionCatalog` in
  [Platform.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt).
- The javadoc and sources helpers act only through the platform's own options: `withJavaSourcesJar` and `withJavadocJar` are
  called by `JavaLibrary`, `GradlePlugin`, `KotlinJvm`, and others, never by `VersionCatalog`. `JavadocJar.Dokka(taskName)`,
  which registers `dokkaJavadocJar`, is only built when a platform is given it (this repository gives it to `GradlePlugin`).
  Source: `JavadocJar.Companion.javadocJarTask` in
  [tasks/JavadocJar.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/tasks/JavadocJar.kt).
- `signAllPublications()` signs per publication (`project.mavenPublications { publication -> project.gradleSigning.sign(publication) }`),
  so only the `maven` publication's artifacts are signed. An unrelated `jar` is not. Source:
  `MavenPublishBaseExtension.signAllPublications` in
  [MavenPublishBaseExtension.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt).

### 3.2 What in the base plugin reacts to `java`, `java-library` or Kotlin (Common practice, source-read; 0.37.0)

- `MavenPublishBasePlugin.apply` applies Gradle's `maven-publish`, creates the `mavenPublishing` extension, and registers two
  `plugins.withId` hooks: the Android library plugin and the Kotlin plugins (`org.jetbrains.kotlin.jvm`,
  `org.jetbrains.kotlin.multiplatform`), both only to check a minimum version (Kotlin 2.2.0 or newer; this build has 2.5.0).
  Neither registers a publication, task or check against the platform. Source:
  [MavenPublishBasePlugin.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBasePlugin.kt).
- The only code that looks at the applied plugins to pick a platform is `configureBasedOnAppliedPlugins`. Its `when` order is:
  Kotlin multiplatform, Android library, Android fused library, `com.gradle.plugin-publish`, `java-gradle-plugin`,
  `org.jetbrains.kotlin.jvm`, `java-library`, `java`, `java-platform`, and `version-catalog` last. It returns at once if a platform
  is already set (`if (platform.isPresent) return`). The non-base plugin `MavenPublishPlugin` calls it from `afterEvaluate`; the
  base plugin never does. The plugin's own docs say it "is called automatically by the `com.vanniktech.maven.publish` plugin,
  you only need to call this yourself when using `com.vanniktech.maven.publish.base`". Sources:
  [MavenPublishBaseExtension.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt),
  [MavenPublishPlugin.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishPlugin.kt),
  [docs/what.md](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/what.md), all at 0.37.0.
- There is no check of the platform against the applied plugins and no failure when a `java` component exists beside a
  catalog: `VersionCatalog.configure` checks only that `version-catalog` is applied. `configure(platform)` can be called once
  (`platform.finalizeValue()`), so a second platform fails rather than adding a `java` publication.
- The plugin's own tests exercise `VersionCatalog()` only on a project with `version-catalog` alone
  (`versionCatalogProjectSpec`, `JavaPluginTest.versionCatalogProject`), so the `java` plus catalog combination is not
  covered upstream. The conclusion above is from reading the platform, not from a test of that combination.
  Sources: [ProjectSpecs.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/integrationTest/kotlin/com/vanniktech/maven/publish/util/ProjectSpecs.kt),
  [JavaPluginTest.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/integrationTest/kotlin/com/vanniktech/maven/publish/JavaPluginTest.kt), both 0.37.0.

### 3.3 `version-catalog` beside `java` in Gradle 9.7.1 (Established consensus; Gradle 9.7.1 source)

- `VersionCatalogPlugin.apply` creates the extension `catalog`, the task `generateCatalogAsToml`, a consumable configuration
  `versionCatalogElements` (attributes: `Category` = `platform` (`REGULAR_PLATFORM`), `Usage` = `version-catalog`, one outgoing
  artifact: the generator's output), a locked dependency-scope configuration `versionCatalog`, and an adhoc software component
  named `versionCatalog` that holds that one variant. If `BasePlugin` is applied, `assemble` depends on the configuration's
  artifacts. The plugin has no check against other plugins. Source:
  [VersionCatalogPlugin.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/plugins-version-catalog/src/main/java/org/gradle/api/plugins/catalog/VersionCatalogPlugin.java).
- `JavaPlugin.apply` creates the `java` component (names `apiElements`, `runtimeElements`, the `main` and `test` source sets,
  `jar`, `classes`, `check`), makes it the project's main component by convention, and adds the main jar to the `archives`
  configuration ("Build the main jar when running `assemble`."). It throws only when `java-platform` is applied.
  Source: [JavaPlugin.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java/src/main/java/org/gradle/api/plugins/JavaPlugin.java).
  `java-platform` refuses `java` the same way
  ([JavaPlatformPlugin.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/java-platform/src/main/java/org/gradle/api/plugins/JavaPlatformPlugin.java)).
  No name is shared between the two plugins' components, configurations or tasks.
- Gradle fills a Maven publication from the one component it was given: `getComponentArtifacts().convention(getComponent().map(mavenComponentParser::parseArtifacts))`,
  and `from(component)` throws `Maven publication '%s' cannot include multiple components`. The POM packaging is "guessed" from
  the publication's single unclassified artifact (`determinePackagingFromArtifacts`), so a catalog's single `.toml` artifact
  gives `toml`. The `java` component's variants and the `jar` are not in that publication, so they are not in its module
  metadata, POM dependencies or file set. Source:
  [DefaultMavenPublication.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/maven/src/main/java/org/gradle/api/publish/maven/internal/publication/DefaultMavenPublication.java).
- Published form of a catalog module for reference: Ktor 3.6.2's `ktor-version-catalog.module` has exactly one variant,
  `versionCatalogElements`, with attributes `org.gradle.category = platform` and `org.gradle.usage = version-catalog` and one
  `.toml` file, and its POM has `<packaging>toml</packaging>`
  ([.module](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/ktor-version-catalog-3.6.2.module),
  [.pom](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/ktor-version-catalog-3.6.2.pom)). That module
  applies no `java` plugin, so it shows the target shape, not the combination.
- Task names a test can depend on (publication `maven`): `generateCatalogAsToml`, `generatePomFileForMavenPublication`,
  `generateMetadataFileForMavenPublication`. Gradle derives them as `"generatePomFileFor" + capitalize(publicationName) +
  "Publication"` and `"generateMetadataFileFor" + capitalize(publicationName) + "Publication"`
  ([MavenPublishPlugin.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/maven/src/main/java/org/gradle/api/publish/maven/plugins/MavenPublishPlugin.java)).
  `build-base`'s gating test already reads its own `build/publications/pluginMaven/pom-default.xml` the same way, with the
  task as an input of `gatingTest` and `test`.

### 3.4 What the module's tasks become (Common practice, source-read)

With `version-catalog`, `java` (applied by `buildframework.test-sets`), the Kotlin JVM plugin, and the publication convention:

| Task | State | Note |
|---|---|---|
| `generateCatalogAsToml` | runs | Also on `assemble`, through the catalog plugin's hook on `base`. |
| `compileJava`, `compileKotlin` | `NO-SOURCE` | No `src/main`. |
| `jar` | runs on `assemble`/`build`, builds an empty jar | In no publication; not signed. |
| `test`, `gatingTest`, `componentTest`, `deterministicTest` | run on `check` | `compileTestKotlin` compiles the module's tests. |
| `generatePomFileForMavenPublication`, `generateMetadataFileForMavenPublication`, `sign*`, `publish*` | as for a catalog alone | One publication. |
| `sourcesJar`, `javadocJar`, `dokkaJavadocJar` | absent | Platform options are `None`; `java { withSourcesJar() }` is never called. |
| `dokkaGeneratePublicationHtml` and the other Dokka tasks | present only if the convention applies Dokka | See 3.6. |

The existing component test "catalog - there is no Dokka and no javadoc or sources jar" applies only `version-catalog` and
the publication convention; it does not cover a module that also applies the Kotlin plugin, so it passes unchanged and
does not pin the new shape.

### 3.5 What isolated projects allow one project to read of another (Established consensus; Gradle 9.7.1 manual)

- Mutable state of another project is off limits, and the manual lists it: "Containers: `tasks`, `dependencies`,
  `configurations`, `artifacts`, `repositories`, `components`, `plugins`, `extensions`, `ext`", and "Services: `layout`,
  `providers`, `objects`, `dependencyFactory`". "In general, it is easier to assume calling any method on another `Project`
  is forbidden, unless it is one of the handful getters that provide _immutable data_." Immutable data: "`name`, `displayName`,
  `path`, ..." and "`projectDir`, `buildFile`, `rootDir`" (with `buildDir` and `layout` marked mutable).
  A test module that located `build-catalog`'s `generatePomFileForMavenPublication` or its `build` directory through
  `project(":build-catalog").tasks` or `.layout` would be a violation. The manual's guidance: "it is best to reduce such
  interactions to a minimum and instead express them through dependencies between projects."
  Source: [isolated_projects.adoc @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/optimizing-builds/isolated_projects.adoc)
  (rendered: [Isolated Projects, 9.7.1](https://docs.gradle.org/9.7.1/userguide/isolated_projects.html)).
- The supported route is variant-aware sharing: a producer exposes a consumable configuration, a consumer declares a project
  dependency and resolves a configuration with matching attributes ("share artifacts between projects ... using
  _variant-aware sharing_"). Source:
  [how_to_share_outputs_between_projects.adoc @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/how-to/dependency-management/how_to_share_outputs_between_projects.adoc).
  `versionCatalogElements` is such a variant for the generated `.toml`. The POM and the `.module` are outputs of publishing
  tasks, not of any variant, so a second module could read them only if the catalog module declared two more consumable
  configurations for them. The manual does not state how project-dependency resolution behaves under isolated projects beyond
  this guidance; the combination was not run (see section 8).

### 3.6 Dokka 2.3.1 on a module with no main sources (Common practice, source-read; Dokka v2.3.1)

- The Gradle plugin registers a Dokka source set for each Kotlin source set and does not skip when there are no sources: there
  is no `onlyIf` on the generation tasks beyond `publicationEnabled`, and no `@SkipWhenEmpty`. The `main` source set's source
  roots come from the Kotlin plugin's source directories, which are empty while `src/main/kotlin` does not exist
  (`KotlinSourceSetGistTest`: "Expected no sourceRoots, because default source root does not exist on filesystem yet"). The
  `test` source set is suppressed: `suppress.convention(!details.isPublishedSourceSet())`. The analysis keeps only roots that
  are directories or `.java` files. Sources:
  [KotlinAdapter.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt),
  [KotlinSourceSetGistTest.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/classicTest/kotlin/KotlinSourceSetGistTest.kt),
  [KotlinAnalysisSourceRootsExtractor.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/analysis-kotlin-symbols/src/main/kotlin/org/jetbrains/dokka/analysis/kotlin/symbols/services/KotlinAnalysisSourceRootsExtractor.kt), all at v2.3.1.
- The generator ends an empty documentation model gracefully. `SingleModuleGeneration` calls
  `exitGenerationGracefully("Nothing to document")` when no documentable module is produced, and again when the merge returns
  `null` (`DefaultDocumentableMerger` uses `reduceOrNull`). `DokkaGenerator` catches `GracefulGenerationExit` and reports it
  as a progress step, "Exiting Generation: Nothing to document"; Dokka's own test
  `AbortGracefullyOnMissingDocumentablesTest` asserts that message in `logger.progressMessages`. The messages are progress
  messages, not warnings, so they do not count toward `failOnWarning`. Sources:
  [SingleModuleGeneration.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/plugin-base/src/main/kotlin/org/jetbrains/dokka/base/generation/SingleModuleGeneration.kt),
  [DokkaGenerator.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/core/src/main/kotlin/org/jetbrains/dokka/DokkaGenerator.kt),
  [AbortGracefullyOnMissingDocumentablesTest.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/plugin-base/src/test/kotlin/basic/AbortGracefullyOnMissingDocumentablesTest.kt), all at v2.3.1.
- The case where an unsuppressed source set exists with zero roots (this module's `main`) rather than no source sets at all
  falls through to either an empty module page or the same graceful exit. Neither path emits a warning in the code read:
  the warnings in `core`, `plugin-base` and the analysis modules are about unresolved links, unknown annotations, sample
  rewriting and Javadoc snippets, none of which an empty module has. This is an inference from the absence of a warning call,
  not an observed run.
- The convention's own settings would not add one: `reportUndocumented` reports undocumented declarations, and there are none.
  The theme (`customStyleSheets`, `customAssets`) is read from the root project directory.
- Cost if applied: the docs job renders an empty or skipped publication for a module that publishes no API reference. Nothing
  published depends on it, because the catalog platform has `JavadocJar.None()` and the module's `dokkaGeneratePublicationHtml`
  is not in the root aggregate (the aggregate lists modules by `dokka(project(...))`).
- Historical: Dokka 1.4 crashed on empty modules (`NoSuchElementException` in `DefaultDocumentableMerger`,
  [Kotlin/dokka#1328](https://github.com/Kotlin/dokka/issues/1328), closed 2021); 2.3.1's merger no longer does.

## 4. The options for where the tests live

| Option | Keeps the publication a catalog alone | Isolated-projects clean | Fits the repository's test conventions | Verdict |
|---|---|---|---|---|
| Kotlin tests in the catalog module, Kotlin JVM plugin beside `version-catalog` | Yes (3.1-3.3) | Yes: reads its own build directory and the repository files by system property, as `build-base` does | Yes: `buildframework.kotlin-jvm` and `buildframework.test-sets` | Fits. Needs a decision on Dokka (3.6). |
| Java tests in the catalog module, `java` only | Yes, same reason | Yes | No: every module's tests here are Kotlin | Rejected; also `test-sets` already applies `java`, so it saves nothing. |
| Tests in another module reading the catalog module's outputs | Yes | Only through variants; the POM and `.module` need two extra consumable configurations in the catalog module, and the other module has no plain way to find them | Awkward: a module's gating tests read its own generated files | Rejected: more machinery than the module it tests. |
| Tests in `build-logic` reading the source file and the script | Yes | Yes | The included build's tests cannot see the published POM or `.module` | Rejected for the generated files; kept for the convention's own behaviour. |

## 5. How comparable projects do it

No published catalog module with its own tests was found. What was found:

- **Ktor 3.6.2, `ktor-version-catalog`.** One build script (`ktor-version-catalog/build.gradle.kts` at
  [3.6.2](https://github.com/ktorio/ktor/blob/3.6.2/ktor-version-catalog/build.gradle.kts)): plugins `ktorbuild.base`,
  `version-catalog`, `ktorbuild.publish` (vanniktech's `com.vanniktech.maven.publish`); no source directory, no tests, no `java`
  plugin. It is a catalog alone, so it shows the target publication, not the combination.
- **Micronaut.** The platform module (`platform/` at [v5.2.10](https://github.com/micronaut-projects/micronaut-platform/tree/v5.2.10/platform))
  holds a build script and `src/main/migration-impact/platform-5.tsv` only. The catalog's generation logic (`MicronautBomPlugin`
  applies `VersionCatalogPlugin`) is tested in the plugin's repository, with TestKit functional tests
  (`micronaut-gradle-plugins/src/functionalTest/groovy/io/micronaut/build/catalogs/BomGenerationFunctionalTest.groovy` in
  [micronaut-build](https://github.com/micronaut-projects/micronaut-build)): tests in a different module that start nested
  builds. This repository's catalog module starts none, so the pattern does not transfer.
- **Kotlin Wrappers 2026.12.0.** `kotlin-wrappers-catalog/` holds a build script, README and `gradle.properties`; no tests.
- **Others.** Fabric API's `fabric-api-catalog`, `lamba92/kotlin.document.store`'s `version-catalog`, `temofey1989/kotlin-boost`'s
  `version-catalog`: a build script and a TOML file, no tests. One small hobby project
  (`FPhoenixCorneaE/WanAndroid`, `version-catalog/build.gradle.kts`) applies `java-library`, `org.jetbrains.kotlin.jvm` and
  `version-catalog` in one project, which shows only that Gradle accepts the combination; it has no tests and its
  publication was not examined.
- The fact that none carries tests is weak evidence in either direction: a catalog's content is usually a build input, not
  something its project verifies. Here the alias set is a stable contract, which is the reason for the tests.

## 6. Pitfalls and regrets

- **Auto-detected platform.** Switching to `com.vanniktech.maven.publish` (non-base) or calling
  `configureBasedOnAppliedPlugins()` would pick `KotlinJvm` (Kotlin is tested before `version-catalog`), publish the `java`
  component with a sources jar, and add a `java`/`kotlin` variant to the `.module`. The convention's explicit
  `configure(VersionCatalog())` is what keeps the catalog alone, so a component test that applies the Kotlin plugin
  beside `version-catalog` should pin the publication set (`maven` only), the absence of `sourcesJar`/`javadocJar`, and a
  `.module` with one variant.
- **A `java` publication added later.** `java { withSourcesJar() }` or `withJavadocJar()` in the catalog module would register
  `sourcesJar`/`javadocJar` tasks that no publication uses; harmless, but a sign the module's shape drifted. A gating test on
  the published files catches a real regression (a jar in the file set), not the dormant tasks.
- **The empty jar on `build`.** `assemble` builds a jar nothing publishes. It is not a defect; it should not be mistaken for
  a published artefact in a review, and the gating test should list the publication's file set (from the POM, `.module`
  and the publication directory), not `build/libs`.
- **The convention's order independence.** The Kotlin hook runs when the Kotlin plugin is applied. A skip for catalog modules
  that checks `hasPlugin("version-catalog")` at that moment depends on the order the module applies its plugins in, which the
  convention explicitly avoids elsewhere (it says its choices are explicit "so the result does not depend on the order").
  Any skip needs a check that holds in both orders.
- **Dokka and `failOnWarning` on an empty module** is unobserved in this repository. If it were to warn, the docs job would
  fail with a message that says nothing about the catalog (see also
  [Kotlin/dokka#4478](https://github.com/Kotlin/dokka/issues/4478), "Build failures when warnings-as-errors is enabled are hard
  to diagnose").
- **Cross-project readers of a publication's files** gain a dependency on how the producer lays out `build/publications`;
  under isolated projects they also cannot reach its tasks. Keeping the tests next to the generator keeps the layout private.

## 7. Recommendation for this repository

Put the catalog's tests in `build-catalog` itself, in Kotlin, with `buildframework.kotlin-jvm` and `buildframework.test-sets`
applied beside `version-catalog` and `buildframework.publication`, reading the module's own generated `.toml`, POM and
`.module` the way `build-base` reads `pom-default.xml`: the three generator tasks (`generateCatalogAsToml`,
`generatePomFileForMavenPublication`, `generateMetadataFileForMavenPublication`) as inputs of `gatingTest` and `test`, and the
repository directory as a system property. This changes nothing in the publication, because the platform publishes one
component and nothing in vanniktech's base plugin or Gradle's `java` plugin touches it. Reject the other placements: Java adds no
safety, `build-logic` cannot see the generated files, and a second module would need the catalog module to export its POM and
`.module` as variants.

For Dokka, lean toward not applying it to a module that applies `version-catalog`: the catalog module has no source to
document, its platform publishes no javadoc jar, and the alternative leaves an unobserved Dokka path under `failOnWarning` in
CI's docs job for no output. If the convention skips it, the skip should hold in either plugin order, and
`PublicationConventionComponentTest` gains a case for a catalog module that also applies the Kotlin plugin (no Dokka plugin, no
`dokkaGeneratePublicationHtml`, one publication, no sources or javadoc task). If it keeps applying Dokka, the first
`./gradlew dokkaGeneratePublicationHtml` run on the finished module settles section 3.6, and the module's script would
otherwise need no change. Either way, the existing guard that `configure(VersionCatalog())` is explicit must stay, and a
component test should pin it with the Kotlin plugin applied before and after `version-catalog`.

## 8. Load-bearing claims

1. **`VersionCatalog()` publishes one publication from the `versionCatalog` component, with no javadoc or sources jar.**
   "`it.from(project.components.getByName("versionCatalog"))`", with `override val javadocJar: JavadocJar = JavadocJar.None()`
   and `override val sourcesJar: SourcesJar = SourcesJar.None()`. Source:
   [Platform.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt), 0.37.0.
2. **The platform checks only for the `version-catalog` plugin.** "`check(project.plugins.hasPlugin("version-catalog")) {` ...
   `"Calling configure(VersionCatalog(...)) requires the version-catalog plugin to be applied"`". Same file, 0.37.0.
3. **Auto-detection would pick `KotlinJvm` before the catalog.** In `configureBasedOnAppliedPlugins`:
   "`project.plugins.hasPlugin("org.jetbrains.kotlin.jvm") -> {` `configure(KotlinJvm(javadocJar, sourcesJar))`", and
   `project.plugins.hasPlugin("version-catalog") -> {` comes after the `java-library`, `java` and `java-platform` branches.
   Source: [MavenPublishBaseExtension.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt), 0.37.0.
4. **Only the non-base plugin auto-configures.** "To automatically select what to publish based on already applied plugins call
   `configureBasedOnAppliedPlugins(...)`. This is called automatically by the `com.vanniktech.maven.publish` plugin, you only
   need to call this yourself when using `com.vanniktech.maven.publish.base`". Source:
   [docs/what.md @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/what.md), 0.37.0.
5. **The base plugin reacts to Kotlin only to check a minimum version.** `MavenPublishBasePlugin.checkMinimumVersions`:
   "`error("You need Kotlin version $KOTLIN_MIN or newer")`" inside `plugins.withId(pluginId)`; the class otherwise applies
   `GradleMavenPublishPlugin` and creates the `mavenPublishing` extension. Source:
   [MavenPublishBasePlugin.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBasePlugin.kt), 0.37.0.
6. **Signing is per publication.** "`project.mavenPublications { publication ->` `project.gradleSigning.sign(publication)`".
   Source: [MavenPublishBaseExtension.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt), 0.37.0.
7. **The catalog plugin's component, configuration and `assemble` hook, with no guard against `java`.**
   `AdhocComponentWithVariants versionCatalog = softwareComponentFactory.adhoc("versionCatalog");`,
   `project.getConfigurations().consumable(VERSION_CATALOG_ELEMENTS, ...)` and
   `project.getPlugins().withType(BasePlugin.class, plugin -> { project.getTasks().named(BasePlugin.ASSEMBLE_TASK_NAME)...dependsOn(exported.get().getArtifacts())`.
   Source: [VersionCatalogPlugin.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/plugins-version-catalog/src/main/java/org/gradle/api/plugins/catalog/VersionCatalogPlugin.java), Gradle 9.7.1.
8. **`java` conflicts with `java-platform`, not with `version-catalog`.** "`The "java" or "java-library" plugin cannot be applied
   together with the "java-platform" plugin. A project is either a platform or a library but cannot be both at the same
   time.`" Source: [JavaPlugin.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java/src/main/java/org/gradle/api/plugins/JavaPlugin.java), Gradle 9.7.1.
   The same file's `// Build the main jar when running `assemble`.` shows `assemble` builds the jar.
9. **A Maven publication takes its artifacts from its one component, and the POM packaging comes from its single artifact.**
   `getComponentArtifacts().convention(getComponent().map(mavenComponentParser::parseArtifacts));` and
   `// TODO Remove this attempt to guess packaging from artifacts. Packaging should come from component, or be explicitly set.`
   Source: [DefaultMavenPublication.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/maven/src/main/java/org/gradle/api/publish/maven/internal/publication/DefaultMavenPublication.java), Gradle 9.7.1.
10. **Task names of the generators.** `String descriptorTaskName = "generatePomFileFor" + capitalize(publicationName) + "Publication";`
    and `"generateMetadataFileFor" + capitalize(publicationName) + "Publication"`. Source:
    [MavenPublishPlugin.java @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/maven/src/main/java/org/gradle/api/publish/maven/plugins/MavenPublishPlugin.java), Gradle 9.7.1.
11. **Another project's tasks, configurations and layout are off limits under isolated projects.** "Accessing that state on
    _another_ project is not allowed with Isolated Projects." and "Containers: `tasks`, `dependencies`, `configurations`,
    `artifacts`, `repositories`, `components`, `plugins`, `extensions`, `ext`" and "In general, it is easier to assume calling
    any method on another `Project` is forbidden, unless it is one of the handful getters that provide _immutable data_."
    Source: [isolated_projects.adoc @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/optimizing-builds/isolated_projects.adoc), Gradle 9.7.1.
12. **The manual's route between projects is dependencies, and variant-aware sharing is the artifact mechanism.** "it is best to
    reduce such interactions to a minimum and instead express them through dependencies between projects." (same page) and
    "Gradle provides a mechanism to share artifacts between projects in a flexible and maintainable way using _variant-aware
    sharing_." Source: [how_to_share_outputs_between_projects.adoc @ v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/how-to/dependency-management/how_to_share_outputs_between_projects.adoc), Gradle 9.7.1.
13. **Dokka ends an empty model with a progress message, not a warning.**
    `.also { modules -> if (modules.isEmpty()) exitGenerationGracefully("Nothing to document") }` and
    `} catch (exit: GracefulGenerationExit) {` `report("Exiting Generation: ${exit.reason}")`; the test asserts
    `logger.progressMessages.any { message -> "Exiting Generation: Nothing to document" == message }`. Sources:
    [SingleModuleGeneration.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/plugin-base/src/main/kotlin/org/jetbrains/dokka/base/generation/SingleModuleGeneration.kt),
    [DokkaGenerator.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/core/src/main/kotlin/org/jetbrains/dokka/DokkaGenerator.kt),
    [AbortGracefullyOnMissingDocumentablesTest.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-subprojects/plugin-base/src/test/kotlin/basic/AbortGracefullyOnMissingDocumentablesTest.kt), Dokka v2.3.1.
14. **A Kotlin module with no `src/main/kotlin` has no source roots, and unpublished source sets are suppressed.**
    "Expected no sourceRoots, because default source root does not exist on filesystem yet" and
    `suppress.convention(!details.isPublishedSourceSet())`. Sources:
    [KotlinSourceSetGistTest.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/classicTest/kotlin/KotlinSourceSetGistTest.kt),
    [KotlinAdapter.kt](https://github.com/Kotlin/dokka/blob/v2.3.1/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt), Dokka v2.3.1.
15. **The shape of a published catalog module.** Ktor 3.6.2's `.module` holds `"name": "versionCatalogElements"` with
    `"org.gradle.category": "platform"` and `"org.gradle.usage": "version-catalog"` as its only variant, and its POM has
    `<packaging>toml</packaging>`. Sources:
    [.module](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/ktor-version-catalog-3.6.2.module),
    [.pom](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/ktor-version-catalog-3.6.2.pom), Ktor 3.6.2 (built with Gradle 9.9.1, recorded in the file).

## 9. Gaps

- **Not run.** Every statement about what is published and which tasks exist, with `java`, the Kotlin plugin and
  `version-catalog` together, comes from reading plugin source. No project with all three plus `VersionCatalog()` was found
  upstream, and none was built here. A build of the finished module (`generatePomFileForMavenPublication`,
  `generateMetadataFileForMavenPublication`, and a read of the POM and `.module`) settles it, and the module's own gating tests
  are that check.
- **Dokka on an empty module is an inference.** The graceful-exit path is proven by Dokka's own test for an empty
  configuration; whether this module's configuration (one unsuppressed `main` source set with no roots, the Java source sets,
  `reportUndocumented`) reaches that path or an empty module page, and whether either logs a warning, was not observed. The
  claim that no warning is emitted rests on a search of `warn` calls in `core`, `plugin-base`, the Kotlin symbol analysis and
  the Java analysis modules, not on a run. One `./gradlew :build-catalog:dokkaGeneratePublicationHtml` would settle it.
- **Project dependencies under isolated projects** (a second module resolving `versionCatalogElements` through
  `project(":build-catalog")`) is the manual's recommended route but its use for this variant was not tried; the manual's
  isolated-projects page says nothing specific about task outputs or tooling models. It matters only for the rejected
  placement.
- **No comparable published catalog module with tests** was found by code search (GitHub's code search limits and noisy matches
  restrict it). Absence of a find is not evidence that none exists.
- **Whether the isolated-projects flag is on** in this repository's `gradle.properties` was not established: only the
  configuration cache is on there; the scripts are written to its constraints.
- **The convention's skip mechanism** (how to make the Dokka decision hold in either plugin order) is a design matter and is
  not worked out here.
