//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion
//endregion

// The acceptance tests: the framework-line modules as a library meets them, from the files they publish. The tests read
// the four modules' test publications and run nested builds that take the plugins and the catalog from those files
// alone. The module is never published and is not a member of the Dokka aggregate, so it applies no publication
// convention. Its tests are the organization's sets: gating runs under `test` and `check`; end-to-end and nonfunctional
// start nested builds, run on their own tasks and are not on `check`.

plugins {
    id("buildframework.kotlin-jvm")
    id("buildframework.test-sets")
    id("buildframework.nested-build-tests")
}

//region compilation
kotlin {
    compilerOptions {
        // The harness puts Gradle's own Kotlin standard library, 2.4.0, beside this module's on the test classpath, so
        // the tests compile at API version 2.4, where every standard-library call exists in both.
        apiVersion.set(KotlinVersion.KOTLIN_2_4)
        // The harness is Java 17, the floor of a plugin module, and so are the variants the tests' class paths ask for.
        jvmTarget.set(JvmTarget.fromTarget(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR.toString()))
        freeCompilerArgs.add("-Xjdk-release=${RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR}")
    }
}

java {
    sourceCompatibility = JavaVersion.toVersion(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR)
    targetCompatibility = JavaVersion.toVersion(RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR)
}
//endregion

//region tests
testSets { declare(TestSet.GATING, TestSet.E2E, TestSet.NONFUNCTIONAL) }

dependencies { testImplementation(project(":test-harness")) }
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
