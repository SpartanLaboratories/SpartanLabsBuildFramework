package com.spartanlabs.testing.integration.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.PluginSource
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
import com.spartanlabs.testing.support.publishing.LibrarySamples
import com.spartanlabs.testing.support.publishing.PluginIds
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
import javax.tools.ToolProvider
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
 * Integration tests - a build whose `build-base` is of another framework version, as a library gets it when it requests
 * the framework's plugins at two versions: the plugin fails before it applies the base plugin, and the failure names
 * both versions.
 */
class FrameworkVersionIntegrationTest {

    @TempDir lateinit var directory: File

    private val injectedClasspath: List<File>
        get() {
            val stream = javaClass.classLoader.getResourceAsStream("plugin-under-test-metadata.properties")
            val metadata = Properties().apply { checkNotNull(stream).use(::load) }
            return metadata.getProperty("implementation-classpath").split(File.pathSeparator).map(::File)
        }

    // A directory with the one class of build-base that says its version, which here says another. First on the class
    // path, it stands for a build-base of that version.
    private fun buildBase(version: String): File {
        val source = directory.resolve("SpartanBuildFramework.java")
        source.writeText(
            //language=JAVA
            """
            |package com.spartanlabs.build;
            |
            |public final class SpartanBuildFramework {
            |    public static final SpartanBuildFramework INSTANCE = new SpartanBuildFramework();
            |
            |    public String getVersion() {
            |        return "$version";
            |    }
            |}
            |""".trimMargin(),
        )
        val classes = directory.resolve("classes").apply(File::mkdirs)
        assertEquals(0, ToolProvider.getSystemJavaCompiler().run(null, null, null, "-d", classes.path, source.path))
        return classes
    }

    @JUnitTest
    fun `the plugin does not apply on a build-base of another framework version`() {
        val script = LibrarySamples.script("", listOf(PluginIds.PUBLISHING))
        val sample = SampleProject.singleProject(PluginSource.Injected, "sample", script)
        val classpath = listOf(buildBase("0.9.0")) + injectedClasspath

        val output = ProjectWorkspace.create("fv").getOrThrow().use { workspace ->
            workspace.write(sample).getOrThrow()
            NestedBuild(workspace, PluginSource.Injected).runner("help", "--info").withPluginClasspath(classpath)
                .buildAndFail().output
        }

        // Gradle writes "> " before the cause of a failure. \S+ stands for this module's own version.
        //language=RegExp
        val message = Regex("""> build-publishing \S+ cannot run with build-base 0\.9\.0: the plugins of the build """)
        assertTrue(message.containsMatchIn(output), output)
        // The base plugin logs this at info level when it is applied.
        assertFalse("spartanBuild: base plugin" in output, output)
    }
}
