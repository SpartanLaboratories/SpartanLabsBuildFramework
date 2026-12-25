# Plan: CI's builds ask a mirror of Maven Central first

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#46][i46], "CI on main fails at a66ec8b: Plugin tests
  (TestKit) nested builds get HTTP 429 from Maven Central". A fix to the CI that [#5][i5] built.
- **Architecture:** the unit `ci-dependency-resolution` of the
  [roadmap after 1.0.0](../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order).
- **Branch:** `fix/issue-46-testkit-maven-central-429`, cut from `main`.
- **What this plans:** a Gradle init script that makes every build of a CI job ask Google's mirror of Maven Central
  before Maven Central, the workflow step that installs it, the tests of both and the prose that says so.
- **Status:** planning only. No version moves: nothing published changes.

## 1. Requirements

1. No build of the CI workflow (`ci.yml`) depends on Maven Central answering it: not the jobs' own builds
   (`Build (gradlew build)`, `API docs (Dokka)`, the three nested-build jobs) and not the nested builds those start.
   Maven Central is asked only for what the mirror lacks.
2. What the mirror does not hold yet, such as a version released hours ago, still resolves.
3. Nothing else about resolution changes. An `exclusiveContent` filter keeps its groups off the mirror, as the tests'
   file repositories need; a build script's own repositories stay as written; builds outside that workflow are
   untouched.
4. The three required checks keep their names and what they check.
5. A module whose nested-build tests join later needs no change to the workflow.

## 2. Root cause

Maven Central is the one source of the dependencies of every build CI runs:

- `settings.gradle.kts:7` and `:14` and `build-logic/settings.gradle.kts:10` name `mavenCentral()` alone. The
  `gradlePluginPortal()` of `build-logic/settings.gradle.kts:6` redirects a request for one of Central's artifacts, such
  as `kotlin-stdlib`, to `repo.maven.apache.org`. No step of `.github/workflows/ci.yml:29-95` adds a source.
- The nested builds' Gradle user home is the root's `build/testkit/home`
  (`build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestKitHomeLock.kt:42`). It is empty on every hosted runner
  and outside what `setup-gradle` caches, so each of the three nested-build jobs downloads all its nested builds resolve,
  in every run (`ci.yml:69-95`).
- Hosted runners share egress addresses, which Maven Central limits together
  ([Sonatype](https://central.sonatype.org/faq/429-shared-egress/)). It answers 429 and Gradle disables the repository
  for the rest of that build. Retrying adds requests ([Sonatype](https://central.sonatype.org/faq/429-error/)). The
  retries of `gradle.properties:41-42` reach a job's own build alone, and did not prevent it there.

Failed runs: 50680122840 (nested builds), 51119651591 (`API docs (Dokka)`, a job with no nested build) and 51486812388
(the integration tests' nested builds).

## 3. Fix

The mirror is `https://maven-central.storage-download.googleapis.com/maven2/`, Google's copy of Maven Central, synced
12 times a day ([its page](https://maven-central.storage-download.googleapis.com/index.html)). An init script in the
`init.d` folder of a Gradle user home applies to every build run with that home, its included builds too, so one script
in a job's two homes covers every build of the job (checked on Gradle 9.7.1, with the configuration cache and isolated
projects). The nested builds' home stays empty at the start of a run, so a run still proves that a cold home resolves.

1. **New `.github/gradle/maven-central-mirror.init.gradle.kts`:**

   ```kotlin
   // CI copies this into the init.d folder of each Gradle home its builds use. Wherever a build's settings name Maven
   // Central or the Plugin Portal, Google's mirror of Maven Central is asked first; what the mirror does not hold still
   // comes from the repository behind it. The repositories a build script names are left alone.

   val behindTheMirror = setOf("https://repo.maven.apache.org/maven2/", "https://plugins.gradle.org/m2")

   fun RepositoryHandler.askTheMirrorFirst() {
       if (filterIsInstance<MavenArtifactRepository>().none { it.url.toString() in behindTheMirror }) return
       val mirror = maven {
           name = "GoogleCentralMirror"
           url = uri("https://maven-central.storage-download.googleapis.com/maven2/")
       }
       remove(mirror)
       addFirst(mirror)
   }

   settingsEvaluated {
       // Settings that name no plugin repository use the Plugin Portal, which sends Central's artifacts on to Central.
       if (pluginManagement.repositories.isEmpty()) pluginManagement.repositories.gradlePluginPortal()
       pluginManagement.repositories.askTheMirrorFirst()
       dependencyResolutionManagement.repositories.askTheMirrorFirst()
   }
   ```

2. **`.github/workflows/ci.yml`:** in `build`, `docs` and `nested-build-set`, directly before the `./gradlew` step, the
   step below, with a comment above it saying why. `~/.gradle` serves the job's own build and `build-logic`,
   `build/testkit/home` the nested builds. `plugin-tests` runs no Gradle.

   ```yaml
         - run: for home in ~/.gradle build/testkit/home; do install -D -m 644 -t "$home/init.d" .github/gradle/maven-central-mirror.init.gradle.kts; done
   ```

3. **`build-logic/build.gradle.kts`:** `readsRepositoryFiles()` declares the script as an input. The comment above the
   test sets and the integration task's description name the script's test, which starts one offline nested build.
4. **Tests:** section 4. The class comment of `WorkflowsGatingTest` names the step.
5. **`CONTRIBUTING.md`:** a bullet under *Continuous integration*: CI's builds ask Google's mirror of Maven Central
   first, through the script the workflow installs; what the mirror lacks comes from Central; a new job that runs Gradle
   takes the same step. The commands table's row of `:build-logic:integrationTest` no longer says that it starts no
   nested build and is Linux-only as a whole.
6. **`CHANGELOG.md`,** under `[Unreleased]`, `### Fixed`: CI's builds, the nested builds of the plugin tests among
   them, ask a mirror of Maven Central first, so Central's HTTP 429 no longer fails them.

Not used:

- **Gradle's read-only dependency cache:** incubating, read from a seeded copy, and it leaves a cold job on Maven Central
  ([#5's research](../research/nested-build-job.md)).
- **The nested builds' home in the Actions cache:** about 1.1 GB an entry, and a run could pass that an empty home fails.
- **A retry after a 429:** it adds requests, and needs a second Gradle command or `continue-on-error`, which the
  workflow's gating tests forbid.
- **A repository manager the organization hosts:** it adds no third party beyond Central, but is a service to run and
  secure.

## 4. Regression test

Both fail today, with no script and no step, and pass after the fix.

- **Gating,** package `com.spartanlabs.testing.gating.buildlogic`,
  `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt`, a new test: the
  `- run:` line directly before each job's Gradle command is the step, that is, the matches of
  `(?m)^ {6}- run: (.+)\n {6}- run: \./gradlew ` equal `List(3) { step }`; and `TestKitHomeLock.kt` holds
  `dir("build/testkit/home")`, the home the step names.
- **Integration,** package `com.spartanlabs.testing.integration.buildlogic`, new
  `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt`: a
  nested build, `--offline --init-script` with the script and its own TestKit directory, on a sample whose settings name
  the Plugin Portal for plugins and a file repository and `mavenCentral()` for dependencies, and whose build script names
  `mavenCentral()`, prints its repositories in this order: plugins `GoogleCentralMirror`,
  `Gradle Central Plugin Repository`; dependencies `GoogleCentralMirror`, the file repository, `MavenRepo`; the project
  `MavenRepo` alone. A second sample, whose settings name no plugin repository and a file repository alone for
  dependencies, gets the mirror before the Plugin Portal for plugins and no mirror for dependencies. A text check of the
  script alone would not show the order Gradle ends up with.

Run `./gradlew :build-logic:gatingTest :build-logic:integrationTest` (the set's other test is skipped outside Linux).
The pull request's CI run, with the script installed, is the end-to-end check: every job green.

## 5. Risks

- The mirror is not an officially supported Google product. Gradle goes on to the next repository only on "not found", so
  a 429 or a server error from the mirror fails the build. Removing the step restores Central.
- Until the mirror syncs a new release, that file comes from Maven Central.
- The mirror's files are trusted as Central's are, over HTTPS, with no dependency verification. CI publishes no artifact,
  so nothing released is built from them.
- `pages.yml`, the project site's workflow, is left on Maven Central alone and can meet the same 429. It is not a
  required check, and none of its runs has failed on one. Giving its job the same step is a follow-up.
- The cached Gradle home holds Central's metadata; the first run after the change asks the mirror for it again.
- If a new Gradle no longer compiles the script, every job fails at its settings, not silently.

## 6. Version control

`fix/issue-46-testkit-maven-central-429`: one `fix(ci)` change, this plan riding with it. No version line moves.

[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
