package com.spartanlabs.testing.component.buildlogic

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.buildlogic.applying
import com.spartanlabs.testing.support.buildlogic.conventionProject
import com.spartanlabs.testing.support.buildlogic.onlyIfConditions
//endregion

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.Task
import org.gradle.api.UnknownDomainObjectException
import org.gradle.api.artifacts.repositories.MavenArtifactRepository
import org.gradle.api.publish.PublishingExtension
import org.gradle.api.publish.maven.MavenPublication
import org.gradle.plugins.signing.Sign
import org.gradle.plugins.signing.SigningExtension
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
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - `buildframework.test-repository` applied by id to an in-memory project that publishes with Gradle's
 * own `maven-publish` and `signing`, so that no publishing plugin's choices take part: the `test` repository in the
 * module's `build/test-repo`; its deletion before every publish task to it and before no other; the signing rule's
 * condition on every `Sign` task, whether the task is registered before the convention or after it, which holds while
 * no task graph has decided otherwise; and the convention's failure in a module without the `publishing` extension.
 */
class TestRepositoryConventionComponentTest {

    @TempDir lateinit var projectDir: File

    @TempDir lateinit var gradleUserHome: File

    private val signingRuleReason = "a publication goes to another repository than the test repository"

    private fun project(): Project = conventionProject(projectDir, gradleUserHome)

    // A module with one publication, `sample`, and a second repository, `elsewhere`, beside the convention's.
    private fun publishedModule(): Project = project().applying("maven-publish", "signing").also { project ->
        project.publishing().repositories.maven {
            name = "elsewhere"
            url = projectDir.resolve("elsewhere").toURI()
        }
        project.publishing().publications.create("sample", MavenPublication::class.java)
    }.applying("buildframework.test-repository")

    private fun Project.publishing(): PublishingExtension = extensions.getByType(PublishingExtension::class.java)

    // Adds a publication and registers its Sign task, sign<Publication>Publication.
    private fun Project.signPublication(name: String) {
        extensions.getByType(SigningExtension::class.java).sign(publishing().publications.create(name, MavenPublication::class.java))
    }

    private fun Task.dependencyNames(): Set<String> = taskDependencies.getDependencies(this).map { it.name }.toSet()

    // The Sign tasks of a module that signs one publication before the convention is applied and one after it.
    private fun signTasks(): List<Sign> {
        val project = project().applying("maven-publish", "signing")
        project.signPublication("before")
        project.applying("buildframework.test-repository")
        project.signPublication("after")
        return project.tasks.withType(Sign::class.java).toList()
            .also { tasks -> assertEquals(setOf("signBeforePublication", "signAfterPublication"), tasks.map { it.name }.toSet()) }
    }

    //region the repository
    @JUnitTest
    fun `the test repository is a file repository in the module's build directory`() {
        val repository = publishedModule().publishing().repositories.getByName("test") as MavenArtifactRepository

        assertEquals("file", repository.url.scheme)
        // Gradle resolves the symbolic links in a project's directory, and the temporary directory's path can go
        // through one, as on macOS. The canonical form makes the two paths comparable.
        assertEquals(projectDir.resolve("build/test-repo").canonicalFile, File(repository.url).canonicalFile)
    }

    @JUnitTest
    fun `the test repository is emptied before every publish task to it and before no other`() {
        val publishTasks = publishedModule().tasks.filter { it.name.startsWith("publish") }

        assertEquals(
            setOf(
                "publish",
                "publishToMavenLocal",
                "publishSamplePublicationToMavenLocal",
                "publishAllPublicationsToTestRepository",
                "publishSamplePublicationToTestRepository",
                "publishAllPublicationsToElsewhereRepository",
                "publishSamplePublicationToElsewhereRepository",
            ),
            publishTasks.map { it.name }.toSet(),
        )
        assertEquals(
            setOf("publishAllPublicationsToTestRepository", "publishSamplePublicationToTestRepository"),
            publishTasks.filter { "deleteTestRepository" in it.dependencyNames() }.map { it.name }.toSet(),
        )
    }
    //endregion

    //region the signing rule
    @JUnitTest
    fun `every Sign task carries the rule's condition, also one registered after the convention`() {
        signTasks().forEach { assertTrue(signingRuleReason in it.onlyIfConditions(), "${it.name}: ${it.onlyIfConditions()}") }
    }

    @JUnitTest
    fun `with no task graph the condition is satisfied, so signing stays as the module set it`() {
        signTasks().forEach { assertEquals(true, it.onlyIfConditions()[signingRuleReason], it.name) }
    }
    //endregion

    @JUnitTest
    fun `a module without the publishing extension fails, naming the extension`() {
        val failure = assertFailsWith<Exception> { project().applying("buildframework.test-repository") }

        // Gradle wraps the exception of a script plugin in its own, so the failure is looked for along the causes.
        val causes = generateSequence<Throwable>(failure) { it.cause }.toList()
        val unknown = causes.filterIsInstance<UnknownDomainObjectException>().firstOrNull()
        assertTrue(
            unknown != null && "PublishingExtension" in unknown.message.orEmpty(),
            causes.map { "${it.javaClass.name}: ${it.message}" }.toString(),
        )
    }
}
