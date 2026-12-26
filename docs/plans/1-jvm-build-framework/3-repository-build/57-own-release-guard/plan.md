# Plan: this repository's build refuses a release of one module beside an upload of another

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#57][i57], "The framework's own build does not refuse a
  release of one module beside an upload of another".
- **Architecture:** [the roadmap's section on this repository's own build][roadmap], unit `own-release-guard`, which
  needs no other unit. The code it corrects was built by the plan of [#3][i3] ([`../plan.md`](../plan.md)), so this
  folder sits inside that issue's.
- **Branch:** `fix/issue-57-own-release-guard`, cut from `main` at `c9b3b6a`.
- **What this plans:** the refusal that `build-publishing` gives a library, in the convention
  `buildframework.publication`, with its tests.
- **Status:** planning only. **Target version:** none moves.

## 1. Requirements

For every module on `buildframework.publication` (`build-base`, `build-catalog`, `build-jvm-library`,
`build-publishing` and `markers-core`):

1. A build that uploads the module at a release version without its own release, beside another module's release, fails
   before any of its tasks runs. The failure names the module and the release, in the words `build-publishing` uses.
2. These pass as today: a build that releases every module it uploads; an upload at a `-SNAPSHOT` version beside a
   release; publishing to the `test` repository and to Maven local; and, with Gradle's isolated projects off, as this
   repository has them, a build that only uploads.
3. With isolated projects on, where a module cannot read another's tasks, an upload at a release version without the
   module's own release fails, and a build that releases every module it uploads passes. The check adds no
   configuration-cache problem.

## 2. Root cause

`build-logic/src/main/kotlin/buildframework.publication.gradle.kts:37-49` configures the upload (`:43`) and registers
nothing that compares the build's uploads with its releases. The Maven publish plugin 0.37.0 sends one deployment for
a whole build: a module's `prepareMavenCentralPublishing` adds the module to it unless the task's input `version` ends
in `-SNAPSHOT`, and the `enableAutomaticMavenCentralPublishing` of any module makes the whole deployment a release
([`MavenCentralBuildService.kt:72-108`][plugin-service]). `build-publishing` has refused such a build for a library
since [#8][i8] (`build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/Publication.kt:58`, `:118-184`); the
convention has no such check.

So `./gradlew :build-base:publishAndReleaseToMavenCentral :markers-core:publishToMavenCentral --dry-run` succeeds,
listing `:markers-core:prepareMavenCentralPublishing` beside `:build-base:enableAutomaticMavenCentralPublishing`. Run
for real, that build releases both.

## 3. Fix

### `build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt`

A region "the upload to Maven Central and its release", after the signing region. `UPLOAD_TASK` and `RELEASE_TASK` are
private constants holding the two task names of [section 2](#2-root-cause).

```kotlin
// A precompiled script plugin has no constructor to inject into, so the service comes through ObjectFactory.
internal interface InjectedBuildFeatures {
    @get:Inject
    val buildFeatures: BuildFeatures
}

fun Project.refuseReleasingUpload() {
    val isolatedProjects = objects.newInstance(InjectedBuildFeatures::class.java).buildFeatures.isolatedProjects.active
    gradle.taskGraph.whenReady {
        // Looked up by name and asked of the graph by path, so a task the build does not run is not created.
        val upload = tasks.named(UPLOAD_TASK)
        val ownRelease = tasks.named(RELEASE_TASK)
        if (hasTask(absoluteProjectPath(upload.name)) && !hasTask(absoluteProjectPath(ownRelease.name))) {
            val isolated = isolatedProjects.get()
            checkUploadWithoutRelease(
                module = displayName.replaceFirstChar(Char::uppercaseChar),
                version = upload.get().inputs.properties["version"]?.toString(),
                // With isolated projects a module reads its own tasks alone, and the names of its child projects.
                release = if (isolated) null else allTasks.firstOrNull { it.name == RELEASE_TASK }?.toString(),
                othersHidden = isolated && (depth > 0 || childProjects.isNotEmpty()),
            ).getOrThrow()
        }
    }
}
```

`internal fun checkUploadWithoutRelease(module: String, version: String?, release: String?, othersHidden: Boolean):
Result<Unit>` decides, in this order. A `null` version counts as a release version.

| Case | Result |
|---|---|
| `version` ends in `-SNAPSHOT` | success: the upload joins no deployment |
| `release` is not `null` | failure, `InvalidUserDataException`: `build-publishing`'s message for another module's release (`Publication.kt:170-172`) |
| `othersHidden` | failure, `InvalidUserDataException`: its message for isolated projects (`Publication.kt:177-179`) |
| anything else | success |

Both messages are word for word the library's. The library also asks whether its repository `mavenCentral` is a
directory on this machine; here that has no case. The convention fixes the version with `coordinates(…)`, which the
Maven publish plugin makes final once read, so the repository is chosen by the very version the upload is given.

The decision is a copy, not a shared source. `build-logic` is built before every module and cannot depend on
`build-publishing`, whose functions are not public besides. One file compiled into both builds would rearrange a
published module's sources, and the samples of `test-harness`, which copy `build-logic/` and the two catalog files
alone, would have to copy it too.

The KDoc follows the neighbouring functions and says that a release cannot be undone. The exception is the whole
report: no log event.

### `build-logic/src/main/kotlin/buildframework.publication.gradle.kts`

Import and call `refuseReleasingUpload()` after the `mavenPublishing { }` block. The header comment gains a sentence: a
build that releases another module and only uploads this one fails before any of its tasks runs.

### Documentation

- `CONTRIBUTING.md:375-377`: "…all of them in that one invocation: a release takes every upload of its build, so a
  build that releases one module and only uploads another fails before any of its tasks runs." The link to #57 goes.
- `CONTRIBUTING.md:151`, the row of `buildframework.publication`: a build that releases another module and only uploads
  this one fails before any task runs (#57).
- `build-logic/build.gradle.kts:216-217`, the description of `deterministicTest`: "the publication convention's signing
  and upload decisions".
- `CHANGELOG.md`, under `## [Unreleased]`, `### Fixed`: the repository's own build fails, before any task runs, where
  the release of one module would release another that the build only uploads; no published file changes (#57).
- No README change: what a library applies is as it was, and `README.md:376-379` already describes a library's refusal.
  `markers-core/CHANGELOG.md` takes no entry: the module's published files stay as they are.
- Once built, a **Closed** mark, with a link to this plan, on each follow-up and known gap that the refusal closes:
  - `docs/plans/1-jvm-build-framework/3-repository-build/consequences.md`, section 8, "A release takes every upload of
    its build";
  - `docs/plans/1-jvm-build-framework/14-first-release/consequences.md`, section 6, the row of that same gap, which says
    that it stays, and section 7, the row "A guard in place of the rule that one invocation names every module that
    moves".

  The entries for #57 among the neighbouring issues (section 5 of that file and of
  `docs/plans/23-self-hosting/consequences.md`) stay as they are: they say what was open when each change landed, and the
  entries for #23 were left so when it landed.

## 4. Regression test

- **Set and package:** integration, in `test-harness`, `com.spartanlabs.testing.integration.buildlogic`.
- **Path:** `test-harness/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MultiModulePublicationReleaseIntegrationTest.kt`
  (new).
- **Sample:** `ConventionSamples.publishingModules()`, the modules `:a` and `:b`, beside a copy of `build-logic`, as in
  `MultiModulePublicationSigningIntegrationTest`. Every build is a `--dry-run` with the configuration cache on: no task
  runs, nothing is uploaded, and no signing key or Central account is needed.
- **Test:** `a release of a beside an upload of b fails before any task runs, and names b`. The build is
  `run(":a:publishAndReleaseToMavenCentral", ":b:publishToMavenCentral", "-Pversion=2.0.0", "--dry-run")`, and the
  assertions are:

  ```kotlin
  assertEquals(emptySet(), mixed.listedTasks(), mixed.output)
  assertTrue(
      "Project ':b' would be released to Maven Central: the build uploads its modules as one deployment, and " +
          "task ':a:enableAutomaticMavenCentralPublishing' releases all of it." in mixed.output,
      mixed.output,
  )
  ```

  Today the build succeeds and lists both modules' tasks, so the first assertion fails. `listedTasks()` takes the lines
  that start with `:` and end with ` SKIPPED`: the included `build-logic` prints tasks of its own as
  `> Task :build-logic:… SKIPPED`, which a refused build shows too.
- **The class's other builds**, at `-Pversion=2.0.0` unless stated:

  | Build | Asserts |
  |---|---|
  | `publishToMavenCentral` | lists both uploads and no release |
  | `publishAndReleaseToMavenCentral` | lists both releases |
  | `:a:publishAndReleaseToMavenCentral :b:publishAllPublicationsToTestRepository :b:publishToMavenLocal`, with `-Dmaven.repo.local` in the workspace | passes |
  | the mixed build at the sample's `1.0.0-SNAPSHOT`, with made-up `-PmavenCentralUsername` and `-PmavenCentralPassword`, which Gradle asks for before any task | passes |
  | `:a:publishToMavenCentral` with `-Dorg.gradle.unsafe.isolated-projects=true` | fails with the second message for `:a`; lists no task and no configuration-cache problem |
  | `publishAndReleaseToMavenCentral` with isolated projects on | lists both releases and no configuration-cache problem |

- **Deterministic**, on `check`:
  `build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/buildlogic/UploadWithoutReleaseDeterministicTest.kt`
  (new), every row of [section 3](#3-fix)'s table, with `null` versions among the cases and each failure's whole
  message.
- **Run:** `./gradlew :test-harness:integrationTest --tests "*MultiModulePublicationReleaseIntegrationTest"` for the
  failure and the pass; then `./gradlew :build-logic:check`, and the harness's tests of the conventions, which build
  with the check:
  `./gradlew :test-harness:integrationTest --tests "*.buildlogic.*" :test-harness:nonfunctionalTest --tests "*.buildlogic.*"`.
  No other module's tests: no published file changes.

## 5. Risks and edge cases

- **Isolated projects on also refuses an upload that nothing releases:** every published module stands below the root,
  so the others are always hidden from it. `build-publishing` does the same for a library of more than one project.
  Nothing in this repository turns isolated projects on, though an upload's dry run here succeeds with them.
- **A release of several modules that excludes one's release task** with `-x` is refused for that module.
- **Only an upload from a computer meets the check.** The shared release workflow builds with `publishToMavenLocal`,
  which runs no upload task, and signs and uploads the files itself; CI uploads nothing to Maven Central.
- **Configuration cache:** the check runs while the task graph is made. A refused build stores no entry, so it is
  refused again; a stored entry is of a build that passed.
- **A later Maven publish plugin:** a renamed task fails every build at once, since the check looks both up by name; a
  renamed input makes every upload count as one at a release version, so the check gets stricter, never looser.
- **As modules leave the convention:** until [#79][i79], every release of the framework goes through it, the one of
  [#78][i78] included. #79 moves the four framework-line modules to `build-publishing`, which checks its own uploads,
  and leaves the convention to `markers-core` until [#80][i80]. The convention's check finds a release by the task's
  name, whichever plugin configured that module, so `markers-core` stays covered in between. The targets that
  [#20][i20] adds to `markers-core` go up through the same task.

## 6. Version control

- **Branch:** `fix/issue-57-own-release-guard`.
- **One `build:` change, scoped `build-logic`:** the convention, the two tests, the documents of
  [section 3](#3-fix) and this plan. `build-logic` is never published and the check writes nothing into a publication,
  so no published file changes and neither version line moves. A change that no consumer would see takes a commit type
  that moves no version (R-150), so it is not `fix:`.

[i3]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/3
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[i20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[i57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[i78]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78
[i79]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79
[i80]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/80
[plugin-service]: https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/central/MavenCentralBuildService.kt#L72-L108
[roadmap]: ../../../65-roadmap-after-1-0-0/architecture.md#71-this-repositorys-own-build
