package com.spartanlabs.testing.support.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URI
import java.nio.file.Path
//endregion

/**
 * A Maven repository a sample build resolves from: its Gradle name, its URL and the group prefixes it serves. A group
 * prefix matches itself and every group under it, so `a.b` also serves `a.b.c`.
 *
 * It is an immutable value. Made from a directory, it holds the directory's `file:` URI as the file system gave it
 * then; made from a URL, it touches no file system. Only well-formedness is checked; which groups a repository serves
 * is its caller's knowledge.
 *
 * @property name the repository's name in the generated settings; a letter followed by letters, digits, `_`, `.` or `-`.
 * @property url the repository's root, as the generated settings declare it; for a directory, its `file:` URI.
 * @property groups the group prefixes the repository serves; at least one, each non-blank and without whitespace. A
 *   read-only set by contract: the caller does not change it afterwards.
 * @throws IllegalArgumentException if [name] is not such a name, [groups] is empty, or a group is blank or holds
 *   whitespace.
 */
public data class FileRepository(val name: String, val url: URI, val groups: Set<String>) {

    /**
     * A repository in [directory], which need not exist. Its [url] is the directory's `file:` URI: absolute, the
     * working directory resolving a relative [directory], and ending with a slash when the directory exists at this
     * call.
     *
     * @param name the repository's name in the generated settings.
     * @param directory the repository's root directory.
     * @param groups the group prefixes the repository serves.
     * @throws IllegalArgumentException as the primary constructor does.
     */
    public constructor(name: String, directory: Path, groups: Set<String>) : this(name, directory.toUri(), groups)

    init {
        require(NAME.matches(name)) {
            "A file repository's name is a letter followed by letters, digits, '_', '.' or '-': '$name'"
        }
        require(groups.isNotEmpty()) { "The file repository '$name' needs at least one group" }
        require(groups.all { group -> group.isNotBlank() && group.none(Char::isWhitespace) }) {
            "A group of the file repository '$name' is blank or holds whitespace: $groups"
        }
    }

    /**
     * The settings statement that declares this repository: `maven { name = "<name>"; url = uri("<url>") }`, the URL
     * written as the value holds it, so a repository made from a Windows directory puts no backslash in the Kotlin text.
     *
     * @return the statement, on one line.
     */
    internal fun mavenStatement(): String =
        "maven { name = ${kotlinString(name)}; url = uri(${kotlinString(url.toString())}) }"

    private companion object {
        //language=RegExp
        val NAME = Regex("[A-Za-z][A-Za-z0-9_.-]*")
    }
}
