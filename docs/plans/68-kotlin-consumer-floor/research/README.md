# Research: the Kotlin a library promises its consumers

Issue: [SpartanLaboratories/SpartanLabsBuildFramework#68](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68)

A library's consumers compile against it with a Kotlin compiler of their own, often an older one than the library's.
Whether that compiler can read the library depends on three things the library publishes: the metadata of its own
classes, the Kotlin standard library it asks for, and the libraries its API exposes. The framework has settings for the
first alone. It is to gain one setting, the Kotlin release a library promises its consumers, which the first two follow,
and a published-output check that holds all three to it.

That the Kotlin Gradle plugin can compile to an older Kotlin and publish an older standard library is known. Three
questions about the tools are open, and each has a findings file.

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
