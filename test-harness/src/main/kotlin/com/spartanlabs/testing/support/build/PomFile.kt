package com.spartanlabs.testing.support.build

//region 2. Intended Function
import javax.xml.parsers.DocumentBuilderFactory
import org.w3c.dom.Element
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val log = KotlinLogging.logger {}

/**
 * A published POM file, read for the text of its elements by path below the document element, for example
 * `licenses/license/name`, and for its dependency list. It reads any XML document the same way, so a
 * `maven-metadata.xml` can be read by path too. Immutable once parsed.
 */
public class PomFile private constructor(private val project: Element) {

    /**
     * The trimmed text of the element at [path] below the document element, following the first child of each name in
     * turn.
     *
     * @param path the element names from the document element down, separated by `/`, for example `scm/url`.
     * @return the text, or `null` when no element is at [path].
     */
    public fun text(path: String): String? =
        path.split('/')
            .fold(project as Element?) { element, name -> element?.let { firstChild(it, name) } }
            ?.textContent
            ?.trim()

    /**
     * The POM's `dependencies/dependency` entries, in order.
     *
     * @return the dependencies, as a read-only list; empty when the POM has no `dependencies` element.
     */
    public fun dependencies(): List<Dependency> =
        firstChild(project, "dependencies")
            ?.let { children(it, "dependency") }
            .orEmpty()
            .map { dependency ->
                Dependency(
                    groupId = firstChild(dependency, "groupId")?.textContent?.trim().orEmpty(),
                    artifactId = firstChild(dependency, "artifactId")?.textContent?.trim().orEmpty(),
                    version = firstChild(dependency, "version")?.textContent?.trim(),
                    scope = firstChild(dependency, "scope")?.textContent?.trim(),
                    optional = firstChild(dependency, "optional")?.textContent?.trim() == "true",
                )
            }

    private fun children(parent: Element, name: String): List<Element> =
        (0 until parent.childNodes.length)
            .map { parent.childNodes.item(it) }
            .filterIsInstance<Element>()
            .filter { it.tagName == name }

    private fun firstChild(parent: Element, name: String): Element? = children(parent, name).firstOrNull()

    /**
     * One `<dependency>` of a POM.
     *
     * @property groupId the group; empty when none is written.
     * @property artifactId the artifact; empty when none is written.
     * @property version the version text, or `null` when none is written.
     * @property scope the scope text, or `null` when none is written.
     * @property optional true only for the text `true`.
     */
    public class Dependency(
        val groupId: String,
        val artifactId: String,
        val version: String?,
        val scope: String?,
        val optional: Boolean,
    ) {
        /** `groupId:artifactId:version (scope=..., optional=...)`. */
        override fun toString(): String = "$groupId:$artifactId:$version (scope=$scope, optional=$optional)"
    }

    /** The factory of parsed POM files. */
    public companion object {
        /**
         * Parses a POM file on the calling thread.
         *
         * @param file the `.pom` file.
         * @return the parsed POM, or a failure when the file is missing, is not well-formed XML, or declares a DOCTYPE.
         */
        public fun parse(file: Path): Result<PomFile> =
            runCatching {
                DocumentBuilderFactory.newInstance()
                    // Gradle writes the POM; a DOCTYPE declaration is refused all the same, so no external entity is
                    // ever resolved.
                    .apply { setFeature("http://apache.org/xml/features/disallow-doctype-decl", true) }
                    .newDocumentBuilder()
                    .parse(file.toFile())
                    .documentElement
            }
                .map { PomFile(it) }
                .onSuccess { log.debug { "parsed $file" } }
                .onFailure { log.warn(it) { "could not parse $file" } }
    }
}
