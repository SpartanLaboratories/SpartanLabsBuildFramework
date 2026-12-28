package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.jvm.coreKotlinLibrariesVersion
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.evaluated
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.provider.Property
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.plugin.getKotlinPluginVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertSame
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the version of the Kotlin standard library an in-memory library publishes, on the Kotlin plugin the
 * framework carries: the floor, set before the plugin, after it or once the script has run, the version a script states
 * itself, at once or in an `afterEvaluate`, unless it is the Kotlin plugin's own version, and the Kotlin plugin's where
 * the floor is unset or no release. And the lookup of the property that a newer Kotlin plugin has for it, on a stand-in
 * with the property and on objects without one.
 */
class KotlinStandardLibraryComponentTest {

    @TempDir lateinit var directory: File

    private val Project.kotlin: KotlinJvmProjectExtension
        get() = extensions.getByType(KotlinJvmProjectExtension::class.java)

    //region the version
    @JUnitTest
    fun `the floor is the version, set before the plugin, after it or in an afterEvaluate`() {
        val before = inMemoryProject(directory.resolve("before"), PluginIds.BASE)
        before.spartanBuild.kotlinFloor.set("2.3.0")
        before.pluginManager.apply(PluginIds.JVM_LIBRARY)
        val after = inMemoryProject(directory.resolve("after"), PluginIds.JVM_LIBRARY)
        after.spartanBuild.kotlinFloor.set("2.3.0")
        val late = inMemoryProject(directory.resolve("late"), PluginIds.JVM_LIBRARY)
        late.afterEvaluate { it.spartanBuild.kotlinFloor.set("2.3.0") }

        listOf(before, after, late).forEach { project ->
            assertEquals("2.3.0", project.evaluated().kotlin.coreLibrariesVersion, project.projectDir.path)
        }
    }

    @JUnitTest
    fun `a version the script states itself wins over the floor`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
        project.kotlin.coreLibrariesVersion = "2.4.0"
        project.spartanBuild.kotlinFloor.set("2.3.0")

        assertEquals("2.4.0", project.evaluated().kotlin.coreLibrariesVersion)
    }

    @JUnitTest
    fun `a version the script states in an afterEvaluate wins over the floor`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
        project.spartanBuild.kotlinFloor.set("2.3.0")
        project.afterEvaluate { it.kotlin.coreLibrariesVersion = "2.4.0" }

        assertEquals("2.4.0", project.evaluated().kotlin.coreLibrariesVersion)
    }

    @JUnitTest
    fun `a stated version that is the Kotlin plugin's own counts as none, so the floor is the version`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
        project.spartanBuild.kotlinFloor.set("2.3.0")
        project.kotlin.coreLibrariesVersion = project.getKotlinPluginVersion()

        assertEquals("2.3.0", project.evaluated().kotlin.coreLibrariesVersion)
    }

    @JUnitTest
    fun `without a floor, and with one that is no release, the version is the Kotlin plugin's`() {
        val unset = inMemoryProject(directory.resolve("unset"), PluginIds.JVM_LIBRARY)
        val invalid = inMemoryProject(directory.resolve("invalid"), PluginIds.JVM_LIBRARY)
        invalid.spartanBuild.kotlinFloor.set("2.3")

        listOf(unset, invalid).forEach { project ->
            assertEquals(project.getKotlinPluginVersion(), project.evaluated().kotlin.coreLibrariesVersion)
        }
    }
    //endregion

    //region the lookup
    /** The Kotlin extension of a plugin that has the property. */
    class ExtensionWithProperty(private val version: Property<String>) {
        fun getCoreKotlinLibrariesVersion(): Property<String> = version

        // Another method of the name, which is not the property's.
        fun getCoreKotlinLibrariesVersion(target: String): String = target
    }

    @JUnitTest
    fun `the property of a newer Kotlin plugin is found by its name`() {
        val property = inMemoryProject(directory).objects.property(String::class.java)

        val found = assertNotNull(coreKotlinLibrariesVersion(ExtensionWithProperty(property)))

        assertSame(property, found)
    }

    @JUnitTest
    fun `an object without the property has none, the carried Kotlin plugin's extension among them`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        assertNull(coreKotlinLibrariesVersion(project.kotlin))
        assertNull(coreKotlinLibrariesVersion(Any()))
    }
    //endregion
}
