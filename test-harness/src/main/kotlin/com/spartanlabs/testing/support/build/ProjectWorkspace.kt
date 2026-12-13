package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.AccessDeniedException
import java.nio.file.Files
import java.nio.file.LinkOption
import java.nio.file.Path
import java.nio.file.attribute.BasicFileAttributes
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.random.Random
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * A harness-owned directory that holds the generated project, or projects, of one test class that starts nested builds.
 *
 * It lives under the projects directory that the module's nested-build test tasks name with the system property
 * [PROJECTS_PROPERTY], and is named `p-<label>-<base36>`. [close] deletes it on a best-effort basis, and `clean`
 * removes what a close left.
 *
 * A workspace is immutable ([dir] never changes) and may be shared by the methods of one test class; it belongs to that
 * class, which creates it in `@BeforeAll` and closes it in `@AfterAll`.
 *
 * @property dir the workspace directory, absolute when the projects directory is; it exists once [create] has succeeded.
 */
public class ProjectWorkspace private constructor(public val dir: Path) : AutoCloseable {

    /**
     * Writes every file of [sample] into [dir] on the calling thread, creating parent directories and replacing the text
     * of a file that already exists. A file in [dir] that [sample] does not hold is left in place. Files are written as
     * UTF-8.
     *
     * @param sample the project description to write.
     * @return success, or a failure carrying the [java.io.IOException] of the first file that could not be written, or
     *   the [java.nio.file.InvalidPathException] of a path the file system refuses; the files written before it stay.
     */
    public fun write(sample: SampleProject): Result<Unit> =
        runCatching {
            sample.files.forEach { (relativePath, content) ->
                val file = dir.resolve(relativePath)
                Files.createDirectories(file.parent)
                Files.writeString(file, content)
            }
        }
            .onSuccess { log.info { "wrote ${sample.files.size} files into $dir" } }
            .onFailure { log.warn(it) { "could not write the sample into $dir" } }

    /**
     * Resolves [relativePath] against [dir]. It touches no file system: the file need not exist.
     *
     * @param relativePath a path relative to the workspace directory, with forward slashes.
     * @return the resolved path, under [dir].
     * @throws java.nio.file.InvalidPathException if [relativePath] is a path the file system refuses.
     */
    public fun resolve(relativePath: String): Path = dir.resolve(relativePath)

    /**
     * Deletes [dir] and everything in it, read-only files included, on the calling thread, on a best-effort basis,
     * without following a link: a symbolic link or a Windows junction in [dir] is deleted itself, and nothing it points
     * at. It never throws: an incomplete deletion (a file a TestKit daemon still holds, on Windows) is logged as a
     * warning and the leftovers are removed by `clean`. A second call, or a call after the directory has vanished, does
     * nothing.
     */
    override fun close(): Unit = close(::deleteEntry)

    /**
     * Deletes [dir] as [close] does, with [delete] for each file, empty directory and link, so a test can give a
     * deletion that fails.
     *
     * @param delete deletes one file, empty directory or link, and throws when it cannot.
     */
    internal fun close(delete: (Path) -> Unit) {
        runCatching {
            check(Files.notExists(dir, LinkOption.NOFOLLOW_LINKS) || deleteTree(dir, delete)) {
                "some files could not be deleted"
            }
        }
            .onFailure { log.warn { "could not fully delete the TestKit project $dir: ${it.message}" } }
    }

    // Deletes path and everything under it, bottom up, and returns whether path is gone. Entries are read without
    // following links, so a link is deleted itself; a junction reads as a directory that is also "other" and is not
    // entered.
    private fun deleteTree(path: Path, delete: (Path) -> Unit): Boolean =
        runCatching {
            val attributes = Files.readAttributes(path, BasicFileAttributes::class.java, LinkOption.NOFOLLOW_LINKS)
            if (attributes.isDirectory && !attributes.isOther) {
                Files.newDirectoryStream(path).use { entries -> entries.forEach { deleteTree(it, delete) } }
            }
            delete(path)
        }.isSuccess

    // Deletes one file, empty directory or link, and throws when it cannot. Windows refuses to delete an entry marked
    // read-only, so a refused deletion is tried once more with the mark taken off path itself, never off what a link
    // points at.
    private fun deleteEntry(path: Path) {
        runCatching { Files.delete(path) }
            .recoverCatching { failure ->
                if (failure !is AccessDeniedException) throw failure
                Files.setAttribute(path, "dos:readonly", false, LinkOption.NOFOLLOW_LINKS)
                Files.delete(path)
            }
            .getOrThrow()
    }

    /** The factory of workspaces and the system property that locates them. */
    public companion object {
        /**
         * The system property that names the directory every workspace is created under. The convention
         * `buildframework.nested-build-tests` sets it on a module's `integrationTest`, `e2eTest` and `nonfunctionalTest`
         * tasks, to the module's `build/testkit/projects`.
         */
        public const val PROJECTS_PROPERTY: String = "buildframework.testkit.projects"

        // A label is one path segment of the workspace's name: a separator in it would leave the projects directory.
        //language=RegExp
        private val LABEL = Regex("[A-Za-z0-9-]+")

        /**
         * Creates a new, empty workspace directory `p-<label>-<suffix>` under [projectsDirectory] on the calling
         * thread, with the directories above it when they are missing. The suffix is eight characters that [random]
         * draws from the digits and the lowercase letters, and the directory is created only when no file of its name
         * exists, so a name already in use is a failure and never a directory two workspaces share. No clock is read.
         *
         * @param label a short name for the workspace, for example the subject of the test class; one or more of the
         *   characters `A-Z`, `a-z`, `0-9` and `-`.
         * @param projectsDirectory the directory the workspace is created under; the value of [PROJECTS_PROPERTY] by
         *   default, `null` when that property is not set.
         * @param random the source of the suffix's characters; Kotlin's default random source by default. A test gives
         *   a seeded one, so the names it makes are the same on every run.
         * @return the workspace, or a failure: an [IllegalStateException] naming [PROJECTS_PROPERTY] when
         *   [projectsDirectory] is `null` (the test was not run through a nested-build test task), or the
         *   [java.io.IOException] of creating a directory, a [java.nio.file.FileAlreadyExistsException] when the
         *   workspace's name is in use.
         * @throws IllegalArgumentException if [label] is blank or holds a character outside `A-Z`, `a-z`, `0-9` and `-`;
         *   nothing is created.
         * @throws java.nio.file.InvalidPathException if [projectsDirectory] is a path the file system refuses; nothing
         *   is created.
         */
        public fun create(
            label: String,
            projectsDirectory: String? = System.getProperty(PROJECTS_PROPERTY),
            random: Random = Random.Default,
        ): Result<ProjectWorkspace> {
            require(LABEL.matches(label)) { "A workspace label holds only the characters A-Z, a-z, 0-9 and '-': '$label'" }
            return (
                projectsDirectory?.let { Result.success(Path.of(it)) }
                    ?: Result.failure(
                        IllegalStateException(
                            "System property $PROJECTS_PROPERTY is not set; run through the integrationTest, e2eTest or " +
                                "nonfunctionalTest task of a module that applies buildframework.nested-build-tests",
                        ),
                    )
                )
                .mapCatching { root ->
                    Files.createDirectories(root)
                    Files.createDirectory(root.resolve("p-$label-${randomSuffix(random)}"))
                }
                .map { ProjectWorkspace(it) }
                .onSuccess { log.info { "created TestKit project ${it.dir}" } }
                .onFailure { log.warn(it) { "could not create a TestKit project labelled $label" } }
        }

        // Eight base-36 characters give 36^8, about 2.8 * 10^12, names per label, so two workspaces meet only by a chance
        // that create then reports as a failure.
        private fun randomSuffix(random: Random): String =
            String(CharArray(SUFFIX_LENGTH) { SUFFIX_ALPHABET[random.nextInt(SUFFIX_ALPHABET.length)] })

        private const val SUFFIX_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyz"

        private const val SUFFIX_LENGTH = 8
    }
}
