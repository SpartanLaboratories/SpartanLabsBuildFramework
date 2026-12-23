package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.streams.asSequence
//endregion

/**
 * The directory of one version of a module in the Maven repository rooted at this path: the group with its dots as
 * directories, then the artifact, then the version. Pure: the directory need not exist.
 *
 * @param group the module's group, for example `sample.group`.
 * @param artifact the module's artifact id.
 * @param version the module's version.
 * @return the version directory, under this path.
 */
public fun Path.moduleDirectory(group: String, artifact: String, version: String): Path =
    resolve(group.replace('.', '/')).resolve(artifact).resolve(version)

/**
 * The names of the regular files directly in this directory, sorted, listed on the calling thread.
 *
 * @return the file names, as a read-only list; empty when this path is not a directory.
 * @throws java.io.IOException if the directory cannot be listed.
 */
public fun Path.fileNames(): List<String> =
    if (!Files.isDirectory(this)) {
        emptyList()
    } else {
        Files.list(this).use { entries ->
            entries.asSequence().filter { Files.isRegularFile(it) }.map { it.fileName.toString() }.sorted().toList()
        }
    }

/**
 * These file names without the checksum files a Maven publication writes beside each file (`.md5`, `.sha1`, `.sha256`
 * and `.sha512`).
 *
 * @return the remaining names, in their order, as a read-only list.
 */
public fun List<String>.withoutChecksums(): List<String> =
    filterNot { name -> CHECKSUM_SUFFIXES.any { name.endsWith(it) } }

private val CHECKSUM_SUFFIXES = listOf(".md5", ".sha1", ".sha256", ".sha512")
