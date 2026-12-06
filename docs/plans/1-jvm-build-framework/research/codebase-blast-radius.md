# What the existing build logic applies, and what each library's move involves

## Question

What does each existing `build-logic` build apply (KotlinBottools', WebTools', MyGameTools', GeneralTools'), which plugin
and setting of the framework takes each convention, which values differ between the libraries, and what does each library's
later move onto the framework involve, including everything outside `build-logic` that changes?

An answer has to respect these facts about the framework:

- Everything KotlinBottools' `build-logic` applies reaches a JVM library through the JVM library and publishing plugins, with
  the library's own settings.
- The base plugin carries the conventions that do not depend on the Kotlin target: the Java floor, the toolchain, detekt and
  the named test sets. The JVM library plugin carries Kotlin/JVM, explicit API mode and the binary-compatibility check. The
  publishing plugin carries Dokka and its javadoc jar, the sources jar, signing, the POM, the Maven Central publication and the
  release-metadata check.
- The logging-backend check is a framework check on by default. The umbrella-jar checks are framework checks off by default.
- Defaults for a library that sets nothing: Java floor 11 on a JDK 21 toolchain; detekt's defaults with
  `SuspendFunSwallowedCancellation` active, with the library's `config/detekt/detekt.yml` layered on top; Kotlin language and
  API version 2.5; Gradle 9.7.1 and later 9.x.
- The multiplatform library plugin and the move of any library are out of scope, but the base plugin leaves room for the first.

State of the sources read: KotlinBottools branch `docs/issue-4-core-foundation-plan` at `23d2ab4` (build files clean; only plan
boards modified); WebTools `master` at `3cbbd37`; MyGameTools `master` at `a8589e9`; GeneralTools branch
`feat/issue-25-convention-plugins` at `6139d73` **with uncommitted changes** in `build-logic/` (a `mockk` catalog entry, the
`TestLevels.kt` and `generaltools.test-sets.gradle.kts` edits, new component and integration tests), read from the working tree.
Date of reading: 2026-12-06.

## Bottom line

- **KotlinBottools' `build-logic` is the framework's source and maps cleanly.** Its two plugins split three ways:
  `bottools.kotlin-library` gives the base plugin (toolchain, floor settings, detekt, test sets, test dependencies) and the JVM
  library plugin (Kotlin/JVM, language/API version, explicit API, ABI dump); `bottools.published-library` gives the publishing
  plugin. Its seven check classes (`VerifyJavaFloor`, `VerifyNoLoggingBackend`, `VerifyReleasableMetadata`,
  `VerifyUmbrellaSourcesJar`, `VerifyUmbrellaJavadocJar` and their scans) are already generic over the library except for the
  constants in `BotToolsBuild` and a handful of hard-coded strings (floor 21, group, theme paths, repository URLs, the
  `bottools.releaseTag` property, the experimental-marker name, the test package suffix `bottools`).
- **Values the framework must make settings because the four libraries differ**: Java floor (21 / 11 / none / 17), toolchain
  (21 / none / 23 / 17), Kotlin (2.5.0-RC / 2.2.0 / 2.2.0 / 2.4.21 with a 2.2 language floor), test package pattern
  (`com.spartanlabs.testing.<set>.bottools.*` / `...<set>.*` / `com.spartanlabs.gaming.testing.<set>.*` / `...<set>.*`), the
  number of test-set tasks (seven / seven / five / none as tasks), the opt-in marker, the repository URL and default branch
  (`main` / `master` / `master` / none), the theme (two logos and an HTML footer in MyGameTools, no theme in GeneralTools), the
  organization of the repository (SpartanLaboratories / SpartanLabsGaming), and `reportUndocumented` (on in KotlinBottools and
  WebTools only).
- **The two Java-floor checks differ in one respect only.** WebTools' `VerifyJavaFloor` has no `sources` input and fails on a
  jar with no class; KotlinBottools' adds `sources` so a module with no Kotlin file (the umbrella) passes with a count of zero
  (commit `e1c5bb5`). KotlinBottools' is the generic one; WebTools' behaviour is the same wherever a module has source.
- **The two umbrellas fit one generic shape**: an archive, the module folder names, the root directory, and the modules' Kotlin
  source files; the expectation is derived from the real sources (KotlinBottools' `UmbrellaJarScan`). MyGameTools' guards are
  inline script code that check counts and hard-coded package names (`>= 2` `.kt` entries, `>= 20` `.html` entries, `gameobjects`,
  `networking`), so its umbrella would take the generic checks with `modules = [gametools-core, gametools-net, gametools-world]`
  and lose nothing it checks today. Both umbrellas also repeat about fifteen lines that build the umbrella (a
  `reexportedModuleSources` configuration, a `sourcesJar` that folds it in, `dokka(project(...))` per module, `suppress`), which
  none of the three plugins covers.
- **Not covered by the three plugins, in every multi-module library**: the root Dokka aggregate and its theme, the
  `apply false` Kotlin plugins on the root, the foojay toolchain resolver in settings, and the plugin resolution and version
  lines in `pluginManagement`. KotlinBottools alone has `verifyDocsAggregate`.
- **Order of moves and blockers.** KotlinBottools moves first and fully. WebTools' three JVM modules (`webtools-udp`,
  `-scraping`, `-browser`) fit the JVM library plugin; its two multiplatform modules and two `-commoncheck` modules wait for the
  multiplatform library plugin. GeneralTools is a single multiplatform module (jvm, js, wasmJs) and waits for that plugin; it
  also needs Gradle 9.7.1 (it is on 9.0.0), and its `@SupportedExtension` needs markers with js and wasmJs targets. MyGameTools
  needs the most change of values (Kotlin 2.2.0 to 2.5.0, Dokka 2.2.0, toolchain 23 to 21, a floor where it has none, explicit
  API mode and ABI dumps and detekt arriving for the first time).
- **Outside the code, a move changes**: required-check names in KotlinBottools' GitHub ruleset (the job `build-logic (TestKit)`
  disappears), `release.yml`'s `-Pbottools.releaseTag`, `CONTRIBUTING.md` and README lines, `docs/dashboards/systems.json`
  entries that name `build-logic`, and three organization rules that name per-repository build logic or its worked examples
  (R-1091, R-134, R-1017/R-104).

## Findings

Each finding is about the repositories' code at the commits above, and is established by reading it (evidence tier: first-hand
code reading; no outside claim unless listed in *Load-bearing claims*).

### 1. Convention-by-convention table

Abbreviations: KB = KotlinBottools, WT = WebTools, MGT = MyGameTools, GT = GeneralTools. "Framework plugin" names where the
convention lands: **base**, **jvm** (JVM library), **pub** (publishing). A setting name is a placeholder for the settings
design, not a decision; a default is the framework's stated default.

#### Build-logic wiring and versions

| Convention | Where it lives today | Framework plugin | Setting and default | Value each library uses today |
|---|---|---|---|---|
| Kotlin Gradle plugin version | KB `build-logic/build.gradle.kts` (marker `org.jetbrains.kotlin.jvm` and `.plugin.serialization`) and root `settings.gradle.kts#pluginManagement.plugins`; WT same two files (`.jvm`, `.multiplatform`); MGT same (`.jvm`, `.serialization`); GT `gradle/libs.versions.toml#kotlin` | carried by the plugin modules | none; fixed 2.5.0 | KB 2.5.0-RC; WT 2.2.0; MGT 2.2.0; GT 2.4.21 |
| Kotlin language and API version | KB `bottools.kotlin-library#kotlin.compilerOptions` (`languageVersion`, `apiVersion` = `KOTLIN_2_5`); GT `generaltools.kotlin-multiplatform-library#languageFloor` from catalog `kotlin-floor` | **jvm** | language/API version, default 2.5 | KB 2.5; WT unset (compiler default, 2.2); MGT unset (2.2); GT 2.2 (`kotlin-floor = 2.2.0`, whose major.minor is the pin) |
| Dokka version | KB/WT/GT `org.jetbrains.dokka` marker 2.3.0; MGT 2.2.0 | carried by **pub** | none | KB 2.3.0; WT 2.3.0; MGT 2.2.0; GT 2.3.0 (catalog) |
| Publishing plugin (vanniktech) | same files | carried by **pub** | none | KB 0.37.0; WT 0.36.0; MGT 0.36.0; GT 0.37.0 |
| ABI validator | KB/WT `...binary-compatibility-validator` marker 0.18.2; GT uses Kotlin's own `abiValidation()` | carried by **jvm** | none | KB 0.18.2; WT 0.18.2 (multiplatform plugin only); MGT none; GT Kotlin's `abiValidation()` with `api/GeneralTools.api` and `GeneralTools.klib.api` |
| detekt | KB marker `dev.detekt:dev.detekt.gradle.plugin:2.0.0-alpha.6` | carried by **base** | none | KB 2.0.0-alpha.6; WT, MGT, GT none |
| JUnit BOM | KB `BotToolsBuild.JUNIT_BOM_VERSION`; others only in their own `build-logic` tests | catalog, used by **base** | none | KB 5.11.4; WT, MGT, GT none on module test classpaths (`useJUnitPlatform()` only) |
| logback (tests) | KB `BotToolsBuild.LOGBACK_VERSION`; WT/MGT literal in the plugin; GT catalog `logback` | catalog, used by **base** | none | KB 1.6.7 (`testRuntimeOnly`); WT 1.5.6 (`testImplementation`); MGT 1.5.18 (`testImplementation`); GT 1.5.13 (`jvmTest`) |

#### The Java floor, toolchain and compilation

| Convention | Where it lives today | Framework plugin | Setting and default | Value each library uses today |
|---|---|---|---|---|
| Toolchain | KB `bottools.kotlin-library#kotlin.jvmToolchain(BotToolsBuild.JDK_TOOLCHAIN)`; MGT `gametools.kotlin-library#kotlin.jvmToolchain(23)`; GT `generaltools.kotlin-multiplatform-library#kotlin.jvmToolchain(jvmFloor)` | **base** | toolchain, default 21 | KB 21; WT none (README: build runs on JDK 17 to 26); MGT 23; GT 17 (the floor itself; the planned `java-floor` unit says "no toolchain requested") |
| Java floor value | KB `BotToolsBuild.JAVA_FLOOR`; WT `WebToolsBuild.JAVA_FLOOR`; GT `GeneralToolsBuild.JAVA_FLOOR` | **base** | Java floor, default 11 | KB 21; WT 11; MGT none (bytecode follows toolchain 23); GT 17 |
| `jvmTarget` | KB `bottools.kotlin-library#kotlin.compilerOptions.jvmTarget`; WT `webtools.kotlin-jvm-library#kotlin.compilerOptions`; GT `kotlin.jvm { compilerOptions }` | **jvm** (later the multiplatform plugin) from base's floor | from the floor | KB yes; WT yes (JVM and multiplatform); MGT no; GT yes |
| `-Xjdk-release` | `freeCompilerArgs.add("-Xjdk-release=<floor>")` in KB and WT plugins, with the comment that it must equal `jvmTarget` | **jvm** | from the floor | KB yes; WT yes; MGT no; GT no |
| Java compatibility (`sourceCompatibility`, `targetCompatibility`) | KB `java { ... }`; WT `webtools.kotlin-jvm-library#java`; absent on multiplatform because there is no `JavaCompile` task | **jvm** | from the floor | KB, WT (JVM modules) yes; MGT no; GT n/a |
| `TargetJvmVersion` attribute | Written by the Java compatibility settings on the JVM plugin (KB, WT). On a multiplatform jvm target it is set by hand: WT `webtools.kotlin-multiplatform-library#kotlin.jvm.attributes`; GT `kotlin.jvm { attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, jvmFloor) } }`; WT also sets it on `webtools-http`'s test-fixtures variants | **jvm** (implicit); the multiplatform plugin sets it explicitly | from the floor | as the floor |
| Explicit API mode | KB `kotlin.explicitApi()` in the plugin; GT in the multiplatform plugin; WT in each module's build file ("`explicitApi()` is never set here"); MGT none | **jvm** | on; not a setting today | KB, GT on in the convention; WT per module; MGT off |
| ABI dump and marker | KB `bottools.kotlin-library#apiValidation { nonPublicMarkers.add(BotToolsBuild.EXPERIMENTAL_MARKER) }`; WT multiplatform plugin applies the validator with no markers | **jvm** | opt-in marker, no default | KB `com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi`; WT none in the plugin (modules gate through `languageSettings.optIn`); MGT, GT none |
| detekt wiring | KB `bottools.kotlin-library#detekt { buildUponDefaultConfig = true; config.setFrom(isolated.rootProject.projectDirectory.file("config/detekt/detekt.yml")) }`, then `kotlin.target.compilations.configureEach { tasks.named("check") { dependsOn("detekt" + name.capitalize) } }` | **base** | baseline plus the library's `config/detekt/detekt.yml` if present | KB only. Today a missing config file fails detekt (`DetektSuspendFunSwallowedCancellationIntegrationTest`: "without the configuration file detekt fails, naming the missing file"); the framework default makes the file optional |
| Repositories | each plugin declares `repositories { mavenCentral() }` (KB both, WT published-library, GT published-library with the reason: the Kotlin plugin adds project repositories, and a project that declares any ignores the settings' ones) | **base** or **pub** | none | all four |

#### Test sets and test dependencies

| Convention | Where it lives today | Framework plugin | Setting and default | Value each library uses today |
|---|---|---|---|---|
| The seven sets and their task names | KB `BotToolsBuild.TEST_SETS` and `TestSet` (`gatingTest` ... `uatTest`); WT `WebToolsBuild.LEVELS` and `TestLevel`; MGT `gametools.kotlin-library#registerLevelTest` (five); GT `generaltools.test-sets#testLevels` (no tasks, a `-PtestLevel` filter) | **base** | none; the seven names are fixed | KB seven tasks; WT seven; MGT five (`componentTest`, `integrationTest`, `deterministicTest`, `e2eTest`, `nonfunctionalTest`; no `gatingTest`, no `uatTest`); GT none per module, `-PtestLevel=<sets>` filters every test task and `check` runs build-logic's tests of those sets |
| Package pattern per set | KB `TestSet.packagePattern` = `<TEST_PACKAGE_ROOT>.<id>.bottools.*`; WT `TestLevel.packagePattern` = `com.spartanlabs.testing.<id>.*`; MGT `com.spartanlabs.gaming.testing.<levelPackage>.*`; GT `com.spartanlabs.testing.<level>.*` | **base** | test package root, no single default: four patterns exist | KB root `com.spartanlabs.testing` with the library suffix `bottools` after the set; WT root `com.spartanlabs.testing`, no suffix; MGT root `com.spartanlabs.gaming.testing` (the segment `testing` sits inside the library's own package); GT root `com.spartanlabs.testing`, no suffix |
| Empty-run policy | `isFailOnNoMatchingTests = false` on every module set task (KB, WT, MGT, GT); true on build-logic's own set tasks | **base** | none | a set with no tests passes in all four |
| Task group, description | `group = "verification"`, description = the set's description with a full stop | **base** | none | KB, WT |
| `test` and `check` | `test` runs every set; no set task is on `check` (KB `TestSetSelectionIntegrationTest`: "check runs no set's task"). On a multiplatform module WT registers a lifecycle `test` that depends on `jvmTest` | **base** (room for the multiplatform lifecycle `test`) | none | KB, WT |
| Test dependencies | KB `dependencies { testImplementation(platform(junit-bom)); junit-jupiter; kotlin("test-junit5"); testRuntimeOnly(junit-platform-launcher); testRuntimeOnly(logback) }`; WT `kotlin("test-junit5")`, `kotlin("test")`, `testImplementation(logback)`; MGT `kotlin-test`, `testImplementation(logback)`; GT `commonTest kotlin("test")`, `jvmTest logback` | **base** | none | as the cell above. MockK, which R-12 names for JVM tests, is in no plugin; GT's own build-logic tests use it |
| Test runner | `tasks.withType<Test>().configureEach { useJUnitPlatform() }` | **base** | none | all four |

#### Documentation (Dokka)

| Convention | Where it lives today | Framework plugin | Setting and default | Value each library uses today |
|---|---|---|---|---|
| Dokka applied in the published-module convention | KB, WT `published-library`; MGT `gametools.published-library`; GT `generaltools.published-library` | **pub** | none | all four |
| Theme: stylesheet, assets, footer | KB `bottools.published-library#dokka.pluginsConfiguration.html`: `customStyleSheets.from(root.file("docs/dokka/styles/dokka-styles.css"))`, `customAssets.from(root.file("docs/brand/spartan-laboratories-logo.png"))`, `footerMessage`; the paths resolve through `isolated.rootProject.projectDirectory`; a missing file fails the Dokka task | **pub** | theme files and footer, default at R-1021's paths | KB, WT: one logo, footer `&copy; 2026 Spartan Laboratories`; MGT: `spartan-gaming-logo.png` and `spartan-laboratories-logo.png`, an HTML footer with the parent-company link; GT: none (no `docs/dokka`) |
| `failOnWarning` | `dokkaPublications.configureEach { failOnWarning.set(true) }` | **pub** | on | KB, WT, GT yes (and on the root in KB, WT); MGT no, in the module convention or the root |
| `reportUndocumented` | `dokkaSourceSets.configureEach { reportUndocumented.set(true) }` | **pub** | on | KB, WT yes; MGT, GT no |
| Dokka language and API version | KB `dokkaSourceSets.configureEach { languageVersion.set("2.5"); apiVersion.set("2.5") }` ("Dokka analyses with the compiler it embeds, whatever the project's language version") | **pub**, following the Kotlin language/API setting | follows the library's Kotlin language/API version (default 2.5) | KB only; its `DokkaConventionIntegrationTest` asserts every source set analyses at 2.5 |
| Source links and default branch | `sourceLink { localDirectory = file("src/$name/kotlin"); remoteUrl("<repo>/blob/<branch>/${project.name}/src/$name/kotlin"); remoteLineSuffix = "#L" }` | **pub** | repository URL and default branch | KB `https://github.com/SpartanLaboratories/KotlinBottools`, `main`; WT `.../WebTools`, `master`; MGT per module (`gametools-core/build.gradle.kts`), `.../SpartanLabsGaming/MyGameTools`, `master`; GT none |
| Dokka task name | `BotToolsBuild.DOKKA_PUBLICATION_TASK`, `WebToolsBuild.DOKKA_PUBLICATION_TASK`, `GeneralToolsBuild.DOKKA_PUBLICATION_TASK`; literal in MGT | **pub** | none; `dokkaGeneratePublicationHtml` | all four |
| Dokka plugin mode | `gradle.properties`: `org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled` and `.noWarn=true` (KB, MGT, GT; WT has none in its `gradle.properties`) | stays in each library's `gradle.properties` | none | KB, MGT, GT |

#### Publication

| Convention | Where it lives today | Framework plugin | Setting and default | Value each library uses today |
|---|---|---|---|---|
| Platform and jars | `mavenPublishing { configure(KotlinJvm(javadocJar = JavadocJar.Dokka(task), sourcesJar = SourcesJar.Sources())) }` in KB `published-library` and WT `kotlin-jvm-library`; MGT `JavaLibrary(javadocJar = JavadocJar.Dokka(...), sourcesJar = true)`; WT/GT multiplatform `KotlinMultiplatform(...)` | **pub** | none | as listed |
| Central, signing | `publishToMavenCentral()`, `signAllPublications()` | **pub** | none | all four (KB comment: "with a signing key configured, every publication is signed, a -SNAPSHOT one included; with none, a -SNAPSHOT publication is unsigned") |
| Coordinates | KB `coordinates(BotToolsBuild.GROUP, project.name, BotToolsBuild.VERSION)` in the plugin; WT `coordinates(group.toString(), "webtools-udp", version.toString())` in each module; MGT literal `coordinates("io.github.spartanlabsgaming", "gametools-core", "5.1.0")` in each module; GT `coordinates(project.group.toString(), "GeneralTools", project.version.toString())` ("the artifactId must equal rootProject.name") | **pub** | Gradle `group` and `version`; artifact id from the project name | KB group `io.github.spartanlaboratories`, version `1.0.0-SNAPSHOT` in `BotToolsBuild` and set on every module; WT group and `1.0.0` in root `allprojects {}`, modules override (`2.0.1a`, `1.0.0a`); MGT group `io.github.spartanlabsgaming`, `5.1.0`; GT group and `3.0.0` in `gradle.properties` |
| POM | `pom { inceptionYear = "2026"; url; licenses { Apache-2.0 }; developers { SpaSinghOut / Spartak Singh }; scm { url, connection, developerConnection } }` identical in all four except the repository URL; `name` and `description` set per module | **pub** | name, description, URL, SCM, licence and developer (licence and developer default to the organization's) | KB, WT, GT `SpartanLaboratories/<repo>`; MGT `SpartanLabsGaming/MyGameTools` |
| Rehearsal repository | GT `generaltools.published-library#publishing.repositories` named `rehearsal`, `deleteRehearsalRepository`, `Rehearsal.kt` | not covered; GT's own | none | GT only |

#### Checks of what is published, and their wiring

| Convention | Where it lives today | Framework plugin | Setting and default | Value each library uses today |
|---|---|---|---|---|
| Java floor check | `VerifyJavaFloor`, `JavaFloorScan`, `BotToolsBuild.registerVerifyJavaFloor(project, jars, runtimeClasspath, sources)` (KB, 4 parameters) and `WebToolsBuild.registerVerifyJavaFloor(project, jars, runtimeClasspath)` (WT, 3); task `verifyJavaFloor`; report `build/reports/java-floor/verifyJavaFloor.txt` | **pub** (it reads the Gradle Module Metadata a publication generates and fails when there is no library variant) | from the floor | KB 21, WT 11; MGT, GT none |
| Logging-backend check | `VerifyNoLoggingBackend`, `LoggingBackendScan`, task `verifyNoLoggingBackend`; `barredModules` convention is `LoggingBackendScan.DEFAULT_BARRED_MODULES` (16 modules); report `build/reports/logging-backend/verifyNoLoggingBackend.txt` | **pub** (reads only the resolved runtime classpath, so **jvm** is also possible) | on; `barredModules` the library may extend or replace | KB only; WT, MGT, GT publish no backend but have no check |
| Release-metadata check | `VerifyReleasableMetadata`, `ReleasableMetadataScan`, `registerVerifyReleasableMetadata`; task `verifyReleasableMetadata`; report `build/reports/releasable-metadata/verifyReleasableMetadata.txt`; the release tag is the Gradle property `bottools.releaseTag`; `strictEdges` starts empty | **pub** | strict pins and release-tag property name | KB: pins set by the umbrella script (`strictEdges.putAll(FEATURE_MODULES.associate { "io.github.spartanlaboratories:$it" to pin })`), property `bottools.releaseTag`; WT, MGT, GT none |
| Umbrella-jar checks | KB `VerifyUmbrellaSourcesJar`, `VerifyUmbrellaJavadocJar`, `UmbrellaJarScan`, registered in `bottools/build.gradle.kts`; MGT inline `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` in `gametools/build.gradle.kts` | **pub**, off | off; the umbrella names its modules | KB, MGT |
| What wires them | KB `published-library`: `tasks.withType<AbstractPublishToMaven>().configureEach { dependsOn(verifyReleasableMetadata) }`; `tasks.named("check") { dependsOn(DOKKA_PUBLICATION_TASK, verifyJavaFloor, verifyNoLoggingBackend, verifyReleasableMetadata) }`; the umbrella script adds its two guards to `check`; `apiCheck` is joined to `check` by the validator; the detekt compilation tasks by `bottools.kotlin-library` | base, jvm, pub as above | none | KB; WT wires `verifyJavaFloor` to `check` from each library plugin; MGT wires its two guards to `check` in the umbrella and runs them in CI's `assemble` job |

Constants in `BotToolsBuild` and where each goes: `GROUP`, `VERSION` become Gradle's `group` and `version`; `JDK_TOOLCHAIN` and
`JAVA_FLOOR` become the toolchain and floor settings; `TEST_PACKAGE_ROOT` and the library suffix become the test package setting;
`EXPERIMENTAL_MARKER` becomes the opt-in marker setting; `LOGBACK_VERSION` and `JUNIT_BOM_VERSION` become catalog entries;
`DOKKA_PUBLICATION_TASK`, the three `VERIFY_*_TASK` names and `TEST_SETS` are framework constants (task names become Stable
Core); `UMBRELLA` and `FEATURE_MODULES` stay in KotlinBottools, which reads them in its umbrella script and in
`RootScriptsAgreementGatingTest`; `classFileMajor` is an internal helper of the floor check.

### 2. The generic shapes of the checks

All five are `DefaultTask` subclasses with `@get:Input`/`@get:InputFiles`/`@get:Classpath` properties, a `@get:OutputFile`
`report`, a pure scan object that touches no Gradle API and returns `Result<...>`, a failure message that lists at most 20
violations and then "... and N more", and a first line that deletes the previous report so a failing run leaves none. On success
each writes a one-line report under `build/reports/<check>/`.

**Java floor** (`VerifyJavaFloor`, `JavaFloorScan`)

- Inputs: `javaFloor: Property<Int>`; `jars` (`@Classpath`); `moduleMetadata` (the `GenerateModuleMetadata` tasks of the project,
  read when the task graph is built, so a publication created later is covered); `runtimeClasspath`; `sources` (KB only).
- Rules: a class in a jar above `floor + 44` (entries under `META-INF/versions/` skipped; only the eight-byte header is read); a
  library variant (`org.gradle.usage` is `java-api` or `java-runtime`, `org.gradle.category` not `documentation`) whose
  `org.gradle.jvm.version` is missing, not a number, or not the floor; a class on the runtime classpath above the floor (Gradle's
  attribute matching cannot reject the many libraries that publish no metadata); no library variant at all; and, in KB's copy
  only, no class in the jars although `sources` holds a file.
- Failure message: `<path>: the build breaks the Java <floor> floor (class-file major <n>, org.gradle.jvm.version <floor>):` then
  `  - <jar>!<entry>: class-file major <m> (Java <r>), above <n> (Java <f>)` or
  `  - <publication>/module.json: variant '<name>' declares org.gradle.jvm.version <v|nothing>, not <floor>`.
- Report: `java floor <f> (class-file major <= <n>): <c> classes in <j> jar(s), <v> library variants in <m> metadata file(s), <d> classes on the runtime classpath`.
- **How the two copies differ** (diff of `VerifyJavaFloor.kt` and `JavaFloorScan.kt`, KB against WT): KB adds the `sources` input
  and the clause "no class in the jars although `sources` holds a file", where WT fails whenever the jars hold no class. The
  `JavaFloorScan` copies differ in comments only. The registering functions differ in the `sources` parameter. WT's
  multiplatform plugin passes `jvmJar` and `kotlin.jvm().compilations.main.runtimeDependencyFiles` to the same function, so the
  check's inputs must be passed in, not found by task name.

**Logging backend** (`VerifyNoLoggingBackend`, `LoggingBackendScan`)

- Inputs: `files` (the runtime classpath's artifact files); `coordinates: MapProperty<String, String>` (file name to
  `group:module:version`, empty for a project of the build, which is then checked by content only); `barredModules:
  SetProperty<String>` with the 16-module default.
- Rules: an entry `META-INF/services/org.slf4j.spi.SLF4JServiceProvider` (slf4j 2) or `org/slf4j/impl/StaticLoggerBinder.class`
  (slf4j 1), also under `META-INF/versions/<n>/`; or a module in `barredModules` by `group:module`. The slf4j API, the bridges
  and kotlin-logging pass. The module's own jar is not checked.
- Failure message: `<path>: the runtime classpath of a published module holds a logging backend:` then
  `  - <file> (<coordinates>): holds <entry>` or `: is the barred module <group:module>`, then
  `A library ships no logging backend; the application chooses one. Move it to testRuntimeOnly.`
- Report: `no logging backend on the runtime classpath: <n> artifact(s) checked`.
- Generic as written: no library name in it. A setting that replaces the list (as KB's `barredModules`) differs from one that
  adds to it; the requirement here is "name further modules it bars", so the default list stays and the setting adds.

**Release metadata** (`VerifyReleasableMetadata`, `ReleasableMetadataScan`)

- Inputs: `moduleMetadata`; `publishedVersion` (read once, so the version is set before registration); `strictEdges:
  MapProperty<String, String>` (`group:module` to the version pinned with `strictly`, starting empty); `releaseTag`
  (`@Optional`, from a Gradle property).
- Rules: the file's `component.version` is the published version; for each edge, a library variant that names it carries
  `strictly` at the pin and no other `strictly` (a pin may be on the dependency or in a constraint), and some library variant
  depends on it; a release version (not ending in `-SNAPSHOT`) has no `requires`, `strictly` or `prefers` ending in `-SNAPSHOT`
  in dependencies or constraints; the tag, with or without a leading `v`, equals the version; there is at least one library
  variant.
- Failure message: `<path>: the module metadata is not fit to publish at <version>:` then the lines, for example
  `  - the release tag <tag> is not the published version <version>`.
- Report: `verified <n> library variant(s) in <m> metadata file(s) at <version>`.
- What is KB-specific: the property name `bottools.releaseTag` (KB's `release.yml` passes `"-Pbottools.releaseTag=$TAG"`), and
  the pins (set by the umbrella script). Both become settings. Wiring: `AbstractPublishToMaven` tasks depend on it, so no
  publication leaves the build to any repository before it passes.
- Known limit, from KB's `CONTRIBUTING.md`: the check refuses `-SNAPSHOT` only, "so nothing in the build stops a release cut on
  the release candidate".

**Umbrella jars** (`VerifyUmbrellaSourcesJar`, `VerifyUmbrellaJavadocJar`, `UmbrellaJarScan`; KB)

- Inputs: `archive` (the jar), `modules: ListProperty<String>` (folder names), `rootDirectory` (`@Internal`), `sourceFiles` (the
  modules' `src/main/kotlin/**/*.kt`, relative path sensitivity). The expectation comes from the real sources through
  `UmbrellaJarScan.moduleSources`, so adding a file to a module changes the check without editing it.
- Sources-jar rules: every module source is in the jar under its path relative to `src/main/kotlin`; no `.kt` entry is owned by
  no module; at least one module has a source file ("nothing to fold").
- Javadoc-jar rules: each module with source has `<module>/index.html` and a further page under `<module>/`; the jar has a page
  beside `index.html` and `navigation.html`; at least one module has source ("nothing to document").
- Failure messages: `<path>: the umbrella's sources jar does not hold the modules' sources:` and `...javadoc jar does not hold the
  modules' documentation:`. Reports: `build/reports/umbrella-jars/verifyUmbrella{Sources,Javadoc}Jar.txt`.
- **MyGameTools' guards** (inline in `gametools/build.gradle.kts`): sources jar needs `>= 2` entries ending `.kt`, one containing
  `gameobjects` and one `networking`; javadoc jar needs `>= 20` `.html` entries, one containing `gameobjects` and one
  `networking`. They read the jar with `ZipFile` and capture only the archive `Provider`. Their message strings are asserted
  verbatim by `UmbrellaVerifyTaskContractTest` (which carries a copy of the task body and fails if the real task drifts).
- **The generic shape both fit**: `archive`, `modules` (folder names), `rootDirectory`, `sourceFiles`. For MGT that is three
  modules; the thresholds and package substrings drop out because the expectation is derived. Two assumptions in KB's version
  hold in both libraries and are unverified beyond them: a module's folder name equals its project name (Dokka's aggregate puts
  each module under `<name>/`), and sources are under `src/main/kotlin`.
- Construction, not checks: both umbrellas declare `reexportedModuleSources` (not consumable, resolvable, not transitive), fold it
  into `sourcesJar` (`from(provider { files.map(::zipTree) })`, `exclude("META-INF/**")`, `duplicatesStrategy = EXCLUDE`),
  `dokka(project(...))` for each module and `dokkaSourceSets.configureEach { suppress.set(true) }`. KB also adds
  `api(project)` plus a `strictly` constraint per module; MGT has `api(project)` only.

### 3. The tests by set

Each build-logic's tests live in `com.spartanlabs.testing.<set>.<library>.buildlogic` (KB, WT) and `gametools.testing.integration`
(MGT); GT's are under `com.spartanlabs.testing.<set>.generaltools.build`. "Moves" means the behaviour is a framework
convention, so the framework tests it here. "Stays" means it tests a library's own scripts, files or workflows.

KotlinBottools (`build-logic/src/test/kotlin/com/spartanlabs/testing/...`):

| Set | Class | Disposition |
|---|---|---|
| gating | `BuildLogicPluginsGatingTest` | Moves in intent (plugin files and descriptors exist); it reads KB's `build-logic` files, so KB's copy is dropped |
| gating | `RootScriptsAgreementGatingTest` | Stays, in part: settings include the feature modules and the umbrella; the root `featureModules` list equals `BotToolsBuild.FEATURE_MODULES`; each module applies the plugin; the catalog holds the planned library versions; the marker exists in `bottools-core`. "The root's plugin versions equal build-logic's markers" and "the Kotlin and serialization plugins are one version" are tests of the four lines that name the Kotlin version, which a catalog replaces. "The detekt configuration switches the swallowed-cancellation rule on" moves (it becomes the framework baseline) |
| gating | `WorkflowsAgreementGatingTest` | Stays (required check names `Build (gradlew build)`, `API docs (Dokka)`, `build-logic (TestKit)`; pinned action commits; Release and Pages permissions) |
| component | `BotToolsBuildComponentTest` | Moves (`registerTestSetTasks`: seven tasks in order, verification group, JUnit Platform, package pattern, no-match tolerated, second registration fails) |
| component | `JavaFloorScan`, `LoggingBackendScan`, `ReleasableMetadataScan`, `UmbrellaJarScan`, `VerifyJavaFloor`, `VerifyNoLoggingBackend`, `VerifyReleasableMetadata`, `VerifyUmbrellaJars` component tests | Move |
| component | `JarClassesComponentTest`, `ModuleMetadataComponentTest`, `TestReportsComponentTest`, `NestedBuildEnvironmentComponentTest` | Move with the harness they test (test-support code in `testing/support/...`: `JarClasses`, `ModuleMetadata`, `TestReports`, `NestedBuild`, `ProjectWorkspace`, `SampleProject`, `ModuleSource`, `BuildLogicSource`) |
| deterministic | `BotToolsBuildDeterministicTest`, `JavaFloorScan`, `ReleasableMetadataScan`, `UmbrellaJarScan` deterministic tests | Move; the test that "the Java floor and the JDK toolchain are both 21 and are separate constants" becomes a test of the defaults (11 and 21, separate) |
| integration | `ApiValidationIntegrationTest`, `DetektSuspendFunSwallowedCancellationIntegrationTest`, `DokkaConventionIntegrationTest`, `JavaFloorCheckIntegrationTest`, `KotlinLibraryConventionIntegrationTest`, `LoggingBackendCheckIntegrationTest`, `VerifyNoLoggingBackendRegistrationIntegrationTest`, `PublishedJvmVersionAttributeIntegrationTest`, `ReleasableMetadataIntegrationTest`, `TestSetSelectionIntegrationTest`, `UmbrellaJarsIntegrationTest` | Move, re-expressed with the framework's defaults (floor 11, Kotlin 2.5.0). The tests that assert the umbrella's metadata (each pin as `strictly` in the constraints of both library variants; the umbrella POM has `dependencyManagement` and no `strictly`) test Gradle's behaviour on KB's umbrella script and stay |
| e2e | `DokkaAggregationEndToEndTest` | Stays: it reads blocks of KB's root `build.gradle.kts` (`ModuleSource.rootBlock`) and tests the root aggregate and `verifyDocsAggregate`, none of which a plugin covers. A framework-side counterpart tests the same classloader fact for a library that applies the plugins |
| e2e | `IncludedBuildEndToEndTest` | Does not carry over: it tests that a library compiles the included `build-logic` and applies both plugins from it. Its counterpart is the framework's test that a consumer resolves the plugins from a repository |
| e2e | `PublishToMavenLocalEndToEndTest` | Moves (every module publishes jar, sources jar, javadoc jar, POM and module metadata; the POM carries the metadata; nothing is signed at a snapshot; no module has Maven Local among its repositories) |
| e2e | `StrictPinConsumerEndToEndTest` | Stays: it tests how consumers resolve KB's pinned umbrella |
| nonfunctional | `ConfigurationCacheReuseNonFunctionalTest` | Moves (a second `check` and a second `publishToMavenLocal` reuse the configuration cache entry) |
| nonfunctional | `ProjectSiteAccessibilityNonFunctionalTest` | Stays (KB's website, brand files and API links) |

WebTools (`build-logic/src/test/kotlin/com/spartanlabs/testing/...`), by what each tests:

- Moves: `JavaFloorScanComponentTest`, `RegisterVerifyJavaFloorComponentTest`, `VerifyJavaFloorComponentTest`,
  `RegisterLevelTasksComponentTest`, `WebToolsBuildJavaFloorDeterministicTest`, `WebToolsBuildLevelsDeterministicTest`,
  `JvmJavaFloorIntegrationTest`, `JvmLevelSelectionIntegrationTest`, `PublishedJvmVersionAttributeIntegrationTest`,
  `PublishingConventionIntegrationTest` (JVM half), `DokkaConventionIntegrationTest` (JVM half), `ApiValidationIntegrationTest`
  (JVM-plugin half; WT's JVM plugin has no ABI check today), `JvmConfigurationCacheReuseNonFunctionalTest`,
  `ConfigurationCacheReuseNonFunctionalTest`, `DokkaConfigurationCacheReuseNonFunctionalTest`. These are largely the same tests
  as KB's; they duplicate each other.
- Wait for the multiplatform library plugin: `MultiplatformJavaFloorIntegrationTest`, `LevelSelectionIntegrationTest`,
  `LifecycleTestTaskIntegrationTest`, the multiplatform halves of the publishing, Dokka and ABI tests,
  `CommonCheckPluginIntegrationTest` and `CommonCheckConfigurationCacheReuseNonFunctionalTest` (the `-commoncheck` js plugin).
- Stay: `RootScriptsAgreementGatingTest` (root aggregate lists exactly the publishing modules; the root sets `failOnWarning`;
  both workflows run the Dokka publication task), `DokkaAggregationEndToEndTest` (WT's root), `IncludedBuildEndToEndTest` (does
  not carry over), `FixturesCheckWiringEndToEndTest`, `FixturesPublicationEndToEndTest` (the `webtools-http` test-fixtures
  variant, a WT-specific publication; it signs with a throwaway OpenPGP key).

MyGameTools (`build-logic/src/test/kotlin/gametools/testing/integration/`): `UmbrellaArtifactAggregationTest` (one nested build
against the real repository; reads the jars under each module's `build/libs`) and `UmbrellaVerifyTaskContractTest` (the guards
fail on an empty or chrome-only archive). Both test the umbrella checks and are replaced by the framework's tests of the generic
umbrella checks. MyGameTools has no other build-logic test; its CI runs them as `./gradlew :build-logic:integrationTest`.

GeneralTools (`build-logic/src/test/kotlin/com/spartanlabs/testing/...`, partly uncommitted): `ParseTestLevelsTest`,
`BuildLogicTestTasksTest` (the `-PtestLevel` parsing and the task paths `check` depends on), `CatalogTest`, `RehearsalWiringTest`,
`SharedRehearsalCleanupTest`. They test GT's own conventions (`-PtestLevel`, the catalog string API, the rehearsal repository);
none moves to the three JVM-library plugins.

### 4. Root-level build logic that every multi-module library repeats

| Repeated logic | KB | WT | MGT | GT | Covered by the three plugins? |
|---|---|---|---|---|---|
| `pluginManagement { includeBuild("build-logic") }` | settings | settings | settings (`includeBuild("build-logic")` at top level) | settings | Replaced, not covered: the plugins come from Maven Central, so settings need the repository and the catalog import, whichever way the distribution is set up |
| Version lines for the Kotlin, serialization and Dokka plugins in `pluginManagement.plugins` | yes, kept equal to the `build-logic` markers by `RootScriptsAgreementGatingTest` | yes (kotlin.jvm, kotlin.multiplatform, dokka) | yes (kotlin.jvm, serialization, dokka) | no (catalog) | Replaced by the catalog's versions. The serialization compiler plugin is not carried (KB's `bottools-stats` and every MGT module apply it) and must equal the Kotlin version |
| Root `plugins { id("org.jetbrains.kotlin.jvm") apply false; id("org.jetbrains.dokka") }` | yes, plus `...plugin.serialization apply false` | yes, plus `.multiplatform apply false` | yes | no (single module) | No. It exists so Dokka and the Kotlin Gradle plugin share one classloader on the root classpath (Gradle #25616 and #35117); R-1017 requires it. Applying the publishing plugin to the root would put signing and the publication on a project that publishes nothing |
| Root Dokka aggregate: `dependencies { dokka(project(":x")) }` per module, `dokka { moduleName; moduleVersion; failOnWarning; pluginsConfiguration.html { theme } }` | yes (list kept equal to `FEATURE_MODULES` by a gating test); version from `:bottools-core` | yes; `moduleVersion` empty because modules version independently | yes; no `failOnWarning` | no | No. The root repeats the module convention's theme (stylesheet, logo, footer) because the root block styles only the aggregate's index page (R-1021) |
| `verifyDocsAggregate` (the aggregate holds a page for every module with source; guards the empty-render failure) | yes | no | no | no | No |
| `check` on the root depends on the aggregate | yes | no | no | no | No |
| `repositories { mavenCentral() }` on the root (the Dokka generator resolves from it) | yes | yes | no (settings) | no | No |
| `plugins { id("org.gradle.toolchains.foojay-resolver-convention") version ... }` in settings | 1.0.0 | 0.8.0 | 1.0.0 | 1.0.0 | No: a settings plugin. A JDK 21 toolchain needs it unless JDK 21 is installed |
| Group and version | constants in `BotToolsBuild`, set by `published-library` | root `allprojects {}`, modules override | in `coordinates(...)` | `gradle.properties` | The plugins read Gradle's own `group` and `version` |
| `gradle.properties`: configuration cache, Dokka V2 flags | `org.gradle.configuration-cache=true`, both Dokka properties | none | both Dokka properties | both Dokka properties | No: a plugin does not set a library's Gradle properties |
| Gradle wrapper | 9.7.1 | 9.7.1 | 9.7.1 | **9.0.0** | No |

### 5. The adoption verdict per library

#### KotlinBottools (moves first; fully)

- Applies `bottools.kotlin-library` or `bottools.published-library` today to six modules (`bottools-core`, `-data-sqlite`,
  `-http`, `-stats`, `-plugins`, and the `bottools` umbrella). After the move, each module applies the JVM library and
  publishing plugins.
- **Values it sets**: Java floor 21 (to keep class-file major 65; the default is 11, and its `CONTRIBUTING.md` says "the
  toolchain and the Java floor are both 21"); opt-in marker `com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi`; test
  package root `com.spartanlabs.testing` with the suffix `bottools`; repository URL, default branch `main`; POM text; the strict
  pins for the umbrella; the umbrella checks on; `bottools.releaseTag`.
- **Kotlin**: 2.5.0-RC becomes 2.5.0 (carried by the framework). Its `CONTRIBUTING.md` section "Before a release, check by hand
  that the Kotlin pin is a released Kotlin" (the pin in `build-logic/build.gradle.kts` and in `settings.gradle.kts`, and the
  `kotlin-stdlib` requirement in the module metadata) is rewritten, since the pin moves into the framework. The serialization
  compiler plugin, applied by `bottools-stats`, stays its own and must be at the same version as the framework's Kotlin.
- **Detekt**: already applies it; `config/detekt/detekt.yml` currently holds only the one override, which becomes the framework
  baseline, so the file can be dropped or kept for the library's own overrides. Today's behaviour that a missing file fails
  detekt changes.
- **Removed**: `build-logic/` entirely, its CI job and the nested-build properties in its `build.gradle.kts`
  (`bottools.testkit.*`, `readsRootScripts`); `bottools.kotlin-library` and `bottools.published-library` references in
  `RootScriptsAgreementGatingTest`.
- **Stays in KB**: the root scripts and their gating tests, `WorkflowsAgreementGatingTest` (it requires the job names
  `Build (gradlew build)`, `API docs (Dokka)`, `build-logic (TestKit)` and the six pinned action commits), the end-to-end tests
  of the root Dokka aggregate and the strict-pin consumer, the website accessibility tests.
- **Where its gating tests run after the move**: they read `build-logic/` today (`bottools.buildlogic.dir`,
  `bottools.root.dir`); with no `build-logic`, they need a home (a test source set in a module, or a small remaining included
  build). That belongs to KB's own move.
- **Workflows**: `ci.yml`'s third job `build-logic (TestKit)` runs `./gradlew -p build-logic test integrationTest e2eTest
  nonfunctionalTest`. Its comment says the three jobs "are required checks of the ruleset on main, by these exact names. Rename
  one only together with the ruleset." Removing or renaming it needs the ruleset edited. `release.yml` runs `./gradlew build
  verifyReleasableMetadata "-Pbottools.releaseTag=$TAG"`, so the release-tag property name must stay readable (a setting with
  KB's name). `pages.yml` is unaffected (it runs `dokkaGeneratePublicationHtml verifyDocsAggregate`).
- **Documents**: `CONTRIBUTING.md` lines 31, 47, 60, 67, 93, 103 (the shared-configuration paragraph, the toolchain sentence,
  the `-p build-logic` command, the four-lines Kotlin note, the Kotlin pin check, `BotToolsBuild.VERSION`); `CHANGELOG.md` line 14
  mentions the `build-logic` convention plugins; `docs/dashboards/systems.json` system `build-and-ci-skeleton` has `paths`
  starting with `build-logic` and `plannedBy.placement` "build-logic and .github"; its `workspace.dsl` entry
  `kbt.buildCi`.
- **Version**: `BotToolsBuild.VERSION` is `1.0.0-SNAPSHOT`; the version is set on every module through the plugin. After the
  move it is set in the library (for example `gradle.properties`).
- **Blocks it**: nothing outside the framework's own release; the framework is Gradle 9.7.1, and KB is on 9.7.1.

#### WebTools (JVM modules first; multiplatform modules wait)

- The three JVM modules (`webtools-udp`, `-scraping`, `-browser`) apply `webtools.kotlin-jvm-library`. They would apply the JVM
  library and publishing plugins. The two multiplatform modules (`webtools-http`, `webtools-feeds`) and the two `-commoncheck`
  modules (`webtools.kotlin-common-check`, a js-only check module per R-1088) wait for the multiplatform library plugin and a
  decision on the check-only plugin.
- **Values it sets**: Java floor 11 (the default); test package root `com.spartanlabs.testing` with no suffix; repository
  URL and default branch `master`; POM texts. Versions per module (`2.0.1a`, `1.0.0a`) stay in each module, so the group and
  version cannot be set once at the root only.
- **Arriving for the first time**: Kotlin 2.2.0 to 2.5.0 and language/API version 2.2 to 2.5 (WebTools' consumers' Kotlin is not
  recorded here; its modules publish at the default language version today); a JDK 21 toolchain (it has none; the README says
  "Building needs a JDK 17 to 26"); detekt; explicit API mode in the three JVM modules (not set in the plugin or the modules);
  the ABI check and committed dumps (WT's JVM plugin has none; its multiplatform plugin does); the logging-backend check
  (WebTools modules `api(slf4j-api)` and test with logback, so it should pass) and the release-metadata check; `reportUndocumented`
  and `failOnWarning` it already has; the JUnit BOM and launcher; `verifyJavaFloor` it already has; the Java floor check
  gains the umbrella-tolerant source clause.
- **Removed**: `webtools.kotlin-jvm-library`, `webtools.published-library`, `WebToolsBuild`, `VerifyJavaFloor`, `JavaFloorScan`;
  the `webtools-udp` port lock stays in that module's build file (it is not in `build-logic`).
- **Foojay**: 0.8.0 in settings; the toolchain setting needs a resolver that can provision JDK 21, so the resolver version is
  one to bump.
- **Workflows**: `ci.yml` has one job, `docs` (`API docs (Dokka)`); its comment says "build and test jobs are left to issue
  #58". `pages.yml` sets `pages: write` and `id-token: write` at workflow level, so the `build` job inherits them. Neither
  names `build-logic`.
- **Documents**: README sections "Shared build logic" and "Java floor" (lines about `WebToolsBuild.JAVA_FLOOR`, `build-logic`
  tasks `:build-logic:test`, `:build-logic:fixturesPublicationCheck`, `:build-logic:integrationTest`, line 719-802);
  `docs/dashboards/systems.json` system `gradle-build` (function text names "the included build-logic build whose four
  convention plugins", paths include `build-logic/`) and system `js-commoncheck` (path
  `build-logic/src/main/kotlin/webtools.kotlin-common-check.gradle.kts`), with `gradle-build/` and `js-commoncheck/` boards.
- **Blockers**: the multiplatform library plugin for `webtools-http` and `-feeds`; `webtools-http` has a hand-built
  test-fixtures variant (`testFixturesJar`, two consumable configurations, an `adhocSoftwareComponent`, a compilation
  `testFixtures`) that no plugin covers and that the multiplatform plugin would have to leave alone; `webtools-http`'s check
  depends on a task of the included build (`gradle.includedBuild("build-logic").task(":fixturesPublicationCheck")`), which would
  have no included build to depend on.

#### MyGameTools (most value changes; JVM only)

- Applies `gametools.published-library` (which applies `gametools.kotlin-library`) to `gametools-core`, `-net`, `-world`, and
  the `gametools` umbrella. All four are JVM modules; no multiplatform blocker.
- **Values it sets**: toolchain 23 (default 21; the library may keep 23); Java floor: none today, so it chooses one (the
  organization floor is 11, R-1097); test package root `com.spartanlabs.gaming.testing` with no suffix (this puts the
  segment `testing` inside the library's package, a shape the setting must allow); the Gaming theme (two logos, an HTML footer);
  repository URL under `SpartanLabsGaming`, default branch `master`; group `io.github.spartanlabsgaming` (not the framework's
  `io.github.spartanlaboratories`; the plugins must not assume the framework's own group); the umbrella checks on with three
  modules.
- **Arriving for the first time**: Kotlin 2.2.0 to 2.5.0 (and the serialization plugin, which `gametools.kotlin-library`
  applies to every module); explicit API mode (MGT has none; its public declarations carry no `public` modifier, for example
  `annotation class SupportedExtension`); the ABI check and dumps; detekt; a Java floor and `verifyJavaFloor`; `-Xjdk-release`;
  logging-backend and release-metadata checks; `reportUndocumented` and `failOnWarning` (MGT sets neither, although R-1019
  requires `failOnWarning` on every Dokka configuration); Dokka 2.2.0 to 2.3.0; vanniktech 0.36.0 to 0.37.0; JUnit BOM and
  launcher; the missing `gatingTest` and `uatTest` tasks (seven instead of five).
- **Its own, not in the framework**: `GameServerPortsLock` (a single-permit `BuildService` that serializes tasks which bind the
  fixed game-server UDP port) and its wiring (`tasks.test { usesService(gameServerPortsLock) }`, and `usesService` on the
  `integration`, `e2e` and `nonfunctional` tasks); it stays in a small remaining build logic or moves into the module build
  files, as WebTools keeps its `webtools-udp` port lock in that module. The framework's test-set tasks must therefore be
  reachable by name from the module script (WT does this: `tasks.named<Test>("integrationTest") { usesService(...) }`).
- **Dependencies of the plugin itself**: `gametools.kotlin-library` adds `api` dependencies to every module
  (`io.github.spartanlaboratories:GeneralTools:2.2.0`, `kotlinx-serialization-json:1.7.3`, `slf4j-api:2.0.16`). These are the
  library's own and move into its module scripts or its catalog.
- **Workflows**: `ci.yml` has five jobs (`fast-tests`, `integration-tests`, `docs`, `assemble`, `build-logic-tests`); the
  `build-logic-tests` job runs `./gradlew :build-logic:integrationTest` and goes; `assemble` names
  `:gametools:verifyUmbrellaSourcesJar :gametools:verifyUmbrellaJavadocJar`, which keep their task names. `release.yml` holds
  `contents: write` at workflow level and creates the GitHub Release; `pages.yml` sets `pages: write` and `id-token: write`
  at workflow level. Actions are pinned by major tag (`@v4`), JDK 23.
- **Documents**: `README.md` lines 344-349 ("The `build-logic` convention plugins carry their own integration check ...
  `./gradlew :build-logic:integrationTest`") and 385; `CONTRIBUTING.md` lines 39-40; `CHANGELOG.md` lines 156, 170, 276 name
  the plugins in history entries; `docs/dashboards/systems.json` system `gradle-build` (function text "the included
  build-logic build whose two convention plugins", `toolchain` text, path `build-logic/`) and its `gradle-build/` board.
- **Blockers**: none structural. The `SupportedExtension` copy in `gametools-core` (package `com.spartanlabs.gaming.annotation`,
  targets `CLASS`, `FUNCTION`, `PROPERTY`, `CONSTRUCTOR`, `TYPEALIAS`) would be replaced by the markers module's
  `com.spartanlabs.annotation.SupportedExtension`: a package change that appears in the library's ABI.

#### GeneralTools (waits for the multiplatform library plugin)

- One multiplatform module (`GeneralTools`: jvm, js, wasmJs), whose `generaltools.kotlin-multiplatform-library` applies the
  Kotlin Multiplatform plugin, `generaltools.published-library` and `generaltools.test-sets`. It moves only when the
  multiplatform library plugin exists; the JVM library plugin does not apply.
- **Things the multiplatform plugin would have to take that the JVM plugin does not**: three targets, `js { nodejs() }` and
  `wasmJs { nodejs() }`; Kotlin's own `abiValidation()` with a klib dump (the JVM plugin's ABI check is for one JVM target);
  language/API 2.2 (`kotlin-floor`) while the compiler is 2.4.21; `coreLibrariesVersion` handling for the web stdlib; the
  `kotlin-stdlib` requirement from common code; `TargetJvmVersion` set by hand; `-PtestLevel`.
- **Values it would set**: Java floor 17 (above the framework's default 11, allowed by R-1097); Kotlin language/API 2.2;
  the package pattern `com.spartanlabs.testing.<set>.*`; repository URL; no default branch for source links (it has no site, so
  no Dokka theme and no source links today).
- **Arriving for the first time**: Gradle 9.7.1 (the wrapper is 9.0.0); detekt; the logging-backend, Java-floor and
  release-metadata checks (the planned `java-floor` unit would add `verifyJavaFloor`); a Dokka theme, a project site and a
  Pages workflow (R-104 applies; the repository has no `website/`, no `docs/dokka`, no Pages workflow and no Dokka CI job).
- **Its own**: the rehearsal repository (`rehearsal`, `deleteRehearsalRepository`, `Rehearsal.kt`), the catalog string-API helper
  (`Catalog.kt`, because a precompiled script plugin cannot use the typed accessors), `-PtestLevel`, and build-logic's tests wired
  into `check`. Its catalog is the single source for the plugins' versions; the framework's published catalog would sit beside it.
- **Workflows**: `.github/workflows/Build.yml` is one job, `on: [push]`, JDK 17, `gradle/actions/setup-gradle@v6` with
  `cache-provider: basic`, `./gradlew build`.
- **Documents**: `README.md` lines 88 and 101-113; `CHANGELOG.md` lines 26-27; `docs/dashboards/systems.json` systems
  `build-logic` and `java-floor` (both `planned`), with `gradle-build/` board.
- **`@SupportedExtension`**: its copy is in `src/commonMain/kotlin/generaltools/SupportedExtension.kt` (package
  `com.spartanlabs.generaltools`, targets `CLASS`, `FUNCTION`, `PROPERTY`, `TYPEALIAS`: no `CONSTRUCTOR`) and is used in
  `commonMain` (`geometry/arithmetic/Arithmetic.kt`, `ExperimentalForInheritanceGeneralToolsApi.kt`). A markers module with only
  a JVM target cannot serve common code compiled for js and wasmJs; GeneralTools needs markers with those targets, or it keeps
  its own copy.
- **Blockers**: the multiplatform library plugin; markers with js and wasmJs targets; the Gradle wrapper; the uncommitted state of
  its own convention-plugins work (issue 25) so far.

### 6. Organization rules and documents that name per-repository build logic

Read from `D:/Documents/Programming/.github` with the fetch script and by search; stated as facts.

- **R-1091 (Convention plugins)**, in R-133 (Multiplatform libraries), `policy/build/multiplatform.md`: "Every multiplatform
  library keeps its shared build configuration in convention plugins, in a `build-logic` build that the repository's settings
  include." It is the only policy file that contains the string `build-logic`. It covers multiplatform libraries only; no rule
  requires a JVM library to have a `build-logic`.
- **R-134 (The Java floor)**, `policy/build/jvm/java-floor.md`: R-1096 "A floor apart from the toolchain", R-1097 "No repository
  sets a floor below 11", R-1098 (the worked example): "WebTools: one constant sets the Kotlin `jvmTarget` and `-Xjdk-release`,
  the floor is published as the `TargetJvmVersion` attribute, and a `verifyJavaFloor` task guards it in `check`." It names
  WebTools' build logic as the example. KotlinBottools' floor is 21, which R-1097 allows.
- **R-1017 (Generating the documentation)**, in R-104 (Dokka and project sites), `policy/documentation/dokka.md`: "In a build
  with a convention plugin for published modules, apply Dokka there, so that every published module gets it the same way";
  "Aggregate the modules of a multi-module build into one Dokka publication at the root project"; "Keep the Kotlin plugins on the
  root project's plugin classpath with `apply false`." **R-1018 (The javadoc jar)**: "Every convention plugin that configures
  publishing sets this, a multiplatform one included." **R-1021 (Branding)**: "In a multi-module build, apply the theme in each
  module's Dokka configuration as well as at the root." R-104 names MyGameTools as its worked example. The root-level lines
  (aggregate, `apply false`) are the ones no framework plugin covers, so the rule's text on them stays true after a move.
- **R-1019 (Continuous integration)**: "Every Dokka configuration, the root aggregate and each module, sets
  `dokkaPublications.configureEach { failOnWarning.set(true) }`." MyGameTools sets it in neither the module convention nor the root.
- **R-30 (Logging)**, R-1085: "A library publishes no logging backend among its dependencies. logback is the backend for tests."
  It is the rule the logging-backend check enforces; only KotlinBottools checks it.
- **R-12 (Testing - Named Test Sets)**: package segments `testing.<set>` per set, tests on the JVM use JUnit 5 "and MockK for
  mocks", and "Never run a test suite that belongs only to a module the change leaves untouched ... A module whose code is
  untouched (say, only its build file moved onto shared build logic) is proven unaffected by other means, such as identical
  published output". This governs how a library's own move is verified: by identical published output, not by running suites of modules the move leaves untouched.
- **R-133 (Multiplatform libraries)** also requires, for multiplatform libraries: a version catalog (R-1093), Gradle 9 or later
  (R-1092), publishing and signing through vanniktech (R-1094), a shared core module `<library>-core` (R-1090), and at least one
  non-JVM compile target (R-1088). GeneralTools is the multiplatform library that these apply to now.
- **Other documents that name per-repository build logic**: each library's `docs/dashboards/systems.json` (listed above). The
  dashboard plan rules in the organization's global configuration list `build-logic/` among build files; that content would not
  change.
- `design/architecture/api.md` (R-132) names MyGameTools, WebTools and GeneralTools as libraries but not their build logic.

### 7. CI and Pages workflows of the four repositories, as precedents

| Item | KotlinBottools | WebTools | MyGameTools | GeneralTools |
|---|---|---|---|---|
| Files | `ci.yml`, `pages.yml`, `release.yml`, `secret-scan.yml` | `ci.yml`, `pages.yml` | `ci.yml`, `pages.yml`, `release.yml` | `Build.yml` |
| Branch | `main` | `master` | `master` | all pushes |
| Gradle command in CI | `./gradlew build`, then `publishToMavenLocal`, then a shell check of the published files (`.jar`, `-sources.jar`, `-javadoc.jar`, `.pom`, `.module`) of all six artifacts | `./gradlew dokkaGeneratePublicationHtml` only | `componentTest deterministicTest`; `integrationTest e2eTest nonfunctionalTest`; `dokkaGeneratePublicationHtml`; `assemble :gametools:verifyUmbrella*`; `:build-logic:integrationTest` | `./gradlew build` |
| Dokka job (R-1019, R-104) | job `API docs (Dokka)`: `./gradlew dokkaGeneratePublicationHtml --stacktrace` | job `docs`, name `API docs (Dokka)`, same command | job `docs`, same name and command | none |
| Tests by set | `build` runs `test` (every set) on the modules; build-logic's own sets run in a separate job: `-p build-logic test integrationTest e2eTest nonfunctionalTest` | none ("build and test jobs are left to issue #58") | fast job (component, deterministic) and slow job (integration, e2e, nonfunctional) | none beyond `build` |
| Actions pinning | six full commit SHAs with the tag in a comment; `WorkflowsAgreementGatingTest` asserts it | major tags (`@v7`, `@v6`, `@v5`) | major tags (`@v4`) | major tags (`@v7`, `@v6`) |
| Java | Temurin 21 | Temurin 23 ("The JDK that runs Gradle; the build accepts 17 to 26") | Temurin 23 | Temurin 17 |
| `setup-gradle` | `v5.0.2` commit, comment: "MIT; v6 bundles a separately licensed caching component" | `v5`, same reason in a comment | `v4` | `v6` with `cache-provider: basic` |
| Permissions and concurrency | `permissions: contents: read`; `concurrency` group per ref, cancel only on pull requests; `timeout-minutes` 30/60 | same shape, no timeout | same shape, no timeout | `contents: read` only |
| Required checks | the three job names in the file comment, as a ruleset on `main`; no `paths` filter, no `if:` (a skipped workflow leaves required checks pending) | not stated | not stated | not stated |
| Pages | `pages.yml`: job `Build site` (contents read) and job `Deploy to GitHub Pages` (`pages: write`, `id-token: write`); runs `dokkaGeneratePublicationHtml verifyDocsAggregate`; assembles `_site` from `website/`, `docs/brand` under `assets/brand/`, `build/dokka/html` under `api/`; fails if `index.html` is missing; `.nojekyll`; `upload-pages-artifact` with `include-hidden-files: true`; `concurrency: pages`, `cancel-in-progress: false` | workflow-level `pages: write`, `id-token: write` (so `build` inherits them); same assembly; no fallback search | workflow-level `pages: write`, `id-token: write`; same assembly, with a fallback `find` for the Dokka output | none; no `website/` |
| Release | `release.yml` verify only; builds the tag and runs `verifyReleasableMetadata` with the release tag; tag patterns `v1.2.3`, `1.2.3`, with a lettered suffix; `contents: read` | none | `release.yml` verifies and creates the GitHub Release (`contents: write`); tags `v*` | none |
| Secret scan | `secret-scan.yml`: pinned gitleaks with a checksum and a canary | none | none | none |

Only KotlinBottools' `pages.yml` meets R-1020's permission rule (the deploy scopes on the deploy job only). KotlinBottools'
`ci.yml` is the closest precedent for this repository: a build job that also publishes to Maven Local and inspects the published
files, a Dokka job, and a TestKit job for the tests that start nested builds. GeneralTools publishes no site.

### 8. Recent intent, from `git log` on each `build-logic`

- **KotlinBottools** (11 commits, 2026-12-03 to 2026-12-05): `2b5a88d` added `build-logic` with the plugins, the check tasks and
  their tests; `e057516` the six-module build and the stability markers; `44123a7` the umbrella with its strict pins and jar
  guards; `0ffbc55` the Java-floor integration test and deterministic tests of the scans' helpers; `e1c5bb5` "fix(build): check
  only a module's Kotlin files in the Java floor check" (body: "A placeholder file in a module with no source failed the check
  with 'no class to verify'"), so the `sources` input is restricted to `**/*.kt`; `958de7e` POM, site-link and Pages-folder tests.
  Why it looks as it does: it was written as one build for six modules in one repository with an umbrella, in a few days, with every
  check made generic enough to test in isolation.
- **WebTools** (6 commits): `c1fa76e` added `build-logic` (Issue #61); `a96d969` "compile every module to the Java 11 floor and
  guard it with verifyJavaFloor (Issue #47)" with the reason in its body: "Class files followed the build JDK, so a release built
  on JDK 23 shipped Java 23 bytecode that consumers on older JVMs could not load. The floor is now one constant,
  `WebToolsBuild.JAVA_FLOOR`, which both library convention plugins use for jvmTarget, -Xjdk-release, Java compatibility and the
  TargetJvmVersion attribute"; `e007cdd` the common-check plugin (Issue #62); `025b245` test-fixtures variant and its
  publication check (Issue #63); `f2ca518` Dokka as the javadoc jar and the CI gate (Issue #99). KotlinBottools' floor check is a
  copy of WebTools' from `a96d969`, extended with `sources`.
- **MyGameTools** (8 commits): `f272f55` split the single module into `gametools-core`, `-net` and the umbrella, "Shared build
  config moves into a build-logic/ included build with two convention plugins"; `235810e` "apply Kotlin & Dokka from the root so
  module Dokka renders" (issue #40, the empty-javadoc fix); `476bd21` TestKit coverage for the umbrella's documentation jars;
  `304e8c8` and `8981222` the Gaming theme and brand.
- **GeneralTools** (2 commits on this branch): `40535bc` "keep the shared build configuration in convention plugins" and
  `6139d73` "generate the javadoc jars with Dokka and define the rehearsal repository" (issue 25, in progress, with uncommitted
  work in the tree). The catalog (issue 24) preceded it.
- In all four, the convention plugins were extracted from a root build script, in the order: tests and publishing first, then the
  Java floor and Dokka, then the checks. The libraries' conventions are copies of one another that have drifted (versions,
  the test package pattern, the number of test tasks, which checks exist). The framework's source is the newest and most complete
  copy.

## How comparable projects do it

The comparison here is among the organization's own four builds.

| Aspect | KB | WT | MGT | GT |
|---|---|---|---|---|
| Plugin split | kotlin-library, published-library | kotlin-jvm-library, kotlin-multiplatform-library, kotlin-common-check, published-library (neutral about the platform) | kotlin-library, published-library | kotlin-multiplatform-library, published-library (neutral), test-sets |
| Platform-specific publishing call | inside published-library (`KotlinJvm`) | in each library plugin (`KotlinJvm` / `KotlinMultiplatform`); published-library is platform-neutral | inside published-library (`JavaLibrary`) | in the library plugin (`KotlinMultiplatform`); published-library is platform-neutral |
| Constants | `BotToolsBuild` object | `WebToolsBuild` object | literals in scripts | `GeneralToolsBuild` object and the catalog |
| Versions | literals in `build-logic/build.gradle.kts` | literals | literals | the version catalog, via the string API |
| Test sets | tasks per set | tasks per set | five tasks | `-PtestLevel` |
| How the Java floor is set | one constant, four places | one constant, four places (R-1098's example) | none | one constant, two places |
| Own tests of the build logic (test classes) | 13 component, 4 deterministic, 11 integration, 4 e2e, 2 nonfunctional, 3 gating | 4 component, 2 deterministic, 10 integration, 4 e2e, 4 nonfunctional, 2 gating | 2 integration | 5 (component, deterministic, integration) |

WebTools' two library plugins keep the publishing call per platform because "`mavenPublishing { configure(...) }` is a per-platform
call, KotlinJvm versus KotlinMultiplatform" and "that call needs the platform's plugin applied first" (WT `webtools.published-library`
header and GT `generaltools.kotlin-multiplatform-library` comment). KotlinBottools' plugin is the one that puts it in the
publishing convention. Both forms exist among the four builds; which one the framework takes is the publishing plugin's shape, settled separately.

## Pitfalls & regrets

- **Drift is the main cost.** The four copies already disagree on versions, on the test package, on the floor and on which checks
  exist; the same fix (for example the source-less module case, `e1c5bb5`) was made in one copy only. A move onto the framework
  ends that, but each library meets the framework's defaults all at once.
- **The checks need a publication.** `verifyJavaFloor` fails on "no library variant to verify in the Gradle Module Metadata"
  without one, and `verifyReleasableMetadata` fails on "no library variant to verify". They cannot run on a module that applies
  the JVM library plugin alone. A module with no class and no source (the umbrella) needs KB's `sources` clause.
- **Applied to the framework's own plugin modules.** The publishing plugin's checks would run on the framework's own modules if
  those apply it. `verifyJavaFloor` checks the runtime classpath's classes against the floor; whether the Kotlin Gradle plugin,
  Dokka and detekt jars on a Gradle plugin module's runtime classpath are at class-file major 55 or lower was not checked here
  (see Gaps).
- **Hard-coded names in the checks.** KB's tests assert the check messages and the report paths. The task names are Stable Core
  from 1.0.0 together with the plugin ids; the report paths and message texts are not stated to be, and a library's CI or tooling
  that reads them would depend on them.
- **Module folder equals module name.** KB's umbrella checks assume `<root>/<module>/src/main/kotlin` and Dokka's `<module>/index.html`.
  A library that moves a project directory (`projectDir`) breaks both; KB's gating test asserts "the settings move a project
  away from its folder" is false.
- **Test package.** MGT's `com.spartanlabs.gaming.testing.<set>` and the others' `com.spartanlabs.testing.<set>` are not one
  pattern; a single root setting that appends `.<set>.*` fits three of four, and a library suffix (KB's `bottools`) is a fourth
  variant. R-12's own example puts `testing.<set>` after the library's package.
- **Dokka's classloader.** KB, WT and MGT each carry a long comment about why the Kotlin plugins are `apply false` on the root
  (Gradle #25616 and #35117). A library that moves keeps the lines; if the framework's plugins carry the Kotlin Gradle plugin
  as their own dependency, the version on the root's classpath and the version on the modules' classpath have to be the same
  jar, which is a matter of the library's setup, settled separately.
- **Umbrella construction is not a check.** Taking only the two checks leaves about fifteen lines of identical construction in two
  umbrellas.
- **Names**: the required-check names in KotlinBottools' ruleset are asserted by a gating test and by the ruleset; changing the
  CI job list needs both.
- **Docs drift**: MGT's umbrella POM description still lists "gametools-core, gametools-net" although it re-exports three modules.

## Recommendation for this repository

1. **Split by what each convention needs from the project, following KotlinBottools' file boundary.**
   - **base**: toolchain and Java floor *settings* and the toolchain call (through `pluginManager.withPlugin` for the Kotlin
     plugin, so it does not require one); detekt with the baseline resource and the optional library file; the seven named test
     sets, with a registration function that takes `classesDirs` and `classpath` (as `registerTestSetTasks` already does) so a
     multiplatform plugin can pass the jvm test compilation's, and with the lifecycle `test` as a separate step; the JUnit and
     logback test dependencies; `useJUnitPlatform()`.
   - **jvm**: Kotlin/JVM; language/API version (default 2.5); `jvmTarget`, `-Xjdk-release` and Java compatibility from base's floor;
     explicit API; the ABI check and the opt-in marker; the detekt per-compilation `check` wiring (written over
     `kotlin.target.compilations`, which for a multiplatform plugin means every target's compilations).
   - **pub**: Dokka (theme, `failOnWarning`, `reportUndocumented`, language/API following the library's setting, source links),
     `KotlinJvm(JavadocJar.Dokka(...), SourcesJar.Sources())` through whichever shape the publishing plugin takes for its platform call, `publishToMavenCentral`,
     `signAllPublications`, coordinates from `group`/`project.name`/`version`, the POM; `verifyJavaFloor`,
     `verifyNoLoggingBackend`, `verifyReleasableMetadata` and the two umbrella checks, wired to `check` and (the metadata check)
     to every `AbstractPublishToMaven`.
   Reason: the first two need only the project; the checks read published artifacts (`GenerateModuleMetadata`, the jar, the
   resolved runtime classpath), which is what the publishing plugin owns. Put the logging check in **jvm** instead only if a
   module that is not published should have it.
2. **Take the generic forms of the checks**: `VerifyJavaFloor` with `sources` (KB's); `VerifyNoLoggingBackend` with an additive
   `barredModules`; `VerifyReleasableMetadata` with a release-tag property name and `strictEdges` as settings; the umbrella
   checks in KB's derived-expectation form, with `modules`, `rootDirectory` and `sourceFiles` from the library's settings. Pass the
   jars and classpaths in, as KB and WT already do, so the same task types serve a multiplatform jvm target.
3. **Settings the survey shows are needed** (beyond those listed as requirements): the test package root *and* a library suffix
   (or one pattern with `<set>` as the variable part); the Dokka theme as a list of assets (MGT has two logos); the Dokka
   footer as raw HTML; the Dokka default branch; the POM `organization` URL (SpartanLabsGaming differs); the toolchain
   independent of the floor; the release-tag property name; `barredModules` additions; and umbrella modules.
4. **Do not take**: KB's `isolated.rootProject.projectDirectory.file("config/detekt/detekt.yml")` as a required file (the
   default makes it optional); KB's `BotToolsBuild.GROUP`/`VERSION` constants (Gradle's own `group` and `version`); MGT's inline
   guards; WT's `Verify` copy without `sources`.
5. **Leave to each library, and document as the library's root block**: the root Dokka aggregate and its theme, `apply false`,
   `verifyDocsAggregate`, foojay, the wrapper and the Dokka V2 properties. Write the library setup so those lines are
   what a library copies; consider whether a documented snippet or a published sample is enough.
6. **Dogfood note for this repository's own CI**: copy KotlinBottools' `ci.yml` shape (a build job that publishes to Maven Local
   and inspects the files, a Dokka job, a nested-build job split by test set) and its `pages.yml` (deploy scopes on the deploy
   job only), with `setup-gradle` kept on the MIT-licensed v5 line as KB, WT do; keep the three job names stable and
   required.

## Load-bearing claims

The mapping rests on the code of the four repositories (cited by path above, not listed here). These claims are about outside tools
and are stated by those repositories' own comments; none was re-verified against the tool's own documentation.

1. A multiplatform JVM target does not write `org.gradle.jvm.version` unless the attribute is set on the target; this is why
   a multiplatform plugin must set `TargetJvmVersion` by hand while the JVM plugin gets it from the Java compatibility settings.
   Source: WebTools `build-logic/src/main/kotlin/webtools.kotlin-multiplatform-library.gradle.kts` at `3cbbd37`: "A multiplatform
   jvm() target writes no org.gradle.jvm.version unless the attribute is set on the target."
   (https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37/build-logic/src/main/kotlin/webtools.kotlin-multiplatform-library.gradle.kts).
2. A multiplatform jvm target has no `JavaCompile` task, so there are no Java compatibility settings to match. Source: the same
   file: "A multiplatform jvm() target has no JavaCompile task, so there are no Java compatibility settings to match."
3. Dokka and the Kotlin Gradle plugin must share one plugin classloader on the root project, or the aggregate renders every module
   empty (Gradle issues 25616 and 35117). Source: WebTools `build.gradle.kts` at `3cbbd37`: "Dokka and the Kotlin Gradle plugin must
   share ONE plugin classloader: without the Kotlin plugin on the root classpath, Dokka (applied here) would sit in the root
   classloader while the Kotlin plugin (applied to the modules by the convention plugins) sat in per-module child classloaders".
   (https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37/build.gradle.kts). Also stated in R-1017 of the organization's
   `policy/documentation/dokka.md`: "Without this, Dokka and the Kotlin Gradle plugin load in different classloaders and the
   modules render empty."
4. vanniktech's `mavenPublishing { configure(...) }` is a per-platform call that needs the platform's Kotlin plugin applied first.
   Source: GeneralTools `generaltools.kotlin-multiplatform-library.gradle.kts` at `6139d73`: "The Kotlin plugin comes first: the
   publishing plugin's configure(...) below needs it applied. java-library cannot be applied beside it (an error on Gradle 8.7 and
   later)."
   (https://github.com/SpartanLaboratories/GeneralTools/blob/6139d73/build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts).
5. `-Xjdk-release` is experimental and must equal `jvmTarget`. Source: WebTools `webtools.kotlin-jvm-library.gradle.kts` at
   `3cbbd37`: "The flag fails without jvmTarget set to the same value, because the Kotlin Gradle plugin always passes its own
   -jvm-target" and "-Xjdk-release is an experimental flag that Kotlin does not promise on every JDK distribution; verifyJavaFloor
   is the backstop."
   (https://github.com/SpartanLaboratories/WebTools/blob/3cbbd37/build-logic/src/main/kotlin/webtools.kotlin-jvm-library.gradle.kts).
6. A project that declares any repository ignores the settings' repositories, and the Kotlin plugin adds project repositories of
   its own on a multiplatform build. Source: GeneralTools `generaltools.published-library.gradle.kts` at `6139d73`: "Declared in
   the project, not the settings: the Kotlin plugin adds project repositories of its own (Node.js and Yarn), and a project that
   declares any repository ignores the settings' ones."

## Gaps

- **GeneralTools is in flux.** Its `build-logic` has uncommitted edits and untracked tests; its issue-25 plan and consequences were
  not read. What I describe is the working tree on 2026-12-06. Its `java-floor` and `build-logic` systems are `planned`.
- **Not checked: whether the framework's own plugin modules pass the checks they ship.** Applying the publishing plugin's
  `verifyJavaFloor` (floor 11) to a Gradle plugin module puts the Kotlin Gradle plugin, Dokka, detekt and the publishing plugin on
  its runtime classpath; their class-file versions were not read. This bears on whether the framework's modules can apply their own
  publishing plugin at the default floor.
- **Not checked: whether the Dokka V2 `gradle.properties` flags are still required under Dokka 2.3.0.** All of KB, MGT and GT set
  them; WT does not and builds Dokka output. If Dokka 2.3.0 defaults to V2, a library need not keep them; R-1017 says "Use Dokka 2
  in its V2 plugin mode".
- **Not read in full**: the bodies of KB's integration and end-to-end tests (read by names and class headers only); WebTools'
  `FixturesPublicationEndToEndTest` (names only); the second half of MyGameTools' `UmbrellaArtifactAggregationTest`; the
  libraries' `docs/plans` for planned changes to their build logic other than GeneralTools' unit titles.
- **Not established**: which consumers (MyGameClient, MyGameServer) import `SupportedExtension` from MyGameTools (searched
  `MyGameServer`, `MyGameClient`, `MyGameTools` source: no use outside `MyGameTools`' own `gametools-core`); WebTools has none.
- **Not established**: whether KotlinBottools' ruleset requires exactly the three job names (stated in `ci.yml`'s comment and
  asserted by `WorkflowsAgreementGatingTest`; the ruleset itself was not read from GitHub).
- **Not established**: where KotlinBottools' gating tests will run after `build-logic` is gone, because they read `build-logic/`
  and the root scripts through system properties set in `build-logic/build.gradle.kts`. A home has to be chosen in its move.
- **The Kotlin version and the serialization plugin**: the framework carries the Kotlin Gradle plugin 2.5.0; KB's `bottools-stats`
  and every MGT module apply `org.jetbrains.kotlin.plugin.serialization`, a separate artifact at the same version. How a library
  obtains that version (from the framework's catalog, or by its own pin) is not decided by what I read; the catalog "holds only
  the versions the conventions use", which may not include it.
- **Evidence is thin for**: the claim that MGT's modules never import anything the framework's JVM plugin would hide; the
  statement that the WebTools JVM modules' consumers read Kotlin 2.2 language metadata (WebTools publishes at the compiler's
  default language version today, which I took to be 2.2 from the compiler version; not read from published metadata).
