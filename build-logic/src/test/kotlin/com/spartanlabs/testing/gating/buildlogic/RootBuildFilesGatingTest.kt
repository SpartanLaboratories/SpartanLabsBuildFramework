package com.spartanlabs.testing.gating.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.testing.support.buildlogic.readRepositoryFile
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.MavenPublishBaseExtension
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.StringReader
import java.util.Properties
import java.util.jar.JarFile
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the root files: `gradle.properties` declares the group, the two version lines, the build's switches,
 * Gradle's retries of a failing repository and how long a release waits for Maven Central, by a name the Maven publish
 * plugin on the build's classpath knows; the wrapper names Gradle 9.7.1 with a checksum; the root settings include
 * build-logic alone as a build and each module as a project, name the root project, never name the Gradle Plugin
 * Portal and resolve from Maven Central alone, failing on a project repository; the root script's `check` runs
 * build-logic's, its Dokka aggregate has each published module with an API reference, the repository's name, no module
 * version, `failOnWarning`, the organization's theme and footer, and it has a task for each test set that starts nested
 * builds, and its `integrationTest` and `nonfunctionalTest` depend on build-logic's; the root settings import
 * `buildLibs`, and build-logic's both catalog files; the script of `markers-core-commoncheck` applies
 * `buildframework.common-check`, which is all that compiles the markers for JavaScript; `.gitignore` keeps the `build`
 * directories under `src/main` and `src/test`; `.gitattributes` keeps `gradlew` at LF, batch files at CRLF and the jar
 * binary.
 */
class RootBuildFilesGatingTest {

    // A version as the build writes it: major.feature.minorchange, with an optional letter and an optional -SNAPSHOT.
    //language=RegExp
    private val versionLine = Regex("""\d+\.\d+\.\d+[a-z]?(-SNAPSHOT)?""")

    private fun properties(path: String): Properties =
        Properties().apply { load(StringReader(readRepositoryFile(path))) }

    //region gradle.properties and the wrapper
    @JUnitTest
    fun `gradle properties declares the group and the two version lines`() {
        val properties = properties("gradle.properties")

        assertEquals("io.github.spartanlaboratories", properties.getProperty("group"))
        listOf("version", "markersVersion").forEach { key ->
            val value = properties.getProperty(key).orEmpty()
            assertTrue(versionLine.matches(value), "$key=$value is not Major.Feature.MinorChange[letter][-SNAPSHOT]")
        }
    }

    @JUnitTest
    fun `gradle properties sets the build's switches`() {
        val properties = properties("gradle.properties")

        assertEquals("false", properties.getProperty("kotlin.stdlib.default.dependency"))
        assertEquals("true", properties.getProperty("org.gradle.configuration-cache"))
        assertEquals("false", properties.getProperty("org.gradle.java.installations.auto-download"))
        assertEquals("V2Enabled", properties.getProperty("org.jetbrains.dokka.experimental.gradle.pluginMode"))
        assertEquals("true", properties.getProperty("org.jetbrains.dokka.experimental.gradle.pluginMode.noWarn"))
        assertEquals("JsEnvironmentNotChosenExplicitly", properties.getProperty("kotlin.suppressGradlePluginWarnings"))
    }

    @JUnitTest
    fun `gradle properties widens Gradle's retries of a failing repository`() {
        val properties = properties("gradle.properties")

        assertEquals("5", properties.getProperty("systemProp.org.gradle.internal.repository.max.tentatives"))
        assertEquals("2000", properties.getProperty("systemProp.org.gradle.internal.repository.initial.backoff"))
    }

    @JUnitTest
    fun `gradle properties gives a release an hour for Maven Central's validation`() {
        assertEquals("3600", properties("gradle.properties").getProperty("SONATYPE_CLOSE_TIMEOUT_SECONDS"))
    }

    @JUnitTest
    fun `the Maven publish plugin names each Sonatype property gradle properties sets`() {
        val set = properties("gradle.properties").stringPropertyNames().filter { it.startsWith("SONATYPE_") }
        val plugin = File(MavenPublishBaseExtension::class.java.protectionDomain.codeSource.location.toURI())
        // A class file holds each string it uses as it is, so a property the plugin reads by name is in one of them.
        val classes = JarFile(plugin).use { jar ->
            jar.entries().asSequence().filter { it.name.endsWith(".class") }
                .map { entry -> jar.getInputStream(entry).use { String(it.readBytes(), Charsets.ISO_8859_1) } }.toList()
        }

        assertTrue(set.isNotEmpty(), "gradle.properties sets no Sonatype property")
        set.forEach { name -> assertTrue(classes.any { name in it }, "no class of ${plugin.name} names $name") }
    }

    @JUnitTest
    fun `the wrapper names Gradle 9_7_1 and a distribution checksum`() {
        val properties = properties("gradle/wrapper/gradle-wrapper.properties")

        assertTrue(properties.getProperty("distributionUrl").orEmpty().endsWith("/gradle-9.7.1-bin.zip"))
        assertTrue(properties.getProperty("distributionSha256Sum").orEmpty().isNotBlank())
    }
    //endregion

    //region the settings files
    @JUnitTest
    fun `the root settings include build-logic alone and name the root project`() {
        val settings = readRepositoryFile("settings.gradle.kts")

        assertEquals(
            listOf("build-logic"),
            // The path of each includeBuild("...") call.
            //language=RegExp
            Regex("""includeBuild\("([^"]+)"\)""").findAll(settings).map { it.groupValues[1] }.toList(),
        )
        // The root project's name assignment, with any spacing around the =.
        //language=RegExp
        assertTrue(Regex("""rootProject\.name\s*=\s*"SpartanLabsBuildFramework"""").containsMatchIn(settings))
    }

    @JUnitTest
    fun `the root settings include each module of the repository`() {
        val settings = readRepositoryFile("settings.gradle.kts")

        assertEquals(
            listOf(
                "acceptance-tests", "build-base", "build-catalog", "build-jvm-library", "build-publishing", "markers-core",
                "markers-core-commoncheck", "test-harness",
            ),
            // The parenthesis follows `include` at once, so an includeBuild(...) is not a match.
            //language=RegExp
            Regex("""include\("([^"]+)"\)""").findAll(settings).map { it.groupValues[1] }.toList(),
        )
    }

    @JUnitTest
    fun `the root settings name no Gradle Plugin Portal`() {
        assertFalse("gradlePluginPortal()" in readRepositoryFile("settings.gradle.kts"))
    }

    @JUnitTest
    fun `the root settings fail on a project repository and resolve from Maven Central alone`() {
        val settings = readRepositoryFile("settings.gradle.kts")

        // The repositories mode set to FAIL_ON_PROJECT_REPOS, with any spacing around the =.
        //language=RegExp
        assertTrue(Regex("""repositoriesMode\s*=\s*RepositoriesMode\.FAIL_ON_PROJECT_REPOS""").containsMatchIn(settings))
        // The body of each repositories { } block: pluginManagement's, then dependencyResolutionManagement's. The
        // pattern ends at the first closing brace; neither block nests one.
        //language=RegExp
        val repositoryBlocks = Regex("""repositories\s*\{([^}]*)}""").findAll(settings).map { it.groupValues[1].trim() }.toList()
        assertEquals(listOf("mavenCentral()", "mavenCentral()"), repositoryBlocks)
    }

    @JUnitTest
    fun `the root settings import gradle build versions as buildLibs`() {
        assertTrue(
            // The buildLibs catalog created from gradle/build.versions.toml, at the start of its block.
            //language=RegExp
            Regex("""create\("buildLibs"\)\s*\{\s*from\(files\("gradle/build\.versions\.toml"\)\)""")
                .containsMatchIn(readRepositoryFile("settings.gradle.kts")),
        )
    }

    @JUnitTest
    fun `build-logic's settings import libs and buildLibs from the two catalog files`() {
        val settings = readRepositoryFile("build-logic/settings.gradle.kts")

        assertTrue(
            // The libs catalog created from ../gradle/libs.versions.toml, at the start of its block.
            //language=RegExp
            Regex("""create\("libs"\)\s*\{\s*from\(files\("\.\./gradle/libs\.versions\.toml"\)\)""").containsMatchIn(settings),
        )
        assertTrue(
            // The buildLibs catalog created from ../gradle/build.versions.toml, at the start of its block.
            //language=RegExp
            Regex("""create\("buildLibs"\)\s*\{\s*from\(files\("\.\./gradle/build\.versions\.toml"\)\)""")
                .containsMatchIn(settings),
        )
    }
    //endregion

    //region the root build script
    @JUnitTest
    fun `the root check depends on build-logic's check`() {
        assertTrue(
            // `tasks.named("check") { dependsOn(gradle.includedBuild("build-logic").task(":check"))`, with any white
            // space around its opening brace. The pattern matches the block as the script has it, so a reformatted
            // block fails this test.
            //language=RegExp
            Regex("""tasks\.named\("check"\)\s*\{\s*dependsOn\(gradle\.includedBuild\("build-logic"\)\.task\(":check"\)\)""")
                .containsMatchIn(readRepositoryFile("build.gradle.kts")),
        )
    }

    @JUnitTest
    fun `the root script has a task for each set that starts nested builds`() {
        // The names of the list whose items are registered as tasks. The pattern matches the loop as the script has it, so
        // a reformatted loop fails this test.
        //language=RegExp
        val names = Regex("""listOf\(([^)]+)\)\.forEach \{ setTask ->\s+tasks\.register\(setTask\)""")
            .find(readRepositoryFile("build.gradle.kts"))?.groupValues?.get(1).orEmpty()

        assertEquals(TestSet.nestedBuildTaskNames, names.split(", ").map { it.trim('"') }.toSet())
    }

    @JUnitTest
    fun `the root integrationTest depends on build-logic's integrationTest`() {
        assertTrue(
            // `tasks.named("integrationTest") { dependsOn(gradle.includedBuild("build-logic").task(":integrationTest"))`,
            // with any white space around its opening brace and the dependency as the block's first statement. The
            // pattern matches the block as the script has it, so a reformatted block fails this test.
            //language=RegExp
            Regex("""tasks\.named\("integrationTest"\)\s*\{\s*dependsOn\(gradle\.includedBuild\("build-logic"\)\.task\(":integrationTest"\)\)""")
                .containsMatchIn(readRepositoryFile("build.gradle.kts")),
        )
    }

    @JUnitTest
    fun `the root nonfunctionalTest depends on build-logic's nonfunctionalTest`() {
        assertTrue(
            // `tasks.named("nonfunctionalTest") { dependsOn(gradle.includedBuild("build-logic").task(":nonfunctionalTest"))`,
            // with any white space around its opening brace and the dependency as the block's first statement. The
            // pattern matches the block as the script has it, so a reformatted block fails this test.
            //language=RegExp
            Regex("""tasks\.named\("nonfunctionalTest"\)\s*\{\s*dependsOn\(gradle\.includedBuild\("build-logic"\)\.task\(":nonfunctionalTest"\)\)""")
                .containsMatchIn(readRepositoryFile("build.gradle.kts")),
        )
    }

    @JUnitTest
    fun `the root Dokka aggregate has the repository's name, no module version, failOnWarning, the theme and the footer`() {
        val build = readRepositoryFile("build.gradle.kts")

        listOf(
            """moduleName.set("SpartanLabsBuildFramework")""",
            "moduleVersion.unsetConvention()",
            "dokkaPublications.configureEach { failOnWarning.set(true) }",
            """customStyleSheets.from(file("docs/dokka/styles/dokka-styles.css"))""",
            """customAssets.from(file("docs/brand/spartan-laboratories-logo.png"))""",
            """footerMessage.set("&copy; 2026 Spartan Laboratories")""",
        ).forEach { assertTrue(it in build, it) }
    }

    @JUnitTest
    fun `the root Dokka aggregate has each published module with an API reference`() {
        assertEquals(
            listOf(":build-base", ":build-jvm-library", ":build-publishing", ":markers-core"),
            // The project path of each dokka(project("...")) dependency of the aggregate.
            //language=RegExp
            Regex("""dokka\(project\("([^"]+)"\)\)""").findAll(readRepositoryFile("build.gradle.kts"))
                .map { it.groupValues[1] }.toList(),
        )
    }
    //endregion

    //region the markers' check module
    @JUnitTest
    fun `markers-core-commoncheck applies buildframework common-check alone`() {
        val script = readRepositoryFile("markers-core-commoncheck/build.gradle.kts").lines().map(String::trim)
        // The lines of the plugins block, up to its closing brace, without the blank ones and the comments.
        val applied = script.dropWhile { it != "plugins {" }.drop(1).takeWhile { it != "}" }
            .filterNot { it.isEmpty() || it.startsWith("//") }

        assertEquals(listOf("""id("buildframework.common-check")"""), applied)
    }
    //endregion

    //region the Git files
    @JUnitTest
    fun `gitignore keeps the build directories under src main and src test`() {
        val lines = readRepositoryFile(".gitignore").lines().map(String::trim)

        val ignored = lines.indexOf("build/")
        assertTrue(ignored >= 0, "build/ is not ignored")
        listOf("!**/src/main/**/build/", "!**/src/test/**/build/").forEach { negation ->
            assertTrue(lines.indexOf(negation) > ignored, "$negation does not follow build/")
        }
    }

    @JUnitTest
    fun `gitattributes keeps gradlew at LF, batch files at CRLF and the jar binary`() {
        val lines = readRepositoryFile(".gitattributes").lines().map(String::trim)

        listOf("gradlew text eol=lf", "*.bat text eol=crlf", "*.jar binary").forEach { assertTrue(it in lines, it) }
    }

    //endregion
}
