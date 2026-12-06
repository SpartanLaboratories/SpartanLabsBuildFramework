# The plugin modules' form, and their Kotlin and Gradle compatibility

Read on 2026-12-06. Gradle 9.7.1, 9.8.0 and 9.9.2 were read from `~/.gradle/wrapper/dists/`; Kotlin 2.4.0 and 2.5.0 from
the `v2.4.0` and `v2.5.0` tags of `JetBrains/kotlin`; the comparable plugins at the tags named in each finding.

## Question

How should the framework's convention plugins (`build-base`, `build-jvm-library`, `build-publishing`) be implemented and
compiled so that a library building with Gradle 9.7.1, or a later 9.x, applies them, configures them from its Kotlin build
scripts, and gets the Kotlin Gradle plugin 2.5.0 they carry as a dependency?

An answer has to meet these facts about the work:

- Each plugin is a separately published module on Maven Central; the JVM library plugin applies the base plugin.
- The plugin ids are `io.github.spartanlaboratories.build.base`, `.build.jvm-library` and `.build.publishing`; the code
  package is `com.spartanlabs.build`. From `1.0.0` the ids, the settings and the task names are Stable Core.
- The plugins carry the Kotlin Gradle plugin 2.5.0, Dokka, `com.vanniktech.maven.publish`, detekt (`dev.detekt`) and the
  ABI check as their own dependencies.
- A library's Kotlin build scripts compile against the plugins' settings types and generated accessors. Gradle 9.7.1 embeds
  Kotlin 2.4.0 (9.8.0 embeds 2.4.10, 9.9.2 embeds 2.4.21), and a Kotlin compiler reads metadata only up to a bounded newer
  version.
- The plugins are compatible with the configuration cache and isolated projects, testable with TestKit, and each module
  publishes a Dokka javadoc jar.
- Gradle 9 runs on Java 17 or newer; the libraries' own Java floor default is 11, which the plugin code does not share
  (it runs in Gradle's JVM).

The three forms compared: (a) precompiled script plugins in `kotlin-dsl` modules; (b) binary plugins, Kotlin classes
implementing `Plugin<Project>`, built with `java-gradle-plugin` and the Kotlin JVM plugin; (c) a mix.

## Bottom line

- **Form: binary plugins (b) for all three published modules.** Gradle's own documentation says publishing precompiled
  script plugins "is not recommended (they are meant for internal use only)" and to convert them to binary plugins first.
  Beyond that, a script's plugin id is its package plus file name, and the generated adapter class takes the same package,
  which cannot give ids under `io.github.spartanlaboratories.build` and code under `com.spartanlabs.build`. Every
  script in a `kotlin-dsl` module is also registered as a public plugin id with a marker artifact, and the Stable Core
  settings and task types have to be ordinary compiled classes in any case. Precompiled scripts stay a fit for this
  repository's own unpublished build logic, not for the published modules. The mix (c) reduces to (b) once the scripts
  are gone from the published modules.
- **Kotlin compiler for the plugin modules: the Kotlin Gradle plugin 2.5.0 (the version the modules carry) with
  `languageVersion` and `apiVersion` both pinned to 2.4, not `kotlin-dsl`.** The 2.4 pin matches the lowest Kotlin the
  supported Gradle range embeds (9.7.x to 9.9.x: 2.4.0 to 2.4.21). It makes the written class metadata 2.4.0, which every
  embedded compiler reads, and keeps the plugin code inside the `kotlin-stdlib` 2.4.x that Gradle pins on a Kotlin build
  script's classpath. Left at the 2.5.0 compiler's default (2.5), the metadata is 2.5.0, which a 2.4.x compiler still
  reads, but only at the very edge of what it accepts; the next Kotlin bump of the carried plugin (default 2.6) would break
  it. And 2.5 API calls would fail with `NoSuchMethodError` against Gradle's stdlib.
- **JVM bytecode level: 17.** Gradle 9 needs Java 17 or newer to run, and Gradle resolves a build's plugin classpath
  against the version of the JVM running it, so a level above 17 stops the plugins loading on a 17 JVM. KotlinBottools'
  current `kotlin-dsl` build logic has no target set and compiles to class-file major 67 (Java 23) on this machine; that is
  harmless for an unpublished included build and fatal for a published module. Set `jvmTarget`, `-Xjdk-release` and the
  Java source/target compatibility to 17 (a JDK 21 toolchain is fine), as the Java-floor convention already does for
  libraries; the plugin modules use a floor of 17 (R-134 lets a repository set a higher floor than 11).
- **Third-party plugins: `implementation` on their plugin jars, applied by plugin id.** Gradle's guidance prefers
  `compileOnly` for a plugin that merely reacts to another, and calls `implementation` "acceptable" for internal convention
  plugins that must enforce a version, with the stated cost that the dependency can spill onto the consumer's classpath
  and override a newer version there. The framework carries Kotlin 2.5.0 by design, so `implementation` (exact versions) is
  the right side of that trade; `compileOnly` would also break `GradleRunner.withPluginClasspath()`. Do not ship
  `kotlin-stdlib` from the plugin modules (`compileOnly` at the embedded version): Gradle supplies it and pins it.
- **Gradle features:** binary classes avoid the Kotlin DSL script-capture pitfall of the configuration cache by
  construction; use `isolated.rootProject` instead of `rootProject`; copy `-Xsam-conversions=class` (Gradle's own
  configuration-cache measure) from `kotlin-dsl` into the plugin modules' compiler arguments.
- **Range of Gradle versions:** 9.7.1 and 9.8.0/9.9.x embed Kotlin 2.4.x, so the 2.4 pin holds across them. The Kotlin
  Gradle plugin 2.5.0 itself documents full support only up to Gradle 9.8.1, and Gradle's tested-Kotlin range lags it
  (9.7.1: up to 2.4.20-Beta1; 9.9.2: up to 2.5.0-Beta1). A library on Gradle 9.9.x runs the Kotlin plugin outside its
  documented range.

## Findings

### F1. Gradle recommends against publishing precompiled script plugins

Established consensus (Gradle documentation; consistent with the way the published collections surveyed below are built).
Gradle 9.7.1.

> "However, publishing precompiled script plugins is not recommended (they are meant for internal use only). To publish
> them, you should first convert the precompiled script plugin into a binary plugin."

Source: [Pre-compiled script plugins](https://docs.gradle.org/9.7.1/userguide/pre_compiled_script_plugin_advanced.html).
Counter-example: the Hiero conventions (v0.7.14, Plugin Portal) publish `kotlin-dsl` precompiled scripts, so it can be
done; see "How comparable projects do it".

### F2. A script's plugin id and class package are tied together, and every script becomes a public plugin

Established (Gradle source and documentation). Gradle 9.7.1.

- The id is "the declared package name dot the file name": `PrecompiledScriptPluginFactory.create` computes
  `id = packagePrefixed(fileNameWithoutScriptExtension)` and `implementationClass = packagePrefixed(simplePluginAdapterClassName)`.
  A script with no package keeps the dotted file name as its id, and its classes then sit in the default package.
- `declareScriptPlugins` registers every script: `plugins.create(scriptPlugin.id) { it.id = ...; it.implementationClass = ... }`.
  So every `*.gradle.kts` in a `kotlin-dsl` module is a public plugin with a marker artifact. There is no private helper
  script.
- The ids `io.github.spartanlaboratories.build.*` with code in `com.spartanlabs.build` therefore cannot both hold: the
  script is either in package `io.github.spartanlaboratories.build`, or it has no package and the file name carries the id;
  either way the generated classes are outside `com.spartanlabs.build`. A binary plugin declares the id in
  `gradlePlugin { plugins { ... id = ...; implementationClass = ... } }` independent of the package (vanniktech: id
  `com.vanniktech.maven.publish`, class `com.vanniktech.maven.publish.MavenPublishPlugin`; Dokka: `org.jetbrains.dokka`,
  `org.jetbrains.dokka.gradle.DokkaPlugin`).

Sources: [`PrecompiledScriptPlugin.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/PrecompiledScriptPlugin.kt),
[`DefaultPrecompiledScriptPluginsSupport.declareScriptPlugins`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt),
[Precompiled plugin ids](https://docs.gradle.org/9.7.1/userguide/implementing_gradle_plugins_precompiled.html).

### F3. What `kotlin-dsl` sets, and what it leaves unset

Established (Gradle source). Gradle 9.7.1.

- Compiler: `KotlinDslCompilerPlugins` sets `apiVersion` and `languageVersion` to `KotlinVersion.KOTLIN_2_2` on every
  `KotlinCompile` task, plus `KotlinDslPluginSupport.kotlinCompilerArgs`: `-java-parameters`, `-jvm-default=enable`,
  `-Xjsr305=strict`, `-Xjspecify-annotations=strict`, `-Xsam-conversions=class`, `-Xuse-fir-lt=false`; it applies the
  SAM-with-receiver and assignment compiler plugins. The Gradle 9 upgrade guide confirms the language version 2.2 "across
  the entire toolchain" for "build logic and plugins written in Kotlin".
- Kotlin plugin: `kotlin-dsl` applies `embedded-kotlin`, which applies the Kotlin JVM plugin at Gradle's embedded version
  (here 2.4.0) and warns when a different one is applied ("Using the `kotlin-dsl` plugin together with a different Kotlin
  version ... is not recommended").
- JVM target: `KotlinDslPluginOptions` is an empty class; `kotlinDslPluginOptions.jvmTarget` was removed in Gradle 9.0 ("you
  should now configure a Java Toolchain instead"). The user guide still says "By default, the code will target Java 8";
  the class files the KotlinBottools build logic produces on this machine are major 67 (Java 23, the JDK running Gradle),
  so the guide's sentence does not describe Gradle 9.7.1.
- `compileOnly` dependencies on `kotlin-stdlib` and `kotlin-reflect` at the embedded version, and `gradleKotlinDsl()`.

Sources: [`KotlinDslCompilerPlugins.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/dsl/KotlinDslCompilerPlugins.kt),
[`KotlinDslPluginSupport.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl/src/main/kotlin/org/gradle/kotlin/dsl/provider/KotlinDslPluginSupport.kt),
[`EmbeddedKotlinPlugin.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/embedded/EmbeddedKotlinPlugin.kt),
[Kotlin DSL plugin](https://docs.gradle.org/9.7.1/userguide/kotlin_dsl.html),
[Upgrading to 9](https://docs.gradle.org/9.7.1/userguide/upgrading_major_version_9.html).

### F4. The Kotlin compiler's reading rule, and what the 2.5.0 compiler writes

Established (compiler source at two tags, plus the Kotlin documentation). Kotlin 2.4.0 and 2.5.0.

- The compiler's own comment: "Compiler of deployVersion X (INSTANCE) with LV Y (metadataVersionFromLanguageVersion) can
  read metadata with version <= max(X+1, Y)." `INSTANCE_NEXT = INSTANCE.next()` is the next minor version, and `INSTANCE`
  is `MetadataVersion(2, 4, 0)` in the v2.4.0 tag. So a 2.4.x compiler reads metadata up to 2.5.0 and not 2.6.0, whatever
  language version it compiles at. The Kotlin evolution principles say the same in words: the format is "mostly forwards
  compatible with the next language release, but not later ones".
- The metadata version a compiler writes follows the language version, not the compiler's: in the v2.5.0 tag,
  `LANGUAGE_TO_METADATA_VERSION` maps `KOTLIN_2_2` to 2.2.0, `KOTLIN_2_3` to 2.3.0, `KOTLIN_2_4` to 2.4.0 and `KOTLIN_2_5`
  to `MetadataVersion.INSTANCE` (2.5.0). A 2.5.0 compiler at language version 2.4 or lower therefore writes 2.4.0 or lower;
  at the default (2.5) it writes 2.5.0.
- Kotlin 2.5.0 supports language versions 2.2 to 2.5, "but using language version 2.2 produces a deprecation warning".
  On the JVM Kotlin supports "at least three previous language and API versions in addition to the latest stable
  version", so the window slides with each Kotlin release.

Sources: [`MetadataVersion.kt` v2.4.0](https://github.com/JetBrains/kotlin/blob/v2.4.0/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt),
[`metadataHelpers.kt` v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/frontend.common/src/org/jetbrains/kotlin/util/metadataHelpers.kt),
[Kotlin evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html).

### F5. What runs the library's build scripts, and what the plugin code runs against

Established (Gradle distribution, source and documentation). Gradle 9.7.1, 9.8.0, 9.9.2.

- The distribution's `lib/` holds `kotlin-compiler-embeddable` and `kotlin-stdlib` at 2.4.0 (9.7.1), 2.4.10 (9.8.0) and
  2.4.21 (9.9.2). The compatibility table lists the Kotlin language version of every 9.x as 2.2. A library's `.gradle.kts`
  files are compiled by this embedded compiler at language version 2.2.
- A script compiles against the plugin's classes, so the compiler has to read their metadata (F4): any value up to 2.5.0
  is accepted by every embedded compiler in 9.7.x to 9.9.x.
- At run time the plugin runs against Gradle's stdlib, not the one it was built with. Gradle's distribution carries
  `gradle-kotlin-dsl-embedded-kotlin.properties` pinning `kotlin-stdlib` and `kotlin-reflect` to the embedded version, and
  `StandardKotlinScriptEvaluator.setupEmbeddedKotlinForBuildscript` adds a `strictly` constraint, "Pinned to the embedded
  Kotlin", on the script's `classpath` configuration. The user guide states the consequence: the "primary compatibility
  concern lies between the external kotlin-gradle-plugin version and the kotlin-stdlib version shipped with Gradle ... this
  applies to any plugin that transitively depends on kotlin-stdlib". Dokka's build corroborates it: "Gradle has constraints
  that force the transitive dependencies to match the embedded versions."
- So plugin code compiled at API version 2.5 and calling a stdlib function added in 2.5 would fail on Gradle 9.7.1 with a
  `NoSuchMethodError`. `-api-version` is the guard; it has to be at most the lowest embedded Kotlin in the supported range
  (2.4).

Sources: the three `lib/` listings and `gradle-kotlin-dsl-<version>.jar!/gradle-kotlin-dsl-embedded-kotlin.properties`
(read locally); [Compatibility matrix](https://docs.gradle.org/9.7.1/userguide/compatibility.html);
[`EmbeddedKotlinProvider.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl/src/main/kotlin/org/gradle/kotlin/dsl/support/EmbeddedKotlinProvider.kt),
[`KotlinScriptEvaluator.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl/src/main/kotlin/org/gradle/kotlin/dsl/provider/KotlinScriptEvaluator.kt),
[Kotlin DSL plugin, "Embedded Kotlin"](https://docs.gradle.org/9.7.1/userguide/kotlin_dsl.html),
[Dokka `gradle.kt`](https://github.com/Kotlin/dokka/blob/v2.3.0/build-logic/src/main/kotlin/dokkabuild/utils/gradle.kt).

### F6. The carried plugins are readable by the embedded compilers today

Common practice (class files inspected with `javap -v`; every one is a published Kotlin-written Gradle plugin).

| Plugin | Version | Class-file major | `@Metadata` `mv` (language version written) |
|---|---|---|---|
| Kotlin Gradle plugin, `KotlinPluginWrapper` | 2.5.0 (`-gradle96` variant) | 52 (Java 8) | 2.1.0 |
| Dokka Gradle plugin, `DokkaExtension` | 2.3.0 | 52 | 1.4.3 |
| Binary-compatibility validator, `BinaryCompatibilityValidatorPlugin` | 0.18.2 | 52 | 1.4.3 |
| detekt Gradle plugin, `DetektPlugin` | 2.0.0-alpha.6 | 52 | 1.8.0 |
| vanniktech `MavenPublishPlugin` | 0.37.0 | 61 (Java 17) | 2.2.0 |
| KotlinBottools build logic, `Bottools_kotlinLibraryPlugin` (unpublished) | built by Gradle 9.7.1 on a JDK 23 | 67 (Java 23) | 2.2.0 |

All five third-party rows are at or below 2.2 metadata, so a script compile against them works on every 9.7.1+ embedded
compiler. The plugin modules of the framework are the only part in this chain whose version is the framework's choice.
The Kotlin plugin 2.5.0 publishes two variant sets: unattributed, and `gradle96` with `org.gradle.plugin.api-version` 9.6
and `org.gradle.jvm.version` 8; Gradle 9.7.1 and later pick `gradle96`.

Sources: the jars in `~/.gradle/caches/modules-2/files-2.1/` (`kotlin-gradle-plugin-2.5.0-gradle96.jar`,
`dokka-gradle-plugin-2.3.0.jar`, `binary-compatibility-validator-0.18.2.jar`, `detekt-gradle-plugin-2.0.0-alpha.6.jar`,
`gradle-maven-publish-plugin-0.37.0.jar`) and the module file `kotlin-gradle-plugin-2.5.0.module`; the jars are the Maven
Central artifacts of the same coordinates.

### F7. The bytecode level of a published plugin has to be at most the JVM that runs Gradle

Common practice plus one community statement; the Kotlin documentation states the attribute. Gradle 9.7.1, Kotlin 2.5.0.

- "A JVM version between 17 and 26 is required to execute Gradle." The wrapper and clients run on 8; the plugin code does
  not.
- The compile target is published as `org.gradle.jvm.version` on the plugin's variants (the Kotlin guide: "your published
  library artifact will declare itself compatible with JDK 17+: org.gradle.jvm.version=17"). Gradle resolves the build's
  `:classpath` against the running JVM: a Gradle forum answer explains the error "Incompatible because this component
  declares a component compatible with Java 11 and the consumer needed a component compatible with Java 8" on exactly
  that configuration (one source's account, matched by the Kotlin guide's statement).
- Every plugin surveyed that supports old Gradle compiles to Java 8 (F6); vanniktech 0.37.0 compiles to Java 17
  (`options.release`, `jvmTarget` and `-Xjdk-release` all come from one `jdkRelease` value in its build logic).
- R-134 allows a repository to set a floor above 11 and requires it to be published as `TargetJvmVersion` and guarded by a
  task; the plugin modules' floor is 17.

Sources: [Compatibility, "Java Runtime"](https://docs.gradle.org/9.7.1/userguide/compatibility.html),
[Kotlin Gradle plugin, JVM target compatibility](https://kotlinlang.org/docs/gradle-configure-project.html),
[Gradle forum thread](https://discuss.gradle.org/t/incompatible-because-this-component-declares-a-component-compatible-with-java-11-and-the-consumer-needed-a-component-compatible-with-java-8/46245),
[vanniktech `shared.gradle.kts` 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/build-logic/src/main/kotlin/shared.gradle.kts).

### F8. Applying and depending on other plugins

Established (Gradle documentation) for the options; common practice for the choice.

- Plugin composition is a documented pattern: "Then, MyPlugin applies MyBasePlugin, this is called plugin composition",
  done with `project.getPluginManager().apply(MyBasePlugin.class)`; the guide adds that the pattern separates "capabilities
  from conventions" (the base plugin and the JVM library plugin here).
- Applying a plugin one does not own: "Reacting to plugins is preferred over applying plugins if there is no good reason to
  assume that the consuming project has the expected setup." A convention plugin that exists to impose the setup is the
  case with a good reason.
- The dependency form: "declaring that API dependency using the standard implementation configuration can cause serious
  classpath conflicts for the end user ... use the compileOnly configuration ... If you need to enforce a specific version
  (e.g., for internal Convention Plugins), the implementation approach may be acceptable, but this should be done with
  clear awareness of the potential user conflicts." The guide adds that `compileOnly` makes `GradleRunner.withPluginClasspath()`
  fail.
- The effect on a consumer: the dependency "may spill into the build script classpath of the project's subprojects,
  potentially overriding a newer version of the dependency required there". With this framework the spill is the product
  (a library's Kotlin moves with the framework), and the one-version-per-build consequences belong to the distribution
  question (a library that also requests its own Kotlin plugin version).
- Published plugin collections split on this: libraries that adapt to the consumer's own tools (Dokka, detekt, vanniktech)
  use `compileOnly` for the Kotlin Gradle plugin; collections that impose tools (Hiero's conventions: Spotless, shadow,
  nmcp, GradleX plugins, ...) use `implementation` on the plugin jars. The plugin jar coordinates (for example
  `org.jetbrains.dokka:dokka-gradle-plugin`, `com.vanniktech:gradle-maven-publish-plugin`) are what both vanniktech's
  build logic and Hiero declare; KotlinBottools' build logic declares the marker artifacts, which resolve to the same jars
  one hop later.

Sources: [Binary plugins](https://docs.gradle.org/9.7.1/userguide/implementing_gradle_plugins_binary.html) ("Separating
capabilities from conventions", "Reacting to plugins", "Avoiding plugin dependency conflicts"),
[vanniktech `build-logic/build.gradle.kts` 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/build-logic/build.gradle.kts),
[Hiero `build.gradle.kts` v0.7.14](https://github.com/hiero-ledger/hiero-gradle-conventions/blob/v0.7.14/build.gradle.kts).

### F9. Configuration cache and isolated projects

Established (Gradle documentation). Gradle 9.7.1.

- `kotlin-dsl` compiles with `-Xsam-conversions=class`, documented as "to provide a better support for configuration cache
  and incremental build". A binary module on the plain Kotlin plugin has to add it itself.
- Kotlin DSL scripts have a configuration-cache hazard that classes do not: top-level `val`s are compiled as properties of
  the script class, so a `doLast {}` that reads one "causes the lambda to capture the build script object, which is not
  serializable". The KotlinBottools build logic works around it (`val x = x` shadowing); binary classes have no script
  object.
- Isolated projects: no `rootProject`, `allprojects` or cross-project reads; `isolated.rootProject.projectDirectory` is the
  sanctioned way. For a published plugin Gradle says "strongly prefer making the plugin compatible with Isolated Projects
  over guarding".

Sources: [Kotlin DSL plugin](https://docs.gradle.org/9.7.1/userguide/kotlin_dsl.html),
[Configuration cache requirements](https://docs.gradle.org/9.7.1/userguide/configuration_cache_requirements.html),
[Isolated projects](https://docs.gradle.org/9.7.1/userguide/isolated_projects.html).

### F10. The Gradle range against the Kotlin Gradle plugin 2.5.0

Established (Kotlin and Gradle documentation). Kotlin 2.5.0, Gradle 9.7.1 and 9.9.2.

- KGP 2.5.0: "8.14-9.8.1" Gradle; later releases work "but ... you might encounter deprecation warnings or some new
  features might not work". KGP 2.5.0 requires Gradle 8.14 or newer.
- Gradle documents itself as tested with Kotlin "2.0.0 through 2.4.20-Beta1" (9.7.1) and "2.0.0 through 2.5.0-Beta1" (9.9.2);
  a final 2.5.0 is untested by the documentation on both.
- The embedded Kotlin of every 9.x since 9.7.0 is 2.4.x; Gradle's own language version stays 2.2.

Sources: [Kotlin Gradle plugin configuration](https://kotlinlang.org/docs/gradle-configure-project.html),
[Compatibility 9.7.1](https://docs.gradle.org/9.7.1/userguide/compatibility.html),
[Compatibility 9.9.2](https://docs.gradle.org/9.9.2/userguide/compatibility.html).

## How comparable projects do it

| Project (version) | Form | Kotlin build of the plugin | Bytecode | Other plugins | Kotlin stdlib |
|---|---|---|---|---|---|
| vanniktech Maven publish plugin 0.37.0 (June 2026) | binary: `java-gradle-plugin`, `implementationClass` | KGP 2.4.0 (via an unpublished `kotlin-dsl` build-logic), `languageVersion` 2.2, comment cites the Gradle compatibility table | Java 17 via one `jdkRelease` value for `options.release`, `jvmTarget`, `-Xjdk-release` | `compileOnly` on Dokka, Kotlin and Android plugins | `compileOnly(libs.kotlin.stdlib)` |
| Dokka Gradle plugin 2.3.0 | binary on `org.gradle.kotlin.kotlin-dsl` used as a build helper, language/API version re-set per task; built with an older compiler (its comment names 2.0.20) at 1.4 "to support Gradle 7" | 1.4 | Java 8 | `compileOnly` on Kotlin and Android plugins | excludes `kotlin-stdlib*`, `kotlin-reflect` from `implementation`/`api`/`runtimeOnly` |
| detekt Gradle plugin 2.0.0-alpha.6 | binary: `java-gradle-plugin`, class registered per id | compiler 2.1.21, `-language-version 1.8 -api-version 1.7` | Java 8 | `compileOnly` on `kotlin-gradle-plugin-api`; Gradle API `compileOnly` | not shipped |
| Kotlin Gradle plugin 2.5.0 | binary, multi-variant (`gradle96`) | metadata 2.1.0 | Java 8 | n/a | `-gradle96` variants carry their own `org.gradle.jvm.version` 8 |
| Hiero conventions 0.7.14 (Nov 2026) | published `kotlin-dsl` precompiled scripts (dozens of `*.gradle.kts` files), Plugin Portal | Gradle's embedded Kotlin (`platform("org.jetbrains.kotlin:kotlin-bom:${embeddedKotlinVersion}")`) | not set (`kotlin-dsl`) | `implementation` on about twenty plugin jars | embedded |
| KotlinBottools build logic | unpublished `kotlin-dsl` included build, 2 scripts + Kotlin classes | embedded 2.4.0 at 2.2 | JDK in use (major 67) | `implementation` on marker artifacts | embedded |

Reading across: the widely used Kotlin-written Gradle plugins are binary and compile at a language/API version at or below
the embedded Kotlin of the oldest Gradle they support, using an explicit setting rather than the Gradle default; the
collection that publishes precompiled scripts (Hiero) has no settings types of its own to keep stable (its configuration
comes from third-party extensions) and ships to one organization's projects. The signatures worth copying:

- `gradlePlugin { plugins { create("name") { id = "..."; implementationClass = "..." } } }` (vanniktech `plugin/build.gradle.kts`).
- `tasks.withType(KotlinCompile::class.java) { compilerOptions { languageVersion.set(KotlinVersion.KOTLIN_2_2); jvmTarget.set(JvmTarget.fromTarget(r)); freeCompilerArgs.add("-Xjdk-release=$r") } }` (vanniktech `shared.gradle.kts`).
- `dependencies { compileOnly(libs.kotlin.stdlib) }` (the same file).

## Pitfalls and regrets

1. **Two different Kotlin settings, easily conflated.** The plugin modules' language/API version (2.4, bounded by Gradle's
   embedded Kotlin) is not the library's language/API version (default 2.5, applied to the library's own compilation by the
   Kotlin plugin 2.5.0 in the Kotlin daemon). The first has to stay low, the second is the framework's to raise.
2. **Defaulting to the compiler's language version.** At 2.5 on the 2.5.0 compiler the written metadata is 2.5.0, exactly
   the limit of the 2.4.x embedded compilers; the first Kotlin bump of the carried plugin (default 2.6, metadata 2.6.0)
   would break every library's script compilation with "Module was compiled with an incompatible version of Kotlin" on
   every 9.x. Pin both versions explicitly, as vanniktech and detekt do, and treat a change to the pin as a Stable Core
   compatibility event (it limits which Gradle versions can compile a library's scripts).
3. **API version above the embedded stdlib.** Gradle pins stdlib to its own version on the script classpath; API-2.5 calls
   would fail at run time, and there is no compile-time symptom if the plugin is built against the 2.5.0 stdlib without
   `-api-version`.
4. **Leaving the bytecode target to the JDK that builds.** The KotlinBottools build logic already shows class files at
   Java 23. Published, that would not resolve on Gradle running on JDK 17 to 22.
5. **Shipping the Kotlin standard library in the plugin POM.** Kotlin DSL builds pin it down to Gradle's, Groovy DSL builds
   do not; Dokka excludes it from `implementation`, `api` and `runtimeOnly` and keeps the exclusion "due to an abundance of caution"; vanniktech declares it `compileOnly`.
6. **Settings types declared inside a script.** An extension class declared in a precompiled script is a nested class of the
   generated script class, not a stable type with its own package and ABI; precompiled scripts also cannot take
   `explicitApi` or an ABI dump of their generated classes (inference from how the generated classes arise; see Gaps).
7. **`compileOnly` for plugins the framework applies.** It would put the burden of applying and versioning Kotlin, Dokka,
   detekt and the publishing plugin on each library, the opposite of the framework's purpose, and it breaks
   `withPluginClasspath()` in TestKit.
8. **`kotlin-dsl` and the Kotlin plugin 2.5.0 in one build.** If the plugin modules share a Gradle build with the markers
   module (a Kotlin Multiplatform module that needs the Kotlin Gradle plugin 2.5.0), `kotlin-dsl` would put Gradle's
   embedded Kotlin plugin (2.4.0) and 2.5.0 on one classpath; Gradle warns that the combination "can cause
   incompatibilities". Dokka uses `kotlin-dsl` as a build helper only because it controls the Kotlin version through a
   separate compiler version.
9. **Public `inline` functions and newer language features in settings types.** A library's scripts compile at language
   version 2.2 with the embedded compiler; an inline function body or a signature that needs a newer language feature is
   compiled into or checked by the consumer's compiler (inference; avoid both in Stable Core types).
10. **Kotlin Gradle plugin beyond its stated range.** Libraries on Gradle 9.9.x (and later) run the plugin outside
    "8.14-9.8.1"; the framework cannot promise "later 9.x" more strongly than the Kotlin plugin does, and its test matrix
    has to name what is checked.

## Recommendation for this repository

Write the three plugins as binary plugins: Kotlin classes implementing `Plugin<Project>` in `com.spartanlabs.build`,
registered under the three ids with `gradlePlugin { plugins { ... } }`, with the settings as abstract classes or
interfaces of managed `Property` members, and the tasks as abstract task classes with annotated inputs. Put the checks'
pure logic (the scans in KotlinBottools' build logic) in plain Kotlin functions and classes with no Gradle types, as
`JavaFloorScan.kt` and `LoggingBackendScan.kt` already are, so the component tests need no Gradle. The JVM library plugin
applies the base plugin by class (`pluginManager.apply(BasePlugin::class.java)`), with `api(project(":build-base"))` if the
base plugin's settings types appear in its own; each plugin applies the third-party plugins by id string.

Build the plugin modules with `org.jetbrains.kotlin.jvm` 2.5.0 (the version the modules carry, from the catalog) and
`java-gradle-plugin`, not `kotlin-dsl`. Pin `languageVersion` and `apiVersion` to 2.4 (`KotlinVersion.KOTLIN_2_4`) on every
Kotlin compilation of the plugin modules, `jvmTarget` 17, `-Xjdk-release=17`, `-Xsam-conversions=class`, and the Java
source and target compatibility 17 so the published `org.gradle.jvm.version` is 17; a JDK 21 toolchain is fine. Declare
the carried plugins as `implementation` on their plugin jars at exact versions, keep `kotlin-stdlib` `compileOnly`
(add `gradleKotlinDsl()` as `compileOnly` if the Kotlin extension functions are wanted), and guard the floor with the
same verify-task idea the libraries use, with a floor of 17. The Stable Core promise then rests on compiled classes
that can carry explicit API mode, an ABI dump and KDoc for the Dokka javadoc jar.

Reasoning: Gradle tells authors not to publish precompiled script plugins and ties their ids to their packages, whereas a
binary plugin keeps the ids, packages and settings types independent and gives the Stable Core surface a real compiled
form. The language and API pin comes from Gradle's own pins (embedded compiler reads up to 2.5.0 metadata; stdlib is forced
to the embedded version), and 2.4 is the highest value that is safe on the whole 9.7 to 9.9 range without a deprecation
warning on the 2.5.0 compiler. Keeping precompiled scripts for this repository's own unpublished build logic is fine, the
way vanniktech and Dokka do; the published modules do not use them.

Rejected: (a) for the reasons above; (c) as "typed classes plus scripts for wiring", because any script in a published
`kotlin-dsl` module becomes a public plugin id with a marker, so the wiring would join the Stable Core surface; applying
`kotlin-dsl` to binary modules (Dokka's route), because it ties the language version to Gradle's, and the Kotlin plugin to
Gradle's embedded 2.4.0, which would clash with the Kotlin Gradle plugin 2.5.0 the markers module needs if they share a build.

## Load-bearing claims

1. **Gradle recommends against publishing precompiled script plugins.** "However, publishing precompiled script plugins is
   not recommended (they are meant for internal use only). To publish them, you should first convert the precompiled script
   plugin into a binary plugin." [Gradle 9.7.1, Pre-compiled script plugins](https://docs.gradle.org/9.7.1/userguide/pre_compiled_script_plugin_advanced.html).
2. **A script's plugin id comes from its package and file name.** "The plugin ID for a precompiled script is derived from
   its file name and optional package declaration." [Gradle 9.7.1](https://docs.gradle.org/9.7.1/userguide/implementing_gradle_plugins_precompiled.html);
   source comment, "for a script containing a package declaration, the plugin id is the declared package name dot the file name without the" (the sentence continues on the next comment line) in
   [`DefaultPrecompiledScriptPluginsSupport.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-provider-plugins/src/main/kotlin/org/gradle/kotlin/dsl/provider/plugins/precompiled/DefaultPrecompiledScriptPluginsSupport.kt)
   (tag v9.7.1).
3. **Every script is registered as a plugin.** `plugins.create(scriptPlugin.id) { it.id = scriptPlugin.id
   it.implementationClass = scriptPlugin.implementationClass }` inside `declareScriptPlugins` in the file above (tag v9.7.1).
4. **`kotlin-dsl` compiles at Kotlin 2.2 and uses Gradle's embedded Kotlin plugin.** "apiVersion.set(KotlinVersion.KOTLIN_2_2)
   languageVersion.set(KotlinVersion.KOTLIN_2_2)" in
   [`KotlinDslCompilerPlugins.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/dsl/KotlinDslCompilerPlugins.kt)
   (tag v9.7.1); "Using the `kotlin-dsl` plugin together with a different Kotlin version (for example, by using the Kotlin
   Gradle plugin (`kotlin(jvm)`)) in the same project is not recommended." in
   [`EmbeddedKotlinPlugin.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl-plugins/src/main/kotlin/org/gradle/kotlin/dsl/plugins/embedded/EmbeddedKotlinPlugin.kt)
   (tag v9.7.1).
5. **Gradle 9 removed the `kotlin-dsl` JVM target option.** "In Gradle 9.0.0, the kotlinDslPluginOptions.jvmTarget property
   has been removed. ... To set the target JVM version, you should now configure a Java Toolchain instead." [Upgrading to
   Gradle 9](https://docs.gradle.org/9.7.1/userguide/upgrading_major_version_9.html).
6. **Kotlin DSL plugins use language version 2.2, and run on Gradle 8.11 or newer.** "The Kotlin DSL has been upgraded to
   the latest stable Kotlin 2.2.x runtime and uses Kotlin language version 2.2 across the entire toolchain." and "When
   building and publishing plugins using the Kotlin DSL on Gradle 9.x.x, those plugins will only be usable on Gradle 8.11
   or newer." (same page).
7. **Embedded Kotlin per Gradle release.** Table "Embedded Kotlin version": `2.4.0 | 9.7.0 | 2.2` (language version 2.2),
   and the 9.9.2 table lists `2.4.10 | 9.8.0 | 2.2` and `2.4.21 | 9.9.0 | 2.2`. [9.7.1 compatibility](https://docs.gradle.org/9.7.1/userguide/compatibility.html),
   [9.9.2 compatibility](https://docs.gradle.org/9.9.2/userguide/compatibility.html); the distributions' `lib/` jars
   (`kotlin-stdlib-2.4.0.jar`, `kotlin-stdlib-2.4.10.jar`, `kotlin-stdlib-2.4.21.jar`).
8. **Gradle needs Java 17 or newer to run.** "A JVM version between 17 and 26 is required to execute Gradle." [Gradle
   9.7.1 compatibility](https://docs.gradle.org/9.7.1/userguide/compatibility.html).
9. **A Kotlin compiler reads metadata at most one minor version ahead.** "Compiler of deployVersion X (INSTANCE) with LV Y
   (metadataVersionFromLanguageVersion) can read metadata with version <= max(X+1, Y)." and `val INSTANCE = MetadataVersion(2, 4, 0)`,
   `val INSTANCE_NEXT = INSTANCE.next()` in
   [`MetadataVersion.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.0/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt)
   (tag v2.4.0). Documented in words: "Preferably (but we can't guarantee it), the binary format is mostly forwards
   compatible with the next language release, but not later ones" ([Kotlin evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html)).
10. **The metadata version written follows the language version.** `this[LanguageVersion.KOTLIN_2_4] = MetadataVersion(2, 4, 0)`
    and `this[LanguageVersion.KOTLIN_2_5] = MetadataVersion.INSTANCE` in
    [`metadataHelpers.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/frontend.common/src/org/jetbrains/kotlin/util/metadataHelpers.kt)
    (tag v2.5.0, where `INSTANCE = MetadataVersion(2, 5, 0)` in `MetadataVersion.kt`); and "Starting from Kotlin 1.4, the
    metadata version is equal to the language version." in the [`JvmMetadataVersion` KDoc](https://github.com/JetBrains/kotlin/blob/v2.4.0/libraries/kotlinx-metadata/jvm/src/kotlin/metadata/jvm/JvmMetadataVersion.kt).
11. **Kotlin 2.5.0 deprecates language version 2.2.** "For example, Kotlin 2.5.0 supports language versions 2.2, 2.3, 2.4,
    and 2.5, but using language version 2.2 produces a deprecation warning." [Kotlin evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html).
12. **Gradle pins stdlib to its own version on a Kotlin script's classpath.** `version { strictly(version) }` with
    `because("Pinned to the embedded Kotlin")` in
    [`EmbeddedKotlinProvider.pinEmbeddedKotlinDependenciesOn`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl/src/main/kotlin/org/gradle/kotlin/dsl/support/EmbeddedKotlinProvider.kt),
    applied to `"classpath"` by `setupEmbeddedKotlinForBuildscript` in
    [`KotlinScriptEvaluator.kt`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/kotlin-dsl/src/main/kotlin/org/gradle/kotlin/dsl/provider/KotlinScriptEvaluator.kt)
    (tag v9.7.1); the user guide: "The primary compatibility concern lies between the external kotlin-gradle-plugin
    version and the kotlin-stdlib version shipped with Gradle. More broadly, this applies to any plugin that transitively
    depends on kotlin-stdlib and its version provided by Gradle." ([Kotlin DSL plugin](https://docs.gradle.org/9.7.1/userguide/kotlin_dsl.html)).
13. **`kotlin-dsl` compiles with `-Xsam-conversions=class` for the configuration cache.** "Sets up the implementation
    strategy for SAM (single abstract method) conversion to always generate anonymous classes, instead of using the
    invokedynamic JVM instruction. This is to provide a better support for configuration cache and incremental build."
    [Kotlin DSL plugin](https://docs.gradle.org/9.7.1/userguide/kotlin_dsl.html).
14. **Gradle's guidance on depending on another plugin.** "declaring that API dependency using the standard implementation
    configuration can cause serious classpath conflicts for the end user." ... "If you need to enforce a specific version
    (e.g., for internal Convention Plugins), the implementation approach may be acceptable, but this should be done with
    clear awareness of the potential user conflicts." ... "Using the compileOnly configuration will cause the standard
    plugin testing method, GradleRunner.withPluginClasspath(), to fail." [Binary plugins](https://docs.gradle.org/9.7.1/userguide/implementing_gradle_plugins_binary.html).
15. **Plugin composition and reacting to plugins.** "Then, MyPlugin applies MyBasePlugin, this is called plugin composition."
    and "Reacting to plugins is preferred over applying plugins if there is no good reason to assume that the consuming
    project has the expected setup." (same page).
16. **Configuration-cache hazard in Kotlin DSL scripts.** "In Kotlin DSL scripts, top-level val and var declarations are
    compiled as properties of the build script class. Referencing them inside a doLast {} lambda causes the lambda to
    capture the build script object, which is not serializable". [Configuration cache requirements](https://docs.gradle.org/9.7.1/userguide/configuration_cache_requirements.html).
17. **Isolated projects: prefer compatibility over guarding.** "As a plugin author, strongly prefer making the plugin
    compatible with Isolated Projects over guarding." [Isolated projects](https://docs.gradle.org/9.7.1/userguide/isolated_projects.html).
18. **The Kotlin Gradle plugin 2.5.0's stated Gradle range.** Table row "2.5.0 | 8.14-9.8.1" and "You can also use Gradle and
    AGP versions up to the latest releases, but if you do, keep in mind that you might encounter deprecation warnings or
    some new features might not work." [Kotlin Gradle plugin configuration](https://kotlinlang.org/docs/gradle-configure-project.html)
    (read 2026-12-06).
19. **Published `org.gradle.jvm.version` follows the build's target compatibility.** "Assuming that your JDK version is 17,
    your published library artifact will declare itself compatible with JDK 17+: org.gradle.jvm.version=17, which is wrong.
    In this case, you have to use Java 17 in your main project to add this library, even though the bytecode's version is
    1.8." [Kotlin Gradle plugin configuration](https://kotlinlang.org/docs/gradle-configure-project.html).
20. **A plugin classpath is resolved against the JVM running Gradle.** The thread reports "Could not resolve all artifacts
    for configuration ':classpath'." with "Incompatible because this component declares a component compatible with Java 11
    and the consumer needed a component compatible with Java 8." on a Gradle running Java 8; the explanation (the plugin
    depended on a Java 11 artifact) is the forum answerer's.
    [Gradle forum](https://discuss.gradle.org/t/incompatible-because-this-component-declares-a-component-compatible-with-java-11-and-the-consumer-needed-a-component-compatible-with-java-8/46245),
    one source.
21. **vanniktech 0.37.0's build.** `languageVersion.set(KotlinVersion.KOTLIN_2_2)` under the comment
    `// https://docs.gradle.org/current/userguide/compatibility.html#kotlin`, and `compileOnly(libs.kotlin.stdlib)`,
    in [`shared.gradle.kts`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/build-logic/src/main/kotlin/shared.gradle.kts);
    `compileOnly(libs.dokka)` and `compileOnly(libs.kotlin.plugin)` in
    [`plugin/build.gradle.kts`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/build.gradle.kts)
    (tag 0.37.0).
22. **Dokka's reasoning for a low language version.** "We must use Kotlin language/api version 1.4 (DEPRECATED) to support
    Gradle 7" in
    [`gradleKotlinCompatibility.kt`](https://github.com/Kotlin/dokka/blob/v2.3.0/build-logic/src/main/kotlin/dokkabuild/utils/gradleKotlinCompatibility.kt)
    (tag v2.3.0); "Gradle has constraints that force the transitive dependencies to match the embedded versions." in
    [`gradle.kt`](https://github.com/Kotlin/dokka/blob/v2.3.0/build-logic/src/main/kotlin/dokkabuild/utils/gradle.kt) (same tag).
23. **detekt's Gradle plugin is built at a low language version.** `freeCompilerArgs.addAll("-language-version", "1.8")`
    and `freeCompilerArgs.addAll("-api-version", "1.7")` in
    [`detekt-gradle-plugin/build.gradle.kts`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.6/detekt-gradle-plugin/build.gradle.kts)
    (tag v2.0.0-alpha.6).
24. **Hiero publishes precompiled scripts.** The module applies `` `kotlin-dsl` `` and declares `implementation(...)` on the
    plugin jars of Spotless, dependency-analysis, nmcp, GradleX and others in
    [`build.gradle.kts`](https://github.com/hiero-ledger/hiero-gradle-conventions/blob/v0.7.14/build.gradle.kts)
    (tag v0.7.14).
25. **Class-file facts about the carried plugins (F6)** were read with `javap -v` from the Maven Central jars at the
    versions in the table (local copies in `~/.gradle/caches/modules-2/files-2.1/`); the values are the `major version` and
    `mv=[...]` lines of the named classes. The Kotlin plugin's variant list is in `kotlin-gradle-plugin-2.5.0.module`.

## Gaps

- **Dokka and script sources.** I did not establish whether Dokka renders `.gradle.kts` scripts, or whether the generated
  adapter classes of a precompiled script appear in its output. The argument against scripts does not rest on it (ids,
  documentation of the Stable Core types and the ABI surface do), but "each plugin module publishes a Dokka javadoc jar"
  is cleaner with compiled classes, by inference.
- **ABI dumps of a script plugin's generated classes** (pitfall 6): inferred from how the classes are generated; not
  tested.
- **Public `inline` functions across language versions** (pitfall 9): stated as a precaution from general Kotlin
  knowledge; no source was read.
- **Whether Gradle 9.9.x and later actually runs the Kotlin Gradle plugin 2.5.0 cleanly** is outside the sources read: both
  documents name it outside the tested/fully supported range; the framework's own test on 9.8.0 or 9.9.2 would settle it.
- **Whether `internal` plugin classes** (to keep implementation classes out of the ABI) instantiate cleanly through
  Gradle's reflection was not tested.
- **The two Kotlin versions in one build** (pitfall 8) assumes the plugin modules and the markers module share one Gradle
  build; the repository layout was not given.
- **Marker artifacts versus plugin jars** as the form of the `implementation` dependency: both work (KotlinBottools uses
  markers, vanniktech and Hiero use jars); no behavioural difference was found, and I did not test either with the
  framework's own accessors.
- **Plugin Portal compatibility metadata** (`gradlePlugin.plugins.compatibility.features.configurationCache`, used by
  Dokka) is a Plugin Portal feature; it is not applicable to a Maven-Central-only publication and I did not check any
  Maven Central equivalent.
- The Gradle forum thread in claim 20 is one source; the Kotlin guide's `org.gradle.jvm.version` statement (claim 19)
  supports it for the publishing side only.
