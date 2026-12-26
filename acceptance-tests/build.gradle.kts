//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.selectedByTest
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import dev.detekt.gradle.Detekt
//endregion

// The acceptance tests: the framework-line modules as a library meets them, from the files they publish. The tests read
// the four modules' test publications and run nested builds that take the plugins and the catalog from those files
// alone. The framework's latest release builds the module itself, at the version the root settings import the catalog
// at. The module is never published and is not a member of the Dokka aggregate, so it applies no publication
// convention. Its tests are the organization's sets: gating runs under `test` and `check`; end-to-end and nonfunctional
// start nested builds, run on their own tasks and are not on `check`.

plugins {
    alias(spartan.plugins.build.jvm.library)
    id("buildframework.nested-build-tests")
}

//region compilation
spartanBuild {
    // This module is Java 17, the floor of a plugin module, as are the harness it compiles against and the variants the
    // tests' class paths ask for.
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    // The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, so the
    // tests compile at API version 2.4, where every standard-library call exists in both.
    kotlinApiVersion = "2.4"
}
//endregion

//region the convention of the framework's plugin that the sources do not meet
// The tests do not meet the organization's detekt rules.
tasks.withType<Detekt>().configureEach { enabled = false }
//endregion

//region tests
// The sets this module has. The framework's plugin registers a task for each of the organization's sets, lets one
// without tests pass, and leaves `test` to run them all. Here a named set fails when it selects no test, and `test` is
// narrowed to the named sets that start no nested build.
val testSets = setOf(TestSet.GATING, TestSet.E2E, TestSet.NONFUNCTIONAL)

testSets.forEach { set -> tasks.named<Test>(set.taskName) { filter.isFailOnNoMatchingTests = true } }
tasks.test { filter { selectedByTest(testSets).forEach(::includeTestsMatching) } }

dependencies {
    // gradle.properties turns the Kotlin plugin's own standard-library dependency off, so the module declares it.
    implementation(kotlin("stdlib"))
    testImplementation(project(":test-harness"))
}

// The framework's plugin adds logback at run time. The harness brings Gradle's own slf4j provider, the one these tests
// log through, and beside logback slf4j would find two.
configurations.testRuntimeClasspath { exclude(group = "ch.qos.logback") }
//endregion

//region the four test publications the nested-build sets read
// The end-to-end and nonfunctional tests read the files the four framework-line modules publish to their test
// repositories, and their nested builds resolve the plugins and the catalog from those folders alone. So each set
// publishes the four first, by the task's path, since under isolated projects no module may read another's model, and
// has each folder as an input named from the root's directory: a change to a publication reruns the set. The
// repository's root reaches the tests as the harness's property, and the build's version as this module's own, so no
// test writes a version out.
val frameworkModules = listOf("build-base", "build-catalog", "build-jvm-library", "build-publishing")
val repositoryDir = isolated.rootProject.projectDirectory

listOf("e2eTest", "nonfunctionalTest").forEach { name ->
    tasks.named<Test>(name) {
        frameworkModules.forEach { module ->
            dependsOn(":$module:publishAllPublicationsToTestRepository")
            inputs.dir(repositoryDir.dir("$module/build/test-repo"))
                .withPropertyName("published$module").withPathSensitivity(PathSensitivity.RELATIVE)
        }
        systemProperty("buildframework.repository.dir", repositoryDir.asFile.absolutePath)
        systemProperty("buildframework.acceptance.version", version.toString())
    }
}
//endregion

//region the README the end-to-end set builds
// One end-to-end class builds the Kotlin the README shows, so the README is an input of that set: a change to it reruns
// the set.
tasks.named<Test>("e2eTest") {
    inputs.file(repositoryDir.file("README.md")).withPropertyName("readme")
        .withPathSensitivity(PathSensitivity.RELATIVE)
}
//endregion

//region the repository files the gating tests read
// The gating tests read this build script, the root settings and the set folders of the module's test sources, so the
// repository directory reaches gatingTest and test, the two tasks that run them, and those files are inputs of both. A
// directory input ignores empty folders unless told otherwise, and the gating tests count an empty set folder too.
listOf("gatingTest", "test").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir.asFile.absolutePath)
        inputs.files("build.gradle.kts", "../settings.gradle.kts").withPropertyName("acceptanceBuildFiles")
            .withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/test/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion
