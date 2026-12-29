//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.RepositoryBuild
import com.spartanlabs.buildlogic.TestSet
import com.spartanlabs.buildlogic.declareTestSets
//endregion

//region 3. Utility / Catch-all
// 3.3 Third party
import dev.detekt.gradle.Detekt
import org.jetbrains.kotlin.gradle.dsl.ExplicitApiMode
//endregion

// The TestKit harness: lets a test describe a sample build, run it as a nested build and read what it produced. The
// framework's latest release builds it, at the version the root settings import the catalog at. It is never published
// and is not a member of the Dokka aggregate, so it applies no publication convention. Its tests are the
// organization's sets: gating, component and deterministic run under `test` and `check`; integration and nonfunctional
// start nested builds, run on their own tasks and are not on `check`.

plugins {
    alias(spartan.plugins.build.jvm.library)
    id("buildframework.nested-build-tests")
}

//region compilation
spartanBuild {
    // A plugin module is Java 17, and so are the variants its test class paths ask for: a harness of a newer Java would
    // not resolve there.
    javaFloor = RepositoryBuild.PLUGIN_MODULE_JAVA_FLOOR
    // gradleTestKit() puts Gradle's own Kotlin standard library, 2.4.0, beside this module's 2.5.0 on every classpath the
    // harness reaches, in no guaranteed order. At API version 2.4 every standard-library call compiled here exists in
    // both, whichever comes first.
    kotlinApiVersion = "2.4"
}
//endregion

//region the conventions of a published library that the sources do not meet
// The plugin holds a library to explicit API mode, a committed API dump and the organization's detekt rules. The
// harness is not published, and its sources meet none of the three.
kotlin { explicitApi = ExplicitApiMode.Disabled }
apiValidation { validationDisabled = true }
tasks.withType<Detekt>().configureEach { enabled = false }
//endregion

//region dependencies
dependencies {
    // gradle.properties turns the Kotlin plugin's own standard-library dependency off, so the module declares it.
    implementation(kotlin("stdlib"))
    // GradleRunner and BuildResult are in the harness's signatures. This is also everything of Gradle the harness uses:
    // TestKit, the Gradle API, Groovy and Gradle's slf4j 2 API and provider.
    api(gradleTestKit())

    // R-30: kotlin-logging on slf4j, internal to the harness. kotlin-logging's POM does not bring slf4j-api, so it is declared.
    implementation(buildLibs.kotlin.logging)
    implementation(buildLibs.slf4j.api)
    // Gradle module metadata (.module files) as a JSON tree: no compiler plugin, no reflection.
    implementation(buildLibs.kotlinx.serialization.json)
    // The throwaway signing key. Gradle's own copy of BouncyCastle is relocated and not on the classpath under these names.
    implementation(buildLibs.bouncycastle.bcpg)

    // LogbackProviderSessionListener implements a JUnit Platform interface; the framework's plugin adds the launcher at
    // run time only. Versionless: the JUnit BOM manages it.
    testImplementation(buildLibs.junit.platform.launcher)
    // The logging backend of this module's own tests only: a library ships none, and a consumer's tests get Gradle's provider.
    // LogbackProviderSessionListener names it only while slf4j binds: as a system property of the Test tasks, the name
    // would also reach the copies of slf4j in Gradle's test worker and in the Tooling API, which cannot load logback, and
    // every nested build. The framework's plugin adds logback at run time only; the tests compile against it as well: they
    // record the harness's log events with logback's own appender, and the listener's component test binds to a logback
    // context of its own.
    testImplementation(libs.logback.classic)
}
//endregion

//region test sets
declareTestSets(TestSet.GATING, TestSet.COMPONENT, TestSet.DETERMINISTIC, TestSet.INTEGRATION, TestSet.NONFUNCTIONAL)
//endregion

//region the repository files the convention samples copy
// The nested-build tests copy build-logic's sources and the two catalog files into their samples, so the repository
// directory reaches them as a system property and the copied files are inputs of the tasks that read them. A directory is
// declared as a fileTree (inputs.dir fails the task when the directory is missing). A sample that takes the framework
// from a release is given the release this build runs on.
val repositoryDir: String = isolated.rootProject.projectDirectory.asFile.absolutePath

/**
 * Prepares this task to run the integration or nonfunctional tests: gives it the repository root as the system property
 * `buildframework.repository.dir` and the version of the framework's release this build runs on as
 * `buildframework.release.version`, and declares `build-logic`'s scripts and sources and the two catalog files as its
 * inputs, so a change to one reruns it.
 */
fun Test.readsRepositoryFiles() {
    systemProperty("buildframework.repository.dir", repositoryDir)
    systemProperty("buildframework.release.version", spartan.plugins.build.jvm.library.get().version.toString())
    inputs.files(
        "../build-logic/settings.gradle.kts", "../build-logic/build.gradle.kts",
        "../gradle/libs.versions.toml", "../gradle/build.versions.toml",
        fileTree("../build-logic/src/main"),
    ).withPropertyName("buildLogicSources").withPathSensitivity(PathSensitivity.RELATIVE)
}

listOf("integrationTest", "nonfunctionalTest").forEach { name -> tasks.named<Test>(name) { readsRepositoryFiles() } }

// RepositoryReleaseIntegrationTest builds a copy of this repository's own build files, so a change to one, or a new
// module's script, reruns the set.
tasks.named<Test>("integrationTest") {
    inputs.files(
        "../settings.gradle.kts", "../build.gradle.kts", "../gradle.properties",
        fileTree("..") { include("*/build.gradle.kts") },
    ).withPropertyName("repositoryBuildFiles").withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories()
}
//endregion

//region the repository files the gating tests read
// The gating tests read this build script and the set folders of the module's test sources, so the repository directory
// reaches gatingTest and test, the two tasks that run them, and the script and the folders are inputs of both. A
// directory input ignores empty folders unless told otherwise, and the gating tests count an empty set folder too.
listOf("gatingTest", "test").forEach { name ->
    tasks.named<Test>(name) {
        systemProperty("buildframework.repository.dir", repositoryDir)
        inputs.file("build.gradle.kts").withPropertyName("harnessBuildScript").withPathSensitivity(PathSensitivity.RELATIVE)
        inputs.dir("src/test/kotlin/com/spartanlabs/testing").withPropertyName("testSetFolders")
            .withPathSensitivity(PathSensitivity.RELATIVE).ignoreEmptyDirectories(false)
    }
}
//endregion

//region the planted environment variables
// NestedBuildNonFunctionalTest shows that a Gradle project property set through an ORG_GRADLE_PROJECT_* variable of the
// test JVM reaches no nested build while another variable does, so nonfunctionalTest gets one of each. They are added
// here, at execution: added at configuration, they would make the task copy the environment then.
tasks.named<Test>("nonfunctionalTest") {
    doFirst {
        with(this as Test) {
            environment("ORG_GRADLE_PROJECT_harnessCanary", "planted")
            environment("HARNESS_KEPT", "harness-kept-value-3T")
        }
    }
}
//endregion
