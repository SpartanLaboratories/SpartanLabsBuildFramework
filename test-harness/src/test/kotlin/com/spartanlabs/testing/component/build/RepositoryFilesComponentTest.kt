package com.spartanlabs.testing.component.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.REPOSITORY_PROPERTY
import com.spartanlabs.testing.support.build.catalogVersion
import com.spartanlabs.testing.support.build.repositoryDirectory
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the repository's files over a repository written in the test: the directory the system property
 * names, the failure without the property, and a catalog's version read from its one line.
 */
class RepositoryFilesComponentTest {

    @TempDir lateinit var repository: File

    // The tasks that run this class differ in whether they set the property, so each test sets its own.
    private val property: String? = System.getProperty(REPOSITORY_PROPERTY)

    @AfterEach
    fun restoreTheProperty() {
        if (property == null) {
            System.clearProperty(REPOSITORY_PROPERTY)
        } else {
            System.setProperty(REPOSITORY_PROPERTY, property)
        }
    }

    private fun writeCatalog(text: String) {
        repository.resolve("gradle/libs.versions.toml").apply { parentFile.mkdirs() }.writeText(text)
    }

    @JUnitTest
    fun `the property is buildframework_repository_dir`() {
        assertEquals("buildframework.repository.dir", REPOSITORY_PROPERTY)
    }

    @JUnitTest
    fun `the repository directory is the one the property names`() {
        System.setProperty(REPOSITORY_PROPERTY, repository.path)

        assertEquals(repository, repositoryDirectory)
    }

    @JUnitTest
    fun `without the property the failure names it`() {
        System.clearProperty(REPOSITORY_PROPERTY)

        val failure = assertFailsWith<IllegalStateException> { repositoryDirectory }

        assertEquals(
            "System property buildframework.repository.dir is not set; run the test through the gatingTest or test " +
                "task of its module",
            failure.message,
        )
    }

    @JUnitTest
    fun `a catalog's version is the one of the line that starts with its key`() {
        //language=TOML
        writeCatalog("[versions]\nkotlin = \"2.5.0\"\nkotlin-logging = \"8.0\"\n# dokka = \"1.0\"\ndokka = \"2.3.1\"\n")
        System.setProperty(REPOSITORY_PROPERTY, repository.path)

        assertEquals("2.5.0", catalogVersion("kotlin"))
        assertEquals("2.3.1", catalogVersion("dokka", repository))
    }

    @JUnitTest
    fun `a key is read as it is written, also where it holds a dot`() {
        //language=TOML
        writeCatalog("[versions]\nkotlinXlogging = \"8.0\"\nkotlin.logging = \"9.0\"\n")

        assertEquals("9.0", catalogVersion("kotlin.logging", repository))
    }

    @JUnitTest
    fun `a key with no line or with two fails`() {
        //language=TOML
        writeCatalog("[versions]\ndokka = \"2.3.0\"\ndokka = \"2.3.1\"\n")

        assertFailsWith<NoSuchElementException> { catalogVersion("kotlin", repository) }
        assertFailsWith<IllegalArgumentException> { catalogVersion("dokka", repository) }
    }
}
