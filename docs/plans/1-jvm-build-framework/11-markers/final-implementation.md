# Issue #11 — The markers module (as built)

- **Plan:** [`plan.md`](plan.md). The same change fixes [#32][i32].
- **Branch:** `feat/issue-11-markers`.
- **Consequences:** [`consequences.md`](consequences.md): what the publications hold (section 1), the outcome of the
  plan's assumptions (section 9), the follow-ups (section 7) and the known gaps (section 8).

A section number below is one of the plan's, unless the text names another file.

## As built

The two modules, the three conventions, the multiplatform kind and the signing rule of the publication convention, the
reworked test-set convention, the tests and the documents are the plan's, with the ten deviations below.

- **The markers module** (sections [6.6](plan.md#66-markers-corebuildgradlekts-new) and
  [6.7](plan.md#67-markers-core-sources-and-the-api-dump-new)). `markers-core` applies `buildframework.markers-line`,
  `buildframework.multiplatform-library`, `buildframework.test-sets`, `buildframework.nested-build-tests` and
  `buildframework.publication`, in that order. It holds `com.spartanlabs.annotation.SupportedExtension` in
  `src/commonMain`, the API dump `api/markers-core.api` and `CHANGELOG.md`, and declares the gating, component and
  end-to-end sets. Its end-to-end task publishes both publications to `markers-core/build/test-repo` first.
- **The check module** ([section 6.8](plan.md#68-markers-core-commoncheck-new)). `markers-core-commoncheck` applies
  `buildframework.common-check` alone, which compiles `markers-core/src/commonMain/kotlin` for `js()` with no environment
  chosen, behind the guard `verifySharedSources`.
- **The conventions** ([section 6.5](plan.md#65-the-three-new-conventions-new)). `buildframework.markers-line` sets the
  version from `markersVersion` and fails when it comes after the publication convention or the property is missing.
  `buildframework.multiplatform-library` sets the two floors from `RepositoryBuild`'s
  `MULTIPLATFORM_LIBRARY_JAVA_FLOOR` and `MULTIPLATFORM_LIBRARY_KOTLIN`, and the standard library from
  `BuildVersions.MARKERS_KOTLIN_STDLIB`, which `build-logic` generates from `gradle/build.versions.toml`.
- **The publication convention** (sections [5.3](plan.md#53-the-root-pom-and-the-jvm-pom),
  [5.4](plan.md#54-the-signing-rule) and [6.4](plan.md#64-publicationdefaultskt-changed)). The multiplatform kind gives
  both publications a Dokka javadoc jar and a sources jar, themes Dokka with `themeDokka()` and rewrites the root POM with
  `dependOnJvmPublication()`. The signing rule, `leaveTestPublicationsUnsigned()`, holds for every published module of
  the build.
- **The test sets** ([section 6.3](plan.md#63-the-test-sets-convention-changed)). `buildframework.test-sets` applies no
  kind plugin. It serves `test` where `java` is applied and `jvmTest` where the Kotlin Multiplatform plugin is, and in a
  multiplatform module it registers a `test` task that runs `jvmTest`.
- **The tests** ([section 9](plan.md#9-test-plan)). Their classes and numbers are under [Verification](#verification);
  the ones the plan does not list are deviation 10.
- **The root and the documents** (sections [6.1](plan.md#61-settingsgradlekts-and-buildgradlekts-changed),
  [6.2](plan.md#62-gradleproperties-and-gradlebuildversionstoml-changed) and [8](plan.md#8-documentation-impact)). The
  settings include both modules, the root API reference has `:markers-core` as its fourth member, and `README.md`,
  `CHANGELOG.md`, `CONTRIBUTING.md` and `markers-core/CHANGELOG.md` have the parts section 8 gives them.

### Where the build differs from the design's wording

The design is [`../architecture.md`](../architecture.md). Five of its passages say less than the build shows, or other
than it, and each has a dated correction beside it:

- **[Section 3](../architecture.md#3-assumptions)** states A5 and A6 as assumptions. Both hold, and the correction names
  the tests that show it.
- **[Section 6.2](../architecture.md#62-the-version-catalog-gradlelibsversionstoml-build-catalog)** puts the
  multiplatform plugin in the second catalog file. It has no entry there: the Kotlin JVM plugin's marker on
  `build-logic`'s classpath brings it ([section 2.3](plan.md#23-outside-world-facts-this-unit-rests-on)).
- **[Section 7.3](../architecture.md#73-where-each-plugin-gets-tested)** signs a test publication at a release version
  with the harness's throwaway key, and **[section 11](../architecture.md#11-decomposition)** settles the signing in the
  tests the same way. A build that publishes a module only to its test repository signs nothing of it at any version
  ([section 5.4](plan.md#54-the-signing-rule)).
- **[Section 9](../architecture.md#9-extension-and-stability)** gives the markers' Stable Core surface without the two
  floors the markers now promise ([section 5.2](plan.md#52-the-two-floors)).

## Acceptance

The acceptance criteria of [#11][i11], in their order, and the fix of [#32][i32].

| # | Criterion | As built |
|---|---|---|
| 1 | `markers-core` holds `@SupportedExtension` in the package `com.spartanlabs.annotation`, as a multiplatform library with its JVM target, on the markers' version line. | Met. `SupportedExtensionComponentTest`, all nine tests; `MarkersPublicationGatingTest`, `the published version is the markers line's` and `the module's script applies the markers line before the publication`; `MultiplatformLibraryConventionComponentTest`, `the one target is jvm`; `MarkersLineConventionComponentTest` |
| 2 | Its root POM depends on `markers-core-jvm`, its JVM variants are Java 11, and it is at language and API version 2.3 with the standard library at 2.3.0. | Met. `MarkersPublicationGatingTest`, `the root POM depends on markers-core-jvm alone, at the module's version and compile`, `the JVM module's API, runtime and sources variants declare Java 11`, `the JVM POM depends on the standard library 2_3_0 alone, at compile` and `the JVM module depends on nothing but the standard library 2_3_0`; `SupportedExtensionComponentTest`, `its class file is Java 11 bytecode` and `its Kotlin metadata is version 2_3_0, which a Kotlin 2_2_0 compiler reads` |
| 3 | `markers-core-commoncheck` compiles the shared sources for JavaScript, with the guard that the shared directory holds sources. | Met. `CommonCheckConventionsIntegrationTest`, its three tests; `CommonCheckConventionComponentTest`; `VerifySharedSourcesComponentTest`; `./gradlew build`, whose `check` runs `:markers-core-commoncheck:compileKotlinJs` |
| 4 | The consumer proofs pass against a file repository: a Kotlin 2.2.0 JVM build on Java 11, and a consumer that reads only the POM. | Met. `MarkersConsumersEndToEndTest`, its five tests, over `markers-core/build/test-repo`. Both consumers compile with Kotlin 2.2.0 for Java 11, limited to Java 11's API, with every warning an error, on the JDK 21 toolchain |
| 5 | `markers-core/CHANGELOG.md` exists with its `Unreleased` section. | Met: `## [Unreleased]`, with an `### Added` entry for the annotation and the two floors |
| 6 | The unit's tests settle assumptions A5 and A6 of the design (section [3](../architecture.md#3-assumptions)); where one is false, what section 3 names for that case is done. | Met: both hold, so neither fallback applies. A5: `ConfigurationCacheNonFunctionalTest`, `the multiplatform library's first publication stores the configuration cache and the second reuses it`. A6: `MarkersConsumersEndToEndTest`. The design's section 3 says so in a dated correction |
| 7 | The repository builds with its tests green, and both version lines stay at `1.0.0-SNAPSHOT`. | Met. [Verification](#verification); `gradle.properties` holds `version` and `markersVersion` at `1.0.0-SNAPSHOT` |
| 8 | The README has this unit's part, and the CHANGELOG of its version line has its entry under `## [Unreleased]`. | Met. The README's section "The markers" and its "Building" and "Testing" paragraphs; the entry of criterion 5; and the root `CHANGELOG.md`'s `### Fixed` entry for [#32][i32] |
| [#32][i32] | A publication to the test repository holds no signature although a key is configured, and a publication elsewhere is still signed. | Met. `PluginModuleConventionsIntegrationTest`, its four tests whose names begin `with a key`; `MultiplatformLibraryConventionsIntegrationTest`, `with a key, no publication is signed and no file has a signature` and `with no key, a release publication to the test repository succeeds and signs nothing`; `MultiModulePublicationSigningIntegrationTest`, its three tests; `SigningDecisionDeterministicTest`; `PublicationConventionComponentTest`, the two tests whose names begin `signing -` |

## Deviations

1. **The annotation's KDoc has one sentence more.** [Section 1](plan.md#1-requirements), requirement 2, and
   [section 6.7](plan.md#67-markers-core-sources-and-the-api-dump-new) give the annotation the KDoc of KotlinBottools'
   copy word for word. The KDoc ends with one sentence that copy lacks: "The annotation is written to the class file,
   and reflection cannot read it at run time." It says what the binary retention means for a reader of the KDoc and the
   API reference; `SupportedExtensionComponentTest`, `has binary retention, so a use is invisible at run time`, pins the
   retention. The rest of the text is KotlinBottools'. The design gives the annotation KotlinBottools' shape
   ([`../architecture.md`](../architecture.md#67-the-markers-markers-core-markers-core-commoncheck), section 6.7).
2. **Kotlin writes the root POM with dependencies.** [Section 5.3](plan.md#53-the-root-pom-and-the-jvm-pom) has Kotlin
   write the root POM with no dependency, and [section 2.3](plan.md#23-outside-world-facts-this-unit-rests-on) an
   empty-dependency POM. Kotlin writes the shared sources' `api` dependencies there, here `kotlin-stdlib` at scope
   `runtime`, and none on the JVM artifact. The rewrite is section 5.3's: it removes every `dependencies` element and
   appends the one dependency, so the root POM holds `markers-core-jvm` alone, and a POM reader gets the standard
   library through `markers-core-jvm`'s POM, at `compile`. The KDoc of `dependOnJvmPublication()` says what Kotlin
   writes, and `MultiplatformPublicationComponentTest`, `the root POM's rewrite replaces a dependency written before it`,
   pins the removal. The research has the root POM list the root's own dependencies at `runtime` and none on the `-jvm`
   module, as the build found
   ([`../research/markers-multiplatform-publication.md`](../research/markers-multiplatform-publication.md#f1-what-the-root-publication-is-and-what-maven-sees-of-it-consensus),
   finding F1).
3. **The signing decision is its own function, `signsFor`.** [Section 6.4](plan.md#64-publicationdefaultskt-changed)
   computes the decision inline in the `whenReady` block of `leaveTestPublicationsUnsigned()`. It is the internal
   function `signsFor(scheduledPublishTasks: Collection<String>): Boolean` in `PublicationDefaults.kt`, which the block
   calls with the module's scheduled publish tasks, so `SigningDecisionDeterministicTest` tests the decision apart from a
   task graph. The behaviour is the section's. The design places the signing of test publications in section 7.3
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested)).
4. **`buildframework.markers-line` assigns the checked value.** [Section 6.5](plan.md#65-the-three-new-conventions-new)
   writes `checkNotNull(markersVersion) { ... }` and then `version = markersVersion`. The script reads
   `version = checkNotNull(markersVersion) { ... }`: Kotlin does not narrow a top-level script property to non-null after
   the check, so the section's form does not compile. The message and the behaviour are the section's. The design gives
   the markers' conventions to the repository build
   ([`../architecture.md`](../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files),
   section 6.1).
5. **The KDoc and comments go further than section 8 lists.** [Section 8](plan.md#8-documentation-impact), level 1,
   lists the declarations of `build-logic` this change adds or changes, the convention scripts' headers, the markers'
   scripts and the new test classes. The functions and the task type that `build-logic/build.gradle.kts` already held
   (the marker and dependency notations of a catalog entry, the task that generates `BuildVersions`, the inputs of the
   gating tests' task and the registration of a set's task) also have KDoc where they had line comments;
   `PublicationDefaults.kt` is in regions by topic; and the KDoc of the signing rule, like the comment on the
   `ORG_GRADLE_PROJECT_*` variables kept from `build-logic`'s test JVMs, marks that code as security-sensitive. The code
   they stand beside is the plan's. The design says nothing of comments
   ([`../architecture.md`](../architecture.md#61-the-repository-build-build-logic-root-scripts-the-two-catalog-files),
   section 6.1).
6. **`PublishedMarkers` reads the root module metadata's `available-at` entries itself.**
   [Section 9.2](plan.md#92-gating-set-markers-core) has the support object read the POMs and the module metadata
   through the harness's `PomFile` and `ModuleMetadata`, and it does for every other check. `ModuleMetadata` exposes no
   variant's `available-at`, and no class of `test-harness/src/main` changes in this work
   ([section 4](plan.md#4-non-goals)), so `PublishedMarkers.availableAt()` parses the generated `module.json` with
   Groovy's `JsonSlurper`, which the harness's Gradle API brings to the test classpath. The design has the harness own
   the report readers ([`../architecture.md`](../architecture.md#68-the-test-harness-test-harness), section 6.8).
7. **`onlyIfConditions()` in `build-logic`'s test support.**
   [Section 9.4](plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness) has `PublicationConventionComponentTest`
   check that every `Sign` task carries the rule's condition and that it holds with no task graph, and names no helper.
   The two cases read each `onlyIf` condition of a `Sign` task by its reason, through the internal helper
   `Task.onlyIfConditions()` in `ConventionProjects.kt`, beside `satisfiesOnlyIf()`. `satisfiesOnlyIf()` reads every
   condition at once, and a `Sign` task of an in-memory project with no key also carries the signing plugin's own
   condition, which does not hold there. The design keeps such checks in-memory, in the module's own sets
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
8. **The fourth build's signing check fails without the rule.**
   [Section 9.4](plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness) has the check of the release published
   to Maven local hold before and after the fix, as the proof that a publication elsewhere is still signed. Without the
   rule it fails: the third build has already signed the same files, so both `Sign` tasks of the fourth report
   `UP_TO_DATE` where the test expects `SUCCESS`. With the rule the third build signs nothing, the fourth signs every
   file, and the check holds. The proof the section asks of that build stands; the fifth build adds one in which the
   test repository and Maven local are published together. The design's signing of test publications is section 7.3
   ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested)).
9. **The multiplatform library's configuration-cache case is a non-functional test.**
   [Section 9.4](plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness) puts the check that the configuration
   cache is stored, then reused, in `MultiplatformLibraryConventionsIntegrationTest`. It is in
   `ConfigurationCacheNonFunctionalTest`, the class that already held the harness's configuration-cache case for the
   Kotlin module sample, and which now publishes the multiplatform sample twice in a workspace of its own. The
   integration class still publishes the sample with the key twice and reads the second publication. The check settles
   the design's assumption A5 ([`../architecture.md`](../architecture.md#3-assumptions), section 3).
10. **Tests beyond the plan's list.** Sections [9.1](plan.md#91-component-set-markers-core),
    [9.2](plan.md#92-gating-set-markers-core) and
    [9.4](plan.md#94-changed-and-new-tests-in-build-logic-and-the-harness) list the tests; these are added to them, and
    [Verification](#verification) gives each class's number. The design places each in its set
    ([`../architecture.md`](../architecture.md#73-where-each-plugin-gets-tested), section 7.3).
    - `SupportedExtensionComponentTest`: the annotation's Kotlin targets are exactly the five, and its JVM targets
      exactly types, methods and constructors, where the case taken over from KotlinBottools checks that they include
      those.
    - `MarkersPublicationGatingTest`: the `plugins` block of `markers-core` applies exactly its five conventions, in
      order, `buildframework.markers-line` before `buildframework.publication`, which the published version cannot show
      while both version lines read the same.
    - `SigningDecisionDeterministicTest` (`build-logic`, deterministic, new), on the task names Gradle registers: a
      build that runs no publish task signs, one that publishes only to the test repository does not, one that also
      publishes elsewhere signs, and a publication to Maven local alone, to Maven Central, or to a repository whose name
      merely ends in `Test`, `publishJvmPublicationToLatestTestRepository`, signs.
    - `MultiplatformPublicationComponentTest`: every `Sign` task of the multiplatform kind carries the signing
      condition, which holds with no task graph; Dokka fails a publication on a warning, reports undocumented
      declarations and links each source set from the module's `src` directory to its folder on GitHub; the root POM's
      rewrite replaces a dependency written before it; a multiplatform module with no JVM publication fails its
      evaluation with the documented `UnknownDomainObjectException`; each publication's javadoc jar is built by its Dokka
      jar task; and both generated POMs, the root's after its rewrite, carry the organization's URL, inception year,
      licence, developer and SCM entries. That check is shared with `PublicationConventionComponentTest`, in
      `GeneratedPom.kt`, and reads the generated file, where the catalog and plugin cases read the POM's model before.
    - `TestSetsMultiplatformConventionComponentTest`: `jvmTest` does not run with no set or with only `e2e` declared,
      and runs once `gating` or `component` is; and `check` runs `jvmTest` and no set task.
    - `TestSetsConventionComponentTest`: the convention applied before `java` serves `test` once `java` arrives.
    - `VerifySharedSourcesComponentTest`: a directory that does not exist fails, naming it.
    - `CommonCheckConventionComponentTest`: language and API version 2.3, the standard library on
      `commonMainImplementation`, and `verifySharedSources` guarding `<root>/sample/src/commonMain/kotlin`.
    - What a convention takes from the root project directory, tested from a subproject: detekt's baseline in
      `MultiplatformLibraryConventionComponentTest`, and Dokka's theme files, with the source links from the module's
      own directory, in `MultiplatformPublicationComponentTest`.
    - `RootBuildFilesGatingTest`: the `plugins` block of `markers-core-commoncheck/build.gradle.kts` holds
      `id("buildframework.common-check")` and nothing else; the script is an input of `build-logic`'s `gatingTest` and
      `test`.
    - `PluginModuleConventionsIntegrationTest`: a fifth build, with the key, publishes `3.0.0` to the `test` repository
      and to Maven local in one build, and every file in both is signed.
    - `MultiplatformLibraryConventionsIntegrationTest`: the sample holds a signing key, so "no signature" can fail; the
      case checks that both `Sign` tasks are skipped and no `.asc` file is written. Both published javadoc jars hold
      Dokka's `index.html`, and the JVM module's sources jar holds the sample's source file. A third build, of the
      sample with no signing key, publishes the release `2.0.0` to its `test` repository, succeeds and signs nothing:
      the keyless case of [#32][i32].
    - `MultiModulePublicationSigningIntegrationTest` (harness, integration, new): with a key, a build that publishes
      `:a` to its `test` repository alone signs nothing of `:a`, and one that publishes `:a` there and `:b` to Maven
      local signs nothing of `:a` and every file of `:b`, so each module decides from its own tasks alone.
    - `CommonCheckConventionsIntegrationTest` (harness, integration, new): `check` of the check module compiles the
      shared sources for JavaScript, with no Node.js or Yarn task, under settings that fail on a project repository,
      and the Kotlin plugin prints no `JS Environment Not Selected` warning; with the shared sources gone, the guard
      fails the build naming the directory.
    - `ConfigurationCacheNonFunctionalTest`: the check module's `check` stores the configuration cache, then reuses it.
    - `IsolatedProjectsNonFunctionalTest` (harness, nonfunctional, new), every build with isolated projects on and
      reporting no configuration-cache problem: the plugin module and multiplatform samples publish to their `test`
      repository, the common-check sample runs `check`, and the publishing-modules sample publishes `:a` to its `test`
      repository and `:b` to Maven local in one build, signing nothing of `:a` and all of `:b`.
    - Two samples in `ConventionSamples`, with their cases in `ConventionSamplesDeterministicTest`:
      `publishingModules()`, two plugin modules `:a` and `:b` under one root; and `commonCheck()`, a multiplatform
      library with its `-commoncheck` module.
    - `BuildOutputDeterministicTest` (harness, deterministic, new), on the test-support function
      `configurationCacheProblems()` in `BuildOutput.kt`, with which every "no configuration-cache problem" check of the
      harness's tests reads a build's output, that of `ResolutionReportNonFunctionalTest` included: an output with no
      problem has no report, and it finds a report of one problem, `1 problem was found`, and of many,
      `<n> problems were found`.
    - Existing tests made stricter: in `PublicationConventionComponentTest` and `ConventionIdsGatingTest` a check over
      each item of a collection first asserts that the collection is not empty, or is the exact set expected;
      `CatalogsGatingTest` asserts the names of the catalog's tables before it looks for MockK in them; and
      `TestSetsConventionComponentTest` and `TestSetsMultiplatformConventionComponentTest` assert that a set task's
      classpath is the runtime classpath of the kind's test source set.

## Verification

Run on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain.

- **`./gradlew build`**, with `build-logic`'s tests, passes: 844 tests, none failing. `build-logic` runs 185,
  `test-harness` 246, `build-publishing` 231, `build-jvm-library` 68, `build-base` 56, `build-catalog` 40 and
  `markers-core` 18. The classes this change adds or changes:

  | Module | Class | Tests |
  |---|---|---|
  | `markers-core` | `SupportedExtensionComponentTest` (new) | 9 |
  | `markers-core` | `MarkersPublicationGatingTest` (new) | 8 |
  | `markers-core` | `TestSetsGatingTest` (new) | 1 |
  | `build-logic` | `MarkersLineConventionComponentTest` (new) | 4 |
  | `build-logic` | `MultiplatformLibraryConventionComponentTest` (new) | 10 |
  | `build-logic` | `MultiplatformPublicationComponentTest` (new) | 13 |
  | `build-logic` | `CommonCheckConventionComponentTest` (new) | 8 |
  | `build-logic` | `VerifySharedSourcesComponentTest` (new) | 4 |
  | `build-logic` | `TestSetsMultiplatformConventionComponentTest` (new) | 9 |
  | `build-logic` | `SigningDecisionDeterministicTest` (new) | 6 |
  | `build-logic` | `PublicationConventionComponentTest` | 27, where it had 25 |
  | `build-logic` | `TestSetsConventionComponentTest` | 15, where it had 14 |
  | `build-logic` | `NestedBuildTestsConventionComponentTest` | 5, as before |
  | `build-logic` | `ConventionIdsGatingTest` | 5, as before |
  | `build-logic` | `CatalogsGatingTest` | 8, where it had 7 |
  | `build-logic` | `RootBuildFilesGatingTest` | 18, where it had 16 |
  | `build-logic` | `ConventionsApplyGatingTest` | 5, where it had 3 |
  | `test-harness` | `ConventionSamplesDeterministicTest` | 8, where it had 5 |
  | `test-harness` | `BuildOutputDeterministicTest` (new) | 3 |

- **`./gradlew integrationTest e2eTest nonfunctionalTest --continue`** passes: 195 tests, none failing. `test-harness`
  runs 50 integration and 34 nonfunctional tests, `build-base` 21, `build-jvm-library` 22 and `build-publishing` 63
  integration tests, and `markers-core` 5 end-to-end tests. The classes this change adds or changes, with the nested
  builds each starts:

  | Module | Class | Nested builds | Tests |
  |---|---|---|---|
  | `test-harness` | `PluginModuleConventionsIntegrationTest` | 5, where it had 2 | 11, where it had 7 |
  | `test-harness` | `MultiplatformLibraryConventionsIntegrationTest` (new) | 3 | 9 |
  | `test-harness` | `MultiModulePublicationSigningIntegrationTest` (new) | 2 | 3 |
  | `test-harness` | `CommonCheckConventionsIntegrationTest` (new) | 2 | 3 |
  | `test-harness` | `ConfigurationCacheNonFunctionalTest` | 6, where it had 2 | 6, where it had 4 |
  | `test-harness` | `IsolatedProjectsNonFunctionalTest` (new) | 4 | 5 |
  | `test-harness` | `ResolutionReportNonFunctionalTest` | as before | 4, as before |
  | `markers-core` | `MarkersConsumersEndToEndTest` (new) | 1 | 5 |

  The change adds nineteen nested builds.
- **`./gradlew dokkaGeneratePublicationHtml`** passes with no warning, `markers-core` among the aggregate's members.
- **`./gradlew :markers-core:publishAllPublicationsToTestRepository -Dorg.gradle.unsafe.isolated-projects=true`**
  ([section 9.5](plan.md#95-runs-r-1025)), run twice, passes: the first run stores the configuration cache and the second
  reuses it, with no configuration-cache problem. Both signing tasks are skipped on a machine that holds a signing key,
  and `markers-core/build/test-repo` holds both publications and no signature file.
- **The nested-build sets from an empty TestKit home** ([section 8](plan.md#8-documentation-impact), "Testing"). The
  same command, run in a copy of the repository with no `build` folder and so no `build/testkit/home`, succeeded in
  11 min 2 s, on a machine that ran one other Gradle build for a short part of it, and left the home at 1,459 MiB
  (1.53 GB). The README's "Testing" paragraph and `CONTRIBUTING.md`'s row for the nested-build sets say about 1.5 GB,
  where they said about 1.3 GB, and about eleven minutes on a fast connection, where they said five and a half to eleven
  minutes.

None of these runs was on a hosted runner.

[i11]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11
[i32]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32
