package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.FixturesScan
import com.spartanlabs.build.publishing.FixturesVariant
import com.spartanlabs.build.publishing.TestFixturesScan
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the scan of the test-fixtures check on metadata texts the test writes: a variant found by a
 * capability of test fixtures, whatever its name, or by its own name; the variant of the fixtures' sources, which is no
 * library; the variants of a module's own code, also where the module is named like test fixtures, and of another
 * feature, which are no test fixtures; and the count of all of them.
 */
class TestFixturesScanDeterministicTest {

    //region fixtures
    @TempDir lateinit var directory: File

    private fun scan(vararg variants: String, module: String = "core"): FixturesScan {
        val file = File(directory, "module.json")
        //language=JSON
        val component = """{"group": "com.example", "module": "$module", "version": "1.0.0"}"""
        file.writeText(
            //language=JSON
            """{"formatVersion": "1.1", "component": $component, "variants": [${variants.joinToString(", ")}]}""",
        )
        return TestFixturesScan.scan(file).getOrThrow()
    }

    private fun variant(name: String, vararg capabilities: String, category: String = "library"): String {
        val carried = capabilities.joinToString(", ") {
            //language=JSON
            """{"group": "com.example", "name": "$it", "version": "1.0.0"}"""
        }
        //language=JSON
        return """{"name": "$name", "attributes": {"org.gradle.category": "$category"}, "capabilities": [$carried]}"""
    }
    //endregion

    //region tests
    @JUnitTest
    fun `a variant with a capability of test fixtures is one, whatever its name`() {
        assertEquals(
            listOf(FixturesVariant("fakesApiElements", listOf("com.example:core-test-fixtures"), isLibrary = true)),
            scan(variant("fakesApiElements", "core-test-fixtures")).fixtures,
        )
    }

    @JUnitTest
    fun `a variant named after the test fixtures is one without a capability`() {
        assertEquals(
            listOf(FixturesVariant("testFixturesExtraElements", emptyList(), isLibrary = true)),
            scan(variant("testFixturesExtraElements")).fixtures,
        )
    }

    @JUnitTest
    fun `of several capabilities those of test fixtures are named, in the file's order`() {
        assertEquals(
            listOf("com.example:core-test-fixtures", "com.example:own-test-fixtures"),
            scan(variant("testFixturesApiElements", "core-test-fixtures", "other", "own-test-fixtures"))
                .fixtures.single().capabilities,
        )
    }

    @JUnitTest
    fun `the variant of the fixtures' sources is one of test fixtures and no library`() {
        val found = scan(variant("testFixturesSourcesElements", "core-test-fixtures", category = "documentation"))

        assertEquals(listOf(false), found.fixtures.map { it.isLibrary })
    }

    @JUnitTest
    fun `the capability of another feature is none of test fixtures`() {
        val features = arrayOf("core", "core-test-fixtures-extra", "core-testFixtures")

        assertEquals(emptyList(), scan(variant("extraApiElements", *features)).fixtures)
    }

    @JUnitTest
    fun `a capability that names the published module is none of test fixtures, whatever the module is called`() {
        val own = variant("apiElements", "http-test-fixtures", "legacy")
        val ofFixtures = variant("testFixturesApiElements", "http-test-fixtures-test-fixtures")

        assertEquals(
            listOf("com.example:http-test-fixtures-test-fixtures"),
            scan(own, ofFixtures, module = "http-test-fixtures").fixtures.single().capabilities,
        )
        assertEquals(1, scan(own, module = "http").fixtures.size)
    }

    @JUnitTest
    fun `upper and lower case count, in the name and in the capability`() {
        val names = listOf("TestFixturesApiElements", "testfixturesApiElements").map { variant(it) }

        assertEquals(emptyList(), scan(*names.toTypedArray(), variant("a", "core-Test-Fixtures")).fixtures)
    }

    @JUnitTest
    fun `every variant is counted, and the test fixtures come in the file's order`() {
        val found = scan(
            variant("apiElements"),
            variant("testFixturesRuntimeElements"),
            variant("sourcesElements", category = "documentation"),
            variant("testFixturesApiElements"),
        )

        assertEquals(4, found.variants)
        assertEquals(listOf("testFixturesRuntimeElements", "testFixturesApiElements"), found.fixtures.map { it.name })
        assertEquals(FixturesScan(0, emptyList()), scan())
    }

    @JUnitTest
    fun `a variant with neither capabilities nor attributes is told by its name, and is a library`() {
        assertEquals(
            FixturesScan(2, listOf(FixturesVariant("testFixturesApiElements", emptyList(), isLibrary = true))),
            //language=JSON
            scan("""{"name": "apiElements"}""", """{"name": "testFixturesApiElements"}"""),
        )
    }
    //endregion
}
