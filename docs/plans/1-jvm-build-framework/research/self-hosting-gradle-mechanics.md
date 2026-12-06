# Building this repository with its own released plugins: what Gradle allows

Gradle 9.7.1, read from its documentation and source at the `v9.7.1` tag. No build was run: every behaviour below is read from
source or documentation and is marked **Derived** where it is an inference from them rather than a statement in them.

## 1. Question

Once a release of the framework is on Maven Central, can the modules of this repository be built by the latest released
version of its plugins, resolved from Central, while the same build produces the next version of those plugins? Which modules
could they build, and is "the latest release" a pinned version moved after each release or a dynamic version?

Two things the answer must let a reader decide plainly:

- **(i)** where a module of this repository applies the framework's plugins, can it take the latest released plugins from
  Central instead of unreleased source;
- **(ii)** can that release be what builds this repository in general, and with what limits.

The requirements it must meet are the repository's: Maven Central is the only repository; the first release is `1.0.0`, so
none exists to build it; the publishing plugin accepts a Kotlin/JVM module only at `1.0.0`; the release is one invocation of
`./gradlew <:module:publishAndReleaseToMavenCentral ...>` of the root build from the merged default branch and must build
the same from its commit later; the tests resolve the plugins from a file repository this build publishes to; a defective
release must not stop its own fix from being built.

## 2. Bottom line

- **(i) Yes, mechanically, for the module kinds the released plugins support.** A module that applies
  `io.github.spartanlaboratories.build.jvm-library` takes it from Central at a version, in a root `plugins {}` block with
  `apply false`. Gradle does not substitute a project of the same build for the external artifact: only an included build's
  projects are substituted, and the main build's projects are not, unless the build self-includes with `includeBuild(".")`. The
  modules therefore stay the released plugins' consumers, and the released classes (N) never meet the classes the module
  compiles (N+1).
- **(ii) No, not at `1.0.0`, and not "in general".** At `1.0.0` the released plugins could build the two unpublished
  Kotlin/JVM modules (`test-harness`, `acceptance-tests`) completely, and the compile, analysis and test half of the three
  plugin modules. They could not publish any plugin module (`java-gradle-plugin` is rejected), nor build the catalog, the
  markers or the markers' JavaScript check (no Kotlin/JVM, multiplatform, Kotlin/JS). `build-logic` keeps the publication
  convention for the plugin modules, the catalog and the markers, and the markers' build.
- **Take "the latest release" as a static pin, never a dynamic version.** The plugins DSL does accept `latest.release`, `1.+`
  and ranges, and dependency locking can freeze them, but a lock file that is the only thing keeping the build reproducible is
  a pin held in a format Dependabot and Renovate do not move for build scripts (they handle `gradle.lockfile`, and Gradle names
  the script lock files `buildscript-gradle.lockfile` and `settings-gradle.lockfile`). The pin belongs in an unpublished
  `[plugins]` table of a second version catalog; Dependabot and Renovate both move catalog plugin entries and look the plugin's
  marker up in Maven Central.
- **One Kotlin Gradle plugin loads, and it is the higher of the two requests.** When a root `plugins {}` block requests both
  `build-logic`'s conventions and a released framework plugin, one resolution produces one class path; the Kotlin Gradle
  plugin is the newest of the versions the two ask for. A pin that lags the catalog therefore runs the released plugin on a
  newer Kotlin Gradle plugin than it was built against; the reverse cannot happen except under a lock file or a strict
  constraint.
- **The release invocation does not change** if every published module shares one classloader for
  `com.vanniktech.maven.publish`: `publishAndReleaseToMavenCentral` is registered per module by the call
  `publishToMavenCentral()` that the publishing plugin makes, and the upload is one bundle through a build service keyed by a
  fixed name. What does change is how the organization's release process recognises a published module: the framework's
  publishing plugin applies the *base* plugin `com.vanniktech.maven.publish.base` and sets no `coordinates(...)`.
- **Recommendation: keep `build-logic` as the one builder of every module for `1.0.0`**, and treat released-plugin
  self-application as a later, narrow step with a static pin, limited to unpublished Kotlin/JVM modules until the publishing
  plugin gains Gradle plugin, catalog and multiplatform support. Details in section 6.

## 3. Findings

Evidence tiers: **Documented** (Gradle or tool documentation), **Source** (code at a pinned tag), **Common practice** (what a
mature project visibly does), **Derived** (inferred from the cited sources, not executed). Earlier findings of this plan that
already settle a point are cited by file name.

### 3.1 Gradle mechanics

#### F1. A project of the same build is never substituted for the plugin's external artifact (Documented, Source; Gradle 9.7.1)

- The plugin request is turned into an external-module dependency: the marker module is
  `<id>:<id>.gradle.plugin`, required at the requested version, added to the script's `classpath` configuration with
  `scriptHandler::addScriptClassPathDependency`. The marker's POM then leads to the implementation artifact
  (`io.github.spartanlaboratories:build-base:<version>` and so on). ([`ArtifactRepositoriesPluginResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/internal/ArtifactRepositoriesPluginResolver.java),
  [`DefaultPluginRequestApplicator`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/DefaultPluginRequestApplicator.java))
- The only resolver that turns a selector into a local project is `ProjectDependencyResolver`, and it acts only on
  `DefaultProjectComponentSelector`, an explicit `project(":x")` dependency. A `group:name:version` selector is never mapped to
  a project of the same build. ([`ProjectDependencyResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/projectmodule/ProjectDependencyResolver.java))
- Automatic substitution by `group:name` exists only for **included builds**, and "By default, substitutions are not
  registered for the _main_ build"; the main build's projects become addressable by coordinates only if the build includes
  itself with `includeBuild(".")`. ([composite_builds.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/structuring-builds/composite_builds.adoc))
- So in this repository's layout (the plugin modules are projects of the root build, `build-logic` is an included build whose
  plugin ids differ) the build script classpath resolves the released artifacts from Central, with no error and no warning.
  The two forms that would change it, and that a design must avoid:
  - `includeBuild(".")` in the settings: every external request for `io.github.spartanlaboratories:build-base` (including the
    released `build-jvm-library`'s own dependency on it) would be replaced by the local project, so the "released" plugin would
    run on unreleased source.
  - Moving the plugin modules into an included build, as the alternative in `architecture.md` section 10 describes: the same
    substitution applies, and an included build's plugin also masks a Central plugin of the same id, because Gradle's plugin
    resolver chain asks core, then the injected class path, then "plugins coming from included builds", then the repositories,
    in that order ([`PluginResolverFactory`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/PluginResolverFactory.java)).

#### F2. A project configuration that reaches the same `group:name` at another version is a version conflict, resolved by version (Source, Documented; Gradle 9.7.1)

- The script class path (`classpath`) holds no project component of this build, so it never sees the conflict. A *project*
  configuration (a module's `compileClasspath`, `runtimeClasspath`, `testRuntimeClasspath`, or the class path that
  `pluginUnderTestMetadata` writes) sees one only if its graph holds both the project and an external module with the same
  `group:name`, for example a test that depends on the released `build-base` as a library next to `project(":build-base")`.
- In that case the two are one module in the conflict handler. The default resolver is by version number
  ("In case of conflict, Gradle by default uses the newest of conflicting versions."), and the project is preferred over the
  external module only when the configuration opts in with `resolutionStrategy.preferProjectModules()`
  (`DependencyGraphResolver.createModuleConflictResolver` returns the plain version resolver whenever the conflict resolution is
  not `preferProjectModules`, and wraps it in `ProjectDependencyForcingResolver` only when it is). ([`ResolutionStrategy`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/ResolutionStrategy.java),
  [`DependencyGraphResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/DependencyGraphResolver.java),
  [`ProjectDependencyForcingResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/ProjectDependencyForcingResolver.java))
- Consequence (Derived): by default the higher version wins, project or not. A project at `1.0.1-SNAPSHOT` beats an external
  `1.0.0`; a project at `1.0.0` that meets an external `1.0.1` loses its own classes to the jar, silently. Gradle prints no
  warning for either. The remedies are to keep the released artifact out of project configurations (the designed shape) or to
  resolve it in a separate configuration with `preferProjectModules()` off and no project dependency in its graph.

#### F3. Classloaders: the released classes sit only on the outer build's script class path (Derived from Source and Documented)

- **Compilation.** The Kotlin and Java compilers read the module's `compileClasspath`, which never holds the build script
  class path. `com.spartanlabs.build.*` at N is on the script class path; the same names at N+1 are the module's own sources.
  They are in different configurations and different loaders.
- **`validatePlugins` and `pluginUnderTestMetadata`.** Both read the module's own output and its `main` runtime class path
  (the earlier testing findings establish what the manifest holds). The released plugin is not on that class path.
- **The test JVM.** A `Test` task starts a separate worker whose class path is the task's `classpath` (the module's test
  runtime class path); the build script class path is not part of it. N is therefore absent from the module's own tests.
- **TestKit.** The nested build runs "in a *separate* process from your tests" and "does not share the same classpath or
  classloaders as the test process". With `withDebug(true)` it runs "in the same process that is using the Gradle Runner".
  ([test_kit.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/plugin-development/test_kit.adoc),
  [`GradleRunner`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/test-kit/src/main/java/org/gradle/testkit/runner/GradleRunner.java))
  The nested build is its own Gradle instance, so it does not see the outer build's script class path either way.
- **Injection beats Central.** The injected class path resolver is consulted before the repository resolver, finds the plugin
  by id alone and ignores the version, so a nested build that carries `version "1.0.0"` with injection gets N+1 from the
  injected class path and never reaches Central, even though N is there
  ([`DefaultInjectedClasspathPluginResolver.resolve`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/service/internal/DefaultInjectedClasspathPluginResolver.java)).
  The end-to-end tests, which use a file repository and no injection, are the ones that could pick up a released N if a
  generated settings file listed Central for the organization's group; the file repository must stay `exclusiveContent`
  for it (as `plugin-testing-harness.md` already specifies).
- **Not established:** the class loader layout of an in-process (`withDebug(true)`) nested build inside the test JVM, where the
  module's N+1 classes are also on the test JVM's application class path. The integration tests need not use debug mode.

#### F4. The Kotlin Gradle plugin loads once, at the highest version either request asks for (Source, Documented; Gradle 9.7.1, Kotlin 2.5.0)

- **What the rule is.** The Kotlin Gradle plugin registers a shared build service under one fixed name and reports
  `PluginLoadedInMultipleProjectsError` when a second project's class definition does not match the registered instance
  ("`(Class, ClassLoaderA) != (Class, ClassLoaderB)`"). It is a check on class identity across subproject loaders, not on
  versions. ([`KotlinPluginLoadedInMultipleProjectsDetectorService` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinPluginLoadedInMultipleProjectsDetectorService.kt))
- **Both hoisted in one block.** One `plugins {}` block is one resolution: `applyPlugins` adds every request as a dependency of
  one script handler and exports one class path. The included build's convention plugin (carrying Kotlin Gradle plugin X as a
  runtime dependency) and the released `build-jvm-library` (requiring Y) land in one graph, and Gradle's default conflict
  rule takes the newest. One Kotlin Gradle plugin loads: `max(X, Y)`. Neither a warning nor an error is raised. (Derived from
  F1, F2 and the earlier distribution findings, F2 and F3.)
- **Not hoisted.** A released plugin requested only in a module block is resolved into that module's loader with its own
  Kotlin Gradle plugin jars, under a root loader that may already hold another copy through `build-logic`. The child loader
  delegates parent-first, so classes present in both come from the root, and classes only in the child's jars come from the
  child: a mixed class path, with no error because the identity check passes. When no ancestor holds it, every module
  loads its own copy and the Kotlin plugin fails with the error above. The earlier distribution findings (F4, Pitfalls)
  reach the same rule from Gradle issue 17559; the Kotlin repository's own test
  [`DifferentClassloadersIT`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests/src/test/kotlin/org/jetbrains/kotlin/gradle/DifferentClassloadersIT.kt)
  asserts the error for subprojects that each request the plugin with a version.
- **Included builds are separate.** The same test file records that "Included builds have their own classpaths, completely
  independent of the main build, so multiple plugin detection between main build and included builds is not possible". This
  concerns the included build's own build script (`build-logic` compiling itself with `kotlin-dsl`); the classes of its
  plugins, once resolved for the main build, are part of the main build's script class path and take part in the merge above.
- **What the skew means.** Released N is compiled against Y and runs on `max(X, Y)`.
  - Running on a *higher* Kotlin Gradle plugin than built against is the normal case. The plugin API module states that its
    "public API surface of this module is checked for stability using the binary compatibility validator plugin"
    ([ReadMe, v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/ReadMe.md)).
    That is the Kotlin team's stated intent, not a compatibility promise for third-party plugins; none was found.
    Experimental or internal Kotlin Gradle plugin API used by the released plugin is where it would break.
  - Running on a *lower* one cannot happen from a version conflict, since the newest wins. It can happen only if a lock file
    or a `strictly` constraint pins the lower (locking "enforces the locked versions as if they were declared with
    `strictly()`"; a higher declared version "will **fail resolution**").
  - Which compiler compiles the repository's modules is the Kotlin Gradle plugin that loads, `max(X, Y)`, not the version the
    catalog names for the framework's `1.x` line, when the pin lags the catalog. A Kotlin bump in N+1 is exercised on the
    repository's own sources only after N+1 is released and pinned.

#### F5. Dynamic versions in the plugins DSL and `pluginManagement` are accepted; the cache is 24 hours; locking freezes them (Documented, Source; Gradle 7.0 onward, unchanged at 9.7.1)

- **Accepted.** Gradle 7.0's release notes: "All version string notations Gradle supports are now accepted, including + or
  latest.release", with the warning that "dynamic versions will introduce non-deterministic behavior to your build process".
  The 9.7.1 code path shows no validation of the version string: the request's version is passed to
  `version.require(...)` unchanged. `pluginManagement { plugins { id("x") version "..." } }` feeds the same request through
  `pluginResolutionStrategy.applyTo`. (Release notes: [7.0.1](https://docs.gradle.org/7.0.1/release-notes.html); source as F1.)
  The accepted notations are the dependency ones: `1.+`, `latest.release`, Maven ranges such as `[1.0,2.0)`
  ([dependency_versions.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/declaring-dependencies/dependency_versions.adoc)).
- **Recorded as typed.** The version tracker stores the requested string (`1.+`, not the resolved `1.0.3`), so a descendant
  request that spells the resolved version does not match it (Derived from `DefaultPluginRequestApplicator`:
  `pluginVersionTracker.setPluginVersionAt(..., resolved.getPluginVersion())`, and `ExternalPluginResolution.getPluginVersion`).
- **Cache.** "By default, these cached values are kept for 24 hours". A fresh CI runner has no cache and resolves at once;
  a developer machine can take up to 24 hours to see a new release unless `--refresh-dependencies` is passed or
  `buildscript { configurations.classpath { resolutionStrategy.cacheDynamicVersionsFor(0, "seconds") } }` is set.
  There is no plugin-management-level setting for it. Central also serves a release 10 to 30 minutes after the upload
  (the release procedure records this); `latest.release` therefore does not see a release for that window either.
- **Not established:** how Gradle derives the `release` status of a Maven module for `latest.release` from Central's
  metadata (the selector class is `LatestVersionSelector`, and status comes from component metadata); `1.+` and ranges do not
  depend on status.

#### F6. Dependency locking of build script classpaths and settings plugins (Documented, Source; Gradle 9.7.1)

- **Enabling.** "The above will lock all _project_ configurations, but not the _buildscript_ ones." The build script class
  path is locked per script: `buildscript { configurations.classpath { resolutionStrategy.activateDependencyLocking() } }`
  (the documentation's section "Activate locking for a buildscript classpath configuration"). The `plugins {}` requests are
  dependencies of the same `classpath` configuration (F1), so they are locked by it.
- **Files.** The build script's lock file is `buildscript-gradle.lockfile` in the project's directory. `LockFileReaderWriter`
  prefixes `settings-` for the root script, which is the settings script, so the settings plugins' lock file is
  `settings-gradle.lockfile` in the settings directory. The documentation names only the first. Each project's script has its own
  lock file, so a multi-module build with several scripts that request plugins has several; the hoisted root block has one.
- **Content.** Only module components are locked (`DependencyLockingGraphVisitor` records
  `!node.isRoot() && identifier instanceof ModuleComponentIdentifier`), so the included build's plugin project is not in
  the file and the external transitive modules (the carried Kotlin Gradle plugin, detekt, Dokka and the rest) are.
- **Writing and updating.** `./gradlew dependencies --write-locks` "will create or update the lock state for each resolved
  configuration during that build execution"; `--update-locks group:module,...` re-resolves only the named modules and keeps
  the others at the lock state; wildcards are allowed. Gradle does not write the lock when the build fails.
- **Behaviour on drift.** A version declared lower than locked is silently raised to the lock; a declared version higher than
  locked fails resolution. A change that adds an unlocked module fails in strict mode. "Dependency locking is effective with
  dynamic versions."
- **What gives a reproducible build of one commit.** Either an exact version in the pin, or a dynamic version plus a committed
  lock file. A dynamic version without the lock file is not reproducible: the same commit can resolve a different release on
  another day, so a release tag cannot be rebuilt as it was.
- **Not established:** that `--write-locks` on an arbitrary task rewrites the script lock (the documentation's example uses
  the `dependencies` task); and whether Renovate's `lockFileMaintenance` handles `buildscript-gradle.lockfile`
  (its documentation names `gradle.lockfile`).

#### F7. The release invocation (Source; `com.vanniktech.maven.publish` 0.37.0)

- `publishToMavenCentral(...)` on the extension registers `publishToMavenCentral` and `publishAndReleaseToMavenCentral` in
  the project (`project.tasks.register("publishAndReleaseToMavenCentral")`), a `mavenCentral` repository and a prepare task per
  project. The framework's publishing plugin makes that call once, so the task exists, with the same name, in each module that
  applies it, and `./gradlew :build-base:publishAndReleaseToMavenCentral :build-publishing:publishAndReleaseToMavenCentral`
  is the same invocation from the root build.
- The upload is one bundle: every project registers its local repository with one build service,
  `registerIfAbsent("maven-central-build-service", MavenCentralBuildService::class.java)`, whose bundle goes under the
  settings directory's `build`. One invocation of several modules is therefore one deployment, as the release process
  requires (one release event).
- **A trap, from the build service's fixed name.** `DefaultBuildServicesRegistry.doRegisterIfAbsent` returns an existing
  registration without checking its type (`// TODO - assert same type`). If two loaders hold the publishing plugin, the second
  module gets an instance of the first loader's class and fails on first use. The release invocation must therefore load
  `com.vanniktech.maven.publish` once, which F4's hoisting gives: one graph, one version of it, whichever convention applies it.
- **What the framework's publishing plugin applies.** It applies `com.vanniktech.maven.publish.base`, the base plugin, not
  `com.vanniktech.maven.publish`; the latter applies the base plugin and then calls `publishToMavenCentral`,
  `signAllPublications`, `pomFromGradleProperties` and the platform detection itself
  ([`MavenPublishPlugin`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishPlugin.kt)).
  `coordinates(groupId, artifactId, version)` takes all three as optional and defaults them to the project's `group`,
  name and `version`, which the framework's plugin relies on.
- **The release process's recognition changes.** The organization's release process (in the `.github` repository, its section
  on how a published module is recognised) defines a published module as one that applies `com.vanniktech.maven.publish`
  (directly or through a convention plugin) and declares `coordinates(group, artifactId, version)`, and reads the namespace
  from the group in that call. A module that applies `io.github.spartanlaboratories.build.publishing` instead applies only the
  base plugin and declares no `coordinates` call; its group and version are Gradle's `group` and `version`. That definition
  would not match such a module. Any module of this repository moved onto the released publishing plugin is in that position,
  exactly as a library that adopts the framework is. A module built by `build-logic`'s own convention, which calls
  `coordinates(...)`, still matches.

### 3.2 "The latest release" in practice

#### F8. A static pin, and who moves it (Documented, Source; Dependabot v0.407.0, Renovate 45.16.2)

- **Where the pin can live.**
  - `pluginManagement { plugins { id("...") version "..." } }` in the settings: works, but the earlier distribution findings
    (F3) show it hides a version mismatch, and a settings file cannot use a catalog's plugin aliases.
  - A `[plugins]` entry of a version catalog the build declares in its settings and applies in the root block with
    `alias(...) apply false`: works, is checked at the pin, and both bots read it. The published catalog's source file
    cannot hold it, because `from(files(...))` publishes every entry (`version-catalog-publication.md`); it goes in the second,
    unpublished catalog file.
  - A `gradle.properties` value read in the settings: works for Renovate (its file patterns include `gradle.properties`); not
    for Dependabot.
- **Renovate.** The Gradle manager "supports extracting the following datasources: maven", reads `.versions.toml` and
  `/(^|/)gradle/.+\.toml$/` files, extracts `[plugins]` entries with the dependency type `plugin`, and looks each up as the
  marker `<id>:<id>.gradle.plugin`. The registries for a plugin are those of the `pluginManagement { repositories { } }`
  block it finds in the settings (so `mavenCentral()` there gives Central); only when it finds none does it fall back to the
  Gradle Plugin Portal. It reads `plugins { id("x") version "y" }` blocks as well.
  ([manager documentation](https://docs.renovatebot.com/modules/manager/gradle/),
  [`catalog.ts`](https://github.com/renovatebot/renovate/blob/45.16.2/lib/modules/manager/gradle/extract/catalog.ts),
  [`extract.ts`](https://github.com/renovatebot/renovate/blob/45.16.2/lib/modules/manager/gradle/extract.ts),
  [`handlers.ts`](https://github.com/renovatebot/renovate/blob/45.16.2/lib/modules/manager/gradle/parser/handlers.ts))
- **Dependabot.** It reads `[plugins]` entries (a literal version or `version.ref`) and `plugins {}` blocks, and a plugin's
  repositories are the Gradle Plugin Portal first, then the repositories it finds in the build files and in the settings'
  `dependencyResolutionManagement { repositories }` (Central is the default when it finds none); it does not read
  `pluginManagement { repositories }`, so for this repository the settled `dependencyResolutionManagement` Central entry is
  what reaches Central. It finds `gradle/libs.versions.toml` and the catalogs a settings file declares with
  `from(files("..."))`, in the root project only. It skips a version that is not a plain version or a `ref`, so a dynamic
  version is never moved.
  ([`file_parser.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/file_parser.rb),
  [`package_details_fetcher.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/package/package_details_fetcher.rb),
  [`repositories_finder.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/file_parser/repositories_finder.rb),
  [`file_fetcher.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/file_fetcher.rb))
- **Neither bot moves a script lock file.** Dependabot treats a lock file only when its name is `gradle.lockfile`; Renovate's
  documentation names `gradle.lockfile`. The script lock files are `buildscript-gradle.lockfile` and `settings-gradle.lockfile`
  (F6). A dynamic version with a script lock is therefore moved by a person or a scheduled job running `--update-locks`.
- **The release process cannot move it.** It "never edits files, bumps versions or commits", so the pin move is a separate
  change after each release: a bot pull request, or a hand edit, once the release is on Central (10 to 30 minutes after the
  upload).
- **The bots do not know the pin is special.** Both would also propose moving the catalog entries of the carried tools; the
  pin to the framework's own plugin is distinguishable only by its name, and a bot's pull request for it is a normal
  pull request that runs the repository's CI.

#### F9. A defective release and its own fix (Derived from F1, F5, F6 and Central's immutability)

Central is immutable: Sonatype states that it does "not remove or modify components once they are publicly available" and that
the path forward for a defective one is "a new release" (claim 27), so a defective N stays resolvable and a later patch
release is the fix.

| Choice | What a defective N does to the build of the fix | Recovery |
|---|---|---|
| Static pin, moved by a pull request | Nothing until the pin moves; the pin-move pull request fails its own CI if N breaks the repository's build, so N is never adopted. If N was adopted and breaks later, the fix is built by moving the pin back to the previous release (one line) or, when N is the first release, by the build logic that built it. | Moving the pin back in the same commit as the fix. |
| `latest.release` or `1.+`, no lock | Every build resolves N once the 24-hour cache expires or on a fresh runner, including the fix's. A release that breaks the build breaks unrelated pull requests and the fix. The pin cannot be moved back without replacing the dynamic version by an exact one. | Replace the dynamic version by an exact pin: the same edit as the static pin, after the damage. |
| Dynamic version plus a committed lock | N is adopted only when someone runs `--update-locks`; behaves as a pin, with the lock file as the pin. Rebuilding an old commit uses its own lock. | Revert the lock file. |
| Fall back to the build logic's own conventions | Possible only if `build-logic` still builds those modules, which means keeping that code alive (and exercised) beside the released plugin. | Switch the modules back to `build-logic`. |

- **The first release.** No release exists before `1.0.0`; `1.0.0-SNAPSHOT` is never on Central (Central takes no `-SNAPSHOT`),
  so `1.0.0` is built by `build-logic`, and any use of the released plugins starts with the second build after it.
- **A defect that only affects consumers** (a wrong default in a published library) does not stop the repository's own build
  at all when the repository does not apply that part; it is what the acceptance tests exist to catch before the release.

### 3.3 Which modules the released `1.0.0` plugins could build

Facts from `architecture.md` sections 6.3 to 6.6 and the settled support: the JVM library plugin applies the base plugin and
Kotlin/JVM and owns the language and API version setting, the Java floor and toolchain settings, explicit API mode, the
validator's `apiDump`/`apiCheck`, the opt-in marker and the test-set seam; the base plugin owns detekt with the baseline, the
seven named test sets and the generated constants; the publishing plugin owns Dokka, the publication, signing, the POM and the
four checks, and accepts a Kotlin/JVM module only.

| Module | What the released plugins could do | What they could not | What would have to change for the rest |
|---|---|---|---|
| `test-harness` (unpublished Kotlin/JVM) | The whole of it: `jvm-library` at language and API version 2.4 and floor 17 (or the defaults), detekt baseline, test sets, test dependencies. No publishing plugin is needed. | Nothing on the plugin side. Friction: explicit API mode and the validator apply to every module, so an unpublished module would carry `public` modifiers and a committed `api/test-harness.api`, unless the plugin offers a switch for either (none is listed in the settings surface). | A setting to turn explicit API and the ABI check off for an unpublished module, or the acceptance of the friction. |
| `acceptance-tests` (unpublished Kotlin/JVM) | The same. It is the module whose tests assert N+1's published files from a file repository, so building it with N is the shape of a library that consumes the framework. | The same friction. Its test tasks depend on the file-repository publication of the other modules, which is module-level script code. | As above. |
| `build-base`, `build-jvm-library`, `build-publishing` (Kotlin/JVM with `java-gradle-plugin`, language 2.4, Java 17) | The compile, analysis and test half: Kotlin/JVM at language and API version 2.4, `jvmTarget`, `-Xjdk-release` and the Java compatibility from a floor of 17, explicit API, the validator over the settings types, detekt, the named test sets. Nothing in the JVM library plugin rejects `java-gradle-plugin`; whether the two sit together is **not tested** (the earlier findings cover the publishing plugin's detection only). | **Publication**: the publishing plugin rejects a module with `java-gradle-plugin` at `1.0.0`, so Dokka, the sources and javadoc jars, signing, the POM, the checks and the marker publications of each plugin module stay in `build-logic`. Also module-specific build code the library plugin has no place for: `gradlePlugin { }`, `gradleTestKit()`, the nested-build test support (one TestKit home, one single-permit lock), the constants generated from the catalog, and `kotlin-stdlib` as `compileOnly` (Gradle supplies it). | The publishing plugin accepting a Gradle plugin module (its detection already recognises one; the checks' rules for marker publications and the Dokka javadoc jar need scenarios), and `build-logic`'s test-set convention being split so it does not register the tasks the base plugin registers too. |
| `build-catalog` (`version-catalog`, no Kotlin) | Nothing useful: the base plugin would add detekt and test sets to a module with no sources. | The JVM library plugin needs Kotlin/JVM; the publishing plugin rejects a catalog at `1.0.0`. | The publishing plugin accepting a catalog (its detection already knows `version-catalog`). |
| `markers-core` (Kotlin Multiplatform, one JVM target, Java 11) | Nothing. | The JVM library plugin applies Kotlin/JVM, which cannot share a project with the multiplatform plugin; the publishing plugin rejects a multiplatform module; the root POM rewrite, the hand-set `org.gradle.jvm.version`, the language-2.3 and stdlib-2.3.0 pins are the markers' own. | The multiplatform library plugin (out of scope) and multiplatform support in the publishing plugin. |
| `markers-core-commoncheck` (unpublished, Kotlin/JS compile) | Nothing. | No plugin of the framework compiles for JavaScript. | A JavaScript compile-check convention in the framework, which the design does not include. |

So of eight modules the released plugins could, at `1.0.0`, take two completely and the compile/analysis/test half of three
more; none of the three published kinds (Gradle plugin, catalog, multiplatform) can be published by them. "The release builds
this repository in general" needs, at least, the three additions in the right-hand column.

Constraints that hold for any module that takes the released plugins:

- **New settings are invisible until released.** The module's build script compiles against the settings types of the pinned
  release N. A setting added in N+1, to be used by this repository's own scripts, cannot be written until N+1 is released and
  pinned. (Derived: the script's accessors come from the script class path.)
- **A carried-tool bump is applied to this repository's sources one release late.** A catalog bump of detekt, the validator
  or the Kotlin Gradle plugin in N+1 runs on this repository's modules only when N+1 is the pin. The tests (acceptance and
  end-to-end) exercise it on sample libraries meanwhile.
- **Two builders of one convention.** A module the released plugins build must not also apply `build-logic`'s Kotlin, test-set
  or ABI conventions (the same task names would collide), so `build-logic`'s conventions have to be split by concern, and the
  Kotlin/JVM convention that `build-logic` keeps for any module the released plugins do not cover becomes dead for the rest.

## 4. How comparable projects do it

- **detekt (v2.0.0-alpha.7)** applies its own plugin to itself from **source**: its settings call
  `pluginManagement { includeBuild("detekt-gradle-plugin") }` and the root build applies `id("dev.detekt")`; the root build
  also addresses the included plugin build by coordinates (`dokka("dev.detekt:detekt-gradle-plugin")`), the substitution of
  F1. Its catalog keeps plugins out (`# Do not declare plugins here`). ([`settings.gradle.kts`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/settings.gradle.kts),
  [`build.gradle.kts`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/build.gradle.kts))
- **The Kotlin repository (v2.5.0)** builds with a pinned earlier *development build* of its own compiler and plugin:
  `bootstrap.kotlin.default.version=2.5.0-dev-9169` in `gradle.properties`, with the local-bootstrap switches
  `bootstrap.local` and `bootstrap.local.path`. A pin moved by hand, not a dynamic version.
  ([`gradle.properties`](https://github.com/JetBrains/kotlin/blob/v2.5.0/gradle.properties)) How these and other projects
  recover from a broken bootstrap is the subject of the sibling findings, `self-hosting-prior-art.md`.
- **Dokka (v2.3.0)** keeps conventions in its own `build-logic` (`dokkabuild.*`), as the organization's four libraries do; the
  testing findings (F5) cite it for the file-repository publication.
- **The organization's repositories** each build with an included `build-logic` of their own and apply no published plugin of
  their own (`codebase-blast-radius.md`).

## 5. Pitfalls and regrets

- **`includeBuild(".")` or an included plugin build with the framework's coordinates** replaces the released artifact with
  unreleased source, silently, and masks a Central plugin of the same id (F1).
- **Two Kotlin Gradle plugin sources in two blocks.** Requesting the released plugin in a module block while `build-logic`
  is hoisted gives a mixed class path (F4). Hoist every framework plugin the modules apply in the one root block, as the
  distribution findings already require for libraries.
- **A dynamic version without a lock** makes a release tag unrebuildable (F5, F6) and lets an unrelated release break an
  unrelated pull request.
- **A lock file as the pin.** It is hand-moved or moved by a job, and a lock written on a failed build is not written;
  `--update-locks` needs the module notation. Neither bot moves the script lock file (F8).
- **Pinning in `pluginManagement.plugins`** hides mismatches with the carried tools (earlier distribution findings, F3).
- **A fixed name for a shared service** (`maven-central-build-service`) turns a second classloader of the publishing plugin
  into a failure at the release, not at configuration time (F7).
- **A pin that lags the catalog** runs the released plugin on a newer Kotlin Gradle plugin, and compiles this repository's
  sources with it (F4). Pin moves after a catalog bump are the point where that surfaces, in a pull request.
- **Project and external module of one `group:name` in a project configuration** resolve by version, not by "mine first"
  (F2); keep the released artifacts out of project configurations.
- **The release process's module recognition** (F7) is a documentation and process matter that each library will meet too.

## 6. Recommendation for this repository

- **At `1.0.0`: `build-logic` builds every module, and the released plugins are not applied by any module of this
  repository.** This is the design of `architecture.md` section 5. The reasons the evidence gives:
  - **No module kind is fully covered.** The three published kinds (Gradle plugin module, catalog, multiplatform) are
    exactly the kinds the publishing plugin rejects at `1.0.0` (F7, table in 3.3), and `build-logic` must keep the
    publication convention for them. The released plugins could therefore build only the compile and test half of five modules,
    two of them unpublished, and each of those halves collides with a convention `build-logic` also owns.
  - **The first release has to be built by source.** Any scheme that applies the release is an additional layer from the
    second build onwards.
  - **A fallback has to exist.** Every row of the defective-release table that is not "move the pin back" needs `build-logic`
    to be able to build the modules, so the conventions stay either way.
  - **The framework's own acceptance tests already prove the consumer's shape** from the published files, which is what the
    released-plugin build would add for the framework's own modules.
- **If self-application is wanted later, the shape is this** (after at least one stable release is on Central):
  - **Which modules.** `test-harness` and `acceptance-tests` only, applying `jvm-library` and no publishing plugin, once the
    plugin offers a way to switch explicit API mode and the ABI check off for an unpublished module. The plugin modules follow
    only when the publishing plugin accepts a Gradle plugin module; the catalog when it accepts a catalog; the markers
    when the multiplatform library plugin exists.
  - **The pin.** A static version in the `[plugins]` table of a second, unpublished catalog file, declared in the settings
    with `from(files(...))` and applied in the root `plugins {}` block with `alias(...) apply false` next to `build-logic`'s
    conventions and the catalog's other plugins, so one Kotlin Gradle plugin loads (F4). Moved by Dependabot or Renovate after
    each release (F8), with a pull request that fails its own CI if the release breaks the build (F9). The release process
    does not move it.
  - **No dynamic version** and no script lock file as the pin (F5, F6, F8).
  - **No `includeBuild(".")`**, and no included build that publishes the framework's coordinates (F1).
  - **The recognition of a published module** is settled in the release process before a module applies the released
    publishing plugin (F7).
- **Rejected.**
  - **`latest.release` or `1.+`**: not reproducible, moved by nothing visible, and the defective-release recovery is an edit
    that replaces it by a pin anyway.
  - **A dynamic version with a script lock file**: reproducible, but it is a pin in a file no bot moves.
  - **A settings plugin or a `pluginManagement.plugins` pin** to carry the version: the first adds a Stable Core id, the second
    hides mismatches.
  - **The plugin modules in an included build** so the catalog and markers apply the plugins: substitution and masking (F1)
    would make the "released" build run on source, and the rest of the argument of `architecture.md` section 10 holds.

## 7. Load-bearing claims

Each is an outside-world claim the recommendation rests on, with a verbatim quote, its source and the version it applies to.

1. **Gradle substitutes by coordinates only for included builds.**
   "Gradle will inspect the group and name for the projects in the included build and substitute project dependencies for any
   external dependency matching `${project.group}:${project.name}`."
   [composite_builds.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/structuring-builds/composite_builds.adoc), Gradle v9.7.1.
2. **The main build's projects are not substituted unless the build includes itself.**
   "By default, substitutions are not registered for the _main_ build." and "you can tell Gradle to treat the main build like
   an included build by self-including it: `includeBuild(".")`."
   Same file, v9.7.1.
3. **Substituted builds do not see published versions.**
   "Gradle does not consider published versions during resolution by default."
   Same file, v9.7.1.
4. **Only a project selector resolves to a project.**
   `if (selector instanceof DefaultProjectComponentSelector) {`
   [`ProjectDependencyResolver.resolve`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/projectmodule/ProjectDependencyResolver.java), v9.7.1.
5. **A plugin request is a required external module dependency on the script class path.**
   `version.require(getPluginVersion());` and `pluginDependencies.getAdditionalDependencies().forEach(scriptHandler::addScriptClassPathDependency);`
   [`ArtifactRepositoriesPluginResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/internal/ArtifactRepositoriesPluginResolver.java)
   and [`DefaultPluginRequestApplicator`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/DefaultPluginRequestApplicator.java), v9.7.1.
6. **The default conflict rule is by version; project preference is opt-in.**
   "Gradle can resolve conflicts purely by version number or prioritize project dependencies over binary. The default is
   <b>by version number</b>." and "In case of conflict, Gradle by default uses the newest of conflicting versions."
   [`ResolutionStrategy`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/ResolutionStrategy.java), v9.7.1.
7. **The project-forcing resolver is installed only with `preferProjectModules`.**
   `if (conflictResolution != ConflictResolution.preferProjectModules) {` followed by `return moduleConflictResolver;`
   [`DependencyGraphResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/DependencyGraphResolver.java), v9.7.1.
8. **Resolver order: injection, then included builds, then repositories; earlier masks later.**
   "This order is optimized for both performance and to allow resolvers earlier in the order to mask plugins which would have
   been found later in the order."
   [`PluginResolverFactory`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/internal/PluginResolverFactory.java), v9.7.1.
9. **The injected class path resolver looks up by id and ignores the version.**
   `PluginImplementation<?> plugin = pluginRegistry.get().lookup(pluginRequest.getId());`
   [`DefaultInjectedClasspathPluginResolver`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/plugin-use/src/main/java/org/gradle/plugin/use/resolve/service/internal/DefaultInjectedClasspathPluginResolver.java), v9.7.1.
10. **TestKit builds run in a separate process; debug mode runs in process.**
    "This means that builds run in a *separate* process from your tests." and "When debug support is enabled, the build is
    executed in the same process that is using the Gradle Runner, allowing the build to be debugged."
    [test_kit.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/plugin-development/test_kit.adoc)
    and [`GradleRunner.isDebug`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/extensibility/test-kit/src/main/java/org/gradle/testkit/runner/GradleRunner.java), v9.7.1.
11. **The Kotlin Gradle plugin's once-per-build check is an identity check across loaders.**
    "Because `(Class, ClassLoaderA) != (Class, ClassLoaderB)`, the type check on the service instance fails and we can reliably
    deduce that the plugin was loaded across isolated ClassLoaders."
    [`KotlinPluginLoadedInMultipleProjectsDetectorService`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/KotlinPluginLoadedInMultipleProjectsDetectorService.kt), Kotlin v2.5.0.
12. **Included builds are outside that check.**
    "Included builds have their own classpaths, completely independent of the main build, so multiple plugin detection between
    main build and included builds is not possible."
    [`DifferentClassloadersIT`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests/src/test/kotlin/org/jetbrains/kotlin/gradle/DifferentClassloadersIT.kt), Kotlin v2.5.0.
13. **The Kotlin Gradle plugin API is validated for stability, with no stated promise to third-party plugins.**
    "The public API surface of this module is checked for stability using the [binary compatibility validator](https://github.com/Kotlin/binary-compatibility-validator/) plugin to prevent accidental public API changes."
    [`kotlin-gradle-plugin-api/ReadMe.md`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/ReadMe.md), Kotlin v2.5.0.
14. **The plugins DSL accepts dynamic versions since Gradle 7.0.**
    "Until now, the plugins { } block only supported fixed versions for community plugins. All version string notations Gradle
    supports are now accepted, including + or latest.release." and "Note that dynamic versions will introduce
    non-deterministic behavior to your build process and should be used judiciously. You can use dependency locking to save the
    set of dependencies resolved when using dynamic versions."
    [Gradle 7.0.1 release notes](https://docs.gradle.org/7.0.1/release-notes.html), Gradle 7.0 (unchanged: no version
    validation in the 9.7.1 plugin request path, claim 5).
15. **Dynamic notations.**
    "|`latest.integration`, `latest.release`" / "|Matches the highest version with the specified status." and "|`1.\+`, `1.3.+`" / "|Only versions exactly matching the portion before the `\+` are included."
    [dependency_versions.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/declaring-dependencies/dependency_versions.adoc), v9.7.1.
16. **The dynamic-version cache lasts 24 hours.**
    "By default, these cached values are kept for 24 hours, after which the cached entry is expired and the dynamic version is
    resolved again."
    [`ResolutionStrategy.cacheDynamicVersionsFor`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/ResolutionStrategy.java), v9.7.1.
17. **Locking a script class path, the lock file names and the strictness.**
    "The above will lock all _project_ configurations, but not the _buildscript_ ones." and "The exception is the lockfile for
    the <<plugins_intermediate.adoc#sec:applying_plugins_buildscript,buildscript itself>>, which is named `buildscript-gradle.lockfile`." and
    "When using dependency locking, Gradle enforces the locked versions as if they were declared with `strictly()`." and
    "Dependency locking is effective with <<dependency_versions.adoc#sec:declaring-dependency-with-dynamic-version,dynamic versions>>".
    [dependency_locking.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/dependency-management/dependency_locking.adoc), v9.7.1.
18. **The settings script's lock file gets the `settings-` prefix; only module components are locked.**
    `return SETTINGS_SCRIPT_PREFIX + lockId;` and `if (!node.isRoot() && identifier instanceof ModuleComponentIdentifier) {`
    [`LockFileReaderWriter`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/internal/locking/LockFileReaderWriter.java)
    and [`DependencyLockingGraphVisitor`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/software/dependency-management/src/main/java/org/gradle/internal/locking/DependencyLockingGraphVisitor.java), v9.7.1.
19. **`--write-locks` and `--update-locks`.**
    "This will create or update the lock state for each resolved configuration during that build execution." (the paragraph
    under `--write-locks`: "To generate or update the lock state, add the `--write-locks` argument while invoking whatever
    tasks that would trigger the locked configurations to be resolved:") and "In order to update only specific modules of a
    configuration, you can use the `--update-locks` command line flag."
    Same dependency_locking.adoc, v9.7.1.
20. **The release task is registered by `publishToMavenCentral()`, and the upload is one shared service.**
    `project.tasks.register("publishAndReleaseToMavenCentral") {` and `private const val NAME = "maven-central-build-service"`
    [`MavenPublishBaseExtension`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)
    and [`MavenCentralBuildService`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt), 0.37.0.
21. **The full plugin applies the base plugin and then configures; the base plugin has its own id; `coordinates` is optional.**
    `project.plugins.apply(MavenPublishBasePlugin::class.java)` ([`MavenPublishPlugin`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishPlugin.kt)),
    `id = "com.vanniktech.maven.publish.base"` ([`plugin/build.gradle.kts`](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/build.gradle.kts)) and
    `public fun coordinates(groupId: String? = null, artifactId: String? = null, version: String? = null) {` (`MavenPublishBaseExtension`), 0.37.0.
22. **Gradle does not check that a shared service is of the same type.**
    `// TODO - assert same type`
    [`DefaultBuildServicesRegistry.doRegisterIfAbsent`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/api/services/internal/DefaultBuildServicesRegistry.java), v9.7.1.
23. **Renovate reads Gradle catalogs and plugins, resolves plugins from `pluginManagement` repositories, and handles `gradle.lockfile`.**
    "This manager supports extracting the following datasources: maven." and "A Gradle plugin dependency" (the description of
    the `plugin` dependency type) and "The gradle manager supports gradle lock files in .lockfile artifacts, as well as lock
    files used by the gradle-consistent-versions plugin."
    [Renovate Gradle manager](https://docs.renovatebot.com/modules/manager/gradle/), read 2026-12-06 (Renovate 45).
    In code, Renovate 45.16.2: the catalog plugin's package name is built as
    `packageName: `${depName}:${depName}.gradle.plugin`,`
    ([`catalog.ts`](https://github.com/renovatebot/renovate/blob/45.16.2/lib/modules/manager/gradle/extract/catalog.ts));
    a repository belongs to the plugin scope when `return registryScope === 'pluginManagement';`
    ([`handlers.ts`](https://github.com/renovatebot/renovate/blob/45.16.2/lib/modules/manager/gradle/parser/handlers.ts));
    and the Plugin Portal is only the fallback: `if (!registryUrls.length && scope === 'plugin') {` then
    `registryUrls.push(REGISTRY_URLS.gradlePluginPortal);`
    ([`extract.ts`](https://github.com/renovatebot/renovate/blob/45.16.2/lib/modules/manager/gradle/extract.ts)).
24. **Dependabot reads catalog plugins and `plugins {}` blocks, with the Plugin Portal first and Central from the settings' repositories.**
    `dependency_set += version_catalog_plugin_dependencies(parsed_toml_file, toml_file)` ([`file_parser.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/file_parser.rb));
    `[{ "url" => Gradle::FileParser::RepositoriesFinder::GRADLE_PLUGINS_REPO, "auth_headers" => {} }] +` followed by `dependency_repository_details` ([`package_details_fetcher.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/package/package_details_fetcher.rb));
    `settings_file_content.scan(/(?:^|\s)dependencyResolutionManagement\s*\{/) do` ([`repositories_finder.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/file_parser/repositories_finder.rb));
    `File.basename(target_dependency_file.name) == "gradle.lockfile"` (same file);
    `paths = [clean_join([root_dir, "gradle", "libs.versions.toml"])]` ([`file_fetcher.rb`](https://github.com/dependabot/dependabot-core/blob/v0.407.0/gradle/lib/dependabot/gradle/file_fetcher.rb)), v0.407.0.
25. **detekt applies its own plugin from an included build; Kotlin pins an earlier build of itself.**
    `includeBuild("detekt-gradle-plugin")` inside `pluginManagement {` ([`settings.gradle.kts`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/settings.gradle.kts)) and `id("dev.detekt")` ([`build.gradle.kts`](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/build.gradle.kts)), detekt v2.0.0-alpha.7;
    `bootstrap.kotlin.default.version=2.5.0-dev-9169` ([`gradle.properties`](https://github.com/JetBrains/kotlin/blob/v2.5.0/gradle.properties)), Kotlin v2.5.0.
26. **Central takes no `-SNAPSHOT`.**
    "The version can be an arbitrary string but cannot end in -SNAPSHOT, since this is the reserved string used to identify
    versions that are currently in development."
    [Sonatype Central, Requirements](https://central.sonatype.org/publish/requirements/), read 2026-12-06.
27. **A published component is never removed or modified; the fix is a new release.**
    "In order to provide reliable access to open source components we do not remove or modify components once they are
    publicly available." and "If you have published a component that has a bug, the best path forward is to publish a new
    release of the component with a fix for the bug."
    [Sonatype Central, Immutability](https://central.sonatype.org/publish/requirements/immutability/), read 2026-12-06.

## 8. Gaps

- **Nothing was executed.** Every Gradle behaviour above is read from source and documentation. Four TestKit scenarios would
  turn the Derived findings into measured ones, each small:
  - a root block that requests a released-style plugin and an included build's convention together, asserting one Kotlin
    Gradle plugin version on the classpath and the highest one winning;
  - the same with the released plugin requested only in a module, asserting the mixed-loader outcome or its error;
  - a project dependency and an external module of one `group:name` in one configuration, asserting which jar wins;
  - a `latest.release` plugin request with a script lock, asserting the lock file name and the `--update-locks` behaviour.
- **`java-gradle-plugin` with the framework's JVM library plugin** has not been tested together; the plan's earlier findings
  cover the publishing plugin's detection only. The plugin modules' row in 3.3 assumes they coexist.
- **The class loader layout of an in-process (`withDebug(true)`) nested build** inside the test JVM was not established (F3).
- **Whether the plugin offers a switch** to turn explicit API mode and the ABI check off for an unpublished module is not in
  the settings surface; the table in 3.3 flags it as friction, not as a defect.
- **How Gradle derives `release` status** for `latest.release` from Central metadata (F5) is not established; the
  recommendation does not use it.
- **Whether Renovate moves `buildscript-gradle.lockfile`** is not established; its documentation names `gradle.lockfile`.
- **The Gradle Plugin Portal** is not relevant to Central-only resolution, but Dependabot lists it first for a plugin, so a
  lookup of the framework's marker there fails before Central is tried; this costs a request, not a result.
- **The release process's handling** of a module that applies `io.github.spartanlaboratories.build.publishing` is read from the
  process's own description of a published module, not from a run of it.
- **No guarantee from Kotlin** for a Gradle plugin compiled against one Kotlin Gradle plugin and run on a newer one was found
  (claim 13): the stated intent is API stability only.
- **The marker existence check** that precedes resolution of a plugin request runs in a detached configuration
  (`ArtifactRepositoriesPluginResolver.exists`), so whether `cacheDynamicVersionsFor` set on `classpath` also governs that
  lookup is not established; the 24-hour default may apply to it.
