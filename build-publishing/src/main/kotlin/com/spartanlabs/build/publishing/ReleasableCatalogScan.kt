package com.spartanlabs.build.publishing

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * What a scan of a version catalog found. Immutable.
 *
 * @property findings one line for each snapshot an entry asks for at a release version; empty when none does.
 * @property versions how many versions the scan read.
 */
internal data class CatalogScan(val findings: List<String>, val versions: Int)

/**
 * The scan of a published version catalog. It touches no Gradle type, keeps no state between calls, and reads the file
 * on the thread of the task that calls it.
 */
internal object ReleasableCatalogScan {
    /**
     * Reads a catalog's file and reports, at a release version, each version that ends in `-SNAPSHOT`.
     *
     * @param file the catalog's published file.
     * @param publishedVersion the version the catalog is published at.
     * @return the scan; or a failure when [file] cannot be read, has a line of a form [CatalogReader] does not know, or
     *   has no format version.
     */
    fun scan(file: File, publishedVersion: String): Result<CatalogScan> = runCatching {
        val versions = CatalogReader.read(file.readText()).getOrThrow()
        val snapshots = versions.filter { !isSnapshot(publishedVersion) && isSnapshot(it.version) }
        CatalogScan(
            findings = snapshots.map {
                "[${it.table}] ${it.alias} asks for ${it.version}, a snapshot, for the release $publishedVersion"
            },
            versions = versions.size,
        )
    }

    private fun isSnapshot(version: String): Boolean = version.endsWith(ReleasableMetadataScan.SNAPSHOT_SUFFIX)
}
