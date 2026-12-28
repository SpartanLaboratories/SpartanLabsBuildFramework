# What a module's consumers compile against, seen from its own build

## Question

How does a Kotlin/JVM module's build (Gradle 9.7.1, Kotlin Gradle plugin 2.5.0) see the files and versions its
consumers compile against, and name the dependency that brings a given one? An answer holds what a consumer's compiler
gets through `api` and `compileOnlyApi` and nothing that the published metadata does not name, resolves nothing while
`spartanBuild.kotlinFloor` is unset, feeds a cacheable task, and works with the configuration cache and isolated
projects on Gradle's public API.

## Bottom line

- **A resolvable configuration of the plugin's own** that extends `api` and `compileOnlyApi`, takes the attributes of
  `compileClasspath` with the library elements changed to `jar`, and keeps only module and project artifacts, gave
  exactly the class path a consumer build of the published library got, with the module's own jar beside it.
- **The fault is named from the resolved graph:** the resolved `kotlin-stdlib*` version decides pass or fail, each
  request above the floor names who asks, and a walk from each declared dependency names which of them brings the asker,
  or the jar's component.
- **One case is invisible to any configuration:** `versionMapping` rewrites the published versions from the module's own
  class paths, which `implementation` dependencies raise. Reading the `kotlin-stdlib*` versions of the module metadata
  file as well covers the standard library.
- **The jars must reach the task through `flatMap` on the resolved artifacts.** A file collection switched with `map`
  lost the tasks that build project jars when the switch came from a system property, an environment variable or a
  `ValueSource`, and the task passed over missing files. A Gradle property and a value that the script states kept them.
- **A resolution rule applied to every configuration** (`force`, substitution) changes what the check sees and not what
  a consumer gets; it can lower a version and pass a module that should fail.

## Findings

A statement with a source or documentation link is established by it, at the version linked. "Trial" means observed
in a small build on Gradle 9.7.1 and Kotlin 2.5.0, published to a folder, December 2026; "Inferred" means reasoned and
not run. The
libraries behind the trials: a multiplatform one (`kotlin-logging` 8.0.7, `okio`), a Java one, Kotlin and Java project
dependencies, a `java-platform`, a BOM, a files dependency, a `java-gradle-plugin` module.

### 1. What consumers get from a module

- `apiElements` is extended by `api` and `compileOnlyApi` in a `java-library`
  ([`DefaultJvmFeature.withApi`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java-base/src/main/java/org/gradle/api/plugins/jvm/internal/DefaultJvmFeature.java)).
  Established (source).
- With the Kotlin plugin and no `java-library` there is an `api` configuration and no `compileOnlyApi`; the plugin adds
  `api` to `apiElements` only after the script has run
  ([`AbstractKotlinPlugin`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/AbstractKotlinPlugin.kt)).
  Established (source), and seen in a trial.
- `java-gradle-plugin` applies `java-library` and puts `gradleApi()` in `compileOnlyApi`
  ([upgrade notes](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/releases/upgrading/upgrading_version_9.adoc)).
- The module metadata's `apiElements` variant and the POM's `compile` scope held the `api` and `compileOnlyApi`
  dependencies, constraints, strict versions, the platform and the standard library that the Kotlin plugin adds. Neither
  held anything of `files(...)` or `gradleApi()`. `implementation` appeared in the runtime variant and scope only. Trial.
- The Kotlin plugin acts on every configuration, the plugin's own included: it constrains a `org.jetbrains.kotlin`
  dependency declared without a version to `coreLibrariesVersion`, and aligns `kotlin-stdlib-jdk7` and `-jdk8` when the
  declared standard library is from 1.8.0 to below 1.9.20
  ([`KotlinDependenciesManagement`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/KotlinDependenciesManagement.kt),
  [`stdlibDependencyManagement`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/internal/stdlibDependencyManagement.kt)).
  Its standard library is added to `api`, so a configuration extending `api` has it. Established (source), trial.

### 2. The configuration and its attributes

- `configurations.resolvable` and `dependencyScope` exist since 8.4 and are still `@Incubating` at 9.7.1 and at 9.9.4,
  the current release
  ([`ConfigurationContainer`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/ConfigurationContainer.java)).
  The stable form is `register` with `isCanBeConsumed = false`. This repository's build scripts use `resolvable`.
- Attributes are **not** inherited through `extendsFrom`. A resolvable configuration with no attributes, or one that
  merely extends `apiElements`, resolved every dependency to its **runtime** variant. Trial.
- `compileClasspath` asks for a library, `java-api`, external bundling, the standard JVM
  ([`DefaultJvmPluginServices`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/platform-jvm/src/main/java/org/gradle/api/plugins/jvm/internal/DefaultJvmPluginServices.java)),
  a target JVM version, the Kotlin platform type and, in a plugin module, the Gradle API version. Its library elements
  are `classes` unless a module path is inferred
  ([`JavaBasePlugin`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java-base/src/main/java/org/gradle/api/plugins/JavaBasePlugin.java)):
  copied unchanged, a Java project of the build resolves to its class folder. With `jar` it resolved to its jar. Trial.
- `AttributeContainer.addAllLater` copies another container's attributes lazily, later ones included, and a later
  `attribute` call overrides it (since 9.1.0, incubating,
  [`AttributeContainer`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/attributes/AttributeContainer.java)).
- A multiplatform library resolved to its `jvmApiElements-published` variant through the root module. Trial.
- The target JVM version matters: a variant above it is incompatible, and with none requested the highest wins
  ([`JavaEcosystemSupport`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/jvm-services/src/main/java/org/gradle/api/internal/artifacts/JavaEcosystemSupport.java)).

### 3. Versions

| In the module's build | Effect on the new configuration | What a consumer gets |
|---|---|---|
| `implementation` dependency or BOM asking more | none | the same as the check |
| constraints, platform, `strictly` on the `api` side | applied | the same |
| `configurations.configureEach { resolutionStrategy.force(...) }` or substitution | applied | the declared versions |
| the same rule on `compileClasspath` alone | none | the same as the check |
| `versionMapping { fromResolutionResult() }` | none | the module's own resolved versions |
| versionless `api` dependency, version only from an `implementation` BOM | resolution fails | cannot resolve it either |

All rows are trials. In the `versionMapping` trial a library with `coreLibrariesVersion = "2.3.0"` published
`kotlin-stdlib` 2.4.10, raised by an `implementation` dependency, while the `api`-only resolution showed 2.4.0. Gradle
[documents](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/publishing/publishing_maven.adoc)
both strategies; declared versions are the default. Neither `com.vanniktech.maven.publish` 0.37.0 nor this repository
calls `versionMapping` (source search).

- **Dependency locking.** With `lockAllConfigurations()` in the default mode the configuration resolved without lock
  state; in strict mode it failed until `--write-locks` had resolved it. Trial;
  [docs](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/dependency-management/dependency_locking.adoc).
- **Dependency verification** applies to it as to any configuration. It can select versions no other class path
  downloads (`okio-jvm` 3.9.0 beside 3.16.0 on the compile class path), so verification metadata written before needs
  rewriting. `--write-verification-metadata` resolves all resolvable configurations
  ([docs](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/securing-builds/dependency_verification.adoc)).

### 4. The alternatives

| Alternative | What it gets wrong |
|---|---|
| `compileClasspath`, filtered | Versions are already raised by `implementation`: it showed `kotlin-stdlib` 2.4.10 and `okio-jvm` 3.16.0 where consumers got 2.4.0 and 3.9.0. Filtering components cannot lower them. Trial. |
| The module's own API variant, through `project(path)` | Nothing in versions: the same graph and files, plus the module's own jar, which the task has already. It also honours exclude rules declared on `apiElements` itself, which extending `api` misses. It adds a self edge to the graph and does not see `versionMapping`. Trial. |
| `.module` or POM read back and resolved | Sees `versionMapping`, but the file exists only after its task has run, so nothing can be declared from it at configuration time, and resolving at execution time does not fit the configuration cache. Project dependencies would be coordinates that no repository holds. Inferred. |
| `apiElements`' parents, read with `extendsFrom(...)` | When anything had realised the configuration early (`configurations.all {}`), the parents were not yet set and the class path was **empty**, silently. Trial. |

### 5. Dependencies with no coordinates

`gradleApi()`, `localGroovy()`, `gradleKotlinDsl()` and `files(...)` are not edges of the resolution result. Their
artifacts appear with a component identifier that is neither `ModuleComponentIdentifier` nor
`ProjectComponentIdentifier` (internal opaque types, displayed `Gradle API`, `Local Groovy`, `Gradle Kotlin DSL`, or the
file name). An `artifactView` whose
[`componentFilter`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/ArtifactView.java)
admits the two public types leaves all of them out, Gradle's `kotlin-stdlib-2.4.0.jar` included. Trial: a plugin
module's filtered class path held its `api` library, the standard library it publishes and `annotations`, as its
consumer's did.

### 6. Task inputs and naming the fault

- `ResolutionResult.getRootComponent()` and `ArtifactCollection.getResolvedArtifacts()` are providers that track their
  producer tasks ([`ResolutionResult`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/result/ResolutionResult.java),
  since 7.4). `ResolvedArtifactResult` is not serializable, so it is mapped to plain values
  ([configuration cache requirements](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/optimizing-builds/configuration-cache/configuration_cache_requirements.adoc)).
  Mapping also avoids [gradle#27582](https://github.com/gradle/gradle/issues/27582), a serialization failure for a class
  path of external dependencies only.
- A constraint appears as an edge with `isConstraint`. Gradle's own traversal sample skips those edges to follow what
  depends on what. A multiplatform module shows as root module then `-jvm` module, so the declared notation and the
  jar's module differ (`kotlin-logging`, `kotlin-logging-jvm`).
- A file collection takes the tasks of a provider from the provider's producer. Where the producer is unknown, as for a
  value that the script states, Gradle unpacks the value and finds the tasks of the files in it. A system property, an
  environment variable and a `ValueSource` count as a known producer without a task, and `map` keeps the producer of
  what it maps, so nothing is unpacked. `flatMap` has the producer of the provider it returns
  ([`ProviderBackedFileCollection`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/file-collections/src/main/java/org/gradle/api/internal/file/collections/ProviderBackedFileCollection.java),
  [`ValueSupplier`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/model-core/src/main/java/org/gradle/api/internal/provider/ValueSupplier.java),
  [`FlatMapProvider`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/model-core/src/main/java/org/gradle/api/internal/provider/FlatMapProvider.java)).
  Established (source), and seen in a trial of each kind of value, with and without the configuration cache and with
  isolated projects.
- An edge carries the **requested** selector and the **selected** version. A request above the floor that conflict
  resolution or `strictly` brought down is harmless to the consumer's class path; the selected version is what counts.

### 7. Laziness

With the setting unset the configuration was not resolved, no project jar was built and the task was skipped, where the
task had `onlyIf` and each input went by `flatMap` from the switch to the resolved values. Set by `-P`, a system
property, an environment variable or a `ValueSource`, the `flatMap` form built the project jars, stored the
configuration cache and, for a `-P` value, worked with isolated projects. A lazy `Callable` in `files.from` also kept
the tasks. Trial.

### 8. Side effects in a user's module

The configuration is listed by `dependencies` and `resolvableConfigurations`. The `dependencies` report **resolves** it
whether or not the setting is set, as it does every resolvable configuration. It is part of `--write-locks` and
`--write-verification-metadata` runs (section 3). Trial and docs.

### 9. A Maven consumer

Maven takes the [nearest definition](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html),
not the highest version. A library's own `kotlin-stdlib` sits at depth 1, so it wins over what a dependency asks deeper
down: for the same POM, Maven 3.9.11 gave `kotlin-stdlib` 2.3.0 where Gradle gave 2.4.0. Gradle's reading is the
stricter of the two there, so checking it is enough for the standard library. The classes of the dependency built on
2.4.0 reach both, and the class check finds them.

## How comparable projects do it

- **Tapmoc 0.5.0** (2026-10-13). `checkKotlinMetadata` reads a configuration it registers over `apiElements`; the stdlib
  check is off by default, reads `runtimeElements`, and takes the set of selected `kotlin-stdlib` versions from
  `resolutionResult.allComponents`
  ([`TapmocExtensionImpl.configurationFor`, `checkKotlinStdlibs`](https://github.com/GradleUp/tapmoc/blob/v0.5.0/tapmoc-gradle-plugin/src/main/kotlin/com/gradleup/tapmoc/internal/TapmocExtensionImpl.kt)).
  The configuration sets **no attributes**, so by finding 2 the "API" check resolves runtime variants (inferred from
  a trial of the same shape; Tapmoc itself was not run). It finds the
  `apiElements` configurations through an internal Gradle type, names no dependency path (the message says to run
  `dependencies`), and keeps files dependencies, so `java-gradle-plugin` modules hit Gradle's API
  ([Tapmoc#69](https://github.com/GradleUp/Tapmoc/issues/69)). v0.4.2 also checks selected versions only.
- **Dependency Analysis plugin 3.21.0.** Wires `rootComponent` and `resolvedArtifacts` as inputs, filters by
  `componentFilter`, and handles files dependencies and Gradle's API through internal opaque types
  ([`artifactViews.kt`](https://github.com/autonomousapps/dependency-analysis-gradle-plugin/blob/v3.21.0/src/main/kotlin/com/autonomousapps/internal/artifactViews.kt)).
- **Dependency Guard 0.5.0.** Walks `rootComponent` from the root's dependencies and drops every component that is
  neither a module nor a project
  ([`DependencyVisitor`](https://github.com/dropbox/dependency-guard/blob/0.5.0/dependency-guard/src/main/kotlin/com/dropbox/gradle/plugins/dependencyguard/internal/DependencyVisitor.kt)).

Common practice: resolve through the public providers, walk the graph in the task or a mapped provider, filter by
component identifier type. None of the three reports which declared dependency brings an offending one.

## Pitfalls

- A class path with no attributes looks right for a jar-only dependency and is the runtime one.
- `on.map { if (it) files else none }` is the form `filesWhen` in `Checks.kt` uses. With `kotlinFloor` from a system
  property, an environment variable or a `ValueSource` it drops the producer tasks, and a `@Classpath` input ignores a
  missing file: a false pass. Its present callers lose nothing: they switch on the module's kind, whose provider Gradle
  unpacks, or keep the tasks through a second input.
- Keying a jar's origin by file name, as `coordinatesOf` in `Checks.kt` does for external modules, collides for two
  modules whose jars have one name, such as two `core` modules of different groups at one version: the later one is taken
  for both. Two projects of one name in different folders would collide the same way. Keying by absolute path makes the
  build cache entry machine-specific. Two parallel lists from the one artifact set avoid both
  ([Gradle's sample](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/snippets/reference/dependency-management/advanced/performingResolution-artifactResolution/kotlin/build.gradle.kts)).
- An empty class path is not a finding under "a missing standard library passes", so a wiring mistake is silent. A test
  with a real `api` dependency above the floor, in a plain Kotlin module and in a `java-library`, guards it.

## Recommendation for this repository

Register one resolvable configuration, `kotlinFloorClasspath`, with a description, where the jar checks are registered
(Kotlin/JVM plugin applied):

```kotlin
val classpath = configurations.resolvable("kotlinFloorClasspath") {
    it.description = "What a consumer compiles against through this module's api and compileOnlyApi dependencies."
    it.extendsFrom(configurations.getByName("api"))
    it.attributes.addAllLater(configurations.getByName("compileClasspath").attributes)
    it.attributes.attribute(LibraryElements.LIBRARY_ELEMENTS_ATTRIBUTE,
        objects.named(LibraryElements::class.java, LibraryElements.JAR))
}
pluginManager.withPlugin("java-library") {
    classpath.configure { it.extendsFrom(configurations.getByName("compileOnlyApi")) }
}
```

`configure` reaches the configuration whether or not it was realised already, and `java-gradle-plugin` applies
`java-library`. It is preferred over the module's own API variant because the walk starts at the script's declarations
and needs no self dependency; the price is that exclude rules declared on `apiElements` alone are not seen. The
attributes come from `compileClasspath`, so there is no second list to keep in step.

Give the task three inputs, each through `on.flatMap`:

- the files of the filtered `artifactView` (`@Classpath`), and in parallel each one's component name (`@Input`);
- a list of plain, serializable records from `rootComponent`, made by a pure function: for each `kotlin-stdlib*`, the
  selected version and each request (who asks, what version, through which declared dependencies); and for each module
  or project, the declared dependencies that reach it;
- the module metadata file the Java-floor check already takes.

The function: for each non-constraint dependency of the root, walk non-constraint edges and record that dependency
against every component reached; then take every `kotlin-stdlib*` edge, constraint edges included. A finding is a
**selected** version above the floor; it lists the requests above the floor. An asker that is the root is the script's
own declaration or constraint. Where no request is above the floor, report the selection's reasons. A jar's finding
names its component and the declared dependencies that reach it.

Read the `kotlin-stdlib*` versions in the metadata file too, and report one above the floor: that is what consumers are
told, whatever rewrote it. This does not cover `api` libraries that `versionMapping` publishes higher than declared;
say so in the task's documentation. Say there as well that resolution rules applied to all configurations change what
the check sees.

## Load-bearing claims

1. `apiElements` of a Java library: "conf.extendsFrom(api, compileOnlyApi);"
   [DefaultJvmFeature.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java-base/src/main/java/org/gradle/api/plugins/jvm/internal/DefaultJvmFeature.java).
2. Kotlin without `java-library`: "add the API dependencies of the main compilation directly to the 'apiElements'
   configuration, so that the 'api' dependencies are properly published with the 'compile' scope (KT-28355)".
   [AbstractKotlinPlugin.kt, v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/AbstractKotlinPlugin.kt).
3. `java-gradle-plugin`: "It automatically applies the ... Java Library (`java-library`) plugin, adds the `gradleApi()`
   dependency to the `compileOnlyApi` configuration".
   [java_gradle_plugin.adoc, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/core-plugins/java_gradle_plugin.adoc).
4. `resolvable`: "Registers a {@link ResolvableConfiguration} with an immutable role." with "@since 8.4" and
   `@Incubating`.
   [ConfigurationContainer.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/ConfigurationContainer.java).
5. `addAllLater`: "Lazily add all attributes from {@code other} to this container." with "@since 9.1.0" and
   `@Incubating`.
   [AttributeContainer.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/attributes/AttributeContainer.java).
6. Compile class path attributes: "details -> details.library().apiUsage().withExternalDependencies().preferStandardJVM()".
   [DefaultJvmPluginServices.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/platform-jvm/src/main/java/org/gradle/api/plugins/jvm/internal/DefaultJvmPluginServices.java).
7. Class folders: "If we are compiling a module, we require JARs of all dependencies" ... otherwise
   "return LibraryElements.CLASSES;".
   [JavaBasePlugin.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java-base/src/main/java/org/gradle/api/plugins/JavaBasePlugin.java).
8. Filtering by component: "Only artifacts from components matching the supplied filter will be returned by
   {@link #getFiles()} or {@link #getArtifacts()}."
   [ArtifactView.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/ArtifactView.java).
9. Graph as input: "The returned Provider is live, and tracks the producer tasks of this resolution result."
   [ResolutionResult.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/result/ResolutionResult.java).
10. Artifacts as input: "the `ResolvedArtifactResult` type itself is *not* serializable ... use `Provider.map()` to
    extract the data you need".
    [configuration_cache_requirements.adoc, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/optimizing-builds/configuration-cache/configuration_cache_requirements.adoc).
11. Version mapping: "This strategy publishes the versions that were resolved during the build, possibly by applying
    resolution rules and automatic conflict resolution."
    [publishing_maven.adoc, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/publishing/publishing_maven.adoc).
12. Locking: "Strict mode: ... dependency locking will fail if a configuration marked as _locked_ does not have lock
    state associated with it."
    [dependency_locking.adoc, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/dependency-management/dependency_locking.adoc).
13. Maven: "Maven picks the \"nearest definition\". That is, it uses the version of the closest dependency to your
    project in the tree of dependencies."
    [Maven dependency mechanism](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html),
    read December 2026.
14. A switched file collection: "Producer is unknown, so unpack the value"
    ([ProviderBackedFileCollection.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/file-collections/src/main/java/org/gradle/api/internal/file/collections/ProviderBackedFileCollection.java))
    and "At the moment, external values do not differ from values without the producer."
    ([ValueSupplier.java, v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/model-core/src/main/java/org/gradle/api/internal/provider/ValueSupplier.java)).

## Gaps

- **IDE import** was not tried and no source was found on whether an IDE sync resolves a configuration that no source
  set uses.
- **The recommended shape was tried in parts**, not as one plugin: the `api`-extending configuration, `addAllLater`, the
  component filter, the `java-library` hook and the lazy inputs, each in script builds. The traversal function with
  records as task input was not run in that exact form (a string-valued form was).
- **Isolated projects** was tried with a `-P` value only, and not with a composite (included) build.
- **A variant chosen by target JVM version or Gradle API version** was not tried; that part rests on the source of the
  attribute rules.
- **`versionMapping` on `api` libraries** stays uncovered: no public API reads the strategy back. Comparing each version
  in the metadata file's API variant with the resolved one would detect it; that was not tried.
- **Maven's reading** was compared for one library; that Maven never reads a higher standard library than Gradle is not
  established in general.
