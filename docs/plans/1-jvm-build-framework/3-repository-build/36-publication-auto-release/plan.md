# Plan: no Gradle property makes an upload of the framework's modules a release

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#36][i36], "The framework's own publication can release on
  upload through a Gradle property".
- **Architecture:** none. The fix corrects the publication convention of the repository's own build, code that the plan
  of [#3][i3] built ([`../plan.md`](../plan.md)), so this folder sits inside that issue's. It is no unit of a design.
- **Branch:** `fix/issue-36-publication-auto-release`, cut from `main` at `9f10857`. This plan document is committed
  with the work it describes.
- **What this plans:** both arguments of `publishToMavenCentral` in the convention `buildframework.publication`, and a
  component test that holds them.
- **Status:** planning only. **Target version:** none moves: both version lines are at `1.0.0-SNAPSHOT` and nothing of
  them is released.

The fix lands before the first release ([#14][i14]), since a release cannot be undone.

## 1. Requirements

For every module that applies `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`,
`build-publishing` and `markers-core`):

1. `publishToMavenCentral` uploads and releases nothing, whatever Gradle property is set.
2. `publishAndReleaseToMavenCentral` still releases, and waits until Central has validated the upload, whatever Gradle
   property is set.

## 2. Root cause

`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:34` calls `publishToMavenCentral()` with no
arguments, so the Maven publish plugin, at 0.37.0, takes both from Gradle properties
([`MavenPublishBaseExtension.kt:105-109`][plugin-call], [`Properties.kt:29-43`][plugin-properties]):

- `automaticRelease` from `mavenCentralAutomaticPublishing`, else `SONATYPE_AUTOMATIC_RELEASE`, else `false`;
- `validateDeployment` from `mavenCentralDeploymentValidation`, else `SONATYPE_DEPLOYMENT_VALIDATION`, else
  `VALIDATED`.

With `automaticRelease` true, every upload task to Maven Central depends on `enableAutomaticMavenCentralPublishing`
([`MavenPublishBaseExtension.kt:147-154`][plugin-release]), which turns the build's upload into a release. The call has
stood since the convention's first form ([#3][i3], `53567da`). A library's publication has had both arguments since
[#8][i8] (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:55`).

## 3. Fix

**`build-logic/src/main/kotlin/buildframework.publication.gradle.kts`** takes the import
`com.vanniktech.maven.publish.DeploymentValidation`, and in `mavenPublishing { }` the call becomes:

```kotlin
// Both arguments are given, so that no Gradle property of the Maven publish plugin chooses them.
publishToMavenCentral(automaticRelease = false, validateDeployment = DeploymentValidation.VALIDATED)
```

`VALIDATED` is the plugin's own default and what `build-publishing` gives a library: `NONE` would let a release pass
before Central has checked anything, and `PUBLISHED` would also wait for Central's publishing, which follows by itself
once the upload is valid. The file's header comment gains a sentence: an upload releases nothing, and
`publishAndReleaseToMavenCentral` releases. The call adds no failure path and no log event.

**The test** of [section 4](#4-regression-test), with one sentence in its class's KDoc.

**Documentation:**

- `CHANGELOG.md`, under `## [Unreleased]`, `### Fixed`: an upload of the repository's own modules no longer releases
  them when `mavenCentralAutomaticPublishing` or `SONATYPE_AUTOMATIC_RELEASE` is `true` (#36).
  `markers-core/CHANGELOG.md` takes no entry: the module's published files stay as they are.
- `CONTRIBUTING.md`, the row of `buildframework.publication`: an upload to Maven Central releases nothing, whatever
  Gradle property is set (#36).
- No README change: the project's external shape is as it was.

**Records**, under `docs/plans/1-jvm-build-framework/`, once the change is built, each with a link to this folder's
`final-implementation.md`:

| Record | Place | What it takes |
|---|---|---|
| `3-repository-build/consequences.md` | section 3, Adoption | a note that the convention gives both arguments, where that issue's `plan.md` and `final-implementation.md` have the call without them |
| `8-publishing-plugin/consequences.md` | section 7, the row on the framework's own publication | a **Closed** mark |
| `11-markers/consequences.md` | the follow-up row on the POMs' address and the release on upload | a **Closed** mark for the upload |

The other places that name #36 as open give the position when their units landed, and stay as they are.

## 4. Regression test

- **Set and package:** component, in `build-logic`, `com.spartanlabs.testing.component.buildlogic`.
- **Path:**
  `build-logic/src/test/kotlin/com/spartanlabs/testing/component/buildlogic/PublicationConventionComponentTest.kt`.
- **Test:** `release - no Gradle property makes an upload release, and a release waits for Central's validation`. It
  writes `mavenCentralAutomaticPublishing=true` and `mavenCentralDeploymentValidation=NONE` to the `gradle.properties`
  of the test's Gradle user home before the project is made, applies the convention to a version-catalog module, and
  asserts the following, where `dependencyNames` is a private helper that names a task's dependencies:

  ```kotlin
  val release = "enableAutomaticMavenCentralPublishing"
  assertFalse(release in project.dependencyNames("publishMavenPublicationToMavenCentralRepository"))
  assertTrue(release in project.dependencyNames("publishAndReleaseToMavenCentral"))
  // Read by its name: the task's type, which declares the property, is internal to the Maven publish plugin.
  val validation = project.tasks.getByName(release).property("validateDeployment") as Provider<*>
  assertEquals(DeploymentValidation.VALIDATED, validation.get())
  ```

- **Test first:** before the fix the first assertion fails, because the upload depends on the release's task, and so
  would the last, at `NONE`. After the fix all three hold.
- **One kind of module is enough:** the call is one line of the convention, which every kind of module takes.
- **Run:** `./gradlew :build-logic:componentTest --tests "*PublicationConventionComponentTest"` for the failure and the
  pass, then `./gradlew :build-logic:check`. No other module's tests: their code is untouched.

## 5. Risks and edge cases

- **A release still takes the whole upload.** The Maven publish plugin uploads every module of a build in one
  deployment, so `./gradlew :build-base:publishAndReleaseToMavenCentral :build-catalog:publishToMavenCentral` releases
  `build-catalog` too. `build-publishing` refuses such a build for a library (`Publication.kt:118-138`); this convention
  does not, and the fix adds no refusal. A release of the framework names `publishAndReleaseToMavenCentral` for each
  module it uploads ([architecture, section 2](../../architecture.md#2-current-state)).
- **No caller loses a release:** neither property is set today, and no workflow publishes.
- **A property can no longer switch Central's validation off** for a release of the framework.
- **Compatibility:** no published file changes.

## 6. Version control

- **Branch:** `fix/issue-36-publication-auto-release`.
- **One `fix:` change**, scoped `build-logic`: the convention, its test, `CHANGELOG.md` and `CONTRIBUTING.md`, with this
  plan and the records above. No version moves. The generated board files go in the boards' own commits.

[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i14]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/14
[i36]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/36
[plugin-call]: https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L105-L109
[plugin-release]: https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt#L147-L154
[plugin-properties]: https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/Properties.kt#L29-L43
