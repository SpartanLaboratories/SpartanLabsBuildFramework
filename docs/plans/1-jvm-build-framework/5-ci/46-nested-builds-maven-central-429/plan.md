# Plan: CI's builds ask a mirror of Maven Central first

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#46][i46], "CI on main fails at a66ec8b: Plugin tests
  (TestKit) nested builds get HTTP 429 from Maven Central". A fix to the CI that [#5][i5] built.
- **Architecture:** the unit `ci-dependency-resolution` of the
  [roadmap after 1.0.0](../../../65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order).
- **Branch:** `fix/issue-46-testkit-maven-central-429`, cut from `main`.
- **What this plans:** a Gradle init script that makes every build of a CI job ask Google's mirror of Maven Central
  before Maven Central, the workflow step that installs it, the one sample build that takes the mirror's address from
  it, the tests of each and the prose that says so.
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
- `markers-core`'s consumer sample names Central where settings do not reach. The script of each of its two modules
  declares `mavenCentral()` beside the markers' file repository, which the two read in two ways, and its settings name no
  dependency repository
  (`markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/support/annotation/MarkersConsumers.kt:79-82` and
  `:105-116`). The end-to-end job's build of it takes the modules' dependencies and their Kotlin 2.2.0 compiler from
  there. No other build CI starts names, in a build script, a repository it resolves from.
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

The script adds the mirror to the repositories of a build's settings and changes none that a build script names. A build
script that names Central itself reads the mirror's address from the system property `buildframework.central.mirror`,
which the script sets in every build it applies to, and puts it first. Read through `providers.systemProperty`, the
property holds with the configuration cache and isolated projects (checked on Gradle 9.7.1).

1. **New `.github/gradle/maven-central-mirror.init.gradle.kts`:**

   ```kotlin
   // CI copies this into the init.d folder of each Gradle home its builds use. Wherever a build's settings name Maven
   // Central or the Plugin Portal, Google's mirror of Maven Central is asked first; what the mirror does not hold still
   // comes from the repository behind it. The repositories a build script names are left alone: one that names Maven
   // Central reads the mirror's address from the system property buildframework.central.mirror and puts it first.

   val mirrorUrl = "https://maven-central.storage-download.googleapis.com/maven2/"
   val behindTheMirror = setOf("https://repo.maven.apache.org/maven2/", "https://plugins.gradle.org/m2")

   System.setProperty("buildframework.central.mirror", mirrorUrl)

   fun RepositoryHandler.askTheMirrorFirst() {
       if (filterIsInstance<MavenArtifactRepository>().none { it.url.toString() in behindTheMirror }) return
       val mirror = maven {
           name = "GoogleCentralMirror"
           url = uri(mirrorUrl)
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
   test sets and the integration task's description name the script's test, which starts one offline nested build a test.
4. **`markers-core`'s consumer sample,** `MarkersConsumers.kt`: the `repositories` block of each module's script takes
   the mirror's address ahead of `mavenCentral()`, as below, and the object's KDoc says that where CI gives a mirror of
   Maven Central each module asks it first. The sample's settings stay as they are: the script reaches their plugin
   repository.

   ```kotlin
       // CI's init script gives the address of its mirror of Maven Central here; without the script there is none.
       providers.systemProperty("buildframework.central.mirror").orNull?.let { mirror -> maven { url = uri(mirror) } }
       mavenCentral()
   ```

5. **Tests:** section 4. The class comment of `WorkflowsGatingTest` names the step.
6. **`CONTRIBUTING.md`:** a bullet under *Continuous integration*: CI's builds ask Google's mirror of Maven Central
   first, through the script the workflow installs; what the mirror lacks comes from Central; a new job that runs Gradle
   takes the same step; a sample whose build scripts name Maven Central takes the mirror's address from
   `buildframework.central.mirror`, ahead of `mavenCentral()`. The commands table's row of
   `:build-logic:integrationTest` no longer says that it starts no nested build and is Linux-only as a whole.
7. **`CHANGELOG.md`,** under `[Unreleased]`, `### Fixed`: CI's builds, the nested builds of the plugin tests among
   them, ask a mirror of Maven Central first, so Central's HTTP 429 no longer fails them.

Not used:

- **Gradle's read-only dependency cache:** incubating, read from a seeded copy, and it leaves a cold job on Maven Central
  ([#5's research](../research/nested-build-job.md)).
- **The nested builds' home in the Actions cache:** about 1.1 GB an entry, and a run could pass that an empty home fails.
- **A retry after a 429:** it adds requests, and needs a second Gradle command or `continue-on-error`, which the
  workflow's gating tests forbid.
- **A repository manager the organization hosts:** it adds no third party beyond Central, but is a service to run and
  secure.
- **The script changing the repositories build scripts name:** it needs a hook on every project of every nested build,
  the builds that check the configuration cache and isolated projects among them, to serve one sample.
- **The sample writing the mirror's address itself:** a developer's run of it would ask the mirror too, and the address
  would stand in two places.
- **The sample's repositories in its settings:** its two modules read the markers' group in two ways, and the
  repositories of settings serve every project alike.

## 4. Regression test

Each fails without its part of the fix and passes with it.

- **Gating,** package `com.spartanlabs.testing.gating.buildlogic`,
  `build-logic/src/test/kotlin/com/spartanlabs/testing/gating/buildlogic/WorkflowsGatingTest.kt`, two new tests. The
  `- run:` line directly before each job's Gradle command is the step, that is, the matches of
  `(?m)^ {6}- run: (.+)\n {6}- run: \./gradlew ` equal `List(3) { step }`; and `TestKitHomeLock.kt` holds
  `dir("build/testkit/home")`, the home the step names. And the script's mirror is Google's: it holds
  `val mirrorUrl = "https://maven-central.storage-download.googleapis.com/maven2/"`, so a mistyped address fails here
  and not first in a CI job.
- **Gating,** package `com.spartanlabs.testing.gating.annotation`, new
  `markers-core/src/jvmTest/kotlin/com/spartanlabs/testing/gating/annotation/MarkersConsumersGatingTest.kt`: in the
  script of each module that `MarkersConsumers.sample` writes,
  `providers.systemProperty("buildframework.central.mirror")` stands before `mavenCentral()`.
- **Integration,** package `com.spartanlabs.testing.integration.buildlogic`, new
  `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/buildlogic/MavenCentralMirrorIntegrationTest.kt`: a
  nested build, `--offline --init-script` with the script and its own TestKit directory, on a sample whose settings name
  the Plugin Portal for plugins and a file repository and `mavenCentral()` for dependencies, and whose build script names
  `mavenCentral()`, prints its repositories in this order: plugins `GoogleCentralMirror`,
  `Gradle Central Plugin Repository`; dependencies `GoogleCentralMirror`, the file repository, `MavenRepo`; the project
  `MavenRepo` alone. A second sample, whose settings name no plugin repository and a file repository alone for
  dependencies, gets the mirror before the Plugin Portal for plugins and no mirror for dependencies. A third, whose build
  script takes the address from `buildframework.central.mirror`, as a repository named `Offered`, ahead of
  `mavenCentral()`, prints `Offered` and then `MavenRepo`. A text check of the script alone would not show the order
  Gradle ends up with.

Run `./gradlew :build-logic:gatingTest :build-logic:integrationTest :markers-core:gatingTest :markers-core:e2eTest` (the
integration set's other test is skipped outside Linux). The end-to-end test builds the sample with its changed scripts.
The pull request's CI run, with the script installed, is the end-to-end check of the mirror: every job green.

## 5. Risks

- The mirror is not an officially supported Google product. Gradle goes on to the next repository only on "not found", so
  a 429 or a server error from the mirror fails the build. Removing the step restores Central.
- Until the mirror syncs a new release, that file comes from Maven Central.
- The mirror's files are trusted as Central's are, over HTTPS, with no dependency verification. CI publishes no artifact,
  so nothing released is built from them.
- A sample written later whose build scripts name Maven Central asks Central alone unless it takes the mirror's address.
  `CONTRIBUTING.md` says so; no test finds such a sample.
- `pages.yml`, the project site's workflow, is left on Maven Central alone and can meet the same 429. It is not a
  required check, and none of its runs has failed on one. Giving its job the same step is a follow-up.
- The cached Gradle home holds Central's metadata; the first run after the change asks the mirror for it again.
- If a new Gradle no longer compiles the script, every job fails at its settings, not silently.

## 6. Version control

`fix/issue-46-testkit-maven-central-429`: the change is `fix(ci)`, and this plan rides with it. No version line moves:
the sample is test code, published nowhere.

[i5]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/5
[i46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
