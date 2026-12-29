package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.assertOrganizationPom
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
import com.spartanlabs.testing.support.buildlogic.generatedPom
import com.spartanlabs.testing.support.buildlogic.onlyIfConditions
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.UnknownDomainObjectException
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.plugins.signing.Sign
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.w3c.dom.Element
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - the multiplatform kind of `buildframework.publication`, with `buildframework.multiplatform-library`
 * applied before or after it and `buildframework.test-repository` after it, on an evaluated in-memory project: the
 * publications `kotlinMultiplatform`, artifact `module`, and `jvm`, artifact `module-jvm`; the javadoc jar of each,
 * built by its Dokka jar task, and its sources jar; the generated root POM with its one dependency, on the JVM artifact
 * at scope `compile`, in place of any dependency written before it, and the documented failure of a module with no JVM
 * publication; the organization's entries in both generated POMs; Dokka's theme, failing a publication on a warning,
 * reporting undocumented declarations, and with one source link each from the module's `src` directory to its folder on
 * GitHub, and its source sets at language and API version 2.3; in a subproject, the theme's files under the root
 * project directory, its footer and the source links from the module's; and the test repository's signing condition on
 * every `Sign` task, satisfied with no task graph.
 */
class MultiplatformPublicationComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private val orders = listOf(
        listOf("buildframework.multiplatform-library", "buildframework.publication", "buildframework.test-repository"),
        listOf("buildframework.publication", "buildframework.test-repository", "buildframework.multiplatform-library"),
    )

    // One for each publication.
    private val signTaskNames = setOf("signKotlinMultiplatformPublication", "signJvmPublication")

    // A module in a directory of its own for each order, evaluated, so the POM's rewrite has run.
    private fun module(index: Int): Project =
        conventionProject(projectDir.resolve("order-$index"), gradleUserHome).also { project ->
            project.group = "io.github.spartanlaboratories"
            project.version = "1.0.0-SNAPSHOT"
        }.applying(*orders[index].toTypedArray()).evaluated()

    private fun Project.publication(name: String): MavenPublication =
        extensions.getByType(PublishingExtension::class.java).publications.getByName(name) as MavenPublication

    // Each order of the conventions, with the project built for it.
    private fun eachOrder(check: (Project, List<String>) -> Unit) = orders.indices.forEach { check(module(it), orders[it]) }

    //region publications and their jars
    @JUnitTest
    fun `the publications are kotlinMultiplatform and jvm, in either order`() {
        eachOrder { project, order ->
            assertEquals(
                setOf("kotlinMultiplatform", "jvm"),
                project.extensions.getByType(PublishingExtension::class.java).publications.names,
                order.toString(),
            )
            assertEquals("module", project.publication("kotlinMultiplatform").artifactId, order.toString())
            assertEquals("module-jvm", project.publication("jvm").artifactId, order.toString())
        }
    }

    @JUnitTest
    fun `each publication has a javadoc jar from Dokka and a sources jar`() {
        // The main jar has no classifier.
        val classifiers = mapOf(
            "kotlinMultiplatform" to listOf("", "javadoc", "kotlin-tooling-metadata", "sources"),
            "jvm" to listOf("", "javadoc", "sources"),
        )
        eachOrder { project, order ->
            classifiers.forEach { (name, expected) ->
                assertEquals(expected, project.publication(name).artifacts.map { it.classifier.orEmpty() }.sorted(), "$name, $order")
            }
            assertTrue("dokkaGeneratePublicationHtml" in project.tasks.names, order.toString())
        }
    }

    @JUnitTest
    fun `each publication's javadoc jar is built by its Dokka jar task`() {
        eachOrder { project, order ->
            val jarTasks = mapOf(
                "kotlinMultiplatform" to "kotlinMultiplatformDokkaJavadocJar",
                "jvm" to "jvmDokkaJavadocJar",
            )
            jarTasks.forEach { (name, jarTask) ->
                val javadoc = project.publication(name).artifacts.single { it.classifier == "javadoc" }

                assertTrue(jarTask in project.tasks.names, "$jarTask, $order")
                assertEquals(
                    setOf(jarTask),
                    javadoc.buildDependencies.getDependencies(null).map { it.name }.toSet(),
                    "$name, $order",
                )
            }
        }
    }
    //endregion

    //region the generated POMs
    @JUnitTest
    fun `the generated root POM holds one dependency, the JVM artifact at compile`() {
        eachOrder { project, order ->
            val dependencies = project.generatedPom("kotlinMultiplatform").getElementsByTagName("dependency")

            assertEquals(1, dependencies.length, order.toString())
            val dependency = dependencies.item(0) as Element
            fun text(tag: String): String = dependency.getElementsByTagName(tag).item(0).textContent
            assertEquals(
                listOf("io.github.spartanlaboratories", "module-jvm", "1.0.0-SNAPSHOT", "compile"),
                listOf(text("groupId"), text("artifactId"), text("version"), text("scope")),
                order.toString(),
            )
        }
    }

    @JUnitTest
    fun `the root POM's rewrite replaces a dependency written before it`() {
        val project = conventionProject(projectDir.resolve("stale"), gradleUserHome).also { project ->
            project.group = "io.github.spartanlaboratories"
            project.version = "1.0.0-SNAPSHOT"
        }.applying(*orders[0].toTypedArray())
        // Registered before evaluation, so it runs before the rewrite, which is registered after.
        project.publication("kotlinMultiplatform").pom.withXml {
            asNode().appendNode("dependencies").appendNode("dependency").apply {
                appendNode("groupId", "org.example")
                appendNode("artifactId", "stale")
                appendNode("version", "1.0")
            }
        }
        project.evaluated()

        val pom = project.generatedPom("kotlinMultiplatform")
        val artifacts = (0 until pom.getElementsByTagName("artifactId").length)
            .map { pom.getElementsByTagName("artifactId").item(it).textContent }

        assertEquals(1, pom.getElementsByTagName("dependencies").length, artifacts.toString())
        assertEquals(listOf("module", "module-jvm"), artifacts)
    }

    @JUnitTest
    fun `both generated POMs carry the organization's entries`() {
        eachOrder { project, order ->
            listOf("kotlinMultiplatform", "jvm").forEach { project.assertOrganizationPom(it, "$it, $order") }
        }
    }

    @JUnitTest
    fun `a multiplatform module with no JVM publication fails its evaluation, naming the publication`() {
        // The multiplatform plugin with no target: the publication convention's multiplatform kind and no jvm publication.
        val project = conventionProject(projectDir.resolve("no-jvm"), gradleUserHome)
            .applying("org.jetbrains.kotlin.multiplatform", "buildframework.publication")

        val failure = assertFailsWith<Exception> { project.evaluated() }

        // Gradle wraps the exception of an afterEvaluate action in its own, so the failure is looked for along the causes.
        val causes = generateSequence<Throwable>(failure) { it.cause }.toList()
        val unknown = causes.filterIsInstance<UnknownDomainObjectException>().firstOrNull()
        assertTrue(unknown != null && "'jvm'" in unknown.message.orEmpty(), causes.map { "${it.javaClass.name}: ${it.message}" }.toString())
    }
    //endregion

    //region Dokka
    @JUnitTest
    fun `Dokka fails a publication on a warning and reports undocumented declarations`() {
        eachOrder { project, order ->
            val dokka = project.extensions.getByType(DokkaExtension::class.java)

            assertTrue(dokka.dokkaPublications.isNotEmpty(), order.toString())
            dokka.dokkaPublications.forEach { assertTrue(it.failOnWarning.get(), "${it.name}, $order") }
            assertTrue(dokka.dokkaSourceSets.isNotEmpty(), order.toString())
            dokka.dokkaSourceSets.forEach { assertTrue(it.reportUndocumented.get(), "${it.name}, $order") }
        }
    }

    @JUnitTest
    fun `each Dokka source link goes from the module's src directory to its folder on GitHub`() {
        orders.indices.forEach { index ->
            val sourceSets = module(index).extensions.getByType(DokkaExtension::class.java).dokkaSourceSets

            assertTrue(sourceSets.isNotEmpty(), orders[index].toString())
            sourceSets.forEach { sourceSet ->
                val link = sourceSet.sourceLinks.single()
                assertEquals(projectDir.resolve("order-$index/src"), link.localDirectory.get().asFile, "${sourceSet.name}, $index")
                assertEquals(
                    "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/module/src",
                    link.remoteUrl.get().toString(),
                    "${sourceSet.name}, $index",
                )
            }
        }
    }

    @JUnitTest
    fun `in a subproject Dokka's theme comes from the root project directory and its source links from the module's`() {
        orders.forEachIndexed { index, order ->
            val rootDir = projectDir.resolve("root-$index")
            val root = conventionProject(rootDir, gradleUserHome, name = "root")
            val module = ProjectBuilder.builder().withName("module").withParent(root).withProjectDir(rootDir.resolve("module"))
                .build().applying(*order.toTypedArray())
            val dokka = module.extensions.getByType(DokkaExtension::class.java)
            val html = dokka.pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).single()

            assertEquals(setOf(rootDir.resolve("docs/dokka/styles/dokka-styles.css")), html.customStyleSheets.files, "$order")
            assertEquals(setOf(rootDir.resolve("docs/brand/spartan-laboratories-logo.png")), html.customAssets.files, "$order")
            assertEquals("&copy; 2026 Spartan Laboratories", html.footerMessage.get(), "$order")
            assertTrue(dokka.dokkaSourceSets.isNotEmpty(), "$order")
            dokka.dokkaSourceSets.forEach { sourceSet ->
                assertEquals(
                    rootDir.resolve("module/src"),
                    sourceSet.sourceLinks.single().localDirectory.get().asFile,
                    "${sourceSet.name}, $order",
                )
            }
        }
    }

    @JUnitTest
    fun `Dokka's source sets are at 2_3, each with one source link`() {
        eachOrder { project, order ->
            val sourceSets = project.extensions.getByType(DokkaExtension::class.java).dokkaSourceSets

            assertTrue(sourceSets.isNotEmpty(), order.toString())
            sourceSets.forEach { sourceSet ->
                assertEquals("2.3", sourceSet.languageVersion.get(), "${sourceSet.name}, $order")
                assertEquals("2.3", sourceSet.apiVersion.get(), "${sourceSet.name}, $order")
                assertEquals(1, sourceSet.sourceLinks.size, "${sourceSet.name}, $order")
            }
        }
    }
    //endregion

    //region signing rule wiring
    @JUnitTest
    fun `every Sign task carries the test repository's signing condition`() {
        val reason = "a publication goes to another repository than the test repository"

        eachOrder { project, order ->
            val signTasks = project.tasks.withType(Sign::class.java).toList()

            assertEquals(signTaskNames, signTasks.map { it.name }.toSet(), order.toString())
            signTasks.forEach { assertTrue(reason in it.onlyIfConditions(), "${it.name}: ${it.onlyIfConditions()}, $order") }
        }
    }

    @JUnitTest
    fun `with no task graph the signing condition is satisfied, so signing stays as the plugin set it`() {
        val reason = "a publication goes to another repository than the test repository"

        eachOrder { project, order ->
            val signTasks = project.tasks.withType(Sign::class.java).toList()

            assertEquals(signTaskNames, signTasks.map { it.name }.toSet(), order.toString())
            signTasks.forEach { assertEquals(true, it.onlyIfConditions()[reason], "${it.name}, $order") }
        }
    }
    //endregion
}
