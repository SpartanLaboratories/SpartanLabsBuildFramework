package com.spartanlabs.testing.gating.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/** Gating tests - the test harness's in-memory project: it has the plugin asked for, in the test's own directory. */
// The helper is the test harness's. Its check is here because the harness's own test JVMs bind slf4j to logback, where
// an in-memory project cannot run.
class InMemoryProjectsGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `an in-memory project has the plugin asked for, in the test's own directory`() {
        val project = inMemoryProject(directory, "java-library")

        assertTrue(project.pluginManager.hasPlugin("java-library"))
        assertEquals(directory.resolve("project").canonicalFile, project.projectDir.canonicalFile)
    }
}
