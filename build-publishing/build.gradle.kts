//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.GenerateBuildVersions
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets
import com.spartanlabs.buildlogic.marker
//endregion

// The publishing plugin: the publication of a library, a Gradle plugin or a version catalog to Maven Central, and the
// API reference, on the base plugin.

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
        description = "The publishing plugin of the Spartan Laboratories build framework: the signed publication of " +
            "a Kotlin/JVM library, a Gradle plugin or a version catalog to Maven Central, with its POM, its sources " +
            "and its API reference."
        inceptionYear = RepositoryBuild.INCEPTION_YEAR
    }
    apiDocs { footer = RepositoryBuild.DOKKA_FOOTER }
}

//region the plugin and its publication
gradlePlugin {
    plugins.register("buildPublishing") {
        id = "io.github.spartanlaboratories.build.publishing"
        implementationClass = "com.spartanlabs.build.publishing.BuildPublishingPlugin"
    }
}
//endregion

//region the base plugin and the carried plugins
dependencies {
    // In compile scope: a convention plugin of a library's own build compiles `spartanBuild { }` against its types.
    api(project(":build-base"))
    // Carried: a library that applies this plugin gets both at these versions. The second marker's module declares the
    // plugin's base id as well, com.vanniktech.maven.publish.base, which is the one this plugin applies.
    implementation(libs.plugins.dokka.marker())
    implementation(libs.plugins.vanniktech.maven.publish.marker())
    // Not carried: the plugin that brings the Kotlin target brings this one. KotlinVersions and the file
    // TestFixturesExplicitApi alone name its types.
    compileOnly(libs.plugins.kotlin.jvm.marker())
}
//endregion

//region the generated BuildVersions
// The version the plugin compares with the one of the build-base it runs with.
val generateBuildVersions = tasks.register<GenerateBuildVersions>("generateBuildVersions") {
    description = "Writes BuildVersions.kt, the framework's version."
    packageName = "com.spartanlabs.build.publishing"
    constants.put("FRAMEWORK", version.toString())
    outputDirectory = layout.buildDirectory.dir("generated/buildVersions/kotlin")
}

kotlin {
    sourceSets.named("main") { kotlin.srcDir(generateBuildVersions.flatMap { it.outputDirectory }) }
}
//endregion

//region tests
declareTestSets(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION)

// The two plugins that make a module a Kotlin/JVM library, for the tests. The module does not bring them: a library
// applies one of them itself. The component tests apply them in memory. The sample builds of the integration tests take
// every plugin from this module's class path, so the two join the plugin under test there.
val samplePlugins = configurations.dependencyScope("samplePlugins")
val samplePluginsClasspath = configurations.resolvable("samplePluginsClasspath") {
    extendsFrom(samplePlugins.get())
    attributes { attribute(Usage.USAGE_ATTRIBUTE, objects.named(Usage.JAVA_RUNTIME)) }
}
configurations.testImplementation { extendsFrom(samplePlugins.get()) }
tasks.pluginUnderTestMetadata { pluginClasspath.from(samplePluginsClasspath) }

dependencies {
    "samplePlugins"(libs.plugins.kotlin.jvm.marker())
    "samplePlugins"(project(":build-jvm-library"))
    testImplementation(project(":test-harness"))
    // Dokka's plugin calls Gradle's Kotlin DSL. Every build has it on its class path; a component test's JVM does not.
    testRuntimeOnly(gradleKotlinDsl())
}

// The release adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests log
// through, and beside logback slf4j would find two.
configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
//endregion

//region the test JVM's environment
// No ORG_GRADLE_PROJECT_* variable reaches a test JVM: a Gradle property set that way reaches every in-memory project,
// where this plugin would take a release job's signing key from it. The variables are removed at execution, so the
// environment is no configuration-cache input. The canary, planted just before, must not survive, and the marker, set
// just after, shows that this ran; TestEnvironmentGatingTest reads both.
tasks.withType<Test>().configureEach {
    doFirst {
        val test = this as Test
        test.environment("ORG_GRADLE_PROJECT_publishingCanary", "planted")
        test.setEnvironment(test.environment.filterKeys { !it.startsWith("ORG_GRADLE_PROJECT_") })
        test.environment("BUILDFRAMEWORK_TEST_ENVIRONMENT", "filtered")
    }
}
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

// The integration set reads the catalog's versions, for the dependencies of its samples, so the catalog is an input of
// the task that runs it, which finds the repository the same way.
tasks.named<Test>("integrationTest") {
    systemProperty("buildframework.repository.dir", repositoryDir)
    inputs.files("../gradle/libs.versions.toml").withPropertyName("catalog").withPathSensitivity(PathSensitivity.RELATIVE)
}
//endregion
