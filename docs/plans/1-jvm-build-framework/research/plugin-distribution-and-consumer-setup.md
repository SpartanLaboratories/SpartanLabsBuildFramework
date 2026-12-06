# Distribution and a library's setup

## Question

How does a library resolve and apply Gradle plugins that are published only to Maven Central, keep the framework's three
plugin modules and its catalog on one version, and keep the Kotlin Gradle plugin and Dokka in one classloader across its
root project and its modules? An answer has to meet these facts about the work:

- The plugin ids are `io.github.spartanlaboratories.build.base`, `.build.jvm-library` and `.build.publishing`. The modules
  are `build-base`, `build-jvm-library`, `build-publishing` and `build-catalog`, all under `io.github.spartanlaboratories`.
- The plugin modules and the catalog share one version. A library that applies the JVM library and publishing plugins pins
  one framework version.
- The plugins carry the Kotlin Gradle plugin 2.5.0 and Dokka as their own dependencies. A library may also declare its own
  version of such a plugin.
- A multi-module library's Dokka aggregate at its root needs Dokka and the Kotlin Gradle plugin in one classloader.
- Maven Central is the only distribution channel, and Gradle is 9.7.1 or a later 9.x.

Three setups are compared: (a) the library's settings add `mavenCentral()` to the plugin repositories and import the
published catalog, modules apply plugins by catalog alias, and the root applies them with `apply false`; (b) a settings
plugin of the framework does the repositories, the catalog import and the classpath setup; (c) a `buildscript` classpath on
the root project.

## Bottom line

- **Use (a).** The library's `settings.gradle.kts` adds `mavenCentral()` to `pluginManagement.repositories`, adds
  `mavenCentral()` to `dependencyResolutionManagement.repositories`, and imports `io.github.spartanlaboratories:build-catalog:<version>`
  under a catalog name other than `libs`. That coordinate is the only place the framework version is written: the three plugin
  aliases come from it, so root and modules cannot disagree. The root build script requests the framework plugins with
  `apply false` in the same `plugins {}` block as Dokka, which puts the carried Kotlin Gradle plugin, Dokka and the framework's
  own classes into one classloader that every module inherits.
- **No settings plugin at `1.0.0`.** It cannot remove the `pluginManagement` repository line (the plugin itself is
  resolved from it), it cannot be applied through the catalog (Gradle forbids catalog plugins in settings), it adds a fourth
  frozen id, and what it buys (a shorter settings file, no `apply false`, a bundled toolchain resolver) is small. It can be
  added later as a new id without breaking (a). `buildscript` classpath (c) is rejected: Gradle labels it legacy, it names
  artifacts instead of ids, and it bypasses the catalog alignment.
- **Gradle 9.7.1's rule for a plugin that is already on the classpath is not "must not include a version".** A version is
  accepted when it equals the version recorded for that id in an ancestor scope, and rejected when it differs. It is also
  rejected with "unknown version" when the plugin reached the classpath only as a dependency of another plugin, which is
  exactly how the carried Kotlin Gradle plugin arrives. So a library should write `kotlin("jvm")` with no version. When a
  library does declare a version in the same `plugins {}` block as a framework plugin, Gradle resolves both into one graph and
  the highest version wins silently; a lower declared version is raised to the carried one, a higher one replaces it.
- **Hoisting is required, not only for Dokka.** Kotlin 2.5.0's own plugin reports an error when it finds itself loaded in
  several subproject classloaders, and tells the build to add the plugin to the root with `apply false`. Dokka 2.3.0 prints
  the same remedy when it cannot see the Kotlin plugin's classes.
- **Central accepts every id.** Sonatype states that a verified top-level namespace such as `io.github.example` covers any
  sub-group, and that hyphens are valid in a group id. The marker group is the plugin id, so `io.github.spartanlaboratories.build.jvm-library`
  is covered by the namespace this organization already publishes under. A plugin id therefore has to start with
  `io.github.spartanlaboratories`. Marker artifacts have `pom` packaging: they need POM metadata and signatures, not a
  javadoc or sources jar. A `-SNAPSHOT` version cannot be released to Central.
- **One thing stays outside Central:** the foojay toolchain resolver that libraries use in settings was not found on Central,
  so a library that keeps it keeps `gradlePluginPortal()` in `pluginManagement.repositories` after `mavenCentral()`.

## Findings

### F1. Plugins resolve from `pluginManagement` repositories, by marker artifact (established consensus)

By default the `plugins {}` DSL searches only the Gradle Plugin Portal; naming repositories in `pluginManagement` replaces
that default, and the Portal is searched only if listed. For a request `id("x") version "v"` Gradle looks up the marker
`x:x.gradle.plugin:v`, which depends on the implementation artifact. The marker's group is the plugin id.
Source: [Gradle user guide, Working with plugins](https://docs.gradle.org/current/userguide/plugins_intermediate.html),
read 2026-12-06.

The marker and implementation of the five plugins the framework carries are on Central (`maven-metadata.xml` read for each
on 2026-12-06): Kotlin Gradle plugin `2.5.0`, Dokka `2.3.0`, the publishing plugin `0.37.0`, detekt `2.0.0-alpha.7`, the
binary-compatibility validator `0.18.2`. The Kotlin marker `org.jetbrains.kotlin.jvm.gradle.plugin:2.5.0` declares
`org.jetbrains.kotlin:kotlin-gradle-plugin:2.5.0` as its dependency. So `mavenCentral()` alone resolves the carried
plugins and their dependencies. The carried plugins' transitive dependencies are resolved from the `pluginManagement`
repositories, not from a project's `repositories {}`: `DefaultPluginRequestApplicator.applyPlugins` applies the plugin
repositories to the script handler before it resolves.

### F2. One `plugins {}` block is one dependency graph and one classloader; children inherit parent-first (common practice, read from source at Gradle 9.7.1)

In `DefaultPluginRequestApplicator` at [v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/DefaultPluginRequestApplicator.java),
every request in a script's block adds its marker dependency to the script's classpath configuration
(`addScriptClassPathDependency`), and the resolved result is exported to the script's scope once
(`classLoaderScope.export(scriptHandler.getInstrumentedScriptClassPath())`). `ArtifactRepositoriesPluginResolver` adds each
marker with `version.require(...)`, a plain requirement, so Gradle's ordinary conflict resolution applies to the whole
block: "Gradle considers all requested versions across the dependency graph and, by default, selects the highest version"
([Gradle, Graph resolution](https://docs.gradle.org/current/userguide/graph_resolution.html)).

The scopes nest as settings scope, then the base project scope, then the root project scope, then each child project's scope
under its parent project's scope
([`BuildTreePreparingProjectsPreparer`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/configuration/BuildTreePreparingProjectsPreparer.java)
and [`InstantiatingBuildLoader`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/initialization/InstantiatingBuildLoader.java)
at v9.7.1; [`DefaultPluginRegistry.lookup`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/api/internal/plugins/DefaultPluginRegistry.java)
asks the parent registry first). Kotlin's own source states the
consequence: "Gradle uses a hierarchical ClassLoader structure where subproject buildscript ClassLoaders inherit from the
root project's buildscript ClassLoader using parent-first delegation"
([`KotlinPluginLoadedInMultipleProjectsDetectorService` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinPluginLoadedInMultipleProjectsDetectorService.kt)).
A class present in an ancestor scope therefore wins over a copy a descendant's block resolves. Gradle has an open epic to
rework this hierarchy ([gradle/gradle#25616](https://github.com/gradle/gradle/issues/25616)); there is no date.

### F3. What Gradle does with a version on a plugin that is already on the classpath (established, read from source at 9.7.1 and on the main branch)

`AlreadyOnClasspathPluginResolver` ([v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/internal/AlreadyOnClasspathPluginResolver.java))
treats a request in three ways, after checking whether the plugin's descriptor is visible in the parent scope:

| Request | Result |
|---|---|
| No version, id visible in the parent scope | Applied from the parent's classes. |
| Version equal to the version recorded for that id in an ancestor scope | Accepted. |
| Version different from the recorded one | Error: "already on the classpath with a different version (X)". |
| Version given, id visible in the parent scope, but no version recorded for it | Error: "already on the classpath with an unknown version, so compatibility cannot be checked". |

`PluginVersionTracker` records a version only for an id that was itself requested with a version (or given one by a
`pluginManagement.plugins {}` entry). An id that is on the classpath only because another plugin depends on it has no record.
Gradle's own integration test `AlreadyOnClasspathPluginUseIntegrationTest` covers the same-version and different-version
cases. The older rule that a request for a plugin already on the classpath "must not include a version" no longer matches
Gradle 9.7.1 for community plugins; `PluginDependencySpec.version` documents it only for core plugins.

Consequences for a library that applies a framework plugin which carries the Kotlin Gradle plugin:

| Setup | What loads and which version |
|---|---|
| Root block: framework plugins `apply false`. Modules: bare `kotlin("jvm")`. | One Kotlin Gradle plugin, 2.5.0, in the root's loader; modules reuse it. |
| Same, but a module writes `kotlin("jvm") version "x"`. | Error "unknown version": the root never requested Kotlin with a version. |
| Root block requests the framework plugins and `kotlin("jvm") version "x" apply false` together. | One graph: the Kotlin marker requires `kotlin-gradle-plugin:x`, the framework requires 2.5.0, the highest loads. The tracker records `x` for the id although another version may be loaded. Modules may then write bare `kotlin("jvm")` or exactly `version "x"`. |
| No root declaration. A module's block requests the framework plugin and `kotlin("jvm") version "x"`. | One graph in that module's loader, highest loads, and each module has its own copy: the multiple-loader error and the empty Dokka modules follow (F4). |
| Versions set through `pluginManagement { plugins { id(...) version "x" } }` (what the organization's repositories do today). | The original request has no version, so the subproject check is skipped and nothing can fail; the version still joins the same graph and the highest still wins. A mismatch is invisible. |

Which wins and in which loader: within one block, the highest version of each module in the graph, in that block's loader;
across blocks, the ancestor's classes. A declared version lower than 2.5.0 therefore has no effect on the loaded classes and
a declared higher one runs the framework's code on a Kotlin Gradle plugin it was not built against.

### F4. A multi-module build must hoist the plugins to the root (established: three independent sources agree)

- Kotlin Gradle plugin 2.5.0 raises an ERROR, `PluginLoadedInMultipleProjectsError`: "The Kotlin Gradle plugin was loaded
  multiple times in different subprojects, which is not supported and may break the build." Its solution text is "Please add
  the Kotlin plugin to the common parent project or the root project, then remove the versions in the subprojects. If the
  parent project does not need the plugin, add 'apply false' to the plugin line." It can be silenced with
  `kotlin.pluginLoadedInMultipleProjects.ignore=true` ([`KotlinToolingDiagnostics` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/diagnostics/KotlinToolingDiagnostics.kt)).
- Dokka 2.3.0 warns when it cannot load `KotlinBasePlugin` in a project: "1. Apply the Dokka and Kotlin plugins to the root
  project using the `plugins {}` DSL. (If the root project does not need the plugins, use 'apply false') 2. Remove the Dokka
  and Kotlin plugins versions in the subprojects" ([`KotlinAdapter` at v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt)).
  Dokka's published user guide says only that it "uses the Kotlin Gradle plugin to automatically configure source sets"
  ([Dokka, Gradle](https://kotlinlang.org/docs/dokka-gradle.html)); the classloader remedy is documented in the plugin's own
  warning, not on that page.
- The organization's R-104 and the KotlinBottools and MyGameTools root scripts apply the same remedy.
- Gradle documents `apply false` as the way to make a plugin available to subprojects: "This approach, while optional, makes
  the plugins available to be explicitly applied in specific subprojects"
  ([Gradle, Working with plugins](https://docs.gradle.org/current/userguide/plugins_intermediate.html)), and tracks the
  best-practice gap in [gradle/gradle#35117](https://github.com/gradle/gradle/issues/35117).

Because a block is one graph (F2), hoisting the framework's own plugins puts everything they carry into the root's loader
together: Kotlin Gradle plugin, Dokka, the publishing plugin, detekt and the binary-compatibility validator. The root's
`id("org.jetbrains.dokka")` request must sit in that same block. It needs a version, because "already on the classpath" is
judged against the parent scope, not against the same block; that version should be the one the catalog publishes.

### F5. Importing a published catalog (established consensus)

- Gradle: "Gradle downloads the TOML file from whatever repositories are configured in the `dependencyResolutionManagement`
  block", so the catalog needs a `dependencyResolutionManagement.repositories` entry in addition to the `pluginManagement`
  one. A plugin entry in a catalog resolves with its required version only.
- "You cannot use a plugin declared in a version catalog in your settings file or settings plugin."
- `from()` may be called once per catalog name, and a project's own `gradle/libs.versions.toml` is auto-imported as `libs`, so
  the framework's catalog needs another name.
- `PluginDependencySpec.version(Provider<String>)` exists since Gradle 7.2, so `id("org.jetbrains.dokka") version <catalog>.versions.<dokka>`
  is valid and avoids a second literal.
- Gradle names the published catalog "the best approach for organizations that need to distribute a catalog to many
  independent builds", and lists a settings plugin as the most flexible route that "requires more effort".
  Source: [Gradle, Version catalogs](https://docs.gradle.org/current/userguide/version_catalogs.html), read 2026-12-06;
  [`PluginDependencySpec` at v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/plugin/use/PluginDependencySpec.java).

### F6. Version alignment of the three plugin modules and the catalog (common practice)

The catalog is the alignment device. Ktor publishes `io.ktor:ktor-version-catalog` on Central with its own plugin at the
release version (`ktor = {id = "io.ktor.plugin", version.ref = "ktor" }` under `[plugins]`, `ktor = "3.6.2"` under
`[versions]`), and its documentation tells libraries to write
`create("ktorLibs").from("io.ktor:ktor-version-catalog:3.6.2")`
([Ktor docs](https://ktor.io/docs/client-dependencies.html), [the 3.6.2 catalog](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/ktor-version-catalog-3.6.2.toml)).
Micronaut's platform catalog on Central carries plugin aliases for the Kotlin plugins it builds with (`kotlin-jvm = {id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }`)
([micronaut-platform 5.2.9](https://repo1.maven.org/maven2/io/micronaut/platform/micronaut-platform/5.2.9/micronaut-platform-5.2.9.toml)).
Both pin once, at the import, and every alias follows.

Gradle's conflict resolution backs this up for modules that depend on each other: if `build-jvm-library`'s POM depends on
`build-base` at the same version, a block that mixes pins resolves each shared module to the highest version, never to a
mixed set. It does not fail on a mix; it silently runs the higher. A single import, not three literals, is what keeps the
pin single.

### F7. Central's rules for the ids and artifacts (established: Sonatype documentation)

- Sub-groups: "When we grant permissions at the top-level groupId, like io.github.example, you can publish any components
  under that groupId or any sub-groups that look like io.github.example.mysubgroup1 or io.github.example.android."
  ([Sonatype, Coordinates](https://central.sonatype.org/publish/requirements/coordinates/)). So
  `io.github.spartanlaboratories.build.base` and the other two ids are covered with no extra registration.
- Hyphens: "Hyphens are perfectly acceptable in groupIds" ([Sonatype, Namespace](https://central.sonatype.org/register/namespace/)),
  and the Kotlin-ecosystem marker `org.jetbrains.kotlinx.binary-compatibility-validator` is already on Central with a
  hyphenated group.
- The namespace is already in use: `https://repo1.maven.org/maven2/io/github/spartanlaboratories/` lists `GeneralTools/`,
  `WebTools/`, `webtools-http/`, `MyGameServer/` and others (read 2026-12-06). A GitHub-organization namespace is not
  registered automatically, so this namespace was verified another way; nothing further is needed for sub-groups.
- A marker is a `pom` artifact. Sonatype: "Projects with packaging other than pom have to supply JAR files that contain
  Javadoc and sources", "All files deployed need to be signed with GPG/PGP", and a POM needs name, description, url,
  license, developer and SCM ([Sonatype, Requirements](https://central.sonatype.org/publish/requirements/)). The publishing
  plugin 0.37.0 handles a plugin project's marker publications separately: its source comments "skip the plugin marker
  artifact which has its own group id based on the plugin id", and its changelog records "fix plugin marker pom not containing
  name and description" ([`MavenPublishBaseExtension` at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)).
- The version "cannot end in -SNAPSHOT" on Central, so builds before the first release are never consumed from Central.

### F8. A settings plugin (b): what it would buy and cost (one source's design reading, derived from Gradle source)

Buys:

1. Two fewer settings blocks. The plugin can call `settings.dependencyResolutionManagement { versionCatalogs { create(...) { from(...) } } }`
   with its own version baked in, so the one pin becomes the settings plugin's version.
2. No `apply false`. A settings script's `plugins {}` classpath is exported to the settings scope, which is the ancestor of
   the root project's scope. A settings plugin that depends on the Kotlin Gradle plugin and Dokka puts both above every
   project, so `id("org.jetbrains.dokka")` and `kotlin("jvm")` need no version anywhere and cannot end up in several loaders.
3. A place to apply the foojay toolchain resolver, which a JDK 21 toolchain default needs on machines without JDK 21.

Costs:

1. It does not remove `pluginManagement.repositories { mavenCentral() }`: the settings plugin is itself resolved from those
   repositories. The settings file still has a plugin-repository block and now also a `plugins {}` line.
2. It cannot be applied by catalog alias ("You cannot use a plugin declared in a version catalog in your settings file or
   settings plugin"), so its version is a literal in settings; the pin count does not drop.
3. A fourth published id, `...build.settings` (or similar), is Stable Core from `1.0.0` and a new module, marker and test
   surface the work does not list today.
4. It mutates build-wide state at settings time (repositories, catalogs), which interacts with a library's own
   `repositoriesMode` and its own `dependencyResolutionManagement`.
5. Any request for `kotlin("jvm") version "x"` in the build then fails with "unknown version" (F3). That is loud rather than
   silent, which is arguably good, but it removes a library's ability to pin its own Kotlin.

The settings-scope behaviour in benefit 2 is read from `DefaultPluginRequestApplicator`, `BuildTreePreparingProjectsPreparer`
and `AlreadyOnClasspathPluginResolver`; no build was run.

### F9. A `buildscript` classpath (c) (established consensus that it is legacy)

Gradle's guide says of `buildscript {}`: "This approach is less common with newer versions of Gradle, as the plugins {} block
simplifies plugin usage", and its table marks it "Legacy". It names implementation artifacts
(`io.github.spartanlaboratories:build-jvm-library:<v>`, one line per module) instead of plugin ids, so the three modules'
versions are three literals, the catalog does not apply, and its own repository block repeats `mavenCentral()`. The ids then
resolve from the parent's classpath with no version, and a versioned request fails with "unknown version" (F3). It does put
everything in the root's loader, so it satisfies the classloader requirement, but it gives up the alignment device.

## How comparable projects do it

- **Ktor** (`io.ktor:ktor-version-catalog:3.6.2`, Central): one catalog, own plugin alias at the release version, one import
  line named `ktorLibs`, no settings plugin.
- **Micronaut** (`io.micronaut.platform:micronaut-platform:5.2.9`, Central): catalog with the platform's libraries and plugin
  aliases for the Kotlin plugins at the version it builds with.
- **Kotlin Gradle plugin 2.5.0 and Dokka 2.3.0**: both detect a split classloader and tell the build to hoist the plugins to
  the root with `apply false` and to drop versions in subprojects (F4). The pattern is the maintainers' stated remedy.
- **The organization's repositories today** (KotlinBottools, WebTools, MyGameTools) use `pluginManagement { includeBuild("build-logic") }`
  and a `pluginManagement { plugins { id(...) version ... } }` block, with the root applying the Kotlin plugins `apply false`
  and a gating test that keeps the versions equal to the build-logic's dependencies. A library on the published framework
  replaces that block and that test with the catalog import: the pins come from one place by construction.
- **GeneralTools** keeps its one settings-level plugin version outside its catalog for the reason Gradle states (a settings
  file cannot use a catalog's plugins), the same limit that would hit a framework settings plugin.

## Pitfalls and regrets

- **The chicken-and-egg repository line.** `pluginManagement.repositories` must exist in the library's settings before any
  framework plugin or settings plugin can be resolved. Listing `mavenCentral()` there silently drops the Plugin Portal;
  anything a library applies from the Portal (the foojay resolver was not found on Central) needs `gradlePluginPortal()` listed
  too.
- **The catalog needs its own repository block.** Without `dependencyResolutionManagement.repositories`, the import fails
  even though `pluginManagement.repositories` names Central.
- **Naming the imported catalog `libs`** collides with a library's own `gradle/libs.versions.toml`.
- **A literal Dokka or Kotlin version at the root** can differ from the carried one; the highest wins and the tracker records
  the other. Take it from the catalog.
- **Hoisting only some plugins.** A framework plugin that only a module requests is loaded per module, with its carried
  third-party plugins. Dokka and the Kotlin plugin then resolve to the ancestor's classes while the rest are duplicated,
  which is the shape Gradle's build-service issue [#17559](https://github.com/gradle/gradle/issues/17559) describes. Hoist
  every framework plugin a module applies.
- **`pluginManagement.plugins` hides mismatches** (F3); the framework's README should not recommend it for the carried ids.
- **Version drift across the three modules** is never an error. Only the catalog and the modules' mutual dependencies keep
  them aligned; the framework's own tests should assert both.
- **The hierarchy is under review** ([#25616](https://github.com/gradle/gradle/issues/25616)); the setup relies on a
  documented, widely used behaviour, but a later Gradle could change it. Keep a TestKit build of the multi-module shape
  (root `apply false`, two modules, aggregate) in the framework's integration tests so a Gradle update shows it.
- **Central is immutable and slow to propagate.** A release cannot be corrected after it is published, and a release is not
  resolvable the moment it is published; libraries pinning a just-released version can fail for a while.

## Recommendation for this repository

Adopt (a), written in the framework's README as a single copy-paste block, and add no settings plugin at `1.0.0`.

```kotlin
// settings.gradle.kts
pluginManagement {
    repositories {
        mavenCentral()
        // gradlePluginPortal()   // only for plugins that live there, such as the foojay toolchain resolver
    }
}
dependencyResolutionManagement {
    repositories { mavenCentral() }
    versionCatalogs {
        create("spartan") { from("io.github.spartanlaboratories:build-catalog:1.0.0") }
    }
}

// build.gradle.kts of the root project of a multi-module library
plugins {
    alias(spartan.plugins.jvmLibrary) apply false
    alias(spartan.plugins.publishing) apply false
    id("org.jetbrains.dokka") version spartan.versions.dokka     // the aggregate; the version comes from the catalog
}

// build.gradle.kts of each module
plugins {
    alias(spartan.plugins.jvmLibrary)
    alias(spartan.plugins.publishing)
}
```

A single-module library writes the module block in its root and needs no hoisting. The names `spartan`, `jvmLibrary` and the
Dokka version entry are placeholders for what the catalog's own design (a sibling question) names them.

Reasoning: the catalog import is the one pin; hoisting the framework's plugins puts the carried Kotlin Gradle plugin and Dokka
in the root's loader in one resolution; and the same setup is what Kotlin and Dokka tell their users. A settings plugin
removes two settings blocks but not the repository block, cannot be pinned through the catalog, and adds a frozen id.
Rejecting it now costs nothing later: it would be a new id, so adding it is additive.

What the framework has to make true for this to hold:

1. The `[plugins]` entries for the three ids come from one version entry, and `build-jvm-library` and `build-publishing`
   depend on `build-base` (and any other framework module they use) at the same version, so a mixed pin resolves upward
   rather than to a mixed set.
2. `build-jvm-library` carries the Kotlin Gradle plugin and `build-publishing` carries Dokka as runtime dependencies resolvable
   from Central alone (all five carried plugins and the Kotlin 2.5.0 marker were found on Central); neither plugin adds
   repositories.
3. The catalog's `[versions]` holds the Kotlin and Dokka versions the plugins carry, so a library's root can write
   `version spartan.versions.dokka` and, for the serialization compiler plugin, the carried Kotlin version.
4. The README tells a library: write `kotlin("jvm")` with no version; a plugin the framework does not carry (the
   serialization compiler plugin) is requested at the catalog's Kotlin version in the root block with `apply false`; and
   declaring another Kotlin or Dokka version changes what loads for the whole build (F3).
5. The integration tests include a multi-module TestKit build in this shape with the aggregate, and a negative case that
   asserts the "unknown version" failure for a module-level `kotlin("jvm") version "x"`, so the documented behaviour is
   checked against each Gradle the framework supports.
6. Marker publications carry the POM metadata and signatures Central requires; this is the publishing plugin's
   Gradle-plugin platform (a sibling question), and the first release's staging check should look at the three markers
   explicitly.

## Load-bearing claims

1. **Plugins resolve from the Gradle Plugin Portal unless `pluginManagement` names repositories, and naming them replaces the default.**
   "By default, the plugins{} DSL resolves plugins from the public Gradle Plugin Portal." and "If you don't want the Gradle
   Plugin Portal to be searched, omit the gradlePluginPortal() line."
   [Gradle user guide, Working with plugins](https://docs.gradle.org/current/userguide/plugins_intermediate.html), read 2026-12-06.
2. **A marker artifact has the plugin id as its group and `<id>.gradle.plugin` as its artifact.**
   "Gradle will look for a Plugin Marker Artifact with the coordinates plugin.id:plugin.id.gradle.plugin:plugin.version."
   Same page, read 2026-12-06.
3. **`apply false` in the root makes a plugin available to subprojects.**
   "This approach, while optional, makes the plugins available to be explicitly applied in specific subprojects."
   Same page, read 2026-12-06.
4. **A request with a version for a plugin already on the classpath fails when the version differs or when none is recorded.**
   `"The request for this plugin could not be satisfied because " + "the plugin is already on the classpath with an unknown version, so compatibility cannot be checked."`
   and `"the plugin is already on the classpath with a different version (" + existingVersion + ")."`
   [`AlreadyOnClasspathPluginResolver`, gradle/gradle v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/internal/AlreadyOnClasspathPluginResolver.java).
5. **A version is recorded only for a plugin that was itself requested with a version, and lookup walks the ancestor scopes.**
   `String pluginVersion = resolved.getPluginVersion(); if (pluginVersion != null) { pluginVersionTracker.setPluginVersionAt(`
   in `DefaultPluginRequestApplicator` (same file as claim 6), and in `PluginVersionTracker`:
   `public String findPluginVersionAt(ClassLoaderScope scope, String pluginId) {` followed by `while (scope != null) {`
   [`PluginVersionTracker`, gradle/gradle v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/tracker/internal/PluginVersionTracker.java).
6. **All requests of one `plugins {}` block share one resolved classpath, exported to the script's scope once.**
   `pluginDependencies.getAdditionalDependencies().forEach(scriptHandler::addScriptClassPathDependency);` and
   `classLoaderScope.export(scriptHandler.getInstrumentedScriptClassPath());`
   [`DefaultPluginRequestApplicator`, gradle/gradle v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/DefaultPluginRequestApplicator.java).
7. **Each plugin marker is added as a plain requirement, so conflicts resolve to the highest version.**
   `version.require(getPluginVersion());`
   [`ArtifactRepositoriesPluginResolver`, gradle/gradle v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/internal/ArtifactRepositoriesPluginResolver.java)
   and "Gradle considers all requested versions across the dependency graph and, by default, selects the highest version."
   [Gradle user guide, Graph resolution](https://docs.gradle.org/current/userguide/graph_resolution.html), read 2026-12-06.
8. **A parent project's plugin classes are visible to subprojects with parent-first delegation.**
   "Gradle uses a hierarchical ClassLoader structure where subproject buildscript ClassLoaders inherit from the root project's
   buildscript ClassLoader using parent-first delegation."
   [`KotlinPluginLoadedInMultipleProjectsDetectorService`, JetBrains/kotlin v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinPluginLoadedInMultipleProjectsDetectorService.kt).
9. **Kotlin Gradle plugin 2.5.0 errors when loaded per subproject and prescribes the root `apply false`.**
   "The Kotlin Gradle plugin was loaded multiple times in different subprojects, " + "which is not supported and may break the build." and
   "Please add the Kotlin plugin to the common parent project or the root project, then remove " + "the versions in the subprojects. If the parent project does not need the plugin, add " + "'apply false' to the plugin line."
   [`KotlinToolingDiagnostics`, JetBrains/kotlin v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/diagnostics/KotlinToolingDiagnostics.kt).
10. **Dokka 2.3.0 gives the same remedy when it cannot load the Kotlin plugin's classes.**
    "1. Apply the Dokka and Kotlin plugins to the root project using the `plugins {}` DSL." and
    "(If the root project does not need the plugins, use 'apply false')" and
    "2. Remove the Dokka and Kotlin plugins versions in the subprojects."
    [`KotlinAdapter`, Kotlin/dokka v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/adapters/KotlinAdapter.kt).
11. **A published catalog is imported in settings and resolved from `dependencyResolutionManagement` repositories.**
    "Gradle downloads the TOML file from whatever repositories are configured in the dependencyResolutionManagement block and makes its entries available as type-safe accessors."
    [Gradle user guide, Version catalogs](https://docs.gradle.org/current/userguide/version_catalogs.html), read 2026-12-06.
12. **A catalog's plugin cannot be used in settings or a settings plugin; `from()` is once per catalog.**
    "You cannot use a plugin declared in a version catalog in your settings file or settings plugin." and
    "The from() method, which loads a catalog from a TOML file or a published artifact, may only be called once per catalog."
    Same page, read 2026-12-06.
13. **Gradle recommends the published catalog for many independent builds and calls the settings plugin the costlier route.**
    "This is the best approach for organizations that need to distribute a catalog to many independent builds." and
    "This offers the most flexibility but requires more effort."
    Same page, read 2026-12-06.
14. **A plugin version may come from a catalog `[versions]` entry.**
    "@param version the version provider, for example as found in a version catalog" and "@since 7.2".
    [`PluginDependencySpec`, gradle/gradle v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/plugin/use/PluginDependencySpec.java).
15. **`buildscript {}` is legacy.**
    "This approach is less common with newer versions of Gradle, as the plugins {} block simplifies plugin usage."
    [Gradle user guide, Working with plugins](https://docs.gradle.org/current/userguide/plugins_intermediate.html), read 2026-12-06.
16. **A verified namespace covers sub-groups.**
    "When we grant permissions at the top-level groupId, like io.github.example, you can publish any components under that groupId or any sub-groups that look like io.github.example.mysubgroup1 or io.github.example.android."
    [Sonatype Central, Coordinates](https://central.sonatype.org/publish/requirements/coordinates/), read 2026-12-06.
17. **Hyphens are valid in a group id.**
    "Hyphens are perfectly acceptable in groupIds, and you would not need to change your Java package name to match it."
    [Sonatype Central, Namespace](https://central.sonatype.org/register/namespace/), read 2026-12-06.
18. **A GitHub organization's namespace is not registered automatically.**
    "Currently, we only support the GitHub username that you used to sign up, so io.github.<github organization name> is not available as an automatically registered namespace."
    Same page, read 2026-12-06.
19. **Central's requirements for a marker (`pom` packaging): signed, with POM metadata; javadoc and sources only for non-`pom` packaging; no `-SNAPSHOT`.**
    "Projects with packaging other than pom have to supply JAR files that contain Javadoc and sources." and
    "All files deployed need to be signed with GPG/PGP and a .asc file containing the signature must be included for each file." and
    "The version can be an arbitrary string but cannot end in -SNAPSHOT".
    [Sonatype Central, Requirements](https://central.sonatype.org/publish/requirements/), read 2026-12-06.
20. **The publishing plugin 0.37.0 keeps a marker's group id (the plugin id) and gives the marker POM a name and description.**
    "skip the plugin marker artifact which has its own group id based on the plugin id" and "fix plugin marker pom not containing name and description."
    [`MavenPublishBaseExtension` at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)
    and [its CHANGELOG](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/CHANGELOG.md).
21. **Ktor publishes a catalog on Central that lists its own plugin at the release version, and tells libraries to import it by coordinate.**
    `ktor = {id = "io.ktor.plugin", version.ref = "ktor" }` and `create("ktorLibs").from("io.ktor:ktor-version-catalog:3.6.2")`.
    [Ktor catalog 3.6.2](https://repo1.maven.org/maven2/io/ktor/ktor-version-catalog/3.6.2/ktor-version-catalog-3.6.2.toml) and
    [Ktor docs](https://ktor.io/docs/client-dependencies.html), read 2026-12-06.
22. **The carried plugins' markers are on Central at the versions the framework carries or can carry.**
    `<artifactId>org.jetbrains.kotlin.jvm.gradle.plugin</artifactId>` ... `<release>2.5.0</release>`;
    `<artifactId>org.jetbrains.dokka.gradle.plugin</artifactId>` ... `<release>2.3.0</release>`;
    `<artifactId>dev.detekt.gradle.plugin</artifactId>` ... `<release>2.0.0-alpha.7</release>`;
    `<artifactId>com.vanniktech.maven.publish.gradle.plugin</artifactId>` ... `<release>0.37.0</release>`;
    `<artifactId>org.jetbrains.kotlinx.binary-compatibility-validator.gradle.plugin</artifactId>` ... `<release>0.18.2</release>`.
    The `maven-metadata.xml` of each marker under `https://repo1.maven.org/maven2/`, read 2026-12-06.
23. **The organization's namespace already holds published artifacts.**
    The directory listing `https://repo1.maven.org/maven2/io/github/spartanlaboratories/` shows `GeneralTools/`, `WebTools/`, `webtools-http/`,
    `MyGameServer/`, read 2026-12-06.

## Gaps

- **No build was run.** Every Gradle, Kotlin and Dokka behaviour above was read from source at the cited tag (Gradle 9.7.1,
  Kotlin 2.5.0, Dokka 2.3.0) and from Gradle's own integration tests, not executed. The multi-module TestKit build in the
  recommendation is what would confirm F3's table on 9.7.1 and a later 9.x. The same applies to the settings-scope reading in F8.
- **Later 9.x releases.** The version-tracker and resolver code was compared between 9.7.1 and the main branch, where it
  differs only by a local-plugin case for included builds; no 9.8 or 9.9 release was read.
- **The foojay resolver on Central.** Its marker and implementation paths returned 404 on Central on 2026-12-06; this is a
  single probe, so treat "Portal only" as likely rather than certain.
- **Typed accessors for transitively applied plugins from a published plugin.** The organization's repositories show `dokka {}`
  and `mavenPublishing {}` accessors working through an included-build convention plugin; the same for a published plugin on
  Gradle 9.7.1's embedded Kotlin 2.4.0 is the sibling question on the plugin modules' form.
- **Whether the serialization compiler plugin's declared version matters beyond matching Kotlin.** The recommendation follows the
  organization's existing rule (the plugin equals the Kotlin version); no Kotlin source was read on how the compiler plugin
  artifact's version is chosen.
- **Whether a settings plugin can add `pluginManagement` repositories after settings evaluation began** was not established; it
  does not affect the recommendation, since a settings plugin cannot resolve itself without them.
- **Dokka's generator classpath repositories.** KotlinBottools' root declares `repositories { mavenCentral() }` for Dokka's
  and the aggregate's resolution; the library's `dependencyResolutionManagement.repositories` entry in the recommendation
  covers it, but Dokka's own requirement was not read.
- **Central snapshots.** Whether Central's portal serves `-SNAPSHOT` builds was not checked; the recommendation assumes
  unreleased `1.0.0-SNAPSHOT` builds reach a consumer only through Maven Local or the framework's own TestKit repository.
- **Catalog entry names** (`spartan`, `jvmLibrary`, the Dokka and Kotlin version entries) belong to the catalog's own design.
- **Isolated projects.** Whether hoisting plugins in the root with `apply false` behaves under Gradle's isolated-projects
  mode was not examined.
