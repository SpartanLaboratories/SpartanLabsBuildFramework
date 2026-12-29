package com.spartanlabs.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.time.Duration
//endregion

/**
 * The constants this repository's conventions and its modules' scripts share: the toolchain and bytecode levels, the
 * paths the conventions read under the root project directory, the task, repository and system-property names they set,
 * and the values of the published modules' POMs and API reference.
 */
object RepositoryBuild {
    //region compilation
    /** The JDK release that compiles and tests every module, whatever JDK starts Gradle. */
    const val JDK_TOOLCHAIN: Int = 21

    /**
     * The Java release a Gradle plugin module's bytecode targets: Gradle 9 runs on Java 17 or newer, so the plugin
     * modules' published variants declare 17.
     */
    const val PLUGIN_MODULE_JAVA_FLOOR: Int = 17

    /**
     * The oldest Kotlin whose compiler reads a plugin module's classes: the one Gradle 9.7.1 embeds and compiles a
     * library's scripts with. The modules state it as `spartanBuild.kotlinFloor`, which sets their language and API
     * version. It is written here and not read from `embeddedKotlinVersion`: a floor is a promise, which a change of
     * the wrapper must not move.
     */
    const val PLUGIN_MODULE_KOTLIN_FLOOR: String = "2.4.0"

    /**
     * The Java release a multiplatform library's bytecode targets and its published JVM variants declare: a Java 11
     * consumer reads them.
     */
    const val MULTIPLATFORM_LIBRARY_JAVA_FLOOR: Int = 11

    /**
     * The language and API version a multiplatform library compiles at: its class metadata, 2.3.0, is read by a Kotlin
     * 2.2.0 compiler, the oldest the markers promise to; the standard library they publish is `markers-kotlin-stdlib` of
     * `gradle/build.versions.toml`, at the version `markers-kotlin`.
     */
    const val MULTIPLATFORM_LIBRARY_KOTLIN: String = "2.3"

    /**
     * The detekt configuration file a multiplatform library builds upon, relative to the root project directory: the
     * framework's baseline, shipped in `build-base`'s resources. detekt fails a run on a listed file that does not
     * exist.
     */
    const val DETEKT_BASELINE_PATH: String = "build-base/src/main/resources/META-INF/spartanlabs/detekt-baseline.yml"

    /**
     * The framework's own opt-in marker, declared in `build-base`: what it marks may change in a minor release, so the
     * binary-compatibility validator leaves it out of every plugin module's API dump.
     */
    const val EXPERIMENTAL_MARKER: String = "com.spartanlabs.build.ExperimentalSpartanBuildApi"
    //endregion

    //region publication and API reference
    /**
     * The task name `dokkaGeneratePublicationHtml`: the Dokka task whose output is a Kotlin module's javadoc jar and,
     * at the root, the aggregated API reference.
     */
    const val DOKKA_PUBLICATION_TASK: String = "dokkaGeneratePublicationHtml"

    /**
     * The name of the file repository in each published module's build directory that the tests resolve the module's
     * publications from. Gradle names its publish tasks after it: `publishAllPublicationsToTestRepository`.
     */
    const val TEST_REPOSITORY_NAME: String = "test"

    /**
     * The repository's address on GitHub: the POM's URL and its SCM URL, and the base of Dokka's source links. In
     * `markers-core`'s POM the two SCM connection strings are written out in [organizationDefaults] and do not follow
     * this constant.
     */
    const val REPOSITORY_URL: String = "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework"

    /** The year of the first release, which every module's POM names. */
    const val INCEPTION_YEAR: String = "2026"

    /** The branch Dokka's source links point at. */
    const val SOURCE_BRANCH: String = "main"

    /** The footer of every page of the API reference. */
    //language=HTML
    const val DOKKA_FOOTER: String = "&copy; 2026 Spartan Laboratories"

    /** The organization's Dokka stylesheet, relative to the root project directory (R-104). */
    const val DOKKA_STYLESHEET_PATH: String = "docs/dokka/styles/dokka-styles.css"

    /** The organization's logo, a Dokka custom asset, relative to the root project directory (R-104). */
    const val BRAND_LOGO_PATH: String = "docs/brand/spartan-laboratories-logo.png"
    //endregion

    //region tests
    /** The package every test-set package sits under: `com.spartanlabs.testing.<set>`. */
    const val TEST_PACKAGE_ROOT: String = "com.spartanlabs.testing"

    /**
     * The system property that gives a nested-build test task the one TestKit directory of the whole build, which is
     * also the nested builds' Gradle user home. A contract with the TestKit harness.
     */
    const val TESTKIT_HOME_PROPERTY: String = "buildframework.testkit.home"

    /**
     * The system property that gives a nested-build test task the module's directory for generated projects. A
     * contract with the TestKit harness.
     */
    const val TESTKIT_PROJECTS_PROPERTY: String = "buildframework.testkit.projects"

    /** How long a task that starts nested builds may run: room for a cold TestKit home on a slow network. */
    val NESTED_BUILD_TIMEOUT: Duration = Duration.ofMinutes(30)
    //endregion
}
