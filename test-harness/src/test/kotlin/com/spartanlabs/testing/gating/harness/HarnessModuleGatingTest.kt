package com.spartanlabs.testing.gating.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.ByteBuffer
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the module's build. The script, read as text, applies the JVM library plugin of the framework's latest
 * release by its alias, at no version of its own, then the nested-build convention, and nothing that publishes; it
 * holds the module to Kotlin's API version 2.4 and declares the standard library. The module's own class files are Java
 * 17's.
 */
class HarnessModuleGatingTest {

    private val script: String = repositoryDirectory.resolve("test-harness/build.gradle.kts").readText()

    @JUnitTest
    fun `the script applies the release's plugin, then the nested-build convention, and nothing that publishes`() {
        val plugins = script.substringAfter("plugins {").substringBefore("}")

        assertEquals(
            listOf("alias(spartan.plugins.build.jvm.library)", """id("buildframework.nested-build-tests")"""),
            plugins.lines().map { it.trim() }.filter { it.isNotEmpty() },
        )
        listOf("buildframework.publication", "buildframework.test-repository", "build.publishing", "maven-publish", "maven.publish")
            .forEach { assertFalse(it in script, it) }
    }

    @JUnitTest
    fun `the module compiles for Java 17`() {
        // ModuleMetadata stands for any class of the module's main source set. A class file's header is eight bytes;
        // the last two are its major version, big-endian.
        val type = ModuleMetadata::class.java
        val header = checkNotNull(type.getResourceAsStream("${type.simpleName}.class")).use { it.readNBytes(8) }

        assertEquals(JAVA_17_MAJOR, ByteBuffer.wrap(header).getShort(6).toInt())
    }

    @JUnitTest
    fun `the script holds the module to Kotlin's API version 2 4 and declares the standard library`() {
        // Whole lines, so a statement that is commented out is no match. No class file records the API version, and the
        // standard library also reaches the class path through the module's other libraries, so neither shows in what
        // is built.
        val lines = script.lines().map(String::trim)

        listOf("""kotlinApiVersion = "2.4"""", """implementation(kotlin("stdlib"))""").forEach { assertTrue(it in lines, it) }
    }

    private companion object {
        // The class-file major version of Java 17: the release number plus 44.
        const val JAVA_17_MAJOR = 61
    }
}
