# detekt: the release, and the baseline beside a library's own configuration

Currency date of the findings: 2026-12-06 (releases, Maven Central metadata, tags, source and open issues read that day).
Findings carried over from an earlier reading against 2.0.0-alpha.6 say so and keep their reading date.

## 1. Question

Which detekt release should the base plugin carry with the Kotlin Gradle plugin 2.5.0, and how should it give detekt the framework's
baseline configuration (detekt's default rule set with `SuspendFunSwallowedCancellation` active) together with a library's own
`config/detekt/detekt.yml`?

An answer has to meet these requirements, stated as facts about the work:

- The baseline is detekt's default rule set (`buildUponDefaultConfig = true`) with `SuspendFunSwallowedCancellation` active.
- A library's `config/detekt/detekt.yml`, when present, is layered on top and its values win; a library without the file builds.
- Type-resolving analysis of every Kotlin compilation runs on `check`.
- The mechanism is configuration-cache safe, and the plugins carry detekt as their own dependency.
- The framework is Stable Core from 1.0.0 and a new finding fails a library's build, so what a detekt upgrade means for a library
  pinned to a framework version has to be known.
- The base plugin holds the conventions that do not depend on the Kotlin target, and a multiplatform library plugin will later sit
  on it.

## 2. Bottom line

- **Carry `dev.detekt` 2.0.0-alpha.7 (published 2026-11-29), pinned exactly; reject 1.23.x; alpha.6 gains nothing over alpha.7.** No stable 2.0.0
  exists and the project states no date. 1.23.8 (February 2025, the last 1.x, "no updates planned") embeds Kotlin 2.0.21 and cannot read
  Kotlin 2.5 class metadata: `kotlin-stdlib` 2.5.0 carries `mv=[2,5,0]`, a 2.0.x reader stops at 2.1.0. alpha.7 and alpha.6 embed the same
  Kotlin 2.4.10 analysis engine and the same rule implementation; alpha.7 is the line that moves on.
- **detekt still analyses Kotlin 2.5 with a Kotlin 2.4.10 engine, one minor behind, until its Kotlin 2.5.0 migration lands.** Kotlin 2.5.0 was
  released 2026-12-02; detekt's migration (#9888) is an open draft with merge conflicts, and its tracking issue lists a ktlint release as an unmet prerequisite. The stdlib
  2.5.0 classes are inside a 2.4.10 reader's window (not pre-release, not strict-semantics), and one public Kotlin 2.5.0 plus alpha.7 build
  (JVM compilations of a multiplatform module) runs the type-resolving tasks green with no "compiler errors" line. That the rule detects
  on 2.5.0 classes is not shown by any run; the framework's own seeded-violation test has to show it.
- **Mechanism: option (a), with a task in the middle.** Ship the baseline as a YAML resource in the `build-base` jar; a small cacheable task in
  each project writes it to a build file; the base plugin sets `detekt.buildUponDefaultConfig = true` and
  `detekt.config.setFrom(baselineFile, libraryFile)` with the baseline first and the library's file, if it exists, last. detekt merges the
  files per key and the later file wins, with detekt's defaults beneath all of them. Option (c) does not exist: detekt's Gradle DSL has no
  rule-activation member (`allRules` activates every rule, which is not the requirement).
- **A materialising task is required, not a convenience.** A file written while the plugin applies is not rewritten when the configuration cache
  is reused, so a `clean` followed by a cache hit leaves detekt pointing at a missing file ("Configuration does not exist") that nothing recreates.
  A task with a declared output is regenerated and carries the dependency into every `detekt*` task through the `config` file collection.
- **The library's file must be added only when it exists** (detekt's CLI fails on a missing path). The existence check at configuration time is tracked
  by Gradle as a configuration input, so adding or removing the file invalidates the cache correctly.
- **A detekt upgrade is a behaviour change for every library, in three ways, and the framework's versioning has to treat it as one.** (1) The default
  rule set moves: between alpha.6 and alpha.7 the default config grew from 227 to 237 rule entries and from 119 to 129 active ones, and the
  release notes list ten rules newly active by default. (2) A library's own `detekt.yml` can stop being valid: alpha.7 moved 33 rules
  into a new `standard-library` rule set, and detekt's config validation (on by default) fails the run with an error for a key that no longer exists
  where the file puts it. (3) The framework's own baseline file is coupled to the detekt release. Levers a library keeps: its own file (wins over
  the baseline), and a findings baseline `detekt-baseline.xml` in the module directory (picked up automatically).
- **Type resolution on `check` stays a per-compilation wiring that the framework writes.** detekt joins only the plain, classpath-less `detekt` task
  to `check`. The type-resolving task is `detekt<Compilation>` on a Kotlin/JVM module and `detekt<Compilation><Target>` on a multiplatform module, and
  detekt creates the latter only for `jvm` and `androidJvm` targets. A multiplatform library therefore gets type-resolved analysis for its JVM and
  Android compilations only; JavaScript and native compilations get the plain, source-set tasks.

## 3. Findings

### F1. alpha.7 is the newest release; alpha.6 and alpha.7 share the analysis engine (Established: Maven Central metadata, release notes, tag; read 2026-12-06)

- Maven Central lists `2.0.0-alpha.0` to `2.0.0-alpha.7` for `dev.detekt:detekt-gradle-plugin` and for the marker `dev.detekt:dev.detekt.gradle.plugin`, `<release>2.0.0-alpha.7</release>`,
  `<lastUpdated>20261129224814</lastUpdated>`
  ([detekt-gradle-plugin metadata](https://repo1.maven.org/maven2/dev/detekt/detekt-gradle-plugin/maven-metadata.xml),
  [marker metadata](https://repo1.maven.org/maven2/dev/detekt/dev.detekt.gradle.plugin/maven-metadata.xml)). The last 1.x release is 1.23.8, `<lastUpdated>20250221121838</lastUpdated>`
  ([metadata](https://repo1.maven.org/maven2/io/gitlab/arturbosch/detekt/detekt-gradle-plugin/maven-metadata.xml)).
- The release is dated 2026-11-29: "It's built against Kotlin 2.4.10 (Kotlin Gradle Plugin 2.4.21), Gradle 9.9.3, AGP 9.5.3 and is tested against JDK 25"
  ([v2.0.0-alpha.7](https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7)). At that tag `kotlin-analysisApi = "2.4.10"` and
  `kotlin-compiler` is on `version.ref = "kotlin-analysisApi"`
  ([`gradle/libs.versions.toml`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/gradle/libs.versions.toml)); the published `detekt-cli` POM pins `org.jetbrains.kotlin:kotlin-compiler:2.4.10` at runtime scope
  ([POM](https://repo1.maven.org/maven2/dev/detekt/detekt-cli/2.0.0-alpha.7/detekt-cli-2.0.0-alpha.7.pom)), and the Analysis API arrives as detekt's own Central artifact `dev.detekt:detekt-kotlin-analysis-api`, so a library needs
  only `mavenCentral()` to run detekt.
- Changes from alpha.6 that matter here (release notes): the Gradle plugin targets JVM 17 and detekt needs Java 17 or newer to run (the module metadata of the plugin carries `org.gradle.jvm.version: 17`);
  the minimum Gradle is 8.14 (the plugin is compiled against the Gradle public API 8.14.3); ten rules became active by default; `NoUnusedImports` became inactive; the `standard-library` rule set was added
  and rules moved into it; YAML types are stricter (`active: "true"` no longer parses); the task property `classpath` was renamed `libraries`; the `complexity` and `statistics` reports moved to separate plugins.
  `SuspendFunSwallowedCancellation`'s source changed only by an unrelated API-import refactor since June 2026 (commit list for the file: [#9739](https://github.com/detekt/detekt/pull/9739) and the Kotlin 2.4.0 update), so alpha.6 and
  alpha.7 detect the same things.
- 1.23.8 embeds Kotlin 2.0.21 (detekt's [compatibility table](https://detekt.dev/docs/introduction/compatibility)); its maintainer closes the Kotlin 2.3 metadata report with "there are unfortunately no updates planned for the 1.x line"
  ([#8865](https://github.com/detekt/detekt/issues/8865), 2025-11-21).

### F2. Kotlin 2.5.0 is out; detekt's engine is one minor behind and its migration is open (Established: GitHub state read 2026-12-06)

- Kotlin 2.5.0 was published 2026-12-02 ([release](https://github.com/JetBrains/kotlin/releases/tag/v2.5.0); Maven Central lists `2.5.0` as `<release>` of `kotlin-gradle-plugin`, `<lastUpdated>20261202085914</lastUpdated>`
  ([metadata](https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-gradle-plugin/maven-metadata.xml))).
- detekt's tracking issue [#9786 "Update to Kotlin 2.5.0"](https://github.com/detekt/detekt/issues/9786) is open (a comment of 2026-12-02 notes the release). The change,
  [#9888](https://github.com/detekt/detekt/pull/9888), is a draft, last updated 2026-11-26, with `mergeable_state: dirty`; its description says "there are a lot of changes in Analysis API in 2.5.0 including the new packages"
  and is "Tagged "breaking change" as dependencies used by third party extensions & rule sets will need to be reviewed and possibly updated". The tracking issue's checklist still has one unticked prerequisite, "A new ktlint release including" a Kotlin 2.5.0 update; ktlint's newest release is a 2.0.0 alpha ([releases](https://github.com/ktlint/ktlint/releases)), and detekt's own ktlint 2 proof of concept [#9708](https://github.com/detekt/detekt/pull/9708) is an open draft.
  detekt's own build moved to the Kotlin Gradle plugin 2.5.0 on 2026-12-03 ([#9944](https://github.com/detekt/detekt/pull/9944)), which is unrelated to the engine.
- No detekt release or date is stated for the Kotlin 2.5 engine; milestone `2.0.0` has no due date and 29 open issues against 1318 closed
  ([milestone 42](https://github.com/detekt/detekt/milestone/42), API read 2026-12-06). Its open items include several that change the Gradle DSL a library could touch, for example
  [#9344](https://github.com/detekt/detekt/issues/9344) "Remove baseline property from detekt extension in DGP", [#5947](https://github.com/detekt/detekt/issues/5947) "create type resolution and non-type-resolution variants of Detekt tasks"
  and [#5367](https://github.com/detekt/detekt/issues/5367) "Simplify enabling type resolution". The changelog states: "Detekt 2.0.0 is still in alpha. While it's stable enough to use in your projects, you can expect further breaking changes before we reach a stable release"
  ([changelog at the alpha.7 tag](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/src/pages/changelog-2.0.0.mdx)).
- Consequence: the next detekt release most likely to matter is the one on the Kotlin 2.5 engine, and it is tagged as a breaking change for third-party rule sets; the framework uses only built-in rule sets.

### F3. A 2.4.10 engine can read Kotlin 2.5.0 stdlib metadata (Established for the mechanism; measured on the jar; the end-to-end effect on the rule is inference)

- Measured 2026-12-06 on `kotlin-stdlib-2.5.0.jar` from Maven Central: `kotlin/ResultKt.class` (which holds `runCatching`) and `kotlin/Unit.class` carry `kotlin.Metadata(mv=[2,5,0] ... xi=48)`.
  `xi=48` is bits 4 and 5, `METADATA_JVM_IR_FLAG` and `METADATA_JVM_IR_STABLE_ABI_FLAG`; bit 1 (`METADATA_PRE_RELEASE_FLAG`) and bit 3 (`METADATA_STRICT_VERSION_SEMANTICS_FLAG`) are clear
  ([`JvmAnnotationNames.java` at v2.4.10](https://github.com/JetBrains/kotlin/blob/v2.4.10/core/compiler.common.jvm/src/org/jetbrains/kotlin/load/java/JvmAnnotationNames.java)).
- Kotlin 2.4.10 reads metadata up to `max(own + 1, language version)`: `MetadataVersion.INSTANCE = MetadataVersion(2, 4, 0)`, and the comment "can read metadata with version <= max(X+1, Y)"
  ([`MetadataVersion.kt` at v2.4.10](https://github.com/JetBrains/kotlin/blob/v2.4.10/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt)). 2.5.0 is the top of that window, so the stdlib and a library's own 2.5 classes are readable and not refused as pre-release.
  This closes the gap the earlier reading left open (it measured only 2.2.21 and worked from the 2.5.0-RC tag).
- A Kotlin 1.23.8 engine reads at most 2.1.0 (Kotlin 2.0.21's `INSTANCE_NEXT`), two minors short of `mv=[2,5,0]`; the failure mode it documents (false positives, rules blind) is in [#8865](https://github.com/detekt/detekt/issues/8865) for 2.3.0 metadata.
- The embedded compiler treats language version 2.5 as experimental and accepts it (warning only, discarded unless `debug`); this and the rule that a 2.5-only language feature is invisible to a 2.4.10 engine are as in the earlier reading (alpha.6, 2026-11-22),
  and nothing in alpha.7's changelog changes them.
- The Kotlin Gradle plugin API that detekt's plugin calls is present in 2.5.0: `KotlinJvmExtension.getTarget`, `KotlinCompilation.getCompileTaskProvider` and `getAllKotlinSourceSets`, `BaseKotlinCompile.getFriendPaths` and `getMultiPlatformEnabled`, `KotlinCompileTool.getLibraries`
  ([`kotlin-gradle-plugin-api.api` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/api/kotlin-gradle-plugin-api.api)); detekt compiles against `kotlin-gradle-plugin-api` 2.1.0 as compile-only
  ([`libs.versions.toml`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/gradle/libs.versions.toml)). That is a signature comparison, not a run.

### F4. How detekt merges several configuration files (Established: source at v2.0.0-alpha.7, plus a maintainer's answer)

- The Gradle plugin passes every file of the `config` collection to the CLI as one `--config` value joined with the platform path separator, in the collection's order, and passes nothing when the collection is empty
  ([`ConfigArgument` in `CliArgument.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/invoke/CliArgument.kt)).
- The core loads the files in that order and folds them with `.reduce { composite, config -> CompositeConfig(config, composite) }`, so each later file is the "look first" side. `CompositeConfig.valueOrNull` is `lookFirst.valueOrNull(key, type) ?: lookSecond.valueOrNull(key, type)`:
  the merge is per key, the later file wins, an `active: false` is a value and wins, and a list is replaced as a whole, not merged
  ([`ProcessingSpecSettingsBridge.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/tooling/ProcessingSpecSettingsBridge.kt),
  [`CompositeConfig.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/config/CompositeConfig.kt)).
- detekt's default configuration is the lowest layer, added only when the flag is set: `if (configSpec.useDefaultConfig || config === Config.empty) { declaredConfig = CompositeConfig(declaredConfig, getDefaultConfiguration()) }`. The CLI's `--build-upon-default-config` sets `useDefaultConfig`
  ([`Spec.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-cli/src/main/kotlin/dev/detekt/cli/Spec.kt)); the documentation says "When using a custom config file, the default values are ignored unless you also set the `--build-upon-default-config` flag"
  ([configurations.mdx](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/docs/introduction/configurations.mdx)). Resulting order, lowest to highest: detekt's defaults, then each file in the order given.
- A maintainer's answer on sharing configuration: "You can set a list of configuration files. If the first one is your default configuration you will get the desired behavior." and, on a configuration read from a URL or a plugin jar,
  "we don't plan to support it. You can create your own gradle task to get the configuration file from anywhere and then feed it to the gradle task as a path" ([detekt discussion #4997](https://github.com/detekt/detekt/discussions/4997), 2022, 1.x; the merge code above is the 2.x confirmation).
- A missing path is an error, not a skip: `require(path.exists()) { "Configuration does not exist: $path" }`
  ([`ProcessingSpecSettingsBridge.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/tooling/ProcessingSpecSettingsBridge.kt)). The baseline therefore cannot be listed when absent, and the library's file must be listed only when it exists.

### F5. How the Gradle plugin reads `config`, and why a resource-backed file needs a task (Established: source; Gradle documentation)

- `DetektExtension.config` and `Detekt.config` are both `ConfigurableFileCollection`; the task's is `@get:InputFiles @get:Optional @get:PathSensitive(PathSensitivity.NONE)`, so detekt tracks the files' content, wherever they are
  ([`Detekt.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/Detekt.kt),
  [`DetektExtension.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/extensions/DetektExtension.kt)). Each task's `config` takes its convention from the extension's (`it.config.convention(provider { extension.config })` in `SharedTasks.kt`).
- When the plugin is applied it does `if (defaultConfigFile.exists()) { extension.config.setFrom(project.files(defaultConfigFile)) }` for `config/detekt/detekt.yml` under the root project directory
  ([`DetektBasePlugin.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/plugin/DetektBasePlugin.kt)): the library's file is already the only element when a library has one. A later `setFrom` replaces it, and `from` appends to it.
- `buildUponDefaultConfig` is `Property<Boolean>`, convention `false`. The Gradle plugin has no property for the CLI's `--config-resource` (a search of the plugin's sources finds none), so a resource in a jar cannot be handed to detekt by the Gradle plugin.
- The extension has no rule-level member: its settings are `toolVersion`, `ignoreFailures`, `failOnSeverity`, `reportsDir`, `source`, `baseline`, `basePath`, `config`, `debug`, `parallel`, `allRules`, `buildUponDefaultConfig`, `disableDefaultRuleSets`, `autoCorrect`, the Android ignore lists and `dependencies`.
  `allRules` activates every rule, which is not the baseline; option (c) does not exist.
- Gradle returns a file collection's files in the order they were added: `AbstractFileCollection.getFiles()` builds a `LinkedHashSet`
  ([source at v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/file-collections/src/main/java/org/gradle/api/internal/file/AbstractFileCollection.java)). The javadoc promises a `Set`, not an order, so the order is an implementation behaviour that detekt's own code also relies on
  (`extension.config.lastOrNull()` in its config-generation task); the framework's tests should assert the override.
- The configuration cache: "Plugins and build scripts should not read files directly using the Java, Groovy or Kotlin APIs at configuration time", and Gradle tracks file-system checks: "Gradle now tracks file system interactions, including checks such as File.exists() or File.isFile(), as configuration inputs"
  ([requirements](https://docs.gradle.org/9.7.1/userguide/configuration_cache_requirements.html), [enabling](https://docs.gradle.org/9.7.1/userguide/configuration_cache_enabling.html), Gradle 9.7.1). So an `exists()` check on the library's file is a correct, tracked configuration input;
  a file *written* at configuration time is not an output of anything and is not recreated when the cache entry is reused.
- `TextResource.asFile()` is "Otherwise, a temporary file will be created and returned." with no stated location or lifetime
  ([javadoc](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/resources/TextResource.html)), so a `resources.text.fromString(...)` baseline is the same configuration-time materialisation with an unspecified file; it is not preferred over a task.
- detekt's plugin declares configuration-cache compatibility ("Declare DGP compatibility with Gradle's configuration cache - #9311", alpha.4) and tests store and reuse for `detekt`, `detektBaseline` and `detektGenerateConfig`
  ([`ConfigurationCacheSpec.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/functionalTest/kotlin/dev/detekt/gradle/ConfigurationCacheSpec.kt)). It uses `project.isolated.rootProject.projectDirectory` for the root directory, which is the isolated-projects form; the one open isolated-projects item is report merging
  ([#9643](https://github.com/detekt/detekt/issues/9643)), which the framework does not use.

### F6. Type resolution on `check`, per compilation, on Kotlin/JVM and on multiplatform (Established: source and documentation at alpha.7)

- The only task joined to `check` is the plain one: `tasks.matching { it.name == LifecycleBasePlugin.CHECK_TASK_NAME }.configureEach { it.dependsOn(detektTaskProvider) }` in `DetektPlain.kt`, with no classpath, so type-resolved rules do not run:
  "If you're running detekt **without** type resolution, all the rules that require type resolution **will not run**" ([type-resolution.mdx](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/docs/gettingstarted/type-resolution.mdx)).
  `SuspendFunSwallowedCancellation` is `Requires Type Resolution: Yes`, inactive by default, under `coroutines:` in the default config ([default-detekt-config.yml](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/resources/default-detekt-config.yml)).
- Kotlin/JVM: `DetektJvmCompilations.registerTasks` iterates `KotlinJvmExtension.target.compilations`; the task is `detekt` plus the capitalised compilation name (`detektMain`, `detektTest`, `detekt<TestSet>`).
- Multiplatform: `DetektKmpJvmCompilations` registers tasks only for targets whose `platformType in setOf(jvm, androidJvm)`, named `detekt<Compilation><Target>`; the documentation says "`detekt<Compilation><Target>` - Runs detekt with type resolution on a given compilation of a JVM or Android target (e.g. `detektMainJvm`, `detektTestJvm`, `detektMainAndroid`)"
  and lists the per-source-set `detekt<SourceSet>SourceSet` tasks as running "WITHOUT type resolution" (`detekt-gradle-plugin` sources and [type-resolution.mdx](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/docs/gettingstarted/type-resolution.mdx)).
  Common sources are type-resolved through the JVM compilation that includes them; JavaScript and native compilations are not type-resolved by detekt's Gradle plugin.
- The tasks are registered when the Kotlin plugin is applied (`plugins.withId("org.jetbrains.kotlin.jvm")` and `"org.jetbrains.kotlin.multiplatform"`), so a base plugin that applies detekt before the Kotlin plugin is fine as long as the `check` wiring is also done lazily on the compilations.
- A module with no source skips its detekt tasks (`@SkipWhenEmpty`, `NO-SOURCE`), as read earlier against alpha.6.

### F7. Config validation makes a detekt upgrade able to break a library's own file (Established: source and release notes at alpha.7)

- `config.validation` is `true` in the default config. A key in a layered file that is not in the default config is an error: `Notification("Property '$prop' is misspelled or does not exist. ...", Level.Error)`, and the run fails with `throw InvalidConfig("$title$NL$problems")`
  ([`InvalidPropertiesConfigValidator.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/config/validation/InvalidPropertiesConfigValidator.kt),
  [`ConfigValidation.kt`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/config/validation/ConfigValidation.kt)). The composite validates both sides, so a bad key in the library's file and a bad key in the framework's baseline are both fatal.
- alpha.7 moved rules between rule sets and ships an empty `deprecation.properties`, so a moved rule is not reported as deprecated: "A new `standard-library` rule set groups the rules about the Kotlin standard library. Those rules moved from their previous rule sets, so their configuration now goes under `standard-library:`"
  ([release notes](https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7)). A library file with `style: UseRequire: ...` is valid under alpha.6 and invalid under alpha.7.
- Measured by diffing the default configs at the tags (2026-12-06): alpha.6 has 227 rule entries, 119 `active: true`; alpha.7 has 237 and 129. By rule path, 27 paths are active in alpha.7 that were not active at that path in alpha.6 (most are moved rules; the notes name ten that are newly on by default:
  `ErrorUsageWithThrowable`, `ObjectExtendsThrowable`, `CharArrayToStringCall`, `MissingSuperCall`, `ExplicitCollectionElementAccessMethod`, `RedundantConstructorKeyword`, `StringShouldBeRawString`, `UnnecessaryBracesAroundTrailingLambda`, `UnusedImport`, `UseEmptyCounterpart`).
  Between 1.23.8 and 2.x the plugin id, rule names, config keys and baseline format changed as well.
- Severity: "By default, all findings have a severity of `error`" and "_detekt_ will fail your build if there is at least one issue with a severity of error" ([configurations.mdx](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/docs/introduction/configurations.mdx)); a new finding on an upgrade fails `check`.
- The ways a library absorbs an upgrade without waiting for a framework change: its own `config/detekt/detekt.yml` (wins over the baseline, can deactivate a rule), and `detekt-baseline.xml` in the module directory, or `detekt-baseline-<compilation>.xml` per compilation, which detekt picks up by itself
  (`baseline.convention(project.layout.projectDirectory.file("detekt-baseline.xml"))` and `existingVariantOrBaseFile` in the plugin). Both are detekt's, not the framework's, and #9344 proposes to change how the baseline path is wired.

### F8. Open problems that touch this use (Established: issue states read 2026-12-06)

- [#9793](https://github.com/detekt/detekt/issues/9793) (open): a rebuilt project-dependency jar is read stale when the Gradle daemon is reused; fix [#9794](https://github.com/detekt/detekt/pull/9794) open. Local multi-module runs in a warm daemon can report false findings; a clean CI run is unaffected.
- [#9121](https://github.com/detekt/detekt/issues/9121) (open): random compiler failures with `parallel = true`; the default is `false`.
- [#9937](https://github.com/detekt/detekt/issues/9937) (open, 2026-12-01): alpha.7 stopped making `detekt<Variant>` depend on the compile task under AGP built-in Kotlin with KSP; the fix [#9938](https://github.com/detekt/detekt/pull/9938) is open and a maintainer plans an alpha.8. It is Android-specific
  (`compilation.output.classesDirs` does not carry the dependency there); the Kotlin/JVM compilation path is the one the earlier reading found ordering the compile task first, which a dry-run assertion should confirm on alpha.7.
- [#9362](https://github.com/detekt/detekt/issues/9362) (open): the `ArrayPrimitive` rule can throw when the analysis has unresolved types; a maintainer's position is that "the root cause is not having the correct classpath". The related workaround was reverted in alpha.7 ([#9847](https://github.com/detekt/detekt/pull/9847)).
- No open issue found reports `detektMain` failing on Kotlin 2.5.0 on a plain Kotlin/JVM module; the closed Android deprecation report for Gradle 9.7 ([#9742](https://github.com/detekt/detekt/issues/9742)) does not apply, and `Configuration.setVisible` is gated by Gradle version ([#9577](https://github.com/detekt/detekt/pull/9577)) for Gradle 9.8 and later.

## 4. How comparable projects do it

| Project (state read) | detekt | `check` wiring | Configuration |
|---|---|---|---|
| `eygraber/uri-kmp` (PR run [47620195275](https://github.com/eygraber/uri-kmp/actions/runs/47620195275), 2026-12-06, success) | 2.0.0-alpha.7, Kotlin 2.5.0 (`gradle/libs.versions.toml` at the run's commit) | CI runs the plain and per-source-set tasks and `detektMainJvm`, `detektTestJvm`, `detektMainAndroid`; log has no "compiler errors" line | not read |
| `mpe85/grampa` (JVM, run 47207716674, 2026-12-03) | 2.0.0-alpha.7, Kotlin 2.5.0 | plain `detekt` only (no type resolution) | not read |
| `kpavlov/kt-schema`, `modelcontextprotocol/kotlin-sdk`, `ReactiveCircus/cache4k`, `respawn-llc/FlowMVI` (read 2026-11-18 to 2026-11-22) | 2.0.0-alpha.6, Kotlin 2.2.21 to 2.5.0-RC | plain `detekt` made to depend on `detektMainJvm` and `detektTestJvm`, or `detektAll`; as in the earlier reading | root `detekt.yml` with `buildUponDefaultConfig = true` (kt-schema, cache4k, FlowMVI); a full copy of the defaults without it (kotlin-sdk, which leaves the rule inactive) |
| KotlinBottools `build-logic` (this organization) | `implementation("dev.detekt:dev.detekt.gradle.plugin:2.0.0-alpha.6")`, `id("dev.detekt")` | `kotlin.target.compilations.configureEach { tasks.named("check") { dependsOn("detekt" + name.replaceFirstChar(Char::uppercaseChar)) } }` | `buildUponDefaultConfig = true`; `config.setFrom(isolated.rootProject.projectDirectory.file("config/detekt/detekt.yml"))`, unconditional, so the file is required |
| `jadarma` convention plugin ([blog](https://jadarma.github.io/blog/posts/2025/04/convenient-detekt-conventions)) | not stated | n/a | does not ship a config: `buildUponDefaultConfig = true` and `config.from(files("$rootDir/gradle/detekt/detekt.yml", "$rootDir/gradle/detekt/config/${project.name}.yml"))`, a common file then a module file, in the repository |

- WebTools, MyGameTools and GeneralTools apply no detekt (their build files, version catalogs and workflows hold none, read 2026-12-06), so KotlinBottools is the only organization precedent. Its integration test
  `DetektSuspendFunSwallowedCancellationIntegrationTest` already covers the seeded violation, the cross-module case, the compliant shape, the debug-output "no compiler errors" assertion and a rule-off file; the framework's tests start from it and add the cases F4 to F6 raise.
- Distribution of a shared baseline by a published plugin has no detekt-endorsed form: the maintainers' answer is a task that produces the file, and the common community pattern (a search result summarising a Medium article, not opened) is to ship the YAML in the plugin's resources and write it under `build/`.

## 5. Pitfalls and regrets

- **Writing the baseline at plugin application.** It works on a cold run and breaks on a configuration-cache hit after `clean`: the apply code does not run, the file is gone, and detekt fails with "Configuration does not exist". A task with a declared output is the fix, and a test must `clean` and reuse the cache entry.
- **Listing a file that may not exist.** `config.setFrom(file)` for the library's `detekt.yml` fails every library without one (KotlinBottools' own test asserts exactly that failure today). Filter by `exists()` at configuration time.
- **Putting the baseline after the library's file.** The later file wins, so a baseline listed last would override the library's switch-off. The order is baseline, then library, and only a test that switches the rule off in the library's file proves it.
- **Copying the whole default config as the baseline.** With `buildUponDefaultConfig` off a file replaces the defaults, and a full copy pins the rule inactive (kotlin-sdk) and goes stale at the next release. The baseline is the single override.
- **The baseline's rule path is tied to the release.** If a release moved `SuspendFunSwallowedCancellation` out of `coroutines:`, the baseline would be invalid for every library at once; the seeded-violation test is what catches that at the bump.
- **A green `check` with the rule never run.** The plain task is the only one on `check`; a missing per-compilation wiring is silent. A multiplatform plugin must write its own wiring (`detekt<Compilation><Target>`); a JavaScript or native compilation cannot be type-resolved at all.
- **Quoting detekt's task names as the framework's own.** `detektMain` and `detekt<Compilation>` are detekt's and are in motion in the 2.0 milestone; the guarantee a Stable Core framework can give is "`check` runs type-resolving analysis of each compilation", not the names.
- **Aligning Kotlin onto detekt's configuration.** `detekt-cli` pins `kotlin-compiler:2.4.10`; a version-alignment rule that forces the Kotlin 2.5 line onto the `detekt` configuration replaces the engine and the CLI aborts. Exclude that configuration (documented in gradle.mdx, "Gradle runtime dependencies").
- **Experimental compiler flags.** They mark class output as pre-release, which a release engine refuses ([#8639](https://github.com/detekt/detekt/issues/8639), earlier reading); keep experimental flags out of the library's compile.
- **Reading the "compiler errors" line as noise.** It is the only signal that the engine could not read something; with Kotlin 2.5 sources under a 2.4.10 engine a 2.5-only language feature is such a case. The tests should look for it.

## 6. Recommendation for this repository

Carry **`dev.detekt` 2.0.0-alpha.7**, stated once in the catalog and as an exact dependency of `build-base` (`dev.detekt:detekt-gradle-plugin:2.0.0-alpha.7`, which is on Central along with the marker; KotlinBottools uses the marker coordinates), and apply it from the base plugin.
No stable release can read a Kotlin 2.5 classpath, alpha.6 is the same engine and rule one release behind, and detekt adds nothing to a published artifact; an alpha costs only `check`. Plan the next bump for the first release built on the Kotlin 2.5 analysis engine
(#9888), taken as a deliberate framework release with the seeded-violation test.

Baseline mechanism, shaped as follows (illustrative; not run):

```kotlin
// build-base resource, e.g. META-INF/spartanlabs/detekt-baseline.yml (the single override):
//   coroutines:
//     SuspendFunSwallowedCancellation:
//       active: true

// in the base plugin
val baseline = tasks.register<WriteDetektBaseline>("...") {   // @CacheableTask: @Input content, @OutputFile in build/
    content.set(DetektBaseline.text)                           // read from the plugin's own jar
    output.set(layout.buildDirectory.file("detekt/baseline.yml"))
}
val libraryFile = isolated.rootProject.projectDirectory.file("config/detekt/detekt.yml").asFile
detekt.buildUponDefaultConfig.set(true)
detekt.config.setFrom(baseline.flatMap { it.output })          // baseline first
if (libraryFile.exists()) detekt.config.from(libraryFile)      // library last: its values win
```

and, for the `check` wiring, react to the Kotlin plugins by id (as detekt does) and use the common Kotlin Gradle plugin API, so the base plugin names no target: for each compilation of a JVM target, `check` depends on `detekt<Compilation>` on Kotlin/JVM and `detekt<Compilation><Target>`
(for `jvm` and `androidJvm` targets) on multiplatform. The later multiplatform library plugin then needs no change to the base. Options (a) and (b) are the same mechanism: a task writes the file. The difference is only where the text lives, and a four-line YAML resource can be read, tested and copied as a file, where a string constant in code cannot. Option (c) is not available, and a `TextResource` or a write at plugin application is rejected for the cache reason in F5.

Versioning, in the terms the evidence supports: the detekt release is part of what a framework version means for a library's `check`. A bump can add findings, can invalidate a library's own `detekt.yml` (config validation is fatal), and is paired with a baseline file that must change with it. A library
pinned to a framework version sees none of it until it moves the pin, and has its own file and `detekt-baseline.xml` to absorb it. The framework should say so in its documentation, keep the guarantee to "`check` type-resolves each compilation with the framework's baseline", keep detekt's types and task names out of its settings,
and decide, once, how a detekt or Kotlin bump is classified under R-25 (it is a behaviour change a consumer sees). The framework needs the same classification for a Kotlin bump, since detekt supports only "the latest stable versions and related RC versions" and tracks Kotlin with a lag.

The framework's integration tests need, beyond KotlinBottools' existing cases: a library with no `config/detekt/detekt.yml` builds and the rule still fires; a library file that switches the rule off wins; a library file that sets another key keeps the baseline's override; `clean` then a configuration-cache hit still has the baseline file;
`--dry-run` shows the compile task before `detekt<Compilation>`; the debug output holds no "compiler errors found during analysis" line; and the cross-module seeded violation on Kotlin 2.5.0 classes.

## 7. Load-bearing claims

1. **alpha.7 is the newest release, built on the Kotlin 2.4.10 engine, published 2026-11-29.** "This is an alpha release of Detekt 2.0.0. It's built against Kotlin 2.4.10 (Kotlin Gradle Plugin 2.4.21), Gradle 9.9.3, AGP 9.5.3 and is tested against JDK 25." <https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7> (2026-11-29); `<release>2.0.0-alpha.7</release>` in <https://repo1.maven.org/maven2/dev/detekt/detekt-gradle-plugin/maven-metadata.xml>.
2. **The engine pin at the tag.** `kotlin-analysisApi = "2.4.10"` and `kotlin-compiler = { module = "org.jetbrains.kotlin:kotlin-compiler", version.ref = "kotlin-analysisApi" }` in <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/gradle/libs.versions.toml>; `detekt-cli` POM: `<artifactId>kotlin-compiler</artifactId>` ... `<version>2.4.10</version>` at <https://repo1.maven.org/maven2/dev/detekt/detekt-cli/2.0.0-alpha.7/detekt-cli-2.0.0-alpha.7.pom>.
3. **Kotlin 2.5.0 is released; detekt's migration is open.** Release `v2.5.0` published 2026-12-02 <https://github.com/JetBrains/kotlin/releases/tag/v2.5.0>; detekt PR title "Update to Kotlin 2.5.0 and migrate to official Analysis API dependencies", state open, draft, `mergeable: CONFLICTING`, "Tagged "breaking change" as dependencies used by third party extensions & rule sets will need to be reviewed and possibly updated." <https://github.com/detekt/detekt/pull/9888> (read 2026-12-06); issue <https://github.com/detekt/detekt/issues/9786> open: "Blocked on:" `* [ ] A new ktlint release including` a ktlint commit for Kotlin 2.5.0.
4. **No stable 2.0.0, further breaking changes expected.** "Detekt 2.0.0 is still in alpha. While it's stable enough to use in your projects, you can expect further breaking changes before we reach a stable release." <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/src/pages/changelog-2.0.0.mdx>. Milestone 42 "2.0.0": 29 open, 1318 closed, no due date <https://github.com/detekt/detekt/milestone/42> (API read 2026-12-06).
5. **1.23.8 is the last 1.x, built on Kotlin 2.0.21, with no updates planned.** Table row "`1.23.8` | `8.12.1` | `2.0.21`" <https://detekt.dev/docs/introduction/compatibility>; maintainer: "there are unfortunately no updates planned for the 1.x line." <https://github.com/detekt/detekt/issues/8865> (2025-11-21); `<release>1.23.8</release>` <https://repo1.maven.org/maven2/io/gitlab/arturbosch/detekt/detekt-gradle-plugin/maven-metadata.xml>.
6. **kotlin-stdlib 2.5.0 carries metadata 2.5.0, not pre-release, not strict.** Measured: `javap -v` of `kotlin/ResultKt.class` in <https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-stdlib/2.5.0/kotlin-stdlib-2.5.0.jar> prints `kotlin.Metadata( mv=[2,5,0] k=2 xi=48`; flags: `METADATA_PRE_RELEASE_FLAG = 1 << 1`, `METADATA_STRICT_VERSION_SEMANTICS_FLAG = 1 << 3`, `METADATA_JVM_IR_FLAG = 1 << 4`, `METADATA_JVM_IR_STABLE_ABI_FLAG = 1 << 5` in <https://github.com/JetBrains/kotlin/blob/v2.4.10/core/compiler.common.jvm/src/org/jetbrains/kotlin/load/java/JvmAnnotationNames.java> (2026-12-06).
7. **A Kotlin 2.4.10 compiler reads that metadata.** "// Compiler of deployVersion X (INSTANCE) with LV Y (metadataVersionFromLanguageVersion) // * can read metadata with version <= max(X+1, Y)" and `val INSTANCE = MetadataVersion(2, 4, 0)` <https://github.com/JetBrains/kotlin/blob/v2.4.10/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt>. A 2.0.21 reader: `val INSTANCE = JvmMetadataVersion(2, 0, 0)` with `INSTANCE_NEXT = INSTANCE.next()` <https://github.com/JetBrains/kotlin/blob/v2.0.21/core/metadata.jvm/src/org/jetbrains/kotlin/metadata/jvm/deserialization/JvmMetadataVersion.kt> (read 2026-11-22).
8. **detekt merges config files per key, later file wins, defaults lowest.** `.reduce { composite, config -> CompositeConfig(config, composite) }` and `if (configSpec.useDefaultConfig || config === Config.empty) {` `declaredConfig = CompositeConfig(declaredConfig, getDefaultConfiguration())` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/tooling/ProcessingSpecSettingsBridge.kt>; `lookFirst.valueOrNull(key, type) ?: lookSecond.valueOrNull(key, type)` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/config/CompositeConfig.kt>.
9. **A missing config path fails the run.** `require(path.exists()) { "Configuration does not exist: $path" }` in `ProcessingSpecSettingsBridge.kt` (same file, alpha.7); the plugin passes the whole collection: `listOf(CONFIG_PARAMETER, files.joinToString(File.pathSeparator) { it.absolutePath })` in <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/invoke/CliArgument.kt>.
10. **The maintainers' stance on shared configuration.** "You can set a list of configuration files. If the first one is your default configuration you will get the desired behavior." and "You can create your own gradle task to get the configuration file from anywhere and then feed it to the gradle task as a path." <https://github.com/detekt/detekt/discussions/4997> (2022-06-26, 1.x).
11. **`config` is a `ConfigurableFileCollection` and a content-tracked input.** `abstract val config: ConfigurableFileCollection` under `@get:InputFiles @get:Optional @get:PathSensitive(PathSensitivity.NONE)` in <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/Detekt.kt>; `val config: ConfigurableFileCollection` in <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/extensions/DetektExtension.kt>.
12. **The plugin sets the library file itself when it exists.** `if (defaultConfigFile.exists()) {` `extension.config.setFrom(project.files(defaultConfigFile))` and `internal const val CONFIG_DIR_NAME = "config/detekt"` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/plugin/DetektBasePlugin.kt>.
13. **`buildUponDefaultConfig` is the only default-config switch, off by default.** `buildUponDefaultConfig.convention(DEFAULT_BUILD_UPON_DEFAULT_CONFIG_VALUE)` with `private const val DEFAULT_BUILD_UPON_DEFAULT_CONFIG_VALUE = false` (same file); "When using a custom config file, the default values are ignored unless you also set the `--build-upon-default-config` flag." <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/docs/introduction/configurations.mdx>.
14. **The extension has no rule-activation member; the CLI-only resource option is not exposed.** Members `val allRules: Property<Boolean>`, `val buildUponDefaultConfig: Property<Boolean>`, `val disableDefaultRuleSets: Property<Boolean>` and no rule-level one in `DetektExtension.kt` (link in claim 11); CLI: `"--config-resource", help = "Path to the config resource on detekt's classpath (path/to/config.yml)."` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-cli/src/main/kotlin/dev/detekt/cli/CliArgs.kt>, with no match for it in `detekt-gradle-plugin/src/main`.
15. **Gradle tracks configuration-time existence checks and discourages direct file reads.** "Gradle now tracks file system interactions, including checks such as File.exists() or File.isFile(), as configuration inputs." <https://docs.gradle.org/9.7.1/userguide/configuration_cache_enabling.html>; "Plugins and build scripts should not read files directly using the Java, Groovy or Kotlin APIs at configuration time." <https://docs.gradle.org/9.7.1/userguide/configuration_cache_requirements.html> (Gradle 9.7.1).
16. **A file collection's files come back in insertion order (implementation).** `Set<File> files = new LinkedHashSet<>();` in `AbstractFileCollection.getFiles()` <https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/file-collections/src/main/java/org/gradle/api/internal/file/AbstractFileCollection.java>.
17. **`TextResource.asFile()` writes an unspecified temporary file.** "Otherwise, a temporary file will be created and returned." <https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/resources/TextResource.html>.
18. **detekt's plugin is configuration-cache compatible.** "Declare DGP compatibility with Gradle's configuration cache - [#9311]" <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/src/pages/changelog-2.0.0.mdx>; `assertThat(reuseCacheResult.output).contains("Reusing configuration cache.")` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/functionalTest/kotlin/dev/detekt/gradle/ConfigurationCacheSpec.kt>.
19. **Only the plain task is on `check`; type-resolved tasks are per compilation, JVM and Android targets only on multiplatform.** `tasks.matching { it.name == LifecycleBasePlugin.CHECK_TASK_NAME }.configureEach {` `it.dependsOn(detektTaskProvider)` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/internal/DetektPlain.kt>; "`detekt<Compilation><Target>` - Runs detekt with type resolution on a given compilation of a JVM or Android target" and "`detekt` - Runs detekt WITHOUT type resolution" <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/docs/gettingstarted/type-resolution.mdx>; `kotlinExtension.targets.matching { it.platformType in setOf(jvm, androidJvm) }.configureEach { target ->` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/plugin/internal/DetektKmpJvmCompilations.kt>.
20. **`SuspendFunSwallowedCancellation` is inactive by default, under `coroutines`, and needs type resolution.** `SuspendFunSwallowedCancellation:` `active: false` under `coroutines:` in <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/resources/default-detekt-config.yml>; the class `implements RequiresAnalysisApi` in <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-rules-coroutines/src/main/kotlin/dev/detekt/rules/coroutines/SuspendFunSwallowedCancellation.kt>.
21. **Unknown keys in a layered file are fatal; moved rules are not deprecations.** `return Notification(message, Level.Error)` for "Property '$prop' is misspelled or does not exist." and `throw InvalidConfig("$title$NL$problems")` <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/config/validation/InvalidPropertiesConfigValidator.kt>, <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-core/src/main/kotlin/dev/detekt/core/config/validation/ConfigValidation.kt>; `config:` `validation: true` in the default config (claim 20's file).
22. **alpha.7 moved rules and changed defaults.** "A new `standard-library` rule set groups the rules about the Kotlin standard library. Those rules moved from their previous rule sets, so their configuration now goes under `standard-library:`." and "The following rules are now enabled by default: `ErrorUsageWithThrowable`, `ObjectExtendsThrowable`, `CharArrayToStringCall`, `MissingSuperCall`, ..." <https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7>. (The 227/237 and 119/129 counts are from diffing `default-detekt-config.yml` at `v2.0.0-alpha.6` and `v2.0.0-alpha.7`.)
23. **Findings fail the build by default.** "By default, all findings have a severity of `error`" and "_detekt_ will fail your build if there is at least one issue with a severity of error." <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/website/docs/introduction/configurations.mdx>.
24. **The findings baseline file is picked up from the module directory.** `baseline.convention(project.layout.projectDirectory.file("detekt-baseline.xml"))` in `DetektBasePlugin.kt` (claim 12) and `File.existingVariantOrBaseFile(variant)` in <https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/internal/FileMangling.kt>.
25. **detekt supports only the newest stable Kotlin.** "we commit to support only the **latest stable versions** and related RC versions." <https://detekt.dev/docs/introduction/compatibility>.
26. **The Kotlin Gradle plugin API detekt calls exists in 2.5.0.** `public abstract fun getTarget ()Lorg/jetbrains/kotlin/gradle/plugin/KotlinTarget;` under `KotlinJvmExtension`, and `getCompileTaskProvider`, `getAllKotlinSourceSets`, `getFriendPaths`, `getMultiPlatformEnabled`, `getLibraries` <https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/api/kotlin-gradle-plugin-api.api>.
27. **A public Kotlin 2.5.0 plus alpha.7 build runs the type-resolved tasks green.** CI run (conclusion `success`) lists `> Task :uri:detektTestJvm`, `> Task :uri:detektMainAndroid`, `> Task :uri:detektMainJvm`, `BUILD SUCCESSFUL in 1m 20s`; its `libs.versions.toml` has `detekt = "2.0.0-alpha.7"` and `kotlin = "2.5.0"` <https://github.com/eygraber/uri-kmp/actions/runs/47620195275> (2026-12-06). A search of the log for "There were" finds nothing.
28. **The plugin needs Java 17 and Gradle 8.14.** "detekt now requires Java 17 or newer to run, and all artifacts target JVM 17" and "The minimum supported Gradle version is now 8.14" <https://github.com/detekt/detekt/releases/tag/v2.0.0-alpha.7>.
29. **Open issues that bear on it.** #9793 "Type resolution reports classes added to a project dependency as unresolved when the Gradle daemon is reused" (open) <https://github.com/detekt/detekt/issues/9793>; #9937 "alpha 7: detekt no longer depends on the Kotlin compile task under AGP built-in Kotlin" (open), maintainer: "I'm fine going with: https://github.com/detekt/detekt/pull/9938 and release alpha.8" <https://github.com/detekt/detekt/issues/9937>; #9344 "Remove baseline property from detekt extension in DGP" (open, milestone 2.0.0) <https://github.com/detekt/detekt/issues/9344>.

## 8. Gaps

- **Nothing was built or run.** No Gradle project with Kotlin 2.5.0, Gradle 9.7.1 and alpha.7 was executed. Whether the rule fires on a `runCatching { suspendCall() }` compiled by Kotlin 2.5.0, within and across modules, is inferred from the metadata measurement and one public green run (which shows only that no "compiler errors" line is printed, not that a seeded violation is caught). The framework's seeded-violation test is the first-hand evidence still needed.
- **The 2.4.10 engine against Kotlin 2.5-only syntax.** What it does with a syntax form it does not know, and whether a library using name-based destructuring or other 2.5 stable features produces a counted error, a finding or an exception, is not established (carried over from the earlier reading). A library on the framework defaults to language version 2.5.
- **That Kotlin/JVM `detekt<Compilation>` still orders after the compile task on alpha.7.** #9937 is Android-specific, and the source shows `compilation.output.classesDirs` plus the compile task's `libraries` as the inputs, but the alpha.7 change to artifact-element providers (#9882, #9873) was not run for a JVM module.
- **File order.** That `ConfigurableFileCollection` hands detekt the baseline before the library's file rests on `AbstractFileCollection.getFiles()` building a `LinkedHashSet` (v9.7.1); the Gradle javadoc does not promise an order. A test that switches the rule off in the library's file is the guard.
- **Gradle 9.7.1 itself.** No report of a plain-JVM problem was found, but the plugin is built on Gradle 9.9.3 and compiled for the 8.14 public API; a run on 9.7.1 is not done. The Worker API default (`detekt.use.worker.api`, "`false` by default" in gradle.mdx) was not exercised, and whether it cures #9793 is untested.
- **Multiplatform wiring.** The task names and the JVM/Android-only rule are read from source and documentation and visible in one public log, but no multiplatform module of this framework exists to run them. Whether a Kotlin/JS or native compilation could be given type-resolved analysis by any detekt route is not established; the Gradle plugin has none.
- **The community pattern for shipping config in a plugin jar** is known only from a search-result summary of a Medium article that could not be opened (HTTP 403); it is listed as practice, not evidence.
- **No date for detekt 2.0.0 stable or for the Kotlin 2.5 engine release** is stated anywhere found; #9888 conflicts with the default branch and its tracking issue (#9786) still lists a ktlint release as unmet; whether that is ktlint 1.x or 2 (#9708) is not established.
- **How a bump should be classified under the organization's versioning rules** is a decision for the framework, not an outside fact; this file only establishes what a bump does (F7).
- **Whether a framework-registered materialising task is itself part of the Stable Core task names** from 1.0.0 is a design point not settled here; the evidence only shows that a file-producing task is needed, not what it is called.
