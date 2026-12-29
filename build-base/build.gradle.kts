//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.GenerateBuildVersions
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets
import com.spartanlabs.buildlogic.marker
import com.spartanlabs.buildlogic.notation
//endregion

// The base plugin: the settings that describe a library, and the conventions that do not depend on its Kotlin target.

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
        description = "The base plugin of the Spartan Laboratories build framework: a library's settings, its " +
            "toolchain, detekt with the organization's configuration, and the named test sets."
        inceptionYear = RepositoryBuild.INCEPTION_YEAR
    }
    apiDocs { footer = RepositoryBuild.DOKKA_FOOTER }
}

//region the plugin and its publication
gradlePlugin {
    plugins.register("buildBase") {
        id = "io.github.spartanlaboratories.build.base"
        implementationClass = "com.spartanlabs.build.BuildBasePlugin"
    }
}
//endregion

//region the carried plugins
dependencies {
    // Carried: a library that applies the base plugin gets detekt at this version.
    implementation(libs.plugins.detekt.marker())
    // Not carried: the plugin that brings the Kotlin target brings this one. CompilationAnalysis alone names its types.
    compileOnly(libs.plugins.kotlin.jvm.marker())
}
//endregion

//region the generated BuildVersions
// The versions the plugin needs at run time, when a library's build has neither this repository's catalogs nor its
// Gradle properties: the framework's own, and those of the test dependencies it adds.
val generateBuildVersions = tasks.register<GenerateBuildVersions>("generateBuildVersions") {
    description = "Writes BuildVersions.kt, the framework's version and those of the test dependencies it adds."
    packageName = "com.spartanlabs.build"
    constants.put("FRAMEWORK", version.toString())
    constants.put("JUNIT_BOM", libs.junit.bom.notation())
    constants.put("JUNIT_JUPITER", buildLibs.junit.jupiter.notation())
    constants.put("KOTLIN_TEST_JUNIT5", libs.kotlin.test.junit5.notation())
    constants.put("JUNIT_PLATFORM_LAUNCHER", buildLibs.junit.platform.launcher.notation())
    constants.put("LOGBACK", libs.logback.classic.notation())
    outputDirectory = layout.buildDirectory.dir("generated/buildVersions/kotlin")
}

kotlin {
    sourceSets.named("main") { kotlin.srcDir(generateBuildVersions.flatMap { it.outputDirectory }) }
}
//endregion

//region tests
declareTestSets(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION)

// The Kotlin Gradle plugin for the tests. The module compiles against it without bringing it: a library's build gets it
// from the plugin that brings the Kotlin target. The component tests apply it in memory. The sample builds of the
// integration tests take every plugin from this module's class path, so it joins the plugin under test there.
val samplePlugins = configurations.dependencyScope("samplePlugins")
val samplePluginsClasspath = configurations.resolvable("samplePluginsClasspath") {
    extendsFrom(samplePlugins.get())
    attributes { attribute(Usage.USAGE_ATTRIBUTE, objects.named(Usage.JAVA_RUNTIME)) }
}
configurations.testImplementation { extendsFrom(samplePlugins.get()) }
tasks.pluginUnderTestMetadata { pluginClasspath.from(samplePluginsClasspath) }

dependencies {
    "samplePlugins"(libs.plugins.kotlin.jvm.marker())
    testImplementation(project(":test-harness"))
}

// The release adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests log
// through, and beside logback slf4j would find two.
configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
//endregion

//region the files the gating tests read
// The gating tests compare the generated constants with the files they come from, the published POM with the catalog,
// and the folders of the test sets with the sets declared above, so those files are inputs of gatingTest and test, the
// two tasks that run them. A directory input ignores empty folders unless told otherwise.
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
