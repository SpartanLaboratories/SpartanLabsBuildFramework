# Issue #40 — observing the creation of a task in the plugin's integration tests (as built)

- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-40-build-features-test-first-build-output`.
- **Consequences:** [`consequences.md`](consequences.md): the follow-ups (section 2), the outcome of the plan's
  assumptions (section 3) and the known gaps (section 4).

## As built

The test files are below `build-publishing/src/test/kotlin/com/spartanlabs/testing/`.

- **`support/publishing/LibrarySamples.kt`.** The imports gain `ProjectWorkspace`, and `java.nio.file.Files` under
  `3.1 Java Standard library`. `CREATED` (lines 58-74) writes a file for each of the three tasks it watches when Gradle
  creates one, and prints nothing. `createdTasks(workspace)` (line 87) returns the paths those files hold, and the
  private `RECORDS` (line 94) is their directory, `build/created`. The script, the function and the constant are those
  of [`plan.md`](plan.md#3-fix) section 3 item 1, apart from a three-line comment in the script and the wording of the
  KDoc (deviation 1).
- **`integration/build/publishing/BuildFeaturesIntegrationTest.kt`.** `createdByFirst` (line 45) is set from
  `LibrarySamples.createdTasks(workspace)` right after the first build and before the second (line 71). The test `a
  build that does not upload to Maven Central creates neither task of the upload` (lines 101-110) asserts that `:a` and
  `:b` each have `publishMavenPublicationToLocalRepository` in it and neither `prepareMavenCentralPublishing` nor
  `enableAutomaticMavenCentralPublishing`, and its failure message holds the records beside the first build's output.
- **`integration/build/publishing/ReleaseIntegrationTest.kt`.** The test `an upload without its release does not create
  the task of the release` (lines 249-254) asserts on `LibrarySamples.createdTasks(single)`, the workspace of the build
  of one library that `alone` ran: `:prepareMavenCentralPublishing` is in it and
  `:enableAutomaticMavenCentralPublishing` is not. The comment on `ONE_LIBRARY` (line 276) says the library records the
  creation of its upload's task and of its release's.
- **`integration/build/publishing/CreationRecordIntegrationTest.kt`** (new, 61 lines). The class of
  [`plan.md`](plan.md#4-regression-test) section 4 with its one test, `the tasks a build creates are recorded though its
  script's standard output is lost`, and its companion. The build is of one library at `1.0-SNAPSHOT`, whose script
  sends its own standard output nowhere, prints a line, and then has `LibrarySamples.CREATED`; the test runs
  `publishMavenPublicationToLocalRepository --dry-run`, asserts that the line is not in the output and that
  `:publishMavenPublicationToLocalRepository` is in `createdTasks`.
- **`CONTRIBUTING.md`.** The bullet of [`plan.md`](plan.md#3-fix) section 3 item 5 ends the list under **The test
  harness** (lines 144-149).
- **`CHANGELOG.md`.** The entry of [`plan.md`](plan.md#3-fix) section 3 item 6 follows the entry of the API docs job in
  `### Fixed`, under `## [Unreleased]` (lines 59-62).
- **Not changed:** the plugin, `test-harness`, the other modules, `ci.yml`, the TestKit settings and the README, and the
  other classes of the module's integration set, which use no member that changed. Both version lines stay at
  `1.0.0-SNAPSHOT`.

## Acceptance

The requirements of [`plan.md`](plan.md#1-requirements) section 1, in their order.

| # | Requirement | As built |
|---|---|---|
| 1 | A failure of either test says something of the plugin's tasks | Met: each test asserts on what `createdTasks` returns, so it fails only on a task the build did not create and the test expects, or on one it created and the test says it did not. A failure of the test of `BuildFeaturesIntegrationTest` shows the records beside the first build's output. |
| 2 | What a build created cannot be lost | Met as far as a build can show it: a record is a file that the script writes when Gradle creates the task and the tests read after the build, so nothing the daemon does with its standard output changes what they see. `CreationRecordIntegrationTest` is the build whose script has lost its own standard output ([Verification](#verification)). |
| 3 | The checks are as they were | Met: the first build of `BuildFeaturesIntegrationTest` is held to `publishMavenPublicationToLocalRepository` in `:a` and in `:b` and to neither task of the upload in either, and the build of one library with an upload to `:prepareMavenCentralPublishing` and not `:enableAutomaticMavenCentralPublishing`. |
| 4 | The loss is shown to be survived | Met: `CreationRecordIntegrationTest` passes with a script whose standard output goes nowhere, and the line that the earlier sample printed is absent from the output of the same build ([Verification](#verification)). The loss that Gradle's compiler causes is not reproduced, the fourth known gap of [`consequences.md`](consequences.md#4-known-gaps). |
| 5 | Nothing else moves | Met: the change is the six files of **As built** and the documents of this folder. |
| 6 | The prose is current | Met: the bullet of `CONTRIBUTING.md` and the entry of `CHANGELOG.md`; the README names neither the samples' lines nor these tests. |

## Deviations

1. **The wording of the KDoc and of the comments**, where [`plan.md`](plan.md#3-fix) section 3 item 1 gives the KDoc of
   `CREATED` and of `createdTasks` and [section 4](plan.md#4-regression-test) the comments of the new test. The KDoc of
   a member of the sample code states what its caller can rely on, and an implementation detail stays beside the code
   it explains:
   - The KDoc of `CREATED` says that each record is written when Gradle creates the task, during configuration, so a
     build that reuses the configuration cache writes none and the records of earlier builds remain, and that two
     paths can share a record's name, the later record replacing the earlier. It no longer names the directory
     `build/created`, which `RECORDS` holds.
   - The KDoc of `createdTasks` says that it returns what is recorded as of the call, the records of earlier builds
     included, that it blocks the calling thread, and that it throws `IOException` or `UncheckedIOException`. The
     KDoc of the object points to it.
   - The account of why the script prints nothing, which the plan put in the KDoc, is a three-line comment in the
     script, beside the write it explains, that also gives the limit of a Windows file name.
   - The new test has a comment before its assertions, saying that they check the records with the output lost, and
     its comment on `LOST_OUTPUT` says that the script's standard output is replaced with a stream that discards
     everything, as Gradle's compiler of Kotlin scripts can leave it.

   No behaviour differs from the plan's. The reason the plan gives for the lines printing nothing is its
   [section 2](plan.md#2-root-cause).

Nothing else differs from the plan.

## Verification

Run on Windows 11 with Gradle 9.7.1, a JDK 23 starting Gradle and the JDK 21 toolchain, in a copy of the repository
outside the working tree whose `build-publishing` test sources are the files as they are. The Gradle caches were
filled, and the TestKit home was empty at the start of every command that runs nested builds but the fourth, so the
first nested build of each compiled the scripts. The times are of the whole command.

| Run | Time | Outcome |
|---|---|---|
| `./gradlew :build-publishing:integrationTest --tests "com.spartanlabs.testing.integration.build.publishing.CreationRecordIntegrationTest" --tests "com.spartanlabs.testing.integration.build.publishing.BuildFeaturesIntegrationTest" --tests "com.spartanlabs.testing.integration.build.publishing.ReleaseIntegrationTest" :build-publishing:detektTest` | 57 seconds | Passes: 16 tests, 4 in `BuildFeaturesIntegrationTest`, 1 in `CreationRecordIntegrationTest` and 11 in `ReleaseIntegrationTest`; `detektTest` passes. |
| `./gradlew :build-publishing:integrationTest --rerun` | 2 minutes 30 seconds | Passes: 31 tests in nine classes, 3 in `ApiDocsIntegrationTest`, 4 in `BuildFeaturesIntegrationTest`, 1 in `CreationRecordIntegrationTest`, 1 in `FrameworkVersionIntegrationTest`, 4 in `MissingSettingIntegrationTest`, 3 in `PublicationIntegrationTest`, 11 in `ReleaseIntegrationTest`, 2 in `SettingsBlocksIntegrationTest` and 2 in `SigningIntegrationTest`. The set had 30 tests in eight classes before the change. |
| `./gradlew :build-publishing:integrationTest --rerun --tests "com.spartanlabs.testing.integration.build.publishing.BuildFeaturesIntegrationTest"`, ten times, each from an empty TestKit home | 40 to 55 seconds each | Passes all ten, its 4 tests each time. |
| A scratch class, in the copy alone and not part of the change, run together with `CreationRecordIntegrationTest` on a TestKit home that was not emptied: a build of one library whose script has the printing lines of the earlier `CREATED` for `publishMavenPublicationToLocalRepository`, once after the script has sent its standard output nowhere and once without that | 16 seconds | Passes: the line `:publishMavenPublicationToLocalRepository created` is absent from the output of the first build, so a test of the earlier sample that asserts it fails there, and present in the output of the second. `CreationRecordIntegrationTest` passes. |
| `./gradlew dokkaGeneratePublicationHtml --rerun-tasks` | 44 seconds | Passes with no documentation warning, and writes 110 files under `build/dokka/html`. |

No test failed or was skipped.

The ten runs of `BuildFeaturesIntegrationTest` are of the state in which the plan's measurement lost the printed lines
of 12 of 60 first builds ([`plan.md`](plan.md#2-root-cause) section 2): an empty TestKit home, so that the scripts
compile in the first build. The sample prints nothing now, so no run shows whether the compiler's race happened in it.
