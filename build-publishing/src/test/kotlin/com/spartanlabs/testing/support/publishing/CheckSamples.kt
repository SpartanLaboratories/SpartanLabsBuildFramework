package com.spartanlabs.testing.support.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.build.catalogVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.util.jar.JarEntry
import java.util.jar.JarOutputStream
//endregion

/**
 * What the sample libraries of the published-output checks' integration tests are made of: the parts of their build
 * scripts, each after the `plugins` block that [LibrarySamples.script] writes, and the files a sample needs that a
 * build does not make. No sample names a plugin's version. Only [logback] takes its version from the catalog; the
 * modules the samples write or pin themselves, which no repository but the workspace's holds, carry literal versions.
 */
internal object CheckSamples {
    //region Java floor
    /** The Java floor of 17, which the JVM library plugin compiles to. */
    //language=kotlin
    const val FLOOR_17: String = "spartanBuild { javaFloor = 17 }\n"

    /** A Java floor of 9, below the oldest the checks take. */
    //language=kotlin
    const val FLOOR_9: String = "spartanBuild { javaFloor = 9 }\n"

    /** A Java floor with no value: the base plugin's default of 11 is dropped. */
    //language=kotlin
    const val NO_FLOOR: String = "spartanBuild { javaFloor.unsetConvention() }\n"

    /**
     * Kotlin's JVM target and the Java compiler's release at 11, the default floor, for a library that applies the
     * Kotlin plugin alone.
     */
    //language=kotlin
    val TARGET_11: String = """
        |kotlin { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_11 } }
        |tasks.withType<JavaCompile>().configureEach { options.release = 11 }
        |""".trimMargin()

    /** The jar of a dependency whose one class is of major 66 (Java 22), as [writeJarOfMajor] writes it. */
    const val TOO_NEW_JAR: String = "libs/too-new.jar"

    /** The class in [TOO_NEW_JAR]. */
    const val TOO_NEW_CLASS: String = "sample/TooNew.class"

    /** A module the file repository serves, whose jar holds [TOO_NEW_CLASS] alone: [writeTooNewModule] writes it. */
    const val TOO_NEW: String = "com.example:too-new:1.0"

    /** [TOO_NEW_JAR] on the runtime classpath alone, off the compile classpath, whose readers reject the class. */
    //language=kotlin
    val TOO_NEW_AT_RUNTIME: String = """
        |dependencies { runtimeOnly(files("$TOO_NEW_JAR")) }
        |""".trimMargin()
    //endregion

    //region Kotlin floor
    /** The Kotlin floor of 2.4.0, one line below the Kotlin plugin the framework carries. */
    //language=kotlin
    const val KOTLIN_FLOOR: String = """spartanBuild { kotlinFloor = "2.4.0" }""" + "\n"
    //endregion

    //region logging backend
    /** The logging check off. */
    //language=kotlin
    const val LOGGING_OFF: String = "spartanBuild { checks { loggingBackend { enabled = false } } }\n"

    /** The Kotlin standard library barred beside the framework's own list. */
    //language=kotlin
    val STDLIB_BARRED: String = """
        |spartanBuild {
        |    checks { loggingBackend { additionalBarredModules.add("org.jetbrains.kotlin:kotlin-stdlib") } }
        |}
        |""".trimMargin()

    /** A file repository at `repository` in the build's directory, which a settings text declares. */
    //language=kotlin
    const val FILE_REPOSITORY: String = """maven { name = "files"; url = uri("repository") }"""

    /** A module the file repository serves, a logging backend by content: [writeBackendModule] writes it. */
    const val BACKEND: String = "com.example:backend:1.0"

    /** A jar with no module coordinates that holds an slf4j 2 provider file. */
    const val PROVIDER_JAR: String = "libs/provider.jar"

    /** The slf4j 2 provider file, by which a jar is a logging backend. */
    const val PROVIDER_FILE: String = "META-INF/services/org.slf4j.spi.SLF4JServiceProvider"
    //endregion

    //region release metadata
    /**
     * A module that the release-metadata samples pin, on their runtime classpath alone: no build of theirs resolves it.
     */
    const val PINNED: String = "com.example:pinned"

    /** A runtime dependency on [PINNED] at `strictly` 1.0, and the pin at 1.0. */
    //language=kotlin
    val PIN_STRICTLY: String = """
        |dependencies { runtimeOnly("$PINNED") { version { strictly("1.0") } } }
        |spartanBuild { checks { releaseMetadata { strictPins.put("$PINNED", "1.0") } } }
        |""".trimMargin()

    /** A runtime dependency on [PINNED] that requires 1.0, and the pin at 1.0. */
    //language=kotlin
    val PIN_REQUIRED: String = """
        |dependencies { runtimeOnly("$PINNED:1.0") }
        |spartanBuild { checks { releaseMetadata { strictPins.put("$PINNED", "1.0") } } }
        |""".trimMargin()

    /** A snapshot on the runtime classpath alone, which no build of the sample resolves. */
    //language=kotlin
    val SNAPSHOT_AT_RUNTIME: String = """
        |dependencies { runtimeOnly("com.example:other:2.0-SNAPSHOT") }
        |""".trimMargin()
    //endregion

    //region umbrella
    /** The modules with source that the umbrella of [UMBRELLA_BUILD] folds. */
    val UMBRELLA_MODULES: List<String> = listOf("alpha", "beta")

    /**
     * The umbrella-jar checks over [UMBRELLA_MODULES] and the module that the Gradle property `extraModule` names, if
     * any, unless the Gradle property `noModules` is set, and the umbrella's two jars as a library builds them: the
     * sources jar folds its modules' sources jars, and the javadoc jar is the aggregated API reference of its modules,
     * with the umbrella's own source sets suppressed. Neither jar takes anything of the extra module. The Gradle
     * property `dropSource` leaves `beta`'s sources out of the sources jar, and `dropPages` leaves `beta`'s pages out
     * of the javadoc jar.
     */
    //language=kotlin
    val UMBRELLA_BUILD: String = """
        |if (!providers.gradleProperty("noModules").isPresent) {
        |    spartanBuild { checks { umbrellaJars { modules.addAll(${UMBRELLA_MODULES.joinToString { "\"$it\"" }}) } } }
        |    providers.gradleProperty("extraModule").orNull?.let { extra ->
        |        spartanBuild { checks { umbrellaJars { modules.add(extra) } } }
        |    }
        |}
        |val folded: Configuration = configurations.create("folded") {
        |    isCanBeConsumed = false
        |    isCanBeResolved = true
        |    isTransitive = false
        |}
        |val dropSource = providers.gradleProperty("dropSource").isPresent
        |val dropPages = providers.gradleProperty("dropPages").isPresent
        |dependencies {
        |    listOf(${UMBRELLA_MODULES.joinToString { "\"$it\"" }}).forEach { module ->
        |        if (!dropSource || module != "beta") {
        |            folded(project(path = ":${'$'}module", configuration = "sourcesElements"))
        |        }
        |        if (!dropPages || module != "beta") dokka(project(":${'$'}module"))
        |    }
        |}
        |dokka { dokkaSourceSets.configureEach { suppress.set(true) } }
        |// The library's jars are made once its script has run, so they are configured as they are made.
        |tasks.withType<Jar>().matching { it.name == "sourcesJar" }.configureEach {
        |    dependsOn(folded)
        |    from(provider { folded.files.map(::zipTree) })
        |    exclude("META-INF/**")
        |    duplicatesStrategy = DuplicatesStrategy.EXCLUDE
        |}
        |""".trimMargin()
    //endregion

    //region sample text
    /**
     * The `logback-classic` coordinates at the catalog's version.
     *
     * @return the coordinates, `ch.qos.logback:logback-classic:<version>`.
     */
    fun logback(): String = "ch.qos.logback:logback-classic:${catalogVersion("logback")}"

    /**
     * A block that adds [notation] to [configuration].
     *
     * @param configuration the configuration, such as `implementation`.
     * @param notation the dependency's notation, as the script writes it.
     * @return the block.
     */
    fun dependency(configuration: String, notation: String): String =
        //language=kotlin
        "dependencies { $configuration($notation) }\n"

    /**
     * The sample with [FILE_REPOSITORY] declared in its settings, beside the repositories its libraries resolve from.
     *
     * @return the sample with its settings changed.
     */
    fun SampleProject.withFileRepository(): SampleProject {
        val settings = files.getValue(SampleProject.SETTINGS_FILE)
        //language=kotlin
        val marker = "repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS\n    repositories {\n"
        check(marker in settings) { "The settings text has no repositories of its libraries: $settings" }
        return withFile(SampleProject.SETTINGS_FILE, settings.replace(marker, "$marker        $FILE_REPOSITORY\n"))
    }
    //endregion

    //region files written into a workspace
    /**
     * Writes a jar of one class entry whose header is the magic number, minor 0 and [major], all that the floor check
     * reads.
     *
     * @param workspace the workspace of the build.
     * @param path the jar's path in the workspace.
     * @param major the class-file major version.
     */
    fun writeJarOfMajor(workspace: ProjectWorkspace, path: String, major: Int) {
        val header = byteArrayOf(
            0xCA.toByte(), 0xFE.toByte(), 0xBA.toByte(), 0xBE.toByte(), 0, 0, (major shr 8).toByte(), major.toByte(),
        )
        writeJar(workspace, path, mapOf(TOO_NEW_CLASS to header))
    }

    /**
     * Writes a jar that holds the slf4j 2 provider file.
     *
     * @param workspace the workspace of the build.
     * @param path the jar's path in the workspace.
     */
    fun writeProviderJar(workspace: ProjectWorkspace, path: String) {
        writeJar(workspace, path, mapOf(PROVIDER_FILE to "sample.Provider\n".toByteArray()))
    }

    /**
     * Writes [BACKEND] into the file repository: a jar holding the slf4j 2 provider file, and a POM with no dependency.
     *
     * @param workspace the workspace of the build.
     */
    fun writeBackendModule(workspace: ProjectWorkspace) {
        writeProviderJar(workspace, "${moduleFile("backend")}.jar")
        writePom(workspace, "backend")
    }

    /**
     * Writes [TOO_NEW] into the file repository: a jar whose one class is of major 66 (Java 22), and a POM with no
     * dependency.
     *
     * @param workspace the workspace of the build.
     */
    fun writeTooNewModule(workspace: ProjectWorkspace) {
        writeJarOfMajor(workspace, "${moduleFile("too-new")}.jar", major = 66)
        writePom(workspace, "too-new")
    }

    // The files of the module `com.example:<name>:1.0` in the file repository, without their extension.
    private fun moduleFile(name: String): String = "repository/com/example/$name/1.0/$name-1.0"

    private fun writePom(workspace: ProjectWorkspace, name: String) {
        //language=XML
        val pom = """
            |<?xml version="1.0" encoding="UTF-8"?>
            |<project xmlns="http://maven.apache.org/POM/4.0.0">
            |  <modelVersion>4.0.0</modelVersion>
            |  <groupId>com.example</groupId>
            |  <artifactId>$name</artifactId>
            |  <version>1.0</version>
            |</project>
            |""".trimMargin()
        Files.writeString(workspace.resolve("${moduleFile(name)}.pom"), pom)
    }

    private fun writeJar(workspace: ProjectWorkspace, path: String, entries: Map<String, ByteArray>) {
        val jar = workspace.resolve(path)
        Files.createDirectories(jar.parent)
        JarOutputStream(Files.newOutputStream(jar)).use { out ->
            entries.forEach { (name, bytes) ->
                out.putNextEntry(JarEntry(name))
                out.write(bytes)
                out.closeEntry()
            }
        }
    }
    //endregion
}
