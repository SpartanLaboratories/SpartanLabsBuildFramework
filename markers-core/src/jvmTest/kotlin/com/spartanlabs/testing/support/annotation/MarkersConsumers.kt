package com.spartanlabs.testing.support.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.nio.file.Path
import java.util.zip.ZipFile
//endregion

/**
 * The sample of the markers' consumer proof: one build of two Kotlin 2.2.0 JVM modules, the oldest compiler the markers
 * promise to, each depending on `markers-core` from the file repository the markers are published to and compiling one
 * interface marked with `SupportedExtension` for Java 11, with every warning an error.
 *
 * - [METADATA] reads Gradle's module metadata, which sends it from `markers-core` to `markers-core-jvm`.
 * - [POM_ONLY] reads only the POMs, as a Maven build does: `markers-core`'s POM sends it to `markers-core-jvm`.
 *
 * Where CI gives a mirror of Maven Central, in the system property `buildframework.central.mirror`, each module asks it
 * before Maven Central. Each module reports what `compileClasspath` resolves to.
 */
internal object MarkersConsumers {

    /** The Kotlin version of both consumers: the oldest compiler the markers promise to. */
    const val KOTLIN: String = "2.2.0"

    /** The consumer that reads Gradle's module metadata, and its project directory. */
    const val METADATA: String = "metadata"

    /** The consumer that reads only the POMs, and its project directory. */
    const val POM_ONLY: String = "pom-only"

    /**
     * The sample, reading `markers-core` at [version] from [repository].
     *
     * @param repository the file repository the markers are published to.
     * @param version the markers' published version.
     * @return the sample.
     */
    fun sample(repository: URI, version: String): SampleProject =
        SampleProject.EMPTY
            .withFile(SampleProject.SETTINGS_FILE, SETTINGS)
            .withFile(SampleProject.GRADLE_PROPERTIES_FILE, SampleProject.GRADLE_PROPERTIES)
            .withFile(SampleProject.BUILD_SCRIPT_FILE, ROOT_SCRIPT)
            .withConsumer(METADATA, script(repository, version, metadataSources = ""))
            .withConsumer(POM_ONLY, script(repository, version, POM_ONLY_SOURCES))

    /**
     * Whether the bytes of the class file [className] of [jar] contain the text [type]. A class file holds the internal
     * name of each type it refers to, for example that of an annotation the class carries, even one that reflection
     * does not show. The match is of a substring: a longer name that contains [type] matches too.
     *
     * Each call opens the jar and reads the whole class entry on the calling thread.
     *
     * @param jar the consumer's jar.
     * @param className the class's entry name, for example `sample/Echo.class`.
     * @param type the type's internal name, for example `com/spartanlabs/annotation/SupportedExtension`.
     * @return whether the class file's bytes contain [type].
     * @throws java.io.IOException if the jar cannot be read.
     * @throws IllegalStateException if the jar holds no entry [className].
     */
    fun classFileNames(jar: Path, className: String, type: String): Boolean =
        ZipFile(jar.toFile()).use { zip ->
            val entry = checkNotNull(zip.getEntry(className)) { "$jar holds no $className" }
            // An annotation of binary retention is in the class file's constant pool. ISO-8859-1 maps each byte to one
            // character, so any class file reads as text, its ASCII names unchanged.
            type in zip.getInputStream(entry).use { String(it.readBytes(), Charsets.ISO_8859_1) }
        }

    private fun SampleProject.withConsumer(module: String, script: String): SampleProject =
        withFile("$module/${SampleProject.BUILD_SCRIPT_FILE}", script)
            .withFile("$module/src/main/kotlin/sample/Echo.kt", ECHO)
            .withResolutionReport(listOf("compileClasspath"), "$module/${SampleProject.BUILD_SCRIPT_FILE}")

    // These settings set no repositories mode, so each module may declare its own repositories; the settings that
    // SampleProject.settings writes set FAIL_ON_PROJECT_REPOS, which forbids that.
    //language=kotlin
    private val SETTINGS: String = """
        pluginManagement { repositories { mavenCentral() } }

        rootProject.name = "markers-consumers"
        include("$METADATA", "$POM_ONLY")
        """.trimIndent() + "\n"

    // The plugin's version once, at the root, for both modules.
    //language=kotlin
    private const val ROOT_SCRIPT: String =
        """plugins { id("org.jetbrains.kotlin.jvm") version "$KOTLIN" apply false }""" + "\n"

    // What the POM-only consumer reads of the file repository: the POM and the artifact, never a module metadata file.
    //language=kotlin
    private const val POM_ONLY_SOURCES: String =
        "metadataSources { mavenPom(); artifact(); ignoreGradleMetadataRedirection() }"

    // A consumer's script: the markers' group from the file repository alone, everything else from Maven Central, asked
    // after CI's mirror where the system property buildframework.central.mirror is set;
    // Java 11 for Kotlin and Java alike, with -Xjdk-release limiting the Java API to Java 11's; every warning an error,
    // so the build fails on a class file or metadata the compiler cannot read cleanly.
    private fun script(repository: URI, version: String, metadataSources: String): String =
        //language=kotlin
        """
        import org.jetbrains.kotlin.gradle.dsl.JvmTarget

        plugins { id("org.jetbrains.kotlin.jvm") }

        repositories {
            exclusiveContent {
                forRepository {
                    maven {
                        url = uri("$repository")
                        $metadataSources
                    }
                }
                filter { includeGroup("io.github.spartanlaboratories") }
            }
            // CI's init script gives the address of its mirror of Maven Central here; without the script there is none.
            providers.systemProperty("buildframework.central.mirror").orNull?.let { mirror -> maven { url = uri(mirror) } }
            mavenCentral()
        }

        kotlin {
            compilerOptions {
                jvmTarget = JvmTarget.JVM_11
                freeCompilerArgs.add("-Xjdk-release=11")
                allWarningsAsErrors = true
            }
        }

        java {
            sourceCompatibility = JavaVersion.VERSION_11
            targetCompatibility = JavaVersion.VERSION_11
        }

        dependencies { implementation("io.github.spartanlaboratories:markers-core:$version") }
        """.trimIndent() + "\n"

    //language=kotlin
    private val ECHO: String = """
        package sample

        import com.spartanlabs.annotation.SupportedExtension

        @SupportedExtension
        interface Echo {
            @SupportedExtension
            fun echo(text: String): String
        }
        """.trimIndent() + "\n"
}
