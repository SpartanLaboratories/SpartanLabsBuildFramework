//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.BuildVersions
import com.spartanlabs.buildlogic.TestSetsExtension
//endregion

// The convention of a module with tests: the `testSets` extension, through which the module declares the test sets it
// has and gets one task per declared set; `test` narrowed to the declared sets that start no nested build; JUnit 5 with
// kotlin.test on every test task. It applies `java` for the `test` source set and nothing Kotlin: the module's
// language comes from another convention. Tasks that start nested builds are configured by
// `buildframework.nested-build-tests`.
//
// import com.spartanlabs.buildlogic.TestSet
//
// testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION) }

plugins {
    java
}

//region test sets
extensions.create<TestSetsExtension>("testSets", tasks, sourceSets, logger, path)

// A module that declares no gating, component or deterministic set runs nothing under `test`: an unfiltered `test`
// would run every class, the nested-build sets' included. The condition reads the task alone.
tasks.named<Test>("test") {
    onlyIf("a gating, component or deterministic test set is declared") { (it as Test).filter.includePatterns.isNotEmpty() }
}
//endregion

//region JUnit
tasks.withType<Test>().configureEach { useJUnitPlatform() }

// The versions come from the repository's catalog files through BuildVersions: a project has no catalog to read here.
// Gradle 9 needs an explicit launcher for JUnit 5.
dependencies {
    testImplementation(platform(BuildVersions.JUNIT_BOM))
    testImplementation(BuildVersions.JUNIT_JUPITER)
    testImplementation(BuildVersions.KOTLIN_TEST_JUNIT5)
    testRuntimeOnly(BuildVersions.JUNIT_PLATFORM_LAUNCHER)
}
//endregion
