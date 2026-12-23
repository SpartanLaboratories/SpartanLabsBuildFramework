package com.spartanlabs.testing.support.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.internal.artifacts.ivyservice.resolveengine.store.ResolutionResultsStoreFactory
import org.gradle.api.internal.project.ProjectInternal
import org.gradle.api.publish.maven.tasks.GenerateMavenPom
import org.w3c.dom.Element
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import javax.xml.parsers.DocumentBuilderFactory
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
//endregion

/**
 * The POM file of this project's Maven publication [publication] as its task generates it, every `withXml` action
 * included. Runs the task's action on the calling thread, at each call: it writes the file at the task's destination,
 * under the build directory, closes the store of the build's resolution results, and parses the written file as XML.
 *
 * @param publication the publication's name, for example `pluginMaven`.
 * @return the generated file's `project` element.
 * @throws org.gradle.api.UnknownTaskException if there is no such publication.
 */
internal fun Project.generatedPom(publication: String): Element {
    // The name Gradle gives the task that writes a publication's POM.
    val name = "generatePomFileFor${publication.replaceFirstChar(Char::uppercaseChar)}Publication"
    val task = tasks.getByName(name) as GenerateMavenPom
    try {
        task.doGenerate()
    } finally {
        // Writing the dependencies resolves them, and an in-memory build keeps the results in open files under its
        // directory, which Windows then cannot delete with the test's @TempDir. The one place that closes them, through
        // an internal API.
        (this as ProjectInternal).services.get(ResolutionResultsStoreFactory::class.java).close()
    }
    return DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(task.destination).documentElement
}

/**
 * Asserts that the generated POM of [publication] carries the organization's entries, each once and with no other beside
 * it: the URL, the inception year, the licence, the developer and the SCM entries.
 *
 * @param publication the publication's name, for example `pluginMaven`.
 * @param message what a failure reports beside the difference.
 */
internal fun Project.assertOrganizationPom(publication: String, message: String = publication) {
    val expected = listOf(
        "url" to "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework",
        "inceptionYear" to "2026",
        "licenses/license/name" to "Apache-2.0",
        "licenses/license/url" to "https://www.apache.org/licenses/LICENSE-2.0.txt",
        "licenses/license/distribution" to "repo",
        "developers/developer/id" to "SpaSinghOut",
        "developers/developer/name" to "Spartak Singh",
        "developers/developer/url" to "https://github.com/SpaSinghOut",
        "scm/url" to "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework",
        "scm/connection" to "scm:git:https://github.com/SpartanLaboratories/SpartanLabsBuildFramework.git",
        "scm/developerConnection" to "scm:git:ssh://git@github.com/SpartanLaboratories/SpartanLabsBuildFramework.git",
    )
    // The organization's top-level elements: a module's own name, description and any other element are not compared.
    val entries = setOf("url", "inceptionYear", "licenses", "developers", "scm")
    val actual = generatedPom(publication).children().filter { it.tagName in entries }.flatMap { it.leaves(it.tagName) }

    assertEquals(expected.sortedBy { it.first }, actual.sortedBy { it.first }, message)
}

private fun Element.children(): List<Element> = (0 until childNodes.length).mapNotNull { childNodes.item(it) as? Element }

// Each element below this one that holds no other, this one included, by its path of tag names, with its text.
private fun Element.leaves(path: String): List<Pair<String, String>> =
    children().flatMap { it.leaves("$path/${it.tagName}") }.ifEmpty { listOf(path to textContent.trim()) }
