//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.buildlogic.BuildVersions
import com.spartanlabs.buildlogic.TestSetsExtension
//endregion

// The convention of a module with tests: the `testSets` extension, through which the module declares the test sets it
// has and gets one task per declared set; the test task of the module's kind narrowed to the declared sets that start
// no nested build; JUnit 5 with kotlin.test on every test task. It serves the test source set of the module's kind,
// `test` where `java` is applied and `jvmTest` where the Kotlin Multiplatform plugin is, and applies neither: the
// module's kind and language come from another convention, which the module applies first. Tasks that start nested
// builds are configured by `buildframework.nested-build-tests`.
//
// import com.spartanlabs.buildlogic.TestSet
//
// testSets { declare(TestSet.COMPONENT, TestSet.INTEGRATION) }

//region test sets
val testSources = objects.property<SourceSet>()
extensions.create<TestSetsExtension>("testSets", tasks, testSources, logger, path)

/**
 * Makes [sourceSet] this module's test sources: the set tasks run its classes; its test task, the `Test` task of the same
 * name, carries the selection and runs only once a gating, component or deterministic set is declared; and its
 * configurations get the JUnit dependencies.
 *
 * @param sourceSet the test source set of the module's kind.
 */
fun Project.testsAre(sourceSet: SourceSet) {
    testSources.set(sourceSet)
    // A module that declares no gating, component or deterministic set runs nothing under its test task: an unfiltered
    // one would run every class, the nested-build sets' included. The condition reads the task alone. Matched by name,
    // since the Kotlin Multiplatform plugin registers the target's test task after its source set.
    tasks.withType<Test>().named { it == sourceSet.name }.configureEach {
        onlyIf("a gating, component or deterministic test set is declared") { (it as Test).filter.includePatterns.isNotEmpty() }
    }
    // The versions come from the repository's catalog files through BuildVersions: a project has no catalog to read
    // here. Gradle 9 needs an explicit launcher for JUnit 5.
    dependencies {
        add(sourceSet.implementationConfigurationName, platform(BuildVersions.JUNIT_BOM))
        add(sourceSet.implementationConfigurationName, BuildVersions.JUNIT_JUPITER)
        add(sourceSet.implementationConfigurationName, BuildVersions.KOTLIN_TEST_JUNIT5)
        add(sourceSet.runtimeOnlyConfigurationName, BuildVersions.JUNIT_PLATFORM_LAUNCHER)
    }
}

plugins.withId("java") { testsAre(the<SourceSetContainer>()["test"]) }
// The JVM target's test source set is a source set of the project, and the module has no `test` task of its own: one
// that runs the JVM target's tests keeps ./gradlew test covering the module, as every other module.
plugins.withId("org.jetbrains.kotlin.multiplatform") {
    the<SourceSetContainer>().matching { it.name == "jvmTest" }.all { testsAre(this) }
    tasks.register("test") {
        group = "verification"
        description = "Runs the JVM target's tests, so ./gradlew test covers this module."
        dependsOn("jvmTest")
    }
}
//endregion

//region JUnit
tasks.withType<Test>().configureEach { useJUnitPlatform() }
//endregion
