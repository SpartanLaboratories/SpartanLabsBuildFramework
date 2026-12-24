package com.spartanlabs.testing.gating.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.build.REPOSITORY_PROPERTY
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the module's build script and its place in the build, read as text: the script applies the Kotlin/JVM,
 * test-set and nested-build conventions, in that order, and no publication convention, so the module is never
 * published; its end-to-end and nonfunctional sets publish the four framework-line modules to their test repositories
 * first, by each task's path, the same four the tests' repositories serve, read each test repository as an input and
 * receive the repository's root and the build's version as system properties; the end-to-end set reads the README as an
 * input; and the root settings include the module.
 */
class AcceptanceModuleGatingTest {

    // Read without carriage returns, so a checkout with Windows line endings gives the same text.
    private val script: String = repositoryDirectory.resolve("acceptance-tests/build.gradle.kts").readText().replace("\r", "")

    @JUnitTest
    fun `the script applies the three conventions in order and no publication convention`() {
        val plugins = script.substringAfter("plugins {").substringBefore("}")

        assertEquals(
            listOf("buildframework.kotlin-jvm", "buildframework.test-sets", "buildframework.nested-build-tests")
                .map { """id("$it")""" },
            plugins.lines().map { it.trim() }.filter { it.isNotEmpty() },
        )
        assertFalse("buildframework.publication" in script)
        assertFalse("maven-publish" in script)
    }

    @JUnitTest
    fun `the nested-build sets depend on the four modules' test publications`() {
        // The one group captures what stands between the list's parentheses: the quoted module names.
        //language=RegExp
        val frameworkModules = Regex("""val frameworkModules = listOf\(([^)]*)\)""").find(script)
            ?.groupValues?.get(1)?.split(",")?.map { it.trim().removeSurrounding("\"") }

        assertEquals(listOf("build-base", "build-catalog", "build-jvm-library", "build-publishing"), frameworkModules)
        assertEquals(AcceptanceRepositories.MODULES, frameworkModules)
        // ${'$'} writes a literal dollar sign, so the text holds the script's own template `$module`.
        assertTrue("""listOf("e2eTest", "nonfunctionalTest").forEach""" in script, script)
        assertTrue("""dependsOn(":${'$'}module:publishAllPublicationsToTestRepository")""" in script, script)
    }

    @JUnitTest
    fun `the nested-build sets read each test repository as an input and receive the root and the version`() {
        // The block of the nested-build sets: from its loop to the end of its region, before the gating tasks' block.
        val nestedBuildSets = script.substringAfter("""listOf("e2eTest", "nonfunctionalTest").forEach""")
            .substringBefore("//endregion")

        // As above, ${'$'} is a literal dollar sign: the lines hold the script's own `$module`.
        assertTrue("""inputs.dir(repositoryDir.dir("${'$'}module/build/test-repo"))""" in nestedBuildSets, nestedBuildSets)
        assertTrue(
            """.withPropertyName("published${'$'}module").withPathSensitivity(PathSensitivity.RELATIVE)""" in nestedBuildSets,
            nestedBuildSets,
        )
        assertTrue("""systemProperty("$REPOSITORY_PROPERTY", repositoryDir.asFile.absolutePath)""" in nestedBuildSets, nestedBuildSets)
        assertTrue(
            """systemProperty("${AcceptanceRepositories.VERSION_PROPERTY}", version.toString())""" in nestedBuildSets,
            nestedBuildSets,
        )
    }

    @JUnitTest
    fun `the end-to-end set reads the README as an input`() {
        val endToEndSet = script.substringAfter("""tasks.named<Test>("e2eTest")""", "").substringBefore("//endregion")

        assertTrue("""inputs.file(repositoryDir.file("README.md"))""" in endToEndSet, script)
    }

    @JUnitTest
    fun `the root settings include the module`() {
        val settings = repositoryDirectory.resolve("settings.gradle.kts").readText()

        assertTrue("""include("acceptance-tests")""" in settings)
    }
}
