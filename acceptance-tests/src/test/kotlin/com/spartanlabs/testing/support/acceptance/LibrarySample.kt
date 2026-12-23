package com.spartanlabs.testing.support.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.catalogVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

/**
 * The library the acceptance tests build: one module named `library`, group `sample.acceptance`, at `1.0.0-SNAPSHOT`,
 * that imports the framework's catalog as `spartan` and applies the JVM library and publishing plugins by alias, with
 * a value of its own for every setting it gives. Beside its sources it holds:
 *
 * - a source file with the violation of detekt's `SuspendFunSwallowedCancellation`, which the framework's own
 *   configuration refuses, and a `config/detekt/detekt.yml` of its own that switches the rule off;
 * - a declaration that carries its opt-in marker, which the API dump leaves out, beside one that does not;
 * - a gating test in the package its `packageSuffix` gives, and one in another package under the same root;
 * - a style sheet of its own for its API reference;
 * - a probe task, `reportConventions`, that writes the Kotlin language version, the API version, the JVM target and the
 *   explicit API mode it compiles with to [CONVENTIONS_FILE];
 * - the folder `core/src/main/kotlin` with a Kotlin file, which no project of the build owns, named in
 *   `spartanBuild.checks.umbrellaJars.modules` only while the Gradle property `umbrellaOn` is set;
 * - a run-time dependency at a `-SNAPSHOT` version, which no build resolves, only while the Gradle property
 *   `snapshotDependency` is set;
 * - a run-time dependency on [BARRED_MODULE], which holds no logging backend and which its logging-backend check
 *   bars, only while the Gradle property `barredOn` is set, from the repository [writeBarredModule] writes;
 * - a strict pin of `kotlin-stdlib` that its release-metadata check holds it to, at the version its dependency is
 *   pinned at, or at the Gradle property `pinnedKotlin` while that is set.
 *
 * Every public declaration of its main sources carries KDoc. Stateless: each call builds the sample anew.
 */
internal object LibrarySample {

    /** The library's project name, which is also its artifact. */
    internal const val NAME: String = "library"

    /** The library's group. */
    internal const val GROUP: String = "sample.acceptance"

    /** The library's version, as its `gradle.properties` writes it. */
    internal const val VERSION: String = "1.0.0-SNAPSHOT"

    /** The library's repository, from which the POM's address and SCM are derived. */
    internal const val REPOSITORY_URL: String = "https://github.com/SpartanLaboratories/AcceptanceSample"

    /** The library's own POM name. */
    internal const val POM_NAME: String = "Acceptance Sample"

    /** The library's own description. */
    internal const val DESCRIPTION: String = "A library that takes the build framework from its published files."

    /** The library's inception year. */
    internal const val INCEPTION_YEAR: String = "2025"

    /** The id of the library's developer, who is not the framework's default one. */
    internal const val DEVELOPER_ID: String = "acceptance-dev"

    /** The name of the library's developer. */
    internal const val DEVELOPER_NAME: String = "Acceptance Developer"

    /** The text at the foot of every page of the library's API reference. */
    internal const val FOOTER: String = "Acceptance sample footer"

    /** The library's opt-in marker, by its fully qualified name. */
    internal const val MARKER: String = "sample.library.ExperimentalSampleApi"

    /** The module the logging-backend check bars beside the framework's own. */
    internal const val BARRED_MODULE: String = "org.example:backend"

    /** The version of [BARRED_MODULE] in the repository [writeBarredModule] writes. */
    internal const val BARRED_VERSION: String = "1.0"

    /** The repository that serves [BARRED_MODULE], relative to the settings directory. */
    internal const val BARRED_REPOSITORY: String = "barred-repo"

    /** The test class of the library's gating set. */
    internal const val GATING_CLASS: String = "com.spartanlabs.testing.gating.library.LibraryGatingTest"

    /** A gating test class outside the package the library's `packageSuffix` gives. */
    internal const val OTHER_GATING_CLASS: String = "com.spartanlabs.testing.gating.other.OtherGatingTest"

    /** The library's style sheet for its API reference, relative to its directory. */
    internal const val STYLE_SHEET_FILE: String = "styles/library.css"

    /** The file the probe task writes, relative to the library's directory. */
    internal const val CONVENTIONS_FILE: String = "build/conventions.properties"

    /** The folder no project of the build owns, relative to the settings directory. */
    internal const val UNOWNED_FOLDER: String = "core"

    /** The library's own publishing repository, relative to its directory, when the sample has one. */
    internal const val OWN_REPOSITORY: String = "build/own-repo"

    /**
     * The library's dependency at a `-SNAPSHOT` version, which its script adds while the Gradle property
     * `snapshotDependency` is set.
     */
    internal const val SNAPSHOT_DEPENDENCY: String = "sample.acceptance:other:2.0-SNAPSHOT"

    /**
     * The settings statement that imports the framework's catalog as `spartan`, at [version].
     *
     * @param version the catalog's version; the build's by default.
     * @return the statement, for `dependencyResolutionManagement`.
     */
    internal fun catalogStatement(version: String = AcceptanceRepositories.version): String =
        //language=kotlin
        """versionCatalogs { create("spartan") { from("${AcceptanceRepositories.GROUP}:build-catalog:$version") } }"""

    // The repository of the barred module, the only source of its group.
    //language=kotlin
    private val BARRED_REPOSITORY_STATEMENT: String = """
        |repositories {
        |    exclusiveContent {
        |        forRepository { maven { name = "barred"; url = settingsDir.resolve("$BARRED_REPOSITORY").toURI() } }
        |        filter { includeGroup("${BARRED_MODULE.substringBefore(':')}") }
        |    }
        |}
        |""".trimMargin()

    /**
     * Writes the repository that serves [BARRED_MODULE] at [BARRED_VERSION]: a POM and a jar that holds one text file
     * and no logging backend. The files are written on the calling thread.
     *
     * @param settingsDirectory the library's settings directory, in which the repository is [BARRED_REPOSITORY].
     * @throws java.io.IOException if a file cannot be written.
     */
    internal fun writeBarredModule(settingsDirectory: Path) {
        val (group, artifact) = BARRED_MODULE.split(':')
        val directory = settingsDirectory.resolve(BARRED_REPOSITORY)
            .resolve(group.replace('.', '/')).resolve(artifact).resolve(BARRED_VERSION)
        Files.createDirectories(directory)
        Files.writeString(
            directory.resolve("$artifact-$BARRED_VERSION.pom"),
            //language=XML
            """
            |<?xml version="1.0" encoding="UTF-8"?>
            |<project xmlns="http://maven.apache.org/POM/4.0.0">
            |  <modelVersion>4.0.0</modelVersion>
            |  <groupId>$group</groupId>
            |  <artifactId>$artifact</artifactId>
            |  <version>$BARRED_VERSION</version>
            |</project>
            |""".trimMargin(),
        )
        ZipOutputStream(Files.newOutputStream(directory.resolve("$artifact-$BARRED_VERSION.jar"))).use { jar ->
            jar.putNextEntry(ZipEntry("backend.txt"))
            jar.write("not a logging backend\n".toByteArray())
            jar.closeEntry()
        }
    }

    /**
     * The library's sample build: its settings, which import the framework's catalog and serve its barred module, its
     * build script, its Gradle properties at [VERSION], and every file the object's summary lists.
     *
     * @param source the plugin source of its settings; the four test repositories at the build's version by default.
     * @param ownRepository whether its script declares the publishing repository `own` at [OWN_REPOSITORY].
     * @return the sample, with the sample's default Gradle properties and the library's version.
     * @throws IllegalStateException if the build's version or the repository's directory is not set.
     * @throws java.io.IOException if the repository's `gradle/libs.versions.toml` cannot be read.
     * @throws NoSuchElementException if that file has no `kotlin` version.
     * @throws IllegalArgumentException if it has more than one.
     */
    internal fun sample(
        source: PluginSource.Published = AcceptanceRepositories.source(),
        ownRepository: Boolean = false,
    ): SampleProject =
        SampleProject.singleProject(
            source,
            NAME,
            script(ownRepository),
            gradleProperties = SampleProject.GRADLE_PROPERTIES + "version=$VERSION\n",
            dependencyResolutionStatements = listOf(catalogStatement(source.version), BARRED_REPOSITORY_STATEMENT),
        )
            .withFile("config/detekt/detekt.yml", DETEKT_CONFIG)
            .withFile(STYLE_SHEET_FILE, STYLE_SHEET)
            .withFile("src/main/kotlin/sample/library/Greeter.kt", GREETER)
            .withFile("src/main/kotlin/sample/library/ExperimentalSampleApi.kt", MARKER_SOURCE)
            .withFile("src/main/kotlin/sample/library/Calls.kt", CALLS)
            .withFile("src/test/kotlin/${GATING_CLASS.replace('.', '/')}.kt", gatingTest(GATING_CLASS))
            .withFile("src/test/kotlin/${OTHER_GATING_CLASS.replace('.', '/')}.kt", gatingTest(OTHER_GATING_CLASS))
            .withFile("$UNOWNED_FOLDER/src/main/kotlin/sample/core/Core.kt", CORE)

    //region the build script
    private fun script(ownRepository: Boolean): String {
        val kotlin = catalogVersion("kotlin")
        val repository = if (!ownRepository) {
            ""
        } else {
            //language=kotlin
            """
            |
            |publishing {
            |    repositories { maven { name = "own"; url = uri(layout.projectDirectory.dir("$OWN_REPOSITORY")) } }
            |}
            |""".trimMargin()
        }
        //language=kotlin
        return """
            |plugins {
            |    alias(spartan.plugins.build.jvm.library)
            |    alias(spartan.plugins.build.publishing)
            |}
            |
            |group = "$GROUP"
            |
            |spartanBuild {
            |    javaFloor = 17
            |    kotlinLanguageVersion = "2.4"
            |    kotlinApiVersion = "2.4"
            |    experimentalMarker = "$MARKER"
            |    testSets { packageSuffix = "library" }
            |    repository { url = "$REPOSITORY_URL" }
            |    pom {
            |        name = "$POM_NAME"
            |        description = "$DESCRIPTION"
            |        inceptionYear = "$INCEPTION_YEAR"
            |        developer {
            |            id = "$DEVELOPER_ID"
            |            name = "$DEVELOPER_NAME"
            |        }
            |    }
            |    apiDocs {
            |        footer = "$FOOTER"
            |        styleSheets.from("$STYLE_SHEET_FILE")
            |    }
            |    checks {
            |        loggingBackend { additionalBarredModules.add("$BARRED_MODULE") }
            |        releaseMetadata {
            |            strictPins.put("org.jetbrains.kotlin:kotlin-stdlib", providers.gradleProperty("pinnedKotlin").orElse("$kotlin"))
            |        }
            |        if (providers.gradleProperty("umbrellaOn").isPresent) umbrellaJars { modules.add("$UNOWNED_FOLDER") }
            |    }
            |}
            |
            |dependencies {
            |    implementation("org.jetbrains.kotlin:kotlin-stdlib") { version { strictly("$kotlin") } }
            |    if (providers.gradleProperty("snapshotDependency").isPresent) runtimeOnly("$SNAPSHOT_DEPENDENCY")
            |    if (providers.gradleProperty("barredOn").isPresent) runtimeOnly("$BARRED_MODULE:$BARRED_VERSION")
            |}
            |$repository
            |// The compiler's settings as the conventions leave them, written to a file at execution: a script's printed
            |// lines can be lost on a first build.
            |val reportConventions by tasks.registering {
            |    val language = kotlin.compilerOptions.languageVersion.map { it.version }
            |    val api = kotlin.compilerOptions.apiVersion.map { it.version }
            |    val target = kotlin.compilerOptions.jvmTarget.map { it.target }
            |    val explicitApi = kotlin.explicitApi.toString()
            |    val report = layout.buildDirectory.file("conventions.properties")
            |    outputs.file(report)
            |    doLast {
            |        report.get().asFile.writeText(
            |            "languageVersion=" + language.get() + "\napiVersion=" + api.get() + "\njvmTarget=" + target.get() +
            |                "\nexplicitApi=" + explicitApi + "\n",
            |        )
            |    }
            |}
            |""".trimMargin()
    }
    //endregion

    //region the library's files
    //language=yaml
    private val DETEKT_CONFIG = """
        |coroutines:
        |  SuspendFunSwallowedCancellation:
        |    active: false
        |""".trimMargin()

    //language=css
    private const val STYLE_SHEET = "footer { font-style: italic; }\n"

    //language=kotlin
    private val GREETER = """
        |package sample.library
        |
        |/** Greets. */
        |public class Greeter {
        |    /** Greets [name]. */
        |    public fun greet(name: String): String = "Hello, " + name
        |
        |    /** Greets [name] in a way that may change. */
        |    @ExperimentalSampleApi
        |    public fun preview(name: String): String = "Hi, " + name
        |}
        |""".trimMargin()

    //language=kotlin
    private val MARKER_SOURCE = """
        |package sample.library
        |
        |/** Marks a declaration that may change in any release. */
        |@Retention(AnnotationRetention.BINARY)
        |public annotation class ExperimentalSampleApi
        |""".trimMargin()

    // runCatching around a call of a suspend function also catches its cancellation: the violation the framework's
    // detekt configuration refuses.
    //language=kotlin
    private val CALLS = """
        |package sample.library
        |
        |import kotlin.coroutines.resume
        |import kotlin.coroutines.suspendCoroutine
        |
        |/** Returns [value] once resumed. */
        |public suspend fun echo(value: Int): Int = suspendCoroutine { it.resume(value) }
        |
        |/** Calls [echo] with [value], and keeps its failure. */
        |public suspend fun call(value: Int): Result<Int> = runCatching { echo(value) }
        |""".trimMargin()

    //language=kotlin
    private fun gatingTest(className: String): String = """
        |package ${className.substringBeforeLast('.')}
        |
        |import org.junit.jupiter.api.Test
        |
        |class ${className.substringAfterLast('.')} {
        |    @Test
        |    fun passes() = Unit
        |}
        |""".trimMargin()

    //language=kotlin
    private val CORE = """
        |package sample.core
        |
        |/** A part of the library that no project builds. */
        |public class Core
        |""".trimMargin()
    //endregion
}
