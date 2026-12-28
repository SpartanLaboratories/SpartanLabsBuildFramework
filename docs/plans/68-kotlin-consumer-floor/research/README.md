# Research: the Kotlin a library promises its consumers

Issue:
[SpartanLaboratories/SpartanLabsBuildFramework#68](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68)

A library's consumers compile against it with a Kotlin compiler of their own, often an older one than the library's.
Whether that compiler can read the library depends on three things the library publishes: the metadata of its own
classes, the Kotlin standard library it asks for, and the libraries its API exposes. The framework has settings for the
first alone. It is to gain one setting, the Kotlin release a library promises its consumers, which the first two follow,
and a published-output check that holds all three to it.

That the Kotlin Gradle plugin can compile to an older Kotlin and publish an older standard library is known. Three
questions about the tools are open, and each has a findings file. The verification results and the summary of the
findings follow the questions.

## What the questions take as given

- **Earlier findings, where they are still current.**
  - [`markers-multiplatform-publication.md`](../../1-jvm-build-framework/research/markers-multiplatform-publication.md),
    F7: the language and API versions the Kotlin Gradle plugin 2.5.0 compiles to, that the metadata version of a class
    is the language version it was compiled at, and that a compiler reads metadata up to one line above its own.
  - The same findings, F8: the plugin adds `kotlin-stdlib` in the `api` scope at its `coreLibrariesVersion`, which
    defaults to the plugin's own version, and adds none where a script declares one.
  - [`harness-classpath.md`](../../1-jvm-build-framework/4-test-harness/research/harness-classpath.md), claim 1:
    `gradleApi()` is a set of files, with Gradle's own Kotlin standard library among them.
  - [The research of #78](../../78-plugin-and-catalog-modules/research/README.md#what-the-questions-take-as-given):
    `java-gradle-plugin` adds Gradle's API to `compileOnlyApi`.
  - [`abi-validation-tool.md`](../../1-jvm-build-framework/research/abi-validation-tool.md): the binary-compatibility
    validator resolves `kotlin-metadata-jvm` at run time and does not name it in its POM.
- **The versions.** Gradle 9.7.1 with Kotlin 2.4.0 embedded, the Kotlin Gradle plugin 2.5.0, Dokka 2.3.1, the
  binary-compatibility validator 0.18.2 and `com.vanniktech.maven.publish` 0.37.0. The consumers known today compile
  with Kotlin 1.9.24, 2.1.20, 2.2.0 and 2.5.0-RC
  ([the roadmap](../../65-roadmap-after-1-0-0/architecture.md#24-who-compiles-against-whom), section 2.4).
- **What trial builds of plain Kotlin libraries show.** Six libraries on the Kotlin plugin 2.5.0, published to a folder
  with Gradle 9.7.1, and four consumers on Kotlin 2.2.0.
  - A library with `coreLibrariesVersion = "2.3.0"` and the language and API version 2.3 publishes `kotlin-stdlib`
    2.3.0, in both variants of its module metadata and in the compile scope of its POM, and a 2.2.0 consumer compiles
    against it. A `kotlin-reflect` declared without a version is published at 2.3.0 too. The library's tests keep
    resolving 2.5.0, which `kotlin-test-junit5` 2.5.0 asks for.
  - A `kotlin-stdlib` that the script declares at 2.5.0 is published as declared, whatever `coreLibrariesVersion` says.
  - A dependency built on 2.5.0 raises the library's own compile class path to `kotlin-stdlib` 2.5.0, as `api` and as
    `implementation` alike, while the library still publishes 2.3.0.
  - Its consumers differ. Where the dependency is an `implementation`, the 2.2.0 consumer compiles, and its runtime
    class path alone gets 2.5.0. Where it is an `api`, the consumer's compile class path gets 2.5.0 and its compiler
    refuses the module files of the standard library and of the dependency: "Module was compiled with an incompatible
    version of Kotlin. The binary version of its metadata is 2.5.0, expected version is 2.2.0."
- **What the framework's plugins hold to.**
  - No plugin reads a setting while it is applied. A setting counts whenever the script sets it, in either order of the
    plugins, and a value the script gives a tool itself wins over the framework's default.
  - The published-output checks are cacheable tasks that read files, on Gradle's public API alone, and work with the
    configuration cache and with isolated projects. `verifyJavaFloor` reads the module's jar, its runtime class path
    and its module metadata.
  - The publishing plugin's runtime class path holds no reader of class files and none of Kotlin's metadata.

## Questions

### 1. How can a setting that a script may set late decide the Kotlin standard library a library publishes?

The Kotlin plugin's own value for it, `coreLibrariesVersion`, is a plain `String` and no Gradle property, so it cannot
follow a setting by itself.

- **Options.** `coreLibrariesVersion` set from the setting, in an action that runs after the script or in one that runs
  as Gradle first reads the dependencies; a `kotlin-stdlib` that the framework's plugin declares from a provider, which
  keeps the Kotlin plugin from adding its own; a version constraint beside the dependency the Kotlin plugin adds; a
  change of what is published alone, with the library's own class paths left as they are.
- **Requirements an answer must meet.**
  - A setting counts whenever the script sets it, in either order of the plugins, and nothing reads it while a plugin is
    applied.
  - Unset, every class path and every published file is what it is without the setting.
  - What the script states itself wins: `coreLibrariesVersion` in the `kotlin` block, a `kotlin-stdlib` it declares in
    any scope, and `kotlin.stdlib.default.dependency=false`, with which a library publishes none.
  - The POM and both variants of the module metadata name one `kotlin-stdlib`, at one version.
  - What else follows the chosen means is known: the dependencies of the group `org.jetbrains.kotlin` declared without a
    version, `kotlin-stdlib-jdk7` and `kotlin-stdlib-jdk8`, the tests' class paths, and those of the compiler, detekt,
    Dokka and the binary-compatibility validator.
  - Only public API of Gradle and of the Kotlin plugin is used, the configuration cache and isolated projects both work,
    and no announced change of the Kotlin plugin takes the means away.
  - What carries over to a multiplatform library, where the standard library differs by target, is told in a few lines.
- **Evidence that would settle it.** The source of the Kotlin Gradle plugin at `v2.5.0` and at its latest release, its
  documentation and its compatibility guides; Gradle's documentation of dependencies added from providers; how
  published convention plugins, [Tapmoc](https://gradleup.com/tapmoc/) among them, set the standard library; small
  builds of each option where the source does not settle a point.
- **Findings:** [`published-standard-library.md`](published-standard-library.md)

### 2. What in a jar tells which Kotlin compiler can read it, and how does a check read it?

A compiled Kotlin library states a metadata version in two places: in the `@kotlin.Metadata` annotation of each class,
and at the head of its `META-INF/*.kotlin_module` file.

- **Options.** To read: the classes, the module files, or both. To read them with: a small reader of the class-file
  format in the plugin itself; `kotlin-metadata-jvm` or ASM, as a dependency of the plugin or on a worker's class path
  that is resolved at run time; a compilation against the class path by the Kotlin compiler itself.
- **Requirements an answer must meet.**
  - Nothing that a compiler of the promised release refuses passes, in a jar or in a folder of classes, and a finding
    names the entry and its version.
  - Nothing else is a finding: no Java class, no relocated copy of Kotlin's annotation, no entry that a JVM compiler
    does not read.
  - Versions compare by their first two numbers, and metadata above the promised line is a finding, although a compiler
    reads one line ahead. Where a class's metadata version can differ from the language version it was compiled at is
    known, and so is what the annotation's flags for a pre-release and for strict version semantics mean to a reader.
  - A file the reader cannot read fails the check and never passes unread. A class file newer than the JVM the check
    runs on is no obstacle.
  - The plugin's POM gains no dependency unless a reader without one is unsafe, and no class internal to Gradle or to
    the Kotlin compiler is used.
  - The cost on a large class path is known.
- **Evidence that would settle it.** The source of the Kotlin compiler at `v2.2.0` and `v2.5.0`: the rule by which a
  metadata version is compatible, and what the JVM compiler does with each of the two places; the documentation of
  `kotlin.Metadata` and of `kotlin-metadata-jvm`; how Tapmoc and other tools read the version; the files of published
  libraries.
- **Findings:** [`kotlin-version-of-a-jar.md`](kotlin-version-of-a-jar.md)

### 3. How does a module's own build see what its consumers compile against?

The module's own compile class path does not show it: an `implementation` dependency raises the standard library there,
and not for a consumer.

- **Options.** A resolvable configuration over the module's `api` and `compileOnlyApi` dependencies, with the attributes
  of a Kotlin/JVM consumer's compile class path; the module's own API variant, resolved as a consumer resolves it; the
  published module metadata or POM, read back and resolved; the module's own compile class path, less what comes through
  `implementation`.
- **Requirements an answer must meet.**
  - It holds what a consumer's compiler gets through the module, transitively, and nothing else. No `implementation` and
    no `runtimeOnly` dependency changes a version in it.
  - What the published metadata does not name is not in it. A dependency on files is one such case, and Gradle's API,
    with its own Kotlin, on the API side of a Gradle plugin module is another.
  - The versions are those a consumer's build resolves, as far as the module decides them: platforms, constraints and
    strict versions count. What a resolution rule of the module's own build changes there, and not for its consumers, is
    told.
  - The dependency at fault can be named. For a standard library above the promise, that is the module that asks for it,
    and the dependency of the script it comes through; for a class, the module of its jar.
  - It holds for a dependency on another module of the same build, on a multiplatform library, on a Java library and on
    a platform.
  - The task that reads it is cacheable. Nothing is resolved while the build is configured, and nothing at all while the
    setting is unset. The configuration cache and isolated projects both work, on Gradle's public API alone.
- **Evidence that would settle it.** Gradle's source and documentation at `v9.7.1` on the configurations of the Java
  library plugin, the attributes of variants and resolution results as task inputs; the source of Tapmoc's
  `checkDependencies()` and of other plugins that inspect the dependencies of an API; small builds of the chosen
  configuration against real libraries.
- **Findings:** [`consumer-compile-class-path.md`](consumer-compile-class-path.md)

## Verification results

The load-bearing claims of the three findings files, and seven facts beside them that the design rests on, were
re-checked against their sources on 2026-12-28: 43 claims. All of them hold, some in a narrower reading.

### Holds, with a narrower reading

None of these changes a recommendation.

- **What Gradle's guide says of `ResolvedArtifactResult` as an input**
  ([`consumer-compile-class-path.md`](consumer-compile-class-path.md), claim 10). The sentence is that of 9.7.1. From
  9.8.0 on the guide says the opposite, that the type "is itself serializable, so you can wire the provider directly
  into a `SetProperty<ResolvedArtifactResult>` task property"
  ([9.9.4](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/userguide/optimizing-builds/configuration-cache/configuration_cache_requirements.adoc)).
  By its source the type at 9.9.4 is still not serializable, and an `@Input` of it should fail; that was read and not
  run. Plain values mapped out of it work under both guides.
- **The class folders of a compile class path** (the same file, claim 7). The system property
  `org.gradle.java.compile-classpath-packaging=true` also makes them jars.
- **Gradle's API in a plugin module** (the same file, claim 3). The guide at 9.7.1 names `compileOnlyApi` in one place
  and `api` in another. The source adds it to `compileOnlyApi`, and the guide at 9.9.4 says so in both.
- **When a script "declares" a standard library** ([`published-standard-library.md`](published-standard-library.md),
  claim 2). Any `kotlin-stdlib*` module but `kotlin-stdlib-common` counts, in any scope of the source set.
- **The value on the Kotlin plugin 2.5.20-Beta1** (the same file, claims 4 and 10). The old name is deprecated there,
  and the default is `compilerVersion`, which is the plugin's own version until a script sets it.
- **What Tapmoc says** (the same file, claims 8 and 9). It declares the standard library only while
  `kotlin.stdlib.default.dependency` is not `false`. That targets other than the JVM need the newest one is a comment in
  its source, and no statement of Kotlin's documentation.
- **The module file of language version 2.0** ([`kotlin-version-of-a-jar.md`](kotlin-version-of-a-jar.md), claim 4).
  Only 2.0 itself is written as 1.9.9999, and the 2.5.0 compiler no longer has that language version. The claim is about
  jars that earlier compilers made.
- **What the specification of the JVM asks of a reader** (the same file, claims 6 and 7). Its sentences bind
  implementations of the JVM. That any other reader can pass over an attribute it does not know, and has to stop at a
  constant it does not know, follows from the format: an attribute states its length and a constant does not.
- **`kotlin-metadata-jvm` and a newer module file** (the same file, claim 9). The library has a lenient way to read as
  well, which does not throw.

### Facts beside the findings

- **The language versions of the Kotlin plugin 2.5.0.** 2.1 and lower are no longer supported, 2.2 is deprecated, with a
  warning, and 2.5 is the default. 2.6 and 2.7 are known, and experimental
  ([`KotlinVersion`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-compiler-types/src/generated/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinVersion.kt)).
- **`compilerVersion` of the `kotlin` extension** has the plugin's version as its default, in 2.5.0 as in 2.5.20-Beta1.
  It takes two opt-ins, `ExperimentalKotlinGradlePluginApi` and `ExperimentalBuildToolsApi`
  ([`KotlinProjectExtension`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinProjectExtension.kt)).
- **The next releases of Kotlin.** 2.5.20 is planned for March 2027 and 2.6.0 for June 2027
  ([releases](https://kotlinlang.org/docs/releases.html), read 2026-12-28). Nothing newer than 2.5.20-Beta1 is out, and
  the main branch of Kotlin's repository has the new property in the same shape.
- **That a compiler reads one line ahead is no promise.** "Preferably (but we can't guarantee it), the binary format is
  mostly forwards compatible with the next language release, but not later ones"
  ([evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html)).
- **Older compilers read by the same rule,** in their sources at
  [2.1.20](https://github.com/JetBrains/kotlin/blob/v2.1.20/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt)
  and
  [1.9.24](https://github.com/JetBrains/kotlin/blob/v1.9.24/core/metadata.jvm/src/org/jetbrains/kotlin/metadata/jvm/deserialization/JvmMetadataVersion.kt).
- **Previews.** "EAPs of language releases usually produce binaries that will be later rejected by the stable compiler",
  while the later release candidates "normally don't bear this limitation" (the same principles). That covers previews
  of a language release, and not one of a tooling release such as 2.5.20-Beta1. What tells for both is the flag in the
  class ([`kotlin-version-of-a-jar.md`](kotlin-version-of-a-jar.md), claim 12).
- **A resolvable configuration on stable API alone.** `setCanBeConsumed` and `setCanBeResolved` are stable since Gradle
  3.3, while `setCanBeDeclared` is incubating
  ([`Configuration`](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core-api/src/main/java/org/gradle/api/artifacts/Configuration.java)).
- **Gradle 9.9.4,** the current release, has the quoted lines of claims 1, 4, 5, 7, 8, 9 and 14 of
  [`consumer-compile-class-path.md`](consumer-compile-class-path.md) unchanged, and Kotlin 2.2.0 those of claims 1, 2,
  5, 11 and 12 of [`kotlin-version-of-a-jar.md`](kotlin-version-of-a-jar.md).

### Tried beside the findings

Throwaway builds of 2026-12-28 on Gradle 9.7.1, with the configuration cache on. One small plugin held every part: the
setting, both ways to set the standard library, the class path of the consumers, the records of who asks for what, the
reader of a jar, and the check as a cacheable task. It was compiled against the Kotlin plugin 2.5.0 and applied with
2.5.0 and with 2.5.20-Beta1. The findings had tried these parts one by one.

**In fourteen modules with Gradle's and Kotlin's own plugins,** the setting at `2.3.0` where it was set:

- **Both ways to set the standard library work,** each on its Kotlin plugin. A library published `kotlin-stdlib` 2.3.0
  in both variants, also where the script set the value in its own `afterEvaluate`. Unset, it published the Kotlin
  plugin's version. The new property was found by its name on 2.5.20-Beta1, from code that does not know it.
- **The check passed** a library of its own classes alone, one with an `implementation` dependency on a 2.5.0 project,
  one with an `api` dependency on an older multiplatform library, and a `java-gradle-plugin` module, whose own Gradle
  API brings Kotlin 2.4.0.
- **It failed, and named the dependency, for** an `api` dependency on a 2.5.0 project, in a `java-library` and in a
  module with the Kotlin plugin alone; one on a published library that brings a 2.5.0 library in turn; a standard
  library of 2.5.0 that the script declares; a constraint to 2.4.0; and a BOM of 2.5.0. With `strictly` at 2.3.0 beside
  a 2.5.0 project, the standard library was no finding and the project's classes were.
- **Each way to give the value kept the tasks that build the projects' jars:** a constant, a Gradle property, a system
  property, an environment variable and a `ValueSource`. Each entry of the configuration cache was stored and then
  reused. Isolated projects gave the same results.
- **The key of the build cache holds no path.** A copy of the build in another folder took the check's result from the
  cache. The names of the dependencies were an input of their own, in the order of the files.
- **Unset, the check was skipped,** and no jar was built and nothing resolved for it. The `dependencies` report lists
  and resolves its configuration all the same.
- **Both sides of a switched input have to be the `elements` of a file collection.** With an empty file property on the
  side that is off, the build failed: "Cannot query the value of this provider because it has no value available."

**Beside the framework's own plugins,** `build-jvm-library` and `build-publishing` 1.0.1 from Maven Central:

- **The framework runs on Kotlin 2.5.20-Beta1.** Its root script named that version, and `check`, the API reference and
  a publish to a folder passed, with detekt, the API validator and the published-output checks among them.
- **Those tools work with the older standard library.** With the setting at 2.3.0 the same tasks passed on both Kotlin
  plugins, and with 2.5.0 under isolated projects too.
- **A consumer on Kotlin 2.2.0** compiled against the library published at `2.2.0`, and at `2.3.0`, one line ahead. It
  refused the same library published without the setting. At `2.2.0` the Kotlin plugin warns that language version 2.2
  is deprecated, and every task passed. A library with `allWarningsAsErrors` fails on that warning, and compiles once it
  passes the compiler argument `-Xsuppress-version-warnings`.
- **`markers-core` 1.0.0 as an `api` dependency** failed the check at `2.2.0`, for its own classes and for the standard
  library 2.3.0 it asks for, and passed at `2.3.0`.
- **A `kotlin-reflect` declared without a version** was at 2.3.0 in the class path the check resolved, as in the POM.
- **Nothing reads the language version before the scripts have run,** on either Kotlin plugin, in a module that has all
  of these tools.
- **A setting that is final once read** counts where a script sets it in its `afterEvaluate`. Where a script sets it in
  an `afterEvaluate` inside another, the standard library is decided by then on 2.5.0, and the build fails: "The value
  for extension 'floorTrial' property 'kotlinFloor' is final and cannot be changed any further." On 2.5.20-Beta1 it
  counts there too.
- **A value that is no release,** `2.3`: `help` passed, and a compilation failed and named the setting, on both. Where
  the script stated the language version itself, the compilation passed and the library kept the Kotlin plugin's own
  standard library, without a word. With the setting as one more input of the compile task, that compilation failed and
  named the setting too.

**In each kind of module,** with the framework's plugins as this repository has them at `197ce0f`, published to a
folder:

- **A Gradle plugin module with both plugins** published `kotlin-stdlib` at the setting, 2.4.0, and passed.
- **A module with `kotlin-dsl`** publishes no standard library, and the check found none on its consumers' class path.
  It passed at `2.4.0`. At `2.1.0` it failed for the module's own classes, which the `kotlin-dsl` of Gradle 9.7.1
  compiles to 2.2.
- **A version catalog** had no such check, and one with Kotlin for tests of its own had it skipped.
- **A module with the Kotlin plugin alone** failed at `2.3.0` for its own classes and for the standard library, both of
  2.5.0, and passed once its script set the language version and `coreLibrariesVersion` itself.

**In seven more modules,** for what the check reads beside jars and versions that a dependency asks for:

- **`versionMapping` shows in the module metadata alone.** A library at `2.3.0`, with an `implementation` dependency on
  a 2.5.0 project and its API variant mapped to the run-time class path, published `kotlin-stdlib` 2.5.0 in that
  variant, while the class path of its consumers held 2.3.0. The check failed it for the file, and passed the same
  library without the mapping.
- **A version that no dependency asks for** was found, from a `force` and from a resolution rule to 2.5.0. Gradle's
  reasons for it were "requested, forced", and "requested" with the rule's own text.
- **A class of a pre-release compiler** was found by its flag. A module compiled at language version 2.6, which is
  experimental in the Kotlin plugin 2.5.0, failed at `2.6.0` for that flag alone. So did a module that has it as an
  `api` dependency, and the failure named the project. That one compiled only with `-Xskip-prerelease-check`.
- **Gradle's plugin validation** passed the form of the task without a warning.

**Under the detekt rules this repository's modules have,** 2.0.0-alpha.7 with its default configuration: a
`Serializable` record needs a `serialVersionUID` of its own, a file that begins with its only class has to bear that
class's name, and a number of the class-file format needs a named constant, for which a line comment does not stand in.

### Claims about this repository

What the findings say of this repository's code holds at `197ce0f`.

- `filesWhen` in `Checks.kt` switches files by a `map`. Its present callers lose no task by it, since they switch on the
  module's kind, whose provider Gradle unpacks, or have the task from a second input.
- `coordinatesOf` in the same file keys a jar's origin by the file's name, so two modules whose jars have one name are
  taken for one ([#95](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/95)).
- The publishing plugin's run-time class path holds neither ASM nor `kotlin-metadata-jvm`, and the JVM library plugin
  asks for the Kotlin plugin 2.5.0 without `strictly`, so a root script can raise it.

### In the build

No claim of the findings failed in the build. These points, which the findings list as gaps, were seen when the tests
ran:

- [`published-standard-library.md`](published-standard-library.md#gaps): a `kotlin-stdlib` that a script declares with
  `strictly` stays at its version, and the check names the script for it (`KotlinFloorCheckIntegrationTest`). On the
  Kotlin plugin 2.5.20-Beta1 the new property takes the floor beside the framework's own tools
  (`KotlinFloorEndToEndTest`).
- [`consumer-compile-class-path.md`](consumer-compile-class-path.md#gaps): the recommended shape works as one plugin,
  with the records of who asks for a version as an input of the task. The configuration cache stores and reuses it, and
  it runs under isolated projects (`BuildFeaturesIntegrationTest`,
  `ConfigurationCacheAndIsolatedProjectsNonFunctionalTest`).

What was built and where it departs from the plan is in [`../final-implementation.md`](../final-implementation.md).

## Summary

**What a floor can promise.** A compiler of one Kotlin release reads what was compiled at its own language version, and
mostly what was compiled one line ahead, which Kotlin does not promise. A library that holds to a release therefore
publishes nothing above that release's major and minor version. Consumers one line older can usually read it all the
same.

**The language version** decides the metadata of a library's own classes. The setting can give it a default as the
framework's other settings do, since the Kotlin plugin's value for it is a Gradle property and nothing reads it early.

**The standard library** is best left to the Kotlin plugin, with its own value for the version fed from the setting. It
then handles by itself a standard library the script declares, the opt-out, `kotlin-stdlib-jdk8` and every dependency of
its group that has no version of its own ([`published-standard-library.md`](published-standard-library.md)). The value
takes two ways to feed it, by the Kotlin plugin a build has:

| | Kotlin plugin 2.5.0 | From 2.5.20, by its beta |
|---|---|---|
| The value | `coreLibrariesVersion`, a plain string | `coreKotlinLibrariesVersion`, a property that is final once read |
| The way | Written once, in an `afterEvaluate` action inside another, where the script left the plugin's own version | A default given while the plugin is applied, found by its name |
| Counts | What a script sets in its body or in its own `afterEvaluate` | What a script sets before anything reads the value |
| Misses | A script that states the plugin's own version, which looks like none stated; one that resolves a class path while it runs, which gets the plugin's version | Nothing that was tried |

The first way alone fails on 2.5.20 in any library that has the setting: it reads the value to compare it, and can then
no longer write it. The framework expects builds with a newer Kotlin plugin than its own and runs on that beta today, so
both ways belong in it. Once the framework itself builds on 2.5.20 or later, the property alone replaces both.

A library's own class path moves with the setting, and its tests keep the standard library that `kotlin-test` 2.5.0 asks
for. The compiler and the tools have class paths of their own, which stay. The API version keeps a library from calling
what the older standard library does not have.

**What tells the Kotlin of a jar** stands in two places, and a check needs both
([`kotlin-version-of-a-jar.md`](kotlin-version-of-a-jar.md)). The module files `META-INF/*.kotlin_module` stop a
consumer that uses nothing of the jar, while a class stops only one that uses it. Each can be above the other: a module
file of language version 2.0 says 1.9, and a jar can be put together from several. A class can also carry the flag of a
pre-release compiler, which hides it from every release. A small reader of the class-file format serves, as the test
harness has one: `kotlin-metadata-jvm` reads no class file, and ASM refuses class files newer than it knows. A large
standard library takes about a tenth of a second.

**What consumers compile against** is best resolved in a configuration of the check's own
([`consumer-compile-class-path.md`](consumer-compile-class-path.md)): the module's `api` and `compileOnlyApi`
dependencies, with the attributes of its compile class path and with jars in place of class folders. The module's own
compile class path does not fit, because `implementation` dependencies raise its versions. Artifacts that belong to no
module and no project are left out, which keeps Gradle's own Kotlin out of a plugin module's check. The resolved graph
says who asks for a standard library and through which dependency of the script. What decides is the version the
resolution selects, and not what one dependency asks for. The findings register the configuration with `resolvable`,
which is incubating. `register` with `isCanBeConsumed = false` gives the same on stable API. For attributes copied
lazily there is no stable form: `addAllLater` is incubating, and unchanged from Gradle 9.1.0 to 9.9.4.

The module metadata has to be read beside it, for one case: `versionMapping` publishes the versions of the module's own
class paths. A dependency declared without a version has it in the file's constraints, so both lists count.

**How the task gets its inputs.** The setting can come from an environment variable, a system property or a
`ValueSource`. Files switched on by a `map` then lose the tasks that build them. A `flatMap` to the `elements` of a file
collection, and to the resolved artifacts and the resolved root, keeps them.

**Prior art.** [Tapmoc](https://github.com/GradleUp/tapmoc) does the same two things for its users. It sets the language
and API versions and declares the standard library at the promised release, and it checks the dependencies' metadata. It
reads module files alone, allows one line above the target, resolves run-time variants for its API check, and names no
dependency at fault. Its documentation says that the check covers the standard library, and its code at 0.5.0 leaves
that part switched off. Okio and OkHttp publish an older standard library this way.

**What does not fit.**

- A `kotlin-stdlib` that the framework declares from a provider: other dependencies of Kotlin's group still ask for the
  newer version, and the framework would have to find out by itself what a script declares.
- A `withDependencies` action, which runs after the Kotlin plugin's own, and a version constraint, which cannot lower a
  version.
- A change of the published files alone, with which the POM, the module metadata and the class paths no longer agree.
- The check on the module's compile class path, less some components: leaving components out lowers no version.
- The published module metadata resolved as a consumer would: the file is there only once a task has written it, and the
  modules of the same build are in no repository.
- The Kotlin compiler as the check: it says nothing of a class that no source uses.

**What stays uncertain.**

- Kotlin 2.5.20 is a beta. The property's name, its default and its finality can still change.
- A library's inline functions are compiled against its own compile class path. Where an `implementation` dependency
  raises the standard library there, an inlined body could call something the promised one does not have.
- A resolution rule on every configuration, such as a `force`, changes what the check sees and not what consumers get,
  and can hide a fault. `versionMapping` can raise an `api` library in the published files, which the check does not
  see.
- With strict dependency locking the check's configuration needs lock state of its own, as every new configuration does.
- Maven takes the nearest version and not the highest. In the one library compared, that gave an older standard library
  than Gradle's rule.
- A class without a stable ABI, as an unusual compiler argument makes it, is refused by consumers and not looked for.
- No IDE import and no build on Gradle 9.9.4 was tried.
