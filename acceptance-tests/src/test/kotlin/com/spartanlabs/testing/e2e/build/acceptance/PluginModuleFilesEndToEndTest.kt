package com.spartanlabs.testing.e2e.build.acceptance

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.acceptance.AcceptanceRepositories
import com.spartanlabs.testing.support.acceptance.FrameworkFilesFixture
import com.spartanlabs.testing.support.build.JarClasses
import com.spartanlabs.testing.support.build.ModuleMetadata
import com.spartanlabs.testing.support.build.PomFile
import com.spartanlabs.testing.support.build.catalogVersion
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Files
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test as JUnitTest
//endregion

/**
 * End-to-end tests - the files each of the three plugin modules publishes to its test repository, read as a library's
 * build would get them: exactly the jar, the sources jar, the javadoc jar, the POM and the module metadata, each with its
 * four checksum files and none with a signature, and the artifact's own metadata listing the version; a jar that holds
 * the plugin's class and descriptor, whose classes are Java 17 and carry Kotlin metadata 2.4.0; module metadata that
 * declares Java 17, the module's dependencies on its API and runtime variants and a sources variant; a sources jar with
 * the plugin's own file and a javadoc jar that is a readable zip; and a POM with the module's coordinates, its
 * dependencies and the entries Maven Central asks for, held to the facts the publication checks hold a library to.
 *
 * The javadoc jars of `build-base` and `build-publishing` hold Dokka's own pages, scripts and style sheets and the
 * module's package list, so they are Dokka's output. `build-jvm-library` has no public API, and its javadoc jar holds
 * its manifest alone: nothing in it shows which tool made it. What shows Dokka there is the publication convention that
 * is the same for the three plugin modules and whose output the other two jars are.
 */
class PluginModuleFilesEndToEndTest {

    private class PluginModule(val artifact: String, val pluginId: String, val pluginClass: String, val hasPages: Boolean) {
        val files = FrameworkFilesFixture(AcceptanceRepositories.testRepository(artifact), GROUP, artifact)
        val pom: PomFile get() = PomFile.parse(files.file("pom")).getOrThrow()
    }

    private val version = AcceptanceRepositories.version

    private val modules = listOf(
        PluginModule("build-base", "io.github.spartanlaboratories.build.base", "com/spartanlabs/build/BuildBasePlugin", true),
        PluginModule(
            "build-jvm-library",
            "io.github.spartanlaboratories.build.jvm-library",
            "com/spartanlabs/build/jvm/BuildJvmLibraryPlugin",
            // The JVM library plugin has no public API, so its API reference has no page.
            false,
        ),
        PluginModule(
            "build-publishing",
            "io.github.spartanlaboratories.build.publishing",
            "com/spartanlabs/build/publishing/BuildPublishingPlugin",
            true,
        ),
    )

    //region the files
    @JUnitTest
    fun `each version directory holds exactly the five files, each with its checksums, and no signature`() {
        modules.forEach { module ->
            val artifact = module.artifact
            val published = listOf("$artifact-$version.jar", "$artifact-$version-sources.jar", "$artifact-$version-javadoc.jar")
                .plus(listOf("$artifact-$version.pom", "$artifact-$version.module"))
            // A snapshot's version directory also holds the metadata that names its timestamped files.
            val expected = (published + listOfNotNull("maven-metadata.xml".takeIf { module.files.isSnapshot })).sorted()
            val names = module.files.names()

            assertEquals(expected, module.files.namesWithoutChecksums(), artifact)
            expected.forEach { name ->
                CHECKSUMS.forEach { checksum -> assertTrue("$name.$checksum" in names, "$artifact: $name.$checksum in $names") }
            }
            assertFalse(names.any { it.endsWith(".asc") }, "$artifact: $names")
        }
    }

    @JUnitTest
    fun `each artifact's own metadata lists the build's version`() {
        modules.forEach { module ->
            val metadata = module.files.artifactDirectory.resolve("maven-metadata.xml")

            assertTrue("<version>$version</version>" in Files.readString(metadata), "${module.artifact}: $metadata")
        }
    }
    //endregion

    //region the jar and the module metadata
    @JUnitTest
    fun `each jar holds the plugin's class and its descriptor`() {
        modules.forEach { module ->
            val entries = JarClasses.entries(module.files.file("jar")).getOrThrow()

            assertTrue("${module.pluginClass}.class" in entries, "${module.artifact}: $entries")
            assertTrue("META-INF/gradle-plugins/${module.pluginId}.properties" in entries, "${module.artifact}: $entries")
        }
    }

    @JUnitTest
    fun `every class of each jar is Java 17`() {
        modules.forEach { module ->
            val majors = JarClasses.majors(module.files.file("jar")).getOrThrow()

            assertTrue(majors.isNotEmpty(), module.artifact)
            assertEquals(setOf(JAVA_17_MAJOR), majors.values.toSet(), "${module.artifact}: $majors")
        }
    }

    @JUnitTest
    fun `every class of each jar that carries Kotlin metadata carries version 2_4_0`() {
        modules.forEach { module ->
            val versions = JarClasses.kotlinMetadataVersions(module.files.file("jar")).getOrThrow()

            assertTrue(versions.isNotEmpty(), module.artifact)
            assertEquals(setOf(listOf(2, 4, 0)), versions.values.toSet(), "${module.artifact}: $versions")
        }
    }

    @JUnitTest
    fun `each module metadata declares the module's dependencies on its API and runtime variants`() {
        val detekt = "dev.detekt:dev.detekt.gradle.plugin:${catalogVersion("detekt")}"
        val kotlin = "org.jetbrains.kotlin.jvm:org.jetbrains.kotlin.jvm.gradle.plugin:${catalogVersion("kotlin")}"
        val validator = "org.jetbrains.kotlinx.binary-compatibility-validator:" +
            "org.jetbrains.kotlinx.binary-compatibility-validator.gradle.plugin:${catalogVersion("binary-compatibility-validator")}"
        val dokka = "org.jetbrains.dokka:org.jetbrains.dokka.gradle.plugin:${catalogVersion("dokka")}"
        val publish =
            "com.vanniktech.maven.publish:com.vanniktech.maven.publish.gradle.plugin:${catalogVersion("vanniktech-maven-publish")}"
        val base = "$GROUP:build-base:$version"

        assertEquals(mapOf(API to emptySet(), RUNTIME to setOf(detekt)), variantDependencies("build-base"), "build-base")
        assertEquals(
            mapOf(API to setOf(base), RUNTIME to setOf(base, dokka, publish)),
            variantDependencies("build-publishing"),
            "build-publishing",
        )
        // Whether the API variant carries build-base here is the subject of an open issue, as the POM's scope is, so the
        // API variant is held to nothing beside it.
        val jvmLibrary = variantDependencies("build-jvm-library")
        assertEquals(setOf(base, kotlin, validator), jvmLibrary.getValue(RUNTIME), "build-jvm-library")
        assertEquals(emptySet(), jvmLibrary.getValue(API) - base, "build-jvm-library")
    }

    @JUnitTest
    fun `each module metadata has a sources variant with the sources jar`() {
        modules.forEach { module ->
            val metadata = ModuleMetadata.parse(module.files.file("module")).getOrThrow()
            val sources = metadata.variant("sourcesElements").getOrThrow()

            assertEquals("sources", sources.attributes["org.gradle.docstype"], module.artifact)
            assertEquals(listOf("${module.artifact}-$version-sources.jar"), sources.files, module.artifact)
        }
    }

    // Each of the API and runtime variants mapped to its dependencies, as group:module:version.
    private fun variantDependencies(artifact: String): Map<String, Set<String>> {
        val module = modules.single { it.artifact == artifact }
        val metadata = ModuleMetadata.parse(module.files.file("module")).getOrThrow()
        return listOf(API, RUNTIME).associateWith { name ->
            metadata.variant(name).getOrThrow().dependencies.map { "${it.group}:${it.module}:${it.requires}" }.toSet()
        }
    }

    @JUnitTest
    fun `each module metadata declares Java 17 on its API and runtime variants`() {
        modules.forEach { module ->
            val metadata = ModuleMetadata.parse(module.files.file("module")).getOrThrow()

            listOf("apiElements", "runtimeElements").forEach { variant ->
                assertEquals(JAVA_17, metadata.jvmVersion(variant).getOrThrow(), "${module.artifact}: $variant")
            }
        }
    }
    //endregion

    //region the sources and javadoc jars
    @JUnitTest
    fun `each sources jar holds the plugin's own Kotlin file`() {
        modules.forEach { module ->
            val entries = JarClasses.entries(module.files.file("jar", "sources")).getOrThrow()

            assertTrue("${module.pluginClass}.kt" in entries, "${module.artifact}: $entries")
        }
    }

    @JUnitTest
    fun `each javadoc jar is a readable zip, with Dokka's pages where the module has public API`() {
        modules.forEach { module ->
            val entries = JarClasses.entries(module.files.file("jar", "javadoc")).getOrThrow()

            if (module.hasPages) {
                listOf(
                    "index.html", "navigation.html", "${module.artifact}/package-list", "scripts/navigation-loader.js",
                    "styles/dokka-styles.css",
                ).forEach { entry -> assertTrue(entry in entries, "${module.artifact}: $entry in $entries") }
            }
        }
    }
    //endregion

    //region the POM
    @JUnitTest
    fun `each POM carries the module's coordinates`() {
        modules.forEach { module ->
            val pom = module.pom

            assertEquals(GROUP, pom.text("groupId"), module.artifact)
            assertEquals(module.artifact, pom.text("artifactId"), module.artifact)
            assertEquals(version, pom.text("version"), module.artifact)
        }
    }

    @JUnitTest
    fun `each POM carries the module's dependencies`() {
        val coordinates = modules.associate { module ->
            module.artifact to module.pom.dependencies().map { listOf(it.groupId, it.artifactId, it.version, it.scope) }
        }

        assertEquals(
            listOf(listOf("dev.detekt", "dev.detekt.gradle.plugin", catalogVersion("detekt"), "runtime")),
            coordinates.getValue("build-base"),
            "build-base",
        )
        // The scope of build-base here is the subject of an open issue that moves it from runtime to compile, so the
        // dependency is held to its group, artifact and version alone.
        assertEquals(
            listOf(
                listOf(GROUP, "build-base", version),
                listOf("org.jetbrains.kotlin.jvm", "org.jetbrains.kotlin.jvm.gradle.plugin", catalogVersion("kotlin"), "runtime"),
                listOf(
                    "org.jetbrains.kotlinx.binary-compatibility-validator",
                    "org.jetbrains.kotlinx.binary-compatibility-validator.gradle.plugin",
                    catalogVersion("binary-compatibility-validator"),
                    "runtime",
                ),
            ),
            coordinates.getValue("build-jvm-library").map { if (it[1] == "build-base") it.take(3) else it },
            "build-jvm-library",
        )
        assertEquals(
            listOf(
                listOf(GROUP, "build-base", version, "compile"),
                listOf("org.jetbrains.dokka", "org.jetbrains.dokka.gradle.plugin", catalogVersion("dokka"), "runtime"),
                listOf(
                    "com.vanniktech.maven.publish",
                    "com.vanniktech.maven.publish.gradle.plugin",
                    catalogVersion("vanniktech-maven-publish"),
                    "runtime",
                ),
            ),
            coordinates.getValue("build-publishing"),
            "build-publishing",
        )
    }

    @JUnitTest
    fun `no POM names a logging library, and only the framework's own dependency may be a snapshot`() {
        modules.forEach { module ->
            module.pom.dependencies().forEach { dependency ->
                val name = "${dependency.groupId}:${dependency.artifactId}"

                assertFalse(LOGGING_LIBRARIES.any { it in name }, "${module.artifact}: $dependency")
                if (dependency.groupId == GROUP) {
                    assertEquals(version, dependency.version, "${module.artifact}: $dependency")
                } else {
                    assertFalse(dependency.version.orEmpty().endsWith("-SNAPSHOT"), "${module.artifact}: $dependency")
                }
            }
        }
    }

    @JUnitTest
    fun `each POM carries the entries Maven Central asks for, none of them blank`() {
        modules.forEach { module ->
            val pom = module.pom

            FrameworkFilesFixture.POM_ENTRIES.forEach { entry ->
                assertFalse(pom.text(entry).isNullOrBlank(), "${module.artifact}: $entry")
            }
        }
    }
    //endregion

    private companion object {
        const val GROUP = AcceptanceRepositories.GROUP
        const val JAVA_17 = 17
        const val JAVA_17_MAJOR = 61
        const val API = "apiElements"
        const val RUNTIME = "runtimeElements"
        val CHECKSUMS = listOf("md5", "sha1", "sha256", "sha512")
        val LOGGING_LIBRARIES = listOf("slf4j", "logback", "log4j", "kotlin-logging", "commons-logging")
    }
}
