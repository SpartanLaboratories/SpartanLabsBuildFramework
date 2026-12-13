package com.spartanlabs.testing.support.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/**
 * The two sample builds that put `build-logic`'s conventions under nested-build test, each the smallest module that has
 * the behaviour it shows. A sample is written beside a copy of `build-logic` ([BuildLogicSource]) and includes it, as
 * the repository's own settings do; it holds every file it needs and nothing of the JDK.
 */
internal object ConventionSamples {

    /**
     * The settings of a sample: the repository's root settings in small, with the copy of `build-logic` included, Maven
     * Central alone for plugins and dependencies, a build that fails on a project repository, and the catalog
     * `buildLibs`. It is written out here, not rendered from a plugin source: the conventions come from an included
     * build, and a settings text that mirrors the root's is the point of the sample.
     *
     * @param rootProjectName the root project's name, written into the text as it is given.
     * @return the settings text.
     */
    fun settings(rootProjectName: String): String =
        //language=kotlin
        """
        pluginManagement {
            includeBuild("build-logic")
            repositories { mavenCentral() }
        }

        dependencyResolutionManagement {
            repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
            repositories { mavenCentral() }
            versionCatalogs {
                create("buildLibs") { from(files("gradle/build.versions.toml")) }
            }
        }

        rootProject.name = "$rootProjectName"
        """.trimIndent() + "\n"

    /**
     * Sample one, an unpublished Kotlin module named `kotlin-module`: it applies `buildframework.kotlin-jvm`,
     * `buildframework.test-sets` and `buildframework.nested-build-tests` and declares the integration and nonfunctional
     * sets. It holds one main class, `sample.Greeter`, a test class in each declared set's package and one in the
     * package of the component set, which it does not declare, and it reports what `runtimeClasspath` and
     * `testRuntimeClasspath` resolve to.
     *
     * @return the sample.
     */
    fun kotlinModule(): SampleProject =
        SampleProject.EMPTY
            .withFile(SampleProject.SETTINGS_FILE, settings("kotlin-module"))
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, GRADLE_PROPERTIES)
            .withFile(SampleProject.BUILD_SCRIPT_FILE, KOTLIN_MODULE_SCRIPT)
            .withResolutionReport(listOf("runtimeClasspath", "testRuntimeClasspath"))
            .withFile("src/main/kotlin/sample/Greeter.kt", GREETER)
            .withFile(
                "src/test/kotlin/com/spartanlabs/testing/integration/sample/GreeterIntegrationTest.kt",
                nestedBuildTest("integration", "GreeterIntegrationTest"),
            )
            .withFile(
                "src/test/kotlin/com/spartanlabs/testing/nonfunctional/sample/GreeterNonFunctionalTest.kt",
                nestedBuildTest("nonfunctional", "GreeterNonFunctionalTest"),
            )
            .withFile(
                "src/test/kotlin/com/spartanlabs/testing/component/sample/GreeterComponentTest.kt",
                greeterTest("component", "GreeterComponentTest"),
            )

    /**
     * Sample two, a Gradle plugin module named `sample-plugin` in the group `sample.conventions` at `1.0.0-SNAPSHOT`: it
     * applies `buildframework.plugin-module` and `buildframework.publication` and registers one plugin,
     * `sample.conventions.greeter`. It holds the plugin's documented class and the two files the publication's Dokka
     * theme copies from the root project directory, as placeholders. It holds no detekt baseline: no build of the sample
     * runs detekt.
     *
     * @return the sample.
     */
    fun pluginModule(): SampleProject =
        SampleProject.EMPTY
            .withFile(SampleProject.SETTINGS_FILE, settings("sample-plugin"))
            // The publication convention reads the group and the version once, when it is applied.
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, GRADLE_PROPERTIES + "group=sample.conventions\nversion=1.0.0-SNAPSHOT\n")
            .withFile(SampleProject.BUILD_SCRIPT_FILE, PLUGIN_MODULE_SCRIPT)
            .withFile("src/main/kotlin/sample/conventions/GreeterPlugin.kt", GREETER_PLUGIN)
            // Dokka copies both theme files without reading them, so a text placeholder is enough.
            .withFile("docs/dokka/styles/dokka-styles.css", "/* placeholder */\n")
            .withFile("docs/brand/spartan-laboratories-logo.png", "placeholder\n")

    // The default properties of a sample and the entries of the repository's root gradle.properties that the
    // conventions read.
    private const val GRADLE_PROPERTIES: String =
        //language=Properties
        SampleProject.GRADLE_PROPERTIES +
            "kotlin.stdlib.default.dependency=false\n" +
            "org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled\n" +
            "org.jetbrains.dokka.experimental.gradle.pluginMode.noWarn=true\n"

    //language=kotlin
    private val KOTLIN_MODULE_SCRIPT: String = """
        import com.spartanlabs.buildlogic.TestSet

        plugins {
            id("buildframework.kotlin-jvm")
            id("buildframework.test-sets")
            id("buildframework.nested-build-tests")
        }

        testSets { declare(TestSet.INTEGRATION, TestSet.NONFUNCTIONAL) }
        """.trimIndent() + "\n"

    //language=kotlin
    private val GREETER: String = """
        package sample

        class Greeter { fun greet(name: String): String = "Hello, " + name }
        """.trimIndent() + "\n"

    // A test class of a set whose task starts nested builds: the method `greets`, and the method
    // `theNestedBuildPropertiesAreSet`, which fails the set's task when buildframework.nested-build-tests did not give
    // the task the two TestKit system properties. It replaces the backslashes that the two paths have on Windows, so that
    // one comparison serves every system.
    private fun nestedBuildTest(set: String, className: String): String =
        //language=kotlin
        """
        package com.spartanlabs.testing.$set.sample

        import kotlin.test.Test
        import kotlin.test.assertEquals
        import kotlin.test.assertTrue
        import sample.Greeter

        class $className {
            @Test
            fun greets() {
                assertEquals("Hello, $set", Greeter().greet("$set"))
            }

            @Test
            fun theNestedBuildPropertiesAreSet() {
                val home = System.getProperty("buildframework.testkit.home").orEmpty().replace('\\', '/')
                val projects = System.getProperty("buildframework.testkit.projects").orEmpty().replace('\\', '/')
                assertTrue(home.endsWith("build/testkit/home"), home)
                assertTrue(projects.endsWith("build/testkit/projects"), projects)
            }
        }
        """.trimIndent() + "\n"

    // A test class with the one method `greets`, in the package of the set given.
    private fun greeterTest(set: String, className: String): String =
        //language=kotlin
        """
        package com.spartanlabs.testing.$set.sample

        import kotlin.test.Test
        import kotlin.test.assertEquals
        import sample.Greeter

        class $className {
            @Test
            fun greets() {
                assertEquals("Hello, $set", Greeter().greet("$set"))
            }
        }
        """.trimIndent() + "\n"

    //language=kotlin
    private val PLUGIN_MODULE_SCRIPT: String = """
        plugins {
            id("buildframework.plugin-module")
            id("buildframework.publication")
        }

        gradlePlugin {
            plugins {
                register("greeter") {
                    id = "sample.conventions.greeter"
                    implementationClass = "sample.conventions.GreeterPlugin"
                }
            }
        }

        mavenPublishing {
            pom {
                name.set("Sample plugin")
                description.set("The Gradle plugin module of the conventions' integration test.")
            }
        }
        """.trimIndent() + "\n"

    // Explicit API mode is on, and Dokka reports every undocumented declaration and fails on a warning.
    //language=kotlin
    private val GREETER_PLUGIN: String = """
        package sample.conventions

        import org.gradle.api.Plugin
        import org.gradle.api.Project

        /** The plugin of the conventions' integration test; applying it does nothing. */
        public class GreeterPlugin : Plugin<Project> {
            /** Does nothing. */
            override fun apply(target: Project) {
            }
        }
        """.trimIndent() + "\n"
}
