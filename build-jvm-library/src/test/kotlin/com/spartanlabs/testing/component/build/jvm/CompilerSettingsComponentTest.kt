package com.spartanlabs.testing.component.build.jvm

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.build.inMemoryProject
import com.spartanlabs.testing.support.jvm.PluginIds
import com.spartanlabs.testing.support.jvm.spartanBuild
//endregion

//region 2. Intended Function
import org.gradle.api.InvalidUserDataException
import org.gradle.api.JavaVersion
import org.gradle.api.Project
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.compile.JavaCompile
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * Component tests - what the Kotlin and the Java compiler of an in-memory library are told, for its main and its test
 * source: the defaults, the settings a script makes after the plugin is applied, what a script sets in Kotlin's own
 * block or on the compile tasks, after the plugin is applied or before, or on the `java` extension, and the failure of
 * a setting that is not valid.
 */
class CompilerSettingsComponentTest {

    @TempDir lateinit var directory: File

    private val Project.kotlin: KotlinJvmProjectExtension
        get() = extensions.getByType(KotlinJvmProjectExtension::class.java)

    private fun Project.kotlinOptions(): List<KotlinJvmCompilerOptions> =
        listOf("compileKotlin", "compileTestKotlin")
            .map { tasks.named(it, KotlinJvmCompile::class.java).get().compilerOptions }

    private fun Project.javaReleases(): List<Int> =
        listOf("compileJava", "compileTestJava")
            .map { tasks.named(it, JavaCompile::class.java).get().options.release.get() }

    // An API version of null is one left to the compiler, which takes the language version.
    private fun Project.assertCompilers(language: KotlinVersion, api: KotlinVersion?, target: JvmTarget) {
        kotlinOptions().forEach { options ->
            assertEquals(language, options.languageVersion.get())
            assertEquals(api, options.apiVersion.orNull)
            assertEquals(target, options.jvmTarget.get())
            assertTrue("-Xjdk-release=${target.target}" in options.freeCompilerArgs.get())
        }
        assertEquals(List(2) { target.target.toInt() }, javaReleases())
    }

    // Gradle and the Kotlin plugin wrap the failure, each in a message of its own.
    private fun assertNamesSetting(setting: String, read: Provider<*>) {
        val failure = assertFailsWith<Exception> { read.get() }
        val cause = generateSequence<Throwable>(failure) { it.cause }.firstOrNull { it is InvalidUserDataException }
        assertTrue(assertNotNull(cause, "$failure").message.orEmpty().startsWith("spartanBuild.$setting is not "))
    }

    //region the defaults and the settings
    @JUnitTest
    fun `a library that sets nothing compiles Kotlin 2_5 for Java 11 in explicit API mode`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, null, JvmTarget.JVM_11)
        assertEquals(ExplicitApiMode.Strict, project.kotlin.explicitApi)
    }

    @JUnitTest
    fun `settings made after the plugin is applied reach both compilers`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        with(project.spartanBuild) {
            javaFloor.set(17)
            kotlinLanguageVersion.set("2.4")
            kotlinApiVersion.set("2.3")
        }

        project.assertCompilers(KotlinVersion.KOTLIN_2_4, KotlinVersion.KOTLIN_2_3, JvmTarget.JVM_17)
    }

    @JUnitTest
    fun `the Kotlin floor gives both source sets their language version, and leaves the API version to the compiler`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.spartanBuild.kotlinFloor.set("2.3.0")

        project.assertCompilers(KotlinVersion.KOTLIN_2_3, null, JvmTarget.JVM_11)
    }

    @JUnitTest
    fun `a language version of the settings or of Kotlin's own block wins over the Kotlin floor`() {
        val settings = listOf<(Project) -> Unit>(
            { it.spartanBuild.kotlinLanguageVersion.set("2.4") },
            { it.kotlin.compilerOptions.languageVersion.set(KotlinVersion.KOTLIN_2_4) },
        )

        settings.forEachIndexed { index, set ->
            val project = inMemoryProject(directory.resolve("$index"), PluginIds.JVM_LIBRARY)
            project.spartanBuild.kotlinFloor.set("2.3.0")

            set(project)

            project.assertCompilers(KotlinVersion.KOTLIN_2_4, null, JvmTarget.JVM_11)
        }
    }

    @JUnitTest
    fun `the newest release the Kotlin plugin knows reaches both compilers as the floor`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)
        val newest = JvmTarget.entries.last()

        project.spartanBuild.javaFloor.set(newest.target.toInt())

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, null, newest)
    }
    //endregion

    //region Kotlin's own block
    private fun KotlinJvmProjectExtension.setOwnValues() {
        explicitApi = ExplicitApiMode.Disabled
        with(compilerOptions) {
            languageVersion.set(KotlinVersion.KOTLIN_2_4)
            apiVersion.set(KotlinVersion.KOTLIN_2_3)
            jvmTarget.set(JvmTarget.JVM_17)
        }
    }

    @JUnitTest
    fun `what a script sets in Kotlin's own block wins, after the plugin is applied or before`() {
        val after = inMemoryProject(directory.resolve("after"), PluginIds.JVM_LIBRARY)
        after.kotlin.setOwnValues()
        val before = inMemoryProject(directory.resolve("before"), PluginIds.KOTLIN_JVM)
        before.kotlin.setOwnValues()
        before.pluginManager.apply(PluginIds.JVM_LIBRARY)

        listOf(after, before).forEach { project ->
            project.assertCompilers(KotlinVersion.KOTLIN_2_4, KotlinVersion.KOTLIN_2_3, JvmTarget.JVM_17)
            assertEquals(ExplicitApiMode.Disabled, project.kotlin.explicitApi)
        }
    }

    @JUnitTest
    fun `jvmTarget set on Kotlin's target alone moves both compilers`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.kotlin.target.compilerOptions.jvmTarget.set(JvmTarget.JVM_17)

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, null, JvmTarget.JVM_17)
    }

    @JUnitTest
    fun `jvmTarget set on Kotlin's target before the plugin is applied moves both compilers`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM)
        project.kotlin.target.compilerOptions.jvmTarget.set(JvmTarget.JVM_17)

        project.pluginManager.apply(PluginIds.JVM_LIBRARY)

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, null, JvmTarget.JVM_17)
    }

    @JUnitTest
    fun `jvmTarget of Java 8 in Kotlin's own block gives the Java releases 8`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        // Kotlin writes this one release with a dot: "1.8".
        project.kotlin.compilerOptions.jvmTarget.set(JvmTarget.JVM_1_8)

        assertEquals(listOf(8, 8), project.javaReleases())
    }

    @JUnitTest
    fun `a language version set alone leaves the API version to the compiler, also in Kotlin's own block`() {
        val settings = listOf<(Project) -> Unit>(
            { it.spartanBuild.kotlinLanguageVersion.set("2.4") },
            { it.kotlin.compilerOptions.languageVersion.set(KotlinVersion.KOTLIN_2_4) },
            { it.kotlin.target.compilerOptions.languageVersion.set(KotlinVersion.KOTLIN_2_4) },
        )

        settings.forEachIndexed { index, set ->
            val project = inMemoryProject(directory.resolve("$index"), PluginIds.JVM_LIBRARY)

            set(project)

            project.assertCompilers(KotlinVersion.KOTLIN_2_4, null, JvmTarget.JVM_11)
        }
    }

    @JUnitTest
    fun `an API version that is set stays, also beside a language version of Kotlin's own block`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        with(project.spartanBuild) {
            kotlinLanguageVersion.set("2.4")
            kotlinApiVersion.set("2.4")
        }
        project.kotlin.compilerOptions.languageVersion.set(KotlinVersion.KOTLIN_2_5)

        project.assertCompilers(KotlinVersion.KOTLIN_2_5, KotlinVersion.KOTLIN_2_4, JvmTarget.JVM_11)
    }

    @JUnitTest
    fun `compiler arguments a script adds, or sets in Kotlin's own block, are kept beside the limit on the Java API`() {
        val argument = "-Xcontext-sensitive-resolution"
        val changes = listOf<(Project) -> Unit>(
            { it.kotlin.compilerOptions.freeCompilerArgs.add(argument) },
            { it.kotlin.compilerOptions.freeCompilerArgs.set(listOf(argument)) },
            { it.kotlinOptions().forEach { task -> task.freeCompilerArgs.add(argument) } },
        )

        changes.forEachIndexed { index, change ->
            val project = inMemoryProject(directory.resolve("$index"), PluginIds.JVM_LIBRARY)

            change(project)

            project.kotlinOptions().map { it.freeCompilerArgs.get() }.forEach { arguments ->
                listOf("-Xjdk-release=11", argument).forEach { assertTrue(it in arguments, "$arguments") }
            }
        }
    }
    //endregion

    //region Java's own block and single source sets
    @JUnitTest
    fun `Java's own compatibility settings leave the Java releases at the floor`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        with(project.extensions.getByType(JavaPluginExtension::class.java)) {
            sourceCompatibility = JavaVersion.VERSION_17
            targetCompatibility = JavaVersion.VERSION_17
        }

        assertEquals(listOf(11, 11), project.javaReleases())
    }

    @JUnitTest
    fun `a source set a script adds later compiles Kotlin and Java for the floor`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        val added = project.extensions.getByType(JavaPluginExtension::class.java).sourceSets.create("added")

        val options = project.tasks.named("compileAddedKotlin", KotlinJvmCompile::class.java).get().compilerOptions
        assertEquals(JvmTarget.JVM_11, options.jvmTarget.get())
        assertTrue("-Xjdk-release=11" in options.freeCompilerArgs.get())
        val task = project.tasks.named(added.compileJavaTaskName, JavaCompile::class.java).get()
        assertEquals(11, task.options.release.get())
    }

    private fun Project.releaseTestsFor17() {
        tasks.named("compileTestKotlin", KotlinJvmCompile::class.java)
            .configure { it.compilerOptions.jvmTarget.set(JvmTarget.JVM_17) }
        tasks.named("compileTestJava", JavaCompile::class.java).configure { it.options.release.set(17) }
    }

    private fun Project.assertTestsAloneFor17() {
        val options = kotlinOptions()
        assertEquals(listOf(JvmTarget.JVM_11, JvmTarget.JVM_17), options.map { it.jvmTarget.get() })
        val arguments = options.map { it.freeCompilerArgs.get() }
        assertEquals(listOf(true, false), arguments.map { "-Xjdk-release=11" in it }, "$arguments")
        assertEquals(listOf(false, true), arguments.map { "-Xjdk-release=17" in it }, "$arguments")
        assertEquals(listOf(11, 17), javaReleases())
    }

    @JUnitTest
    fun `a release set on both compile tasks of a source set holds for that source set alone`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.releaseTestsFor17()

        project.assertTestsAloneFor17()
    }

    @JUnitTest
    fun `a release set on both compile tasks before the plugin is applied holds`() {
        val project = inMemoryProject(directory, PluginIds.KOTLIN_JVM)
        project.releaseTestsFor17()

        project.pluginManager.apply(PluginIds.JVM_LIBRARY)

        project.assertTestsAloneFor17()
    }
    //endregion

    //region values that are not valid
    @JUnitTest
    fun `a floor that is not valid fails both compilers, and the failure names the setting`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.spartanBuild.javaFloor.set(8)

        assertNamesSetting("javaFloor", project.kotlinOptions().first().jvmTarget)
        assertNamesSetting("javaFloor", project.kotlinOptions().first().freeCompilerArgs)
        assertNamesSetting(
            "javaFloor",
            project.tasks.named("compileJava", JavaCompile::class.java).get().options.release,
        )
    }

    @JUnitTest
    fun `a language version that is not valid fails under its own name, and the API version stays unset`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.spartanBuild.kotlinLanguageVersion.set("2.5.0")

        assertNamesSetting("kotlinLanguageVersion", project.kotlinOptions().first().languageVersion)
        assertNull(project.kotlinOptions().first().apiVersion.orNull)
    }

    @JUnitTest
    fun `an API version that is not valid fails, and the failure names the setting`() {
        val project = inMemoryProject(directory, PluginIds.JVM_LIBRARY)

        project.spartanBuild.kotlinApiVersion.set("2.5.0")

        assertNamesSetting("kotlinApiVersion", project.kotlinOptions().first().apiVersion)
    }
    //endregion
}
