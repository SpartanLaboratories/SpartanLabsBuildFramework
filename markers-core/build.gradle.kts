//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.TestSet
//endregion

// The organization's markers: the annotations a library puts on its seams to state their stability tier, in the shared
// sources of a Kotlin Multiplatform library with one target, the JVM. Its version is the markers line's, not the
// framework's, and its floors, Java 11 classes that a Kotlin 2.2.0 compiler reads, come from the conventions.
// markers-core-commoncheck compiles the same sources for JavaScript.

plugins {
    // The markers line first: buildframework.publication reads the version once, when it is applied.
    id("buildframework.markers-line")
    id("buildframework.multiplatform-library")
    id("buildframework.test-sets")
    id("buildframework.nested-build-tests")
    id("buildframework.publication")
    id("buildframework.test-repository")
}

//region the publication
mavenPublishing {
    pom {
        name = "markers-core"
        description = "The markers of the Spartan Laboratories build framework: the annotations a library puts on its " +
            "seams to state their stability tier."
    }
}
//endregion

//region tests
testSets { declare(TestSet.GATING, TestSet.COMPONENT, TestSet.E2E) }

// The JVM target's tests read the published files and start nested builds through the harness.
kotlin { sourceSets { jvmTest.dependencies { implementation(project(":test-harness")) } } }
//endregion

//region the files the gating tests read
// The gating tests compare the generated POMs and module metadata with what this script and the conventions set, the
// standard library with gradle/build.versions.toml, the version with gradle.properties, and the folders of the test
// sets with the sets declared above. Those files, and the tasks that generate the POMs and the module metadata, are
// inputs of gatingTest and jvmTest, the two tasks that run them: a change to any reruns the tests, and the generated
// files exist when they run. A directory input ignores empty folders unless told otherwise.
val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath

listOf("gatingTest", "jvmTest").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir)
        inputs.files("build.gradle.kts", "../gradle.properties", "../gradle/build.versions.toml")
            .withPropertyName("repositoryFiles").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generatePomFileForKotlinMultiplatformPublication")).withPropertyName("rootPom")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generatePomFileForJvmPublication")).withPropertyName("jvmPom")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generateMetadataFileForKotlinMultiplatformPublication"))
            .withPropertyName("rootModuleMetadata").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.files(tasks.named("generateMetadataFileForJvmPublication")).withPropertyName("jvmModuleMetadata")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/jvmTest/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion

//region the files the end-to-end test reads
// The consumer proof resolves the markers from the files this module publishes to its test repository, so e2eTest
// publishes them first and has them as an input: a change to the publication reruns it. The repository's directory and
// the published version reach the test as system properties, this module's own names.
tasks.named<Test>("e2eTest") {
    val repository = layout.buildDirectory.dir("test-repo")
    dependsOn("publishAllPublicationsToTestRepository")
    inputs.dir(repository).withPropertyName("publishedMarkers").withPathSensitivity(PathSensitivity.RELATIVE)
    systemProperty("buildframework.published.dir", repository.get().asFile.absolutePath)
    systemProperty("buildframework.published.version", version.toString())
}
//endregion
