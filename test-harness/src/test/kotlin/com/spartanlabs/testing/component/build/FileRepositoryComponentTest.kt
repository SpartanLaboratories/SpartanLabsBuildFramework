package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.FileRepository
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the constructor of [FileRepository] that takes a directory, over a temporary directory: the URL is
 * the directory's absolute `file:` URI, ending with a slash for a directory that exists when the repository is made
 * and without one for a directory that does not, and the statement that declares the repository holds no backslash.
 */
class FileRepositoryComponentTest {

    @TempDir lateinit var directory: Path

    @JUnitTest
    fun `an existing directory gives its file URI with a trailing slash`() {
        val repository = FileRepository("local", directory, setOf("g"))

        assertEquals("file", repository.url.scheme)
        assertTrue(repository.url.toString().endsWith("/"), repository.url.toString())
        assertEquals(directory, Path.of(repository.url))
    }

    @JUnitTest
    fun `a directory that does not exist gives its file URI without a trailing slash`() {
        val missing = directory.resolve("missing")

        val repository = FileRepository("local", missing, setOf("g"))

        assertFalse(repository.url.toString().endsWith("/"), repository.url.toString())
        assertEquals(missing, Path.of(repository.url))
    }

    @JUnitTest
    fun `the statement of a repository made from a directory holds no backslash`() {
        val statement = FileRepository("local", directory, setOf("g")).mavenStatement()

        assertTrue("url = uri(\"file:" in statement, statement)
        assertFalse('\\' in statement, statement)
    }
}
