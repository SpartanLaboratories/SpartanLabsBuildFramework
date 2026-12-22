package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.VerifySharedSources
import com.spartanlabs.testing.support.buildlogic.conventionProject
//endregion

//region 2. Intended Function
import org.gradle.api.GradleException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - [VerifySharedSources] registered on an in-memory project and run by its action: a directory with no
 * file fails naming the directory, as does a directory that does not exist, a directory with one Kotlin file passes,
 * and a Java file alone does not count.
 */
class VerifySharedSourcesComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private val shared: File get() = projectDir.resolve("shared").also(File::mkdirs)

    private fun guard(directory: File = shared): VerifySharedSources {
        val project = conventionProject(projectDir, gradleUserHome)
        return project.tasks.register("verifySharedSources", VerifySharedSources::class.java) { this.directory.set(directory) }
            .get()
    }

    @JUnitTest
    fun `an empty directory fails naming it`() {
        val failure = assertFailsWith<GradleException> { guard().verify() }

        assertEquals("$shared holds no Kotlin source, so nothing would be compiled for JavaScript", failure.message)
    }

    @JUnitTest
    fun `a directory that does not exist fails naming it`() {
        // Not the shared property, which creates its directory.
        val missing = projectDir.resolve("missing")

        val failure = assertFailsWith<GradleException> { guard(missing).verify() }

        assertFalse(missing.exists())
        assertEquals("$missing holds no Kotlin source, so nothing would be compiled for JavaScript", failure.message)
    }

    @JUnitTest
    fun `a directory with one Kotlin file passes`() {
        shared.resolve("sample").mkdirs()
        //language=kotlin
        shared.resolve("sample/A.kt").writeText("package sample\n\nclass A\n")

        guard().verify()
    }

    @JUnitTest
    fun `a Java file alone does not count`() {
        //language=JAVA
        shared.resolve("A.java").writeText("class A {}\n")

        val failure = assertFailsWith<GradleException> { guard().verify() }

        assertEquals("$shared holds no Kotlin source, so nothing would be compiled for JavaScript", failure.message)
    }
}
