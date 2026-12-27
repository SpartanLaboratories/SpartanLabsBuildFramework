# Plan: the JVM library plugin says why it fails under isolated projects

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#37][i37], "With isolated projects, the JVM library plugin
  fails in a root project with any project below it": its interim half. The limit itself waits for [#19][i19].
- **Architecture:** [the roadmap's units][roadmap], unit `first-fixes`. The code it corrects was built by the plan of
  [#7][i7] ([`../plan.md`](../plan.md)), so this folder sits inside that issue's.
- **Branch:** `fix/issue-37-isolated-projects-root-library`, cut from `main` at `f72c54b`.
- **What this plans:** the failure the plugin gives where the limit applies, the statement of the limit, and the tests.
- **Status:** planning only. **Target version:** `1.0.1`.

## 1. Requirements

1. With Gradle's isolated projects, applying the plugin to a project that has projects below it, the root project or
   any other, fails with a message that names the project, says why, and gives both ways out: the library in a module of
   its own with no project below it, or isolated projects off. Gradle's failure stays as its cause.
2. Every build that passes today still passes, one where Gradle is told to ignore the violations among them.
3. Any other failure to apply the validator is thrown on as it is.
4. The README states the limit, and [`../consequences.md`](../consequences.md) records it as a known gap.

## 2. Root cause

`BuildJvmLibraryPlugin.apply`
(`build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/BuildJvmLibraryPlugin.kt:51`) applies the
binary-compatibility validator with the other plugins (`:109-114`) and passes its failure through. The validator 0.18.2
configures, as it is applied, its own project and every project below it (`BinaryCompatibilityValidatorPlugin.apply`),
and creates the configuration `bcv-rt-jvm-cp` in each. With isolated projects that is one project reaching into
another, which Gradle 9.7.1 refuses at once: `Project ':' cannot access 'Project.configurations' functionality on
subprojects via 'allprojects'`. The message says neither that the project below is the reason nor what to do.

Reproduced on Gradle 9.7.1 with the released `1.0.0` plugin, whose `build-jvm-library` and `build-base` sources `main`
still has:

- A root library with a plain project below it passes `help` without isolated projects and fails with them, and so does
  `:core` with a plain `:core:extra`.
- `apiValidation { ignoredProjects }` does not help: the validator has reached the project before the script sets it.
- The configuration cache's warn mode and the diagnostics mode of isolated projects fail too. With
  `org.gradle.unsafe.isolated-projects.dangerously-ignore-problems=true`, `help`, `apiDump` and `check` pass.

## 3. Fix

The sources are in `build-jvm-library/src/main/kotlin/com/spartanlabs/build/jvm/`.

### `ValidatorFailure.kt`, new

```kotlin
internal fun explainValidatorFailure(
    failure: Throwable,
    project: String,
    isolatedProjects: Boolean,
    hasChildProjects: Boolean,
): Throwable
```

It gives what to throw when applying the validator has failed, and throws nothing itself. Where `isolatedProjects` and
`hasChildProjects` are true and `failure` or one of its causes is Gradle's `InvalidUserCodeException`, the type of a
violation of isolated projects, it gives a `GradleScriptException` with `failure` as its cause and this message, on one
line, `<project>` being the project's display name:

```text
build-jvm-library cannot be applied to <project> with Gradle's isolated projects while it has projects below it: the
binary-compatibility validator it applies configures each of them. Move the library into a module of its own with no
project below it, or turn isolated projects off.
```

Otherwise it gives `failure` itself. The type is `GradleScriptException`, which Gradle marks contextual: an
`InvalidUserDataException` that wraps the validator's failure is left out of what Gradle prints.

### `BuildJvmLibraryPlugin.kt`

- The class takes `BuildFeatures` by injection, as `BuildPublishingPlugin` does:
  `internal class BuildJvmLibraryPlugin @Inject constructor(private val features: BuildFeatures) : Plugin<Project>`.
- The validator leaves `APPLIED_PLUGINS`, whose KDoc follows, becomes the constant `API_VALIDATOR` and is applied right
  after them, so the order stays:

  ```kotlin
  private fun Project.applyValidator() {
      runCatching { pluginManager.apply(API_VALIDATOR) }.getOrElse { failure ->
          val isolated = features.isolatedProjects.active.get()
          throw explainValidatorFailure(failure, displayName, isolated, childProjects.isNotEmpty())
      }
  }
  ```

  A build that passes reads neither the feature nor the child projects.
- The class's KDoc says that with isolated projects the plugin cannot be applied to a project that has projects below
  it, what it throws there, and that where Gradle defers the violations or is told to ignore them it adds nothing. It
  gains `@param features`. No log event: the failure is the report.

Trial builds with a stand-in plugin class in a build script, not with the plugin itself, show the message and leave a
build that ignores the violations passing; reading the feature and `childProjects` at apply time records no violation.

### Documents and the version

- `README.md`, the bullet "Two limits, both of the validator" of "The JVM library plugin" (`:290-300`): that a library
  in the root project with a plain project below it works holds only without isolated projects. After "leaves the lower
  project out of the check" (`:293`) it adds: "Both hold without Gradle's isolated projects only: with them the plugin
  fails in any project that has a project below it, whatever that one applies, and `ignoredProjects` does not help. Move
  the library into a module of its own with no project below it, or turn isolated projects off."
- `CHANGELOG.md`, `## [1.0.1]`, under `### Fixed`: "With Gradle's isolated projects, the JVM library plugin, which
  fails in a project that has projects below it, now says why and what to do: move the library into a module of its own,
  or turn isolated projects off (#37)."
- No version line moves: `gradle.properties` names `1.0.1`, which is not published. The API dump stays empty.
- Once built, [`../consequences.md`](../consequences.md) takes, each naming this fix: the limit as a known gap; that its
  plan's statement ([section 2](../plan.md#2-current-state)) on a library in the root project with a plain project below
  it holds only without isolated projects; and, as a follow-up, that [#19][i19] removes the message and its tests with
  the validator.

## 4. Regression test

- **Set and package:** integration, `com.spartanlabs.testing.integration.build.jvm`, in `build-jvm-library`.
- **Path:**
  `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/integration/build/jvm/BuildFeaturesIntegrationTest.kt`,
  whose KDoc takes in the limit.
- **Test:** `with isolated projects, a root library with a project below it is told what to do`. The sample is
  `SampleProject.multiProject(PluginSource.Injected, "sample", LibrarySamples.script(), mapOf("plain" to ""))`:

  ```kotlin
  val output = build.buildAndFail("help", ISOLATED).output
  assertTrue("> $message" in output, output) // fails today
  assertTrue("Project ':' cannot access 'Project.configurations' functionality on subprojects" in output, output)
  build.build("help")
  build.build("help", ISOLATED, IGNORE)
  ```

  `message` is the message of section 3 for `root project 'sample'`, `ISOLATED` is
  `-Dorg.gradle.unsafe.isolated-projects=true` and `IGNORE` is
  `-Dorg.gradle.unsafe.isolated-projects.dangerously-ignore-problems=true`. Today the output holds Gradle's message
  alone.
- **A second test,** for a library below the root: `:core` with the plugin and a plain `:core:extra`, the settings from
  `SampleProject.settings(PluginSource.Injected, "sample", listOf("core", "core:extra"))`. The output holds the message
  for `project ':core'`.
- **A new class, `ValidatorFailureDeterministicTest`,** in the deterministic set, in
  `build-jvm-library/src/test/kotlin/com/spartanlabs/testing/deterministic/build/jvm/`: a violation gets the message and
  keeps the failure as its cause; the failure comes back as it is (`assertSame`) with isolated projects off, with no
  child project, and with an `InvalidUserDataException` as its cause, which is what two library projects below one
  another give.
- **Run:**
  - `./gradlew :build-jvm-library:check`
  - `./gradlew :build-jvm-library:integrationTest --tests "*BuildFeaturesIntegrationTest"`

## 5. Risks and edge cases

- **The message rests on Gradle refusing the access as the plugin is applied,** as 9.7.1 does. Where Gradle defers the
  violations, in its diagnostics mode and on 8.14.9, which is older than the framework is tested on, the build ends as
  today, with Gradle's list of them; on 8.14.9 the warn mode still passes. A later Gradle that defers them, or throws
  another type, brings back today's message, and the integration tests then fail.
- **A script that applies the validator itself, ahead of this plugin,** fails as the validator is applied, with Gradle's
  message alone.
- **The limit stays.** Only the message changes until [#19][i19] takes the validator away.

## 6. Version control

- **Branch:** `fix/issue-37-isolated-projects-root-library`, base `main`.
- **One `fix:` change, scoped `build-jvm-library`:** the two sources, the two test classes, `README.md`, `CHANGELOG.md`
  and this plan. Maven Central does not serve `1.0.1` yet, so the change rides it.
- **The issue stays open:** the pull request refers to it (`Refs #37`) and does not close it, since [#19][i19] ends the
  limit.

[i7]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/7
[i19]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/19
[i37]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/37
[roadmap]: ../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order
