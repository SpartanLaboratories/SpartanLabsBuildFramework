package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
import com.spartanlabs.testing.support.buildlogic.repositoryRoot
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.time.Duration
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the workflows. Three jobs of `ci.yml` have the names that the ruleset on `main` requires, and no
 * filter or condition can skip one. The commands are the root `build`, the API reference and every test set that starts
 * nested builds, by the tasks' names and never by a module's path; each such set has a job of its own, and the job
 * `Plugin tests (TestKit)` passes only when all of them did. Each job that runs Gradle installs the toolchain's JDK, the
 * job of a set may last twice as long as one nested-build task, and `contents: read` is the only permission. In every
 * workflow file each action is pinned to a commit, with its release beside it, and `setup-gradle` is at a v5 release.
 * The two exceptions are the organization's shared workflows, the release and the footer cleanup, which its repositories
 * call from their `main`.
 *
 * The Gradle commands of `ci.yml` are three, and `--stacktrace` and `--continue` are their only options. The step
 * directly before each installs the init script that makes the job's builds and their nested builds ask a mirror of
 * Maven Central first; the script is held statement for statement, and is an input of the tests that read it. Only a
 * newer push to a pull request cancels a run, never a push to `main`.
 */
class WorkflowsGatingTest {

    // No YAML parser is on the test classpath, so the files are read by their indentation, two spaces a level. A
    // Windows checkout may end lines with CRLF, which the patterns do not match, so every \r is removed.
    private val ci: String = readRepositoryFile(".github/workflows/ci.yml").replace("\r", "")

    // The values of a pattern's one group in ci.yml, one for each match, in the file's order. That is one value for
    // each job only when the pattern matches once in each. The job of the sets is the file's third, so the test of its
    // limit takes the third match. The patterns tell the levels apart by their indentation: a job's own keys have four
    // spaces, its steps six, an action's inputs ten.
    private fun inEachJob(pattern: Regex): List<String> = pattern.findAll(ci).map { it.groupValues[1] }.toList()

    // The `uses:` entries of every workflow file, each with the comment that follows it.
    private val uses: List<String> = repositoryRoot.resolve(".github/workflows").listFiles().orEmpty()
        .flatMap { it.readLines() }.map { it.trim().removePrefix("- ") }.filter { it.startsWith("uses:") }

    //region the jobs, their triggers and their conditions
    @JUnitTest
    fun `the CI jobs have the names the ruleset on main requires`() {
        // `\$` is Kotlin's escape of the dollar sign: the text is GitHub's expression.
        assertEquals(
            listOf(
                "Build (gradlew build)", "API docs (Dokka)",
                "Nested builds (\${{ matrix.set }})", "Plugin tests (TestKit)",
            ),
            //language=RegExp
            inEachJob(Regex("""(?m)^ {4}name: (.+)$""")),
        )
    }

    @JUnitTest
    fun `the CI workflow runs on every push and pull request to main`() {
        // The block runs from the `on:` key to the next blank line, and each entry is read without a trailing " #"
        // comment. A filter on paths, branches or event types would be one more line here.
        assertEquals(
            listOf("push:", "branches: [main]", "pull_request:", "branches: [main]", "workflow_dispatch:"),
            ci.substringAfter("\non:\n").substringBefore("\n\n").lines().map { it.substringBefore(" #").trim() },
        )
    }

    @JUnitTest
    fun `the only conditions are failure() and always(), and nothing continues on an error`() {
        // Either would let a required check report success for a command that did not run or did not pass. The two
        // conditions in the file are that of the steps that upload reports and that of the job that reads the result of
        // the sets.
        assertEquals(
            setOf("      - if: failure()", "    if: always()"),
            ci.lines().filter { it.trimStart(' ', '-').startsWith("if:") }.toSet(),
        )
        assertFalse("continue-on-error:" in ci)
    }

    @JUnitTest
    fun `the required check of the sets passes only when every set did`() {
        // The job from its key to the end of the file, the file's last: its name, the job it needs, the condition that
        // runs it when a set failed, and the one step that fails unless every set passed. `${'$'}` is a `$` of
        // the file.
        assertEquals(
            //language=yaml
            """
            |  plugin-tests:
            |    name: Plugin tests (TestKit)
            |    needs: nested-build-set
            |    if: always()
            |    runs-on: ubuntu-latest
            |    timeout-minutes: 5
            |    steps:
            |      - run: test "${'$'}{{ needs.nested-build-set.result }}" = success
            |""".trimMargin(),
            "  plugin-tests:\n" + ci.substringAfter("\n  plugin-tests:\n"),
        )
    }

    //endregion

    //region the commands, the JDK and the limit of a job
    @JUnitTest
    fun `the CI commands name the build, the API reference and every set that starts nested builds`() {
        //language=RegExp
        val commands = inEachJob(Regex("""(?m)^ {6}- run: \./gradlew (.+)$"""))

        // Each command whole, so a command that ends in another one, such as `|| true`, fails. `\$` is Kotlin's
        // escape of the dollar sign.
        assertEquals(
            listOf(
                "build --stacktrace",
                "${RepositoryBuild.DOKKA_PUBLICATION_TASK} --stacktrace",
                "\${{ matrix.set }} --continue --stacktrace",
            ),
            commands,
        )
        // The strategy of the sets' job whole, so a set the matrix leaves out, by `exclude` or otherwise, fails.
        assertEquals(
            //language=yaml
            """
            |    strategy:
            |      fail-fast: false
            |      matrix:
            |        set: [${TestSet.nestedBuildTaskNames.joinToString()}]
            |""".trimMargin(),
            ci.substringAfter("\n    strategy:\n").substringBefore("\n    steps:\n").let { "    strategy:\n$it\n" },
        )
    }

    @JUnitTest
    fun `no run line of the CI workflow continues on the next line`() {
        // A line more deeply indented than a step's `- run:` continues its command, as a folded YAML scalar does, so
        // the line after each is blank, the next step or the next job.
        val lines = ci.lines()
        val following = lines.indices.filter { lines[it].startsWith("      - run:") }.map { lines.getOrElse(it + 1) { "" } }

        assertTrue(following.isNotEmpty())
        assertEquals(emptyList(), following.filterNot { it.isBlank() || it.takeWhile { c -> c == ' ' }.length <= 6 })
    }

    @JUnitTest
    fun `every CI job that runs Gradle installs the toolchain's JDK`() {
        // Three jobs run Gradle: the build, the API reference and the sets.
        assertEquals(
            List(3) { RepositoryBuild.JDK_TOOLCHAIN.toString() },
            //language=RegExp
            inEachJob(Regex("""(?m)^ {10}java-version: "(.+)"$""")),
        )
    }

    @JUnitTest
    fun `the job of a nested-build set may last twice as long as one nested-build task`() {
        // The third limit in the file is that of the sets' job. Twice the task's timeout leaves the rest of the job,
        // its set-up and the upload of the reports, as long as the task itself.
        //language=RegExp
        val limit = Duration.ofMinutes(inEachJob(Regex("""(?m)^ {4}timeout-minutes: (\d+)$"""))[2].toLong())

        assertTrue(limit >= RepositoryBuild.NESTED_BUILD_TIMEOUT.multipliedBy(2), "the job's limit is $limit")
    }

    //endregion

    //region the permissions, the actions and the options of Gradle
    @JUnitTest
    fun `contents read is the only permission of the CI workflow`() {
        //language=yaml
        assertTrue("\npermissions:\n  contents: read\n\n" in ci)
        // No job has a permissions block of its own.
        //language=RegExp
        assertEquals(1, Regex("""(?m)^\s*permissions:""").findAll(ci).count())
    }

    @JUnitTest
    fun `every action but the two shared workflows is pinned to a commit with its release beside it`() {
        // The owner, the repository and a path inside it, then the commit's 40 hexadecimal digits and the release.
        //language=RegExp
        val pinned = Regex("""uses: [\w.-]+/[\w./-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+""")

        // The organization's own workflows are called from main, so that a change to one reaches every caller at once.
        // Each is named whole, so any other workflow of the organization still needs a pin.
        val shared = listOf("library-release.yml", "post-footer-cleanup.yml")
            .map { "uses: SpartanLaboratories/.github/.github/workflows/$it@main" }

        assertTrue(uses.isNotEmpty())
        // The files are listed in no fixed order, so the entries are sorted, as the names above are.
        assertEquals(shared, uses.filterNot { pinned.matches(it) }.sorted())
    }

    @JUnitTest
    fun `setup-gradle is at a v5 release`() {
        // From v6 on, the action's default caching is a separately licensed component. The release is read from the
        // comment beside the pin.
        val releases = uses.filter { "/setup-gradle@" in it }.map { it.substringAfter("# ") }

        assertTrue(releases.isNotEmpty() && releases.all { it.startsWith("v5.") }, "$releases")
    }

    @JUnitTest
    fun `the CI workflow has three Gradle commands, with no option that leaves work out`() {
        // A fourth command, in a named step or a block, is one the test of the commands does not read. An option such
        // as --dry-run or --exclude-task would let a job pass without doing its work.
        //language=RegExp
        assertEquals(3, Regex("""\./gradlew""").findAll(ci).count())
        //language=RegExp
        val options = inEachJob(Regex("""\./gradlew (.+)""")).flatMap { it.split(" ") }.filter { it.startsWith("-") }

        assertEquals(setOf("--stacktrace", "--continue"), options.toSet())
    }

    //endregion

    //region the mirror of Maven Central
    @JUnitTest
    fun `the step before each Gradle command installs the mirror's init script in both Gradle homes`() {
        // The step whole. ~/.gradle is the home of the job's own build, build/testkit/home that of its nested builds.
        // `\$` is Kotlin's escape of the dollar sign: the text is the shell's variable.
        //language=Shell Script
        val step = "for home in ~/.gradle build/testkit/home; do install -D -m 644 -t \"\$home/init.d\" " +
            ".github/gradle/maven-central-mirror.init.gradle.kts; done"

        // Three jobs run Gradle, each with one Gradle command.
        //language=RegExp
        assertEquals(List(3) { step }, inEachJob(Regex("""(?m)^ {6}- run: (.+)\n {6}- run: \./gradlew """)))
        // The nested builds' home, as the convention that sets it names it.
        val homeSource = readRepositoryFile("build-logic/src/main/kotlin/com/spartanlabs/buildlogic/TestKitHomeLock.kt")
        assertTrue("dir(\"build/testkit/home\")" in homeSource)
    }

    @JUnitTest
    fun `the init script is, statement for statement, the one that puts Google's mirror before Central`() {
        // Every line of the script but its comments and blank lines, in order: a statement that is changed, dropped,
        // commented out, moved or added fails here and not first in a CI job. A change to the script fails this test
        // until the copy below is edited to match.
        // A KDoc block is taken out whole; the marks of any other block comment stay, and fail as added lines.
        //language=RegExp
        val kdoc = Regex("""(?s)/\*\*.*?\*/""")
        val statements = readRepositoryFile(".github/gradle/maven-central-mirror.init.gradle.kts").replace(kdoc, "")
            .lines().map { it.trim() }.filterNot { it.isEmpty() || it.startsWith("//") }

        //language=kotlin
        val expected = """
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
                if (pluginManagement.repositories.isEmpty()) pluginManagement.repositories.gradlePluginPortal()
                pluginManagement.repositories.askTheMirrorFirst()
                dependencyResolutionManagement.repositories.askTheMirrorFirst()
            }
            """.trimIndent().lines().map { it.trim() }
        assertEquals(expected, statements)
    }

    @JUnitTest
    fun `a change to the init script reruns the tests that read it`() {
        // The lines of the input list in readsRepositoryFiles(), from the function's head to the list's end. A line
        // that is commented out does not equal the entry.
        val inputs = readRepositoryFile("build-logic/build.gradle.kts")
            .substringAfter("fun Test.readsRepositoryFiles() {", "").substringAfter("inputs.files(", "")
            .substringBefore(").withPropertyName(\"repositoryFiles\")").lines().map { it.trim() }

        assertTrue("\"../.github/gradle/maven-central-mirror.init.gradle.kts\"," in inputs, "$inputs")
    }

    //endregion

    //region the concurrency of the runs
    @JUnitTest
    fun `only a newer push to a pull request cancels a CI run`() {
        // The run's id gives every run outside a pull request a group of its own, so a push to main is never cancelled.
        // `\$` is Kotlin's escape of the dollar sign: the text is GitHub's expression.
        val group = "ci-\${{ github.event.pull_request.number || github.run_id }}"

        //language=yaml
        assertTrue("\nconcurrency:\n  group: $group\n  cancel-in-progress: true\n\n" in ci)
        // No job has a concurrency block of its own.
        //language=RegExp
        assertEquals(1, Regex("""(?m)^\s*concurrency:""").findAll(ci).count())
    }
    //endregion
}
