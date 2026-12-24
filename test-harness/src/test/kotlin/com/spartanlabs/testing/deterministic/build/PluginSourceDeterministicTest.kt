package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
import com.spartanlabs.testing.support.build.PluginSource
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [PluginSource]: what each of the two sources renders for a settings `repositories` block and for
 * a plugin request, the one `exclusiveContent` block of the published source with the union of its repositories' groups,
 * the init script that puts that block in front of a build's own repositories, and the published sources and plugin
 * requests it refuses.
 */
class PluginSourceDeterministicTest {

    private val first: URI = URI("file:///file-repositories/a/")
    private val second: URI = URI("file:///file-repositories/b/")

    private fun published(vararg repositories: FileRepository): PluginSource.Published =
        PluginSource.Published(repositories.toList(), "1.0.0-SNAPSHOT")

    //region the injected source
    @JUnitTest
    fun `injected - the classpath is injected`() {
        assertTrue(PluginSource.Injected.injectsClasspath)
    }

    @JUnitTest
    fun `injected - the repositories are Maven Central alone`() {
        assertEquals(listOf("mavenCentral()"), PluginSource.Injected.repositoryStatements())
    }

    @JUnitTest
    fun `injected - a plugin is requested by its id alone`() {
        assertEquals("id(\"a.b\")", PluginSource.Injected.pluginRequest("a.b"))
        assertEquals("id(\"a.b\") apply false", PluginSource.Injected.pluginRequest("a.b", apply = false))
    }
    //endregion

    //region the published source
    @JUnitTest
    fun `published - the classpath is not injected`() {
        assertFalse(published(FileRepository("r1", first, setOf("g1"))).injectsClasspath)
    }

    @JUnitTest
    fun `published - a plugin is requested at the version`() {
        val source = published(FileRepository("r1", first, setOf("g1")))

        assertEquals("id(\"a.b\") version \"1.0.0-SNAPSHOT\"", source.pluginRequest("a.b"))
        assertEquals("id(\"a.b\") version \"1.0.0-SNAPSHOT\" apply false", source.pluginRequest("a.b", apply = false))
    }

    @JUnitTest
    fun `published - one repository renders one exclusive content block and then Maven Central`() {
        val source = published(FileRepository("r1", first, setOf("g1", "g2")))

        assertEquals(
            listOf(
                "exclusiveContent {",
                "    forRepositories(",
                "        maven { name = \"r1\"; url = uri(\"file:///file-repositories/a/\") },",
                "    )",
                "    filter {",
                "        includeGroupAndSubgroups(\"g1\")",
                "        includeGroupAndSubgroups(\"g2\")",
                "    }",
                "}",
                "mavenCentral()",
            ),
            source.repositoryStatements(),
        )
    }

    @JUnitTest
    fun `published - two repositories share one block and each group is listed once in first-seen order`() {
        val source = published(
            FileRepository("r1", first, setOf("g1", "g2")),
            FileRepository("r2", second, setOf("g2", "g3")),
        )

        assertEquals(
            listOf(
                "exclusiveContent {",
                "    forRepositories(",
                "        maven { name = \"r1\"; url = uri(\"file:///file-repositories/a/\") },",
                "        maven { name = \"r2\"; url = uri(\"file:///file-repositories/b/\") },",
                "    )",
                "    filter {",
                "        includeGroupAndSubgroups(\"g1\")",
                "        includeGroupAndSubgroups(\"g2\")",
                "        includeGroupAndSubgroups(\"g3\")",
                "    }",
                "}",
                "mavenCentral()",
            ),
            source.repositoryStatements(),
        )
        assertEquals(listOf("g1", "g2", "g3"), source.groups.toList())
    }

    @JUnitTest
    fun `published - the init script puts the block in front of a build's plugin and dependency repositories alone`() {
        assertEquals(
            //language=kotlin
            """
            |beforeSettings {
            |    pluginManagement {
            |        repositories {
            |            exclusiveContent {
            |                forRepositories(
            |                    maven { name = "r1"; url = uri("file:///file-repositories/a/") },
            |                )
            |                filter {
            |                    includeGroupAndSubgroups("g1")
            |                }
            |            }
            |        }
            |    }
            |    dependencyResolutionManagement {
            |        repositories {
            |            exclusiveContent {
            |                forRepositories(
            |                    maven { name = "r1"; url = uri("file:///file-repositories/a/") },
            |                )
            |                filter {
            |                    includeGroupAndSubgroups("g1")
            |                }
            |            }
            |        }
            |    }
            |}
            |""".trimMargin(),
            published(FileRepository("r1", first, setOf("g1"))).initScript(),
        )
    }

    @JUnitTest
    fun `no statement of either source mentions the plugin portal`() {
        val statements = PluginSource.Injected.repositoryStatements() +
            published(FileRepository("r1", first, setOf("g1")), FileRepository("r2", second, setOf("g2"))).repositoryStatements()

        statements.forEach { assertFalse("gradlePluginPortal" in it, it) }
    }

    @JUnitTest
    fun `published - a dollar sign in a group is escaped`() {
        val statements = published(FileRepository("r1", first, setOf("g\$h"))).repositoryStatements()

        assertTrue("        includeGroupAndSubgroups(\"g\\\$h\")" in statements, statements.toString())
    }

    @JUnitTest
    fun `both sources escape a plugin id and the published one its version`() {
        val source = PluginSource.Published(listOf(FileRepository("r1", first, setOf("g1"))), "1\$0\"\\")

        assertEquals("id(\"a\\\$b\\\"c\\\\d\")", PluginSource.Injected.pluginRequest("a\$b\"c\\d"))
        assertEquals("id(\"a\\\$b\\\"c\\\\d\") version \"1\\\$0\\\"\\\\\"", source.pluginRequest("a\$b\"c\\d"))
    }
    //endregion

    //region programmer errors
    @JUnitTest
    fun `a published source with no repository is refused`() {
        assertFailsWith<IllegalArgumentException> { PluginSource.Published(emptyList(), "1.0.0-SNAPSHOT") }
    }

    @JUnitTest
    fun `a published source with two repositories named alike is refused`() {
        assertFailsWith<IllegalArgumentException> {
            published(FileRepository("r1", first, setOf("g1")), FileRepository("r1", second, setOf("g2")))
        }
    }

    @JUnitTest
    fun `a published source with a blank version or a version with whitespace is refused`() {
        listOf("", " ", "1.0.0 SNAPSHOT").forEach { version ->
            assertFailsWith<IllegalArgumentException>(version) {
                PluginSource.Published(listOf(FileRepository("r1", first, setOf("g1"))), version)
            }
        }
    }

    @JUnitTest
    fun `a plugin request with a blank id or an id with whitespace is refused by both sources`() {
        val sources = listOf(PluginSource.Injected, published(FileRepository("r1", first, setOf("g1"))))

        sources.forEach { source ->
            listOf("", " ", "a b").forEach { id ->
                assertFailsWith<IllegalArgumentException>("$source '$id'") { source.pluginRequest(id) }
            }
        }
    }
    //endregion
}
