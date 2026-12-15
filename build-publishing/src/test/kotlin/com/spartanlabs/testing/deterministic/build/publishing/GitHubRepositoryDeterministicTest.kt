package com.spartanlabs.testing.deterministic.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.GitHubRepository
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertIs
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.CsvSource
import org.junit.jupiter.params.provider.ValueSource
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Deterministic tests - a repository's address on GitHub: the one form it takes, the addresses that follow from it, and
 * a file's address with what a URL does not take escaped.
 */
class GitHubRepositoryDeterministicTest {

    private val sample = GitHubRepository.of("https://github.com/SpartanLaboratories/Sample").getOrThrow()

    @ParameterizedTest
    @ValueSource(
        strings = [
            "https://github.com/SpartanLaboratories/Sample",
            "https://github.com/a-b/c.d_e-1",
            "https://github.com/1/github",
            "https://github.com/SpartanLaboratories/.github",
            "https://github.com/owner-/Sample",
            "https://github.com/owner--name/Sample",
        ],
    )
    fun `the address of a repository's page is taken as it is`(address: String) {
        assertEquals(address, GitHubRepository.of(address).getOrThrow().url)
    }

    @ParameterizedTest
    @ValueSource(
        strings = [
            "",
            "SpartanLaboratories/Sample",
            "github.com/SpartanLaboratories/Sample",
            "http://github.com/SpartanLaboratories/Sample",
            "https://www.github.com/SpartanLaboratories/Sample",
            "https://example.com/SpartanLaboratories/Sample",
            "https://github.com/SpartanLaboratories",
            "https://github.com/SpartanLaboratories/",
            "https://github.com/SpartanLaboratories/Sample/",
            "https://github.com/SpartanLaboratories/Sample.git",
            "https://github.com/SpartanLaboratories/.",
            "https://github.com/SpartanLaboratories/..",
            "https://github.com/-SpartanLaboratories/Sample",
            "https://github.com/SpartanLaboratories/Sample/tree/main",
            "https://github.com/SpartanLaboratories/Sample?tab=readme",
            "git@github.com:SpartanLaboratories/Sample.git",
            " https://github.com/SpartanLaboratories/Sample",
        ],
    )
    fun `any other address fails, and the failure names the setting and the form it takes`(address: String) {
        val failure = GitHubRepository.of(address).exceptionOrNull()

        assertIs<InvalidUserDataException>(failure)
        assertEquals(
            "spartanBuild.repository.url is not the address of a GitHub repository: '$address'. It takes " +
                "'https://github.com/<owner>/<repository>', with nothing after the repository's name.",
            failure.message,
        )
    }

    @JUnitTest
    fun `the SCM entries read over https and write over ssh`() {
        assertEquals("scm:git:https://github.com/SpartanLaboratories/Sample.git", sample.connection)
        assertEquals("scm:git:ssh://git@github.com/SpartanLaboratories/Sample.git", sample.developerConnection)
    }

    @ParameterizedTest
    @CsvSource(
        "HEAD, src, /blob/HEAD/src",
        "main, modules/a/src, /blob/main/modules/a/src",
        "release/1.0, src, /blob/release/1.0/src",
        "v1.2.3, with space/a#b/c?d/e%f/src, /blob/v1.2.3/with%20space/a%23b/c%3Fd/e%25f/src",
        "HEAD, modules/café/src, /blob/HEAD/modules/caf%C3%A9/src",
        // `e` followed by the combining acute accent U+0301, two characters that stay two.
        "HEAD, modules/cafe\u0301/src, /blob/HEAD/modules/cafe%CC%81/src",
        // A character outside the Basic Multilingual Plane, one surrogate pair in a Kotlin string.
        "HEAD, modules/\uD83D\uDE00/src, /blob/HEAD/modules/%F0%9F%98%80/src",
    )
    fun `a file's address has the branch and the path, with what a URL does not take escaped`(
        branch: String,
        file: String,
        address: String,
    ) {
        assertEquals("https://github.com/SpartanLaboratories/Sample$address", sample.source(branch, file).toString())
    }
}
