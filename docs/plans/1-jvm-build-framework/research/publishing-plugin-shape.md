# The publishing plugin's shape, and the Dokka release that goes with the Kotlin Gradle plugin 2.5.0

Evidence as of 2026-12-06. Nothing was built or run; every finding below is a reading of source at a pinned tag, of
documentation, or of published artifacts. Where a finding rests on inference it says so.

## 1. Question

How should the framework's publishing plugin (`io.github.spartanlaboratories.build.publishing`) configure the publication of
the module it is applied to: a Kotlin/JVM library now, a Kotlin Multiplatform library once the multiplatform library plugin
exists, the framework's own `java-gradle-plugin` modules and its multiplatform markers module? As one plugin that adapts to
the Kotlin or Gradle plugin applied, as one plugin per target, or as a platform-neutral plugin whose platform each library
plugin sets? And which Dokka release goes with the Kotlin Gradle plugin 2.5.0?

An answer meets these requirements: the javadoc jar is the Dokka output on every platform (`JavadocJar.Dokka("dokkaGeneratePublicationHtml")`),
never an empty placeholder; every publication has a sources jar and is signed; the target is Maven Central through
`com.vanniktech.maven.publish`; the POM's metadata comes from the library's settings; a release-metadata check runs before
every publication; applying the plugin before or after the library plugin gives the same result; nothing it does for a
multiplatform module now needs an incompatible change when the multiplatform library plugin arrives; the plugin id and
settings are Stable Core from 1.0.0.

## 2. Bottom line

- **Ship one publishing plugin that adapts to the platform, and let vanniktech's own detection pick the platform.** The
  plugin applies Dokka and the vanniktech *base* plugin, calls `publishToMavenCentral()`, `signAllPublications()` and `pom { }`
  once, and, in a single `afterEvaluate`, calls `mavenPublishing.configureBasedOnAppliedPlugins(javadocJar = JavadocJar.Dokka("dokkaGeneratePublicationHtml"), sourcesJar = SourcesJar.Sources())`.
  That one call picks `GradlePlugin`, `KotlinMultiplatform`, `KotlinJvm` or `VersionCatalog` from the plugins present at the end of
  evaluation, so application order cannot matter, and it passes the Dokka jar to every platform that takes a javadoc jar
  (source at 0.37.0; F1, F3).
- **Reject the per-platform `plugins.withId` reactions and the platform-neutral split.** `configure(...)` can be called once
  (it finalizes its property) and fails at once if the Kotlin plugin is not yet applied. Reacting to `org.jetbrains.kotlin.jvm`
  and `java-gradle-plugin` separately cannot be made order-independent: a module that applies both (every framework plugin
  module does) would be configured twice or as the wrong platform. A platform-neutral plugin leaves the framework's own plugin
  modules and its markers module with no library plugin to call `configure(...)`, and makes the result depend on order (F2, F3, F7).
- **One plugin per target is the worst fit for a Stable Core id.** It multiplies ids that become incompatible to change at
  1.0.0 (a JVM, a multiplatform, a Gradle-plugin id) for a distinction the publishing plugin already makes by itself. The
  multiplatform branch needs no new id and no change when the multiplatform library plugin arrives, because the plugin
  detects `org.jetbrains.kotlin.multiplatform` (F1, F4).
- **Dokka 2.3.0 is the newest release and the one to pin; it works with Kotlin Gradle plugin 2.5.0.** No Dokka newer than 2.3.0
  (2026-11-05) exists. Issue 4620 is closed and pull request 4628 is merged, but only on `master`: it is in no release.
  Kotlin 2.5.0 was released on 2026-12-02; its metadata version is the one Dokka 2.3.0's embedded `2.5.0-dev-3229` compiler
  reads. ktlint's `master` builds on Kotlin 2.5.0 with Dokka 2.3.0 and vanniktech 0.37.0 with green CI (F5).
- **vanniktech 0.37.0 is still the newest release (2026-06-21)**, and nothing under `plugin/src/main` has changed since (F1).
- **Three things the plugin must do, or order independence and the Stable Core promise break:** never call `coordinates(...)`
  eagerly (let Gradle's `group`, `name` and `version` flow through, read lazily); read the release version lazily in the
  release-metadata check; and make the check tolerate the publications of a `java-gradle-plugin` module and a multiplatform
  module (F8, Pitfalls).

## 3. Findings

### F1. How vanniktech detects the platform (established: source at the tag; vanniktech 0.37.0, 2026-06-21, still the newest release)

- The main plugin `com.vanniktech.maven.publish` applies the base plugin, then in `afterEvaluate` calls
  `baseExtension.configureBasedOnAppliedPlugins()`; the base plugin `com.vanniktech.maven.publish.base` does no detection and
  expects the build to call `configure(...)` or `configureBasedOnAppliedPlugins()`
  ([MavenPublishPlugin.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishPlugin.kt),
  [docs/base.md](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/base.md)).
- `MavenPublishBaseExtension.configureBasedOnAppliedPlugins(javadocJar, sourcesJar)` returns at once when a platform is already
  set, then tests applied plugins **in this order**: `org.jetbrains.kotlin.multiplatform`, `com.android.library`,
  `com.android.fused-library`, `com.gradle.plugin-publish`, `java-gradle-plugin`, `org.jetbrains.kotlin.jvm`, `java-library`,
  `java`, `java-platform`, `version-catalog`; when none matches it only logs a warning
  ([MavenPublishBaseExtension.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)).
  `java-gradle-plugin` is tested before `org.jetbrains.kotlin.jvm`, so a Kotlin module that also applies `java-gradle-plugin`
  is published as `GradlePlugin`, which is right: a second publication of the same module from the `java` component would
  duplicate the `pluginMaven` publication. vanniktech's own integration test `javaGradlePluginKotlinProject` covers the pair
  ([JavaPluginTest.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/integrationTest/kotlin/com/vanniktech/maven/publish/JavaPluginTest.kt)).
- The method is annotated `@Incubating`. Its signature changed once already (0.36.0 replaced the boolean parameters with
  `JavadocJar` and `SourcesJar`).
- The plugin's documented compatibility at 0.37.0 is JDK 17, Gradle 9.0.0 and Kotlin Gradle plugin 2.2.0 as minimums, tested up
  to Gradle 9.6.0 and Kotlin Gradle plugin 2.4.0 ([CHANGELOG at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/CHANGELOG.md));
  its `main` has had no `plugin/src/main` change since the tag, and its CI matrix runs Kotlin 2.5.0-RC2 (commit "Update dependency
  org.jetbrains.kotlin.jvm to v2.5.0-RC2", 2026-11-25).

### F2. What `configure(...)` does when called twice, late or early (established: source at 0.37.0 plus Gradle's documented property semantics)

- `configure(platform)` runs `this.platform.set(platform); this.platform.finalizeValue(); platform.configure(project)`. Gradle:
  `finalizeValue()` "calculates the final value for the property and prevents further changes to the property"
  ([Gradle 9.7.1 lazy configuration](https://docs.gradle.org/9.7.1/userguide/lazy_configuration.html)). A second call to
  `configure(...)`, or any call after `afterEvaluate` has run the auto-detection, therefore fails at `platform.set`. This is
  inference from the two sources; no build was run.
- `publishToMavenCentral()` and `signAllPublications()` each finalize their own property at the top (`mavenCentral.set(true);
  mavenCentral.finalizeValue()`, `signing.set(true); signing.finalizeValue()`), so each can be called once. The main plugin
  calls both itself when the Gradle properties `mavenCentralPublishing` or `signAllPublications` are set, so a library's
  `gradle.properties` could make a later explicit call fail. The base plugin does not read those two properties.
- `configure(KotlinJvm(...))` and the other platforms start with `check(project.plugins.hasPlugin("<id>"))`, so calling it
  before the Kotlin or Java plugin is applied fails with "Calling configure(KotlinJvm(...)) requires the org.jetbrains.kotlin.jvm plugin to be applied".
  GeneralTools' own multiplatform convention plugin records this constraint in a comment.
- `coordinates(groupId, artifactId, version)` finalizes each given value on first read (`finalizeValueOnRead`), and for a
  multiplatform module it rewrites each publication's artifact id in `afterEvaluate`, throwing `IllegalStateException` for a
  publication whose id neither equals the project name nor starts with `"<projectName>-"`. It is optional: without it the
  publications use Gradle's `group`, project name and `version`. vanniktech issue 1020 (open) reports a multiplatform
  publication whose module metadata is wrong when the coordinates' artifact id differs from the project name
  (read in GeneralTools' report; not re-read here).

### F3. The platforms the framework needs, and the javadoc jar on each (established: source at 0.37.0)

| Module | Platform chosen | What it does | Javadoc jar from Dokka |
|---|---|---|---|
| Kotlin/JVM library | `KotlinJvm(javadocJar, sourcesJar)` | requires `org.jetbrains.kotlin.jvm`; creates one `maven` publication from the `java` component; `java.withSourcesJar()`; one `dokkaJavadocJar` task | yes: `JavadocJar.Dokka` registers `dokkaJavadocJar`, which `dependsOn` and `from`s the Dokka task |
| `java-gradle-plugin` module (Kotlin or Java) | `GradlePlugin(javadocJar, sourcesJar)` | reuses the publication `java-gradle-plugin` creates; applies sources and javadoc to every publication **except** `*PluginMarkerMaven` | yes, on the real publication; marker publications are POM-only |
| Kotlin Multiplatform (the markers module now, the multiplatform library plugin later) | `KotlinMultiplatform(javadocJar, sourcesJar, androidVariantsToPublish)` | uses the publications the Kotlin plugin creates, including its `-sources` jars; wraps each `Sign` task's signature type in a `DirectorySignatureType` (KT-61313 workaround) | yes: `withJavadocJar(..., multipleTasks = true)` registers one `<publication>DokkaJavadocJar` per publication, so root and `-jvm` each carry the Dokka output |
| Version catalog | `VersionCatalog()` | publication from the `versionCatalog` component | none (`JavadocJar.None()`, `SourcesJar.None()`; the `javadocJar` argument is ignored) |

Sources: `Platform.kt` symbols `KotlinJvm`, `GradlePlugin`, `KotlinMultiplatform`, `VersionCatalog`, `JavadocJar.Dokka`;
`tasks/JavadocJar.kt` symbol `dokkaJavadocJar`
([Platform.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt),
[JavadocJar.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/tasks/JavadocJar.kt)).
`signAllPublications()` signs every `MavenPublication`, marker publications included
([MavenPublishBaseExtension.signAllPublications](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)).
vanniktech's own tests assert, for the Kotlin plus `java-gradle-plugin` project, a signed jar, a signed POM, a sources jar
holding every source file and a signed marker POM
([JavaPluginTest.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/integrationTest/kotlin/com/vanniktech/maven/publish/JavaPluginTest.kt)).

### F4. Dokka's tasks per platform, and what vanniktech does when Dokka is applied (established: Dokka docs at 2.3.0, vanniktech source at 0.37.0)

- The Dokka Gradle plugin 2 has one task name per project on every platform: `dokkaGeneratePublicationHtml` for the HTML
  plugin `org.jetbrains.dokka`. Dokka "uses the Kotlin Gradle plugin to automatically configure source sets" and so reads a
  Kotlin/JVM, multiplatform or `java-gradle-plugin`-plus-Kotlin module the same way
  ([dokka-gradle.md at v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/docs/topics/runners/dokka-gradle.md)). The doc adds
  that Dokka in a precompiled script plugin needs the Kotlin Gradle plugin as a dependency.
- When `org.jetbrains.dokka` is applied and the build gives no `javadocJar`, vanniktech's `defaultJavaDocOption` already
  chooses `JavadocJar.Dokka("dokkaGeneratePublicationHtml")`, and checks that the V2 `dokka` extension exists ("Dokka in v2
  mode is required when using Dokka"). Without Dokka, a Kotlin/JVM module gets Gradle's `javadoc` and a multiplatform module
  gets an empty jar. Passing the task explicitly pins the R-104 requirement against a change of that default.
- vanniktech's only Dokka integration test runs a Kotlin/JVM project (`DokkaPluginTest.dokka`, Dokka 2.2.0) and asserts the
  javadoc jar contains `index.html`. **No test in vanniktech covers Dokka with the `KotlinMultiplatform` or `GradlePlugin`
  platform.** The framework's own tests must (Gaps).

### F5. Dokka and Kotlin 2.5.0 (established for releases; common practice for the pairing)

- Kotlin 2.5.0 was released on 2026-12-02 ([release v2.5.0](https://github.com/JetBrains/kotlin/releases/tag/v2.5.0)); 2.5.0-RC2
  was 2026-11-25.
- The newest Dokka is 2.3.0 (2026-11-05); the Maven Central metadata for `dokka-gradle-plugin` lists it last, and the tag list
  ends at `v2.3.0`. Its catalog sets `kotlin-compiler-k2 = "2.5.0-dev-3229"`. `master` is ahead of the tag (25 commits on
  2026-12-06) with `kotlin-compiler-k2 = "2.5.0-RC"`, unreleased.
- Issue 4620 ("Unresolved type warnings for private members inherited from a library class") closed 2026-11-20 and pull request
  4628 ("Do not warn about unresolved types of private declarations (with transformer)") merged to `master` the same day. **No
  release carries it.** It bites only under `failOnWarning` when a documented class in one module inherits a private member
  whose type comes from another module's `implementation` dependency. KotlinBottools' earlier finding gives the reasoning and
  the guard.
- Why 2.3.0 and not 2.2.0 on this stack: Dokka analyses with its own embedded compiler, so its compiler must read the metadata
  that the 2.5 plugin writes. 2.3.0's `2.5.0-dev-3229` has the same metadata version, 2.5.0, as Kotlin 2.5.0-RC; 2.2.0 embeds
  `2.3.20-dev-7064` and reads up to 2.4 (KotlinBottools' earlier findings F2/F3, source-read; unobserved).
- Evidence the pair runs on Kotlin 2.5.0: ktlint `master` has `kotlin = "2.5.0"`, `dokka-gradle-plugin:2.3.0` and
  `gradle-maven-publish-plugin:0.37.0` in `gradle/libs.versions.toml`; the Kotlin 2.5.0 update landed on 2026-12-06 and the
  following `Pull request` workflow run on `master` succeeded. FlowMVI runs Kotlin 2.5.0-RC with Dokka 2.3.0 and vanniktech
  0.37.0. Neither sets `failOnWarning` together with 2.5.0 in anything this report read, and Dokka states no Kotlin range.
- Dokka's open issue 4554 ("Random warnings for unresolved `java.io.Serializable` from commonMain") is the one open
  multiplatform report against `failOnWarning` that this report found; it is a risk for the later multiplatform library plugin,
  not for the markers module (JVM target only, one annotation).

### F6. Base plugin or main plugin (established: source at 0.37.0)

The main plugin reads library-visible Gradle properties at application (`mavenCentralPublishing`, `SONATYPE_HOST`,
`signAllPublications`, `mavenCentralAutomaticPublishing`, `mavenCentralDeploymentValidation`) and calls
`pomFromGradleProperties()` (reads `POM_*` properties) before the framework's own code runs
([MavenPublishPlugin.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishPlugin.kt),
[Properties.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Properties.kt)).
Applying the base plugin keeps the publication governed by the framework's settings alone and makes the framework's calls the
only calls. Both plugins' ids are in the one artifact `com.vanniktech:gradle-maven-publish-plugin`. (The two defaults
`automaticRelease` and `validateDeployment` of `publishToMavenCentral()` read Gradle properties under either plugin.)

### F7. `afterEvaluate` against Gradle's guidance (established: Gradle documentation; a trade-off, not a contradiction)

Gradle's best practices say "Do not use project.afterEvaluate {} to configure tasks, wire properties, or react to plugin
application" and name `pluginManager.withPlugin()` as the alternative
([Gradle 9.7.1 best practices](https://docs.gradle.org/9.7.1/userguide/best_practices_general.html)). Two facts keep the single
`afterEvaluate` here: vanniktech's own plugin already defers platform detection and the Central repository URL to
`afterEvaluate`, so the dependency carries that deferral either way; and a `withPlugin` reaction cannot choose between
`java-gradle-plugin` and `org.jetbrains.kotlin.jvm` without knowing the final set of applied plugins. The `afterEvaluate` is
used only to make one call to a decision vanniktech owns, and the call touches only this project's extension, so it is
compatible with the configuration cache and isolated projects (vanniktech's integration tests run with `--configuration-cache`,
per GeneralTools' earlier report).

### F8. How the organization's builds split it today (repository facts)

- **WebTools** `webtools.published-library` is platform-neutral: it applies Dokka and vanniktech, `publishToMavenCentral()`,
  `signAllPublications()` and the POM, and a comment says each library plugin sets the platform. `webtools.kotlin-jvm-library`
  calls `configure(KotlinJvm(javadocJar = JavadocJar.Dokka(...), sourcesJar = SourcesJar.Sources()))` and
  `webtools.kotlin-multiplatform-library` calls `configure(KotlinMultiplatform(...))`.
- **GeneralTools** `generaltools.published-library` is the same neutral shape; its multiplatform plugin lists the Kotlin plugin
  before the published-library plugin because `configure(...)` "needs it applied".
- **KotlinBottools** `bottools.published-library` applies `bottools.kotlin-library` and hard-codes `KotlinJvm`; **MyGameTools**
  hard-codes `JavaLibrary`. Both are single-platform.
- All four set the POM inline with the organization's licence and developer, so the generic plugin reads those from settings.
- KotlinBottools registers `verifyReleasableMetadata` with `project.version.toString()` read at registration, and wires it as
  `tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(verifyReleasableMetadata) }`. `AbstractPublishToMaven`
  is Gradle's base of every publish task, so the wiring is platform-independent. Its task fails when "no library variant"
  is found in the Gradle Module Metadata files it reads.

### F9. Central's requirement for the other artifacts (established: Sonatype requirements page; one empirical listing)

Sonatype requires "JAR files that contain Javadoc and sources" for packaging other than `pom`, and a POM with name,
description, url, licence, developers and SCM
([requirements](https://central.sonatype.org/publish/requirements/)). The marker publications of a `java-gradle-plugin`
module are POM-only and so need neither jar. A version catalog is accepted on Central with no javadoc or sources jar: Ktor's
`ktor-version-catalog` 3.6.2 holds `.module`, `.pom`, `.toml`, each signed, and nothing else
([listing](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/)).

## 4. How comparable projects do it

- **Freeletics' published convention plugins** (`freeletics-gradle-plugins` 0.43.0, Kotlin 2.4.21, vanniktech 0.37.0, Dokka 2.3.0):
  `setupOssPublishing` applies `org.jetbrains.dokka` and `com.vanniktech.maven.publish`, calls `publishToMavenCentral`,
  `signAllPublications`, `pom { }` and then `configureBasedOnAppliedPlugins(javadocJar = ...)`, with no per-platform branch; the
  same function serves Android, JVM and multiplatform modules
  ([PublishSetup.kt](https://github.com/freeletics/freeletics-gradle-plugins/blob/0.43.0/plugins/src/main/kotlin/com/freeletics/gradle/setup/PublishSetup.kt)).
  This is the closest published precedent for option (a). Its javadoc jar is `Empty` for releases, not Dokka.
- **Coil 3.6.3** (Kotlin 2.4.10, vanniktech 0.37.0): applies `org.jetbrains.dokka` and `com.vanniktech.maven.publish.base`, then
  calls `configure(KotlinMultiplatform(Dokka("dokkaGenerate")))` for a multiplatform module and `configure(AndroidSingleVariantLibrary())`
  otherwise, choosing by `plugins.hasPlugin` inside one shared function
  ([buildSrc `projects.kt`](https://github.com/coil-kt/coil/blob/3.6.3/buildSrc/src/main/kotlin/coil3/projects.kt)). It is
  evidence that a Dokka javadoc jar on a multiplatform module through vanniktech ships in production, with one shared
  function choosing the platform.
- **vanniktech itself**: the documented path for "use the automatic behaviour with the base plugin" is
  `configureBasedOnAppliedPlugins(javadocJar = ..., sourcesJar = ...)`
  ([docs/what.md](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/what.md)).
- **Okio `parent-3.18.2`** calls `configure(KotlinMultiplatform(javadocJar = JavadocJar.Empty()))` per module with the base
  plugin (from GeneralTools' report). It is a single-purpose monorepo build, not a published collection.
- **WebTools and GeneralTools** (above) are option (c). They work because each library plugin applies the Kotlin plugin first and
  because the published-library plugin is internal to a repository that owns both halves. Neither is a published plugin that a
  third build applies in either order.

## 5. Pitfalls and regrets

- **Eager reads of `group` and `version`.** Registering the check or calling `coordinates(group, name, version)` at plugin
  application reads `version` before a library's build script sets it, so the build publishes `unspecified`, and applying
  the plugin before or after the library's `version = ...` differs. KotlinBottools gets away with it because its convention
  plugin sets the version first. A generic plugin reads them through providers and does not call `coordinates(...)`.
- **A library calling `configure(...)`, `publishToMavenCentral()` or `signAllPublications()` itself** fails: each finalizes a
  property (F2). The plugin's documentation must say the library does none of these; a settings addition (never a second
  call) is the path to a different javadoc or sources option.
- **`java-gradle-plugin` plus the Kotlin plugin published as `KotlinJvm`** creates a second `maven` publication beside
  `pluginMaven`. Delegating to vanniktech's detection avoids reimplementing its order (F1).
- **Marker publications and the release-metadata check.** The check reads every `GenerateModuleMetadata` task's output and
  fails on "no library variant". A `java-gradle-plugin` module's marker publications have no component, and a version catalog
  has no library variant; the check as written in KotlinBottools has not been run on either, and on a multiplatform module its
  "some library variant depends on the strict module" rule meets a root module whose variants only redirect. Settle the
  check's rule per module kind before its failure messages become Stable Core.
- **Stable Core task names that belong to other plugins.** `dokkaGeneratePublicationHtml`, `dokkaJavadocJar`,
  `<publication>DokkaJavadocJar` and `publishToMavenCentral` are Dokka's and vanniktech's names, not the framework's. Listing
  them as framework Stable Core binds the framework to those plugins' future names. The framework's own names are the
  release-metadata check and the ones it adds.
- **Dokka's `pluginMode` flag.** Dokka's open issues 4658 and 4659 propose raising V1 to an error and deprecating the plugin-mode
  flags with V2 as default. The default today is `V2EnabledWithHelpers`, which has the same task names; the plugin need not
  and cannot set the flag from a convention plugin. R-104 asks for V2; the library's `gradle.properties` carries the flag.
- **`@Incubating` on `configureBasedOnAppliedPlugins`.** Acceptable because the vanniktech API is an implementation detail of the
  published plugin: the framework pins one vanniktech version and its Stable Core covers ids, settings and its own task names.
  A vanniktech upgrade that changes the signature is the framework's change to make inside a minor release.
- **Self-application.** The framework's own plugin modules cannot apply the publishing plugin from the build that compiles it;
  they apply a bootstrap copy or an earlier release (a question for the distribution and testing work, not decided here).

## 6. Recommendation for this repo

Ship **one publishing plugin that adapts**, built as a binary `Plugin<Project>` class in `com.spartanlabs.build`. It does, in
`apply`:

1. `pluginManager.apply` Dokka (`org.jetbrains.dokka`) and the vanniktech **base** plugin (`com.vanniktech.maven.publish.base`);
   it applies no Kotlin or Java plugin.
2. Configure `MavenPublishBaseExtension` once: `publishToMavenCentral()`, `signAllPublications()`, and a `pom { }` whose every
   value is a provider over the framework's settings (name, description, URL, SCM, licence and developer with the
   organization's defaults). Do not call `coordinates(...)`; Gradle's `group`, project name and `version` flow into every
   publication, multiplatform ones included (`<name>`, `<name>-jvm`).
3. One `afterEvaluate` that calls `configureBasedOnAppliedPlugins(javadocJar = JavadocJar.Dokka("dokkaGeneratePublicationHtml"), sourcesJar = SourcesJar.Sources())`.
   Before it, fail fast with one clear `GradleException` naming the supported plugins when none of
   `org.jetbrains.kotlin.jvm`, `org.jetbrains.kotlin.multiplatform`, `java-gradle-plugin` is applied (vanniktech only logs a
   warning).
4. Register the release-metadata check with lazy inputs and wire `tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(check) }`
   and `check`.
5. Dokka's `failOnWarning`, `reportUndocumented`, theme and source links as KotlinBottools' plugin sets them, on Dokka 2.3.0 with
   `languageVersion` and `apiVersion` `2.5` on each source set.

Why this and not the alternatives. Option (a) is the only one in which the answer to "which platform" is computed after
every plugin is applied, which is what "same result before or after the library plugin" needs; and it is what a published
convention collection with several platforms does (Freeletics). Writing it as `withId` reactions (the literal reading of
option (a)) is rejected: it needs the plugin to reproduce vanniktech's order and breaks on the framework's own
Kotlin-plus-`java-gradle-plugin` modules. Option (c) is rejected because the framework's own plugin and markers modules apply
no framework library plugin, because `configure(...)` fails if the Kotlin plugin comes second, and because a library plugin
calling into the publishing plugin's extension creates a hidden dependency between two separately published modules. Option (b)
is rejected for the Stable Core cost of extra ids. Nothing needs a platform setting in 1.0.0; if one is ever needed it is an
additive setting with the detected platform as its default.

For the multiplatform library plugin later: it applies `org.jetbrains.kotlin.multiplatform` and its own Dokka and ABI
configuration; the publishing plugin is unchanged. The markers module is the multiplatform branch's first user (so the branch is
exercised before 1.0.0), and the multiplatform case needs a TestKit scenario with a Dokka javadoc jar, since vanniktech's tests
do not cover it. Idiomatic Kotlin: a small plugin class, providers instead of eager reads, no framework-side `Platform`
hierarchy (vanniktech owns it), `GradleException` for the one expected configuration failure. A `Result` has no place in the
`apply` path.

Dokka: **pin 2.3.0 with the Kotlin Gradle plugin 2.5.0**, set `languageVersion` and `apiVersion` to `2.5` on every Dokka
source set, guard the first module that subclasses another module's class against issue 4620 with that module's
`dokkaGeneratePublicationHtml`, and move to the first Dokka release that carries pull request 4628.

## 7. Load-bearing claims

1. **vanniktech 0.37.0 is the newest release.** Source: <https://repo1.maven.org/maven2/com/vanniktech/gradle-maven-publish-plugin/maven-metadata.xml>,
   read 2026-12-06. Quote: `<version>0.37.0-rc1</version>      <version>0.37.0</version>    </versions>    <lastUpdated>20260621171715</lastUpdated>`.
2. **Auto-detection order and the no-op when a platform is set.** Source: `MavenPublishBaseExtension.configureBasedOnAppliedPlugins`,
   <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt>, tag 0.37.0.
   Quote: "// has already been called before by the user or from finalizeDsl     if (platform.isPresent) {       return     }" and, in order, `project.plugins.hasPlugin("java-gradle-plugin") -> { configure(GradlePlugin(javadocJar, sourcesJar)) }` then `project.plugins.hasPlugin("org.jetbrains.kotlin.jvm") -> { configure(KotlinJvm(javadocJar, sourcesJar)) }`.
3. **`configure` finalizes the platform; `publishToMavenCentral` and `signAllPublications` finalize theirs.** Same file and tag.
   Quote: `this.platform.set(platform)     this.platform.finalizeValue()     platform.configure(project)`; `mavenCentral.set(true)     mavenCentral.finalizeValue()`; `signing.set(true)     signing.finalizeValue()`.
4. **A finalized Gradle property cannot be changed.** Source: <https://docs.gradle.org/9.7.1/userguide/lazy_configuration.html>, Gradle 9.7.1.
   Quote: "The finalizeValue() method calculates the final value for the property and prevents further changes to the property." and "any further attempts to change the value of the property will fail."
5. **`configure(KotlinJvm(...))` requires the Kotlin plugin already applied.** Source: `Platform.kt` symbol `KotlinJvm`,
   <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt>, tag 0.37.0.
   Quote: `check(project.plugins.hasPlugin("org.jetbrains.kotlin.jvm")) {       "Calling configure(KotlinJvm(...)) requires the org.jetbrains.kotlin.jvm plugin to be applied"`.
6. **`GradlePlugin` reuses the plugin's publication and skips markers.** Same file, symbol `GradlePlugin`.
   Quote: "To be used for `java-gradle-plugin` projects. Uses the default publication that gets created by that plugin." and `project.mavenPublicationsWithoutPluginMarker {       it.withJavaSourcesJar(sourcesJar, project, multipleTasks = false)       it.withJavadocJar(javadocJar, project, multipleTasks = false)`.
7. **`KotlinMultiplatform` adds the javadoc jar to every publication.** Same file, symbol `KotlinMultiplatform`.
   Quote: "project.mavenPublications {       it.withJavadocJar(javadocJar, project, multipleTasks = true)".
8. **`JavadocJar.Dokka` copies a named Dokka task's output.** Same file, symbol `JavadocJar.Dokka`, and `tasks/JavadocJar.kt` at tag 0.37.0.
   Quote: "Creates a javadoc jar using Dokka's output. The argument is the name of the dokka task that should be used for that purpose." and `val dokkaTask = dokkaTaskWrapper.asProvider(project)         it.dependsOn(dokkaTask)         it.from(dokkaTask)`.
9. **With Dokka applied and no javadoc option given, vanniktech already picks the V2 HTML task.** `MavenPublishBaseExtension.defaultJavaDocOption`, tag 0.37.0.
   Quote: `project.plugins.hasPlugin("org.jetbrains.dokka") -> {       // only dokka v2 has an extension       check(project.extensions.findByName("dokka") != null) {         "Dokka in v2 mode is required when using Dokka"       }       JavadocJar.Dokka("dokkaGeneratePublicationHtml")`.
10. **The main plugin runs the detection in `afterEvaluate` and reads library-visible properties; the base plugin does neither.**
    `MavenPublishPlugin.kt` and `docs/base.md` at tag 0.37.0.
    Quote: `project.afterEvaluate {       // will no-op if it was already called       baseExtension.configureBasedOnAppliedPlugins()` and "The base plugin generally provides the same functionality as the main plugin, but it doesn't configure anything automatically and instead relies on manual configuration."
11. **The documented way to get automatic selection with the base plugin, with a pinned Dokka jar.** <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/docs/what.md>, tag 0.37.0.
    Quote: "To automatically select what to publish based on already applied plugins call `configureBasedOnAppliedPlugins(...)`. This is called automatically by the `com.vanniktech.maven.publish` plugin, you only need to call this yourself when using `com.vanniktech.maven.publish.base` or when you want to configure the sources and javadoc jars that are being published."
12. **`configureBasedOnAppliedPlugins` is incubating.** `MavenPublishBaseExtension.kt` at tag 0.37.0.
    Quote: "@Incubating   @JvmOverloads   public fun configureBasedOnAppliedPlugins(     javadocJar: JavadocJar = defaultJavaDocOption(true),     sourcesJar: SourcesJar = SourcesJar.Sources(),".
13. **vanniktech's Dokka test covers Kotlin/JVM only.** `DokkaPluginTest.kt` at tag 0.37.0, <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/integrationTest/kotlin/com/vanniktech/maven/publish/DokkaPluginTest.kt>.
    Quote: `val original = kotlinJvmProjectSpec(kgpVersion)` ... `"JavadocJar.Dokka(\"dokkaGeneratePublicationHtml\")"`; `assertThat(result).javadocJar().containsFiles(ignoreAdditionalFiles = true, "index.html")`.
14. **The Dokka task name is `dokkaGeneratePublicationHtml` and Dokka configures source sets through the Kotlin Gradle plugin.**
    <https://github.com/Kotlin/dokka/blob/v2.3.0/docs/topics/runners/dokka-gradle.md>, v2.3.0.
    Quote: "Under the hood, Dokka uses the [Kotlin Gradle plugin](https://kotlinlang.org/docs/gradle-configure-project.html#apply-the-plugin) to automatically configure [source sets]" and `| Gradle task | `./gradlew :dokkaGeneratePublicationHtml` |`.
15. **Dokka 2.3.0 is the newest release.** <https://repo1.maven.org/maven2/org/jetbrains/dokka/dokka-gradle-plugin/maven-metadata.xml>, read 2026-12-06; and <https://github.com/Kotlin/dokka/releases>.
    Quote: `<version>2.3.0-Beta</version>       <version>2.3.0</version>     </versions>     <lastUpdated>20261105140833</lastUpdated>`.
16. **Dokka 2.3.0 embeds a 2.5.0-dev compiler.** <https://github.com/Kotlin/dokka/blob/v2.3.0/gradle/libs.versions.toml>, v2.3.0. Quote: `kotlin-compiler-k2 = "2.5.0-dev-3229"`.
17. **Pull request 4628 is merged to `master` only; issue 4620 is closed.** `gh pr view 4628 -R Kotlin/dokka` and `gh issue view 4620 -R Kotlin/dokka`, read 2026-12-06.
    Quote: `{"baseRefName":"master","mergedAt":"2026-11-20T14:38:37Z","state":"MERGED","title":"Do not warn about unresolved types of private declarations (with transformer)"}` and `{"closedAt":"2026-11-20T14:39:38Z","state":"CLOSED","title":"[Bug] Unresolved type warnings for private members inherited from a library class"}`. That the fix is in no release rests on claim 15 (no tag after v2.3.0) and the tag list <https://github.com/Kotlin/dokka/tags>.
18. **Kotlin 2.5.0 was released on 2026-12-02.** <https://github.com/JetBrains/kotlin/releases/tag/v2.5.0>, release feed read 2026-12-06. Quote: `v2.5.0	2026-12-02T11:33:06Z	false` (tag, publication time, pre-release flag).
19. **ktlint builds on Kotlin 2.5.0 with Dokka 2.3.0 and vanniktech 0.37.0.** <https://github.com/ktlint/ktlint/blob/master/gradle/libs.versions.toml>, `master` on 2026-12-06.
    Quote: `kotlin = "2.5.0"`, `gradle-maven-publish-plugin = "com.vanniktech:gradle-maven-publish-plugin:0.37.0"`, `dokka = "org.jetbrains.dokka:dokka-gradle-plugin:2.3.0"`. The green run is the `Pull request` workflow on `master` at 2026-12-06T15:09:59Z (Actions API).
20. **Gradle's guidance on `afterEvaluate`.** <https://docs.gradle.org/9.7.1/userguide/best_practices_general.html>, Gradle 9.7.1.
    Quote: "Do not use project.afterEvaluate {} to configure tasks, wire properties, or react to plugin application." and "`afterEvaluate` should be a last resort, not a first choice."
21. **Freeletics' published plugins use one platform-neutral call.** <https://github.com/freeletics/freeletics-gradle-plugins/blob/0.43.0/plugins/src/main/kotlin/com/freeletics/gradle/setup/PublishSetup.kt>, tag 0.43.0.
    Quote: `target.plugins.apply("org.jetbrains.dokka")     target.plugins.apply("com.vanniktech.maven.publish")` and `it.configureBasedOnAppliedPlugins(javadocJar = if (isSnapshot) JavadocJar.None() else JavadocJar.Empty())`.
22. **Coil ships a Dokka javadoc jar on a multiplatform module through the base plugin.** <https://github.com/coil-kt/coil/blob/3.6.3/buildSrc/src/main/kotlin/coil3/projects.kt>, tag 3.6.3.
    Quote: `apply(plugin = "com.vanniktech.maven.publish.base")` and `KotlinMultiplatform(Dokka("dokkaGenerate"))`.
23. **Central requires javadoc and sources jars except for `pom` packaging, and POM metadata.** <https://central.sonatype.org/publish/requirements/>, read 2026-12-06.
    Quote: "Projects with packaging other than `pom` have to supply JAR files that contain Javadoc and sources." and "We require the presence of `name` , `description` and a `url` for more, human readable, information."
24. **A version catalog is accepted on Central with no javadoc or sources jar.** <https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/>, listing read 2026-12-06.
    Quote (file names in the directory): `ktor-version-catalog-3.6.2.module`, `ktor-version-catalog-3.6.2.pom`, `ktor-version-catalog-3.6.2.toml` and their `.asc`, `.md5`, `.sha1`, with no `-javadoc.jar` or `-sources.jar`.
25. **The vanniktech plugin's compatibility statement.** <https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/CHANGELOG.md>, tag 0.37.0, re-read 2026-12-06.
    Quote: "#### Minimum supported versions - JDK 17 - Gradle 9.0.0 - Android Gradle Plugin 8.13.0 - Kotlin Gradle Plugin 2.2.0" and, under "Compatibility tested up to", "- Gradle 9.6.0" and "- Kotlin Gradle Plugin 2.4.0".

## 8. Gaps

- **Nothing was run.** That `configure(...)` throws on a second call, that `afterEvaluate` detection gives the same result in
  both application orders, and that the Dokka jar lands in the `pluginMaven`, `maven` and multiplatform publications are
  inferences from source. The framework's TestKit scenarios (JVM library, `java-gradle-plugin` plus Kotlin, multiplatform
  JVM-only, each applying the plugins in both orders, asserting `index.html` in every `-javadoc.jar`) are the proof.
- **Dokka 2.3.0 on Kotlin 2.5.0 with `failOnWarning` and `reportUndocumented` is unobserved.** The evidence is that Dokka's
  embedded compiler and the 2.5.0 plugin share a metadata version and that ktlint builds with the pair; ktlint sets no
  `failOnWarning`. A reproduction on a scratch build is the decider.
- **Dokka with the `java-gradle-plugin` platform on a module of precompiled script plugins** (`kotlin-dsl`) was not examined;
  generated accessors and script classes in the Dokka source set could produce `reportUndocumented` failures. That is for the
  plugin-implementation question.
- **The release-metadata check on marker publications, a version catalog and a multiplatform root** was not run (Pitfalls).
- **Whether the framework's catalog module applies this plugin** was not decided here. vanniktech's `VersionCatalog` platform
  and Central's acceptance of a catalog without jars make it possible; the release-metadata check would need to skip it.
- **Self-application** of the plugin by the framework's own modules is not settled (Pitfalls).
- The earlier findings this report cites for Dokka's embedded-compiler metadata rule (KotlinBottools' F2/F3) were read, not
  re-derived.
