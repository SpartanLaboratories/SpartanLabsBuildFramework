# Research: how a nested build finds the JDK 21

## 1. Question

How does a build that TestKit starts on Gradle 9.7.1 find the JDK 21 toolchain that this repository's conventions
request (`kotlin { jvmToolchain(21) }`), when the outer build downloads no toolchain
(`org.gradle.java.installations.auto-download=false`), the nested build's Gradle user home is the TestKit home
(`<root>/build/testkit/home`, which has no `jdks/` directory), and the machine has `JAVA_HOME` unset, a JDK 23 first on
`PATH`, and one JDK 21 that an earlier build placed in the real Gradle user home's `jdks/` directory?

An answer has to say:

- what the harness writes into each sample's generated `gradle.properties`;
- whether the outer build passes a JDK path to its nested-build test tasks;
- what a CI runner needs;
- what the smoke test can observe in the nested build's own output to show that the JDK 21 toolchain was used.

It has to hold for a sample's root build and for the included `build-logic` copy that the sample reaches through
`pluginManagement { includeBuild("build-logic") }`, which also calls `jvmToolchain(21)`, and it must not need the Plugin
Portal in a sample's settings.

## 2. Bottom line

- **Use option (a) and write nothing JDK-specific.** TestKit never sets a Java home, so the Tooling API starts the
  nested daemon on the JVM that runs the tests (`DaemonJvmCriteria.LauncherJvm`, resolved by `Jvm.current()`, which reads
  `java.home`). The test task runs on the JDK 21 toolchain launcher because `JavaBasePlugin` sets that convention on
  every `Test` task. In the nested daemon that JDK is the "current JVM", a toolchain source that every build registers
  without any property and that Gradle ranks above every other installation. The request for 21 is met with no property,
  no download, no resolver and no path from the outer build.
- **Option (b) written into a sample's `gradle.properties` is redundant and does not reach the included `build-logic`
  copy.** Each build of a composite loads `gradle.properties` from its own root directory, so
  `org.gradle.java.installations.paths` in the sample's root file is invisible to the included build. It would take
  effect there only through the TestKit home's `gradle.properties` or a `-D` argument. Do not write it, and do not add a
  system property from the outer build. The same holds for `auto-detect=false` and `auto-download=false` in the sample's
  file.
- **Reject (c) and (d).** `org.gradle.java.home` in the sample's file is honoured (it is a daemon option), but it only
  restates the JVM the daemon already runs on. A toolchain resolver is never consulted when a matching JDK is found,
  needs a toolchain repository (the Plugin Portal for foojay), and is unnecessary.
- **CI needs one thing: the JVM that runs the outer build's test tasks is a JDK 21.** On GitHub-hosted runners that is
  `actions/setup-java` with `java-version: 21`, before the Gradle step. It exports `JAVA_HOME`, so the outer build finds a
  JDK 21 and its test task launches on it. The runner images' preinstalled JDK 21 sits behind
  `JAVA_HOME_21_X64`, which Gradle does not read unless `org.gradle.java.installations.fromEnv` names it, and the default
  `JAVA_HOME` there is a JDK 17.
- **The smoke test proves the toolchain with a task the sample defines, not with Gradle's report.** The sample registers a
  task that prints `javaToolchains.launcherFor { languageVersion = 21 }.metadata`: the language version, `isCurrentJvm`
  and the installation path. The test asserts those lines (21; `true`; the test JVM's own canonical `java.home`). It
  does not assert on the `javaToolchains` report's "Detected by" line, which names an arbitrary one of several sources
  for a JDK that more than one source finds, and a class-file major of 65 shows only the compile target.

## 3. Findings

### F1. TestKit never sets the nested daemon's Java home; the Tooling API default is the client JVM (Source; Gradle v9.7.1)

- The TestKit class that opens the connection and runs the build configures the connector with the Gradle user home, the
  daemon base directory, the project directory and an idle time-out, and the launcher with arguments, JVM arguments,
  environment variables and the injected classpath. It never calls `setJavaHome`
  ([`runner/internal`](https://github.com/gradle/gradle/tree/v9.7.1/platforms/extensibility/test-kit/src/main/java/org/gradle/testkit/runner/internal),
  the class with the `run(GradleExecutionParameters)` method; `DefaultGradleRunner` in the same directory holds only
  `jvmArguments` and `environment`).
- Without a Tooling API Java home, `ProviderConnection.initParams` leaves `DaemonParameters.requestedJvmCriteria` at its
  default, `new DaemonJvmCriteria.LauncherJvm()`; the criteria change only for a Tooling API `javaHome`, an
  `org.gradle.java.home` in the Gradle properties, or the `gradle/gradle-daemon-jvm.properties` file.
- `DefaultDaemonStarter` resolves `LauncherJvm` to `Jvm.current()`, and `Jvm.current()` is built from
  `System.getProperty("java.home")` of the process that runs the Tooling API client, which under TestKit is the test JVM.
  `JAVA_HOME` in the nested environment (the harness's scrubbed copy of the test environment) does not choose the daemon's
  JVM.
- Gradle's documentation says the same in prose: "The TestKit does not currently expose fine-grained control over all
  environmental aspects—for example, selecting a JDK for the executed build." The request for a JDK option in TestKit is
  an open issue ([gradle/gradle#12649](https://github.com/gradle/gradle/issues/12649): "This remains a missing feature
  indeed. FYI TestKit is not actively worked on at this time.").
- The repository has no `gradle/gradle-daemon-jvm.properties`, and a sample's build root is the sample's own directory, so
  the daemon JVM criteria of every nested build stay at `LauncherJvm`.

### F2. The test task runs on the toolchain launcher, so the test JVM is the JDK 21 (Source; Gradle v9.7.1, Kotlin docs)

- `JavaBasePlugin` configures every `Test` task, including the ones a convention registers with `tasks.register<Test>`:
  `test.getJavaLauncher().convention(getToolchainTool(project, JavaToolchainService::launcherFor, toolchainOverrideSpec))`,
  where the spec defaults to the `java.toolchain` extension.
- The Kotlin Gradle plugin's `jvmToolchain(21)` sets that toolchain: "Sets the toolchain to be used by any Java compile,
  test, and javadoc tasks." ([Kotlin docs, Gradle configuration](https://kotlinlang.org/docs/gradle-configure-project.html),
  read December 2026). The same page: "The Kotlin compiler always runs on the JDK the Gradle daemon is running on", and the
  toolchain "Sets the `compilerOptions.jvmTarget` to the toolchain's JDK version if the user doesn't set the `jvmTarget`
  option explicitly".
- On the verification machine the outer build, running on JDK 23, finds the JDK 21 in the real Gradle user home's `jdks/`
  (the auto-provisioned source reads that directory when auto-detection is on), launches the test JVM on it, and that JVM's
  `java.home` is `~/.gradle/jdks/eclipse_adoptium-21-amd64-windows.2`.

### F3. Toolchain detection: the current JVM is built in, and the daemon's JVM is the current JVM (Source; Gradle v9.7.1)

- `DefaultJavaInstallationRegistry` always registers these suppliers: environment variables named by
  `org.gradle.java.installations.fromEnv`, `JAVA_HOME`, `org.gradle.java.installations.paths`, the current JVM
  (`CurrentInstallationSupplier`, source name "Current JVM"), and the auto-provisioned JDKs. The operating-system
  locations, SDKMAN, asdf, Jabba, IntelliJ and Maven-toolchains suppliers are added only when
  `org.gradle.java.installations.auto-detect` is true.
- The registry is a build-scoped service (`ToolchainsJvmServices.BuildServices`), so the root build and every included
  build detect on their own, and each includes the current JVM whatever its properties say.
- The auto-provisioned supplier lists `<gradleUserHome>/jdks` when auto-detect or download is on. In a nested build the
  Gradle user home is the TestKit home, which has no `jdks/`, so the JDK 21 in the real home is not visible there, as the
  question assumes. The current-JVM source makes that irrelevant.
- Precedence: "the installation currently running Gradle is preferred over any other"
  ([toolchains.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/platforms/jvm/toolchains.adoc)),
  implemented as the first key of `JvmInstallationMetadataComparator` (`isCurrentJvm`).
- A download needs a configured repository: "it can automatically download one (as long as a toolchain download repository
  has been configured". Neither the sample settings nor the copied `build-logic` settings declare a toolchain resolver, so
  a missing JDK 21 fails the build; it cannot trigger a download, whatever `auto-download` says.

### F4. Where `org.gradle.java.installations.paths` is read, and that it does not reach included builds from a sample's file (Source and Documented; Gradle v9.7.1)

- `ProviderBackedToolchainConfiguration` reads every toolchain setting with `providerFactory.gradleProperty(name)`.
  `gradleProperty` "resolves the property from ... `gradle.properties` files in the Gradle User Home, build root, and
  Gradle installation directories", the command line and environment
  ([build_environment.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/runtime-configuration/build_environment.adoc)).
- The properties are loaded per build. `DefaultGradlePropertiesController.BuildScopedGradleProperties.loadNewState` loads
  from the Gradle home, `loader.loadFrom(buildRootDir)` for that build's own root directory, the Gradle user home, the
  environment, the system properties and the start parameter's project properties. The composite-build documentation
  states the consequence: "`gradle.properties` files defined in the root build are not visible to included builds. Each
  included build must define its own properties or properties must be passed via the CLI."
- Consequently a sample's `org.gradle.java.installations.paths`, `auto-detect` or `auto-download` in its root
  `gradle.properties` is seen by the sample's root build only. Three things do reach the included `build-logic` copy:
  a `gradle.properties` in the TestKit home (the nested build's Gradle user home, loaded by every build), a `-D` argument
  on the runner (`StartParameterConverter` copies toolchain options from the command line's system properties into the
  start parameter's project properties, which every build loads), or the included build's own file.
- Passing these with `-P` is deprecated since Gradle 9 (`DefaultJvmToolchainsConfigurationValidator`: "Specifying '...' as
  a project property on the command line"; advice `-D`).
- `org.gradle.java.home` is different: it is a daemon option, read by the client from the build's root `gradle.properties`
  (`LayoutToPropertiesConverter.configureFromBuildDir` accepts the keys of `DaemonBuildOptions`, and
  `DaemonBuildOptions.JavaHomeOption` applies it) and it applies to the whole invocation. It is honoured under TestKit.

### F5. What a test can observe (Source; Gradle v9.7.1, Kotlin docs)

- **The `javaToolchains` report.** `ToolchainReportRenderer` prints `Location`, `Language Version`, `Vendor`,
  CPU type, `Is JDK` and `Detected by` per installation. The registry collects installations with
  `suppliers.parallelStream()` and keeps the first of several with the same location
  (`.filter(distinctByKey(InstallationLocation::getLocation))`), so the source named for a JDK that two sources find (for
  example the current JVM and `JAVA_HOME` on CI) is not stable. The report's layout is also console formatting.
- **The class-file major version (65 for Java 21).** The Kotlin Gradle plugin derives `jvmTarget` from the toolchain and
  the Kotlin compiler runs on the daemon's JDK, so 65 shows the target level and not which JDK ran the compile. It is a
  useful second assertion (the harness already ports `JarClasses.majors`), not the proof.
- **A task the sample defines.** `JavaToolchainService.launcherFor(spec)` yields a `JavaLauncher` whose `metadata`
  (`JavaInstallationMetadata`) has `getLanguageVersion()`, `getInstallationPath()`, `getJavaRuntimeVersion()`,
  `getVendor()` and, since 8.0 (incubating), `isCurrentJvm()` ("Returns true if this installation corresponds to the build
  JVM."). Printing them from the sample's own task is independent of Gradle's report layout. `isCurrentJvm` printing
  `true` also demonstrates F1 to F3 directly: the toolchain the sample resolved is the JVM the nested daemon runs on.
- Gradle fails a build whose toolchain request nothing satisfies, so a green `compileKotlin` already shows that some JDK 21
  was found; the printed metadata shows which.

## 4. How comparable projects do it

- **Kotlin Gradle plugin integration tests** (JetBrains/kotlin v2.5.0,
  [`libraries/tools/kotlin-gradle-plugin-integration-tests`](https://github.com/JetBrains/kotlin/tree/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests)).
  They do not use TestKit's `GradleRunner`, but they face the same problem and show both mechanisms.
  - `testDsl.kt`, `jdkToolchainConfiguration(gradleVersion)`: the arguments `-Dorg.gradle.java.installations.auto-download=false`,
    `-Dorg.gradle.java.installations.auto-detect=false` and `-Dorg.gradle.java.installations.paths=<jdk homes>`, with `-P`
    for Gradle before 9 and `-D` from 9 (`val paramType = if (gradleVersion < GradleVersion.version(TestVersions.Gradle.G_9_0)) "-P" else "-D"`).
    Command-line system properties, the form that reaches included builds and avoids the Gradle 9 deprecation.
  - `build.gradle.kts` of the module: the test task's `javaLauncher` is the JDK 17 toolchain launcher, the outer build
    resolves each JDK it needs (`getToolchainJdkHomeFor(JdkMajorVersion.JDK_21_0)` and the others) and passes
    `systemProperty("jdk21Home", ...)` and its siblings in `doFirst` "to avoid triggering auto-download on project
    configuration phase". This is the "outer build passes a path" design, which they need because their nested builds ask
    for four JDKs that differ from the test JVM.
  - `testDsl.kt`, `setupNonDefaultJdk`: a test that needs the build itself on another JVM prepends
    `org.gradle.java.home=${pathToJdk.absolutePath.normalizePath()}` to the project's `gradle.properties`.
- **Dokka v2.3.0, detekt v2.0.0-alpha.7, vanniktech gradle-maven-publish-plugin 0.37.0.** A code search of each
  repository's default branch for `org.gradle.java` and `java.installations` found no hit, so their nested builds run on
  the test JVM and find their toolchains, if any, by the current-JVM source. This is absence of evidence in a search, not a
  read of every file.
- **This organization.** KotlinBottools' `SampleProject` (84ed6ea) writes `gradle.properties` with the configuration cache,
  file-system watching off, the in-process Kotlin compiler and the capped daemon heap, and gets its JDK from the foojay
  resolver in the generated settings. It carries no JDK property. Those samples have a single build. The prior research
  ([`plugin-testing-harness.md`](../../research/plugin-testing-harness.md), F8 and claims 13 and 20) established that TestKit
  offers no JDK selection and that a property can name a JDK; this report adds which JVM the daemon runs on and where the
  property is read.

## 5. Pitfalls and regrets

1. **A path in a `.properties` value is an escape sequence source.** Gradle reads these files as Java properties, so on
   Windows `C:\Users\...` loses its backslashes silently, and a `\u` not followed by four hex digits throws
   `IllegalArgumentException`. Write `File.invariantSeparatorsPath` (forward slashes), as the Kotlin plugin's tests do with
   `normalizePath()`, or write the file with `Properties.store`. A comma in a path splits the
   `installations.paths` list.
2. **Assuming a sample's `gradle.properties` governs the whole nested build.** It does not reach included builds (F4). A
   JDK property that makes the sample's root build pass can leave the included `build-logic` copy on its defaults.
3. **Running the nested-build tasks on a JVM that is not 21.** Run from an IDE on JDK 23, the nested daemon is a JDK 23, no
   JDK 21 is found in the TestKit home, and the build fails with Gradle's "no matching toolchains" message. Under Gradle the
   test launcher is always the toolchain (F2), so this is an IDE-run failure that reads clearly.
4. **A later test that must run Gradle on another JVM (for example a JDK 17 to prove the Java floor at run time).** TestKit
   offers no setting for that. It takes `org.gradle.java.home` in the sample's file (honoured, F4), and a toolchain source
   for the JDK 21 that the conventions still request, written where included builds see it (the TestKit home's
   `gradle.properties` or a `-D` argument). The Kotlin plugin's tests do this with a path the outer build passes. The
   framework's Java-floor claim is currently checked from published metadata, so this is not needed now.
5. **Asserting on `Detected by`.** Unstable when more than one source finds the same JDK (F5).
6. **Treating class-file major 65 as proof of the toolchain.** It shows the target (F5).
7. **Triggering toolchain resolution at configuration time in the outer build to hand a path to a test task.** The Kotlin
   plugin's build queries inside `doFirst` for that reason; with the recommendation below the outer build passes nothing.
8. **Using `-P` for toolchain properties.** Deprecated on Gradle 9 (F4).

## 6. Recommendation for this repo

**Mechanism.** Rely on option (a), and make the reliance something a test checks.

**What the harness writes into each sample's generated `gradle.properties`.** Nothing about the JDK. The file stays as
the ported one: `org.gradle.configuration-cache=true`, file-system watching off, the in-process Kotlin compiler and the
capped daemon heap. The harness reads no system property for a JDK, and `configureNestedBuildTests` in `build-logic` adds
none.

**What the outer build passes.** Nothing. The nested-build test tasks already run on the JDK 21 launcher the Kotlin
convention sets. The harness stays free of expected values (no "21" in it).

**Why not (b), (c), (d).**

- (b) in the sample's file would be redundant with the current-JVM source for the root build and absent for the included
  copy (F4). Its only use is a nested daemon on a JVM other than the test JVM, which nothing in this module's tests needs.
- (c) restates the daemon's own JVM.
- (d) adds a Portal dependency to the sample's settings for a download that auto-download is configured not to make.

**Settings of a sample's build.** None for toolchains: no resolver, no repository beyond Maven Central. The copied
`build-logic`'s settings keep the Portal for `kotlin-dsl` and add no resolver either.

**The smoke test.** The sample's `build.gradle.kts` (text written by the test, so the literals live in the test) registers
a task, for example `printToolchain`, that prints one line per fact from
`javaToolchains.launcherFor { languageVersion = JavaLanguageVersion.of(21) }`: `metadata.languageVersion.asInt()`,
`metadata.isCurrentJvm` and `metadata.installationPath.asFile`. Each value is read from the launcher provider into a
`Provider` field (for example `launcher.map { it.metadata.languageVersion.asInt() }`) and `get()` is called in `doLast`, which
keeps the task safe under the configuration cache. The test asserts:

1. the task's outcome is success, and the build's own compile task succeeded;
2. the printed language version is `21` (a literal in the test);
3. the printed `isCurrentJvm` is `true`;
4. the printed installation path, as a canonical `File`, equals `File(System.getProperty("java.home")).canonicalFile`,
   because the nested daemon runs on the test JVM (compare canonical files, not strings: Windows paths differ in case and
   separators);
5. optionally, the class files of the compiled sample have major version 65 (`JarClasses.majors`), labelled as a check of
   the target.

It does not assert on the `javaToolchains` report. For the included `build-logic` copy the observable is that the sample
configures and that the precompiled convention plugins load; it has no output of its own to print, and the same current-JVM
source serves it (F3).

**CI.** Before the Gradle step: `actions/setup-java` with `distribution: temurin` and `java-version: 21`. It runs
`core.exportVariable('JAVA_HOME', toolPath)`, so `JAVA_HOME` names the JDK 21 and the build's `./gradlew` runs on it. The
outer build then finds a JDK 21 through its `JAVA_HOME` and current-JVM sources without auto-detection of the runner's
other JDKs, and its test tasks launch on it. The setup needs no extra Gradle property and no JDK in the TestKit home, which
is empty on every run. A runner without that step has JDK 17 as `JAVA_HOME` and the JDK 21 behind `JAVA_HOME_21_X64`, which
Gradle ignores unless `org.gradle.java.installations.fromEnv=JAVA_HOME_21_X64` is set; operating-system detection might
find it, but this report did not establish that for the Windows and macOS images.

**Consideration (stricter nested builds).** To make a missing JDK 21 fail the same way everywhere and to hide whatever JDKs
the machine has, the harness could write `org.gradle.java.installations.auto-detect=false` and
`org.gradle.java.installations.auto-download=false` into the TestKit home's `gradle.properties` (reaches included builds)
once, when it creates the home. This costs a file shared by every nested-build task and buys deterministic failure on a
machine with other JDKs. Recommendation: do not add it now; the current-JVM source already ranks first, and a download is
impossible without a resolver. Add it if a nested build is ever seen to pick another JDK 21.

## 7. Load-bearing claims

1. **TestKit's launcher never selects a Java home, and the docs say JDK selection is not exposed.** "The TestKit does not
   currently expose fine-grained control over all environmental aspects—for example, selecting a JDK for the executed
   build."
   [test_kit.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/plugin-development/test_kit.adoc),
   v9.7.1. The code block that builds the launcher reads `launcher.withArguments(...)`, `launcher.setJvmArguments(...)`,
   `launcher.setEnvironmentVariables(parameters.getEnvironment());` and `launcher.withInjectedClassPath(...)`, with no
   Java-home call, in
   [`runner/internal`](https://github.com/gradle/gradle/tree/v9.7.1/platforms/extensibility/test-kit/src/main/java/org/gradle/testkit/runner/internal)
   (the class with `run(GradleExecutionParameters)`), v9.7.1.
2. **The default daemon JVM criteria are the launcher JVM.** `private DaemonJvmCriteria requestedJvmCriteria = new DaemonJvmCriteria.LauncherJvm();`
   [DaemonParameters.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/client-services/src/main/java/org/gradle/launcher/daemon/configuration/DaemonParameters.java),
   v9.7.1. The criteria change only here:
   `File javaHome = operationParameters.getJavaHome(); if (javaHome != null) { daemonParams.setRequestedJvmCriteria(new DaemonJvmCriteria.JavaHome(DaemonJvmCriteria.JavaHome.Source.TOOLING_API_CLIENT, javaHome)); }`
   and `daemonParams.setRequestedJvmCriteriaFromMap(properties.getDaemonJvmProperties());`
   [ProviderConnection.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/launcher/src/main/java/org/gradle/tooling/internal/provider/ProviderConnection.java),
   v9.7.1, plus the `JavaHomeOption` of `org.gradle.java.home` in
   [DaemonBuildOptions.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/launcher/src/main/java/org/gradle/launcher/daemon/configuration/DaemonBuildOptions.java).
3. **`LauncherJvm` starts the daemon on `Jvm.current()`, which is the client process's `java.home`.**
   `} else if (criteria instanceof DaemonJvmCriteria.LauncherJvm) { JavaInfo resolvedJvm = Jvm.current();`
   [DefaultDaemonStarter.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/client-services/src/main/java/org/gradle/launcher/daemon/client/DefaultDaemonStarter.java),
   v9.7.1; `this(os, FileUtils.canonicalize(new File(System.getProperty("java.home"))), System.getProperty("java.version"), ...`
   [Jvm.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/base-services/src/main/java/org/gradle/internal/jvm/Jvm.java),
   v9.7.1.
4. **Every `Test` task gets the toolchain launcher as its convention.**
   `test.getJavaLauncher().convention(getToolchainTool(project, JavaToolchainService::launcherFor, toolchainOverrideSpec));`
   [JavaBasePlugin.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/plugins-java-base/src/main/java/org/gradle/api/plugins/JavaBasePlugin.java),
   v9.7.1. And the Kotlin plugin's toolchain feeds it: "Sets the toolchain to be used by any Java compile, test, and
   javadoc tasks." [Kotlin docs](https://kotlinlang.org/docs/gradle-configure-project.html), read December 2026 (Kotlin
   plugin 2.5.0 is this repository's version; the page is unversioned).
5. **The current JVM is a built-in toolchain source in every build; the OS-level sources need auto-detect.**
   `allSuppliers.add(new CurrentInstallationSupplier());` in `builtInSuppliers`, and
   `if (toolchainConfiguration.isAutoDetectEnabled()) { allSuppliers.addAll(optionalSuppliers); }`
   [DefaultJavaInstallationRegistry.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/jvm-services/src/main/java/org/gradle/internal/jvm/inspection/DefaultJavaInstallationRegistry.java),
   v9.7.1; `registration.add(JavaInstallationRegistry.class, DefaultJavaInstallationRegistry.class);` inside
   `BuildServices`, registered by `registerBuildServices`, in
   [ToolchainsJvmServices.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/toolchains-jvm/src/main/java/org/gradle/jvm/internal/services/ToolchainsJvmServices.java),
   v9.7.1.
6. **The current JVM outranks every other installation.** "the installation currently running Gradle is preferred over any
   other"
   [toolchains.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/platforms/jvm/toolchains.adoc),
   v9.7.1; `.comparing(this::isCurrentJvm)` as the first key in
   [JvmInstallationMetadataComparator.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/jvm-services/src/main/java/org/gradle/internal/jvm/inspection/JvmInstallationMetadataComparator.java),
   v9.7.1.
7. **The Gradle user home's `jdks/` is where provisioned JDKs live and what the auto-provisioned source lists.**
   "Gradle installs the downloaded JDKs in the Gradle User Home." and "remove the relevant toolchain located in the `/jdks`
   directory within the Gradle User Home" (toolchains.adoc, v9.7.1);
   `if (configuration.isAutoDetectEnabled() || configuration.isDownloadEnabled()) { return cacheDirProvider.listJavaHomes()`
   [AutoInstalledInstallationSupplier.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/jvm-services/src/main/java/org/gradle/jvm/toolchain/internal/AutoInstalledInstallationSupplier.java),
   v9.7.1.
8. **A download needs a configured repository.** "it can automatically download one (as long as a toolchain download
   repository has been configured" (toolchains.adoc, v9.7.1).
9. **The toolchain settings are read with `gradleProperty`.** `return providerFactory.gradleProperty(propertyName);` in
   [ProviderBackedToolchainConfiguration.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/toolchains-jvm/src/main/java/org/gradle/jvm/internal/services/ProviderBackedToolchainConfiguration.java),
   v9.7.1; the provider "resolves the property from the build-level sources listed above: command-line `-P` arguments,
   `org.gradle.project.*` system properties, `ORG_GRADLE_PROJECT_*` environment variables, and `gradle.properties` files in
   the Gradle User Home, build root, and Gradle installation directories."
   [build_environment.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/reference/runtime-configuration/build_environment.adoc),
   v9.7.1.
10. **Properties are loaded per build, and a root build's file is not visible to included builds.**
    `Map<String, String> fromBuildRoot = loader.loadFrom(buildRootDir);`, `Map<String, String> fromGradleUserHome = loader.loadFromGradleUserHome();`
    and `Map<String, String> fromStartParamProjectProperties = loader.loadFromStartParameterProjectProperties();` in
    [DefaultGradlePropertiesController.java](https://github.com/gradle/gradle/blob/v9.7.1/subprojects/core/src/main/java/org/gradle/api/internal/properties/DefaultGradlePropertiesController.java),
    v9.7.1; "`gradle.properties` files defined in the root build are not visible to included builds. Each included build
    must define its own properties or properties must be passed via the CLI."
    [composite_builds.adoc](https://github.com/gradle/gradle/blob/v9.7.1/platforms/documentation/docs/src/docs/userguide/structuring-builds/composite_builds.adoc),
    v9.7.1.
11. **Command-line `-D` toolchain properties become start-parameter project properties, which every build loads.**
    `toolchainOptionsConverter.convert(parsedCommandLine, properties.getRequestedSystemProperties(), environmentVariables, startParameter);`
    [StartParameterConverter.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/launcher/src/main/java/org/gradle/launcher/cli/converter/StartParameterConverter.java),
    and `settings.getProjectProperties().putIfAbsent(property, value);` in
    [ToolchainBuildOptions.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/launcher/src/main/java/org/gradle/launcher/daemon/toolchain/ToolchainBuildOptions.java),
    v9.7.1. `-P` form deprecated: "Specifying '" + propertyName + "' as a project property on the command line" with
    advice "Instead, specify it as a Gradle property: '-D...'" in
    [DefaultJvmToolchainsConfigurationValidator.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/toolchains-jvm/src/main/java/org/gradle/jvm/internal/services/DefaultJvmToolchainsConfigurationValidator.java),
    v9.7.1.
12. **`org.gradle.java.home` is read from the build root's `gradle.properties` for the daemon.**
    `maybeConfigureFrom(new File(layout.getRootDirectory(), Project.GRADLE_PROPERTIES), result);` and
    `allBuildOptions.addAll(new DaemonBuildOptions().getAllOptions());` in
    [LayoutToPropertiesConverter.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-runtime/launcher/src/main/java/org/gradle/launcher/cli/converter/LayoutToPropertiesConverter.java),
    v9.7.1; `public static final String GRADLE_PROPERTY = "org.gradle.java.home";` in `DaemonBuildOptions.JavaHomeOption`
    (claim 2's file).
13. **The report's source name is unstable when several sources find the same JDK.** `return suppliers.parallelStream()`
    ... `.filter(distinctByKey(InstallationLocation::getLocation))` in `DefaultJavaInstallationRegistry` (claim 5's file),
    and `printAttribute(DETECTED_TOOLCHAIN_INDENT, "Detected by", toolchain.location.getSource());` in
    [ToolchainReportRenderer.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/core-configuration/base-diagnostics/src/main/java/org/gradle/api/tasks/diagnostics/internal/ToolchainReportRenderer.java),
    v9.7.1.
14. **The launcher's metadata exposes language version, installation path and whether it is the build JVM.**
    "Returns true if this installation corresponds to the build JVM." (`isCurrentJvm`, `@since 8.0`, `@Incubating`) and
    "The path to installation this tool belongs to." in
    [JavaInstallationMetadata.java](https://github.com/gradle/gradle/blob/v9.7.1/platforms/jvm/toolchains-jvm-shared/src/main/java/org/gradle/jvm/toolchain/JavaInstallationMetadata.java),
    v9.7.1.
15. **The Kotlin compiler runs on the daemon's JDK and the toolchain sets the target.** "The Kotlin compiler always runs on
    the JDK the Gradle daemon is running on." and "Sets the `compilerOptions.jvmTarget` to the toolchain's JDK version if
    the user doesn't set the `jvmTarget` option explicitly."
    [Kotlin docs](https://kotlinlang.org/docs/gradle-configure-project.html), read December 2026.
16. **The Kotlin plugin's integration tests pass toolchain properties as `-D` arguments and write `org.gradle.java.home`
    into the project's file.** `"${paramType}org.gradle.java.installations.auto-detect=false",`,
    `"${paramType}org.gradle.java.installations.paths=$jdkLocations",` and
    `val paramType = if (gradleVersion < GradleVersion.version(TestVersions.Gradle.G_9_0)) "-P" else "-D"` in
    [testDsl.kt](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests/src/test/kotlin/org/jetbrains/kotlin/gradle/testbase/testDsl.kt),
    Kotlin v2.5.0; `|org.gradle.java.home=${pathToJdk.absolutePath.normalizePath()}` in the same file's `setupNonDefaultJdk`;
    `systemProperty("jdk21Home", jdk21Provider.get())` in the module's
    [build.gradle.kts](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests/build.gradle.kts),
    v2.5.0.
17. **Java properties files drop and mis-parse backslashes.** "The method does not treat a backslash character, `\`, before
    a non-valid escape character as an error; the backslash is silently dropped." and `load` throws
    `IllegalArgumentException` "if a malformed Unicode escape appears in the input."
    [`java.util.Properties`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Properties.html),
    Java 21. That Gradle reads the client-side file with `Properties.load` is in `LayoutToPropertiesConverter.readProperties`
    (`properties.load(inputStream)`, claim 12's file); the build-side loader was not read (Gaps).
18. **GitHub-hosted runners: default JDK 17, JDK 21 behind `JAVA_HOME_21_X64`; `setup-java` exports `JAVA_HOME`.**
    `| 17.0.21+2 (default) | JAVA_HOME_17_X64     |` and `| 21.0.13+2           | JAVA_HOME_21_X64     |`
    [Ubuntu2404-Readme.md](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md), image
    version 20261129.29.1; `core.exportVariable('JAVA_HOME', toolPath);` in `setJavaDefault` of
    [base-installer.ts](https://github.com/actions/setup-java/blob/v5.0.0/src/distributions/base-installer.ts),
    actions/setup-java v5.0.0.
19. **Gradle reads a JDK from an environment variable only when told to.** "If your setup already provides environment
    variables pointing to installed JVMs, you can also let Gradle know about which environment variables to take into
    account." with `org.gradle.java.installations.fromEnv=JDK8,JRE17` (toolchains.adoc, v9.7.1), and
    "Default is empty, meaning Gradle will not use any environment variables to find JDK installations."
    (build_environment.adoc, v9.7.1).

## 8. Gaps

- **Nothing was run.** Every behaviour above is from source and documentation. The first run of the smoke test is the
  observation: that the printed language version is 21, `isCurrentJvm` is `true` and the path equals the test JVM's
  `java.home` on the verification machine.
- **The sample task's configuration-cache safety is not verified.** Reading `launcherFor(...)` values through `Provider`
  fields and calling `get()` in `doLast` is the usual pattern, but the nested run has the configuration cache on, so a
  problem would show in that first run (`problems were found`). If it does, compute the three strings into `Property<String>`
  task inputs.
- **The build-side `gradle.properties` loader was not read.** That a Windows path with backslashes breaks follows from
  `Properties.load` semantics and from the client-side loader; the loader behind `DefaultGradlePropertiesController`
  (`loader.loadFrom(buildRootDir)`) was not opened. The recommendation avoids the issue (it writes no path).
- **Included-build isolation of the toolchain properties is derived, not run.** It follows from the per-build loading in
  `DefaultGradlePropertiesController` and the composite-build documentation; no test of an included build reading a root
  `org.gradle.java.installations.paths` was executed. The recommendation does not depend on that property.
- **Operating-system detection on a runner without `setup-java`** (Windows and macOS images, and whether the Linux image's
  `/usr/lib/jvm` JDK 21 is found) was not established; the CI recommendation avoids it. Only the Ubuntu 24.04 image's
  list was read.
- **Dokka, detekt and vanniktech** were checked only by code search of each default branch, which returned nothing for
  `org.gradle.java` or `java.installations`; no file of theirs was read for another JDK mechanism.
- **The Kotlin documentation page is not versioned**; it was read in December 2026 and describes the current plugin. The
  Gradle source above is pinned to v9.7.1.
- **The included `build-logic` copy has no output to observe** the toolchain it used beyond a successful configuration; the
  class-file major of its compiled output was not examined (the `kotlin-dsl` plugin's own default target and the
  copy's `jvmToolchain(21)` interact in a way this report did not read).
- **Gradle 10 is not covered.** The deprecation of `-P` toolchain properties and the incubating `isCurrentJvm` are the
  only forward-looking facts found; nothing was found about TestKit gaining a JDK setting.
