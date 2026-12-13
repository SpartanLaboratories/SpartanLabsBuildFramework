package com.spartanlabs.testing.nonfunctional.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.PomFile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
import java.util.UUID
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Non-functional tests - external entities refused by [PomFile]: a POM whose DOCTYPE declares an external entity that
 * names a file is refused, and no message along the failure's cause chain holds the file's text.
 */
class PomFileNonFunctionalTest {

    @TempDir lateinit var directory: Path

    @JUnitTest
    fun `a POM that declares an external entity is refused without reading it`() {
        val marker = "planted-${UUID.randomUUID()}"
        val planted = Files.writeString(directory.resolve("planted.txt"), marker)
        val pom = Files.writeString(
            directory.resolve("leak.pom"),
            //language=XML
            """
            <?xml version="1.0" encoding="UTF-8"?>
            <!DOCTYPE project [<!ENTITY leak SYSTEM "${planted.toUri()}">]>
            <project><name>&leak;</name></project>
            """.trimIndent(),
        )

        val failure = assertNotNull(PomFile.parse(pom).exceptionOrNull())

        generateSequence(failure) { it.cause }.forEach { cause ->
            assertFalse(marker in cause.message.orEmpty(), cause.toString())
        }
    }
}
