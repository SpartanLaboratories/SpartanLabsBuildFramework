package com.spartanlabs.testing.support.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

/**
 * The five sample builds that put `build-logic`'s conventions under nested-build test, each the smallest module that
 * has the behaviour it shows. A sample is written beside a copy of `build-logic` ([BuildLogicSource]) and includes it,
 * as the repository's own settings do; it holds every file it needs and nothing of the JDK. The Kotlin module and the
 * Gradle plugin module take the framework's plugins from a release, as this repository's modules do, and `build-logic`
 * gives them only what no release does.
 */
internal object ConventionSamples {

    //region the release
    /** The system property that names the release this build runs on; `integrationTest` and `nonfunctionalTest` set it. */
    internal const val RELEASE_VERSION_PROPERTY: String = "buildframework.release.version"

    /**
     * The release of the framework this build runs on, for a sample that takes the framework from a release.
     *
     * @throws IllegalStateException if [RELEASE_VERSION_PROPERTY] is not set.
     */
    internal val releaseVersion: String
        get() = checkNotNull(System.getProperty(RELEASE_VERSION_PROPERTY)) {
            "System property $RELEASE_VERSION_PROPERTY is not set; run the test through integrationTest or nonfunctionalTest"
        }
    //endregion

    //region settings
    /**
     * The settings of a sample: the repository's root settings in small, with the copy of `build-logic` included, Maven
     * Central alone for plugins and dependencies, a build that fails on a project repository, the catalog `buildLibs`
     * and, for a sample that takes the framework from a release, that release's catalog as `spartan`.
     *
     * @param rootProjectName the root project's name, written into the text as it is given.
     * @param releaseVersion the release whose catalog the settings import, `null` for none.
     * @return the settings text.
     */
    fun settings(rootProjectName: String, releaseVersion: String? = null): String =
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
                create("buildLibs") { from(files("gradle/build.versions.toml")) }${spartanImport(releaseVersion)}
            }
        }

        rootProject.name = "$rootProjectName"
        """.trimIndent() + "\n"

    // The line that imports the release's catalog, at the indentation of the settings text above; empty without a release.
    private fun spartanImport(releaseVersion: String?): String =
        releaseVersion
            ?.let { "\n" + " ".repeat(16) + "create(\"spartan\") { from(\"io.github.spartanlaboratories:build-catalog:$it\") }" }
            .orEmpty()
    //endregion

    //region samples
    /**
     * Sample one, an unpublished Kotlin module named `kotlin-module`: it applies the JVM library plugin of the
     * framework's release [releaseVersion] and then `buildframework.nested-build-tests`, and names the integration,
     * nonfunctional and end-to-end sets with `declareTestSets`. It holds one documented main class, `sample.Greeter`, a
     * test class in the packages of the integration and nonfunctional sets, none in that of the end-to-end set, so its
     * task has no test to select, and one in the package of the component set, which it does not name.
     *
     * @param releaseVersion the release of the framework the sample takes the plugin from.
     * @return the sample.
     */
    fun kotlinModule(releaseVersion: String): SampleProject =
        SampleProject.EMPTY
            .withFile(SampleProject.SETTINGS_FILE, settings("kotlin-module", releaseVersion))
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, GRADLE_PROPERTIES)
            .withFile(SampleProject.BUILD_SCRIPT_FILE, KOTLIN_MODULE_SCRIPT)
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
     * Sample two, a Gradle plugin module named `sample-plugin` in the group `sample.conventions` at `1.0.0-SNAPSHOT`:
     * it applies `java-gradle-plugin`, the JVM library and publishing plugins of the framework's release
     * [releaseVersion], and then `buildframework.plugin-module` and `buildframework.test-repository`, as the
     * framework's own plugin modules do, and registers one plugin, `sample.conventions.greeter`. Beside its build files
     * it holds the plugin's documented class alone.
     *
     * @param releaseVersion the release of the framework the sample takes the two plugins from.
     * @return the sample.
     */
    fun pluginModule(releaseVersion: String): SampleProject =
        SampleProject.EMPTY
            .withFile(SampleProject.SETTINGS_FILE, settings("sample-plugin", releaseVersion))
            //language=Properties
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, GRADLE_PROPERTIES + "group=sample.conventions\nversion=1.0.0-SNAPSHOT\n")
            .withFile(SampleProject.BUILD_SCRIPT_FILE, PLUGIN_MODULE_SCRIPT)
            .withFile("src/main/kotlin/sample/conventions/GreeterPlugin.kt", GREETER_PLUGIN)

    /**
     * Sample three, a Kotlin Multiplatform library named `sample-library` in the group `sample.conventions`, with the
     * framework line at `1.0.0-SNAPSHOT` and the markers line at `2.0.0-SNAPSHOT`, which differ so that a publication
     * at the wrong one shows: it applies `buildframework.markers-line`, `buildframework.multiplatform-library`,
     * `buildframework.test-sets`, `buildframework.publication` and `buildframework.test-repository`, in that order,
     * sets its POM's name and description, and declares the component set. It holds one documented interface in its
     * shared sources, `sample.conventions.Greeter`; a test class in the package of the component set and one in that of
     * the gating set, which it does not declare; and the two files the publication's Dokka theme copies from the root
     * project directory, as placeholders. It has no JavaScript target, so its Gradle properties need no switch for one.
     *
     * @return the sample.
     */
    fun multiplatformLibrary(): SampleProject =
        SampleProject.EMPTY
            .withFile(SampleProject.SETTINGS_FILE, settings("sample-library"))
            // The publication convention reads the group and the version once, when it is applied.
            .withFile(
                SampleProject.GRADLE_PROPERTIES_FILE,
                //language=Properties
                GRADLE_PROPERTIES + "group=sample.conventions\nversion=1.0.0-SNAPSHOT\nmarkersVersion=2.0.0-SNAPSHOT\n",
            )
            .withFile(SampleProject.BUILD_SCRIPT_FILE, MULTIPLATFORM_LIBRARY_SCRIPT)
            .withFile("src/commonMain/kotlin/sample/conventions/Greeter.kt", GREETER_API)
            .withFile(
                "src/jvmTest/kotlin/com/spartanlabs/testing/component/sample/GreeterComponentTest.kt",
                greeterApiTest("component", "GreeterComponentTest"),
            )
            .withFile(
                "src/jvmTest/kotlin/com/spartanlabs/testing/gating/sample/GreeterGatingTest.kt",
                greeterApiTest("gating", "GreeterGatingTest"),
            )
            // Dokka copies both theme files without reading them, so a text placeholder is enough.
            .withFile("docs/dokka/styles/dokka-styles.css", "/* placeholder */\n")
            .withFile("docs/brand/spartan-laboratories-logo.png", "placeholder\n")

    /**
     * Sample four, two Kotlin Multiplatform libraries `a` and `b` under a root project `sample-modules`, in the group
     * `sample.conventions` at `1.0.0-SNAPSHOT`: each applies `buildframework.multiplatform-library`,
     * `buildframework.publication` and `buildframework.test-repository`, so that one build can publish each module to a
     * repository of its own. Neither applies `buildframework.markers-line`, so the build's `version` is theirs and
     * `-Pversion` sets it. The root project applies no plugin. It holds one documented interface in each module's shared
     * sources, `sample.conventions.a.Greeter` and `sample.conventions.b.Greeter`, and, at the root, the two files the
     * publication's Dokka theme copies from the root project directory, as placeholders.
     *
     * @return the sample.
     */
    fun publishingModules(): SampleProject =
        listOf("a", "b").fold(
            SampleProject.EMPTY
                //language=kotlin
                .withFile(SampleProject.SETTINGS_FILE, settings("sample-modules") + "include(\"a\", \"b\")\n")
                // The publication convention reads the group and the version once, when it is applied.
                //language=Properties
                .withFile(SampleProject.GRADLE_PROPERTIES_FILE, GRADLE_PROPERTIES + "group=sample.conventions\nversion=1.0.0-SNAPSHOT\n")
                // Dokka copies both theme files without reading them, so a text placeholder is enough.
                .withFile("docs/dokka/styles/dokka-styles.css", "/* placeholder */\n")
                .withFile("docs/brand/spartan-laboratories-logo.png", "placeholder\n"),
        ) { sample, module ->
            sample
                .withFile("$module/${SampleProject.BUILD_SCRIPT_FILE}", publishingModuleScript(module))
                .withFile("$module/src/commonMain/kotlin/sample/conventions/$module/Greeter.kt", moduleGreeter(module))
        }

    /**
     * Sample five, the multiplatform library `sample-library` and its check module `sample-library-commoncheck` under a
     * root project `sample-check`: the library applies `buildframework.markers-line` and
     * `buildframework.multiplatform-library` and holds one documented interface in its shared sources,
     * `sample.conventions.Greeter`; the check module applies `buildframework.common-check` alone and has no source of
     * its own. The root project applies no plugin. Its Gradle properties switch the Kotlin plugin's warning for a
     * JavaScript target with no environment off, as the repository's do.
     *
     * @return the sample.
     */
    fun commonCheck(): SampleProject =
        SampleProject.EMPTY
            .withFile(
                SampleProject.SETTINGS_FILE,
                //language=kotlin
                settings("sample-check") + "include(\"sample-library\", \"sample-library-commoncheck\")\n",
            )
            .withFile(
                SampleProject.GRADLE_PROPERTIES_FILE,
                //language=Properties
                GRADLE_PROPERTIES + "group=sample.conventions\nversion=1.0.0-SNAPSHOT\nmarkersVersion=2.0.0-SNAPSHOT\n" +
                    "kotlin.suppressGradlePluginWarnings=JsEnvironmentNotChosenExplicitly\n",
            )
            .withFile("sample-library/${SampleProject.BUILD_SCRIPT_FILE}", CHECKED_LIBRARY_SCRIPT)
            .withFile("sample-library/src/commonMain/kotlin/sample/conventions/Greeter.kt", GREETER_API)
            .withFile("sample-library-commoncheck/${SampleProject.BUILD_SCRIPT_FILE}", CHECK_MODULE_SCRIPT)
    //endregion

    //region Gradle properties, scripts and sources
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
        import com.spartanlabs.buildlogic.declareTestSets

        plugins {
            alias(spartan.plugins.build.jvm.library)
            id("buildframework.nested-build-tests")
        }

        dependencies { implementation(kotlin("stdlib")) }

        declareTestSets(TestSet.INTEGRATION, TestSet.NONFUNCTIONAL, TestSet.E2E)
        """.trimIndent() + "\n"

    // The release's plugin turns explicit API mode on.
    //language=kotlin
    private val GREETER: String = """
        package sample

        /** Greets by name. */
        public class Greeter {
            /** Returns a greeting for [name]. */
            public fun greet(name: String): String = "Hello, " + name
        }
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
            `java-gradle-plugin`
            alias(spartan.plugins.build.jvm.library)
            alias(spartan.plugins.build.publishing)
            id("buildframework.plugin-module")
            id("buildframework.test-repository")
        }

        spartanBuild {
            javaFloor = 17
            kotlinFloor = "2.4.0"
            repository { url = "https://github.com/example/sample" }
            pom { description = "The Gradle plugin module of the conventions' integration test." }
            apiDocs { footer = "Sample" }
        }

        gradlePlugin {
            plugins {
                register("greeter") {
                    id = "sample.conventions.greeter"
                    implementationClass = "sample.conventions.GreeterPlugin"
                }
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

    //language=kotlin
    private val MULTIPLATFORM_LIBRARY_SCRIPT: String = """
        import com.spartanlabs.buildlogic.TestSet

        plugins {
            id("buildframework.markers-line")
            id("buildframework.multiplatform-library")
            id("buildframework.test-sets")
            id("buildframework.publication")
            id("buildframework.test-repository")
        }

        mavenPublishing {
            pom {
                name.set("Sample library")
                description.set("The multiplatform library of the conventions' integration test.")
            }
        }

        testSets { declare(TestSet.COMPONENT) }
        """.trimIndent() + "\n"

    // A module of the publishing-modules sample, with its POM's name and description.
    private fun publishingModuleScript(module: String): String =
        //language=kotlin
        """
        plugins {
            id("buildframework.multiplatform-library")
            id("buildframework.publication")
            id("buildframework.test-repository")
        }

        mavenPublishing {
            pom {
                name.set("Sample module $module")
                description.set("A module of the publishing-modules sample.")
            }
        }
        """.trimIndent() + "\n"

    // The shared API of a module of the publishing-modules sample.
    private fun moduleGreeter(module: String): String =
        //language=kotlin
        """
        package sample.conventions.$module

        /** Greets by name: the shared API of a module of the publishing-modules sample. */
        public interface Greeter {
            /** Returns a greeting for [name]. */
            public fun greet(name: String): String
        }
        """.trimIndent() + "\n"

    //language=kotlin
    private val CHECKED_LIBRARY_SCRIPT: String = """
        plugins {
            id("buildframework.markers-line")
            id("buildframework.multiplatform-library")
        }
        """.trimIndent() + "\n"

    //language=kotlin
    private val CHECK_MODULE_SCRIPT: String = """
        plugins {
            id("buildframework.common-check")
        }
        """.trimIndent() + "\n"

    // Explicit API mode is on, and Dokka reports every undocumented declaration and fails on a warning.
    //language=kotlin
    private val GREETER_API: String = """
        package sample.conventions

        /** Greets by name: the shared API of the conventions' multiplatform sample. */
        public interface Greeter {
            /** Returns a greeting for [name]. */
            public fun greet(name: String): String
        }
        """.trimIndent() + "\n"

    // A test class with the one method `greets`, which implements the shared API, in the package of the set given.
    private fun greeterApiTest(set: String, className: String): String =
        //language=kotlin
        """
        package com.spartanlabs.testing.$set.sample

        import kotlin.test.Test
        import kotlin.test.assertEquals
        import sample.conventions.Greeter

        class $className {
            private val greeter = object : Greeter {
                override fun greet(name: String): String = "Hello, " + name
            }

            @Test
            fun greets() {
                assertEquals("Hello, $set", greeter.greet("$set"))
            }
        }
        """.trimIndent() + "\n"
    //endregion
}
