//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets
//endregion

// The framework's version catalog: gradle/libs.versions.toml, the versions the conventions use, published as a Gradle
// version catalog with the framework's three plugins added at the build's version. The module has no main source. The
// framework's latest release checks and publishes it: the JVM library plugin is there for the module's tests alone,
// which read the catalog, the POM and the module metadata this build generates, and the publishing plugin publishes the
// catalog's file, with no jar and no API reference.

plugins {
    `version-catalog`
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
    id("buildframework.test-repository")
}

spartanBuild {
    // The harness's variants are Java 17.
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    // The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, so the
    // tests compile at API version 2.4, where every standard-library call exists in both.
    kotlinApiVersion = "2.4"
    repository { url = RepositoryBuild.REPOSITORY_URL }
    pom {
        description = "The version catalog of the Spartan Laboratories build framework: the versions its conventions " +
            "use and its three plugins, under aliases a library names."
        inceptionYear = RepositoryBuild.INCEPTION_YEAR
    }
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
//endregion

//region tests
declareTestSets(TestSet.GATING)

dependencies {
    // gradle.properties turns the Kotlin plugin's own standard-library dependency off, so the module declares it.
    implementation(kotlin("stdlib"))
    testImplementation(project(":test-harness"))
}

// The release adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests log
// through, and beside logback slf4j would find two.
configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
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
