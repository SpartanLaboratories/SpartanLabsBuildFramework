package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.BuildJvmLibraryPlugin
import com.spartanlabs.testing.support.build.inMemoryProject
//endregion

//region 2. Intended Function
import org.gradle.api.GradleScriptException
import org.gradle.api.InvalidUserCodeException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.Project
import org.gradle.api.configuration.BuildFeature
import org.gradle.api.configuration.BuildFeatures
import org.gradle.api.provider.Provider
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs
import kotlin.test.assertSame
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what the plugin throws when the validator fails, in an in-memory root project with a project below
 * it. The plugin is told whether isolated projects are on, and always that the configuration cache is: a violation gets
 * the message with isolated projects on alone, and another failure gets none even then.
 */
class ValidatorFailureComponentTest {

    @TempDir lateinit var directory: File

    private lateinit var root: Project
    private lateinit var child: Project

    private class Feature(private val on: Provider<Boolean>) : BuildFeature {
        override fun getRequested(): Provider<Boolean> = on
        override fun getActive(): Provider<Boolean> = on
    }

    /** Build features with a value each. An in-memory project has no isolated projects of its own. */
    private class Features(private val cache: BuildFeature, private val isolated: BuildFeature) : BuildFeatures {
        override fun getConfigurationCache(): BuildFeature = cache
        override fun getIsolatedProjects(): BuildFeature = isolated
    }

    @BeforeEach
    fun makeTheProjects() {
        root = inMemoryProject(directory)
        child = ProjectBuilder.builder().withName("plain").withParent(root)
            .withProjectDir(directory.resolve("project/plain").apply(File::mkdirs)).build()
    }

    private fun applyThePlugin(isolatedProjects: Boolean) {
        val features = Features(
            cache = Feature(root.provider { true }),
            isolated = Feature(root.provider { isolatedProjects }),
        )
        BuildJvmLibraryPlugin(features).apply(root)
    }

    /** Stands in for Gradle, which refuses the validator's first access to the project below. */
    private fun refuseAccessToTheChild(): InvalidUserCodeException {
        val violation = InvalidUserCodeException("No access.")
        child.configurations.whenObjectAdded { throw violation }
        return violation
    }

    private fun assertNoMessageOfThePlugin(causes: List<Throwable>) {
        assertEquals(emptyList(), causes.filter { "build-jvm-library" in it.message.orEmpty() })
    }

    private fun causes(failure: Throwable): List<Throwable> = generateSequence(failure) { it.cause }.toList()

    @JUnitTest
    fun `an access that isolated projects refuse is thrown on with what to do, and keeps its cause`() {
        val violation = refuseAccessToTheChild()

        val failure = assertFailsWith<GradleScriptException> { applyThePlugin(isolatedProjects = true) }

        val message = failure.message.orEmpty()
        assertTrue(message.startsWith("build-jvm-library cannot be applied to root project 'test' with "), message)
        assertSame(violation, causes(failure).last())
    }

    @JUnitTest
    fun `with isolated projects off, the same failure is thrown on as it is, and keeps its cause`() {
        val violation = refuseAccessToTheChild()

        val causes = causes(assertFailsWith<Exception> { applyThePlugin(isolatedProjects = false) })

        assertSame(violation, causes.last())
        assertNoMessageOfThePlugin(causes)
    }

    @JUnitTest
    fun `another failure of the validator is thrown on as it is`() {
        // The configuration the validator makes in each project, which a second validator below would have made.
        child.configurations.create("bcv-rt-jvm-cp")

        val causes = causes(assertFailsWith<Exception> { applyThePlugin(isolatedProjects = true) })

        val cause = assertIs<InvalidUserDataException>(causes.last())
        assertTrue("bcv-rt-jvm-cp" in cause.message.orEmpty(), "${cause.message}")
        assertNoMessageOfThePlugin(causes)
    }
}
