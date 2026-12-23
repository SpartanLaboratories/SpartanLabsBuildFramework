package com.spartanlabs.testing.support.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.fileNames
import com.spartanlabs.testing.support.build.moduleDirectory
import com.spartanlabs.testing.support.build.withoutChecksums
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

/**
 * One version directory of a framework module's test repository, at the build's version: its files by the names the
 * tests write, and each file by its classifier and extension. At a snapshot version a published file's name carries a
 * timestamp and a build number, `<artifact>-1.0.0-<yyyyMMdd>.<HHmmss>-<n>[-<classifier>].<ext>`, which the fixture
 * writes as `-SNAPSHOT`, so a name reads `<artifact>-1.0.0-SNAPSHOT[-<classifier>].<ext>`; at a release version a name
 * is the published one. Immutable; the directory is listed, and a file looked up, at each call, on the calling thread.
 *
 * @property repository the module's test repository.
 * @property group the artifact's group, for example `io.github.spartanlaboratories`.
 * @property artifact the artifact id.
 * @property version the version, the build's by default.
 */
internal class FrameworkFilesFixture(
    val repository: Path,
    val group: String,
    val artifact: String,
    val version: String = AcceptanceRepositories.version,
) {
    /** The version directory, `<group as folders>/<artifact>/<version>`. */
    val directory: Path get() = repository.moduleDirectory(group, artifact, version)

    /** The directory of the artifact, which holds its own `maven-metadata.xml`. */
    val artifactDirectory: Path get() = directory.parent

    /** Whether [version] is a snapshot. */
    val isSnapshot: Boolean get() = version.endsWith(SNAPSHOT_SUFFIX)

    /**
     * The names of the files in [directory], each written as this fixture names it, sorted.
     *
     * @return the names, checksum files included, as a read-only list; empty when the directory is missing.
     * @throws java.io.IOException if the directory cannot be listed.
     */
    fun names(): List<String> = directory.fileNames().map(::normalised).sorted()

    /**
     * The files in [directory] as this fixture names them, sorted, without the checksum files beside each.
     *
     * @return the names, as a read-only list.
     * @throws java.io.IOException if the directory cannot be listed.
     */
    fun namesWithoutChecksums(): List<String> = names().withoutChecksums()

    /**
     * The file of [extension], and of [classifier] when one is given.
     *
     * @param extension the extension, without its dot, for example `jar` or `pom`.
     * @param classifier the classifier, for example `sources`; none by default.
     * @return the file's path.
     * @throws NoSuchElementException if the directory holds no such file, naming it and the names held.
     * @throws java.io.IOException if the directory cannot be listed.
     */
    fun file(extension: String, classifier: String? = null): Path {
        val wanted = "$artifact-$version${classifier?.let { "-$it" }.orEmpty()}.$extension"
        val published = directory.fileNames().firstOrNull { normalised(it) == wanted }
            ?: throw NoSuchElementException("$directory holds no $wanted: ${names()}")
        return directory.resolve(published)
    }

    // A published name as the tests write it: at a snapshot, the timestamp and build number become SNAPSHOT.
    private fun normalised(name: String): String =
        if (!isSnapshot) {
            name
        } else {
            val base = Regex.escape("$artifact-${version.removeSuffix(SNAPSHOT_SUFFIX)}")
            // Matches the timestamp and build number after the version, `-yyyyMMdd.HHmmss-n`, and replaces them with
            // -SNAPSHOT; the classifier and the extension after them are kept.
            //language=RegExp
            name.replace(Regex("""^($base)-\d{8}\.\d{6}-\d+"""), "$1$SNAPSHOT_SUFFIX")
        }

    /** The names the fixture writes, and the POM entries every publication of the framework carries. */
    internal companion object {
        private const val SNAPSHOT_SUFFIX = "-SNAPSHOT"

        /**
         * The POM entries Maven Central asks of every publication, by their paths below the document element: the
         * name, the description, the address, a licence's name and address, a developer's id and name, and the three
         * of the SCM. Their wording is not the tests' to assert.
         */
        internal val POM_ENTRIES: List<String> = listOf(
            "name", "description", "url", "licenses/license/name", "licenses/license/url", "developers/developer/id",
            "developers/developer/name", "scm/url", "scm/connection", "scm/developerConnection",
        )
    }
}
