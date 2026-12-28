package com.spartanlabs.testing.gating.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.KotlinFloorScan
import com.spartanlabs.build.publishing.KotlinLine
import com.spartanlabs.testing.support.publishing.KotlinFiles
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

/** Gating tests - the scan of the Kotlin-floor check: of a jar's classes, the one above the floor is a finding. */
class KotlinFloorGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `a class above the floor is a finding, and one at the floor is none`() {
        val jar = KotlinFiles.jar(
            File(directory, "own.jar"),
            "a/At.class" to KotlinFiles.classFile(listOf(2, 3, 0)),
            "a/Above.class" to KotlinFiles.classFile(listOf(2, 4, 0)),
        )

        val scan = KotlinFloorScan.classes(jar, KotlinLine(2, 3)).getOrThrow()

        assertEquals(2, scan.classes)
        assertEquals(listOf("own.jar!a/Above.class: Kotlin metadata 2.4.0, above 2.3"), scan.violations)
    }
}
