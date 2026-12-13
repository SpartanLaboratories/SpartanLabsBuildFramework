package com.spartanlabs.testing.deterministic.harness

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.harness.moduleDirectory
import com.spartanlabs.testing.support.harness.withoutChecksums
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - the pure helpers over a published module's files: the version directory of a module in a
 * Maven repository, and a list of file names without the checksum files beside them.
 */
class PublishedFilesDeterministicTest {

    @JUnitTest
    fun `a module's directory is its group's segments, its artifact and its version under the repository`() {
        assertEquals(
            Path.of("repo", "sample", "group", "art", "1.0"),
            Path.of("repo").moduleDirectory("sample.group", "art", "1.0"),
        )
    }

    @JUnitTest
    fun `the checksum files go and the other names keep their order`() {
        assertEquals(
            listOf("b.jar", "a.pom", "c.module"),
            listOf("b.jar", "b.jar.md5", "a.pom", "a.pom.sha1", "c.module.sha256", "c.module.sha512", "c.module")
                .withoutChecksums(),
        )
    }
}
