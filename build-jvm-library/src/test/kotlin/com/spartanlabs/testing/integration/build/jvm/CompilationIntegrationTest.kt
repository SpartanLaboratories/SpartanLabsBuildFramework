package com.spartanlabs.testing.integration.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.jvm.LibrarySamples
import com.spartanlabs.testing.support.jvm.LibrarySamples.withGreeter
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URLClassLoader
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Integration tests - what the compilers make of a library and what they refuse. Two published libraries, one that sets
 * nothing and one that sets a Java floor and a language version, show the Java release of their Kotlin and Java
 * classes, the Java version their published variants declare and the version of their Kotlin metadata. A third,
 * published without a Java source, shows that its variants declare the Java floor too, and that a language version set
 * in Kotlin's own block alone is the one the library compiles at. A fourth sets `jvmTarget` on Kotlin's target alone,
 * and a fifth compiles its tests for a newer Java than itself. A sixth sets a Kotlin floor, which its classes and the
 * standard library of its main class paths follow, and its tests do not. Three libraries that set nothing show a
 * declaration without a visibility modifier, and a Java 21 method called from Kotlin and from Java, failing the
 * compilation. One that sets `jvmTarget` on a Kotlin compile task alone fails too.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class CompilationIntegrationTest {

    private val workspaces = mutableListOf<ProjectWorkspace>()
    private lateinit var published: ProjectWorkspace
    private lateinit var compiled: BuildResult
    private lateinit var refused: BuildResult

    //region the two builds
    private fun workspace(label: String, sample: SampleProject): ProjectWorkspace =
        ProjectWorkspace.create(label).getOrThrow().also { workspaces += it }.also { it.write(sample).getOrThrow() }

    @BeforeAll
    fun compile() {
        published = workspace("cp", publishedLibraries())
        compiled = NestedBuild(published, PluginSource.Injected)
            .build("jar", "testClasses", "generateMetadataFileForMavenPublication", "resolutionReport")

        refused = NestedBuild(workspace("cr", refusedLibraries()), PluginSource.Injected)
            .buildAndFail("compileKotlin", "compileJava", "--continue")
    }

    @AfterAll
    fun closeTheWorkspaces() {
        workspaces.forEach { it.close() }
    }

    private fun publishedLibraries(): SampleProject {
        //language=kotlin
        val publication = """
            |publishing { publications { create<MavenPublication>("maven") { from(components["java"]) } } }
            |""".trimMargin()
        //language=kotlin
        val settings = """
            |spartanBuild {
            |    javaFloor = 17
            |    kotlinLanguageVersion = "2.4"
            |}
            |""".trimMargin()
        //language=kotlin
        val kotlinBlock = """
            |kotlin { compilerOptions { languageVersion = org.jetbrains.kotlin.gradle.dsl.KotlinVersion.KOTLIN_2_4 } }
            |""".trimMargin()
        //language=kotlin
        val kotlinTarget = """
            |kotlin { target { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17 } } }
            |""".trimMargin()
        //language=kotlin
        val testTasks = """
            |tasks.compileTestKotlin {
            |    compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_21 }
            |}
            |tasks.compileTestJava { options.release = 21 }
            |""".trimMargin()
        //language=kotlin
        val kotlinFloor = """spartanBuild { kotlinFloor = "2.4.0" }"""
        val modules = mapOf(
            "plain" to LibrarySamples.script(publication, listOf("maven-publish")),
            "raised" to LibrarySamples.script(settings + publication, listOf("maven-publish")),
            "lowered" to LibrarySamples.script(kotlinBlock + publication, listOf("maven-publish")),
            "moved" to LibrarySamples.script(kotlinTarget + publication, listOf("maven-publish")),
            "newer-tests" to LibrarySamples.script(testTasks),
            "floored" to LibrarySamples.script(kotlinFloor),
        )
        //language=JAVA
        val counter = """
            |package sample;
            |
            |public class Counter { }
            |""".trimMargin()
        return SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGreeter("plain")
            .withGreeter("raised")
            .withGreeter("lowered")
            .withGreeter("moved")
            .withGreeter("newer-tests")
            .withGreeter("floored")
            .withResolutionReport(MAIN_CLASS_PATHS + TEST_CLASS_PATHS, "floored/build.gradle.kts")
            .withFile("plain/src/main/java/sample/Counter.java", counter)
            .withFile("raised/src/main/java/sample/Counter.java", counter)
            .withFile("moved/src/main/java/sample/Counter.java", counter)
            .withFile("newer-tests/src/test/kotlin/sample/Later.kt", KOTLIN_CALL)
            .withFile("newer-tests/src/test/java/sample/LaterInJava.java", JAVA_CALL)
    }

    private fun refusedLibraries(): SampleProject {
        //language=kotlin
        val kotlinTask = """
            |tasks.compileKotlin { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17 } }
            |""".trimMargin()
        val modules = listOf("visibility", "kotlin-call", "java-call").associateWith { LibrarySamples.script() } +
            ("one-task" to LibrarySamples.script(kotlinTask))
        return SampleProject.multiProject(PluginSource.Injected, "sample", "", modules)
            .withGreeter("one-task")
            .withFile(
                "visibility/src/main/kotlin/sample/Open.kt",
                //language=kotlin
                """
                |package sample
                |
                |class Open
                |""".trimMargin(),
            )
            .withFile("kotlin-call/src/main/kotlin/sample/Later.kt", KOTLIN_CALL)
            .withFile("java-call/src/main/java/sample/LaterInJava.java", JAVA_CALL)
    }
    //endregion

    //region what a build produced
    private fun jar(module: String): Path = published.resolve("$module/build/libs/$module.jar")

    // The version the Kotlin compiler wrote into the class, read as a consumer's compiler reads it.
    private fun metadataVersion(module: String): List<Int> =
        URLClassLoader(arrayOf(jar(module).toUri().toURL()), javaClass.classLoader).use { loader ->
            loader.loadClass("sample.Greeter").getAnnotation(Metadata::class.java).metadataVersion.toList()
        }

    // The versions of the standard library on a class path of the library with a floor.
    private fun standardLibraries(classPath: String): List<String> =
        ResolutionReport.read(published, "floored", classPath).getOrThrow().variants
            .map { it.module }
            .filter { it.startsWith(STDLIB) }
            .map { it.removePrefix(STDLIB) }

    private fun jvmVersions(module: String): List<Int> {
        val file = published.resolve("$module/build/publications/maven/module.json")
        val metadata = ModuleMetadata.parse(file).getOrThrow()
        return listOf("apiElements", "runtimeElements").map { metadata.jvmVersion(it).getOrThrow() }
    }
    //endregion

    //region libraries that compile
    @JUnitTest
    fun `Kotlin and Java classes are compiled for the floor`() {
        // A class file's major version is its Java release plus 44.
        listOf("plain" to 55, "raised" to 61).forEach { (module, major) ->
            assertEquals(
                mapOf("sample/Greeter.class" to major, "sample/Counter.class" to major),
                JarClasses.majors(jar(module)).getOrThrow(),
            )
        }
    }

    @JUnitTest
    fun `the published variants declare the floor`() {
        assertEquals(listOf(11, 11), jvmVersions("plain"))
        assertEquals(listOf(17, 17), jvmVersions("raised"))
        // This one has no Java source.
        assertEquals(listOf(11, 11), jvmVersions("lowered"))
    }

    @JUnitTest
    fun `jvmTarget set on Kotlin's target alone moves the class files and the published release`() {
        assertEquals(
            mapOf("sample/Greeter.class" to 61, "sample/Counter.class" to 61),
            JarClasses.majors(jar("moved")).getOrThrow(),
        )
        assertEquals(listOf(17, 17), jvmVersions("moved"))
    }

    @JUnitTest
    fun `the tests of a library can be compiled for a newer Java than the library`() {
        // These tests call a Java 21 method, from Kotlin and from Java.
        listOf("compileTestKotlin", "compileTestJava").forEach {
            assertEquals(TaskOutcome.SUCCESS, compiled.task(":newer-tests:$it")?.outcome, compiled.output)
        }
        assertEquals(mapOf("sample/Greeter.class" to 55), JarClasses.majors(jar("newer-tests")).getOrThrow())
    }

    @JUnitTest
    fun `the Kotlin metadata is of the language version`() {
        assertEquals(listOf(2, 5, 0), metadataVersion("plain"))
        assertEquals(listOf(2, 4, 0), metadataVersion("raised"))
    }

    @JUnitTest
    fun `a language version set in Kotlin's own block alone is the one the library compiles at`() {
        assertEquals(listOf(2, 4, 0), metadataVersion("lowered"))
    }

    @JUnitTest
    fun `the Kotlin floor gives the language version and the main standard library, and the tests keep their own`() {
        assertEquals(listOf(2, 4, 0), metadataVersion("floored"))
        MAIN_CLASS_PATHS.forEach { assertEquals(listOf("2.4.0"), standardLibraries(it), it) }
        TEST_CLASS_PATHS.forEach { assertEquals(listOf("2.5.0"), standardLibraries(it), it) }
    }
    //endregion

    //region libraries that are refused
    @JUnitTest
    fun `a declaration without a visibility modifier is refused`() {
        assertEquals(TaskOutcome.FAILED, refused.task(":visibility:compileKotlin")?.outcome, refused.output)
        assertTrue("Visibility must be specified in explicit API mode" in refused.output, refused.output)
    }

    @JUnitTest
    fun `a Java API newer than the floor is refused, in Kotlin and in Java`() {
        assertEquals(TaskOutcome.FAILED, refused.task(":kotlin-call:compileKotlin")?.outcome, refused.output)
        assertEquals(TaskOutcome.FAILED, refused.task(":java-call:compileJava")?.outcome, refused.output)
        // The Java compiler's messages are in the machine's language, but it always shows the line it refuses.
        listOf("Unresolved reference 'ofVirtual'", "Object later = Thread.ofVirtual();").forEach {
            assertTrue(it in refused.output, refused.output)
        }
    }

    @JUnitTest
    fun `jvmTarget set on a Kotlin compile task alone is refused`() {
        assertEquals(TaskOutcome.FAILED, refused.task(":one-task:compileKotlin")?.outcome, refused.output)
        assertTrue("Inconsistent JVM-target compatibility detected" in refused.output, refused.output)
    }
    //endregion

    private companion object {
        val MAIN_CLASS_PATHS = listOf("compileClasspath", "runtimeClasspath")
        val TEST_CLASS_PATHS = listOf("testCompileClasspath", "testRuntimeClasspath")

        const val STDLIB = "org.jetbrains.kotlin:kotlin-stdlib:"

        /** A Kotlin source that calls a Java 21 method. */
        //language=kotlin
        val KOTLIN_CALL = """
            |package sample
            |
            |public val later: Any = Thread.ofVirtual()
            |""".trimMargin()

        /** The same call from Java. */
        //language=JAVA
        val JAVA_CALL = """
            |package sample;
            |
            |public class LaterInJava {
            |    Object later = Thread.ofVirtual();
            |}
            |""".trimMargin()
    }
}
