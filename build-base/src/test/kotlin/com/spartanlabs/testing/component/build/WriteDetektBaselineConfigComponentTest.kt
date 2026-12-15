package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.WriteDetektBaselineConfig
import com.spartanlabs.testing.support.base.PluginIds
import com.spartanlabs.testing.support.build.inMemoryProject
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

/**
 * Component tests - the task that writes the framework's detekt configuration: it has its description, and writes the
 * configuration the module ships to the build directory, over a file that is there.
 */
class WriteDetektBaselineConfigComponentTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `the task writes the shipped configuration to the build directory, over an earlier file`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.BASE)
        val task = project.tasks.named("writeDetektBaselineConfig", WriteDetektBaselineConfig::class.java).get()
        val file = directory.resolve("project/build/spartan-build/detekt-baseline.yml")
        val shipped = WriteDetektBaselineConfig::class.java.getResource("/META-INF/spartanlabs/detekt-baseline.yml")
        file.parentFile.mkdirs()
        file.writeText("an earlier and longer text than the configuration's\n".repeat(10))

        task.write()

        assertEquals(
            "Writes the framework's detekt configuration, which a library's own file overrides.",
            task.description,
        )
        assertEquals(file.canonicalFile, task.configFile.get().asFile.canonicalFile)
        assertEquals(checkNotNull(shipped).readText(), file.readText())
    }
}
