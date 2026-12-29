package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.ConsumerGraph
import com.spartanlabs.build.publishing.StandardLibrary
import com.spartanlabs.build.publishing.VerifyKotlinFloor
import com.spartanlabs.build.publishing.VersionRequest
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.KotlinFiles
import com.spartanlabs.testing.support.publishing.KotlinFiles.classFile
import com.spartanlabs.testing.support.publishing.KotlinFiles.moduleFile
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the action of `verifyKotlinFloor`, on a task of an in-memory project whose inputs are files and
 * records the test writes: a pass and its report, each kind of finding and their order, a standard library that is
 * missing or is reported once, a floor that is no release, a jar of the module or of a dependency and a module metadata
 * file that cannot be read, a version that cannot be compared, dependencies that do not match their names, the
 * report of an earlier run, which each failure removes, and the same of test fixtures and of the libraries they bring.
 */
class VerifyKotlinFloorComponentTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private val project: Project by lazy { inMemoryProject(directory) }

    private val middle = "project ':middle'"
    private val newer = "com.example:newer:1.0"

    private fun jar(name: String, vararg entries: Pair<String, ByteArray>): File =
        KotlinFiles.jar(File(directory, name), *entries)

    private fun metadata(standardLibrary: String? = "2.3.0"): File =
        File(directory, "maven/module.json").apply {
            parentFile.mkdirs()
            val dependencies = standardLibrary?.let {
                //language=JSON
                """{"group": "org.jetbrains.kotlin", "module": "kotlin-stdlib", "version": {"requires": "$it"}}"""
            }
            writeText(
                //language=JSON
                """{"formatVersion": "1.1", "variants": [{"name": "apiElements", "attributes": """ +
                    """{"org.gradle.usage": "java-api"}, "dependencies": [${dependencies.orEmpty()}]}]}""",
            )
        }

    private fun graph(standardLibrary: String): ConsumerGraph = ConsumerGraph(
        listOf(
            StandardLibrary(
                STDLIB,
                standardLibrary,
                listOf(VersionRequest(newer, standardLibrary, listOf(middle))),
                listOf("requested"),
            ),
        ),
        mapOf(middle to listOf(middle), newer to listOf(middle), "$STDLIB:$standardLibrary" to listOf(middle)),
    )

    private fun task(
        floor: String = "2.3.0",
        jars: List<File> = listOf(jar("own.jar", "a/A.class" to classFile())),
        metadata: File = metadata(),
        dependencies: List<Pair<File, String>> = listOf(jar("dep.jar", "d/D.class" to classFile()) to newer),
        graph: ConsumerGraph = graph("2.3.0"),
    ): VerifyKotlinFloor =
        project.tasks.register("verifyKotlinFloor", VerifyKotlinFloor::class.java).get().also { task ->
            task.kotlinFloor.set(floor)
            task.jars.from(jars)
            task.moduleMetadata.from(metadata)
            task.dependencies.set(dependencies.map { it.first })
            task.dependencyNames.set(dependencies.map { it.second })
            task.graph.set(graph)
            task.report.set(project.layout.buildDirectory.file("reports/kotlin-floor/verifyKotlinFloor.txt"))
            // An earlier run passed.
            task.report.get().asFile.apply { parentFile.mkdirs() }.writeText("an earlier pass\n")
        }
    //endregion

    //region a pass
    @JUnitTest
    fun `a module at its floor passes and writes its report`() {
        val task = task()

        task.verify()

        assertEquals(
            "kotlin floor 2.3.0 (Kotlin metadata and kotlin-stdlib up to 2.3): 1 Kotlin class in 1 jar, 1 metadata " +
                "file, 1 Kotlin class in 1 dependency jar\n",
            task.report.get().asFile.readText(),
        )
    }

    @JUnitTest
    fun `a module without a standard library passes`() {
        val task = task(
            metadata = metadata(standardLibrary = null),
            dependencies = emptyList(),
            graph = ConsumerGraph(emptyList(), emptyMap()),
        )

        task.verify()

        assertTrue(
            task.report.get().asFile.readText().endsWith("1 metadata file, 0 Kotlin classes in 0 dependency jars\n"),
        )
    }
    //endregion

    //region findings
    @JUnitTest
    fun `each kind of finding is listed, the module's own first, with the hint last`() {
        val task = task(
            jars = listOf(
                jar("own.jar", "a/A.class" to classFile(listOf(2, 5, 0)), "a/B.class" to classFile(listOf(2, 5, 0))),
            ),
            metadata = metadata("2.4.10"),
            dependencies = listOf(
                jar("kotlin-stdlib-jdk8-2.5.0.jar", "k/K.class" to classFile(listOf(2, 5, 0))) to "$STDLIB-jdk8:2.5.0",
                jar("newer-1.0.jar", "n/N.class" to classFile(listOf(2, 5, 0), extra = 2)) to newer,
                jar("middle.jar", "META-INF/m.kotlin_module" to moduleFile(2, 4, 0)) to middle,
            ),
            graph = graph("2.5.0").let { graph ->
                graph.copy(libraries = graph.libraries.map { it.copy(module = "$STDLIB-jdk8") })
            },
        )

        assertEquals(
            """
            |:verifyKotlinFloor: the module breaks its Kotlin 2.3.0 floor (Kotlin metadata and kotlin-stdlib up to 2.3):
            |  - own.jar!a/A.class: Kotlin metadata 2.5.0, above 2.3 (and 1 more entry of this jar)
            |  - maven/module.json: variant 'apiElements' publishes $STDLIB:2.4.10, above 2.3
            |  - $STDLIB-jdk8:2.5.0, above 2.3: asked for by $newer, through $middle
            |  - newer-1.0.jar!n/N.class: compiled by a pre-release Kotlin compiler (metadata 2.5.0), which every release compiler refuses, of $newer, through $middle
            |  - middle.jar!META-INF/m.kotlin_module: Kotlin metadata 2.4.0, above 2.3, of $middle
            |Compile the module at the floor, take an older version of the dependency or declare it with implementation, or raise spartanBuild.kotlinFloor. A compiler often reads one line ahead, which Kotlin does not promise, so the check holds the module to the floor's own line.
            """.trimMargin(),
            assertFailsWith<VerificationException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `a standard library above the floor is reported once, by its version`() {
        val task = task(
            metadata = metadata("2.5.0"),
            dependencies = listOf(
                jar("kotlin-stdlib-2.5.0.jar", "k/K.class" to classFile(listOf(2, 5, 0))) to "$STDLIB:2.5.0",
            ),
            graph = graph("2.5.0"),
        )

        val message = assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

        val findings = message.lines().filter { it.startsWith("  - ") }
        assertEquals(listOf("  - $STDLIB:2.5.0, above 2.3: asked for by $newer, through $middle"), findings)
    }
    //endregion

    //region test fixtures
    /** The task with test fixtures of its module: their [jar], and what a consumer compiles against through them. */
    private fun VerifyKotlinFloor.withFixtures(
        jar: File,
        graph: ConsumerGraph,
        vararg dependencies: Pair<File, String>,
    ): VerifyKotlinFloor = also { task ->
        task.testFixturesJars.from(jar)
        task.testFixturesDependencies.set(dependencies.map { it.first })
        task.testFixturesDependencyNames.set(dependencies.map { it.second })
        task.testFixturesGraph.set(graph)
    }

    private fun fixturesJar(version: List<Int> = listOf(2, 3, 0)): File =
        jar("own-test-fixtures.jar", "a/F.class" to classFile(version))

    private fun above(name: String): File = jar(name, "x/X.class" to classFile(listOf(2, 5, 0)))

    @JUnitTest
    fun `test fixtures at the floor pass, and the report counts them apart`() {
        val shared = jar("dep.jar", "d/D.class" to classFile()) to newer
        val more = jar("more.jar", "m/M.class" to classFile()) to "com.example:more:1.0"
        val task = task(dependencies = listOf(shared)).withFixtures(fixturesJar(), graph("2.3.0"), shared, more)

        task.verify()

        assertEquals(
            "kotlin floor 2.3.0 (Kotlin metadata and kotlin-stdlib up to 2.3): 1 Kotlin class in 1 jar, 1 metadata " +
                "file, 1 Kotlin class in 1 dependency jar; test fixtures: 1 Kotlin class in 1 jar, 1 Kotlin class in " +
                "1 dependency jar more\n",
            task.report.get().asFile.readText(),
        )
    }

    @JUnitTest
    fun `what is above the floor in test fixtures is listed after the module's own, with their hint`() {
        val task = task(jars = listOf(above("own.jar"))).withFixtures(
            fixturesJar(listOf(2, 5, 0)),
            graph("2.5.0"),
            above("kotlin-stdlib-2.5.0.jar") to "$STDLIB:2.5.0",
            above("newer-1.0.jar") to newer,
        )

        assertEquals(
            """
            |:verifyKotlinFloor: the module breaks its Kotlin 2.3.0 floor (Kotlin metadata and kotlin-stdlib up to 2.3):
            |  - own.jar!x/X.class: Kotlin metadata 2.5.0, above 2.3
            |  - own-test-fixtures.jar!a/F.class: Kotlin metadata 2.5.0, above 2.3
            |  - $STDLIB:2.5.0, above 2.3: asked for by $newer, through $middle, on the test fixtures' compile classpath
            |  - newer-1.0.jar!x/X.class: Kotlin metadata 2.5.0, above 2.3, of $newer, through $middle, on the test fixtures' compile classpath
            |Compile the module and its test fixtures at the floor, take an older version of the dependency or declare it with implementation, in the test fixtures with testFixturesImplementation, or raise spartanBuild.kotlinFloor. A compiler often reads one line ahead, which Kotlin does not promise, so the check holds the module to the floor's own line.
            """.trimMargin(),
            assertFailsWith<VerificationException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `what is on both class paths is reported once, as the module's, with the module's hint`() {
        val shared = arrayOf(
            above("kotlin-stdlib-2.5.0.jar") to "$STDLIB:2.5.0",
            above("newer-1.0.jar") to newer,
        )
        val task = task(dependencies = shared.toList(), graph = graph("2.5.0"))
            .withFixtures(fixturesJar(), graph("2.5.0"), *shared)

        val message = assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

        assertEquals(
            listOf(
                "  - $STDLIB:2.5.0, above 2.3: asked for by $newer, through $middle",
                "  - newer-1.0.jar!x/X.class: Kotlin metadata 2.5.0, above 2.3, of $newer, through $middle",
            ),
            message.lines().filter { it.startsWith("  - ") },
        )
        assertFalse("testFixturesImplementation" in message, message)
    }

    @JUnitTest
    fun `a standard library that the test fixtures' variant publishes too is reported once`() {
        val task = task(metadata = metadata("2.5.0")).withFixtures(fixturesJar(), graph("2.5.0"))

        val message = assertFailsWith<VerificationException> { task.verify() }.message.orEmpty()

        assertEquals(
            listOf(
                "  - $STDLIB:2.5.0, above 2.3: asked for by $newer, through $middle, on the test fixtures' compile " +
                    "classpath",
            ),
            message.lines().filter { it.startsWith("  - ") },
        )
    }

    private fun assertCannotRead(broken: File, task: VerifyKotlinFloor) {
        assertEquals(
            ":verifyKotlinFloor: cannot read $broken: broken.jar!a/A.class: not a class file",
            assertFailsWith<GradleException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `a jar of the test fixtures that cannot be read fails with its path, and leaves no report`() {
        val broken = jar("broken.jar", "a/A.class" to "not a class".toByteArray())

        assertCannotRead(broken, task().withFixtures(broken, graph("2.3.0")))
    }

    @JUnitTest
    fun `a library of the test fixtures that cannot be read fails with its path, and leaves no report`() {
        val broken = jar("broken.jar", "a/A.class" to "not a class".toByteArray())

        assertCannotRead(broken, task().withFixtures(fixturesJar(), graph("2.3.0"), broken to "more"))
    }

    @JUnitTest
    fun `libraries of the test fixtures that do not match their names fail, and leave no report`() {
        val task = task().withFixtures(fixturesJar(), graph("2.3.0"))
        task.testFixturesDependencyNames.add(middle)

        assertEquals(
            ":verifyKotlinFloor: 0 dependencies with 1 names",
            assertFailsWith<IllegalStateException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }
    //endregion

    //region what cannot be checked
    @JUnitTest
    fun `a floor that is no release fails with the setting's message, and leaves no report`() {
        val task = task(floor = "2.3")

        assertEquals(
            "spartanBuild.kotlinFloor is not a Kotlin release: '2.3'. It takes a release in full, such as '2.3.0'.",
            assertFailsWith<InvalidUserDataException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `a dependency's jar that cannot be read fails with its path, and leaves no report`() {
        val broken = jar("broken.jar", "a/A.class" to "not a class".toByteArray())
        val task = task(dependencies = listOf(broken to newer))

        assertEquals(
            ":verifyKotlinFloor: cannot read $broken: broken.jar!a/A.class: not a class file",
            assertFailsWith<GradleException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `a jar of the module that cannot be read fails with its path, and leaves no report`() {
        val broken = jar("own.jar", "a/A.class" to "not a class".toByteArray())
        val task = task(jars = listOf(broken))

        assertEquals(
            ":verifyKotlinFloor: cannot read $broken: own.jar!a/A.class: not a class file",
            assertFailsWith<GradleException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `a module metadata file that cannot be read fails with its path, and leaves no report`() {
        //language=JSON
        val broken = metadata().apply { writeText("{}") }
        val task = task(metadata = broken)

        assertEquals(
            ":verifyKotlinFloor: cannot read $broken: No 'variants' list in $broken",
            assertFailsWith<GradleException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `dependencies that do not match their names fail, and leave no report`() {
        val task = task()
        task.dependencyNames.add(middle)

        assertEquals(
            ":verifyKotlinFloor: 1 dependencies with 2 names",
            assertFailsWith<IllegalStateException> { task.verify() }.message,
        )
        assertFalse(task.report.get().asFile.exists())
    }

    @JUnitTest
    fun `a selected version that cannot be compared fails, and leaves no report`() {
        val task = task(graph = graph("latest"))

        val message = assertFailsWith<GradleException> { task.verify() }.message.orEmpty()

        assertTrue(message.startsWith("$STDLIB:latest: "), message)
        assertFalse(task.report.get().asFile.exists())
    }
    //endregion

    private companion object {
        const val STDLIB = "org.jetbrains.kotlin:kotlin-stdlib"
    }
}
