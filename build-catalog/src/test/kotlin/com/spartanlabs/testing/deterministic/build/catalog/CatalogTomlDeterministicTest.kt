package com.spartanlabs.testing.deterministic.build.catalog

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.catalog.CatalogToml
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the catalog reader on literal text: the form Gradle generates read whole, its tables in order
 * and a plugin with a literal version read as its two fields; the source form, a library's `module` split and comments
 * skipped; the two forms read alike; aliases normalised, with a clash refused; the aliases of every table, a bundle's
 * among them; `\r\n` and `\n` read alike; and each form it refuses, with its line and the reason.
 */
class CatalogTomlDeterministicTest {

    private fun parsed(text: String): CatalogToml = CatalogToml.parse(text).getOrThrow()

    private fun assertRefused(text: String, line: Int, reason: String) {
        val failure = CatalogToml.parse(text).exceptionOrNull()

        assertIs<IllegalArgumentException>(failure, text)
        assertTrue(failure.message.orEmpty().startsWith("line $line:"), failure.message)
        assertTrue(reason in failure.message.orEmpty(), failure.message)
    }

    //region the generated form
    @JUnitTest
    fun `the generated form is read whole, its tables in order`() {
        val catalog = parsed(GENERATED)

        assertEquals(listOf("metadata", "versions", "libraries", "plugins"), catalog.tableNames)
        assertEquals(7, catalog.versions().size)
        assertEquals(3, catalog.libraries().size)
        assertEquals(8, catalog.plugins().size)
    }

    @JUnitTest
    fun `the generated form reads a plugin with a literal version as its id and version alone`() {
        assertEquals(
            mapOf("id" to "io.github.spartanlaboratories.build.base", "version" to "1.0.0-SNAPSHOT"),
            parsed(GENERATED).plugins()["build-base"],
        )
    }

    @JUnitTest
    fun `the generated form reads a plugin with a version reference as its id and version ref`() {
        assertEquals(
            mapOf("id" to "org.jetbrains.dokka", "version.ref" to "dokka"),
            parsed(GENERATED).plugins()["dokka"],
        )
    }

    @JUnitTest
    fun `the generated form reads a library with its space before the closing brace`() {
        assertEquals(
            mapOf("group" to "org.junit", "name" to "junit-bom", "version.ref" to "junit"),
            parsed(GENERATED).libraries()["junit-bom"],
        )
    }
    //endregion

    //region the source form
    @JUnitTest
    fun `the source form splits a library's module, keeps version ref and skips comments and blank lines`() {
        val catalog = parsed(SOURCE)

        assertEquals(listOf("versions", "plugins", "libraries"), catalog.tableNames)
        assertEquals(mapOf("kotlin" to "2.5.0", "logback" to "1.6.8"), catalog.versions())
        assertEquals(
            mapOf("group" to "ch.qos.logback", "name" to "logback-classic", "version.ref" to "logback"),
            catalog.libraries()["logback-classic"],
        )
        assertEquals(mapOf("id" to "org.jetbrains.kotlin.jvm", "version.ref" to "kotlin"), catalog.plugins()["kotlin-jvm"])
    }

    @JUnitTest
    fun `the two forms read alike`() {
        val source = parsed(SOURCE)
        val generated = parsed(GENERATED)

        assertEquals(source.libraries()["logback-classic"], generated.libraries()["logback-classic"])
        assertEquals(source.plugins()["kotlin-jvm"], generated.plugins()["kotlin-jvm"])
    }

    @JUnitTest
    fun `CRLF and LF text read alike`() {
        val crlf = parsed(SOURCE.replace("\n", "\r\n"))
        val lf = parsed(SOURCE)

        assertEquals(lf.tableNames, crlf.tableNames)
        assertEquals(lf.versions(), crlf.versions())
        assertEquals(lf.libraries(), crlf.libraries())
        assertEquals(lf.plugins(), crlf.plugins())
    }
    //endregion

    //region aliases
    @JUnitTest
    fun `aliases are normalised`() {
        val catalog = parsed(
            //language=TOML
            """
            [plugins]
            build_base = { id = "a", version = "1" }
            build.jvm_library = { id = "b", version = "1" }
            """.trimIndent(),
        )

        assertEquals(setOf("build-base", "build-jvm-library"), catalog.plugins().keys)
        assertEquals("build-base", CatalogToml.normalized("build.base"))
        assertEquals("build-base", CatalogToml.normalized("build_base"))
    }

    @JUnitTest
    fun `two keys that normalise to one alias fail the parse`() {
        assertRefused(
            //language=TOML
            """
            [plugins]
            build-base = { id = "a", version = "1" }
            build_base = { id = "b", version = "1" }
            """.trimIndent(),
            line = 3,
            reason = "a second key of [plugins] normalises to build-base",
        )
    }

    @JUnitTest
    fun `aliases span the tables, a bundle's among them`() {
        val catalog = parsed(
            //language=TOML
            """
            [versions]
            kotlin = "2.5.0"
            [libraries]
            junit-bom = { module = "org.junit:junit-bom", version = "5.14.5" }
            [bundles]
            test_tools = ["junit-bom"]
            [plugins]
            kotlin-jvm = { id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }
            """.trimIndent(),
        )

        assertEquals(setOf("kotlin", "junit-bom", "test-tools", "kotlin-jvm"), catalog.aliases())
    }
    //endregion

    //region refusals
    @JUnitTest
    fun `an entry before any table fails the parse`() {
        assertRefused(
            //language=TOML
            "# a comment\nkotlin = \"2.5.0\"",
            line = 2,
            reason = "an entry before the first table",
        )
    }

    @JUnitTest
    fun `an unknown table fails the parse`() {
        assertRefused(
            //language=TOML
            "[versions]\nkotlin = \"2.5.0\"\n[tools]",
            line = 3,
            reason = "unknown table [tools]",
        )
    }

    @JUnitTest
    fun `a line with no equals sign fails the parse`() {
        assertRefused(
            //language=TOML
            "[versions]\nkotlin \"2.5.0\"",
            line = 2,
            reason = "no '=' in: kotlin",
        )
    }

    @JUnitTest
    fun `an unquoted version fails the parse`() {
        assertRefused(
            //language=TOML
            "[versions]\nkotlin = 2.5.0",
            line = 2,
            reason = "not a quoted string: 2.5.0",
        )
    }

    @JUnitTest
    fun `a library that is not an inline table fails the parse`() {
        assertRefused(
            //language=TOML
            "[libraries]\njunit-bom = \"org.junit:junit-bom:5.14.5\"",
            line = 2,
            reason = "not an inline table",
        )
    }

    @JUnitTest
    fun `a plugin that is not an inline table fails the parse`() {
        assertRefused(
            //language=TOML
            "[plugins]\nkotlin-jvm = \"org.jetbrains.kotlin.jvm:2.5.0\"",
            line = 2,
            reason = "not an inline table",
        )
    }

    @JUnitTest
    fun `a field with no equals sign in an inline table fails the parse`() {
        assertRefused(
            //language=TOML
            "[plugins]\nkotlin-jvm = { id \"org.jetbrains.kotlin.jvm\", version.ref = \"kotlin\" }",
            line = 2,
            reason = "no '=' in the field: id",
        )
    }

    @JUnitTest
    fun `an unknown key in an inline table fails the parse`() {
        assertRefused(
            //language=TOML
            "[plugins]\n\nkotlin-jvm = { id = \"org.jetbrains.kotlin.jvm\", ref = \"kotlin\" }",
            line = 3,
            reason = "unknown key ref",
        )
    }

    @JUnitTest
    fun `a version written as a nested table fails the parse`() {
        assertRefused(
            //language=TOML
            "[plugins]\nkotlin-jvm = { id = \"org.jetbrains.kotlin.jvm\", version = { ref = \"x\" } }",
            line = 2,
            reason = "not a quoted string: {",
        )
    }

    @JUnitTest
    fun `a module with no colon fails the parse`() {
        assertRefused(
            //language=TOML
            "[libraries]\njunit-bom = { module = \"org.junit.junit-bom\", version.ref = \"junit\" }",
            line = 2,
            reason = "module is not group:name",
        )
    }

    @JUnitTest
    fun `a module with an empty part fails the parse`() {
        assertRefused(
            //language=TOML
            "[libraries]\njunit-bom = { module = \"org.junit:\", version.ref = \"junit\" }",
            line = 2,
            reason = "module is not group:name",
        )
    }

    @JUnitTest
    fun `a module with a second colon fails the parse`() {
        assertRefused(
            //language=TOML
            "[libraries]\njunit-bom = { module = \"org.junit:junit-bom:5.14.5\" }",
            line = 2,
            reason = "module is not group:name",
        )
    }
    //endregion

    private companion object {
        // The catalog Gradle generates from gradle/libs.versions.toml with the framework's three plugins added.
        //language=TOML
        val GENERATED = """
            #
            # This file has been generated by Gradle and is intended to be consumed by Gradle
            #
            [metadata]
            format.version = "1.1"

            [versions]
            binary-compatibility-validator = "0.18.2"
            detekt = "2.0.0-alpha.7"
            dokka = "2.3.1"
            junit = "5.14.5"
            kotlin = "2.5.0"
            logback = "1.6.8"
            vanniktech-maven-publish = "0.37.0"

            [libraries]
            junit-bom = {group = "org.junit", name = "junit-bom", version.ref = "junit" }
            kotlin-test-junit5 = {group = "org.jetbrains.kotlin", name = "kotlin-test-junit5", version.ref = "kotlin" }
            logback-classic = {group = "ch.qos.logback", name = "logback-classic", version.ref = "logback" }

            [plugins]
            binary-compatibility-validator = {id = "org.jetbrains.kotlinx.binary-compatibility-validator", version.ref = "binary-compatibility-validator" }
            build-base = {id = "io.github.spartanlaboratories.build.base", version = "1.0.0-SNAPSHOT" }
            build-jvm-library = {id = "io.github.spartanlaboratories.build.jvm-library", version = "1.0.0-SNAPSHOT" }
            build-publishing = {id = "io.github.spartanlaboratories.build.publishing", version = "1.0.0-SNAPSHOT" }
            detekt = {id = "dev.detekt", version.ref = "detekt" }
            dokka = {id = "org.jetbrains.dokka", version.ref = "dokka" }
            kotlin-jvm = {id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }
            vanniktech-maven-publish = {id = "com.vanniktech.maven.publish", version.ref = "vanniktech-maven-publish" }

        """.trimIndent()

        // A source catalog in the form of gradle/libs.versions.toml: a comment header, tables out of Gradle's order.
        //language=TOML
        val SOURCE = """
            # The versions the framework's conventions use.
            # A second comment line.

            [versions]
            kotlin = "2.5.0"
            logback = "1.6.8"

            # The plugins.
            [plugins]
            kotlin-jvm = { id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }

            [libraries]
            logback-classic = { module = "ch.qos.logback:logback-classic", version.ref = "logback" }
        """.trimIndent()
    }
}
