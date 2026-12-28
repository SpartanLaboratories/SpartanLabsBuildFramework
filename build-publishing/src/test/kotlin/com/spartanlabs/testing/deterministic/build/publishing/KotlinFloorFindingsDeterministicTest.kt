package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.ConsumerGraph
import com.spartanlabs.build.publishing.KotlinLine
import com.spartanlabs.build.publishing.LibraryFinding
import com.spartanlabs.build.publishing.PublishedStandardLibrary
import com.spartanlabs.build.publishing.StandardLibrary
import com.spartanlabs.build.publishing.VersionRequest
import com.spartanlabs.build.publishing.originOf
import com.spartanlabs.build.publishing.publishedFindings
import com.spartanlabs.build.publishing.standardLibraryFindings
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - what the Kotlin-floor check says of its records, letter for letter: a standard library above,
 * at and below the floor, the dependencies that ask for it, the script's own declaration, a version that nothing asked
 * for, one that cannot be compared, the versions of the published metadata, and where a dependency comes from.
 */
class KotlinFloorFindingsDeterministicTest {

    //region fixtures
    private val floor = KotlinLine(2, 3)
    private val newer = "com.example:newer:1.0"
    private val middle = "project ':middle'"

    private fun library(
        version: String,
        vararg requests: VersionRequest,
        reasons: List<String> = listOf("requested"),
        module: String = STDLIB,
    ): StandardLibrary = StandardLibrary(module, version, requests.toList(), reasons)

    private fun findings(vararg libraries: StandardLibrary): List<LibraryFinding> =
        standardLibraryFindings(ConsumerGraph(libraries.toList(), emptyMap()), floor).getOrThrow()

    private fun text(library: StandardLibrary): String = findings(library).single().text
    //endregion

    //region standard libraries
    @JUnitTest
    fun `a standard library above the floor is a finding, and one at it, below it or a patch newer is none`() {
        val libraries = listOf("2.2.21", "2.3.0", "2.3.21", "2.4.0", "3.0.0").map { library(it) }

        assertEquals(
            listOf("$STDLIB:2.4.0", "$STDLIB:3.0.0"),
            findings(*libraries.toTypedArray()).map { it.component },
        )
    }

    @JUnitTest
    fun `each module of the standard library is judged by its own version`() {
        val findings = findings(library("2.3.0"), library("2.5.0", module = "$STDLIB-jdk8"))

        assertEquals(listOf("$STDLIB-jdk8:2.5.0"), findings.map { it.component })
    }

    @JUnitTest
    fun `the dependency that asks is named, with the script's dependency it comes through`() {
        val request = VersionRequest(newer, "2.5.0", listOf(middle))

        assertEquals("$STDLIB:2.5.0, above 2.3: asked for by $newer, through $middle", text(library("2.5.0", request)))
    }

    @JUnitTest
    fun `a dependency of the script itself comes through none, also where another brings it too`() {
        val request = VersionRequest(newer, "2.5.0", listOf(middle, newer))

        assertEquals("$STDLIB:2.5.0, above 2.3: asked for by $newer", text(library("2.5.0", request)))
    }

    @JUnitTest
    fun `several askers are named once each, and those at the floor are not`() {
        val other = "com.example:other:2.0"
        val text = text(
            library(
                "2.5.0",
                VersionRequest(null, "2.3.0", emptyList()),
                VersionRequest(newer, "2.5.0", listOf(middle, "project ':side'")),
                VersionRequest(newer, "2.4.0", listOf(middle, "project ':side'")),
                VersionRequest(other, "2.4.10", listOf(other)),
                VersionRequest("com.example:older:1.0", "2.2.0", listOf(middle)),
            ),
        )

        assertEquals(
            "$STDLIB:2.5.0, above 2.3: asked for by $newer, through $middle, project ':side'; $other",
            text,
        )
    }

    @JUnitTest
    fun `the module itself is named as its script`() {
        val request = VersionRequest(null, "2.5.0", emptyList())

        assertEquals("$STDLIB:2.5.0, above 2.3: asked for by this module's script", text(library("2.5.0", request)))
    }

    @JUnitTest
    fun `where nothing asks for a fixed version above the floor, Gradle's reasons are given, in Gradle's order`() {
        val requests = arrayOf(
            VersionRequest(null, "2.3.0", emptyList()),
            VersionRequest(newer, "[2.0,3.0)", listOf(newer)),
            VersionRequest(newer, "2.+", listOf(newer)),
            VersionRequest(newer, "", listOf(newer)),
        )

        assertEquals(
            "$STDLIB:2.5.0, above 2.3: no dependency asks for a fixed version above 2.3; Gradle's reasons for it: " +
                "requested, forced",
            text(library("2.5.0", *requests, reasons = listOf("requested", "forced"))),
        )
    }

    @JUnitTest
    fun `a selected version that cannot be compared is a failure`() {
        val graph = ConsumerGraph(listOf(library("2.5.0"), library("snapshot")), emptyMap())

        val failure = assertIs<GradleException>(standardLibraryFindings(graph, floor).exceptionOrNull())

        assertEquals(
            "$STDLIB:snapshot: a version that does not start with two whole numbers cannot be compared with the floor.",
            failure.message,
        )
    }
    //endregion

    //region published versions
    @JUnitTest
    fun `a published version above the floor names its file and its variant`() {
        val published = listOf(
            PublishedStandardLibrary(STDLIB, "2.4.10", "apiElements"),
            PublishedStandardLibrary(STDLIB, "2.3.21", "fixturesApiElements"),
        )

        assertEquals(
            listOf("maven/module.json: variant 'apiElements' publishes $STDLIB:2.4.10, above 2.3"),
            publishedFindings("maven/module.json", published, floor, emptySet()),
        )
    }

    @JUnitTest
    fun `a published version of a module that has a finding already is not reported again`() {
        val published = listOf(
            PublishedStandardLibrary(STDLIB, "2.4.10", "apiElements"),
            PublishedStandardLibrary("$STDLIB-jdk8", "2.4.10", "apiElements"),
        )

        assertEquals(
            listOf("maven/module.json: variant 'apiElements' publishes $STDLIB-jdk8:2.4.10, above 2.3"),
            publishedFindings("maven/module.json", published, floor, setOf(STDLIB)),
        )
    }
    //endregion

    //region origins
    @JUnitTest
    fun `a dependency's origin names it, and what it comes through unless the script declares it`() {
        val graph = ConsumerGraph(
            emptyList(),
            mapOf(middle to listOf(middle), newer to listOf(middle), "a:b:1" to listOf(middle, "a:b:1")),
        )

        assertEquals(", of $newer, through $middle", graph.originOf(newer))
        assertEquals(", of $middle", graph.originOf(middle))
        assertEquals(", of a:b:1", graph.originOf("a:b:1"))
    }
    //endregion

    private companion object {
        const val STDLIB = "org.jetbrains.kotlin:kotlin-stdlib"
    }
}
