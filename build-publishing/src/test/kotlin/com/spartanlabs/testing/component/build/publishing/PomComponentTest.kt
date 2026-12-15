package com.spartanlabs.testing.component.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.publishing.mavenPublications
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.publishing.PluginIds
import com.spartanlabs.testing.support.publishing.evaluated
import com.spartanlabs.testing.support.publishing.generatedPom
import com.spartanlabs.testing.support.publishing.inMemoryLibrary
import com.spartanlabs.testing.support.publishing.pomSettings
import com.spartanlabs.testing.support.publishing.repositorySettings
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.publish.PublicationContainer
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the POM generated for an evaluated in-memory library: the organization's defaults, every setting,
 * also one set once the script has run, the settings it cannot do without, and what the script adds or sets on Gradle's
 * own model, also before the plugin is applied.
 */
class PomComponentTest {

    @TempDir lateinit var directory: File

    private fun library(name: String = "library", configure: Project.() -> Unit = {}): Project =
        inMemoryLibrary(directory.resolve(name)).apply(configure).evaluated()

    private val Project.publications: PublicationContainer
        get() = extensions.getByType(PublishingExtension::class.java).publications

    private fun PomFile.texts(vararg paths: String): List<String?> = paths.map(::text)

    /** The texts of all elements below [path], in their order. */
    private fun PomFile.textsBelow(path: String): List<String> =
        text(path).orEmpty().lines().map(String::trim).filter(String::isNotEmpty)

    /** The message of the root cause of the failure to generate the project's POM. */
    private fun failure(project: Project): String? {
        val failure = assertFailsWith<Exception> { project.generatedPom() }
        return generateSequence<Throwable>(failure) { it.cause }.last().message
    }

    //region the settings
    @JUnitTest
    fun `with the required settings alone the POM has the organization's defaults`() {
        val library = library()
        val pom = library.generatedPom()

        assertEquals(
            listOf(library.name, "A sample.", "https://github.com/SpartanLaboratories/Sample"),
            pom.texts("name", "description", "url"),
        )
        assertEquals(
            listOf("Apache-2.0", "https://www.apache.org/licenses/LICENSE-2.0.txt", "repo"),
            pom.texts("licenses/license/name", "licenses/license/url", "licenses/license/distribution"),
        )
        assertEquals(
            listOf("SpaSinghOut", "Spartak Singh", "https://github.com/SpaSinghOut", null),
            pom.texts(
                "developers/developer/id", "developers/developer/name", "developers/developer/url",
                "developers/developer/email",
            ),
        )
        assertEquals(
            listOf(
                "https://github.com/SpartanLaboratories/Sample",
                "scm:git:https://github.com/SpartanLaboratories/Sample.git",
                "scm:git:ssh://git@github.com/SpartanLaboratories/Sample.git",
                null,
            ),
            pom.texts("scm/url", "scm/connection", "scm/developerConnection", "scm/tag"),
        )
        assertEquals(listOf(null, null), pom.texts("inceptionYear", "organization"))
    }

    @JUnitTest
    fun `every setting reaches the POM`() {
        val pom = library {
            with(pomSettings) {
                name.set("Sample")
                inceptionYear.set("2026")
                license { it.name.set("MIT"); it.url.set("https://example.com/license") }
                developer { it.id.set("jane"); it.name.set("Jane Doe"); it.url.set("https://example.com/jane") }
                organization { it.name.set("Example"); it.url.set("https://example.com") }
            }
        }.generatedPom()

        assertEquals(listOf("Sample", "2026"), pom.texts("name", "inceptionYear"))
        assertEquals(
            listOf("MIT", "https://example.com/license"),
            pom.texts("licenses/license/name", "licenses/license/url"),
        )
        assertEquals(
            listOf("jane", "Jane Doe", "https://example.com/jane"),
            pom.texts("developers/developer/id", "developers/developer/name", "developers/developer/url"),
        )
        assertEquals(listOf("Example", "https://example.com"), pom.texts("organization/name", "organization/url"))
    }

    @JUnitTest
    fun `an organization with one value has that value alone`() {
        val named = library("name") { pomSettings.organization.name.set("Example") }.generatedPom()
        val addressed = library("address") { pomSettings.organization.url.set("https://example.com") }.generatedPom()

        assertEquals(listOf("Example", null), named.texts("organization/name", "organization/url"))
        assertEquals(listOf(null, "https://example.com"), addressed.texts("organization/name", "organization/url"))
    }

    @JUnitTest
    fun `settings the script sets in an afterEvaluate of its own reach the POM`() {
        val project = library {
            afterEvaluate {
                it.pomSettings.name.set("Sample")
                it.pomSettings.organization.name.set("Example")
            }
        }

        // The library's own publication is there before the script's action has run, and the generated one is not.
        assertEquals("Sample", project.mavenPublications.getByName("maven").pom.name.get())
        assertEquals(listOf("Sample", "Example"), project.generatedPom().texts("name", "organization/name"))
    }

    @JUnitTest
    fun `an organization with only an address, set in an afterEvaluate of the script, reaches the POM`() {
        val project = library { afterEvaluate { it.pomSettings.organization.url.set("https://example.com") } }

        var address: String? = null
        project.mavenPublications.getByName("maven").pom.organization { address = it.url.orNull }
        assertEquals("https://example.com", address)
        assertEquals(
            listOf(null, "https://example.com"),
            project.generatedPom().texts("organization/name", "organization/url"),
        )
    }
    //endregion

    //region the settings a POM cannot do without
    @JUnitTest
    fun `without a required setting there is no POM, and the failure names the setting`() {
        val plugins = arrayOf(PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        val noDescription = inMemoryProject(directory.resolve("description"), *plugins)
        noDescription.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")
        val noAddress = inMemoryProject(directory.resolve("address"), *plugins)
        noAddress.pomSettings.description.set("A sample.")

        assertEquals(
            "spartanBuild.pom.description has no value. It takes what the library does, in a sentence.",
            failure(noDescription.evaluated()),
        )
        assertEquals(
            "spartanBuild.repository.url has no value. It takes 'https://github.com/<owner>/<repository>'.",
            failure(noAddress.evaluated()),
        )
    }

    @JUnitTest
    fun `an address that is not a GitHub repository's gives no POM`() {
        val project = library { repositorySettings.url.set("https://github.com/SpartanLaboratories") }

        assertEquals(
            "spartanBuild.repository.url is not the address of a GitHub repository: " +
                "'https://github.com/SpartanLaboratories'. It takes 'https://github.com/<owner>/<repository>', with " +
                "nothing after the repository's name.",
            failure(project),
        )
    }

    @JUnitTest
    fun `another licence needs its address, and another developer needs a name`() {
        assertEquals(
            "spartanBuild.pom.license.url has no value. It takes the address of the licence's text.",
            failure(library("licence") { pomSettings.license.name.set("MIT") }),
        )
        assertEquals(
            "spartanBuild.pom.developer.name has no value. It takes the developer's name.",
            failure(library("developer") { pomSettings.developer.id.set("jane") }),
        )
        val named = library("named") { pomSettings.developer { it.id.set("jane"); it.name.set("Jane Doe") } }
        assertEquals("https://github.com/jane", named.generatedPom().text("developers/developer/url"))
    }
    //endregion

    //region what the script adds or sets itself
    @JUnitTest
    fun `customize adds what no setting covers, and wins over the settings`() {
        val pom = library {
            pomSettings.customize { pom ->
                pom.url.set("https://example.com/sample")
                pom.issueManagement { it.url.set("https://example.com/issues") }
            }
        }.generatedPom()

        assertEquals(
            listOf("https://example.com/sample", "https://example.com/issues", "A sample."),
            pom.texts("url", "issueManagement/url", "description"),
        )
    }

    @JUnitTest
    fun `an organization given in customize wins over the setting's`() {
        val pom = library {
            pomSettings.customize { pom -> pom.organization { it.name.set("Own") } }
            pomSettings.organization { it.name.set("Example"); it.url.set("https://example.com") }
        }.generatedPom()

        assertEquals(listOf("Own", "https://example.com"), pom.texts("organization/name", "organization/url"))
    }

    @JUnitTest
    fun `a licence or a developer the script adds comes beside the setting's`() {
        val pom = library {
            pomSettings.customize { pom -> pom.licenses { all -> all.license { it.name.set("MIT") } } }
            publications.withType(MavenPublication::class.java).configureEach { publication ->
                publication.pom { pom -> pom.developers { all -> all.developer { it.id.set("jane") } } }
            }
        }.generatedPom()

        assertEquals(
            listOf("Apache-2.0", "https://www.apache.org/licenses/LICENSE-2.0.txt", "repo", "MIT"),
            pom.textsBelow("licenses"),
        )
        assertEquals(
            listOf("SpaSinghOut", "Spartak Singh", "https://github.com/SpaSinghOut", "jane"),
            pom.textsBelow("developers"),
        )
    }

    @JUnitTest
    fun `a POM whose entries the script sets in publishing needs no setting`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, PluginIds.PUBLISHING)
        project.publications.withType(MavenPublication::class.java).configureEach { publication ->
            publication.pom { pom ->
                pom.description.set("Own description.")
                pom.url.set("https://example.com/sample")
                pom.scm {
                    it.url.set("https://example.com/scm")
                    it.connection.set("scm:git:https://example.com/sample.git")
                    it.developerConnection.set("scm:git:ssh://git@example.com/sample.git")
                }
            }
        }

        assertEquals(
            listOf(
                "Own description.", "https://example.com/sample", "https://example.com/scm",
                "scm:git:https://example.com/sample.git", "scm:git:ssh://git@example.com/sample.git",
            ),
            project.evaluated().generatedPom()
                .texts("description", "url", "scm/url", "scm/connection", "scm/developerConnection"),
        )
    }

    @JUnitTest
    fun `a publication configured before the plugin is applied keeps its values`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM, "maven-publish")
        project.publications.create("sample", MavenPublication::class.java).pom { pom ->
            pom.name.set("Own name")
            pom.description.set("Own description.")
            pom.url.set("https://example.com/sample")
            pom.inceptionYear.set("2020")
            pom.scm { it.url.set("https://example.com/scm") }
        }

        project.pluginManager.apply(PluginIds.PUBLISHING)
        project.pomSettings.name.set("Sample")
        project.pomSettings.description.set("A sample.")
        project.pomSettings.inceptionYear.set("2026")
        project.repositorySettings.url.set("https://github.com/SpartanLaboratories/Sample")

        assertEquals(
            listOf(
                "Own name", "Own description.", "https://example.com/sample", "2020", "https://example.com/scm",
                // What the script left out is the setting's.
                "scm:git:https://github.com/SpartanLaboratories/Sample.git",
            ),
            project.evaluated().generatedPom()
                .texts("name", "description", "url", "inceptionYear", "scm/url", "scm/connection"),
        )
    }

    @JUnitTest
    fun `the library's own publication has the same entries as one added later`() {
        val project = library { pomSettings.customize { it.url.set("https://example.com/sample") } }

        val own = project.mavenPublications.getByName("maven").pom
        val added = project.generatedPom()

        val entries = listOf(project.name, "A sample.", "https://example.com/sample")
        assertEquals(entries, added.texts("name", "description", "url"))
        assertEquals(entries, listOf(own.name, own.description, own.url).map { it.get() })
    }
    //endregion
}
