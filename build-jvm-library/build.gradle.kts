//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.GenerateBuildVersions
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets
import com.spartanlabs.buildlogic.marker
//endregion

// The JVM library plugin: Kotlin/JVM on the base plugin, explicit API mode and the binary-compatibility check.

plugins {
    `java-gradle-plugin`
    alias(spartan.plugins.build.jvm.library)
    alias(spartan.plugins.build.publishing)
    id("buildframework.plugin-module")
    id("buildframework.nested-build-tests")
    id("buildframework.test-repository")
}

spartanBuild {
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    kotlinFloor = RepositoryBuild.PLUGIN_MODULE_KOTLIN_FLOOR
    experimentalMarker = RepositoryBuild.EXPERIMENTAL_MARKER
    repository {
        url = RepositoryBuild.REPOSITORY_URL
        sourceRef = RepositoryBuild.SOURCE_BRANCH
    }
    pom {
        description = "The JVM library plugin of the Spartan Laboratories build framework: Kotlin/JVM on the base " +
            "plugin, with explicit API mode and the binary-compatibility check."
        inceptionYear = RepositoryBuild.INCEPTION_YEAR
    }
    apiDocs { footer = RepositoryBuild.DOKKA_FOOTER }
}

//region the plugin and its publication
gradlePlugin {
    plugins.register("buildJvmLibrary") {
        id = "io.github.spartanlaboratories.build.jvm-library"
        implementationClass = "com.spartanlabs.build.jvm.BuildJvmLibraryPlugin"
    }
}
//endregion

//region the base plugin and the carried plugins
dependencies {
    // In compile scope: a convention plugin of a library's own build compiles `spartanBuild { }` against its types.
    api(project(":build-base"))
    // Carried: a library that applies this plugin gets both at these versions.
    implementation(libs.plugins.kotlin.jvm.marker())
    implementation(libs.plugins.binary.compatibility.validator.marker())
}
//endregion

//region the generated BuildVersions
// The version the plugin compares with the one of the build-base it runs with.
val generateBuildVersions = tasks.register<GenerateBuildVersions>("generateBuildVersions") {
    description = "Writes BuildVersions.kt, the framework's version."
    packageName = "com.spartanlabs.build.jvm"
    constants.put("FRAMEWORK", version.toString())
    outputDirectory = layout.buildDirectory.dir("generated/buildVersions/kotlin")
}

kotlin {
    sourceSets.named("main") { kotlin.srcDir(generateBuildVersions.flatMap { it.outputDirectory }) }
}
//endregion

//region tests
declareTestSets(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION)

dependencies { testImplementation(project(":test-harness")) }

// The release adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests log
// through, and beside logback slf4j would find two.
configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
//endregion

//region the files the gating tests read
// The gating tests compare the generated constant and the published POM with the files they come from, and the folders of
// the test sets with the sets declared above, so those files are inputs of gatingTest and test, the two tasks that run
// them. A directory input ignores empty folders unless told otherwise.
val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath

listOf("gatingTest", "test").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir)
        inputs.files("../gradle/libs.versions.toml", "../gradle.properties", "build.gradle.kts")
            .withPropertyName("repositoryFiles").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generatePomFileForPluginMavenPublication")).withPropertyName("publishedPom")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/test/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion
