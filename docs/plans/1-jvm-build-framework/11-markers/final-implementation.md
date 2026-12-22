# Final implementation: the markers module

What was built for [#11](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/11), with
[#32](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/32), where it differs from
[`plan.md`](plan.md).

## Deviations

- **`onlyIfConditions()` in `build-logic`'s test support** (plan 9.4, `PublicationConventionComponentTest`, region
  "signing rule wiring"). The two signing cases read each `onlyIf` condition of a `Sign` task by its reason, through a
  new internal helper `Task.onlyIfConditions()` in `ConventionProjects.kt`, beside `satisfiesOnlyIf()`. The plan names
  no helper. `satisfiesOnlyIf()` reads every condition at once, and a `Sign` task of an in-memory project with no key
  also carries the signing plugin's own condition, which does not hold there, so "the rule's condition is satisfied"
  can only be read one condition at a time.
- **`buildframework.markers-line` assigns the checked value** (plan 6.5, the script's code). The script reads
  `version = checkNotNull(markersVersion) { ... }` where the plan writes `checkNotNull(markersVersion) { ... }` and then
  `version = markersVersion`: Kotlin does not narrow a top-level script property to non-null after the check, so the
  plan's form does not compile. The message and the behaviour are the plan's.
- **`PublishedMarkers` reads the root module metadata's `available-at` entries itself** (plan 9.2,
  `MarkersPublicationGatingTest`, "the root module metadata sends the JVM variants to `markers-core-jvm`"). The plan
  has the support object read the POMs and module metadata through the harness's `PomFile` and `ModuleMetadata`, and
  it does for every other check; `ModuleMetadata` exposes no variant's `available-at`, and no class of
  `test-harness/src/main` changes in this work, so `PublishedMarkers.availableAt()` parses the generated `module.json`
  with Groovy's `JsonSlurper`, which the harness's Gradle API brings to the test classpath.
- **The signing decision is its own function, `signsFor`** (plan 6.4, `leaveTestPublicationsUnsigned`). The plan
  computes the decision inline in the `whenReady` block; it is now the internal function
  `signsFor(scheduledPublishTasks: Collection<String>): Boolean` in `PublicationDefaults.kt`, which the block calls with
  the module's scheduled publish tasks, so the decision is tested apart from a task graph. The behaviour is the plan's.
- **Tests beyond the plan's list** (plan 9.4). Added to what the plan lists:
  - `SigningDecisionDeterministicTest` (`build-logic`, deterministic), on the task names Gradle registers: no publish
    task signs, only test-repository tasks do not, a mixed list signs, `publishJvmPublicationToMavenLocal` alone signs,
    a publication to Maven Central signs, and one to a repository whose name merely ends in `Test`,
    `publishJvmPublicationToLatestTestRepository`, signs.
  - `MultiplatformPublicationComponentTest`: every `Sign` task of the multiplatform kind carries the signing condition,
    which holds with no task graph; Dokka fails a publication on a warning, reports undocumented declarations and links
    each source set from the module's `src` directory to its folder on GitHub; the root POM's rewrite replaces a
    dependency written before it; a multiplatform module with no JVM publication fails its evaluation with the
    documented `UnknownDomainObjectException`; each publication's javadoc jar is built by its Dokka jar task; and both
    generated POMs, the root's after its rewrite, carry the organization's URL, inception year, licence, developer and
    SCM entries. The check of those entries is shared with `PublicationConventionComponentTest`, in `GeneratedPom.kt`,
    and reads the generated file, where the catalog and plugin cases read the POM's model before.
  - `TestSetsMultiplatformConventionComponentTest`: `jvmTest` does not run with no set or with only `e2e` declared, and
    runs once `gating` or `component` is; and `check` runs `jvmTest` and no set task.
  - `TestSetsConventionComponentTest`: the convention applied before `java` serves `test` once `java` arrives.
  - `VerifySharedSourcesComponentTest`: a directory that does not exist fails naming it.
  - `CommonCheckConventionComponentTest`: language and API version 2.3, the standard library on
    `commonMainImplementation`, and `verifySharedSources` guarding `<root>/sample/src/commonMain/kotlin`.
  - `PluginModuleConventionsIntegrationTest`: a fifth build, with the key, publishes `3.0.0` to the `test` repository
    and to Maven local in one build, and every file in both is signed.
  - `MultiplatformLibraryConventionsIntegrationTest`: the sample holds a signing key, so "no signature" can fail; the
    case checks that both `Sign` tasks are skipped and no `.asc` file is written. Both published javadoc jars hold
    Dokka's `index.html`, and the JVM module's sources jar holds the sample's source file. A third build, of the sample
    with no signing key, publishes the release `2.0.0` to its `test` repository, succeeds and signs nothing: the
    keyless case of #32.
  - `RootBuildFilesGatingTest`: the `plugins` block of `markers-core-commoncheck/build.gradle.kts` holds
    `id("buildframework.common-check")` and nothing else; the script is an input of `build-logic`'s `gatingTest` and
    `test`.
  - `MarkersPublicationGatingTest`: the `plugins` block of `markers-core` applies exactly its five conventions, in
    order, `buildframework.markers-line` before `buildframework.publication`, which the published version cannot show
    while both version lines read the same.
  - `SupportedExtensionComponentTest`: the annotation's Kotlin targets are exactly the five, and its JVM targets
    exactly types, methods and constructors, where the case carried over from KotlinBottools checks that they include
    those.
  - `IsolatedProjectsNonFunctionalTest` (harness, nonfunctional, new), every build with isolated projects on and
    reporting no configuration-cache problem: the plugin-module and multiplatform samples publish to their `test`
    repository, the common-check sample runs `check`, and the publishing-modules sample publishes `:a` to its `test`
    repository and `:b` to Maven local in one build, signing nothing of `:a` and all of `:b`.
  - Two samples in `ConventionSamples`, with their cases in `ConventionSamplesDeterministicTest`:
    `publishingModules()`, two plugin modules `:a` and `:b` under one root; and `commonCheck()`, a multiplatform
    library with its `-commoncheck` module.
  - `MultiModulePublicationSigningIntegrationTest` (harness, integration, new): with a key, a build that publishes `:a`
    to its `test` repository alone signs nothing of `:a`, and one that publishes `:a` there and `:b` to Maven local
    signs nothing of `:a` and every file of `:b`, so each module decides from its own tasks alone.
  - `CommonCheckConventionsIntegrationTest` (harness, integration, new): `check` of the check module compiles the shared
    sources for JavaScript, with no Node.js or Yarn task, under settings that fail on a project repository; with the
    shared sources gone the guard fails the build naming the directory.
  - `ConfigurationCacheNonFunctionalTest`: the common-check sample's `check` stores the configuration cache, then
    reuses it.
  - `BuildOutputDeterministicTest` (harness, deterministic, new), on the test-support function
    `configurationCacheProblems()` in `BuildOutput.kt`, which every "no configuration-cache problem" check of the
    harness's tests, that of `ResolutionReportNonFunctionalTest` included, reads a build's output with: it finds a
    report of one problem, `1 problem was found`, and of many, `<n> problems were found`.
  - What a convention takes from the root project directory, tested from a subproject: detekt's baseline in
    `MultiplatformLibraryConventionComponentTest`, and Dokka's theme files, with the source links from the module's own
    directory, in `MultiplatformPublicationComponentTest`.
  - Existing tests made stricter: in `PublicationConventionComponentTest` and `ConventionIdsGatingTest` a check over each
    item of a collection first asserts that the collection is not empty, or is the exact set expected;
    `CatalogsGatingTest` asserts the names of the catalog's tables before it looks for MockK in them;
    `TestSetsConventionComponentTest` and `TestSetsMultiplatformConventionComponentTest` assert that a set task's
    classpath is the runtime classpath of the kind's test source set; and `CommonCheckConventionsIntegrationTest`
    asserts that the Kotlin plugin prints no `JS Environment Not Selected` warning.
- **Kotlin's root POM is not empty** (plan 2.3 and 5.3, `dependOnJvmPublication`). The plan says Kotlin writes the root
  publication's POM with no dependency; it writes the shared sources' `api` dependencies, `kotlin-stdlib` at scope
  `runtime`, and none on the JVM artifact. The rewrite is the plan's and replaces it; the function's KDoc says what
  Kotlin writes.
- **The fourth build's signing check fails without the rule** (plan 9.4, `PluginModuleConventionsIntegrationTest`). The
  plan says the check of the release published to Maven local holds before and after the fix. Without the rule it fails:
  the third build has already signed the same files, so both `Sign` tasks report `UP_TO_DATE`, where the test expects
  `SUCCESS`. With the rule the third build signs nothing, and the check holds.
- **The root module's sources jar holds a manifest alone** (plan 2.3, "Published files"). That is Kotlin's output for a
  library with one target: the shared sources are in the JVM module's sources jar. With a second target, a JavaScript
  one tried in a copy of the repository, the root's sources jar holds `commonMain` too.
- **The multiplatform library's configuration-cache case is a non-functional test** (plan 9.4,
  `MultiplatformLibraryConventionsIntegrationTest`). The plan puts the stored-then-reused check in the integration
  class; it is in `ConfigurationCacheNonFunctionalTest`, which publishes the multiplatform sample twice in a workspace of
  its own, beside its Kotlin-module case. The integration class still publishes the sample with
  the key twice and reads the second publication.

## Verification

- **The nested-build figures moved and were corrected** (plan 8, "Testing"; the `verification` stage, measure step).
  `./gradlew integrationTest e2eTest nonfunctionalTest --continue`, run in a fresh copy of the repository with no `build`
  folder and so no `build/testkit/home`, succeeded in 11 min 2 s with every module's sets run, on a machine that ran one
  other Gradle build for a short part of it, and left the home at 1,459 MiB (1.53 GB). The README's "Testing"
  paragraph and CONTRIBUTING's row for the nested-build sets now say about 1.5 GB, where they said about 1.3 GB, and
  about eleven minutes on a fast connection, where they said five and a half to eleven minutes.
