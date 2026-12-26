package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.assertOrganizationPom
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.evaluated
import com.spartanlabs.testing.support.buildlogic.onlyIfConditions
//endregion

//region 2. Intended Function
import com.vanniktech.maven.publish.DeploymentValidation
import org.gradle.api.Project
import org.gradle.api.artifacts.repositories.MavenArtifactRepository
import org.gradle.api.provider.Provider
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.plugin.devel.GradlePluginDevelopmentExtension
import org.gradle.plugins.signing.Sign
import org.gradle.plugins.signing.SigningExtension
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.publication` applied by id to an in-memory project. For a version-catalog module,
 * without evaluation: the `maven` publication's coordinates and generated POM, signing by version, the `test`
 * repository and its deletion, and no Dokka, with or without the Kotlin JVM plugin, in any order. For a Gradle plugin
 * module, evaluated, with the convention applied before and after the kind plugin: `pluginMaven` and the marker
 * publication, the javadoc and sources jars. For a Gradle plugin module in Kotlin, in any order: Dokka with the
 * organization's theme, read from the root project directory in a subproject too; undocumented declarations reported in
 * every source set; one source link on every source set from the module's `src` directory to its folder on `main`, in a
 * subproject too; language and API versions that follow the compiler options; and the Maven Central task. No Dokka for
 * a Gradle plugin module without Kotlin, and neither Dokka nor a publication for a Kotlin module with no kind plugin.
 * For these two kinds, the wiring of the rule that leaves test publications unsigned: every `Sign` task carries its
 * condition, which holds while no task graph has decided otherwise. For a version-catalog module, with the Maven publish
 * plugin's Gradle properties set to the contrary: an upload to Maven Central releases nothing, and a release waits for
 * Central's validation. At a release version, the two tasks of the Maven publish plugin that the check of an upload
 * looks up exist, and the upload's has the version the check reads.
 */
class PublicationConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private fun project(version: String = "1.0.0-SNAPSHOT", directory: File = projectDir): Project =
        conventionProject(directory, gradleUserHome).also { project ->
            project.group = "io.github.spartanlaboratories"
            project.version = version
        }

    private fun catalogModule(version: String = "1.0.0-SNAPSHOT"): Project =
        project(version).applying("version-catalog", "buildframework.publication")

    private fun Project.declareSamplePlugin() {
        extensions.getByType(GradlePluginDevelopmentExtension::class.java).plugins.create("sample") {
            id = "io.github.spartanlaboratories.sample"
            implementationClass = "io.github.spartanlaboratories.sample.SamplePlugin"
        }
    }

    private fun pluginModule(conventionFirst: Boolean): Project {
        val kind = arrayOf("java-gradle-plugin", "org.jetbrains.kotlin.jvm")
        val project = project()
        if (conventionFirst) project.applying("buildframework.publication", *kind) else project.applying(*kind, "buildframework.publication")
        project.declareSamplePlugin()
        return project.evaluated()
    }

    private fun Project.publication(name: String): MavenPublication =
        extensions.getByType(PublishingExtension::class.java).publications.getByName(name) as MavenPublication

    private fun Project.publicationNames(): Set<String> = extensions.getByType(PublishingExtension::class.java).publications.names

    private fun Project.dokka(): DokkaExtension = extensions.getByType(DokkaExtension::class.java)

    // Every order of [ids], so a test sees each order in which a module may apply them.
    private fun permutations(ids: List<String>): List<List<String>> =
        if (ids.size <= 1) listOf(ids) else ids.flatMap { id -> permutations(ids - id).map { listOf(id) + it } }

    // A new project in its own directory under the test's, with [ids] applied in the order given.
    private fun projectApplying(directory: String, ids: List<String>): Project =
        project(directory = projectDir.resolve(directory)).applying(*ids.toTypedArray())

    private fun assertCoordinates(publication: MavenPublication) {
        assertEquals("io.github.spartanlaboratories", publication.groupId)
        assertEquals("module", publication.artifactId)
        assertEquals("1.0.0-SNAPSHOT", publication.version)
    }

    //region version-catalog kind
    @JUnitTest
    fun `catalog - the maven publication has the project's coordinates`() {
        assertCoordinates(catalogModule().publication("maven"))
    }

    @JUnitTest
    fun `catalog - the POM carries the organization's entries`() {
        catalogModule().assertOrganizationPom("maven")
    }

    @JUnitTest
    fun `catalog - the publication has a signing task and signing is not required at a snapshot`() {
        val project = catalogModule()

        assertTrue("signMavenPublication" in project.tasks.names)
        assertFalse(project.extensions.getByType(SigningExtension::class.java).isRequired)
    }

    @JUnitTest
    fun `catalog - signing is required at a release version`() {
        assertTrue(catalogModule("1.0.0").extensions.getByType(SigningExtension::class.java).isRequired)
    }

    @JUnitTest
    fun `catalog - the test repository is a file repository in the build directory, emptied before a publication`() {
        val project = catalogModule()

        val repository = project.extensions.getByType(PublishingExtension::class.java).repositories.getByName("test")
            as MavenArtifactRepository
        assertEquals("file", repository.url.scheme)
        assertEquals(projectDir.resolve("build/test-repo").canonicalFile, File(repository.url).canonicalFile)
        assertTrue("deleteTestRepository" in project.tasks.names)
        val publishAll = project.tasks.getByName("publishAllPublicationsToTestRepository")
        assertTrue("deleteTestRepository" in publishAll.taskDependencies.getDependencies(publishAll).map { it.name })
    }

    @JUnitTest
    fun `catalog - publishing to the test repository empties it first and publishing to Maven Central does not`() {
        val project = catalogModule()

        val toTest = project.tasks.getByName("publishMavenPublicationToTestRepository")
        assertTrue("deleteTestRepository" in toTest.taskDependencies.getDependencies(toTest).map { it.name })
        val toCentral = project.tasks.getByName("publishMavenPublicationToMavenCentralRepository")
        assertFalse("deleteTestRepository" in toCentral.taskDependencies.getDependencies(toCentral).map { it.name })
    }

    @JUnitTest
    fun `catalog - there is no Dokka and no javadoc or sources jar`() {
        val project = catalogModule()

        assertFalse(project.pluginManager.hasPlugin("org.jetbrains.dokka"))
        listOf("dokkaGeneratePublicationHtml", "dokkaJavadocJar", "sourcesJar", "javadocJar").forEach {
            assertFalse(it in project.tasks.names, it)
        }
    }

    @JUnitTest
    fun `catalog - with the Kotlin JVM plugin, in any order, there is no Dokka and only the maven publication`() {
        val orders = permutations(listOf("version-catalog", "org.jetbrains.kotlin.jvm", "buildframework.publication"))

        // Three ids give 3! = 6 orders, so every order is tested.
        assertEquals(6, orders.size)
        orders.forEachIndexed { index, order ->
            val project = projectApplying("catalog-$index", order)

            assertFalse(project.pluginManager.hasPlugin("org.jetbrains.dokka"), order.toString())
            assertFalse("dokkaGeneratePublicationHtml" in project.tasks.names, order.toString())
            assertEquals(setOf("maven"), project.publicationNames(), order.toString())
            listOf("sourcesJar", "javadocJar", "dokkaJavadocJar").forEach {
                assertFalse(it in project.tasks.names, "$it, $order")
            }
        }
    }
    //endregion

    //region release
    private fun Project.dependencyNames(task: String): Set<String> =
        tasks.getByName(task).let { it.taskDependencies.getDependencies(it) }.map { it.name }.toSet()

    @JUnitTest
    fun `release - no Gradle property makes an upload release, and a release waits for Central's validation`() {
        // The Maven publish plugin's own settings, with the values that would release every upload and not wait for
        // Central's validation. They go in the Gradle user home's file, where a machine's own properties would be.
        gradleUserHome.resolve("gradle.properties").writeText(
            //language=Properties
            "mavenCentralAutomaticPublishing=true\nmavenCentralDeploymentValidation=NONE\n",
        )
        val project = catalogModule()

        // The plugin's task that makes an upload a release; a task releases where it depends on this one.
        val release = "enableAutomaticMavenCentralPublishing"
        assertFalse(release in project.dependencyNames("publishMavenPublicationToMavenCentralRepository"))
        assertTrue(release in project.dependencyNames("publishAndReleaseToMavenCentral"))
        // Read by its name: the task's type, which declares the property, is internal to the Maven publish plugin.
        val validation = project.tasks.getByName(release).property("validateDeployment") as Provider<*>
        assertEquals(DeploymentValidation.VALIDATED, validation.get())
    }

    @JUnitTest
    fun `release - an upload has the two tasks and the version that the check of an upload reads`() {
        val project = catalogModule("1.0.0")

        val names = project.tasks.names
        assertTrue("prepareMavenCentralPublishing" in names, "$names")
        assertTrue("enableAutomaticMavenCentralPublishing" in names, "$names")
        assertEquals("1.0.0", project.tasks.getByName("prepareMavenCentralPublishing").inputs.properties["version"])
    }
    //endregion

    //region plugin kind
    @JUnitTest
    fun `plugin - applied before the kind plugin, the convention gives the plugin's publications`() {
        assertEquals(setOf("pluginMaven", "samplePluginMarkerMaven"), pluginModule(conventionFirst = true).publicationNames())
    }

    @JUnitTest
    fun `plugin - applied after the kind plugin, the convention gives the same publications`() {
        assertEquals(setOf("pluginMaven", "samplePluginMarkerMaven"), pluginModule(conventionFirst = false).publicationNames())
    }

    @JUnitTest
    fun `plugin - pluginMaven has the coordinates and the POM`() {
        val project = pluginModule(conventionFirst = false)

        assertCoordinates(project.publication("pluginMaven"))
        project.assertOrganizationPom("pluginMaven")
    }

    @JUnitTest
    fun `plugin - the marker publication keeps the plugin id as its group`() {
        val marker = pluginModule(conventionFirst = true).publication("samplePluginMarkerMaven")

        assertEquals("io.github.spartanlaboratories.sample", marker.groupId)
    }

    @JUnitTest
    fun `plugin - the javadoc and sources jars exist, with the convention applied before or after the kind plugin`() {
        listOf(true, false).forEach { conventionFirst ->
            val project = pluginModule(conventionFirst)

            assertTrue("dokkaJavadocJar" in project.tasks.names, "conventionFirst = $conventionFirst")
            assertTrue("sourcesJar" in project.tasks.names, "conventionFirst = $conventionFirst")
        }
    }
    //endregion

    //region Dokka
    private fun gradlePluginModuleInKotlin(): Project =
        project().applying("java-gradle-plugin", "org.jetbrains.kotlin.jvm", "buildframework.publication")

    @JUnitTest
    fun `dokka - a Gradle plugin module in Kotlin has the publication task and Maven Central's`() {
        val project = gradlePluginModuleInKotlin()

        assertTrue("dokkaGeneratePublicationHtml" in project.tasks.names)
        assertTrue("publishToMavenCentral" in project.tasks.names)
    }

    @JUnitTest
    fun `dokka - a warning fails every publication`() {
        val publications = gradlePluginModuleInKotlin().dokka().dokkaPublications

        assertTrue(publications.isNotEmpty())
        publications.forEach { assertTrue(it.failOnWarning.get(), it.name) }
    }

    @JUnitTest
    fun `dokka - the theme comes from the root project directory and the footer is the build's constant`() {
        val html = gradlePluginModuleInKotlin().dokka().pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).single()

        assertEquals(setOf(projectDir.resolve("docs/dokka/styles/dokka-styles.css")), html.customStyleSheets.files)
        assertEquals(setOf(projectDir.resolve("docs/brand/spartan-laboratories-logo.png")), html.customAssets.files)
        assertEquals("&copy; 2026 Spartan Laboratories", html.footerMessage.get())
    }

    @JUnitTest
    fun `dokka - undocumented declarations are reported in the main source set`() {
        assertTrue(gradlePluginModuleInKotlin().dokka().dokkaSourceSets.getByName("main").reportUndocumented.get())
    }

    @JUnitTest
    fun `dokka - undocumented declarations are reported in every source set`() {
        val sourceSets = gradlePluginModuleInKotlin().dokka().dokkaSourceSets

        assertTrue(sourceSets.names.containsAll(listOf("main", "test")), sourceSets.names.toString())
        sourceSets.forEach { assertTrue(it.reportUndocumented.get(), it.name) }
    }

    @JUnitTest
    fun `dokka - every source set has one source link from the module's src directory to its folder on GitHub`() {
        val sourceSets = gradlePluginModuleInKotlin().dokka().dokkaSourceSets

        assertTrue(sourceSets.names.containsAll(listOf("main", "test", "javaMain", "javaTest")), sourceSets.names.toString())
        sourceSets.forEach { sourceSet ->
            val link = sourceSet.sourceLinks.single()
            assertEquals(projectDir.resolve("src"), link.localDirectory.get().asFile, sourceSet.name)
            assertEquals(
                "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/module/src",
                link.remoteUrl.get().toString(),
                sourceSet.name,
            )
        }
    }

    @JUnitTest
    fun `dokka - each source set's language and API version follow the compiler options`() {
        val project = gradlePluginModuleInKotlin()

        project.extensions.getByType(KotlinJvmProjectExtension::class.java).compilerOptions.apply {
            languageVersion.set(KotlinVersion.KOTLIN_2_1)
            apiVersion.set(KotlinVersion.KOTLIN_2_0)
        }

        val sourceSets = project.dokka().dokkaSourceSets
        assertTrue(sourceSets.isNotEmpty())
        sourceSets.forEach {
            assertEquals("2.1", it.languageVersion.get(), it.name)
            assertEquals("2.0", it.apiVersion.get(), it.name)
        }
    }

    // A Gradle plugin module in Kotlin, named `module`, in the subdirectory `module` of the root project.
    private fun gradlePluginSubprojectInKotlin(): Project {
        val root = conventionProject(projectDir, gradleUserHome, name = "root")
        val subproject = ProjectBuilder.builder().withName("module").withParent(root).withProjectDir(projectDir.resolve("module"))
            .build()
        subproject.group = "io.github.spartanlaboratories"
        subproject.version = "1.0.0-SNAPSHOT"
        return subproject.applying("java-gradle-plugin", "org.jetbrains.kotlin.jvm", "buildframework.publication")
    }

    @JUnitTest
    fun `dokka - in a subproject the theme comes from the root project directory, not the module's`() {
        val html = gradlePluginSubprojectInKotlin().dokka().pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).single()
        assertEquals(setOf(projectDir.resolve("docs/dokka/styles/dokka-styles.css")), html.customStyleSheets.files)
        assertEquals(setOf(projectDir.resolve("docs/brand/spartan-laboratories-logo.png")), html.customAssets.files)
    }

    @JUnitTest
    fun `dokka - in a subproject the source link is the module's src directory and its folder on GitHub`() {
        val sourceSets = gradlePluginSubprojectInKotlin().dokka().dokkaSourceSets

        assertTrue(sourceSets.isNotEmpty())
        sourceSets.forEach { sourceSet ->
            val link = sourceSet.sourceLinks.single()
            assertEquals(projectDir.resolve("module/src"), link.localDirectory.get().asFile, sourceSet.name)
            assertEquals(
                "https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/module/src",
                link.remoteUrl.get().toString(),
                sourceSet.name,
            )
        }
    }

    @JUnitTest
    fun `dokka - a Gradle plugin module in Kotlin has Dokka and its theme, in any order`() {
        val orders = permutations(listOf("java-gradle-plugin", "org.jetbrains.kotlin.jvm", "buildframework.publication"))

        // Three ids give 3! = 6 orders, so every order is tested.
        assertEquals(6, orders.size)
        orders.forEachIndexed { index, order ->
            val directory = "plugin-$index"
            val project = projectApplying(directory, order)

            assertTrue(project.pluginManager.hasPlugin("org.jetbrains.dokka"), order.toString())
            assertTrue("dokkaGeneratePublicationHtml" in project.tasks.names, order.toString())
            val html = project.dokka().pluginsConfiguration.withType(DokkaHtmlPluginParameters::class.java).single()
            assertEquals(
                setOf(projectDir.resolve("$directory/docs/dokka/styles/dokka-styles.css")),
                html.customStyleSheets.files,
                order.toString(),
            )
        }
    }

    @JUnitTest
    fun `dokka - a Gradle plugin module without the Kotlin JVM plugin has no Dokka`() {
        val project = project().applying("java-gradle-plugin", "buildframework.publication")

        assertFalse(project.pluginManager.hasPlugin("org.jetbrains.dokka"))
        assertFalse("dokkaGeneratePublicationHtml" in project.tasks.names)
    }

    @JUnitTest
    fun `a Kotlin module with neither kind plugin has neither Dokka nor a publication`() {
        val project = project().applying("org.jetbrains.kotlin.jvm", "buildframework.publication")

        assertFalse(project.pluginManager.hasPlugin("org.jetbrains.dokka"))
        assertFalse("dokkaGeneratePublicationHtml" in project.tasks.names)
        assertEquals(emptySet(), project.publicationNames())
    }
    //endregion

    //region signing rule wiring
    private val signingRuleReason = "a publication goes to another repository than the test repository"

    // Each kind's module, by the names of its Sign tasks, one for each of its publications.
    private fun modulesBySignTasks(): Map<Set<String>, Project> = mapOf(
        setOf("signMavenPublication") to catalogModule(),
        setOf("signPluginMavenPublication", "signSamplePluginMarkerMavenPublication") to pluginModule(conventionFirst = false),
    )

    @JUnitTest
    fun `signing - every Sign task of a published module carries the test repository's condition`() {
        modulesBySignTasks().forEach { (names, project) ->
            val signTasks = project.tasks.withType(Sign::class.java).toList()

            assertEquals(names, signTasks.map { it.name }.toSet())
            signTasks.forEach { assertTrue(signingRuleReason in it.onlyIfConditions(), "${it.name}: ${it.onlyIfConditions()}") }
        }
    }

    @JUnitTest
    fun `signing - with no task graph the condition is satisfied, so signing stays as the plugin set it`() {
        modulesBySignTasks().forEach { (names, project) ->
            val signTasks = project.tasks.withType(Sign::class.java).toList()

            assertEquals(names, signTasks.map { it.name }.toSet())
            signTasks.forEach { assertEquals(true, it.onlyIfConditions()[signingRuleReason], it.name) }
        }
    }
    //endregion
}
