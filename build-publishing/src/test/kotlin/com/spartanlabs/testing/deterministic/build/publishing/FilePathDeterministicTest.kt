package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.pathIn
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.CsvSource
//endregion

/**
 * Deterministic tests - a file's path in a directory: a file in the directory has its path, with `/` between the names,
 * and a file beside it, above it or on another root has none. A path with a root and one without have different roots
 * on every system; two drives have them on Windows.
 */
class FilePathDeterministicTest {

    @ParameterizedTest
    @CsvSource(
        "repository, repository/src, src",
        "repository, repository/modules/a/src, modules/a/src",
        "repository, modules/a/src, ",
        "repository/modules, repository, ",
        "repository, /repository/src, ",
        "D:/repository, E:/repository/src, ",
    )
    fun `a file has a path in a directory only when it is in the directory`(
        directory: String,
        file: String,
        path: String?,
    ) {
        assertEquals(path, File(file).pathIn(File(directory)))
    }
}
