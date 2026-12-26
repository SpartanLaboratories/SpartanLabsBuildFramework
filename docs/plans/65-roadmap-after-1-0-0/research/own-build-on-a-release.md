# Findings: this repository's modules on a release of the framework

Answers question [1](README.md#1-which-of-this-repositorys-conventions-can-a-release-take-over) of the research index.
Read and run on 2026-12-25 at `988ddea`.

**In short.** Every module of this repository but the markers can be built by a release today or after one addition to
the publishing plugin. At `1.0.0` the JVM library plugin takes the two test modules, and the compile, analysis and test
half of the three plugin modules and of the catalog's tests. Once the publishing plugin accepts a Gradle plugin module
and a version catalog ([`publishing-a-plugin-and-a-catalog.md`](publishing-a-plugin-and-a-catalog.md)), a release builds
and publishes all four of the framework's published modules, and the files are the same byte for byte. The markers wait
for the multiplatform plugin, except for detekt and the toolchain. The release is best named by the import of the
released catalog in the settings: the README gives a library that way, and Dependabot moves that line today.

## How it was tried

- Copies of the tracked files of `main`, outside the checkout, on Windows with Gradle 9.7.1 and JDK 21. The Gradle home
  held no signing key and no credentials. Nothing was uploaded.
- **At `1.0.0`**: the plugins and the catalog as Maven Central serves them. The SHA-1 of the catalog file and of the
  three plugins' jars equals the one Maven Central states beside each.
- **On a trial release**: the framework's own source with the publishing plugin extended by the two kinds of module,
  published to a folder under a version of its own. The six modules below, still at `1.0.0`, were then built by it.

## 1. At `1.0.0`

| What was tried | Result |
|---|---|
| `test-harness` and `acceptance-tests` on the JVM library plugin, by catalog alias, with the root's `apply false` line | Both resolve, compile and test. The sources have no explicit visibility in 20 places, no API dump, and 344 and 57 detekt findings, almost all on line length and raw strings, so each module switches the library-only conventions off or meets them. The plugin's `test` task runs every set, those that start nested builds too, so the modules leave these out of it as `build-logic` does today |
| The end-to-end set of `acceptance-tests` for the catalog, the base plugin and a library's release, its tests on the released plugin | Passes |
| The framework's own catalog imported in this build's settings, as the README tells a library to, in place of a pin of its own | The same as with a pin of its own: both modules compile and test through `alias(spartan.plugins.build.jvm.library)`, with the same three failures, and `build-logic`'s own tests pass. One line in the settings then names the release for every plugin (section 5) |
| The same build with the script of this repository's CI that puts a mirror of Maven Central first (`.github/gradle/maven-central-mirror.init.gradle.kts`) | The catalog, the plugins and their metadata are asked of the mirror, which holds `1.0.0` |
| The base plugin alone on `markers-core`, beside `build-logic`'s multiplatform convention | Works. The toolchain line and the detekt region, 17 lines, leave the convention, and detekt's analysis of both JVM compilations runs on `check` |

The only tests that fail read a build script's text: `TestSetsGatingTest` compares the `testSets` line with the test
folders, `AcceptanceModuleGatingTest` and `MarkersPublicationGatingTest` read the `plugins` block. A module on the
released plugin has all seven sets and no such line.

## 2. On a release that publishes the two kinds

| What was tried | Result |
|---|---|
| `check` of `build-base`, `build-jvm-library` and `build-publishing` | The Java floor, the logging, the API, the detekt and the plugin validation checks pass with no change to a source file. Of 355 tests three fail, the `TestSetsGatingTest` of each module |
| `check` of `build-catalog` | Its tests alone have Kotlin, so the released plugin asks for an API dump of a module with no API, and detekt finds two things in the tests. The release-metadata check has no rule for a catalog, which the addition has to give it |
| The integration sets of the three modules, which start nested builds | All 106 tests pass |
| The end-to-end set over the files the trial release published | 71 of 72 tests pass. The one that fails finds the plugin markers' POMs without a name, which the addition has to fill; with that filled, the marker, plugin and catalog classes all pass |
| The files the four modules publish | 21 files, each identical, byte for byte, to what `build-logic` publishes for the same source. For the three plugins' jars and sources jars that is also what Maven Central serves as `1.0.0` |
| The API reference over the modules, from the root script | 124 files, identical to those of today's build |
| An upload to Maven Central planned, not run, for a module on the released plugin beside `markers-core` on `build-logic`'s convention | Both plan in one build, so the one upload service a release needs is not split by the two sources of conventions |
| A release of `build-base` planned beside a mere upload of `build-publishing` | Refused by the released plugin |
| A release of `build-base` planned beside a mere upload of `markers-core` | Not refused: the markers are still on `build-logic`'s convention, which has no such guard ([#57](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57)) |

The JVM library plugin and the base plugin in the trial release are the source of `1.0.0`, unchanged since its tag, so
the first row holds at `1.0.0` as well: only the publication needs the addition.

What a plugin module's script then holds beside the released plugins: `java-gradle-plugin`, the settings, Gradle's own
Kotlin standard library as `compileOnly`, one compiler option (`-Xsam-conversions=class`), and this repository's two
conventions for its tests. Each of the three scripts is 13 lines longer than today. Nine of the values it sets are the
same in all three: the repository's address and branch, the first year, the footer, the Java floor, the two Kotlin
versions, the opt-in marker and the test filter.

The in-memory project tests that `build-base` holds pass with logback on their class path, where the released plugin
puts it. What stops them in the harness
([#38](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/38)) is the binding that issue names,
slf4j bound to logback for the harness's own tests (`test-harness/build.gradle.kts:57-66`), and not that logback is
there.

## 3. What leaves `build-logic`

`build-logic/src/main/kotlin` holds 1,096 lines, and its component and deterministic tests of the conventions about
2,000.

| Convention | Lines | Once a release takes it over |
|---|---|---|
| `kotlin-jvm` | 20 | Goes with the last Kotlin/JVM module |
| `plugin-module` | 72 | All but the standard library and the compiler option |
| `test-sets`, `TestSetsExtension.kt` | 166 | Go with the last module. The names of the sets that start nested builds stay |
| `publication`, `PublicationDefaults.kt` | 321 | Go with the last module, but for the repository the tests read from, about 80 lines |
| `multiplatform-library`, `markers-line`, `common-check`, `VerifySharedSources.kt` | 185 | Go with the markers |
| `nested-build-tests`, `TestKitHomeLock.kt`, `TestSet.kt` | 125 | Stay: how this repository's tests run |
| `GenerateBuildVersions.kt`, `CatalogNotations.kt` | 105 | Stay: build code of `build-base` alone |
| `RepositoryBuild.kt` | 102 | The constants of what stays |

## 4. What a release cannot build

- **`build-logic` itself.** It builds with Gradle's embedded Kotlin before any plugin of the root script is loaded, and
  it is the way back when no release can build this repository.
- **The release that first holds a capability.** A build uses only what is already published, so a new kind of module, a
  new setting or a new check reaches this repository's own modules one release late
  ([`self-hosting-gradle-mechanics.md`](../../1-jvm-build-framework/research/self-hosting-gradle-mechanics.md), section
  3.3).

## 5. What can name the release

| Where the version stands | What moves it | Verdict |
|---|---|---|
| The import of the released catalog in the settings, as `README.md:26-31` gives it to a library | Dependabot, with a pull request that changes the settings script alone. It parses a version there and rewrites it (claim 2), and two pull requests of that form were merged in other projects on 2026-12-23 and 2026-12-24 (claim 3) | Recommended. One line names the release for every plugin of the framework, `build-catalog` is used for what it is published for, and a fault in the way the README gives is met here first |
| A `[plugins]` entry in `gradle/build.versions.toml`, a catalog that the settings read from a file | Nothing today: GitHub refuses a pull request of Dependabot's that changes such a file. In the project that reported it every weekly run failed so, from 2026-11-17 to 2026-12-22 (claim 4) | It works in the build, with an entry for each plugin. It wins if this build is to depend on nothing of the released catalog, once GitHub accepts such a change |
| `gradle/libs.versions.toml` | — | No: `build-catalog` publishes every entry of that file |
| The `plugins` block of the root script | Dependabot reads one ([`self-hosting-gradle-mechanics.md`](../../1-jvm-build-framework/research/self-hosting-gradle-mechanics.md), F8) | It works, with a version for each plugin and no alias in the modules |

Dependabot's configuration names one dependency either way, so it moves nothing but the release. F8 of the parent
findings reads in Dependabot's source that it moves a `[plugins]` entry of such a catalog. The source does so since
2026-11-11; what GitHub answers to the change is not in it.

## 6. Not tried

- An upload. Maven Central's answer rests on the files being the same as those it took for `1.0.0`.
- This repository's CI, and Gradle's isolated projects over this repository's own build.
- A release on a newer Gradle or a newer Kotlin plugin than it was built against.
- Dependabot on this repository. Section 5 rests on its source and on what it did in other projects.

## Load-bearing claims

1. **Maven Central serves the artifacts this was tried with.** The SHA-1 it states for `build-catalog-1.0.0.toml` is
   `b875ac377794b0873718815e8f6aef6e1402ca11`, for `build-base-1.0.0.jar` `25ae585b40e9f865f497c4c0c43f0c2739ed754a`,
   for `build-jvm-library-1.0.0.jar` `92621521f74e548ba24dd14ea6d48b3518eb6acd` and for `build-publishing-1.0.0.jar`
   `484636fba405475a9ec55e6f67dec0cc88650a70`
   (<https://repo1.maven.org/maven2/io/github/spartanlaboratories/build-catalog/1.0.0/build-catalog-1.0.0.toml.sha1>,
   and the like for each jar). Read 2026-12-25.
2. **Dependabot reads and rewrites a version in a settings script.** Its parser covers settings scripts, and a quoted
   `group:artifact:version` after a parenthesis:
   `SUPPORTED_BUILD_FILE_NAMES = %w(build.gradle build.gradle.kts settings.gradle settings.gradle.kts).freeze` and
   `DEPENDENCY_DECLARATION_REGEX = /(?:\(|\s)\s*['"](?<declaration>#{PART}:#{PART}:#{VSN_PART})['"]/o`
   (<https://github.com/dependabot/dependabot-core/blob/b0eb876cc4a096fd7f215678eecf1f232f728673/gradle/lib/dependabot/gradle/file_parser.rb>).
   At `b0eb876`, 2026-11-11, and the same at `b6ba589`, 2026-12-23. Its updater rewrites every fetched file that is
   not a supporting one, settings scripts among them
   (<https://github.com/dependabot/dependabot-core/blob/b0eb876cc4a096fd7f215678eecf1f232f728673/gradle/lib/dependabot/gradle/file_updater.rb>,
   line 455).
3. **It does so today.** `io.ktor:ktor-version-catalog`, imported with `from("...")`, moved to 3.6.3 by Dependabot's own
   pull requests, each a change of one settings script: <https://github.com/nomisRev/OpenAPI-kt/pull/314>, merged
   2026-12-23, and <https://github.com/kartverket/geonorge-kartkatalog/pull/543>, merged 2026-12-24.
4. **GitHub refuses Dependabot's change to a catalog file that the settings declare.** "The request contains invalid or
   unauthorized changes", answered with status 400
   (<https://github.com/dependabot/dependabot-core/issues/16968>, open, of 2026-11-18). The log of the reporting
   project's run of 2026-12-22 still holds it (<https://github.com/TNG/ArchUnit/actions/runs/50994221068>).
