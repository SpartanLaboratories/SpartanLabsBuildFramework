package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.withBuildLogic
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.NestedBuild
import com.spartanlabs.testing.support.build.ProjectWorkspace
import com.spartanlabs.testing.support.build.SampleProject
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.AfterAll
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - a library's own convention plugin on the JVM library plugin alone: a precompiled script plugin in
 * the library's included build logic, whose one dependency is the JVM library plugin's marker from the framework's test
 * publication, names that plugin and sets the Java floor; a module that applies the convention and no other plugin
 * compiles to the convention's Java release.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class JvmLibraryConventionEndToEndTest {

    private lateinit var workspace: ProjectWorkspace

    @BeforeAll
    fun buildTheModuleWithTheConvention() {
        workspace = ProjectWorkspace.create("cj").getOrThrow()
        val source = AcceptanceRepositories.source()
        //language=kotlin
        val convention = """
            |plugins { id("$JVM_LIBRARY_ID") }
            |
            |spartanBuild { javaFloor = 17 }
            |""".trimMargin()
        val settings = SampleProject.settings(
            source,
            "convention",
            pluginManagementStatements = listOf(
                //language=kotlin
                "includeBuild(\"build-logic\")",
            ),
        )
        workspace.write(
            SampleProject.EMPTY
                .withFile(SampleProject.SETTINGS_FILE, settings)
                .withFile(
                    SampleProject.BUILD_SCRIPT_FILE,
                    //language=kotlin
                    "plugins { id(\"library-convention\") }\n",
                )
                .withFile(SampleProject.GRADLE_PROPERTIES_FILE, SampleProject.GRADLE_PROPERTIES)
                .withBuildLogic(source, JVM_LIBRARY_ID, convention)
                .withFile("src/main/kotlin/sample/convention/Named.kt", DECLARATION),
        ).getOrThrow()

        NestedBuild(workspace, injectPluginClasspath = false).build("jar")
    }

    @AfterAll
    fun closeTheWorkspace() {
        if (::workspace.isInitialized) workspace.close()
    }

    @JUnitTest
    fun `the module compiles to the Java release its convention sets`() {
        val majors = JarClasses.majors(workspace.resolve("build/libs/convention.jar")).getOrThrow()

        assertTrue(majors.isNotEmpty())
        // The default floor is 11, so Java 17 class files show that the convention's value arrived.
        assertEquals(setOf(JAVA_17_MAJOR), majors.values.toSet(), "$majors")
    }

    private companion object {
        const val JVM_LIBRARY_ID = "io.github.spartanlaboratories.build.jvm-library"
        // The class-file major version of Java 17: the release number plus 44.
        const val JAVA_17_MAJOR = 61

        //language=kotlin
        val DECLARATION: String = """
            |package sample.convention
            |
            |/** Names the module. */
            |public fun name(): String = "convention" + "!"
            |""".trimMargin()
    }
}
