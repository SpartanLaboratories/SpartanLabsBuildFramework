package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the Pages workflow: `pages.yml` runs on a push to `main` and on demand; holds `contents: read` for the
 * workflow and the two scopes that deploy, `pages: write` and `id-token: write`, on the deploy job alone; never cancels a
 * deployment; renders the API reference with the repository's Dokka task on the toolchain's JDK, its one checkout step
 * persisting no credentials; assembles `website/` without its README at the site's root, `docs/brand/` under
 * `assets/brand/` and the aggregated Dokka output under `api/`, failing when that output is missing or lacks the pages
 * of a module whose API dump lists a declaration; uploads the site with its dotfiles; and names the Pages source, the
 * repository setting that is applied by hand. The pins of its actions are checked by [WorkflowsGatingTest], which reads
 * every workflow file. The assembly script is held here line for line, and `PagesAssemblyIntegrationTest` runs it.
 *
 * No YAML parser is on the test classpath: the file is read by its indentation, two spaces a level.
 */
class PagesWorkflowGatingTest {

    // The file as written, for the comment that names the Pages source. Each carriage return is removed: a Windows
    // checkout may end lines with CRLF, which the tests' literals do not hold.
    private val file: String = readRepositoryFile(".github/workflows/pages.yml").replace("\r", "")

    // The file without its whole-line comments: what GitHub reads, and the script of the assembly step, whose own
    // comments are shell comments.
    private val pages: String = file.lines().filterNot { it.trimStart().startsWith("#") }.joinToString("\n")

    // The build job, from its key to the deploy job's, and the deploy job, from its key to the end of the file. Both are
    // empty when the job is missing, so a test that reads one fails on it.
    private val buildJob: String = pages.substringAfter("\n  build:\n", "").substringBefore("\n  deploy:\n")
    private val deployJob: String = pages.substringAfter("\n  deploy:\n", "").let { if (it.isEmpty()) "" else "  deploy:\n$it" }

    @JUnitTest
    fun `the Pages workflow runs on a push to main and on demand`() {
        // The block runs from the `on:` key to the next top-level key, its blank lines left out and each entry without a
        // trailing " #" comment. A filter on paths or branches, or another trigger, would be one more line.
        val block = pages.substringAfter("\non:\n", "").lines().takeWhile { it.isBlank() || it.startsWith(" ") }
            .filter { it.isNotBlank() }

        assertEquals(listOf("push:", "branches: [main]", "workflow_dispatch:"), block.map { it.substringBefore(" #").trim() })
    }

    @JUnitTest
    fun `contents read is the workflow's permission and the two deploy scopes are the deploy job's alone`() {
        //language=yaml
        assertTrue("\npermissions:\n  contents: read\n\n" in pages)
        // Every line of the file that grants write: the two scopes, and nothing else, whatever the job.
        assertEquals(listOf("pages: write", "id-token: write"), pages.lines().filter { "write" in it }.map { it.trim() })
        // Both are in the deploy job's own block; the workflow's block and the deploy job's are the only two.
        //language=yaml
        assertTrue("    permissions:\n      pages: write\n      id-token: write\n" in deployJob)
        //language=RegExp
        assertEquals(2, Regex("""(?m)^\s*permissions:""").findAll(pages).count())
    }

    @JUnitTest
    fun `deployments never cancel one another`() {
        //language=yaml
        assertTrue("\nconcurrency:\n  group: pages\n  cancel-in-progress: false\n\n" in pages)
        // No job has a concurrency block of its own.
        //language=RegExp
        assertEquals(1, Regex("""(?m)^\s*concurrency:""").findAll(pages).count())
    }

    @JUnitTest
    fun `the build job renders the API reference on the toolchain's JDK and keeps no credentials`() {
        //language=RegExp
        val commands = Regex("""(?m)^ {6}- run: \./gradlew (.+)$""").findAll(pages).map { it.groupValues[1] }.toList()

        // The one Gradle command in the file, whole, and none in the deploy job.
        assertEquals(listOf("${RepositoryBuild.DOKKA_PUBLICATION_TASK} --stacktrace"), commands)
        //language=RegExp
        assertEquals(1, Regex("""\./gradlew""").findAll(pages).count())
        assertTrue(deployJob.isNotEmpty() && "./gradlew" !in deployJob)
        assertEquals(
            listOf(RepositoryBuild.JDK_TOOLCHAIN.toString()),
            //language=RegExp
            Regex("""(?m)^ {10}java-version: "(.+)"$""").findAll(pages).map { it.groupValues[1] }.toList(),
        )
        // The checkout step, from its line to the next step: the one place where a kept token could be written.
        val checkouts = buildJob.split("\n      - ").filter { it.startsWith("uses: actions/checkout@") }
        assertEquals(1, checkouts.size, "the build job's checkout steps: $checkouts")
        // The split drops the step's final newline, so one is added back.
        //language=yaml
        assertTrue("\n        with:\n          persist-credentials: false\n" in checkouts.single() + "\n", checkouts.single())
    }

    @JUnitTest
    fun `each of the two jobs has a time limit`() {
        //language=RegExp
        val limits = Regex("""(?m)^ {4}timeout-minutes: (\d+)$""").findAll(pages).map { it.groupValues[1].toInt() }.toList()

        assertEquals(2, limits.size, "one limit for each of the build and the deploy job: $limits")
        // The ceiling is the longest limit of ci.yml's jobs, the 60 minutes of its plugin-tests job.
        assertTrue(limits.all { it in 1..60 }, "$limits")
    }

    @JUnitTest
    fun `the build job assembles the site with exactly this script`() {
        // The step's script: the lines of its literal block, trimmed, without the blank ones; its whole-line comments
        // are already left out of `pages`. A line added, removed or changed fails here: a run of the script, in
        // PagesAssemblyIntegrationTest, sees only what its cases look at. `${'$'}` is a `$` of the script.
        val step = buildJob.substringAfter("      - name: Assemble _site\n", "").substringBefore("\n      - ")
        val script = step.substringAfter("        run: |\n", "").lines().map { it.trim() }.filter { it.isNotEmpty() }

        assertEquals(
            //language=Shell Script
            """
            set -euo pipefail
            rm -rf _site
            mkdir -p _site
            cp -R website/. _site/
            rm -f _site/README.md
            mkdir -p _site/assets/brand
            cp -R docs/brand/. _site/assets/brand/
            docs="build/dokka/html"
            if [ ! -f "${'$'}docs/index.html" ]; then
            echo "::error::No Dokka output found - expected build/dokka/html/index.html"
            exit 1
            fi
            for module in $(sed -nE 's/.*dokka\(project\(":([^"]+)"\)\).*/\1/p' build.gradle.kts); do
            if grep -q '[^[:space:]]' "${'$'}module/api/${'$'}module.api" 2>/dev/null && [ ! -f "${'$'}docs/${'$'}module/index.html" ]; then
            echo "::error::No API reference for ${'$'}module - expected ${'$'}docs/${'$'}module/index.html"
            exit 1
            fi
            done
            echo "Publishing the API reference from ${'$'}docs"
            cp -R "${'$'}docs" _site/api
            touch _site/.nojekyll
            """.trimIndent().lines(),
            script,
        )
    }

    @JUnitTest
    fun `the build job uploads the assembled site with its dotfiles after assembling it`() {
        // The upload is the build job's last step, so its lines run to the end of the job.
        val upload = buildJob.substringAfter("      - uses: actions/upload-pages-artifact@", "").lines().map { it.trim() }

        assertTrue("path: _site" in upload, "$upload")
        assertTrue("include-hidden-files: true" in upload, "$upload")
        assertTrue(buildJob.indexOf("Assemble _site") in 0 until buildJob.indexOf("upload-pages-artifact"))
    }

    @JUnitTest
    fun `the deploy job needs the build and deploys to the github-pages environment`() {
        //language=yaml
        assertTrue("    needs: build\n" in deployJob)
        //language=yaml
        assertTrue("    environment:\n      name: github-pages\n      url: \${{ steps.deployment.outputs.page_url }}\n" in deployJob)
        //language=yaml
        assertTrue("      - id: deployment\n        uses: actions/deploy-pages@" in deployJob)
    }

    @JUnitTest
    fun `the workflow names the Pages source and the command that sets it`() {
        assertTrue("gh api -X POST repos/SpartanLaboratories/SpartanLabsBuildFramework/pages -f build_type=workflow" in file)
        assertTrue("Settings > Pages > Build and deployment > Source: GitHub Actions" in file)
    }
}
