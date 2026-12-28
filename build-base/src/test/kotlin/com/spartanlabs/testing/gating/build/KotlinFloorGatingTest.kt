package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.ExperimentalSpartanBuildApi
import com.spartanlabs.build.kotlinFloorRelease
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.base.spartanBuild
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Gating tests - the Kotlin floor in the base plugin: a release sets the language version, and a version that is no
 * release in full is refused.
 */
class KotlinFloorGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `a floor sets the language version`() {
        val settings = inMemoryProject(directory, PluginIds.BASE).spartanBuild

        settings.kotlinFloor.set("2.3.0")

        assertEquals("2.3", settings.kotlinLanguageVersion.get())
    }

    @OptIn(ExperimentalSpartanBuildApi::class)
    @JUnitTest
    fun `a floor without a patch number is refused`() {
        assertIs<InvalidUserDataException>(kotlinFloorRelease("2.3").exceptionOrNull())
    }
}
