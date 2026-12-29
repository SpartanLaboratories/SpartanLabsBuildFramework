//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// The framework's version catalog: gradle/libs.versions.toml, the versions the conventions use, published as a Gradle
// version catalog with the framework's three plugins added at the build's version. The module has no main source. The
// Kotlin plugin is applied for the module's tests alone, which read the catalog, the POM and the module metadata this
// build generates: the plugin adds no jar to the publication, and no API reference is rendered for the module.

plugins {
    `version-catalog`
    id("buildframework.kotlin-jvm")
    id("buildframework.test-sets")
    id("buildframework.publication")
    id("buildframework.test-repository")
}

//region the catalog and its publication
// The three plugins are not in gradle/libs.versions.toml: their version is the build's own, which the file cannot
// carry. Gradle lets an entry of the file replace one added here under the same alias, with only a warning in the log,
// so the module's tests fail the build when the file takes one of these aliases. Each version is given on its entry,
// never through a version alias, so the published [versions] table is the file's. project.version, because inside the
// builder version(...) is the builder's own function.
catalog {
    versionCatalog {
        // isolated.rootProject, here and below: Gradle's isolated projects let no module read the root project itself.
        from(files(isolated.rootProject.projectDirectory.file("gradle/libs.versions.toml")))
        plugin("build-base", "io.github.spartanlaboratories.build.base").version(project.version.toString())
        plugin("build-jvm-library", "io.github.spartanlaboratories.build.jvm-library").version(project.version.toString())
        plugin("build-publishing", "io.github.spartanlaboratories.build.publishing").version(project.version.toString())
    }
}

mavenPublishing {
    pom {
        name = "build-catalog"
        description = "The version catalog of the Spartan Laboratories build framework: the versions its conventions " +
            "use and its three plugins, under aliases a library names."
    }
}
//endregion

//region tests
testSets { declare(TestSet.GATING) }

// The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, so the
// tests compile at API version 2.4, where every standard-library call exists in both.
kotlin { compilerOptions { apiVersion.set(KotlinVersion.KOTLIN_2_4) } }

dependencies { testImplementation(project(":test-harness")) }
//endregion

//region the files the gating tests read
// The gating tests compare the generated catalog with gradle/libs.versions.toml, its three plugins with
// gradle.properties and the plugin modules' scripts, the published POM and module metadata with what this script sets,
// and the folders of the test sets with the sets declared above. Those files, and the tasks that generate the catalog,
// the POM and the module metadata, are inputs of gatingTest and test, the two tasks that run them: a change to any
// reruns the tests, and the generated files exist when they run. A directory input ignores empty folders unless told
// otherwise.
val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath

listOf("gatingTest", "test").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir)
        inputs.files("../gradle/libs.versions.toml", "../gradle.properties", "build.gradle.kts")
            .withPropertyName("repositoryFiles").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files("../build-base/build.gradle.kts", "../build-jvm-library/build.gradle.kts", "../build-publishing/build.gradle.kts")
            .withPropertyName("pluginModuleScripts").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generateCatalogAsToml")).withPropertyName("generatedCatalog")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generatePomFileForMavenPublication")).withPropertyName("publishedPom")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generateMetadataFileForMavenPublication")).withPropertyName("publishedModuleMetadata")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/test/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion
