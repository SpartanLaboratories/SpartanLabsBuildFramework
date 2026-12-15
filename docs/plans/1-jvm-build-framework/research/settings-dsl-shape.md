# The settings surface

## Question

What shape should the settings a library gives the framework's three plugins take (one extension or one per plugin, with what
names, types, defaults and nesting, and how does it grow) so that it reads idiomatically in Kotlin build scripts, is safe for the
configuration cache and isolated projects, and grows only additively as Stable Core from `1.0.0`?

An answer has to carry these settings, each with its default: the library's opt-in marker (no default); the Java floor (11) and
toolchain (21); the Kotlin language and API version (2.5); the root of the test packages; the detekt configuration layered on
the framework's baseline; the logging-backend check (on; switch off; bar more modules); the umbrella-jar checks (off; which
modules); the strict pins (empty) and the release tag; the POM metadata (licence and developer default to the organization's);
the repository URL and default branch for Dokka's source links; the Dokka theme files and footer; group and version through
Gradle's own `group` and `version`. Every setting is wired lazily, and a new setting arrives with the current behaviour as its
default. The framework runs on Gradle 9.7.1 and later 9.x; Gradle 9.7.1 embeds Kotlin 2.4.0 and the plugins carry Kotlin 2.5.0.

## Bottom line

- **One extension, registered by the base plugin, with nested blocks.** Name it `spartanBuild`. The base plugin owns the facts
  about the library as such (Java floor, toolchain, Kotlin versions, opt-in marker, test sets, static analysis). The publishing
  plugin contributes the facts about its publication (`repository`, `pom`, `apiDocs`, `checks`) as extensions on
  `spartanBuild`, so those blocks exist in a script only when the publishing plugin is applied. The JVM library plugin
  registers nothing of its own: it reads base's settings, and the later multiplatform plugin reads the same ones. One extension
  per plugin is the fallback if nested contribution proves awkward in TestKit; Gradle properties are not the API.
- **Types: abstract classes with Gradle-managed properties.** `Property<T>`, `SetProperty`, `ListProperty`, `MapProperty`,
  `ConfigurableFileCollection`; nested blocks as `@get:Nested` abstract getters plus an `Action<in T>` method; defaults set as
  `convention(...)` in the plugin; no fields, no `var`. Scripts use `=` assignment on `Property`, and `add`/`addAll` on collection
  properties. Types are documented as not for subclassing, which is what makes adding a member later non-breaking.
- **Version values are plain: `Property<Int>` for Java releases and `Property<String>` ("2.5") for Kotlin versions.** No enum,
  value class or sealed type: a third party's enum (`KotlinVersion`) would put Kotlin Gradle plugin's type in the Stable Core
  signature, and its constants change every release. Validation runs when the value is read, through an internal `Result`-returning
  check, and is thrown as one `InvalidUserDataException` at the Gradle boundary.
- **Own a framework setting only where the framework has more than one reader or a rule of its own** (the floor feeds `jvmTarget`,
  `-Xjdk-release`, the Java compatibility properties and the floor check; the Kotlin version feeds the compiler and Dokka). Where
  a Gradle or Kotlin Gradle plugin property is the only home, set a `convention` on it so that the native DSL still overrides.
  Do not mirror `java {}`, `kotlin {}`, `detekt {}` or `dokka {}` wholesale.
- **Own the POM surface instead of exposing `mavenPublishing { pom {} }`.** Typed fields for the common metadata, defaults for
  licence and developer, derivation of URL and SCM from `repository.url`, and one escape hatch that takes Gradle's own
  `Action<MavenPom>`. The publishing plugin's own DSL is `0.x` and has replaced or removed parts of its DSL several times (F9); it must not become the Stable
  Core contract.
- **Evolution rule:** a new setting is a new abstract member with a convention that reproduces today's behaviour; a default never
  changes inside `1.x`; a flat setting is never turned into a block, and a scalar never into a collection (so decide plural or
  singular now); a published function never gains a parameter (add an overload); names must not shadow Gradle's own script
  names. Enforce it with the framework's own API dump and a test that compiles every documented script sample.

## Findings

### F1. Gradle's extension model: managed abstract types, `Property`, conventions, `@Nested` + `Action`

**Established consensus** (Gradle 9.7.1 documentation).

- A managed type is "an abstract class or interface with no fields and whose properties are all managed", and Gradle writes the
  implementation. Extensions created with `extensions.create` are such types. Both forms are in Gradle's own examples; the
  binary-plugin page shows `abstract class GreetingExtension { abstract val message: Property<String> }` and the conventions
  example shows an `interface`. The Java-bean style (`var x: String`) is called "legacy in Gradle and ... discouraged".
- Conventions: "Conventions are properties that are initialized with default values and can be overridden by the user in their
  build script." A convention is ignored once a value is set, and "for project-specific values, instead of conventions, you
  should prefer setting explicit values ... as conventions are only meant to define defaults."
- Grouping: "As the number of exposed properties grows, you should introduce a nested, more expressive structure." The nested
  type is an abstract getter annotated `@Nested`, with a method `fun siteInfo(action: Action<in SiteInfo>)` that calls
  `action.execute(siteInfo)`.
- Gradle instances created for extensions are decorated and implement `ExtensionAware` (Gradle 8.2 "Developing Custom Gradle
  Types"), so a plugin can attach a further extension to the extension.

Sources: [properties and providers, 9.7.1](https://docs.gradle.org/9.7.1/userguide/properties_providers.html),
[binary plugins, 9.7.1](https://docs.gradle.org/9.7.1/userguide/implementing_gradle_plugins_binary.html),
[lazy configuration, 9.7.1](https://docs.gradle.org/9.7.1/userguide/lazy_configuration.html),
[custom types, 8.2](https://docs.gradle.org/8.2/userguide/custom_gradle_types.html).

### F2. What reads well in a Kotlin build script

**Established consensus** (Gradle 9.7.1).

- Lazy assignment with `=` "works for properties that are publicly seen as `final` (without a setter) and have type `Property`
  or `ConfigurableFileCollection`", and Gradle recommends "implementing such properties via an abstract getter". The Javadoc of
  `Property`, `MapProperty`, `HasMultipleValues` (the parent of `ListProperty` and `SetProperty`) and `ConfigurableFileCollection`
  carries `@SupportsKotlinAssignmentOverloading`, so `=` is available on them too; the user guide names only the first two, so
  collection assignment is **common practice, not documented in prose**.
- Nested blocks are `Action<T>` methods: "Gradle plugins written in any language should prefer the type `Action<T>` type in
  place of closures." In Kotlin scripts the lambda receives the nested object as `this`.
- Type-safe accessors cover "Project extensions and conventions, and extensions on them", and the set is "determined right
  before evaluating the script body, immediately after the `plugins {}` block". So `spartanBuild {}` and a nested block that a
  plugin attached as an extension both get accessors when the plugin comes from the `plugins {}` block, whichever plugin applied
  it. Accessors do not exist for plugins applied with `apply(plugin = ...)`, and "You cannot use type-safe accessors in binary
  Gradle plugins implemented in Kotlin" (the framework's own code uses `extensions.getByType`).
- A plain-`var` extension that later becomes `Property` does not break scripts that write `x = value`: detekt's extension moved
  from `open class DetektExtension` with `var` properties (1.23.8) to `interface DetektExtension` with `Property` (2.0.0-alpha.7)
  and scripts such as `buildUponDefaultConfig = true` read the same. Starting lazy costs nothing in script readability.

Sources: [Kotlin DSL primer, 9.7.1](https://docs.gradle.org/9.7.1/userguide/kotlin_dsl.html),
[`HasMultipleValues` Javadoc 9.7.1](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/provider/HasMultipleValues.html),
detekt [1.23.8](https://github.com/detekt/detekt/blob/v1.23.8/detekt-gradle-plugin/src/main/kotlin/io/gitlab/arturbosch/detekt/extensions/DetektExtension.kt)
and [2.0.0-alpha.7](https://github.com/detekt/detekt/blob/v2.0.0-alpha.7/detekt-gradle-plugin/src/main/kotlin/dev/detekt/gradle/extensions/DetektExtension.kt).

### F3. Collection properties: `add` appends to the default, `from` on a file collection replaces it

**Common practice, read from Gradle's source** (Gradle v9.7.1).

- On a `ListProperty`/`SetProperty` that has a convention and no explicit value, `add`/`addAll` first copy the convention and then
  append: `AbstractCollectionProperty.add` calls `withActualValue(...)`, which calls `setToConventionIfUnset()`. `set(...)`
  replaces. So "the framework's list of barred logging modules, and the library adds one" is `barredModules.add("g:m")` with the
  framework's list as the convention, and `barredModules.set(listOf(...))` replaces the list.
- `ConfigurableFileCollection.convention` is "the convention (default value) to be used when resolving this file collection, if no
  source paths are explicitly defined", so `from(...)` on it replaces the default instead of adding to it. A theme whose default
  is one logo and whose library wants two names both explicitly.
  > **Did not hold in the build, 2026-12-15 (#8 as built):** `from(…)` on a file collection that holds only its
  > convention adds to the convention: Gradle first makes the convention's files the collection's own. `setFrom(…)` and
  > `=` replace them. This also corrects the heading of this finding, the pitfall **Property-semantics differences** and
  > claim 10 of the load-bearing claims. See
  > [`8-publishing-plugin/plan.md`](../8-publishing-plugin/plan.md#511-the-theme-and-the-footer), section 5.11.
- The two behave differently and must be documented per setting.

Sources: [`AbstractCollectionProperty` at v9.7.1](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/model-core/src/main/java/org/gradle/api/internal/provider/AbstractCollectionProperty.java),
[`ConfigurableFileCollection` Javadoc 9.7.1](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/file/ConfigurableFileCollection.html).

### F4. Configuration cache and isolated projects constrain where values may be read, not the shape

**Established consensus** (Gradle 9.7.1; Isolated Projects is incubating).

- Configuration cache: "Tasks must not access conventions, extensions, or extra properties at execution time." An extension value
  reaches a task by being wired into a task property (`task.x.set(ext.x)`), never read from the task. `project.findProperty` and
  its kin are replaced by `providers.gradleProperty(...)`. `afterEvaluate` is "incompatible with the Configuration Cache" and
  Gradle says to use lazy properties and `pluginManager.withPlugin` instead.
- Isolated projects: another project's `extensions`, `group`, `version`, `layout` are mutable state and "Accessing that state on
  another project is not allowed". `project.isolated.rootProject.projectDirectory` is allowed. So a module's `spartanBuild {}`
  cannot read the root project's `spartanBuild {}`: library-wide values cannot be inherited through the extension.
- Gradle's own guidance for sharing values across subprojects: put "propertyA = providers.gradleProperty("propertyA")" in the
  extension setup, "defined in the root `gradle.properties`", with an extension type "to hold values, allowing properties to be
  strongly typed", and, for several subprojects, "extract the configuration into a convention plugin". `gradle.properties` files in
  subprojects are discouraged ("support for subproject properties is inconsistent").

Sources: [configuration cache requirements, 9.7.1](https://docs.gradle.org/9.7.1/userguide/configuration_cache_requirements.html),
[isolated projects, 9.7.1](https://docs.gradle.org/9.7.1/userguide/isolated_projects.html),
[general best practices, 9.7.1](https://docs.gradle.org/9.7.1/userguide/best_practices_general.html).

### F5. Each module applies the plugins, so library-wide values have to reach every module some other way

**Inference from F4 and the three libraries' sources, flagged as such.** A multi-module library applies the plugins in each module,
and each module has its own `spartanBuild {}`. Of the settings, only the POM `name` and `description` differ per module; the
marker, repository URL, default branch, theme and release tag are per library. Today they live in a build-logic plugin
(KotlinBottools' `bottools.published-library.gradle.kts`, MyGameTools' `gametools.published-library.gradle.kts`, WebTools'
`webtools.published-library.gradle.kts`). A library that applies the framework instead of its own build-logic has three ways to
share a value across modules: repeat it in each module's block; read it from the root `gradle.properties` in each module
(`repository { url = providers.gradleProperty("...") }`, Gradle's own pattern); or keep a thin convention plugin of its own
(Gradle's recommendation, but it is what the framework replaces). A fourth, a plugin-side default read from a documented Gradle
property, is what `vanniktech` does: its main plugin calls `pomFromGradleProperties()`, which reads `POM_NAME`, `POM_URL`,
`POM_SCM_URL`, `POM_LICENCE_*`, `POM_DEVELOPER_*`, and Kotlin and AGP read `kotlin.*`/`android.*` properties. Gradle's docs call
a convention "only meant to define defaults", so a property-backed convention for a per-library value sits between the two
guidelines. It can be added in a minor release without breaking anything, so `1.0.0` need not carry it.

### F6. How mature plugins shape the same problem

**Common practice.** (Details under "How comparable projects do it".) One extension per tool, never per plugin layer (`kotlin {}`,
`android {}`, `dokka {}`, `detekt {}`, `mavenPublishing {}`); lazy `Property`/container types in the current generation; nested
blocks through `Action`; third-party escape hatches take Gradle's own types (`pom(Action<MavenPom>)`); implementation types hidden
or fenced against subclassing.

### F7. What a published DSL type may gain without breaking a consumer

**Established consensus for Kotlin and Java types; one inference for scripts.**

- A consumer that only calls a managed type is unaffected when a member is added to it, because Gradle supplies the
  implementation. What a new abstract member breaks is a subclass or implementer that someone else wrote. Gradle's own types
  declare this contract in prose ("This interface is not intended for implementation by build script or plugin authors",
  `HasMultipleValues`) and keep adding to them (`value(...)` since 5.6). Dokka's `DokkaExtension` fences it in code:
  `abstract class DokkaExtension @InternalDokkaGradlePluginApi constructor(...)`.
- Kotlin's library guidance: "Adding non-default arguments to a public API breaks both binary and source compatibility", and
  "even adding default arguments can break compatibility" (an unrecompiled client hits `NoSuchMethodError`); use overloads or
  `@IntroducedAt`. Data classes are discouraged in public API because a new property changes `copy` and the constructor.
- For `.gradle.kts` scripts, binary compatibility is moot (inference, not sourced: scripts are recompiled against the plugin
  classpath), so what a script author feels is **source** compatibility. A library's own build-logic compiled against the framework
  does feel binary compatibility. Source breaks that the bytecode API dump does not show: a new member or accessor whose name
  shadows a script name the user already calls inside the block (`publishing {}`, `java {}`, `kotlin {}`, `signing {}`,
  `dependencies {}`), a changed default, a changed collection semantics.
- Interface versus abstract class: both are used. detekt 2.0 and AGP use interfaces; Dokka, `vanniktech` and Gradle's own plugin
  guide use abstract classes. An interface with a Kotlin body in it needs the `-jvm-default` mode `enable` (the default mode,
  which also emits `DefaultImpls`) for binary compatibility with older Kotlin callers; an abstract class carries concrete
  `fun x(action: Action<in X>)` methods with no such concern. Either is sound; the abstract class avoids the question.

Sources: [Kotlin backward-compatibility guidelines](https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html),
[Kotlin `-jvm-default`](https://kotlinlang.org/docs/java-to-kotlin-interop.html#default-methods-in-interfaces),
Dokka [`DokkaExtension` at v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/DokkaExtension.kt).

### F8. Version-valued settings: do not expose a third party's enum

**Common practice plus a reasoned judgement.**

- The Kotlin Gradle plugin takes `KotlinVersion` (an enum: `KotlinVersion.KOTLIN_2_5`, or `KotlinVersion.fromVersion("2.5")`) in
  `compilerOptions`; its documentation lists the accepted values as 2.2 to 2.6 ("EXPERIMENTAL" for 2.6), a set that moves with
  every Kotlin release. Gradle's own `java.toolchain.languageVersion` takes `JavaLanguageVersion.of(n)`, a value type of Gradle's
  API.
- `org.jetbrains.kotlin.gradle.dsl.KotlinVersion` also collides by name with `kotlin.KotlinVersion` in a script that imports it.
  Putting it in a signature would make the Stable Core surface depend on the carried Kotlin Gradle plugin's type and on its
  supported range. A string `"2.5"`, parsed by `KotlinVersion.fromVersion` inside the plugin, keeps the contract at "a
  major.minor string" and puts the list of valid values in an error message instead of in the signature.
- Java releases are integers in every place the framework uses them (`jvmTarget`, `-Xjdk-release`, `JavaVersion.toVersion`,
  the class-file major `release + 44`, R-134). `Property<Int>` states that directly; `JavaLanguageVersion` would add a Gradle type
  to the contract for no gain. A `@JvmInline value class` for a Java release is rejected: it mangles getters, boxes inside
  `Property<T>`, and has to survive configuration-cache serialization.

Sources: [Kotlin Gradle compiler options](https://kotlinlang.org/docs/gradle-compiler-options.html), Gradle 9.7.1 Kotlin DSL page
(`languageVersion = JavaLanguageVersion.of(17)`).

### F9. Evolution histories: what the same kind of DSL cost the plugins that changed it

**Common practice (several independent histories).**

- **Kotlin Gradle plugin, `kotlinOptions` to `compilerOptions`.** Eager `kotlinOptions {}`: warning in 2.0.0, error and all
  properties deprecated in 2.2.0; replacement lazy `compilerOptions` at extension, target and task level. A two-minor-release
  deprecation cycle inside one major. The framework's Stable Core rule is stricter: no incompatible change before 2.0.0.
- **AGP.** DSL interfaces (in the `gradle-api` artifact) "incubating in 4.1, 4.2, and 7.0", stable in 9.0, with the old classes
  deprecated and (per the roadmap) the opt-out flags `android.newDsl` removed in 10.0. "AGP 9.0 uses our new DSL interfaces
  exclusively, and the implementations have changed to new types that are fully hidden"; build logic that cast to the old
  implementation fails with `ClassCastException ... cannot be cast to class com.android.build.gradle.BaseExtension`. Lesson: publish
  interfaces or abstract types, keep implementations out of reach, and give consumers no reason to cast.
- **`vanniktech` maven-publish.** The old `mavenPublish` extension was deprecated in 0.20.0 and removed in 0.21.0; `SonatypeHost`
  removed in 0.34.0; Dokka v1 support removed in 0.36.0 ("BREAKING"). The plugin is `0.x`, so these were permitted; a framework
  that exposed `mavenPublishing {}` as its own contract would inherit each.
- **Dokka.** The v1 task-based DSL was replaced by the top-level `dokka {}` extension (v2 mode, default from 2.1.0), described as
  "a type-safe plugin configuration"; the migration needs script edits.
- **detekt.** The 1.x `open class` extension with bean properties and many `@Deprecated` shims was replaced in 2.0 by an interface
  with `Property` members, a new package (`dev.detekt.gradle.extensions`) and a new plugin id: a major with every break at once.
- **Declarative Gradle.** Experimental: "Currently, no compatibility is guaranteed, and there is no commitment to the DSL syntax
  and available features." Its model builds on the same managed types, so the shape recommended here is not in its way; it is not
  a reason to shape anything differently now.

Sources: [Kotlin 2.2 compatibility guide](https://kotlinlang.org/docs/compatibility-guide-22.html),
[AGP 9.0 release notes](https://developer.android.com/build/releases/agp-9-0-0-release-notes),
[AGP DSL/API roadmap](https://developer.android.com/build/releases/gradle-plugin-roadmap),
[vanniktech CHANGELOG at 0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/CHANGELOG.md),
[Dokka migration guide at v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/docs/topics/dokka-migration.md),
[Declarative Gradle](https://declarative.gradle.org/).

### F10. A lazy marker cannot be written into binary-compatibility-validator's extension

**Read from source** (binary-compatibility-validator 0.18.2). The validator's `ApiValidationExtension` holds
`public var nonPublicMarkers: MutableSet<String> = HashSet()`, an eager set, while its build task takes
`public val nonPublicMarkers: SetProperty<String> = stringSetProperty { nonPublicMarkers }`, a lazy property initialised from the
extension. A `Property<String>` marker therefore cannot be added to the extension without reading it early (`afterEvaluate` or
a forced `get()`). By F3 the task's `SetProperty` can take `add(markerProvider)` and append to the extension's set. This is the
ABI question's ground (a sibling question); it is recorded here because it decides whether the marker stays a lazy
`Property<String>` (recommended) or has to become a value read at configuration time.

Source: [`ApiValidationExtension` and `BuildTaskBase`, validator 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/tree/0.18.2/src/main/kotlin).

### F11. The three libraries today, and the variation the settings must absorb

**Read from the organization's checkouts.**

| Value | KotlinBottools | WebTools | MyGameTools | GeneralTools |
|-------|----------------|----------|-------------|--------------|
| Test package | `com.spartanlabs.testing.<set>.bottools.*` | `com.spartanlabs.testing.<level>.*` | `com.spartanlabs.gaming.testing.<level>.*` | `com.spartanlabs.testing.<set>.*` |
| POM name, description | per module | per module | per module | per module |
| POM URL, SCM | `.../SpartanLaboratories/KotlinBottools` | `.../SpartanLaboratories/WebTools` | `.../SpartanLabsGaming/MyGameTools` | `.../SpartanLaboratories/GeneralTools` |
| Dokka source-link branch | `main` | `master` | not set | not set |
| Logo | Spartan Laboratories | Spartan Laboratories | both logos | not set |
| Footer | `&copy; 2026 Spartan Laboratories` | the same | Spartan Gaming text and parent credit | not set |
| Umbrella checks | `verifyUmbrellaSourcesJar`, `verifyUmbrellaJavadocJar`, strict pins | none | umbrella with its own sources-jar check | none |

Consequences for the shape:

- The test package is a root plus an optional trailing segment (`bottools`), not one string. R-12 fixes only the
  `testing.<set>` part, not the leading package.
- The POM URL, SCM URL, `connection` and `developerConnection` are all derivable from one repository URL when the host is GitHub.
  The Dokka source link is that URL plus branch plus the module's directory path relative to the root (computable from
  `project.isolated.rootProject.projectDirectory`, which Isolated Projects allows).
- The release tag today is the fixed Gradle property `bottools.releaseTag`; a generic framework takes the tag as a value
  (`Property<String>`) so a library maps its own CI property onto it.
- The framework's checks read more than the brief's list: `inceptionYear` (`"2026"` in every POM), the year in the Dokka footer,
  `failOnWarning`, `reportUndocumented`, and the Dokka source set's `languageVersion`/`apiVersion` ("2.5", a second reader of the
  Kotlin version). Only the first two vary by library and are unplaced (see Gaps).

## How comparable projects do it

| Project, version | Extension shape | Takeaway for this design |
|------------------|-----------------|--------------------------|
| detekt 2.0.0-alpha.7, `dev.detekt.gradle.extensions.DetektExtension` | `interface` with `Property<T>`, `ConfigurableFileCollection config`, `@get:Nested val dependencies: DetektDependencies` and `fun dependencies(action: Action<in DetektDependencies>)`; one extension, created by `project.extensions.create(DETEKT_EXTENSION, DetektExtension::class.java)` | the closest shape to the recommendation; an `interface` here, an abstract class below |
| Dokka 2.3.0, `org.jetbrains.dokka.gradle.DokkaExtension` | `abstract class DokkaExtension @InternalDokkaGradlePluginApi constructor(...)`, `abstract val moduleName: Property<String>`, containers for publications and source sets, `pluginsConfiguration` for plugin-specific nested blocks | constructor fenced against consumer instantiation; per-plugin nested blocks hang off the one extension |
| vanniktech 0.37.0, `MavenPublishBaseExtension` | `abstract class` with imperative methods (`publishToMavenCentral()`, `coordinates(...)`, `pom(Action<in MavenPom>)`, `pomFromGradleProperties()`); `afterEvaluate` inside the plugin | the escape hatch takes Gradle's `MavenPom`; the plugin's imperative, `afterEvaluate`-driven shape is not the model to copy |
| Kotlin Gradle plugin 2.5 | `kotlin {}` per project, `compilerOptions {}` at extension, target and task level, lazy `Property`, `@KotlinGradlePluginDsl` as a `@DslMarker`; one name for the JVM and multiplatform plugins | one extension serving several plugin flavours is the established pattern; `@DslMarker` has one prominent user (KGP) and no use in detekt, Dokka or vanniktech |
| AGP 9.0 | DSL interfaces in `gradle-api`, hidden implementations, long deprecation of the old classes | publish the abstraction, hide the implementation |
| Gradle's `java {}` / `JavaPluginExtension` | `toolchain { languageVersion = JavaLanguageVersion.of(17) }`: nested block, `Property`, `=` | the toolchain already has a native home; the framework sets its convention |

## Pitfalls and regrets

- **A default is behaviour.** Changing the Java toolchain default from 21, or the Kotlin default from 2.5, inside `1.x` changes
  every library's build though no signature moved. Name every default in the KDoc and treat a change as incompatible.
- **Flat to nested, scalar to collection, singular to plural cannot be done later.** `license {}` today and `licenses` tomorrow is
  a break; so is `javaToolchain: Property<Int>` becoming a spec object. Add companions instead (`javaToolchainVendor`), and keep
  an `Action<MavenPom>` escape hatch for what the typed fields do not cover (several developers, issue management).
- **Name shadowing.** Inside `spartanBuild { ... }` the implicit receivers are the extension then the script. A member named
  `publishing`, `java`, `kotlin`, `signing`, `dokka`, `detekt` or `tasks` captures the call a user already writes there. Use
  `apiDocs`, `staticAnalysis`, `testSets`, `repository`, `pom`, `checks`.
- **Property-semantics differences.** `add` appends to a collection property's default; `from` replaces a file collection's
  default; a value set after `finalizeValue()` throws. Document which applies per setting; do not call `finalizeValue()` in the
  plugin, because a library may set values after the plugin applies.
- **Reading values early.** Reading `project.version` once at `apply` (as `BotToolsBuild.registerVerifyReleasableMetadata` does:
  "it must be set before this function is called") works only when the script sets `version` first; a generic plugin has no such
  control. Read `group`, `version` and every extension value through a provider. `afterEvaluate` is the usual patch and is
  incompatible with the configuration cache.
- **Required values without defaults.** Failing at apply time breaks every module that does not publish; failing at the first
  read gives Gradle's generic "no value available" message. Give a required setting (`repository.url`, `pom.description`) an
  `orElse` provider that throws an `InvalidUserDataException` naming the setting.
- **Unapplied plugins silently ignored.** If every block lived in base's type, a library that forgot to apply the publishing plugin
  could set `pom {}` with no effect. Contributing the block from the plugin turns that into a script compile error.
- **Version skew between the plugin modules.** The publishing plugin reads types in `build-base`. A library resolving base `1.0`
  and publishing `1.1` (which uses a member added in `1.1`) fails with `NoSuchMethodError`. The modules are released together; the
  publishing module's dependency on base should be to the exact same version (the sibling question on distribution decides how
  the classpath is aligned).
- **Cargo-culted constructs.** A `sealed` hierarchy for settings contradicts open-by-default (R-132); a `@JvmInline value class` for
  a version fights Gradle's serialization; a Kotlin-only `T.() -> Unit` parameter instead of `Action<in T>` loses Groovy users and
  Gradle's own conventions; a `Result` in the DSL (settings are assigned, not returned) has no place. `Result` belongs on the
  internal validation that feeds the one exception thrown at the boundary.

## Recommendation for this repository

**Shape.** Option (a), one extension registered by the base plugin, with these refinements; option (b) is the fallback; option (c)
is not the API.

- *Why (a) over (b).* The three plugins are layers of one product that a library reads as one thing ("apply the framework,
  configure it in one block"); Kotlin's `kotlin {}` and AGP's `android {}` take the same position for one product across several
  plugins. Contribution of the publishing blocks as extensions on `spartanBuild` keeps the base type small, makes a block exist
  only where its plugin is applied, and lets a later `build-multiplatform-library` add its own block without touching base. Option
  (b) gives three top-level names (`spartanBase`, ...) that a library has to learn and that share nothing; its only advantage,
  no extension-on-extension, is small.
- *Why not (c).* Gradle properties are untyped, undiscoverable in the IDE, and every name becomes a Stable Core string. Gradle's
  own guidance puts the typed extension first and `providers.gradleProperty` as a source of values for it (F4). Add property-backed
  conventions later, one per proven need, if repeating a per-library value across modules proves tiresome (F5); the release tag is the
  one input that is external by nature.
- *Why the JVM library plugin has no block.* Its settings (marker, Kotlin versions) describe the library, and the multiplatform
  plugin needs the same ones; they belong in base so both Kotlin plugins read one place.

**Sketch** (explicit API mode; KDoc states each default; types are annotated `@SpartanBuildDsl`, a `@DslMarker`, only if the
marker's interplay with Gradle's `Action` receivers is confirmed by a TestKit script, see Gaps).

```kotlin
// build-base, package com.spartanlabs.build

public abstract class SpartanBuildExtension protected constructor() {          // extension "spartanBuild"
    /** Oldest Java release the compiled output runs on; default 11. Feeds jvmTarget, -Xjdk-release, the floor check. */
    public abstract val javaFloor: Property<Int>
    /** JDK release that compiles and tests; default 21. Set as the convention of java.toolchain.languageVersion. */
    public abstract val javaToolchain: Property<Int>
    /** Kotlin language version as "major.minor"; default "2.5". Also read by Dokka's source sets. */
    public abstract val kotlinLanguageVersion: Property<String>
    /** Kotlin API version as "major.minor"; default: [kotlinLanguageVersion]. */
    public abstract val kotlinApiVersion: Property<String>
    /** Fully qualified name of the opt-in marker whose declarations the ABI dump leaves out; no default, absent means none. */
    public abstract val experimentalMarker: Property<String>

    @get:Nested public abstract val testSets: TestSetsSettings
    public fun testSets(action: Action<in TestSetsSettings>): Unit = action.execute(testSets)

    @get:Nested public abstract val staticAnalysis: StaticAnalysisSettings
    public fun staticAnalysis(action: Action<in StaticAnalysisSettings>): Unit = action.execute(staticAnalysis)
}

public abstract class TestSetsSettings protected constructor() {
    /** Default "com.spartanlabs.testing"; a set's tests are `<packageRoot>.<set>[.<packageSuffix>].*`. */
    public abstract val packageRoot: Property<String>
    /** Optional trailing segment, for example "bottools"; default absent. */
    public abstract val packageSuffix: Property<String>
}

public abstract class StaticAnalysisSettings protected constructor() {
    /** Layered on the framework's baseline; default the root project's config/detekt/detekt.yml when it exists. */
    public abstract val config: ConfigurableFileCollection
}

// build-publishing: attached by the plugin as extensions on spartanBuild
public abstract class RepositorySettings protected constructor() {
    public abstract val url: Property<String>            // required to publish; derives pom.url, scm.*, Dokka source links
    public abstract val defaultBranch: Property<String>  // for Dokka source links
}

public abstract class PomSettings protected constructor() {
    public abstract val name: Property<String>           // default project.name
    public abstract val description: Property<String>    // required to publish
    public abstract val url: Property<String>            // default repository.url
    @get:Nested public abstract val scm: ScmSettings
    @get:Nested public abstract val license: LicenseSettings      // default Apache 2.0, the organization's URLs
    @get:Nested public abstract val developer: DeveloperSettings  // default SpaSinghOut
    public fun scm(action: Action<in ScmSettings>)
    public fun license(action: Action<in LicenseSettings>)
    public fun developer(action: Action<in DeveloperSettings>)
    /** Applied after the typed fields; takes Gradle's own MavenPom, so nothing of the publishing plugin's DSL leaks. */
    public fun customize(action: Action<in MavenPom>)
}

public abstract class ApiDocsSettings protected constructor() {
    public abstract val styleSheets: ConfigurableFileCollection  // default root docs/dokka/styles/dokka-styles.css
    public abstract val assets: ConfigurableFileCollection       // default root docs/brand/spartan-laboratories-logo.png (replaced, not added to)
    public abstract val footer: Property<String>                 // default the organization footer
}

public abstract class ChecksSettings protected constructor() {
    @get:Nested public abstract val loggingBackend: LoggingBackendCheck
    @get:Nested public abstract val umbrella: UmbrellaChecks
    @get:Nested public abstract val releaseMetadata: ReleaseMetadataCheck
    // + one Action<in ...> method per block
}
public abstract class LoggingBackendCheck protected constructor() {
    public abstract val enabled: Property<Boolean>         // default true
    public abstract val barredModules: SetProperty<String> // convention: the framework's list; add(...) appends, set(...) replaces
}
public abstract class UmbrellaChecks protected constructor() {
    public abstract val modules: ListProperty<String>      // default empty
    public abstract val enabled: Property<Boolean>         // default: modules is not empty
}
public abstract class ReleaseMetadataCheck protected constructor() {
    public abstract val strictPins: MapProperty<String, String>  // "group:module" to version; default empty
    public abstract val tag: Property<String>                    // default providers.gradleProperty("spartanBuild.releaseTag")
}
```

A library's module script reads:

```kotlin
plugins {
    id("io.github.spartanlaboratories.build.jvm-library")
    id("io.github.spartanlaboratories.build.publishing")
}
group = "io.github.spartanlaboratories"
version = "1.0.0"

spartanBuild {
    experimentalMarker = "com.spartanlabs.bottools.annotation.ExperimentalBotToolsApi"
    testSets { packageSuffix = "bottools" }
    repository { url = "https://github.com/SpartanLaboratories/KotlinBottools"; defaultBranch = "main" }
    pom { name = "BotTools Core"; description = "..." }
    checks { loggingBackend { barredModules.add("some.group:module") } }
}
```

**Rules that keep it additive** (each testable):

1. A new setting is a new abstract member (or a new contributed block) whose convention reproduces the previous behaviour.
2. No default, nested-block shape, plural/singular or element type changes before 2.0.0. Companions are added instead.
3. No published function gains a parameter; add an overload.
4. A third party's type appears in no signature other than Gradle's own (`Property`, `Action`, `MavenPom`, `ConfigurableFileCollection`).
5. Constructors are `protected` and the KDoc says "not for subclassing; Gradle creates the instance", as Gradle's own types do.
6. Apply the framework's own binary-compatibility check to the framework (the settings types are its public API), and keep a
   TestKit test per documented script snippet that compiles it against the build: the API dump does not catch shadowed names or
   changed defaults.
7. Wire every setting by `convention`/`set` with a provider; never `afterEvaluate`, never read at `apply`, never from a task at
   execution. `group` and `version` are read through a provider at wiring time.

**Rejected.** The one-block-per-plugin shape as primary (above); mirroring `mavenPublishing`, `dokka`, `detekt` wholesale (it
would make a `0.x` plugin's DSL the Stable Core); `KotlinVersion` and `JavaLanguageVersion` as setting types (F8); a Kotlin-only
builder DSL with `T.() -> Unit` (loses `Action`); data classes for POM parts (F7); one string for the test package (F11).

## Load-bearing claims

1. **A managed type is an abstract class or interface whose properties are all managed.** Quote: "A managed type as an abstract
   class or interface with no fields and whose properties are all managed. These types have their state entirely managed by
   Gradle." [Gradle 9.7.1, properties and providers](https://docs.gradle.org/9.7.1/userguide/properties_providers.html), 9.7.1.
2. **The Java-bean style is discouraged.** Quote: "This style of property definition is legacy in Gradle and is discouraged".
   Same page, 9.7.1.
3. **Nesting and `Action`.** Quote: "As the number of exposed properties grows, you should introduce a nested, more expressive
   structure." and "To configure underlying data objects, define a parameter of type [Action]."
   [Gradle 9.7.1, binary plugins](https://docs.gradle.org/9.7.1/userguide/implementing_gradle_plugins_binary.html), 9.7.1.
4. **Conventions are defaults.** Quote: "Conventions are properties that are initialized with default values and can be overridden
   by the user in their build script." Same page, 9.7.1. And: "for project-specific values, instead of conventions, you should
   prefer setting explicit values ... as conventions are only meant to define defaults."
   [Gradle 9.7.1, lazy configuration](https://docs.gradle.org/9.7.1/userguide/lazy_configuration.html), 9.7.1.
5. **`=` on lazy properties.** Quote: "It works for properties that are publicly seen as `final` (without a setter) and have type
   `Property` or `ConfigurableFileCollection`." [Gradle 9.7.1, Kotlin DSL](https://docs.gradle.org/9.7.1/userguide/kotlin_dsl.html),
   9.7.1. The Javadoc of `HasMultipleValues` shows `@SupportsKotlinAssignmentOverloading` on `public interface HasMultipleValues<T>`
   ([9.7.1](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/provider/HasMultipleValues.html)).
6. **`Action<T>` is the type to prefer.** Quote: "Gradle plugins written in any language should prefer the type `Action<T>` type in
   place of closures." Gradle 9.7.1, Kotlin DSL page (same link as claim 5).
7. **Accessors for extensions and for extensions on extensions, fixed after `plugins {}`.** Quote: "Project extensions and conventions,
   and extensions on them" (table of accessor scopes) and "The set of type-safe model accessors available is determined right
   before evaluating the script body, immediately after the `plugins {}` block." Gradle 9.7.1, Kotlin DSL page.
8. **Decorated managed instances can carry extensions.** Quote: "When Gradle creates an instance of a custom type, it decorates the
   instance to mix-in DSL and extensibility support. Each decorated instance implements ExtensionAware, and so can have extension
   objects attached to it." [Gradle 8.2, custom types](https://docs.gradle.org/8.2/userguide/custom_gradle_types.html), 8.2 (not
   re-checked against 9.7.1's reorganised page).
9. **`add` on a collection property with a convention appends to the convention.** Source at v9.7.1:
   `private void withActualValue(Runnable action) {  setToConventionIfUnset();  action.run(); }` and
   `withActualValue(() -> add(element));`
   ([`AbstractCollectionProperty`](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/model-core/src/main/java/org/gradle/api/internal/provider/AbstractCollectionProperty.java), v9.7.1).
10. **`from` on a file collection with a convention replaces it.** Quote: "Specifies the value to use as the convention (default
    value) to be used when resolving this file collection, if no source paths are explicitly defined."
    [`ConfigurableFileCollection`](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/file/ConfigurableFileCollection.html), 9.7.1.
11. **Configuration cache: no extension reads at execution.** Quote: "Tasks must **not** access conventions, extensions, or extra
    properties at execution time."
    [Gradle 9.7.1, configuration cache requirements](https://docs.gradle.org/9.7.1/userguide/configuration_cache_requirements.html), 9.7.1.
12. **`afterEvaluate` is disfavoured and incompatible with the configuration cache.** Quote: "Do not use
    [`project.afterEvaluate {}`] to configure tasks, wire properties, or react to plugin application." and "It is incompatible with
    the Configuration Cache."
    [Gradle 9.7.1, best practices](https://docs.gradle.org/9.7.1/userguide/best_practices_general.html), 9.7.1.
13. **Isolated projects: no reading another project's extensions.** Quote: "Accessing that state on *another* project is not
    allowed with Isolated Projects." (the mutable state listed includes `extensions`, `group`, `version`). And "The data provided by
    `IsolatedProject` is limited and exposes only properties that are safe to access across project boundaries."
    [Gradle 9.7.1, isolated projects](https://docs.gradle.org/9.7.1/userguide/isolated_projects.html), 9.7.1 (incubating).
14. **Gradle's pattern for shared values.** Quote: "This structure uses an extension type to hold values, allowing properties to
    be strongly typed, and for property values and operations on properties to be defined in a single location." and "If you
    need to apply properties across **multiple subprojects**, extract the configuration into a [convention plugin]." and "support
    for subproject properties is inconsistent." Gradle 9.7.1, best practices (claim 12's link).
15. **Gradle's own types are not for implementation by plugin authors.** Quote: "Note: This interface is not intended for
    implementation by build script or plugin authors." ([`HasMultipleValues`](https://docs.gradle.org/9.7.1/javadoc/org/gradle/api/provider/HasMultipleValues.html), 9.7.1).
16. **Adding a parameter breaks compatibility.** Quote: "Adding non-default arguments to a public API breaks both binary and source
    compatibility" and "However, even adding default arguments can break compatibility."
    [Kotlin backward-compatibility guidelines](https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html), checked 2026-12-06.
17. **`kotlinOptions` deprecation cycle.** Quote: "2.0.0: report a warning for `kotlinOptions` DSL" and "2.2.0: raise the warning to
    an error and deprecate all properties in `kotlinOptions`" (as summarised from the table)
    [Kotlin 2.2 compatibility guide](https://kotlinlang.org/docs/compatibility-guide-22.html). The page's own sentence: "The ability
    to configure compiler options through the `kotlinOptions` DSL ... is deprecated in favor of the new `compilerOptions` DSL."
18. **`KotlinVersion` values and `fromVersion`.** Quote: `languageVersion = KotlinVersion.fromVersion("2.5")` in the migration
    example, and the options table lists `"2.2", "2.3", "2.4", "2.5", "2.6" (EXPERIMENTAL)`.
    [Kotlin Gradle compiler options](https://kotlinlang.org/docs/gradle-compiler-options.html), checked 2026-12-06.
19. **AGP exposes interfaces and hides implementations.** Quote: "AGP 9.0 uses our new DSL interfaces exclusively, and the
    implementations have changed to new types that are fully hidden." and the failure
    "ClassCastException: class com.android.build.gradle.internal.dsl.ApplicationExtensionImpl$AgpDecorated_Decorated cannot be cast
    to class com.android.build.gradle.BaseExtension".
    [AGP 9.0 release notes](https://developer.android.com/build/releases/agp-9-0-0-release-notes), 9.0.1 (January 2026).
20. **AGP's DSL moved over several major releases.** Quote: "The DSL interfaces that were incubating in 4.1, 4.2, and 7.0 are now
    stable and located in the `gradle-api` artifact." [AGP roadmap](https://developer.android.com/build/releases/gradle-plugin-roadmap), checked 2026-12-06.
21. **Dokka fences construction of its extension.** Source: `abstract class DokkaExtension @InternalDokkaGradlePluginApi constructor(`
    ([Dokka v2.3.0](https://github.com/Kotlin/dokka/blob/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin/DokkaExtension.kt)).
22. **detekt's extension moved from `open class` with bean properties to an interface with `Property`.** Source v1.23.8:
    `open class DetektExtension @Inject constructor(objects: ObjectFactory) : CodeQualityExtension()`; source v2.0.0-alpha.7:
    `interface DetektExtension { val toolVersion: Property<String> ... @get:Nested val dependencies: DetektDependencies`
    (links in F2).
23. **vanniktech churn and property-backed defaults.** CHANGELOG 0.37.0: "The deprecated `mavenPublish` extension has been removed."
    (0.21.0), "Removed support for Dokka v1, it's now required to use Dokka in v2 mode." (0.36.0, "**BREAKING**"); source:
    `public fun pomFromGradleProperties()` reading `POM_NAME`, `POM_URL`, `POM_SCM_URL`, `POM_LICENCE_NAME`, `POM_DEVELOPER_ID`; the
    main plugin calls `baseExtension.pomFromGradleProperties()`
    ([0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/tree/0.37.0)).
24. **The validator's extension is eager; its task property is lazy.** Source 0.18.2: `public var nonPublicMarkers: MutableSet<String> = HashSet()` (extension) and
    `public val nonPublicMarkers: SetProperty<String> = stringSetProperty { nonPublicMarkers }` (task base)
    ([Kotlin/binary-compatibility-validator 0.18.2](https://github.com/Kotlin/binary-compatibility-validator/tree/0.18.2/src/main/kotlin)).
25. **Declarative Gradle gives no compatibility promise.** Quote: "Currently, no compatibility is guaranteed, and there is no
    commitment to the DSL syntax and available features." [declarative.gradle.org](https://declarative.gradle.org/), checked 2026-12-06
    (quoted from a tool's reading of the page).
26. **`@DslMarker` in the Kotlin Gradle plugin.** Source: `@DslMarker @MustBeDocumented annotation class KotlinGradlePluginDsl`
    ([JetBrains/kotlin, `KotlinGradlePluginDsl.kt`](https://github.com/JetBrains/kotlin/blob/master/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/KotlinGradlePluginDsl.kt), master as of 2026-12-06).
27. **`-jvm-default` default.** Quote: "`enable` ... Default behavior. Generates default implementations in interfaces and includes
    compatibility bridges and `DefaultImpls` classes." [Kotlin Java interop](https://kotlinlang.org/docs/java-to-kotlin-interop.html#default-methods-in-interfaces), checked 2026-12-06.

## Gaps

- **Not run.** Nothing here was compiled or run against Gradle 9.7.1. Two shape claims should be confirmed by a TestKit script
  before the shape is final: (i) that `spartanBuild { pom { ... } }` gets a type-safe accessor when the publishing plugin attaches
  `pom` as an extension on the base plugin's extension (the user guide says "extensions on them" get accessors; no sample shows
  one that is attached by a second plugin); (ii) whether `@DslMarker` on the settings types interacts correctly with Gradle's
  `Action` receivers in a `.gradle.kts` script. If (i) fails, option (b) is the fallback; if (ii) is unclear, leave the marker
  off in `1.0.0`, since adding it later is source-incompatible for scripts that reach outwards.
- **Not verified:** that a `protected` Kotlin constructor on an abstract class is accepted by Gradle's class generator for
  `extensions.create`. Dokka fences with an opt-in annotation instead of a visibility; if `protected` fails, copy Dokka.
- **Not verified:** configuration-cache behaviour of a `project.provider { project.version.toString() }` feeding a task input, and
  of a `File.exists()` check that decides whether the library's `config/detekt/detekt.yml` is layered. Both belong in the
  configuration-cache reuse test.
- **Not verified:** that Kotlin 2.4.0 (Gradle 9.7.1's embedded compiler) reads settings types compiled by Kotlin 2.5.0 that use
  abstract classes, `Property`, nested getters and `Action`; this is the plugin-implementation question's ground. Nothing in the
  sketch uses a 2.5-only language feature.
- **Settings the brief's list omits but the current build scripts use:** the POM `inceptionYear` (`"2026"` in all four libraries)
  and the year in the Dokka footer. Neither can default to a constant without going stale; where each belongs is open.
- **Not given and not guessed:** the default for `defaultBranch` (KotlinBottools uses `main`, WebTools `master`), the exact
  default `packageRoot` for libraries outside `com.spartanlabs`, and the exact default footer text. Each is a value a design has to
  choose; the sketch states `com.spartanlabs.testing` because three of four libraries use it.
- **Not decided here:** whether the strict pins are derived from `umbrella.modules` (KotlinBottools sets both from one list) or
  stay a separate setting; the sketch keeps them separate and notes the coupling.
- **Weak evidence:** the claim that script binary compatibility is moot (F7) is an inference from how scripts are compiled, not a
  quoted statement; the `=` support on `ListProperty`/`SetProperty` rests on a Javadoc annotation, not on prose or a run; the
  Declarative Gradle quote was read through a page-reading tool; the Gradle 8.2 page is cited for `ExtensionAware` because the 9.7.1
  page of that name returns no body.
- **Depends on sibling questions:** how the three plugin modules and the catalog are aligned on one classpath (distribution), how
  the baseline and the library's `detekt.yml` are merged (detekt), and the validator's task wiring (ABI). The settings only fix
  what those read.
