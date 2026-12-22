package com.spartanlabs.testing.e2e.annotation

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.annotation.MarkersConsumers
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.ResolutionReport
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the markers as a consumer gets them: two Kotlin 2.2.0 JVM modules of one nested build compile
 * against the files `markers-core` published to its `test` repository, for Java 11 with every warning an error, one
 * reading Gradle's module metadata and one only the POMs ([MarkersConsumers]). The build succeeding is part of the
 * proof. For each consumer: the resolved files hold one jar of `markers-core-jvm` and the standard library 2.3.0 and no
 * other; the resolution goes through the variant or the POM that sends it to `markers-core-jvm`; the markers' classes
 * and the consumer's own are Java 11; and the consumer's class names the annotation.
 *
 * `e2eTest` publishes the markers first and gives the test their repository and version as the system properties
 * `buildframework.published.dir` and `buildframework.published.version`. The nested build runs before the methods.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class MarkersConsumersEndToEndTest {

    private lateinit var workspace: ProjectWorkspace
    private val repository: Path = Path.of(System.getProperty("buildframework.published.dir"))
    private val version: String = System.getProperty("buildframework.published.version")

    @BeforeAll
    fun buildTheConsumers() {
        // A short label: the intermediate paths of the Kotlin plugin under the workspace are deep.
        workspace = ProjectWorkspace.create("mk").getOrThrow()
        workspace.write(MarkersConsumers.sample(repository.toUri(), version)).getOrThrow()
        NestedBuild(workspace, injectPluginClasspath = false).build("jar", "resolutionReport")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    private fun report(consumer: String): ResolutionReport =
        ResolutionReport.read(workspace, consumer, "compileClasspath").getOrThrow()

    // The version without -SNAPSHOT, the start of a timestamped snapshot's file name.
    private val baseVersion: String get() = version.removeSuffix("-SNAPSHOT")

    // A jar of the artifact as the module metadata names it, <artifact>-<version>.jar, or as a snapshot is named in a
    // Maven repository, <artifact>-<base version>-<yyyyMMdd>.<HHmmss>-<build number>.jar.
    private fun jarsOf(artifact: String, files: List<String>): List<String> {
        //language=RegExp
        val timestamped = Regex("""${Regex.escape(artifact)}-${Regex.escape(baseVersion)}-\d{8}\.\d{6}-\d+\.jar""")
        return files.filter { it == "$artifact-$version.jar" || timestamped.matches(it) }
    }

    // The markers' JVM jar in the repository the consumers resolve from: Gradle reads a file repository's files in
    // place.
    private fun publishedJvmJar(): Path {
        val directory = repository.resolve("io/github/spartanlaboratories/markers-core-jvm/$version")
        val jars = Files.list(directory).use { files -> files.map { it.fileName.toString() }.toList() }
            .filter { it.endsWith(".jar") && !it.endsWith("-sources.jar") && !it.endsWith("-javadoc.jar") }
        return directory.resolve(jars.single())
    }

    private fun assertJava11(jar: Path) {
        val majors = JarClasses.majors(jar).getOrThrow()

        assertTrue(majors.isNotEmpty(), jar.toString())
        // 55 is the class-file major version of Java 11.
        majors.forEach { (entry, major) -> assertEquals(55, major, "$jar: $entry") }
    }

    @JUnitTest
    fun `each consumer resolves one jar of markers-core-jvm and the standard library 2_3_0 alone`() {
        listOf(MarkersConsumers.METADATA, MarkersConsumers.POM_ONLY).forEach { consumer ->
            val files = report(consumer).files

            assertEquals(1, jarsOf("markers-core-jvm", files).size, "$consumer: $files")
            val standardLibraries = files.filter { it.startsWith("kotlin-stdlib") }
            assertEquals(listOf("kotlin-stdlib-2.3.0.jar"), standardLibraries, "$consumer: $files")
        }
    }

    @JUnitTest
    fun `the metadata consumer selects the JVM API variant the root module sends it to`() {
        val report = report(MarkersConsumers.METADATA)
        val jvm = report.variants.filter { it.module == "io.github.spartanlaboratories:markers-core-jvm:$version" }

        // The published copy of the JVM API variant, which Kotlin names with the suffix -published.
        assertEquals(listOf("jvmApiElements-published"), jvm.map { it.name }, report.variants.toString())
        val jars = jarsOf("markers-core-jvm", report.files)
        assertEquals(listOf("markers-core-jvm-$version.jar"), jars, report.files.toString())
    }

    @JUnitTest
    fun `the POM-only consumer resolves markers-core at compile and markers-core-jvm through it`() {
        val report = report(MarkersConsumers.POM_ONLY)
        val root = report.variants.filter { it.module == "io.github.spartanlaboratories:markers-core:$version" }
        val jvm = report.variants.filter { it.module == "io.github.spartanlaboratories:markers-core-jvm:$version" }

        assertEquals(listOf("compile"), root.map { it.name }, report.variants.toString())
        assertEquals(listOf("compile"), jvm.map { it.name }, report.variants.toString())
        // The root module's own jar holds the shared metadata, which a JVM compilation does not read.
        assertEquals(1, jarsOf("markers-core", report.files).size, report.files.toString())
    }

    @JUnitTest
    fun `the markers' classes and each consumer's own are Java 11`() {
        assertJava11(publishedJvmJar())
        listOf(MarkersConsumers.METADATA, MarkersConsumers.POM_ONLY).forEach { consumer ->
            assertJava11(workspace.resolve("$consumer/build/libs/$consumer.jar"))
        }
    }

    @JUnitTest
    fun `each consumer's class names the annotation`() {
        listOf(MarkersConsumers.METADATA, MarkersConsumers.POM_ONLY).forEach { consumer ->
            val jar = workspace.resolve("$consumer/build/libs/$consumer.jar")
            val annotation = "com/spartanlabs/annotation/SupportedExtension"

            assertTrue(MarkersConsumers.classFileNames(jar, "sample/Echo.class", annotation), consumer)
        }
    }
}
