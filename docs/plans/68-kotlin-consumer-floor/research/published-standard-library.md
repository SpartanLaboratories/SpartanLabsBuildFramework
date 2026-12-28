# How a late setting decides the published Kotlin standard library

## Question

How can a setting that a build script may set at any point decide the version of `kotlin-stdlib` a Kotlin/JVM library
publishes, with the Kotlin Gradle plugin (KGP) 2.5.0 on Gradle 9.7.1? An answer must: read nothing while a plugin is
applied; change nothing when the setting is unset; let what the script states win (`coreLibrariesVersion`, a declared
`kotlin-stdlib`, `kotlin.stdlib.default.dependency=false`); publish one standard library in the POM and both module
variants; keep tests on `kotlin-test` 2.5.0; use public API; and work with the configuration cache and isolated projects.

## Bottom line

- Set KGP's own value, `coreLibrariesVersion`, from the setting, and only where the script left it at KGP's version.
  KGP then handles declared standard libraries, versionless Kotlin dependencies, `jdk7`/`jdk8` and the opt-out itself.
- On KGP 2.5.0 the moment is an `afterEvaluate` registered from inside an `afterEvaluate`. A `withDependencies` action
  registered after KGP's runs too late (observed), and a single `afterEvaluate` misses a setting that the script makes
  in its own `afterEvaluate` (observed).
- **That code alone breaks on KGP 2.5.20-Beta1**: the value becomes a `Property` that is final once read, so reading the
  old `String` and then writing it fails the build. Where the new `coreKotlinLibrariesVersion` property exists, give it
  a convention instead. Both paths were run.
- Declaring `kotlin-stdlib` from a provider is not enough: versionless Kotlin dependencies still publish a 2.5.0
  constraint. A version constraint cannot lower a version, and editing the published files cannot keep the POM, the
  module file and the class paths in step.
- With the setting at 2.3.0: main, runtime and published metadata move to 2.3.0; tests stay at 2.5.0; the compiler,
  compiler plugins and the tools' own class paths do not move.
- Two cases cannot be covered on 2.5.0: a script that states KGP's own version looks like one that states nothing, and a
  script that resolves a class path while it is being evaluated publishes 2.5.0 without any error.

## Findings

Tiers: **source** (read in the named release), **observed** (trial builds, Gradle 9.7.1, configuration cache on),
**consensus**, **practice**, **opinion**.

### When KGP 2.5.0 reads `coreLibrariesVersion`

1. It is a `lateinit var coreLibrariesVersion: String`, which KGP sets to its own version when it is applied. No Gradle
   property stands behind it. (source, v2.5.0:
   [KotlinProjectExtension.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinProjectExtension.kt),
   [KotlinPluginWrapper.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinPluginWrapper.kt))
2. Readers get a provider that calls the field again on each `get()`
   ([KotlinDependenciesManagement.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/KotlinDependenciesManagement.kt)),
   but each reader runs once, so the value is fixed when Gradle first observes a configuration's dependencies. (source)
   - The default standard library: a `withDependencies` action on each main source set's `api` configuration (test
     compilations: `implementation`). It returns early when the source set already declares a `kotlin-stdlib*` module,
     with or without a version, in `api`, `implementation`, `compileOnly` or `runtimeOnly`; otherwise it calls
     `addLater`
     ([stdlibDependencyManagement.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/stdlibDependencyManagement.kt)).
   - Dependencies of group `org.jetbrains.kotlin` without a version: a `withDependencies` action on every configuration
     adds a `require` constraint at the value
     (`configureDefaultVersionsResolutionStrategy`, same file as above).
   - `kotlin-test` and `kotlin-dom-api-compat` without a version
     ([kotlinTestDependencyManagement.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/kotlinTestDependencyManagement.kt)).
   - The `jdk7`/`jdk8` substitution acts only on standard libraries from 1.8.0 to below 1.9.20, so not here.
3. The order of KGP's actions matters: the standard library is added first, then the versionless step walks the
   dependency set, which realizes it. An action registered later therefore changes neither. (source for the order,
   observed for the effect: both the standard library and a versionless `kotlin-reflect` stayed at 2.5.0.)
4. An action on `api` registered **before** KGP is applied does work (observed), but a plugin cannot arrange that when the
   script's `plugins` block lists `kotlin("jvm")` first.

### The next Kotlin release replaces the value

5. KGP 2.5.20-Beta1 adds `coreKotlinLibrariesVersion: Property<String>` (`@ExperimentalKotlinGradlePluginApi`), with the
   convention `compilerVersion` and `finalizeValueOnRead`. `coreLibrariesVersion` is `@Deprecated`; its getter is
   `.get()` and its setter `.set()` on the property. (source, v2.5.20-Beta1, tagged 2026-12-18:
   [KotlinProjectExtension.kt](https://github.com/JetBrains/kotlin/blob/v2.5.20-Beta1/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinProjectExtension.kt),
   [KT-74425](https://youtrack.jetbrains.com/issue/KT-74425))
6. On it, "read, compare, write" in `afterEvaluate` fails: `The value for extension 'kotlin' property
   'coreKotlinLibrariesVersion' is final and cannot be changed any further.` (observed)
7. There, `property.convention(setting.orElse(kotlin.compilerVersion))`, set at apply time, needs no `afterEvaluate`:
   late settings count, a script's assignment wins even when it states the default, and an early resolution after the
   setting publishes the setting. (observed, KGP found the property through reflection from code compiled for 2.5.0)

### Which moment is late enough

8. Gradle runs an `afterEvaluate` added inside an `afterEvaluate` after all those added before. (source, v9.7.1:
   [Project.java](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/Project.java))
   So the second action sees what the script and its own top-level `afterEvaluate` set. KGP's own lifecycle is internal
   and itself walks its stages by nested `afterEvaluate`
   ([KotlinPluginLifecycleImpl.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinPluginLifecycleImpl.kt)).
   No public lifecycle hook was found. (source)
9. Publications are generated from the value set this way, with `maven-publish` and with
   `com.vanniktech.maven.publish` 0.37.0, and the configuration cache stored; with `maven-publish`, also with isolated
   projects on. (observed)
10. A script that resolves `compileClasspath` while it is evaluated gets the standard library at 2.5.0, and a later write
    changes nothing: no error, and 2.5.0 is published. (observed)

### "What the script states wins" (observed, setting 2.3.0, `coreLibrariesVersion` set in the late action)

| The script states | Published `kotlin-stdlib` | Main compile class path |
|---|---|---|
| nothing | 2.3.0, compile scope, both variants | 2.3.0 |
| `coreLibrariesVersion = "2.4.0"`, in the body or its `afterEvaluate` | 2.4.0 | 2.4.0 |
| `coreLibrariesVersion = "2.5.0"` (KGP's own version) | 2.3.0: taken as unstated (by the comparison) | 2.3.0 |
| `api("…:kotlin-stdlib")`, no version | no version, constraint 2.3.0 | 2.3.0 |
| same, with `api(platform("…:kotlin-bom:2.4.0"))` | platform and constraint; the higher, 2.4.0, resolves | 2.4.0 |
| `implementation("…:kotlin-stdlib:2.5.0")` | 2.5.0, runtime scope and `runtimeElements` only | 2.5.0 |
| `sourceSets.main` `implementation` 2.4.0, or `runtimeOnly` 2.4.0 | 2.4.0, runtime only | 2.4.0; none for `runtimeOnly` (does not compile) |
| `compileOnly("…:kotlin-stdlib:2.5.0")` | none | 2.5.0 |
| `api("…:kotlin-stdlib-jdk8")`, no version | `jdk8` constraint 2.3.0, no `kotlin-stdlib` entry | 2.3.0 |
| `kotlin.stdlib.default.dependency=false` | none; a versionless `kotlin-reflect` still gets 2.3.0 | n/a |

A version from a catalog is an ordinary declared version to Gradle and KGP. (source; not run separately)

### What gets published

11. With the standard library KGP adds: POM `compile` scope with the version; `apiElements` and `runtimeElements` each
    `requires` it. A versionless Kotlin dependency has **no version** on the dependency itself: the POM carries it in
    `dependencyManagement`, the module file in `dependencyConstraints`. Whatever reads published metadata must read
    both. (observed)

### Which class paths move (setting 2.3.0 against unset)

| Class path | `kotlin-stdlib` |
|---|---|
| `compileClasspath`, `runtimeClasspath` | 2.3.0 (also versionless `kotlin-reflect`) |
| `testCompileClasspath`, `testRuntimeClasspath` | 2.5.0 through `kotlin-test` 2.5.0; versionless `kotlin-reflect` 2.3.0 |
| `kotlinCompilerClasspath`, `kotlinBuildToolsApiClasspath`, `kotlinCompilerPluginClasspath*` | 2.5.0, unmoved |
| `detekt` (the tool's own), Dokka's generator, `bcv-rt-jvm-cp` | the tools' own versions, unmoved |

All observed. detekt's and the validator's analysis of the library, and Dokka's, take the module's compile class path as
input, so they move with it (by construction; the tasks themselves were not run).

### Compiling 2.5.0 against the older standard library

12. Kotlin supports it: `-api-version` "ignores declarations that use Kotlin standard library APIs introduced in later
    versions", and the JVM keeps "at least three previous language and API versions". (consensus: official
    [evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html),
    [compiler reference](https://kotlinlang.org/docs/compiler-reference.html))
13. Language 2.3 against 2.3.0 compiled without a warning; 2.2 against 2.2.0 compiled with one: `Language version 2.2 is
    deprecated and its support will be removed…`. Tests using `kotlin-test` 2.5.0 compiled under both. (observed)
14. With an `implementation` dependency raising the compile class path to 2.5.0 and API version 2.3, a call to
    `Iterable.isSorted()` (`@SinceKotlin("2.4")`) failed with `Unresolved reference 'isSorted'`. (observed) The guard
    covers the standard library's declarations only: not other libraries' APIs, and not changed behaviour.

### Multiplatform

15. `coreLibrariesVersion` is one value for every target, added to the common source sets. JS and Wasm need a standard
    library no older than their compiler, so a multiplatform library needs a per-target answer: JVM (and common) at the
    promised release, the others at KGP's. (practice: Tapmoc; see also F8 of
    [the earlier findings](../../1-jvm-build-framework/research/markers-multiplatform-publication.md)) Under 2.5.0 the
    multiplatform `kotlin-test` step reads the value at KGP's `AfterFinaliseDsl` stage, so the moment in finding 8 needs
    its own test there.

## How comparable projects do it

- **[Tapmoc](https://github.com/GradleUp/tapmoc/blob/v0.5.0/tapmoc-gradle-plugin/src/kgp/kotlin/com/gradleup/tapmoc/internal/KgpImpl.kt)
  0.5.0** (same lines in 0.4.2). `KgpImpl.kotlinCompatibility(version)` sets `apiVersion` and `languageVersion` with
  `set` and, unless the opt-out property is `false`, declares the library:
  `dependencyHandler.add("api", "org.jetbrains.kotlin:kotlin-stdlib:${version}")`. It runs when called, so it has no
  late-setting problem. It moved away from `coreLibrariesVersion` because that lowers non-JVM targets too
  ([commit 6aaf0ff](https://github.com/GradleUp/tapmoc/commit/6aaf0ffe91cfc607a3ae5e0111aade3e000355a0)). It does not look for a standard library the
  script declares (the higher wins), and versionless Kotlin dependencies keep KGP's version.
- **[Okio](https://github.com/square/okio/blob/parent-3.18.2/build-support/src/main/kotlin/BuildSupport.kt) 3.18.2** and
  **OkHttp 5.5.1** apply Tapmoc 0.4.2 with `kotlinCoreLibrariesVersion = "2.1.21"` while building on KGP 2.2.21; both
  JVM POMs ask for `kotlin-stdlib` 2.1.21
  ([okio-jvm](https://repo1.maven.org/maven2/com/squareup/okio/okio-jvm/3.18.2/okio-jvm-3.18.2.pom),
  [okhttp-jvm](https://repo1.maven.org/maven2/com/squareup/okhttp3/okhttp-jvm/5.5.1/okhttp-jvm-5.5.1.pom)).
- **kotlinx.serialization 1.13.0** and **kotlinx.coroutines 1.11.0** publish the standard library of the Kotlin their
  build names, 2.4.10 and 2.2.20.
- **Plugin authors in general** use `afterEvaluate` for a `coreLibrariesVersion` taken from their own DSL; KT-74425
  states exactly that as the problem.

## Pitfalls and regrets

- Reading `coreLibrariesVersion` is harmless on 2.5.0 and final on 2.5.20. The JVM library plugin asks for KGP 2.5.0
  without `strictly`, so a build can raise it, and the framework's code meets the newer one without being rebuilt.
- A module file can look right while a constraint beside it pulls 2.5.0: declaring the standard library alone published
  `kotlin-stdlib` 2.3.0 next to `kotlin-reflect` requiring 2.5.0.
- A declared `kotlin-stdlib` under `implementation` removes the standard library from the published API altogether; it is
  then only as present as the API's dependencies make it.
- Tests stay on 2.5.0, so they do not show that the library runs on 2.3.0.
- A setting above KGP's version raises the published library. Tapmoc fails such a value
  (`configureKotlinCompatibility`); KGP does not.
- Language 2.2 warns today, fails `allWarningsAsErrors`, and is due for removal.

## Recommendation

Feed KGP's own value, by the path the KGP in the build offers. A sketch for the JVM library plugin, where `release` is
the setting's provider:

```kotlin
// The setting becomes the default of the standard library; what the script states wins.
private fun Project.followKotlinFloor(kotlin: KotlinJvmProjectExtension, release: Provider<String>) {
    val property = kotlin.coreLibrariesProperty()
    if (property != null) {
        property.convention(release.orElse(kotlin.compilerVersion)) // KGP 2.5.20 and newer
    } else {
        // Twice: the second action runs after each afterEvaluate the script added.
        afterEvaluate { afterEvaluate { lowerCoreLibraries(kotlin, release) } }
    }
}

private fun Project.lowerCoreLibraries(kotlin: KotlinJvmProjectExtension, release: Provider<String>) {
    val promised = release.orNull ?: return
    if (kotlin.coreLibrariesVersion == getKotlinPluginVersion()) kotlin.coreLibrariesVersion = promised
}

// By name, because the plugin is compiled against a KGP that does not have the property yet.
@Suppress("UNCHECKED_CAST")
private fun KotlinJvmProjectExtension.coreLibrariesProperty(): Property<String>? =
    javaClass.methods.firstOrNull { it.name == "getCoreKotlinLibrariesVersion" && it.parameterCount == 0 }
        ?.invoke(this) as Property<String>?
```

- `compilerVersion` needs an opt-in on 2.5.0 (`@ExperimentalBuildToolsApi`, `@ExperimentalKotlinGradlePluginApi`). It
  is the property path's default rather than `getKotlinPluginVersion()` so that unset stays what KGP would publish.
- The reflection is the one unattractive part. Its alternative, the 2.5.0 path alone, turns a consumer's KGP upgrade into
  a failed build whenever the setting is set. Once the framework builds on 2.5.20 or newer, the direct property replaces
  both paths.
- Test both paths: a TestKit build on 2.5.0 and one on the newest 2.5.20 build, each with the setting set late.
- State in the setting's documentation that, on 2.5.0, a `coreLibrariesVersion` equal to KGP's version counts as unstated,
  and that a class path resolved during evaluation fixes the standard library. The published-output check catches the
  second.
- Do not add or remove any `kotlin-stdlib` dependency, and read no configuration to detect one: KGP already does.

Rejected: **`withDependencies`** (runs after KGP's actions, so no effect). **A provider-declared `kotlin-stdlib`**
(versionless dependencies still publish 2.5.0; the framework would have to re-implement KGP's detection of a declared
library and of the opt-out). **A constraint** (`require` cannot lower; `strictly` would also bind the test class paths
that need 2.5.0, and leaves a second version in the metadata; reasoned from Gradle's resolution rules, not run).
**Rewriting the POM and module file** (the module file has no editing hook, and the class paths would disagree with what
is published). **Marking KGP's default with a distinct `String` instance** to tell it from a stated one (depends on
reference identity).

## Load-bearing claims

1. KGP 2.5.0's value is a plain field, set to the plugin version. v2.5.0,
   [KotlinProjectExtension.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinProjectExtension.kt):
   "override lateinit var coreLibrariesVersion: String", and
   [KotlinPluginWrapper.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinPluginWrapper.kt):
   "coreLibrariesVersion = pluginVersion".
2. The default is added from a dependency action unless the source set declares one. v2.5.0,
   [stdlibDependencyManagement.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/stdlibDependencyManagement.kt):
   "if (isStdlibAddedByUser(configurations, stdlibModules - KOTLIN_STDLIB_COMMON_MODULE_NAME, kotlinSourceSet))" /
   "return@withDependencies", and "dependencySet.addLater(".
3. Versionless Kotlin dependencies get a constraint at the value. v2.5.0,
   [KotlinDependenciesManagement.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/KotlinDependenciesManagement.kt):
   "dependency.version.isNullOrEmpty()" and "constraint.require(coreLibrariesVersion.get())".
4. 2.5.20 adds a property, final on read. v2.5.20-Beta1,
   [KotlinProjectExtension.kt](https://github.com/JetBrains/kotlin/blob/v2.5.20-Beta1/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinProjectExtension.kt):
   "override val coreKotlinLibrariesVersion: Property<String> =" /
   "project.objects.propertyWithConvention(compilerVersion).chainedFinalizeValueOnRead()", and "get() =
   coreKotlinLibrariesVersion.get()".
5. The change is in the release's change log. v2.5.20-Beta1,
   [ChangeLog.md](https://github.com/JetBrains/kotlin/blob/v2.5.20-Beta1/ChangeLog.md): "Add a Property version of
   coreLibrariesVersion" (KT-74425).
6. Nested `afterEvaluate` order. Gradle v9.7.1,
   [Project.java](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/Project.java):
   "If you call this method within an `afterEvaluate` action, the passed action executes after all previously added
   `afterEvaluate` actions finish executing."
7. The API version guards the standard library. Kotlin documentation, read 2026-12-27,
   [evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html): "The compiler ignores
   declarations that use Kotlin standard library APIs introduced in later versions, including APIs referenced by
   compiler-generated code." and "on the JVM we support at least three previous language and API versions in addition to
   the latest stable version."
8. Tapmoc declares the library. v0.5.0,
   [KgpImpl.kt](https://github.com/GradleUp/tapmoc/blob/v0.5.0/tapmoc-gradle-plugin/src/kgp/kotlin/com/gradleup/tapmoc/internal/KgpImpl.kt):
   "Downgrade the JVM stdlib version to avoid leaking incompatible metadata" and
   `dependencyHandler.add("api", "org.jetbrains.kotlin:kotlin-stdlib:${version}")`.
9. Non-JVM targets need the newer library. Same file: "Non-JVM targets do not support compatibility flags and require the
   latest version of kotlin-stdlib".
10. The value is KGP's published setting for its core libraries, `kotlin-stdlib`, `kotlin-test`, `kotlin-dom-api-compat`
    and `kotlin-reflect`, and a declared dependency wins. v2.5.0,
    [kotlinTopLevelExtensionConfig.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/kotlinTopLevelExtensionConfig.kt):
    "Specifies the version of the core Kotlin libraries that are added to the Kotlin compile classpath," / "unless there
    is already a dependency added to this project." and "Default: The same version as the version used in the Kotlin
    Gradle plugin".

## Gaps

- **KGP 2.5.20 is a beta.** The property's name, convention and finality can still change before the final release.
- **The reflective path** was run only with `maven-publish`, `java-library` and `kotlin-reflect`, not with the other tools.
- **A script or plugin that sets the value from a third-level `afterEvaluate`** is not covered on 2.5.0: a setting made
  there is missed. Not run.
- **Inline functions** are compiled from the compile class path's standard library. When that is 2.5.0 and 2.3.0 is
  published, an inlined body could in principle call something 2.3.0 lacks. A consumer then normally gets 2.5.0 at run
  time from the dependency that raised it, except where it came through `compileOnly`. Reasoned, not tested.
- **A script's language or API version above the promised release**, with the older standard library, was not compiled.
- **Android, Java test fixtures and further source sets** were not tried. KGP adds the default to every compilation, so
  their published variants should follow the same value.
- **A catalog version and a `strictly` constraint** were not run.
