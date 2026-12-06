# The markers module: a JVM-only Kotlin Multiplatform library

## Question

How is the markers module (`io.github.spartanlaboratories:markers-core` and `markers-core-jvm`, package
`com.spartanlabs.annotation`, first release `@SupportedExtension` alone) built and published as a Kotlin
Multiplatform library with only a JVM target, so that:

- its root POM depends on `markers-core-jvm`, so that Maven-only consumers resolve the classes;
- Gradle consumers resolve the JVM variant, which declares Java 11;
- a library compiling with Kotlin 2.2.0 for Java 11 can use it;
- it meets R-133 and R-1088 (a non-JVM compile), carries a Dokka javadoc jar on every publication (R-104) and has a
  version line of its own;
- targets can be added later without changing it for its users.

Versions examined: Kotlin Gradle plugin (KGP) 2.5.0 (released 2026-12-02), `com.vanniktech.maven.publish` 0.37.0
(2026-06-21), Gradle 9.7.1, Okio 3.18.2. Read 2026-12-06.

## Bottom line

- **Root POM: rewrite it with `pom.withXml`, as Okio and AndroidX annotation do.** Neither KGP 2.5.0 nor vanniktech 0.37.0
  has an option for it (KGP's multiplatform `publishing` DSL holds only `publicationFormat`; vanniktech contains no POM
  rewrite for the root publication), and Gradle's `MavenPom` has no dependency API, only `withXml(Action)`. The rewrite
  replaces the root POM's dependencies with one compile-scope dependency on `markers-core-jvm`; the root's Gradle Module
  Metadata needs nothing, because it already redirects Gradle consumers to the `-jvm` module. A separate JVM-only artifact
  is rejected: adding a target later would then change what users depend on.
- **Non-JVM compile: a check-only module that compiles the shared sources for JavaScript** (WebTools' pattern,
  `js()` with no environment, `check` wired to `compileKotlinJs`). An unpublished JavaScript target inside the module
  cannot be had: `KotlinTarget.publishable` is a read-only `val` that returns `true`, and disabling the target's publish
  tasks leaves the root `.module` redirecting to a module that was never published. The markers hold no `expect`
  declaration, so the check module has no `actual` that would fail on a mistyped source path; it needs a guard that the
  shared directory holds sources.
- **Compile at language version and API version 2.3, or 2.2 at the cost of a deprecation warning.** KGP 2.5.0's
  `KotlinVersion` accepts `KOTLIN_2_2` (annotated `@Deprecated("Will be removed soon")`) up to `KOTLIN_2_7`; 2.0 and 2.1
  are errors. The metadata a class carries equals the language version (2.2 gives 2.2.0, 2.3 gives 2.3.0), and a Kotlin
  2.2.0 compiler reads metadata up to 2.3.0 (its own version plus one minor). So both 2.2 and 2.3 are readable by 2.2.0;
  2.3 is the lowest value the 2.5.0 compiler accepts without a deprecation warning. 2.4 and 2.5 (the default) are not
  readable by 2.2.0.
- **Pin `kotlin-stdlib` in `commonMain`.** KGP adds `kotlin-stdlib` at its own version (2.5.0) as an `api` dependency, and
  that lands in the published POM and module as a requirement. Gradle takes the highest version, so a consumer on
  Kotlin 2.2.0 would be moved to stdlib 2.5.0, whose metadata (2.5.0) its compiler cannot read. A declared
  `kotlin-stdlib` dependency in `commonMain` replaces KGP's default.
- **Declare Java 11 by hand on the `jvm` target.** KGP 2.5.0 never sets `org.gradle.jvm.version` on a multiplatform JVM
  target; `jvm { attributes { attribute(TARGET_JVM_VERSION_ATTRIBUTE, 11) } }` puts it on the root's redirect variants and
  on the `-jvm` module (kotlinx-datetime 0.8.0 shows the result on Central). `jvmTarget` 11 and `-Xjdk-release=11` belong
  to the base plugin's Java-floor settings.
- **Adding targets later changes nothing for existing users.** New artifacts (`markers-core-js`, `markers-core-wasm-js`)
  and new variants in the root `.module` appear; the `-jvm` coordinates, the root POM and the JVM variants stay. What
  changes is for the new targets' consumers: a klib carries the compiling compiler's ABI version (2.5.0 under KGP 2.5.0), so
  JS and Wasm consumers need Kotlin 2.5 or later, whatever the language version.

## Findings

Tiers: **consensus** (spec, official documentation, or several independent sources), **practice** (what mature libraries
visibly do), **opinion** (one source), **source** (read in code at a pinned tag).

### F1. What the root publication is, and what Maven sees of it (consensus)

Kotlin's publishing documentation: "Additionally, an umbrella root publication, `kotlinMultiplatform`, that represents
the entire library is published." and "Some repositories, such as Maven Central, require the root module to contain a JAR
artifact without a classifier ... The Kotlin Multiplatform plugin automatically produces the required artifact with the
embedded metadata artifacts." ([publish a multiplatform library](https://kotlinlang.org/docs/multiplatform/multiplatform-publish-lib-setup.html),
read 2026-12-06.) The root POM of such a library lists only the root's own dependencies: kotlinx-datetime 0.8.0's root
POM holds `kotlin-stdlib` and `kotlinx-serialization-core`, both at `runtime` scope, and no dependency on its `-jvm`
module ([POM on Central](https://repo1.maven.org/maven2/org/jetbrains/kotlinx/kotlinx-datetime/0.8.0/kotlinx-datetime-0.8.0.pom)).
Maven does not read `.module` files, so a Maven consumer of the unmodified root gets the metadata jar with no classes.

### F2. Nothing in KGP 2.5.0, vanniktech 0.37.0 or Gradle rewrites the root POM (source)

- KGP v2.5.0: `createRootPublication` creates the `kotlinMultiplatform` publication `from(kotlinSoftwareComponent)` and adds
  the tooling-metadata artifact; the multiplatform `publishing` DSL object (`KotlinMultiplatformPublishing`) exposes
  `publicationFormat` and `adhocSoftwareComponent` only ([Publishing.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/mpp/publishing/Publishing.kt),
  [KotlinMultiplatformPublishing.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinMultiplatformPublishing.kt)).
  `publicationFormat` is the Experimental `.kar` format of 2.5.0, which packs the non-JVM platform artifacts into one
  archive; it does not touch the root POM ([What's new in Kotlin 2.5.0](https://kotlinlang.org/docs/whatsnew25.html)).
- vanniktech 0.37.0: a search of `plugin/src/main` for `withXml` and for pom handling of the `kotlinMultiplatform`
  publication finds none. `configure(KotlinMultiplatform(javadocJar, sourcesJar, androidVariantsToPublish))` is its only
  multiplatform hook ([Platform.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt)).
  Its `pom { }` block is applied to every publication and does not reach dependencies.
- Gradle 9.7.1 `MavenPom` has 17 methods, none about dependencies; `withXml(Action)` "Allows configuration of the POM, after
  it has been generated according to the input data." ([Javadoc](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/publish/maven/MavenPom.html).)

This is a negative result (the absence of an option); the check is to search those source trees for `withXml`.

### F3. Okio and AndroidX annotation both rewrite the root POM (practice)

- **Okio 3.18.2**, `build.gradle.kts` at tag [`parent-3.18.2`](https://github.com/square/okio/blob/parent-3.18.2/build.gradle.kts): under the
  comment "Configure the kotlinMultiplatform artifact to depend on the JVM artifact in pom.xml only", for the publication named
  `jvm` it gets `kotlinMultiplatform`, removes every child of the root POM's `<dependencies>` and appends one
  `dependency` with the `jvm` publication's `groupId`, `artifactId`, `version` and `scope` `compile`. The published root
  POM on Central ([okio-3.18.2.pom](https://repo1.maven.org/maven2/com/squareup/okio/okio/3.18.2/okio-3.18.2.pom)) holds exactly
  that one dependency, keeps the `do_not_remove: published-with-gradle-metadata` marker that tells Gradle to prefer the
  `.module`, and its `.module` still redirects `jvmApiElements-published`, `jvmRuntimeElements-published` and
  `jvmSourcesElements-published` to `okio-jvm`. Okio's comment: "Note that module.json doesn't need this hack." Okio builds
  with vanniktech's `com.vanniktech.maven.publish.base`, so the pattern coexists with the plugin. Okio's `gradle.properties`
  does not turn the configuration cache on, so the hack is not evidence of configuration-cache safety.
- **AndroidX `androidx.annotation:annotation` 1.11.0** (an annotation-only multiplatform library, on Google Maven rather than
  Central): the root POM lists `annotation-jvm` at `compile` scope and `kotlin-stdlib` 2.1.20 at `runtime`; the `-jvm` POM lists
  `kotlin-stdlib` 2.1.20 at `compile`; the root `.module` redirects `jvmApiElements-published` to `annotation-jvm`
  ([POM](https://dl.google.com/dl/android/maven2/androidx/annotation/annotation/1.11.0/annotation-1.11.0.pom),
  [module](https://dl.google.com/dl/android/maven2/androidx/annotation/annotation/1.11.0/annotation-1.11.0.module)). It pins
  stdlib below the compiler's own version and declares no `org.gradle.jvm.version`.
- **JetBrains `org.jetbrains:annotations` 26.1.0** (Central) takes a third form: the JVM jar sits in the root module itself and
  non-JVM targets redirect out of it; the build uses JetBrains' own `configureMultiModuleMavenPublishing` scripts
  ([build.gradle.kts](https://github.com/JetBrains/java-annotations/blob/26.1.0/build.gradle.kts)). It is not reproducible
  with KGP's default publications and does not give a `markers-core-jvm` artifact, so it does not fit the coordinates required here.
- Okio's own changelog gives the reason for the rewrite: it let Maven users keep the original artifact name when the artifact
  turned from JVM-only to multiplatform (recorded in GeneralTools' `kmp-maven-central-publishing.md`, claim 17). For a new
  library the same rewrite makes `markers-core` usable from Maven at once.

### F4. The rewrite has to read `markers-core-jvm`'s coordinates after vanniktech sets them (source)

vanniktech's `coordinates(group, artifactId, version)` rewrites every multiplatform publication's artifactId in `afterEvaluate`:
the root keeps `artifactId`, publications that start with `"$projectName-"` have the prefix replaced and "the suffix needs to be
preserved", and any other name throws ([`MavenPublishBaseExtension.forMultiplatform`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)).
The Gradle project name must therefore equal the artifactId (`markers-core`); the `-jvm` suffix comes from KGP's
`dashSeparatedName(project.name, "jvm")`. A rewrite that reads the `jvm` publication's strings inside `afterEvaluate` (after
vanniktech's own) sees `markers-core-jvm`. Capturing the three strings, not the publication object, keeps the `withXml` action
free of Gradle model types; whether that is enough for the configuration cache was not run (Gaps).

### F5. An unpublished JavaScript target inside the module is not available (source, measured by a sibling repository)

- `KotlinTarget.publishable` is declared `val publishable: Boolean` ("Indicates whether the Kotlin target is publishable", meant
  for hosts that cannot build a target), and `AbstractKotlinTarget` implements it as `get() = true` (KGP v2.5.0, [KotlinTarget.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinTarget.kt),
  [AbstractKotlinTarget.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/mpp/AbstractKotlinTarget.kt)).
  The publishing documentation describes no way to leave a declared target unpublished.
- WebTools measured the alternative on KGP 2.2.0 (`D:/Documents/Programming/WebTools/docs/plans/55-http-client-stack/research/kmp-build-topology.md`, F3): disabling
  the `publishJsPublication*` tasks works, but "the root `.module` still lists `jsApiElements-published` with `available-at`
  pointing at ... `webtools-http-js` ..., which was not published". A Kotlin/JS consumer would fail to resolve; a Gradle JVM
  consumer would not notice. That measurement predates KGP 2.5.0; the root-publication source at 2.5.0 (`SetupRootPublicationAction`,
  which references every publishable target's components from the root module) has the same shape.
- A published second target works but adds coordinates and a klib ABI floor (F8).

### F6. The check-only module: what it is, and what changes on KGP 2.5.0 (practice in this organization, source for 2.5.0)

WebTools' `webtools.kotlin-common-check` (`D:/Documents/Programming/WebTools/build-logic/src/main/kotlin/webtools.kotlin-common-check.gradle.kts`)
applies `org.jetbrains.kotlin.multiplatform`, declares `mavenCentral()`, calls `kotlin { js() }` with no environment, and wires
`tasks.named("check") { dependsOn("compileKotlinJs") }`. The check module adds the sibling's `commonMain` directory as a path
relative to itself (`kotlin.srcDir("../<sibling>/src/commonMain/kotlin")`), which is configuration-cache safe. Measured on KGP
2.2.0 and Gradle 9.7.1 (`common-check-plugin.md`): no Node.js or Yarn download, no `kotlin-js-store/`, the root project gains
no plugin, extension or task, and `nodejs()` or `browser()` would change all three; a JVM API in the shared directory fails
`compileKotlinJs` with `Unresolved reference`.

Carried to 2.5.0:

- "JS Environment Not Selected" is still a warning at v2.5.0 (`ToolingDiagnosticFactory(WARNING, DiagnosticGroup.Kgp.Misconfiguration)`)
  whose text still says "Not choosing any of them will be an error in the future releases"
  ([KotlinToolingDiagnostics.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/diagnostics/KotlinToolingDiagnostics.kt)).
- 2.5.0 turns the Build Tools API on by default for Kotlin metadata and plans it for Kotlin/JS and Kotlin/Wasm; the 2.2.0 measurements
  were not repeated (Gaps).
- A mistyped sibling path compiles nothing and reports `NO-SOURCE`, not a failure, unless an `actual` fails. WebTools' check modules
  always carry an `actual`; the markers hold no `expect`, so the check passes vacuously on a wrong path. A guard is needed (a task
  on the check module that fails when the shared directory has no `.kt` file, or a one-line `check` assertion on the source set).
- `@Target(AnnotationTarget.TYPEALIAS)`, `@MustBeDocumented` and `AnnotationRetention.BINARY` are in the common Kotlin standard library
  (`kotlin.annotation`), so `@SupportedExtension` compiles for JavaScript unchanged (the stdlib's common annotation API; compile was not run, see Gaps).

### F7. Which language and API versions KGP 2.5.0 compiles to, the metadata that results, and who reads it (source, consensus)

- **Accepted values.** KGP 2.5.0's `KotlinVersion` enum ([KotlinVersion.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-compiler-types/src/generated/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinVersion.kt))
  marks `KOTLIN_1_0` to `KOTLIN_2_1` `@Deprecated("Unsupported", level = DeprecationLevel.ERROR)`, `KOTLIN_2_2`
  `@Deprecated("Will be removed soon")`, and leaves `KOTLIN_2_3` to `KOTLIN_2_7` plain, with `DEFAULT = KOTLIN_2_5`. The compiler agrees:
  `FIRST_SUPPORTED = KOTLIN_2_2`, `FIRST_NON_DEPRECATED = KOTLIN_2_3`, `LATEST_STABLE = KOTLIN_2_5`, and the status diagram in the same
  file reads "1.0..2.1 UNSUPPORTED --> 2.2..2.2 DEPRECATED ---> 2.3..2.5 STABLE ---> 2.6..2.7 EXPERIMENTAL" for language and API
  ([LanguageVersionSettings.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/language.version-settings/src/org/jetbrains/kotlin/config/LanguageVersionSettings.kt)).
  The compatibility guide for 2.5 states the cycle for 2.2: "2.5.0: report a warning when using `-language-version` with version 2.2"
  ([compatibility guide](https://kotlinlang.org/docs/compatibility-guide-25.html)). The warning text is
  `warning: language version 2.2 is deprecated and its support will be removed in a future version of Kotlin. Update the version to 2.3.`
  and the same for "API version 2.2" (compiler test data at v2.5.0, `compiler/testData/cli/jvm/languageVersion/deprecatedLanguageVersion.out`
  and `.../apiVersion/deprecatedApiVersion.out`). **The lowest value the plugin compiles to is 2.2 (deprecated); the lowest without a
  deprecation is 2.3.** Under `allWarningsAsErrors` the 2.2 warning would fail the build.
- **Metadata that results.** `LANGUAGE_TO_METADATA_VERSION` maps `KOTLIN_2_2` to `MetadataVersion(2, 2, 0)`, `KOTLIN_2_3` to
  `MetadataVersion(2, 3, 0)` and `KOTLIN_2_5` to the compiler's own `INSTANCE` (2.5.0)
  ([metadataHelpers.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/frontend.common/src/org/jetbrains/kotlin/util/metadataHelpers.kt)).
- **Forward-reading rule of the 2.2.0 compiler.** `MetadataVersion.INSTANCE = MetadataVersion(2, 2, 0)` and `INSTANCE_NEXT = INSTANCE.next()`
  (2.3.0); `isCompatibleWithCurrentCompilerVersion` accepts metadata that is not newer than `INSTANCE_NEXT` in non-strict mode, and the
  source comment states "can read metadata with version <= max(X+1, Y)" ([MetadataVersion.kt @ v2.2.0](https://github.com/JetBrains/kotlin/blob/v2.2.0/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt)).
  So 2.2.0 reads 2.2.0 and 2.3.0 metadata, and rejects 2.4.0 and 2.5.0. Kotlin's guideline states the same in user terms: "On the JVM,
  consumers can use any compiler version from the previous language version onwards. For example, if your library uses language version
  2.2, consumers can use compiler version 2.1.x, 2.2.x or later" ([API guidelines](https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html)),
  so language 2.3 reads on 2.2.x and later.
- **API version.** "Your consumers also need to provide a Kotlin standard library version that is at least as new as your library's configured
  API version." The docs recommend the same value for both. The Kotlin docs table for `languageVersion` and `apiVersion` lists "2.2", "2.3",
  "2.4", "2.5", "2.6" (EXPERIMENTAL) ([compiler options](https://kotlinlang.org/docs/gradle-compiler-options.html)).
- **Expiry.** `KOTLIN_2_2` is slated for removal ("Will be removed soon"); the earlier values went warning in one release and error in the
  next (2.1: warning in 2.4.0, error in 2.5.0). A markers build pinned to 2.2 will need 2.3 at a KGP bump a few releases away; the
  published 1.0.0 artifact is unaffected by that, and no release is needed for it.
- **Gradle.** KGP 2.5.0 is documented for Gradle 8.14 to 9.8.1, which holds 9.7.1 ([compatibility table](https://kotlinlang.org/docs/gradle-configure-project.html)).

### F8. The stdlib requirement in the published POM and module has to be pinned (source, practice)

KGP adds the default `kotlin-stdlib` to the `api` scope of the root (no-`dependsOn`) source set at `coreLibrariesVersion`, which defaults to the
plugin's own version, and skips it when the user declared a stdlib on the source set (`addStdlibDependency` and `isStdlibAddedByUser`
in [stdlibDependencyManagement.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/stdlibDependencyManagement.kt);
docs: "If you declare a standard library dependency explicitly (for example, if you need a different version), the Kotlin Gradle plugin won't
override it or add a second standard library."). `api` means the requirement is published; Gradle then resolves the highest requested version
(GeneralTools' `kmp-build-and-kotlin-compat.md` F2, with Ktor, Okio, kotlinx-coroutines and kotlinx-serialization shown to publish
their own stdlib requirement). Okio 3.18.2 publishes `kotlin-stdlib` 2.1.21 and AndroidX annotation 2.1.20, both below the current Kotlin release.
With the markers on 2.5.0's default, a Kotlin 2.2.0 consumer is moved to stdlib 2.5.0, whose metadata 2.5.0 is beyond what its compiler reads.

For a JVM-only module a single `api("org.jetbrains.kotlin:kotlin-stdlib:<version>")` in `commonMain` is enough. When JS or Wasm targets are added,
their compilers reject a stdlib klib older than themselves, so the pin then has to be split by target (GeneralTools' `kmp-build-and-kotlin-compat.md`
F5; Okio's `okio-js` lists both the KGP-matching and the older stdlib). Choosing the pinned version: the API version (2.2.0 for 2.2; 2.3.0 for 2.3).
A pin at 2.3.0 moves a 2.2.0 consumer's stdlib to 2.3.0, which its compiler reads; a pin at 2.2.0 under apiVersion 2.3 is consistent in practice (an annotation
calls no stdlib API) but departs from the "same value" rule.

### F9. Java 11 on the published variants (source, practice)

KGP v2.5.0's sources never set `org.gradle.jvm.version` (a search of `kotlin-gradle-plugin` and `kotlin-gradle-plugin-api` finds `TargetJvmVersion`
only in a KDoc line about Java compile tasks). So a multiplatform `jvm` target publishes none unless the build sets it. kotlinx-datetime 0.8.0 sets it by hand
(`attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, 8)` in `jvm { attributes { } }`), and its root `.module` carries `org.gradle.jvm.version: 8` on
`jvmApiElements-published`, `jvmRuntimeElements-published` and `jvmSourcesElements-published`, as does its `-jvm` module
([root module](https://repo1.maven.org/maven2/org/jetbrains/kotlinx/kotlinx-datetime/0.8.0/kotlinx-datetime-0.8.0.module)). GeneralTools' `java-floor-on-a-multiplatform-jvm-target.md`
(observed on KGP 2.4.21) shows the attribute reaching the root's redirect variants and the `-jvm` module, and `jvmTarget` plus `-Xjdk-release` set inside
`jvm { compilerOptions }` giving the class-file level and the visible JDK API; KGP 2.5.0's compiler-options page still lists no `jdkRelease` option, so
`freeCompilerArgs.add("-Xjdk-release=11")` remains the form. `JvmTarget.JVM_11` exists in 2.5.0. How the floor is set is the base plugin's concern; the
markers module needs the attribute line, because the multiplatform plugin is the one that omits it.

### F10. Dokka javadoc jar on every publication (source)

vanniktech 0.37.0 picks `JavadocJar.Dokka("dokkaGeneratePublicationHtml")` by itself when `org.jetbrains.dokka` is applied and its `dokka` extension exists
(Dokka v2 mode), and for a multiplatform project `configure(KotlinMultiplatform(...))` calls `withJavadocJar(javadocJar, project, multipleTasks = true)` on every
publication, so the root and `markers-core-jvm` each get a javadoc jar, and a target added later does too
([MavenPublishBaseExtension.defaultJavaDocOption](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt),
[Platform.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt)).
Without Dokka the multiplatform default is an empty jar, which R-104 forbids, so passing `JavadocJar.Dokka("dokkaGeneratePublicationHtml")` explicitly pins the policy.
vanniktech 0.37.0 states "tested up to" KGP 2.4.0 and Gradle 9.6.0 with minimums KGP 2.2.0 and Gradle 9.0.0 ([CHANGELOG](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/CHANGELOG.md));
KGP 2.5.0 is outside the tested range, and no open issue about it was found.

### F11. A separate release of one module in a multi-project build (source)

In 0.37.0 each project writes its own Maven-layout repository (`build/publishing/mavenCentral`), and `PrepareMavenCentralPublishingTask` registers the project with the
shared build service in a task action ("Is only allowed to be called from task actions"); at the end of the build the service zips the repositories of the projects that
registered. The deployment is named `<group>-<artifactId>-<version>` for one project, and `<group>-<timestamp>` when the registered projects differ in version
([MavenCentralBuildService.kt](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt)).
So `:markers-core:publishToMavenCentral` uploads the markers alone, at their own version, and the plugin modules' task uploads theirs; a root-level `publishToMavenCentral` in a repository
with two version lines would put both into one deployment.

### F12. What adding targets later involves (source, practice)

- New targets are added in `markers-core`'s `kotlin {}` block (`js()`, `wasmJs()` with default names): KGP creates `markers-core-js` and `markers-core-wasm-js`
  (artifact names derived as in GeneralTools' `kmp-maven-central-publishing.md` F4) and adds their variants to the root `.module`. The existing `-jvm` module, the JVM variants
  and the rewritten root POM are unchanged, so existing Gradle and Maven users resolve the same files; this is a minor release of the markers line.
- The check-only module is then redundant for that target and is removed; the `commonMain` sources stay where they are. Dependencies in `commonMain` then have to be
  multiplatform, which an annotation-only module satisfies.
- `@OptIn(ExperimentalWasmDsl::class)` is no longer needed on 2.5.0: "the Kotlin Gradle plugin declarations related to the `wasmJs` target are no longer marked with the
  `@ExperimentalWasmDsl` annotation" ([compatibility guide 2.5](https://kotlinlang.org/docs/compatibility-guide-25.html)).
- Klibs carry the compiling compiler's ABI version: `KotlinAbiVersion.CURRENT = KotlinAbiVersion(2, 5, 0)` at v2.5.0
  ([KotlinAbiVersion.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/util-klib/src/org/jetbrains/kotlin/library/KotlinAbiVersion.kt)), and the compiler loads klibs whose ABI is
  not newer than its own. The language version cannot lower it for non-JVM targets (KT-66755, Backlog, per GeneralTools' `kmp-build-and-kotlin-compat.md` F4). JS and Wasm
  consumers of those targets need Kotlin 2.5 or later; GeneralTools can use the markers only once the markers carry those targets, and then only on a compiler that reads them.
- The stdlib pin is split by target at that point (F8). The Maven root rewrite stays: the root POM keeps depending on `markers-core-jvm`.

## How comparable projects do it

| Project | Root POM | Root `.module` | JVM version attribute | stdlib in the JVM module |
|---|---|---|---|---|
| Okio 3.18.2 (Central; `com.vanniktech.maven.publish.base`; KGP 2.2.21) | `withXml` leaves one compile dependency on `okio-jvm` | redirects jvm variants to `okio-jvm` | none | 2.1.21, `compile` |
| AndroidX `annotation` 1.11.0 (Google Maven; annotation-only) | `annotation-jvm` at `compile`, stdlib 2.1.20 at `runtime` | redirects jvm variants to `annotation-jvm` | none | 2.1.20, `compile` |
| kotlinx-datetime 0.8.0 (Central) | stdlib and serialization at `runtime`, no `-jvm` | redirects with `org.gradle.jvm.version: 8` | 8 (by hand) | 2.1.20 |
| JetBrains `annotations` 26.1.0 (Central) | JVM jar in the root; no `-jvm` module | jvm variants carry the jar | none | n/a |

## Pitfalls and regrets

- **A rewrite that is not tested publishes a broken root.** `withXml` works on a generated XML tree; a wrong group, a missing `scope` or a leftover runtime dependency is not a build
  error. Okio's hack has been in place since 3.2.0; the check is the generated root POM read in a rehearsal publication to a file repository, then a Maven build resolving `markers-core`.
- **Object references in the `withXml` closure.** Okio's closure reads the `jvm` publication at execution time. Under the configuration cache, capture the strings, and
  assert it with a cache-on build that publishes to a file repository.
- **Artifact id and project name must match** (vanniktech `forMultiplatform` throws on other names; open issue [#1020](https://github.com/vanniktech/gradle-maven-publish-plugin/issues/1020)).
  The module directory `markers-core` is the project name and the artifact id.
- **Disabling the `-js` publish tasks of a declared JavaScript target leaves a dangling redirect** (F5). A check-only module has no publication to forget.
- **A check module that cannot fail.** Without an `actual` the source path can be wrong and `compileKotlinJs` ends `NO-SOURCE` (F6).
- **The deprecated 2.2 value.** It prints a compiler warning on every compile at 2.5.0, `KotlinVersion.KOTLIN_2_2` is a deprecated enum entry (a warning when read from a Kotlin build script), and it
  stops working at a KGP bump a few releases away (F7).
- **KGP's default stdlib pulls consumers forward** (F8); `jvmTest` does not show it, because tests run on the KGP-matching stdlib. Only a Kotlin 2.2.0 consumer compiling against the
  rehearsal publication proves the floor.
- **`-Xjdk-release` is an unstable `-X` option** and needs a `ct.sym` in the compile JDK (GeneralTools' `java-floor-on-a-multiplatform-jvm-target.md` F7); at extension level it warns on JS targets, so it belongs in `jvm { compilerOptions }`.
- **One Central deployment per build.** A repository-wide publish task with two version lines uploads both lines together (F11).

## Recommendation for this repo

**Build `markers-core` as a Kotlin Multiplatform module with a single `jvm()` target, its sources in `commonMain`, and publish it with vanniktech 0.37.0, rewriting the root POM
with `pom.withXml`.** The reasons: it is the one root-POM approach that keeps `markers-core` and `markers-core-jvm` and lets targets be added later without touching users; both mature precedents
(Okio on Central, AndroidX annotation) do exactly this; and no plugin option exists to do it instead. Shape, in the repository's convention plugin for the markers (a plugin in the included `build-logic`, as R-133 asks):

- **Plugins and publishing.** `org.jetbrains.kotlin.multiplatform` 2.5.0, Dokka 2 (V2 mode), `com.vanniktech.maven.publish` 0.37.0, versions in `gradle/libs.versions.toml`. `mavenPublishing { publishToMavenCentral(); signAllPublications();
  coordinates(group, "markers-core", version); configure(KotlinMultiplatform(javadocJar = JavadocJar.Dokka("dokkaGeneratePublicationHtml"))) }`. The module's Gradle project name is `markers-core`. The markers carry their
  own `version` (`1.0.0-SNAPSHOT` until the first release) and are released with `:markers-core:publishToMavenCentral` (F11).
- **Root POM.** In `afterEvaluate` (after vanniktech's coordinate rewrite), read `groupId`, `artifactId`, `version` of the publication named `jvm` into local strings, and register on the `kotlinMultiplatform`
  publication `pom.withXml { }` that replaces the `<dependencies>` content with one `dependency` on those strings at `compile` scope (Okio's code is the model; the DOM `asElement()` or the Groovy `asNode()` both work).
- **Kotlin and Java.** `kotlin { explicitApi(); compilerOptions { languageVersion.set(KotlinVersion.KOTLIN_2_3); apiVersion.set(KotlinVersion.KOTLIN_2_3) }; jvm { compilerOptions { jvmTarget.set(JvmTarget.JVM_11); freeCompilerArgs.add("-Xjdk-release=11") };
  attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, 11) } } }`, with the floor constant shared with the base plugin's Java-floor setting. Take 2.3 rather than 2.2: it is the lowest value that does not warn on 2.5.0, a Kotlin 2.2.0 compiler
  reads its metadata (2.3.0) by the documented previous-language-version rule, and it spares the build a forced edit when 2.2 is removed. Use 2.2 only if exact metadata parity with a 2.2.0 compiler is wanted and the warning is accepted.
- **stdlib.** `commonMain { dependencies { api("org.jetbrains.kotlin:kotlin-stdlib:2.3.0") } }` (the pin equals the API version, 2.3.0, matching the "same value" guideline). A Kotlin 2.2.0 consumer is then moved from stdlib 2.2.0 to 2.3.0, which its compiler reads; if 2.2.0
  consumers must keep stdlib 2.2.0, pin 2.2.0 with the API version 2.2 and accept the deprecation warning (F7, F8).
- **Non-JVM compile (R-1088).** A sibling module `markers-core-commoncheck` (unpublished, in WebTools' naming), built by a copy of `webtools.kotlin-common-check` renamed for this repository: `js()` with no environment, `check` depends on
  `compileKotlinJs`, `kotlin.srcDir("../markers-core/src/commonMain/kotlin")`, no publishing plugin. Add the source-present guard (F6), and a TestKit test of the convention plugin for the three behaviours WebTools asserts (compile for JS, no Node or Yarn task, no root task) plus the guard.
  Reject the unpublished JavaScript target in the module (F5) and a real published JavaScript target now (it adds coordinates and a Kotlin 2.5 floor for JS consumers while the requirement is JVM only).
- **What of R-133 shapes this build.** The module is named `markers-core` and its artifact takes that name; `markers-core-jvm` is KGP's target suffix, not a device-family module. The non-JVM compile is the check module. The Gradle 9 wrapper (9.7.1), the version catalog, vanniktech publishing with
  signing on every publication (`signAllPublications()`, which covers the root and the `-jvm` publication) and convention plugins in an included `build-logic` apply as stated. The shared tests follow R-1163 and the JVM tests R-1162; for one annotation a JVM-side test that reads the annotation's retention, targets and `@MustBeDocumented` is the meaningful one.
- **Consumers.** A JVM-only library (Kotlin/JVM plugin) writes `api`/`implementation("io.github.spartanlaboratories:markers-core:<version>")`; Gradle resolves the root `.module` and lands on `markers-core-jvm`; a Maven build resolves `markers-core` and receives `markers-core-jvm` transitively.
- **Rehearsal before the first release.** Publish to a file repository inside `build/`, read both POMs and both `.module` files, build a Kotlin 2.2.0 `kotlin("jvm")` project with Java 11 against it, and a plain Maven project depending on `markers-core`; this is the only proof of the 2.2.0 reading rule and of the rewritten POM.

## Load-bearing claims

1. **KGP 2.5.0 accepts language and API version 2.2 as deprecated and 2.3 to 2.7 as current.** Source: [KotlinVersion.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-compiler-types/src/generated/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinVersion.kt) (tag v2.5.0, released 2026-12-02).
   Quote: `@Deprecated("Will be removed soon") KOTLIN_2_2("2.2"),` and `KOTLIN_2_3("2.3"),` and `val DEFAULT = KOTLIN_2_5`.
2. **The compiler's status table for language and API versions.** Source: [LanguageVersionSettings.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/language.version-settings/src/org/jetbrains/kotlin/config/LanguageVersionSettings.kt) (v2.5.0).
   Quote: `// Language:  UNSUPPORTED --> DEPRECATED ---> STABLE ---> EXPERIMENTAL` with `val FIRST_SUPPORTED = KOTLIN_2_2`, `val FIRST_NON_DEPRECATED = KOTLIN_2_3` and `val LATEST_STABLE = KOTLIN_2_5`.
3. **The deprecation cycle and warning for 2.2.** Source: [Compatibility guide for Kotlin 2.5](https://kotlinlang.org/docs/compatibility-guide-25.html) (read 2026-12-06) and compiler test data `compiler/testData/cli/jvm/languageVersion/deprecatedLanguageVersion.out` at v2.5.0.
   Quote: "Kotlin 2.5.0 starts the deprecation cycle for the `-language-version=2.2` compiler option." and "2.5.0: report a warning when using `-language-version` with version 2.2"; test data: "warning: language version 2.2 is deprecated and its support will be removed in a future version of Kotlin. Update the version to 2.3."
4. **Language version 2.2 and 2.3 map to metadata 2.2.0 and 2.3.0.** Source: [metadataHelpers.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/frontend.common/src/org/jetbrains/kotlin/util/metadataHelpers.kt).
   Quote: `this[LanguageVersion.KOTLIN_2_2] = MetadataVersion(2, 2, 0)`, `this[LanguageVersion.KOTLIN_2_3] = MetadataVersion(2, 3, 0)` and `this[LanguageVersion.KOTLIN_2_5] = MetadataVersion.INSTANCE`.
5. **A 2.2.0 compiler reads metadata up to 2.3.0.** Source: [MetadataVersion.kt @ v2.2.0](https://github.com/JetBrains/kotlin/blob/v2.2.0/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt) (tag v2.2.0).
   Quote: "can read metadata with version <= max(X+1, Y)" and `val INSTANCE = MetadataVersion(2, 2, 0)` and `val INSTANCE_NEXT = INSTANCE.next()`.
6. **On the JVM a compiler one language version older reads the library; the stdlib must be at least the API version.** Source: [Kotlin API guidelines: backward compatibility](https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html) (read 2026-12-06).
   Quote: "On the JVM, consumers can use any compiler version from the previous language version onwards. For example, if your library uses language version 2.2, consumers can use compiler version 2.1.x, 2.2.x or later." and "Your consumers also need to provide a Kotlin standard library version that is at least as new as your library's configured API version."
7. **KGP's default stdlib is the plugin version, a declared stdlib replaces it.** Source: [Configure a Gradle project](https://kotlinlang.org/docs/gradle-configure-project.html) (read 2026-12-06) and `isStdlibAddedByUser` in [stdlibDependencyManagement.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/stdlibDependencyManagement.kt).
   Quote: "The version of the standard library used is the same as the version of the Kotlin Gradle plugin." and "If you declare a standard library dependency explicitly (for example, if you need a different version), the Kotlin Gradle plugin won't override it or add a second standard library."; source: `if (isStdlibAddedByUser(configurations, stdlibModules - KOTLIN_STDLIB_COMMON_MODULE_NAME, kotlinSourceSet)) return@withDependencies` and `val scope = ... KotlinDependencyScope.API_SCOPE`.
8. **KGP offers no root-POM option.** Source: [KotlinMultiplatformPublishing.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinMultiplatformPublishing.kt) (v2.5.0); a negative result.
   Quote: `override val adhocSoftwareComponent: AdhocComponentWithVariants by lazy {` and `override val publicationFormat: Property<KotlinPublicationFormat> = project.objects.property(KotlinPublicationFormat::class.java)` (the only two members); and `publishing.publications.create("kotlinMultiplatform", MavenPublication::class.java).apply { from(kotlinSoftwareComponent)` in `Publishing.kt`.
9. **Gradle's only POM hook for dependencies is `withXml`.** Source: [MavenPom Javadoc, Gradle 9.7.1](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/publish/maven/MavenPom.html) (read 2026-12-06).
   Quote: "Allows configuration of the POM, after it has been generated according to the input data." (the `withXml` summary; the method list has no dependency method).
10. **Okio's root-POM rewrite.** Source: [Okio `build.gradle.kts` @ parent-3.18.2](https://github.com/square/okio/blob/parent-3.18.2/build.gradle.kts) (tag parent-3.18.2) and the [published root POM](https://repo1.maven.org/maven2/com/squareup/okio/okio/3.18.2/okio-3.18.2.pom).
    Quote: "Configure the kotlinMultiplatform artifact to depend on the JVM artifact in pom.xml only. This hack allows Maven users to continue using our original Okio artifact names (like com.squareup.okio:okio:3.x.y) even though we changed that artifact from JVM-only to Kotlin Multiplatform. Note that module.json doesn't need this hack." and, in the POM, `<artifactId>okio-jvm</artifactId> <version>3.18.2</version> <scope>compile</scope>`.
11. **AndroidX annotation's root POM depends on `annotation-jvm`.** Source: [annotation-1.11.0.pom](https://dl.google.com/dl/android/maven2/androidx/annotation/annotation/1.11.0/annotation-1.11.0.pom) (version 1.11.0, read 2026-12-06).
    Quote: `<artifactId>annotation-jvm</artifactId> <version>1.11.0</version> <scope>compile</scope>`.
12. **A Kotlin target's publishability is not settable.** Source: [KotlinTarget.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinTarget.kt) and [AbstractKotlinTarget.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/mpp/AbstractKotlinTarget.kt).
    Quote: "Indicates whether the Kotlin target is publishable." with `val publishable: Boolean`, and `override val publishable: Boolean` / `get() = true`.
13. **Disabling a target's publish tasks leaves the root module pointing at an unpublished module.** Source: WebTools' `kmp-build-topology.md` F3, measured on KGP 2.2.0 (`D:/Documents/Programming/WebTools/docs/plans/55-http-client-stack/research/kmp-build-topology.md`), with the Kotlin publishing documentation.
    Quote: "the root `.module` still lists `jsApiElements-published` with `available-at` pointing at `../../webtools-http-js/1.0.0/webtools-http-js-1.0.0.module`, which was not published." and, from Kotlin's docs, "The root publication serves as an entry point that references all target-specific publications."
14. **KGP does not set `org.gradle.jvm.version` on a multiplatform JVM target; a hand-set attribute reaches the root's redirect variants.** Source: a search of `libraries/tools/kotlin-gradle-plugin` and `kotlin-gradle-plugin-api` at v2.5.0 (negative: only a KDoc line in `KotlinTaskConfigs.kt` names the attribute); [kotlinx-datetime 0.8.0 root module](https://repo1.maven.org/maven2/org/jetbrains/kotlinx/kotlinx-datetime/0.8.0/kotlinx-datetime-0.8.0.module).
    Quote: the module's `jvmApiElements-published`, `jvmRuntimeElements-published` and `jvmSourcesElements-published` variants each contain `"org.gradle.jvm.version": 8`.
15. **vanniktech 0.37.0 selects Dokka's output for the javadoc jar and applies it to every KMP publication.** Source: [MavenPublishBaseExtension.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt) and [Platform.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Platform.kt).
    Quote: `JavadocJar.Dokka("dokkaGeneratePublicationHtml")` and `it.withJavadocJar(javadocJar, project, multipleTasks = true)`.
16. **vanniktech 0.37.0 tested range.** Source: [CHANGELOG.md @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/CHANGELOG.md).
    Quote: "#### Compatibility tested up to - JDK 26 - Gradle 9.6.0 ... - Kotlin Gradle Plugin 2.4.0" and "Kotlin Gradle Plugin 2.2.0" under minimum supported versions.
17. **vanniktech rewrites KMP artifact ids from `coordinates` and keeps the target suffix.** Source: [MavenPublishBaseExtension.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt), `forMultiplatform`.
    Quote: "Publications for specific platform targets use derived artifact ids (e.g. library, library-jvm, library-js) and the suffix needs to be preserved".
18. **A Central upload carries only the projects whose prepare task ran.** Source: [MavenCentralBuildService.kt @ 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt).
    Quote: "Is only allowed to be called from task actions." (on `registerProject`) and `val coordinates = projectsToPublish.map { it.coordinates }.toSet()`.
19. **The JS environment diagnostic is still a warning on KGP 2.5.0.** Source: [KotlinToolingDiagnostics.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/diagnostics/KotlinToolingDiagnostics.kt).
    Quote: ") : ToolingDiagnosticFactory(WARNING, DiagnosticGroup.Kgp.Misconfiguration) {" and "Not choosing any of them will be an error in the future releases."
20. **Klib ABI of the 2.5.0 compiler.** Source: [KotlinAbiVersion.kt @ v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/util-klib/src/org/jetbrains/kotlin/library/KotlinAbiVersion.kt).
    Quote: `val CURRENT = KotlinAbiVersion(2, 5, 0)`.
21. **KGP 2.5.0 is documented for Gradle 8.14 to 9.8.1.** Source: [Configure a Gradle project](https://kotlinlang.org/docs/gradle-configure-project.html) (read 2026-12-06).
    Quote: "| 2.5.0 | 8.14–9.8.1 | 8.8.2–9.4.1 |".
22. **The 2.5.0 release and the removal of the Wasm opt-in.** Source: [GitHub releases of JetBrains/kotlin](https://github.com/JetBrains/kotlin/releases/tag/v2.5.0) (2026-12-02) and the [compatibility guide for Kotlin 2.5](https://kotlinlang.org/docs/compatibility-guide-25.html).
    Quote: "As part of the Kotlin/Wasm stabilization, the Kotlin Gradle plugin declarations related to the `wasmJs` target are no longer marked with the `@ExperimentalWasmDsl` annotation."
23. **Kotlin's publishing documentation on the root publication.** Source: [Publish a multiplatform library](https://kotlinlang.org/docs/multiplatform/multiplatform-publish-lib-setup.html) (read 2026-12-06).
    Quote: "Some repositories, such as Maven Central, require the root module to contain a JAR artifact without a classifier, for example `kotlinMultiplatform-1.0.jar`. The Kotlin Multiplatform plugin automatically produces the required artifact with the embedded metadata artifacts."

## Gaps

- **Nothing was built or run.** The root-POM rewrite, the configuration-cache behaviour of the `withXml` action, the 2.3 pair against a Kotlin 2.2.0 consumer, and the JS check module on KGP 2.5.0 are read from source and published artifacts, not executed. The rehearsal named in the recommendation is where they are proven.
- **The configuration cache and `withXml`.** Okio's build does not enable the cache, and the capture-the-strings form recommended here is reasoned, not measured.
- **KGP 2.5.0 with vanniktech 0.37.0.** The plugin's tested range stops at KGP 2.4.0; no issue or test shows a 2.5 failure and none shows a success.
- **The `js()` check module on 2.5.0.** WebTools' measurements (no Node or Yarn task, no root task, warning only) are for KGP 2.2.0 on Gradle 9.7.1; only the diagnostic's severity was re-read at 2.5.0. 2.5.0 moves Kotlin/JS and Kotlin/Wasm toward the Build Tools API and changes the default Node.js version; whether either changes the `js()`-with-no-environment result was not checked.
- **A typed DSL for `-Xjdk-release` in 2.5.0** was not found (the compiler-options page lists none); the release-flag mechanics and the guard are the base plugin's subject and were taken from GeneralTools' KGP 2.4.21 findings.
- **Whether `@SupportedExtension` in `commonMain` compiles for JavaScript** is inferred from the annotation API being in the common standard library; WebTools' probe compiled other common code, not this annotation.
- **Choice between 2.2 and 2.3.** Both meet "readable by Kotlin 2.2.0"; 2.3 raises 2.2.0 consumers' stdlib to 2.3.0 if the stdlib is pinned to the API version. I found no measured effect of that bump on a 2.2.0 consumer.
- **How long the 2.2 value stays accepted** is not stated; the compatibility guide gives the first step (2.5.0 warning) only.
- **The markers' build-logic against Gradle 9.7.1's embedded Kotlin 2.4.0.** Precompiled script plugins read KGP 2.5.0 types (metadata 2.5.0); a 2.4.0 compiler reads up to 2.5.0 by the same rule shown in F7, but whether `build-logic` compiles on it is the subject of the plugin-compatibility question, not settled here.
