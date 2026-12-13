package com.spartanlabs.testing.deterministic.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - [FileRepository]: the statement that declares it, with its URL written as the value holds it
 * and quoted for Kotlin, and the names and groups it accepts and refuses.
 */
class FileRepositoryDeterministicTest {

    @JUnitTest
    fun `the maven statement names the repository and its URL`() {
        assertEquals(
            "maven { name = \"local\"; url = uri(\"file:///file-repositories/a/\") }",
            FileRepository("local", FIRST, setOf("g")).mavenStatement(),
        )
    }

    @JUnitTest
    fun `a dollar sign in the URL is escaped`() {
        assertEquals(
            "maven { name = \"local\"; url = uri(\"file:///a/b\\\$c/\") }",
            FileRepository("local", URI("file:///a/b\$c/"), setOf("g")).mavenStatement(),
        )
    }

    @JUnitTest
    fun `a name of a letter followed by letters, digits, underscores, dots and hyphens is accepted`() {
        listOf("x", "r_1", "a.b", "Repo-2").forEach { name ->
            assertEquals(name, FileRepository(name, FIRST, setOf("g1")).name)
        }
    }

    @JUnitTest
    fun `a file repository with a malformed name is refused`() {
        listOf("", " ", "my repo", "1repo", "-repo", "_repo", ".repo").forEach { name ->
            assertFailsWith<IllegalArgumentException>(name) { FileRepository(name, FIRST, setOf("g1")) }
        }
    }

    @JUnitTest
    fun `a file repository with no group, a blank group or a group with whitespace is refused`() {
        listOf(emptySet(), setOf(""), setOf(" "), setOf("g1", "g 2"), setOf("g\t1")).forEach { groups ->
            assertFailsWith<IllegalArgumentException>(groups.toString()) { FileRepository("r1", FIRST, groups) }
        }
    }

    private companion object {
        val FIRST: URI = URI("file:///file-repositories/a/")
    }
}
