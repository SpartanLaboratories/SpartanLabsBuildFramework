package com.spartanlabs.build.publishing

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.net.URLEncoder
//endregion

/** A repository on GitHub, with the addresses a library's publication states: an immutable value, made only by [of]. */
internal class GitHubRepository private constructor(
    /** The address of the repository's page, without a slash at its end. */
    val url: String,
) {
    private val path = url.removePrefix(GITHUB)

    /** The POM's `scm.connection`, `scm:git:<url>.git`: reads the repository without an account. */
    val connection = "scm:git:$url.git"

    /**
     * The POM's `scm.developerConnection`, `scm:git:ssh://git@github.com/<owner>/<repository>.git`: writes to the
     * repository.
     */
    val developerConnection = "scm:git:ssh://git@github.com/$path.git"

    /**
     * The address of a file or folder on GitHub.
     *
     * @param ref a branch, a tag or a commit, or `HEAD`, GitHub's name for the default branch; not escaped.
     * @param file the path from the repository's root, with `/` between its parts; not escaped.
     * @return the address, `https://github.com/<owner>/<repository>/blob/<ref>/<file>`. In `ref` and `file`, each
     *   character that the path of a URL does not take as it is, such as a space, `%`, `?`, `#` or a letter outside
     *   ASCII, is percent-encoded in UTF-8.
     */
    fun source(ref: String, file: String): URI {
        val address = URI("https", "github.com", "/$path/blob/$ref/$file", null).toString()
        // The constructor escapes the ASCII characters a path does not take and leaves a letter outside ASCII as it is.
        // That letter is escaped here, character for character: to git, a letter with its accent and the same letter
        // followed by a combining accent are two paths.
        return URI(address.replace(OUTSIDE_ASCII) { URLEncoder.encode(it.value, Charsets.UTF_8) })
    }

    internal companion object {
        private const val GITHUB = "https://github.com/"

        // An owner's name holds letters, digits and hyphens, and starts with a letter or a digit; a repository's name
        // also holds dots and underscores.
        //language=RegExp
        private val ADDRESS = Regex("""https://github\.com/[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9._-]+""")

        // GitHub gives no repository these names. A URL reads them as steps of its path, so an address that ends in
        // one is that of another page.
        private val DOT_SEGMENTS = setOf(".", "..")

        // Each run of characters outside ASCII, which source() escapes as one, so that a letter and the accent written
        // after it stay the two characters the file's path has.
        //language=RegExp
        private val OUTSIDE_ASCII = Regex("""[^\p{ASCII}]+""")

        /**
         * Reads the value of `spartanBuild.repository.url`. It takes `https://github.com/<owner>/<repository>`, where
         * the owner holds letters, digits and hyphens and starts with a letter or a digit, and the repository holds
         * letters, digits, dots, underscores and hyphens. It refuses any other address: one with anything before or
         * after those parts, a slash at its end included, one whose repository ends in `.git`, and one whose repository
         * is `.` or `..`.
         *
         * @param value the setting's value.
         * @return the repository, or a failure holding an [InvalidUserDataException] when [value] is not the address of
         *   a repository's page.
         */
        fun of(value: String): Result<GitHubRepository> =
            // The connections append `.git`, so an address that ends in it would have the suffix twice.
            if (ADDRESS.matches(value) && !value.endsWith(".git") && value.substringAfterLast('/') !in DOT_SEGMENTS) {
                Result.success(GitHubRepository(value))
            } else {
                Result.failure(
                    InvalidUserDataException(
                        "spartanBuild.repository.url is not the address of a GitHub repository: '$value'. It takes " +
                            "'https://github.com/<owner>/<repository>', with nothing after the repository's name.",
                    ),
                )
            }
    }
}
