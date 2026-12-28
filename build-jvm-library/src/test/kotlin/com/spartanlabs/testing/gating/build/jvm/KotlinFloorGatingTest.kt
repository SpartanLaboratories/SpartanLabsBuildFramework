package com.spartanlabs.testing.gating.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.evaluated
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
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

/** Gating tests - the Kotlin floor in a JVM library: it reaches the compiler and the published standard library. */
class KotlinFloorGatingTest {

    @TempDir lateinit var directory: File

    @JUnitTest
    fun `a floor sets the compiler's language version and the standard library's version`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
        project.spartanBuild.kotlinFloor.set("2.3.0")

        val kotlin = project.evaluated().extensions.getByType(KotlinJvmProjectExtension::class.java)

        assertEquals(KotlinVersion.KOTLIN_2_3, kotlin.compilerOptions.languageVersion.get())
        assertEquals("2.3.0", kotlin.coreLibrariesVersion)
    }
}
