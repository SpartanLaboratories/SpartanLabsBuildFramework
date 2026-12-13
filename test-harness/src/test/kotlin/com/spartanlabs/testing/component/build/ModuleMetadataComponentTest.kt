package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.harness.levelsAndMessages
import com.spartanlabs.testing.support.harness.recordingHarnessLogs
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [ModuleMetadata] over a `.module` text written in the test: the variants in file order, attribute
 * values with the types of their JSON forms (a quoted value a string, an unquoted literal its text, attributes that are
 * not an object none) and the conversion of `jvmVersion`, capabilities, dependencies and dependency constraints with
 * their version texts, none for a version or a text that is not one, file names, the lookups by variant name, a field
 * that is not an array or an element that is not an object read as no entry, and the failures for a file that is not
 * module metadata or holds an entry without a value the module metadata specification makes mandatory, a mandatory
 * value that is not a value read as missing, and what parsing logs.
 */
class ModuleMetadataComponentTest {

    @TempDir lateinit var directory: Path

    private fun file(text: String): Path = directory.resolve("sample.module").also { Files.writeString(it, text) }

    private fun metadata(): ModuleMetadata =
        ModuleMetadata.parse(
            file(
                //language=JSON
                """
                {
                  "formatVersion": "1.1",
                  "component": { "group": "sample.group", "module": "sample", "version": "1.0.0" },
                  "variants": [
                    {
                      "name": "apiElements",
                      "attributes": {
                        "org.gradle.usage": "java-api",
                        "org.gradle.jvm.version": 17,
                        "sample.flag": true,
                        "sample.large": 3000000000,
                        "sample.ratio": 1.5,
                        "sample.nothing": null,
                        "sample.nested": { "a": [1, 2] }
                      },
                      "capabilities": [
                        { "group": "sample.group", "name": "sample", "version": "1.0.0" },
                        { "group": "sample.group", "name": "sample-extras", "version": "1.0.0" }
                      ],
                      "dependencies": [
                        { "group": "other.group", "module": "first", "version": { "requires": "2.0" } },
                        { "group": "other.group", "module": "second", "version": { "strictly": "3.1", "requires": "3.1" } },
                        { "group": "other.group", "module": "third" }
                      ],
                      "dependencyConstraints": [
                        { "group": "other.group", "module": "pinned", "version": { "strictly": "4.0" } },
                        { "group": "other.group", "module": "capped", "version": { "requires": "5.0" } }
                      ],
                      "files": [
                        { "name": "sample-1.0.0.jar", "url": "sample-1.0.0.jar", "size": 10 },
                        { "name": "sample-1.0.0-extras.jar", "url": "sample-1.0.0-extras.jar", "size": 20 }
                      ]
                    },
                    {
                      "name": "runtimeElements",
                      "attributes": { "org.gradle.usage": "java-runtime", "org.gradle.jvm.version": "seventeen" }
                    },
                    { "name": "bare" }
                  ]
                }
                """.trimIndent(),
            ),
        ).getOrThrow()

    // A metadata file whose one variant, v, holds these JSON members besides its name.
    private fun variantWith(members: String): Path =
        //language=JSON
        file("{ \"variants\": [{ \"name\": \"v\", $members }] }")

    // parse fails for metadataFile with an IllegalArgumentException that names the entry, the file and the missing key.
    private fun assertMissing(metadataFile: Path, entry: String, key: String) {
        val failure = assertIs<IllegalArgumentException>(ModuleMetadata.parse(metadataFile).exceptionOrNull())
        assertEquals("$entry in $metadataFile has no '$key'", failure.message)
    }

    //region a well-formed file
    @JUnitTest
    fun `the variants are read in file order`() {
        assertEquals(listOf("apiElements", "runtimeElements", "bare"), metadata().variants.map { it.name })
    }

    @JUnitTest
    fun `attribute values keep the types of their JSON forms`() {
        val attributes = metadata().variant("apiElements").getOrThrow().attributes

        assertEquals("java-api", attributes["org.gradle.usage"])
        assertEquals(17, attributes["org.gradle.jvm.version"])
        assertIs<Int>(attributes["org.gradle.jvm.version"])
        assertEquals(true, attributes["sample.flag"])
        assertEquals(3_000_000_000L, attributes["sample.large"])
        assertIs<Long>(attributes["sample.large"])
        assertEquals(1.5, attributes["sample.ratio"])
        assertIs<Double>(attributes["sample.ratio"])
        assertTrue("sample.nothing" in attributes)
        assertNull(attributes["sample.nothing"])
        assertEquals("{\"a\":[1,2]}", attributes["sample.nested"])
    }

    @JUnitTest
    fun `capabilities are group, name and version`() {
        assertEquals(
            listOf("sample.group:sample:1.0.0", "sample.group:sample-extras:1.0.0"),
            metadata().variant("apiElements").getOrThrow().capabilities,
        )
    }

    @JUnitTest
    fun `dependencies and dependency constraints read requires and strictly`() {
        val variant = metadata().variant("apiElements").getOrThrow()

        assertEquals(
            listOf(
                listOf("other.group", "first", "2.0", null),
                listOf("other.group", "second", "3.1", "3.1"),
                listOf("other.group", "third", null, null),
            ),
            variant.dependencies.map { listOf(it.group, it.module, it.requires, it.strictly) },
        )
        assertEquals(
            listOf(listOf("other.group", "pinned", null, "4.0"), listOf("other.group", "capped", "5.0", null)),
            variant.dependencyConstraints.map { listOf(it.group, it.module, it.requires, it.strictly) },
        )
    }

    @JUnitTest
    fun `files are the names of the file entries`() {
        assertEquals(
            listOf("sample-1.0.0.jar", "sample-1.0.0-extras.jar"),
            metadata().variant("apiElements").getOrThrow().files,
        )
    }

    @JUnitTest
    fun `a variant that declares nothing has empty lists`() {
        val bare = metadata().variant("bare").getOrThrow()

        assertEquals(emptyMap(), bare.attributes)
        assertEquals(emptyList(), bare.capabilities)
        assertEquals(emptyList(), bare.dependencies)
        assertEquals(emptyList(), bare.dependencyConstraints)
        assertEquals(emptyList(), bare.files)
    }

    @JUnitTest
    fun `variant finds a variant by name and fails for an absent one`() {
        assertEquals("apiElements", metadata().variant("apiElements").getOrThrow().name)
        assertIs<NoSuchElementException>(metadata().variant("nope").exceptionOrNull())
    }

    @JUnitTest
    fun `jvmVersion reads the numeric attribute and fails without one`() {
        assertEquals(17, metadata().jvmVersion("apiElements").getOrThrow())
        assertIs<NoSuchElementException>(metadata().jvmVersion("bare").exceptionOrNull())
        assertIs<NoSuchElementException>(metadata().jvmVersion("runtimeElements").exceptionOrNull())
        assertIs<NoSuchElementException>(metadata().jvmVersion("nope").exceptionOrNull())
    }

    @JUnitTest
    fun `variantAttributes maps each variant's name to its attributes`() {
        val attributes = metadata().variantAttributes

        assertEquals(setOf("apiElements", "runtimeElements", "bare"), attributes.keys)
        assertEquals(mapOf("org.gradle.usage" to "java-runtime", "org.gradle.jvm.version" to "seventeen"), attributes["runtimeElements"])
    }

    @JUnitTest
    fun `the attribute constant is Gradle's name`() {
        assertEquals("org.gradle.jvm.version", ModuleMetadata.JVM_VERSION_ATTRIBUTE)
    }
    //endregion

    //region failures
    @JUnitTest
    fun `a missing file is a failure`() {
        assertTrue(ModuleMetadata.parse(directory.resolve("missing.module")).isFailure)
    }

    @JUnitTest
    fun `malformed JSON is a failure`() {
        assertTrue(ModuleMetadata.parse(file("{ \"variants\": [")).isFailure)
    }

    @JUnitTest
    fun `an array root is a failure`() {
        assertTrue(ModuleMetadata.parse(file("[{ \"name\": \"apiElements\" }]")).isFailure)
    }

    @JUnitTest
    fun `a missing variants array is a failure`() {
        assertTrue(ModuleMetadata.parse(file("{ \"formatVersion\": \"1.1\" }")).isFailure)
        assertTrue(ModuleMetadata.parse(file("{ \"variants\": { \"name\": \"apiElements\" } }")).isFailure)
    }

    @JUnitTest
    fun `a variant without a name is a failure`() {
        assertTrue(ModuleMetadata.parse(file("{ \"variants\": [{ \"attributes\": {} }] }")).isFailure)
        assertTrue(ModuleMetadata.parse(file("{ \"variants\": [\"apiElements\"] }")).isFailure)
        assertMissing(file("{ \"variants\": [{ \"attributes\": {} }] }"), "A variant", "name")
        assertMissing(file("{ \"variants\": [{ \"name\": null }] }"), "A variant", "name")
    }

    @JUnitTest
    fun `an entry without a value the specification makes mandatory is a failure that names it`() {
        val capability = "A capability of variant 'v'"
        assertMissing(variantWith("\"capabilities\": [{ \"name\": \"c\", \"version\": \"1\" }]"), capability, "group")
        assertMissing(variantWith("\"capabilities\": [{ \"group\": \"g\", \"version\": \"1\" }]"), capability, "name")
        assertMissing(variantWith("\"capabilities\": [{ \"group\": \"g\", \"name\": \"c\", \"version\": null }]"), capability, "version")
        assertMissing(variantWith("\"dependencies\": [{ \"module\": \"m\" }]"), "A dependency of variant 'v'", "group")
        assertMissing(variantWith("\"dependencies\": [{ \"group\": \"g\", \"module\": null }]"), "A dependency of variant 'v'", "module")
        assertMissing(variantWith("\"dependencyConstraints\": [{ \"group\": \"g\" }]"), "A dependency constraint of variant 'v'", "module")
        assertMissing(variantWith("\"files\": [{ \"url\": \"a.jar\" }]"), "A file of variant 'v'", "name")
    }
    //endregion

    //region values of an unexpected JSON type
    @JUnitTest
    fun `a field that is not an array and an element that is not an object give no entry`() {
        val variant = ModuleMetadata.parse(variantWith("\"capabilities\": \"c\", \"files\": [\"a.jar\"]")).getOrThrow()
            .variant("v").getOrThrow()

        assertEquals(emptyList(), variant.capabilities)
        assertEquals(emptyList(), variant.files)
    }

    @JUnitTest
    fun `a quoted value is a string and an unquoted literal of no other type is its text`() {
        val attributes = ModuleMetadata.parse(
            variantWith("\"attributes\": { \"flag\": \"true\", \"jvm\": \"17\", \"bare\": abc, \"list\": [1] }"),
        ).getOrThrow().variant("v").getOrThrow().attributes

        assertEquals(mapOf("flag" to "true", "jvm" to "17", "bare" to "abc", "list" to "[1]"), attributes)
    }

    @JUnitTest
    fun `attributes that are not an object read as none`() {
        val variant = ModuleMetadata.parse(variantWith("\"attributes\": [1]")).getOrThrow().variant("v").getOrThrow()

        assertEquals(emptyMap(), variant.attributes)
    }

    @JUnitTest
    fun `jvmVersion converts a number with toInt and fails for a quoted one`() {
        val metadata = ModuleMetadata.parse(
            file(
                //language=JSON
                "{ \"variants\": [" +
                    "{ \"name\": \"decimal\", \"attributes\": { \"org.gradle.jvm.version\": 17.0 } }, " +
                    "{ \"name\": \"wide\", \"attributes\": { \"org.gradle.jvm.version\": 4294967313 } }, " +
                    "{ \"name\": \"quoted\", \"attributes\": { \"org.gradle.jvm.version\": \"17\" } }" +
                    "] }",
            ),
        ).getOrThrow()

        assertEquals(17, metadata.jvmVersion("decimal").getOrThrow())
        assertEquals(17, metadata.jvmVersion("wide").getOrThrow())
        assertIs<NoSuchElementException>(metadata.jvmVersion("quoted").exceptionOrNull())
    }

    @JUnitTest
    fun `a version that is not an object and version texts that are not values read as none`() {
        val variant = ModuleMetadata.parse(
            variantWith(
                "\"dependencies\": [" +
                    "{ \"group\": \"g\", \"module\": \"a\", \"version\": \"1.0\" }, " +
                    "{ \"group\": \"g\", \"module\": \"b\", \"version\": { \"requires\": { \"x\": 1 }, \"strictly\": [\"2\"] } }" +
                    "]",
            ),
        ).getOrThrow().variant("v").getOrThrow()

        assertEquals(listOf("g:a:*", "g:b:*"), variant.dependencies.map { it.toString() })
    }

    @JUnitTest
    fun `a mandatory value that is an object reads as missing`() {
        assertMissing(
            variantWith("\"capabilities\": [{ \"group\": \"g\", \"name\": { \"x\": 1 }, \"version\": \"1\" }]"),
            "A capability of variant 'v'",
            "name",
        )
    }
    //endregion

    //region logging
    @JUnitTest
    fun `parsing logs the variant count and a failure with its exception`() {
        val (_, parsed) = recordingHarnessLogs { metadata() }
        val missing = directory.resolve("missing.module")
        val (_, failed) = recordingHarnessLogs { ModuleMetadata.parse(missing) }

        assertEquals(
            listOf(Level.DEBUG to "parsed 3 variants from ${directory.resolve("sample.module")}"),
            parsed.levelsAndMessages(),
        )
        assertEquals(listOf(Level.WARN to "could not parse $missing"), failed.levelsAndMessages())
        assertNotNull(failed.single().throwableProxy)
    }
    //endregion
}
