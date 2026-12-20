# Plan: observing the creation of a task in the plugin's integration tests

- **Covers:** [SpartanLaboratories/SpartanLabsBuildFramework#40][i40], "BuildFeaturesIntegrationTest's first build at
  times prints none of its scripts' lines". The test and the printing sample came with [#8][i8] (`f62369d`,
  [PR #41][pr41]); the failure on a hosted run is in [49540466173][run-main], the first run on `main` after that merge.
- **Architecture:** none. This is a fix to the tests and the test support of one module and belongs to no unit of a
  design.
- **Branch:** `fix/issue-40-build-features-test-first-build-output`, cut from `main`. This plan document is committed
  with the work it describes.
- **What this plans:** the sample build scripts of `build-publishing`'s integration tests record the tasks Gradle
  creates in files, where they printed a line; the reader of those files; the two tests that read them; a regression
  test whose build script has lost its standard output; and two paragraphs of prose.
- **Status:** planning only. **Target version:** none moves; a `test:` change moves no version (R-150).

## 1. Requirements

1. **A failure of either test says something of the plugin's tasks.** `BuildFeaturesIntegrationTest`, "a build that
   does not upload to Maven Central creates neither task of the upload", and `ReleaseIntegrationTest`, "an upload
   without its release does not create the task of the release", fail only when the build did not create a task they
   expect or created one they say it does not.
2. **What a build created cannot be lost.** The tests read it from files that the build's scripts write when Gradle
   creates the tasks, so that no state of the nested daemon's standard output changes what they see.
3. **The checks are as they were.** The first build of `BuildFeaturesIntegrationTest` creates
   `publishMavenPublicationToLocalRepository` in `:a` and in `:b`, and `prepareMavenCentralPublishing` and
   `enableAutomaticMavenCentralPublishing` in neither. The build of one library with an upload creates
   `:prepareMavenCentralPublishing` and not `:enableAutomaticMavenCentralPublishing`.
4. **The loss is shown to be survived.** A test whose build script has lost its own standard output still reads the
   task the build created.
5. **Nothing else moves.** The plugin, the harness, `ci.yml`, the TestKit settings and what the other tests observe stay
   as they are.
6. **The prose is current.** `CONTRIBUTING.md` says how a sample build is observed at configuration time, and
   `CHANGELOG.md` has the entry under `## [Unreleased]`.

## 2. Root cause

**Where it fails.** `BuildFeaturesIntegrationTest.kt:101`, the premise
`":$it:publishMavenPublicationToLocalRepository created" in first.output`. The sample's scripts print that line,
`LibrarySamples.kt:50`: `tasks.configureEach { if (name in created) println(path + " created") }`. A script's `println`
writes to `System.out` of the nested build's daemon, and the output TestKit returns holds it only while `System.out` is
Gradle's capture stream at that moment. `ReleaseIntegrationTest.kt:251` reads the same kind of line from the same script
text (`:276`).

**What it is.** A race in Gradle's compiler of Kotlin scripts over the process's standard output, in Gradle 9.7.1:

- `org.gradle.kotlin.dsl.support.KotlinCompilerKt.compileKotlinScriptModuleTo` (`KotlinCompiler.kt:160` and `:168`)
  replaces `System.out` and `System.err` while it compiles a script: what the compiling thread prints goes to a null
  stream (to Gradle's debug log under `--debug`), what any other thread prints goes on to the stream it replaced. When
  the compile ends it sets the saved streams back. The save and the restore are of the process's streams and hold no
  lock.
- With isolated projects Gradle configures projects in parallel, so the scripts of `a` and `b` compile on two threads
  at once when no compiled copy of them is in the Gradle user home. If the saves and restores of the two compiles
  interleave, one compile's replacement stays as `System.out` after both have ended, and Gradle's capture stream is no
  longer the current one. A line a script prints then reaches nothing when the thread that prints is the one that
  compiled, and passes on to Gradle's stream from any other thread. A lost line is in neither TestKit's output nor the
  daemon's log. The next build is not affected: Gradle installs its capture stream again when a build starts.
- Only a build that compiles a script is exposed. The nested builds' Gradle user home is the root project's
  `build/testkit/home` (`TestKitHomeLock.kt:42`, `NestedBuild.kt:98`), where a script has a compiled copy once a build
  compiled it. That makes the first build of the class the exposed one on a hosted run, which starts from a fresh
  checkout and has no step that restores such a directory (`ci.yml:67-91`), and on a developer's machine the first
  build after the home was emptied or a script's text changed.

**Measured**, on Windows 11 with Gradle 9.7.1 and the JDK 21 toolchain, in a copy of the repository outside the working
tree: the first build of the class's sample in a fresh workspace each time, with the arguments of
`BuildFeaturesIntegrationTest.kt:127-132`, and a hook that prints the line as the sample does and records the task in a
file.

| First builds | Count | Lost the printed lines | Both tasks recorded |
|---|---|---|---|
| scripts compiled in the build, isolated projects on | 60 | 12 | 60 |
| scripts compiled before, isolated projects on | 16 | 0 | 16 |
| scripts compiled in the build, isolated projects off | 20 | 0 | 20 |

A build that lost its lines lost those of both modules. Of 36 builds of the first series observed from inside,
`System.out` was not Gradle's capture stream when the lines were printed in 16; they were lost in 8 of those 16 and in
none of the other 20. In all 96 builds the hook ran for both modules and the output holds `Configuration cache entry
stored.`

**What does not explain it.** The plugin, which created the tasks in every build. The reuse of the TestKit daemon: each
series ran its builds on one daemon, and the series that compiled nothing lost nothing. The configuration cache, whose
entry was stored in every build. The failed hosted run is consistent with the mechanism: it failed the same assertion on
a runner with no compiled copy of the scripts, and the run of PR #41 passed it, as a build that loses its lines in about
one build in five can.

## 3. Fix

1. **`build-publishing/src/test/kotlin/com/spartanlabs/testing/support/publishing/LibrarySamples.kt`.** The imports gain
   `ProjectWorkspace` (region 1.1) and `java.nio.file.Files` (a region `3. Utility / Catch-all`, `3.1 Java Standard
   library`). `CREATED` (lines 38-51) records the creation of a task where it printed it, and its KDoc says why;
   `createdTasks` and the private `RECORDS` follow it:

   ```kotlin
   /**
    * Lines of a library's build script that record that Gradle created the library's task that publishes to the
    * repository `local`, or one of the Maven publish plugin's two tasks for Maven Central: the one that adds the
    * library to the build's upload and the one that makes the upload a release. A task's record is a file in the
    * build's directory `build/created`, named for the task's path, that holds the path; [createdTasks] reads them.
    *
    * The lines print nothing. While Gradle compiles a Kotlin script it replaces the process's standard output, and
    * where two scripts compile at once it can leave it replaced: a line a script prints afterwards reaches no
    * output.
    */
   //language=kotlin
   val CREATED: String = """
       |val created = setOf(
       |    "publishMavenPublicationToLocalRepository",
       |    "prepareMavenCentralPublishing",
       |    "enableAutomaticMavenCentralPublishing",
       |)
       |tasks.configureEach {
       |    if (name in created) {
       |        val record = layout.settingsDirectory.file("$RECORDS/" + path.replace(':', '_')).asFile
       |        record.parentFile.mkdirs()
       |        record.writeText(path)
       |    }
       |}
       |""".trimMargin()

   /**
    * The tasks that [CREATED]'s lines recorded in the builds that ran in a workspace.
    *
    * @param workspace the workspace of the builds.
    * @return the paths of the tasks that Gradle created in them, such as `:a:prepareMavenCentralPublishing`; none
    *   where no task of [CREATED]'s was created.
    */
   fun createdTasks(workspace: ProjectWorkspace): Set<String> {
       val records = workspace.resolve(RECORDS)
       if (!Files.isDirectory(records)) return emptySet()
       return Files.list(records).use { files -> files.map { Files.readString(it) }.toList().toSet() }
   }

   // Where the records are, below the build's directory.
   private const val RECORDS = "build/created"
   ```

   Each task has a file of its own, as the scripts of two modules run at once under isolated projects and a shared file
   would be appended to from two threads. A record that cannot be read throws `IOException`: a failure of the test, not
   an expected outcome.

2. **`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/BuildFeaturesIntegrationTest.kt`.**
   `private lateinit var createdByFirst: Set<String>` follows `first` (line 44). In `buildThreeTimes()`, right after
   `first = build.build(*ARGUMENTS)` (line 68) and before the second build:

   ```kotlin
   // What the first build created, read before the next builds, which may create tasks too.
   createdByFirst = LibrarySamples.createdTasks(workspace)
   ```

   The test at lines 98-106 asserts on it, and its failure message shows the records beside the output:

   ```kotlin
   @JUnitTest
   fun `a build that does not upload to Maven Central creates neither task of the upload`() {
       val report = "Created by the first build: $createdByFirst\n${first.output}"
       MODULES.forEach {
           assertTrue(":$it:publishMavenPublicationToLocalRepository" in createdByFirst, report)
           listOf("prepareMavenCentralPublishing", "enableAutomaticMavenCentralPublishing").forEach { task ->
               assertFalse(":$it:$task" in createdByFirst, report)
           }
       }
   }
   ```

3. **`build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/ReleaseIntegrationTest.kt`.**
   The test at lines 249-253 reads the records of the one-library workspace, `single`, which `alone` builds once, and
   the comment on `ONE_LIBRARY` (line 275) says the library "records the creation of its upload's task and of its
   release's" where it said it "prints a line when Gradle creates" them:

   ```kotlin
   @JUnitTest
   fun `an upload without its release does not create the task of the release`() {
       val created = LibrarySamples.createdTasks(single)
       assertTrue(":prepareMavenCentralPublishing" in created, alone.output)
       assertFalse(":enableAutomaticMavenCentralPublishing" in created, alone.output)
   }
   ```

4. **`CreationRecordIntegrationTest.kt`**, a new class of the same package and folder: section 4.
5. **`CONTRIBUTING.md`.** One bullet ends the list under "The test harness": "**A sample's script that a test must
   observe at configuration time records it in a file; it does not print a line.** While Gradle compiles a Kotlin
   script it replaces the process's standard output, and where two scripts compile at once, as those of a
   multi-project sample do under isolated projects while `build/testkit/home` holds no compiled copy of them, it can
   leave it replaced: the line is then in neither the build's output nor the daemon's log. `LibrarySamples.CREATED` of
   `build-publishing` writes a file for each task it watches, and `LibrarySamples.createdTasks` reads them."
6. **`CHANGELOG.md`.** Under `## [Unreleased]`, in `### Fixed` after its entry: "The integration tests of
   `build-publishing` that observe which tasks a sample build creates, `BuildFeaturesIntegrationTest` and
   `ReleaseIntegrationTest`, no longer fail at times: they read a file that the sample's script writes when Gradle
   creates a task, where they read a line the script printed, which Gradle's compiler of Kotlin scripts can keep out of
   the build's output."

Not done, on purpose:

- **A fresh project directory and configuration cache for the first build, a build before it that compiles the scripts,
  or a build without isolated projects.** The first build already runs in a fresh workspace with no cache entry, which
  is the state in which it loses its lines. A build before it would hide the fault in one class, cost a nested build and
  leave the test reading output. The class exists to check the plugin under isolated projects.
- **One file for every record, or a printed line beside the records.** Two scripts would append to the one file at the
  same time, and a printed line would stay as a second observation that can be lost.
- **Dropping the premise.** `:a:publishMavenPublicationToLocalRepository` in the records stays an assertion: without it
  a build that recorded nothing would pass the two absences.
- **The other printed lines.** `SettingsBlocksIntegrationTest.kt:57` is printed by a build of one project; the
  task-graph lines of `ReleaseIntegrationTest.kt:281-291` by builds without isolated projects, whose scripts compile one
  after the other; the lines of `build-base`'s and `test-harness`'s tests come from task actions. None is read where two
  scripts compile at once, and none is the premise of a test that was seen to fail.

## 4. Regression test

- **Set, package, path:** integration, `com.spartanlabs.testing.integration.build.publishing`,
  `build-publishing/src/test/kotlin/com/spartanlabs/testing/integration/build/publishing/CreationRecordIntegrationTest.kt`,
  one class, one test, one nested build of one library. The script sends its own standard output nowhere before the
  hook runs, which is where Gradle's compiler can leave it in a build that loses its lines:

  ```kotlin
  class CreationRecordIntegrationTest {

      @JUnitTest
      fun `the tasks a build creates are recorded though its script's standard output is lost`() {
          val body = LibrarySamples.published("1.0-SNAPSHOT") + LOST_OUTPUT + LibrarySamples.CREATED
          val script = IMPORTS + LibrarySamples.script(body)
          val sample = SampleProject.singleProject(PluginSource.Injected, "sample", script)

          ProjectWorkspace.create("cr").getOrThrow().use { workspace ->
              workspace.write(sample).getOrThrow()
              val result = NestedBuild(workspace, PluginSource.Injected)
                  .build("publishMavenPublicationToLocalRepository", "--dry-run")

              assertFalse(PRINTED in result.output, result.output)
              val created = LibrarySamples.createdTasks(workspace)
              assertTrue(":publishMavenPublicationToLocalRepository" in created, result.output)
          }
      }

      private companion object {
          const val PRINTED = "printed after the standard output was lost"

          // The types are imported: in a script with the JVM library plugin, `java` names the plugin's extension.
          //language=kotlin
          val IMPORTS: String = """
              |import java.io.OutputStream
              |import java.io.PrintStream
              |
              |""".trimMargin()

          // Sends the script's own standard output nowhere, where Gradle's compiler of a Kotlin script can leave it.
          //language=kotlin
          val LOST_OUTPUT: String = """
              |System.setOut(PrintStream(OutputStream.nullOutputStream()))
              |println("$PRINTED")
              |""".trimMargin()
      }
  }
  ```

  The class has the file header the other integration tests have, with a KDoc that opens "Integration tests - the record
  of the tasks a build creates, in a build whose script has lost its standard output", and the imports of `NestedBuild`,
  `PluginSource`, `ProjectWorkspace`, `SampleProject` and `LibrarySamples` (region 1.1) and of `assertFalse`,
  `assertTrue` and `JUnitTest` (region 4.3).

- **Fails today, passes after:** written first against today's `CREATED`, with
  `assertTrue(":publishMavenPublicationToLocalRepository created" in result.output, result.output)` in place of its last
  two lines, the test fails. The build succeeds and its output holds no such line, because the script's `println` comes
  after its standard output was sent nowhere, the state in which the first build of `BuildFeaturesIntegrationTest` loses
  its lines. With section 3 in and the assertions of the listing, it passes.
- **Run:** `./gradlew :build-publishing:integrationTest --tests
  "com.spartanlabs.testing.integration.build.publishing.CreationRecordIntegrationTest" --tests
  "com.spartanlabs.testing.integration.build.publishing.BuildFeaturesIntegrationTest" --tests
  "com.spartanlabs.testing.integration.build.publishing.ReleaseIntegrationTest"`, and `./gradlew
  :build-publishing:detektTest`. The other classes of the module's integration set use no member that changes, and the
  other modules' tests do not exercise the change.
- **What it does not prove.** A test cannot make two of Gradle's script compiles overlap, so the loss itself is not
  reproduced by it. The measured series of section 2 show what it covers: where the printed premise failed in 12 of 60
  first builds, the records held both tasks in 60 of 60, and the corrected test's premise rests on them.

## 5. Risks

1. **A record is a configuration-time write.** A build that restores its configuration from the cache runs no
   configuration code and writes no record: the second build of `BuildFeaturesIntegrationTest` writes none, and its
   third, which changes an input, writes the same files again with the same content. The test reads the records right
   after the first build, the only build it states anything about.
2. **The fault stays Gradle's.** A `println` of a script of a multi-project build under isolated projects can still lose
   its line while the scripts compile. The two tests no longer depend on it, and `CONTRIBUTING.md` says how to observe
   at configuration time; the other printed lines stay as section 3 says.
3. **The mechanism is read from Gradle 9.7.1.** It is read from the compiler's bytecode and observed on one machine,
   Windows 11 with the JDK 21 toolchain, not on a hosted Linux runner. A new wrapper can change it, and the records do
   not depend on it. That the failed hosted run lost its line by this mechanism is read from its signature, the same
   assertion on a runner with no compiled copy of the scripts; the nested build's own output in that run is not known.
4. **Configuration cache and isolated projects take the write.** Each of the 96 measured builds stored its configuration
   cache entry with no problem, 76 of them with isolated projects on. `the plugin works with isolated projects, and the
   configuration cache is reused` fails on a `problem` in the first build's output, so a Gradle that starts to flag the
   write fails that test.
5. **File names.** A path holds `:`, which a Windows file name cannot, so the record's name replaces it with `_` and its
   content holds the path.

## 6. Version control

- **Branch:** `fix/issue-40-build-features-test-first-build-output`, cut from `main`.
- **One `test:` change**, scoped `build-publishing`. `LibrarySamples.kt`, `BuildFeaturesIntegrationTest.kt`,
  `ReleaseIntegrationTest.kt`, the new `CreationRecordIntegrationTest.kt`, `CONTRIBUTING.md` and `CHANGELOG.md` land
  together with this folder's `plan.md` and `consequences.md`. The type moves no version, because no published artifact
  differs (R-150); the branch's `fix/` prefix names the issue's kind, not the commit's type.
- **Kept out of it:** the generated board files, `docs/plans/board.js`, `docs/plans/board.json`,
  `docs/plans/index.html` and this folder's `dashboard.html`, `plan.js` and `plan.json`, which the boards' own commits
  carry.

[i40]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/40
[i8]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/8
[pr41]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/pull/41
[run-main]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/49540466173
